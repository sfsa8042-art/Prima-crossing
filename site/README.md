# Kustom Tires — unofficial concept site

Single-page React + Vite + TypeScript + Tailwind CSS v4 concept. Local preview only; nothing is deployed and the request form sends nothing.

```bash
npm install
npm run build
npm run preview   # http://localhost:4173
npm test          # with the preview running; needs Playwright + Chromium (preinstalled here via NODE_PATH)
```

- Content and sources: `src/data.ts` (fact ids refer to `../research/SOURCES.json`).
- Placeholders: search for `[[PLACEHOLDER:` — each maps to a client question in `../PROJECT_STATE.md`.
- Design tokens: `src/index.css` (`@theme`), documented in `../DESIGN.md`.
- `noindex, nofollow` and a visible "unofficial concept" banner stay until the business authorises the site.
