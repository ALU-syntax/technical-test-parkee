#!/usr/bin/env bash
set -euo pipefail

usage() {
  echo "Usage: $0 <DIRECTORY> <EXTENSION>"
  echo "Contoh: $0 /var/log log"
  exit 1
}

[[ ${1:-} == "-h" || ${1:-} == "--help" || $# -ne 2 ]] && usage

DIR="$1"
EXT="${2#.}"            # terima 'log' atau '.log' → jadi 'log'
[[ -d "$DIR" ]] || { echo "Error: directory '$DIR' tidak ada."; exit 2; }

# Temukan file; jika ingin case-insensitive pakai -iname
find "$DIR" -type f -name "*.${EXT}" -print | sort || true
