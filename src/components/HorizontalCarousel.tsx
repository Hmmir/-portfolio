"use client";

import type { ReactNode } from "react";
import { useRef } from "react";

type DragState = {
  pointerDown: boolean;
  startX: number;
  scrollLeft: number;
  suppressClick: boolean;
  pointerId: number | null;
};

export default function HorizontalCarousel({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<DragState>({
    pointerDown: false,
    startX: 0,
    scrollLeft: 0,
    suppressClick: false,
    pointerId: null,
  });

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    const el = scrollerRef.current;
    if (!el) return;

    dragRef.current.pointerDown = true;
    dragRef.current.startX = event.clientX;
    dragRef.current.scrollLeft = el.scrollLeft;
    dragRef.current.suppressClick = false;
    dragRef.current.pointerId = event.pointerId;

    el.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const state = dragRef.current;
    if (!state.pointerDown) return;

    const el = scrollerRef.current;
    if (!el) return;

    const deltaX = event.clientX - state.startX;
    if (Math.abs(deltaX) > 6) state.suppressClick = true;
    if (!state.suppressClick) return;

    el.scrollLeft = state.scrollLeft - deltaX;
  };

  const endDrag = () => {
    const el = scrollerRef.current;
    const state = dragRef.current;
    state.pointerDown = false;

    if (!el) return;
    if (state.pointerId === null) return;
    if (!el.hasPointerCapture(state.pointerId)) return;
    el.releasePointerCapture(state.pointerId);
    state.pointerId = null;
  };

  const onClickCapture = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!dragRef.current.suppressClick) return;
    dragRef.current.suppressClick = false;
    event.preventDefault();
    event.stopPropagation();
  };

  return (
    <div className={`relative ${className ?? ""}`.trim()}>
      <div
        ref={scrollerRef}
        className="no-scrollbar flex gap-6 overflow-x-auto pb-4 -mx-6 px-6 snap-x snap-mandatory scroll-px-6 cursor-grab active:cursor-grabbing select-none"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
      >
        {children}
      </div>

      <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-background to-transparent" />
    </div>
  );
}
