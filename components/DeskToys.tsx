"use client";

import { useEffect, useId, useRef, useState, type PointerEvent } from "react";
import { ArrowRight, Pause, Play, RotateCcw } from "lucide-react";
import { pockets, shoot, start, table, type Point } from "@/lib/carrom";

const arrow: Record<string, Point> = {
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
};
const clamp = (n: number, max: number) => Math.max(0, Math.min(max, n));
function position(
  e: PointerEvent<HTMLButtonElement>,
  width: number,
  height: number,
) {
  const box = e.currentTarget.getBoundingClientRect();
  return {
    x: clamp(((e.clientX - box.left) / box.width) * width, width),
    y: clamp(((e.clientY - box.top) / box.height) * height, height),
  };
}

export function Carrom() {
  const [puck, setPuck] = useState<Point>(start);
  const [aim, setAim] = useState<Point>({ x: 57, y: 49 });
  const [busy, setBusy] = useState(false);
  const [score, setScore] = useState({ hits: 0, shots: 0 });
  const [message, setMessage] = useState("");
  const frame = useRef(0);
  const help = useId();
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  function fire(target: Point) {
    if (busy || Math.hypot(target.x - puck.x, target.y - puck.y) < 3) return;
    const { path, pocketed } = shoot(puck, target);
    setBusy(true);
    function finish() {
      setScore((s) => ({
        hits: s.hits + Number(pocketed),
        shots: s.shots + 1,
      }));
      setPuck(pocketed ? start : path[path.length - 1]);
      setMessage(pocketed ? "Pocketed!" : "Shoot again");
      setBusy(false);
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }
    const began = performance.now();
    function tick(now: number) {
      const i = Math.min(path.length - 1, Math.floor((now - began) * 0.14));
      setPuck(path[i]);
      if (i === path.length - 1) finish();
      else frame.current = requestAnimationFrame(tick);
    }
    frame.current = requestAnimationFrame(tick);
  }
  function reset() {
    cancelAnimationFrame(frame.current);
    setPuck(start);
    setBusy(false);
    setScore({ hits: 0, shots: 0 });
    setAim({ x: 57, y: 49 });
    setMessage("");
  }
  return (
    <>
      <div className="toyTitle">
        <h3>Pocket carrom</h3>
        <button
          className="toyIcon"
          aria-label="Reset carrom board"
          onClick={reset}
        >
          <RotateCcw size={16} />
        </button>
      </div>
      <p id={help} className="toyHelp">
        Aim for a corner. Drag and release to shoot, or use arrow keys and
        Enter.
      </p>
      <button
        type="button"
        className="toySurface carromBoard"
        aria-label="Aim carrom striker"
        aria-describedby={help}
        onPointerDown={(e) => {
          if (!busy && e.isPrimary && e.button === 0) {
            e.currentTarget.setPointerCapture(e.pointerId);
            setAim(position(e, 240, 160));
          }
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId))
            setAim(position(e, 240, 160));
        }}
        onPointerUp={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
            const target = position(e, 240, 160);
            setAim(target);
            fire(target);
            e.currentTarget.releasePointerCapture(e.pointerId);
          }
        }}
        onKeyDown={(e) => {
          const d = arrow[e.key];
          if (d) {
            e.preventDefault();
            setAim((p) => ({
              x: clamp(p.x + d.x * 5, 240),
              y: clamp(p.y + d.y * 5, 160),
            }));
          }
        }}
        onClick={(e) => {
          if (!e.detail) fire(aim);
        }}
      >
        <svg viewBox={`0 0 ${table.width} ${table.height}`} aria-hidden="true">
          <rect
            x="3"
            y="3"
            width="234"
            height="154"
            rx="11"
            fill="#79442d"
            stroke="#4e2e23"
            strokeWidth="5"
          />
          <rect
            x="10"
            y="10"
            width="220"
            height="140"
            rx="7"
            fill="#f3d9a4"
            stroke="#b88352"
            strokeWidth="2"
          />
          <g stroke="#a56a4c" fill="none" strokeWidth="1">
            <rect x="49" y="40" width="142" height="4" rx="2" />
            <rect x="49" y="116" width="142" height="4" rx="2" />
            <circle cx="120" cy="80" r="21" />
            <circle cx="120" cy="80" r="17" />
            <path d="M25 25l14 14m176-14-14 14M25 135l14-14m176 14-14-14" />
          </g>
          <path
            d="m120 64 4 12 12 4-12 4-4 12-4-12-12-4 12-4z"
            fill="#aa4837"
          />
          {pockets.map((p) => (
            <circle
              key={p.x + "," + p.y}
              cx={p.x}
              cy={p.y}
              r="9"
              fill="#342c28"
              stroke="#d8aa76"
              strokeWidth="2"
            />
          ))}
          {!busy && (
            <g stroke="#5e4735" fill="none">
              <path
                d={`M${puck.x} ${puck.y}L${aim.x} ${aim.y}`}
                strokeDasharray="3 3"
              />
              <circle cx={aim.x} cy={aim.y} r="4" />
            </g>
          )}
          <circle
            cx={puck.x}
            cy={puck.y}
            r="7"
            fill="#fff9e6"
            stroke="#543622"
            strokeWidth="1.5"
          />
          <circle
            cx={puck.x}
            cy={puck.y}
            r="3.8"
            fill="none"
            stroke="#bb593a"
          />
        </svg>
      </button>
      <div className="toyFooter" aria-live="polite">
        <span>{message || "Striker ready"}</span>
        <span>
          {score.hits} pocketed / {score.shots} {score.shots === 1 ? "shot" : "shots"}
        </span>
      </div>
    </>
  );
}

