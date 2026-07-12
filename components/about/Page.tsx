"use client";

import { forwardRef, type ReactNode } from "react";
import { TOTAL_PAGES } from "@/data/aboutContent";

interface PageProps {
  children?: ReactNode;
  side: "left" | "right";
  /** 1-based leaf number, shown in the "Page X of Y" header. */
  pageNumber: number;
}

/**
 * A single leaf of the open journal, wrapped in the Bedrock book_frame
 * 9-slice (see `.journal-page` in globals.css). StPageFlip needs a real DOM
 * ref per page, so every page is routed through this forwardRef'd wrapper.
 */
const Page = forwardRef<HTMLDivElement, PageProps>(function Page(
  { children, side, pageNumber },
  ref
) {
  return (
    <div className="journal-page" ref={ref} data-side={side}>
      <div className="page-edge" aria-hidden="true" />
      <div className="journal-content">
        <span className="journal-page-header" aria-hidden="true">
          Page {pageNumber} of {TOTAL_PAGES}
        </span>
        {children}
      </div>
    </div>
  );
});

export default Page;
