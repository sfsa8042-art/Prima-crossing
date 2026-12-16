# PROJECT_STATE — «Kustom Tires» (Scottsdale, AZ) — unofficial demo for a prospect

## Current phase and next action
All phases done (2026-12-15). Next action: operator reviews pitch/ and decides whether to contact the business (drafts only; nothing sent). Before any outreach: re-check prices and the owner's name.

## Phase status
| Phase | Status | Outputs |
|---|---|---|
| 0 Environment preflight | done (2026-12-15) | this file |
| 1 Company intelligence | done | research/RESEARCH.md §1, research/SOURCES.json, research/screenshots/current-*.png |
| 2 Assets & reputation | done | research/ASSETS.json, RESEARCH.md §2 |
| 3 Competition | done (search-based, see limitations) | RESEARCH.md §3 |
| 4 Strategy | done | strategy/WEBSITE_PLAN.md |
| 5 Creative direction | done | DESIGN.md §1–6 |
| 6 Prototype | done | prototype/index.html, prototype/screenshots/, DESIGN.md §8 |
| 7 Implementation | done — build passes; final suite 54/54 | site/ |
| 8 Audit | done — independent reviewer subagent, baseline 64/100 | audit/AUDIT.md, audit/screenshots/baseline/ |
| 9 Refinement | done — 3 passes; 64 → 81 → 89 → 96/100 (independent); no critical/major left | audit/AUDIT.md, audit/screenshots/pass-1, pass-2 |
| 10 Pitch pack | done — nothing sent | pitch/ (summary, outreach drafts, client questions, asset request, 4 screenshots @2x) |

## Environment and tools
Checked 2026-12-15. Cloud container (Ubuntu 24.04), Node 22.23.5, npm 10.9.9, pnpm 10.28.0. Network: limited allowlist (Default environment).

| Capability or tool | Status | Limitations | Fallback | Evidence of use |
|---|---|---|---|---|
| Web search | Available | US-only; no exact-match operators | — | ~16 queries (SOURCES.json S12–S21 and identity searches) |
| Page fetching (curl / web-fetch agent) | Available with limitations | kustomtires.com + cdn.shopify.com added to allowlist with user approval this session; yelp/mapquest/youtube/dnb/bizprofile/competitor sites blocked or 403 | search-result content, labelled | S1–S2 fetched; BBB via web-fetch agent |
| Browser automation (Playwright 1.63, Chromium) | Available with limitations | Chromium only | — | research/screenshots, prototype/screenshots, site/tests/e2e.mjs |
| Playwright MCP | Available | — | scripted Playwright used instead | — |
| Image inspection | Available | — | — | product photo contact sheet reviewed; all screenshots reviewed |
| Astryx | Unavailable in practice | skill listed but `astryx` CLI not on PATH | hand-built token set (Tailwind @theme + CSS vars, DESIGN.md §3) | — |
| 21st.dev | Available | site library is SaaS-dominated, no relevant automotive references | project-written components (no third-party components → no licence obligations) | `find` "product color configurator hero" → principle "product demo in the hero" (RESEARCH §3.1) |
| Impeccable | Available with limitations | design hook ran on edits (flagged Instrument Sans; recorded as intentional in .impeccable/config.json); reviewer agents not used | independent audit by a general-purpose reviewer subagent with the Phase 8 written method | audit/AUDIT.md |
| Frontend Design | Available | — | — | skill loaded in Phase 5; calibration check recorded in DESIGN.md §2 |
| UI/UX Pro Max | Available, not used | supporting only | Phase 3 analysis | — |
| Emil Design Engineering | Available, not used | — | motion system in DESIGN.md §3 (one load moment, reduced-motion) | — |
| Chrome DevTools MCP | Unavailable | — | Playwright console/network capture | e2e.mjs checks console errors, requests |
| axe-core / Lighthouse | Requires operator approval (not installed) | — | scripted a11y audit in e2e.mjs (contrast via canvas-normalised colours, labels, names, target size, keyboard) — negative control verified it flags a 1.44:1 probe | e2e.mjs §8 |
| Deployment | Not required / forbidden (B8) | Vercel token present in env — not used | local preview | — |

### Source reachability
| Source | Result |
|---|---|
| kustomtires.com | reachable after allowlist update; rendered 390/1440 |
| facebook.com/1810684925923033 | login wall (B4) |
| facebook.com/kustomtires | title only |
| Instagram /kustomtires | HTTP 429, not retried |
| Yelp biz page | 403; snippets via search |
| BBB profile | read via web-fetch agent |
| Google Maps | page loads, no extractable data |
| MapQuest, YouTube, D&B, bizprofile, competitor sites | host not on allowlist — used search results; not requested (marginal value vs widening network) |

