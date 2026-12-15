## Baseline audit (independent reviewer, 2026-12-15)

Subject: unofficial concept one-page site for Kustom Tires LLC (Arizona; custom whitewalls and colored stripes for 13"/14" lowrider tires), served at http://localhost:4173/.

### Method and inputs

- Read: `strategy/WEBSITE_PLAN.md` (plan + Feature Decision Register), `DESIGN.md`, `research/SOURCES.json`, `research/RESEARCH.md` §1.1–1.3 (identity, services, price register), `research/ASSETS.json`. Site source and implementation notes were not read.
- Viewed baseline screenshots `audit/screenshots/baseline/home-{390,768,1440,1920}-{fold,full}.png`.
- Live page inspected with Playwright (Chromium, default launch) at 390, 768, 1440 and 1920 wide:
  - dumped the rendered text, metadata, JSON-LD, links, console output and every network request;
  - keyboard pass: Tab order through the whole page, arrow keys in both radio groups, details/summary FAQ, focus visibility;
  - request form: empty submit, invalid submit, valid submit, prefill from the picker, and a check that no request leaves the page;
  - computed contrast for every visible text node against its effective background, including the form error state and the open FAQ;
  - horizontal overflow and target sizes at each width, plus the `prefers-reduced-motion` behaviour;
  - picker edge cases: the White color, the Enlarged whitewall style, and typed notes followed by "Request this combo".
- Working screenshots are in `/tmp/claude-0/s/706719143867/scratchpad/audit/` (not part of the deliverable).

### Fact check

