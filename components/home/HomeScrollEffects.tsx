"use client";

import { useEffect, useRef } from "react";

const stages = [
  { id: "understand", label: "Understand" },
  { id: "connect", label: "Connect" },
  { id: "build", label: "Build" },
  { id: "evaluate", label: "Evaluate" },
];

export default function HomeScrollEffects() {
  const atmosphereRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLElement>(null);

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
      indicatorRef.current?.querySelectorAll<HTMLButtonElement>("button[data-stage-indicator]").forEach((button) => {
        const active = button.dataset.stageIndicator === "understand";
        button.classList.toggle("is-active", active);
        if (active) button.setAttribute("aria-current", "step");
        else button.removeAttribute("aria-current");
      });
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

      const updateActiveStage = () => {
        const readingLine = window.innerHeight * 0.375;
        let activeElement: HTMLElement | null = null;
        let nearestElement: HTMLElement | null = null;
        let nearestDistance = Number.POSITIVE_INFINITY;

        for (const element of stageElements) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= readingLine && rect.bottom >= readingLine) {
            activeElement = element;
          }
          const distance = rect.top > readingLine ? rect.top - readingLine : readingLine - rect.bottom;
          if (distance < nearestDistance) {
            nearestDistance = distance;
            nearestElement = element;
          }
        }

        activeElement ??= nearestElement;
        if (!activeElement) return;

        const id = stageByElement.get(activeElement) ?? "understand";
        indicatorRef.current?.querySelectorAll<HTMLButtonElement>("button[data-stage-indicator]").forEach((button) => {
          const active = button.dataset.stageIndicator === id;
          button.classList.toggle("is-active", active);
          if (active) button.setAttribute("aria-current", "step");
          else button.removeAttribute("aria-current");
        });
        const index = stages.findIndex((stage) => stage.id === id);
        if (atmosphereRef.current) {
          atmosphereRef.current.style.transform = `translate3d(0, ${Math.max(0, index) * 2}px, 0)`;
        }
      };

      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          const element = entry.target as HTMLElement;
          if (element.hasAttribute("data-scroll-reveal") && entry.isIntersecting) {
            element.dataset.revealed = "true";
            if (!stageByElement.has(element)) observer?.unobserve(element);
          }
        }
        updateActiveStage();
      }, {
        root: null,
        rootMargin: "-35% 0px -60% 0px",
        threshold: 0,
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
