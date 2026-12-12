# Video de lanzamiento de Efatá Web (30 s)

Todo el video está hecho en código con Remotion: no hay capturas de pantalla, cada pantalla es vectorial.

## Archivos listos
- `out/efataweb-lanzamiento-16x9.mp4`: video principal 1920 × 1080, 60 fps
- `out/efataweb-lanzamiento-9x16.mp4`: para Reels, TikTok e historias (1080 × 1920)
- `out/efataweb-lanzamiento-1x1.mp4`: para el feed de Instagram y Facebook (1080 × 1080)
- `out/marcos-de-estilo/`: dos marcos de estilo y una imagen fija por escena
- `docs/`: mensaje para el fundador, resumen y guion gráfico

## Cambiar textos, números o colores
Todo está en `src/config.ts`. Cambia la línea y vuelve a renderizar.

## Volver a renderizar (en una computadora con Node instalado)
```bash
npm install
npx remotion render src/index.ts Lanzamiento out/efataweb-lanzamiento-16x9.mp4
npx remotion render src/index.ts Vertical out/efataweb-lanzamiento-9x16.mp4
npx remotion render src/index.ts Cuadrado out/efataweb-lanzamiento-1x1.mp4
```
En tu computadora borra la línea `setBrowserExecutable` de `remotion.config.ts`: Remotion descarga su propio navegador.

## Música y clics
`scripts/audio.py` genera `public/musica.wav` y `public/clic.wav` en código (sin voz).
Los cuadros donde suenan los clics están en `CLICKS` dentro de `src/config.ts`.
