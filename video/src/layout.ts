import { useVideoConfig } from "remotion";

/** Formato actual: horizontal/cuadrado usan un escenario de 1920×1080; vertical usa uno propio de 1080×1920. */
export const useLayout = () => {
  const { width, height } = useVideoConfig();
  const v = height > width;
  return { v, W: v ? 1080 : 1920, H: v ? 1920 : 1080 };
};
