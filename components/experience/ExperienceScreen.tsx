"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence } from "framer-motion";
import { experienceNodes } from "@/data/experience";
import { useSettingsHydration } from "@/store/settingsStore";
import { useAudio } from "@/hooks/useAudio";
import AudioUnlocker from "@/components/AudioUnlocker";
import Backdrop from "./Backdrop";
import MapTerrain from "./MapTerrain";
import MapPin from "./MapPin";
import MapTrail from "./MapTrail";
import PlayerSprite from "./PlayerSprite";
import ExperienceSidePanel from "./ExperienceSidePanel";

/**
 * The explorer-map screen at /experience: a square Minecraft-style terrain
 * map (MapTerrain) framed in the About journal's book_frame 9-slice.
 *
 * Every node's marker, label, and connecting dashed path is derived purely
 * from data/experience.ts's `experienceNodes` array (position + `connections`
 * live on each node) — nothing here hardcodes a node or an edge. Add an
 * entry to that array and it appears on the map with no changes in this
 * file. Same standalone-route shell pattern as /projects, /skills, and
 * /about (own Back control + settings hydration).
 */
export default function ExperienceScreen() {
  useSettingsHydration();
  const { playClick } = useAudio();

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedNode = experienceNodes.find((n) => n.id === selectedId) ?? null;

  // Where the sprite is standing — separate from `selectedId` (which only
  // controls panel visibility) so closing the panel doesn't walk the sprite
  // back to the start node. It only ever changes on a new pin click.
  const [spriteTargetId, setSpriteTargetId] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    playClick();
    setSpriteTargetId(id);
    setSelectedId(id);
  };

  // Panel size measured in real pixels (not a stretched 0-100 viewBox) so
  // MapTrail's dashed stroke and the sprite's path aren't squashed by any
  // sub-pixel non-squareness of the laid-out panel.
  const mapRef = useRef<HTMLDivElement>(null);
  const [mapSize, setMapSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    const el = mapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setMapSize({ width, height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <main className="experience-screen">
      <Backdrop />
      <AudioUnlocker />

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

      <h1 className="experience-title">Experience</h1>

      <div className="map-panel" ref={mapRef}>
        <MapTerrain />
        <MapTrail nodes={experienceNodes} width={mapSize.width} height={mapSize.height} />
        <PlayerSprite
          nodes={experienceNodes}
          width={mapSize.width}
          height={mapSize.height}
          targetId={spriteTargetId}
        />
        {experienceNodes.map((node) => (
          <MapPin key={node.id} node={node} onSelect={handleSelect} />
        ))}
      </div>

      <AnimatePresence>
        {selectedNode && (
          <ExperienceSidePanel key="drawer" node={selectedNode} onClose={() => setSelectedId(null)} />
        )}
      </AnimatePresence>
    </main>
  );
}
