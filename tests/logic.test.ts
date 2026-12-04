import test from "node:test";
import assert from "node:assert/strict";
import { cardIds, readOrder, localTime, runRate } from "../lib/site";
import data from "../public/demos/pitch.json";
import replay from "../public/demos/fault.json";
import profile from "../content/profile.json";
import { notes } from "../lib/notes";
test("saved order accepts only complete permutations", () => {
  const rev = [...cardIds].reverse();
  assert.deepEqual(readOrder(JSON.stringify(rev)), rev);
  for (const raw of [
    null,
    "{",
    "[]",
    '["awards","awards"]',
    JSON.stringify([...cardIds, cardIds[0]]),
  ])
    assert.deepEqual(readOrder(raw), [...cardIds]);
});
test("Charlottesville uses seasonal Eastern time", () => {
  assert.equal(
    localTime(new Date("2026-06-01T12:00:00Z")).label,
    "8:00 AM EDT",
  );
  assert.equal(
    localTime(new Date("2026-12-01T12:00:00Z")).label,
    "7:00 AM EST",
  );
  assert.equal(localTime(new Date("2026-06-01T04:00:00Z")).night, true);
});
test("rate uses six legal balls per over", () => {
  assert.equal(runRate(32, 24), 8);
  assert.equal(runRate(20, 10), 12);
  assert.equal(runRate(0, 6), 0);
  for (const [r, b] of [
    [0, 0],
    [-1, 5],
    [1, 2.4],
    [NaN, 6],
  ])
    assert.equal(runRate(r, b), null);
});
test("observations preserve recorded frame and coordinate constraints", () => {
  assert.equal(data.frames.length / data.fps, 14);
  assert.equal(data.frames.flat().length, 600);
  assert.equal(data.tracks.length, 35);
  for (const f of data.frames) {
    assert.equal(new Set(f.map((p) => p.id)).size, f.length);
    for (const p of f)
      assert.ok(
        p.x >= 0 &&
          p.x <= 1 &&
          p.y >= 0 &&
          p.y <= 1 &&
          data.tracks.includes(p.id),
      );
  }
});
test("replay preserves event ordering and fence outcome", () => {
  assert.deepEqual(
    replay.events.map((e) => e.id),
    [3, 5, 6, 7, 8, 10],
  );
  assert.deepEqual(
    replay.events.map((e) => e.generation),
    [1, 1, 1, 2, 2, 1],
  );
  assert.equal(replay.events.at(-1)?.kind, "rejected");
  assert.ok(
    replay.events.every(
      (e, i) => i === 0 || e.elapsedMs > replay.events[i - 1].elapsedMs,
    ),
  );
});
test("published Markdown and palette index agree", () => {
  assert.deepEqual(notes(), profile.notes);
});

import {
  edges,
  stations,
  traverse,
  type Station,
  type Method,
} from "../lib/traversal";
import vision from "../public/demos/vision-boxes.json";
test("different graph searches compute different routes from the same graph", () => {
  assert.deepEqual(traverse("BFS", "A", "G").path, ["A", "B", "G"]);
  assert.deepEqual(traverse("DFS", "A", "G").path, [
    "A",
    "B",
    "E",
    "D",
    "F",
    "G",
  ]);
  assert.deepEqual(traverse("Dijkstra", "A", "G").path, [
    "A",
    "C",
    "D",
    "F",
    "G",
  ]);
  assert.equal(traverse("Dijkstra", "A", "G").cost, 6);
});
test("all endpoint pairs give continuous routes, correct costs and unique visits", () => {
  const ids = Object.keys(stations) as Station[];
  for (const start of ids)
    for (const end of ids) {
      const paths = (["BFS", "DFS", "Dijkstra"] as Method[]).map((m) =>
        traverse(m, start, end),
      );
      for (const r of paths) {
        assert.equal(r.path[0], start);
        assert.equal(r.path.at(-1), end);
        assert.equal(r.visited.at(-1), end);
        assert.equal(new Set(r.visited).size, r.visited.length);
        let sum = 0;
        for (let i = 1; i < r.path.length; i++) {
          const a = r.path[i - 1],
            b = r.path[i];
          const edge = edges.find(
            ([l, r]) => (l === a && r === b) || (l === b && r === a),
          );
          assert.ok(edge);
          sum += edge[2];
        }
        assert.equal(sum, r.cost);
      }
      assert.ok(paths[0].path.length <= paths[2].path.length);
      assert.ok(
        paths[2].cost <= paths[0].cost && paths[2].cost <= paths[1].cost,
      );
    }
});
test("image-space observations align with the encoded clip and their source clock", () => {
  assert.equal(
    vision.width / vision.height,
    vision.videoWidth / vision.videoHeight,
  );
  assert.equal(vision.frames.length, 112);
  assert.equal(vision.frameCount / vision.fps, 14);
  const boxes = vision.frames.flat();
  assert.equal(boxes.length, 686);
  assert.equal(new Set(boxes.map((b) => b.id)).size, 38);
  for (const box of boxes) {
    assert.ok(
      box.w > 0 &&
        box.h > 0 &&
        box.x >= 0 &&
        box.y >= 0 &&
        box.x + box.w <= vision.width + 0.01 &&
        box.y + box.h <= vision.height + 0.01,
    );
  }
});

test("saved seven-card layouts gain both toys without losing order", () => {
  const saved = [
    "writing",
    "journey",
    "community",
    "cricket",
    "research",
    "awards",
    "ridge",
  ];
  assert.deepEqual(readOrder(JSON.stringify(saved)), [
    ...saved,
    "carrom",
    "marquee",
  ]);
});
