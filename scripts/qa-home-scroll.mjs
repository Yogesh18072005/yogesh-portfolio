import { mkdirSync, writeFileSync } from "node:fs";
import { chromium } from "playwright";

const base = process.env.QA_BASE_URL ?? "http://127.0.0.1:3000";
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const cdp = await page.context().newCDPSession(page);
await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });

const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
await page.goto(base, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready.then(() => true));

const initialLoaderCount = await page.locator(".initial-loader").count();
const headlineVisible = await page.locator(".home-hero h1").isVisible();
const indicatorVisible = await page.locator(".home-stage-indicator").isVisible();

const stageSwitches = [];
for (const id of ["understand", "connect", "build", "evaluate"]) {
  const result = await page.evaluate(async (stageId) => {
    const target = document.querySelector(`[data-scroll-stage="${stageId}"]`);
    const button = document.querySelector(`.home-stage-indicator button[aria-label="Go to ${stageId[0].toUpperCase() + stageId.slice(1)} stage"]`);
    if (!target || !button) return null;
    const top = target.getBoundingClientRect().top + scrollY - innerHeight * 0.3;
    const started = performance.now();
    window.scrollTo({ top, behavior: "instant" });
    const active = await new Promise((resolve) => {
      const deadline = performance.now() + 1800;
      const check = () => {
        if (button.getAttribute("aria-current") === "step") return resolve(true);
        if (performance.now() > deadline) return resolve(false);
        requestAnimationFrame(check);
      };
      check();
    });
    return { active, switchMs: Number((performance.now() - started).toFixed(2)) };
  }, id);
  stageSwitches.push({ stage: id, ...result });
}

const scroll = await page.evaluate(async () => {
  const startY = 0;
  const maxY = Math.max(0, document.documentElement.scrollHeight - innerHeight);
  let frames = 0;
  let firstFrame = 0;
  let lastFrame = 0;
  let direction = 1;
  let position = startY;
  let cls = 0;
  const shifts = [];
  const observer = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (!entry.hadRecentInput) {
        cls += entry.value;
        shifts.push({ value: entry.value, startTime: entry.startTime, sources: (entry.sources ?? []).map(source => ({ node: source.node?.outerHTML?.slice(0, 180), previousRect: source.previousRect, currentRect: source.currentRect })) });
      }
    }
  });
  observer.observe({ type: "layout-shift", buffered: true });
  const started = performance.now();
  await new Promise((resolve) => {
    const tick = (time) => {
      if (!firstFrame) firstFrame = time;
      lastFrame = time;
      frames += 1;
      position += 10 * direction;
      if (position >= maxY || position <= 0) direction *= -1;
      window.scrollTo(0, Math.max(0, Math.min(maxY, position)));
      if (time - started < 2200) requestAnimationFrame(tick);
      else resolve();
    };
    requestAnimationFrame(tick);
  });
  observer.disconnect();
  const duration = lastFrame - firstFrame;
  return {
    durationMs: Number(duration.toFixed(2)),
    frames,
    fps: Number((frames / (duration / 1000)).toFixed(2)),
    cls: Number(cls.toFixed(5)),
    layoutShifts: shifts,
    scrollHeight: document.documentElement.scrollHeight,
  };
});

const revealStates = await page.evaluate(() => ({
  strip: document.querySelector(".home-strip")?.getAttribute("data-revealed"),
  projects: document.querySelector(".featured-home")?.getAttribute("data-revealed"),
  approach: document.querySelector(".home-invite")?.getAttribute("data-revealed"),
  footerOpacity: getComputedStyle(document.querySelector(".site-footer")).opacity,
  footerTransform: getComputedStyle(document.querySelector(".site-footer")).transform,
  heroWords: [...document.querySelectorAll(".hero-word")].map((word) => ({
    opacity: getComputedStyle(word).opacity,
    transform: getComputedStyle(word).transform,
    animationDelay: getComputedStyle(word).animationDelay,
    animationDuration: getComputedStyle(word).animationDuration,
  })),
  heroWordMaxEndMs: Math.max(...[...document.querySelectorAll(".hero-word")].map((word) => {
    const style = getComputedStyle(word);
    const toMs = (value) => value.trim().endsWith("ms") ? parseFloat(value) : parseFloat(value) * 1000;
    return toMs(word.style.animationDelay || "0ms") + toMs(style.getPropertyValue("--hero-word-duration") || "0ms");
  })),
}));

await page.emulateMedia({ reducedMotion: "reduce" });
await page.reload({ waitUntil: "networkidle" });
const reducedMotion = await page.evaluate(() => ({
  indicatorDisplay: getComputedStyle(document.querySelector(".home-stage-indicator")).display,
  heroWordsVisible: [...document.querySelectorAll(".hero-word")].every((word) => getComputedStyle(word).opacity === "1"),
  revealSectionsVisible: [".home-strip", ".featured-home", ".home-invite"].every((selector) => {
    const element = document.querySelector(selector);
    return getComputedStyle(element).opacity === "1" && getComputedStyle(element).transform === "none";
  }),
}));

await page.setViewportSize({ width: 390, height: 844 });
await page.emulateMedia({ reducedMotion: "no-preference" });
await page.reload({ waitUntil: "networkidle" });
const mobile = await page.evaluate(() => ({
  indicatorDisplay: getComputedStyle(document.querySelector(".home-stage-indicator")).display,
  horizontalOverflow: document.documentElement.scrollWidth > innerWidth,
  scrollWidth: document.documentElement.scrollWidth,
  innerWidth,
}));

const report = {
  viewport: "1440x900",
  cpuThrottle: "4x",
  initialLoaderCount,
  headlineVisible,
  indicatorVisible,
  stageSwitches,
  scroll,
  revealStates,
  reducedMotion,
  mobile,
  pageErrors: errors,
};
mkdirSync("qa-reports", { recursive: true });
writeFileSync("qa-reports/home-scroll.json", JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));

const failed =
  initialLoaderCount !== 0 ||
  !headlineVisible ||
  !indicatorVisible ||
  stageSwitches.some((item) => !item.active || item.switchMs >= 300) ||
  scroll.fps < 55 ||
  scroll.cls > 0.001 ||
  revealStates.strip !== "true" ||
  revealStates.projects !== "true" ||
  revealStates.approach !== "true" ||
  revealStates.footerOpacity !== "1" ||
  revealStates.footerTransform !== "none" ||
  revealStates.heroWordMaxEndMs > 600 ||
  revealStates.heroWords.some((word) => word.opacity !== "1" || word.transform !== "none") ||
  !reducedMotion.heroWordsVisible ||
  !reducedMotion.revealSectionsVisible ||
  reducedMotion.indicatorDisplay !== "none" ||
  mobile.indicatorDisplay !== "none" ||
  mobile.horizontalOverflow ||
  errors.length > 0;
await browser.close();
if (failed) process.exitCode = 1;
