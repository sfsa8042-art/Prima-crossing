# WEBSITE_PLAN — Kustom Tires (unofficial concept)

## 1. Audiences and top tasks
| Audience | Evidence | Top tasks |
|---|---|---|
| Lowrider / classic owners in the Phoenix Valley (13"/14" wire wheels), mostly on mobile | product sizes 155/80-13, 175/70-14; BBB service area (RESEARCH §1.1–1.2) | see the colors on a wheel like theirs → know the price → order or ask for a custom combo → find how to reach them |
| Out-of-area buyers ordering online | Shopify checkout with shipping (RESEARCH §1.4) | trust the quality, know what a "set" is, buy |
| Returning customers / local pickup | — [Assumption] | phone, location, hours (unknown → placeholders) |

## 2. Positioning and core message
**Positioning [Proposal]:** The Valley's custom-stripe specialist — whitewalls and colored stripes, hand-finished for 13" and 14" lowrider tires, sold as complete sets at a published price.
**Core line [Proposal]:** "Your color. Your stripe. Rolling on 13s." Supporting: "Custom whitewalls and colored stripes, hand-finished in Arizona. Sets from $550." (price from register, observed 2026-12-15).

## 3. Feature Decision Register
| Feature | Research support | Commercial purpose | Assets / integrations | Decision | Reason | Client confirmation |
|---|---|---|---|---|---|---|
| Online booking (requested) | no booking system exists; business is order-based (RESEARCH §1.4) | turn interest into a job | none | **include as concept: "Custom stripe request" (quote flow), simulated** | appointment booking doesn't fit a product/order business; a request flow for custom combos/own tires does | how they want requests received; turnaround |
| Shop / buy links | 5 products with live checkout [S2] | direct sales | link to existing product URLs | **include (link out)** | an official checkout exists — no second store | confirm product URLs remain |
| Stripe color picker on illustrated wheel | 10 colors × 3 styles published [S2]; differentiation #1 | lets buyers see their combo; core distinctive feature | original SVG (G01) | **include** | content fully verified; no imagery rights needed | color swatches are approximations — confirm hex references |
| Pricing (set prices) | price register, 5 rows | removes price friction | — | **include, labelled "observed 2026-12-15, to be confirmed"** | verified published prices | quantity in a set; tax/shipping |
| Contact form (requested) | existing Shopify form [S1b] | inquiries | — | **merge into request flow (simulated)** | one form, not two | destination email |
| Tap-to-call + contact block | phone verified ×2; missing on current site (E.3) | mobile calls | tel: link | **include** | confirmed gap | confirm phone is customer-facing |
| FAQ (requested) | durability doubt seen [S9]; unknowns on set, shipping | answer objections | — | **include, only verified answers; unknowns as placeholders** | real customer question exists | answers to placeholders |
| Local SEO | Scottsdale/Valley service area [S6] | local discovery | JSON-LD | **include (verified fields only) + noindex while prospect** | — | address to publish |
| Process section | "clean cut… liquid rubber coating", "5/8 whitewall + 1/4 stripe" [S2] | builds trust in quality | text + illustration | **include** | verified specs | process steps detail, turnaround |
| Before/after | 0 verified pairs | — | — | **omit → future** | rule: needs ≥1 verified pair | provide matched pairs + permission |
| Reviews / testimonials | none accessible/authorised | — | — | **omit → future** | unverified | permission to quote Facebook/Yelp reviews |
| Gallery | 13 good photos but mode B, not authorised | proof of work | — | **include as concept: labelled photo slots (3)** | rights not granted; slots show where real photos go | photo permission (pitch/ASSET_PERMISSION_REQUEST.md) |
| Blog / guides | none | — | — | omit | no content | — |
| Hours, map | unknown; address conflict | — | — | **include as placeholder in contact block** | needed by returning customers | hours; which address |

## 4. Structure: single page (preliminary confirmed)
Reason: 5 products, one service; a focused single page converts better than empty inner pages. Product pages stay on Shopify.

| # | Section | Purpose | Content source | CTA |
|---|---|---|---|---|
| 0 | Concept banner | B1 honesty | — | — |
| 1 | Header | nav + call | phone [S0,S6] | Call · Request |
| 2 | Hero + live stripe picker | show the product instantly | colors/styles [S2], G01 | "Shop sets" · "Request a custom combo" |
| 3 | Sets & prices | 5 products, prices | register | "View set" (link to product URL) |
| 4 | Stripe styles explained | spec education | [S2] specs | pick style → updates picker |
| 5 | How it's made | process trust | [S2], Yelp text [S5] + placeholders | Request |
| 6 | Work photos | proof (placeholders) | mode B slots | — |
| 7 | Request form (simulated) | custom jobs / own tires | — | Send (simulated) |
| 8 | FAQ | objections | verified + placeholders | Call |
| 9 | Contact / area / footer | reach them | phone, area [S6], placeholders | Call · Email |
Sticky mobile action bar: Call · Request.

## 5. Conversion
Primary: **Shop a set** (existing checkout) and **Request a custom combo**; secondary: tap-to-call, e-mail. Contact path visible on every screen via header + mobile bar.

## 6. Content plan — placeholders (each mirrored in PROJECT_STATE client questions)
`[[PLACEHOLDER: …]]` markers: address for pickup/drop-off; hours; turnaround; set quantity; shipping area; own-tire service & price; care instructions; photo slots; request destination.

## 7. Stack and SEO
React + Vite + TypeScript + Tailwind CSS (D default; no reason to change). Meta title/description, Open Graph, `noindex,nofollow`, JSON-LD `AutoPartsStore` with name, telephone, url, areaServed only (no address until confirmed).
