#!/usr/bin/env bash
set -euo pipefail

LOGFILE="${SYSUPDATE_LOG:-}"
if [[ -z "${LOGFILE}" ]]; then
  if [[ $EUID -eq 0 ]]; then
    LOGFILE="/var/log/sysupdate_$(date +%F).log"
  else
    LOGFILE="$HOME/sysupdate_$(date +%F).log"
  fi
fi

run() { echo "+ $*"; "$@"; }

detect_pm() {
  for pm in apt-get dnf yum pacman zypper apk; do
    command -v "$pm" &>/dev/null && { echo "$pm"; return; }
  done
  echo "unknown"
}

main() {
  PM=$(detect_pm)
  echo "Mulai update ($(date -Is)) | PM: $PM" | tee -a "$LOGFILE"

  case "$PM" in
    apt-get)
      run sudo apt-get update | tee -a "$LOGFILE"
      run sudo DEBIAN_FRONTEND=noninteractive apt-get -y upgrade | tee -a "$LOGFILE"
      ;;
    dnf)
      run sudo dnf -y upgrade | tee -a "$LOGFILE"
      ;;
    yum)
      run sudo yum -y update | tee -a "$LOGFILE"
      ;;
    pacman)
      run sudo pacman -Syu --noconfirm | tee -a "$LOGFILE"
      ;;
    zypper)
      run sudo zypper -n refresh | tee -a "$LOGFILE"
      run sudo zypper -n update | tee -a "$LOGFILE"
      ;;
    apk)
      run sudo apk update | tee -a "$LOGFILE"
      run sudo apk upgrade | tee -a "$LOGFILE"
      ;;
    *)
      echo "Error: package manager tidak dikenali." | tee -a "$LOGFILE"
      exit 3
      ;;
  esac

  echo "Selesai ($(date -Is)). Log: $LOGFILE"
}

main "$@"
