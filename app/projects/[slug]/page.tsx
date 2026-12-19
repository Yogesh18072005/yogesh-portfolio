import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import { ArrowLeft, ArrowUpRight, CheckCircle2, GitBranch, Layers3 } from "lucide-react";
import InspectPanel from "@/components/inspect/InspectPanel";

const projects = {
  autotubeai: {
    name: "AutoTubeAI",
    tag: "GENERATIVE MEDIA / WORKFLOW ORCHESTRATION",
    logo: "/project-logos/autotubeai.svg",
    description: "A single-user, locally run AI-assisted content production workspace. It brings the stages of a video workflow into one place while keeping review and approval visible.",
    problem: "Producing a video involves several separate jobs: researching a topic, shaping a script, creating narration, assembling visuals, rendering media and preparing metadata. The challenge is coordinating those stages without losing track of progress or allowing an unfinished draft to move straight to publishing.",
    workflow: [
      ["01", "Research & script", "Create a research brief from source discovery and generate a structured script for review."],
      ["02", "Voice & media", "Generate optional narration and prepare visual assets using configured providers and local resources."],
      ["03", "Render & package", "Use background processing to create a multi-scene video draft, thumbnail and SEO metadata."],
      ["04", "Review & approval", "Keep the result in a review workflow. Publishing is gated behind explicit approval and platform connection."],
    ],
    engineering: "The main application combines a Next.js creator dashboard, a FastAPI production API, Redis/Celery background processing and SQLite persistence. FFmpeg handles the starter video-rendering workflow. The repository also retains an optional Java Spring Boot migration track. Docker is optional for normal local development.",
    decisions: [
      "Keep the primary workflow local-first and single-user rather than adding unnecessary account complexity.",
      "Separate long-running production work from the interactive dashboard with a background worker.",
      "Keep provider integrations configurable and treat hosted voice or media services as optional.",
      "Make review an explicit boundary before any external publishing action.",
    ],
    boundaries: "The repository README describes the current renderer as a starter multi-scene text-card renderer, not a full nonlinear video editor. Output quality and available visual adapters depend on the selected style and installed runtime. Research references still require human fact-checking.",
    stack: ["Next.js", "React", "FastAPI", "Pydantic", "Celery", "Redis", "SQLite", "FFmpeg"],
    repo: "https://github.com/Yogesh18072005/AutoTubeAI-Advanced",
  },
  brandpulse: {
    name: "BrandPulse",
    tag: "AI VISIBILITY / BUSINESS INTELLIGENCE",
    logo: "/project-logos/brandpulse.svg",
    description: "An evidence-backed platform designed to help businesses understand how AI assistants represent their brand, identify visibility gaps and prioritize improvements.",
    problem: "When customers discover businesses through AI-generated answers, a brand needs more than a simple mention count. It needs to understand which business facts support an answer, what buyer questions are being asked and where the evidence or visibility is missing.",
    workflow: [
      ["01", "Business understanding", "Crawl a business website and extract structured entities with source-linked evidence."],
      ["02", "Buyer intent", "Generate and validate buyer questions against the business context and evidence."],
      ["03", "AI observation", "Run the frozen questions against a configured answer provider and store responses, mentions and citations."],
      ["04", "Evidence diagnosis", "Compare observations with the collected business evidence and identify supported gaps."],
      ["05", "Interventions", "Create prioritized, evidence-linked recommendations that can move through an approval and execution workflow."],
    ],
    engineering: "The repository describes a Next.js, React and TypeScript application backed by Clerk and Supabase/PostgreSQL. A background queue and worker coordinate the five audit engines, while the report is assembled from persisted audit lineage. Gemini supports answer observation and analysis; Engine 02 can optionally use local Ollama.",
    decisions: [
      "Keep the audit stages modular so each engine has a clear responsibility.",
      "Preserve source evidence and audit lineage instead of relying on a single transient AI response.",
      "Validate generated buyer questions against known entities and linked evidence.",
      "Keep provider credentials and privileged database access on the server.",
    ],
    boundaries: "AI observations and generated recommendations are evidence to inspect, not guarantees of how every assistant or customer will behave. Live authentication, database, provider and billing integrations require their configured credentials and end-to-end verification.",
    stack: ["Next.js", "React", "TypeScript", "Clerk", "Supabase", "PostgreSQL", "Gemini", "Ollama"],
    repo: "https://github.com/Yogesh18072005/Brandplus",
  },
  viralcut: {
    name: "ViralCut",
    tag: "AI CREATIVE TOOLING",
    logo: "/project-logos/viralcut.svg",
    description: "A local-first short-form editing workflow that turns long recordings into candidate clips with transcription, AI-assisted moment discovery, reframing and captions.",
    problem: "Finding useful moments in a long recording can involve repeatedly scrubbing through footage, checking context, choosing a crop and rebuilding captions. ViralCut explores how those repetitive steps can be brought into a reviewable editing pipeline.",
    workflow: [
      ["01", "Ingest & transcribe", "Accept a local video or supported public source and create word-timestamped transcription with local Whisper."],
      ["02", "Find moments", "Use a configured OpenAI-compatible model to identify distinct, self-contained candidate moments with an explanation."],
      ["03", "Compose", "Choose a vertical layout, framing mode, caption preset, title card, outro and optional watermark."],
      ["04", "Render & review", "Assemble clips with FFmpeg, inspect the results and retry an individual clip when needed."],
    ],
    engineering: "The documented stack uses a React/Vite/TypeScript frontend, a Node/Express backend, Python-based faster-whisper transcription and FFmpeg media processing. Optional visual analysis can guide composition when a compatible vision model is configured; uncertain detections fall back to safer layouts.",
    decisions: [
      "Use local transcription as the default so speech processing does not require a hosted transcription API.",
      "Keep model-provider configuration flexible through an OpenAI-compatible interface.",
      "Use conservative fallbacks when visual region detection is uncertain.",
      "Persist job history and support per-clip re-rendering to avoid repeating every earlier stage.",
    ],
    boundaries: "AI moment scores are editorial diagnostics, not predictions of views or retention. Visual guidance is based on sampled frames rather than continuous object tracking. Some integrations, such as Pexels B-roll, require an optional API key.",
    stack: ["React", "Vite", "TypeScript", "Node.js", "Express", "Python", "faster-whisper", "FFmpeg"],
    repo: "https://github.com/Yogesh18072005/ViralCut",
  },
} as const;

