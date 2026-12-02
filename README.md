# eli_lab voicebox

The ELI LAB catalogue for UTAU and OpenUtau voicebanks, with release-specific technical information and links to the source projects.

Each generation is listed separately. Pitch ranges belong to individual subbanks; a combined minimum-to-maximum figure should not be used as a substitute for the subbank map.

## Released voicebanks

### イーライ / 茜音イーライ

The Iirai line has three released generations:

- **イーライ (Iirai) v1.5 — 2 March 2026.** Japanese CVVC; one maintained subbank, `_C4`, mapped to C1–B7.
- **茜音イーライ (Akane Iirai), Generation 2 — 13 March 2026.** Japanese CVVC; `_A3` G#3–B7, `_F3` D#3–G3 and `_C3` C1–D3. Recommended tempo: 70–120 BPM.
- **茜音イーライ・暁 (Akane Iirai · Akatsuki) v3.0 — 5 October 2026.** Japanese CVVC; `_C4` A#3–B7, `_G3` G3–A3, `_F3` D3–F#3 and `_C3` C1–C#3. Sample format: 44.1 kHz / 16-bit.

### 友人 (Eugene)

- **Generation 1 — 12 June 2026.** Japanese CVVC; `_A4` G4–B7, `_A3` G#3–B7 and `F3` C1–F#4. The public release summary spells the third pitch label `_F3`; the current technical specification records `F3`. The original package metadata is not tracked in the repository, so the suffix difference remains unresolved.
- **友人RE (Eugene:RE) v2.0 — 5 October 2026.** Japanese CVVC; `_G4` F4–B7, `_F3` D#3–E4 and `_B2` C1–D3. Sample format: 44.1 kHz / 16-bit; approximate sample size: 500 MB.

### SPIDER

- **SPIDER v1.0 — 5 October 2026.** Japanese CVVC for UTAU / OpenUtau. Configured tone ranges: `_A4` G4–B7, `_A3` G#3–B7 and `_F3` C1–F#4.
- The manual separately lists a recording range of F2–D3, an optimum range of C#2–A3 and a tempo of 80–150 BPM. These are not substitutes for the three subbank ranges.
- Sample rate and bit depth have not been verified from WAV headers. The published ~500 MB installed-size figure is an estimate.

### タキスマナ (Takismana)

- **Takismana v1.0 — 12 April 2026.** Japanese CVVC for UTAU; monopitch; Romaji-encoded with Kana aliases.
- The Wiki lists the bank's range as F3–D4, its optimum range as C#3–A4, its tempo as 80–150 BPM and its genre as Any. The range and optimum range are separate source fields.
- Release asset: `CVVC.zip` (92,661,565 bytes; about 88.4 MiB compressed). SHA-256: `4c16277f9d0e40085c5875314010db9f8d1fc6b01e0f913334368c0363806994`.
- R-18 use is allowed. Commercial use of the voicebank or character requires contacting the creator; the published terms also apply to derivative characters / voices.
- Credits: Julia Baranyuk and Ilya Minin (Eli), creators; Ilya Minin (Eli), illustrator; Julia Baranyuk, voice provider; eikton, OTO / technical.

## Projects in development

- **ネラミ (Nerami)** and **新田 弘 (Hiroshi Nitta)** remain in production; their technical ranges are not yet documented here.

## Documentation

- [Voicebank source notes](DATA_SOURCES.md) — authoritative pages, release links and provenance caveats.
- [Voicebank catalogue](voicebanks.html) — browse the entries.
- [Release history](releases.html) — dated public releases.
- [Individual specifications](voicebank.html) — subbank tables and release-specific fields.

## Data policy

Use each project's current manual, machine-readable manifest and release package as the source of truth. Do not copy ranges between generations or infer a pitch map from a character name, song, artwork or an aggregate range field. Where source files disagree or are unavailable, the catalogue records the limitation instead of silently guessing.
