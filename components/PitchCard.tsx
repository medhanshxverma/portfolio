"use client";
import { useEffect, useRef, useState } from "react";
import { ScanLine, Play, Pause, Code2, ExternalLink } from "lucide-react";
import { url } from "@/lib/site";
import type recording from "@/public/demos/pitch.json";
type Data = typeof recording;
type Point = Data["frames"][number][number];
type Props = {
  first: Point[];
  start: number;
  fps: number;
  frameCount: number;
  credit: string;
  tracks: string[];
  initialTrail: (Point | null)[];
  full?: boolean;
  repo: string;
  demo: string;
};
function FilmFrame({ seconds, credit }: { seconds: number; credit: string }) {
  const player = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const el = player.current;
    if (el && el.readyState >= 1) el.currentTime = seconds;
  }, [seconds]);
  return (
    <figure className="syncedVideo">
      <video
        ref={player}
        muted
        playsInline
        preload="auto"
        aria-label="Synchronized overhead goal-window footage"
        src={url("/demos/two-goals.mp4")}
        onLoadedMetadata={(e) => {
          e.currentTarget.currentTime = seconds;
        }}
        onError={() => setFailed(true)}
      />
      <figcaption>
        {failed
          ? "Footage unavailable. The recorded map remains playable."
          : credit}{" "}
        <a href={url("/credits/pitch-sources.txt")}>Source &amp; license</a>
      </figcaption>
    </figure>
  );
}
export default function PitchCard({
  first,
  start,
  fps,
  frameCount,
  credit,
  tracks,
  initialTrail,
  full = false,
  repo,
  demo,
}: Props) {
  const [data, setData] = useState<Data | null>(null),
    [error, setError] = useState(false),
    [index, setIndex] = useState(start),
    [playing, setPlaying] = useState(false),
    [selected, select] = useState("0:4"),
    [trail, setTrail] = useState(true),
    [showVideo, setShowVideo] = useState(false);
  async function prepare() {
    if (data) return data;
    try {
      const response = await fetch(url("/demos/pitch.json"));
      if (!response.ok) throw Error();
      const result: Data = await response.json();
      setData(result);
      setError(false);
      return result;
    } catch {
      setError(true);
      return null;
    }
  }
  useEffect(() => {
    if (!playing || !data) return;
    const id = setInterval(
      () => setIndex((i) => (i + 1) % data.frames.length),
      1000 / data.fps,
    );
    return () => clearInterval(id);
  }, [playing, data]);
  const frame = data?.frames[index] || first;
  const pos = (p: Point) => [10 + 200 * p.x, 9 + 91 * p.y];
  let path = "",
    connected = false;
  const history = data
    ? data.frames
        .slice(Math.max(0, index - 20), index + 1)
        .map((f) => f.find((p) => p.id === selected))
    : initialTrail;
  if (trail)
    for (const p of history) {
      if (p) {
        path += (connected ? "L" : "M") + pos(p).join(" ");
        connected = true;
      } else connected = false;
    }
  return (
    <section
      className={"projectCard pitch" + (full ? " fullDemo" : "")}
      aria-label="PitchVision mini Film Room"
    >
      <div className="projText">
        <div className="eyebrow">
          <ScanLine />
          Computer vision
        </div>
        <h2>
          <a href={url("/projects/pitchvision/")}>PitchVision</a>
        </h2>
        <p>
          YOLOv8 detects players. Their tracks map movement and pitch occupancy.
        </p>
        <small className="projectFact">
          15 processed sequences · Field Edition
        </small>
        <div className="projectLinks">
          <a href={url("/projects/pitchvision/")}>Case study</a>
          <a href={demo} aria-label="PitchVision live demo">
            <ExternalLink />
            Demo
          </a>
          <a href={repo} aria-label="PitchVision GitHub">
            <Code2 />
            Source
          </a>
        </div>
      </div>
      <div className="film">
        <div className="instrumentCaption">
          <span className="signal" />
          Recorded clip
          <label className="trackSelect">
            Track{" "}
            <select
              aria-label="Follow track"
              value={selected}
              onChange={async (e) => {
                const value = e.target.value;
                if (await prepare()) select(value);
              }}
            >
              {tracks.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
        </div>
        <svg
          viewBox="0 0 220 109"
          className="field"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label={
            "Recorded portable-goal window at " +
            (index / fps).toFixed(2) +
            " seconds"
          }
        >
          <defs>
            <pattern
              id="pitch-stripes"
              width="37"
              height="100"
              patternUnits="userSpaceOnUse"
            >
              <rect width="18.5" height="100" fill="#c2e0a9" opacity=".07" />
            </pattern>
          </defs>
          <rect
            x="4"
            y="4"
            width="212"
            height="101"
            rx="2"
            fill="url(#pitch-stripes)"
            stroke="#86ac81"
            strokeWidth=".8"
          />
          <g stroke="#bed39c" fill="none" strokeWidth="1.5">
            <path d="M5 16V5h11m188 0h11v11M5 92v12h11m188 0h11V92" />
          </g>
          <g stroke="#bad4a6" fill="none" strokeWidth="1">
            <path d="M38 46h-5v18h5zm144 0h5v18h-5z" />
          </g>
          <path
            d={path}
            fill="none"
            stroke="#f5eba0"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {frame.map((p) => {
            const [cx, cy] = pos(p);
            return (
              <g key={p.id}>
                {p.id === selected && (
                  <circle
                    cx={cx}
                    cy={cy}
                    r="8"
                    fill="none"
                    stroke="#ffffc0"
                    strokeDasharray="2 2"
                  />
                )}
                <circle
                  cx={cx}
                  cy={cy}
                  r="3.8"
                  fill={
                    p.team === "A"
                      ? "#ffb592"
                      : p.team === "B"
                        ? "#d6ef88"
                        : "#f6e8c9"
                  }
                  stroke="#294d35"
                  strokeWidth="1"
                />
              </g>
            );
          })}
        </svg>
        <div className="filmTransport">
          <button
            aria-label={
              playing ? "Pause tracking sequence" : "Play tracking sequence"
            }
            onClick={async () => {
              if (await prepare()) setPlaying(!playing);
            }}
          >
            {playing ? <Pause /> : <Play />}
            <span>{playing ? "Pause" : "Play"}</span>
          </button>
          <input
            aria-label="Seek tracking sequence"
            type="range"
            min="0"
            max={frameCount - 1}
            value={index}
            onChange={async (e) => {
              const n = Number(e.target.value);
              if (await prepare()) {
                setPlaying(false);
                setIndex(n);
              }
            }}
          />
          <span>{(index / fps).toFixed(1)}s</span>
        </div>
      </div>
      {error && (
        <small role="alert">
          Recording unavailable. Try Play again or open the live demo.
        </small>
      )}
      {full && (
        <div className="demoDetails">
          <h3>Two-goal small-sided game</h3>
          <p>
            Observed positions inside the portable-goal window. Scrub the
            recording or choose a track to inspect its recent movement.
          </p>
          <div className="controlRow">
            <label>
              <input
                type="checkbox"
                checked={trail}
                onChange={(e) => setTrail(e.target.checked)}
              />{" "}
              Show trail
            </label>
            <label>
              <input
                type="checkbox"
                checked={showVideo}
                onChange={(e) => setShowVideo(e.target.checked)}
              />{" "}
              Show footage
            </label>
          </div>
          <a href={url("/credits/pitch-sources.txt")}>
            Recording and data credits
          </a>
        </div>
      )}
      {full && showVideo && <FilmFrame seconds={index / fps} credit={credit} />}
    </section>
  );
}
