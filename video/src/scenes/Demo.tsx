import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Background } from "../components/Background";
import { Camera } from "../components/Camera";
import { Stage } from "../components/Stage";
import { Cursor, cursorPos, cursorPress, hesitate } from "../components/Cursor";
import { DoorLogo } from "../components/DoorLogo";
import { COPY, COLORS } from "../config";
import { DISPLAY, SANS, enter, exit, ease, press, EASE_OUT } from "../theme";

// Escena 3 · Demostración (300–1200 global; local 0–900)
// Tiempos locales de cada parte:
const T = { ask: 0, meet: 150, chat: 240, send: 362, connect: 480, toggle: 530, cards: 660, end: 900 };

const card: React.CSSProperties = { background: "rgba(13,39,71,.92)", border: `1px solid rgba(255,255,255,.10)`, borderRadius: 26, boxShadow: "0 40px 90px -40px rgba(0,0,0,.9), inset 0 1px 0 rgba(255,255,255,.06)" };

export const Demo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Background seed="demo" glowX={0.5} glowY={0.4} />
      <Stage>
        {f < T.meet && <Ask f={f} />}
        {f >= T.meet && f < T.chat + 2 && <Meet f={f - T.meet} />}
        {f >= T.chat && f < T.connect + 20 && <Chat f={f} />}
        {f >= T.connect - 2 && f < T.cards + 20 && <Connect f={f} />}
        {f >= T.cards - 6 && <Services f={f} />}
        <DemoCursor f={f} />
      </Stage>
      {/* destello en el corte a "Conoce Efatá Web" */}
      <AbsoluteFill style={{ background: COLORS.gold2, opacity: f >= T.meet ? ease(f, [T.meet, T.meet + 16], [0.85, 0], EASE_OUT) : 0, pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};

/* ---------- La pregunta se escribe sola ---------- */
const Ask: React.FC<{ f: number }> = ({ f }) => {
  const q = COPY.question;
  const cut = q.indexOf("para tu");
  const n = Math.round(ease(f, [10, 100], [0, q.length], (t) => t));
  const caretOn = Math.floor(f / 16) % 2 === 0 || f < 100;
  const l1 = q.slice(0, Math.min(n, cut)).trimEnd();
  const l2 = n > cut ? q.slice(cut, n) : "";
  const caret = <span style={{ display: "inline-block", width: 6, height: 74, background: COLORS.gold, marginLeft: 8, verticalAlign: "-8px", opacity: caretOn ? 1 : 0 }} />;
  return (
    <Camera frame={f} len={150} keys={[{ f: 0, s: 1 }]} push={0.05}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 380, textAlign: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 76, letterSpacing: "-0.03em", color: "#fff", lineHeight: 1.18 }}>
        <div style={{ height: 90, whiteSpace: "nowrap" }}>{l1}{n <= cut && caret}</div>
        <div style={{ height: 90, whiteSpace: "nowrap", color: COLORS.gold }}>{l2}{n > cut && caret}</div>
      </div>
    </Camera>
  );
};

/* ---------- Conoce Efatá Web ---------- */
const Meet: React.FC<{ f: number }> = ({ f }) => {
  const p = enter(f, 0);
  const open = ease(f, [6, 50], [0, 1]);
  const w1 = enter(f, 14), w2 = enter(f, 18), w0 = enter(f, 8);
  const out = exit(f, 78, 12);
  return (
    <Camera frame={f} len={90} keys={[{ f: 0, s: 1 }]} push={0.04}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 170, display: "flex", flexDirection: "column", alignItems: "center", opacity: 1 - out, transform: `scale(${1 - out * 0.06})` }}>
        <div style={{ transform: `scale(${0.7 + p * 0.3})`, opacity: Math.min(1, p * 1.5) }}>
          <DoorLogo size={300} open={open} glow={open} />
        </div>
        <div style={{ fontFamily: SANS, fontSize: 40, fontWeight: 500, letterSpacing: "0.3em", textTransform: "uppercase", color: COLORS.muted, marginTop: 10, opacity: w0, transform: `translateY(${(1 - w0) * 20}px)` }}>{COPY.meet}</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 140, letterSpacing: "-0.03em", lineHeight: 1.05, whiteSpace: "nowrap" }}>
          <span style={{ display: "inline-block", fontWeight: 800, color: "#fff", opacity: Math.min(1, w1 * 1.4), transform: `translateY(${(1 - w1) * 60}px)` }}>{COPY.brand}</span>{" "}
          <span style={{ display: "inline-block", fontWeight: 400, color: COLORS.gold, opacity: Math.min(1, w2 * 1.4), transform: `translateY(${(1 - w2) * 60}px)` }}>{COPY.brand2}</span>
        </div>
      </div>
    </Camera>
  );
};

