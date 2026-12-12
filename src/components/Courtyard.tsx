import React from "react";
import { interpolate, random, useCurrentFrame } from "remotion";
import { Kolam } from "./Kolam";
import { Kuthuvilakku } from "./Kuthuvilakku";
import { BananaLeaf } from "./BananaLeaf";

/** Carved wooden pillar (தூண்) of a Pandya-era courtyard house. */
const Pillar: React.FC<{ x: number; top: number; bottom: number; w: number; id: string }> = ({ x, top, bottom, w, id }) => {
  const g = `pill-${id}`;
  return (
    <g>
      <defs>
        <linearGradient id={g} x1="0" x2="1">
          <stop offset="0" stopColor="#2A160A" />
          <stop offset="0.4" stopColor="#7A4A24" />
          <stop offset="0.6" stopColor="#8E5A2E" />
          <stop offset="1" stopColor="#2A160A" />
        </linearGradient>
      </defs>
      <rect x={x - w / 2} y={top} width={w} height={bottom - top} fill={`url(#${g})`} />
      {/* carved bands */}
      {[0.18, 0.5, 0.82].map((f, i) => (
        <g key={i}>
          <rect x={x - w * 0.62} y={top + (bottom - top) * f - 12} width={w * 1.24} height={24} rx={6} fill={`url(#${g})`} />
          <rect x={x - w * 0.62} y={top + (bottom - top) * f - 2} width={w * 1.24} height={4} fill="#C98A2B" opacity={0.7} />
        </g>
      ))}
      {/* potika bracket capital */}
      <path
        d={`M ${x - w * 1.5} ${top} L ${x + w * 1.5} ${top} L ${x + w * 1.1} ${top + 26} Q ${x + w * 0.7} ${top + 60} ${x + w * 0.5} ${top + 60} L ${x - w * 0.5} ${top + 60} Q ${x - w * 0.7} ${top + 60} ${x - w * 1.1} ${top + 26} Z`}
        fill="#4A2810"
        stroke="#C98A2B"
        strokeWidth={2}
      />
      {/* stone base */}
      <rect x={x - w * 0.8} y={bottom - 30} width={w * 1.6} height={30} fill="#6E5A48" />
      <rect x={x - w * 0.8} y={bottom - 30} width={w * 1.6} height={5} fill="#9C8670" />
    </g>
  );
};

/** Mango-leaf toran (தோரணம்) garland. */
export const Toran: React.FC<{ x1: number; x2: number; y: number; sag?: number }> = ({ x1, x2, y, sag = 30 }) => {
  const frame = useCurrentFrame();
  const n = 15;
  return (
    <g>
      <path d={`M ${x1} ${y} Q ${(x1 + x2) / 2} ${y + sag} ${x2} ${y}`} stroke="#E9A23B" strokeWidth={3} fill="none" />
      {Array.from({ length: n }).map((_, i) => {
        const t = (i + 0.5) / n;
        const px = x1 + (x2 - x1) * t;
        const py = y + sag * 2 * t * (1 - t);
        const sway = 4 * Math.sin(frame * 0.08 + i);
        const marigold = i % 2 === 0;
        return (
          <g key={i} transform={`translate(${px} ${py}) rotate(${sway})`}>
            {marigold ? (
              <>
                <circle cx={0} cy={10} r={10} fill="#FF9F1C" />
                <circle cx={0} cy={10} r={5} fill="#FFBF47" />
              </>
            ) : (
              <path d="M 0 0 C 12 18 10 40 0 54 C -10 40 -12 18 0 0 Z" fill="#3E9A3A" stroke="#246B26" strokeWidth={1.5} />
            )}
          </g>
        );
      })}
    </g>
  );
};

/** Rising golden embers / dust in lamp light. */
export const Embers: React.FC<{ count?: number; opacity?: number }> = ({ count = 40, opacity = 1 }) => {
  const frame = useCurrentFrame();
  return (
    <g opacity={opacity}>
      {Array.from({ length: count }).map((_, i) => {
        const sx = random(`ex${i}`) * 1920;
        const speed = 0.6 + random(`es${i}`) * 1.4;
        const y = 1080 - ((frame * speed + random(`ey${i}`) * 1200) % 1200);
        const x = sx + 30 * Math.sin(frame * 0.03 + i);
        const r = 1.5 + random(`er${i}`) * 3;
        const tw = 0.4 + 0.6 * Math.abs(Math.sin(frame * 0.05 + i * 2));
        return <circle key={i} cx={x} cy={y} r={r} fill="#FFD166" opacity={tw * 0.7} />;
      })}
    </g>
  );
};

/**
 * Full-frame Tamil courtyard (திண்ணை & முற்றம்) backdrop.
 * `kolam` 0→1 draws the floor kolam; `lamps` 0→1 ignites the lamps.
 */
