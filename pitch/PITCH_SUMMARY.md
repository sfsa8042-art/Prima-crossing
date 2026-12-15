# Pitch summary — Kustom Tires LLC (unofficial concept)

**Status:** unofficial demonstration concept, made without the business's involvement. It runs only as a local preview. It is not deployed, it is marked `noindex`, it carries a visible concept banner, and its request form sends nothing.

## What was built, and why
1. **A stripe picker on a drawn wire wheel, as the first screen.** Kustom Tires sells color itself: 10 stripe colors in three styles on 13" and 14" lowrider tires (store data, observed 15 Dec 2026). No local or national competitor reviewed lets buyers preview a custom stripe color. The page re-tints to the chosen color.
2. **Set prices and "View this set" links into the existing store.** The five published sets ($550–$625) are shown as a price board that links to the current checkout, so nothing about how Kustom Tires sells changes. Prices are labelled with the date observed and "to be confirmed".
3. **Being reachable.** The current store shows no phone number, address or hours. The concept puts tap-to-call on every screen, adds a contact block, and offers a "custom set request" for combos and sizes that aren't listed. That request form is a demo that sends nothing.
4. **Answers before the order.** A short FAQ and a "How it's made" section use only the business's own published specs (5/8" whitewall with a 1/4" stripe, an enlarged 1-1/8" whitewall, a clean-cut liquid rubber coating). Every unknown answer is a visible placeholder, not a guess.
5. **An identity built from the product.** Whitewall white, rubber black and candy-oxblood colors, with car-show placard lettering, are proposed as a starting point for the client to approve or change.

## What the business could gain (qualitative)
- Buyers can see their color combination before ordering, which may reduce back-and-forth messages.
- Mobile visitors can call in one tap.
- A clearer local presence for the Phoenix Valley lowrider scene.
- One place to send custom requests, separate from the store checkout.
No revenue, conversion or ranking outcome is promised.

## What is needed to go live
- The answers in `CLIENT_QUESTIONS.md`: address, hours, set contents, turnaround, care, contact routes.
- Photo permission (`ASSET_PERMISSION_REQUEST.md`). The concept uses no business photos.
- Approval of the identity and the stripe color swatches.
- A decision on how it fits with the Shopify store (custom theme or linked landing page), a request destination, and domain and hosting. All of these need the client's authorisation.

## Quality status
See `audit/AUDIT.md` for the independent audit, refinement passes and final assessment. The end-to-end and accessibility test suite is in `site/tests/e2e.mjs`.
