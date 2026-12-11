import React from "react";

// Continuity marks for scenes 7–8 (cause → effect). All three are torso
// overlays in rig units (the Body's `overlay`), so they move with the hip.
// No blood: burns are charred lines and soot, the healed tear is stitched.

const flicker = (f: number) => 0.72 + 0.28 * Math.sin(f * 0.9) * Math.sin(f * 0.37 + 1);

// Akaza: the flame cut Rengoku gave him at the end of scene 6, still burning.
export const BurningCut: React.FC<{ f: number; heat: number }> = ({ f, heat }) => {
  const ang = -0.45;
  const k = flicker(f);
  return (
    <group position={[0, 150, 0]}>
      <mesh position={[0, 0, 0.2]} rotation={[0, 0, ang]}>
        <planeGeometry args={[156, 18]} />
        <meshBasicMaterial color="#2a0806" transparent opacity={0.85} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, 0.25]} rotation={[0, 0, ang]}>
        <planeGeometry args={[142, 9]} />
        <meshBasicMaterial color="#ff5a12" transparent opacity={Math.min(1, heat * k)} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, 0.3]} rotation={[0, 0, ang]}>
        <planeGeometry args={[118, 3]} />
        <meshBasicMaterial color="#ffe0a0" transparent opacity={Math.min(1, heat * k)} toneMapped={false} />
      </mesh>
    </group>
  );
};

// Rengoku: the tear from Akaza's uppercut (scene 6) healed shut, but the
// black stitches stay as a scar.
export const StitchScar: React.FC<{ opacity?: number }> = ({ opacity = 0.9 }) => {
  const ang = 0.5;
  return (
    <group position={[6, 160, 0]}>
      <mesh position={[0, 0, 0.2]} rotation={[0, 0, ang]}>
        <planeGeometry args={[88, 6]} />
        <meshBasicMaterial color="#4a1a14" transparent opacity={opacity * 0.8} toneMapped={false} />
      </mesh>
      {[-36, -18, 0, 18, 36].map((d, i) => (
        <mesh key={i} position={[d * Math.cos(ang), d * Math.sin(ang), 0.3]} rotation={[0, 0, ang + Math.PI / 2 + (i % 2 ? 0.3 : -0.3)]}>
          <planeGeometry args={[28, 4]} />
          <meshBasicMaterial color="#0d0607" transparent opacity={opacity} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
};

// Rengoku: sun burns from carrying the boy through the dawn (scene 7), still
// smouldering in the shade (scene 8). level 0..1 grows with the exposure.
const SPOTS: [number, number, number][] = [
  [-34, 236, 22],
  [30, 206, 18],
  [-8, 112, 16],
  [42, 128, 13],
];
export const Scorch: React.FC<{ f: number; level: number; alpha?: number }> = ({ f, level, alpha = 1 }) => {
  if (level <= 0.01 || alpha <= 0.01) return null;
  const k = flicker(f + 7);
  return (
    <group>
      {SPOTS.map(([x, y, r], i) => {
        const g = Math.min(1, level * 1.6 - i * 0.18);
        if (g <= 0) return null;
        return (
          <group key={i} position={[x, y, 0.35]}>
            <mesh>
              <circleGeometry args={[r * (0.6 + 0.4 * g), 18]} />
              <meshBasicMaterial color="#24100c" transparent opacity={0.7 * g * alpha} toneMapped={false} />
            </mesh>
            <mesh position={[0, 0, 0.02]}>
              <ringGeometry args={[r * (0.6 + 0.4 * g) - 3, r * (0.6 + 0.4 * g), 18]} />
              <meshBasicMaterial color="#ff7a2a" transparent opacity={0.45 * g * k * alpha} toneMapped={false} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};
