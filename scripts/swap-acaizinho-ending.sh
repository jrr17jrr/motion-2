#!/usr/bin/env bash
# v3 = approved video with only the closing scene replaced (run from the repo root; needs .cache/acai/end.mp4,
# the render of the AcaizinhoEncerramento composition). Video frames 0-5316 and the whole audio are stream-copied.
# Frames 5317-5318 are B-frames that reference the old black logo scene, so they are re-encoded with the new ending.
set -e
B=node_modules/@remotion/compositor-win32-x64-msvc; C=.cache/acai; SRC=out/acaizinho-reels-final.mp4; OUT=out/acaizinho-reels-final-v3.mp4
TAGS="-pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -video_track_timescale 90000"
[ -e "$OUT" ] && { echo "$OUT already exists"; exit 1; }
$B/ffmpeg.exe -v error -y -i $SRC -map 0:v -c copy -frames:v 5317 $C/v3-head.mp4
$B/ffmpeg.exe -v error -y -ss 88.610 -i $SRC -map 0:v -frames:v 2 -c:v libx264 -crf 1 $TAGS $C/v3-two.mp4
printf "file 'v3-two.mp4'\nduration 0.0333333\nfile 'end.mp4'\n" > $C/v3-a.txt
$B/ffmpeg.exe -v error -y -f concat -i $C/v3-a.txt -map 0:v -fps_mode cfr -r 60 -c:v libx264 -crf 18 -x264-params zones=0,1,q=6 $TAGS $C/v3-tail.mp4
printf "file 'v3-head.mp4'\nduration 88.6166667\nfile 'v3-tail.mp4'\n" > $C/v3-b.txt
$B/ffmpeg.exe -v error -n -f concat -i $C/v3-b.txt -i $SRC -map 0:v -map 1:a -c copy -video_track_timescale 90000 -movflags +faststart $OUT
