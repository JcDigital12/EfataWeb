// Renderiza cuadros clave como imágenes fijas (revisión de solapes y bordes).
// Uso: node scripts/stills.mjs <composición> <carpeta> <cuadro> [cuadro...]
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";

const [comp = "Lanzamiento", dir = "out/stills", ...frames] = process.argv.slice(2);
const browserExecutable = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
fs.mkdirSync(dir, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const composition = await selectComposition({ serveUrl, id: comp, browserExecutable });
for (const fr of frames) {
  const out = path.join(dir, `${comp}-${String(fr).padStart(4, "0")}.png`);
  await renderStill({ serveUrl, composition, frame: Number(fr), output: out, browserExecutable, imageFormat: "png" });
  console.log(out);
}
