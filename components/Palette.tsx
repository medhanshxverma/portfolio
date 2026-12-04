"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Fuse from "fuse.js";
import { Search, CornerDownLeft, X } from "lucide-react";
import profile from "@/content/profile.json";
import { routes, url } from "@/lib/site";
import { switchTheme } from "./Header";
const rows = [
  {
    title: "The Playground",
    detail:
      "Vision detections, worker recovery and BFS, DFS or Dijkstra graph search",
    path: "/#playground",
  },
  { title: "Pocket carrom and pixel marquee", detail: "Play with the desk widgets", path: "/#desk" },
  ...routes.map((r) => ({
    title: r.title,
    detail: r.description,
    path: r.path,
  })),
  ...profile.skills.map((s) => ({
    title: s.name,
    detail: s.context,
    path: "/about/#skills",
  })),
  ...profile.experience.map((s) => ({
    title: s.organization,
    detail: s.role,
    path: "/experience/",
  })),
  ...profile.research.map((s) => ({
    title: s.name,
    detail: s.summary,
    path: "/research/",
  })),
  ...profile.awards.map((title) => ({
    title,
    detail: "Selected achievement",
    path: "/about/#achievements",
  })),
  ...profile.notes.map((n) => ({
    title: n.title,
    detail: "Cricket to Code · " + n.tag,
    path: n.url,
  })),
  { title: "Open GitHub", detail: "Public profile", path: profile.github },
  { title: "Download résumé", detail: "Public PDF", path: profile.resume },
  { title: "Switch theme", detail: "Light or dark", path: "theme" },
  {
    title: "Reset homepage layout",
    detail: "Restore the original card order",
    path: "reset",
  },
];
export default function Palette({ close }: { close: () => void }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState(""),
    [idx, setIdx] = useState(0);
  const fuse = useMemo(
    () => new Fuse(rows, { keys: ["title", "detail"], threshold: 0.36 }),
    [],
  );
  const found = q.trim() ? fuse.search(q).map((r) => r.item) : rows;
  useEffect(() => {
    dlg.current?.showModal();
    field.current?.focus();
  }, []);
  useEffect(() => {
    document
      .getElementById("result-" + idx)
      ?.scrollIntoView({ block: "nearest" });
  }, [idx]);
  function choose(path: string) {
    if (path === "reset") {
      localStorage.removeItem("mv-order");
      window.dispatchEvent(new Event("mv-reset"));
    } else if (path === "theme") {
      switchTheme();
    } else if (path === profile.resume) {
      const a = document.createElement("a");
      a.href = url(path);
      a.download = "medhansh-verma.pdf";
      a.click();
    } else {
      location.assign(url(path));
    }
    close();
  }
  return (
    <dialog
      ref={dlg}
      className="palette"
      aria-label="Search portfolio"
      onCancel={close}
      onClick={(e) => {
        if (e.target === dlg.current) close();
      }}
    >
      <div className="paletteBody">
        <div className="query">
          <Search />
          <input
            aria-label="Search projects, people and commands"
            ref={field}
            value={q}
            placeholder="Search the portfolio…"
            onChange={(e) => {
              setQ(e.target.value);
              setIdx(0);
            }}
            role="combobox"
            aria-controls="results"
            aria-expanded="true"
            aria-activedescendant={found[idx] ? "result-" + idx : undefined}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault();
                setIdx((i) =>
                  Math.max(
                    0,
                    Math.min(
                      found.length - 1,
                      i + (e.key === "ArrowDown" ? 1 : -1),
                    ),
                  ),
                );
              }
              if (e.key === "Enter" && found[idx]) choose(found[idx].path);
            }}
          />
          <button onClick={close} aria-label="Close search">
            <X size={18} />
          </button>
        </div>
        <div
          className="results"
          role="listbox"
          id="results"
          aria-label="Search results"
        >
          {found.map((r, i) => (
            <button
              key={r.title + i}
              role="option"
              aria-selected={i === idx}
              id={"result-" + i}
              onClick={() => choose(r.path)}
            >
              <span>
                <strong>{r.title}</strong>
                <small>{r.detail}</small>
              </span>
              <CornerDownLeft size={16} />
            </button>
          ))}
          {!found.length && (
            <p>No results for “{q}”. Try a project or skill.</p>
          )}
        </div>
      </div>
    </dialog>
  );
}
