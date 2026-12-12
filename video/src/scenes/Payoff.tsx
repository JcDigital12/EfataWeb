import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { Background } from "../components/Background";
import { Camera } from "../components/Camera";
import { Stage } from "../components/Stage";
import { Counter } from "../components/Counter";
import { DoorLogo } from "../components/DoorLogo";
import { Eyebrow } from "../components/Eyebrow";
import { Words } from "../components/Words";
import { SearchPhone, FIRST_CARD } from "../components/SearchPhone";
import { COPY, COLORS, TIMING } from "../config";
import { DISPLAY, SANS, enter, exit, ease, EASE_OUT } from "../theme";
import { useLayout } from "../layout";

// Escena 4 · Trabajo real, recompensa y logo (cuadros locales; ver src/timing.json → payoffParts)
const P = TIMING.payoffParts;
const card: React.CSSProperties = { background: "rgba(13,39,71,.92)", border: "1px solid rgba(255,255,255,.10)", borderRadius: 24, boxShadow: "0 40px 90px -40px rgba(0,0,0,.9), inset 0 1px 0 rgba(255,255,255,.06)" };

export const Payoff: React.FC = () => {
  const f = useCurrentFrame();
  const { v } = useLayout();
  const logo = f >= P.logo;
  return (
    <AbsoluteFill>
      <Background seed="pay" glowX={0.5} glowY={logo ? 0.3 : 0.45} intensity={logo ? 1.3 : 0.8} />
      <Stage>
        {f < P.work + 2 && <Search f={f - P.search} v={v} />}
        {f >= P.work && f < P.dash + 2 && <Work f={f - P.work} v={v} />}
        {f >= P.dash && f < P.logo + 2 && <Dashboard f={f - P.dash} v={v} />}
        {logo && <EndCard f={f - P.logo} v={v} />}
      </Stage>
    </AbsoluteFill>
  );
};

/* ---------- La respuesta: la misma búsqueda, ahora con La Patrona primero ---------- */
const Search: React.FC<{ f: number; v: boolean }> = ({ f, v }) => {
  const len = P.work - P.search;
  const ph = v ? { left: 375, top: 640, s: 1.5 } : { left: 450, top: 180, s: 1 };
  // centro de la tarjeta de La Patrona en el escenario (la cámara entra ahí después del toque)
  const cx = ph.left + (FIRST_CARD.x - 165) * ph.s + 165, cy = ph.top + FIRST_CARD.y * ph.s;
  return (
    <Camera frame={f} len={len} push={0} keys={[{ f: 0, s: 1 }, { f: 102, s: 1.03 }, { f: 122, s: 1.3, x: cx, y: cy }, { f: len, s: v ? 2.6 : 3.2, x: cx, y: cy }]}>
      <div style={{ position: "absolute", left: ph.left, top: ph.top, transformOrigin: "50% 0", scale: String(ph.s) } as React.CSSProperties}>
        <SearchPhone f={f} mode="found" />
      </div>
      <div style={{ position: "absolute", left: v ? 0 : 840, right: v ? 0 : undefined, top: v ? 330 : 410, width: v ? undefined : 600 }}>
        <Words frame={f} words={COPY.foundWords} start={22} out={98} size={v ? 96 : 56} align={v ? "center" : "left"} font={DISPLAY} underline={44} />
      </div>
    </Camera>
  );
};

