import { ThreeCanvas } from "@remotion/three";
import React from "react";
import { AbsoluteFill } from "remotion";
import { CHAR_HEIGHT } from "../../rig/cast";
import { AKAZA } from "../../rig/characters";
import { MUZAN, TANJIRO_HUMAN } from "../../rig/characters2";
import { Pose } from "../../rig/pose";
import { Rig, RigSpec } from "../../rig/Rig";
import { RENGOKU_DEMON, RENGOKU_HUMAN } from "../../rig/rengoku";
import * as R from "./poses3";

// EP002 character sheet: Rengoku human / demon and the supporting cast in
// their key poses, at real relative heights. Review still (not in the video).

export const SHEET3_W = 1920;
export const SHEET3_H = 1500;
const COLS = 5;
const DIST = 60;
const VIEW_H = 3 * 3.25;
const FOV = (2 * Math.atan(VIEW_H / 2 / DIST) * 180) / Math.PI;
const VIEW_W = (VIEW_H * SHEET3_W) / SHEET3_H;
const ROW_H = VIEW_H / 3;

type Cell = { spec: RigSpec; pose: Pose; label: string; facing: 1 | -1; height: number };
type Row = { name: string; cells: Cell[] };

const rh = (pose: Pose, label: string): Cell => ({ spec: RENGOKU_HUMAN, pose, label, facing: -1, height: CHAR_HEIGHT.rengoku });
const rd = (pose: Pose, label: string): Cell => ({ spec: RENGOKU_DEMON, pose, label, facing: -1, height: CHAR_HEIGHT.rengoku });

const ROWS: Row[] = [
  { name: "RENGOKU (human, injured)", cells: [rh(R.RG_STAND, "stand"), rh(R.RG_STANCE, "stance"), rh(R.RG_KNEEL, "kneel"), rh(R.RG_KNEEL_UP, "decision"), rh(R.RG_ARCH, "transform")] },
  { name: "RENGOKU (demon)", cells: [rd(R.RD_STAND, "stand"), rd(R.RD_SMIRK, "smirk"), rd(R.RD_STANCE, "stance"), rd(R.RD_SLASH, "slash"), rd(R.RD_CARRY, "carry")] },
  {
    name: "AKAZA · TANJIRO · MUZAN",
    cells: [
      { spec: AKAZA, pose: R.AK_OFFER, label: "Akaza offer", facing: 1, height: CHAR_HEIGHT.akaza },
      { spec: AKAZA, pose: R.AK_SHOCK, label: "Akaza shock", facing: 1, height: CHAR_HEIGHT.akaza },
      { spec: TANJIRO_HUMAN, pose: R.TH_WAKE, label: "Tanjiro wakes", facing: -1, height: CHAR_HEIGHT.tanjiro },
      { spec: MUZAN, pose: R.MZ_COMMAND, label: "Muzan command", facing: 1, height: CHAR_HEIGHT.muzan },
      { spec: RENGOKU_DEMON, pose: R.RD_GENTLE, label: "demon, gentle", facing: -1, height: CHAR_HEIGHT.rengoku },
    ],
  },
];

const floorY = (r: number) => VIEW_H / 2 - ROW_H * (r + 1) + 0.3;
const colX = (c: number) => -VIEW_W / 2 + (VIEW_W / COLS) * (c + 0.5);
const FONT = "'Inter', 'DejaVu Sans', sans-serif";

export const CastSheet3: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#e9e4d8" }}>
    <ThreeCanvas width={SHEET3_W} height={SHEET3_H} camera={{ fov: FOV, near: 1, far: 200, position: [0, 0, DIST] }}>
      {ROWS.map((row, r) => (
        <group key={row.name} position={[0, floorY(r), 0]}>
          <mesh position={[0, -0.02, -0.5]}>
            <planeGeometry args={[VIEW_W, 0.04]} />
            <meshBasicMaterial color="#b9b2a2" />
          </mesh>
          {row.cells.map((c, i) => (
            <Rig key={i} spec={c.spec} pose={c.pose} x={colX(i)} z={0} height={c.height} facing={c.facing} blinkSeed={-1} />
          ))}
        </group>
      ))}
    </ThreeCanvas>
    {ROWS.map((row, r) => (
      <React.Fragment key={row.name}>
        <div style={{ position: "absolute", left: 28, top: (r * SHEET3_H) / 3 + 14, font: `900 40px ${FONT}`, color: "#1b1b1b" }}>{row.name}</div>
        {row.cells.map((c, i) => (
          <div key={i} style={{ position: "absolute", left: (i * SHEET3_W) / COLS, width: SHEET3_W / COLS, top: ((r + 1) * SHEET3_H) / 3 - 46, textAlign: "center", font: `700 28px ${FONT}`, color: "#3b372f" }}>
            {c.label}
          </div>
        ))}
      </React.Fragment>
    ))}
  </AbsoluteFill>
);
