"use client";

import { useEffect, useRef } from "react";

const stages = [
  { id: "understand" },
  { id: "plan" },
  { id: "build" },
  { id: "improve" },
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
      const stageElements = stages
        .map((stage) => document.querySelector<HTMLElement>(`[data-scroll-stage="${stage.id}"]`))
        .filter((element): element is HTMLElement => element !== null);
      const revealElements = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll-reveal]"));

      if (motionPreference.matches || !("IntersectionObserver" in window)) {
        document.documentElement.classList.remove("has-home-scroll-effects");
        revealElements.forEach((element) => { element.dataset.revealed = "true"; });
        setActiveStage("understand");
        return;
      }

      if (!stageElements.length) return;
      document.documentElement.classList.add("has-home-scroll-effects");

      const updateStageFromViewport = () => {
        const anchor = window.innerHeight * 0.43;
        let closest = stageElements[0];
        let closestDistance = Number.POSITIVE_INFINITY;
        for (const element of stageElements) {
          const rect = element.getBoundingClientRect();
          const distance = anchor < rect.top ? rect.top - anchor : anchor > rect.bottom ? anchor - rect.bottom : 0;
          if (distance < closestDistance) {
            closest = element;
            closestDistance = distance;
          }
        }
        setActiveStage(closest.dataset.scrollStage ?? "understand");
      };

      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          const element = entry.target as HTMLElement;
          if (element.hasAttribute("data-scroll-reveal") && entry.isIntersecting) {
            element.dataset.revealed = "true";
            if (!element.hasAttribute("data-scroll-stage")) observer?.unobserve(element);
          }
        }
        updateStageFromViewport();
      }, { rootMargin: "-8% 0px -8% 0px", threshold: 0 });

      stageElements.forEach((element) => observer?.observe(element));
      revealElements.forEach((element) => observer?.observe(element));
      updateStageFromViewport();
    };

    let progressFrame = 0;
    const updateProgress = () => {
      if (progressFrame) return;
      progressFrame = window.requestAnimationFrame(() => {
        progressFrame = 0;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
        if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;
      });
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
      if (progressFrame) window.cancelAnimationFrame(progressFrame);
      observer?.disconnect();
      document.documentElement.classList.remove("has-home-scroll-effects");
    };
  }, []);

  return (
    <>
      <div ref={atmosphereRef} className="home-scroll-atmosphere" data-stage="understand" aria-hidden="true">
        <div className="home-atmosphere-wash wash-understand" />
        <div className="home-atmosphere-wash wash-plan" />
        <div className="home-atmosphere-wash wash-build" />
        <div className="home-atmosphere-wash wash-improve" />
        <svg className="home-tech-graphic" viewBox="0 0 1440 1000" role="presentation">
          <defs>
            <linearGradient id="workflow-stroke" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#7657d8" />
              <stop offset="1" stopColor="#326c8a" />
            </linearGradient>
          </defs>
          <g className="tech-scene tech-scene-understand" stroke="url(#workflow-stroke)" fill="none" strokeWidth="2">
            <rect x="820" y="250" width="430" height="390" rx="22" />
            <path d="M820 310H1250" opacity=".45" />
            <circle cx="855" cy="280" r="6" /><circle cx="880" cy="280" r="6" /><circle cx="905" cy="280" r="6" />
            <rect x="865" y="355" width="340" height="82" rx="12" />
            <path d="M895 383h150M895 405h230" strokeLinecap="round" opacity=".55" />
            <rect x="865" y="470" width="145" height="115" rx="12" />
            <rect x="1030" y="470" width="175" height="115" rx="12" />
            <path d="M890 510h90M890 532h65M1055 510h120M1055 532h90M1055 554h105" strokeLinecap="round" opacity=".55" />
            <circle cx="1205" cy="355" r="54" />
            <path d="m1244 394 42 42" strokeWidth="9" strokeLinecap="round" />
          </g>
          <g className="tech-scene tech-scene-plan" stroke="url(#workflow-stroke)" fill="none" strokeWidth="2">
            <rect x="790" y="245" width="465" height="410" rx="24" />
            <g strokeWidth="1.6">
              <rect x="825" y="300" width="120" height="105" rx="12" />
              <rect x="970" y="300" width="120" height="105" rx="12" />
              <rect x="1115" y="300" width="105" height="105" rx="12" />
              <rect x="825" y="475" width="120" height="105" rx="12" />
              <rect x="970" y="475" width="120" height="105" rx="12" />
              <rect x="1115" y="475" width="105" height="105" rx="12" />
            </g>
            <path d="M945 352h25m120 0h25M1170 405v70M1115 527h-25m-120 0h-25" strokeWidth="3" strokeLinecap="round" />
            <path d="M850 340h70M850 362h52M995 340h70M995 362h52M1140 340h55M1140 362h42M850 515h70M850 537h52M995 515h70M995 537h52M1140 515h55M1140 537h42" strokeLinecap="round" opacity=".45" />
          </g>
          <g className="tech-scene tech-scene-build" stroke="url(#workflow-stroke)" fill="none" strokeWidth="2">
            <rect x="785" y="205" width="480" height="545" rx="24" />
            <path d="M785 270h480" opacity=".5" />
            <circle cx="820" cy="238" r="6" /><circle cx="845" cy="238" r="6" /><circle cx="870" cy="238" r="6" />
            <rect x="825" y="310" width="180" height="390" rx="14" />
            <rect x="1035" y="310" width="190" height="175" rx="14" />
            <rect x="1035" y="510" width="190" height="190" rx="14" />
            <path d="M855 350h120M855 380h95M855 430h120M855 460h100M855 510h115M855 540h85" strokeLinecap="round" opacity=".5" />
            <rect x="1065" y="340" width="130" height="85" rx="8" />
            <path d="m1115 375 30 20-30 20z" strokeLinejoin="round" />
            <path d="M1065 555h130M1065 580h100M1065 605h115M1065 630h82" strokeLinecap="round" opacity=".55" />
            <path d="m1080 665 20 18 38-42" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <g className="tech-scene tech-scene-improve" stroke="url(#workflow-stroke)" fill="none" strokeWidth="2">
            <rect x="805" y="230" width="455" height="445" rx="24" />
            <path d="M855 595V325H1215" opacity=".5" />
            <path d="M870 555 950 520 1030 535 1110 420 1190 350" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="950" cy="520" r="8" /><circle cx="1030" cy="535" r="8" /><circle cx="1110" cy="420" r="8" /><circle cx="1190" cy="350" r="8" />
            <rect x="1030" y="265" width="185" height="62" rx="12" />
            <path d="m1055 296 13 13 23-27M1110 298h80" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M855 625h360" opacity=".4" />
          </g>
        </svg>
        <div className="home-tech-caption"><span>SCROLL TO FOLLOW THE WORK</span><b>PROBLEM <i /> PLAN <i /> PRODUCT <i /> PROOF</b></div>
      </div>
      <div className="home-reading-progress" aria-hidden="true"><span ref={progressRef} /></div>
    </>
  );
}
