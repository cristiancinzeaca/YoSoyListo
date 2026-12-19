#!/bin/bash
# Prepara el entorno para fabricar clips de Yo Soy Listo (en /home/claude).
set -e
cd /home/claude
[ -d yosoylisto ] || gh repo clone cristiancinzeaca/YoSoyListo yosoylisto -- -q
[ -d clipsrepo ] || git clone -q --single-branch -b social-clips https://github.com/cristiancinzeaca/YoSoyListo clipsrepo
tar xzf clipsrepo/pipeline/pipeline.tgz
# Postgres local (el servidor crea las tablas solo al arrancar)
if [ ! -d /tmp/pg/data ]; then
  mkdir -p /tmp/pg && chown postgres /tmp/pg
  su postgres -c "/usr/lib/postgresql/16/bin/initdb -D /tmp/pg/data -A trust >/dev/null"
fi
su postgres -c "/usr/lib/postgresql/16/bin/pg_ctl -D /tmp/pg/data -o '-p 5433 -k /tmp' -l /tmp/pg/log start" || true
sleep 2
psql -h /tmp -p 5433 -U postgres -tc "select 1 from pg_database where datname='ysl'" | grep -q 1 || psql -h /tmp -p 5433 -U postgres -c "create database ysl"
cd yosoylisto/backend && npm ci --silent >/dev/null 2>&1
(pgrep -f "core/server.js" >/dev/null) || (DATABASE_URL="postgres://postgres@localhost:5433/ysl?host=/tmp" PORT=3100 nohup node core/server.js > /tmp/srv.log 2>&1 &)
sleep 4; curl -s localhost:3100/health; echo
cd /home/claude/clipfab
for s in 36:a 58:b 84:c 100:d; do t=${s%:*}; n=${s#*:}; mkdir -p game_$n; [ -f game_$n/f096.jpg ] || ffmpeg -v error -y -ss $t -t 3.2 -i game_es.webm -vf "crop=720:760:180:500,scale=960:-2,fps=30" -q:v 3 game_$n/f%03d.jpg; done
mkdir -p out voz && cd /home/claude/gp && mkdir -p voz out endf
[ -f endf/0126.jpg ] || ffmpeg -v error -y -ss 14.4 -t 4.2 -i /home/claude/clipsrepo/ysl-trivia-01.mp4 -q:v 2 endf/%04d.jpg
# final «app de Android»: fotogramas de la tarjeta final para los clips de gameplay (RUNBOOK, sección 2b)
mkdir -p endf_android
if [ -f end_android.mp4 ] && [ ! -f endf_android/0126.jpg ]; then ffmpeg -v error -y -i end_android.mp4 -q:v 2 endf_android/%04d.jpg; fi
python3 -c "import playwright, cv2, PIL, numpy; print('python ok')"
echo SETUP_OK
