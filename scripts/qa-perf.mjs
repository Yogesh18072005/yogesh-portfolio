import { chromium } from "playwright";

const base = process.env.QA_BASE_URL ?? "http://127.0.0.1:3000";
const routes = ["/about", "/projects", "/lab", "/contact", "/build", "/projects/autotubeai", "/projects/brandpulse", "/projects/viralcut"];
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const client = await page.context().newCDPSession(page);
await client.send("Emulation.setCPUThrottlingRate", { rate: 4 });
const transitions = [];
await page.goto(base, { waitUntil: "networkidle" });

for (const route of routes) {
  const label = route === "/about" ? "About" : route === "/projects" ? "Projects" : route === "/lab" ? "Tech Lab" : route === "/contact" ? "Contact" : route === "/build" ? "Build Notes" : "Projects";
  const link = page.locator(".site-nav-menu a").filter({ hasText: label }).first();
  if (await link.count()) {
    const start = await page.evaluate(() => performance.now());
    await link.click();
    await page.waitForURL(url => url.pathname === route);
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    const end = await page.evaluate(() => performance.now());
    const fps = await page.evaluate(async () => {
      let frames = 0, running = true;
      const tick = () => { frames++; if (running) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
      await new Promise(resolve => setTimeout(resolve, 1000));
      running = false;
      return frames;
    });
    transitions.push({ route, switchMs: Number((end - start).toFixed(1)), fpsApprox: fps });
  }
}
const chunks = await page.evaluate(() => performance.getEntriesByType("resource")
  .filter(entry => entry.name.includes("/_next/static/chunks/") && entry.name.endsWith(".js"))
  .map(entry => ({ url: entry.name.split("/").pop(), transferBytes: entry.transferSize || 0, resourceBytes: entry.encodedBodySize || 0 }))
  .sort((a,b) => b.resourceBytes - a.resourceBytes).slice(0,10));
const css = await page.evaluate(async () => {
  let text = "";
  for (const sheet of [...document.styleSheets]) { try { for (const rule of sheet.cssRules) text += rule.cssText + "\n"; } catch {} }
  return { infiniteAnimations: (text.match(/animation[^;]*infinite/gi)||[]).length, blur: (text.match(/blur\s*\(/gi)||[]).length, backdropFilter: (text.match(/backdrop-filter\s*:/gi)||[]).length };
});
console.log(JSON.stringify({ transitions, top10JsChunks: chunks, css }, null, 2));
if (transitions.some(x => x.switchMs >= 300 || x.fpsApprox < 55)) process.exitCode = 1;
await browser.close();
