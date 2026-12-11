import React from "react";
import { AbsoluteFill } from "remotion";
import { Akaza, Giyu, Inosuke, Muzan, Nezuko, Rengoku, Tanjiro, Zenitsu } from "./Characters";

const Label: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div
    style={{
      fontFamily: "Segoe UI Black, Arial Black, sans-serif",
      fontSize: 46,
      fontWeight: 900,
      color: "white",
      WebkitTextStroke: "10px #141414",
      paintOrder: "stroke fill",
      marginTop: 10,
    }}
  >
    {children}
  </div>
);

const Slot: React.FC<{ name: string; note: string; children: React.ReactNode }> = ({
  name,
  note,
  children,
}) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 360 }}>
    <svg viewBox="-30 -160 460 960" width={330} height={690}>
      {children}
    </svg>
    <Label>{name}</Label>
    <div style={{ fontFamily: "Arial, sans-serif", fontSize: 24, color: "#dfe3f0", textAlign: "center", marginTop: 4, height: 64 }}>
      {note}
    </div>
  </div>
);

export const CharacterSheet: React.FC = () => (
  <AbsoluteFill
    style={{
      background: "radial-gradient(ellipse at 50% 35%, #4a5a8c 0%, #232842 70%)",
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <div style={{ display: "flex", gap: 20, alignItems: "flex-end" }}>
      <Slot name="TANJIRO" note="kể chuyện · sẹo trán · khuyên hanafuda">
        <Tanjiro />
      </Slot>
      <Slot name="RENGOKU" note="tóc lửa · mắt vàng viền đỏ · haori lửa">
        <Rengoku />
      </Slot>
      <Slot name="AKAZA" note="Thượng Huyền Tam · không có tim">
        <Akaza />
      </Slot>
      <Slot name="ZENITSU" note="tóc vàng ngọn cam · haori tam giác">
        <Zenitsu />
      </Slot>
      <Slot name="INOSUKE" note="mặt nạ lợn rừng · 2 kiếm răng cưa">
        <Inosuke />
      </Slot>
    </div>
  </AbsoluteFill>
);

// Cast of "WHAT IF: Nếu Tanjiro hóa quỷ thay vì Nezuko?"
export const WhatIfSheet: React.FC = () => (
  <AbsoluteFill
    style={{
      background: "radial-gradient(ellipse at 50% 35%, #5a3a5c 0%, #1e1a2e 70%)",
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <div style={{ display: "flex", gap: 20, alignItems: "flex-end" }}>
      <Slot name="TANJIRO QUỶ" note="mắt đỏ đồng tử dọc · sừng ở vết sẹo · gân máu · nanh">
        <Tanjiro demon expr="angry" heart={false} />
      </Slot>
      <Slot name="MUZAN" note="mũ phớt trắng · vest đen · mắt đỏ mận">
        <Muzan />
      </Slot>
      <Slot name="NEZUKO" note="vẫn là người · kimono hoa gai hồng · nơ hồng">
        <Nezuko expr="smile" />
      </Slot>
      <Slot name="NEZUKO KIẾM SĨ" note="đồng phục đội · haori hoa gai · kiếm">
        <Nezuko slayer expr="determined" />
      </Slot>
      <Slot name="GIYU" note="haori nửa đỏ nửa mai rùa · tóc buộc thấp">
        <Giyu />
      </Slot>
    </div>
  </AbsoluteFill>
);