/* ---------- Trabajo real: La Patrona Food Service ---------- */
// Puntos sobre la imagen (fracción del ancho/alto) que señalan cada función real de la página.
const PINS: { x: number; y: number; side: "r" | "l" }[] = [
  { x: 0.708, y: 0.175, side: "r" }, // ES / EN → Bilingüe
  { x: 0.17, y: 0.76, side: "r" }, // celular → Planificador de eventos
  { x: 0.86, y: 0.5, side: "l" }, // iPad → Galería interactiva
  { x: 0.31, y: 0.565, side: "r" }, // Solicitar cotización → Cotizaciones por email
];
const Work: React.FC<{ f: number; v: boolean }> = ({ f, v }) => {
  const len = P.dash - P.work;
  const k = v ? 1.25 : 1;
  const img = v ? { left: 40, top: 760, w: 1000, h: 625 } : { left: 480, top: 204, w: 960, h: 600 };
  const eb = enter(f, 0), n1 = enter(f, 4), n2 = enter(f, 9), frame = enter(f, 8, { dur: 40 }), kind = enter(f, 22), url = enter(f, 30);
  const out = exit(f, len - 15, 15);
  // Ken Burns: empieza cerca de la laptop y se abre a la imagen completa
  const kb = ease(f, [0, 120], [1.16, 1.0]);
  const fx = ease(f, [0, 120], [0.5, 0.5]), fy = ease(f, [0, 120], [0.36, 0.5]);
  const shine = ease(f, [26, 70], [-0.4, 1.4]);
  const name = (
    <div style={{ fontFamily: DISPLAY, fontSize: v ? 104 : 60, letterSpacing: "-0.03em", lineHeight: 1.04, textAlign: "center", whiteSpace: "nowrap" }}>
      <span style={{ display: "inline-block", fontWeight: 800, color: "#fff", opacity: Math.min(1, n1 * 1.4), transform: `translateY(${(1 - n1) * 40}px)` }}>La Patrona</span>
      {v ? <br /> : " "}
      <span style={{ display: "inline-block", fontWeight: 400, color: COLORS.gold, opacity: Math.min(1, n2 * 1.4), transform: `translateY(${(1 - n2) * 40}px)` }}>Food Service</span>
    </div>
  );
  return (
    <Camera frame={f} len={len} keys={[{ f: 0, s: 1 }]} push={0.03}>
      <div style={{ position: "absolute", inset: 0, opacity: 1 - out, transform: `scale(${1 - out * 0.06})`, transformOrigin: "50% 50%", filter: `blur(${out * 6}px)`, fontFamily: SANS }}>
        <Eyebrow text={COPY.work.eyebrow} p={eb} scale={k} style={{ position: "absolute", left: 0, right: 0, top: v ? 330 : 56 }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: v ? 420 : 112 }}>{name}</div>
        {v && (
          <div style={{ position: "absolute", left: 0, right: 0, top: 660, textAlign: "center", fontSize: 32, color: COLORS.muted, opacity: kind, transform: `translateY(${(1 - kind) * 16}px)` }}>{COPY.work.kind}</div>
        )}
        {/* la imagen real del proyecto */}
        <div style={{ position: "absolute", left: img.left, top: img.top, width: img.w, height: img.h, borderRadius: 22 * k, overflow: "hidden",
          border: "1.5px solid rgba(241,175,52,.55)", boxShadow: "0 50px 110px -40px rgba(0,0,0,.95), 0 0 60px -20px rgba(241,175,52,.35)",
          opacity: Math.min(1, frame * 1.3), transform: `translateY(${(1 - frame) * 70}px) scale(${0.92 + frame * 0.08})` }}>
          <div style={{ position: "absolute", inset: 0, transformOrigin: `${fx * 100}% ${fy * 100}%`, transform: `scale(${kb})` }}>
            <Img src={staticFile("la-patrona.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            {COPY.work.chips.map((c, i) => {
              const pin = PINS[i];
              const p = enter(f, 62 + i * 6);
              const pulse = (Math.max(0, f - 62 - i * 6) % 40) / 40;
              return (
                <div key={i} style={{ position: "absolute", left: pin.x * img.w, top: pin.y * img.h, transform: `scale(${1 / kb})`, transformOrigin: "0 0" }}>
                  <div style={{ position: "absolute", left: -9 * k, top: -9 * k, width: 18 * k, height: 18 * k, borderRadius: "50%", background: COLORS.gold, boxShadow: "0 0 0 4px rgba(10,37,67,.7), 0 0 16px rgba(241,175,52,.9)", transform: `scale(${p})` }} />
                  <div style={{ position: "absolute", left: -9 * k, top: -9 * k, width: 18 * k, height: 18 * k, borderRadius: "50%", border: `2px solid ${COLORS.gold}`, opacity: p * (1 - pulse), transform: `scale(${1 + pulse * 1.8})` }} />
                  <div style={{ position: "absolute", top: -22 * k, [pin.side === "r" ? "left" : "right"]: 20 * k, height: 44 * k, display: "flex", alignItems: "center", gap: 8 * k, padding: `0 ${16 * k}px`,
                    borderRadius: 99, background: "rgba(7,20,38,.88)", border: "1.5px solid rgba(241,175,52,.75)", color: "#fff", fontSize: 19 * k, fontWeight: 600, whiteSpace: "nowrap",
                    boxShadow: "0 10px 24px -8px rgba(0,0,0,.7)", opacity: Math.min(1, p * 1.4), transform: `translateX(${(1 - p) * (pin.side === "r" ? -16 : 16)}px) scale(${0.85 + p * 0.15})`, transformOrigin: pin.side === "r" ? "0 50%" : "100% 50%" } as React.CSSProperties}>
                    <svg width={16 * k} height={16 * k} viewBox="0 0 24 24" fill="none" stroke={COLORS.gold} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10" /></svg>
                    {c}
                  </div>
                </div>
              );
            })}
          </div>
          {/* reflejo de luz al aparecer */}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(110deg, transparent 40%, rgba(255,240,210,.22) 50%, transparent 60%)", backgroundSize: "250% 100%", backgroundPosition: `${(1 - shine) * 100}% 0`, mixBlendMode: "screen" }} />
        </div>
        {/* tipo de negocio y dirección real */}
        <div style={{ position: "absolute", left: 0, right: 0, top: v ? 1420 : 828, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 * k }}>
          {!v && <div style={{ fontSize: 26, color: COLORS.muted, opacity: kind, transform: `translateY(${(1 - kind) * 16}px)` }}>{COPY.work.kind}</div>}
          <div style={{ display: "flex", alignItems: "center", gap: 10 * k, fontSize: 22 * k, fontWeight: 600, color: COLORS.gold2, opacity: url, transform: `translateY(${(1 - url) * 16}px)` }}>
            <span style={{ width: 10 * k, height: 10 * k, borderRadius: "50%", background: COLORS.green, boxShadow: "0 0 10px rgba(61,220,132,.8)" }} />
            lapatronafoodservice.netlify.app
          </div>
        </div>
      </div>
    </Camera>
  );
};

