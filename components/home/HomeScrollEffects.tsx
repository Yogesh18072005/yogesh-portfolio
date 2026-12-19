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
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !("IntersectionObserver" in window)) {
      document.documentElement.classList.remove("has-home-scroll-effects");
      return;
    }

    const stageElements = stages
      .map((stage) => document.querySelector<HTMLElement>(`[data-scroll-stage="${stage.id}"]`))
      .filter((element): element is HTMLElement => element !== null);

    const revealElements = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll-reveal]"));
    if (!stageElements.length) return;

    document.documentElement.classList.add("has-home-scroll-effects");
    const stageByElement = new Map(stageElements.map((element) => [element, element.dataset.scrollStage ?? "understand"]));
    const observer = new IntersectionObserver((entries) => {
      let mostVisibleStage: { id: string; ratio: number } | null = null;

      for (const entry of entries) {
        const element = entry.target as HTMLElement;
        if (element.hasAttribute("data-scroll-reveal") && entry.isIntersecting) {
          element.dataset.revealed = "true";
          if (!stageByElement.has(element)) observer.unobserve(element);
        }

        const stageId = stageByElement.get(element);
        if (stageId && entry.isIntersecting && (!mostVisibleStage || entry.intersectionRatio >= mostVisibleStage.ratio)) {
          mostVisibleStage = { id: stageId, ratio: entry.intersectionRatio };
        }
      }

      if (mostVisibleStage) {
        setActiveStage(mostVisibleStage.id);
        if (atmosphereRef.current) {
          const index = stages.findIndex((stage) => stage.id === mostVisibleStage?.id);
          atmosphereRef.current.style.transform = `translate3d(0, ${index * 3}px, 0)`;
        }
      }
    }, {
      root: null,
      rootMargin: "-20% 0px -55% 0px",
      threshold: [0, 0.15, 0.35, 0.6],
    });

    stageElements.forEach((element) => observer.observe(element));
    revealElements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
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
