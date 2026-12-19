import Image from "next/image";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import HomeParticleWorld from "@/components/home/HomeParticleWorld";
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
      <HomeParticleWorld />
      <SiteNav />

      <section className="home-hero identity-hero" data-scroll-stage="understand">
        <div className="hero-copy">
          <div className="eyebrow"><i /> COMPUTER SCIENCE STUDENT · SRM UNIVERSITY</div>
          <p className="hero-index">FULL-STACK DEVELOPMENT / PRACTICAL AI &amp; ML / PRODUCT ENGINEERING</p>
          <HeroWordReveal><span className="hero-word">YOGESH</span><br /><em><span className="hero-word">CHHIKARA.</span></em></HeroWordReveal>
          <p className="hero-summary">I’m a computer science student who enjoys exploring how technology works and turning ideas into useful software. I build across web development, AI and complete product workflows.</p>
          <div className="hero-cta">
            <Link className="button-bright" href="/projects">Explore my projects <ArrowUpRight size={17} /></Link>
            <Link className="text-link" href="/contact">Get in touch <ArrowRight size={16} /></Link>
          </div>
          <p className="hero-proof-line">CURIOUS BY NATURE · HANDS-ON BY CHOICE · ALWAYS BUILDING</p>
          <div className="hero-footnote"><span>01 / 04</span><span>SCROLL TO EXPLORE MY WORLD</span></div>
        </div>
      </section>

      <section className="home-focus" data-scroll-stage="plan" data-scroll-reveal>
        <div className="section-topline"><span>WHAT I EXPLORE</span><span>INTERESTS / 02</span></div>
        <h2>I like understanding how things work — <em>then making them useful.</em></h2>
        <div className="focus-words" aria-label="Areas of interest">
          <span>Software engineering</span><i />
          <span>Artificial intelligence</span><i />
          <span>Data and automation</span><i />
          <span>Human-centred experiences</span>
        </div>
      </section>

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

      <section className="home-invite home-potential" data-scroll-stage="improve" data-scroll-reveal>
        <div className="approach-heading">
          <div className="approach-title">
            <span className="eyebrow">WHAT COMES NEXT</span>
            <h2>Early in my journey.<br /><em>Big on building.</em></h2>
          </div>
          <p className="approach-intro">I’m developing the ability to take on bigger problems by learning deeply, experimenting with new tools and building complete products. I care about both the engineering underneath and the experience people actually use.</p>
        </div>
        <div className="approach-content potential-content">
          <p className="potential-statement">I want to keep growing into an engineer who can understand a difficult problem, design the right system and deliver software that makes a meaningful difference.</p>
          <div className="hero-cta">
            <Link className="button-bright" href="/about">More about me <ArrowUpRight size={16} /></Link>
            <Link className="text-link" href="/lab">Explore my tech lab <ArrowRight size={16} /></Link>
          </div>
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
