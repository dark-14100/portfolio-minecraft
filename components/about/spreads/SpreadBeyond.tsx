"use client";

import type { ReactElement } from "react";
import Page from "../Page";
import { Page5Beyond } from "../Page5Beyond";
import { Page6Repeat } from "../Page6Repeat";

/**
 * Spread 3 — Beyond code. Left = "Beyond Code" interests list, right =
 * "On Repeat" Spotify header. Returns its two leaves directly.
 */
export function SpreadBeyond(): ReactElement[] {
  return [
    <Page key="beyond-left" side="left" pageNumber={5}>
      <Page5Beyond />
    </Page>,

    <Page key="beyond-right" side="right" pageNumber={6}>
      <Page6Repeat />
    </Page>,
  ];
}
