import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import { ArrowUpRight, Download, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import InspectPanel from "@/components/inspect/InspectPanel";
import { resumeData } from "@/data/resume";

export const metadata: Metadata = {
  title: "Resume — Yogesh Chhikara",
  description: "Resume of Yogesh Chhikara — Full-Stack Developer, AI/ML Enthusiast, B.Tech Computer Science student at SRM University Sonipat.",
};

export default function Resume() {
  const { name, title, email, phone, location, links, summary, education, experience, projects, skills, interests } = resumeData;

  const basics = { name, label: title, email, phone, location, profiles: [
    { network: "GitHub", username: links.github.replace("https://github.com/", ""), url: links.github },
    { network: "LinkedIn", username: links.linkedin.replace("https://linkedin.com/in/", ""), url: links.linkedin },
    { network: "Portfolio", username: links.portfolio.replace("https://", ""), url: links.portfolio },
  ], summary };

  const work = experience;
  const skillsArray = Object.entries(skills).map(([name, keywords]) => ({ name, keywords }));

  return (
    <main id="main-content" className="page-wrap page-resume">
      <SiteNav />
      <header className="page-hero">
        <div className="page-kicker">05 / PROFESSIONAL PROFILE</div>
        <h1 className="page-title">{basics.name}<em>.</em></h1>
        <p className="page-lede">{basics.label}</p>
        <div className="route-hero-meta">
          <span>RESUME / 2026</span>
          <span>FULL-STACK · AI/ML · SYSTEMS</span>
          <span>DOWNLOAD OR VIEW BELOW ↓</span>
        </div>
      </header>

      <section className="page-body">
        <InspectPanel
          eyebrow="RESUME / STRUCTURED DATA"
          title="Machine-readable and human-readable formats"
          decision="Provide both JSON (for parsing) and a styled HTML view (for reading)."
          tradeoff="JSON Resume schema enables tooling; HTML view ensures recruiter accessibility without extra software."
          implementation="Data lives in data/resume.ts and data/resume.json (JSON Resume schema). This page renders the HTML view."
          evidence="Source: data/resume.ts. JSON Resume schema validated at jsonresume.org/schema."
        />

        <div className="resume-header">
          <div className="resume-identity">
            <h2>{basics.name}</h2>
            <p className="resume-title">{basics.label}</p>
            <p className="resume-summary">{basics.summary}</p>
          </div>
          <div className="resume-contacts">
            <div className="contact-row">
              <Mail size={16} /> <a href={`mailto:${basics.email}`}>{basics.email}</a>
            </div>
            <div className="contact-row">
              <Phone size={16} /> <span>{basics.phone}</span>
            </div>
            <div className="contact-row">
              <MapPin size={16} /> <span>{basics.location}</span>
            </div>
            <div className="contact-row">
              <Github size={16} /> <a href={basics.profiles[0].url} target="_blank" rel="noreferrer">{basics.profiles[0].username}</a>
            </div>
            <div className="contact-row">
              <Linkedin size={16} /> <a href={basics.profiles[1].url} target="_blank" rel="noreferrer">{basics.profiles[1].username}</a>
            </div>
            <div className="contact-row">
              <ArrowUpRight size={16} /> <a href={basics.profiles[2].url} target="_blank" rel="noreferrer">{basics.profiles[2].username}</a>
            </div>
          </div>
        </div>

        <div className="resume-actions">
          <a href="/resume.json" download="Yogesh-Chhikara-Resume.json" className="button-primary">
            <Download size={16} /> DOWNLOAD JSON RESUME
          </a>
          <a href="/resume.json" target="_blank" rel="noreferrer" className="button-quiet">
            VIEW RAW JSON
          </a>
        </div>

        <section className="resume-section">
          <div className="section-header">
            <span className="page-kicker">EDUCATION</span>
            <h2>Academic Background</h2>
          </div>
          <div className="timeline">
            {education.map((edu, idx) => (
              <div key={idx} className="timeline-item">
                <span>{edu.period}</span>
                <strong>{edu.degree}</strong>
                <p>{edu.institution}</p>
                {edu.details && (
                  <ul className="course-list">
                    {edu.details.map((detail, di) => (
                      <li key={di}>{detail}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="resume-section">
          <div className="section-header">
            <span className="page-kicker">EXPERIENCE</span>
            <h2>Professional Experience</h2>
          </div>
          <div className="timeline">
            {work.map((job, idx) => (
              <div key={idx} className="timeline-item">
                <span>{job.period}</span>
                <strong>{job.role}</strong>
                <p>{job.company}</p>
                <p className="job-summary">{job.description}</p>
                <ul className="highlights-list">
                  {job.highlights.map((hl, hi) => (
                    <li key={hi}>{hl}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="resume-section">
          <div className="section-header">
            <span className="page-kicker">PROJECTS</span>
            <h2>Selected Projects</h2>
          </div>
          <div className="projects-grid">
            {projects.map((project, idx) => (
              <article key={idx} className="project-card">
                <div className="project-card-header">
                  <h3>{project.name}</h3>
                  <span className="project-tagline">{project.tagline}</span>
                </div>
                <p className="project-desc">{project.description}</p>
                <div className="project-stack">
                  {project.stack.map((tech, ti) => (
                    <span key={ti} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <div className="project-highlights">
                  {project.highlights.map((hl, hi) => (
                    <div key={hi} className="highlight-item">{hl}</div>
                  ))}
                </div>
                {project.repo && (
                  <a href={project.repo} target="_blank" rel="noreferrer" className="inline-link">
                    <Github size={14} /> VIEW REPOSITORY <ArrowUpRight size={14} />
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="resume-section">
          <div className="section-header">
            <span className="page-kicker">SKILLS</span>
            <h2>Technical Skills</h2>
          </div>
          <div className="skills-grid">
            {skillsArray.map((skill, idx) => (
              <div key={idx} className="skill-category">
                <h3>{skill.name}</h3>
                <div className="skill-tags">
                  {skill.keywords.map((kw, ki) => (
                    <span key={ki} className="skill-tag">{kw}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="resume-section">
          <div className="section-header">
            <span className="page-kicker">INTERESTS</span>
            <h2>Areas of Interest</h2>
          </div>
          <div className="interests-grid">
            {interests.map((interest, idx) => (
              <div key={idx} className="interest-card">
                <h3>{interest}</h3>
                <p>Passion area</p>
              </div>
            ))}
          </div>
        </section>
      </section>

      <footer className="site-footer">
        <Link href="/" className="footer-brand">Y<span>.</span></Link>
        <span>RESUME / YOGESH CHHIKARA</span>
        <Link href="/contact">GET IN TOUCH ↗</Link>
      </footer>
    </main>
  );
}