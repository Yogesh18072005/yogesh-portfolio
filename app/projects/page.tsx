import Image from "next/image";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects — Yogesh Chhikara",
  description: "Selected full-stack, AI workflow and creative tooling projects by Yogesh Chhikara.",
};

const projects = [
  {
    slug: "autotubeai",
    name: "AutoTubeAI",
    tag: "GENERATIVE MEDIA / WORKFLOW ORCHESTRATION",
    desc: "A single-user, locally run workspace that coordinates research, scripts, optional narration, video rendering, thumbnails and review.",
    logo: "/project-logos/autotubeai.svg",
    stack: "Next.js · FastAPI · Celery · Redis · SQLite · FFmpeg",
    note: "Local-first production workflow",
    tone: "orange",
  },
  {
    slug: "brandpulse",
    name: "BrandPulse",
    tag: "AI VISIBILITY / BUSINESS INTELLIGENCE",
    desc: "An evidence-backed platform that studies how AI assistants represent a business, diagnoses visibility gaps and organizes possible interventions.",
    logo: "/project-logos/brandpulse.svg",
    stack: "Next.js · React · TypeScript · Clerk · Supabase · Gemini",
    note: "Five-stage audit architecture",
    tone: "violet",
  },
  {
    slug: "viralcut",
    name: "ViralCut",
    tag: "AI CREATIVE TOOLING",
    desc: "A video editing workflow for transcription, AI-assisted moment discovery, vertical reframing, animated captions and export.",
    logo: "/project-logos/viralcut.svg",
    stack: "React · Vite · TypeScript · Node · Python · Whisper · FFmpeg",
    note: "Local transcription and clip workflow",
    tone: "lime",
  },
];

export default function Projects() {
  return (
    <main className="page-wrap">
      <SiteNav />
      <header className="page-hero">
        <div className="page-kicker">02 / SELECTED ENGINEERING BUILDS</div>
        <h1 className="page-title">Different problems.<br /><em>One curiosity.</em></h1>
        <p className="page-lede">These projects explore different parts of software engineering — orchestration, evidence-backed AI workflows and creative tooling. Open a case study to see the problem, the system and the implementation boundaries.</p>
      </header>

      <section className="page-body">
        <div className="projects-list">
          {projects.map((project, index) => (
            <Link className={"project-row " + project.tone} href={"/projects/" + project.slug} key={project.slug}>
              <Image src={project.logo} alt={project.name + " logo"} width={82} height={82} />
              <div>
                <small>0{index + 1} / {project.tag}</small>
                <h2>{project.name}</h2>
                <p>{project.desc}</p>
                <p>{project.stack}</p>
                <span className="inline-link">{project.note} <ArrowRight size={14} /></span>
              </div>
              <ArrowUpRight size={22} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <Link href="/" className="footer-brand">Y<span>.</span></Link>
        <span>PROJECT INDEX / 03 BUILDS</span>
        <Link href="/contact">START A CONVERSATION <ArrowUpRight size={14} /></Link>
      </footer>
    </main>
  );
}
