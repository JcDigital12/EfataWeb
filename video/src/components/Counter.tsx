import React from "react";
import { Easing, interpolate } from "remotion";

/** Contador que sube en ~1 s con ease-out; nunca salta al valor final. */
export const Counter: React.FC<{ frame: number; start: number; to: number; dur?: number; style?: React.CSSProperties }> = ({ frame, start, to, dur = 60, style }) => {
  const v = interpolate(frame, [start, start + dur], [0, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const n = Math.round(v);
  const settle = frame >= start + dur && frame < start + dur + 10 ? 1 + 0.04 * Math.sin((Math.PI * (frame - start - dur)) / 10) : 1;
  return <span style={{ display: "inline-block", fontVariantNumeric: "tabular-nums", transform: `scale(${settle})`, ...style }}>{n}</span>;
};
