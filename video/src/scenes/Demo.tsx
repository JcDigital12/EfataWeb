import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Background } from "../components/Background";
import { Camera, CamKey, camTransform } from "../components/Camera";
import { Stage } from "../components/Stage";
import { Cursor, cursorPos, cursorPress, hesitate } from "../components/Cursor";
import { DoorLogo } from "../components/DoorLogo";
import { Eyebrow } from "../components/Eyebrow";
import { COPY, COLORS, TIMING } from "../config";
import { DISPLAY, SANS, enter, exit, ease, press, EASE_OUT } from "../theme";
import { useLayout } from "../layout";

// Escena 3 · Demostración (cuadros locales; ver src/timing.json → demoParts)
const P = TIMING.demoParts;
const T = {
  ...P,
  send: P.chat + 107, // clic en Enviar (global 632)
  toggle: P.connect + 50, // clic en el interruptor (global 800)
};

const card: React.CSSProperties = { background: "rgba(13,39,71,.92)", border: `1px solid rgba(255,255,255,.10)`, borderRadius: 26, boxShadow: "0 40px 90px -40px rgba(0,0,0,.9), inset 0 1px 0 rgba(255,255,255,.06)" };
const WA = { green: "#25D366", dark: "#00A884", bubble: "#005C4B", head: "#1F2C34", bg: "#0B141A", in: "#202C33", tick: "#53BDEB" };

