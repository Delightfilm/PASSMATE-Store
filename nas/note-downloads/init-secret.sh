#!/bin/sh
# 다운로드 서명 비밀값을 한 번만 만들고 컨테이너를 띄운다. 값은 화면에 출력하지 않는다.
set -eu
cd "$(dirname "$0")"
if [ ! -f .env ]; then
  umask 077
  printf 'NAS_DOWNLOAD_SECRET=%s\n' "$(openssl rand -hex 32)" > .env
  echo ".env created"
else
  echo ".env exists"
fi
docker compose up -d
