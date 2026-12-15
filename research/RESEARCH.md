# RESEARCH — «Kustom Tires» (Kustom Tires LLC)

All observations 2026-12-15 unless stated. Labels per policy B2. Sources: `research/SOURCES.json` (ids in brackets, e.g. [S1]).

## 1. Company intelligence (Phase 1)

### 1.1 Identity — CONFIRMED

| Fact | Value | Label | Sources |
|---|---|---|---|
| Trading name | Kustom Tires / Kustom Tires LLC | [Verified] | website title & footer © 2026 [S1]; Facebook page title "Kustom Tires LLC \| Scottsdale AZ" [S9]; BBB [S6] |
| Legal entity | Kustom Tires LLC, Arizona LLC, started 1/10/2017 | [Listed] | BBB [S6]; ACC doc. L21508080, "active" via search summary of bizprofile [S8] (not opened) |
| Owner | Ronnie Ruiz ("Mr. Ronnie Ruiz, Owner"); also registered agent | [Listed] ×2 | BBB [S6]; bizprofile via search [S8]; LeadScout e-mail ronnieruiz@kustomtires.com is on the business's own domain |
| Phone | (800) 499-4169 | [Listed] ×2 independent | LeadScout/Overture [S0]; BBB [S6]. **Not shown on the website.** |
| Website | https://www.kustomtires.com (Shopify) | [Verified] | [S1] |
| Address | 9375 E Shea Blvd, Ste 100, Scottsdale, AZ 85260 | [Listed] — **conflict** | LeadScout [S0]; Yelp + MapQuest via search [S5][S7]. The building is "94 Hundred Corporate Center", an office complex [S11] — likely an office/mailing address, not a tire bay [Assumption] |
| Other addresses | 1430 W Broadway Rd Ste 201, Tempe AZ 85282 (BBB "HQ"); 4642 N 103rd Ave, Phoenix AZ 85037 | [Listed] | BBB [S6] |
| Service area | Phoenix, Glendale, Goodyear, Peoria, Tempe, Scottsdale, Mesa | [Listed] | BBB [S6] |
| Alternate names | Kustom Tyres & Supplies | [Listed] | BBB [S6] |

Identity signals that agree: name (website, Facebook, BBB, Yelp); phone (LeadScout + BBB); owner name (BBB + e-mail address on the own domain); Facebook page title names Scottsdale AZ.
Unresolved: which address customers should use (drop-off / pickup) → client question. Not a B9 stop: identity itself is confirmed, and the website can show "Scottsdale, AZ" with a labelled address placeholder.

Facebook: three URLs exist — LeadScout id 1810684925923033 (login wall), /kustomtires/ (title only), and BBB lists /kustomtouchandwheels/ (unverified, could be an older or related page). Ownership of the numeric id can't be confirmed without login (B4) → client question.
YouTube @kustomtiresllc exists in search results [S10]; host blocked, content not reviewed. Instagram /kustomtires/: HTTP 429, not reviewed.

### 1.2 What the business actually does (corrects LeadScout's "automotive repair" class)

Kustom Tires is a **custom-sidewall specialist for lowrider and classic tires**, not a general repair shop.

| Service / product | Label | Source |
|---|---|---|
| Custom whitewalls with colored stripes on 155/80R13 Travelstar tires — "5/8 original whitewall with 1/4 colored stripe"; "Clean Cut with High quality liquid rubber coating for colored stripes" | [Verified] | product page [S2] |
| Solid color band "around the existing whitewall" (Vemon Power 155/80-13) | [Verified] | [S2] |
| Colored stripes on Vemon Power 155/80-13 | [Verified] | [S2] |
| Enlarged whitewall 1-1/8" (Travelstar 155/80-13) | [Verified] | [S2] |
| Two-color combo on Travelstar 175/70-14 | [Verified] | [S2] |
| Colors offered: Mustard, Silver, Yellow, Green, Orange, Pink, Purple, Blue, Red, White (10) | [Verified] | product variants [S2] |
| Adds white, colored or patterned sidewalls to existing tires with permanent liquid rubber; positioned as more affordable than manufactured whitewalls | [Listed] (Yelp business text via search snippet) | [S5] |
| Seller replied on Facebook that the whitewalls "did not brown" | [Listed] (search snippet) | [S9] |
| Mounting/balancing equipment visible in product photos | [Observed] — whether mounting is offered is unknown | [S2] images |
| Ships? Store shows "Tax included and shipping … calculated at checkout" | [Observed] — shipping area/cost unknown | [S1] |

