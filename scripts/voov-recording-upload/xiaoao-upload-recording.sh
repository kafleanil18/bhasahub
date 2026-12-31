#!/bin/bash
# Send one finished VooV cloud-recording link to Xiao Ao, so it appears on every live-class
# student's Recorded sessions calendar. Starter for automatic uploads from the class Mac:
# the part that notices a new VooV recording is still to be built and will call this script.
#
#   xiaoao-upload-recording.sh --check
#   xiaoao-upload-recording.sh "https://voovmeeting.com/v2/cloud-record/share?id=…" \
#       [--title "HSK 1 · Lesson 4"] [--date 2026-12-30] [--passcode 1234] [--id voov-record-id]
#
# The upload key (Admin > Recorded sessions > Automatic uploads from VooV) is read from the
# macOS Keychain, never from this file. Store it once with:
#   security add-generic-password -a "$USER" -s xiaoao-recording-upload -w 'xa_rec_…'
# XIAOAO_API is the API site: the start of the "Upload address" shown on that admin page
# (e.g. https://bhasahub-api.onrender.com). XIAOAO_UPLOAD_KEY overrides the Keychain.
# Details: docs/voov-recording-upload-api.md
set -euo pipefail

API="${XIAOAO_API:?Set XIAOAO_API to the API site shown as Upload address on the admin page}"
ENDPOINT="${API%/}/api/recorded-sessions/ingest"

key="${XIAOAO_UPLOAD_KEY:-}"
if [[ -z "$key" ]] && command -v security >/dev/null; then
  key="$(security find-generic-password -a "$USER" -s xiaoao-recording-upload -w 2>/dev/null || true)"
fi
[[ -n "$key" ]] || { echo "No upload key. Store it in the Keychain (see the top of this script)." >&2; exit 2; }

# JSON string, refusing control characters rather than guessing how to escape them.
json_string() {
  if [[ "$1" =~ [[:cntrl:]] ]]; then echo "Text must be on one line: $1" >&2; exit 2; fi
  local q='"' bs='\' value
  value="${1//"$bs"/"$bs$bs"}"; value="${value//"$q"/"$bs$q"}"
  printf '"%s"' "$value"
}

request() { # method, path, [json body]
  local out status
  out="$(mktemp)"
  # The key goes on stdin as a header file, so it never shows in the process list.
  status="$(printf 'Authorization: Bearer %s\n' "$key" | curl --silent --show-error --max-time 30 \
    --retry 3 --retry-all-errors --retry-delay 5 -o "$out" -w '%{http_code}' -X "$1" \
    -H @- -H 'Content-Type: application/json' ${3:+--data-binary "$3"} "$ENDPOINT$2")"
  cat "$out"; echo; rm -f "$out"
  case "$status" in
    200|201) return 0 ;;
    401) echo "The upload key was refused: it was replaced or turned off on the admin page." >&2; return 3 ;;
    409) echo "That class day already has a recording (one per day). Replace it on the admin page, or send another --date." >&2; return 4 ;;
    *) echo "Upload failed (HTTP $status)." >&2; return 1 ;;
  esac
}

if [[ "${1:-}" == "--check" ]]; then request GET /ping; exit; fi
[[ $# -ge 1 && "$1" == https://* ]] || { sed -n '6,8p' "$0" >&2; exit 2; }

body="{\"videoUrl\":$(json_string "$1")"; shift
while [[ $# -gt 0 ]]; do
  [[ $# -ge 2 ]] || { echo "$1 needs a value" >&2; exit 2; }
  case "$1" in
    --title) body+=",\"title\":$(json_string "$2")" ;;
    --date) body+=",\"sessionDate\":$(json_string "$2")" ;;
    --passcode) body+=",\"passcode\":$(json_string "$2")" ;;
    --id) body+=",\"externalId\":$(json_string "$2")" ;;
    *) echo "Unknown option: $1" >&2; exit 2 ;;
  esac
  shift 2
done
request POST "" "$body}"
