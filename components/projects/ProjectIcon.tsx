"use client";

import { useState } from "react";

interface ProjectIconProps {
  src?: string;
  alt: string;
  /** Rendered pixel size of the square icon. */
  size?: number;
  /** Small lock glyph overlaid in the corner (locked projects). */
  locked?: boolean;
}

/**
 * Square "server icon" for a project. Renders the thumbnail pixelated (MC
 * chrome aesthetic). If the image is missing or fails to load, falls back to
 * a flat gray box stamped with the project's initial — never crashes on a
 * placeholder path that doesn't exist yet (see ItemFrame for the same trick).
 */
export default function ProjectIcon({ src, alt, size = 64, locked = false }: ProjectIconProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="server-icon" style={{ width: size, height: size }}>
      {src && !failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          // The error event can fire during SSR HTML parsing, before React
          // attaches onError — so also check a ref on mount for an image
          // that has already finished loading with no pixels.
          ref={(img) => {
            if (img && img.complete && img.naturalWidth === 0) setFailed(true);
          }}
          onError={() => setFailed(true)}
          draggable={false}
        />
      ) : (
        <span className="server-icon-fallback" aria-hidden="true">
          {alt.charAt(0).toUpperCase()}
        </span>
      )}
      {locked && (
        <span className="server-icon-lock" aria-hidden="true">
          🔒
        </span>
      )}
    </div>
  );
}
