'use client';

import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';

interface ScaleToFitProps {
  /** Natural (Figma) pixel width/height this page's content was designed at. */
  width: number;
  height: number;
  children: ReactNode;
}

/**
 * Renders `children` at a fixed natural pixel size, then uniformly scales
 * that whole block down (via CSS `transform: scale`, measured through
 * `ResizeObserver`) to fit whatever box the leaf actually renders at —
 * same idea as `object-fit: contain` on an image, applied to a full layout.
 *
 * Replaces the previous per-page approach of mixing `cqw`/`cqh` on
 * individual elements (font sizes tied to width, positions tied to height,
 * icon boxes tied to yet another axis). That let different elements drift
 * out of proportion with each other as the leaf's aspect ratio changed —
 * this book's leaf width barely moves across real viewports while its
 * height swings hard (540-790px) — which is what caused three rounds of
 * whack-a-mole overlap/clipping fixes on the About pages. Scaling one
 * rigid block on both axes at once means every element moves together,
 * always in the same proportion to every other element, so nothing can
 * ever drift into anything else regardless of the leaf's aspect ratio.
 *
 * Pure CSS can't express this: `transform: scale()` needs a unitless
 * number, and dividing two container-query lengths (`cqw`/`cqh`) to get
 * one doesn't parse (verified directly — Chrome drops the whole
 * `transform` declaration). Hence the `ResizeObserver` here instead.
 *
 * Scale is capped at 1 (never blown up past natural size on huge leaves)
 * and content is top-left anchored, so any leftover space (when the
 * container's aspect ratio doesn't match `width:height`) lands as a
 * margin at the right or bottom rather than centering — matches how the
 * "Page X of Y" header and other chrome around this content are already
 * top/left positioned.
 */
export function ScaleToFit({ width, height, children }: ScaleToFitProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const el = outerRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      const { width: cw, height: ch } = entries[0].contentRect;
      if (cw <= 0 || ch <= 0) return;
      setScale(Math.min(1, cw / width, ch / height));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [width, height]);

  return (
    <div ref={outerRef} className="absolute inset-0">
      <div
        style={{
          position: 'relative',
          width,
          height,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
      >
        {children}
      </div>
    </div>
  );
}
