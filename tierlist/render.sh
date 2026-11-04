#!/usr/bin/env bash
# Genera el video final sin tocar el color del original:
# 1) Remotion renderiza solo la tabla y las fotos con fondo transparente.
# 2) ffmpeg la superpone al video original en YUV y conserva el rango limitado
#    (sin filtros ni conversión de color), con el audio copiado tal cual.
set -euo pipefail
cd "$(dirname "$0")"

OUT=../videos/tierlist-destinos-amigos-1080x1920.mp4
BROWSER_ARGS=()
if [ -n "${BROWSER:-}" ]; then BROWSER_ARGS=(--browser-executable="$BROWSER"); fi

mkdir -p out
npx remotion render Overlay out/overlay.mov "${BROWSER_ARGS[@]}"

ffmpeg -y -i public/video-base.mp4 -i out/overlay.mov \
  -filter_complex "[0:v][1:v]overlay=format=yuv420:eof_action=pass,format=yuv420p[v]" \
  -map "[v]" -map 0:a -c:a copy \
  -c:v libx264 -preset slow -crf 16 -profile:v high \
  -color_range tv \
  -movflags +faststart "$OUT"

echo "Listo: $OUT"
