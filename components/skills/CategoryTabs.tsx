"use client";

import { SKILL_TABS, type SkillTab } from "@/lib/skills";

interface CategoryTabsProps {
  active: SkillTab;
  onSelect: (tab: SkillTab) => void;
}

/**
 * The 7 tabs across the top of the inventory panel: "All" (every skill,
 * deduped — see SkillGrid) plus the 6 real categories. Unselected tabs crop
 * the grey tile out of `tabs.png` via `background-position` (one tile,
 * reused for every tab — the sheet repeats the identical grey shape per
 * column, so there's no per-index cropping and thus no risk of a tab
 * landing on a blank/mismatched sprite region as the tab count changes).
 * The source sheet only ever colors its *reference* swatch blue as an
 * annotation, not full tab art, so "selected" is a CSS-drawn bevel in that
 * sampled blue rather than a second sprite crop — see `.mc-tab--selected`
 * in globals.css. Tabs are auto-width (padding scales to the label) rather
 * than force-divided into equal slices, so longer labels like "Languages"
 * don't get cramped.
 */
export default function CategoryTabs({ active, onSelect }: CategoryTabsProps) {
  return (
    <div className="skills-tabs" role="tablist" aria-label="Skill categories">
      {SKILL_TABS.map((tab) => {
        const selected = tab === active;
        return (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={selected}
            className={`mc-tab${selected ? " mc-tab--selected" : ""}`}
            onClick={() => onSelect(tab)}
          >
            <span className="mc-tab-label">{tab}</span>
          </button>
        );
      })}
    </div>
  );
}
