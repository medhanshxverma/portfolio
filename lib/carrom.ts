export type Point = { x: number; y: number };
export const table = { width: 240, height: 160, rail: 11 };
export const pockets: Point[] = [
  { x: 15, y: 15 },
  { x: 225, y: 15 },
  { x: 15, y: 145 },
  { x: 225, y: 145 },
];
export const start: Point = { x: 120, y: 116 };

// Integrate at a fixed interval so a shot behaves the same at every refresh rate.
export function shoot(from: Point, target: Point) {
  const dx = target.x - from.x,
    dy = target.y - from.y;
  const distance = Math.hypot(dx, dy);
  const speed = Math.min(distance * 0.065, 6);
  let vx = distance ? (dx / distance) * speed : 0;
  let vy = distance ? (dy / distance) * speed : 0;
  let { x, y } = from;
  const path: Point[] = [{ x, y }];
  for (let step = 0; step < 900 && Math.hypot(vx, vy) > 0.07; step++) {
    x += vx;
    y += vy;
    path.push({ x, y });
    const pocket = pockets.find((p) => Math.hypot(x - p.x, y - p.y) < 9);
    if (pocket) return { path: [...path, pocket], pocketed: true };
    if (x < 16 || x > 224) {
      vx *= -0.85;
      x = Math.max(16, Math.min(224, x));
    }
    if (y < 16 || y > 144) {
      vy *= -0.85;
      y = Math.max(16, Math.min(144, y));
    }
    vx *= 0.982;
    vy *= 0.982;
  }
  return { path, pocketed: false };
}
