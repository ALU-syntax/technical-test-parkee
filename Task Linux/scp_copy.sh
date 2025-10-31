#!/usr/bin/env bash
set -euo pipefail

usage() {
  echo "Usage: $0 <SRC_PATH> <USERNAME> <IP_ADDR> [SSH_PORT]"
  echo "Contoh: $0 ./build.tar.gz ubuntu 203.0.113.10 22"
  exit 1
}

[[ ${1:-} == "-h" || ${1:-} == "--help" || $# -lt 3 ]] && usage

SRC="$1"
USER="$2"
HOST="$3"
PORT="${4:-22}"

[[ -e "$SRC" ]] || { echo "Error: sumber '$SRC' tidak ada."; exit 2; }
command -v scp >/dev/null || { echo "Error: scp tidak ditemukan."; exit 3; }

# -r otomatis untuk direktori
if [[ -d "$SRC" ]]; then
  scp -P "$PORT" -r "$SRC" "${USER}@${HOST}:~/"
else
  scp -P "$PORT" "$SRC" "${USER}@${HOST}:~/"
fi

echo "Sukses kirim '$SRC' → ${USER}@${HOST}:~/"
