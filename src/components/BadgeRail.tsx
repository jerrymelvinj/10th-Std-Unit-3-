import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { VIRTUES, sec } from "../lyrics";
import { C, SANS, TAMIL } from "../theme";

/**
 * Row of the 9 numbered badges ①–⑨ across the top. Each badge lights up in
 * glowing gold at its virtue's timestamp; the newest one pulses.
 * After ⑨ is sung every badge pulses together ("all 9 unified").
 */
export const BadgeRail: React.FC<{ opacity?: number }> = ({ opacity = 1 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentIdx = VIRTUES.reduce((acc, v, i) => (frame >= sec(v.start) ? i : acc), -1);
  const unified = frame >= sec(VIRTUES[8].start);
  const W = 1640;
  const step = W / 9;
  const x0 = (1920 - W) / 2;

  return (
    <div style={{ position: "absolute", left: 0, top: 26, width: 1920, height: 170, opacity }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: -26, height: 220, background: "linear-gradient(180deg, rgba(14,7,3,0.85) 0%, rgba(14,7,3,0.6) 65%, rgba(14,7,3,0) 100%)" }} />
      {/* connecting thread */}
      <svg width={1920} height={170} style={{ position: "absolute", inset: 0 }}>
        <line x1={x0 + step / 2} x2={x0 + W - step / 2} y1={48} y2={48} stroke="#6B4A22" strokeWidth={3} />
        <line
          x1={x0 + step / 2}
          x2={x0 + step / 2 + Math.max(0, currentIdx) * step}
          y1={48}
          y2={48}
          stroke={C.gold}
          strokeWidth={4}
          opacity={currentIdx >= 0 ? 1 : 0}
          style={{ filter: "drop-shadow(0 0 6px #FFD166)" }}
        />
      </svg>
      {VIRTUES.map((v, i) => {
        const litF = sec(v.start);
        const on = frame >= litF;
        const pop = on ? spring({ frame: frame - litF, fps, config: { damping: 9, mass: 0.6 } }) : 0;
        const isCurrent = i === currentIdx;
        const pulse = unified
          ? 1 + 0.08 * Math.sin((frame - sec(VIRTUES[8].start)) * 0.35 - i * 0.6)
          : isCurrent
            ? 1 + 0.06 * Math.sin(frame * 0.3)
            : 1;
        const scale = (on ? interpolate(pop, [0, 1], [0.6, 1]) : 0.82) * pulse * (isCurrent ? 1.12 : 1);
        return (
          <div
            key={v.n}
            style={{
              position: "absolute",
              left: x0 + i * step,
              width: step,
              top: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div
              style={{
                width: 86,
                height: 86,
                borderRadius: 43,
                transform: `scale(${scale})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: SANS,
                fontWeight: 800,
                fontSize: 40,
                color: on ? "#3A1C0C" : "#C9A46A",
                background: on
                  ? "radial-gradient(circle at 35% 30%, #FFF3C4 0%, #FFD166 40%, #E9A23B 80%, #A8661A 100%)"
                  : "rgba(30,16,8,0.75)",
                border: on ? "3px solid #FFF0B8" : "3px solid #7A5A30",
                boxShadow: on
                  ? `0 0 ${isCurrent || unified ? 38 : 18}px ${isCurrent || unified ? 12 : 4}px rgba(255,190,80,${isCurrent || unified ? 0.75 : 0.45})`
                  : "none",
              }}
            >
              {v.n}
            </div>
            <div
              style={{
                marginTop: 12,
                fontFamily: TAMIL,
                fontWeight: 700,
                fontSize: 17,
                lineHeight: 1.35,
                textAlign: "center",
                width: step - 14,
                color: on ? C.gold : "rgba(255,244,220,0.5)",
                textShadow: on ? "0 2px 6px rgba(0,0,0,0.8)" : "none",
              }}
            >
              {v.ta}
            </div>
          </div>
        );
      })}
    </div>
  );
};
