const VOICEBOX_BASE = "https://ilyaminineli.github.io/eli_lab-voicebox/";
const voicebanks = [
  {
        id: "iirai-v1",
        credits: { primary: "Creator / Voice Provider: Ilya Minin (Eli) · Character Design: Schenchik", secondary: "OTO / Technical: eikton" },
        name: "イーライ (Iirai)",
        version: "Gen1",
        type: "Japanese CVVC",
        language: "Japanese",
        range: "C1–B7 · 1 subbank",
        engine: "UTAU / OpenUtau",
        recordingMethod: "Japanese CVVC",
        encoding: "Not specified in the available release notes",
        subbanks: [{ suffix: "_C4", range: "C1–B7" }],
        releaseDate: "2025-03-02",
        releaseUrl:
          "https://github.com/ilyaminineli/Iirai/releases/tag/%E3%82%A4%E3%83%BC%E3%83%A9%E3%82%A4",
        bowlrollUrl: "https://bowlroll.net/file/349204",
        packageName: "JPN.v_1.5.zip",
        packageSize: "38,271,335 bytes (ZIP)",
        // technicalNote:
        //   "The C1–B7 range is the maintained project map; the public release notes do not list its endpoints.",
        status: "archived",
        statusText: "Released · 2025-03-02",
        description:
          "The original Japanese CVVC release, maintained as a separate download for older projects and reference.",
        link: "voicebank.html?id=iirai-v1",
        cover: "assets/img/covers/iirai_ver1.png",
        website: "https://ilyaminineli.github.io/Iirai/",
        wikiUrl:
          "https://utau.fandom.com/wiki/%E3%82%A4%E3%83%BC%E3%83%A9%E3%82%A4",
        wikiLabel: "Original イーライ Wiki",
        wiki: {
          overview:
            "This is the original Iirai release. Use the Akane Iirai entry for the updated version and its current specifications.",
          features: [
            "Original Japanese CVVC voicebank",
            "Historical version preserved for reproducibility",
            "Original イーライ / 怪人ハサミ identity",
            "Legacy artwork and documentation retained",
          ],
          usage:
            "Use this release for older projects or when referring to the original Iirai. The updated version is listed as Akane Iirai.",
          recordingNotes:
            "For technical details of this version, refer to the original release materials and Wiki. The Akane Iirai manual covers the updated version.",
          license:
            "Free for non-commercial voicebank use; contact the creator for commercial use. Character merchandise and logos require permission from creator and illustrator.",
        },
        gallery: [
          "assets/img/covers/iirai_ver1.png",
          "https://raw.githubusercontent.com/ilyaminineli/Iirai/main/assets/promotional/%E3%82%A4%E3%83%BC%E3%83%A9%E3%82%A4%20Official%20Art.PNG",
          "https://raw.githubusercontent.com/ilyaminineli/Iirai/main/assets/character/%E3%82%A4%E3%83%BC%E3%83%A9%E3%82%A4/%E3%82%A4%E3%83%BC%E3%83%A9%E3%82%A4%20Figure.png",
          "https://raw.githubusercontent.com/ilyaminineli/Iirai/main/assets/character/%E3%82%A4%E3%83%BC%E3%83%A9%E3%82%A4/%E3%82%A4%E3%83%BC%E3%83%A9%E3%82%A4%20Icon%20HiRes.png",
        ],
      },
  {
        id: "iirai-v2",
        credits: { primary: "Creator / Voice Provider: Ilya Minin (Eli) · Character Design: Schenchik", secondary: "OTO / Technical: eikton" },
        name: "茜音イーライ (Akane Iirai)",
        version: "Gen2",
        type: "Japanese CVVC",
        language: "Japanese",
        range: "3 pitch layers",
        engine: "UTAU / OpenUtau",
        recordingMethod: "Japanese CVVC",
        encoding: "Romaji-encoded; CVVC aliases",
        subbanks: [
          { suffix: "_A3", range: "G#3–B7" },
          { suffix: "_F3", range: "D#3–G3" },
          { suffix: "_C3", range: "C1–D3" },
        ],
        optimumTempo: "70–120 BPM",
        releaseDate: "2026-03-13",
        releaseUrl:
          "https://github.com/ilyaminineli/Iirai/releases/tag/%E8%8C%9C%E9%9F%B3%E3%82%A4%E3%83%BC%E3%83%A9%E3%82%A4",
        bowlrollUrl: "https://bowlroll.net/file/350273",
        packageName: "Akane_Iirai_JPN.zip",
        packageSize: "105,058,603 bytes (ZIP)",
        recommendedResamplers: ["TIPS", "Moresampler", "WORLDLINE-R"],
        // technicalNote:
        //   "The release notes confirm the three pitch labels. The per-subbank endpoints are the maintainer-confirmed map in the project's current technical specification.",
        status: "released",
        statusText: "Released · 2026-03-13",
        description:
          "Updated version of the original イーライ, with three pitches, clearer phonemes and a more defined upper range.",
        link: "voicebank.html?id=iirai-v2",
        cover: "assets/img/covers/iirai_v2.png",
        website: "https://ilyaminineli.github.io/Iirai/",
        wikiUrl:
          "https://utau.fandom.com/wiki/%E3%82%A4%E3%83%BC%E3%83%A9%E3%82%A4",
        wikiLabel: "Iirai Wiki / Original Reference",
        wiki: {
          overview:
            "茜音イーライ is the updated version of the original イーライ. Its manual describes clearer phonemes, a warm low register and a more defined upper range.",
          features: [
            "Three pitches: A3 / F3 / C3",
            "Improved phoneme clarity compared with the first iteration",
            "Warm bass-leaning core with clearer upper range",
            "Clear consonants, upper register and bass",
          ],
          usage:
            "For Japanese vocals, from fast rambling lines and chant-like passages to glitched ad-libs. Recommended: TIPS, Moresampler, WORLDLINE-R and wavtool4vcv.",
          recordingNotes:
            "Romaji-encoded, CVVC aliased. Optimum tempo: 70–120 BPM.",
          license:
            "Free for non-commercial voicebank use; contact the creator for commercial use. Character merchandise and logos require permission from creator and illustrator.",
        },
        gallery: [
          "assets/img/covers/iirai_v2.png",
          "https://raw.githubusercontent.com/ilyaminineli/Iirai/main/assets/promotional/%E8%8C%9C%E9%9F%B3%E3%82%A4%E3%83%BC%E3%83%A9%E3%82%A4%20Official%20Art.png",
          "https://raw.githubusercontent.com/ilyaminineli/Iirai/main/assets/character/%E8%8C%9C%E9%9F%B3%E3%82%A4%E3%83%BC%E3%83%A9%E3%82%A4/%E8%8C%E9%9F%B3%E3%82%A4%E3%83%BC%E3%83%A9%E3%82%A4%20Figure.PNG",
          "https://raw.githubusercontent.com/ilyaminineli/Iirai/main/assets/character/%E8%8C%9C%E9%9F%B3%E3%82%A4%E3%83%BC%E3%83%A9%E3%82%A4/%E8%8C%E9%9F%B3%E3%82%A4%E3%83%BC%E3%83%A9%E3%82%A4%20Icon%20HiRes.png",
        ],
      },
  {
        id: "iirai-akatsuki",
        credits: { primary: "Creator / Voice Provider: Ilya Minin (Eli) · Character Design: Schenchik", secondary: "OTO / Technical: eikton" },
        name: "茜音イーライ・暁 (Akane Iirai · Akatsuki)",
        version: "Gen3",
        type: "Japanese CVVC",
        language: "Japanese",
        range: "4 pitch layers",
        engine: "UTAU / OpenUtau",
        recordingMethod: "Japanese CVVC",
        encoding: "Romaji-encoded; CVVC-aliased",
        subbanks: [
          { suffix: "_C4", range: "A#3–B7" },
          { suffix: "_G3", range: "G3–A3" },
          { suffix: "_F3", range: "D3–F#3" },
          { suffix: "_C3", range: "C1–C#3" },
        ],
        sampleFormat: "44.1 kHz / 16-bit",
        approximateSampleSize: "~300 MB",
        releaseDate: "2026-10-05",
        releaseUrl:
          "https://github.com/ilyaminineli/Iirai/releases/tag/%E8%8C%9C%E9%9F%B3%E3%82%A4%E3%83%BC%E3%83%A9%E3%82%A4%E3%83%BB%E6%9A%81",
        bowlrollUrl: "https://bowlroll.net/file/361799",
        packageName: "AkaneIiraiAkatsuki.zip",
        packageSize: "139,705,502 bytes (ZIP)",
        recommendedResamplers: ["Moresampler", "TIPS", "WORLDLINE-R"],
        recommendedBassSetup: "g-30 MG40 Mb20",
        // technicalNote:
        //   "The four ranges and sample specifications are recorded in the generation manifest committed with the v3.0 release.",
        status: "released",
        statusText: "Released · 2026-10-05",
        description:
          "Gen3 of the 茜音イーライ line, released as v3.0 with four Japanese CVVC pitch layers, additional samples and consonant releases.",
        link: "voicebank.html?id=iirai-akatsuki",
        cover: "assets/img/covers/Iirai v3.png",
        website: "https://ilyaminineli.github.io/Iirai/",
        wikiUrl:
          "https://utau.fandom.com/wiki/%E3%82%A4%E3%83%BC%E3%83%A9%E3%82%A4",
        wikiLabel: "Iirai Wiki / Character Reference",
        wiki: {
          overview:
            "茜音イーライ・暁 is a new voicebank in the 茜音イーライ line. Technical specifications have not yet been published.",
          features: [
            "Release in preparation",
            "Part of the 茜音イーライ voicebank line",
            "Recording for the new voicebank",
            "Technical specifications not yet available",
          ],
          // usage: "Release information and usage notes are not yet available.",
          // recordingNotes: "Recording details are not yet available.",
          license:
            "Free for non-commercial voicebank use; contact the creator for commercial use. Character merchandise and logos require permission from creator and illustrator.",
        },
        relatedLinks: ["https://ilyaminineli.github.io/jihanki-site/"],
        gallery: [
          "assets/img/covers/Iirai v3.png",
          "https://raw.githubusercontent.com/ilyaminineli/Iirai/main/assets/promotional/%E8%8C%9C%E9%9F%B3%E3%82%A4%E3%83%BC%E3%83%A9%E3%82%A4%E3%83%BB%E6%9A%81Official%20Art.png",
          "https://raw.githubusercontent.com/ilyaminineli/Iirai/main/assets/character/%E8%8C%9C%E9%9F%B3%E3%82%A4%E3%83%BC%E3%83%A9%E3%82%A4%E3%83%BB%E6%9A%81/%E8%8C%9C%E9%9F%B3%E3%82%A4%E3%83%BC%E3%83%A9%E3%82%A4%E3%83%BB%E6%9A%81%20Figure.png",
          "https://raw.githubusercontent.com/ilyaminineli/Iirai/main/assets/character/%E8%8C%9C%E9%9F%B3%E3%82%A4%E3%83%BC%E3%83%A9%E3%82%A4%E3%83%BB%E6%9A%81/%E8%8C%9C%E9%9F%B3%E3%82%A4%E3%83%BC%E3%83%A9%E3%82%A4%E3%83%BB%E6%9A%81%20Icon%20HiRes.png",
        ],
      },
  {
        id: "eugene",
        credits: { primary: "Creator / Character Design: Ilya Minin (Eli)", secondary: "Voice Provider: Possum Eugene · OTO / Technical: eikton" },
        name: "友人 (Eugene)",
        version: "Gen1",
        type: "Japanese CVVC",
        language: "Japanese",
        range: "3 subbanks",
        engine: "UTAU / OpenUtau",
        recordingMethod: "Japanese CVVC",
        encoding: "Romaji-encoded; CVVC aliases",
        subbanks: [
          { suffix: "_A4", range: "G4–B7" },
          { suffix: "_A3", range: "G#3–B7" },
          { suffix: "F3", releaseLabel: "_F3", range: "C1–F#4" },
        ],
        optimumTempo: "70–120 BPM",
        releaseDate: "2026-06-12",
        releaseUrl:
          "https://github.com/ilyaminineli/eugene-utau/releases/tag/release",
        bowlrollUrl: "https://bowlroll.net/file/354839",
        recommendedResamplers: [
          "TIPS",
          "Moresampler",
          "WORLDLINE-R",
          "wavtool4vcv",
        ],
        // technicalNote:
        //   "The creator-confirmed specification records the third suffix as F3 (without an underscore); the public release summary labels it _F3. The original archive metadata is not tracked in the repository, so this spelling difference remains unresolved. The old aggregate range G#3–D3 is not a valid substitute for the three subbank ranges.",
        status: "released",
        statusText: "Released · 2026-06-12",
        description:
          "A Japanese CVVC voicebank with a warm, close tone and a slightly uncanny edge. It was assembled from preserved fragments and reconstructed phonemes, then processed extensively.",
        link: "voicebank.html?id=eugene",
        cover: "assets/img/covers/eugene.png",
        website: "https://ilyaminineli.github.io/eugene-utau/",
        wikiUrl: "https://utau.fandom.com/wiki/%E5%8F%8B%E4%BA%BA",
        wikiLabel: "友人 Wiki",
        wiki: {
          overview:
            "友人 (Eugene) is a Japanese CVVC voicebank for UTAU and OpenUtau. It has a warm, close tone with a slightly uncanny edge; the voicebank was assembled through preservation and reconstruction.",
          features: [
            "Three pitches: C3 / G3 / C4",
            "Romaji-encoded, CVVC aliased",
            "Clear consonants, upper register and bass",
            "Optimum BPM: 70–120",
          ],
          usage:
            "Works well with melancholic songs, slow vocal lines, dark pop, industrial and experimental arrangements. Recommended: TIPS, Moresampler, WORLDLINE-R and wavtool4vcv.",
          recordingNotes:
            "Built from preserved fragments, reconstructed phonemes and extensive post-production. Moresampler expression controls are documented in the Eugene manual/specification.",
          license:
            "Free for non-commercial voicebank use; contact the creator for commercial use. Character merchandise and logos require permission from creator and illustrator.",
        },
        gallery: ["assets/img/covers/eugene.png"],
      },
  {
        id: "eugene-re",
        credits: { primary: "Creator / Character Design: Ilya Minin (Eli)", secondary: "Voice Provider: Possum Eugene · OTO / Technical: eikton" },
        name: "友人RE (Eugene RE)",
        version: "Gen2",
        type: "Japanese CVVC",
        language: "Japanese",
        range: "3 subbanks",
        engine: "UTAU / OpenUtau",
        recordingMethod: "Japanese CVVC",
        encoding: "Romaji-encoded",
        subbanks: [
          { suffix: "_G4", range: "F4–B7" },
          { suffix: "_F3", range: "D#3–E4" },
          { suffix: "_B2", range: "C1–D3" },
        ],
        sampleFormat: "44.1 kHz / 16-bit",
        approximateSampleSize: "~100 MB",
        releaseDate: "2026-10-05",
        releaseUrl:
          "https://github.com/ilyaminineli/eugene-utau/releases/tag/%E5%8F%8B%E4%BA%BARE",
        bowlrollUrl: "https://bowlroll.net/file/361801",
        recommendedResamplers: ["Moresampler", "TIPS", "WORLDLINE-R"],
        recommendedSetup: "OpenUtau 0.10+ · Windows/Linux · 4 GB+ RAM",
        // technicalNote:
        //   "Subbank suffixes and ranges are confirmed against the v2.0 package's character.yaml and readme.txt. Audio folder names omit the leading underscore; the table uses the configured metadata suffixes.",
        status: "released",
        statusText: "Released · 2026-10-05",
        description:
          "The second-generation 友人 voicebank, with an expanded recording set and a revised technical foundation.",
        link: "voicebank.html?id=eugene-re",
        cover: "assets/img/covers/eugene RE.png",
        website: "https://ilyaminineli.github.io/eugene-utau/",
        wikiUrl: "https://utau.fandom.com/wiki/%E5%8F%8B%E4%BA%BA",
        wikiLabel: "友人 Wiki",
        wiki: {
          overview:
            "友人RE is the second-generation 友人 voicebank. It expands the original Japanese CVVC foundation with additional sustained vowels, glottal stops, vocal fry, breath, consonant variants, expressive fragments and experimental extras.",
          features: [
            "Expanded Japanese CVVC recording set",
            "Sustained vowels and glottal stops",
            "Vocal fry and breath material",
            "Additional consonant variants and expressive extras",
          ],
          usage:
            "For Japanese singing, with control over texture and articulation.",
          recordingNotes:
            "Updated reclist optimisation by eikton and private enhanced base-model development by Yar / AI Singers support the new generation.",
          license:
            "Free for non-commercial voicebank use; contact the creator for commercial use. Character merchandise and logos require permission from creator and illustrator.",
        },
        relatedLinks: ["https://ilyaminineli.github.io/jihanki-site/"],
        gallery: [
          "assets/img/covers/eugene RE.png",
          "assets/img/covers/eugene.png",
        ],
      },
  {
        id: "takismana",
        credits: { primary: "Creators / Illustrator: Julia Baranyuk · Ilya Minin (Eli)", secondary: "Voice Provider: Julia Baranyuk · OTO / Technical: eikton" },
        name: "タキスマナ (Takismana)",
        version: "v1.0",
        type: "Japanese CVVC",
        language: "Japanese",
        range: "F3–D4 · Monopitch",
        engine: "UTAU",
        recordingMethod: "Japanese CVVC (CVVC reclist)",
        encoding: "Romaji-encoded",
        aliases: "Kana-aliased",
        pitchConfiguration: "Monopitch (one pitch layer)",
        publishedRange: "F3–D4 (Wiki Range field)",
        optimumRange: "C#3–A4",
        optimumTempo: "80–150 BPM",
        genre: "Any",
        releaseDate: "2026-04-12",
        releaseUrl:
          "https://github.com/Julia-Baranyuk/Takismana/releases/tag/visinger",
        repositoryUrl: "https://github.com/Julia-Baranyuk/Takismana",
        bowlrollUrl: null,
        packageName: "CVVC.zip",
        packageSize: "92,661,565 bytes (ZIP; about 88.4 MiB compressed)",
        checksum:
          "SHA-256 4c16277f9d0e40085c5875314010db9f8d1fc6b01e0f913334368c0363806994",
        credits:
          "Creators: Julia Baranyuk and Ilya Minin (Eli) · Illustrator: Ilya Minin (Eli) · Voice provider: Julia Baranyuk · OTO / technical: eikton",
        // technicalNote:
        //   "The Wiki lists F3–D4 as the bank's Range and C#3–A4 as its Optimum range; these are distinct fields. The bank is categorized as Monopitch. GitHub Release metadata confirms the CVVC.zip asset size and SHA-256. Sample rate, bit depth, phonemizer and recommended resampler are not stated in the Wiki. The internal readme referenced by the repository README was not independently inspected in this pass.",
        status: "released",
        statusText: "Released · 2026-04-12",
        description:
          "Takismana v1.0 is a Japanese monopitch CVVC voicebank for UTAU, described as a clear, expressive voice suited to both introspective and confident singing.",
        link: "voicebank.html?id=takismana",
        cover: "assets/img/covers/takismana.png",
        website: null,
        wikiUrl: "https://utau.fandom.com/wiki/Takismana",
        wikiLabel: "Takismana UTAU Wiki",
        wiki: {
          overview:
            "Takismana (タキスマナ) is a Japanese UTAU voicebank and a fictional spaceship pilot of presumed alien origin. Her voice is described as clear and expressive, with soft, introspective tones as well as strong, confident ones and a subtle otherworldly resonance. Her character profile describes a cool-headed, warm-hearted pilot with a sarcastic streak, accompanied by her glass-spider co-pilot Garasu Kumo (ガラス蜘蛛).",
          features: [
            "Japanese CVVC reclist; Romaji-encoded with Kana aliases",
            "Monopitch recording; published range F3–D4",
            "Optimum range C#3–A4; tempo 80–150 BPM",
            "Genre listed as Any",
            "Character profile: female, 39 years old, 175 cm; spaceship pilot accompanied by Garasu Kumo",
          ],
          usage:
            "Published genre: Any. The Wiki lists an optimum range of C#3–A4 and a tempo range of 80–150 BPM. It does not name a preferred resampler or phonemizer.",
          recordingNotes:
            "Japanese CVVC reclist, Romaji-encoded with Kana aliases, and a monopitch configuration. The Wiki's Range field is F3–D4. Julia Baranyuk is credited as creator and voice provider; Ilya Minin (Eli) as co-creator and illustrator; eikton for OTO / technical work. Sample rate and bit depth are not stated.",
          license:
            "R-18 content is allowed. Commercial use of the voicebank and of the character: contact the creator. The listed terms also apply to derivative characters / voices. The full terms of use are available by contacting the creator.",
        },
        relatedLinks: [
          "https://ilyaminineli.github.io/jihanki-site/",
          "https://ilyaminineli.github.io/SPIDER/",
        ],
        gallery: ["assets/img/covers/takismana.png"],
      },
  {
        id: "spider",
        credits: { primary: "Creator / Character Design: Ilya Minin (Eli)", secondary: "Co-creator / Voice Provider: Julia Baranyuk (Takismana) · OTO / Technical: eikton" },
        name: "SPIDER",
        version: "v1.0",
        type: "Japanese CVVC",
        language: "Japanese",
        range: "3 configured subbanks",
        engine: "UTAU / OpenUtau",
        recordingMethod: "Japanese CVVC",
        encoding: "Romaji-encoded",
        aliases: "CVVC and Kana",
        subbanks: [
          { suffix: "_A4", range: "G4–B7" },
          { suffix: "_A3", range: "G#3–B7" },
          { suffix: "_F3", range: "C1–F#4" },
        ],
        recordingRange: "F2–D3 (manual)",
        optimumRange: "C#2–A3 (manual)",
        optimumTempo: "80–150 BPM (manual)",
        phonemizer: "Japanese Presamp (OpenUtau)",
        textEncoding: "Shift-JIS",
        approximateSampleSize:
          "~100 MB",
        packageName: "SPIDER.zip",
        packageSize: "57,145,747 bytes (about 54.5 MiB compressed)",
        releaseDate: "2026-10-05",
        releaseUrl: "https://github.com/ilyaminineli/SPIDER/releases/tag/Release",
        bowlrollUrl: "https://bowlroll.net/file/361798",
        checksum:
          "SHA-256 3d84cd9e13e0dd9fbbe2a530848993eb820ec87a2f62250d0c6efe2f7a057f10",
        recommendedResamplers: ["Moresampler", "TIPS", "WORLDLINE-R"],
        // technicalNote:
        //   "The three subbank ranges come from character.yaml. The manual separately prints a whole-bank recording range of F2–D3, optimum range of C#2–A3, tempo of 80–150 BPM and a separate Range field of n/a. Sample rate and bit depth are not verified because WAV headers were not supplied.",
        status: "released",
        statusText: "Released · 2026-10-05",
        description:
          "SPIDER v1.0 is a Japanese CVVC voicebank for UTAU and OpenUtau, with Romaji and Kana aliases and three configured pitch subbanks.",
        link: "voicebank.html?id=spider",
        cover: "assets/img/covers/SPIDER.png",
        website: "https://ilyaminineli.github.io/SPIDER/",
        wikiUrl: null,
        wikiLabel: "SPIDER project documentation",
        wiki: {
          // overview:
          //   "SPIDER is an experimental voicebank in development. Technical details are not yet available.",
          // features: [
          //   "Experimental voicebank in development",
          //   "Technical specifications are not yet available",
          // ],
          // usage: "Usage information is not yet available.",
          // recordingNotes: "Recording details are not yet available.",
          license:
            "Free for non-commercial voicebank use; contact the creator for commercial use. Character merchandise and logos require permission from creator and illustrator.",
        },
        relatedLinks: ["https://ilyaminineli.github.io/jihanki-site/"],
        gallery: ["assets/img/covers/SPIDER.png"],
      },
  {
        id: "nerami",
        name: "ネラミ (Nerami)",
        version: "In Production",
        type: "Japanese Voicebank",
        language: "Japanese",
        range: "To be announced",
        status: "production",
        statusText: "Pending",
        description:
          "A voicebank in production. Recording, technical specifications and release details have not yet been published.",
        link: "voicebank.html?id=nerami",
        cover: "assets/img/covers/nerami.png",
        website: null,
        wikiUrl: null,
        wikiLabel: "Documentation not yet available",
        wiki: {
          overview:
            "ネラミ (Nerami) is an eli_lab voicebank in production. Technical and character details are not yet available.",
          features: [
            "In production",
            "Japanese vocal synthesis",
            "Voicebank in production",
            "Technical specifications are not yet available",
          ],
          usage: "Usage recommendations are not yet available.",
          recordingNotes: "Recording and technical details are not yet available.",
          license:
            "Free for non-commercial voicebank use; contact the creator for commercial use. Character merchandise and logos require permission from creator and illustrator.",
        },
        gallery: ["assets/img/covers/nerami.png"],
      },
  {
        id: "hiroshi-nitta",
        name: "新田 弘 (Hiroshi Nitta)",
        version: "In Production",
        type: "Voicebank",
        language: "Japanese",
        range: "To be announced",
        status: "production",
        statusText: "Pending",
        description:
          "A voicebank in production. Character, recording format and release details have not yet been published.",
        link: "voicebank.html?id=hiroshi-nitta",
        cover: "assets/img/covers/hiroshi_nitta.png",
        website: null,
        wikiUrl: null,
        wikiLabel: "Documentation not yet available",
        wiki: {
          overview:
            "新田 弘 (Hiroshi Nitta) is an eli_lab voicebank in production. Technical details are not yet available.",
          features: [
            "Voicebank in production",
            "In production",
            "Technical specifications are not yet available",
            "Release information is not yet available",
          ],
          usage: "Usage recommendations are not yet available.",
          recordingNotes: "Recording and technical details are not yet available.",
          license:
            "Free for non-commercial voicebank use; contact the creator for commercial use. Character merchandise and logos require permission from creator and illustrator.",
        },
        gallery: ["assets/img/covers/hiroshi_nitta.png"],
      }

];

