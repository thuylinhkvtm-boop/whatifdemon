import { useThree } from "@react-three/fiber";
import { cloneElement, useEffect, useMemo, useState } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { cancelRender, continueRender, delayRender } from "remotion";
import * as THREE from "three";

// Turns a React SVG element into a Three.js texture. Must be used inside a
// <ThreeCanvas>. Remotion's canvas only redraws when the frame changes, so
// once the texture is in the scene we redraw once (advance) and only then
// let the render continue — otherwise the screenshot misses the sprite.
export const useSvgTexture = (
  element: React.ReactElement,
  pxWidth: number,
  pxHeight: number,
  cacheKey: string,
): THREE.Texture | null => {
  const advance = useThree((s) => s.advance);
  const markup = useMemo(
    () =>
      renderToStaticMarkup(
        cloneElement(element as React.ReactElement<{ width?: number; height?: number }>, {
          width: pxWidth,
          height: pxHeight,
        }),
      ),
    // the element is static per cacheKey
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [cacheKey, pxWidth, pxHeight],
  );
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  const [handle] = useState(() => delayRender(`svg texture ${cacheKey}`));

  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = pxWidth;
      canvas.height = pxHeight;
      canvas.getContext("2d")!.drawImage(img, 0, 0, pxWidth, pxHeight);
      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      setTexture(tex);
    };
    img.onerror = () => cancelRender(new Error(`Could not load SVG ${cacheKey}`));
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(markup);
  }, [markup, pxWidth, pxHeight, cacheKey]);

  useEffect(() => {
    if (!texture) return;
    advance(performance.now());
    continueRender(handle);
  }, [texture, advance, handle]);

  return texture;
};
