import { chromium } from "playwright";
import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";

const base = process.env.QA_BASE_URL ?? "http://127.0.0.1:3000";
const executable = chromium.executablePath();
const cli = "node_modules/lighthouse/cli/index.js";
mkdirSync("qa-reports", { recursive: true });
for (const route of ["/", "/projects", "/lab", "/build"]) {
  const name = route === "/" ? "home" : route.slice(1);
  const output = "qa-reports/lighthouse-" + name + ".json";
  const result = spawnSync(process.execPath, [
    cli, base + route,
    "--chrome-path=" + executable,
    "--chrome-flags=--headless --no-sandbox",
    "--form-factor=mobile",
    "--only-categories=performance,accessibility,best-practices,seo",
    "--output=json",
    "--output-path=" + output
  ], { stdio: "inherit" });
  if (result.status !== 0) process.exit(result.status ?? 1);
  const report = JSON.parse(readFileSync(output, "utf8"));
  const scores = Object.fromEntries(["performance", "accessibility", "best-practices", "seo"].map(key => [key, Math.round((report.categories?.[key]?.score ?? 0) * 100)]));
  const metrics = Object.fromEntries(["first-contentful-paint","largest-contentful-paint","speed-index","total-blocking-time","cumulative-layout-shift"].map(key => [key, report.audits?.[key]?.displayValue ?? "unavailable"]));
  const lcpElement = report.audits?.["largest-contentful-paint-element"]?.details?.items?.[0]?.node?.snippet ?? "unavailable";
  console.log(name, JSON.stringify({ scores, metrics, lcpElement }));
  if (scores.performance < 90 || scores.accessibility < 95) process.exitCode = 1;
}
