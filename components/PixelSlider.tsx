"use client";

import { useCallback, useRef } from "react";

interface PixelSliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  formatValue?: (value: number) => string;
}

const HANDLE_WIDTH = 32;

/** Pixel-authentic slider: 9-sliced button.png track, button_highlighted.png handle. */
export default function PixelSlider({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  formatValue,
}: PixelSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const valueFromClientX = useCallback(
    (clientX: number) => {
      const track = trackRef.current;
      if (!track) return value;
      const rect = track.getBoundingClientRect();
      const usable = rect.width - HANDLE_WIDTH;
      const offset = clientX - rect.left - HANDLE_WIDTH / 2;
      const percent = usable > 0 ? Math.min(1, Math.max(0, offset / usable)) : 0;
      const raw = min + percent * (max - min);
      const stepped = Math.round(raw / step) * step;
      return Math.min(max, Math.max(min, stepped));
    },
    [min, max, step, value]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    trackRef.current?.setPointerCapture(e.pointerId);
    onChange(valueFromClientX(e.clientX));
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.buttons !== 1) return;
    onChange(valueFromClientX(e.clientX));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    switch (e.key) {
      case "ArrowLeft":
      case "ArrowDown":
        e.preventDefault();
        onChange(Math.max(min, value - step));
        break;
      case "ArrowRight":
      case "ArrowUp":
        e.preventDefault();
        onChange(Math.min(max, value + step));
        break;
      case "Home":
        e.preventDefault();
        onChange(min);
        break;
      case "End":
        e.preventDefault();
        onChange(max);
        break;
    }
  };

  const percent = max > min ? (value - min) / (max - min) : 0;
  const display = formatValue ? formatValue(value) : `${value}`;

  return (
    <div
      ref={trackRef}
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-valuetext={display}
      className="mc-slider"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onKeyDown={handleKeyDown}
    >
      <span className="mc-slider-label">
        {label}: {display}
      </span>
      <div
        className="mc-slider-handle"
        style={{ left: `calc((100% - ${HANDLE_WIDTH}px) * ${percent})` }}
      />
    </div>
  );
}
