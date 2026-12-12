import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Background } from "../components/Background";
import { Camera } from "../components/Camera";
import { Stage } from "../components/Stage";
import { Words } from "../components/Words";
import { COPY, COLORS } from "../config";
import { DISPLAY, enter, exit } from "../theme";
import { useLayout } from "../layout";

// Escena 1 · Gancho (0–150). El titular ya está en pantalla en el cuadro 0: nada de fundido desde negro.
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const { v } = useLayout();
  const icon = enter(f, -30);
  const iconOut = exit(f, 128);
  // la lupa "busca": un pequeño círculo de exploración
  const sx = Math.sin(f / 11) * 10, sy = Math.cos(f / 13) * 6;
  const ring = (f % 50) / 50;
  const iconSize = v ? 140 : 96;
  return (
    <AbsoluteFill>
      <Background seed="hook" glowX={0.5} glowY={v ? 0.42 : 0.45} />
      <Stage>
        <Camera frame={f} len={150} keys={[{ f: 0, s: 1 }]} push={0.05}>
          <div style={{ position: "absolute", left: 0, right: 0, top: v ? 520 : 240, display: "flex", justifyContent: "center", opacity: icon * (1 - iconOut), transform: `translate(${sx}px, ${sy - iconOut * 40}px)` }}>
            <div style={{ position: "relative", width: iconSize, height: iconSize }}>
              <div style={{ position: "absolute", inset: -iconSize * 0.2, borderRadius: "50%", border: `2px solid ${COLORS.gold}`, opacity: (1 - ring) * 0.6, transform: `scale(${0.7 + ring * 0.6})` }} />
              <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none" stroke={COLORS.gold} strokeWidth="1.8" strokeLinecap="round" style={{ filter: "drop-shadow(0 0 14px rgba(241,175,52,.5))" }}>
                <circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" />
              </svg>
            </div>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: v ? 760 : 400, display: "flex", justifyContent: "center" }}>
            {v ? (
              <Words frame={f} words={COPY.hookV} lineStarts={[-40, -36, 8]} out={132} size={124} font={DISPLAY} underline={30} />
            ) : (
              <Words frame={f} words={COPY.hook} lineStarts={[-40, 8]} out={132} size={86} font={DISPLAY} underline={30} />
            )}
          </div>
        </Camera>
      </Stage>
    </AbsoluteFill>
  );
};
