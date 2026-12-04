"use client";
import { useState } from "react";
import replay from "@/public/demos/fault.json";
export default function Systems() {
  const [step, setStep] = useState(0);
  const e = replay.events[step];
  return (
    <div className="labContent">
      <div className="labVisual eventTape">
        <div className="tapeTitle">
          PostgreSQL event history <span>Job {replay.jobId}</span>
        </div>
        {replay.events.map((event, i) => (
          <button
            key={event.id}
            aria-pressed={i === step}
            onClick={() => setStep(i)}
          >
            <time>{(event.elapsedMs / 1000).toFixed(3)} s</time>
            <i />
            <span>{event.label}</span>
          </button>
        ))}
      </div>
      <div className="labPanel">
        <div className="eyebrow">Recorded precommit experiment</div>
        <h3>{e.label}</h3>
        <p aria-live="polite">{e.detail}</p>
        <p className="labReadout">
          {e.worker} · generation {e.generation}
          <br />
          {e.timestamp}
        </p>
        <div className="labActions">
          <button disabled={!step} onClick={() => setStep(step - 1)}>
            Previous event
          </button>
          <button
            disabled={step === replay.events.length - 1}
            onClick={() => setStep(step + 1)}
          >
            Next event
          </button>
        </div>
        <a href={replay.source}>Inspect original events</a>
      </div>
    </div>
  );
}
