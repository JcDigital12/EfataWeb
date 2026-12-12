import React from "react";
import { interpolate } from "remotion";
import { EASE_INOUT } from "../theme";
import { STAGE_W, STAGE_H } from "../config";

export type CamKey = { f: number; s: number; x?: number; y?: number };

/** Una cámara por escena: escala y punto de enfoque con easy ease, más un micro-empuje constante. */
export const Camera: React.FC<{ frame: number; keys: CamKey[]; len: number; push?: number; children: React.ReactNode }> = ({ frame, keys, len, push = 0.02, children }) => {
  const fs = keys.map((k) => k.f);
  const opt = { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_INOUT } as const;
  const pick = (vals: number[]) => (keys.length === 1 ? vals[0] : interpolateSeg(frame, fs, vals));
  const s = pick(keys.map((k) => k.s)) * interpolate(frame, [0, len], [1, 1 + push], opt);
  const x = pick(keys.map((k) => k.x ?? STAGE_W / 2));
  const y = pick(keys.map((k) => k.y ?? STAGE_H / 2));
  return (
    <div style={{ position: "absolute", inset: 0, transformOrigin: "0 0", transform: `translate(${STAGE_W / 2}px, ${STAGE_H / 2}px) scale(${s}) translate(${-x}px, ${-y}px)` }}>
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
