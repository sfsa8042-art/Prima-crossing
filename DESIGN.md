# DESIGN — Kustom Tires (unofficial concept)

## 1. Brand interpretation
Existing identity: none deliberate (Shopify theme navy, text wordmark; RESEARCH §2.1) → **replace** with a proposed identity [Proposal, client to confirm]. Keep: the product language ("5/8 whitewall, 1/4 stripe", sizes as written), the photography style (bright Arizona daylight, wheel shot square-on) as direction for future real photos.

Audience expectation: lowrider owners know chrome, candy paint, pinstripes and show-car placards; they judge a stripe by how clean the edge is. They shop on phones.

**Concept (one sentence):** *The page is a whitewall — a clean white field ringed by black rubber, and the stripe you choose becomes the page's color.*

## 2. Directions considered
| | A. Show placard (chosen) | B. Desert garage | C. Spec sheet |
|---|---|---|---|
| Idea | whitewall white field, rubber-black bands, candy-oxblood blocks; live stripe color re-tints rings and rules; car-show placard type | sand/terracotta, stencil type, workshop textures | white, Swiss grid, mono numbers, technical drawing |
| Audience fit | 5 — speaks lowrider show culture (S17 scene) | 3 — Arizona yes, lowrider no | 2 — reads like a tire distributor |
| Differentiation vs Vogue/Diamondback/Coker | 5 — none use live color | 3 | 2 — looks like Coker's catalogue |
| Feasible with mode-B imagery (no photos) | 5 — illustration carries it | 2 — needs texture photos | 4 |
| Conversion clarity | 4 — picker leads to shop/request | 3 | 4 |
| Accessibility risk | 4 — accent is decorative only | 3 — low-contrast sand tones | 5 |
B lost: depends on photography we cannot use and drifts toward the terracotta default. C lost: indistinguishable from national catalogues; no feeling.
Calibration check: first draft of A was "lacquer black + one bright accent" — a stock look; revised to a white field with black only where rubber would be, and oxblood from tuck-and-roll interiors.

## 3. Tokens
### Colour
| Token | Hex | Role | Contrast |
|---|---|---|---|
| `--wall` | #F6F6F3 | page field (cool rubber white, not cream) | ink on wall 16.9:1 |
| `--rubber` | #17171A | text, tire bands, dark sections | wall on rubber 16.9:1 |
| `--oxblood` | #5A1424 | brand block (header strip, request section) | wall on oxblood 12.3:1 |
| `--chrome` | #8A8F98 | hairline rules, disabled | decorative only (not for text on wall: 3.3:1) |
| `--steel` | #50555E | secondary text | on wall 7.2:1 |
| `--stripe` | dynamic (one of 10 below) | decorative rings, rules, swatch | never used for text |
Stripe swatches (approximations of named colors; client to confirm): Mustard #D4A017 · Silver #B9BDC4 · Yellow #F2D22E · Green #1F9D55 · Orange #EE7D1B · Pink #EC6FA6 · Purple #7A4DC8 · Blue #2F6EDF · Red #D3261F · White #FFFFFF.
Focus ring: 3px `--rubber` + 2px wall offset on light; 3px `--wall` on dark.

### Type
- Display: **Big Shoulders Display** 800/900 (OFL, Google Fonts, self-hosted via @fontsource) — condensed placard lettering, used large and tight. Sizes and specs ("155/80R13") also set in it.
- Text: **Barlow** 400/500/600 (OFL, @fontsource). Replaced Instrument Sans in pass 5 (a very common default).
- Scale (1.333 perfect fourth, base 17px): xs 13 · sm 15 · base 17 · md 22.7 · lg 30.2 · xl 40.3 · 2xl 53.7 · 3xl 71.6 · 4xl 95.4 (clamp on mobile). Display line-height 0.92, tracking −0.01em; body 1.55, measure ≤ 68ch.
- Sentence case everywhere; no caps eyebrows, no arrow glyphs in buttons.

### Spacing, radius, elevation, motion
- Spacing 4-pt: 4 8 12 16 24 32 48 64 96 128. Section padding 96 desktop / 64 mobile.
- Radius: 0 for blocks and price board; 999px only for round things (swatches, wheel, pill buttons). Two radii, each meaning something: round = tire/paint chip.
- Elevation: none; separation by black bands and 1px chrome rules.
- Motion: one load moment — wheel rolls in (rotate −120°→0 + translate, 900ms, cubic-bezier(.2,.8,.2,1)). Color change: stripe color transitions 280ms ease-out. Buttons: press scale .97, 120ms. `prefers-reduced-motion`: no roll, no transitions beyond opacity.

