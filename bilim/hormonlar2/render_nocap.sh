#!/bin/bash
# Renders all scenes without burned-in captions to out_nocap/<scene>.mp4 (for the vertical Shorts layout).
cd "$(dirname "$0")"; mkdir -p out_nocap
FR=/tmp/claude-0/-home-user-mikro/9cfc9a99-59c4-5158-b9e2-db015da2c2f3/scratchpad/frames_nc
SCENES=$(python3 -c "import json;print(' '.join(json.load(open('timing.json'))['order']))")
run() { s=$1; rm -rf "$FR/$s"; NOCAP=1 node render.cjs $s "$FR/$s" /dev/null && ffmpeg -nostdin -v error -y -framerate 30 -i "$FR/$s/f%05d.jpg" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p out_nocap/$s.mp4 && rm -rf "$FR/$s" && echo "done $s"; }
export -f run; export FR
printf "%s\n" $SCENES | xargs -P 3 -I{} bash -c 'run {}'
