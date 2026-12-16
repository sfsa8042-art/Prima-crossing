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

## Pass 1 re-audit (independent reviewer)

### Method

- Re-read `research/RESEARCH.md` §1.3. The price register has been corrected: both sets that the earlier draft called "sold out" are listed as available, and a Phase 9 correction note was added.
- Independently fetched `https://www.kustomtires.com/products.json` on 2026-12-15:
  - every variant of all 5 products is `available: true`, except **Mustard** on the Travelstar custom-whitewall set (`available: false`);
  - the prices are 550/580/580/550/625, exactly as on the page.
- Viewed `audit/screenshots/pass-1/home-*-after.png`.
- Re-ran on the live page:
  - the DOM, metadata, link and console dump;
  - the contrast sweep;
  - overflow at 390, 768, 1440 and 1920;
  - the keyboard pass, including reverse (Shift+Tab) order;
  - the form flows (empty, invalid e-mail, valid, prefill, notes) and the picker edge cases (White, Enlarged whitewall).
- Viewed the mobile sticky wheel while scrolling at 390×844 and 390×667.
- Working screenshots are in `/tmp/claude-0/s/706719143867/scratchpad/audit/p1-*.png`.

### Status of baseline issues

| id | claim | status | evidence |
|---|---|---|---|
| K-01 | strips inside a rubber band; seam hairlines on the wheel | **fixed** | The strips now sit in a black band, so the whitewall reads clearly in every style. With the White color, a hairline separates the stripe from the whitewall in the strips, and thin seams keep the ring visible on the hero wheel (faint but legible). |
| K-02 | "hand-finished" removed | **fixed** | The hero now reads "…for 13" and 14" lowrider tires, from Kustom Tires in Scottsdale, Arizona." No "hand" claim remains; the placeholder now asks "how the stripes are applied". |
| K-03 | separate "Style and color" field; Notes never overwritten | **partly** | Notes are preserved after "Request this combo" (verified: "My notes: 4 tires" survived). The new field has its own sync problems; see the new issues K-17 and K-18. |
| K-04 | scroll-margin on form fields | **fixed** | After an empty submit, Name gets focus at top 277px with the header bottom at 73px (1440), and at 442px (390). The label is visible. |
| K-05 | e-mail format validated | **fixed** (new side issue K-20) | "bad" is rejected with "Check the e-mail address. It should look like name@example.com." |
| K-06 | "Request a set" in header and mobile bar | **fixed** (remaining part reclassified as optional) | The header at all widths and the mobile bar both say "Request a set". "Shop sets" still scrolls in-page to the price board, which holds the store links; that is acceptable and now optional. |
| K-07 | not changed (by design) | **not fixed** | There is still no section nav at 768. "View this set" no longer wraps there. Remains minor. |
| K-08 | Mustard note; sold-out premise wrong | **fixed / sold-out part invalid** | "Mustard was listed as unavailable when observed." is shown in the Travelstar stripe row. The live products.json confirms both sets are available, and the corrected register agrees. The baseline sold-out finding came from the uncorrected register and is withdrawn. The baseline fact-check rows saying "Sold out" are superseded. |
| K-09 | observed/TBC under the hero price | **fixed** | "Set prices as published on kustomtires.com, observed 15 Dec 2026, to be confirmed." (13px, 6.92:1). |
| K-10 | unsourced phrase removed; band drawn approximately | **partly** | "Measured off the rim edge" is gone, and the caption says the solid band is drawn approximately. "There are three styles to choose from" still sits beside a price board that also sells a two-color combo, which has no explainer. Remains minor. |
| K-11 | compact photo slots on mobile | **fixed** | At 390 the slots are three short rows with a thumbnail ring and label instead of three tall boxes. |
| K-12 | Facebook placeholder | **fixed** | "Facebook [[PLACEHOLDER: confirm the official Facebook page]]". |
| K-13 | sticky mobile wheel | **fixed, with a regression** | At 390×844 the wheel stays pinned under the header while both swatch rows and the CTAs are in view. At 390×667 the second row is partly behind the bar but usable. This introduced K-19. |
| K-14 | robots.txt | **partly** | `/robots.txt` now returns `User-agent: * / Disallow: /`. og:image and canonical are still missing (optional). |
| K-15 | not changed | **not fixed** | Optional; unchanged. |
| K-16 | voice line | **fixed** (optional) | "Low and slow, all over the Valley." in the contact section. The Valley claim matches the S6 service area. |

