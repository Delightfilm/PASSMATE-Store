#!/bin/sh
# stdin 의 SUPABASE_SECRET_KEY=... 한 줄을 Worker .env 에 넣는다(기존 값 교체). 값은 출력하지 않는다.
set -eu
cd "$(dirname "$0")/worker"
umask 077
line=$(tr -d '\r' | grep '^SUPABASE_SECRET_KEY=sb_secret_' | head -n 1)
[ -n "$line" ] || { echo "no key line" >&2; exit 1; }
grep -v '^SUPABASE_SECRET_KEY=' .env > .env.new || true
printf '%s\n' "$line" >> .env.new
mv .env.new .env
chmod 600 .env
echo saved
