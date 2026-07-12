/**
 * Experience nodes for /experience — single source of truth for both the
 * side-panel content AND the map's layout/graph. Add a new object to this
 * array and it appears on the map automatically: a marker at (x, y), a
 * label (org), and a dashed path to every id listed in `connections` — no
 * other file needs to change.
 *
 * `dateRange`/`summary`/`bullets` can be empty — ExperienceSidePanel renders
 * a graceful fallback when they are.
 */

export interface ExperienceNode {
  id: string;
  title: string;
  org: string;
  dateRange: string;
  summary: string;
  bullets: string[];

  /** Position as a percentage of the square map panel (0-100), not real geography. */
  x: number;
  y: number;
  /** Ids of other nodes this one has a drawn path to. A path only needs to be
   *  listed on one side — `enigma-aiml` doesn't need to repeat "solverminds"
   *  back, the map dedupes it either way. Unknown ids are silently ignored. */
  connections: string[];
  /** Optional override for the sprite's default starting node (lowest order
   *  wins). Defaults to array position when omitted. */
  order?: number;
}

export const experienceNodes: ExperienceNode[] = [
  {
    id: "solverminds",
    title: "AI Engineering Intern",
    org: "Solverminds",
    dateRange: "May 2026 – Aug 2026",
    summary: "Built RAG, fine-tuning, and agent pipelines for maritime AI/ERP",
    bullets: [
      "Vectorless RAG pipeline (hierarchical Group→Document→Section retrieval)",
      "QLoRA fine-tuning pipeline for Gemma 4B (Unsloth/PEFT on RunPod)",
      "Swagger/API agent pipeline with Query Refinement Layer",
      "Cognee local evaluation harness — chunk_size tuning, multi-hop query decomposition",
    ],
    x: 24,
    y: 34,
    connections: ["enigma-aiml"],
  },
  {
    id: "enigma-aiml",
    title: "Volunteer",
    org: "Enigma AIML Club",
    dateRange: "",
    summary: "",
    bullets: [],
    x: 76,
    y: 27,
    connections: ["solverminds", "openverse"],
  },
  {
    id: "openverse",
    title: "Volunteer",
    org: "Openverse Club",
    dateRange: "",
    summary: "",
    bullets: [],
    x: 52,
    y: 75,
    connections: ["enigma-aiml"],
  },
];
