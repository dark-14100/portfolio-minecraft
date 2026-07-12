"use client";

import { useState } from "react";
import Link from "next/link";
import { projects } from "@/data/projects";
import { useSettingsHydration } from "@/store/settingsStore";
import { useAudio } from "@/hooks/useAudio";
import AudioUnlocker from "@/components/AudioUnlocker";
import Backdrop from "./Backdrop";
import ServerRow from "./ServerRow";
import ServerInfoWindow from "./ServerInfoWindow";

/**
 * The "Select a World" server-list screen at /projects. Owns the open-modal
 * state (`selectedSlug`) — selecting a clickable row opens the Server Info
 * window in place, no routing. Locked projects never set this.
 */
export default function ProjectsScreen() {
  // Standalone route: rehydrate persisted settings (audio volume, etc.) the
  // same way the journal page does, since there's no OverlayProvider here.
  useSettingsHydration();
  const { playClick } = useAudio();

  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const selectedProject = projects.find((p) => p.slug === selectedSlug) ?? null;

  const handleSelect = (slug: string) => {
    playClick();
    setSelectedSlug(slug);
  };

  return (
    <main className="world-screen">
      <Backdrop />
      <AudioUnlocker />

      {/* Back-to-title control, mirroring the about page's corner control. */}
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

      <h1 className="world-title">Select a World</h1>

      <div className="world-list">
        {projects.map((project) => (
          <ServerRow key={project.slug} project={project} onSelect={handleSelect} />
        ))}
      </div>

      <ServerInfoWindow project={selectedProject} onClose={() => setSelectedSlug(null)} />
    </main>
  );
}
