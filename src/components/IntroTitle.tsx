import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, SANS, TAMIL } from "../theme";
import { Kolam } from "./Kolam";
import { Kuthuvilakku } from "./Kuthuvilakku";
import { Toran } from "./Courtyard";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Ornate courtyard archway (தோரண வாயில்) with a Kolam being drawn and
 * Kuthuvilakku lamps igniting, framing the title card. At the end the
 * camera pushes through the arch into the courtyard.
 */
export const IntroTitle: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const push = interpolate(frame, [duration - 22, duration], [1, 2.4], clamp);
  const fadeOut = interpolate(frame, [duration - 14, duration], [1, 0], clamp);
  const lampLit = interpolate(frame, [8, 30], [0, 1], clamp);
  const kolam = interpolate(frame, [0, 90], [0, 1], clamp);
  const title = spring({ frame: frame - 18, fps, config: { damping: 14 } });
  const sub = spring({ frame: frame - 40, fps, config: { damping: 16 } });

  return (
    <div style={{ position: "absolute", inset: 0, opacity: fadeOut }}>
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, transform: `scale(${push})`, transformOrigin: "960px 560px" }}
      >
        <defs>
          <linearGradient id="archStone" x1="0" x2="1">
            <stop offset="0" stopColor="#3A1C0C" />
            <stop offset="0.5" stopColor="#6E3A1A" />
            <stop offset="1" stopColor="#3A1C0C" />
          </linearGradient>
          <radialGradient id="introBg" cx="0.5" cy="0.55" r="0.6">
            <stop offset="0" stopColor="#5A2A10" />
            <stop offset="1" stopColor="#120804" />
          </radialGradient>
        </defs>
        <rect width={1920} height={1080} fill="url(#introBg)" />
        {/* floor kolam seen through arch */}
        <Kolam cx={960} cy={900} r={520} squashY={0.3} progress={kolam} strokeWidth={4} />
        <Kolam cx={960} cy={520} r={330} progress={kolam} rotate={frame * 0.2} opacity={0.18} strokeWidth={2} color="#FFD166" />

        {/* arch frame: mask out an arch-shaped opening */}
        <path
          fillRule="evenodd"
          fill="url(#archStone)"
          d="M 0 0 H 1920 V 1080 H 0 Z M 400 1080 V 420 C 400 160 700 70 960 70 C 1220 70 1520 160 1520 420 V 1080 Z"
        />
        {/* carved arch borders */}
        {[0, 22, 44].map((o, i) => (
          <path
            key={i}
            d={`M ${400 - o} 1080 V 420 C ${400 - o} ${160 - o} ${700 - o / 2} ${70 - o} 960 ${70 - o} C ${1220 + o / 2} ${70 - o} ${1520 + o} ${160 - o} ${1520 + o} 420 V 1080`}
            fill="none"
            stroke={i === 1 ? C.gold : "#C98A2B"}
            strokeWidth={i === 1 ? 5 : 3}
            opacity={0.9}
            pathLength={1}
            strokeDasharray="1 1"
            strokeDashoffset={1 - interpolate(frame, [0, 40 + i * 8], [0, 1], clamp)}
          />
        ))}
        {/* kalasam finial on top of arch */}
        <g transform="translate(960 22)">
          <path d="M -24 0 Q 0 -38 24 0 Z" fill="#E9A23B" />
          <circle cx={0} cy={-34} r={8} fill="#FFD166" />
        </g>
        {/* kumkum dots along arch */}
        {Array.from({ length: 21 }).map((_, i) => {
          const a = Math.PI + (i / 20) * Math.PI;
          return <circle key={i} cx={960 + Math.cos(a) * 540} cy={420 + Math.sin(a) * 330} r={7} fill={i % 2 ? "#B3262B" : "#FFD166"} opacity={kolam} />;
        })}
        <Toran x1={470} x2={1450} y={150} sag={70} />

        {/* lamps flanking the arch */}
        <Kuthuvilakku x={250} y={1000} scale={1.05} lit={lampLit} id="il1" />
        <Kuthuvilakku x={1670} y={1000} scale={1.05} lit={lampLit} id="il2" />
      </svg>

      {/* title card */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 300,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: TAMIL,
            fontWeight: 900,
            fontSize: 104,
            lineHeight: 1.25,
            color: C.gold,
            textShadow: "0 0 40px rgba(255,180,60,0.6), 0 6px 14px rgba(0,0,0,0.9)",
            transform: `translateY(${(1 - title) * 50}px) scale(${0.85 + 0.15 * title})`,
            opacity: title,
          }}
        >
          காசிக்காண்டம்
        </div>
        <div
          style={{
            fontFamily: TAMIL,
            fontWeight: 700,
            fontSize: 54,
            color: C.cream,
            marginTop: 4,
            opacity: title,
            textShadow: "0 4px 10px rgba(0,0,0,0.9)",
          }}
        >
          (விருந்தோம்பல்)
        </div>
        <div style={{ width: interpolate(sub, [0, 1], [0, 640]), height: 3, margin: "26px 0", background: "linear-gradient(90deg, transparent, #FFD166, transparent)" }} />
        <div style={{ fontFamily: TAMIL, fontWeight: 700, fontSize: 40, color: C.gold, opacity: sub, textShadow: "0 3px 8px rgba(0,0,0,0.9)" }}>
          — அதிவீரராம பாண்டியர்
        </div>
        <div
          style={{
            marginTop: 26,
            padding: "10px 30px",
            borderRadius: 999,
            border: "1.5px solid rgba(255,209,102,0.6)",
            background: "rgba(20,9,3,0.6)",
            fontFamily: SANS,
            fontWeight: 600,
            fontSize: 28,
            letterSpacing: 3,
            color: C.cream,
            opacity: sub,
          }}
        >
          10th Std Tamil · Memory Poem
        </div>
      </div>
    </div>
  );
};
