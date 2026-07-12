"use client";

interface NametagCaptionProps {
  text: string;
  className?: string;
}

/**
 * CSS-only Minecraft nametag: italic Monocraft on a translucent dark,
 * near-square pill. Used under photos and in page corners.
 */
export default function NametagCaption({ text, className = "" }: NametagCaptionProps) {
  return (
    <span
      className={`inline-block ${className}`}
      style={{
        fontFamily: "var(--font-monocraft), monospace",
        fontStyle: "italic",
        fontSize: "0.8rem",
        color: "#ffffff",
        background: "rgba(0, 0, 0, 0.4)",
        padding: "2px 8px",
        borderRadius: "2px",
        textShadow: "1px 1px 0 #1a1a1a",
        whiteSpace: "nowrap",
        lineHeight: 1.4,
      }}
    >
      {text}
    </span>
  );
}