Checks unchanged or still passing:
- All text pairs meet AA (minimum 6.92:1).
- No console errors.
- No external or non-GET requests on any form path; the form still sends nothing.
- No horizontal overflow at any of the four widths.
- No business photos are used.
- `noindex, nofollow`, the concept banner and the footer disclaimer are intact.
- All 5 product URLs and prices match the register and the live store.

### New issues

| id | severity | width(s) / location | evidence | recommended fix |
|---|---|---|---|---|
| K-17 | major | all / hero picker → "Style and color" field | The field does **not** follow the picker until "Request this combo" has been pressed once. Pick Blue (the legend shows "Color: Blue"), then go to the form through "Request a set" or by scrolling: the field still says "Whitewall with stripe, Red". The section copy promises "Your picks from the wheel above are filled in for you", so the request carries the wrong color unless the user notices. The baseline textarea had the same stale behaviour, and the baseline audit missed it. | Derive the field's default from picker state on every change until the user edits it manually, then stop syncing (see K-18). |
| K-18 | minor | all / "Style and color" field | After "Request this combo" has been used once, the sync runs in both directions: when the user types "Purple and white two-tone" into the field and then taps a swatch, the text is replaced with "Whitewall with stripe, Yellow" without warning. The helper text says "You can change it". | Track a "user-edited" flag. Once the user edits the field, stop auto-filling and offer a small "Use my wheel pick" button instead. |
| K-19 | major | 390–767 (sticky wheel) / Stripe style radios | WCAG 2.4.11 Focus Not Obscured (Minimum, AA) fails. Shift+Tab back from the price board into the style group: the focused "Whitewall with stripe" label lands at y=188–233, entirely behind the sticky wheel block (y=72–347). Arrow keys then change the style with the focused control invisible. | Give the picker controls `scroll-margin-top` equal to the header plus the sticky wheel height (about 360px) on mobile. Alternatively make the wheel sticky only from the color group down, or un-stick it while focus is inside the style group. Retest Tab and Shift+Tab at 390×844 and 390×667. |
| K-20 | minor | all / request form | An invalid e-mail with an empty phone sends focus to **Phone**, and sets `aria-invalid="true"` on both Phone and E-mail through the shared contact error. The field at fault is E-mail. | When the e-mail format is the problem, focus E-mail and give it its own error id. Mark Phone invalid only when both are empty. |
| K-21 | optional | all / header wordmark | The logo's stripe mark takes the selected color; with White it nearly disappears against the header (white on #F6F6F3). Decorative only. | Add a 1px chrome outline to the mark, or keep it oxblood when White is selected. |

### Score (pass 1)

| | count | deduction |
|---|---|---|
| Critical | 0 | 0 |
| Major | 2 (K-17, K-19) | −14 |
| Minor | 4 (K-07, K-10, K-18, K-20) | −8 |
| Optional | K-06 (remaining), K-14 (remaining), K-15, K-21 | 0 |
| Adjustment | | +3: every claimed fix was verified as real, the fact base was corrected and independently confirmed against the live store, and the hard brief rules are still met; held below +5 because the sticky wheel added a new AA failure |

**Score: 81 / 100** (baseline 64). No critical issues. Two majors remain before client presentation:
- **K-19:** focus is hidden behind the sticky mobile wheel.
- **K-17:** the "Style and color" field shows a stale pick until "Request this combo" is pressed.

## Pass 2 re-audit (independent reviewer)

### Method

- Viewed `audit/screenshots/pass-2/home-*-after.png`.
- Re-tested the live page with Playwright:
  - **"Style and color" field state machine:** follows the picker, user edit, "Use my current pick", re-link through "Request this combo", cleared field; Notes preservation checked throughout.
  - **E-mail validation:** invalid e-mail with and without a phone number, no contact at all, then a valid submit.
  - **Full keyboard sweeps (Tab and Shift+Tab)** at 390×844, 390×667, 768×1024 and 1440×900. Each focused target (the label for radios) was sampled at 5 points with `elementFromPoint` to detect full obscuring.
  - **Arrow keys** in both radio groups at 390×667.
  - **Page-wide checks:** contrast sweep, overflow at all four widths, console output and the network log.
