import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import { ArrowUpRight, Code2, Layers3, Workflow } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — Yogesh Chhikara",
  description: "The background, engineering interests and approach behind Yogesh Chhikara’s software projects.",
};

const capabilities = [
  { title: "Full-stack development", detail: "Building connected web experiences, APIs and application workflows.", icon: Code2 },
  { title: "AI / ML exploration", detail: "Working with model-backed features, retrieval workflows and practical automation.", icon: Workflow },
  { title: "System thinking", detail: "Connecting data, services, background processing and user-facing feedback.", icon: Layers3 },
];

const focusAreas = [
  "Frontend engineering & interaction design",
  "Backend APIs and application architecture",
  "AI-assisted workflows and integrations",
  "Automation, reliability and product usability",
];

export default function About() {
  return (
    <main className="page-wrap">
      <SiteNav />
      <header className="page-hero">
        <div className="page-kicker">01 / THE PERSON BEHIND THE BUILDS</div>
        <h1 className="page-title">Curiosity is my<br /><em>starting point.</em></h1>
        <p className="page-lede">I’m Yogesh Chhikara, a computer science student interested in the space where software engineering, intelligent systems and thoughtful product experiences meet.</p>
      </header>

      <section className="page-body">
        <div className="about-grid">
          <article className="content-panel">
            <div className="page-kicker">THE WAY I APPROACH SOFTWARE</div>
            <h2>From an idea to something people can use.</h2>
            <p>I enjoy taking a broad idea, breaking it into understandable parts and connecting those parts into a working product. My projects have taken me through full-stack development, AI-powered workflows, automation and creative applications.</p>
            <p>I’m interested in the decisions behind the interface just as much as the interface itself: how data moves, how services communicate, how long-running work is handled and how a person understands what the system is doing.</p>
            <p>I don’t see learning as separate from building. Each project is a chance to test an idea, understand a trade-off and improve the way I approach the next problem.</p>
            <div className="skill-list">
              {focusAreas.map((area) => <div className="skill-chip" key={area}>{area}</div>)}
            </div>
          </article>

          <aside className="content-panel">
            <div className="page-kicker">BACKGROUND</div>
            <h2>Experience & education</h2>
            <div className="timeline-item">
              <span>2023 — 2027</span>
              <strong>B.Tech · Computer Science & Engineering</strong>
              <p>SRM University, Sonipat</p>
            </div>
            <div className="timeline-item">
              <span>SOFTWARE DEVELOPMENT INTERNSHIP · 2 MONTHS</span>
              <strong>C.A.G</strong>
              <p>Worked with the MERN stack, Next.js, REST APIs and user-interface development.</p>
            </div>
            <div className="timeline-item">
              <span>ONGOING</span>
              <strong>Independent projects & learning</strong>
              <p>Building practical applications while strengthening software engineering and AI/ML fundamentals.</p>
            </div>
            <Link className="inline-link" href="/projects">Explore the projects <ArrowUpRight size={15} /></Link>
          </aside>
        </div>

        <div className="about-grid" style={{ marginTop: 24 }}>
          {capabilities.map(({ title, detail, icon: Icon }) => (
            <article className="content-panel" key={title}>
              <Icon size={22} aria-hidden="true" />
              <h2>{title}</h2>
              <p>{detail}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <Link href="/" className="footer-brand">Y<span>.</span></Link>
        <span>ABOUT / 01</span>
        <Link href="/contact">LET’S CONNECT ↗</Link>
      </footer>
    </main>
  );
}
