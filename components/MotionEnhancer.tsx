"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const REVEAL_SELECTOR = [
  ".home-strip",
  ".featured-home",
  ".home-systems-map",
  ".home-invite",
  ".home-experience",
  ".page-body > *",
  ".lab-intro",
  ".engineering-lab",
  ".capability-scene",
].join(",");

export default function MotionEnhancer() {
  const pathname = usePathname();

  useEffect(() => {
    const main = document.querySelector<HTMLElement>("main.site-shell, main.page-wrap");
    if (!main) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) return;

    const targets = Array.from(main.querySelectorAll<HTMLElement>(REVEAL_SELECTOR))
      .filter((element) => element.getBoundingClientRect().top > window.innerHeight * 0.9);

    if (!targets.length) return;

    targets.forEach((element) => {
      element.classList.add("motion-reveal");
      element.dataset.motionState = "hidden";
    });

    let fallbackTimer = 0;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const element = entry.target as HTMLElement;
        element.dataset.motionState = "visible";
        observer.unobserve(element);
      });
    }, { threshold: 0.01, rootMargin: "0px 0px 12% 0px" });

    targets.forEach((element) => observer.observe(element));

    // Fail open if the browser never delivers an intersection callback.
    fallbackTimer = window.setTimeout(() => {
      targets.forEach((element) => {
        if (element.dataset.motionState === "hidden") {
          element.dataset.motionState = "visible";
        }
      });
      observer.disconnect();
    }, 1800);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
      targets.forEach((element) => {
        element.classList.remove("motion-reveal");
        delete element.dataset.motionState;
      });
    };
  }, [pathname]);

  return null;
}
