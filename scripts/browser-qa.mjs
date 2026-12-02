import { createServer } from "node:http";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";

const root = resolve(new URL("..", import.meta.url).pathname);
const artifacts = resolve(root, "qa-artifacts");
await mkdir(artifacts, { recursive: true });
const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
};
const server = createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(
      new URL(req.url, "http://127.0.0.1").pathname,
    );
    const requested =
      pathname === "/" ? "index.html" : pathname.replace(/^\//, "");
    const file = resolve(root, requested);
    if (file !== root && !file.startsWith(root + sep))
      throw new Error("Invalid path");
    const body = await readFile(file);
    res.writeHead(200, {
      "content-type": mime[extname(file)] || "application/octet-stream",
    });
    res.end(body);
  } catch {
    res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    res.end("Not found");
  }
});
await new Promise((resolveListen) =>
  server.listen(4173, "127.0.0.1", resolveListen),
);

const base = "http://127.0.0.1:4173/";
const productionBase = "https://ilyaminineli.github.io/eli_lab-voicebox/";
const dataSource = await readFile(resolve(root, "assets/js/main.js"), "utf8");
const start = dataSource.indexOf("const voicebanks = [");
const close = dataSource.indexOf("\n];", start);
const records = (await import("node:vm")).runInNewContext(
  "(" + dataSource.slice(start + "const voicebanks = ".length, close + 2) + ")",
);
const routes = [
  "/",
  "/voicebanks.html",
  "/releases.html",
  "/about.html",
  ...records.map(
    (record) => `/voicebank.html?id=${encodeURIComponent(record.id)}`,
  ),
];
const viewports = [
  { name: "desktop", width: 1440, height: 960 },
  { name: "mobile", width: 390, height: 844 },
];
const failures = [];
const seenCanonicals = new Set();
const seenDescriptions = new Set();
const report = {
  testedAt: new Date().toISOString(),
  routes: routes.length,
  viewports: viewports.map((v) => v.name),
  pageChecks: [],
  accessibility: [],
  consoleErrors: [],
  failedLocalResponses: [],
};
const browser = await chromium.launch({ headless: true });