- Most "fully hidden" hits in the automated sweep were harness artifacts: focus wrapping past the document end without scrolling, and my own programmatic `.focus()` on the start element. Manual step-through confirmed those elements are scrolled into view.
- **Exception:** the 768 Shift+Tab hits on the hero CTAs were real. I reproduced them manually; see K-23.

### Status of open issues

| id | claim | status | evidence |
|---|---|---|---|
| K-17 | field follows the picker on every change until the user types | **fixed** | Default state: Blue gives "Whitewall with stripe, Blue". Solid gives "Solid color band, Blue". Enlarged gives "Enlarged whitewall". Back to stripe gives "Whitewall with stripe, Blue". No button press needed. |
| K-18 | never overwritten after the user types; "Use my current pick"; "Request this combo" re-links | **fixed** (new minor K-22) | After typing "Purple and white two-tone" and picking Yellow, the field keeps the typed text. A hint reads "Your wheel pick is now: Whitewall with stripe, Blue. Use my current pick" (button 139×44). The button applies the pick and re-links; later picks follow again. "Request this combo" re-links and keeps Notes ("4 tires please" preserved). A cleared field stays empty and offers the button. |
| K-19 | scroll-margin 400px below 1024; scroll-padding-bottom 96px below 768 | **partly** (radios fixed; hero CTAs still fail, see K-23) | Shift+Tab from the price board into the picker: every stop is 5/5 visible at 390×844, 390×667 and 768×1024 (style label at top 476px, below the sticky wheel). Forward Tab at 390: every stop is visible, and bottom-bar coverage is avoided (e.g. "Open the online store" at top 603 of 844). Arrow keys through all 10 colors at 390×667 stay 3/3 visible. At 390×667 the hero "Shop sets / Request this combo" are 2/5 visible on reverse Tab: partly covered, which passes 2.4.11 (AA) and fails only 2.4.12 (AAA). See K-23. |
| K-20 | invalid e-mail marks and focuses only E-mail | **fixed** | With an invalid e-mail and an empty phone, focus goes to `email`; only E-mail has `aria-invalid=true`, pointing to its own `-email-err`. With no contact at all, both are marked and focus goes to Phone, which is correct. With a valid phone and an invalid e-mail, focus goes to E-mail. |
| K-10 | copy mentions the two-color combo | **fixed** | "There are three styles to pick from on the wheel; the 175/70R14 set also comes as a two-color combo." This matches register row 5 / S2. |
| K-07 | not changed, by decision | **not fixed (accepted)** | Still no section nav at 768. Header Call and Request are present, and the page is a single scroll. Remains minor. |
| K-14 | og:image and canonical not added, by decision | **accepted, no longer an issue** | The rationale holds: there is no verified production URL for a concept, and `robots.txt` (Disallow: /) plus `noindex,nofollow` are in place. Withdrawn. |
| K-06 (remainder), K-15, K-21 | optional | unchanged | Still optional. |

Regression checks:
- No console errors.
- Zero external or non-GET requests on any path, including a successful simulated submit.
- No horizontal overflow at 390, 768, 1440 or 1920.
- Contrast is unchanged; no text pair is below 6.92:1, and the new hint text on oxblood passes.
- Facts unchanged and still matching the register and the live products.json: 5 prices, 5 URLs, the Mustard note, the observed/TBC lines and the placeholders.
- No images; the concept banner, footer disclaimer and `noindex` are intact.

### New issues

