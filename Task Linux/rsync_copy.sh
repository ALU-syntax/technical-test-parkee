#!/usr/bin/env bash
set -euo pipefail

usage() {
  echo "Usage: $0 <SRC_PATH> <USERNAME> <IP_ADDR> [SSH_PORT]"
  echo "Contoh: $0 ./mydir ubuntu 203.0.113.10 22"
  exit 1
}

[[ ${1:-} == "-h" || ${1:-} == "--help" || $# -lt 3 ]] && usage

SRC="$1"
USER="$2"
HOST="$3"
PORT="${4:-22}"

[[ -e "$SRC" ]] || { echo "Error: sumber '$SRC' tidak ada."; exit 2; }
command -v rsync >/dev/null || { echo "Error: rsync tidak ditemukan."; exit 3; }

# -a (archive), -v (verbose), -z (compress), --progress
rsync -avz --progress -e "ssh -p $PORT" "$SRC" "${USER}@${HOST}:~/"

echo "Sukses sync '$SRC' → ${USER}@${HOST}:~/"
