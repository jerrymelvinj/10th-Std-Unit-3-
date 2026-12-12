import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FPS, VIRTUES, sec, type Virtue } from "../lyrics";
import { C, SANS, TAMIL } from "../theme";
import { VirtueIcon } from "./VirtueIcon";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Centre-stage panel that features the virtue currently being sung:
 * big glowing badge + animated line-art scene + Tamil name + English gloss.
 * Before ① lights (line 1) it shows "a guest arrives".
 */
export const VirtueSpotlight: React.FC<{
  /** Which virtues this part covers, e.g. [0,4] for ①–⑤ */
  range: [number, number];
  /** Part chip text */
  chip: string;
  /** Absolute frame where this part begins (spotlight shows arrival / carry-over before first virtue). */
  partStart: number;
}> = ({ range, chip, partStart }) => {
  const absFrame = useCurrentFrame() + partStart;
  const { fps } = useVideoConfig();

  const inRange = VIRTUES.slice(range[0], range[1] + 1);
  const current: Virtue | undefined = [...inRange].reverse().find((v) => absFrame >= sec(v.start));
  const keyStart = current ? sec(current.start) : partStart;
  const local = absFrame - keyStart;
  const pop = spring({ frame: local, fps, config: { damping: 12, mass: 0.7 } });
  const t = local / FPS;
  const partIn = interpolate(absFrame - partStart, [0, 12], [0, 1], clamp);

  return (
    <div
      style={{
        position: "absolute",
        left: (1920 - 1160) / 2,
        top: 228,
        width: 1160,
        height: 470,
        opacity: partIn,
      }}
    >
      {/* chip */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          padding: "8px 26px",
          borderRadius: 999,
          background: "rgba(122,31,31,0.85)",
          border: "1.5px solid rgba(255,209,102,0.6)",
          fontFamily: TAMIL,
          fontWeight: 700,
          fontSize: 22,
          color: C.cream,
          whiteSpace: "nowrap",
          zIndex: 2,
        }}
      >
        {chip}
      </div>

      <div
        key={current ? current.n : "arrive"}
        style={{
          position: "absolute",
          top: 26,
          left: 0,
          right: 0,
          bottom: 0,
          borderRadius: 36,
          background: "radial-gradient(ellipse at 30% 40%, rgba(60,28,10,0.55), rgba(20,9,3,0.68))",
          backdropFilter: "blur(6px)",
          border: "2px solid rgba(255,209,102,0.55)",
          boxShadow: "0 0 60px rgba(255,170,60,0.25), inset 0 0 60px rgba(255,180,80,0.08)",
          display: "flex",
          alignItems: "center",
          transform: `scale(${interpolate(pop, [0, 1], [0.94, 1])})`,
          opacity: interpolate(local, [0, 6], [0.3, 1], clamp),
        }}
      >
        {/* icon stage */}
        <div style={{ width: 430, height: "100%", position: "relative" }}>
          <svg width={430} height={444} viewBox="-215 -222 430 444" style={{ fontFamily: TAMIL }}>
            <circle r={175} fill="rgba(255,209,102,0.06)" stroke="rgba(255,209,102,0.35)" strokeWidth={2} strokeDasharray="4 10" transform={`rotate(${absFrame * 0.4})`} />
            <g transform={`scale(${interpolate(pop, [0, 1], [0.5, 1.15])})`}>
              <VirtueIcon kind={current ? current.icon : "arrive"} t={t} />
            </g>
          </svg>
        </div>

        {/* text side */}
        <div style={{ flex: 1, paddingRight: 56 }}>
          {current ? (
            <>
              <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                <div
                  style={{
                    width: 104,
                    height: 104,
                    borderRadius: 52,
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: SANS,
                    fontWeight: 800,
                    fontSize: 54,
                    color: "#3A1C0C",
                    background: "radial-gradient(circle at 35% 30%, #FFF3C4 0%, #FFD166 40%, #E9A23B 80%, #A8661A 100%)",
                    border: "3px solid #FFF0B8",
                    boxShadow: `0 0 ${30 + 14 * Math.sin(absFrame * 0.25)}px 10px rgba(255,190,80,0.6)`,
                    transform: `scale(${interpolate(pop, [0, 1], [0.3, 1])}) rotate(${interpolate(pop, [0, 1], [-90, 0])}deg)`,
                  }}
                >
                  {current.n}
                </div>
                <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 24, letterSpacing: 4, color: "rgba(255,209,102,0.8)", textTransform: "uppercase" }}>
                  Virtue {current.n} of 9
                </div>
              </div>
              <div
                style={{
                  marginTop: 22,
                  fontFamily: TAMIL,
                  fontWeight: 900,
                  fontSize: current.ta.length > 18 ? 54 : 66,
                  lineHeight: 1.3,
                  color: C.gold,
                  textShadow: "0 0 26px rgba(255,180,60,0.5)",
                  transform: `translateX(${(1 - pop) * 40}px)`,
                }}
              >
                {current.ta}
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontFamily: SANS,
                  fontWeight: 600,
                  fontSize: 32,
                  color: C.cream,
                  opacity: interpolate(local, [6, 18], [0, 1], clamp),
                }}
              >
                {current.en}
              </div>
            </>
          ) : (
            <>
              <div style={{ fontFamily: TAMIL, fontWeight: 900, fontSize: 62, color: C.gold, lineHeight: 1.3 }}>விருந்தினர் வருகை</div>
              <div style={{ marginTop: 12, fontFamily: SANS, fontWeight: 600, fontSize: 32, color: C.cream }}>
                A guest arrives at the doorstep…
              </div>
              <div style={{ marginTop: 18, fontFamily: SANS, fontSize: 24, color: "rgba(255,244,220,0.7)" }}>
                Watch the 9 virtues of hospitality light up ① → ⑨
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
