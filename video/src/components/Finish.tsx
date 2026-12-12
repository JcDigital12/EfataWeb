import React from "react";
import { AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { EASE_INOUT } from "../theme";

/** Barrido de luz dorada en diagonal centrado en el cuadro "at" (transición entre escenas). */
export const Sweep: React.FC<{ at: number; len?: number }> = ({ at, len = 26 }) => {
  const f = useCurrentFrame();
  if (f < at - len / 2 || f > at + len / 2) return null;
  const t = interpolate(f, [at - len / 2, at + len / 2], [0, 1], { easing: EASE_INOUT });
  const flash = Math.max(0, 1 - Math.abs(f - at) / 7);
  return (
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "screen" }}>
      <AbsoluteFill style={{ background: "linear-gradient(105deg, transparent 38%, rgba(241,175,52,.25) 44%, rgba(255,236,190,.95) 50%, rgba(241,175,52,.25) 56%, transparent 62%)",
        backgroundSize: "300% 100%", backgroundPosition: `${100 - t * 100}% 0` }} />
      <AbsoluteFill style={{ background: "radial-gradient(70% 70% at 50% 50%, rgba(255,214,140,.55), rgba(241,175,52,.15) 60%, transparent)", opacity: flash * 0.55 }} />
    </AbsoluteFill>
  );
};

/** Grano de película sutil: una textura de ruido que salta de posición en cada cuadro. */
export const Grain: React.FC<{ opacity?: number }> = ({ opacity = 0.07 }) => {
  const f = useCurrentFrame();
  const ox = Math.floor(random("gx" + f) * 480), oy = Math.floor(random("gy" + f) * 480);
  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden", mixBlendMode: "overlay", opacity }}>
      <Img src={staticFile("grano.png")} style={{ position: "absolute", left: -ox, top: -oy, width: 2400, height: 2400, imageRendering: "auto" }} />
    </AbsoluteFill>
  );
};
