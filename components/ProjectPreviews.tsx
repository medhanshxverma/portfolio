import PitchCard from "./PitchCard";
import FaultCard from "./FaultCard";
import demo from "@/public/demos/pitch.json";
import pitch from "@/content/pitch.json";
export function PitchPreview({ full = false }: { full?: boolean }) {
  const start = 70;
  return (
    <PitchCard
      full={full}
      start={start}
      fps={demo.fps}
      frameCount={demo.frames.length}
      credit={full ? pitch.demoCredit : ""}
      first={demo.frames[start]}
      tracks={demo.tracks}
      initialTrail={demo.frames
        .slice(start - 20, start + 1)
        .map((f) => f.find((p) => p.id === "0:4") || null)}
      repo={
        pitch.links.find((l) => /github|repository|source code/i.test(l.label))
          ?.url || "https://github.com/medhanshxverma/pitchvision"
      }
      demo="https://medhanshxverma.github.io/pitchvision/"
    />
  );
}
export { FaultCard };
