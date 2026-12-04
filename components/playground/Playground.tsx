"use client";
import { lazy, Suspense, useEffect, useState } from "react";
import CoverArt from "./CoverArt";
import { Plus, Minus } from "lucide-react";
const panels = {
  Vision: lazy(() => import("./Vision")),
  Systems: lazy(() => import("./Systems")),
  Algorithms: lazy(() => import("./Algorithms")),
};
const entries = [
  { name: "Vision", description: "Follow a player" },
  { name: "Systems", description: "Replay a failure" },
  { name: "Algorithms", description: "Compare routes" },
] as const;
type Mode = keyof typeof panels;
export default function Playground() {
  const [mode, setMode] = useState<Mode | null>(null);
  useEffect(() => {
    function openAnchor() {
      const target = entries.find(
        (e) => "#lab-" + e.name.toLowerCase() === location.hash,
      );
      if (target) setMode(target.name);
    }
    const timer = setTimeout(openAnchor, 0);
    window.addEventListener("hashchange", openAnchor);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("hashchange", openAnchor);
    };
  }, []);
  const Panel = mode ? panels[mode] : null;
  return (
    <section id="playground" className="playground" aria-labelledby="labTitle">
      <div className="labCover">
        <div className="labHeading">
          <h2 id="labTitle">
            The Playground<span>.</span>
          </h2>
          <p>Explore a recording or run a graph search.</p>
        </div>
        <div className="labChoices">
          {entries.map(({ name, description }) => (
            <button
              id={"lab-" + name.toLowerCase()}
              key={name}
              aria-expanded={mode === name}
              aria-controls="labWorkspace"
              onClick={() => {
                const next = mode === name ? null : name;
                setMode(next);
                history.replaceState(
                  history.state,
                  "",
                  next ? "#lab-" + next.toLowerCase() : "#playground",
                );
              }}
            >
              <CoverArt mode={name} />
              <span>
                <strong>{name}</strong>
                <small>{description}</small>
              </span>
              {mode === name ? <Minus size={15} /> : <Plus size={15} />}
            </button>
          ))}
        </div>
      </div>
      <div
        id="labWorkspace"
        hidden={!mode}
        role="region"
        aria-label={mode ? mode + " playground" : "Playground workspace"}
      >
        {Panel && (
          <Suspense fallback={<p role="status">Opening experiment…</p>}>
            <Panel />
          </Suspense>
        )}
      </div>
    </section>
  );
}
