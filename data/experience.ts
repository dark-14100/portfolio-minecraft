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
      "Swagger/API agent pipeline for Nova ERP — embedding-based endpoint retrieval, fast/slow-path LLM tie-breaking, a Query Refinement Layer, slot-filling, and confirmation before hitting the live API",
      "QLoRA fine-tuning pipeline for Gemma 4B (Unsloth/PEFT on RunPod) — staged and gated: smoke test → continual pretraining → instruction tuning → adapter merge",
      "UI-help chatbot — benchmarked vector, graph-augmented, and vectorless tree-navigation retrieval on Solverminds' UI manuals; vectorless navigation won on explainability and accuracy",
      "Cognee local evaluation harness — built from scratch to compare Cognee's graph-vector retrieval against the production vectorless RAG baseline; traced a failure to chunk size, not synthesis",
      "LangChain/LangGraph agentic architecture — ReAct tool-calling loop, LangGraph orchestration, RAG woven into the agent loop, LangSmith tracing for debugging",
      "Vectorless RAG design (Group→Document→Section) — hierarchical manual navigation in place of flat chunk embeddings, the core retrieval pattern behind both the chatbot and agent pipeline",
    ],
    x: 24,
    y: 34,
    connections: ["enigma-aiml"],
  },
  {
    id: "enigma-aiml",
    title: "Sublead",
    org: "Enigma AIML Club",
    dateRange: "",
    summary: "",
    bullets: [
      "Organized the LLM CTF Distillathon on campus, fine-tuned the parent model, and wrote the evaluation rubrics.",
      "Gave a talk on the Navier–Stokes breakthrough at an event.",
    ],
    x: 76,
    y: 27,
    connections: ["solverminds", "openverse"],
  },
  {
    id: "openverse",
    title: "Sublead",
    org: "Openverse Club",
    dateRange: "",
    summary: "",
    bullets: [],
    x: 52,
    y: 75,
    connections: ["enigma-aiml"],
  },
  {
    id: "google-developers-groups",
    title: "Core Member",
    org: "Google Developers Groups",
    dateRange: "",
    summary: "",
    bullets: ["Hosted an introductory session on Git and GitHub."],
    x: 15,
    y: 78.5,
    connections: ["openverse"],
  },
];