| id | severity | width(s) / location | evidence | recommended fix |
|---|---|---|---|---|
| K-22 | minor | all / "Use my current pick" | Activating the button with Enter applies the pick, but the button then unmounts and focus falls to `<body>` (verified at 390 and 1440). A keyboard or screen-reader user loses their place at the top of the document, and nothing is announced. | After applying, move focus to the "Style and color" input (or keep the button mounted but disabled), and announce "Style and color updated" through a polite live region. |
| K-23 | major | 768–1023 (and 390×667 partly) / hero "Shop sets" and "Request this combo" on reverse Tab | WCAG 2.4.11 (AA) fail. At 768×1024, Shift+Tab from the first "View this set" (page at y≈1276) moves focus to "Request this combo" and then "Shop sets". The page scrolls to y=1245, where both sit at top 88px, **entirely** under `div.sticky top-[72px]` (the sticky wheel block): 0/5 sample points visible. Reproduced in a second manual run. At 390×667 the same CTAs are about 60% covered. The pass-2 fix gave scroll-margin only to the picker radios, not to the CTAs in the same sticky-overlapped zone. | Apply the 400px scroll-margin-top below 1024px to every focusable in the hero's left column (both CTAs as well as the radios), or end the sticky container above the CTA row. Retest Shift+Tab from the price board at 768×1024, 390×844 and 390×667. |

### Score (pass 2)

| | count | deduction |
|---|---|---|
| Critical | 0 | 0 |
| Major | 1 (K-23) | −7 |
| Minor | 2 (K-07, K-22) | −4 |
| Optional | K-06 remainder, K-15, K-21 | 0 |
| Adjustment | | 0: the large fixes are solid (field logic, e-mail, copy, picker focus), which offsets the fragility of the sticky-wheel approach; no further bonus or penalty |

**Score: 89 / 100** (pass 1: 81; baseline: 64). No critical issues. One major issue remains:
- **K-23:** the hero CTAs can receive focus entirely hidden under the sticky wheel at 768–1023px. This is a residue of K-19.

The other pass-2 claims (K-10, K-17, K-18, K-20) were verified independently. A first version of this section scored 94; it was corrected after the background keyboard sweep reported the 768 failure and I reproduced it manually.

## Pass 3 re-audit (independent reviewer)

### Method

- Viewed `audit/screenshots/pass-3/home-768-shift-tab-request-{before,after}.png`.
- **Full keyboard sweeps** in both directions (Tab, and Shift+Tab from the page end) at 390×844, 390×667, 768×1024, 1440×900 and 1920×1080. Every stop was checked; each run ends when focus returns to its first element, so there are no wrap artifacts this time. The focused target (the label for radios) was sampled at 5 points with `elementFromPoint`.
- **Manual repeat of the exact K-23 reproduction** at 768×1024: Shift+Tab from the price board through the hero CTAs, waiting for smooth scrolling to settle.
- **K-22** tested through the keyboard path: focus the "Style and color" field, Tab to "Use my current pick", press Enter.
- **Regression checks:**
  - the field-sync logic and the simulated form submit;
  - the network log and the console;
  - the contrast sweep;
  - overflow and hero screenshots at all widths;
  - scroll sequences at 390×844, 390×667 and 768×1024 to watch the sticky wheel while picking colors;
  - facts, placeholders and robots.
- All checks finished before this report; no background jobs are pending.

### Status of open issues

| id | claim | status | evidence |
|---|---|---|---|
| K-23 | sticky wheel and picker in their own container, ending before the CTA row | **fixed** | The K-23 reproduction at 768×1024 now gives "Request this combo" and "Shop sets" at top 88px with **5/5 visible** (previously 0/5 under `div.sticky`). The sticky container ends 32px above the CTA row: container bottom at y=1214 and "Shop sets" at y=1246 at 390; 1301 and 1333 at 768. Scroll sequences show the wheel releasing before the CTAs at 390×844, 390×667 and 768. Desktop (1440/1920) keeps the two-column hero with no sticky behaviour. |
| K-19 | (residue) | **fixed** | All Tab and Shift+Tab sweeps: **0 fully hidden stops** at all 5 viewports (31–37 stops each). The only partial case is Tab onto the "Red" swatch at 1440×900, which lands at the viewport's bottom edge (2/5 visible) through normal scroll-into-view; it passes AA. |
| K-22 | focus moves to the "Style and color" input | **fixed** | Keyboard path: focus is on the button (top 525 at 1440; 396 at 390), Enter moves focus to `input[name=combo]` (top 469 / 293, visible, outline drawn), and the value updates to "Whitewall with stripe, Green". An earlier probe that used programmatic `.focus()` without scrolling gave a misleading off-screen reading, which was not reproducible through the keyboard. |
| K-07 | not changed (accepted) | **not fixed** | Still no section nav at 768. Remains minor. |
| K-06 remainder, K-15, K-21 | optional | unchanged | Still optional. |

