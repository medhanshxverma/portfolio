import fs from "node:fs";
import path from "node:path";
export function notes() {
  const dir = path.join(process.cwd(), "content/notes");
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const parts = fs
        .readFileSync(path.join(dir, f), "utf8")
        .split(/^---\s*$/m);
      const fields = Object.fromEntries(
        parts[1]
          .trim()
          .split("\n")
          .map((line) => {
            const split = line.indexOf(":");
            return [
              line.slice(0, split),
              JSON.parse(line.slice(split + 1).trim()) as string,
            ];
          }),
      );
      return {
        title: fields.title,
        date: fields.date,
        url: fields.url,
        tag: fields.tag,
        summary: parts[2].trim(),
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}
