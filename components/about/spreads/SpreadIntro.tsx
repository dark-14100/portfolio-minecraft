"use client";

import type { ReactElement } from "react";
import Page from "../Page";
import { Page1Bio } from "../Page1Bio";
import { Page2Interests } from "../Page2Interests";

/**
 * Spread 1 — Intro. Returns its two leaves (left = bio, right = photo +
 * interests). Built as a function (not a component) so the leaves stay
 * direct array children of HTMLFlipBook, which attaches a DOM ref to each
 * <Page>.
 */
export function SpreadIntro(): ReactElement[] {
  return [
    <Page key="intro-left" side="left" pageNumber={1}>
      <Page1Bio />
    </Page>,

    <Page key="intro-right" side="right" pageNumber={2}>
      <Page2Interests />
    </Page>,
  ];
}