Regression checks, all passing:
- The field follows the picker (Blue gives "Whitewall with stripe, Blue"), and typed text is kept when the picker changes.
- "Request this combo" re-links the field and focuses Name.
- The simulated submit shows "Request ready", with zero external or non-GET requests and no console messages.
- No horizontal overflow at any width.
- Contrast is unchanged (minimum 6.92:1).
- Prices, links, the observed/TBC lines, the 15 visible placeholder markers (FAQ opened), `noindex` and `robots.txt` are unchanged and still correct.
- Hero hierarchy at 1440/1920 is unchanged.

### New issues

| id | severity | width(s) / location | evidence | recommended fix |
|---|---|---|---|---|
| K-24 | optional | 390×667 / sticky picker | While the wheel is pinned (about 270px) on a short phone, only one swatch row plus the CTAs fit between it and the bottom bar. Reaching the first row (Mustard–Orange) means scrolling back until the wheel is partly unpinned. Usable and keyboard-safe, but cramped. | Optionally shrink the pinned wheel to about 200px when `max-height: 700px`, so both rows fit under it. |

### Score (pass 3)

| | count | deduction |
|---|---|---|
| Critical | 0 | 0 |
| Major | 0 | 0 |
| Minor | 1 (K-07) | −2 |
| Optional | K-06 remainder, K-15, K-21, K-24 | 0 |
| Adjustment | | −2: the short-phone picker is cramped (K-24), and the 1440 partial-focus edge is AA-compliant but not polished; these are real-device polish risks the harness cannot fully rule out |

**Score: 96 / 100** (pass 2 corrected: 89; pass 1: 81; baseline: 64). No critical or major issues remain. Every pass-3 claim (K-23, K-22) was verified independently, and no regressions were found.

## Final assessment (implementer, 2026-12-15)

**History of this section.** An earlier version, written after pass 2, claimed the stop condition was met at 94/100. That was wrong. The reviewer's late keyboard sweep found K-23 (a major WCAG 2.4.11 failure), and the pass-2 score was corrected to 89. A third pass was then run.

**Stop condition: met after pass 3** (the last permitted pass). The independent score is **96/100**, there are **no critical or major issues**, and the 90 target is exceeded. The scores were: baseline 64, pass 1 81, pass 2 89 (corrected), pass 3 96.

**Evidence:**
- `npm run build` passes.
- `npm test` passes **54/54**. The suite now includes reverse-Tab sweeps at 390×844, 390×667 and 768×1024.
- Negative controls: the reverse-Tab test fails on the pre-fix code at 768 (on "Request this combo" and "Shop sets"). The contrast checker flags a planted 1.44:1 probe.
- Before and after screenshots are in `audit/screenshots/pass-1/`, `pass-2/` and `pass-3/`.
- The reviewer independently verified K-22 and K-23.

**Readiness:** ready to show as an **unofficial concept** (local preview and screenshots). It is **not ready for public release**, which needs client information, permissions and authorisation (B1, B8).

### Remaining items, classified
| Item | Class |
|---|---|
| 15 `[[PLACEHOLDER]]` markers on the page: address, hours, e-mail, set contents, turnaround, care, sizes, own tires, shipping, process, Facebook page, 3 photo slots | client information |
| Proposed identity (wordmark, palette, type) and the 10 swatch hex approximations | operator design decision, then client approval |
| Product photos (13), shop and customer-car photos, before/after pairs, review quotes | authorised assets |
| Request destination (the form is simulated); fit with the Shopify store; domain and hosting | external integration (client authorisation) |
| K-07: no section nav at 768 px | operator design decision (accepted) |
| K-24: cramped picker on short phones (390×667); shrink the pinned wheel to about 200 px | optional |
| K-06 remainder, K-15 (font preload), K-21 | optional / technical work |
| axe-core / Lighthouse run (needs operator approval to install) | technical work |
| Re-check prices (observed 15 Dec 2026) and the owner's name before any outreach | client information |

