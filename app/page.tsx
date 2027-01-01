import Image from "next/image";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";

const projects = [
  {
    name: "AutoTubeAI",
    tag: "GENERATIVE MEDIA / WORKFLOW ORCHESTRATION",
    desc: "A local-first workspace connecting research, scripting, optional narration, rendering and human review.",
    logo: "/project-logos/autotubeai.svg",
    href: "/projects/autotubeai",
    tone: "orange",
    screenshot: null,
    placeholder: "Real product screenshot not present in the repository",
  },
  {
    name: "BrandPulse",
    tag: "AI VISIBILITY / BUSINESS INTELLIGENCE",
    desc: "An evidence-led platform for understanding how AI assistants represent a business and where visibility can improve.",
    logo: "/project-logos/brandpulse.svg",
    href: "/projects/brandpulse",
    tone: "bronze",
    screenshot: "https://raw.githubusercontent.com/Yogesh18072005/Brandplus/960de5f7070b59235af0760722e0c47b72364365/.impeccable/review/desktop.png",
    placeholder: "",
  },
  {
    name: "ViralCut",
    tag: "AI CREATIVE TOOLING",
    desc: "A video workflow for transcription, moment discovery, vertical reframing, animated captions and export.",
    logo: "/project-logos/viralcut.svg",
    href: "/projects/viralcut",
    tone: "silver",
    screenshot: null,
    placeholder: "Real product screenshot not present in the repository",
  },
];

const systems = [
  {
    name: "AutoTubeAI",
    note: "Long-form production workflow",
    stages: ["Research", "Script", "Render", "Human approval"],
    evidence: "apps/api/app/worker.py",
    repo: "https://github.com/Yogesh18072005/AutoTubeAI-Advanced/blob/main/apps/api/app/worker.py",
  },
  {
    name: "BrandPulse",
    note: "Evidence-backed audit pipeline",
    stages: ["Business context", "Queue", "Evidence diagnosis", "Report"],
    evidence: "lib/queue/process-next-job.ts",
    repo: "https://github.com/Yogesh18072005/Brandplus/blob/main/lib/queue/process-next-job.ts",
  },
  {
    name: "ViralCut",
    note: "Local-first clip pipeline",
    stages: ["Video", "Transcription", "Moments", "Rendered clips"],
    evidence: "server/src/pipeline.ts",
    repo: "https://github.com/Yogesh18072005/ViralCut/blob/main/server/src/pipeline.ts",
  },
];

const principles = [
  {
    number: "01",
    title: "Make long-running work observable",
    text: "Show stages and progress instead of leaving people guessing what a background job is doing.",
    evidence: "AutoTubeAI checkpoints and stage updates",
    href: "https://github.com/Yogesh18072005/AutoTubeAI-Advanced/blob/main/apps/api/app/worker.py",
  },
  {
    number: "02",
    title: "Design for interruption and recovery",
    text: "Persist useful state, make retries deliberate and recover durable work instead of blindly starting over.",
    evidence: "ViralCut job persistence and restart handling",
    href: "https://github.com/Yogesh18072005/ViralCut/blob/main/server/src/store.ts",
  },
  {
    number: "03",
    title: "Keep complex workflows in clear stages",
    text: "Give each stage a responsibility and make its hand-off explicit, testable and easier to inspect.",
    evidence: "BrandPulse queue dispatch by job type",
    href: "https://github.com/Yogesh18072005/Brandplus/blob/main/lib/queue/process-next-job.ts",
  },
];

