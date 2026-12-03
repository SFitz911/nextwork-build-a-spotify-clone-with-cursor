#!/bin/sh
# Five short tone "songs" I generate myself, so the player has audio with no licensing questions.
set -e; mkdir -p audio
for t in "1 262 9" "2 330 8" "3 196 10" "4 294 7" "5 247 11"; do
  set -- $t
  ffmpeg -loglevel error -y -f lavfi -i "sine=frequency=$2:duration=$3" -af "volume=0.3,afade=t=out:st=$(($3-2)):d=2" -c:a libmp3lame -b:a 48k audio/t$1.mp3
done
