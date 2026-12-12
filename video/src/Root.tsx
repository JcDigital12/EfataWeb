import React from "react";
import { Composition } from "remotion";
import { Video } from "./Video";
import { FPS, TOTAL } from "./config";

export const Root: React.FC = () => (
  <>
    <Composition id="Lanzamiento" component={Video} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} />
    <Composition id="Vertical" component={Video} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
    <Composition id="Cuadrado" component={Video} durationInFrames={TOTAL} fps={FPS} width={1080} height={1080} />
  </>
);
