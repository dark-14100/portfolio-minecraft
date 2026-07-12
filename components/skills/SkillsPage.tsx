"use client";

import { useState } from "react";
import Link from "next/link";
import { useSettingsHydration } from "@/store/settingsStore";
import { useAudio } from "@/hooks/useAudio";
import AudioUnlocker from "@/components/AudioUnlocker";
import type { SkillTab } from "@/lib/skills";
import SkillsBackdrop from "./SkillsBackdrop";
import CategoryTabs from "./CategoryTabs";
import SearchBar from "./SearchBar";
import SkillGrid from "./SkillGrid";

/**
 * The Skills screen at /skills — styled as the Minecraft creative-inventory
 * "search" tab: category tabs across the top, a search bar, and a scrollable
 * grid of item slots. Purely a showcase (hover-only) screen, same shell
 * pattern as /projects: fixed backdrop, top-left Back control, no routing
 * for its own interactions. Backdrop is a rotating cubemap (same mechanics
 * as the title-screen panorama) instead of the flat blurred image /projects
 * uses.
 */
export default function SkillsPage() {
  // Standalone route: rehydrate persisted settings (audio volume, etc.) the
  // same way /projects and /about do, since there's no OverlayProvider here.
  useSettingsHydration();
  const { playClick } = useAudio();

  // "All" (every skill, deduped) is the default view on load.
  const [activeTab, setActiveTab] = useState<SkillTab>("All");
  const [query, setQuery] = useState("");

  const handleSelectTab = (tab: SkillTab) => {
    if (tab === activeTab) return;
    playClick();
    setActiveTab(tab);
  };

  return (
    <main className="skills-screen">
      <SkillsBackdrop />
      <AudioUnlocker />

      {/* Back-to-title control, mirroring /projects and /about's corner control. */}
      <div className="absolute left-4 top-4 z-50">
        <Link
          href="/"
          className="mc-button mc-button-half"
          style={{ width: "min(160px, 40vw)", height: 48, fontSize: "1rem" }}
          onClick={playClick}
        >
          Back
        </Link>
      </div>

      <h1 className="skills-title">Skills</h1>

      <div className="skills-inventory">
        <CategoryTabs active={activeTab} onSelect={handleSelectTab} />

        <div className="skills-panel">
          <SearchBar value={query} onChange={setQuery} />
          <SkillGrid tab={activeTab} query={query} />
        </div>
      </div>
    </main>
  );
}
