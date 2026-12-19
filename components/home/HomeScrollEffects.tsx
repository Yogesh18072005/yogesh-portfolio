"use client";

import { useEffect, useRef, useState } from "react";

const stages = [
  { id: "understand", label: "Understand" },
  { id: "connect", label: "Connect" },
  { id: "build", label: "Build" },
  { id: "evaluate", label: "Evaluate" },
];

export default function HomeScrollEffects() {
  const atmosphereRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState("understand");

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | null = null;

    const stopEffects = () => {
      observer?.disconnect();
      observer = null;
      document.documentElement.classList.remove("has-home-scroll-effects");
      document.querySelectorAll<HTMLElement>("[data-scroll-reveal]").forEach((element) => {
        element.dataset.revealed = "true";
      });
      if (atmosphereRef.current) atmosphereRef.current.style.transform = "none";
      setActiveStage("understand");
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
      const visibleStages = new Map<HTMLElement, number>();

      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          const element = entry.target as HTMLElement;
          if (element.hasAttribute("data-scroll-reveal") && entry.isIntersecting) {
            element.dataset.revealed = "true";
            if (!stageByElement.has(element)) observer?.unobserve(element);
          }

          if (stageByElement.has(element)) {
            if (entry.isIntersecting) visibleStages.set(element, entry.intersectionRatio);
            else visibleStages.delete(element);
          }
        }

        let active: { id: string; ratio: number } | null = null;
        for (const [element, ratio] of visibleStages) {
          if (!active || ratio > active.ratio) {
            active = { id: stageByElement.get(element) ?? "understand", ratio };
          }
        }

        if (active) {
          setActiveStage((current) => current === active?.id ? current : active?.id ?? current);
          const index = stages.findIndex((stage) => stage.id === active?.id);
          if (atmosphereRef.current) {
            atmosphereRef.current.style.transform = `translate3d(0, ${index * 2}px, 0)`;
          }
        }
      }, {
        root: null,
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0, 0.15, 0.35, 0.6],
      });

      stageElements.forEach((element) => observer?.observe(element));
      revealElements.forEach((element) => observer?.observe(element));
    };

    startEffects();
    motionPreference.addEventListener("change", startEffects);

    return () => {
      motionPreference.removeEventListener("change", startEffects);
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
      <nav className="home-stage-indicator" aria-label="Home page stages">
        <ol>
          {stages.map((stage) => (
            <li key={stage.id}>
              <button
                type="button"
                className={activeStage === stage.id ? "is-active" : ""}
                aria-current={activeStage === stage.id ? "step" : undefined}
                aria-label={`Go to ${stage.label} stage`}
                onClick={() => goToStage(stage.id)}
              >
                <span className="home-stage-dot" aria-hidden="true" />
                <span className="home-stage-label">{stage.label}</span>
              </button>
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
