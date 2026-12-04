"use client";
import { useState } from "react";
import {
  Database,
  Server,
  Workflow,
  StepForward,
  ExternalLink,
  BookOpen,
  Code2,
  RotateCcw,
} from "lucide-react";
import replay from "@/public/demos/fault.json";
import fault from "@/content/fault.json";
import { url } from "@/lib/site";
export default function FaultCard({ full = false }: { full?: boolean }) {
  const [step, setStep] = useState(0);
  const e = replay.events[step];
  const a = e.worker === "worker-a";
  const fail = ["crashed", "expired", "rejected"].includes(e.kind);
  return (
    <section
      className={"projectCard fault" + (full ? " fullDemo" : "")}
      aria-label="Faultline incident replay"
    >
      <div className="projText">
        <div className="eyebrow">
          <Workflow />
          Distributed systems
        </div>
        <h2>
          <a href={url("/projects/faultline/")}>Faultline</a>
        </h2>
        <p>
          Concurrent Go workers recover expired jobs using PostgreSQL leases.
        </p>
        <small className="projectFact">
          50,000 jobs completed · one scale trial
        </small>
        <div className="projectLinks">
          <a href={url("/projects/faultline/")}>Case study</a>
          <a href={fault.links.demo} aria-label="Faultline live demo">
            <ExternalLink />
            Demo
          </a>
          <a href={fault.links.repo} aria-label="Faultline GitHub">
            <Code2 />
            Source
          </a>
        </div>
      </div>
      <div className="machine">
        <div className="instrumentCaption">
          <span className="signal" />
          Recorded replay <span>JOB 01</span>
        </div>
        <div className="diagram">
          <span className="queue">
            <Database />
            Queue
          </span>
          <svg
            viewBox="0 0 90 76"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <g fill="none" strokeWidth="1.6" strokeDasharray="3 3">
              <path
                d="M0 38H28Q36 38 36 30V15Q36 10 42 10H90"
                stroke={a ? "#efae80" : "#64717a"}
              />
              <path
                d="M0 38H28Q36 38 36 46V61Q36 66 42 66H90"
                stroke={!a ? "#bfd29c" : "#64717a"}
              />
            </g>
          </svg>
          <div className="workers">
            <span className={a ? (fail ? "failed" : "active") : ""}>
              <Server />
              Worker A
            </span>
            <span className={!a ? "active" : ""}>
              <Server />
              Worker B
            </span>
          </div>
        </div>
        <button
          className="replayBar"
          aria-label={
            step === 5 ? "Restart incident replay" : "Next incident event"
          }
          onClick={() => setStep((step + 1) % replay.events.length)}
        >
          {step === 5 ? <RotateCcw /> : <StepForward />}
          <span aria-live="polite">{e.label}</span>
          <b className="stepCue">{step === 5 ? "Reset" : "Next"}</b>
          <small>
            {step + 1} / {replay.events.length}
          </small>
        </button>
      </div>
      {full && (
        <div className="demoDetails" aria-live="polite">
          <div className="eyebrow">
            <BookOpen />
            Recorded experiment · generation {e.generation}
          </div>
          <h3>{e.label}</h3>
          <p>{e.detail}</p>
          <time dateTime={e.timestamp}>
            {e.timestamp.replace("T", " ").replace("Z", " UTC")}
          </time>
          <div>
            <a href={replay.source}>View original recording</a>
          </div>
        </div>
      )}
    </section>
  );
}
