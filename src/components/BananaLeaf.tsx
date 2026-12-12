import React from "react";

/** Banana leaf (வாழை இலை) with a hospitality meal: rice, sweet, payasam cup. */
export const BananaLeaf: React.FC<{
  x: number;
  y: number;
  rotate?: number;
  scale?: number;
  meal?: number;
  id: string;
}> = ({ x, y, rotate = 0, scale = 1, meal = 1, id }) => {
  const g = `leafg-${id}`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6CCB4E" />
          <stop offset="0.5" stopColor="#2F8F3A" />
          <stop offset="1" stopColor="#1F6B2A" />
        </linearGradient>
      </defs>
      <ellipse cx={0} cy={18} rx={250} ry={60} fill="#000" opacity={0.25} />
      <path
        d="M -260 0 C -200 -95 140 -100 260 -20 C 262 -5 262 5 258 18 C 140 92 -200 88 -260 0 Z"
        fill={`url(#${g})`}
        stroke="#1B5E24"
        strokeWidth={2}
      />
      <path d="M -260 0 C -80 -6 120 -8 260 -2" stroke="#BFE7A0" strokeWidth={4} fill="none" />
      {Array.from({ length: 16 }).map((_, i) => {
        const vx = -220 + i * 28;
        return (
          <g key={i} stroke="#9BD67A" strokeWidth={1.2} opacity={0.55}>
            <line x1={vx} y1={-3} x2={vx + 22} y2={-62 + Math.abs(i - 8) * 3} />
            <line x1={vx} y1={-1} x2={vx + 22} y2={60 - Math.abs(i - 8) * 3} />
          </g>
        );
      })}
      <g opacity={meal}>
        {/* rice mound */}
        <ellipse cx={30} cy={14} rx={58} ry={26} fill="#FFFDF5" />
        <ellipse cx={30} cy={6} rx={44} ry={18} fill="#FFFFFF" />
        {/* sambar */}
        <ellipse cx={30} cy={8} rx={18} ry={8} fill="#E39B2D" />
        {/* laddu */}
        <circle cx={-90} cy={-14} r={18} fill="#F2A53A" />
        <circle cx={-95} cy={-19} r={4} fill="#FFD27A" />
        {/* vadai */}
        <ellipse cx={-120} cy={28} rx={22} ry={14} fill="#B5651D" />
        <ellipse cx={-120} cy={26} rx={6} ry={4} fill="#5A3418" />
        {/* banana */}
        <path d="M 120 -30 C 160 -20 180 10 170 40 C 160 15 140 -5 115 -18 Z" fill="#FFD84D" />
        {/* side dishes */}
        <circle cx={-160} cy={-30} r={9} fill="#C0392B" />
        <circle cx={-190} cy={-10} r={8} fill="#7FB241" />
        <circle cx={-170} cy={14} r={8} fill="#F6E27A" />
      </g>
    </g>
  );
};
