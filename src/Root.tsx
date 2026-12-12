import { Composition } from "remotion";
import { KasikandamVideo } from "./KasikandamVideo";
import { FPS, TOTAL_FRAMES } from "./lyrics";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="Kasikandam"
    component={KasikandamVideo}
    durationInFrames={TOTAL_FRAMES}
    fps={FPS}
    width={1920}
    height={1080}
  />
);
