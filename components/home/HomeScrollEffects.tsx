"use client";

import { useEffect, useRef } from "react";

const stages = ["understand", "plan", "build", "improve"];

export default function HomeScrollEffects() {
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | null = null;
    let progressFrame = 0;

    const activate = () => {
      observer?.disconnect();
      const stageElements = stages
        .map((id) => document.querySelector<HTMLElement>(`[data-scroll-stage="${id}"]`))
        .filter((element): element is HTMLElement => element !== null);
      const revealElements = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll-reveal]"));

      if (reduced.matches || !("IntersectionObserver" in window)) {
        document.documentElement.classList.remove("has-home-scroll-effects");
        revealElements.forEach((element) => { element.dataset.revealed = "true"; });
        return;
      }

      document.documentElement.classList.add("has-home-scroll-effects");
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.hasAttribute("data-scroll-reveal")) {
            (entry.target as HTMLElement).dataset.revealed = "true";
          }
        });
      }, { rootMargin: "-8% 0px -8% 0px", threshold: 0 });
      stageElements.forEach((element) => observer?.observe(element));
      revealElements.forEach((element) => observer?.observe(element));
    };

    const updateProgress = () => {
      if (progressFrame) return;
      progressFrame = window.requestAnimationFrame(() => {
        progressFrame = 0;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
        if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;
      });
    };

    activate();
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    reduced.addEventListener("change", activate);
    return () => {
      reduced.removeEventListener("change", activate);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      if (progressFrame) window.cancelAnimationFrame(progressFrame);
      observer?.disconnect();
      document.documentElement.classList.remove("has-home-scroll-effects");
    };
  }, []);

  return <div className="home-reading-progress" aria-hidden="true"><span ref={progressRef} /></div>;
}