const escapeHTML = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[c],
  );

function ensureMeta(attr, key, value) {
  if (!value) return;
  let node = document.head.querySelector(`meta[${attr}="${CSS.escape(key)}"]`);
  if (!node) {
    node = document.createElement("meta");
    node.setAttribute(attr, key);
    document.head.appendChild(node);
  }
  node.content = value;
}
function ensureCanonical(href) {
  let node = document.head.querySelector('link[rel="canonical"]');
  if (!node) {
    node = document.createElement("link");
    node.rel = "canonical";
    document.head.appendChild(node);
  }
  node.href = href;
}
function applyVoicebankMetadata(vb) {
  const canonical = new URL(vb.link, VOICEBOX_BASE).href;
  const title = `${vb.name} — ${vb.version} | eli_lab voicebox`;
  const description =
    `${vb.name}: ${vb.description} ${vb.releaseDate ? `Released ${vb.releaseDate}. ` : ""}Project specifications and official source links from the eli_lab voicebank catalogue.`
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 300);
  document.title = title;
  ensureMeta("name", "description", description);
  ensureMeta("name", "author", "Ilya Minin (Eli)");
  ensureMeta("name", "robots", "index,follow");
  ensureCanonical(canonical);
  ensureMeta("property", "og:type", "website");
  ensureMeta("property", "og:site_name", "eli_lab voicebox");
  ensureMeta("property", "og:title", title);
  ensureMeta("property", "og:description", description);
  ensureMeta("property", "og:url", canonical);
  ensureMeta("property", "og:image", new URL(vb.cover, VOICEBOX_BASE).href);
  ensureMeta("property", "og:image:alt", `${vb.name} cover artwork`);
  ensureMeta("property", "og:locale", "en_GB");
  ensureMeta("name", "twitter:card", "summary_large_image");
  ensureMeta("name", "twitter:title", title);
  ensureMeta("name", "twitter:description", description);
  ensureMeta("name", "twitter:image", new URL(vb.cover, VOICEBOX_BASE).href);
  ensureMeta("name", "twitter:image:alt", `${vb.name} cover artwork`);
  let schema = document.getElementById("voicebank-jsonld");
  if (!schema) {
    schema = document.createElement("script");
    schema.id = "voicebank-jsonld";
    schema.type = "application/ld+json";
    document.head.appendChild(schema);
  }
  schema.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": canonical + "#voicebank",
    name: vb.name,
    description: description,
    url: canonical,
    image: new URL(vb.cover, VOICEBOX_BASE).href,
    creator: { "@type": "Person", name: "Ilya Minin (Eli)" },
    inLanguage: vb.language || "Japanese",
    ...(vb.releaseDate ? { datePublished: vb.releaseDate } : {}),
    ...(vb.genre ? { genre: vb.genre } : {}),
  });
}

