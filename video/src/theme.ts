import { Easing, interpolate, spring } from "remotion";
import { FPS } from "./config";
import { continueRender, delayRender, staticFile } from "remotion";

// Fuentes guardadas en public/fonts: se cargan antes del primer cuadro (delayRender hasta que estén listas).
export const DISPLAY = "EW Jakarta";
export const SANS = "EW Inter";
const FACES: [string, string, string, string][] = [
  [DISPLAY, "PlusJakartaSans-latin.woff2", "400 800", "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD"],
  [DISPLAY, "PlusJakartaSans-latin-ext.woff2", "400 800", "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF"],
  [SANS, "Inter-latin.woff2", "400 600", "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD"],
  [SANS, "Inter-latin-ext.woff2", "400 600", "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF"],
];
if (typeof document !== "undefined" && !(window as any).__ewFonts) {
  (window as any).__ewFonts = true;
  const handle = delayRender("Cargando fuentes de la marca");
  const loads = FACES.map(([family, file, weight, range]) => {
    const face = new FontFace(family, `url(${staticFile("fonts/" + file)}) format("woff2")`, { weight, unicodeRange: range });
    document.fonts.add(face);
    return face.load();
  });
  // Fuerza la carga de cada peso que usa el video y espera a document.fonts.ready.
  Promise.all(loads)
    .then(() => Promise.all(["400", "500", "600", "700", "800"].flatMap((w) => [document.fonts.load(`${w} 40px "${DISPLAY}"`, "Efatá¿¡ñ"), document.fonts.load(`${w} 40px "${SANS}"`, "Efatá¿¡ñ")])))
    .then(() => document.fonts.ready)
    .then(() => continueRender(handle))
    .catch((e) => { console.error(e); });
}

export const EASE_INOUT = Easing.bezier(0.65, 0, 0.35, 1);
export const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const EASE_IN = Easing.bezier(0.55, 0, 1, 0.45);

const clampOpts = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Entrada de ~0.5 s con un pequeño rebote (spring, damping 14). */
export const enter = (frame: number, start: number, opts: { damping?: number; dur?: number } = {}) =>
  spring({ frame: frame - start, fps: FPS, config: { damping: opts.damping ?? 14, stiffness: 140, mass: 0.7 }, durationInFrames: opts.dur ?? 30 });

/** Salida: 60 % de la entrada (18 cuadros), ease-in. Devuelve 0→1. */
export const exit = (frame: number, start: number, dur = 18) =>
  interpolate(frame, [start, start + dur], [0, 1], { ...clampOpts, easing: EASE_IN });

/** Interpolación con easing y límites. */
export const ease = (frame: number, input: number[], output: number[], easing = EASE_INOUT) =>
  interpolate(frame, input, output, { ...clampOpts, easing });

/** Presión de clic: 1 → 0.96 → 1 en 8 cuadros. */
export const press = (frame: number, at: number, depth = 0.04) => {
  if (frame < at || frame > at + 8) return 1;
  const t = (frame - at) / 8;
  return 1 - depth * Math.sin(Math.PI * t);
};

/** Deriva lenta para que nada se detenga del todo. */
export const drift = (frame: number, len: number, amt = 0.02) => ease(frame, [0, len], [1, 1 + amt]);
