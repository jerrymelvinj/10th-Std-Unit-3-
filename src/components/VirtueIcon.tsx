import React from "react";
import type { IconKind } from "../lyrics";
import { NineDotKolam } from "./Kolam";

const S = "#FFD166";

/** Host (gold) and guest (cream) figure. */
const Figure: React.FC<{ x: number; y: number; s?: number; color?: string; seated?: boolean; arms?: "down" | "open" | "namaste" }> = ({
  x,
  y,
  s = 1,
  color = S,
  seated = false,
  arms = "down",
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={color} strokeWidth={6} strokeLinecap="round" fill="none">
    <circle cx={0} cy={-78} r={14} fill={color} stroke="none" />
    <path d={seated ? "M 0 -60 L 0 -20 L 26 -20 L 26 10" : "M 0 -60 L 0 -10 M 0 -10 L -14 30 M 0 -10 L 14 30"} />
    {arms === "down" && <path d="M -18 -30 L 0 -55 L 18 -30" />}
    {arms === "open" && <path d="M -32 -62 L 0 -50 L 32 -62" />}
    {arms === "namaste" && <path d="M -14 -36 L 0 -56 M 14 -36 L 0 -56 M 0 -56 L 0 -36" />}
  </g>
);

/**
 * Line-art icon for each of the 9 virtues. Drawn in a 260×260 box centred on 0,0.
 * `t` = seconds since the virtue lit, used for small loops of motion.
 */
export const VirtueIcon: React.FC<{ kind: IconKind | "arrive"; t: number }> = ({ kind, t }) => {
  const pulse = 1 + 0.06 * Math.sin(t * 6);
  switch (kind) {
    case "arrive": {
      const step = Math.min(5, Math.floor(t * 3));
      return (
        <g>
          <path d="M 60 90 L 60 -60 Q 100 -110 140 -60 L 140 90" stroke={S} strokeWidth={6} fill="none" />
          {Array.from({ length: 5 }).map((_, i) => (
            <ellipse key={i} cx={-110 + i * 36} cy={i % 2 ? 60 : 78} rx={10} ry={16} fill="#FFF4DC" opacity={i < step ? 0.9 : 0.12} transform={`rotate(90 ${-110 + i * 36} ${i % 2 ? 60 : 78})`} />
          ))}
          <Figure x={-20 + Math.min(1, t / 1.5) * 50} y={40} color="#FFF4DC" />
        </g>
      );
    }
    case "delight":
      return (
        <g transform={`scale(${pulse})`}>
          <circle r={70} stroke={S} strokeWidth={7} fill="none" />
          <circle cx={-24} cy={-14} r={7} fill={S} />
          <circle cx={24} cy={-14} r={7} fill={S} />
          <path d="M -36 14 Q 0 52 36 14" stroke={S} strokeWidth={7} fill="none" strokeLinecap="round" />
          {[0, 1, 2, 3].map((i) => {
            const a = (i / 4) * Math.PI * 2 + t * 1.5;
            return (
              <path
                key={i}
                transform={`translate(${Math.cos(a) * 105} ${Math.sin(a) * 105}) scale(${0.6 + 0.4 * Math.abs(Math.sin(t * 4 + i))})`}
                d="M 0 -18 L 5 -5 L 18 0 L 5 5 L 0 18 L -5 5 L -18 0 L -5 -5 Z"
                fill="#FFF4DC"
              />
            );
          })}
        </g>
      );
    case "speech":
      return (
        <g>
          <path d="M -95 -70 H 95 Q 115 -70 115 -50 V 30 Q 115 50 95 50 H -20 L -60 90 L -55 50 H -95 Q -115 50 -115 30 V -50 Q -115 -70 -95 -70 Z" stroke={S} strokeWidth={7} fill="rgba(255,209,102,0.08)" />
          <path transform={`translate(0 -10) scale(${pulse})`} d="M 0 25 C -50 -5 -35 -45 0 -22 C 35 -45 50 -5 0 25 Z" fill="#FF6B6B" />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={-40 + i * 40} cy={-90 - ((t * 40 + i * 25) % 60)} r={5} fill="#FFF4DC" opacity={1 - ((t * 40 + i * 25) % 60) / 60} />
          ))}
        </g>
      );
    case "gaze":
      return (
        <g>
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i / 12) * Math.PI * 2;
            const r1 = 100 + 6 * Math.sin(t * 5 + i);
            return <line key={i} x1={Math.cos(a) * 82} y1={Math.sin(a) * 82} x2={Math.cos(a) * r1} y2={Math.sin(a) * r1} stroke="#FF9F45" strokeWidth={5} strokeLinecap="round" />;
          })}
          <path d="M -90 0 Q 0 -80 90 0 Q 0 80 -90 0 Z" stroke={S} strokeWidth={7} fill="rgba(255,209,102,0.1)" />
          <circle r={30} fill={S} />
          <circle r={13} fill="#3A1C0C" />
          <circle cx={9} cy={-9} r={6} fill="#FFF" />
        </g>
      );
    case "welcome":
      return (
        <g>
          <Figure x={0} y={60} s={1.5} arms="namaste" />
          <text y={-95} textAnchor="middle" fill="#FFF4DC" fontSize={44} fontWeight={700} opacity={Math.min(1, t * 2)}>
            வருக!
          </text>
        </g>
      );
    case "rise": {
      const up = Math.min(1, t / 0.8);
      return (
        <g>
          <rect x={-90} y={50} width={90} height={14} fill="#C98A2B" />
          <rect x={-90} y={64} width={10} height={40} fill="#C98A2B" />
          <rect x={-10} y={64} width={10} height={40} fill="#C98A2B" />
          <g transform={`translate(${-45 + up * 60} ${-up * 30})`}>
            <Figure x={0} y={80} s={1.2} seated={up < 0.5} arms="open" />
          </g>
          <path d={`M 95 70 L 95 ${-40 - up * 20} M 75 ${-20 - up * 20} L 95 ${-40 - up * 20} L 115 ${-20 - up * 20}`} stroke="#FFF4DC" strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
      );
    }
    case "sit":
      return (
        <g>
          <rect x={-120} y={52} width={240} height={18} rx={4} fill="#C98A2B" />
          <rect x={-120} y={70} width={240} height={34} fill="#8C5A2A" />
          <Figure x={-50} y={50} s={1.15} seated arms="down" />
          <g transform="scale(-1 1)">
            <Figure x={-50} y={50} s={1.15} seated arms="down" color="#FFF4DC" />
          </g>
          <path transform={`translate(0 -70) scale(${pulse * 0.6})`} d="M 0 25 C -50 -5 -35 -45 0 -22 C 35 -45 50 -5 0 25 Z" fill="#FF6B6B" />
        </g>
      );
    case "follow": {
      const shift = (t * 30) % 60;
      return (
        <g>
          <path d="M 70 80 L 70 -70 Q 105 -110 140 -70 L 140 80" stroke={S} strokeWidth={6} fill="none" />
          <Figure x={70 - 30 + Math.min(1, t / 2) * 30} y={60} s={1.05} color="#FFF4DC" />
          <Figure x={-50 + Math.min(1, t / 2) * 30} y={60} s={1.05} arms="namaste" />
          {[0, 1, 2].map((i) => (
            <ellipse key={i} cx={-130 + i * 40 + shift * 0.3} cy={100} rx={9} ry={14} fill={S} opacity={0.5} transform={`rotate(90 ${-130 + i * 40 + shift * 0.3} 100)`} />
          ))}
        </g>
      );
    }
    case "praise":
      return (
        <g>
          {Array.from({ length: 14 }).map((_, i) => {
            const a = (i / 14) * Math.PI * 2 + t * 0.6;
            return (
              <g key={i} transform={`translate(${Math.cos(a) * 85} ${Math.sin(a) * 85})`}>
                <circle r={15} fill={i % 2 ? "#FF9F1C" : "#FFF4DC"} />
                <circle r={6} fill="#FFBF47" />
              </g>
            );
          })}
          <path transform={`scale(${pulse * 1.3})`} d="M 0 25 C -50 -5 -35 -45 0 -22 C 35 -45 50 -5 0 25 Z" fill="#FF6B6B" />
        </g>
      );
    case "nine":
      return (
        <g transform={`rotate(${t * 8})`}>
          <NineDotKolam size={150} progress={Math.min(1, t / 1.6)} />
        </g>
      );
  }
};