/* ---------- Chat y barra de mensaje ---------- */
const SEND: [number, number] = [1338, 852];
const Chat: React.FC<{ f: number }> = ({ f }) => {
  const l = f - T.chat;
  const win = enter(f, T.chat);
  const out = exit(f, 466);
  const typed = Math.round(ease(f, [262, 330], [0, COPY.chatUser.length], (t) => t));
  const sent = f >= T.send + 6;
  const hello = enter(f, 252), user = enter(f, T.send + 6), reply = enter(f, 414);
  const dots = f >= 380 && f < 414;
  const btn = press(f, T.send, 0.08);
  const bubble = (p: number, side: "l" | "r", text: string, top: number) => (
    <div style={{ position: "absolute", top, [side === "l" ? "left" : "right"]: 34, maxWidth: 560, padding: "18px 24px", borderRadius: 24,
      borderBottomLeftRadius: side === "l" ? 6 : 24, borderBottomRightRadius: side === "r" ? 6 : 24,
      background: side === "l" ? "rgba(255,255,255,.08)" : COLORS.gold, color: side === "l" ? "#fff" : COLORS.navy, fontSize: 28, fontWeight: side === "l" ? 400 : 600, lineHeight: 1.35,
      opacity: Math.min(1, p * 1.4), transform: `translateY(${(1 - p) * 30}px) scale(${0.9 + p * 0.1})`, transformOrigin: side === "l" ? "0 100%" : "100% 100%" } as React.CSSProperties}>{text}</div>
  );
  return (
    <Camera frame={f} len={T.connect + 20} push={0}
      keys={[{ f: 300, s: 1 }, { f: 346, s: 1.25, x: 975, y: 760 }, { f: 376, s: 1.25, x: 975, y: 760 }, { f: 420, s: 1 }]}>
      <div style={{ position: "absolute", left: 510, top: 140, width: 900, height: 790, ...card, overflow: "hidden", fontFamily: SANS,
        opacity: Math.min(1, win * 1.3) * (1 - out), transform: `translate(${-out * 120}px, ${(1 - win) * 80}px) scale(${0.94 + win * 0.06})` }}>
        {/* encabezado */}
        <div style={{ height: 100, display: "flex", alignItems: "center", gap: 18, padding: "0 30px", borderBottom: "1px solid rgba(255,255,255,.08)", background: "rgba(255,255,255,.03)" }}>
          <div style={{ width: 62, height: 62, borderRadius: 31, background: COLORS.navy, display: "grid", placeItems: "center", border: `2px solid ${COLORS.gold}` }}><DoorLogo size={46} open={1} /></div>
          <div>
            <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 30, color: "#fff" }}>Efatá <span style={{ fontWeight: 400, color: COLORS.gold }}>Web</span></div>
            <div style={{ fontSize: 20, color: COLORS.muted, display: "flex", alignItems: "center", gap: 8 }}><span style={{ width: 10, height: 10, borderRadius: 5, background: COLORS.green }} />en línea</div>
          </div>
        </div>
        {/* mensajes */}
        <div style={{ position: "absolute", left: 0, right: 0, top: 100, bottom: 120 }}>
          {bubble(hello, "l", COPY.chatHello, 34)}
          {sent && bubble(user, "r", COPY.chatUser, 150)}
          {dots && (
            <div style={{ position: "absolute", left: 34, top: 292, padding: "22px 26px", borderRadius: 24, borderBottomLeftRadius: 6, background: "rgba(255,255,255,.08)", display: "flex", gap: 10 }}>
              {[0, 1, 2].map((i) => <span key={i} style={{ width: 12, height: 12, borderRadius: 6, background: COLORS.muted, transform: `translateY(${Math.sin((f - 380) / 4 - i) * 5}px)` }} />)}
            </div>
          )}
          {f >= 414 && bubble(reply, "l", COPY.chatReply, 292)}
        </div>
        {/* barra de mensaje */}
        <div style={{ position: "absolute", left: 30, right: 30, bottom: 26, height: 76, display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ flex: 1, height: 76, borderRadius: 38, background: "rgba(255,255,255,.06)", border: `1.5px solid ${typed > 0 && !sent ? "rgba(241,175,52,.6)" : "rgba(255,255,255,.12)"}`, display: "flex", alignItems: "center", padding: "0 28px", fontSize: 26, color: "#fff", whiteSpace: "nowrap", overflow: "hidden" }}>
            {sent ? <span style={{ color: COLORS.dim }}>Escribe un mensaje…</span> : typed === 0 ? <span style={{ color: COLORS.dim }}>Escribe un mensaje…</span> : <>{COPY.chatUser.slice(0, typed)}<span style={{ width: 3, height: 32, background: COLORS.gold, marginLeft: 3, opacity: Math.floor(l / 14) % 2 ? 1 : 0.2 }} /></>}
          </div>
          <div style={{ width: 76, height: 76, borderRadius: 38, background: COLORS.gold, display: "grid", placeItems: "center", transform: `scale(${btn})`,
            boxShadow: f > 330 && f < T.send + 10 ? "0 0 0 8px rgba(241,175,52,.18), 0 0 30px rgba(241,175,52,.55)" : "0 10px 24px -10px rgba(241,175,52,.7)" }}>
            <svg width="34" height="34" viewBox="0 0 24 24" fill={COLORS.navy}><path d="M3.4 20.4 21 12 3.4 3.6 3.4 10.2 15 12 3.4 13.8Z" /></svg>
          </div>
        </div>
      </div>
    </Camera>
  );
};