| Claim on page | Source id | Verdict |
|---|---|---|
| Name "Kustom Tires LLC" | S1, S6, S9 | Correct |
| Phone (800) 499-4169, `tel:+18004994169` (header, request block, contact, mobile bar, JSON-LD) | S0, S6 | Correct (listed ×2). Customer-facing use still to be confirmed with the client (plan) |
| "Based in Scottsdale, Arizona"; footer "Kustom Tires LLC, Scottsdale, Arizona" | S5, S7, S9 (S6 lists Tempe HQ) | Acceptable. The city is listed by several sources; the street address is correctly left as a placeholder because of the address conflict |
| Areas served: Phoenix, Glendale, Goodyear, Peoria, Tempe, Scottsdale, Mesa | S6 | Correct |
| "Custom whitewalls and colored stripes … for 13" and 14" … tires" | S2 | Correct |
| "**hand-finished** in Arizona" (hero; also implied by the placeholder "hand-finishing steps") | none | **Unverified.** No source says the work is done by hand. S2 says "clean cut with high quality liquid rubber coating". See K-02 |
| "Sets from $550." (hero) | S2, price register | Amount correct; no observed date or "to be confirmed" next to it (the qualifier only appears under the price board and in the meta description). See K-09 |
| 155/80R13 Travelstar, 5/8" whitewall with 1/4" colored stripe, 10 colors, $550 | register row 2, S2 | Correct |
| 155/80R13 Vemon Power, colored stripes, 10 colors, $580 | register row 3 | Correct |
| 155/80R13 Vemon Power, solid color around the whitewall, 10 colors, $580 | register row 4 | Correct |
| 155/80R13 Travelstar, enlarged 1-1/8" whitewall, $550 | register row 1 | Price correct. The register records "Sold out" on observation and the page does not say so. See K-08 |
| 175/70R14 Travelstar, two-color combo, $625 | register row 5 | Price correct. Recorded as "Sold out" and not mentioned. See K-08 |
| "Prices as published on kustomtires.com, observed 15 Dec 2026, to be confirmed by Kustom Tires" + set quantity, shipping and tax placeholder | register | Correct and compliant |
| 5 "View this set" links | register URLs | All five URLs match the register exactly; the store link goes to `/collections/all` (S1c) |
| 10 colors: Mustard, Silver, Yellow, Green, Orange, Pink, Purple, Blue, Red, White | S2 | Correct. The Mustard variant was unavailable on the Travelstar stripe set (register) and the picker gives no hint of that. See K-08 |
| "cut clean and laid down in a high-quality liquid rubber coating, right on the tire's sidewall" | S2, S5 | Correct (paraphrase of S2) |
| "Three styles, measured off the rim edge" / diagram widths (the solid band is drawn at about 1/2") | S2 (partial) | **Inferred.** "Measured off the rim edge" and the solid band width are not in any source, and there are four offerings once the two-color combo is counted. See K-10 |
| FAQ: the sets listed are 155/80R13 and 175/70R14 | S2 | Correct |
| FAQ: stripe material = liquid rubber coating | S2, S5 | Correct |
| FAQ: payment through the online store with Shop Pay installments | S1, RESEARCH §1.4 | Correct |
| FAQ browning, set quantity, own tires, shipping/pickup; hours, e-mail, address, turnaround | (unknown) | Correctly shown as `[[PLACEHOLDER: …]]` |
| Facebook link `facebook.com/kustomtires/` | S9 (title + snippet only) | Plausible, but RESEARCH §1.1 lists the Facebook ownership question as open. See K-12 |
| JSON-LD `TireShop`: name, telephone, url, areaServed; no address | S0, S6, S1 | Fields are correct. The plan specified `AutoPartsStore`; `TireShop` is an acceptable, arguably better, deviation |
| "Unofficial design concept … forms on this page send nothing"; footer "not affiliated with or approved by"; `noindex, nofollow` | brief | Present and correct |

### Asset check

- No `<img>` elements and no CSS background images. No requests go to cdn.shopify.com or any other external host. The only requests are local JS, CSS and 5 self-hosted woff2 fonts. **None of the 13 business photos (A01–A13, mode B) are used.** Compliant.
- Wheel artwork is the original SVG (G01), captioned "Illustration. Preview colors are approximate." The footer adds "Wheel artwork is an illustration." Compliant.
- Photo slots (3) are labelled placeholders with honest copy ("will appear here once the business gives permission"). Compliant with the Feature Decision Register.
- Wordmark is new type-set text (L01, labelled a proposal in DESIGN). The favicon is an original SVG. Fonts are OFL (Big Shoulders Display, Instrument Sans) and self-hosted.
- Verdict: **no rights issues.**

### Issues

| id | severity | width(s) / location | evidence | recommended fix |
|---|---|---|---|---|
| K-01 | major | all widths / "How it's made" sidewall strips; hero wheel with the White color | The whitewall segment in each strip is filled with `rgb(246,246,243)`, the same color as the page background, and has no outline. Each strip therefore reads as "chrome, black, *hole*, color, black", and the product's defining element (the white wall) is invisible. On "Enlarged whitewall" the strip is chrome, a gap and black. With the White color selected, the stripe is `#FFF` on `#F6F6F3`: in the hero the ring almost disappears and in the strips it is invisible. | Draw the whitewall in a white that differs from the field (e.g. pure `#FFFFFF`), outline the white segments with a 1px `--chrome` hairline, or set the strips on a `--rubber` band with padding so white reads against black, as on a real tire. For the White color, add a chrome hairline on both edges of the stripe ring and strip segment. Re-check with every color. |
| K-02 | major | all widths / hero sub-headline (and the placeholder wording in "How it's made") | "hand-finished in Arizona" is stated as fact; no source in SOURCES/RESEARCH supports "hand". The brief allows only verified facts. | Replace it with verified wording, e.g. "Custom whitewalls and colored stripes in liquid rubber, made in Arizona for 13" and 14" lowrider tires", or mark it `[[PLACEHOLDER: confirm stripes are applied by hand]]`. Add the question to the client list. |
| K-03 | major | all widths / hero "Request this combo" → request form | When the user types notes in "Style, colors and notes" and then presses "Request this combo" (or returns to the picker and presses it again), the textarea is overwritten with "Solid color band, Green" without warning. The typed notes are lost. Changing the color alone does not overwrite them, so the behaviour is inconsistent. | Never overwrite user text. Put the picker selection in its own read-only field or chip ("Your pick: Solid color band, Green — change"), or insert or replace only a marked first line and keep the rest. Announce the update politely. |
| K-04 | minor | 1440/1920 (desktop sticky header) / request form error state | After an empty submit, focus moves to Name. The input and its label sit almost entirely under the 72px sticky header (input bottom edge about 3px below the header). This technically passes WCAG 2.4.11 (not entirely hidden) but the user cannot see the field. `scroll-padding-top: 88px` is set but does not take effect for this programmatic focus. | Before calling `focus()`, call `scrollIntoView({block:'center'})` on the field, or use `focus({preventScroll:true})` after a manual scroll. Add `scroll-margin-top: 104px` on form fields. Better still, focus an error summary at the top of the form that links to each field. |
| K-05 | minor | all / request form | The e-mail value "bad" is accepted when a phone number is present (no format check). The phone value "555" is accepted. | Validate the e-mail format when filled and give a text error ("Enter an e-mail like name@example.com"). Do a light length check on the phone number. |
| K-06 | minor | all / CTA labels | One action has five labels: "Request" (390 header), "Request a set" (mobile bar), "Request a custom set" (desktop header), "Request this combo" (hero) and "Send request". "Shop sets" scrolls in-page rather than opening the shop, while "Open the online store" goes out. | Use one verb family: "Request a custom set" (short form "Request a set" on mobile) and "Send request". Rename "Shop sets" to "See sets and prices", or link it to the store and keep the in-page link as "Prices". |
| K-07 | minor | 768 / header + price board | No section navigation between 768 and the desktop breakpoint (nav `display:none`, no menu). "View this set" wraps onto two lines in the price board. | Show the 4 nav links at ≥768 (they fit beside Call/Request with smaller gaps) or add a compact menu. Set `white-space: nowrap` on "View this set" and give the link column a min-width. |
| K-08 | minor | all / price board + color picker | The register records "Sold out" for the Enlarged whitewall ($550) and 175/70R14 ($625) sets and an unavailable Mustard variant. The page shows all of them as available, so a buyer may click through to an unavailable item. | Add a small "Sold out when observed 15 Dec 2026" note on those rows, and "Mustard unavailable on this set when observed" in the picker/FAQ, or a general "availability shown in the store" line. |
| K-09 | minor | all / hero | "Sets from $550." has no observed date or "to be confirmed" qualifier next to it. That qualifier appears only below the price board. | Add a small line under the hero price: "Store price observed 15 Dec 2026, to be confirmed", or link "$550" to the price board footnote. |
| K-10 | minor | all / "How it's made" | "Three styles, measured off the rim edge" is inferred. The solid band width (drawn at roughly 1/2") is not sourced. Four offerings exist (the two-color combo is missing from the explainer). | Say "three of the styles", or add a fourth strip for the two-color combo. Drop "measured off the rim edge" or mark it as a placeholder. Draw the solid band with a "width to be confirmed" note. |
| K-11 | minor | 390 / "From the shop" | Three stacked dashed placeholder boxes, each about 400px tall, give roughly 1.5 screens of empty boxes. On a phone this reads as unfinished and pushes the request form further down. | On mobile, show the slots as a 3-up row of small squares or a single horizontal scroller, with the explanatory text kept. |
| K-12 | minor | all / contact "Online" | The Facebook link targets `facebook.com/kustomtires/`. RESEARCH §1.1 says Facebook ownership (three different URLs) is unresolved and is a client question. | Mark it as "Facebook [[PLACEHOLDER: confirm official page]]", or remove it until confirmed. |
| K-13 | minor | 390 / hero picker | With the wheel fully visible, only the first swatch row is above the sticky bar; the second row (Pink to White) sits behind it. Tapping a second-row color scrolls the wheel partly off-screen. | Shrink the wheel to about 260px on screens shorter than 850px, or tighten the style-tab spacing so wheel, tabs and both swatch rows fit above the 64px bar. Alternatively make the wheel sticky while the swatches scroll. |
| K-14 | optional | all / metadata | No `og:image`, `og:url` or `link rel=canonical`. `/robots.txt` returns the SPA's index.html instead of a robots file. | Add an og:image rendered from the wheel illustration (labelled concept), plus a real `robots.txt` with `Disallow: /` while this is a prospect concept. |
| K-15 | optional | all / performance | The JS bundle is 244 KB uncompressed for a mostly static page. Fonts are not preloaded; the 900-weight display face drives the LCP headline. | Preload `big-shoulders-display-900.woff2`. Consider pre-rendering the static HTML, so the hero renders before hydration. |
| K-16 | optional | all / copy | "Rolling on 13s." while 14" sets are also sold; the footer and header copy have no brand voice beyond the hero. | Fine as a hook. Optionally add "(and 14s)" to the sub-line, and add one line of placard-style voice in "Find Kustom Tires". |

Checks that passed (no issue raised):
- **Contrast:** every text pair meets AA. Lowest is `--steel` on wall at 6.92:1; error text on oxblood is 9.73:1.
- **Focus:** visible on every stop, including the hidden radios, through a `has-[:focus-visible]` outline on the label.
- **Keyboard:**
  - Tab order is logical: skip link, nav, call, request, style group, color group, CTAs, price links, form, FAQ, contact.
  - Arrow keys move and select inside both radio groups.
  - With "Enlarged whitewall" the color group is disabled and labelled "not used with this style", and the wheel's aria-label updates.
  - The FAQ uses native details/summary.
- **Form:**
  - The success panel is `role=status` and receives focus.
  - Errors are text, tied to fields with aria-describedby and aria-invalid.
  - **Zero network requests on submit.**
- **Console and layout:**
  - No console errors or warnings.
  - No horizontal overflow at 390, 768, 1440 or 1920.
  - Only inline text links are under 24px (exempt).
- **Motion and markup:**
  - The roll-in animation is removed under `prefers-reduced-motion`.
  - One h1 and a logical h2/h3 outline.
  - `lang="en-US"`.
- **Distinctiveness:** high. The live stripe color re-tints the wheel, the logo mark and the mobile bar rule. Placard type, rubber/oxblood bands and lowrider sizes make it clearly business-specific, not a template. Hierarchy at 1440/1920 is strong.

### Score

| | count | deduction |
|---|---|---|
| Critical | 0 | 0 |
| Major | 3 (K-01, K-02, K-03) | −21 |
| Minor | 10 (K-04–K-13) | −20 |
| Optional | 3 (K-14–K-16) | 0 |
| Adjustment | | +5: compliance with the brief's hard rules is clean (no photos, noindex, visible concept label, a truly simulated form, prices matching the register to the dollar), and accessibility and distinctiveness are clearly above typical concept work |

**Score: 64 / 100.** No release blockers. Fix K-01 (the strips currently undermine the "How it's made" section) and K-02 (unverified claim in the hero) before showing this to the client, then K-03.
