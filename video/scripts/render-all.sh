#!/bin/bash
# Renderiza las tres versiones del video, la portada del Reel y las imágenes fijas de cada escena.
set -e
cd "$(dirname "$0")/.."
python3 scripts/audio.py
npx remotion render src/index.ts Lanzamiento out/efataweb-lanzamiento-16x9.mp4 --concurrency=4
npx remotion render src/index.ts Vertical out/efataweb-lanzamiento-9x16.mp4 --concurrency=4
npx remotion render src/index.ts Cuadrado out/efataweb-lanzamiento-1x1.mp4 --concurrency=4
# imágenes fijas (16:9) y portada (9:16)
D=out/marcos-de-estilo; T=out/stills-tmp
rm -f "$D"/*.png
rm -rf "$T" && mkdir -p "$D"
node scripts/stills.mjs Lanzamiento "$T" 60 250 720 860 990 1120 1300 1500 1760
node scripts/stills.mjs Portada "$T" 0
mv "$T/Lanzamiento-0060.png" "$D/escena-1-gancho.png"
mv "$T/Lanzamiento-0250.png" "$D/escena-2-problema.png"
mv "$T/Lanzamiento-0720.png" "$D/escena-3a-chat-whatsapp.png"
mv "$T/Lanzamiento-0860.png" "$D/marco-de-estilo-1-conectar.png"
mv "$T/Lanzamiento-0990.png" "$D/escena-3b-servicios.png"
mv "$T/Lanzamiento-1120.png" "$D/escena-4a-la-respuesta-busqueda.png"
mv "$T/Lanzamiento-1300.png" "$D/escena-4b-trabajo-real.png"
mv "$T/Lanzamiento-1500.png" "$D/escena-4c-tablero.png"
mv "$T/Lanzamiento-1760.png" "$D/marco-de-estilo-2-logo.png"
mv "$T/Portada-0000.png" out/efataweb-portada-reel.png
rm -rf "$T"
echo "LISTO"
