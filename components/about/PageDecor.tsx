"use client";

interface PageDecorProps {
  /** Which bottom corner of the page to tuck the doodle into. */
  position: "bottom-left" | "bottom-right";
}

/**
 * Small pixel-art doodle — a flower growing up out of a grass cluster —
 * rooted just past a page's bottom corner, like a scrapbook flourish that
 * grew in from outside the frame. Purely decorative (aria-hidden).
 *
 * Grass stays upright and bleeds off the bottom edge, clipped by
 * `.journal-content`'s own `overflow: hidden` (see `.page-decor` in
 * globals.css) so it reads as rooted just outside the visible page. The
 * flower renders in front of the grass and higher up, so its stem stays
 * fully visible above the clipped edge instead of buried in the grass
 * silhouette, with its own tilt (independent of the grass) reading as it
 * leaning/facing to the right.
 *
 * Sits above the cream page but below body text: negative z-index within
 * `.journal-content`'s stacking context, so if a page's copy ever runs long
 * enough to reach the corner, the text wins and simply paints over it.
 */
export default function PageDecor({ position }: PageDecorProps) {
  return (
    <div className={`page-decor page-decor--${position}`} aria-hidden="true">
      {/* Grass first (behind, bleeds off the edge), flower second (in
          front, higher up) — so the stem reads on top of the grass instead
          of being swallowed by it. */}
      <img src="/about/decor/grass.png" alt="" className="page-decor-grass" draggable={false} />
      <img src="/about/decor/flower.png" alt="" className="page-decor-flower" draggable={false} />
    </div>
  );
}
