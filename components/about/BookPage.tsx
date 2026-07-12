import { ReactNode } from 'react';

interface BookPageProps {
  pageNumber: number;
  totalPages?: number;
  children: ReactNode;
  className?: string;
}

/**
 * Shared parchment page shell used across the whole book (About, Projects, Skills, etc).
 * Renders the "Page X of Y" header and gives children a relatively-positioned
 * container so ScrapbookDoodle / absolute-positioned content can be placed
 * against it using percentage coordinates (matches Figma frame proportions).
 */
export function BookPage({ pageNumber, totalPages = 6, children, className = '' }: BookPageProps) {
  return (
    <div
      className={`relative w-full h-full bg-[#ECE5D1] overflow-hidden ${className}`}
      data-page={pageNumber}
    >
      <p className="absolute top-[3%] left-1/2 -translate-x-1/2 font-mono text-xs tracking-wide text-black/40">
        Page {pageNumber} of {totalPages}
      </p>
      <div className="relative w-full h-full">{children}</div>
    </div>
  );
}