Deployment: none. Local preview only (`site/README.md`).

---

## Pass 4 (operator-requested, beyond the kit's 3-pass cap): cinematic and realistic redesign

**Request:** "check all design again, eliminate weak points make design really cinematic and realistic". Implementer self-review only; this pass has **not** been re-scored by the independent reviewer.

Weak points found in the pass-3 build, and the fix for each:

| # | Weak point | Fix |
|---|---|---|
| W1 | Hero wheel was flat clip art on a flat light field | New wheel illustration (G01 v2): 108 laced spokes in three layers with nipples, a chrome rim lit by sky, ground and sunset, a barrel, a dish, a flange, a two-ear knock-off, molded sidewall lettering, tread blocks and fixed lighting overlays. The wheel sits on a dusk "golden hour" stage with a back glow, an anamorphic flare, a contact shadow and a wet-asphalt reflection (desktop). The stage also has film grain and a vignette. |
| W2 | Swatches and controls looked like form widgets | Glossy paint-drop swatches; light-on-dark chips inside a glass panel |
| W3 | Flat "How it's made" strips | Replaced with macro close-ups of the same illustration (cropped viewBox). Radii are unchanged, so the published widths still hold. |
| W4 | Three empty dashed boxes | Film-strip frames (numbered in the stripe color); the placeholders are unchanged |
| W5 | Two light sections in a row; only one motion moment | New rhythm: dark hero, light price placard, dark "Up close", candy-paint request, light FAQ, dark contact. Each pick now rolls the wheel one full turn while the light stays fixed. On desktop the wheel stays beside the picker. |
| W6 | Flat oxblood request block | Candy-paint gradient with clear-coat highlight and metal flake; the form sits in a glass panel |

Kept unchanged: concept banner, noindex, simulated form, verified facts, labelled illustration, no business photos (mode B), and the K-23 sticky structure. Reduced motion turns off the roll-in and the roll (the transitions are removed).

**Verification:** `npm run build` OK; `npm test` **54/54** (the contrast audit needed the placard to declare a solid `background-color` under its gradient). Screenshots: `audit/screenshots/pass-4/` (390, 768, 1440, 1920 top and full; mid-roll; Up close). Pitch screenshots regenerated.

**Open:** independent re-score of pass 4; the mobile sticky wheel panel has a visible edge against the gradient sky (cosmetic).

---

## Pass 5 (operator request: remove patterns that make the site read as machine-made)

Implementer self-review. The impeccable detector (`impeccable detect`, scanning `site/src` and `site/index.html`) reported no findings before or after; it does not judge layout or copy, so a manual review followed.

| Pattern | Change |
|---|---|
| Tracked uppercase "eyebrow" labels ("SCOTTSDALE, ARIZONA · …", "UP CLOSE") | Removed |
| Tricolon headline ("Your color. Your stripe. Rolling on 13s.") and a glowing accent bar | Plain shop headline "Color stripes for 13s and 14s"; bar removed; intro copy no longer repeats the headline |
| Frosted-glass cards around the picker and the form | Replaced by a single hairline rule |
| Glossy 3D orb swatches | Flat paint-store chips with a faint sheen |
| Pill buttons and chips everywhere | Square-cornered (4px), sign-shop style |
| Numbered 01 / 02 / 03 frames | Numbers removed |
| Anamorphic lens-flare line | Removed |
| Placeholder tokens `[[PLACEHOLDER: …]]` | Read as designer notes: "To confirm: …" (still marked with `data-placeholder`, still 15) |
| Instrument Sans body face (a very common default) | Barlow (OFL, @fontsource/barlow) |
| Internal process comment in the page source ("B1, Phase 7 step 5") | Removed |

The disclosures are unchanged: concept banner, "(concept)" in the title, "Illustration" labels, demonstration form. Tests 54/54. Screenshots: `audit/screenshots/pass-5/`; pitch screenshots regenerated.
