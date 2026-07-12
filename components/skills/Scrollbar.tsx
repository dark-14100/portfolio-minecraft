"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface ScrollbarProps {
  /** The scrollable element this bar controls and reflects. */
  targetRef: React.RefObject<HTMLElement>;
}

/** Fixed pixel height of the draggable thumbtack — it never grows/shrinks
 *  with content, only its position changes, so the rail behind it reads as
 *  a static backdrop rather than a resizing slab. */
const THUMB_PX = 32;

/**
 * A custom, always-visible vertical scrollbar: a static grey rail (drawn in
 * CSS, see .skills-scrollbar-rail) with a small fixed-size striped
 * "thumbtack" that slides along it to reflect scroll position. Drives the
 * real target element's `scrollTop` directly — drag the thumbtack, or click
 * the track to page up/down, same as vanilla.
 */
export default function Scrollbar({ targetRef }: ScrollbarProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [topPx, setTopPx] = useState(0);
  const [draggable, setDraggable] = useState(false);
  const dragState = useRef<{ startY: number; startScrollTop: number } | null>(null);

  const recompute = useCallback(() => {
    const el = targetRef.current;
    const track = trackRef.current;
    if (!el || !track) return;
    const { scrollTop, scrollHeight, clientHeight } = el;
    const canScroll = scrollHeight > clientHeight + 1;
    setDraggable(canScroll);
    const trackHeight = track.getBoundingClientRect().height;
    const maxTopPx = Math.max(trackHeight - THUMB_PX, 0);
    const nextTopPx = canScroll ? (scrollTop / (scrollHeight - clientHeight)) * maxTopPx : 0;
    setTopPx(nextTopPx);
  }, [targetRef]);

  useEffect(() => {
    const el = targetRef.current;
    if (!el) return;
    recompute();
    el.addEventListener("scroll", recompute);
    const ro = new ResizeObserver(recompute);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", recompute);
      ro.disconnect();
    };
  }, [targetRef, recompute]);

  const scrollByRatio = (ratio: number) => {
    const el = targetRef.current;
    if (!el) return;
    el.scrollTop += ratio * el.clientHeight;
  };

  const handleThumbPointerDown = (e: React.PointerEvent) => {
    const el = targetRef.current;
    if (!el) return;
    e.preventDefault();
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    dragState.current = { startY: e.clientY, startScrollTop: el.scrollTop };
  };

  const handleThumbPointerMove = (e: React.PointerEvent) => {
    const el = targetRef.current;
    const drag = dragState.current;
    const track = trackRef.current;
    if (!el || !drag || !track) return;
    const maxTopPx = Math.max(track.getBoundingClientRect().height - THUMB_PX, 0);
    const scrollable = el.scrollHeight - el.clientHeight;
    if (scrollable <= 0 || maxTopPx <= 0) return;
    const deltaY = e.clientY - drag.startY;
    const deltaScroll = (deltaY / maxTopPx) * scrollable;
    el.scrollTop = Math.max(0, Math.min(scrollable, drag.startScrollTop + deltaScroll));
  };

  const handleThumbPointerUp = () => {
    dragState.current = null;
  };

  const handleTrackClick = (e: React.MouseEvent) => {
    if (e.target !== trackRef.current) return;
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const clickY = e.clientY - rect.top;
    scrollByRatio(clickY < topPx ? -0.9 : 0.9);
  };

  return (
    <div
      ref={trackRef}
      className="skills-scrollbar-track"
      onClick={handleTrackClick}
      role="presentation"
    >
      <div className="skills-scrollbar-rail" aria-hidden="true" />
      <div
        className="skills-scrollbar-thumb"
        style={{ top: `${topPx}px` }}
        onPointerDown={draggable ? handleThumbPointerDown : undefined}
        onPointerMove={draggable ? handleThumbPointerMove : undefined}
        onPointerUp={handleThumbPointerUp}
        onPointerCancel={handleThumbPointerUp}
        role="scrollbar"
        aria-controls="skills-grid-scrollable"
        aria-orientation="vertical"
        aria-valuenow={Math.round(topPx)}
      />
    </div>
  );
}
