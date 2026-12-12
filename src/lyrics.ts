/**
 * ─────────────────────────────────────────────────────────────
 *  காசிக்காண்டம் (விருந்தோம்பல்) — அதிவீரராம பாண்டியர்
 *  ALL TIMING LIVES HERE. Values are in SECONDS of public/kasikandam.mp3.
 *
 *  Tweak workflow:  npm run dev  →  scrub the timeline in Remotion Studio
 *  →  edit `start` / `end` below  →  Studio hot-reloads instantly.
 *
 *  Initial values were measured from the vocal track with word-level
 *  speech alignment, so they should be within ~0.2 s.
 * ─────────────────────────────────────────────────────────────
 */

export const FPS = 30;
export const AUDIO_FILE = "kasikandam.mp3";
/** Length of the song (51.19 s) – the video ends here. */
export const AUDIO_DURATION = 51.2;

export type LyricLine = {
  /** Tamil line exactly as in the Samacheer Kalvi textbook. */
  ta: string;
  /** One-line English meaning shown under the active line. */
  en: string;
  /** When the singer starts the line (seconds). */
  start: number;
  /** When the line should stop being "active" (seconds). */
  end: number;
};

export const LYRICS: LyricLine[] = [
  {
    ta: "விருந்தினனாக ஒருவன் வந்து எதிரின்",
    en: "When a stranger arrives at your doorstep as a guest,",
    start: 4.8,
    end: 10.1,
  },
  {
    ta: "வியத்தல் நன்மொழி இனிது உரைத்தல்",
    en: "greeting them with delight and speaking sweet, kind words,",
    start: 10.1,
    end: 15.6,
  },
  {
    ta: "திருந்துற நோக்கல் வருக என உரைத்தல்",
    en: "looking at them with genuine warmth and saying 'Welcome!',",
    start: 15.6,
    end: 20.3,
  },
  {
    ta: "எழுதல் முன் மகிழ்வன செப்பல்",
    en: "rising respectfully from your seat and speaking words that please them,",
    start: 20.3,
    end: 24.8,
  },
  {
    ta: "பொருந்து மற்றுஅவன் தன்அருகுற இருத்தல்",
    en: "sitting attentively close beside the guest,",
    start: 24.8,
    end: 30.8,
  },
  {
    ta: "போமெனில் பின் செல்வதாதல்",
    en: "walking behind them respectfully when they take leave to depart,",
    start: 30.8,
    end: 35.7,
  },
  {
    ta: "பரிந்துநன் முகமன் வழங்கல் இவ்வொன்பான்",
    en: "and offering affectionate words of praise — these nine",
    start: 35.7,
    end: 42.1,
  },
  {
    ta: "ஒழுக்கமும் வழிபடும் பண்பே",
    en: "are the sacred virtues of true hospitality.",
    start: 42.1,
    end: 46.2,
  },
];

export type IconKind =
  | "delight"
  | "speech"
  | "gaze"
  | "welcome"
  | "rise"
  | "sit"
  | "follow"
  | "praise"
  | "nine";

export type Virtue = {
  n: number;
  /** Badge glyph */
  badge: string;
  ta: string;
  en: string;
  /** Moment the badge lights up (seconds) – aligned to the sung word. */
  start: number;
  icon: IconKind;
};

/** The 9 virtues of விருந்தோம்பல், lit as each is sung. */
export const VIRTUES: Virtue[] = [
  { n: 1, badge: "①", ta: "வியத்தல்", en: "Greeting with delight", start: 10.2, icon: "delight" },
  { n: 2, badge: "②", ta: "நன்மொழி இனிது உரைத்தல்", en: "Speaking sweet words", start: 11.9, icon: "speech" },
  { n: 3, badge: "③", ta: "திருந்துற நோக்கல்", en: "A warm, genuine gaze", start: 15.8, icon: "gaze" },
  { n: 4, badge: "④", ta: "வருக என உரைத்தல்", en: "Saying “Welcome!”", start: 17.8, icon: "welcome" },
  { n: 5, badge: "⑤", ta: "எழுதல் & மகிழ்வன செப்பல்", en: "Rising respectfully & joyful talk", start: 20.4, icon: "rise" },
  { n: 6, badge: "⑥", ta: "அருகுற இருத்தல்", en: "Sitting attentively beside the guest", start: 25.0, icon: "sit" },
  { n: 7, badge: "⑦", ta: "போமெனில் பின் செல்வதாதல்", en: "Walking behind at farewell", start: 30.9, icon: "follow" },
  { n: 8, badge: "⑧", ta: "பரிந்து நன்முகமன் வழங்கல்", en: "Heartfelt words of praise", start: 35.9, icon: "praise" },
  { n: 9, badge: "⑨", ta: "ஒன்பான் ஒழுக்கம்", en: "All 9 sacred duties unified", start: 40.0, icon: "nine" },
];

/** Scene boundaries (seconds). */
export const SCENES = {
  intro: { start: 0, end: 4.8 },
  /** Lines 1–4, virtues ①–⑤ */
  partA: { start: 4.8, end: 24.8 },
  /** Lines 5–8, virtues ⑥–⑨ */
  partB: { start: 24.8, end: 46.2 },
  /** Fast-recall drop + revision matrix */
  recap: { start: 46.2, end: AUDIO_DURATION },
};

export const sec = (s: number) => Math.round(s * FPS);
export const TOTAL_FRAMES = sec(AUDIO_DURATION);
