"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import HTMLFlipBook from "react-pageflip";
import type { SpreadIndex } from "./JournalExperience";
import { useAudio } from "@/hooks/useAudio";
import { TOTAL_SPREADS } from "@/data/aboutContent";
import NavBar from "./NavBar";
import { SpreadIntro } from "./spreads/SpreadIntro";
import { SpreadWork } from "./spreads/SpreadWork";
import { SpreadBeyond } from "./spreads/SpreadBeyond";

// Minimal typings over StPageFlip's controller / event (the lib types them
// as `any`); we only use this surface.
type FlipCorner = "top" | "bottom";
interface PageFlipController {
  flip: (page: number, corner?: FlipCorner) => void;
  flipNext: (corner?: FlipCorner) => void;
  flipPrev: (corner?: FlipCorner) => void;
  getCurrentPageIndex: () => number;
  getPageCount: () => number;
}
interface FlipBookRef {
  pageFlip: () => PageFlipController;
}
interface FlipEvent {
  data: number;
}

function pageToSpread(pageIndex: number): SpreadIndex {
  const spread = Math.floor(pageIndex / 2);
  const clamped = Math.max(0, Math.min(TOTAL_SPREADS - 1, spread));
  return clamped as SpreadIndex;
}

interface OpenBookProps {
  currentSpread: SpreadIndex;
  onSpreadChange: (spread: SpreadIndex) => void;
  onClose: () => void;
}

/**
 * The open journal: a react-pageflip book of 6 leaves (3 spreads) with the
 * bottom NavBar, page-curl, and keyboard nav.
 */
// Reserve room above (back/day-night corner controls) and below (the nav
// bar) so the book's own height never grows tall enough to overlap either,
// no matter the viewport height.
const RESERVED_VERTICAL_SPACE = 190;
const MIN_BOOK_HEIGHT = 420;
const MAX_BOOK_HEIGHT = 780;

export default function OpenBook({ currentSpread, onSpreadChange, onClose }: OpenBookProps) {
  const bookRef = useRef<FlipBookRef | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { playPageTurn } = useAudio();

  // Recomputed on resize so the book always fits between the fixed corner
  // controls and the bottom nav bar, however short the window is. Lazily
  // initialized from window.innerHeight (rather than defaulting to
  // MAX_BOOK_HEIGHT and correcting post-mount) because HTMLFlipBook with
  // size="stretch" only reads its height prop at mount to lock in an
  // internal aspect ratio — a later correction shrinks this wrapper but
  // leaves react-pageflip's page element sized off the stale ratio,
  // clipping content on short viewports (see the key prop below for the
  // resize-after-mount case).
  const [bookHeight, setBookHeight] = useState(() => {
    if (typeof window === "undefined") return MAX_BOOK_HEIGHT;
    const available = window.innerHeight - RESERVED_VERTICAL_SPACE;
    return Math.max(MIN_BOOK_HEIGHT, Math.min(MAX_BOOK_HEIGHT, available));
  });
  useLayoutEffect(() => {
    const computeHeight = () => {
      const available = window.innerHeight - RESERVED_VERTICAL_SPACE;
      setBookHeight(Math.max(MIN_BOOK_HEIGHT, Math.min(MAX_BOOK_HEIGHT, available)));
    };
    window.addEventListener("resize", computeHeight);
    return () => window.removeEventListener("resize", computeHeight);
  }, []);

  // Latest callbacks via refs so the stable onFlip closure (registered once
  // by the lib) always sees current handlers.
  const onSpreadChangeRef = useRef(onSpreadChange);
  const playPageTurnRef = useRef(playPageTurn);
  onSpreadChangeRef.current = onSpreadChange;
  playPageTurnRef.current = playPageTurn;

  // Stable page list: rebuilding it would re-init the flip book mid-turn.
  // The skin viewer is therefore always mounted while open (disposed on
  // unmount) rather than lazily on spread 1.
  const pages = useMemo(
    () => [...SpreadIntro(), ...SpreadWork(), ...SpreadBeyond()],
    []
  );

  const handleFlip = useCallback((event: FlipEvent) => {
    playPageTurnRef.current();
    onSpreadChangeRef.current(pageToSpread(event.data));
  }, []);

  const controller = (): PageFlipController | null =>
    bookRef.current?.pageFlip() ?? null;

  // Navigate by target page (spread * 2) so a single action advances exactly
  // one spread in both landscape (two-up) and portrait (single-page) modes.
  const goNext = useCallback(() => {
    if (currentSpread >= TOTAL_SPREADS - 1) return;
    controller()?.flip((currentSpread + 1) * 2);
  }, [currentSpread]);

  const goPrev = useCallback(() => {
    if (currentSpread <= 0) return;
    controller()?.flip((currentSpread - 1) * 2);
  }, [currentSpread]);

  // Move focus into the book on open.
  useEffect(() => {
    containerRef.current?.focus();
  }, []);

  // Keyboard: ←/→ flip a spread, Esc closes.
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      } else if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [goNext, goPrev, onClose]);

  return (
    <div
      className="pointer-events-none relative flex h-full w-full flex-col items-center justify-center"
      ref={containerRef}
      tabIndex={-1}
      role="region"
      aria-label="Journal"
      style={{ outline: "none" }}
    >
      <div
        className="pointer-events-auto"
        style={{
          width: "min(92vw, 1120px)",
          height: bookHeight,
          // Sits close under the top corner controls; the explicit height
          // above guarantees clearance from the nav bar below.
          margin: "0 auto 8px",
          position: "relative",
        }}
      >
        {/* Center spine seam between the two visible pages. */}
        <div className="journal-spine" aria-hidden="true" />

        <HTMLFlipBook
          // react-pageflip locks its internal aspect ratio at mount and
          // doesn't reactively re-read height afterward — remount fully
          // (rather than silently clipping) on a meaningful bookHeight
          // change, e.g. a window resize or tablet rotation mid-session.
          key={Math.round(bookHeight / 20)}
          ref={bookRef}
          className="journal-flipbook"
          style={{}}
          size="stretch"
          width={550}
          height={bookHeight}
          minWidth={320}
          maxWidth={700}
          minHeight={MIN_BOOK_HEIGHT}
          maxHeight={MAX_BOOK_HEIGHT}
          maxShadowOpacity={0.4}
          showCover={false}
          mobileScrollSupport={true}
          drawShadow={true}
          flippingTime={700}
          usePortrait={true}
          startPage={0}
          startZIndex={0}
          autoSize={true}
          clickEventForward={true}
          useMouseEvents={true}
          swipeDistance={30}
          showPageCorners={true}
          disableFlipByClick={false}
          onFlip={handleFlip}
        >
          {pages}
        </HTMLFlipBook>
      </div>

      <NavBar
        currentSpread={currentSpread}
        onPrev={goPrev}
        onNext={goNext}
        onClose={onClose}
      />
    </div>
  );
}
