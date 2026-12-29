#!/bin/bash
# 사이트 내용으로 assets/kim-solmin-portfolio.pdf 를 다시 만든다 (Mac + Google Chrome 필요)
set -euo pipefail
cd "$(dirname "$0")/../.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
OUT="assets/kim-solmin-portfolio.pdf"
PORT="${PORT:-8947}"
TMP="$(mktemp -d)"

python3 -m http.server "$PORT" --bind 127.0.0.1 >/dev/null 2>&1 &
SERVER=$!
trap 'kill "$SERVER" 2>/dev/null || true; rm -rf "$TMP"' EXIT
for _ in $(seq 1 50); do curl -sf -o /dev/null "http://127.0.0.1:$PORT/tools/pdf/print.html" && break; sleep 0.1; done

# 실제 Chrome 과 섞이지 않게 임시 프로필을 쓴다
"$CHROME" --headless --disable-gpu --no-first-run --user-data-dir="$TMP/profile" \
  --no-pdf-header-footer --virtual-time-budget=15000 \
  --print-to-pdf="$TMP/out.pdf" "http://127.0.0.1:$PORT/tools/pdf/print.html" 2>/dev/null
[ -s "$TMP/out.pdf" ] || { echo "PDF 를 만들지 못했습니다." >&2; exit 1; }
mv "$TMP/out.pdf" "$OUT"
echo "만들었습니다: $OUT ($(du -h "$OUT" | cut -f1 | tr -d ' '))"