try {
  for (const route of routes) {
    for (const viewport of viewports) {
      const context = await browser.newContext({
        viewport: { width: viewport.width, height: viewport.height },
        deviceScaleFactor: 1,
      });
      const page = await context.newPage();
      page.on("pageerror", (error) =>
        report.consoleErrors.push({
          route,
          viewport: viewport.name,
          message: error.message,
        }),
      );
      page.on("console", (message) => {
        if (
          message.type() === "error" &&
          message.location().url.startsWith(base)
        ) {
          report.consoleErrors.push({
            route,
            viewport: viewport.name,
            message: message.text(),
          });
        }
      });
      page.on("response", (response) => {
        if (response.url().startsWith(base) && response.status() >= 400) {
          report.failedLocalResponses.push({
            route,
            viewport: viewport.name,
            status: response.status(),
            url: response.url(),
          });
        }
      });
      const response = await page.goto(base.replace(/\/$/, "") + route, {
        waitUntil: "domcontentloaded",
      });
      await page.waitForTimeout(150);
      const snapshot = await page.evaluate(() => {
        const allIds = [...document.querySelectorAll("[id]")].map(
          (node) => node.id,
        );
        const duplicates = [
          ...new Set(
            allIds.filter((id, index) => allIds.indexOf(id) !== index),
          ),
        ];
        const skip = document.querySelector(".skip-link");
        const skipRect = skip?.getBoundingClientRect();
        return {
          title: document.title,
          description:
            document.querySelector('meta[name="description"]')?.content || "",
          descriptionCount: document.querySelectorAll(
            'meta[name="description"]',
          ).length,
          canonical:
            document.querySelector('link[rel="canonical"]')?.href || "",
          canonicalCount: document.querySelectorAll('link[rel="canonical"]')
            .length,
          language: document.documentElement.lang,
          mainCount: document.querySelectorAll("main").length,
          h1Count: document.querySelectorAll("h1").length,
          duplicateIds: duplicates,
          documentWidth: document.documentElement.scrollWidth,
          viewportWidth: window.innerWidth,
          skipLink: skip
            ? {
                top: skipRect.top,
                bottom: skipRect.bottom,
                position: getComputedStyle(skip).position,
                visibleByDefault:
                  skipRect.bottom > 0 &&
                  getComputedStyle(skip).visibility !== "hidden",
              }
            : null,
          images: [...document.images].map((img) => ({
            alt: img.alt,
            complete: img.complete,
            naturalWidth: img.naturalWidth,
            src: img.currentSrc || img.src,
          })),
          links: [...document.querySelectorAll("a")].length,
        };
      });
      const label = `${route} @ ${viewport.name}`;
      if (!response || response.status() !== 200)
        failures.push(`${label}: HTTP ${response?.status() ?? "no response"}`);
      if (!snapshot.title) failures.push(`${label}: missing document title`);
      if (!snapshot.description || snapshot.descriptionCount !== 1)
        failures.push(
          `${label}: expected exactly one non-empty meta description, found ${snapshot.descriptionCount}`,
        );
      if (snapshot.canonicalCount !== 1)
        failures.push(
          `${label}: expected exactly one canonical declaration, found ${snapshot.canonicalCount}`,
        );
      const expectedCanonical =
        productionBase + (route === "/" ? "" : route.slice(1));
      if (snapshot.canonical !== expectedCanonical)
        failures.push(
          `${label}: canonical mismatch: expected ${expectedCanonical}, got ${snapshot.canonical || "(missing)"}`,
        );
      if (viewport.name === "desktop") {
        if (seenCanonicals.has(snapshot.canonical))
          failures.push(
            `${label}: canonical URL is not unique across rendered routes`,
          );
        if (seenDescriptions.has(snapshot.description))
          failures.push(
            `${label}: meta description is not unique across rendered routes`,
          );
        seenCanonicals.add(snapshot.canonical);
        seenDescriptions.add(snapshot.description);
      }
      if (snapshot.mainCount !== 1)
        failures.push(
          `${label}: expected one main landmark, found ${snapshot.mainCount}`,
        );
      if (snapshot.h1Count !== 1)
        failures.push(`${label}: expected one h1, found ${snapshot.h1Count}`);
      if (snapshot.duplicateIds.length)
        failures.push(
          `${label}: duplicate IDs ${snapshot.duplicateIds.join(", ")}`,
        );
      if (snapshot.documentWidth > snapshot.viewportWidth + 1)
        failures.push(
          `${label}: horizontal page overflow ${snapshot.documentWidth}px > ${snapshot.viewportWidth}px`,
        );
      if (snapshot.skipLink?.visibleByDefault)
        failures.push(`${label}: skip link is visible before keyboard focus`);

      if (
        [
          "/",
          "/voicebanks.html",
          "/releases.html",
          "/voicebank.html?id=iirai-v1",
        ].includes(route)
      ) {
        // Full-page captures should include artwork that is lazy-loaded below the fold.
        await page.evaluate(async () => {
          const images = [...document.images];
          images.forEach((image) => {
            image.loading = "eager";
          });
          await Promise.all(
            images.map((image) => image.decode().catch(() => undefined)),
          );
        });
        const safeName =
          route === "/"
            ? "home"
            : route === "/voicebanks.html"
              ? "voicebanks"
              : route.startsWith("/voicebank.html?")
                ? "voicebank-detail"
                : route.slice(1).replace(".html", "");
        await page.screenshot({
          path: resolve(artifacts, `${safeName}-${viewport.name}.png`),
          fullPage: true,
        });
      }

      // Confirm that the skip link is the first keyboard stop and reveals completely.
      await page.keyboard.press("Tab");
      const focusedSkip = await page.evaluate(() => {
        const active = document.activeElement;
        if (!active?.classList.contains("skip-link")) return null;
        const rect = active.getBoundingClientRect();
        return {
          top: rect.top,
          bottom: rect.bottom,
          width: rect.width,
          height: rect.height,
          visible: rect.top >= 0 && rect.bottom <= innerHeight,
        };
      });
      if (!focusedSkip?.visible)
        failures.push(
          `${label}: skip link did not become fully visible as the first keyboard focus target`,
        );
      else if (focusedSkip.width < 80 || focusedSkip.height < 24)
        failures.push(`${label}: skip link frame is unexpectedly small`);

      const axe = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      report.accessibility.push({
        route,
        viewport: viewport.name,
        violationCount: axe.violations.length,
        violations: axe.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          description: v.description,
          nodes: v.nodes.map((n) => ({
            target: n.target,
            summary: n.failureSummary,
          })),
        })),
      });
      for (const violation of axe.violations)
        failures.push(
          `${label}: axe ${violation.impact || "unknown"} ${violation.id} (${violation.nodes.length} nodes)`,
        );

      report.pageChecks.push({
        route,
        viewport: viewport.name,
        status: response?.status(),
        ...snapshot,
        skipFocused: focusedSkip,
      });
      await context.close();
    }
  }
} finally {
  await browser.close();
  await new Promise((resolveClose) => server.close(resolveClose));
}
report.failures = failures;
await writeFile(
  resolve(artifacts, "report.json"),
  JSON.stringify(report, null, 2),
);
console.log(
  JSON.stringify(
    {
      routes: report.routes,
      viewportRuns: report.pageChecks.length,
      axeRuns: report.accessibility.length,
      failures: failures.length,
      screenshots: [
        "home-desktop.png",
        "home-mobile.png",
        "voicebanks-desktop.png",
        "voicebanks-mobile.png",
        "releases-desktop.png",
        "releases-mobile.png",
        "voicebank-detail-desktop.png",
        "voicebank-detail-mobile.png",
      ],
    },
    null,
    2,
  ),
);
if (failures.length) {
  failures.forEach((failure) => console.error("FAIL " + failure));
  process.exitCode = 1;
} else {
  console.log("Browser accessibility and responsive checks passed.");
}
