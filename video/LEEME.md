# Video de lanzamiento de Efatá Web (30 s)

Todo el video está hecho en código con Remotion: no hay capturas de pantalla, cada pantalla es vectorial.

## Archivos listos
- `out/efataweb-lanzamiento-16x9.mp4`: video principal 1920 × 1080, 60 fps
- `out/efataweb-lanzamiento-9x16.mp4`: para Reels, TikTok e historias (1080 × 1920)
- `out/efataweb-lanzamiento-1x1.mp4`: para el feed de Instagram y Facebook (1080 × 1080)
- `out/efataweb-portada-reel.png`: portada para el Reel (1080 × 1920)
- `out/marcos-de-estilo/`: dos marcos de estilo y una imagen fija por escena
- `docs/`: mensaje para el fundador, resumen y guion gráfico

## Cambiar textos, números o colores
Todo está en `src/config.ts`. Cambia la línea y vuelve a renderizar.
Los tiempos de cada escena y de cada sonido están en `src/timing.json`.

## Volver a renderizar (en una computadora con Node y Python instalados)
```bash
npm install
bash scripts/render-all.sh
```
Ese comando crea el sonido, los tres videos, la portada y las imágenes fijas.
En tu computadora borra la línea `setBrowserExecutable` de `remotion.config.ts`: Remotion descarga su propio navegador.

## Música y efectos
`scripts/audio.py` crea `public/banda.wav` en código (sin voz): la música y todos los efectos (whoosh, teclado, clics, pops, campanitas, contador y golpe final) ya mezclados.
Lee los tiempos de `src/timing.json`, así que si cambias un tiempo ahí, el sonido se mueve con la imagen.