### 1.3 Price register

| service | amount | currency | conditions | type | source URL | observed on |
|---|---|---|---|---|---|---|
| 155/80-13 Travelstar Enlarged Whitewall (1-1/8") | 550.00 | USD | "a set"; tax included; variant available (products.json) | fixed | https://www.kustomtires.com/products/155-80-13-travelstar-enlarged-whitewall | 2026-12-15 |
| Travelstar 155/80/13 Custom Whitewalls with colored stripe (10 colors) | 550.00 | USD | "A set"; Mustard variant unavailable | fixed | https://www.kustomtires.com/products/4-13-travelstar-155-80-13-1558013-custom-whitewalls-with-mustard-and-mayo | 2026-12-15 |
| 155-80-13 Vemon Power With Colored Stripes (10 colors) | 580.00 | USD | "A set"; tax included | fixed | https://www.kustomtires.com/products/155-80-13-vemon-power-with-colored-stripes | 2026-12-15 |
| Vemon Power 155-80-13 Solid Color (10 colors) | 580.00 | USD | "A Set" | fixed | https://www.kustomtires.com/products/vemon-power-155-80-13-solid-color | 2026-12-15 |
| Travelstar 175-70-14 Two Color Combo | 625.00 | USD | variant available (products.json) | fixed | https://www.kustomtires.com/products/travelstar-175-70-14-2-two-color-combo | 2026-12-15 |

Correction (Phase 9): an earlier draft listed two sets as "Sold out"; that text was a hidden button template in the raw HTML. products.json and the rendered store show them available. Only the Mustard variant of the Travelstar custom whitewalls was unavailable.
"Set" quantity is not stated (presumably 4) → client question. Stripe-on-customer's-own-tires pricing: not published.

### 1.4 Booking and contact

- Booking system: **none**. Ordering is via Shopify cart/checkout (Shop Pay, installments shown) [Verified S1].
- Contact routes on the website: Shopify contact form only (name, e-mail, phone, comment). **No phone, address, e-mail, hours, social links or map** on any page [Verified, rendered 390 & 1440 px].
- Hours: not published anywhere found → client question.

### 1.5 Existing website — rendered review (screenshots `research/screenshots/current-*.png`)

Structure: Home (4 featured products + newsletter), Catalog (5 products), Contact (form), product pages; blog /blogs/news exists but empty; /pages/about, /policies/* return 404.
Automated findings from E.3, checked visually:
- `no_click_to_call` — **confirmed** (no tel: link, no phone at all).
- `missing_meta_description` — **confirmed** (no meta description on home/contact).
- `no_clear_cta` — **partly rejected**: product cards have "Add to cart"/"Choose options", but there is no service-level CTA (e.g. "get your tires striped", call, quote).
- `no_online_booking` — **confirmed**, but the business is order-based; a quote/request flow fits better than appointment booking.
- `no_social_proof` — **confirmed**.
Strengths worth keeping: genuinely good product photography (13 images, consistent, outdoor Arizona light); clear spec language ("5/8 original whitewall with 1/4 colored stripe"); working checkout with installments; product URLs (keep for SEO — link to them, don't replace).
Weaknesses: no story of who/where/how; nothing explains the process, care or turnaround; "Welcome to the Kustom Tire Shop!" generic banner; theme default (Shopify Dawn-like) navy look.

## 2. Visual assets and reputation (Phase 2)

### 2.1 Assets
See `research/ASSETS.json`. 13 product photos (cdn.shopify.com), business-published, no people, no readable plates. Logo: none — wordmark is the store name in theme text. Brand colours/typefaces: theme defaults (navy #121e4f-like, blue announcement bar), not a deliberate identity → free to propose a new identity [Proposal].
Photography mode B: all 13 are reference only; permission request in `pitch/ASSET_PERMISSION_REQUEST.md`. Contact sheet for reference: `research/reference-images/product-photos-contact-sheet.jpg` (local research use only).

### 2.2 Before/after verdict
**0 verified pairs.** Photos show finished tires and one in-process shot (tire on machine with fresh white band), but no matched before/after of the same tire.

### 2.3 Reputation
| Source | Rating | Count | Observed | Note |
|---|---|---|---|---|
| Facebook /kustomtires/ | "Not yet rated" | 4 reviews | 2026-12-15 (search snippet) | content login-walled |
| Yelp | unknown | unknown (33 photos, "Updated October 2026") | 2026-12-15 | 403 to automated access |
| BBB | A+ rating, not accredited | 0 complaints (3 yrs), 0 reviews | 2026-12-15 | [S6] |
| Google Maps | not retrievable | — | 2026-12-15 | dynamic page |
Recurring praise/complaints: **insufficient data**. One customer concern seen: "do whitewalls brown quickly?" (answer from seller: no browning) — the site should address durability and care. No review quotes may be used on the website (unverified, unauthorised).

### 2.4 Strengths to communicate / concerns to answer
Communicate: lowrider-specific sizes (13"/14"); 10 stripe colors; hand-finished clean-cut stripes; Arizona/Valley based; transparent set prices online; installments at checkout.
Answer: durability & browning; what "a set" includes; turnaround; can they do my own tires/other sizes; shipping vs local pickup; how to order a custom combo.

## 3. Competitive intelligence (Phase 3)

Limitation: competitor websites are blocked by this session's network policy; analysis is from search-result content [Listed/Observed via search], not rendered pages.

| Competitor | Scope | Positioning | Prices shown | Ordering | Trust devices | Strength / weakness |
|---|---|---|---|---|---|---|
| Vogue Tyre (via Discount Tire, Scottsdale has a store at 8799 E Frank Lloyd Wright Blvd) | national brand, local retail | factory-made luxury stripe tires (white/gold, blue, red lines) | Custom Built Radial Blue Stripe $232–$419 **each** at Discount Tire [S14] | retailer checkout/install | brand heritage | prestige / few colors, modern sizes, expensive |
| Diamondback Classic Radials | national | grind sidewall + vulcanised rubber inserts, 13–22" | no published add-on price [S15] | dealer / quote | 50-yr whitewall reputation in blogs | permanent premium process / opaque price, not lowrider-local |
| Coker Tire (Travelstar 14mm WW 155/80R13) | national | classic & lowrider tire catalogue | $75.99 each, plain narrow whitewall [S16] | online | big catalogue | base tire only, no custom colors |
| Tredwear / Tire Stickers | national DIY | stick-on or raised rubber stripe kits | kit prices (not captured) | online | — | cheap DIY / not permanent, look varies |
| Wire Wheel Specialties (Rick Salcido), West Phoenix | local | the Valley's go-to lowrider wire wheel builder; ~500-customer waitlist (2022) [S17] | wheels up to $10,000 | in person | press profile | complementary, not a competitor — same customers |
| Ice Cream's Wheels & Tires, Mesa/Gilbert | local | modern forged/off-road wheels, install [S18] | yes (catalogue) | online + install | founded 2013 | not lowrider/whitewall focused |

No other local business found that advertises custom colored-stripe sidewall work in the Phoenix area (searches S12, S13) [Observed — absence of evidence, not proof].

### 3.1 Design references (principles only, nothing copied)
Reviewed via 21st.dev site sections (see PROJECT_STATE evidence) plus category knowledge: lowrider show-car culture (candy paint, pinstriping, chrome, cholo/Old-English lettering — used as cultural reference, not copied), specialist product configurators (swatch → live preview), boutique e-commerce product storytelling (process → product → order), local trade sites that put phone + area first on mobile.

### 3.2 Differentiation opportunities
1. **Color as the product.** Ten stripe colors in true lowrider sizes, vs Vogue's few factory colors → a live color picker on an illustrated wire wheel ([S2] variants; [S14]).
2. **Set price up front.** $550–$625 per set published, while the national stripe options are priced per tire or by quote → show set prices clearly with "observed on" labels ([S2], [S14], [S15]).
3. **Made in the Valley, by hand.** Arizona-based specialist inside a strong Phoenix lowrider scene with no visible local stripe competitor → local identity, service-area list, local pickup question ([S6], [S17]).
4. **Answer the durability doubt.** Browning/peeling is the visible customer question → a process + care section and FAQ ([S9], [S2] "liquid rubber coating").
5. **Be reachable.** Current site hides phone and location → tap-to-call, quote request and contact block on every screen ([S1]).
