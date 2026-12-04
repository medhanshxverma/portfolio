"use client";
import { lazy, Suspense, useEffect, useState } from "react";
import { SlidersHorizontal, RotateCcw, Check } from "lucide-react";
import { cardIds, type CardId, readOrder } from "@/lib/site";
import { PersonalCard, categories } from "./PersonalCards";
const Sortable = lazy(() => import("./SortableGrid"));
export default function Desk() {
  const [order, setOrder] = useState<CardId[]>([...cardIds]),
    [filter, setFilter] = useState("All"),
    [edit, setEdit] = useState(false);
  useEffect(() => {
    const restore = () => setOrder(readOrder(localStorage.getItem("mv-order")));
    const timer = setTimeout(restore, 0);
    window.addEventListener("mv-reset", restore);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("mv-reset", restore);
    };
  }, []);
  function change(ids: CardId[]) {
    setOrder(ids);
    localStorage.setItem("mv-order", JSON.stringify(ids));
  }
  const tiles = (
    <div className="tileGrid">
      {order
        .filter((id) => filter === "All" || categories[id] === filter)
        .map((id) => (
          <article key={id} className={"tile " + id}>
            <PersonalCard id={id} />
          </article>
        ))}
    </div>
  );
  return (
    <section className="desk" id="desk">
      <div className="sectionTools">
        <h2>
          Beyond the projects<span>.</span>
        </h2>
        <div className="filters" aria-label="Card filters">
          {["All", "Work", "Personal", "Writing", "Play"].map((f) => (
            <button
              key={f}
              aria-pressed={filter === f}
              onClick={() => {
                setEdit(false);
                setFilter(f);
              }}
            >
              {f}
            </button>
          ))}
        </div>
        <button
          className="arrange"
          aria-pressed={edit}
          onClick={() => {
            setFilter("All");
            setEdit(!edit);
          }}
        >
          {edit ? <Check /> : <SlidersHorizontal />}
          <span>{edit ? "Done" : "Arrange"}</span>
        </button>
      </div>
      {edit && (
        <div className="arrangeHelp">
          Drag a handle, or focus it and press Space, an arrow key, then Space.
          <button onClick={() => change([...cardIds])}>
            <RotateCcw size={14} /> Reset
          </button>
        </div>
      )}
      {edit ? (
        <Suspense fallback={tiles}>
          <Sortable ids={order} change={change} />
        </Suspense>
      ) : (
        tiles
      )}
    </section>
  );
}
