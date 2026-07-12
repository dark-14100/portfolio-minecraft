"use client";

import type { ReactElement } from "react";
import Page from "../Page";

/**
 * Spread 3 — Beyond code. Left = interests prose, right = a polaroid-ish
 * item-frame collage. Returns its two leaves directly.
 */
export function SpreadBeyond(): ReactElement[] {
  return [
    <Page key="beyond-left" side="left" pageNumber={5} />,
    <Page key="beyond-right" side="right" pageNumber={6} />,
  ];
}
