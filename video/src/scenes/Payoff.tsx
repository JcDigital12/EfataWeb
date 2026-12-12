import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Background } from "../components/Background";
import { Camera } from "../components/Camera";
import { Stage } from "../components/Stage";
import { Counter } from "../components/Counter";
import { DoorLogo } from "../components/DoorLogo";
import { COPY, COLORS } from "../config";
import { DISPLAY, SANS, enter, exit, ease } from "../theme";

// Escena 4 · Recompensa y logo (1200–1800 global; local 0–600)
const card: React.CSSProperties = { background: "rgba(13,39,71,.92)", border: "1px solid rgba(255,255,255,.10)", borderRadius: 24, boxShadow: "0 40px 90px -40px rgba(0,0,0,.9), inset 0 1px 0 rgba(255,255,255,.06)" };
const LOGO = 300;

export const Payoff: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Background seed="pay" glowX={0.5} glowY={f < LOGO ? 0.45 : 0.3} intensity={f < LOGO ? 0.8 : 1.3} />
      <Stage>
        {f < LOGO + 20 && <Dashboard f={f} />}
        {f >= LOGO && <EndCard f={f - LOGO} />}
      </Stage>
    </AbsoluteFill>
  );
};

const DAYS = ["L", "M", "M", "J", "V", "S", "D"];
const BARS = [0.35, 0.5, 0.42, 0.62, 0.78, 0.95, 0.7];

const Dashboard: React.FC<{ f: number }> = ({ f }) => {
  const p = enter(f, 0);
  const out = exit(f, LOGO);
  const kpi = enter(f, 6);
  // camara: empieza cerca del contador y retrocede mientras el tablero se resuelve
  return (
    <Camera frame={f} len={LOGO + 20} push={0.015} keys={[{ f: 0, s: 1.4, x: 690, y: 450 }, { f: 100, s: 1.4, x: 690, y: 450 }, { f: 190, s: 1 }]}>
      <div style={{ position: "absolute", left: 420, top: 160, width: 1080, height: 760, fontFamily: SANS, opacity: Math.min(1, p * 1.4) * (1 - out), transform: `scale(${(0.95 + p * 0.05) * (1 - out * 0.1)})`, transformOrigin: "540px 380px", filter: `blur(${out * 8}px)` }}>
        {/* encabezado */}
        {(() => {
          const h = enter(f, 128);
          return (
            <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 70, display: "flex", alignItems: "center", justifyContent: "space-between", opacity: Math.min(1, h * 1.3), transform: `translateY(${(1 - h) * 20}px)` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <DoorLogo size={56} open={1} />
                <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 36, color: "#fff" }}>{COPY.dashTitle}</span>
                <span style={{ fontSize: 22, color: COLORS.muted, marginLeft: 6 }}>· {COPY.dashSub}</span>
              </div>
              <span style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 20, fontWeight: 600, color: COLORS.green, background: "rgba(61,220,132,.12)", borderRadius: 30, padding: "10px 18px" }}>
                <span style={{ width: 10, height: 10, borderRadius: 5, background: COLORS.green, opacity: 0.5 + 0.5 * Math.sin(f / 7) }} />{COPY.open247}
              </span>
            </div>
          );
        })()}
        {/* KPI con contador */}
        <div style={{ position: "absolute", left: 0, top: 90, width: 500, height: 350, ...card, padding: "34px 38px", opacity: Math.min(1, kpi * 1.3), transform: `translateY(${(1 - kpi) * 40}px)` }}>
          <div style={{ fontSize: 24, color: COLORS.muted, fontWeight: 500 }}>{COPY.counterLabel}</div>
          <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 150, color: "#fff", lineHeight: 1, marginTop: 14, letterSpacing: "-0.03em" }}>
            <Counter frame={f} start={30} to={COPY.counterTo} />
          </div>
          <svg width="424" height="90" viewBox="0 0 424 90" style={{ position: "absolute", left: 38, bottom: 26 }}>
            {(() => {
              const d = ease(f, [34, 100], [0, 1]);
              const pts = [[0, 80], [60, 70], [120, 74], [180, 52], [240, 56], [300, 30], [360, 22], [424, 6]];
              const n = Math.max(2, Math.ceil(d * pts.length));
              const sub = pts.slice(0, n);
              return <>
                <polyline points={sub.map((p) => p.join(",")).join(" ")} fill="none" stroke={COLORS.gold} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity={d > 0 ? 1 : 0} />
                {d > 0 && <circle cx={sub[sub.length - 1][0]} cy={sub[sub.length - 1][1]} r="7" fill={COLORS.gold2} style={{ filter: "drop-shadow(0 0 6px #F1AF34)" }} />}
              </>;
            })()}
          </svg>
        </div>
        {/* actividad */}
        {COPY.feed.map((it, i) => {
          const r = enter(f, 120 + i * 8);
          return (
            <div key={i} style={{ position: "absolute", left: 530, top: 90 + i * 118, width: 550, height: 104, ...card, display: "flex", alignItems: "center", gap: 18, padding: "0 24px",
              opacity: Math.min(1, r * 1.3), transform: `translateX(${(1 - r) * 60}px)` }}>
              <div style={{ width: 56, height: 56, borderRadius: 16, background: i === 1 ? "rgba(61,220,132,.15)" : "rgba(241,175,52,.15)", display: "grid", placeItems: "center", flex: "none" }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={i === 1 ? COLORS.green : COLORS.gold} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  {i === 1 ? <path d="M20.5 3.5A11 11 0 0 0 3.2 16.8L2 22l5.3-1.4A11 11 0 0 0 20.5 3.5Z" /> : <path d="M6 3h9l3 3v15H6zM9 9h6M9 13h6M9 17h4" />}
                </svg>
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 24, fontWeight: 600, color: "#fff" }}>{it.t}</div>
                <div style={{ fontSize: 20, color: COLORS.muted, whiteSpace: "nowrap" }}>{it.s}</div>
              </div>
              <span style={{ marginLeft: "auto", fontSize: 16, fontWeight: 700, letterSpacing: "0.1em", color: COLORS.navy, background: COLORS.gold, borderRadius: 20, padding: "5px 12px" }}>NUEVO</span>
            </div>
          );
        })}
        {/* barras de la semana */}
        {(() => {
          const b = enter(f, 140);
          return (
            <div style={{ position: "absolute", left: 0, top: 470, width: 1080, height: 290, ...card, padding: "28px 40px", opacity: Math.min(1, b * 1.3), transform: `translateY(${(1 - b) * 40}px)` }}>
              <div style={{ fontSize: 22, color: COLORS.muted, fontWeight: 500 }}>Visitas por día</div>
              <div style={{ position: "absolute", left: 40, right: 40, bottom: 52, height: 160, display: "flex", alignItems: "flex-end", gap: 34 }}>
                {BARS.map((v, i) => {
                  const g = enter(f, 156 + i * 3);
                  return <div key={i} style={{ flex: 1, height: `${v * 100 * g}%`, borderRadius: "10px 10px 4px 4px", background: i === 5 ? `linear-gradient(180deg, ${COLORS.gold2}, ${COLORS.gold})` : "#24497A" }} />;
                })}
              </div>
              <div style={{ position: "absolute", left: 40, right: 40, bottom: 18, display: "flex", gap: 34 }}>
                {DAYS.map((d, i) => <div key={i} style={{ flex: 1, textAlign: "center", fontSize: 18, color: COLORS.dim }}>{d}</div>)}
              </div>
            </div>
          );
        })()}
      </div>
    </Camera>
  );
};

