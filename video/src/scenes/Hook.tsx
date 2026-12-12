import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Background } from "../components/Background";
import { Camera } from "../components/Camera";
import { Stage } from "../components/Stage";
import { Words } from "../components/Words";
import { COPY, COLORS } from "../config";
import { DISPLAY, enter, exit } from "../theme";

// Escena 1 · Gancho (0–150)
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const icon = enter(f, 4);
  const iconOut = exit(f, 128);
  const pulse = 1 + 0.05 * Math.sin(f / 9);
  return (
    <AbsoluteFill>
      <Background seed="hook" glowX={0.5} glowY={0.45} />
      <Stage>
        <Camera frame={f} len={150} keys={[{ f: 0, s: 1 }]} push={0.04}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 250, display: "flex", justifyContent: "center", opacity: icon * (1 - iconOut), transform: `translateY(${(1 - icon) * 30 - iconOut * 40}px) scale(${pulse})` }}>
            <svg width="96" height="96" viewBox="0 0 24 24" fill="none" stroke={COLORS.gold} strokeWidth="1.8" strokeLinecap="round">
              <circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" />
            </svg>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 400, display: "flex", justifyContent: "center" }}>
            <Words frame={f} words={COPY.hook} start={12} out={132} size={88} font={DISPLAY} />
          </div>
        </Camera>
      </Stage>
    </AbsoluteFill>
  );
};