/* ---------- Tablero (ejemplo) ---------- */
const DAYS = ["L", "M", "M", "J", "V", "S", "D"];
const BARS = [0.35, 0.5, 0.42, 0.62, 0.78, 0.95, 0.7];

const Dashboard: React.FC<{ f: number; v: boolean }> = ({ f, v }) => {
  const len = P.logo - P.dash;
  const k = v ? 1.15 : 1;
  const L = v
    ? { box: { left: 60, top: 370, w: 960 }, kpi: { left: 0, top: 96, w: 960, h: 380 }, feed: { left: 0, top: 500, w: 960, dy: 126, h: 110 }, bars: { left: 0, top: 886, w: 960, h: 300 }, cam: { x: 540, y: 656, s: 1.1 } }
    : { box: { left: 420, top: 160, w: 1080 }, kpi: { left: 0, top: 90, w: 500, h: 350 }, feed: { left: 530, top: 90, w: 550, dy: 118, h: 104 }, bars: { left: 0, top: 470, w: 1080, h: 290 }, cam: { x: 700, y: 440, s: 1.4 } };
  const S = v ? 1 : 0.9; // en 16:9 y 1:1 el tablero se reduce para dejar margen dentro del cuadrado central
  const p = enter(f, 0);
  const out = exit(f, len - 15, 15);
  const kpi = enter(f, 6);
  const h = enter(f, 80);
  const b = enter(f, 92);
  // cámara: empieza cerca del contador y retrocede mientras el tablero se resuelve
  return (
    <Camera frame={f} len={len} push={0.015} keys={[{ f: 0, s: L.cam.s, x: L.cam.x, y: L.cam.y }, { f: 55, s: L.cam.s, x: L.cam.x, y: L.cam.y }, { f: 115, s: 1 }]}>
      <div style={{ position: "absolute", left: L.box.left, top: L.box.top, width: L.box.w, height: L.bars.top + L.bars.h, fontFamily: SANS, opacity: Math.min(1, p * 1.4) * (1 - out),
        transform: `scale(${(0.95 + p * 0.05) * (1 - out * 0.1) * S})`, transformOrigin: "50% 50%", filter: `blur(${out * 8}px)` }}>
        {/* encabezado */}
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 70 * k, display: "flex", alignItems: "center", justifyContent: "space-between", opacity: Math.min(1, h * 1.3), transform: `translateY(${(1 - h) * 20}px)` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <DoorLogo size={56 * k} open={1} />
            <span style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 36 * k, color: "#fff" }}>{COPY.dashTitle}</span>
            <span style={{ fontSize: 22 * k, color: COLORS.muted, marginLeft: 6 }}>· {COPY.dashSub}</span>
          </div>
          <span style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 20 * k, fontWeight: 600, color: COLORS.green, background: "rgba(61,220,132,.12)", borderRadius: 30, padding: `${10 * k}px ${18 * k}px` }}>
            <span style={{ width: 10, height: 10, borderRadius: 5, background: COLORS.green, opacity: 0.5 + 0.5 * Math.sin(f / 7) }} />{COPY.open247}
          </span>
        </div>
        {/* KPI con contador */}
        <div style={{ position: "absolute", left: L.kpi.left, top: L.kpi.top, width: L.kpi.w, height: L.kpi.h, ...card, padding: `${34 * k}px ${38 * k}px`, opacity: Math.min(1, kpi * 1.3), transform: `translateY(${(1 - kpi) * 40}px)` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontSize: 24 * k, color: COLORS.muted, fontWeight: 500 }}>{COPY.counterLabel}</div>
            <span style={{ fontSize: 15 * k, fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: COLORS.muted, border: "1px solid rgba(169,182,202,.4)", borderRadius: 99, padding: `${5 * k}px ${12 * k}px` }}>{COPY.example}</span>
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 18 * k, marginTop: 14 * k }}>
            <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 150 * k, color: "#fff", lineHeight: 1, letterSpacing: "-0.03em" }}>
              <Counter frame={f} start={20} to={COPY.counterTo} />
            </div>
            <span style={{ fontSize: 24 * k, fontWeight: 700, color: COLORS.green, opacity: ease(f, [70, 84], [0, 1]) }}>▲</span>
          </div>
          <svg width={L.kpi.w - 76 * k} height={90 * k} viewBox="0 0 424 90" preserveAspectRatio="none" style={{ position: "absolute", left: 38 * k, bottom: 26 * k, overflow: "visible" }}>
            {(() => {
              const d = ease(f, [24, 90], [0, 1]);
              const pts = [[0, 80], [60, 70], [120, 74], [180, 52], [240, 56], [300, 30], [360, 22], [424, 6]];
              const n = Math.max(2, Math.ceil(d * pts.length));
              const sub = pts.slice(0, n);
              return <>
                <polyline points={sub.map((q) => q.join(",")).join(" ")} fill="none" stroke={COLORS.gold} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" opacity={d > 0 ? 1 : 0} />
              </>;
            })()}
          </svg>
        </div>
        {/* actividad */}
        {COPY.feed.map((it, i) => {
          const r = enter(f, 84 + i * 6);
          return (
            <div key={i} style={{ position: "absolute", left: L.feed.left, top: L.feed.top + i * L.feed.dy, width: L.feed.w, height: L.feed.h, ...card, display: "flex", alignItems: "center", gap: 18 * k, padding: `0 ${24 * k}px`,
              opacity: Math.min(1, r * 1.3), transform: `translateX(${(1 - r) * 60}px)` }}>
              <div style={{ width: 56 * k, height: 56 * k, borderRadius: 16 * k, background: i === 1 ? "rgba(61,220,132,.15)" : "rgba(241,175,52,.15)", display: "grid", placeItems: "center", flex: "none" }}>
                <svg width={28 * k} height={28 * k} viewBox="0 0 24 24" fill="none" stroke={i === 1 ? COLORS.green : COLORS.gold} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  {i === 1 ? <path d="M20.5 3.5A11 11 0 0 0 3.2 16.8L2 22l5.3-1.4A11 11 0 0 0 20.5 3.5Z" /> : <path d="M6 3h9l3 3v15H6zM9 9h6M9 13h6M9 17h4" />}
                </svg>
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 24 * k, fontWeight: 600, color: "#fff" }}>{it.t}</div>
                <div style={{ fontSize: 20 * k, color: COLORS.muted, whiteSpace: "nowrap" }}>{it.s}</div>
              </div>
              <span style={{ marginLeft: "auto", fontSize: 16 * k, fontWeight: 700, letterSpacing: "0.1em", color: COLORS.navy, background: COLORS.gold, borderRadius: 20, padding: `${5 * k}px ${12 * k}px` }}>NUEVO</span>
            </div>
          );
        })}
        {/* barras de la semana */}
        <div style={{ position: "absolute", left: L.bars.left, top: L.bars.top, width: L.bars.w, height: L.bars.h, ...card, padding: `${28 * k}px ${40 * k}px`, opacity: Math.min(1, b * 1.3), transform: `translateY(${(1 - b) * 40}px)` }}>
          <div style={{ fontSize: 22 * k, color: COLORS.muted, fontWeight: 500 }}>Visitas por día</div>
          <div style={{ position: "absolute", left: 40 * k, right: 40 * k, bottom: 52 * k, height: 160, display: "flex", alignItems: "flex-end", gap: 34 * k }}>
            {BARS.map((val, i) => {
              const g = enter(f, 104 + i * 3);
              return <div key={i} style={{ flex: 1, height: `${val * 100 * g}%`, borderRadius: "10px 10px 4px 4px", background: i === 5 ? `linear-gradient(180deg, ${COLORS.gold2}, ${COLORS.gold})` : "#24497A" }} />;
            })}
          </div>
          <div style={{ position: "absolute", left: 40 * k, right: 40 * k, bottom: 18 * k, display: "flex", gap: 34 * k }}>
            {DAYS.map((d, i) => <div key={i} style={{ flex: 1, textAlign: "center", fontSize: 18 * k, color: COLORS.dim }}>{d}</div>)}
          </div>
        </div>
      </div>
    </Camera>
  );
};

