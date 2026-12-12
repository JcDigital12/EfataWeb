import React from "react";
import { interpolate } from "remotion";
import { enter, exit } from "../theme";
import { COLORS } from "../config";

/** Titular cinético: palabra por palabra con rebote; "|" = salto de línea. La línea 2 va en dorado. */
export const Words: React.FC<{ frame: number; words: string[]; start: number; gap?: number; out?: number; size: number; align?: "center" | "left"; font: string }> = ({ frame, words, start, gap = 4, out, size, align = "center", font }) => {
  let line = 0, idx = 0;
  const lines: React.ReactNode[][] = [[]];
  words.forEach((w, i) => {
    if (w === "|") { line++; lines.push([]); return; }
    const p = enter(frame, start + idx * gap);
    const o = out !== undefined ? exit(frame, out + idx * 1.5) : 0;
    idx++;
    const last = i === words.length - 1 || words[i + 1] === "|";
    lines[line].push(
      <span key={i} style={{ display: "inline-block", marginRight: last ? 0 : size * 0.26, opacity: Math.min(1, p * 1.4) * (1 - o),
        transform: `translateY(${interpolate(p, [0, 1], [size * 0.6, 0]) - o * size * 0.5}px)`, color: line === 1 ? COLORS.gold : COLORS.white }}>{w}</span>
    );
  });
  return (
    <div style={{ fontFamily: font, fontWeight: 800, fontSize: size, lineHeight: 1.08, letterSpacing: "-0.03em", textAlign: align }}>
      {lines.map((l, i) => <div key={i} style={{ whiteSpace: "nowrap" }}>{l}</div>)}
    </div>
  );
};
