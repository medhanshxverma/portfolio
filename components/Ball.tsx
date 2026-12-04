"use client";
import { useEffect, useRef, useState } from "react";
// Orthographic ray/sphere intersection. Leather longitude controls the raised seam and stitches.
function paint(canvas: HTMLCanvasElement, angle: number, tilt: number) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const n = 196,
    r = n * 0.47;
  canvas.width = n;
  canvas.height = n;
  const img = ctx.createImageData(n, n);
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const nx = (x - n / 2) / r,
        ny = (y - n / 2) / r,
        rr = nx * nx + ny * ny;
      if (rr >= 1) continue;
      const nz = Math.sqrt(1 - rr),
        ax = nx * Math.cos(tilt) + ny * Math.sin(tilt),
        ay = ny * Math.cos(tilt) - nx * Math.sin(tilt);
      const lon = Math.atan2(ax, nz) + angle,
        lat = Math.asin(ay),
        seam = Math.sin(lon) * Math.cos(lat),
        dist = Math.abs(seam);
      const leather =
        Math.sin(180 * lon + 43 * Math.sin(31 * lat)) *
        Math.sin(156 * lat + 8 * Math.cos(13 * lon)) *
        0.045;
      const diffuse = Math.max(0, -0.5 * nx - 0.67 * ny + 0.55 * nz),
        shine = Math.pow(Math.max(0, -0.3 * nx - 0.42 * ny + 0.854 * nz), 15);
      const light = 0.46 + 0.62 * diffuse + 0.18 * shine + leather;
      const stitch =
        dist < 0.136 &&
        Math.abs(Math.sin((dist + 0.006) * 80)) < 0.42 &&
        Math.cos(lat * 100 + seam * 16) > 0.02;
      const base = stitch
        ? [226, 194, 148]
        : dist < 0.016
          ? [61, 27, 23]
          : seam > 0
            ? [161, 55, 42]
            : [135, 42, 32];
      const at = (y * n + x) * 4;
      for (let c = 0; c < 3; c++)
        img.data[at + c] = base[c] * light + shine * 16;
      img.data[at + 3] = Math.min(255, (1 - Math.sqrt(rr)) * r * 255);
    }
  ctx.putImageData(img, 0, 0);
}
export function Ball() {
  const ref = useRef<HTMLCanvasElement>(null),
    drag = useRef<{ x: number; y: number } | null>(null);
  const [rot, setRot] = useState([0.18, -0.38]),
    [ready, setReady] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setReady(true);
        obs.disconnect();
      }
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  useEffect(() => {
    if (ready && ref.current) paint(ref.current, rot[0], rot[1]);
  }, [ready, rot]);
  return (
    <button
      className="ball"
      aria-label="Rotate cricket ball. Drag, use arrow keys, or press Enter."
      onKeyDown={(e) => {
        if (e.key.startsWith("Arrow")) {
          e.preventDefault();
          setRot(([a, t]) => [
            a +
              (e.key === "ArrowLeft" ? -0.2 : e.key === "ArrowRight" ? 0.2 : 0),
            t + (e.key === "ArrowDown" ? 0.2 : e.key === "ArrowUp" ? -0.2 : 0),
          ]);
        }
      }}
      onClick={(e) => {
        if (e.detail === 0) setRot(([a, t]) => [a + 0.3, t]);
      }}
      onPointerDown={(e) => {
        drag.current = { x: e.clientX, y: e.clientY };
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        const d = drag.current;
        if (!d) return;
        const dx = e.clientX - d.x,
          dy = e.clientY - d.y;
        drag.current = { x: e.clientX, y: e.clientY };
        setRot(([a, t]) => [a + dx * 0.017, t + dy * 0.012]);
      }}
      onPointerUp={() => (drag.current = null)}
      onPointerCancel={() => (drag.current = null)}
    >
      <canvas ref={ref} width="196" height="196">
        A red leather cricket ball with a stitched seam.
      </canvas>
    </button>
  );
}
