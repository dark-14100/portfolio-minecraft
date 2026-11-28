import type { IconType } from "react-icons";
import {
  SiClaude,
  SiCelery,
  SiHuggingface,
  SiWeightsandbiases,
  SiFramer,
  SiNumpy,
  SiPandas,
  SiCursor,
  SiBackblaze,
  SiUpstash,
  SiRailway,
  SiRender,
  SiSwagger,
  SiModelcontextprotocol,
  SiOllama,
  SiLmstudio,
  SiNeo4J,
  SiJupyter,
  SiGooglecolab,
} from "react-icons/si";
import {
  TbGitBranch,
  TbActivity,
  TbBrain,
  TbCloud,
  TbRocket,
  TbDatabase,
  TbBox,
  TbServer,
} from "react-icons/tb";

/**
 * The full category taxonomy used to tag skills (data-model only — see
 * `Skill.categories`). "Languages" stays here so Python/C/Java/etc. keep a
 * meaningful tag, but it has no tab of its own (see SKILL_TABS below); those
 * skills are still reachable via "All" and search.
 */
export const SKILL_CATEGORIES = ["Languages", "Frontend", "Backend", "DevOps", "AI", "MLOps"] as const;
export type SkillCategory = (typeof SKILL_CATEGORIES)[number];

/**
 * The 6 tabs actually rendered across the top of the panel. "All" is not a
 * real category — it's a synthetic view (see SkillGrid) that shows every
 * skill deduped by id, and it's the default active tab on page load.
 */
export const SKILL_TABS = ["All", "Frontend", "Backend", "DevOps", "AI", "MLOps"] as const;
export type SkillTab = (typeof SKILL_TABS)[number];

export type SkillIcon =
  /**
   * Local SVG asset. Two flavors, told apart by `baked`:
   * - `baked: true` — skillicons.dev downloads (public/icons/skills/*.svg,
   *   theme=dark, fetched at build time — never hotlinked at runtime). These
   *   ship their own dark rounded tile (#242938, rx 60/256) baked into the
   *   SVG, so the slot renders them full-size with no extra badge.
   * - `baked: false` — manually supplied raw logos (public/icons/*.svg,
   *   dropped in separately for tools skillicons doesn't carry). The slot
   *   wraps these in a CSS badge drawn to the same tile spec, so both
   *   sources read identically in the grid.
   * `fallbackIcon` (a generic Tabler glyph) renders inside the badge until
   * a manual file exists — never a bare letter.
   */
  | { kind: "img"; src: string; baked: boolean; fallbackIcon: IconType; fallbackColor: string }
  /**
   * react-icons glyph (Simple Icons), used only for tools that have a real
   * brand glyph there but no skillicons.dev entry: Claude, Celery,
   * Hugging Face, Weights & Biases, Framer Motion. Rendered inside the
   * same CSS badge. `color` is the brand hex — Simple Icons default to
   * `currentColor`, i.e. no color until one is supplied.
   */
  | { kind: "react-icon"; Icon: IconType; color: string };

export interface Skill {
  id: string;
  name: string;
  /** A skill can legitimately live in more than one tab (e.g. Git shows
   *  under both Languages and DevOps). "All" is implicit, not listed here. */
  categories: SkillCategory[];
  icon: SkillIcon;
}

/** skillicons.dev asset saved at build time as public/icons/skills/{id}.svg. */
const skillicon = (id: string): SkillIcon => ({
  kind: "img",
  src: `/icons/skills/${id}.svg`,
  baked: true,
  // Baked assets are committed to the repo, so this fallback should never
  // actually render; TbCloud is just a safe generic if a file goes missing.
  fallbackIcon: TbCloud,
  fallbackColor: "#8b9bb4",
});

/** Manually supplied raw-logo SVG (no skillicons.dev coverage). */
const manualIcon = (src: string, fallbackIcon: IconType, fallbackColor: string): SkillIcon => ({
  kind: "img",
  src,
  baked: false,
  fallbackIcon,
  fallbackColor,
});

const reactIcon = (Icon: IconType, color: string): SkillIcon => ({ kind: "react-icon", Icon, color });

/**
 * Skill inventory. Icons come from skillicons.dev (dark theme, fetched at
 * build time into public/icons/skills/) for everything it covers; Simple
 * Icons via react-icons for the handful of brands it doesn't; and manual
 * SVGs under public/icons/ for niche AI tools with no coverage anywhere
 * (Tabler glyph placeholder until those files are dropped in).
 */