type ProjectSlug = keyof typeof projects;
type Project = (typeof projects)[ProjectSlug];

function getProject(slug: string): Project | undefined {
  return Object.prototype.hasOwnProperty.call(projects, slug)
    ? projects[slug as ProjectSlug]
    : undefined;
}

export function generateStaticParams() {
  return Object.keys(projects).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found — Yogesh Chhikara" };
  return {
    title: project.name + " — Projects by Yogesh Chhikara",
    description: project.description,
  };
}

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <main id="main-content" className="page-wrap page-case-study">
      <SiteNav />
      <header className="page-hero">
        <Link className="back-link" href="/projects"><ArrowLeft size={14} /> ALL PROJECTS</Link>
        <div className="page-kicker">CASE STUDY / {project.tag}</div>
        <h1 className="page-title">{project.name}<em>.</em></h1>
        <p className="page-lede">{project.description}</p><div className="route-hero-meta"><span>CASE STUDY / VERIFIED REPOSITORY</span><span>{project.stack.slice(0, 3).join(" · ")}</span><span>INSPECT THE SYSTEM ↓</span></div>
      </header>

      <section className="page-body">
        <InspectPanel eyebrow={project.name + " / CASE STUDY NOTES"} title="Inspect the implementation boundary" decision="Describe the problem and workflow before presenting a technology list." tradeoff="Separate documented capabilities from optional integrations, configured services and planned work." implementation={project.engineering} evidence={`Source repository: ${project.repo}. Runtime performance, end-to-end behaviour and independent feature verification: not measured yet.`}/>
        <div className="project-detail">
          <div className="detail-logo"><Image src={project.logo} alt={project.name + " logo"} width={160} height={160} /></div>
          <div className="content-panel">
            <div className="page-kicker">THE PROBLEM SPACE</div>
            <h2>Why this exists</h2>
            <p>{project.problem}</p>

            <div className="page-kicker" style={{ marginTop: 34 }}>THE WORKFLOW</div>
            <h2>How the system comes together</h2>
            <div>
              {project.workflow.map(([number, title, detail]) => (
                <div className="timeline-item" key={number}>
                  <span>{number} / STAGE</span>
                  <strong>{title}</strong>
                  <p>{detail}</p>
                </div>
              ))}
            </div>

            <div className="page-kicker" style={{ marginTop: 34 }}>ENGINEERING APPROACH</div>
            <h2>Architecture & decisions</h2>
            <p>{project.engineering}</p>
            <ul>
              {project.decisions.map((decision) => <li key={decision}>{decision}</li>)}
            </ul>

            <div className="page-kicker" style={{ marginTop: 34 }}>IMPLEMENTATION NOTES</div>
            <p>{project.boundaries}</p>

            <div className="detail-meta">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
            <div className="detail-links">
              <a href={project.repo} target="_blank" rel="noreferrer"><GitBranch size={15} /> OPEN GITHUB REPOSITORY <ArrowUpRight size={15} /></a>
              <Link href="/projects"><Layers3 size={15} /> MORE PROJECTS <ArrowUpRight size={15} /></Link>
              <Link href="/contact"><CheckCircle2 size={15} /> GET IN TOUCH <ArrowUpRight size={15} /></Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <Link href="/" className="footer-brand">Y<span>.</span></Link>
        <span>{project.name.toUpperCase()} / CASE STUDY</span>
        <Link href="/contact">CONTACT ↗</Link>
      </footer>
    </main>
  );
}
