import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { ramp, rnd } from "../../../src/whatif/v2/kit2";
import type { Rank } from "./ranking";
import { rankEffects } from "./presets";

export const heavy = "Impact, 'Arial Black', sans-serif";
export const mono = "'Consolas', monospace";
export const shadow = "0 3px 18px #030814";
export type Attribute = { name: string; value: string };

export function Tag({
  children,
  color,
}: {
  children: React.ReactNode;
  color: string;
}) {
  return (
    <div
      style={{
        fontFamily: mono,
        letterSpacing: 4,
        fontWeight: 700,
        fontSize: 15,
        color,
        textShadow: shadow,
        marginBottom: 8,
      }}
    >
      {children}
    </div>
  );
}

export function Stats({
  t,
  at,
  attributes,
  color,
}: {
  t: number;
  at: number;
  attributes: Attribute[];
  color: string;
}) {
  return (
    <div style={{ position: "absolute", left: 54, top: 244, width: 270 }}>
      <Tag color={color}>BREATHING PROFILE</Tag>
      {attributes.map((attribute, i) => {
        const enter = ramp(t, at + 2 + 4 * i, at + 10 + 4 * i);
        return (
          <div
            key={attribute.name}
            style={{
              opacity: enter,
              transform: "translateX(" + -22 * (1 - enter) + "px)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "7px 11px",
              marginBottom: 5,
              fontFamily: mono,
              fontSize: 20,
              fontWeight: 700,
              background: "linear-gradient(90deg,#11192bec,#11192b36)",
              color: "#f1f3fc",
              borderLeft: "2px solid " + color,
            }}
          >
            {attribute.name}
            <strong style={{ color }}>{attribute.value}</strong>
          </div>
        );
      })}
    </div>
  );
}

export function RankStamp({
  rank,
  score,
  t,
  at,
  end,
}: {
  rank: Rank;
  score: number;
  t: number;
  at: number;
  end: number;
}) {
  const style = rankEffects[rank],
    age = t - at;
  const enter = ramp(t, at, at + 7),
    exit = 1 - ramp(t, end - style.exit, end);
  return (
    <AbsoluteFill
      style={{ opacity: exit, color: style.color, pointerEvents: "none" }}
    >
      <div
        style={{
          position: "absolute",
          top: "13%",
          left: "4%",
          width: "39%",
          height: "73%",
          overflow: "hidden",
          transform: "skew(" + style.skew + "deg)",
          background: "linear-gradient(110deg,#090f1e83,transparent)",
          borderLeft: "2px solid " + style.ink,
          opacity: enter,
        }}
      >
        {Array.from({ length: style.particles }, (_, i) => {
          const life = Math.max(0, 1 - age / (20 + rnd(i, 117) * 48)),
            angle = rnd(i, 72) * Math.PI * 2;
          return (
            <span
              key={i}
              style={{
                width: 2 + rnd(i, 2) * 4,
                height: 2,
                background: style.color,
                position: "absolute",
                left: 155 + Math.cos(angle) * (67 + age * 2.1),
                top: 208 + Math.sin(angle) * (67 + age * 2.1),
                opacity: life,
                transform: "rotate(" + angle + "rad)",
              }}
            />
          );
        })}
      </div>
      <div
        style={{
          position: "absolute",
          left: 58,
          top: 122,
          textShadow: shadow,
          opacity: enter,
          transform: "translateX(" + -20 * (1 - enter) + "px)",
        }}
      >
        <Tag color={style.color}>{style.label} CLASS</Tag>
        {style.seal && (
          <div
            style={{
              position: "absolute",
              width: 234,
              height: 234,
              left: 0,
              top: 16,
              border: "2px double " + style.color,
              transform: "rotate(" + (45 + age * 0.2) + "deg)",
              opacity: 0.35,
            }}
          />
        )}
        <div
          style={{
            fontFamily: heavy,
            fontSize: 198,
            lineHeight: 0.92,
            letterSpacing: style.letterSpacing,
            color: style.color,
            WebkitTextStroke: "2px " + style.ink,
            transformOrigin: "0 50%",
            transform:
              "skew(" +
              style.skew +
              "deg) scale(" +
              (1 + (style.entry - 1) * (1 - enter)) +
              ")",
          }}
        >
          {rank}
        </div>
        <div
          style={{
            fontWeight: 700,
            fontFamily: mono,
            letterSpacing: 4,
            fontSize: 18,
            marginTop: 14,
          }}
        >
          {score.toFixed(2)} / 100
        </div>
      </div>
    </AbsoluteFill>
  );
}

export function CoverTitle({
  name,
  breathing,
  color,
}: {
  name: string;
  breathing: string;
  color: string;
}) {
  const { width } = useVideoConfig();
  return (
    <div
      style={{
        position: "absolute",
        top: "12%",
        left: "6%",
        maxWidth: "45%",
        fontFamily: heavy,
        color: "#fff7da",
        textShadow: shadow,
      }}
    >
      <Tag color={color}>{breathing.toUpperCase()} BREATHING</Tag>
      <div
        style={{
          fontSize: width * 0.071,
          lineHeight: 0.9,
          letterSpacing: -2,
          textTransform: "uppercase",
        }}
      >
        {name}
      </div>
    </div>
  );
}

export function Challenge({
  name,
  color,
  t,
  at,
}: {
  name: string;
  color: string;
  t: number;
  at: number;
}) {
  const enter = ramp(t, at, at + 12);
  return (
    <div
      style={{
        position: "absolute",
        bottom: 49,
        left: 54,
        opacity: enter,
        transform: "translateY(" + (1 - enter) * 20 + "px)",
        color: "#fff3db",
        textShadow: shadow,
      }}
    >
      <Tag color={color}>WHAT IF</Tag>
      <div
        style={{ fontFamily: heavy, fontSize: 44, textTransform: "uppercase" }}
      >
        {name === "Unknown challenger"
          ? "Who could stop him?"
          : "Could he defeat " + name + "?"}
      </div>
    </div>
  );
}
