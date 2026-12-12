import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { LYRICS, sec } from "../lyrics";
import { C, SANS, TAMIL } from "../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Dark translucent glass card in the lower-centre safe zone.
 *  • active line — bright gold (#FFD166) with a karaoke shine sweep
 *  • 1-line English meaning underneath
 *  • next line, dimmed
 */
export const KaraokeCard: React.FC<{ opacity?: number }> = ({ opacity = 1 }) => {
  const frame = useCurrentFrame();
  const firstStart = sec(LYRICS[0].start);
  // Before the singing starts, preview line 1 as "next".
  const activeIdx = LYRICS.findIndex((l) => frame >= sec(l.start) && frame < sec(l.end));
  const lastIdx = LYRICS.length - 1;
  const idx = activeIdx === -1 ? (frame < firstStart ? -1 : lastIdx) : activeIdx;
  const active = idx >= 0 ? LYRICS[idx] : null;
  const next = LYRICS[idx + 1];

  const since = active ? frame - sec(active.start) : 0;
  const enter = interpolate(since, [0, 9], [0, 1], clamp);
  const progress = active ? interpolate(frame, [sec(active.start), sec(active.end)], [0, 1], clamp) : 0;
  const fontSize = active && active.ta.length > 32 ? 52 : 58;

  return (
    <div
      style={{
        position: "absolute",
        left: (1920 - 1560) / 2,
        width: 1560,
        bottom: 44,
        height: 300,
        borderRadius: 32,
        background: "linear-gradient(180deg, rgba(26,14,6,0.62) 0%, rgba(14,7,3,0.78) 100%)",
        backdropFilter: "blur(14px) saturate(1.2)",
        border: "1.5px solid rgba(255,209,102,0.45)",
        boxShadow: "0 20px 60px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,240,200,0.25)",
        opacity,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "18px 60px",
      }}
    >
      {/* line counter */}
      <div
        style={{
          position: "absolute",
          top: 16,
          left: 28,
          fontFamily: SANS,
          fontWeight: 600,
          fontSize: 20,
          letterSpacing: 2,
          color: "rgba(255,209,102,0.75)",
        }}
      >
        {active ? `வரி ${idx + 1} / ${LYRICS.length}` : "♪ காசிக்காண்டம்"}
      </div>

      {active ? (
        <>
          <div
            key={`a${idx}`}
            style={{
              position: "relative",
              fontFamily: TAMIL,
              fontWeight: 900,
              fontSize,
              lineHeight: 1.3,
              color: C.gold,
              whiteSpace: "nowrap",
              textShadow: "0 0 24px rgba(255,180,60,0.55), 0 3px 8px rgba(0,0,0,0.9)",
              transform: `translateY(${(1 - enter) * 34}px) scale(${0.92 + 0.08 * enter})`,
              opacity: enter,
            }}
          >
            {active.ta}
            {/* shine sweep that tracks the line's progress */}
            <span
              style={{
                position: "absolute",
                inset: 0,
                background: `linear-gradient(100deg, transparent ${progress * 100 - 12}%, rgba(255,255,255,0.85) ${progress * 100}%, transparent ${progress * 100 + 8}%)`,
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
                textShadow: "none",
              }}
            >
              {active.ta}
            </span>
          </div>
          <div
            style={{
              marginTop: 6,
              fontFamily: SANS,
              fontWeight: 600,
              fontStyle: "italic",
              fontSize: 28,
              color: "rgba(255,244,220,0.92)",
              opacity: interpolate(since, [5, 16], [0, 1], clamp),
              whiteSpace: "nowrap",
            }}
          >
            {active.en}
          </div>
          {/* progress thread */}
          <div style={{ marginTop: 16, width: 900, height: 4, borderRadius: 2, background: "rgba(255,209,102,0.18)" }}>
            <div
              style={{
                width: `${progress * 100}%`,
                height: 4,
                borderRadius: 2,
                background: "linear-gradient(90deg, #E9A23B, #FFD166)",
                boxShadow: "0 0 10px #FFD166",
              }}
            />
          </div>
        </>
      ) : (
        <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 26, color: "rgba(255,244,220,0.7)", letterSpacing: 1 }}>
          Sing along · பாடலுடன் சேர்ந்து பாடுங்கள்
        </div>
      )}

      <div
        style={{
          marginTop: 16,
          fontFamily: TAMIL,
          fontWeight: 700,
          fontSize: 32,
          color: "rgba(255,244,220,0.36)",
          whiteSpace: "nowrap",
          minHeight: 42,
        }}
      >
        {next ? next.ta : idx === lastIdx ? "✦ ✦ ✦" : ""}
      </div>
    </div>
  );
};