## 4. Layout and grid
12-col, max 1240px, 24px gutters, left-aligned text.
```
[concept banner — rubber strip, small]
[header: wordmark ......... call · request]
[HERO  headline + set price      |   big wheel SVG   ]
[      style tabs + 10 swatches  |   (live)          ]
[price board — rows: size | style | price | View set ]
[styles: 3 cross-sections of the sidewall, labelled  ]
[how it's made: 4 steps (real sequence)              ]
[photo slots ×3 (labelled placeholders)              ]
[request (oxblood block) form + simulated notice     ]
[FAQ list | contact column                           ]
[footer]
[mobile sticky bar: Call | Request]
```
Mobile: wheel first above headline? No — headline, then wheel (max 320px), then swatches in a 5×2 grid of 44px chips.

## 5. Components
Header · ConceptBanner · WheelSVG(color, style) · SwatchPicker (radiogroup) · StyleTabs (radiogroup) · PriceBoard (table) · SidewallDiagram · ProcessSteps (ol) · PhotoSlot · RequestForm (simulated) · FAQ (details/summary) · ContactBlock · MobileActionBar · Placeholder marker.

## 6. Accessibility constraints
Picker = native radio inputs, visible labels with color names; color never the only signal (name shown). Form labels, inline errors with text, aria-live result. Touch targets ≥44px. Skip link. Wheel SVG has `role="img"` + dynamic aria-label.

## 7. Prototype review
(see §8, filled after Phase 6)

## 8. Prototype review (Phase 6, 2026-12-15) — screenshots `prototype/screenshots/proto-{390,768,1440}.png`
| Check | Result | Fix in production |
|---|---|---|
| Hierarchy (1440) | headline → picker → wheel → board reads correctly; placard type works | — |
| Distinctiveness | swap test: a Vogue or Coker page with this live stripe wheel would feel wrong — the 10 Kustom colors and lowrider sizes are the content | — |
| Mobile padding | **critical**: `.hero{padding:64px 0}` overrode `.wrap` side padding → text touches the edge | separate container and section padding (container never shares an element with section spacing) |
| Mobile header | brand mark wraps, CTA 2 lines | short label "Request" on mobile; call moves to sticky bottom bar |
| Mobile order | wheel below the picker — color change happens off-screen | order: headline → wheel (≤300px) → picker; on desktop two columns |
| Price board mobile | 4 columns cramped | rows become stacked blocks (size+price line, style line, link) |
| Wheel drawing | spokes read as radial lines, not a cross-laced wire wheel | tangential lacing from hub flange, two spoke layers, rim lip highlight |
| Contrast | text pairs per §3 pass; placeholder chips on oxblood readable | verify with axe in Phase 7 |
| Imagery | no business photos used (mode B) | — |
No critical issue remains after the listed fixes are applied in production.

## 9. Pass 4: cinematic direction, "Golden hour on the boulevard" (operator request)

- **Stages:** `.stage` (hero dusk sky: indigo #0b0c18 → #3a1526 → sunset #5a1f1c, warm glow at the wheel), `.night` (Up close and Contact), `.candy` (request: oxblood clear-coat and flake), `.placard` (light price board). All dark stages carry an original SVG-noise grain (overlay, 9%) and a vignette under the content. They use `overflow: clip` so the sticky elements still work.
- **Wheel G01 v2:** original SVG. Chrome gradient mixes sky, ground and sunset (#ffd8a3 / #c58a5a). The lighting overlays do not rotate, so a 360° roll (1100 ms, cubic-bezier(.3,.7,.2,1)) reads as a real wheel turning under fixed light. Reflection is a mirrored decorative copy with a radial mask and ripple lines.
- **Controls:** glossy paint-drop swatches (`.paint`, `--swatch`), chips on glass (`.glass-panel`), header in dark glass (`.glass`), `.btn-line-light`.
- **Rhythm:** dark → light → dark → candy → light → dark.
- **Motion:** roll-in on load and one roll per pick. Both are removed under `prefers-reduced-motion`.
