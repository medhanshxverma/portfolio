"use client";
import { useState } from "react";
import { runRate } from "@/lib/site";
export function Calculator() {
  const [r, sr] = useState("32"),
    [b, sb] = useState("24");
  const rate = r.trim() && b.trim() ? runRate(Number(r), Number(b)) : null;
  return (
    <div className="calculator">
      <div className="controlRow">
        <label>
          Runs required
          <input
            type="number"
            min="0"
            step="1"
            value={r}
            onChange={(e) => sr(e.target.value)}
          />
        </label>
        <label>
          Legal balls left
          <input
            type="number"
            min="1"
            step="1"
            value={b}
            onChange={(e) => sb(e.target.value)}
          />
        </label>
      </div>
      <output aria-live="polite">
        {rate === null
          ? "Enter whole runs and at least one legal ball."
          : rate.toFixed(2) + " runs per six-ball over"}
      </output>
    </div>
  );
}
export function PrintButton() {
  return (
    <button className="button printAction" onClick={() => window.print()}>
      Print page
    </button>
  );
}
