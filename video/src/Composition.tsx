import { Composition } from "remotion";
import { Demo, DEMO_FRAMES, FPS } from "./demo/Demo";

// Vertical short, per phan-tich/STYLE.md. Always prove a style with a short
// demo before making the full video.
export const MyComposition = () => {
  return (
    <Composition
      id="Demo"
      component={Demo}
      durationInFrames={DEMO_FRAMES}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};
