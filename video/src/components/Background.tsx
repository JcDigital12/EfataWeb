import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../config";

/** Fondo tecnológico atmosférico: degradados, retícula en perspectiva, arcos, partículas y luz dorada. Parallax suave. */
export const Background: React.FC<{ glowX?: number; glowY?: number; intensity?: number; seed?: string; grid?: boolean }> = ({ glowX = 0.62, glowY = 0.42, intensity = 1, seed = "a", grid = true }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const t = frame / 60;
  const par = (k: number) => Math.sin(t * 0.25) * 12 * k;
  const particles = new Array(46).fill(0).map((_, i) => {
    const x = random(seed + "x" + i) * width;
    const y0 = random(seed + "y" + i) * height;
    const sp = 6 + random(seed + "s" + i) * 18;
    const y = ((y0 - t * sp) % height + height) % height;
    const r = 1 + random(seed + "r" + i) * 2.6;
    const o = 0.15 + random(seed + "o" + i) * 0.45;
    const tw = 0.6 + 0.4 * Math.sin(t * (1 + random(seed + "w" + i) * 2) + i);
    return { x: x + par(0.6), y, r, o: o * tw };
  });
  const gridShift = (t * 18) % 80;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(120% 90% at ${glowX * 100}% ${glowY * 100}%, #123663 0%, ${COLORS.navy} 45%, ${COLORS.deep} 100%)` }}>
      {/* luz dorada */}
      <AbsoluteFill style={{ background: `radial-gradient(42% 38% at ${glowX * 100}% ${glowY * 100}%, rgba(241,175,52,${0.16 * intensity}), transparent 70%)`, transform: `translate(${par(1)}px, ${par(0.5)}px)` }} />
      {/* retícula en perspectiva */}
      {grid && (
        <div style={{ position: "absolute", left: "-25%", right: "-25%", bottom: "-8%", height: "58%", transform: "perspective(700px) rotateX(62deg)", transformOrigin: "50% 100%", opacity: 0.5,
          backgroundImage: `linear-gradient(rgba(241,175,52,.16) 1.5px, transparent 1.5px), linear-gradient(90deg, rgba(120,160,220,.12) 1.5px, transparent 1.5px)`,
          backgroundSize: "80px 80px", backgroundPosition: `0 ${gridShift}px`,
          maskImage: "linear-gradient(to top, black 10%, transparent 85%)", WebkitMaskImage: "linear-gradient(to top, black 10%, transparent 85%)" }} />
      )}
      {/* arcos de la marca */}
      {[-1, 1].map((side) => (
        <div key={side} style={{ position: "absolute", bottom: -height * 0.12, [side < 0 ? "left" : "right"]: width * 0.04, width: Math.min(width, height) * 0.3, aspectRatio: "3 / 5",
          border: "14px solid rgba(255,255,255,.045)", borderBottom: 0, borderRadius: "999px 999px 0 0", transform: `translateY(${par(-1.2)}px)` } as React.CSSProperties} />
      ))}
      {/* partículas */}
      <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
        {particles.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={p.r} fill={i % 3 === 0 ? COLORS.gold : "#9FC0FF"} opacity={p.o} />
        ))}
      </svg>
      {/* viñeta */}
      <AbsoluteFill style={{ background: "radial-gradient(80% 80% at 50% 50%, transparent 55%, rgba(0,0,0,.45) 100%)" }} />
    </AbsoluteFill>
  );
};