const cols = 16,
  rows = 7;
const palette = ["#2a3643", "#efab6d", "#99d9c7", "#ef94b0"];
const initial = [
  "................",
  ".11...11.22..22.",
  ".111.111.22..22.",
  ".11.1.11..2222..",
  ".11...11..2222..",
  ".11...11...22...",
  "................",
]
  .join("")
  .split("")
  .map((c) => (c === "." ? 0 : Number(c)));
const cellIndex = (p: Point) =>
  Math.floor(clamp(p.y, rows - 1)) * cols + Math.floor(clamp(p.x, cols - 1));
export function PixelMarquee() {
  const [pixels, setPixels] = useState(initial);
  const [ink, setInk] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [offset, setOffset] = useState(0);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [keyFocus, setKeyFocus] = useState(false);
  const last = useRef<Point | null>(null);
  const help = useId();
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(
      () => setOffset((n) => (n + 1) % cols),
      180,
    );
    return () => clearInterval(timer);
  }, [playing]);
  function paint(p: Point) {
    const end = {
      x: Math.min(cols - 1, Math.floor(p.x)),
      y: Math.min(rows - 1, Math.floor(p.y)),
    };
    const from = last.current || end;
    const steps = Math.max(
      1,
      Math.abs(end.x - from.x),
      Math.abs(end.y - from.y),
    );
    setPixels((prev) => {
      const next = [...prev];
      for (let i = 0; i <= steps; i++) {
        next[
          cellIndex({
            x: Math.round(from.x + ((end.x - from.x) * i) / steps),
            y: Math.round(from.y + ((end.y - from.y) * i) / steps),
          })
        ] = ink;
      }
      return next;
    });
    last.current = end;
    setCursor(end);
  }
  return (
    <>
      <div className="toyTitle">
        <h3>Pixel marquee</h3>
        <button
          className="toyIcon"
          aria-label="Reset pixel marquee"
          onClick={() => {
            setPlaying(false);
            setOffset(0);
            setPixels(initial);
          }}
        >
          <RotateCcw size={16} />
        </button>
      </div>
      <p className="toyHelp" id={help}>
        Draw a sign, then roll it across the display. Arrow keys move the pen.
        Space paints.
      </p>
      <button
        className="toySurface matrixBoard"
        aria-label="Draw on the pixel marquee"
        aria-describedby={help}
        disabled={playing}
        onBlur={() => setKeyFocus(false)}
        onPointerDown={(e) => {
          if (e.button !== 0 || !e.isPrimary) return;
          setKeyFocus(false);
          e.currentTarget.setPointerCapture(e.pointerId);
          last.current = null;
          paint(position(e, cols, rows));
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId))
            paint(position(e, cols, rows));
        }}
        onLostPointerCapture={() => {
          last.current = null;
        }}
        onKeyDown={(e) => {
          const d = arrow[e.key];
          if (d) {
            e.preventDefault();
            setKeyFocus(true);
            setCursor((p) => ({
              x: clamp(p.x + d.x, cols - 1),
              y: clamp(p.y + d.y, rows - 1),
            }));
          }
        }}
        onClick={(e) => {
          if (!e.detail) {
            last.current = null;
            paint(cursor);
            last.current = null;
            setKeyFocus(true);
          }
        }}
      >
        <svg viewBox="0 0 160 70" aria-hidden="true">
          {pixels.map((_, i) => {
            const x = i % cols,
              y = Math.floor(i / cols);
            const color = pixels[y * cols + ((x + offset) % cols)];
            return (
              <rect
                key={i}
                x={x * 10 + 1}
                y={y * 10 + 1}
                width="8"
                height="8"
                rx="1.5"
                fill={palette[color]}
                stroke={keyFocus && cellIndex(cursor) === i ? "white" : "none"}
              />
            );
          })}
        </svg>
      </button>
      <div className="matrixTools">
        <div role="group" aria-label="Pen color">
          {["Erase", "Amber", "Mint", "Rose"].map((n, i) => (
            <button
              key={n}
              aria-label={n}
              aria-pressed={ink === i}
              onClick={() => setInk(i)}
              className="inkButton"
            >
              <i style={{ background: palette[i] }} />
            </button>
          ))}
        </div>
        <button
          className="rollSign"
          aria-pressed={playing}
          onClick={() => {
            setPlaying(!playing);
            setOffset(0);
          }}
        >
          {playing ? <Pause size={14} /> : <Play size={14} />}{" "}
          {playing ? "Stop" : "Roll sign"}
          {!playing && <ArrowRight size={13} />}
        </button>
      </div>
    </>
  );
}
