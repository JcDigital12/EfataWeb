import React from "react";
import { interpolate } from "remotion";
import { enter, exit, ease, EASE_OUT } from "../theme";
import { COLORS } from "../config";

/**
 * Titular cinético palabra por palabra; "|" = salto de línea. La última línea va en dorado.
 * lineStarts: cuadro de entrada de cada línea (un valor negativo = ya está en pantalla en el cuadro 0).
 * underline: cuadro en que se dibuja una raya dorada bajo la última línea.
 */
export const Words: React.FC<{ frame: number; words: string[]; start?: number; lineStarts?: number[]; gap?: number; out?: number; size: number; align?: "center" | "left"; font: string; underline?: number }> = ({ frame, words, start = 0, lineStarts, gap = 4, out, size, align = "center", font, underline }) => {
  const lines: string[][] = [[]];
  words.forEach((w) => (w === "|" ? lines.push([]) : lines[lines.length - 1].push(w)));
  let idx = 0;
  return (
    <div style={{ fontFamily: font, fontWeight: 800, fontSize: size, lineHeight: 1.08, letterSpacing: "-0.03em", textAlign: align }}>
      {lines.map((ln, li) => {
        const gold = lines.length > 1 && li === lines.length - 1;
        const base = lineStarts ? lineStarts[li] : start;
        const u = underline !== undefined && gold ? ease(frame, [underline, underline + 26], [0, 1], EASE_OUT) : 0;
        return (
          <div key={li} style={{ whiteSpace: "nowrap" }}>
            <span style={{ position: "relative", display: "inline-block" }}>
              {ln.map((w, wi) => {
                const st = lineStarts ? base + wi * gap : start + idx * gap;
                const p = enter(frame, st);
                const o = out !== undefined ? exit(frame, out + idx * 1.5) : 0;
                idx++;
                return (
                  <span key={wi} style={{ display: "inline-block", marginRight: wi === ln.length - 1 ? 0 : size * 0.26, opacity: Math.min(1, p * 1.4) * (1 - o),
                    transform: `translateY(${interpolate(p, [0, 1], [size * 0.6, 0]) - o * size * 0.5}px)`, color: gold ? COLORS.gold : COLORS.white }}>{w}</span>
                );
              })}
              {u > 0 && (
                <span style={{ position: "absolute", left: 0, bottom: -size * 0.1, height: Math.max(6, size * 0.07), width: `${u * 100}%`, borderRadius: 99,
                  background: `linear-gradient(90deg, ${COLORS.gold}, ${COLORS.gold2})`, boxShadow: "0 0 18px rgba(241,175,52,.6)", opacity: out !== undefined ? 1 - exit(frame, out) : 1 }} />
              )}
            </span>
          </div>
        );
      })}
    </div>
  );
};