export default function Home() {
  return (
    <main className="site-shell home-page">
      <SiteNav />

      <section className="home-hero">
        <div className="hero-copy">
          <div className="eyebrow"><i /> COMPUTER SCIENCE · FULL-STACK · AI / ML</div>
          <p className="hero-index">INDEPENDENTLY CURIOUS. INTENTIONALLY BUILT.</p>
          <h1>I build software that turns complex ideas into <em>useful systems.</em></h1>
          <p className="hero-summary">
            I’m Yogesh Chhikara — a B.Tech Computer Science student focused on full-stack development and practical AI/ML. I like understanding how a product works beneath the interface, then building the pieces into something people can use.
          </p>
          <div className="hero-cta">
            <Link className="button-bright" href="/projects">Explore selected work <ArrowUpRight size={17} /></Link>
            <Link className="button-quiet" href="/about">About me <ArrowRight size={16} /></Link>
            <a className="button-quiet" href="https://github.com/Yogesh18072005" target="_blank" rel="noreferrer">GitHub <Github size={16} /></a>
          </div>
          <div className="hero-footnote"><span>SONIPAT, INDIA</span><span>BUILDING · LEARNING · ITERATING</span></div>
        </div>

        <aside className="hero-profile" aria-label="Profile portrait">
          <div className="portrait-frame">
            <div className="portrait-placeholder">
              <span className="portrait-index">PROFILE / 001</span>
              <div className="portrait-monogram">YC<span>.</span></div>
              <p>Portrait pending upload</p>
              <small>Your supplied photo will be placed here without changing your face.</small>
            </div>
            <div className="portrait-caption"><span>YOGESH CHHIKARA</span><span>FULL-STACK / AI·ML</span></div>
          </div>
          <div className="profile-stamp"><span>CS</span><small>2023 — 2027</small></div>
        </aside>
      </section>

      <section className="home-strip" aria-label="Education and experience">
        <div><span className="strip-number">01</span><strong>B.Tech · CSE</strong><small>SRM UNIVERSITY, SONIPAT</small></div>
        <div><span className="strip-number">02</span><strong>2-month internship</strong><small>C.A.G · SOFTWARE DEVELOPMENT</small></div>
        <div><span className="strip-number">03</span><strong>Full-stack</strong><small>WEB APPS · APIS · SYSTEMS</small></div>
        <div><span className="strip-number">04</span><strong>AI / ML</strong><small>WORKFLOWS · AUTOMATION</small></div>
      </section>

      <section className="featured-home">
        <div className="section-topline"><span>SELECTED WORK / 03 BUILDS</span><Link href="/projects">EXPLORE ALL PROJECTS <ArrowUpRight size={14} /></Link></div>
        <div className="featured-heading">
          <div><span className="section-kicker">ENGINEERING IN PRACTICE</span><h2>Different problems.<br /><em>Real systems.</em></h2></div>
          <p>Three independent projects exploring media production, AI visibility and creative tooling. Each one is linked to its case study and source repository.</p>
        </div>
        <div className="home-project-grid">
          {projects.map((project, index) => (
            <Link href={project.href} className={"home-project " + project.tone} key={project.name}>
              <div className="project-preview">
                {project.screenshot ? (
                  <Image src={project.screenshot} alt="BrandPulse application screenshot from its project repository" fill unoptimized sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw" className="project-preview-image" />
                ) : (
                  <div className="project-preview-placeholder">
                    <span>SCREENSHOT NOT AVAILABLE</span>
                    <strong>{project.name}</strong>
                    <small>{project.placeholder}</small>
                  </div>
                )}
                <span className="preview-index">0{index + 1} / PROJECT</span>
              </div>
              <div className="home-project-body">
                <div className="home-project-top"><span>{project.tag}</span><Image src={project.logo} alt="" width={42} height={42} /></div>
                <h3>{project.name}<b>.</b></h3>
                <p>{project.desc}</p>
                <span className="project-enter">OPEN CASE STUDY <ArrowRight size={14} /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-systems-map">
        <div className="section-topline"><span>SYSTEM MAP / HOW THE BUILDS WORK</span><span>BASED ON PROJECT SOURCE CODE</span></div>
        <div className="featured-heading">
          <div><span className="section-kicker">FROM INPUT TO OUTPUT</span><h2>Follow the <em>flow.</em></h2></div>
          <p>These are simplified views of documented application workflows—not decorative mock dashboards. Open the code reference to inspect the implementation.</p>
        </div>
        <div className="system-map-grid">
          {systems.map((system, index) => (
            <article className="system-map-card" key={system.name}>
              <div className="system-card-head"><span>0{index + 1} / {system.name.toUpperCase()}</span><small>{system.note}</small></div>
              <div className="system-track" aria-label={system.name + " workflow"}>
                {system.stages.map((stage, stageIndex) => (
                  <div className="system-step-wrap" key={stage}>
                    <div className="system-step"><span>0{stageIndex + 1}</span><strong>{stage}</strong></div>
                    {stageIndex < system.stages.length - 1 && <span className="system-connector" aria-hidden="true"><i /></span>}
                  </div>
                ))}
              </div>
              <a className="code-evidence-link" href={system.repo} target="_blank" rel="noreferrer">CODE EVIDENCE · {system.evidence} <ArrowUpRight size={13} /></a>
            </article>
          ))}
        </div>
      </section>

      <section className="home-invite">
        <div className="approach-heading">
          <div className="approach-title"><span className="eyebrow">ENGINEERING PRINCIPLES / WITH CODE EVIDENCE</span><h2>Build deliberately.<br /><em>Make the system clear.</em></h2></div>
          <p className="approach-intro">These principles are grounded in implementation choices visible in the project repositories—not generic claims about how every project is built.</p>
        </div>
        <div className="approach-grid">
          {principles.map((item) => (
            <article className="approach-card" key={item.number}>
              <span className="approach-number">{item.number}<i /></span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <a className="principle-evidence" href={item.href} target="_blank" rel="noreferrer">{item.evidence} <ArrowUpRight size={13} /></a>
            </article>
          ))}
        </div>
      </section>

      <section className="home-experience">
        <div className="section-topline"><span>BACKGROUND / EDUCATION & EXPERIENCE</span><Link href="/about">MORE ABOUT ME <ArrowUpRight size={14} /></Link></div>
        <div className="experience-grid">
          <div><span className="section-kicker">EDUCATION</span><h2>Computer Science<br /><em>& Engineering.</em></h2></div>
          <div className="experience-timeline">
            <article className="experience-item"><span>2023 — 2027</span><strong>B.Tech · Computer Science & Engineering</strong><p>SRM University, Sonipat</p></article>
            <article className="experience-item"><span>2 MONTHS · SOFTWARE DEVELOPMENT</span><strong>C.A.G Internship</strong><p>MERN stack, Next.js, REST APIs and user-interface development.</p></article>
            <article className="experience-item"><span>ONGOING</span><strong>Independent engineering projects</strong><p>Building full-stack applications and AI-assisted workflows while strengthening software engineering fundamentals.</p></article>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <Link href="/" className="footer-brand">Y<span>.</span></Link>
        <span>BUILT WITH INTENT · © 2027</span>
        <div><Link href="/projects">PROJECTS</Link><Link href="/lab">TECH LAB</Link><Link href="/contact">CONTACT</Link><a href="https://github.com/Yogesh18072005" target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={15} /></a></div>
      </footer>
    </main>
  );
}
