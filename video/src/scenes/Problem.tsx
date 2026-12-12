import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Background } from "../components/Background";
import { Camera } from "../components/Camera";
import { Stage } from "../components/Stage";
import { Words } from "../components/Words";
import { COPY, COLORS } from "../config";
import { DISPLAY, SANS, enter, exit, ease } from "../theme";
import { useLayout } from "../layout";

// Escena 2 · Problema (150–300 global; local 0–150)
export const Problem: React.FC = () => {
  const f = useCurrentFrame();
  const { v } = useLayout();
  const phone = enter(f, 0);
  const out = exit(f, 130);
  const typed = Math.round(ease(f, [10, 45], [0, COPY.search.length]));
  const shake = f > 92 && f < 116 ? Math.sin((f - 92) * 1.6) * 7 * (1 - (f - 92) / 24) : 0;
  const dim = ease(f, [96, 120], [1, 0.45]);
  return (
    <AbsoluteFill>
      <Background seed="prob" glowX={0.35} glowY={0.5} intensity={0.7} />
      <Stage>
        <Camera frame={f} len={150} keys={v ? [{ f: 0, s: 1 }, { f: 150, s: 1.04, y: 1000 }] : [{ f: 0, s: 1, x: 960 }, { f: 150, s: 1.04, x: 930 }]}>
          {/* Celular */}
          <div style={{ position: "absolute", left: v ? 375 : 450, top: v ? 640 : 180, transformOrigin: "50% 0", scale: v ? "1.5" : "1" } as React.CSSProperties}>
          <div style={{ width: 330, height: 690, borderRadius: 46, background: "#071A30", border: "2px solid rgba(241,175,52,.35)", padding: 12,
            boxShadow: "0 40px 90px -30px rgba(0,0,0,.8)", opacity: phone * (1 - out), transform: `translateY(${(1 - phone) * 80 - out * 40}px) scale(${0.96 + phone * 0.04})` }}>
            <div style={{ width: "100%", height: "100%", borderRadius: 36, background: "#0F2A4C", overflow: "hidden", padding: "48px 18px 18px", fontFamily: SANS, position: "relative" }}>
              <div style={{ position: "absolute", top: 14, left: "50%", width: 90, height: 22, marginLeft: -45, borderRadius: 20, background: "#071A30" }} />
              <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#fff", color: COLORS.navy, borderRadius: 26, padding: "13px 16px", fontSize: 17, fontWeight: 500, whiteSpace: "nowrap" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={COLORS.navy} strokeWidth="2.4" strokeLinecap="round"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></svg>
                <span>{COPY.search.slice(0, typed)}<span style={{ opacity: f < 50 && Math.floor(f / 15) % 2 === 0 ? 1 : 0 }}>|</span></span>
              </div>
              <div style={{ marginTop: 22, display: "grid", gap: 12 }}>
                {COPY.results.map((r, i) => {
                  const p = enter(f, 48 + i * 4);
                  return (
                    <div key={i} style={{ background: "rgba(255,255,255,.07)", borderRadius: 16, padding: "14px 14px", opacity: Math.min(1, p * 1.3), transform: `translateY(${(1 - p) * 26}px)` }}>
                      <div style={{ color: "#fff", fontWeight: 600, fontSize: 18 }}>{r.name}</div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 6 }}>
                        <span style={{ color: COLORS.gold, fontSize: 15, display: "flex", alignItems: "center", gap: 5 }}><svg width="14" height="14" viewBox="0 0 24 24" fill={COLORS.gold}><path d="m12 2.5 2.9 6.2 6.6.7-5 4.5 1.4 6.6L12 17.2l-5.9 3.3 1.4-6.6-5-4.5 6.6-.7z" /></svg>{r.stars}</span>
                        <span style={{ fontSize: 13, fontWeight: 600, color: COLORS.navy, background: COLORS.gold, borderRadius: 20, padding: "3px 10px" }}>Sitio web</span>
                      </div>
                    </div>
                  );
                })}
                {(() => {
                  const p = enter(f, 64);
                  return (
                    <div style={{ background: "rgba(255,255,255,.03)", border: "1.5px dashed rgba(255,255,255,.18)", borderRadius: 16, padding: "14px 14px", opacity: Math.min(1, p * 1.3) * dim, transform: `translate(${shake}px, ${(1 - p) * 26}px)` }}>
                      <div style={{ color: COLORS.muted, fontWeight: 600, fontSize: 18 }}>{COPY.you}</div>
                      <div style={{ marginTop: 6, fontSize: 14, color: "#FF8A7A", display: "flex", alignItems: "center", gap: 6 }}><svg width="12" height="12" viewBox="0 0 24 24" stroke="#FF8A7A" strokeWidth="3.5" strokeLinecap="round"><path d="M5 5l14 14M19 5 5 19" /></svg>{COPY.noSite}</div>
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>
          </div>
          {/* Titular */}
          <div style={{ position: "absolute", left: v ? 0 : 840, right: v ? 0 : undefined, top: v ? 330 : 410, width: v ? undefined : 600 }}>
            <Words frame={f} words={COPY.problem} start={30} out={130} size={v ? 96 : 56} align={v ? "center" : "left"} font={DISPLAY} />
          </div>
        </Camera>
      </Stage>
    </AbsoluteFill>
  );
};
