import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { useLayout } from "../layout";

/** Escenario fijo centrado en el lienzo: 1920×1080 en 16:9 y 1:1, 1080×1920 en 9:16. */
export const Stage: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { width, height } = useVideoConfig();
  const { W, H } = useLayout();
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div style={{ position: "absolute", width: W, height: H, left: (width - W) / 2, top: (height - H) / 2 }}>
        {children}
      </div>
    </AbsoluteFill>
  );
};
