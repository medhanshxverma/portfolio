"use client";
import { useState } from "react";
import {
  stations,
  edges,
  traverse,
  type Station,
  type Method,
} from "@/lib/traversal";
const ids = Object.keys(stations) as Station[];
const methods: Method[] = ["BFS", "DFS", "Dijkstra"];
const explanations = {
  BFS: "BFS expands one hop at a time and finds a route with the fewest edges.",
  DFS: "DFS follows a branch until it reaches the goal or has to backtrack.",
  Dijkstra:
    "Dijkstra visits the lowest-cost frontier node first and minimizes total edge cost.",
};
export default function Algorithms() {
  const [start, setStart] = useState<Station>("A"),
    [end, setEnd] = useState<Station>("G"),
    [method, setMethod] = useState<Method>("BFS"),
    [steps, setSteps] = useState(0);
  const result = traverse(method, start, end),
    seen = result.visited.slice(0, steps),
    complete = steps >= result.visited.length;
  const route = complete ? result.path : [];
  function changeMethod(m: Method) {
    setMethod(m);
    setSteps(0);
  }
  return (
    <div className="labContent">
      <div className="labVisual graph">
        <svg
          viewBox="0 0 370 200"
          role="img"
          aria-label={
            "Weighted graph. Visited " + (seen.join(", ") || "none") + "."
          }
        >
          {edges.map(([a, b, w]) => {
            const [x, y] = stations[a],
              [xx, yy] = stations[b],
              i = route.indexOf(a);
            const used = i >= 0 && (route[i + 1] === b || route[i - 1] === b);
            return (
              <g key={a + b} className={used ? "onPath" : ""}>
                <line x1={x} x2={xx} y1={y} y2={yy} />
                <text x={(x + xx) / 2} y={(y + yy) / 2 + 3}>
                  {w}
                </text>
              </g>
            );
          })}
          {ids.map((id) => (
            <g
              key={id}
              transform={"translate(" + stations[id].join(" ") + ")"}
              className={
                "graphNode " +
                (seen.includes(id) ? "visited " : "") +
                (route.includes(id) ? "onPath" : "")
              }
            >
              <circle r="13" />
              <text y="4">{id}</text>
            </g>
          ))}
        </svg>
        <p>Edge labels show traversal cost.</p>
      </div>
      <div className="labPanel">
        <h3>One graph, three searches</h3>
        <p>{explanations[method]}</p>
        <div className="labFields">
          {(["Start", "Goal"] as const).map((label) => (
            <label key={label}>
              {label}
              <select
                aria-label={label}
                value={label === "Start" ? start : end}
                onChange={(e) => {
                  (label === "Start" ? setStart : setEnd)(
                    e.target.value as Station,
                  );
                  setSteps(0);
                }}
              >
                {ids.map((id) => (
                  <option key={id}>{id}</option>
                ))}
              </select>
            </label>
          ))}
          <label>
            Algorithm
            <select
              aria-label="Algorithm"
              value={method}
              onChange={(e) => changeMethod(e.target.value as Method)}
            >
              {methods.map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="labActions">
          <button disabled={complete} onClick={() => setSteps(steps + 1)}>
            Step search
          </button>
          <button
            onClick={() => setSteps(complete ? 0 : result.visited.length)}
          >
            {complete ? "Reset search" : "Finish search"}
          </button>
        </div>
        <p aria-live="polite" className="labReadout">
          Visited {seen.join(" → ") || "—"}
          <br />
          Path {complete ? route.join(" → ") + " · cost " + result.cost : "—"}
        </p>
        <details>
          <summary>Compare all three routes</summary>
          <ul>
            {methods.map((m) => {
              const r = traverse(m, start, end);
              return (
                <li key={m}>
                  <strong>{m}</strong> · {r.path.join(" → ")} · cost {r.cost}
                </li>
              );
            })}
          </ul>
        </details>
      </div>
    </div>
  );
}
