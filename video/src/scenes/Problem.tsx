import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Background } from "../components/Background";
import { Camera } from "../components/Camera";
import { Stage } from "../components/Stage";
import { Words } from "../components/Words";
import { SearchPhone } from "../components/SearchPhone";
import { COPY } from "../config";
import { DISPLAY, exit } from "../theme";
import { useLayout } from "../layout";

// Escena 2 · Problema (150–300 global): alguien busca "catering cerca de mí" y tu negocio no aparece.
export const Problem: React.FC = () => {
  const f = useCurrentFrame();
  const { v } = useLayout();
  const out = exit(f, 130);
  return (
    <AbsoluteFill>
      <Background seed="prob" glowX={0.35} glowY={0.5} intensity={0.7} />
      <Stage>
        <Camera frame={f} len={150} keys={v ? [{ f: 0, s: 1 }, { f: 150, s: 1.04, y: 1000 }] : [{ f: 0, s: 1, x: 960 }, { f: 150, s: 1.04, x: 930 }]}>
          <div style={{ position: "absolute", left: v ? 375 : 450, top: v ? 640 : 180, transformOrigin: "50% 0", scale: v ? "1.5" : "1" } as React.CSSProperties}>
            <SearchPhone f={f} mode="problem" opacity={1 - out} y={-out * 40} />
          </div>
          <div style={{ position: "absolute", left: v ? 0 : 840, right: v ? 0 : undefined, top: v ? 330 : 410, width: v ? undefined : 600 }}>
            <Words frame={f} words={COPY.problem} start={30} out={130} size={v ? 96 : 56} align={v ? "center" : "left"} font={DISPLAY} />
          </div>
        </Camera>
      </Stage>
    </AbsoluteFill>
  );
};
