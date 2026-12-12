import React from "react";
import { COLORS } from "../config";

/** La puerta de Efatá Web en vectores. open: 0 (cerrada) → 1 (abierta como en el logo). */
export const DoorLogo: React.FC<{ size: number; open: number; glow?: number; floor?: number }> = ({ size, open, glow = 0, floor = 1 }) => {
  const a = open * 1.24; // ~71° como en el logo
  const ca = Math.cos(a), sa = Math.sin(a);
  // contorno de la hoja cerrada (bisagra en x=35)
  const pts: [number, number][] = [[35, 98], [35, 42]];
  for (let i = 0; i <= 24; i++) {
    const th = Math.PI - (Math.PI * i) / 24;
    pts.push([60 + 25 * Math.cos(th), 42 - 25 * Math.sin(th)]);
  }
  pts.push([85, 98]);
  const leaf = pts.map(([x, y]) => {
    const u = (x - 35) / 50;
    return [35 + 50 * u * ca, 70 + (y - 70) * (1 - 0.14 * u * sa)];
  });
  const d = "M" + leaf.map((p) => p[0].toFixed(2) + " " + p[1].toFixed(2)).join(" L") + " Z";
  const ku = 0.8, kx = 35 + 50 * ku * ca, ky = 70 + (60 - 70) * (1 - 0.14 * ku * sa);
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" style={{ overflow: "visible" }}>
      <defs>
        <radialGradient id="dl-in" cx="0.62" cy="0.62" r="0.7">
          <stop offset="0" stopColor="#FFF4D6" />
          <stop offset="0.45" stopColor={COLORS.gold2} />
          <stop offset="1" stopColor={COLORS.gold} />
        </radialGradient>
        <linearGradient id="dl-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={COLORS.gold} stopOpacity={0.75 * floor} />
          <stop offset="1" stopColor={COLORS.gold} stopOpacity="0" />
        </linearGradient>
        <radialGradient id="dl-glow">
          <stop offset="0" stopColor={COLORS.gold} stopOpacity="0.55" />
          <stop offset="1" stopColor={COLORS.gold} stopOpacity="0" />
        </radialGradient>
      </defs>
      {glow > 0 && <circle cx="60" cy="62" r="70" fill="url(#dl-glow)" opacity={glow} />}
      <path d={`M${50 - 14 * (1 - open)} 102H${87}L${106} ${102 + 16 * open}H${36}Z`} fill="url(#dl-floor)" opacity={open} />
      <path d="M30 98V42a30 30 0 0 1 60 0v56Z" fill={COLORS.gold} />
      <path d="M35 98V42a25 25 0 0 1 50 0v56Z" fill="url(#dl-in)" />
      <path d={d} fill={COLORS.navy2} />
      <circle cx={kx} cy={ky} r="2.6" fill={COLORS.gold} />
      <path d="M21 98.5h78" stroke={COLORS.gold} strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
};
