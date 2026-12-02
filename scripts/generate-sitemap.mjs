import { readFile, writeFile } from "node:fs/promises";
import { runInNewContext } from "node:vm";

const base = "https://ilyaminineli.github.io/eli_lab-voicebox/";
const source = await readFile(
  new URL("../assets/js/main.js", import.meta.url),
  "utf8",
);
const start = source.indexOf("const voicebanks = [");
const close = source.indexOf("\n];", start);
if (start < 0 || close < 0)
  throw new Error("Voicebank manifest was not found in assets/js/main.js.");

const literal = source.slice(start + "const voicebanks = ".length, close + 2);
const voicebanks = runInNewContext("(" + literal + ")");
if (!Array.isArray(voicebanks) || voicebanks.length === 0) {
  throw new Error("The public voicebank manifest is empty or invalid.");
}

const staticPaths = ["", "voicebanks.html", "releases.html", "about.html"];
const locations = [
  ...staticPaths.map((path) => new URL(path, base).href),
  ...voicebanks.map((record) => new URL(record.link, base).href),
];
const uniqueLocations = [...new Set(locations)];
if (uniqueLocations.length !== locations.length) {
  throw new Error(
    "Duplicate canonical URLs found in the public voicebank manifest.",
  );
}
const xmlEscape = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...uniqueLocations.map((url) => `  <url><loc>${xmlEscape(url)}</loc></url>`),
  "</urlset>",
  "",
].join("\n");
await writeFile(new URL("../sitemap.xml", import.meta.url), xml, "utf8");
console.log(
  `Generated sitemap.xml with ${uniqueLocations.length} canonical URLs (${voicebanks.length} voicebank records).`,
);
