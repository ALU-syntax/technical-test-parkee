#!/usr/bin/env bash
set -euo pipefail

usage() {
  cat <<USAGE
Usage: $0 <TARGET_DIR> [key_type] [comment]
- key_type: ed25519 (default) atau rsa
- comment : opsional, default "\$USER@$(hostname)"
Contoh:
  $0 ~/.ssh ed25519 "deploy@myhost"
USAGE
  exit 1
}

[[ ${1:-} == "-h" || ${1:-} == "--help" || $# -lt 1 ]] && usage
command -v ssh-keygen >/dev/null || { echo "Error: ssh-keygen tidak ditemukan."; exit 2; }

TARGET_DIR="$1"
KEY_TYPE="${2:-ed25519}"
COMMENT="${3:-${USER}@$(hostname)}"

mkdir -p "$TARGET_DIR"
chmod 700 "$TARGET_DIR"

base="id_${KEY_TYPE}"
OUT="$TARGET_DIR/$base"
if [[ -e "$OUT" || -e "$OUT.pub" ]]; then
  TS=$(date +%Y%m%d%H%M%S)
  OUT="${OUT}_${TS}"
fi

# Passphrase kosong (-N "")
ssh-keygen -t "$KEY_TYPE" -f "$OUT" -N "" -C "$COMMENT"

chmod 600 "$OUT"
chmod 644 "${OUT}.pub"

echo "Private : $OUT"
echo "Public  : ${OUT}.pub"
