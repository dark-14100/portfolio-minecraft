export type ProjectStatus = "online" | "offline" | "demo" | "locked";

export interface ProjectStat {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string; // MOTD-style one-liner / category sub-bar
  icon: string; // path to thumbnail (server icon, square)
  accent: string; // accent color, used as the placeholder icon swatch fill
  status: ProjectStatus;
  category: string; // grey chip: Full-stack, AI/ML, Frontend...
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  award?: string; // placement/accolade — drives the trophy status icon + gold chip
  stats: ProjectStat[]; // 2-3 most-relevant stats, shown in the dotted-leader stat box
  overview: string; // what it is + current status — kept short, bulleted in the description box
  architecture?: string; // how it's built — not currently rendered (dropped with the STACK tab)
  screenshots?: string[]; // 1-2 project screenshots; empty renders a placeholder
  details: { heading: string; body: string }[]; // placeholder sections, not rendered yet
}

export const projects: Project[] = [
  {
    slug: "floatchat",
    name: "FloatChat",
    tagline: "AI-powered NL querying for ARGO ocean float data",
    icon: "/gui/projects/floatchat/floatchat.png",
    accent: "#2b7bbd", // ocean blue
    status: "online",
    category: "Full-stack",
    techStack: ["FastAPI", "PostgreSQL", "Redis", "Celery", "FAISS", "LangChain", "Next.js"],
    liveUrl: "https://floatchat.vercel.app",
    githubUrl: "https://github.com/dark-14100/floatchat",
    screenshots: [
      "/gui/projects/floatchat/screenshot-chat.jpg",
      "/gui/projects/floatchat/screenshot-map.jpg",
      "/gui/projects/floatchat/screenshot-login.jpg",
      "/gui/projects/floatchat/screenshot-admin.jpg",
    ],
    stats: [
      { label: "Status", value: "Online (live)" },
      { label: "Type", value: "Full-stack AI platform" },
      { label: "Role", value: "Full-Stack" },
    ],
    overview:
      "A full-stack AI platform that lets ocean researchers query ARGO float data in plain English — no SQL, no wrangling raw NetCDF files. Ask a question and a RAG-augmented LLM layer turns it into a validated spatial query over millions of oceanographic measurements, returning answers, maps, and profiles in seconds. The full pipeline — ingestion, sync, and querying — is production-deployed and live.",
    architecture:
      "Built with a FastAPI backend, Celery for async ingestion, PostgreSQL + PostGIS for spatial queries, and a Next.js frontend — with a RAG-augmented LLM layer (FAISS vector embeddings + LangChain) that translates plain-English questions into structured SQL queries over the float dataset, with confidence-based fallbacks and output validation at every layer.",
    details: [{ heading: "PLACEHOLDER", body: "PLACEHOLDER detail section." }],
  },
  {
    slug: "medscribe",
    name: "MedScribe",
    tagline: "Medical documentation AI with patient trajectory tracking",
    icon: "/gui/projects/medscribe/icon.png",
    accent: "#1fa97a", // clinical teal
    status: "online",
    category: "AI/ML",
    techStack: ["FastAPI", "Celery", "Next.js", "Supabase", "Groq"],
    liveUrl: "https://mediscribe-seven-ochre.vercel.app",
    githubUrl: "https://github.com/dark-14100/mediscribe",
    screenshots: [
      "/gui/projects/medscribe/screenshot-signin.jpg",
      "/gui/projects/medscribe/screenshot-dashboard.jpg",
      "/gui/projects/medscribe/screenshot-patients.jpg",
      "/gui/projects/medscribe/screenshot-session.jpg",
    ],
    stats: [
      { label: "Status", value: "Online (live)" },
      { label: "Type", value: "Medical documentation AI" },
      { label: "Role", value: "Backend" },
    ],
    overview:
      "An AI-powered clinical documentation assistant that transcribes doctor–patient conversations and structures them into clean, usable notes — then tracks each patient's trajectory across visits, surfacing subtle shifts in condition a clinician might otherwise miss. Its standout feature is that temporal patient intelligence: scoring trajectories and detecting linguistic drift between visits. Hardened well past its hackathon origins with 94 passing tests, and live online.",
    architecture:
      "Its standout feature is temporal patient intelligence — scoring patient trajectories and detecting linguistic drift across visits using sentence-embedding comparisons. Built with FastAPI, Celery, Next.js, and Groq-hosted Whisper + LLaMA 3.3 for transcription and reasoning.",
    details: [{ heading: "PLACEHOLDER", body: "PLACEHOLDER detail section." }],
  },
  {
    slug: "helios",
    name: "Helios",
    tagline: "3D solar system sim with real Keplerian orbital mechanics",
    icon: "/gui/projects/helios/icon.png",
    accent: "#e8902a", // solar orange
    status: "demo",
    category: "Frontend",
    techStack: ["Three.js", "React", "TypeScript", "Zustand", "Vite"],
    liveUrl: "https://helios-zeta-ten.vercel.app",
    githubUrl: "https://github.com/dark-14100/helios",
    screenshots: [
      "/gui/projects/helios/screenshot-overview.jpg",
      "/gui/projects/helios/screenshot-helios-detail.jpg",
      "/gui/projects/helios/screenshot-earth-detail.jpg",
    ],
    stats: [
      { label: "Status", value: "Online (live demo)" },
      { label: "Type", value: "3D orbital simulation" },
      { label: "Engine", value: "Custom Keplerian physics" },
    ],
    overview:
      "A real-time 3D solar system simulation built on real orbital parameters — semi-major axis, eccentricity, and period — instead of simplified circular orbits. Selecting Helios (the sun) or any of the eight planets pulls up a live data panel with distance in AU and kilometers, orbital period, axial tilt, and moons like Luna, while a focus-camera glides in and tracks whatever's selected. A sim-pace slider scrubs simulation speed from real-time up to accelerated multiples, so orbits that take months or years play out on a human timescale. Fully client-side with no backend, so it runs live as a permanent demo.",
    architecture:
      "Three.js handles WebGL rendering — planet meshes with NASA texture maps, Saturn's rings, orbit trails, dynamic lighting, and a procedural starfield — while a custom Keplerian physics engine, written without any external orbital-mechanics library, recomputes every body's position each frame from its orbital elements. React and Zustand drive the UI layer — the sim-pace control, planet selector strip, and per-body stats panel — on top of a Vite build.",
    details: [{ heading: "PLACEHOLDER", body: "PLACEHOLDER detail section." }],
  },
  {
    slug: "hackmate",
    name: "Hackmate",
    tagline: "AI compatibility-matching for hackathon teams — 2nd place, BetaLabs",
    icon: "/projects/hackmate-icon.png",
    accent: "#7b5bd6", // hackathon purple
    status: "demo",
    category: "AI/ML",
    techStack: ["PLACEHOLDER_STACK_1", "PLACEHOLDER_STACK_2", "PLACEHOLDER_STACK_3"],
    githubUrl: "PLACEHOLDER_GITHUB_URL",
    award: "2nd — BetaLabs",
    stats: [
      { label: "Placement", value: "2nd — BetaLabs" },
      { label: "Type", value: "AI matching platform" },
      { label: "Team Size", value: "4" },
    ],
    overview:
      "An AI-powered platform that helps developers find compatible hackathon teammates, matching on tech stack, experience level, and project interests. Took 2nd place at the BetaLabs Hackathon.",
    architecture:
      "The recommendation engine runs as a multi-step agent pipeline — analyzing profiles and past project history, scoring compatibility, and surfacing ranked collaborator matches to cut down team-formation friction.",
    details: [{ heading: "PLACEHOLDER", body: "PLACEHOLDER detail section." }],
  },
];