/* ---------- Cierre con el logo ---------- */
export const EndCard: React.FC<{ f: number; v: boolean }> = ({ f, v }) => {
  const door = enter(f, 4);
  const open = ease(f, [18, 80], [0, 1]);
  const w1 = enter(f, 40), w2 = enter(f, 45);
  const tag = enter(f, 70), cta = enter(f, 88), wa = enter(f, 98);
  const shine = ease(f, [130, 175], [-0.3, 1.3]);
  const len = P.end - P.logo;
  return (
    <Camera frame={f} len={len} keys={[{ f: 0, s: 1 }]} push={0.05}>
      <div style={{ position: "absolute", left: 0, right: 0, top: v ? 430 : 120, display: "flex", flexDirection: "column", alignItems: "center", fontFamily: SANS }}>
        <div style={{ opacity: Math.min(1, door * 1.4), transform: `scale(${0.6 + door * 0.4}) translateY(${Math.sin(f / 40) * 4}px)` }}>
          <DoorLogo size={v ? 470 : 330} open={open} glow={open * 1.2} />
        </div>
        <div style={{ fontFamily: DISPLAY, fontSize: v ? 170 : 132, letterSpacing: "-0.03em", lineHeight: 1, marginTop: 4, whiteSpace: "nowrap" }}>
          <span style={{ display: "inline-block", fontWeight: 800, color: "#fff", opacity: Math.min(1, w1 * 1.4), transform: `translateY(${(1 - w1) * 60}px)` }}>{COPY.brand}</span>{" "}
          <span style={{ display: "inline-block", fontWeight: 400, color: COLORS.gold, opacity: Math.min(1, w2 * 1.4), transform: `translateY(${(1 - w2) * 60}px)` }}>{COPY.brand2}</span>
        </div>
        <div style={{ marginTop: v ? 34 : 26, fontSize: v ? 29 : 28, fontWeight: 600, letterSpacing: v ? "0.2em" : "0.22em", textTransform: "uppercase", color: COLORS.gold, opacity: tag, transform: `translateY(${(1 - tag) * 24}px)`, whiteSpace: "nowrap" }}>{COPY.tagline}</div>
        <div style={{ position: "relative", overflow: "hidden", marginTop: v ? 60 : 40, fontFamily: DISPLAY, fontWeight: 800, fontSize: v ? 46 : 38, color: COLORS.navy, background: COLORS.gold, borderRadius: 18, padding: v ? "28px 48px" : "22px 40px", whiteSpace: "nowrap",
          boxShadow: `0 20px 50px -18px rgba(241,175,52,.8), 0 0 ${20 + 10 * Math.sin(f / 12)}px rgba(241,175,52,.35)`, opacity: Math.min(1, cta * 1.3), transform: `scale(${0.8 + cta * 0.2})` }}>
          {COPY.cta}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(110deg, transparent 35%, rgba(255,255,255,.65) 50%, transparent 65%)", backgroundSize: "250% 100%", backgroundPosition: `${(1 - shine) * 100}% 0` }} />
        </div>
        <div style={{ marginTop: v ? 34 : 26, display: "flex", alignItems: "center", gap: 12, fontSize: v ? 36 : 28, color: COLORS.text, opacity: wa, transform: `translateY(${(1 - wa) * 20}px)` }}>
          <svg width={v ? 38 : 30} height={v ? 38 : 30} viewBox="0 0 24 24" fill="#25D366"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Z" /><path d="M16.5 14.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.5-.3Z" fill="#fff" /></svg>
          {COPY.whatsapp}
        </div>
      </div>
    </Camera>
  );
};
