#!/bin/bash
# Renderiza las tres versiones del video.
set -e
cd "$(dirname "$0")/.."
npx remotion render src/index.ts Lanzamiento out/efataweb-lanzamiento-16x9.mp4 --concurrency=4
npx remotion render src/index.ts Vertical out/efataweb-lanzamiento-9x16.mp4 --concurrency=4
npx remotion render src/index.ts Cuadrado out/efataweb-lanzamiento-1x1.mp4 --concurrency=4
echo "LISTO"
