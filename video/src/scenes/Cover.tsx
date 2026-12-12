import React from "react";
import { AbsoluteFill } from "remotion";
import { Background } from "../components/Background";
import { DoorLogo } from "../components/DoorLogo";
import { COPY, COLORS } from "../config";
import { DISPLAY, SANS } from "../theme";

// Portada del Reel (1080×1920). Lo importante queda dentro del recorte de la cuadrícula del perfil (centro 1080×1440).
export const Cover: React.FC = () => (
  <AbsoluteFill>
    <Background seed="cover" glowX={0.5} glowY={0.36} intensity={1.4} />
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", fontFamily: SANS }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: -40 }}>
        <DoorLogo size={460} open={1} glow={1.3} />
        <div style={{ fontFamily: DISPLAY, fontSize: 132, letterSpacing: "-0.03em", lineHeight: 1, whiteSpace: "nowrap" }}>
          <span style={{ fontWeight: 800, color: "#fff" }}>{COPY.brand}</span> <span style={{ fontWeight: 400, color: COLORS.gold }}>{COPY.brand2}</span>
        </div>
        <div style={{ width: 140, height: 6, borderRadius: 3, background: COLORS.gold, margin: "56px 0 48px", boxShadow: "0 0 18px rgba(241,175,52,.6)" }} />
        <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 104, letterSpacing: "-0.03em", lineHeight: 1.06, textAlign: "center", color: "#fff" }}>
          {COPY.cover[0]}<br /><span style={{ color: COLORS.gold }}>{COPY.cover[1]}</span>
        </div>
        <div style={{ marginTop: 48, fontSize: 30, fontWeight: 600, letterSpacing: "0.3em", textTransform: "uppercase", color: COLORS.gold, border: "1.5px solid rgba(241,175,52,.5)", borderRadius: 99, padding: "14px 34px" }}>{COPY.coverSub}</div>
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);
