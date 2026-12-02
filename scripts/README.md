# Static voicebank page generation

The catalogue data remains maintained in `assets/js/main.js`. To create crawlable, record-specific HTML snapshots, run:

```sh
node scripts/generate-voicebank-pages.mjs
```

The generator writes one file per record under `voicebanks/` with unique title, description, canonical, Open Graph/Twitter fields, and CreativeWork JSON-LD.

Generated pages intentionally coexist with the current `voicebank.html?id=...` links for compatibility. A follow-up navigation update can move internal links to the static URLs once those pages have been validated after deployment.
