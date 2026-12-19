import Image from "next/image";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import HomeSystemVisual from "@/components/home/HomeSystemVisual";
import HomeScrollEffects from "@/components/home/HomeScrollEffects";
import HeroWordReveal from "@/components/home/HeroWordReveal";


const projects = [
  {
    name: "AutoTubeAI",
    tag: "FULL-STACK PRODUCT / VIDEO WORKFLOW",
    desc: "A local-first tool for taking a video from topic research and script to narration, visuals, rendering and review.",
    proof: "Shows: workflow orchestration · APIs · background jobs · media processing",
    logo: "/project-logos/autotubeai.svg",
    href: "/projects/autotubeai",
    tone: "orange",
  },
  {
    name: "BrandPulse",
    tag: "AI / DATA / BUSINESS INTELLIGENCE",
    desc: "A platform that examines how AI assistants describe a business, highlights visibility gaps and organizes evidence-backed improvements.",
    proof: "Shows: AI integrations · data analysis · evidence-led reporting",
    logo: "/project-logos/brandpulse.svg",
    href: "/projects/brandpulse",
    tone: "violet",
  },
  {
    name: "ViralCut",
    tag: "VIDEO TOOLING / CREATIVE WORKFLOWS",
    desc: "A tool for turning long videos into short clips through transcription, moment discovery, vertical reframing, captions and export.",
    proof: "Shows: transcription · media processing · interactive editing",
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
    <main id="main-content" className="site-shell home-page portfolio-world immersive-home">
      <HomeScrollEffects />
      <SiteNav />

      <section className="home-hero" data-scroll-stage="understand">
        <div className="hero-grid-glow" />
        <div className="hero-copy">
          <div className="eyebrow"><i /> COMPUTER SCIENCE · FULL-STACK · AI/ML</div>
          <p className="hero-index">FULL-STACK DEVELOPMENT · PRACTICAL AI/ML · PRODUCT ENGINEERING</p>
          <HeroWordReveal><span className="hero-word" style={{ animationDelay: "0ms" }}>I build</span>{" "}<span className="hero-word" style={{ animationDelay: "45ms" }}>software</span><br /><span className="hero-word" style={{ animationDelay: "90ms" }}>that makes</span>{" "}<em><span className="hero-word" style={{ animationDelay: "135ms" }}>real work</span></em><br /><span className="hero-word" style={{ animationDelay: "180ms" }}>easier.</span></HeroWordReveal>
          <p className="hero-summary">I’m Yogesh Chhikara. I turn problems into usable web products by designing interfaces, building APIs, connecting data and AI tools, and testing complete workflows.</p>
          <div className="hero-cta">
            <Link className="button-bright" href="/projects">Explore selected work <ArrowUpRight size={17} /></Link>
            <Link className="text-link" href="/contact">Contact me <ArrowRight size={16} /></Link>
          </div>
          <p className="hero-proof-line">THREE PROJECTS · THREE PROBLEM SPACES · ONE END-TO-END APPROACH</p>
          <div className="hero-footnote"><span>01 / 05</span><span>FROM PROBLEM DEFINITION TO TESTED PRODUCT</span></div>
        </div>

        <div className="hero-art" aria-label="An example video workflow, from research through final review">
          <div className="hero-workflow-card">
            <div className="hero-workflow-head">
              <span><i /> A VIDEO, FROM IDEA TO REVIEW</span>
              <b>WORKFLOW / 01</b>
            </div>
            <div className="hero-workflow-body">
              <div className="workflow-source">
                <span className="workflow-source-icon">01</span>
                <div><b>Start with an idea</b><small>Choose a topic worth explaining</small></div>
              </div>
              <div className="workflow-route" aria-hidden="true"><i /><i /><i /><i /><i /></div>
              <div className="workflow-stages">
                <div className="workflow-stage stage-done"><span>02</span><b>Research</b><small>Find useful facts</small></div>
                <div className="workflow-stage stage-done"><span>03</span><b>Script</b><small>Shape the story</small></div>
                <div className="workflow-stage stage-active"><span>04</span><b>Voice & visuals</b><small>Make it engaging</small></div>
                <div className="workflow-stage"><span>05</span><b>Render</b><small>Put it together</small></div>
                <div className="workflow-stage"><span>06</span><b>Review</b><small>Check the result</small></div>
              </div>
            </div>
            <div className="hero-workflow-foot"><span>ONE CONNECTED PROCESS</span><strong>IDEA <i /> FINISHED VIDEO</strong></div>
          </div>
          <p className="hero-art-caption">A REAL EXAMPLE FROM AUTOTUBEAI</p>
        </div>
      </section>

      <section className="home-strip" aria-label="Areas of interest" data-scroll-reveal>
        <div><span className="strip-number">01</span><strong>Build</strong><small>PRODUCTS WITH PURPOSE</small></div>
        <div><span className="strip-number">02</span><strong>Connect</strong><small>AI / DATA / SYSTEMS</small></div>
        <div><span className="strip-number">03</span><strong>Refine</strong><small>INTERACTION & EXPERIENCE</small></div>
      </section>

      <div className="home-process-section" data-scroll-stage="plan" data-scroll-reveal>
        <HomeSystemVisual />
      </div>

      <section className="featured-home" data-scroll-stage="build" data-scroll-reveal>
        <div className="section-topline"><span>SELECTED WORK / PROJECTS</span><Link href="/projects">EXPLORE ALL PROJECTS <ArrowUpRight size={14} /></Link></div>
        <div className="featured-heading">
          <h2>Proof of<br /><em>curiosity.</em></h2>
          <p>Different problem spaces, connected by the same instinct: understand how something works, find the friction and build a more useful way forward.</p>
        </div>
        <div className="home-project-grid">
          {projects.map((project, index) => (
            <Link href={project.href} className={"home-project " + project.tone} key={project.name} data-scroll-reveal>
              <div className="home-project-top"><span>0{index + 1} / SELECTED BUILD</span><ArrowUpRight size={18} /></div>
              <div className="home-project-logo"><Image src={project.logo} alt={project.name + " logo"} width={74} height={74} /></div>
              <div><small>{project.tag}</small><h3>{project.name}<b>.</b></h3><p>{project.desc}</p><span className="home-project-proof">{project.proof}</span></div>
              <span className="project-enter">EXPLORE CASE STUDY <ArrowRight size={14} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-invite" data-scroll-stage="improve" data-scroll-reveal>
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
              <article className="approach-card" key={item.number} data-scroll-reveal>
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
