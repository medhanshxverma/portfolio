"use client";
import { useState } from "react";
import {
  Microscope,
  Trophy,
  Flag,
  BookOpen,
  Milestone,
  MousePointer2,
  SquareCode,
  NotebookPen,
} from "lucide-react";
import { CardId, url } from "@/lib/site";
import { Landscape } from "./Landscape";
import { SensorArt } from "./SensorArt";
import { Medal } from "./Medal";
import { Ball } from "./Ball";
const stops = [
  {
    label: "TJHSST",
    caption: "Quantum Information and Optics Lab",
    url: "/about/#education",
  },
  {
    label: "GMU",
    caption: "Applied AI at Mason Living Innovation Lab",
    url: "/experience/",
  },
  {
    label: "UVA",
    caption: "Computer Science + Economics",
    url: "/about/#education",
  },
];
function Journey() {
  const [stop, setStop] = useState(2);
  return (
    <>
      <div className="eyebrow">
        <Milestone />
        Education
      </div>
      <h3>My journey</h3>
      <div className="stops">
        {stops.map((s, i) => (
          <button
            key={s.label}
            aria-pressed={i === stop}
            onClick={() => setStop(i)}
          >
            <i />
            {s.label}
          </button>
        ))}
      </div>
      <a className="journeyLink" aria-live="polite" href={url(stops[stop].url)}>
        {stops[stop].caption}
      </a>
    </>
  );
}
export const categories = {
  ridge: "Personal",
  awards: "Work",
  research: "Work",
  cricket: "Personal",
  community: "Personal",
  journey: "Personal",
  writing: "Writing",
} as const;
export const names = {
  ridge: "Blue Ridge",
  awards: "Competitive programming",
  research: "Applied AI",
  cricket: "Cricket",
  community: "HackTJ",
  journey: "My journey",
  writing: "Cricket to Code",
};
export function PersonalCard({ id }: { id: CardId }) {
  switch (id) {
    case "ridge":
      return <Landscape />;
    case "awards":
      return (
        <>
          <div className="eyebrow">
            <Trophy />
            Algorithms
          </div>
          <Medal />
          <h3>
            <a href={url("/about/#achievements")}>USACO Gold</a>
          </h3>
          <p>
            MIT Informatics Tournament
            <br />
            <strong>Third place</strong>
          </p>
        </>
      );
    case "research":
      return (
        <>
          <div className="eyebrow">
            <Microscope />
            Research experience
          </div>
          <SensorArt />
          <h3>
            <a href={url("/experience/")}>Applied AI at George Mason</a>
          </h3>
          <p>Computer vision, language models and edge inference.</p>
          <div className="chips">
            {["Python", "OpenCV", "Azure AI", "Raspberry Pi"].map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </>
      );
    case "cricket":
      return (
        <>
          <div className="eyebrow">
            <MousePointer2 />
            Off the keyboard
          </div>
          <h3>
            <a href={url("/about/#cricket")}>Cricket.</a>
          </h3>
          <Ball />
          <a className="cardFoot" href={url("/about/#cricket")}>
            Cricket for Cure
          </a>
        </>
      );
    case "community":
      return (
        <>
          <div className="eyebrow">
            <Flag />
            Community
          </div>
          <SquareCode className="hackIcon" strokeWidth={1} />
          <h3>
            <a href={url("/about/#community")}>HackTJ</a>
          </h3>
          <p>A 24-hour student hackathon.</p>
        </>
      );
    case "journey":
      return <Journey />;
    case "writing":
      return (
        <>
          <div className="eyebrow">
            <BookOpen />
            Writing
          </div>
          <NotebookPen className="noteIcon" strokeWidth={1} />
          <h3>
            <a href={url("/notes/")}>Cricket to Code</a>
          </h3>
          <p>Essays on sport, software and service.</p>
        </>
      );
  }
}
