import React from "react";
import { COPY, COLORS } from "../config";
import { SANS, enter, ease } from "../theme";

/**
 * Celular con la búsqueda "catering cerca de mí" (330 × 690, en vectores).
 * mode "problem": salen otros caterings (sin nombre) y "Tu negocio · Sin página web" tiembla y se apaga.
 * mode "found":   el primer resultado es La Patrona Food Service, brilla en dorado y un dedo lo toca.
 */
export const PHONE = { w: 330, h: 690 };
// centro de la tarjeta del primer resultado, medido desde la esquina del celular
export const FIRST_CARD = { x: 165, y: 172 };

const Star: React.FC<{ s?: number }> = ({ s = 14 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill={COLORS.gold}><path d="m12 2.5 2.9 6.2 6.6.7-5 4.5 1.4 6.6L12 17.2l-5.9 3.3 1.4-6.6-5-4.5 6.6-.7z" /></svg>
);
const Tag: React.FC = () => <span style={{ fontSize: 13, fontWeight: 600, color: COLORS.navy, background: COLORS.gold, borderRadius: 20, padding: "3px 10px", whiteSpace: "nowrap" }}>Sitio web</span>;

/** Resultado genérico: no lleva nombre para no inventar negocios reales. */
const Skeleton: React.FC<{ p: number; stars: string; w: number; dim?: number }> = ({ p, stars, w, dim = 1 }) => (
  <div style={{ background: "rgba(255,255,255,.07)", borderRadius: 16, padding: "16px 14px", opacity: Math.min(1, p * 1.3) * dim, transform: `translateY(${(1 - p) * 26}px)` }}>
    <div style={{ height: 14, width: `${w}%`, borderRadius: 7, background: "rgba(255,255,255,.28)" }} />
    <div style={{ height: 10, width: `${w - 22}%`, borderRadius: 5, background: "rgba(255,255,255,.14)", marginTop: 8 }} />
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
      <span style={{ color: COLORS.gold, fontSize: 15, display: "flex", alignItems: "center", gap: 5 }}><Star />{stars}</span>
      <Tag />
    </div>
  </div>
);

export const SearchPhone: React.FC<{ f: number; mode: "problem" | "found"; opacity?: number; y?: number }> = ({ f, mode, opacity = 1, y = 0 }) => {
  const phone = enter(f, 0);
  const found = mode === "found";
  const t0 = found ? 8 : 10, t1 = found ? 40 : 45;
  const typed = Math.round(ease(f, [t0, t1], [0, COPY.search.length], (t) => t));
  const r0 = found ? 44 : 48;
  // problema
  const shake = f > 92 && f < 116 ? Math.sin((f - 92) * 1.6) * 7 * (1 - (f - 92) / 24) : 0;
  const dim = ease(f, [96, 120], [1, 0.45]);
  // encontrado
  const glow = found ? ease(f, [64, 76], [0, 1]) : 0;
  const pulse = 0.6 + 0.4 * Math.sin(f / 7);
  const tap = 100;
  const press = found && f >= tap && f <= tap + 10 ? 1 - 0.04 * Math.sin((Math.PI * (f - tap)) / 10) : 1;
  return (
    <div style={{ position: "relative", width: PHONE.w, height: PHONE.h, borderRadius: 46, background: "#071A30", border: "2px solid rgba(241,175,52,.35)", padding: 12,
      boxShadow: "0 40px 90px -30px rgba(0,0,0,.8)", opacity: phone * opacity, transform: `translateY(${(1 - phone) * 80 + y}px) scale(${0.96 + phone * 0.04})` }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 36, background: "#0F2A4C", overflow: "hidden", padding: "48px 18px 18px", fontFamily: SANS, position: "relative" }}>
        <div style={{ position: "absolute", top: 14, left: "50%", width: 90, height: 22, marginLeft: -45, borderRadius: 20, background: "#071A30" }} />
        {/* barra de búsqueda genérica (sin marca de ningún buscador) */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#fff", color: COLORS.navy, borderRadius: 26, padding: "13px 16px", fontSize: 17, fontWeight: 500, whiteSpace: "nowrap" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={COLORS.navy} strokeWidth="2.4" strokeLinecap="round"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></svg>
          <span>{COPY.search.slice(0, typed)}<span style={{ opacity: f < t1 + 5 && Math.floor(f / 15) % 2 === 0 ? 1 : 0 }}>|</span></span>
        </div>
        <div style={{ marginTop: 22, display: "grid", gap: 12 }}>
          {found ? (
            <>
              {(() => {
                const p = enter(f, r0);
                return (
                  <div style={{ position: "relative", background: "linear-gradient(135deg, rgba(241,175,52,.22), rgba(241,175,52,.06))", borderRadius: 16, padding: "14px 14px",
                    border: `1.5px solid rgba(241,175,52,${0.35 + 0.55 * glow})`, boxShadow: `0 0 ${10 + 24 * glow * pulse}px rgba(241,175,52,${0.55 * glow})`,
                    opacity: Math.min(1, p * 1.3), transform: `translateY(${(1 - p) * 26}px) scale(${press})` }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", color: COLORS.navy, background: COLORS.gold, borderRadius: 6, padding: "2px 6px" }}>1</span>
                      <span style={{ color: "#fff", fontWeight: 700, fontSize: 18, whiteSpace: "nowrap" }}>{COPY.found.name}</span>
                    </div>
                    <div style={{ color: COLORS.muted, fontSize: 14, marginTop: 4 }}>{COPY.found.kind}</div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
                      <span style={{ display: "flex", gap: 2 }}>{[0, 1, 2, 3, 4].map((i) => <Star key={i} s={13} />)}</span>
                      <Tag />
                    </div>
                    {/* onda del toque */}
                    {f >= tap && f < tap + 30 && (
                      <div style={{ position: "absolute", left: "50%", top: "50%", width: 60, height: 60, marginLeft: -30, marginTop: -30, borderRadius: "50%", border: "3px solid rgba(255,255,255,.8)",
                        opacity: 1 - (f - tap) / 30, transform: `scale(${0.4 + ((f - tap) / 30) * 2.2})` }} />
                    )}
                  </div>
                );
              })()}
              <Skeleton p={enter(f, r0 + 6)} stars="4.6" w={70} dim={0.55} />
              <Skeleton p={enter(f, r0 + 12)} stars="4.5" w={58} dim={0.45} />
            </>
          ) : (
            <>
              {COPY.results.map((r, i) => <Skeleton key={i} p={enter(f, r0 + i * 4)} stars={r.stars} w={r.w} />)}
              {(() => {
                const p = enter(f, 64);
                return (
                  <div style={{ background: "rgba(255,255,255,.03)", border: "1.5px dashed rgba(255,255,255,.18)", borderRadius: 16, padding: "14px 14px", opacity: Math.min(1, p * 1.3) * dim, transform: `translate(${shake}px, ${(1 - p) * 26}px)` }}>
                    <div style={{ color: COLORS.muted, fontWeight: 600, fontSize: 18 }}>{COPY.you}</div>
                    <div style={{ marginTop: 6, fontSize: 14, color: "#FF8A7A", display: "flex", alignItems: "center", gap: 6 }}><svg width="12" height="12" viewBox="0 0 24 24" stroke="#FF8A7A" strokeWidth="3.5" strokeLinecap="round"><path d="M5 5l14 14M19 5 5 19" /></svg>{COPY.noSite}</div>
                  </div>
                );
              })()}
            </>
          )}
        </div>
      </div>
      {/* dedo que toca el primer resultado */}
      {found && f >= 76 && (() => {
        const t = ease(f, [76, 96], [0, 1]);
        const fx = 290 + (FIRST_CARD.x + 40 - 290) * t, fy = 640 + (FIRST_CARD.y + 20 - 640) * t;
        const down = f >= tap && f < tap + 8 ? 0.85 : 1;
        return (
          <div style={{ position: "absolute", left: fx - 26, top: fy - 26, width: 52, height: 52, borderRadius: "50%", background: "rgba(255,255,255,.35)", border: "2px solid rgba(255,255,255,.85)",
            boxShadow: "0 8px 20px rgba(0,0,0,.4)", opacity: ease(f, [76, 84], [0, 1]) * (1 - ease(f, [tap + 14, tap + 24], [0, 1])), transform: `scale(${down})` }} />
        );
      })()}
    </div>
  );
};
