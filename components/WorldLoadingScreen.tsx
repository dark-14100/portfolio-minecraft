"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The "Creating World" screen shown once, on the initial site load only.
 *
 * It lives in the root layout, which the App Router keeps mounted across
 * client-side route changes — so it plays exactly once on a fresh page load
 * and never again on internal navigation, with no session flag needed.
 *
 * The progress square is a canvas with two states: a light-gray "not yet
 * rendered" field and solid-white rendered chunks. Chunks stream in as a
 * randomized flood-fill grown outward from the bottom-left cell in small
 * stepped batches (with brief pauses), so the region's outer edge looks
 * jagged/organic while its interior fills solid. The frontier is traced with
 * bright green hugging the loaded (inner) side and blue just outside it; the
 * grid's own perimeter is green-only, so a completed square ends framed in
 * clean green.
 */

const GRID = 12; // cells per side
const CELL = 24; // logical px per cell
const LINE = 2; // outline thickness (logical px)
const SIZE = GRID * CELL;

const PRO_TIP = "Pro Tip: Slash commands are enabled. Try pressing /";

// Two states only, like the reference: a light-gray "not yet rendered" field
// and solid-white rendered chunks. No black, no speckle — the gray is the
// panel the white region grows across, not a texture inside it.
const COLOR_FIELD = "#b7b7b7"; // not-yet-loaded panel (light gray)
const COLOR_LOADED = "#f0f0f0"; // rendered chunk (white)
const COLOR_GREEN = "#5dff4f"; // bright green, hugs the loaded edge (inner)
const COLOR_BLUE = "#2f49c0"; // blue, sits just outside the green (outer)

type Stage = "loading" | "fading" | "gone";

/**
 * Build the order cells load in: a randomized flood-fill ("invasion
 * percolation") from the bottom-left cell. Repeatedly pull a random cell off
 * the frontier and enqueue its unvisited neighbors, which grows an irregular
 * blob rather than a tidy radial/linear front. Returns `rank[idx]` = the load
 * order of each cell (0 = first).
 */
function buildLoadOrder(): number[] {
  const total = GRID * GRID;
  const rank = new Array<number>(total).fill(-1);
  const inFrontier = new Array<boolean>(total).fill(false);

  const startCol = 0;
  const startRow = GRID - 1; // bottom-left
  const start = startRow * GRID + startCol;

  const frontier: number[] = [start];
  inFrontier[start] = true;

  let next = 0;
  while (frontier.length > 0) {
    const pick = Math.floor(Math.random() * frontier.length);
    const idx = frontier[pick];
    // swap-remove for O(1) removal
    frontier[pick] = frontier[frontier.length - 1];
    frontier.pop();

    rank[idx] = next++;

    const col = idx % GRID;
    const row = Math.floor(idx / GRID);
    const neighbors = [
      col > 0 ? idx - 1 : -1,
      col < GRID - 1 ? idx + 1 : -1,
      row > 0 ? idx - GRID : -1,
      row < GRID - 1 ? idx + GRID : -1,
    ];
    for (const nb of neighbors) {
      if (nb >= 0 && rank[nb] === -1 && !inFrontier[nb]) {
        inFrontier[nb] = true;
        frontier.push(nb);
      }
    }
  }

  return rank;
}

