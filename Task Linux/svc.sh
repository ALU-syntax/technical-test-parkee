#!/usr/bin/env bash
set -euo pipefail

usage() {
  echo "Usage: $0 <start|stop|status|restart> <service_name>"
  exit 1
}

[[ ${1:-} == "-h" || ${1:-} == "--help" || $# -ne 2 ]] && usage
ACTION="$1"
SVC="$2"

have() { command -v "$1" &>/dev/null; }

if have systemctl; then
  CMD=(sudo systemctl)
elif have rc-service; then
  # OpenRC
  case "$ACTION" in
    start|stop|restart|status) sudo rc-service "$SVC" "$ACTION"; exit $? ;;
    *) echo "Aksi tidak didukung di OpenRC: $ACTION"; exit 2 ;;
  esac
elif have service; then
  CMD=(sudo service)
else
  echo "Error: tidak menemukan systemctl/rc-service/service."
  exit 3
fi

case "$ACTION" in
  start|stop|status|restart) "${CMD[@]}" "$ACTION" "$SVC" ;;
  *) usage ;;
esac
