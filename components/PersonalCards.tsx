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
import profile from "@/content/profile.json";
import { Medal } from "./Medal";
import { Ball } from "./Ball";
import { Carrom, PixelMarquee } from "./DeskToys";
const stops = [
  {
    label: "TJHSST",
    period: "2022–2026",
    caption: "Quantum Information and Optics Lab",
    url: "/about/#education",
  },
  {
    label: "GMU",
    period: "2024–2025 · alongside school",
    caption: "Applied AI at Mason Living Innovation Lab",
    url: "/experience/#george-mason",
  },
  {
    label: "UVA",
    period: "Expected May 2029",
    caption: "Computer Science · Economics minor",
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
        <span>{stops[stop].period}</span>
        {stops[stop].caption}
      </a>
    </>
  );
}
export const categories = {
  carrom: "Play",
  marquee: "Play",
  ridge: "Personal",
  awards: "Work",
  research: "Work",
  cricket: "Personal",
  community: "Personal",
  journey: "Personal",
  writing: "Writing",
} as const;
export const names = {
  carrom: "Pocket carrom",
  marquee: "Pixel marquee",
  ridge: "Blue Ridge",
  awards: "Competitive programming",
  research: "Internship experience",
  cricket: "Cricket",
  community: "HackTJ",
  journey: "My journey",
  writing: "Cricket to Code",
};
export function PersonalCard({ id }: { id: CardId }) {
  switch (id) {
    case "carrom":
      return <Carrom />;
    case "marquee":
      return <PixelMarquee />;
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
          <a className="algorithmJump" href="#lab-algorithms">
            Try a graph search
          </a>
        </>
      );
    case "research":
      return (
        <>
          <h3 className="experienceHeading">
            <Microscope />
            Internship experience
          </h3>
          <div className="experienceList">
            {profile.experience.map((e) => (
              <a key={e.id} href={url("/experience/#" + e.id)}>
                <span>
                  <strong>{e.organization}</strong>
                  <small>{e.homeSummary}</small>
                </span>
                <time>{e.homeDates}</time>
              </a>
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
          <span className="rotateHint">Drag to rotate</span>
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
          <p>
            Sponsorships and judging software for a 24-hour student hackathon.
          </p>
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
          <p>Sport, software and service.</p>
          <a className="writingSample" href={profile.notes[1].url}>
            {profile.notes[1].title}
          </a>
        </>
      );
  }
}
