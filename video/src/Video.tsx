import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, interpolate, useCurrentFrame } from "remotion";
import { Hook } from "./scenes/Hook";
import { Problem } from "./scenes/Problem";
import { Demo } from "./scenes/Demo";
import { Payoff } from "./scenes/Payoff";
import { SCENES, CLICKS, TOTAL, COLORS } from "./config";

export const Video: React.FC<{ audio?: boolean }> = ({ audio = true }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: COLORS.deep }}>
      <Sequence from={SCENES.hook.from} durationInFrames={SCENES.hook.dur}><Hook /></Sequence>
      <Sequence from={SCENES.problem.from} durationInFrames={SCENES.problem.dur}><Problem /></Sequence>
      <Sequence from={SCENES.demo.from} durationInFrames={SCENES.demo.dur}><Demo /></Sequence>
      <Sequence from={SCENES.payoff.from} durationInFrames={SCENES.payoff.dur}><Payoff /></Sequence>
      {audio && (
        <>
          <Audio src={staticFile("musica.wav")} volume={(fr) => interpolate(fr, [0, 12, TOTAL - 90, TOTAL], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
          {CLICKS.map((c) => (
            <Sequence key={c} from={c} durationInFrames={30}><Audio src={staticFile("clic.wav")} volume={0.8} /></Sequence>
          ))}
        </>
      )}
      {/* fundido desde negro de 6 cuadros al inicio, para que el primer cuadro no sea brusco */}
      <AbsoluteFill style={{ background: "#000", opacity: interpolate(f, [0, 6], [1, 0], { extrapolateRight: "clamp" }), pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};