export const skills: Skill[] = [
  // ---- Languages (foundational languages + everyday dev tooling) --------
  { id: "python", name: "Python", categories: ["Languages", "AI"], icon: skillicon("python") },
  { id: "c", name: "C", categories: ["Languages"], icon: skillicon("c") },
  { id: "java", name: "Java", categories: ["Languages"], icon: skillicon("java") },
  { id: "bash", name: "Bash", categories: ["Languages", "DevOps"], icon: skillicon("bash") },
  { id: "linux", name: "Linux", categories: ["Languages", "DevOps"], icon: skillicon("linux") },
  { id: "git", name: "Git", categories: ["Languages", "DevOps"], icon: skillicon("git") },
  { id: "github", name: "GitHub", categories: ["Languages", "DevOps"], icon: skillicon("github") },
  { id: "vscode", name: "VS Code", categories: ["Languages"], icon: skillicon("vscode") },
  { id: "cursor", name: "Cursor", categories: ["Languages", "AI"], icon: reactIcon(SiCursor, "#FFFFFF") },
  { id: "claude", name: "Claude", categories: ["Languages", "AI"], icon: reactIcon(SiClaude, "#D97757") },
  {
    id: "mcp",
    name: "MCP",
    categories: ["Languages", "AI"],
    icon: reactIcon(SiModelcontextprotocol, "#FFFFFF"),
  },
  { id: "npm", name: "npm", categories: ["Languages"], icon: skillicon("npm") },
  { id: "notion", name: "Notion", categories: ["Languages"], icon: skillicon("notion") },
  { id: "obsidian", name: "Obsidian", categories: ["Languages"], icon: skillicon("obsidian") },

  // ---- Frontend -----------------------------------------------------------
  { id: "nextjs", name: "Next.js", categories: ["Frontend"], icon: skillicon("nextjs") },
  { id: "react", name: "React", categories: ["Frontend"], icon: skillicon("react") },
  { id: "typescript", name: "TypeScript", categories: ["Frontend"], icon: skillicon("typescript") },
  { id: "javascript", name: "JavaScript", categories: ["Frontend"], icon: skillicon("javascript") },
  { id: "html5", name: "HTML5", categories: ["Frontend"], icon: skillicon("html5") },
  { id: "css3", name: "CSS3", categories: ["Frontend"], icon: skillicon("css3") },
  { id: "tailwind", name: "Tailwind CSS", categories: ["Frontend"], icon: skillicon("tailwind") },
  {
    id: "framer-motion",
    name: "Framer Motion",
    categories: ["Frontend"],
    icon: reactIcon(SiFramer, "#0055FF"),
  },
  { id: "threejs", name: "Three.js", categories: ["Frontend"], icon: skillicon("threejs") },
  { id: "vite", name: "Vite", categories: ["Frontend"], icon: skillicon("vite") },
  { id: "figma", name: "Figma", categories: ["Frontend"], icon: skillicon("figma") },
  {
    id: "zustand",
    name: "Zustand",
    categories: ["Frontend"],
    icon: manualIcon("/icons/zustand.svg", TbBox, "#443E38"),
  },

  // ---- Backend --------------------------------------------------------------
  { id: "fastapi", name: "FastAPI", categories: ["Backend"], icon: skillicon("fastapi") },
  { id: "nodejs", name: "Node.js", categories: ["Backend"], icon: skillicon("nodejs") },
  { id: "postgresql", name: "PostgreSQL", categories: ["Backend"], icon: skillicon("postgresql") },
  { id: "sqlite", name: "SQLite", categories: ["Backend"], icon: skillicon("sqlite") },
  { id: "mysql", name: "MySQL", categories: ["Backend"], icon: skillicon("mysql") },
  { id: "redis", name: "Redis", categories: ["Backend"], icon: skillicon("redis") },
  { id: "celery", name: "Celery", categories: ["Backend"], icon: reactIcon(SiCelery, "#37814A") },
  { id: "supabase", name: "Supabase", categories: ["Backend"], icon: skillicon("supabase") },
  { id: "upstash", name: "Upstash", categories: ["Backend"], icon: reactIcon(SiUpstash, "#00E9A3") },
  {
    id: "swagger",
    name: "Swagger / OpenAPI",
    categories: ["Backend"],
    icon: reactIcon(SiSwagger, "#85EA2D"),
  },

  // ---- DevOps -----------------------------------------------------------------
  { id: "docker", name: "Docker", categories: ["DevOps", "MLOps"], icon: skillicon("docker") },
  { id: "vercel", name: "Vercel", categories: ["DevOps"], icon: skillicon("vercel") },
  { id: "github-actions", name: "GitHub Actions", categories: ["DevOps"], icon: skillicon("github-actions") },
  { id: "aws", name: "AWS", categories: ["DevOps"], icon: skillicon("aws") },
  { id: "railway", name: "Railway", categories: ["DevOps"], icon: reactIcon(SiRailway, "#FFFFFF") },
  { id: "render", name: "Render", categories: ["DevOps"], icon: reactIcon(SiRender, "#FFFFFF") },
  { id: "backblaze", name: "Backblaze", categories: ["DevOps"], icon: reactIcon(SiBackblaze, "#E21E29") },
  {
    id: "runpod",
    name: "RunPod",
    categories: ["DevOps", "MLOps"],
    icon: manualIcon("/icons/runpod.jpeg", TbServer, "#8657FF"),
  },

  // ---- AI -----------------------------------------------------------------------
  {
    id: "langchain",
    name: "LangChain",
    categories: ["AI"],
    icon: manualIcon("/icons/langchain.svg", TbGitBranch, "#1C3C3C"),
  },
  {
    id: "langgraph",
    name: "LangGraph",
    categories: ["AI"],
    icon: manualIcon("/icons/langgraph.svg", TbGitBranch, "#4a9d8f"),
  },
  {
    id: "langsmith",
    name: "LangSmith",
    categories: ["AI"],
    // Same mark as LangChain — LangSmith has no separate logo asset dropped in.
    icon: manualIcon("/icons/langchain.svg", TbActivity, "#4a9d8f"),
  },
  {
    id: "cognee",
    name: "Cognee",
    categories: ["AI"],
    icon: manualIcon("/icons/cognee.jpeg", TbBrain, "#8B5CF6"),
  },
  {
    id: "huggingface",
    name: "Hugging Face",
    categories: ["AI", "MLOps"],
    icon: reactIcon(SiHuggingface, "#FFD21E"),
  },
  { id: "groq", name: "Groq", categories: ["AI"], icon: manualIcon("/icons/groq.svg", TbServer, "#F43E01") },
  { id: "gemma", name: "Gemma", categories: ["AI"], icon: manualIcon("/icons/gemma.svg", TbBrain, "#4285F4") },
  { id: "ollama", name: "Ollama", categories: ["AI", "MLOps"], icon: reactIcon(SiOllama, "#FFFFFF") },
  {
    id: "lmstudio",
    name: "LM Studio",
    categories: ["AI", "MLOps"],
    icon: reactIcon(SiLmstudio, "#FFFFFF"),
  },
  {
    id: "jupyter",
    name: "Jupyter Notebook",
    categories: ["AI", "MLOps"],
    icon: reactIcon(SiJupyter, "#F37626"),
  },
  {
    id: "colab",
    name: "Google Colab",
    categories: ["AI", "MLOps"],
    icon: reactIcon(SiGooglecolab, "#F9AB00"),
  },
  {
    id: "chromadb",
    name: "ChromaDB",
    categories: ["AI", "Backend"],
    icon: manualIcon("/icons/chromadb.svg", TbDatabase, "#8B5CF6"),
  },
  {
    id: "kuzudb",
    name: "KuzuDB",
    categories: ["AI", "Backend"],
    icon: manualIcon("/icons/kuzudb.svg", TbDatabase, "#00A0DC"),
  },
  { id: "neo4j", name: "Neo4j", categories: ["AI", "Backend"], icon: reactIcon(SiNeo4J, "#008CC1") },

  // ---- MLOps --------------------------------------------------------------------
  { id: "pytorch", name: "PyTorch", categories: ["AI", "MLOps"], icon: skillicon("pytorch") },
  { id: "tensorflow", name: "TensorFlow", categories: ["AI", "MLOps"], icon: skillicon("tensorflow") },
  { id: "numpy", name: "NumPy", categories: ["AI", "MLOps"], icon: reactIcon(SiNumpy, "#013243") },
  { id: "pandas", name: "Pandas", categories: ["AI", "MLOps"], icon: reactIcon(SiPandas, "#150458") },
  {
    id: "xgboost",
    name: "XGBoost",
    categories: ["AI", "MLOps"],
    icon: manualIcon("/icons/xgboost.svg", TbBrain, "#189FDD"),
  },
  {
    id: "matplotlib",
    name: "Matplotlib",
    categories: ["AI", "MLOps"],
    icon: manualIcon("/icons/matplotlib.png", TbActivity, "#11557C"),
  },
  {
    id: "unsloth",
    name: "Unsloth",
    categories: ["MLOps"],
    icon: manualIcon("/icons/unsloth.jpeg", TbRocket, "#F97316"),
  },
  {
    id: "wandb",
    name: "Weights & Biases",
    categories: ["MLOps"],
    icon: reactIcon(SiWeightsandbiases, "#FFBE00"),
  },
];