## Decisions
| Date | Decision | Basis |
|---|---|---|
| 2026-12-15 | Archived previous, unrelated prospect work to archive/pima-crossing/ (git mv) — this kit is a new prospect | evidence (different business) |
| 2026-12-15 | Added www.kustomtires.com, kustomtires.com, cdn.shopify.com to environment allowlist | user approved the environment change prompt |
| 2026-12-15 | Identity confirmed: name + phone (LeadScout & BBB) + owner (BBB & e-mail on own domain) + website agree; address conflict recorded, not a B9 stop | evidence RESEARCH §1.1 |
| 2026-12-15 | Business reclassified: custom whitewall/colored-stripe specialist for lowrider tires, not general repair | evidence S2, S5 |
| 2026-12-15 | Booking → simulated "custom set request" flow; shop links to existing Shopify checkout | Feature Decision Register |
| 2026-12-15 | Single page; direction A "Show placard" | DESIGN.md §2 scores |
| 2026-12-15 | No business photos in build (mode B); original SVG wheel + labelled photo slots | B5, D |
| 2026-12-15 | E-mail address not shown on page (personal address, not published by the business) → placeholder | B2 caution |
| 2026-12-15 | Research correction: two sets wrongly recorded as sold out (hidden template text); products.json shows available | evidence (audit K-08 cross-check) |
| 2026-12-15 | Pass-2 "stop" retracted after reviewer found K-23 (major); pass 3 fixed it; stopped after pass 3 at 96/100 | evidence |
| 2026-12-15 | axe-core not installed (Phase 0 marks test deps as needing operator approval); scripted fallback | B7, Phase 0 step 4 |

## Blockers and limitations
1. Address conflict: Scottsdale (Yelp/MapQuest/LeadScout/Facebook title) vs Tempe + Phoenix (BBB). 9375 E Shea is an office complex.
2. Reviews not accessible (Yelp 403, Facebook login, Google dynamic) → reputation unknown; no reviews used.
3. Competitor analysis from search summaries, not rendered pages.
4. Three Facebook URLs; ownership of the numeric id unverifiable.
5. No prompt-injection attempts observed in retrieved content.

## Client questions (single prioritised list)
1. Which address should customers use (Scottsdale 9375 E Shea Ste 100, Tempe 1430 W Broadway, Phoenix 4642 N 103rd Ave), and do customers visit at all?
2. Is (800) 499-4169 the number customers should call? Which e-mail should be public?
3. Opening hours.
4. How many tires are in a "set"; is mounting/balancing included; shipping area and cost; tax.
5. Other sizes you can stripe; can customers bring their own tires, and at what price?
6. Turnaround time and how custom requests should be received (e-mail, phone, form destination).
7. Durability, browning and care instructions (for the FAQ).
8. Short description of the hand-finishing process.
9. Permission to use your 13 product photos (pitch/ASSET_PERMISSION_REQUEST.md) and any shop / customer-car photos.
10. Approve or adjust the proposed identity (wordmark, colors, type) and confirm the 10 color swatch values.
11. Are prices still $550 / $580 / $580 / $550 / $625 (observed 15 Dec 2026)?
12. Which Facebook page is current (/kustomtires, id 1810684925923033, /kustomtouchandwheels); Instagram and YouTube handles?
13. Permission to quote customer reviews (Facebook / Yelp), and any matched before/after photos.

## Remaining work
None within scope. Future (needs client): real photos, reviews, before/after, live request destination, real domain/hosting.

## Pass 4 (operator-requested redesign, 15 Dec 2026)
- Request: "check all design again, eliminate weak points make design really cinematic and realistic".
- Done: dusk "golden hour" hero stage with an upgraded wheel illustration (reflection, glow, grain, vignette, roll on each pick), glossy swatches, a light price placard, a dark "Up close" section with macro close-ups and film-strip photo slots, a candy-paint request form, and a dark glass header.
- Tests: 54/54. Screenshots: audit/screenshots/pass-4/; pitch screenshots regenerated. Details: audit/AUDIT.md "Pass 4", DESIGN.md §9.
- Not done: the independent reviewer has not re-scored pass 4. Policy constraints are unchanged (no deployment, nothing sent, no business photos).

## Pass 5 (16 Dec 2026)
- Removed patterns that make the site read as machine-made (see audit/AUDIT.md "Pass 5"). Body font changed to Barlow (new dependency @fontsource/barlow, OFL; Instrument Sans removed). Tests 54/54. Disclosures unchanged.

## Deployment (16 Dec 2026)
- **Authorization (B8):** the operator asked "deploy it to vercel" in this session. This is operator authorization only; it is not permission from Kustom Tires (B1). The site stays an unofficial concept.
- Deployed the static build (`site/dist`) through the Vercel API to the operator's team `sfsa8042-arts-projects`, project `kustom-tires-concept` (hobby, no cost).
  - Production: https://kustom-tires-concept.vercel.app
  - Deployment: dpl_5TMAf55VhmoxT9fZYMHUZR2rEwyC
- Verified live: HTTP 200; `noindex, nofollow` meta tag and `robots.txt` Disallow are served; concept banner and "(concept)" title kept; no console errors; fonts load; the form makes no network request.
- Not done: no custom domain, no Git integration, no analytics, nothing sent to the business. To take the site down, delete the project in the Vercel dashboard.
- The Default cloud environment allowlist gained `kustom-tires-concept.vercel.app` (operator-approved), used for verification only.
