interface ScrapbookDoodleProps {
  src: string;
  top: string;   // percentage string, e.g. "49%"
  left: string;  // percentage string, e.g. "21.7%"
  width: string; // percentage string relative to the page, e.g. "28.7%"
  rotate?: number;
  className?: string;
  flip?: boolean;
}

/**
 * Generic absolutely-positioned decorative asset (tree, bee, flower, guitar,
 * headphones, tape, etc). Coordinates are percentages of the page container
 * so they scale with the book's responsive sizing instead of being pinned
 * to Figma's raw pixel frame.
 */
export function ScrapbookDoodle({
  src,
  top,
  left,
  width,
  rotate = 0,
  flip = false,
  className = '',
}: ScrapbookDoodleProps) {
  return (
    <img
      src={src}
      alt=""
      draggable={false}
      className={`absolute pointer-events-none select-none ${className}`}
      style={{
        top,
        left,
        width,
        transform: `rotate(${rotate}deg) scaleX(${flip ? -1 : 1})`,
      }}
    />
  );
}