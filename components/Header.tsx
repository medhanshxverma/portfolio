"use client";
import { useEffect, useRef, useState, lazy, Suspense } from "react";
import { usePathname } from "next/navigation";
import { Search, Sun, Moon, Menu, X } from "lucide-react";
import { Brand } from "./Brand";
import { url, base } from "@/lib/site";
const Palette = lazy(() => import("./Palette"));
const nav = [
  ["Home", "/"],
  ["About", "/about/"],
  ["Work", "/projects/"],
  ["Notes", "/notes/"],
  ["Résumé", "/resume/"],
];
export function switchTheme() {
  const next =
    document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem("mv-theme", next);
  } catch {}
}
export function Header() {
  const path = usePathname() || "/";
  const [open, setOpen] = useState(false),
    [menu, setMenu] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (document.querySelector("dialog.palette[open]")) {
          setOpen(false);
          requestAnimationFrame(() => trigger.current?.focus());
        } else setOpen(true);
      }
      if (e.key === "Escape") setMenu(false);
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  return (
    <header className="mast">
      <div className="frame mastInner">
        <a className="brandLink" aria-label="Medhansh home" href={url("/")}>
          <Brand />
        </a>
        <nav
          className={menu ? "primaryNav expanded" : "primaryNav"}
          id="navigation"
          aria-label="Main navigation"
        >
          {nav.map(([label, href]) => {
            const clean = (
              path.startsWith(base) ? path.slice(base.length) : path
            ).replace(/\/$/, "");
            const active =
              href === "/projects/"
                ? /^\/(projects|research|experience)/.test(clean)
                : clean === href.replace(/\/$/, "");
            return (
              <a
                href={url(href)}
                aria-current={active ? "page" : undefined}
                key={href}
              >
                {label}
              </a>
            );
          })}
        </nav>
        <div className="topTools">
          <button
            ref={trigger}
            aria-label="Search portfolio"
            className="searchButton"
            onClick={() => setOpen(true)}
          >
            <Search size={16} />
            <kbd>⌘ K</kbd>
          </button>
          <i />
          <button
            className="iconButton"
            aria-label="Switch color theme"
            onClick={switchTheme}
          >
            <Moon className="lightIcon" />
            <Sun className="darkIcon" />
          </button>
          <button
            className="mobileNav iconButton"
            aria-label={menu ? "Close navigation" : "Open navigation"}
            aria-controls="navigation"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <Suspense fallback={null}>
          <Palette
            close={() => {
              setOpen(false);
              requestAnimationFrame(() => trigger.current?.focus());
            }}
          />
        </Suspense>
      )}
    </header>
  );
}
