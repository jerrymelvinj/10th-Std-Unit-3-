import React from "react";

/** Builds a closed ring of looping petals (a classic padi-kolam lotus ring). */
const petalRing = (n: number, r1: number, r2: number, width: number, phase = 0) => {
  let d = "";
  for (let k = 0; k < n; k++) {
    const a = phase + (k / n) * Math.PI * 2;
    const da = (Math.PI * 2 * width) / n;
    const p = (ang: number, r: number) => `${(Math.cos(ang) * r).toFixed(1)} ${(Math.sin(ang) * r).toFixed(1)}`;
    d += `M ${p(a - da * 0.15, r1)} C ${p(a - da, (r1 + r2) / 2)} ${p(a - da * 0.6, r2 * 1.08)} ${p(a, r2)} `;
    d += `C ${p(a + da * 0.6, r2 * 1.08)} ${p(a + da, (r1 + r2) / 2)} ${p(a + da * 0.15, r1)} `;
  }
  return d;
};

const loopRing = (n: number, r: number, loopR: number) => {
  let d = "";
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2;
    const cx = Math.cos(a) * r;
    const cy = Math.sin(a) * r;
    d += `M ${(cx + loopR).toFixed(1)} ${cy.toFixed(1)} a ${loopR} ${loopR} 0 1 0 ${(-loopR * 2).toFixed(1)} 0 a ${loopR} ${loopR} 0 1 0 ${(loopR * 2).toFixed(1)} 0 `;
  }
  return d;
};

/**
 * White rice-flour Kolam mandala. `progress` 0→1 "draws" the strokes,
 * so it looks like the kolam is being drawn by hand.
 */
export const Kolam: React.FC<{
  cx: number;
  cy: number;
  r: number;
  progress?: number;
  rotate?: number;
  squashY?: number;
  opacity?: number;
  color?: string;
  strokeWidth?: number;
}> = ({ cx, cy, r, progress = 1, rotate = 0, squashY = 1, opacity = 1, color = "#FFF8EA", strokeWidth = 3 }) => {
  const rings: { d: string; delay: number; w: number }[] = [
    { d: petalRing(8, r * 0.08, r * 0.36, 0.55), delay: 0, w: 1 },
    { d: loopRing(8, r * 0.47, r * 0.07), delay: 0.15, w: 0.9 },
    { d: petalRing(16, r * 0.5, r * 0.78, 0.6, Math.PI / 16), delay: 0.3, w: 1 },
    { d: loopRing(24, r * 0.88, r * 0.045), delay: 0.5, w: 0.8 },
    { d: petalRing(24, r * 0.82, r, 0.5), delay: 0.62, w: 1 },
  ];
  const dots: [number, number][] = [];
  for (let k = 0; k < 16; k++) {
    const a = (k / 16) * Math.PI * 2 + Math.PI / 16;
    dots.push([Math.cos(a) * r * 0.64, Math.sin(a) * r * 0.64]);
  }
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2 + Math.PI / 8;
    dots.push([Math.cos(a) * r * 0.25, Math.sin(a) * r * 0.25]);
  }

  return (
    <g transform={`translate(${cx} ${cy}) scale(1 ${squashY}) rotate(${rotate})`} opacity={opacity}>
      {rings.map((ring, i) => {
        const local = Math.min(1, Math.max(0, (progress - ring.delay) / (1 - ring.delay) * 1.6));
        return (
          <path
            key={i}
            d={ring.d}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth * ring.w}
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1 1"
            strokeDashoffset={1 - local}
          />
        );
      })}
      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={strokeWidth * 1.4} fill={color} opacity={progress > i / dots.length ? 1 : 0} />
      ))}
      <circle cx={0} cy={0} r={r * 0.05} fill={color} opacity={progress > 0.05 ? 1 : 0} />
    </g>
  );
};

/** Simple 3×3 pulli (dot) kolam with loops — used for the ⑨ "nine virtues" emblem. */
export const NineDotKolam: React.FC<{ size: number; progress: number; color?: string }> = ({
  size,
  progress,
  color = "#FFD166",
}) => {
  const g = size / 3;
  const pts: [number, number][] = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) pts.push([(c - 1) * g, (r - 1) * g]);
  const loop = (x: number, y: number) =>
    `M ${x} ${y - g * 0.42} C ${x + g * 0.55} ${y - g * 0.42} ${x + g * 0.55} ${y + g * 0.42} ${x} ${y + g * 0.42} C ${x - g * 0.55} ${y + g * 0.42} ${x - g * 0.55} ${y - g * 0.42} ${x} ${y - g * 0.42} Z`;
  const outer = `M 0 ${-g * 2} C ${g * 1.6} ${-g * 1.6} ${g * 1.6} ${-g * 1.6} ${g * 2} 0 C ${g * 1.6} ${g * 1.6} ${g * 1.6} ${g * 1.6} 0 ${g * 2} C ${-g * 1.6} ${g * 1.6} ${-g * 1.6} ${g * 1.6} ${-g * 2} 0 C ${-g * 1.6} ${-g * 1.6} ${-g * 1.6} ${-g * 1.6} 0 ${-g * 2} Z`;
  return (
    <g>
      <path d={outer} fill="none" stroke={color} strokeWidth={4} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - progress} />
      {pts.map(([x, y], i) => {
        const p = Math.min(1, Math.max(0, progress * 9 - i));
        return (
          <g key={i}>
            <path d={loop(x, y)} fill="none" stroke={color} strokeWidth={3} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
            <circle cx={x} cy={y} r={6} fill={color} opacity={p > 0 ? 1 : 0.25} />
          </g>
        );
      })}
    </g>
  );
};
