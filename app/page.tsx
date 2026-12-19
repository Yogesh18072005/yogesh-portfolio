import Image from "next/image";
import dynamic from "next/dynamic";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";

const ExperienceCanvas = dynamic(() => import("@/components/experience/ExperienceCanvas"), {
  ssr: false,
  loading: () => <div className="canvas-fallback" aria-hidden="true" />,
});

const projects = [
  {
    name: "AutoTubeAI",
    tag: "GENERATIVE MEDIA / WORKFLOW ORCHESTRATION",
    desc: "A local-first workspace that connects research, scripting, narration, rendering and review in one production flow.",
    logo: "/project-logos/autotubeai.svg",
    href: "/projects/autotubeai",
    tone: "orange",
  },
  {
    name: "BrandPulse",
    tag: "AI VISIBILITY / BUSINESS INTELLIGENCE",
    desc: "An evidence-led platform for understanding how AI assistants represent a business and where its visibility can improve.",
    logo: "/project-logos/brandpulse.svg",
    href: "/projects/brandpulse",
    tone: "violet",
  },
  {
    name: "ViralCut",
    tag: "AI CREATIVE TOOLING",
    desc: "A video workflow for finding meaningful moments, shaping vertical clips and building polished exports.",
    logo: "/project-logos/viralcut.svg",
    href: "/projects/viralcut",
    tone: "lime",
  },
];

const principles = [
  { number: "01", title: "Understand the problem", text: "Start with the person using the product, the friction they face and the outcome that would actually help." },
  { number: "02", title: "Design the system", text: "Connect interfaces, APIs, data and background work into a flow that can be understood and improved." },
  { number: "03", title: "Make it usable", text: "Treat clarity, feedback, performance and the small interaction details as part of the engineering." },
];

export default function Home() {
  return (
    <main className="site-shell home-page portfolio-world immersive-home">
      <ExperienceCanvas />
      <div className="scene-atmosphere" aria-hidden="true" />
      <div className="world-vignette" aria-hidden="true" />
      <SiteNav />

      <section className="home-hero">
        <div className="hero-grid-glow" />
        <div className="hero-copy">
          <div className="eyebrow"><i /> COMPUTER SCIENCE · FULL-STACK · AI/ML</div>
          <p className="hero-index">INDEPENDENTLY CURIOUS. INTENTIONALLY BUILT.</p>
          <h1>Ideas deserve<br />more than <em>ordinary.</em><br /><span>They deserve engineering.</span></h1>
          <p className="hero-summary">I’m Yogesh Chhikara — a computer science student exploring how thoughtful software, intelligent workflows and strong interfaces can turn useful ideas into real products.</p>
          <div className="hero-cta">
            <Link className="button-bright" href="/projects">Explore selected work <ArrowUpRight size={17} /></Link>
            <Link className="text-link" href="/about">How I think and build <ArrowRight size={16} /></Link>
          </div>
          <div className="hero-footnote"><span>01 / 05</span><span>BUILT AROUND REAL PROBLEMS</span></div>
        </div>

        <div className="hero-art" role="img" aria-label="Abstract geometric engineering sculpture">
          <div className="art-ring ring-a" />
          <div className="art-ring ring-b" />
          <div className="art-orb"><div className="orb-core">Y<span>.</span></div></div>
          <div className="art-cross cross-a" />
          <div className="art-cross cross-b" />
          <div className="art-label label-a">SYSTEMS / 001</div>
          <div className="art-label label-b">IDEAS IN MOTION ↗</div>
          <div className="art-satellite sat-a" />
          <div className="art-satellite sat-b" />
        </div>
        <div className="hero-vertical">DESIGN × ENGINEERING × CURIOSITY</div>
      </section>

      <section className="home-strip" aria-label="Areas of interest">
        <div><span className="strip-number">01</span><strong>Build</strong><small>PRODUCTS WITH PURPOSE</small></div>
        <div><span className="strip-number">02</span><strong>Connect</strong><small>AI / DATA / SYSTEMS</small></div>
        <div><span className="strip-number">03</span><strong>Refine</strong><small>INTERACTION & EXPERIENCE</small></div>
      </section>

      <section className="featured-home">
        <div className="section-topline"><span>SELECTED WORK / PROJECTS</span><Link href="/projects">EXPLORE ALL PROJECTS <ArrowUpRight size={14} /></Link></div>
        <div className="featured-heading">
          <h2>Proof of<br /><em>curiosity.</em></h2>
          <p>Different problem spaces, connected by the same instinct: understand how something works, find the friction and build a more useful way forward.</p>
        </div>
        <div className="home-project-grid">
          {projects.map((project, index) => (
            <Link href={project.href} className={"home-project " + project.tone} key={project.name}>
              <div className="home-project-top"><span>0{index + 1} / SELECTED BUILD</span><ArrowUpRight size={18} /></div>
              <div className="home-project-logo"><Image src={project.logo} alt={project.name + " logo"} width={74} height={74} /></div>
              <div><small>{project.tag}</small><h3>{project.name}<b>.</b></h3><p>{project.desc}</p></div>
              <span className="project-enter">EXPLORE CASE STUDY <ArrowRight size={14} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-invite">
        <div className="approach-heading">
          <div className="approach-title">
            <span className="eyebrow">THE ENGINEERING APPROACH</span>
            <h2>Think clearly.<br /><em>Build deliberately.</em></h2>
          </div>
          <p className="approach-intro">Good software is more than a working screen. It is a chain of decisions — from understanding a problem to designing a dependable system and making the result feel effortless to use.</p>
        </div>
        <div className="approach-content">
          <div className="approach-grid">
            {principles.map((item) => (
              <article className="approach-card" key={item.number}>
                <span className="approach-number">{item.number}<i /></span>
                <span className="approach-kicker">PRINCIPLE</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="approach-card-index">ENGINEERING / {item.number}</span>
              </article>
            ))}
          </div>
          <Link className="button-bright" href="/about">More about my approach <ArrowUpRight size={16} /></Link>
        </div>
      </section>

      <footer className="site-footer">
        <Link href="/" className="footer-brand">Y<span>.</span></Link>
        <span>BUILT WITH INTENT · © 2026</span>
        <div><Link href="/projects">PROJECTS</Link><Link href="/lab">TECH LAB</Link><Link href="/contact">CONTACT</Link><a href="https://github.com/Yogesh18072005" target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={15} /></a></div>
      </footer>
    </main>
  );
}
