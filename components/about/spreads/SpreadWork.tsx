"use client";

import type { ReactElement } from "react";
import Page from "../Page";
import { Page3Build } from "../Page3Build";
import { Page4Builds } from "../Page4Builds";

/**
 * Spread 2 — Work. Left = "What I Build" prose, right = "Featured Builds"
 * project list. Returns its two leaves directly.
 */
export function SpreadWork(): ReactElement[] {
  return [
    <Page key="work-left" side="left" pageNumber={3}>
      <Page3Build />
    </Page>,

    <Page key="work-right" side="right" pageNumber={4}>
      <Page4Builds />
    </Page>,
  ];
}
