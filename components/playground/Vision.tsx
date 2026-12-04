"use client";
import { useEffect, useRef, useState } from "react";
import { url } from "@/lib/site";
import type source from "@/public/demos/vision-boxes.json";
type Recording = typeof source;
export default function Vision() {
  const video = useRef<HTMLVideoElement>(null);
  const [data, setData] = useState<Recording | null>(null),
    [failed, setFailed] = useState(false),
    [retry, setRetry] = useState(0),
    [index, setIndex] = useState(0),
    [track, setTrack] = useState("0:4"),
    [boxes, setBoxes] = useState(true),
    [trail, setTrail] = useState(true),
    [playing, setPlaying] = useState(false),
    [videoError, setVideoError] = useState(false);
  useEffect(() => {
    const abort = new AbortController();
    fetch(url("/demos/vision-boxes.json"), { signal: abort.signal })
      .then((r) => {
        if (!r.ok) throw Error();
        return r.json();
      })
      .then(setData)
      .catch(() => {
        if (!abort.signal.aborted) setFailed(true);
      });
    return () => abort.abort();
  }, [retry]);
  useEffect(() => {
    const v = video.current;
    if (!data || !v || !v.requestVideoFrameCallback) return;
    let callback = 0;
    const frame: VideoFrameRequestCallback = (_, m) => {
      setIndex(
        Math.min(
          data.frameCount - 1,
          Math.floor(m.mediaTime * data.fps + 0.00001),
        ),
      );
      callback = v.requestVideoFrameCallback(frame);
    };
    callback = v.requestVideoFrameCallback(frame);
    return () => v.cancelVideoFrameCallback(callback);
  }, [data]);
  if (failed)
    return (
      <p role="alert">
        The observations could not load.{" "}
        <button
          onClick={() => {
            setFailed(false);
            setRetry((r) => r + 1);
          }}
        >
          Retry observations
        </button>
      </p>
    );
  if (!data) return <p role="status">Loading recorded detections…</p>;
  const frame = data.frames[index],
    point = frame.find((p) => p.id === track);
  let path = "",
    joined = false;
  for (const f of data.frames.slice(Math.max(0, index - 20), index + 1)) {
    const p = f.find((p) => p.id === track);
    if (p) {
      path += (joined ? "L" : "M") + (p.x + p.w / 2) + " " + (p.y + p.h);
      joined = true;
    } else joined = false;
  }
  function seek(n: number) {
    video.current?.pause();
    if (video.current && data) video.current.currentTime = n / data.fps;
    setIndex(n);
  }
  return (
    <div className="labContent">
      <div className="labVisual visionVisual">
        <div className="videoPlate">
          <video
            ref={video}
            muted
            playsInline
            preload="auto"
            src={url("/demos/two-goals.mp4")}
            aria-label="Recorded two-goal football sequence"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
            onError={() => setVideoError(true)}
            onTimeUpdate={(e) => {
              if (!("requestVideoFrameCallback" in HTMLVideoElement.prototype))
                setIndex(
                  Math.min(
                    data.frameCount - 1,
                    Math.floor(e.currentTarget.currentTime * data.fps),
                  ),
                );
            }}
          />
          <svg
            viewBox={"0 0 " + data.width + " " + data.height}
            aria-hidden="true"
          >
            {boxes &&
              frame.map((p) => (
                <rect
                  key={p.id}
                  x={p.x}
                  y={p.y}
                  width={p.w}
                  height={p.h}
                  fill="none"
                  stroke={p.id === track ? "#fff763" : "#a8f1df"}
                  strokeWidth={p.id === track ? 5 : 3}
                />
              ))}
            {trail && (
              <path d={path} fill="none" stroke="#fff763" strokeWidth="5" />
            )}
          </svg>
        </div>
        <div className="visionTransport">
          <button
            disabled={videoError}
            onClick={() => {
              const v = video.current;
              if (!v) return;
              if (playing) v.pause();
              else {
                if (v.ended) v.currentTime = 0;
                v.play().catch(() => setVideoError(true));
              }
            }}
          >
            {playing ? "Pause clip" : "Play clip"}
          </button>
          <input
            type="range"
            min="0"
            max={data.frameCount - 1}
            value={index}
            aria-label="Observation frame"
            onChange={(e) => seek(Number(e.target.value))}
          />
          <span>{(index / data.fps).toFixed(2)} s</span>
        </div>
        {videoError && (
          <p role="status">
            Video playback is unavailable. Scrub the recorded observations
            below.
          </p>
        )}
      </div>
      <div className="labPanel">
        <div className="eyebrow">PitchVision · recorded footage</div>
        <h3>Follow a detection</h3>
        <p>
          Each box is a saved person detection. The trail joins consecutive
          observations of the selected track at the bottom of its box.
        </p>
        <div className="labFields">
          <label>
            Inspect track
            <select value={track} onChange={(e) => setTrack(e.target.value)}>
              {data.tracks.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <label>
            <input
              type="checkbox"
              checked={boxes}
              onChange={(e) => setBoxes(e.target.checked)}
            />
            Boxes
          </label>
          <label>
            <input
              type="checkbox"
              checked={trail}
              onChange={(e) => setTrail(e.target.checked)}
            />
            Trail
          </label>
        </div>
        <p className="labReadout">
          Frame {index + 1} / {data.frameCount} · {frame.length} detections
          <br />
          {point
            ? "Selected track observed"
            : "Selected track absent in this frame"}
        </p>
        <a href={url("/credits/pitch-sources.txt")}>
          Footage by Maximilian Schönherr · data &amp; credits
        </a>
      </div>
    </div>
  );
}
