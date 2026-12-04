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
