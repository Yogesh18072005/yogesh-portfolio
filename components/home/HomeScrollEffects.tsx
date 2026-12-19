"use client";

import { useEffect, useRef } from "react";

const stages = [
  { id: "understand", label: "Understand" },
  { id: "plan", label: "Plan" },
  { id: "build", label: "Build" },
  { id: "improve", label: "Test and improve" },
];

export default function HomeScrollEffects() {
  const atmosphereRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | null = null;

    const setActiveStage = (id: string) => {
      if (atmosphereRef.current?.dataset.stage !== id) {
        atmosphereRef.current?.setAttribute("data-stage", id);
      }
    };

    const startEffects = () => {
      observer?.disconnect();
      if (motionPreference.matches || !("IntersectionObserver" in window)) {
        document.documentElement.classList.remove("has-home-scroll-effects");
        document.querySelectorAll<HTMLElement>("[data-scroll-reveal]").forEach((element) => {
          element.dataset.revealed = "true";
        });
        setActiveStage("understand");
        return;
      }

      const stageElements = stages
        .map((stage) => document.querySelector<HTMLElement>(`[data-scroll-stage="${stage.id}"]`))
        .filter((element): element is HTMLElement => element !== null);
      const revealElements = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll-reveal]"));
      if (!stageElements.length) return;

      document.documentElement.classList.add("has-home-scroll-effects");
      const stageByElement = new Map(
        stageElements.map((element) => [element, element.dataset.scrollStage ?? "understand"]),
      );

      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          const element = entry.target as HTMLElement;
          if (element.hasAttribute("data-scroll-reveal") && entry.isIntersecting) {
            element.dataset.revealed = "true";
            if (!stageByElement.has(element)) observer?.unobserve(element);
          }
        }

        const readingLine = window.innerHeight * 0.42;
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

  return (
    <>
      <div ref={atmosphereRef} className="home-scroll-atmosphere" data-stage="understand" aria-hidden="true">
        <div className="home-tech-glow home-tech-glow-one" />
        <div className="home-tech-glow home-tech-glow-two" />
        <svg className="home-tech-graphic" viewBox="0 0 1440 1000" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="tech-line-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#8f7bff" />
              <stop offset=".55" stopColor="#56c8ef" />
              <stop offset="1" stopColor="#d6ff76" />
            </linearGradient>
            <pattern id="tech-grid-pattern" width="44" height="44" patternUnits="userSpaceOnUse">
              <path d="M44 0H0V44" fill="none" stroke="currentColor" strokeOpacity=".16" strokeWidth="1" />
            </pattern>
          </defs>
          <rect className="tech-grid" width="1440" height="1000" fill="url(#tech-grid-pattern)" />
          <g className="tech-scene tech-scene-understand" fill="none" stroke="url(#tech-line-gradient)" strokeWidth="1.5">
            <path d="M760 210H930V330H1080V470H1240" />
            <path d="M820 690H980V570H1130V470" />
            <path d="M930 330 1030 230H1190" />
            <circle cx="760" cy="210" r="8" /><circle cx="930" cy="330" r="12" />
            <circle cx="1080" cy="470" r="18" /><circle cx="1240" cy="470" r="8" />
            <circle cx="820" cy="690" r="8" /><circle cx="980" cy="570" r="11" />
            <circle cx="1130" cy="470" r="7" /><circle cx="1190" cy="230" r="8" />
            <circle cx="1080" cy="470" r="38" strokeDasharray="3 8" />
          </g>
          <g className="tech-scene tech-scene-plan" fill="none" stroke="url(#tech-line-gradient)" strokeWidth="1.4">
            <rect x="820" y="190" width="430" height="520" rx="18" />
            <rect x="860" y="235" width="150" height="100" rx="8" />
            <rect x="1050" y="235" width="155" height="100" rx="8" />
            <rect x="860" y="390" width="345" height="90" rx="8" />
            <rect x="860" y="535" width="105" height="115" rx="8" />
            <rect x="1000" y="535" width="205" height="115" rx="8" />
            <path d="M1010 285H1050M935 335V390M1125 335V390M912 480V535M1125 480V535" strokeDasharray="5 6" />
            <path d="M880 265h90M880 285h55M1070 265h100M1070 285h65M880 420h290M880 440h220M880 565h65M1020 565h150" opacity=".55" />
          </g>
          <g className="tech-scene tech-scene-build" fill="none" stroke="url(#tech-line-gradient)" strokeWidth="1.5">
            <rect x="825" y="185" width="445" height="540" rx="20" />
            <path d="M825 235H1270M870 210h8m18 0h8" />
            <rect x="860" y="270" width="170" height="395" rx="9" />
            <rect x="1055" y="270" width="180" height="180" rx="9" />
            <rect x="1055" y="475" width="180" height="190" rx="9" />
            <path d="M885 305h120M885 330h90M885 355h110M885 405h75M885 430h105M1080 305h125M1080 330h95M1080 365h110M1080 510h120M1080 535h85M1080 565h105" strokeLinecap="round" opacity=".7" />
            <path d="m1080 610 28 25 58-70" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <g className="tech-scene tech-scene-improve" fill="none" stroke="url(#tech-line-gradient)" strokeWidth="1.5">
            <path d="M820 690V260H1250" />
            <path d="M860 620 950 560 1030 585 1110 420 1190 350 1250 290" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M860 650H1250M860 550H1250M860 450H1250M860 350H1250" strokeDasharray="3 9" opacity=".4" />
            <circle cx="950" cy="560" r="7" /><circle cx="1030" cy="585" r="7" />
            <circle cx="1110" cy="420" r="7" /><circle cx="1190" cy="350" r="7" />
            <rect x="1060" y="190" width="190" height="68" rx="10" />
            <path d="m1085 225 12 12 22-27M1135 225h90" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
        <div className="home-tech-caption"><span>SCROLL-DRIVEN VISUAL</span><b>IDEA <i /> SYSTEM <i /> PRODUCT</b></div>
      </div>
      <div className="home-reading-progress" aria-hidden="true"><span ref={progressRef} /></div>
    </>
  );
}
