#!/usr/bin/env python3
"""
Gabung 3 CSV (branch_a.csv, branch_b.csv, branch_c.csv), bersihkan, dedup,
dan hitung total penjualan per cabang.

Fitur:
- Auto-normalize nama kolom (lowercase + underscore).
- Auto-detect delimiter (koma/semicolon/tab).
- Perbaiki kasus "header menyatu" (1 kolom) dengan memaksa schema.
- Drop NaN pada transaction_id, date, customer_id.
- Parse date → datetime (invalid jadi NaT → ter-drop).
- Dedup by transaction_id, ambil baris dengan date paling baru.
- Simpan:
  - total_sales_per_branch.csv (branch,total)
  - transactions_cleaned.csv   (dataset bersih)

Usage:
  python process_transactions.py branch_a.csv branch_b.csv branch_c.csv
  # atau biarkan kosong → auto cari branch_*.csv di folder kerja
"""

import sys
import re
import glob
from pathlib import Path
import pandas as pd

REQUIRED_COLS = ["transaction_id","branch","date","product_id","quantity","price","customer_id"]

def normalize_columns(df: pd.DataFrame) -> pd.DataFrame:
    """lowercase, non-alnum → underscore, collapse underscores, trim edges"""
    newmap = {}
    for c in df.columns:
        x = c.strip().lower()
        x = re.sub(r'[^0-9a-z]+', '_', x)
        x = re.sub(r'_+', '_', x).strip('_')
        newmap[c] = x
    return df.rename(columns=newmap)

def try_read(path: Path, sep=None, header="infer", names=None) -> pd.DataFrame:
    return pd.read_csv(path, sep=sep, engine="python", header=header, names=names)

def smart_read_csv(path: Path) -> pd.DataFrame:
    """
    Loader tangguh:
    1) coba auto-detect delimiter (sep=None)
    2) jika hasilnya 1 kolom → paksa schema + sep=',' ; kalau masih 1 kolom → sep=';'
    3) normalisasi header
    """
    # 1) sniff
    try:
        df = try_read(path, sep=None)
    except Exception:
        df = try_read(path)  # fallback default ','

    if df.shape[1] == 1:
        # 2) header menyatu → paksa schema
        df = try_read(path, sep=",", header=None, names=REQUIRED_COLS)
        if df.shape[1] == 1:
            df = try_read(path, sep=";", header=None, names=REQUIRED_COLS)
        if df.shape[1] == 1:
            df = try_read(path, sep="\t", header=None, names=REQUIRED_COLS)

    # normalize columns
    df = normalize_columns(df)

    # Jika jumlah kolom == jumlah REQUIRED, set urutan nama sesuai REQUIRED
    if df.shape[1] == len(REQUIRED_COLS):
        df.columns = REQUIRED_COLS
    return df

def load_inputs(argv: list[str]) -> list[Path]:
    if len(argv) >= 2:
        paths = [Path(p) for p in argv[1:]]
    else:
        # auto-scan kalau tidak ada argumen
        paths = [Path(p) for p in sorted(glob.glob("branch_*.csv"))]
    if not paths:
        raise SystemExit("Tidak ada input CSV. Berikan argumen file atau letakkan branch_*.csv di folder kerja.")
    for p in paths:
        if not p.exists():
            raise SystemExit(f"File tidak ditemukan: {p}")
    return paths

def debug_dates(df):
    # lihat contoh unik format date mentah (biar tahu kenapa gagal parse)
    sample = df["date"].astype(str).str.slice(0, 19).dropna().unique()[:10]
    print("Sample date values:", sample)


def clean_and_aggregate(df: pd.DataFrame) -> tuple[pd.DataFrame, pd.DataFrame]:
    required_now = ["transaction_id","date","customer_id","branch","quantity","price"]
    missing = [c for c in required_now if c not in df.columns]
    if missing:
        raise SystemExit(f"Missing required columns: {missing}")

    # copy agar tidak kena SettingWithCopyWarning
    df = df.copy()

    # PARSE DATE (robust)
    df["date"] = _parse_date_robust(df["date"])

    # buang baris invalid di kolom kunci
    df = df.dropna(subset=["transaction_id","date","customer_id"]).copy()

    # konversi tipe
    df["transaction_id"] = pd.to_numeric(df["transaction_id"], errors="coerce")
    df["quantity"]       = pd.to_numeric(df["quantity"], errors="coerce").fillna(0)
    df["price"]          = pd.to_numeric(df["price"], errors="coerce").fillna(0)

    df = df.dropna(subset=["transaction_id"]).copy()
    df["transaction_id"] = df["transaction_id"].astype(int)

    # DEDUP aman per cabang + transaksi, ambil tanggal terbaru
    df = df.sort_values(["branch","transaction_id","date"], ascending=[True, True, True])
    df = df.drop_duplicates(subset=["branch","transaction_id"], keep="last").copy()

    # hitung total baris & agregasi
    df["line_total"] = df["quantity"] * df["price"]
    totals = (
        df.groupby("branch", as_index=False)["line_total"]
          .sum()
          .rename(columns={"line_total":"total"})
    )
    return df, totals

def _parse_date_robust(series):
    # 1) coba ISO ketat
    x = pd.to_datetime(series, format="%Y-%m-%d", errors="coerce")
    # kalau semuanya NaT, fallback ke parser fleksibel (auto-detect)
    if x.notna().sum() == 0:
        x = pd.to_datetime(series, errors="coerce")  # dateutil
    return x

def main(argv: list[str]) -> int:
    paths = load_inputs(argv)
    frames = [smart_read_csv(p) for p in paths]
    df_all = pd.concat(frames, ignore_index=True, copy=False)

    debug_dates(df_all)

    cleaned, totals = clean_and_aggregate(df_all)

    out_totals = Path("total_sales_per_branch.csv")
    out_cleaned = Path("transactions_cleaned.csv")
    totals.to_csv(out_totals, index=False)
    cleaned.to_csv(out_cleaned, index=False)

    print(f"Sukses. Tersimpan:")
    print(f"- {out_totals}")
    print(f"- {out_cleaned}")
    return 0

if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