/* ---------- Interruptor y nodos conectados ---------- */
const TOGGLE: [number, number] = [1262, 262];
const HUB: [number, number] = [960, 650];
const NODES: [number, number][] = [[620, 520], [1300, 520], [620, 790], [1300, 790]];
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
const Connect: React.FC<{ f: number }> = ({ f }) => {
  const row = enter(f, T.connect + 4);
  const out = exit(f, T.cards - 10);
  const on = f >= T.toggle + 2;
  const knob = enter(f, T.toggle + 2, { damping: 12 });
  const sw = press(f, T.toggle, 0.06);
  const glow = on ? 0.55 + 0.25 * Math.sin((f - T.toggle) / 8) : 0;
  const hub = enter(f, T.toggle + 8);
  return (
    <Camera frame={f} len={T.cards + 20} push={0} keys={[{ f: T.connect, s: 1 }, { f: T.cards, s: 1.04, y: 520 }]}>
      <div style={{ position: "absolute", inset: 0, opacity: 1 - out, transform: `scale(${1 - out * 0.08})`, transformOrigin: "960px 540px", fontFamily: SANS }}>
        {/* fila del interruptor */}
        <div style={{ position: "absolute", left: 560, top: 205, width: 800, height: 114, ...card, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 36px",
          opacity: Math.min(1, row * 1.3), transform: `translateY(${(1 - row) * 50}px)` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={COLORS.gold} strokeWidth="1.8" strokeLinecap="round"><path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1" /></svg>
            <span style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: 34, color: "#fff" }}>{COPY.toggle}</span>
          </div>
          <div style={{ width: 120, height: 62, borderRadius: 31, position: "relative", transform: `scale(${sw})`,
            background: on ? COLORS.gold : "rgba(255,255,255,.14)",
            boxShadow: on ? `0 0 ${18 + glow * 26}px rgba(241,175,52,${glow}), 0 0 0 ${4 + glow * 4}px rgba(241,175,52,${glow * 0.25})` : "inset 0 0 0 1.5px rgba(255,255,255,.2)" }}>
            <div style={{ position: "absolute", top: 6, left: 6 + (on ? knob : 0) * 58, width: 50, height: 50, borderRadius: 25, background: on ? COLORS.navy : "#fff", boxShadow: "0 4px 10px rgba(0,0,0,.35)" }} />
          </div>
        </div>
        {/* líneas */}
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          {NODES.map((n, i) => {
            const s0 = T.toggle + 14 + i * 4;
            const draw = ease(f, [s0, s0 + 26], [0, 1]);
            const steps = 30, pts: string[] = [];
            for (let k = 0; k <= steps * draw; k++) { const p = bez(HUB, n, k / steps); pts.push(p.join(",")); }
            const pulseT = ((f - s0 - 26) % 50) / 50;
            const pp = bez(HUB, n, pulseT < 0 ? 0 : pulseT);
            return (
              <g key={i}>
                {pts.length > 1 && <polyline points={pts.join(" ")} fill="none" stroke={COLORS.gold} strokeWidth={3} strokeOpacity={0.55} strokeDasharray="10 8" />}
                {f > s0 + 26 && <circle cx={pp[0]} cy={pp[1]} r={7} fill={COLORS.gold2} style={{ filter: "drop-shadow(0 0 8px #F1AF34)" }} />}
              </g>
            );
          })}
        </svg>
        {/* nodo central */}
        <div style={{ position: "absolute", left: HUB[0] - 150, top: HUB[1] - 70, width: 300, height: 140, ...card, border: `2px solid ${COLORS.gold}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 16,
          opacity: Math.min(1, hub * 1.3), transform: `scale(${0.6 + hub * 0.4})`, boxShadow: `0 0 40px rgba(241,175,52,${0.25 * hub})` }}>
          <DoorLogo size={78} open={1} />
          <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 32, color: "#fff" }}>{COPY.hub}</span>
        </div>
        {/* nodos */}
        {NODES.map((n, i) => {
          const p = enter(f, T.toggle + 22 + i * 4);
          return (
            <div key={i} style={{ position: "absolute", left: n[0] - 160, top: n[1] - 46, width: 320, height: 92, ...card, display: "flex", alignItems: "center", gap: 14, padding: "0 22px",
              opacity: Math.min(1, p * 1.3), transform: `scale(${0.7 + p * 0.3})` }}>
              <div style={{ width: 52, height: 52, borderRadius: 14, background: "rgba(241,175,52,.14)", display: "grid", placeItems: "center", flex: "none" }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={COLORS.gold} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{ICONS[i]}</svg>
              </div>
              <span style={{ fontSize: 24, fontWeight: 600, color: "#fff", lineHeight: 1.2 }}>{COPY.nodes[i]}</span>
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
const Services: React.FC<{ f: number }> = ({ f }) => {
  const head = enter(f, T.cards + 6);
  const out = exit(f, T.end - 16, 16);
  const xs = [620, 960, 1300];
  return (
    <Camera frame={f} len={T.end} push={0} keys={[{ f: T.cards, s: 1.04, x: 900 }, { f: T.end, s: 1.0, x: 1000 }]}>
      <div style={{ position: "absolute", inset: 0, fontFamily: SANS, opacity: 1 - out, transform: `translateY(${-out * 40}px)` }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 190, textAlign: "center", fontFamily: DISPLAY, fontWeight: 800, fontSize: 64, letterSpacing: "-0.02em", color: "#fff",
          opacity: Math.min(1, head * 1.3), transform: `translateY(${(1 - head) * 40}px)` }}>
          {COPY.working}
        </div>
        {COPY.services.map((s, i) => {
          const st = T.cards + 20 + i * 22;
          const p = enter(f, st);
          const prog = ease(f, [st + 18, st + 98], [0, 1]);
          const done = f >= st + 98;
          const chk = enter(f, st + 98, { damping: 10 });
          const bob = Math.sin((f - st) / 30 + i) * 4;
          return (
            <div key={i} style={{ position: "absolute", left: xs[i] - 160, top: 330, width: 320, height: 410, ...card, padding: "34px 30px", display: "flex", flexDirection: "column",
              border: done ? `1.5px solid rgba(241,175,52,.7)` : card.border, opacity: Math.min(1, p * 1.3), transform: `translateY(${(1 - p) * 90 + bob}px) scale(${0.85 + p * 0.15})` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ width: 72, height: 72, borderRadius: 20, background: i === 1 ? COLORS.gold : COLORS.navy, display: "grid", placeItems: "center", border: "1px solid rgba(241,175,52,.4)" }}>
                  <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke={i === 1 ? COLORS.navy : COLORS.gold} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{SERVICE_ICONS[i]}</svg>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 17, fontWeight: 600, letterSpacing: "0.12em", color: done ? COLORS.gold : COLORS.muted }}>
                  <span style={{ width: 10, height: 10, borderRadius: 5, background: done ? COLORS.gold : COLORS.green, opacity: done ? 1 : 0.5 + 0.5 * Math.sin(f / 6) }} />
                  {done ? "LISTO" : "EN MARCHA"}
                </div>
              </div>
              <div style={{ marginTop: 34, fontFamily: DISPLAY, fontWeight: 800, fontSize: 36, color: "#fff", lineHeight: 1.1 }}>{s.title}</div>
              <div style={{ marginTop: 12, fontSize: 24, color: done ? COLORS.gold2 : COLORS.muted }}>{done ? s.done : s.doing}</div>
              <div style={{ marginTop: "auto", height: 12, borderRadius: 6, background: "rgba(255,255,255,.1)", overflow: "hidden" }}>
                <div style={{ width: `${prog * 100}%`, height: "100%", borderRadius: 6, background: `linear-gradient(90deg, ${COLORS.gold}, ${COLORS.gold2})` }} />
              </div>
              {done && (
                <div style={{ position: "absolute", right: -18, top: -18, width: 56, height: 56, borderRadius: 28, background: COLORS.gold, display: "grid", placeItems: "center", transform: `scale(${chk})`, boxShadow: "0 0 24px rgba(241,175,52,.6)" }}>
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke={COLORS.navy} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10" /></svg>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Camera>
  );
};

/* ---------- Cursor de la demostración ---------- */
const DemoCursor: React.FC<{ f: number }> = ({ f }) => {
  if (f < 296 || f > T.cards - 4) return null;
  const legs = [
    { from: [1700, 1160] as [number, number], to: SEND, start: 300, end: 346, bend: 0.16 },
    { from: SEND, to: TOGGLE, start: 488, end: 520, bend: -0.15 },
  ];
  const [x, y] = cursorPos(f, legs);
  const h1 = hesitate(f, 346, T.send), h2 = hesitate(f, 520, T.toggle);
  const s = cursorPress(f, T.send) * cursorPress(f, T.toggle);
  const op = ease(f, [296, 306], [0, 1]) * (1 - ease(f, [T.cards - 24, T.cards - 6], [0, 1]));
  // El cursor vive dentro de la cámara de cada parte: se dibuja con la misma transformación.
  const cam = f < T.connect ? chatCam(f) : connectCam(f);
  return (
    <div style={{ position: "absolute", inset: 0, transformOrigin: "0 0", transform: cam }}>
      <Cursor x={x + h1[0] + h2[0]} y={y + h1[1] + h2[1]} scale={s} opacity={op} />
    </div>
  );
};
// misma cámara que Chat y Connect (para que el cursor siga exactamente lo que se ve)
import { EASE_INOUT } from "../theme";
function seg(f: number, keys: { f: number; s: number; x?: number; y?: number }[]) {
  const get = (k: "s" | "x" | "y", d: number) => {
    const vals = keys.map((kk) => (kk as any)[k] ?? d);
    if (f <= keys[0].f) return vals[0];
    for (let i = 0; i < keys.length - 1; i++) if (f <= keys[i + 1].f) return interpolate(f, [keys[i].f, keys[i + 1].f], [vals[i], vals[i + 1]], { easing: EASE_INOUT, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return vals[vals.length - 1];
  };
  const s = get("s", 1), x = get("x", 960), y = get("y", 540);
  return `translate(960px, 540px) scale(${s}) translate(${-x}px, ${-y}px)`;
}
const chatCam = (f: number) => seg(f, [{ f: 300, s: 1 }, { f: 346, s: 1.25, x: 975, y: 760 }, { f: 376, s: 1.25, x: 975, y: 760 }, { f: 420, s: 1 }]);
const connectCam = (f: number) => seg(f, [{ f: T.connect, s: 1 }, { f: T.cards, s: 1.04, y: 520 }]);
