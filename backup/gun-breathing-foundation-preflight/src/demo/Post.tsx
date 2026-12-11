import { useThree } from "@react-three/fiber";
import { Bloom, BrightnessContrast, EffectComposer, HueSaturation, Vignette } from "@react-three/postprocessing";
import React, { useEffect, useState } from "react";
import { continueRender, delayRender } from "remotion";

// Cinematic finish used by every 3D shot: glow on lights and windows,
// a little extra saturation and contrast, darkened corners.
// Everything here is a pure function of the rendered frame, so it is safe
// for frame-by-frame rendering.
export const Post: React.FC<{ bloom?: number; vignette?: number; saturation?: number }> = ({
  bloom = 0.9,
  vignette = 0.55,
  saturation = 0.12,
}) => (
  <>
    <EffectComposer multisampling={4}>
      <Bloom mipmapBlur luminanceThreshold={0.92} luminanceSmoothing={0.2} intensity={bloom} radius={0.7} />
      <HueSaturation saturation={saturation} />
      <BrightnessContrast contrast={0.08} />
      <Vignette offset={0.28} darkness={vignette} />
    </EffectComposer>
    <RedrawWhenReady />
  </>
);

// The canvas draws once when the shot mounts, before the effect chain exists,
// which leaves that frame black. Redraw once the chain is set up, and hold
// the screenshot until then.
const RedrawWhenReady: React.FC = () => {
  const advance = useThree((s) => s.advance);
  const [handle] = useState(() => delayRender("post-processing ready"));
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      advance(performance.now());
      continueRender(handle);
    });
    return () => cancelAnimationFrame(id);
  }, [advance, handle]);
  return null;
};
