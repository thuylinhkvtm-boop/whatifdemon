import { ThreeCanvas } from "@remotion/three";
import React from "react";
import { AbsoluteFill } from "remotion";
import { CHAR_HEIGHT } from "./cast";
import { AKAZA, NEZUKO_SLAYER, TANJIRO_DEMON } from "./characters";
import { GIYU, MUZAN, TAMAYO } from "./characters2";
import { Pose } from "./pose";
import {
  GY_DRAWN,
  GY_POINT,
  GY_STAND,
  MZ_HUNGRY,
  MZ_REACH,
  MZ_SIGN,
  MZ_STAND,
  TM_HEAL,
  TM_STAND,
  AK_GRIN,
  AK_PUNCH,
  AK_STANCE,
  AK_SURPRISED,
  AK_WINDUP,
  NZ_FOLLOW,
  NZ_IDLE,
  NZ_READY,
  NZ_SLASH,
  TJ_DRAW,
  TJ_HIT,
  TJ_IDLE,
  TJ_LOOKDOWN,
  TJ_STANCE,
} from "./poses";
import { Rig, RigSpec } from "./Rig";

// Pose sheet: the layered rigs of Tanjiro (demon), Akaza and Nezuko (slayer)
// in their key poses, at their real relative heights.

export const SHEET_W = 1920;
export const SHEET_H = 1500;
const COLS = 5;
const DIST = 60;
const VIEW_H = 3 * 3.25;
const FOV = (2 * Math.atan(VIEW_H / 2 / DIST) * 180) / Math.PI;
const VIEW_W = (VIEW_H * SHEET_W) / SHEET_H;
const ROW_H = VIEW_H / 3;

type Cell = { pose: Pose; label: string };
type Row = { spec: RigSpec; name: string; facing: 1 | -1; height: number; cells: Cell[] };

const ROWS2: Row[] = [
  { spec: GIYU, name: "GIYU", facing: 1, height: CHAR_HEIGHT.giyu, cells: [{ pose: GY_STAND, label: "đứng" }, { pose: GY_POINT, label: "chỉ đường" }, { pose: GY_DRAWN, label: "thủ kiếm" }] },
  { spec: MUZAN, name: "MUZAN", facing: 1, height: CHAR_HEIGHT.muzan, cells: [{ pose: MZ_STAND, label: "đứng" }, { pose: MZ_REACH, label: "vươn tay" }, { pose: MZ_SIGN, label: "ấn nguyền" }, { pose: MZ_HUNGRY, label: "thèm khát" }] },
  { spec: TAMAYO, name: "TAMAYO", facing: 1, height: CHAR_HEIGHT.tamayo, cells: [{ pose: TM_STAND, label: "đứng" }, { pose: TM_HEAL, label: "cắt lời nguyền" }] },
];

const ROWS: Row[] = [
  {
    spec: TANJIRO_DEMON,
    name: "TANJIRO (quỷ)",
    facing: -1,
    height: CHAR_HEIGHT.tanjiro,
    cells: [
      { pose: TJ_IDLE, label: "đứng" },
      { pose: TJ_HIT, label: "trúng đòn" },
      { pose: TJ_LOOKDOWN, label: "nhìn vết thương" },
      { pose: TJ_DRAW, label: "rút kiếm" },
      { pose: TJ_STANCE, label: "thế kiếm" },
    ],
  },
  {
    spec: AKAZA,
    name: "AKAZA",
    facing: 1,
    height: CHAR_HEIGHT.akaza,
    cells: [
      { pose: AK_STANCE, label: "thủ thế" },
      { pose: AK_WINDUP, label: "dồn trọng tâm" },
      { pose: AK_PUNCH, label: "đấm" },
      { pose: AK_SURPRISED, label: "bất ngờ" },
      { pose: AK_GRIN, label: "hứng thú" },
    ],
  },
  {
    spec: NEZUKO_SLAYER,
    name: "NEZUKO (kiếm sĩ)",
    facing: 1,
    height: CHAR_HEIGHT.nezuko,
    cells: [
      { pose: NZ_IDLE, label: "tay trên chuôi" },
      { pose: NZ_READY, label: "thủ kiếm" },
      { pose: NZ_SLASH, label: "chém" },
      { pose: NZ_FOLLOW, label: "dứt đường kiếm" },
    ],
  },
];

const floorY = (r: number) => VIEW_H / 2 - ROW_H * (r + 1) + 0.3;
const colX = (c: number) => -VIEW_W / 2 + (VIEW_W / COLS) * (c + 0.5);

export const PoseSheet: React.FC = () => <Sheet rows={ROWS} />;
export const PoseSheet2: React.FC = () => <Sheet rows={ROWS2} />;

const Sheet: React.FC<{ rows: Row[] }> = ({ rows: ROWS }) => (
  <AbsoluteFill style={{ backgroundColor: "#e9e4d8" }}>
    <ThreeCanvas width={SHEET_W} height={SHEET_H} camera={{ fov: FOV, near: 1, far: 200, position: [0, 0, DIST] }}>
      {ROWS.map((row, r) => (
        <group key={row.name} position={[0, floorY(r), 0]}>
          <mesh position={[0, -0.02, -0.5]}>
            <planeGeometry args={[VIEW_W, 0.04]} />
            <meshBasicMaterial color="#b9b2a2" />
          </mesh>
          {row.cells.map((c, i) => (
            <Rig key={i} spec={row.spec} pose={c.pose} x={colX(i)} z={0} height={row.height} facing={row.facing} blinkSeed={-1} />
          ))}
        </group>
      ))}
    </ThreeCanvas>
    {ROWS.map((row, r) => (
      <React.Fragment key={row.name}>
        <div
          style={{
            position: "absolute",
            left: 28,
            top: (r * SHEET_H) / 3 + 14,
            font: "900 44px 'Segoe UI Black', 'Segoe UI', sans-serif",
            color: "#1b1b1b",
          }}
        >
          {row.name}
        </div>
        {row.cells.map((c, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: (i * SHEET_W) / COLS,
              width: SHEET_W / COLS,
              top: ((r + 1) * SHEET_H) / 3 - 46,
              textAlign: "center",
              font: "700 30px 'Segoe UI', sans-serif",
              color: "#3b372f",
            }}
          >
            {c.label}
          </div>
        ))}
      </React.Fragment>
    ))}
  </AbsoluteFill>
);
