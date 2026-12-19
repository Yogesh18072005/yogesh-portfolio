"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const sections = [
  { id: "top", label: "INTRO", number: "01" },
  { id: "about", label: "ABOUT", number: "02" },
  { id: "capabilities", label: "DOMAINS", number: "03" },
  { id: "lab", label: "AI LAB", number: "04" },
  { id: "work", label: "BUILDS", number: "05" },
  { id: "stack", label: "TOOLCHAIN", number: "06" },
  { id: "contact", label: "CONTACT", number: "07" },
];

export default function ExperienceNavigation() {
  const [active, setActive] = useState("top");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0, 0.15, 0.35, 0.6] },
    );

    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${Math.min(1, Math.max(0, progress))})` }} />
      </div>
      <nav className="experience-nav" aria-label="Main navigation">
        <a className="experience-brand" href="#top" aria-label="Back to top">Y<span>.</span></a>
        <div className="experience-nav-links">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={active === section.id ? "active" : ""}
              aria-current={active === section.id ? "location" : undefined}
            >
              {section.label}
            </a>
          ))}
        </div>
        <a className="experience-contact-link" href="#contact">LET&apos;S CONNECT <ArrowUpRight size={13} /></a>
      </nav>
      <nav className="scene-dots" aria-label="Section progress">
        {sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className={active === section.id ? "active" : ""}
            aria-label={`Go to ${section.label.toLowerCase()} section`}
            title={section.label}
          >
            <span>{section.number}</span>
          </a>
        ))}
      </nav>
    </>
  );
}
