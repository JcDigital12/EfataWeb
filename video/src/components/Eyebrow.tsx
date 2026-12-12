import React from "react";
import { COLORS } from "../config";
import { SANS } from "../theme";

/** Etiqueta pequeña en píldora dorada (p. ej. "Paso 1 · Me escribes"). */
export const Eyebrow: React.FC<{ text: string; p: number; out?: number; scale?: number; style?: React.CSSProperties }> = ({ text, p, out = 0, scale = 1, style }) => (
  <div style={{ display: "flex", justifyContent: "center", ...style }}>
    <div style={{ fontFamily: SANS, fontSize: 22 * scale, fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", color: COLORS.gold, whiteSpace: "nowrap",
      border: "1.5px solid rgba(241,175,52,.45)", background: "rgba(241,175,52,.08)", borderRadius: 99, padding: `${10 * scale}px ${24 * scale}px`,
      opacity: Math.min(1, p * 1.4) * (1 - out), transform: `translateY(${(1 - p) * 20 - out * 20}px)` }}>{text}</div>
  </div>
);
