"use client";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  rectSortingStrategy,
  sortableKeyboardCoordinates,
  arrayMove,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";
import { type CardId } from "@/lib/site";
import { names, PersonalCard } from "./PersonalCards";
function Item({
  id,
  index,
  count,
  move,
}: {
  id: CardId;
  index: number;
  count: number;
  move: (to: number) => void;
}) {
  const {
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
    attributes,
    listeners,
  } = useSortable({ id });
  return (
    <article
      ref={setNodeRef}
      className={"tile arranging " + id}
      style={{
        transform: CSS.Transform.toString(transform),
        transition: transition,
        zIndex: isDragging ? 4 : undefined,
      }}
    >
      <PersonalCard id={id} />
      <button
        className="handle"
        ref={setActivatorNodeRef}
        {...attributes}
        {...listeners}
        aria-label={"Move " + names[id]}
      >
        <GripVertical />
      </button>
      <div className="moveButtons">
        <button
          disabled={index === 0}
          onClick={() => move(index - 1)}
          aria-label={"Move " + names[id] + " earlier"}
        >
          Earlier
        </button>
        <button
          disabled={index === count - 1}
          onClick={() => move(index + 1)}
          aria-label={"Move " + names[id] + " later"}
        >
          Later
        </button>
      </div>
    </article>
  );
}
export default function SortableGrid({
  ids,
  change,
}: {
  ids: CardId[];
  change: (v: CardId[]) => void;
}) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );
  return (
    <DndContext
      collisionDetection={closestCenter}
      sensors={sensors}
      onDragEnd={({ active, over }) => {
        if (over && active.id !== over.id)
          change(
            arrayMove(
              ids,
              ids.indexOf(active.id as CardId),
              ids.indexOf(over.id as CardId),
            ),
          );
      }}
    >
      <SortableContext items={ids} strategy={rectSortingStrategy}>
        <div className="tileGrid">
          {ids.map((id, index) => (
            <Item
              key={id}
              id={id}
              index={index}
              count={ids.length}
              move={(to) => change(arrayMove(ids, index, to))}
            />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}
