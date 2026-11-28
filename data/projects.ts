export type ProjectStatus = "online" | "offline" | "demo" | "locked";

export interface ProjectStat {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string; // MOTD-style one-liner / category sub-bar
  icon?: string; // path to thumbnail (server icon, square)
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
    slug: "depthwizard",
    name: "DepthWizard",
    tagline: "3D terrain reconstruction and change detection from satellite imagery",
    icon: "/gui/projects/depthwizard/icon.png",
    accent: "#587bb8",
    status: "demo",
    category: "AI/ML",
    techStack: ["Python", "FastAPI", "Celery", "PostgreSQL", "Redis", "React", "Three.js"],
    liveUrl: "https://depthwizard-topaz.vercel.app",
    githubUrl: "https://github.com/blakc-coffee/depthwizard",
    screenshots: [
      "/gui/projects/depthwizard/screenshot-terrain.png",
      "/gui/projects/depthwizard/screenshot-before-disaster.png",
      "/gui/projects/depthwizard/screenshot-after-disaster.png",
      "/gui/projects/depthwizard/screenshot-difference-map.png",
      "/gui/projects/depthwizard/screenshot-river-silt.png",
    ],
    stats: [
      { label: "Input", value: "Satellite imagery" },
      { label: "Output", value: "3D terrain and elevation-change maps" },
    ],
    overview:
      "A geospatial ML platform that reconstructs 3D terrain from satellite imagery. Upload images from two dates to see where estimated elevation changed, or use the river silt analysis view to inspect areas that may need dredging. The comparison view uses the source data to distinguish relative height changes from absolute elevation measurements.",
    architecture:
      "A FastAPI backend queues reconstruction and comparison jobs with Celery and Redis. PostgreSQL stores job metadata, and a React frontend uses Three.js to display the terrain.",
    details: [],
  },
  {
    slug: "sluice",
    name: "Sluice",
    tagline: "Air-gapped security log ingestion and OCSF normalization",
    icon: "/gui/projects/sluice/icon.jpeg",
    accent: "#348e89",
    status: "demo",
    category: "Security",
    techStack: ["Go", "Python", "OCSF", "SQLite", "Apache Parquet", "Bubble Tea", "Docker Compose"],
    githubUrl: "https://github.com/dark-14100/sluice",
    screenshots: [
      "/gui/projects/sluice/screenshot-lineage.png",
      "/gui/projects/sluice/screenshot-event-detail.png",
      "/gui/projects/sluice/screenshot-review.png",
      "/gui/projects/sluice/screenshot-parsers.png",
      "/gui/projects/sluice/screenshot-identity.png",
      "/gui/projects/sluice/screenshot-vault.png",
    ],
    stats: [
      { label: "Deployment", value: "Air-gapped" },
      { label: "Schema", value: "OCSF 1.1.0" },
    ],
    overview:
      "A security log pipeline built for the NTRO problem statement at Smart India Hackathon 2026. Sluice saves each raw record in a tamper-evident, append-only vault before acknowledging it, then normalizes recognized events into OCSF. It quarantines unfamiliar formats and can replay those records after an analyst approves a parser. An offline bundle lets teams deploy the pipeline on an air-gapped host.",
    details: [],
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
    slug: "guitarcolor",
    name: "Guitar Light Painter",
    tagline: "Webcam light painting driven by live guitar",
    accent: "#ca53b4",
    status: "demo",
    category: "Frontend",
    techStack: ["TypeScript", "Vite", "MediaPipe", "Web Audio API", "Pitchy"],
    liveUrl: "https://guitarcolor.vercel.app",
    githubUrl: "https://github.com/dark-14100/guitarcolor",
    screenshots: [
      "/gui/projects/guitarcolor/screenshot-light-trails.png",
      "/gui/projects/guitarcolor/screenshot-chord-bloom.png",
    ],
    stats: [
      { label: "Input", value: "Webcam and microphone" },
      { label: "Runtime", value: "Browser" },
    ],
    overview:
      "A browser-based visual instrument that turns guitar playing into neon light trails. MediaPipe follows the fretting hand and assigns each finger its own color, while microphone analysis detects notes and makes strummed chords bloom into labeled flashes. The hand model and audio processing run locally in the browser.",
    details: [],
  },
  {
    slug: "timer",
    name: "Timers",
    tagline: "Minimal focus timer and stopwatch with session-based XP",
    accent: "#6d83b5",
    status: "demo",
    category: "Frontend",
    techStack: ["HTML", "CSS", "JavaScript", "Web Storage API"],
    liveUrl: "https://timer-vert-chi.vercel.app",
    githubUrl: "https://github.com/dark-14100/timer",
    screenshots: [
      "/gui/projects/timer/screenshot-focus.png",
      "/gui/projects/timer/screenshot-stopwatch.png",
    ],
    stats: [
      { label: "Modes", value: "Focus timer and stopwatch" },
      { label: "Storage", value: "Browser local storage" },
    ],
    overview:
      "A fullscreen focus timer and stopwatch with keyboard controls, custom durations, and lap tracking. Focus sessions earn XP from time spent working, with a bonus for uninterrupted sessions. Session history stays in the browser, and a recently closed tab can resume an active focus session.",
    details: [],
  },
  {
    slug: "hackmate",
    name: "Hackmate",
    tagline: "AI compatibility-matching for hackathon teams — 2nd place, BetaLabs",
    accent: "#7b5bd6", // hackathon purple
    status: "demo",
    category: "AI/ML",
    techStack: ["React", "Vite", "Firebase", "FastAPI", "Sentence Transformers", "FAISS"],
    githubUrl: "https://github.com/dark-14100/hackmate-testing",
    award: "2nd — BetaLabs",
    stats: [
      { label: "Placement", value: "2nd — BetaLabs" },
      { label: "Type", value: "AI matching platform" },
      { label: "Team Size", value: "4" },
    ],
    overview:
      "An AI-powered team finder for hackathons that helps solo participants discover teams and team leads find people with complementary skills. It ranks matches by skills and interests, explains each compatibility score, and lets participants send and respond to invitations as rosters change. Took second place at the BetaLabs Hackathon.",
    architecture:
      "A FastAPI service embeds profiles with Sentence Transformers and searches them with FAISS. The React frontend uses Firebase for authentication and live Firestore updates to profiles, rosters, and invitations.",
    details: [{ heading: "PLACEHOLDER", body: "PLACEHOLDER detail section." }],
  },
];
