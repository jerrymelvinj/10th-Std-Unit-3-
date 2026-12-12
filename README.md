# காசிக்காண்டம் (விருந்தோம்பல்) — Lyric Video

A 1920×1080 · 30 fps Remotion (React + TypeScript) lyric video for the 10th Std Samacheer Kalvi Tamil memory poem by **அதிவீரராம பாண்டியர்**, synced to `public/kasikandam.mp3` (51.2 s).

## Run

```bash
npm install
npm run dev        # Remotion Studio: scrub the timeline, tweak timing live
npm run render     # → out/kasikandam.mp4
```

## Adjust the sync

Every timestamp is in **`src/lyrics.ts`**, in seconds:

| What | Where |
|---|---|
| The 8 lines (Tamil + English meaning) and when each starts/ends | `LYRICS` |
| When each badge ①–⑨ lights up | `VIRTUES[].start` |
| Scene boundaries (intro / lines 1–4 / lines 5–8 / recap) | `SCENES` |

The starting values were measured from the vocal track with word-level speech alignment.

## Structure

| Time | Scene |
|---|---|
| 0 – 4.8 s | Ornate courtyard archway, kolam drawing itself, Kuthuvilakku lamps light up, title card |
| 4.8 – 24.8 s | Lines 1–4 · virtues ① to ⑤ |
| 24.8 – 46.2 s | Lines 5–8 · virtues ⑥ to ⑨ (all badges pulse together at ⑨) |
| 46.2 – 51.2 s | Fast-recall flash, then a revision grid: all 8 lines and the 9-virtue checklist |

Always on screen in the middle scenes: the ①–⑨ badge row (top), the virtue spotlight (centre), and the glass karaoke card (bottom): active line in `#FFD166`, its English meaning, then the next line dimmed.

## Files

- `src/lyrics.ts`: lyrics and all timing
- `src/KasikandamVideo.tsx`: scene sequencing
- `src/components/`: `Courtyard`, `Kolam`, `Kuthuvilakku`, `BananaLeaf`, `IntroTitle`, `BadgeRail`, `VirtueSpotlight`, `VirtueIcon`, `KaraokeCard`, `RecapMatrix`
- Fonts: Noto Serif Tamil + Plus Jakarta Sans via `@remotion/google-fonts` (`src/theme.ts`)
