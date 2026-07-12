"use client";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

/**
 * The creative-menu search row: "Search Items" label on the left, recessed
 * input field on the right — matching the vanilla search-tab strip, where
 * the label is part of the panel and the field is an inset well beside it.
 * Filters within whichever tab is active (vanilla search-within-tab
 * behavior), see SkillGrid.
 */
export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="skills-search">
      <label className="skills-search-label" htmlFor="skills-search-input">
        Search Items
      </label>
      <input
        id="skills-search-input"
        type="text"
        className="skills-search-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search skills in this category"
      />
    </div>
  );
}
