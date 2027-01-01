export const resumeData = {
  name: "Yogesh Chhikara",
  title: "Full-Stack Developer · AI/ML Enthusiast · B.Tech Computer Science",
  email: "yogesh.chhikara@example.com",
  phone: "+91-XXXXXXXXXX",
  location: "Sonipat, Haryana, India",
  links: {
    github: "https://github.com/Yogesh18072005",
    linkedin: "https://linkedin.com/in/yogesh-chhikara",
    portfolio: "https://yogesh-chhikara.dev",
  },
  summary:
    "B.Tech Computer Science student at SRM University Sonipat with hands-on experience building full-stack applications, AI-assisted workflows, and creative tooling. Passionate about understanding complex systems, designing clean architectures, and delivering software that solves real problems. 2-month internship at C.A.G working with MERN stack, Next.js, REST APIs, and UI development. Currently building independent projects exploring workflow orchestration, AI visibility platforms, and video editing tooling.",
  education: [
    {
      degree: "B.Tech Computer Science & Engineering",
      institution: "SRM University, Sonipat",
      period: "2023 — 2027",
      details: [
        "Core coursework: Data Structures, Algorithms, Operating Systems, Database Systems, Computer Networks",
        "Relevant projects: Full-stack web applications, AI/ML model integration, system design",
      ],
    },
  ],
  experience: [
    {
      role: "Software Development Intern",
      company: "C.A.G",
      period: "2 Months",
      location: "Remote / On-site",
      description:
        "Worked with the MERN stack, Next.js, REST APIs, and user-interface development. Contributed to building and maintaining web applications with focus on clean code practices and responsive design.",
      highlights: [
        "Built and maintained RESTful APIs using Node.js and Express",
        "Developed responsive UI components with React and Next.js",
        "Collaborated on database design and optimization with MongoDB",
        "Participated in code reviews and agile development practices",
      ],
    },
  ],
  projects: [
    {
      name: "AutoTubeAI",
      tagline: "Local-first video production workflow orchestration",
      description:
        "A single-user, locally run AI-assisted content production workspace coordinating research, scripts, narration, visuals, rendering, and review — with explicit approval gates before publishing.",
      stack: ["Next.js", "React", "FastAPI", "Pydantic", "Celery", "Redis", "SQLite", "FFmpeg"],
      highlights: [
        "Designed 4-stage workflow: Research → Voice & Media → Render → Review",
        "Separated long-running production work from interactive dashboard via background workers",
        "Kept provider integrations configurable; hosted services as optional",
        "Local-first, single-user architecture avoiding unnecessary account complexity",
      ],
      repo: "https://github.com/Yogesh18072005/AutoTubeAI-Advanced",
      liveDemo: null,
    },
    {
      name: "BrandPulse",
      tagline: "Evidence-backed AI visibility & business intelligence platform",
      description:
        "Platform that studies how AI assistants represent a business, diagnoses visibility gaps, and organizes evidence-backed interventions through a 5-stage audit architecture.",
      stack: ["Next.js", "React", "TypeScript", "Clerk", "Supabase", "PostgreSQL", "Gemini", "Ollama"],
      highlights: [
        "Built 5 modular audit engines: Business Understanding → Buyer Intent → AI Observation → Evidence Diagnosis → Interventions",
        "Preserved source evidence and audit lineage instead of relying on transient AI responses",
        "Validated generated buyer questions against known entities and linked evidence",
        "Server-side credential management for provider APIs and database access",
      ],
      repo: "https://github.com/Yogesh18072005/Brandplus",
      liveDemo: null,
    },
    {
      name: "ViralCut",
      tagline: "Local-first AI video editing workflow for short-form content",
      description:
        "Turns long recordings into candidate clips through transcription, AI-assisted moment discovery, vertical reframing, animated captions, and FFmpeg rendering — with per-clip re-rendering.",
      stack: ["React", "Vite", "TypeScript", "Node.js", "Express", "Python", "faster-whisper", "FFmpeg"],
      highlights: [
        "Local transcription via faster-whisper as default (no hosted API required)",
        "Flexible OpenAI-compatible model provider configuration",
        "Conservative fallbacks for uncertain visual region detection",
        "Job history persistence with per-clip retry to avoid re-running full pipeline",
      ],
      repo: "https://github.com/Yogesh18072005/ViralCut",
      liveDemo: null,
    },
  ],
  skills: {
    languages: ["TypeScript", "JavaScript", "Python", "SQL", "HTML/CSS"],
    frontend: ["React", "Next.js", "Vite", "Tailwind CSS", "Lucide React", "Three.js"],
    backend: ["Node.js", "Express", "FastAPI", "REST APIs", "GraphQL (basics)"],
    databases: ["PostgreSQL", "Supabase", "SQLite", "MongoDB", "Redis"],
    ai_ml: ["Gemini API", "Ollama (local LLMs)", "Whisper/faster-whisper", "OpenAI-compatible APIs", "LangChain (basics)"],
    devops: ["Docker", "Git/GitHub", "Celery", "Background Job Processing", "Vercel"],
    tools: ["VS Code", "Git", "Postman", "Figma (basics)", "Chrome DevTools"],
    concepts: [
      "System Design",
      "Workflow Orchestration",
      "AI/ML Integration Patterns",
      "Background Processing",
      "Local-First Architecture",
      "Evidence-Based AI Systems",
      "Clean Architecture",
      "Responsive Design",
    ],
  },
  certifications: [
    // Add certifications if any
  ],
  interests: [
    "Building AI-assisted developer tools",
    "Workflow orchestration & automation",
    "Local-first software architecture",
    "Human-computer interaction",
    "Open source contribution",
  ],
};

export type ResumeData = typeof resumeData;