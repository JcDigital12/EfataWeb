import React from "react";
import { interpolate } from "remotion";
import { EASE_INOUT } from "../theme";
import { useLayout } from "../layout";

export type CamKey = { f: number; s: number; x?: number; y?: number };

/** Transformación de cámara (también la usa el cursor para seguir exactamente lo que se ve). */
export function camTransform(frame: number, keys: CamKey[], W: number, H: number, len = 0, push = 0) {
  const fs = keys.map((k) => k.f);
  const pick = (vals: number[]) => (keys.length === 1 ? vals[0] : interpolateSeg(frame, fs, vals));
  const p = len > 0 ? interpolate(frame, [0, len], [1, 1 + push], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_INOUT }) : 1;
  const s = pick(keys.map((k) => k.s)) * p;
  const x = pick(keys.map((k) => k.x ?? W / 2));
  const y = pick(keys.map((k) => k.y ?? H / 2));
  return `translate(${W / 2}px, ${H / 2}px) scale(${s}) translate(${-x}px, ${-y}px)`;
}

/** Una cámara por escena: escala y punto de enfoque con easy ease, más un micro-empuje constante. */
export const Camera: React.FC<{ frame: number; keys: CamKey[]; len: number; push?: number; children: React.ReactNode }> = ({ frame, keys, len, push = 0.02, children }) => {
  const { W, H } = useLayout();
  return (
    <div style={{ position: "absolute", inset: 0, transformOrigin: "0 0", transform: camTransform(frame, keys, W, H, len, push) }}>
      {children}
    </div>
  );
};

// Easy ease en cada tramo entre llaves (no una curva sobre todo el rango).
function interpolateSeg(frame: number, fs: number[], vals: number[]) {
  if (frame <= fs[0]) return vals[0];
  for (let i = 0; i < fs.length - 1; i++) {
    if (frame <= fs[i + 1]) {
      return interpolate(frame, [fs[i], fs[i + 1]], [vals[i], vals[i + 1]], { easing: EASE_INOUT, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    }
  }
  return vals[vals.length - 1];
}
