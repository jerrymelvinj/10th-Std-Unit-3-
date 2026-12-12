import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { AUDIO_FILE, SCENES, VIRTUES, sec } from "./lyrics";
import { Courtyard } from "./components/Courtyard";
import { IntroTitle } from "./components/IntroTitle";
import { BadgeRail } from "./components/BadgeRail";
import { VirtueSpotlight } from "./components/VirtueSpotlight";
import { KaraokeCard } from "./components/KaraokeCard";
import { RecapMatrix } from "./components/RecapMatrix";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const KasikandamVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const introEnd = sec(SCENES.intro.end);
  const aStart = sec(SCENES.partA.start);
  const bStart = sec(SCENES.partB.start);
  const recapStart = sec(SCENES.recap.start);
  const nineF = sec(VIRTUES[8].start);

  // courtyard comes alive as the intro hands over
  const lamps = interpolate(frame, [introEnd - 20, introEnd + 10], [0, 1], clamp);
  const kolam = interpolate(frame, [introEnd - 20, introEnd + 120], [0, 1], clamp);
  const unifiedGlow = interpolate(frame, [nineF, nineF + 8, nineF + 40], [0, 1, 0.3], clamp);
  const uiIn = interpolate(frame, [introEnd - 12, introEnd + 8], [0, 1], clamp);

  return (
    <AbsoluteFill style={{ backgroundColor: "#120804" }}>
      <Audio src={staticFile(AUDIO_FILE)} />

      {/* courtyard world (intro hands over into it) */}
      <Sequence from={introEnd - 24} durationInFrames={recapStart - (introEnd - 24)}>
        <AbsoluteFill>
          <Courtyard lamps={lamps} kolam={kolam} glow={unifiedGlow} />
        </AbsoluteFill>
      </Sequence>

      <Sequence durationInFrames={introEnd} name="① Intro – archway title">
        <IntroTitle duration={introEnd} />
      </Sequence>

      <Sequence from={aStart} durationInFrames={bStart - aStart} name="② Lines 1–4 · virtues ①–⑤">
        <VirtueSpotlight range={[0, 4]} partStart={aStart} chip="வரிகள் 1–4 · முதல் ஐந்து பண்புகள்" />
      </Sequence>
      <Sequence from={bStart} durationInFrames={recapStart - bStart} name="③ Lines 5–8 · virtues ⑥–⑨">
        <VirtueSpotlight range={[5, 8]} partStart={bStart} chip="வரிகள் 5–8 · நிறைவுப் பண்புகள்" />
      </Sequence>

      {/* persistent UI over parts A & B — uses absolute song time, so not inside an offset Sequence */}
      {frame >= introEnd - 12 && frame < recapStart && (
        <>
          <BadgeRail opacity={uiIn} />
          <KaraokeCard opacity={uiIn} />
        </>
      )}

      <Sequence from={recapStart} name="④ Fast recall · revision matrix">
        <RecapMatrix />
      </Sequence>
    </AbsoluteFill>
  );
};
