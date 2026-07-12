"use client";

import { forwardRef } from "react";
import type { Project } from "@/data/projects";
import ProjectIcon from "./ProjectIcon";
import PingIndicator from "./PingIndicator";

interface ServerRowProps {
  project: Project;
  onSelect: (slug: string) => void;
}

/**
 * One "server" row in the Select a World list. Clickable projects render as a
 * <button> (keyboard-focusable, Enter activates) and open the Server Info
 * modal on click. A locked project renders as an inert, desaturated <div>
 * with a not-allowed cursor — no hover state, no handler, no modal.
 */
const ServerRow = forwardRef<HTMLButtonElement, ServerRowProps>(function ServerRow(
  { project, onSelect },
  ref
) {
  const locked = project.status === "locked";
  const offline = project.status === "offline";

  const inner = (
    <>
      <ProjectIcon src={project.icon} alt={project.name} size={64} locked={locked} />

      <div className="server-info">
        <span className="server-name">{project.name}</span>
        {/* MC-native offline pattern: red flavor text replaces the MOTD line,
            exactly like the real multiplayer browser. */}
        {offline ? (
          <span className="server-cantconnect">Can&apos;t connect to server</span>
        ) : (
          <span className="server-tagline">{project.tagline}</span>
        )}
      </div>

      <div className="server-meta">
        <PingIndicator status={project.status} />
      </div>
    </>
  );

  if (locked) {
    return (
      <div
        className="server-row server-row--locked"
        aria-disabled="true"
        title="Locked — internship work, not publicly viewable"
      >
        {inner}
      </div>
    );
  }

  return (
    <button
      ref={ref}
      type="button"
      className="server-row"
      onClick={() => onSelect(project.slug)}
      aria-label={`Open ${project.name} server info`}
    >
      {inner}
    </button>
  );
});

export default ServerRow;