export const Courtyard: React.FC<{ kolam?: number; lamps?: number; leaves?: number; glow?: number }> = ({
  kolam = 1,
  lamps = 1,
  leaves = 1,
  glow = 0,
}) => {
  const frame = useCurrentFrame();
  const drift = interpolate(frame, [0, 1536], [1, 1.06]);
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4A230F" />
          <stop offset="1" stopColor="#7A3E1C" />
        </linearGradient>
        <linearGradient id="backwall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C77D3A" />
          <stop offset="1" stopColor="#E8A85C" />
        </linearGradient>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2B1A4A" />
          <stop offset="0.6" stopColor="#B4462E" />
          <stop offset="1" stopColor="#F59A4A" />
        </linearGradient>
        <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6E2416" />
          <stop offset="1" stopColor="#9B3A22" />
        </linearGradient>
        <radialGradient id="doorGlow" cx="0.5" cy="0.7" r="0.7">
          <stop offset="0" stopColor="#FFCF7A" />
          <stop offset="0.6" stopColor="#B85A1E" />
          <stop offset="1" stopColor="#3A1608" />
        </radialGradient>
        <radialGradient id="vignette" cx="0.5" cy="0.5" r="0.75">
          <stop offset="0.55" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.7" />
        </radialGradient>
      </defs>

      <g transform={`translate(960 540) scale(${drift}) translate(-960 -540)`}>
        <rect width={1920} height={1080} fill="url(#wall)" />

        {/* open sky of the mutram above */}
        <rect x={330} y={0} width={1260} height={150} fill="url(#sky)" />
        {/* back wall */}
        <rect x={330} y={150} width={1260} height={520} fill="url(#backwall)" />
        {/* lime-wash dado band with kavi (red ochre) stripes */}
        <rect x={330} y={600} width={1260} height={70} fill="#F3E3C3" />
        {Array.from({ length: 14 }).map((_, i) => (
          <rect key={i} x={330 + i * 90} y={600} width={45} height={70} fill="#B3262B" opacity={0.85} />
        ))}

        {/* doorway */}
        <path d="M 820 670 L 820 330 Q 960 200 1100 330 L 1100 670 Z" fill="url(#doorGlow)" />
        <path d="M 800 670 L 800 320 Q 960 175 1120 320 L 1120 670" fill="none" stroke="#4A2810" strokeWidth={24} />
        <path d="M 800 670 L 800 320 Q 960 175 1120 320 L 1120 670" fill="none" stroke="#E9A23B" strokeWidth={4} />
        <Toran x1={800} x2={1120} y={300} sag={36} />

        {/* niches with small lamps on back wall */}
        {[520, 1400].map((nx, i) => (
          <g key={i}>
            <path d={`M ${nx - 50} 470 L ${nx - 50} 380 Q ${nx} 330 ${nx + 50} 380 L ${nx + 50} 470 Z`} fill="#4A230F" />
            <ellipse cx={nx} cy={455} rx={24} ry={7} fill="#C98A2B" />
            <path
              transform={`translate(${nx} 448) scale(${lamps * (1 + 0.1 * Math.sin(frame * 0.8 + i))})`}
              d="M 0 -30 C 8 -18 9 -8 0 0 C -9 -8 -8 -18 0 -30 Z"
              fill="#FFC14D"
            />
            <circle cx={nx} cy={430} r={60} fill="#FFB347" opacity={0.18 * lamps} />
          </g>
        ))}

        {/* tiled roof eaves */}
        <rect x={0} y={130} width={1920} height={40} fill="#2A140A" />
        {Array.from({ length: 49 }).map((_, i) => (
          <path key={i} d={`M ${i * 40} 170 q 20 22 40 0`} fill="#8C3A1E" stroke="#5A220F" strokeWidth={2} />
        ))}
        <rect x={0} y={0} width={330} height={130} fill="#3A1C0C" />
        <rect x={1590} y={0} width={330} height={130} fill="#3A1C0C" />

        {/* floor */}
        <path d="M 0 670 L 1920 670 L 1920 1080 L 0 1080 Z" fill="url(#floor)" />
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={i} x1={960 + (i - 5.5) * 170} y1={670} x2={960 + (i - 5.5) * 420} y2={1080} stroke="#5A1A0E" strokeWidth={2} opacity={0.5} />
        ))}

        {/* thinnai platforms */}
        <path d="M 0 560 L 330 600 L 330 700 L 0 760 Z" fill="#B8865A" />
        <path d="M 0 540 L 330 585 L 330 600 L 0 560 Z" fill="#E2C49B" />
        <path d="M 1920 560 L 1590 600 L 1590 700 L 1920 760 Z" fill="#B8865A" />
        <path d="M 1920 540 L 1590 585 L 1590 600 L 1920 560 Z" fill="#E2C49B" />

        {/* floor kolam */}
        <Kolam cx={960} cy={850} r={360} squashY={0.32} progress={kolam} rotate={frame * 0.05} strokeWidth={4} />

        {/* pillars */}
        <Pillar x={420} top={170} bottom={690} w={46} id="b1" />
        <Pillar x={1500} top={170} bottom={690} w={46} id="b2" />
        <Pillar x={150} top={170} bottom={900} w={78} id="f1" />
        <Pillar x={1770} top={170} bottom={900} w={78} id="f2" />

        {/* lamps */}
        <Kuthuvilakku x={285} y={745} scale={0.66} lit={lamps} id="l1" />
        <Kuthuvilakku x={1635} y={745} scale={0.66} lit={lamps} id="l2" />

        {/* banana-leaf hospitality motifs */}
        <g opacity={leaves}>
          <BananaLeaf x={250} y={1000} rotate={-8} scale={0.9} id="bl1" meal={leaves} />
          <BananaLeaf x={1670} y={1000} rotate={8} scale={0.9} id="bl2" meal={leaves} />
        </g>
      </g>

      {glow > 0 && <rect width={1920} height={1080} fill="#FFB347" opacity={glow * 0.25} />}
      <Embers count={36} />
      <rect width={1920} height={1080} fill="url(#vignette)" />
    </svg>
  );
};
