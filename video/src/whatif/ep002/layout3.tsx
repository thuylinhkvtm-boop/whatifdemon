import React from "react";
import { CHAR_HEIGHT as H } from "../../rig/cast";
import { TANJIRO_HUMAN } from "../../rig/characters2";
import { Pose } from "../../rig/pose";
import { Body } from "../v2/kit2";

// Where everyone stands in the clearing (world units). Akaza on the left
// facing +x, Rengoku on the right facing −x, Tanjiro slumped against car B
// behind Rengoku.
export const POS = {
  A: { x: -1.3, z: 0, h: H.akaza },
  R: { x: 0.9, z: 0.15, h: H.rengoku },
  T: { x: 2.2, z: 0.7, h: H.tanjiro },
};

// Tanjiro (human) sitting on the ground: authored facing −x
export const TanjiroSit: React.FC<{ pose: Pose; x?: number; z?: number; alpha?: number; tint?: string; blink?: number }> = ({ pose, x = POS.T.x, z = POS.T.z, alpha, tint, blink = -1 }) => (
  <Body spec={TANJIRO_HUMAN} pose={pose} x={x} z={z} h={POS.T.h} native={-1} alpha={alpha} tint={tint} blink={blink} />
);
