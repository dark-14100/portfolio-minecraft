"use client";

import type { ReactElement } from "react";
import Page from "../Page";

/**
 * Spread 2 — Work. Left = "What I do" prose, right = a 2×2 grid of project
 * thumbnails in item frames. Returns its two leaves directly.
 */
export function SpreadWork(): ReactElement[] {
  return [
    <Page key="work-left" side="left" pageNumber={3} />,
    <Page key="work-right" side="right" pageNumber={4} />,
  ];
}
