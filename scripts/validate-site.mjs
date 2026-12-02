import { readFile, access } from "node:fs/promises";
import path from "node:path";
import { runInNewContext } from "node:vm";

const root = new URL("../", import.meta.url);
const base = "https://ilyaminineli.github.io/eli_lab-voicebox/";
const read = (p) => readFile(new URL(p, root), "utf8");
const manifestSource = await read("assets/js/main.js");
const start = manifestSource.indexOf("const voicebanks = [");
const close = manifestSource.indexOf("\n];", start);
if (start < 0 || close < 0)
  throw new Error("Public voicebank manifest not found.");
const records = runInNewContext(
  "(" +
    manifestSource.slice(start + "const voicebanks = ".length, close + 2) +
    ")",
);
const ids = new Set(records.map((record) => record.id));
const pages = [
  "index.html",
  "voicebanks.html",
  "releases.html",
  "about.html",
  "voicebank.html",
];
const seenTitles = new Set();
const seenDescriptions = new Set();
const seenCanonicals = new Set();
let internalLinks = 0;

const fail = [];
const ensureFile = async (p, label) => {
  try {
    await access(new URL(p, root));
  } catch {
    fail.push(`${label}: missing file ${p}`);
  }
};

for (const page of pages) {
  const html = await read(page);
  const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim();
  const description = html
    .match(
      /<meta\s+name=["']description["'][^>]*content=["']([^"']+)["']/i,
    )?.[1]
    ?.trim();
  const canonicalTags = [
    ...html.matchAll(
      /<link\s+rel=["']canonical["'][^>]*href=["']([^"']+)["'][^>]*>/gi,
    ),
  ];
  if (!title) fail.push(`${page}: missing title`);
  else if (seenTitles.has(title))
    fail.push(`${page}: duplicate title: ${title}`);
  else seenTitles.add(title);
  if (!description) fail.push(`${page}: missing meta description`);
  else if (seenDescriptions.has(description))
    fail.push(`${page}: duplicate meta description`);
  else seenDescriptions.add(description);
  if (canonicalTags.length !== 1)
    fail.push(
      `${page}: expected one canonical declaration, found ${canonicalTags.length}`,
    );
  if (canonicalTags[0]) {
    const canonical = canonicalTags[0][1];
    if (!canonical.startsWith(base))
      fail.push(`${page}: canonical outside production base: ${canonical}`);
    if (seenCanonicals.has(canonical))
      fail.push(`${page}: duplicate canonical URL: ${canonical}`);
    seenCanonicals.add(canonical);
  }
  const idsInPage = [...html.matchAll(/\bid=["']([^"']+)["']/gi)].map(
    (match) => match[1],
  );
  const duplicateIds = idsInPage.filter(
    (id, index) => idsInPage.indexOf(id) !== index,
  );
  if (duplicateIds.length)
    fail.push(
      `${page}: duplicate id attributes: ${[...new Set(duplicateIds)].join(", ")}`,
    );
  if (idsInPage.filter((id) => id === "main-content").length !== 1)
    fail.push(`${page}: expected exactly one #main-content target`);

  for (const match of html.matchAll(/\b(?:href|src)=["']([^"']+)["']/gi)) {
    const value = match[1].trim();
    if (
      !value ||
      value.startsWith("#") ||
      /^(?:https?:|mailto:|tel:|data:|javascript:)/i.test(value)
    )
      continue;
    const parsed = new URL(value, base + page);
    if (parsed.origin !== new URL(base).origin) continue;
    const relative = decodeURIComponent(
      parsed.pathname.replace(/^\/eli_lab-voicebox\//, "").replace(/^\//, ""),
    );
    const localPath = relative || "index.html";
    await ensureFile(localPath, `${page} link`);
    if (
      parsed.pathname.endsWith("/voicebank.html") ||
      parsed.pathname.endsWith("voicebank.html")
    ) {
      const id = parsed.searchParams.get("id");
      if (!id || !ids.has(id))
        fail.push(`${page}: voicebank link has unknown id: ${value}`);
    }
    internalLinks++;
  }
}

const sitemap = await read("sitemap.xml");
const locations = [...sitemap.matchAll(/<loc>([\s\S]*?)<\/loc>/g)].map((m) =>
  m[1].replace(/&amp;/g, "&"),
);
const expected = [
  base,
  ...["voicebanks.html", "releases.html", "about.html"].map(
    (p) => new URL(p, base).href,
  ),
  ...records.map((record) => new URL(record.link, base).href),
];
for (const url of expected)
  if (!locations.includes(url))
    fail.push(`sitemap.xml: missing public URL ${url}`);
if (new Set(locations).size !== locations.length)
  fail.push("sitemap.xml: duplicate URL entries");
if (!sitemap.startsWith('<?xml version="1.0"'))
  fail.push("sitemap.xml: missing XML declaration");
const robots = await read("robots.txt");
if (!robots.includes(`Sitemap: ${base}sitemap.xml`))
  fail.push("robots.txt: sitemap reference missing or incorrect");

if (fail.length) {
  console.error("Site validation failed:");
  fail.forEach((message) => console.error(" - " + message));
  process.exit(1);
}
console.log(
  `Site validation passed: ${pages.length} HTML templates, ${records.length} public voicebank records, ${locations.length} sitemap URLs, ${internalLinks} internal references.`,
);
