// Build one crawlable static HTML document per voicebank record.
// Run with: node scripts/generate-voicebank-pages.mjs
import { readFile, writeFile, mkdir } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const base = "https://ilyaminineli.github.io/eli_lab-voicebox/";
const source = await readFile(new URL("assets/js/main.js", root), "utf8");
const start = source.indexOf("const voicebanks = [");
const end = source.indexOf("\\nfunction renderVoicebanks", start);
if (start < 0 || end < 0) throw new Error("Could not locate the voicebank data array in assets/js/main.js");
const data = source.slice(start + "const voicebanks = ".length, end).trim().replace(/;$/, "");
const voicebanks = Function('"use strict"; return (' + data + ')')();

const template = await readFile(new URL("voicebank.html", root), "utf8");
const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[c]);
const metadata = (vb) => {
  const canonical = new URL(`voicebanks/${vb.id}.html`, base).href;
  const title = `${vb.name} — ${vb.version} | eli_lab voicebox`;
  const description = `${vb.name}: ${vb.description} ${vb.releaseDate ? `Released ${vb.releaseDate}. ` : ""}Individual specifications, recording notes and source links from the eli_lab voicebank catalogue.`.replace(/\s+/g, " ").trim().slice(0, 300);
  const image = new URL(vb.cover, base).href;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": canonical + "#voicebank",
    "name": vb.name,
    "description": description,
    "url": canonical,
    "image": image,
    "creator": { "@type": "Person", "name": "Ilya Minin (Eli)" },
    "inLanguage": vb.language || "Japanese",
    ...(vb.releaseDate ? { "datePublished": vb.releaseDate } : {}),
    ...(vb.genre ? { "genre": vb.genre } : {})
  };
  return `<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}" />
<meta name="author" content="Ilya Minin (Eli)" />
<meta name="robots" content="index,follow" />
<link rel="canonical" href="${esc(canonical)}" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="eli_lab voicebox" />
<meta property="og:title" content="${esc(title)}" />
<meta property="og:description" content="${esc(description)}" />
<meta property="og:url" content="${esc(canonical)}" />
<meta property="og:image" content="${esc(image)}" />
<meta property="og:image:alt" content="${esc(vb.name)} cover artwork" />
<meta property="og:locale" content="en_GB" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${esc(title)}" />
<meta name="twitter:description" content="${esc(description)}" />
<meta name="twitter:image" content="${esc(image)}" />
<meta name="twitter:image:alt" content="${esc(vb.name)} cover artwork" />
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>`;
};
await mkdir(new URL("voicebanks/", root), { recursive: true });
for (const vb of voicebanks) {
  const canonical = new URL(`voicebanks/${vb.id}.html`, base).href;
  const filename = `${vb.id}.html`;
  const meta = metadata(vb);
  let html = template.replace(/<title>[\s\S]*?<\/title>[\s\S]*?(?=<link rel="preconnect")/, meta + "\n    ");
  html = html.replace(/<script src="assets\/js\/main\.js"><\/script>/, '<script src="../assets/js/main.js"></script>');
  html = html.replace('href="index.html"', 'href="../index.html"')
    .replace('href="voicebanks.html"', 'href="../voicebanks.html"')
    .replace('href="releases.html"', 'href="../releases.html"')
    .replace('href="about.html"', 'href="../about.html"');
  html = html.replace('id="main-content"', 'id="main-content"');
  html = html.replace('<div class="vb-detail">', `<div class="vb-detail" data-prerendered-voicebank="${esc(vb.id)}">`);
  html = html.replace('id="vb-name">Name</h2>', `id="vb-name">${esc(vb.name)}</h2>`);
  html = html.replace('id="vb-version">V1</span>', `id="vb-version">${esc(vb.version)}</span>`);
  await writeFile(new URL(`voicebanks/${filename}`, root), html, "utf8");
}
console.log(`Generated ${voicebanks.length} static voicebank pages.`);
