"use client";

import { useEffect, useRef } from "react";

const stages = [
  { id: "understand", label: "Understand", number: "01" },
  { id: "plan", label: "Plan", number: "02" },
  { id: "build", label: "Build", number: "03" },
  { id: "improve", label: "Test & improve", number: "04" },
];

export default function HomeScrollEffects() {
  const atmosphereRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | null = null;
    let activeStageId = "understand";

    const buttons = new Map<string, HTMLButtonElement>();
    indicatorRef.current
      ?.querySelectorAll<HTMLButtonElement>("button[data-stage-indicator]")
      .forEach((button) => {
        const id = button.dataset.stageIndicator;
        if (id) buttons.set(id, button);
      });

    const setActiveStage = (id: string) => {
      if (id === activeStageId) return;
      const previousButton = buttons.get(activeStageId);
      const nextButton = buttons.get(id);
      if (!nextButton) return;

      previousButton?.classList.remove("is-active");
      previousButton?.removeAttribute("aria-current");
      nextButton.classList.add("is-active");
      nextButton.setAttribute("aria-current", "step");
      activeStageId = id;

      const index = stages.findIndex((stage) => stage.id === id);
      if (atmosphereRef.current) {
        atmosphereRef.current.style.transform = `translate3d(0, ${Math.max(0, index) * 2}px, 0)`;
      }
    };

    const stopEffects = () => {
      observer?.disconnect();
      observer = null;
      document.documentElement.classList.remove("has-home-scroll-effects");
      document.querySelectorAll<HTMLElement>("[data-scroll-reveal]").forEach((element) => {
        element.dataset.revealed = "true";
      });
      if (atmosphereRef.current) atmosphereRef.current.style.transform = "none";
      buttons.forEach((button, id) => {
        const active = id === "understand";
        button.classList.toggle("is-active", active);
        if (active) button.setAttribute("aria-current", "step");
        else button.removeAttribute("aria-current");
      });
      activeStageId = "understand";
    };

    const startEffects = () => {
      if (motionPreference.matches || !("IntersectionObserver" in window)) {
        stopEffects();
        return;
      }

      observer?.disconnect();
      const stageElements = stages
        .map((stage) => document.querySelector<HTMLElement>(`[data-scroll-stage="${stage.id}"]`))
        .filter((element): element is HTMLElement => element !== null);
      const revealElements = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll-reveal]"));
      if (!stageElements.length) {
        stopEffects();
        return;
      }

      document.documentElement.classList.add("has-home-scroll-effects");
      const stageByElement = new Map(
        stageElements.map((element) => [element, element.dataset.scrollStage ?? "understand"]),
      );

      observer = new IntersectionObserver((entries) => {
        const readingLine = window.innerHeight * 0.42;

        for (const entry of entries) {
          const element = entry.target as HTMLElement;
          if (element.hasAttribute("data-scroll-reveal") && entry.isIntersecting) {
            element.dataset.revealed = "true";
            if (!stageByElement.has(element)) observer?.unobserve(element);
          }

        }

        // Re-check every stage's current position. Observer entries contain only
        // elements whose intersection changed, not every section on screen.
        let activeElement: HTMLElement | null = null;
        let nearestDistance = Number.POSITIVE_INFINITY;
        for (const element of stageElements) {
          const rect = element.getBoundingClientRect();
          const distance = rect.top <= readingLine && rect.bottom >= readingLine
            ? 0
            : Math.min(Math.abs(rect.top - readingLine), Math.abs(rect.bottom - readingLine));
          if (distance < nearestDistance) {
            nearestDistance = distance;
            activeElement = element;
          }
        }
        const id = activeElement ? stageByElement.get(activeElement) : undefined;
        if (id) setActiveStage(id);
      }, {
        root: null,
        rootMargin: "-28% 0px -52% 0px",
        threshold: 0,
      });

      stageElements.forEach((element) => observer?.observe(element));
      revealElements.forEach((element) => observer?.observe(element));
    };

    const updateProgress = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    startEffects();
    motionPreference.addEventListener("change", startEffects);

    return () => {
      motionPreference.removeEventListener("change", startEffects);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      observer?.disconnect();
      document.documentElement.classList.remove("has-home-scroll-effects");
    };
  }, []);

  const goToStage = (id: string) => {
    document.querySelector<HTMLElement>(`[data-scroll-stage="${id}"]`)?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <>
      <div ref={atmosphereRef} className="home-scroll-atmosphere" aria-hidden="true" />
      <div className="home-reading-progress" aria-hidden="true"><span ref={progressRef} /></div>
      <nav ref={indicatorRef} className="home-stage-indicator" aria-label="Home page stages">
        <ol>
          {stages.map((stage) => (
            <li key={stage.id}>
              <button
                type="button"
                className={stage.id === "understand" ? "is-active" : ""}
                data-stage-indicator={stage.id}
                aria-current={stage.id === "understand" ? "step" : undefined}
                aria-label={`Go to ${stage.label} stage`}
                onClick={() => goToStage(stage.id)}
              >
                <span className="home-stage-icon" aria-hidden="true">
                  {stage.id === "understand" && <svg viewBox="0 0 24 24" fill="none"><circle cx="10.8" cy="10.8" r="6.2" /><path d="m15.4 15.4 4.2 4.2M8.3 10.8h5M10.8 8.3v5" /></svg>}
                  {stage.id === "plan" && <svg viewBox="0 0 24 24" fill="none"><path d="M4 5.5 12 3l8 2.5v13L12 21l-8-2.5v-13Z" /><path d="M4 5.5 12 8l8-2.5M12 8v13M8 4.25v5.5M16 6.25v5.5" /></svg>}
                  {stage.id === "build" && <svg viewBox="0 0 24 24" fill="none"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" /><path d="m4.5 7.8 7.5 4.3 7.5-4.3M12 12.1V21" /></svg>}
                  {stage.id === "improve" && <svg viewBox="0 0 24 24" fill="none"><path d="m4 12.5 5 5L20 6.5" /><path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9" /></svg>}
                </span>
                <span className="home-stage-label">{stage.label}</span>
                <span className="home-stage-number" aria-hidden="true">{stage.number}</span>
              </button>
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