export const Demo: React.FC = () => {
  const f = useCurrentFrame();
  const { v } = useLayout();
  const G = v ? GEO_V : GEO_H;
  return (
    <AbsoluteFill>
      <Background seed="demo" glowX={0.5} glowY={0.4} />
      <Stage>
        {f < T.meet && <Ask f={f} v={v} />}
        {f >= T.meet && f < T.chat + 2 && <Meet f={f - T.meet} v={v} />}
        {f >= T.chat && f < T.connect + 8 && <Chat f={f} G={G} v={v} />}
        {f >= T.connect - 2 && f < T.services + 12 && <Connect f={f} G={G} v={v} />}
        {f >= T.services - 2 && <Services f={f} v={v} />}
        <DemoCursor f={f} G={G} />
      </Stage>
      {/* destello en el corte a "Conoce Efatá Web" */}
      <AbsoluteFill style={{ background: COLORS.gold2, opacity: f >= T.meet ? ease(f, [T.meet, T.meet + 16], [0.85, 0], EASE_OUT) : 0, pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};

/* ---------- Geometría por formato ---------- */
type Geo = {
  chat: { left: number; top: number; w: number; h: number; k: number };
  chatCam: CamKey[];
  cursorFrom: [number, number];
  row: { left: number; top: number; w: number; h: number; k: number };
  hub: [number, number];
  nodes: [number, number][];
  node: { w: number; h: number; k: number };
  eyebrowTop: number;
  connectCam: CamKey[];
};
const C0 = P.chat;
const GEO_H: Geo = {
  chat: { left: 510, top: 150, w: 900, h: 790, k: 1 },
  chatCam: [{ f: C0 + 45, s: 1 }, { f: C0 + 93, s: 1.2, x: 960, y: 770 }, { f: C0 + 121, s: 1.2, x: 960, y: 770 }, { f: C0 + 161, s: 1 }],
  cursorFrom: [1700, 1160],
  row: { left: 560, top: 215, w: 800, h: 114, k: 1 },
  hub: [960, 660],
  nodes: [[620, 530], [1300, 530], [620, 800], [1300, 800]],
  node: { w: 320, h: 92, k: 1 },
  eyebrowTop: 70,
  connectCam: [{ f: P.connect, s: 1 }, { f: P.services, s: 1.04, y: 530 }],
};
const GEO_V: Geo = {
  chat: { left: 50, top: 400, w: 980, h: 1120, k: 1.2 },
  chatCam: [{ f: C0 + 45, s: 1 }, { f: C0 + 93, s: 1.14, x: 540, y: 1150 }, { f: C0 + 121, s: 1.14, x: 540, y: 1150 }, { f: C0 + 161, s: 1 }],
  cursorFrom: [1150, 1950],
  row: { left: 60, top: 420, w: 960, h: 136, k: 1.2 },
  hub: [540, 1040],
  nodes: [[285, 790], [795, 790], [285, 1290], [795, 1290]],
  node: { w: 450, h: 116, k: 1.25 },
  eyebrowTop: 300,
  connectCam: [{ f: P.connect, s: 1 }, { f: P.services, s: 1.04, y: 960 }],
};
const sendPos = (G: Geo): [number, number] => {
  const c = G.chat, k = c.k;
  return [c.left + c.w - 30 * k - 38 * k, c.top + c.h - 26 * k - 38 * k];
};
const togglePos = (G: Geo): [number, number] => [G.row.left + G.row.w - 36 * G.row.k - 60 * G.row.k, G.row.top + G.row.h / 2];

/* ---------- La pregunta se escribe sola ---------- */
const Ask: React.FC<{ f: number; v: boolean }> = ({ f, v }) => {
  const lines = v ? COPY.questionLinesV : COPY.questionLines;
  const total = lines.reduce((a, l) => a + l.length, 0);
  const n = Math.round(ease(f, [10, 92], [0, total], (t) => t));
  const size = v ? 100 : 70;
  const caretOn = Math.floor(f / 16) % 2 === 0 || f < 92;
  // línea donde está el cursor de texto: la primera que aún no se ha terminado de escribir
  let caretLine = lines.length - 1;
  for (let i = 0, acc = 0; i < lines.length; i++) { acc += lines[i].length; if (n < acc) { caretLine = i; break; } }
  let used = 0;
  const caret = <span style={{ display: "inline-block", width: size * 0.08, height: size * 0.95, background: COLORS.gold, marginLeft: 8, verticalAlign: `${-size * 0.1}px`, opacity: caretOn ? 1 : 0 }} />;
  const out = exit(f, T.meet - 10, 10);
  return (
    <Camera frame={f} len={T.meet} keys={[{ f: 0, s: 1 }]} push={0.06}>
      <div style={{ position: "absolute", left: 0, right: 0, top: v ? 770 : 380, textAlign: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: size, letterSpacing: "-0.03em", color: "#fff", lineHeight: 1.18, opacity: 1 - out * 0.4 }}>
        {lines.map((l, i) => {
          const shown = Math.max(0, Math.min(l.length, n - used));
          const active = i === caretLine;
          used += l.length;
          return (
            <div key={i} style={{ height: size * 1.18, whiteSpace: "nowrap", color: i === lines.length - 1 ? COLORS.gold : "#fff" }}>
              {l.slice(0, shown)}{active && caret}
            </div>
          );
        })}
      </div>
    </Camera>
  );
};

/* ---------- Conoce Efatá Web ---------- */
const Meet: React.FC<{ f: number; v: boolean }> = ({ f, v }) => {
  const p = enter(f, 0);
  const open = ease(f, [6, 50], [0, 1]);
  const w1 = enter(f, 14), w2 = enter(f, 18), w0 = enter(f, 8);
  const out = exit(f, 78, 12);
  return (
    <Camera frame={f} len={90} keys={[{ f: 0, s: 1 }]} push={0.05}>
      <div style={{ position: "absolute", left: 0, right: 0, top: v ? 560 : 170, display: "flex", flexDirection: "column", alignItems: "center", opacity: 1 - out, transform: `scale(${1 - out * 0.06})` }}>
        <div style={{ transform: `scale(${0.7 + p * 0.3})`, opacity: Math.min(1, p * 1.5) }}>
          <DoorLogo size={v ? 440 : 300} open={open} glow={open} />
        </div>
        <div style={{ fontFamily: SANS, fontSize: v ? 48 : 40, fontWeight: 500, letterSpacing: "0.3em", textTransform: "uppercase", color: COLORS.muted, marginTop: 10, opacity: w0, transform: `translateY(${(1 - w0) * 20}px)` }}>{COPY.meet}</div>
        <div style={{ fontFamily: DISPLAY, fontSize: v ? 170 : 128, letterSpacing: "-0.03em", lineHeight: 1.05, whiteSpace: "nowrap" }}>
          <span style={{ display: "inline-block", fontWeight: 800, color: "#fff", opacity: Math.min(1, w1 * 1.4), transform: `translateY(${(1 - w1) * 60}px)` }}>{COPY.brand}</span>{" "}
          <span style={{ display: "inline-block", fontWeight: 400, color: COLORS.gold, opacity: Math.min(1, w2 * 1.4), transform: `translateY(${(1 - w2) * 60}px)` }}>{COPY.brand2}</span>
        </div>
      </div>
    </Camera>
  );
};

/* ---------- Chat estilo WhatsApp ---------- */
const WaIcon: React.FC<{ size: number; color?: string }> = ({ size, color = "#fff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.5-.3Z" />
  </svg>
);
const Ticks: React.FC<{ size: number; read: boolean }> = ({ size, read }) => (
  <svg width={size * 1.4} height={size} viewBox="0 0 22 14" fill="none" stroke={read ? WA.tick : "rgba(255,255,255,.6)"} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <path d="m1.5 7.5 3.8 3.8L12.5 3.5M9 11.3l.6.6L17 3.5" />
  </svg>
);
const Chat: React.FC<{ f: number; G: Geo; v: boolean }> = ({ f, G, v }) => {
  const c = G.chat, k = c.k;
  const l = f - T.chat;
  const win = enter(f, T.chat);
  const out = exit(f, T.connect - 14);
  const eb = enter(f, T.chat + 6);
  const typed = Math.round(ease(l, [20, 80], [0, COPY.chatUser.length], (t) => t));
  const sent = f >= T.send + 6;
  const hello = enter(l, 12), user = enter(f, T.send + 6), reply = enter(l, 155);
  const dots = l >= 123 && l < 155;
  const read = l >= 128;
  const btn = press(f, T.send, 0.08);
  const ready = l > 80 && f < T.send + 8;
  const bubble = (p: number, side: "l" | "r", text: string, top: number, time: string, ticks?: boolean) => (
    <div style={{ position: "absolute", top: top * k, [side === "l" ? "left" : "right"]: 30 * k, maxWidth: 560 * k, padding: `${16 * k}px ${22 * k}px ${12 * k}px`, borderRadius: 22 * k,
      borderTopLeftRadius: side === "l" ? 6 : 22 * k, borderTopRightRadius: side === "r" ? 6 : 22 * k,
      background: side === "l" ? WA.in : WA.bubble, color: "#fff", fontSize: 27 * k, fontWeight: 400, lineHeight: 1.35, boxShadow: "0 6px 14px -8px rgba(0,0,0,.6)",
      opacity: Math.min(1, p * 1.4), transform: `translateY(${(1 - p) * 30}px) scale(${0.9 + p * 0.1})`, transformOrigin: side === "l" ? "0 0" : "100% 0" } as React.CSSProperties}>
      {text}
      <span style={{ display: "inline-flex", alignItems: "center", gap: 6 * k, marginLeft: 14 * k, fontSize: 17 * k, color: "rgba(255,255,255,.55)", verticalAlign: `${-6 * k}px` }}>
        {time}{ticks && <Ticks size={13 * k} read={read} />}
      </span>
    </div>
  );
  return (
    <Camera frame={f} len={T.connect + 8} push={0} keys={G.chatCam}>
      <Eyebrow text="Paso 1 · Me escribes por WhatsApp" p={eb} out={out} scale={k} style={{ position: "absolute", left: 0, right: 0, top: G.eyebrowTop }} />
      <div style={{ position: "absolute", left: c.left, top: c.top, width: c.w, height: c.h, borderRadius: 30 * k, overflow: "hidden", fontFamily: SANS, background: WA.bg,
        border: "1px solid rgba(255,255,255,.10)", boxShadow: "0 50px 100px -40px rgba(0,0,0,.95), 0 0 0 1px rgba(37,211,102,.08)",
        opacity: Math.min(1, win * 1.3) * (1 - out), transform: `translate(${-out * 120}px, ${(1 - win) * 80}px) scale(${0.94 + win * 0.06})` }}>
        {/* fondo con patrón sutil, como WhatsApp */}
        <div style={{ position: "absolute", inset: 0, opacity: 0.06, backgroundImage: "radial-gradient(circle at 20% 30%, #fff 1.2px, transparent 1.6px), radial-gradient(circle at 70% 70%, #fff 1px, transparent 1.4px)", backgroundSize: `${46 * k}px ${46 * k}px` }} />
        {/* encabezado */}
        <div style={{ position: "relative", height: 104 * k, display: "flex", alignItems: "center", gap: 18 * k, padding: `0 ${28 * k}px`, background: WA.head }}>
          <div style={{ position: "relative", width: 66 * k, height: 66 * k, borderRadius: "50%", background: COLORS.navy, display: "grid", placeItems: "center", border: `2px solid ${COLORS.gold}` }}>
            <DoorLogo size={48 * k} open={1} />
            <div style={{ position: "absolute", right: -6 * k, bottom: -6 * k, width: 30 * k, height: 30 * k, borderRadius: "50%", background: WA.green, display: "grid", placeItems: "center", border: `3px solid ${WA.head}` }}>
              <WaIcon size={18 * k} />
            </div>
          </div>
          <div>
            <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 30 * k, color: "#fff" }}>Efatá <span style={{ fontWeight: 400, color: COLORS.gold }}>Web</span></div>
            <div style={{ fontSize: 20 * k, color: WA.green, display: "flex", alignItems: "center", gap: 8 }}>{dots ? "escribiendo…" : "en línea"}</div>
          </div>
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 10 * k, fontSize: 20 * k, fontWeight: 600, color: WA.green, background: "rgba(37,211,102,.12)", borderRadius: 99, padding: `${8 * k}px ${16 * k}px` }}>
            <WaIcon size={24 * k} color={WA.green} />WhatsApp
          </div>
        </div>
        {/* mensajes */}
        <div style={{ position: "absolute", left: 0, right: 0, top: 104 * k, bottom: 120 * k }}>
          <div style={{ position: "absolute", top: 22 * k, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
            <span style={{ fontSize: 17 * k, fontWeight: 600, letterSpacing: "0.08em", color: "rgba(255,255,255,.6)", background: WA.in, borderRadius: 10 * k, padding: `${6 * k}px ${14 * k}px` }}>HOY</span>
          </div>
          {bubble(hello, "l", COPY.chatHello, 80, "9:41")}
          {sent && bubble(user, "r", COPY.chatUser, 182, "9:42", true)}
          {dots && (
            <div style={{ position: "absolute", left: 30 * k, top: 330 * k, padding: `${22 * k}px ${26 * k}px`, borderRadius: 22 * k, borderTopLeftRadius: 6, background: WA.in, display: "flex", gap: 10 * k }}>
              {[0, 1, 2].map((i) => <span key={i} style={{ width: 12 * k, height: 12 * k, borderRadius: "50%", background: COLORS.muted, transform: `translateY(${Math.sin((l - 123) / 4 - i) * 5}px)` }} />)}
            </div>
          )}
          {l >= 155 && bubble(reply, "l", COPY.chatReply, 330, "9:42")}
        </div>
        {/* barra de mensaje */}
        <div style={{ position: "absolute", left: 30 * k, right: 30 * k, bottom: 26 * k, height: 76 * k, display: "flex", alignItems: "center", gap: 16 * k }}>
          <div style={{ flex: 1, height: 76 * k, borderRadius: 38 * k, background: WA.in, border: `1.5px solid ${typed > 0 && !sent ? "rgba(37,211,102,.55)" : "transparent"}`, display: "flex", alignItems: "center", padding: `0 ${28 * k}px`, fontSize: 26 * k, color: "#fff", whiteSpace: "nowrap", overflow: "hidden" }}>
            {sent || typed === 0 ? <span style={{ color: "rgba(255,255,255,.45)" }}>Escribe un mensaje</span> : <>{COPY.chatUser.slice(0, typed)}<span style={{ width: 3, height: 32 * k, background: WA.green, marginLeft: 3, opacity: Math.floor(l / 14) % 2 ? 1 : 0.2 }} /></>}
          </div>
          <div style={{ width: 76 * k, height: 76 * k, borderRadius: "50%", background: WA.dark, display: "grid", placeItems: "center", transform: `scale(${btn})`,
            boxShadow: ready ? "0 0 0 8px rgba(37,211,102,.18), 0 0 32px rgba(37,211,102,.55)" : "0 10px 24px -10px rgba(0,168,132,.7)" }}>
            <svg width={34 * k} height={34 * k} viewBox="0 0 24 24" fill="#fff"><path d="M3.4 20.4 21 12 3.4 3.6 3.4 10.2 15 12 3.4 13.8Z" /></svg>
          </div>
        </div>
      </div>
    </Camera>
  );
};

/* ---------- Interruptor y nodos conectados ---------- */
const ICONS = [
  <path key="f" d="M6 3h9l3 3v15H6zM9 9h6M9 13h6M9 17h4" />,
  <path key="w" d="M20.5 3.5A11 11 0 0 0 3.2 16.8L2 22l5.3-1.4A11 11 0 0 0 20.5 3.5Z" />,
  <path key="g" d="M3 5h18v14H3zM3 15l5-5 5 5 3-3 5 5" />,
  <path key="o" d="M12 3a9 9 0 1 0 8.5 6H12" />,
];
const bez = (a: [number, number], b: [number, number], t: number): [number, number] => {
  const c1: [number, number] = [a[0], (a[1] + b[1]) / 2], c2: [number, number] = [b[0], (a[1] + b[1]) / 2];
  const u = 1 - t;
  return [u ** 3 * a[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t ** 3 * b[0], u ** 3 * a[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t ** 3 * b[1]];
};
const Connect: React.FC<{ f: number; G: Geo; v: boolean }> = ({ f, G, v }) => {
  const { W, H } = v ? { W: 1080, H: 1920 } : { W: 1920, H: 1080 };
  const r = G.row, k = r.k, HUB = G.hub, NODES = G.nodes, nd = G.node;
  const row = enter(f, T.connect + 4);
  const eb = enter(f, T.connect + 2);
  const out = exit(f, T.services - 10);
  const on = f >= T.toggle + 2;
  const knob = enter(f, T.toggle + 2, { damping: 12 });
  const sw = press(f, T.toggle, 0.06);
  const glow = on ? 0.55 + 0.25 * Math.sin((f - T.toggle) / 8) : 0;
  const hub = enter(f, T.toggle + 8);
  return (
    <Camera frame={f} len={T.services + 12} push={0} keys={G.connectCam}>
      <div style={{ position: "absolute", inset: 0, opacity: 1 - out, transform: `scale(${1 - out * 0.08})`, transformOrigin: `${W / 2}px ${H / 2}px`, fontFamily: SANS }}>
        <Eyebrow text="Paso 2 · Lo conecto todo" p={eb} scale={k} style={{ position: "absolute", left: 0, right: 0, top: G.eyebrowTop }} />
        {/* fila del interruptor */}
        <div style={{ position: "absolute", left: r.left, top: r.top, width: r.w, height: r.h, ...card, display: "flex", alignItems: "center", justifyContent: "space-between", padding: `0 ${36 * k}px`,
          opacity: Math.min(1, row * 1.3), transform: `translateY(${(1 - row) * 50}px)` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 * k }}>
            <svg width={40 * k} height={40 * k} viewBox="0 0 24 24" fill="none" stroke={COLORS.gold} strokeWidth="1.8" strokeLinecap="round"><path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1" /></svg>
            <span style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: 34 * k, color: "#fff", whiteSpace: "nowrap" }}>{COPY.toggle}</span>
          </div>
          <div style={{ width: 120 * k, height: 62 * k, borderRadius: 31 * k, position: "relative", transform: `scale(${sw})`, flex: "none",
            background: on ? COLORS.gold : "rgba(255,255,255,.14)",
            boxShadow: on ? `0 0 ${18 + glow * 26}px rgba(241,175,52,${glow}), 0 0 0 ${4 + glow * 4}px rgba(241,175,52,${glow * 0.25})` : "inset 0 0 0 1.5px rgba(255,255,255,.2)" }}>
            <div style={{ position: "absolute", top: 6 * k, left: (6 + (on ? knob : 0) * 58) * k, width: 50 * k, height: 50 * k, borderRadius: "50%", background: on ? COLORS.navy : "#fff", boxShadow: "0 4px 10px rgba(0,0,0,.35)" }} />
          </div>
        </div>
        {/* líneas */}
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          {NODES.map((n, i) => {
            const s0 = T.toggle + 14 + i * 4;
            const draw = ease(f, [s0, s0 + 26], [0, 1]);
            const steps = 30, pts: string[] = [];
            for (let q = 0; q <= steps * draw; q++) { const p = bez(HUB, n, q / steps); pts.push(p.join(",")); }
            const pulseT = ((f - s0 - 26) % 50) / 50;
            const pp = bez(HUB, n, pulseT < 0 ? 0 : pulseT);
            return (
              <g key={i}>
                {pts.length > 1 && <polyline points={pts.join(" ")} fill="none" stroke={COLORS.gold} strokeWidth={3 * k} strokeOpacity={0.55} strokeDasharray="10 8" />}
                {f > s0 + 26 && <circle cx={pp[0]} cy={pp[1]} r={7 * k} fill={COLORS.gold2} style={{ filter: "drop-shadow(0 0 8px #F1AF34)" }} />}
              </g>
            );
          })}
        </svg>
        {/* nodo central */}
        <div style={{ position: "absolute", left: HUB[0] - 150 * k, top: HUB[1] - 70 * k, width: 300 * k, height: 140 * k, ...card, border: `2px solid ${COLORS.gold}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 16 * k,
          opacity: Math.min(1, hub * 1.3), transform: `scale(${0.6 + hub * 0.4})`, boxShadow: `0 0 40px rgba(241,175,52,${0.25 * hub})` }}>
          <DoorLogo size={78 * k} open={1} />
          <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 32 * k, color: "#fff" }}>{COPY.hub}</span>
        </div>
        {/* nodos */}
        {NODES.map((n, i) => {
          const p = enter(f, T.toggle + 22 + i * 4);
          return (
            <div key={i} style={{ position: "absolute", left: n[0] - nd.w / 2, top: n[1] - nd.h / 2, width: nd.w, height: nd.h, ...card, display: "flex", alignItems: "center", gap: 14 * nd.k, padding: `0 ${20 * nd.k}px`,
              opacity: Math.min(1, p * 1.3), transform: `scale(${0.7 + p * 0.3})` }}>
              <div style={{ width: 52 * nd.k, height: 52 * nd.k, borderRadius: 14 * nd.k, background: i === 1 ? "rgba(37,211,102,.14)" : "rgba(241,175,52,.14)", display: "grid", placeItems: "center", flex: "none" }}>
                <svg width={28 * nd.k} height={28 * nd.k} viewBox="0 0 24 24" fill="none" stroke={i === 1 ? WA.green : COLORS.gold} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{ICONS[i]}</svg>
              </div>
              <span style={{ fontSize: 24 * nd.k, fontWeight: 600, color: "#fff", lineHeight: 1.2 }}>{COPY.nodes[i]}</span>
            </div>
          );
        })}
      </div>
    </Camera>
  );
};

/* ---------- Tres servicios, uno tras otro ---------- */
const SERVICE_ICONS = [
  <g key="a"><rect x="3" y="4" width="18" height="13" rx="1.5" /><path d="M8 21h8M12 17v4" /></g>,
  <g key="b"><rect x="6" y="2.5" width="12" height="19" rx="2" /><path d="M10.5 9.5v5l4-2.5z" /></g>,
  <g key="c"><circle cx="12" cy="12" r="3.5" /><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" /></g>,
];
const Services: React.FC<{ f: number; v: boolean }> = ({ f, v }) => {
  const head = enter(f, T.services + 6);
  const eb = enter(f, T.services + 2);
  const out = exit(f, T.end - 16, 16);
  const k = v ? 1.2 : 1;
  return (
    <Camera frame={f} len={T.end} push={0} keys={v ? [{ f: T.services, s: 1.04, y: 1000 }, { f: T.end, s: 1.0, y: 960 }] : [{ f: T.services, s: 1.02 }, { f: T.end, s: 1.0 }]}>
      <div style={{ position: "absolute", inset: 0, fontFamily: SANS, opacity: 1 - out, transform: `translateY(${-out * 40}px)` }}>
        <Eyebrow text="Paso 3 · Tu negocio en marcha" p={eb} scale={k} style={{ position: "absolute", left: 0, right: 0, top: v ? 370 : 70 }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: v ? 460 : 170, textAlign: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: v ? 74 : 64, letterSpacing: "-0.02em", color: "#fff", whiteSpace: v ? "normal" : "nowrap", lineHeight: 1.08,
          opacity: Math.min(1, head * 1.3), transform: `translateY(${(1 - head) * 40}px)` }}>
          {v ? <>Trabajando para<br />tu negocio</> : COPY.working}
        </div>
        {COPY.services.map((s, i) => {
          const st = T.services + 15 + i * 20;
          const p = enter(f, st);
          const prog = ease(f, [st + 16, st + 66], [0, 1]);
          const done = f >= st + 66;
          const chk = enter(f, st + 66, { damping: 10 });
          const bob = Math.sin((f - st) / 30 + i) * 4;
          const icon = (
            <div style={{ width: 72 * k, height: 72 * k, borderRadius: 20 * k, background: i === 1 ? COLORS.gold : COLORS.navy, display: "grid", placeItems: "center", border: "1px solid rgba(241,175,52,.4)", flex: "none" }}>
              <svg width={38 * k} height={38 * k} viewBox="0 0 24 24" fill="none" stroke={i === 1 ? COLORS.navy : COLORS.gold} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{SERVICE_ICONS[i]}</svg>
            </div>
          );
          const status = (
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 17 * k, fontWeight: 600, letterSpacing: "0.12em", color: done ? COLORS.gold : COLORS.muted, whiteSpace: "nowrap" }}>
              <span style={{ width: 10 * k, height: 10 * k, borderRadius: "50%", background: done ? COLORS.gold : COLORS.green, opacity: done ? 1 : 0.5 + 0.5 * Math.sin(f / 6) }} />
              {done ? "LISTO" : "EN MARCHA"}
            </div>
          );
          const bar = (
            <div style={{ height: 12 * k, borderRadius: 6 * k, background: "rgba(255,255,255,.1)", overflow: "hidden" }}>
              <div style={{ width: `${prog * 100}%`, height: "100%", borderRadius: 6 * k, background: `linear-gradient(90deg, ${COLORS.gold}, ${COLORS.gold2})` }} />
            </div>
          );
          const badge = done && (
            <div style={{ position: "absolute", right: -18, top: -18, width: 56 * k, height: 56 * k, borderRadius: "50%", background: COLORS.gold, display: "grid", placeItems: "center", transform: `scale(${chk})`, boxShadow: "0 0 24px rgba(241,175,52,.6)" }}>
              <svg width={30 * k} height={30 * k} viewBox="0 0 24 24" fill="none" stroke={COLORS.navy} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10" /></svg>
            </div>
          );
          const frameStyle: React.CSSProperties = { ...card, border: done ? `1.5px solid rgba(241,175,52,.7)` : card.border, opacity: Math.min(1, p * 1.3), boxShadow: done ? `${card.boxShadow}, 0 0 40px -10px rgba(241,175,52,.45)` : card.boxShadow };
          if (v) {
            return (
              <div key={i} style={{ position: "absolute", left: 70, top: 690 + i * 290, width: 940, height: 250, ...frameStyle, padding: "34px 36px", display: "flex", flexDirection: "column", justifyContent: "space-between",
                transform: `translateX(${(1 - p) * 140}px) translateY(${bob}px) scale(${0.9 + p * 0.1})` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
                  {icon}
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 44, color: "#fff", lineHeight: 1.1, whiteSpace: "nowrap" }}>{s.title}</div>
                    <div style={{ marginTop: 6, fontSize: 28, color: done ? COLORS.gold2 : COLORS.muted }}>{done ? s.done : s.doing}</div>
                  </div>
                  <div style={{ marginLeft: "auto" }}>{status}</div>
                </div>
                {bar}
                {badge}
              </div>
            );
          }
          const xs = [640, 960, 1280];
          return (
            <div key={i} style={{ position: "absolute", left: xs[i] - 150, top: 320, width: 300, height: 410, ...frameStyle, padding: "34px 30px", display: "flex", flexDirection: "column",
              transform: `translateY(${(1 - p) * 90 + bob}px) scale(${0.85 + p * 0.15})` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>{icon}{status}</div>
              <div style={{ marginTop: 34, fontFamily: DISPLAY, fontWeight: 800, fontSize: 36, color: "#fff", lineHeight: 1.1 }}>{s.title}</div>
              <div style={{ marginTop: 12, fontSize: 24, color: done ? COLORS.gold2 : COLORS.muted }}>{done ? s.done : s.doing}</div>
              <div style={{ marginTop: "auto" }}>{bar}</div>
              {badge}
            </div>
          );
        })}
      </div>
    </Camera>
  );
};

/* ---------- Cursor de la demostración ---------- */
const DemoCursor: React.FC<{ f: number; G: Geo }> = ({ f, G }) => {
  const { W, H } = useLayout();
  const c0 = T.chat;
  if (f < c0 + 45 || f > T.services) return null;
  const SEND = sendPos(G), TOGGLE = togglePos(G);
  const legs = [
    { from: G.cursorFrom, to: SEND, start: c0 + 50, end: c0 + 93, bend: 0.16 },
    { from: SEND, to: TOGGLE, start: T.connect + 8, end: T.connect + 40, bend: -0.15 },
  ];
  const [x, y] = cursorPos(f, legs);
  const h1 = hesitate(f, c0 + 93, T.send), h2 = hesitate(f, T.connect + 40, T.toggle);
  const s = cursorPress(f, T.send) * cursorPress(f, T.toggle);
  const op = ease(f, [c0 + 45, c0 + 55], [0, 1]) * (1 - ease(f, [T.services - 20, T.services - 4], [0, 1]));
  // El cursor vive dentro de la cámara de cada parte: se dibuja con la misma transformación.
  const cam = f < T.connect ? camTransform(f, G.chatCam, W, H) : camTransform(f, G.connectCam, W, H);
  return (
    <div style={{ position: "absolute", inset: 0, transformOrigin: "0 0", transform: cam }}>
      <Cursor x={x + h1[0] + h2[0]} y={y + h1[1] + h2[1]} scale={s * (G.chat.k > 1 ? 1.3 : 1)} opacity={op} />
    </div>
  );
};
