import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { LYRICS, VIRTUES } from "../lyrics";
import { C, SANS, TAMIL } from "../theme";
import { Kolam } from "./Kolam";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Fast-recall drop + golden-and-dark revision matrix:
 * all 8 lines on the left, the 9-virtue checklist ticking off on the right.
 */
export const RecapMatrix: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const flash = interpolate(frame, [0, 3, 14], [0, 1, 0], clamp);
  const zoom = interpolate(spring({ frame, fps, config: { damping: 14 } }), [0, 1], [1.12, 1]);

  return (
    <div style={{ position: "absolute", inset: 0, background: "#0E0703", overflow: "hidden" }}>
      {/* grid + kolam watermark */}
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: 25 }).map((_, i) => (
          <line key={`v${i}`} x1={i * 80} y1={0} x2={i * 80} y2={1080} stroke="#FFD166" strokeOpacity={0.05} />
        ))}
        {Array.from({ length: 14 }).map((_, i) => (
          <line key={`h${i}`} x1={0} y1={i * 80} x2={1920} y2={i * 80} stroke="#FFD166" strokeOpacity={0.05} />
        ))}
        <Kolam cx={1500} cy={560} r={520} progress={1} rotate={frame * 0.3} opacity={0.06} color="#FFD166" strokeWidth={3} />
      </svg>

      <div style={{ position: "absolute", inset: 0, transform: `scale(${zoom})` }}>
        {/* header */}
        <div style={{ position: "absolute", top: 34, left: 70, right: 70, display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 22 }}>
            <span style={{ fontFamily: TAMIL, fontWeight: 900, fontSize: 50, color: C.gold }}>விரைவு மீள்பார்வை</span>
            <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: 26, letterSpacing: 5, color: C.cream }}>FAST RECALL</span>
          </div>
          <span style={{ fontFamily: TAMIL, fontWeight: 700, fontSize: 26, color: "rgba(255,244,220,0.75)" }}>
            காசிக்காண்டம் · அதிவீரராம பாண்டியர் · 10th Std
          </span>
        </div>
        <div style={{ position: "absolute", top: 118, left: 70, right: 70, height: 2, background: "linear-gradient(90deg, #FFD166, rgba(255,209,102,0.1))" }} />

        {/* left: 8 lines */}
        <div style={{ position: "absolute", top: 146, left: 70, width: 1030 }}>
          {LYRICS.map((l, i) => {
            const p = interpolate(frame, [6 + i * 3, 16 + i * 3], [0, 1], clamp);
            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  height: 104,
                  borderBottom: "1px solid rgba(255,209,102,0.14)",
                  opacity: p,
                  transform: `translateX(${(1 - p) * -40}px)`,
                }}
              >
                <div
                  style={{
                    width: 50,
                    height: 50,
                    borderRadius: 12,
                    flexShrink: 0,
                    border: "2px solid rgba(255,209,102,0.7)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: SANS,
                    fontWeight: 800,
                    fontSize: 24,
                    color: C.gold,
                  }}
                >
                  {i + 1}
                </div>
                <div>
                  <div style={{ fontFamily: TAMIL, fontWeight: 700, fontSize: 34, color: C.cream, lineHeight: 1.35, whiteSpace: "nowrap" }}>{l.ta}</div>
                  <div style={{ fontFamily: SANS, fontSize: 19, color: "rgba(255,209,102,0.75)", whiteSpace: "nowrap" }}>{l.en}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* right: 9-virtue checklist */}
        <div
          style={{
            position: "absolute",
            top: 146,
            left: 1150,
            width: 700,
            height: 840,
            borderRadius: 28,
            background: "linear-gradient(180deg, rgba(255,209,102,0.1), rgba(255,209,102,0.03))",
            border: "2px solid rgba(255,209,102,0.5)",
            padding: "24px 34px",
            boxSizing: "border-box",
          }}
        >
          <div style={{ fontFamily: TAMIL, fontWeight: 900, fontSize: 30, color: C.gold, marginBottom: 10, whiteSpace: "nowrap" }}>விருந்தோம்பலின் 9 பண்புகள்</div>
          {VIRTUES.map((v, i) => {
            const startF = 14 + i * 5;
            const p = interpolate(frame, [startF, startF + 6], [0, 1], clamp);
            const tick = spring({ frame: frame - startF - 4, fps, config: { damping: 10 } });
            return (
              <div key={v.n} style={{ display: "flex", alignItems: "center", gap: 18, height: 80, opacity: p }}>
                <div
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: 23,
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: SANS,
                    fontWeight: 800,
                    fontSize: 22,
                    color: "#3A1C0C",
                    background: "radial-gradient(circle at 35% 30%, #FFF3C4, #FFD166 45%, #E9A23B)",
                  }}
                >
                  {v.n}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: TAMIL, fontWeight: 700, fontSize: 25, color: C.cream, lineHeight: 1.3 }}>{v.ta}</div>
                  <div style={{ fontFamily: SANS, fontSize: 17, color: "rgba(255,244,220,0.6)" }}>{v.en}</div>
                </div>
                <svg width={40} height={40} viewBox="0 0 40 40">
                  <rect x={2} y={2} width={36} height={36} rx={8} fill="none" stroke="rgba(255,209,102,0.6)" strokeWidth={2} />
                  <path
                    d="M 10 21 L 17 28 L 31 12"
                    fill="none"
                    stroke="#7CF29A"
                    strokeWidth={4}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    pathLength={1}
                    strokeDasharray="1 1"
                    strokeDashoffset={1 - Math.max(0, Math.min(1, tick))}
                  />
                </svg>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ position: "absolute", inset: 0, background: "#FFF1C2", opacity: flash }} />
    </div>
  );
};
