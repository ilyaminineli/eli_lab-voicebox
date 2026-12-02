# Voicebox Data Sources

The voicebox is a directory, not the authority for technical specifications. The source projects' manuals, release records and package metadata take precedence. The catalogue preserves generation-specific pitch maps and records source conflicts where they remain unresolved.

## イーライ / 茜音イーライ / 茜音イーライ・暁

Primary project: https://ilyaminineli.github.io/Iirai/

Canonical technical references:

- [Voicebank specification](https://github.com/ilyaminineli/Iirai/blob/main/docs/VOICEBANK.md)
- [Usage guide](https://github.com/ilyaminineli/Iirai/blob/main/docs/USAGE.md)
- [Release history](https://github.com/ilyaminineli/Iirai/blob/main/docs/RELEASES.md)
- [Generation manifest](https://github.com/ilyaminineli/Iirai/blob/main/metadata/generations.json)
- [Generation 2 voicebank metadata](https://github.com/ilyaminineli/Iirai/blob/main/metadata/voicebank.json)

### Generation 1 — イーライ (Iirai) v1.5

- Release date: 2026-03-02
- Recording: Japanese CVVC
- Subbank: `_C4` — C1–B7
- Package: `JPN.v_1.5.zip` — 38,271,335 bytes
- [GitHub release](https://github.com/ilyaminineli/Iirai/releases/tag/%E3%82%A4%E3%83%BC%E3%83%A9%E3%82%A4)
- [BowlRoll](https://bowlroll.net/file/349204)

The C1–B7 endpoint map is the maintained project specification. The release notes list the `_C4` subbank but do not enumerate its range endpoints. Treat the endpoints as a maintainer-confirmed project map, not as a range independently transcribed from the release notes.

### Generation 2 — 茜音イーライ (Akane Iirai)

- Release date: 2026-03-13
- Recording: Japanese CVVC; Romaji-encoded with CVVC aliases
- `_A3` — G#3–B7
- `_F3` — D#3–G3
- `_C3` — C1–D3
- Recommended tempo: 70–120 BPM
- Package: `Akane_Iirai_JPN.zip` — 105,058,603 bytes
- [GitHub release](https://github.com/ilyaminineli/Iirai/releases/tag/%E8%8C%9C%E9%9F%B3%E3%82%A4%E3%83%BC%E3%83%A9%E3%82%A4)
- [BowlRoll](https://bowlroll.net/file/350273)

The release notes confirm three pitch labels, improved pronunciation and accent, included resamplers, an OpenUtau-ready setup and refined Moresampler configurations. The endpoints are the maintained project map. A README bundled with the release tag says “Single pitch”; that statement conflicts with the release notes and is treated as stale. The release ledger and machine-readable generation manifest date the release to 13 March 2026; the separate `docs/VERSIONS.md` page says 15 March, so the catalogue follows the release ledger/manifest and records that date discrepancy here.

### Generation 3 — 茜音イーライ・暁 (Akane Iirai · Akatsuki) v3.0

- Release date: 2026-10-05
- Recording: Japanese CVVC; Romaji-encoded and CVVC-aliased
- `_C4` — A#3–B7
- `_G3` — G3–A3
- `_F3` — D3–F#3
- `_C3` — C1–C#3
- Sample format: 44.1 kHz / 16-bit
- Approximate sample-size figure in the generation manifest: ~500 MB
- Recommended resamplers: Moresampler, TIPS and WORLDLINE-R
- Recommended bass setup: `g-30 MG40 Mb20`
- Package: `AkaneIiraiAkatsuki.zip` — 139,705,502 bytes
- [GitHub release](https://github.com/ilyaminineli/Iirai/releases/tag/%E8%8C%9C%E9%9F%B3%E3%82%A4%E3%83%BC%E3%83%A9%E3%82%A4%E3%83%BB%E6%9A%81)
- [Generation manifest at the v3.0 tag](https://github.com/ilyaminineli/Iirai/blob/c77e8badbcb03d15c713cf68f513364fb72b79fc/metadata/generations.json)
- [BowlRoll](https://bowlroll.net/file/361799)

The four subbank ranges and sample information are recorded in the generation manifest committed with v3.0. The ~500 MB sample-size figure is not the same as the compressed ZIP size.

## 友人 (Eugene) / 友人RE (Eugene:RE)

Primary project: https://ilyaminineli.github.io/eugene-utau/

Canonical technical references:

- [Voicebank specification](https://github.com/ilyaminineli/eugene-utau/blob/main/docs/VOICEBANK.md)
- [Manual](https://github.com/ilyaminineli/eugene-utau/blob/main/docs/MANUAL.md)
- [Release records](https://github.com/ilyaminineli/eugene-utau/blob/main/docs/RELEASES.md)
- [Machine-readable family metadata](https://github.com/ilyaminineli/eugene-utau/blob/main/voicebank.json)
- [友人RE reclist](https://github.com/ilyaminineli/eugene-utau/blob/main/docs/RECLIST%20友人RE.md)

### Generation 1 — 友人 (Eugene)

- Release date: 2026-06-12
- Recording: Japanese CVVC; Romaji-encoded; CVVC aliases
- `_A4` — G4–B7
- `_A3` — G#3–B7
- `F3` — C1–F#4
- Recommended tempo: 70–120 BPM
- Recommended tools: TIPS, Moresampler, WORLDLINE-R and wavtool4vcv
- [GitHub release](https://github.com/ilyaminineli/eugene-utau/releases/tag/release)
- [BowlRoll](https://bowlroll.net/file/354839)

**Suffix discrepancy:** the creator-confirmed project specification records the third suffix as `F3` (without an underscore); the public release summary lists `_F3`. The original package's `character.yaml`, `prefix.map` and `oto.ini` are not tracked in the repository, so this difference is not independently verifiable from the tracked files. The former aggregate range `G#3–D3` is not an adequate substitute for the individual maps above.

### Generation 2 — 友人RE (Eugene:RE) v2.0

- Release date: 2026-10-05
- Recording: Japanese CVVC; Romaji-encoded
- `_G4` — F4–B7
- `_F3` — D#3–E4
- `_B2` — C1–D3
- Sample format: 44.1 kHz / 16-bit
- Approximate sample size: 500 MB
- Recommended tools: Moresampler, TIPS and WORLDLINE-R
- OpenUtau: 0.10+ is listed in the package readme; Windows/Linux and 4 GB+ RAM are listed in the project manual
- [GitHub release](https://github.com/ilyaminineli/eugene-utau/releases/tag/%E5%8F%8B%E4%BA%BARE)
- [BowlRoll](https://bowlroll.net/file/361801)

The three suffixes and their ranges are checked against the v2.0 package's `character.yaml`; the package `readme.txt` repeats the same three pairs. The audio folders use shorter names `G4`, `F3` and `B2`; use the configured suffixes above for the voicebank map.

## SPIDER

Primary project: https://ilyaminineli.github.io/SPIDER/

Canonical technical references:

- [Voicebank specification and OTO audit](https://github.com/ilyaminineli/SPIDER/blob/main/docs/VOICEBANK.md)
- [Manual reference](https://github.com/ilyaminineli/SPIDER/blob/main/docs/MANUAL.md)
- [Usage guide](https://github.com/ilyaminineli/SPIDER/blob/main/docs/USAGE.md)
- [Machine-readable specifications](https://github.com/ilyaminineli/SPIDER/blob/main/spider.json)
- [Release history](https://github.com/ilyaminineli/SPIDER/blob/main/docs/RELEASES.md)

### SPIDER v1.0

- Release date: 2026-10-05
- Engine: UTAU / OpenUtau
- Recording: Japanese CVVC
- Encoding and aliases: Romaji; CVVC and Kana
- Configured subbanks:
  - `_A4` — G4–B7
  - `_A3` — G#3–B7
  - `_F3` — C1–F#4
- Manual whole-bank recording range: F2–D3
- Manual whole-bank optimum range: C#2–A3
- Manual tempo: 80–150 BPM
- Default phonemizer: Japanese Presamp (OpenUtau)
- Text-file encoding: Shift-JIS
- OTO audit: 292 entries, 88 referenced WAV filenames, 158 aliases containing Kana, 133 Romaji/CVVC aliases, one boundary marker, no duplicate aliases and no malformed rows
- [GitHub release](https://github.com/ilyaminineli/SPIDER/releases/tag/Release)
- [BowlRoll](https://bowlroll.net/file/361798)

The per-subbank ranges come from the supplied `character.yaml`; the recording range, optimum range and tempo are separate fields transcribed from page 2 of the manual. The manual's separate `Range` field is printed as `n/a`. Do not conflate these fields.

The sample rate and bit depth are **not verified** because WAV files and their headers were not supplied for the audit. The ~500 MB installed-size figure is a project estimate, not a measured extracted size. GitHub's release metadata lists the compressed ZIP as 57,145,747 bytes (about 54.5 MiB), with SHA-256 `3d84cd9e13e0dd9fbbe2a530848993eb820ec87a2f62250d0c6efe2f7a057f10`.

## タキスマナ (Takismana)

Primary voicebank sources:

- [Takismana UTAU Wiki article](https://utau.fandom.com/wiki/Takismana)
- [Wiki-listed Takismana project page](https://visingers.github.io/Julia-Baranyuk/Takismana/) — returned HTTP 404 in the browser check on 2 December 2026; it is recorded as a source URL, not presented as a verified live project page.
- [Official source repository](https://github.com/Julia-Baranyuk/Takismana)
- [Takismana v1.0 release, tag `visinger`](https://github.com/Julia-Baranyuk/Takismana/releases/tag/visinger)
- [JIHANKI archive](https://ilyaminineli.github.io/jihanki-site/)
- [JIHANKI voicebank records](https://github.com/ilyaminineli/jihanki-site/blob/main/data/archive.js)
- [JIHANKI relationship records](https://github.com/ilyaminineli/jihanki-site/blob/main/js/relationships.js)
- [SPIDER project credits](https://github.com/ilyaminineli/SPIDER/blob/main/docs/VOICEBANK.md)

The Wiki article identifies Takismana as a Japanese CVVC voicebank, with a CVVC reclist, Romaji-encoded input and Kana aliases. It lists **F3–D4** in the bank's Range field and **C#3–A4** as the Optimum range, with **80–150 BPM** and Genre **Any**. Its categories identify the bank as Monopitch. The catalogue keeps the published Range and Optimum fields separate and does not invent a multi-pitch subbank map.

The article credits Julia Baranyuk and Ilya Minin (Eli) as creators, Ilya Minin (Eli) as illustrator, Julia Baranyuk as voice provider, and eikton for OTO / technical work. It allows R-18 content; commercial use of the voicebank and character is by contacting the creator; the article says the terms also apply to derivative characters / voices.

GitHub's release metadata identifies the release as **Takismana voicebank v1.0**, published **12 April 2026**, with the `CVVC.zip` asset (92,661,565 bytes) and SHA-256 `4c16277f9d0e40085c5875314010db9f8d1fc6b01e0f913334368c0363806994`. These values come from the release record rather than an independent rebuild of the ZIP.

The available Wiki article and repository landing README do not state a sample rate, bit depth, recommended resampler or phonemizer. The repository landing README points readers to a readme inside the voicebank package; that inner file was not independently inspected in this pass, so those fields remain unfilled rather than inferred.

JIHANKI's `voice-takismana` record remains useful for archival and relationship context. It is no longer used as the basis for the bank's release status or technical metadata.

## Catalogue entries without published range data

Nerami and Hiroshi Nitta remain marked as in production. No source in the supplied projects establishes their recording format or pitch ranges, so the catalogue does not assign them inferred values.

## Data rules

1. Keep subbank ranges separate. Do not replace them with a misleading aggregate envelope.
2. Distinguish configured tone ranges from manual recording range and optimum range.
3. Preserve conflicting source labels with a note until the original package can be checked.
4. Do not invent missing sample formats, release dates, aliases, ranges or licence terms.
5. Use each generation's own archive and documentation; do not transfer metadata between revisions.
