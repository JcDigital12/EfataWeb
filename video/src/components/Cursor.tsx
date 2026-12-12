import React from "react";
import { interpolate } from "remotion";
import { EASE_INOUT } from "../theme";

export type Leg = { from: [number, number]; to: [number, number]; start: number; end: number; bend?: number };

/** Posición del cursor: arcos (bezier cuadrática, control desplazado ~15 %), easing y pequeño rebote al llegar. */
export function cursorPos(frame: number, legs: Leg[]): [number, number] {
  let pos = legs[0].from;
  for (const l of legs) {
    if (frame < l.start) break;
    const t = interpolate(frame, [l.start, l.end], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_INOUT });
    const [x0, y0] = l.from, [x1, y1] = l.to;
    const dx = x1 - x0, dy = y1 - y0, d = Math.hypot(dx, dy) || 1;
    const b = (l.bend ?? 0.15) * d;
    const cx = (x0 + x1) / 2 - (dy / d) * b, cy = (y0 + y1) / 2 + (dx / d) * b;
    let x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1;
    let y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * y1;
    // asentarse con un rebote mínimo, como una mano real
    const after = frame - l.end;
    if (after > 0 && after < 18) {
      const o = Math.sin((after / 18) * Math.PI * 2) * Math.exp(-after / 6) * 5;
      x += (dx / d) * o; y += (dy / d) * o;
    }
    pos = [x, y];
  }
  return pos;
}

export const Cursor: React.FC<{ x: number; y: number; scale?: number; opacity?: number }> = ({ x, y, scale = 1, opacity = 1 }) => (
  <svg width={44} height={52} viewBox="0 0 22 26" style={{ position: "absolute", left: x - 4, top: y - 3, transform: `scale(${scale})`, transformOrigin: "4px 3px", opacity, filter: "drop-shadow(0 6px 10px rgba(0,0,0,.45))", zIndex: 50 }}>
    <path d="M2 1.5 L2 20 L7 15.5 L10.5 23.5 L14 22 L10.6 14.2 L17.5 14.2 Z" fill="#fff" stroke="#0A2543" strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);

/** Duda antes del clic: pequeña deriva mientras el cursor espera sobre el botón. */
export const hesitate = (frame: number, from: number, to: number): [number, number] => {
  if (frame < from || frame > to) return [0, 0];
  const t = (frame - from) / (to - from);
  return [Math.sin(t * Math.PI * 1.5) * 4, Math.sin(t * Math.PI) * -3];
};

/** Escala del cursor al hacer clic. */
export const cursorPress = (frame: number, at: number) => (frame >= at && frame <= at + 8 ? 1 - 0.15 * Math.sin((Math.PI * (frame - at)) / 8) : 1);
