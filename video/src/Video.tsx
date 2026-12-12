import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, interpolate } from "remotion";
import { Hook } from "./scenes/Hook";
import { Problem } from "./scenes/Problem";
import { Demo } from "./scenes/Demo";
import { Payoff } from "./scenes/Payoff";
import { Grain, Sweep } from "./components/Finish";
import { SCENES, TOTAL, COLORS, TIMING } from "./config";

// Cortes con barrido de luz dorada (cuadros globales): entre escenas y entre las partes de la recompensa.
const SWEEPS = [TIMING.problem[0], TIMING.demo[0], TIMING.payoff[0], TIMING.payoff[0] + TIMING.payoffParts.work, TIMING.payoff[0] + TIMING.payoffParts.dash, TIMING.payoff[0] + TIMING.payoffParts.logo];

export const Video: React.FC<{ audio?: boolean }> = ({ audio = true }) => (
  <AbsoluteFill style={{ background: COLORS.deep }}>
    <Sequence from={SCENES.hook.from} durationInFrames={SCENES.hook.dur}><Hook /></Sequence>
    <Sequence from={SCENES.problem.from} durationInFrames={SCENES.problem.dur}><Problem /></Sequence>
    <Sequence from={SCENES.demo.from} durationInFrames={SCENES.demo.dur}><Demo /></Sequence>
    <Sequence from={SCENES.payoff.from} durationInFrames={SCENES.payoff.dur}><Payoff /></Sequence>
    {SWEEPS.map((at) => <Sweep key={at} at={at} />)}
    <Grain />
    {/* Música y efectos ya mezclados en un solo archivo (scripts/audio.py, sincronizado con src/timing.json) */}
    {audio && <Audio src={staticFile("banda.wav")} volume={(fr) => interpolate(fr, [TOTAL - 60, TOTAL], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />}
  </AbsoluteFill>
);
