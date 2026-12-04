import http from "node:http";
import { createReadStream, existsSync, statSync } from "node:fs";
import { resolve, extname, sep } from "node:path";
const root = resolve("out"),
  base = process.env.NEXT_PUBLIC_BASE_PATH || "",
  port = Number(process.env.PORT || 4173);
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".pdf": "application/pdf",
  ".mp4": "video/mp4",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
};
http
  .createServer((req, res) => {
    try {
      const name = decodeURIComponent(
        new URL(req.url, "http://localhost").pathname,
      );
      if (base && name !== base && !name.startsWith(base + "/")) {
        res.writeHead(404).end();
        return;
      }
      let file = resolve(root, "." + (name.slice(base.length) || "/"));
      if (file !== root && !file.startsWith(root + sep)) {
        res.writeHead(403).end();
        return;
      }
      if (existsSync(file) && statSync(file).isDirectory())
        file = resolve(file, "index.html");
      const found = existsSync(file) && statSync(file).isFile();
      if (!found) file = resolve(root, "404.html");
      if (!existsSync(file)) {
        res.writeHead(404).end();
        return;
      }
      const size = statSync(file).size;
      const headers = {
        "Content-Type": mime[extname(file)] || "application/octet-stream",
        "Content-Length": size,
        "Accept-Ranges": "bytes",
      };
      let range;
      if (found && req.headers.range) {
        const match = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
        const from = match?.[1],
          to = match?.[2];
        const start = from ? Number(from) : Math.max(0, size - Number(to));
        const end = from && to ? Math.min(size - 1, Number(to)) : size - 1;
        if (
          (!from && !to) ||
          !Number.isSafeInteger(start) ||
          !Number.isSafeInteger(end) ||
          start > end ||
          start >= size
        ) {
          res.writeHead(416, { "Content-Range": "bytes */" + size }).end();
          return;
        }
        range = { start, end };
        headers["Content-Range"] = "bytes " + start + "-" + end + "/" + size;
        headers["Content-Length"] = end - start + 1;
      }
      res.writeHead(found ? (range ? 206 : 200) : 404, headers);
      if (req.method === "HEAD") {
        res.end();
        return;
      }
      createReadStream(file, range).pipe(res);
    } catch {
      res.writeHead(400).end();
    }
  })
  .listen(port, "127.0.0.1", () =>
    console.log("Preview listening at http://127.0.0.1:" + port + base + "/"),
  );