export default function WorldLoadingScreen() {
  const [stage, setStage] = useState<Stage>("loading");

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const percentRef = useRef<HTMLDivElement>(null);

  // Self-contained effect with NO reactive dependencies. It must be fully
  // idempotent across mounts: React 18 StrictMode (dev) mounts, cleans up,
  // then mounts again — so every setup here is torn down in the returned
  // cleanup and freshly re-established on the next mount. (An earlier "only
  // run once" ref guard defeated this: StrictMode's cleanup cancelled the
  // first run's timers/rAF, then the second run hit the guard and scheduled
  // nothing, freezing the loader at 0% forever.) A hard safety timeout also
  // guarantees the overlay always tears down even if the rAF is throttled or
  // the canvas fails to initialize.
  useEffect(() => {
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const fadeMs = reducedMotion ? 0 : 400;
    // Beat where the fully-loaded world "settles" before we reveal the site,
    // like the real Creating-World screen pausing at 100%.
    const settleMs = reducedMotion ? 0 : 550;

    const timers: number[] = [];

    // Absolute worst-case escape hatch: whatever happens with the stepped
    // fill (throttled timers, a canvas failure, anything), force the overlay
    // away so the user is never trapped on the loading screen.
    timers.push(window.setTimeout(() => setStage("gone"), 6000));

    const finish = () => {
      setStage("fading");
      timers.push(window.setTimeout(() => setStage("gone"), fadeMs));
    };

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d") ?? null;

    // If the canvas isn't available for any reason, still honor a minimum
    // display and then reveal the site — never hang.
    if (!canvas || !ctx) {
      timers.push(window.setTimeout(finish, reducedMotion ? 300 : 1600));
      return () => {
        for (const t of timers) clearTimeout(t);
      };
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    canvas.width = SIZE * dpr;
    canvas.height = SIZE * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const rank = buildLoadOrder();
    const total = GRID * GRID;

    const isLoaded = (col: number, row: number, loadedCount: number) =>
      rank[row * GRID + col] < loadedCount;

    // A cell reads as "rendered" if it's loaded OR it's a gap fully enclosed
    // by loaded cells. This keeps the OUTER edge of the region jagged/organic
    // while filling in single-cell interior holes, so the loaded area is solid
    // white with one clean frame — no speckled gray or floating outline boxes
    // inside it (the discrepancy vs. the reference).
    const rendered = (col: number, row: number, loadedCount: number) => {
      if (col < 0 || col >= GRID || row < 0 || row >= GRID) return false;
      if (isLoaded(col, row, loadedCount)) return true;
      if (col > 0 && !isLoaded(col - 1, row, loadedCount)) return false;
      if (col < GRID - 1 && !isLoaded(col + 1, row, loadedCount)) return false;
      if (row > 0 && !isLoaded(col, row - 1, loadedCount)) return false;
      if (row < GRID - 1 && !isLoaded(col, row + 1, loadedCount)) return false;
      return true; // enclosed on all in-grid sides -> fill it
    };

    const draw = (loadedCount: number) => {
      // Fill: solid white where rendered, light-gray field everywhere else.
      for (let row = 0; row < GRID; row++) {
        for (let col = 0; col < GRID; col++) {
          ctx.fillStyle = rendered(col, row, loadedCount)
            ? COLOR_LOADED
            : COLOR_FIELD;
          ctx.fillRect(col * CELL, row * CELL, CELL, CELL);
        }
      }

      // Frontier outline: bright green hugs the loaded (inner) side of each
      // boundary edge, blue sits on the not-yet-loaded (outer) side; the grid's
      // own perimeter is green-only, so a completed square ends framed in clean
      // green. Blue is drawn first so green lands crisply on top at any corner.
      type Rect = [number, number, number, number];
      const greenRects: Rect[] = [];
      const blueRects: Rect[] = [];

      const edge = (
        nbCol: number,
        nbRow: number,
        loadedSide: Rect,
        neighborSide: Rect,
        perimeter: Rect
      ) => {
        const inGrid =
          nbCol >= 0 && nbCol < GRID && nbRow >= 0 && nbRow < GRID;
        if (inGrid && rendered(nbCol, nbRow, loadedCount)) return; // interior
        if (inGrid) {
          greenRects.push(loadedSide);
          blueRects.push(neighborSide);
        } else {
          greenRects.push(perimeter); // clean green along the square's edge
        }
      };

      for (let row = 0; row < GRID; row++) {
        for (let col = 0; col < GRID; col++) {
          if (!rendered(col, row, loadedCount)) continue;
          const x0 = col * CELL;
          const y0 = row * CELL;
          const x1 = x0 + CELL;
          const y1 = y0 + CELL;
          // left
          edge(col - 1, row,
            [x0, y0, LINE, CELL], [x0 - LINE, y0, LINE, CELL], [x0, y0, LINE, CELL]);
          // right
          edge(col + 1, row,
            [x1 - LINE, y0, LINE, CELL], [x1, y0, LINE, CELL], [x1 - LINE, y0, LINE, CELL]);
          // top
          edge(col, row - 1,
            [x0, y0, CELL, LINE], [x0, y0 - LINE, CELL, LINE], [x0, y0, CELL, LINE]);
          // bottom
          edge(col, row + 1,
            [x0, y1 - LINE, CELL, LINE], [x0, y1, CELL, LINE], [x0, y1 - LINE, CELL, LINE]);
        }
      }

      ctx.fillStyle = COLOR_BLUE;
      for (const [x, y, w, h] of blueRects) ctx.fillRect(x, y, w, h);
      ctx.fillStyle = COLOR_GREEN;
      for (const [x, y, w, h] of greenRects) ctx.fillRect(x, y, w, h);
    };

    const setPercent = (loaded: number) => {
      if (percentRef.current) {
        percentRef.current.textContent = `${Math.round((loaded / total) * 100)}%`;
      }
    };

    // Stepped "chunk" loading: reveal the flood-fill in small discrete
    // batches with a brief pause between each, like chunks streaming in on a
    // real Creating-World screen — not a smooth continuous wipe.
    if (reducedMotion) {
      draw(total);
      setPercent(total);
      finish();
    } else {
      draw(0);
      let loaded = 0;
      const step = () => {
        loaded = Math.min(total, loaded + 3 + Math.floor(Math.random() * 7));
        draw(loaded);
        setPercent(loaded);
        if (loaded < total) {
          timers.push(window.setTimeout(step, 45 + Math.random() * 55));
        } else {
          // Loaded — hold on the finished world a beat, then reveal the site.
          timers.push(window.setTimeout(finish, settleMs));
        }
      };
      timers.push(window.setTimeout(step, 60));
    }

    return () => {
      for (const t of timers) clearTimeout(t);
    };
  }, []);

  if (stage === "gone") return null;

  return (
    <div
      className={`world-loader${stage === "fading" ? " world-loader--fading" : ""}`}
      aria-hidden="true"
    >
      <div ref={percentRef} className="world-loader-percent">
        0%
      </div>

      <div className="world-loader-grid-frame">
        <canvas
          ref={canvasRef}
          className="world-loader-grid"
          style={{ aspectRatio: "1 / 1" }}
        />
      </div>

      <p className="world-loader-tip">{PRO_TIP}</p>
    </div>
  );
}
