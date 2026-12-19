import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";

const base = process.env.QA_BASE_URL ?? "http://127.0.0.1:3000";
const routes = ["/", "/about", "/projects", "/lab", "/contact", "/build", "/projects/autotubeai", "/projects/brandpulse", "/projects/viralcut"];
const sizes = [{ name: "desktop", width: 1440, height: 900 }, { name: "mobile", width: 390, height: 844 }];
const browser = await chromium.launch({ headless: true });
const results = [];

for (const size of sizes) {
  for (const route of routes) {
    const page = await browser.newPage({ viewport: { width: size.width, height: size.height } });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    const response = await page.goto(base + route, { waitUntil: "networkidle" });
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += innerHeight * 0.8) {
        scrollTo(0, y);
        await new Promise(resolve => setTimeout(resolve, 50));
      }
      scrollTo(0, 0);
      await new Promise(resolve => setTimeout(resolve, 250));
    });
    const metrics = await page.evaluate(() => {
      const visible = element => {
        const style = getComputedStyle(element);
        const rect = element.getBoundingClientRect();
        return style.display !== "none" && style.visibility !== "hidden" && Number(style.opacity) > 0 && rect.width > 0 && rect.height > 0;
      };
      const textElements = [...document.querySelectorAll("body *")].filter(element =>
        [...element.childNodes].some(node => node.nodeType === Node.TEXT_NODE && node.textContent.trim()) && visible(element)
      );
      const smallText = textElements.map(element => ({
        tag: element.tagName,
        className: typeof element.className === "string" ? element.className : "",
        text: (element.innerText || "").trim().slice(0, 80),
        fontSize: getComputedStyle(element).fontSize
      })).filter(item => parseFloat(item.fontSize) < 12);
      const contrast = textElements.map(element => {
        const fg = getComputedStyle(element).color.match(/rgba?\(([^)]+)\)/);
        if (!fg) return null;
        const f = fg[1].split(",").map(Number);
        let bg = [247, 248, 252], gradient = false;
        const ancestors = [];
        for (let node = element; node && node !== document.documentElement; node = node.parentElement) ancestors.push(node);
        for (const node of ancestors.reverse()) {
          const style = getComputedStyle(node);
          if (style.backgroundImage !== "none") gradient = true;
          const match = style.backgroundColor.match(/rgba?\(([^)]+)\)/);
          if (match) {
            const p = match[1].split(",").map(Number);
            const alpha = p.length > 3 ? p[3] : 1;
            bg = bg.map((channel, index) => p[index] * alpha + channel * (1 - alpha));
          }
        }
        const foregroundAlpha = f.length > 3 ? f[3] : 1;
        const blendedForeground = f.slice(0, 3).map((channel, index) => channel * foregroundAlpha + bg[index] * (1 - foregroundAlpha));
        const lum = rgb => {
          const c = rgb.map(v => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; });
          return .2126 * c[0] + .7152 * c[1] + .0722 * c[2];
        };
        const a = lum(blendedForeground), b = lum(bg);
        const large = parseFloat(getComputedStyle(element).fontSize) >= 24 ||
          (parseFloat(getComputedStyle(element).fontSize) >= 18.66 && Number(getComputedStyle(element).fontWeight) >= 700);
        const value = (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
        return { text: (element.innerText || "").trim().slice(0, 70), ratio: Number(value.toFixed(2)), minimum: large ? 3 : 4.5, gradient };
      }).filter(Boolean);
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth,
        smallText,
        contrastFailures: contrast.filter(item => item.ratio < item.minimum && !item.gradient),
        gradientTextNeedsPixelAudit: contrast.filter(item => item.gradient).length,
        hamburgerVisible: !!document.querySelector(".site-nav-toggle") && getComputedStyle(document.querySelector(".site-nav-toggle")).display !== "none"
      };
    });
    const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    results.push({
      route, viewport: size.name, status: response?.status(),
      horizontalOverflow: metrics.scrollWidth > metrics.innerWidth,
      overflowPx: metrics.scrollWidth - metrics.innerWidth,
      smallText: metrics.smallText,
      solidBackgroundContrastFailures: metrics.contrastFailures,
      gradientTextNeedsPixelAudit: metrics.gradientTextNeedsPixelAudit,
      hamburgerVisible: metrics.hamburgerVisible,
      axeViolations: axe.violations.map(v => ({ id: v.id, impact: v.impact, count: v.nodes.length, help: v.help })),
      pageErrors: errors
    });
    await page.close();
  }
}

const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(base, { waitUntil: "networkidle" });
await page.keyboard.press("Control+k");
const dialog = page.getByRole("dialog");
const dialogExists = await dialog.count() === 1;
const ariaModal = dialogExists ? await dialog.getAttribute("aria-modal") : null;
const focusInside = dialogExists ? await dialog.evaluate(el => el.contains(document.activeElement)) : false;
let focusTrapHeld = false;
let enterNavigated = false;
if (dialogExists) {
  for (let i = 0; i < 18; i++) await page.keyboard.press("Tab");
  focusTrapHeld = await dialog.evaluate(el => el.contains(document.activeElement));
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await page.waitForURL(url => url.pathname === "/about");
  enterNavigated = true;
}
await page.keyboard.press("Control+k");
await page.keyboard.press("Escape");
const focusReturned = await page.locator(".command-palette-trigger").evaluate(el => document.activeElement === el);
const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
await mobile.goto(base, { waitUntil: "networkidle" });
const toggle = mobile.locator(".site-nav-toggle");
await toggle.click();
const hamburgerOpened = await toggle.getAttribute("aria-expanded") === "true";
const hamburgerMenuVisible = await mobile.locator("#primary-navigation").isVisible();
await mobile.keyboard.press("Escape");
const hamburgerEscapeClosed = await toggle.getAttribute("aria-expanded") === "false";
const hamburgerFocusReturned = await toggle.evaluate(el => document.activeElement === el);
await mobile.close();
const skipLink = page.locator(".skip-link");
await skipLink.focus();
const skipLinkVisible = await skipLink.evaluate(el => el.getBoundingClientRect().top >= 0);
await page.goto(base + "/about", { waitUntil: "networkidle" });
const inspect = page.locator(".inspect-panel-trigger").first();
const inspectCollapsedByDefault = await inspect.getAttribute("aria-expanded") === "false";
await inspect.click();
const inspectOpens = await inspect.getAttribute("aria-expanded") === "true";
console.log(JSON.stringify({ results, keyboard: { dialogExists, ariaModal, focusInside, focusTrapHeld, enterNavigated, focusReturned, hamburgerOpened, hamburgerMenuVisible, hamburgerEscapeClosed, hamburgerFocusReturned, skipLinkVisible, inspectCollapsedByDefault, inspectOpens } }, null, 2));
const failed = results.some(r => r.status !== 200 || r.horizontalOverflow || r.smallText.length || r.solidBackgroundContrastFailures.length || r.axeViolations.length || r.pageErrors.length) ||
  !dialogExists || ariaModal !== "true" || !focusInside || !focusTrapHeld || !enterNavigated || !focusReturned || !hamburgerOpened || !hamburgerMenuVisible || !hamburgerEscapeClosed || !hamburgerFocusReturned || !skipLinkVisible || !inspectCollapsedByDefault || !inspectOpens;
if (failed) process.exitCode = 1;
await browser.close();
