import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { STAGE_W, STAGE_H } from "../config";

/** Escenario fijo de 1920×1080 centrado en cualquier lienzo (16:9, 9:16, 1:1). */
export const Stage: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div style={{ position: "absolute", width: STAGE_W, height: STAGE_H, left: (width - STAGE_W) / 2, top: (height - STAGE_H) / 2 }}>
        {children}
      </div>
    </AbsoluteFill>
  );
};
