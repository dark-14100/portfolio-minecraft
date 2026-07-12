"use client";

import { useMemo, useState } from "react";
import NametagCaption from "./NametagCaption";

interface ItemFrameProps {
  src: string;
  alt: string;
  caption?: string;
  /** Disable the small scrapbook rotation (e.g. inside tight grids). */
  noTilt?: boolean;
}

/**
 * A photo inside a 9-slice Minecraft item-frame. The wood ring is pixel
 * chrome; the photo itself renders smoothly. Missing photos degrade to an
 * empty framed box. Optional caption renders as a nametag underneath.
 */
export default function ItemFrame({ src, alt, caption, noTilt = false }: ItemFrameProps) {
  const [failed, setFailed] = useState(false);

  // Stable slight rotation per frame for a scrapbook feel.
  const tilt = useMemo(() => (noTilt ? 0 : (Math.random() * 4 - 2)), [noTilt]);

  return (
    <figure
      className="m-0 flex flex-col items-center gap-1"
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      <div className="mc-item-frame">
        {!failed && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={alt} onError={() => setFailed(true)} draggable={false} />
        )}
        {failed && (
          <span
            className="absolute inset-0 flex items-center justify-center text-center"
            style={{
              fontFamily: "var(--font-monocraft), monospace",
              fontSize: "0.6rem",
              color: "rgba(255,255,255,0.55)",
              padding: 4,
            }}
            aria-hidden="true"
          >
            {alt}
          </span>
        )}
      </div>
      {caption && (
        <figcaption>
          <NametagCaption text={caption} />
        </figcaption>
      )}
    </figure>
  );
}
