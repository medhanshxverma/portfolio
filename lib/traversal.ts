export const stations = {
  A: [30, 91],
  B: [110, 35],
  C: [104, 157],
  D: [201, 124],
  E: [223, 36],
  F: [297, 164],
  G: [336, 73],
} as const;
export type Station = keyof typeof stations;
export type Method = "BFS" | "DFS" | "Dijkstra";
type Edge = readonly [Station, Station, number];
export const edges: readonly Edge[] = [
  ["A", "B", 2],
  ["A", "C", 2],
  ["B", "E", 2],
  ["B", "G", 9],
  ["C", "D", 1],
  ["D", "E", 2],
  ["D", "F", 1],
  ["E", "G", 4],
  ["F", "G", 2],
];
// Distinct frontier policies operate on the same undirected, positive-weight graph.
export function traverse(method: Method, start: Station, end: Station) {
  const frontier = [{ node: start, path: [start], cost: 0 }];
  const visited: Station[] = [];
  const seen = new Set<Station>();
  while (frontier.length) {
    if (method === "Dijkstra")
      frontier.sort((a, b) => a.cost - b.cost || a.node.localeCompare(b.node));
    const current = frontier.shift()!;
    if (seen.has(current.node)) continue;
    seen.add(current.node);
    visited.push(current.node);
    if (current.node === end)
      return { visited, path: current.path, cost: current.cost };
    const next = edges
      .filter(([a, b]) => a === current.node || b === current.node)
      .map(([a, b, w]) => {
        const node = a === current.node ? b : a;
        return { node, path: [...current.path, node], cost: current.cost + w };
      })
      .filter((n) => !seen.has(n.node))
      .sort((a, b) => a.node.localeCompare(b.node));
    if (method === "DFS") frontier.unshift(...next);
    else frontier.push(...next);
  }
  return { visited, path: [] as Station[], cost: Infinity };
}