function renderVoicebanks() {
  const grid = document.getElementById("voicebank-grid");
  if (!grid) return;
  grid.innerHTML = voicebanks
    .map(
      (v) => `
    <a href="${escapeHTML(v.link)}" class="voicebank-card">
      <img src="${escapeHTML(v.cover)}" alt="${escapeHTML(v.name)} cover" loading="lazy" decoding="async" style="width:100%;max-width:100%;aspect-ratio:1;object-fit:cover;">
      <div class="card-header"><h2>${escapeHTML(v.name)}</h2><span class="version">${escapeHTML(v.version)}</span><span class="status-badge status-${escapeHTML(v.status)}">${escapeHTML(v.statusText)}</span></div>
      <div class="card-meta"><span>Type: ${escapeHTML(v.type)}</span><span>Language: ${escapeHTML(v.language)}</span><span>Pitch map: ${escapeHTML(v.range)}</span></div>
      <p class="card-desc">${escapeHTML(v.description)}</p>
    </a>`,
    )
    .join("");
}

function renderDetail() {
  const id = new URLSearchParams(window.location.search).get("id");
  const vb = voicebanks.find((v) => v.id === id);
  const main = document.querySelector("main");
  if (!vb) {
    if (main)
      main.innerHTML =
        '<section class="not-found"><h2>Voicebank not found</h2><p>This catalogue entry does not exist. Browse the <a href="voicebanks.html">voicebank catalogue</a>.</p></section>';
    document.title = "Voicebank not found — eli_lab voicebox";
    ensureMeta("name", "robots", "noindex,follow");
    return;
  }
  applyVoicebankMetadata(vb);
  const hasRenderableValue = (value) => {
    if (value === null || value === undefined) return false;
    const normalized = String(value).trim();
    return normalized !== "" && !/^(?:[-–—―]|n\/?a)$/i.test(normalized);
  };
  const set = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = hasRenderableValue(value) ? String(value) : "—";
  };
  const setOptional = (id, value) => {
    const el = document.getElementById(id);
    if (!el) return;
    const visible = hasRenderableValue(value);
    el.textContent = visible ? String(value).trim() : "";
    const row = el.closest("[data-optional-row]");
    if (row) row.hidden = !visible;
  };
  const setOptionalSection = (id, value) => {
    const el = document.getElementById(id);
    if (!el) return;
    const isUnpublishedNote =
      vb.status !== "production" &&
      /not yet available|not available/i.test(String(value || ""));
    const visible = hasRenderableValue(value) && !isUnpublishedNote;
    el.textContent = visible ? String(value).trim() : "";
    el.hidden = !visible;
    const heading = el.previousElementSibling;
    if (heading?.tagName === "H2") heading.hidden = !visible;
  };

  set("vb-name", vb.name);
  set("vb-version", vb.version);
  set("vb-type", vb.type);
  set("vb-language", vb.language);
  set("vb-range", vb.range);
  set("vb-status", vb.statusText);
  setOptionalSection("vb-desc", vb.description);
  const creditNode = document.getElementById("vb-credits");
  if (creditNode) {
    const creditLines = vb.credits
      ? [vb.credits.primary, vb.credits.secondary].filter(Boolean)
      : [];
    creditNode.textContent = creditLines.join("\n");
    const creditRow = creditNode.closest("[data-optional-row]");
    if (creditRow) creditRow.hidden = !creditLines.length;
  }
  setOptional("vb-engine", vb.engine);
  setOptional("vb-recording-method", vb.recordingMethod);
  setOptional("vb-encoding", vb.encoding);
  setOptional("vb-aliases", vb.aliases);
  setOptional("vb-pitch-configuration", vb.pitchConfiguration);
  setOptional("vb-genre", vb.genre);

  // Detailed bank-specific ranges remain on the individual project pages.

  setOptional("vb-tempo", vb.optimumTempo);
  setOptional("vb-sample-format", vb.sampleFormat);









  const cover = document.getElementById("vb-cover-img");
  if (cover) {
    cover.src = vb.cover;
    cover.alt = `${vb.name} cover artwork`;
    cover.loading = "eager";
  }
  setOptionalSection("vb-overview", vb.wiki?.overview);
  setOptionalSection("vb-usage", vb.wiki?.usage);
  setOptionalSection("vb-recording", vb.wiki?.recordingNotes);
  setOptionalSection("vb-license", vb.wiki?.license);

  const visibleFeatures = (vb.wiki?.features || []).filter((item) =>
    hasRenderableValue(item) &&
    (vb.status === "production" || !/not yet available|not available/i.test(item))
  );
  const featureHeading = document.getElementById("vb-features")?.previousElementSibling;
  if (featureHeading?.tagName === "H2") featureHeading.hidden = visibleFeatures.length === 0;
  const features = document.getElementById("vb-features");
  if (features) {
    features.innerHTML = visibleFeatures
      .map((f) => `<li>${escapeHTML(f)}</li>`)
      .join("");
    features.hidden = visibleFeatures.length === 0;
  }

  const section = document.getElementById("vb-subbank-section");
  const tbody = document.getElementById("vb-subbanks");
  if (section && tbody) {
    const rows = vb.subbanks || [];
    section.hidden = !rows.length;
    tbody.innerHTML = rows
      .map((bank) => {
        const label = bank.releaseLabel
          ? bank.suffix
          : bank.suffix;
        return `<tr><th scope="row">${escapeHTML(label)}</th><td>${escapeHTML(bank.range)}</td></tr>`;
      })
      .join("");
  }
  const note = document.getElementById("vb-technical-note");
  if (note) {
    note.textContent = vb.technicalNote || "";
    note.hidden = !vb.technicalNote;
  }

  const recommended = document.getElementById("vb-recommended-resamplers");
  if (recommended) {
    const names = (vb.recommendedResamplers || [])
      .filter(hasRenderableValue)
      .join(" · ");
    recommended.textContent = names;
    const row = recommended.closest("[data-optional-row]");
    if (row) row.hidden = !hasRenderableValue(names);
  }
  const links = [
    ["vb-wiki-link", vb.wikiUrl, vb.wikiLabel || "Wiki"],
    ["vb-release-link", vb.releaseUrl, "GitHub release"],
    // ["vb-project-link", vb.website, "Project site"],
    ["vb-repository-link", vb.repositoryUrl, "Source repository"],
    ["vb-bowlroll-link", vb.bowlrollUrl, "BowlRoll"],
    ["vb-archive-link", vb.archiveUrl, "JIHANKI archive"],
  ];
  links.forEach(([id, href, label]) => {
    const el = document.getElementById(id);
    if (el) {
      el.href = href || "#";
      el.hidden = !hasRenderableValue(href);
      el.textContent = label;
    }
  });
  const externalLinks = document.querySelector(".vb-external-links");
  if (externalLinks) {
    externalLinks.hidden = ![...externalLinks.querySelectorAll("a")].some(
      (link) => !link.hidden,
    );
  }
  const related = document.getElementById("vb-related-project-link");
  if (related) {
    const relatedUrl = vb.relatedLinks?.find((url) => url !== vb.website);
    related.href = relatedUrl || "#";
    related.hidden = !relatedUrl;
  }
  const download = document.getElementById("vb-download");
  if (download) {
    download.href = vb.website || vb.repositoryUrl || vb.releaseUrl || "#";
    download.textContent = vb.website
      ? "Project website"
      : vb.repositoryUrl
        ? "Source repository"
        : "GitHub release";
  }
  const gallery = document.getElementById("vb-gallery");
  if (gallery && vb.gallery?.length) {
    gallery.hidden = false;
    gallery.innerHTML = `
      <h3>Gallery</h3>
      <div class="vb-gallery-scroll">
        <button class="vb-gallery-btn vb-gallery-btn-left" type="button" aria-label="Previous image">‹</button>
        <div class="vb-gallery-track" role="group" aria-label="${escapeHTML(vb.name)} image gallery">
          <div class="vb-gallery-item">
            <img class="vb-gallery-image" alt="" decoding="async">
            <p class="vb-gallery-caption" aria-live="polite"></p>
          </div>
        </div>
        <button class="vb-gallery-btn vb-gallery-btn-right" type="button" aria-label="Next image">›</button>
      </div>`;
    const image = gallery.querySelector(".vb-gallery-image");
    const caption = gallery.querySelector(".vb-gallery-caption");
    const previous = gallery.querySelector(".vb-gallery-btn-left");
    const next = gallery.querySelector(".vb-gallery-btn-right");
    let activeGalleryIndex = 0;
    const showGalleryImage = (index) => {
      activeGalleryIndex = (index + vb.gallery.length) % vb.gallery.length;
      image.src = vb.gallery[activeGalleryIndex];
      image.alt = `${vb.name} gallery image ${activeGalleryIndex + 1}`;
      image.loading = "eager";
      caption.textContent = `Image ${activeGalleryIndex + 1}`;
    };
    if (vb.gallery.length < 2) {
      previous.hidden = true;
      next.hidden = true;
    } else {
      previous.addEventListener("click", () => showGalleryImage(activeGalleryIndex - 1));
      next.addEventListener("click", () => showGalleryImage(activeGalleryIndex + 1));
    }
    showGalleryImage(0);
  } else if (gallery) {
    gallery.hidden = true;
  }

  const wikiPanel = document.querySelector(".vb-wiki");
  if (wikiPanel) {
    const hasVisibleContent = [...wikiPanel.children].some((child) => {
      if (child.hidden) return false;
      if (child.id === "vb-gallery") return child.childElementCount > 0;
      if (child.classList.contains("vb-external-links")) return !child.hidden;
      return child.textContent.trim().length > 0;
    });
    wikiPanel.hidden = !hasVisibleContent;
  }
}
document.addEventListener("DOMContentLoaded", () => {
  renderVoicebanks();
  if (document.getElementById("vb-name")) renderDetail();
});
