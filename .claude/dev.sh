#!/bin/bash
# npm/node 는 nvm 으로 설치되어 있어 로그인 셸 밖에서는 PATH 에 없다.
# 개발 서버 실행 전에 nvm 을 먼저 로드한다.
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"
cd "$(dirname "$0")/.." || exit 1
exec npm run dev