const EndCard: React.FC<{ f: number }> = ({ f }) => {
  const door = enter(f, 4);
  const open = ease(f, [22, 90], [0, 1]);
  const w1 = enter(f, 50), w2 = enter(f, 55);
  const tag = enter(f, 80), cta = enter(f, 100), wa = enter(f, 108);
  return (
    <Camera frame={f} len={300} keys={[{ f: 0, s: 1 }]} push={0.04}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 130, display: "flex", flexDirection: "column", alignItems: "center", fontFamily: SANS }}>
        <div style={{ opacity: Math.min(1, door * 1.4), transform: `scale(${0.6 + door * 0.4}) translateY(${Math.sin(f / 40) * 4}px)` }}>
          <DoorLogo size={330} open={open} glow={open * 1.2} />
        </div>
        <div style={{ fontFamily: DISPLAY, fontSize: 132, letterSpacing: "-0.03em", lineHeight: 1, marginTop: 4, whiteSpace: "nowrap" }}>
          <span style={{ display: "inline-block", fontWeight: 800, color: "#fff", opacity: Math.min(1, w1 * 1.4), transform: `translateY(${(1 - w1) * 60}px)` }}>{COPY.brand}</span>{" "}
          <span style={{ display: "inline-block", fontWeight: 400, color: COLORS.gold, opacity: Math.min(1, w2 * 1.4), transform: `translateY(${(1 - w2) * 60}px)` }}>{COPY.brand2}</span>
        </div>
        <div style={{ marginTop: 26, fontSize: 30, fontWeight: 600, letterSpacing: "0.26em", textTransform: "uppercase", color: COLORS.gold, opacity: tag, transform: `translateY(${(1 - tag) * 24}px)`, whiteSpace: "nowrap" }}>{COPY.tagline}</div>
        <div style={{ marginTop: 40, fontFamily: DISPLAY, fontWeight: 800, fontSize: 38, color: COLORS.navy, background: COLORS.gold, borderRadius: 18, padding: "22px 40px",
          boxShadow: `0 20px 50px -18px rgba(241,175,52,.8), 0 0 ${20 + 10 * Math.sin(f / 12)}px rgba(241,175,52,.35)`, opacity: Math.min(1, cta * 1.3), transform: `scale(${0.8 + cta * 0.2})` }}>{COPY.cta}</div>
        <div style={{ marginTop: 26, fontSize: 28, color: COLORS.muted, opacity: wa, transform: `translateY(${(1 - wa) * 20}px)` }}>{COPY.whatsapp}</div>
      </div>
    </Camera>
  );
};
