import React from "react";
import { useCurrentFrame } from "remotion";

/**
 * Traditional brass Kuthuvilakku (standing lamp) with 5 flickering wicks.
 * Drawn with its base centred at (x, y). `lit` 0→1 ignites the flames.
 */
export const Kuthuvilakku: React.FC<{
  x: number;
  y: number;
  scale?: number;
  lit?: number;
  id: string;
}> = ({ x, y, scale = 1, lit = 1, id }) => {
  const frame = useCurrentFrame();
  const brass = `brass-${id}`;
  const flameG = `flame-${id}`;
  const glowG = `glow-${id}`;
  const wicks = [-62, -31, 0, 31, 62];

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <defs>
        <linearGradient id={brass} x1="0" x2="1">
          <stop offset="0" stopColor="#7A4E12" />
          <stop offset="0.35" stopColor="#F3C766" />
          <stop offset="0.55" stopColor="#FFE7A3" />
          <stop offset="0.8" stopColor="#C98A2B" />
          <stop offset="1" stopColor="#6B420E" />
        </linearGradient>
        <radialGradient id={flameG} cx="0.5" cy="0.75" r="0.75">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.3" stopColor="#FFF0A8" />
          <stop offset="0.65" stopColor="#FFB13B" />
          <stop offset="1" stopColor="#FF6A1A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={glowG}>
          <stop offset="0" stopColor="#FFC56B" stopOpacity="0.55" />
          <stop offset="0.5" stopColor="#FF9A3C" stopOpacity="0.18" />
          <stop offset="1" stopColor="#FF9A3C" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* warm light pool */}
      <ellipse cx={0} cy={-330} rx={330} ry={300} fill={`url(#${glowG})`} opacity={lit * (0.85 + 0.15 * Math.sin(frame * 0.37))} />
      <ellipse cx={0} cy={4} rx={150} ry={22} fill="#000" opacity={0.35} />

      {/* stepped base */}
      <ellipse cx={0} cy={0} rx={110} ry={20} fill={`url(#${brass})`} />
      <rect x={-110} y={-18} width={220} height={18} fill={`url(#${brass})`} />
      <ellipse cx={0} cy={-18} rx={110} ry={20} fill="#E8B657" />
      <ellipse cx={0} cy={-34} rx={72} ry={14} fill={`url(#${brass})`} />
      <rect x={-72} y={-48} width={144} height={14} fill={`url(#${brass})`} />
      <ellipse cx={0} cy={-48} rx={72} ry={14} fill="#F0C46A" />

      {/* stem with knobs */}
      <path d="M -14 -50 L -9 -290 L 9 -290 L 14 -50 Z" fill={`url(#${brass})`} />
      {[-90, -150, -215, -270].map((ky, i) => (
        <ellipse key={i} cx={0} cy={ky} rx={i % 2 ? 22 : 28} ry={9} fill={`url(#${brass})`} />
      ))}

      {/* oil bowl */}
      <path d="M -100 -300 Q 0 -240 100 -300 Z" fill={`url(#${brass})`} />
      <ellipse cx={0} cy={-300} rx={100} ry={18} fill="#8E5A16" />
      <ellipse cx={0} cy={-302} rx={88} ry={13} fill="#3A2208" />

      {/* finial: stem + annam (swan) crown */}
      <rect x={-6} y={-400} width={12} height={100} fill={`url(#${brass})`} />
      <ellipse cx={0} cy={-360} rx={18} ry={7} fill={`url(#${brass})`} />
      <path
        d="M 0 -470 C 26 -455 30 -425 14 -405 L -14 -405 C -30 -425 -26 -455 0 -470 Z"
        fill={`url(#${brass})`}
      />
      <circle cx={0} cy={-478} r={7} fill="#F7D27A" />

      {/* wicks + flames */}
      {wicks.map((wx, i) => {
        const flick =
          1 + 0.1 * Math.sin(frame * 0.9 + i * 1.7) + 0.06 * Math.sin(frame * 2.3 + i * 0.8);
        const sway = 3 * Math.sin(frame * 0.5 + i);
        const s = lit * flick;
        const wy = -306 - Math.abs(wx) * 0.05;
        return (
          <g key={i} transform={`translate(${wx} ${wy})`}>
            <rect x={-2.5} y={-10} width={5} height={10} fill="#2a1a0a" />
            <circle cx={0} cy={-26} r={38 * lit} fill={`url(#${glowG})`} />
            <path
              transform={`scale(${s}) skewX(${sway})`}
              d="M 0 -58 C 12 -36 15 -18 0 -4 C -15 -18 -12 -36 0 -58 Z"
              fill={`url(#${flameG})`}
            />
          </g>
        );
      })}
    </g>
  );
};
