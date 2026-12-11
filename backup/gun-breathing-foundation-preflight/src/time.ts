import { useCurrentFrame, useVideoConfig } from "remotion";

// Animation clock in "beats" of 1/30 s. At 30 fps a beat is a frame (V1 is
// unchanged); at 60 fps every frame samples the motion at its own time
// (half beats), so 60 fps renders are native, not interpolated.
export const BEAT_FPS = 30;
export const useBeat = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (frame * BEAT_FPS) / fps;
};
