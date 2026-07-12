"use client";

import { useMemo, useRef } from "react";
import { skills, type SkillTab } from "@/lib/skills";
import SkillSlot from "./SkillSlot";
import Scrollbar from "./Scrollbar";

const COLUMNS = 9;
const MIN_ROWS = 5;

interface SkillGridProps {
  tab: SkillTab;
  query: string;
}

/**
 * The scrollable 9x5 slot grid — filtered to the active tab, then
 * further filtered by the search query within that tab (vanilla
 * creative-menu behavior: search narrows the current tab, it doesn't search
 * every category at once). "All" isn't a real category on the data — every
 * skill only ever has one entry in `skills`, so showing "all of them" is
 * just the unfiltered array; a skill tagged under multiple categories
 * (e.g. Python under both Languages and AI) still only renders once.
 *
 * The last row is padded with empty wells (and sparse tabs padded up to a
 * minimum row count) so the panel always reads as a full inventory grid,
 * like the vanilla screen — never a ragged final row floating on the panel.
 *
 * Paired with a custom `Scrollbar` (native `::-webkit-scrollbar` styling
 * can't reproduce the vanilla rail's bevel/grip-tick look across browsers)
 * driven off this element's own scroll position via a ref.
 */
export default function SkillGrid({ tab, query }: SkillGridProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const inTab = tab === "All" ? skills : skills.filter((skill) => skill.categories.includes(tab));
    const q = query.trim().toLowerCase();
    if (!q) return inTab;
    return inTab.filter((skill) => skill.name.toLowerCase().includes(q));
  }, [tab, query]);

  const totalSlots = Math.max(MIN_ROWS * COLUMNS, Math.ceil(filtered.length / COLUMNS) * COLUMNS);
  const fillerCount = totalSlots - filtered.length;

  return (
    <div className="skills-grid-row">
      <div
        id="skills-grid-scrollable"
        ref={scrollRef}
        className="skills-grid"
        role="list"
        aria-label={`${tab} skills`}
      >
        {filtered.map((skill) => (
          <SkillSlot key={skill.id} skill={skill} />
        ))}
        {Array.from({ length: fillerCount }, (_, i) => (
          <div key={`empty-${i}`} className="mc-slot mc-slot--empty" aria-hidden="true" />
        ))}
      </div>
      <Scrollbar targetRef={scrollRef} />
    </div>
  );
}
