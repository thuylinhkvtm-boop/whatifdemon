import React, { useMemo } from "react";
import { AbsoluteFill } from "remotion";

// Prints which WebGL renderer the headless browser got (GPU vs SwiftShader).
export const GpuProbe: React.FC = () => {
  const info = useMemo(() => {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2") || c.getContext("webgl");
    if (!gl) return "no webgl";
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    return ext ? `${gl.getParameter(ext.UNMASKED_VENDOR_WEBGL)} | ${gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)}` : String(gl.getParameter(gl.RENDERER));
  }, []);
  return <AbsoluteFill style={{ background: "white", fontSize: 28, padding: 20 }}>{info}</AbsoluteFill>;
};
