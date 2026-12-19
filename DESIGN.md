# FulSecure website — design plan

## Brief

- **Subject:** FulSecure Insurance Brokers Private Limited, a newly licensed IRDAI direct broker (life and general), Reg. No. 1203, based in New Sodal Nagar, Jalandhar.
- **Audience:** families, shopkeepers, manufacturers and NRI households in Punjab buying cover; people who want to sell insurance part-time as a POSP.
- **Primary job:** turn a visitor into a quote request, or a POSP registration, by showing the breadth of cover (39 products) and proving the firm is licensed.
- **Fixed by the client:** structure follows the Equirus Raghnall site map minus reinsurance and blogs, plus a POSP section with its own form; logo, colours and wording from the letterhead.
- **The world it comes from:** the tick mark, a full 360° circle, the IRDAI registration certificate, and the policy schedule, a document that lists what is covered line by line.

## Pass 1 — plan

### Colour (from the letterhead and logo)

| Name | Hex | Role |
| --- | --- | --- |
| Ink | `#0C2F57` | Headings, dark bands, the regulatory bar |
| Logo blue | `#1A5EA8` | Primary actions and links |
| Tick green | `#3E9B35` | Ticks, success, the POSP band |
| Lime | `#C7DA3C` | Focus rings, numbered steps on dark; used sparingly |
| Mist | `#EEF4F0` | Quiet section backgrounds |
| Paper | `#FFFFFF` | Page |

### Type

One family, **Archivo** (variable, width 62–125), self-hosted with `next/font`.

- Headlines: width 118, weight 780–820, tracking −0.012em. The wide cut is the voice: broad, steady and unhurried, like the letterhead's bold name.
- Body: width 100, weight 400, 17px, line-height 1.6, max 68 characters.
- UI labels and buttons: width 100, weight 600–650, sentence case.
- Scale (major third, 1.25): 14 · 17 · 21 · 26 · 33 · 41 · 52 · 64.

### Layout

Home, option A (chosen): text left, the dial right, then a live cover finder.

```
[ IRDAI Reg. No. 1203   Direct Broker (Life & General)              email ]
[ logo   Private Clients v  Commercial v  Claims  POSP  About  Contact  [Get a free quote] ]
+------------------------------------+-----------------------------------+
| Headline, wide, 3 lines            |         .  ' Car '  .             |
| Lead, 2-3 lines                    |     Cyber   (  ✓  )   Bike        |
| [Get a free quote] [WhatsApp]      |     Staff  ( 360° )   Health      |
|                                    |   hover a need: centre previews it|
+------------------------------------+-----------------------------------+
| Find your cover   [ search ......... ]   ( Everyone | Individuals | Business ) |
|  [icon] Private Car Insurance      Own-damage and third-party cover ... |
|  [icon] Health Insurance           Hospitalisation cover for you ...    |
+------------------------------------------------------------------------+
| 1 We compare   | 2 We place   | 3 We stand by you      (a real sequence) |
| Claims: copy left, tick list right                                      |
| Licence, laid out as the certificate it is                              |
| POSP band, green                                                        |
```

Option B was a full-bleed photo hero with a quote form. Rejected: no real photography exists, and stock pictures of smiling families are what every insurer uses.

Option C set the hero as a policy schedule document. Kept the idea for product pages, where it fits better.

Alignment: left-aligned throughout. The licence block is the one centred element, because it is a document.

### Principles

1. **The tick is the brand.** Ticks mark what is covered and crosses mark what is not. Ticks are never used as decoration.
2. **One bold moment: the 360° dial.** Everything around it stays quiet: flat backgrounds, almost no shadows, and no gradient washes.
3. **Paperwork made legible.** Product pages read like a clear policy schedule: covered, who it is for, not covered, then a quote.
4. **Motion answers the visitor.** It's used when a menu opens, the dial needle follows a need, filter results reflow, or a form step changes. The one motion that runs on load is the tick drawing in the dial.
5. **Show trust, don't claim it.** Licence details are presented as a document, not as badges or a row of statistics.

## Pass 2 — review against the brief

| Part of plan | Generic? | Change |
| --- | --- | --- |
| Hero stats row (Reg. No., "39 covers") under the buttons | Yes: the big-number-and-small-label default | Removed. The registration lives in the top bar and the licence document. |
| Hero background gradient | Yes: decorative wash | Flat mist. |
| Product hubs as a grid of identical icon cards | Yes: the SaaS-card kit | Grouped index rows with a small tinted icon square, no card borders or shadows. |
| Arrow glyph at the end of each product row | Yes: the appended '→' | Removed. The whole row gets an underline and a tint on hover. |
| Top bar "Direct Broker — Registration No." | Yes: the spaced em-dash label | Split into two separate items. |
| Two dark and light "door" panels listing every product, plus the finder | Duplicate | Doors removed; the finder does that job with search. |
| Icons next to every link, including the mega menu | Icon salad | Icons only in the finder rows and product headers. The mega menu stays text. |
| Numbered 1-2-3 sections | Only acceptable for real sequences | Kept for compare → place → claim, claim steps and POSP steps, which are sequences. |

## Pass 3 — palette revision (client feedback: "the green and blue give the ick")

The v1 palette used the logo's letter colours flat: a corporate blue button next to a flat green band. That reads like a bank form. The logo's real character is its **gradient tick**, which runs lime → leaf → azure. Those are also the colours of Doaba in spring: mustard (sarson) fields, green wheat and open sky. The revised palette comes from that gradient.

| Name | Hex | Role |
| --- | --- | --- |
| Petrol | `#0F3340` | The base. A deep blue-green that sits between the logo's blue and green. Headings, primary buttons, the hero and the footer. |
| Sarson | `#D3E14B` | Mustard-lime from the start of the tick gradient. Primary button on dark, focus rings, step numbers. Never used as a text colour on white. |
| Leaf | `#3A9D4E` | Ticks and success states only. |
| Azure | `#1F6FD1` | Links. |
| Haze | `#EEF5F3` | Quiet section background, cooler than v1's mist. |
| Paper | `#FFFFFF` | Page. |

**The wow moment:** the home hero turns deep petrol, and the dial's ring becomes a conic gradient, a literal 360° sweep from sarson through leaf to azure and back. The gradient is used only there, where it means something; nowhere else gets a gradient wash.

**Check against the defaults:** a dark hero with a bright accent is close to the "near-black with an acid accent" default. Two things keep it clear of that. Petrol is a coloured dark, not black, and the accent is the logo's own three-colour gradient rather than one neon colour. Everything below the hero stays on white and haze.

## Notes from build passes

- v1 (static generator): the dial landed well and the licence block felt credible. The hero stats row and the two door panels made the home page heavy.
- v2 (Next.js), first screenshot pass:
  - The 360° ring was a thin line at mobile size. It became a thick band of the logo gradient with the degree ticks printed on it in petrol, like a watch bezel. It is now the one bold thing on the page.
  - Removed the blurred ring glow behind the hero (`.hero::before`). The dial's own soft glow is enough.
  - The solid green WhatsApp button competed with the lime "Get a free quote". It is now an outline button with a green icon, so the quote stays the primary action.
  - The header and the product section menu were frosted glass. Over the petrol sections they went muddy grey, so both are now solid white: one less effect.
  - The audience filter read "For individuals" and "For businesses" and wrapped onto two lines on phones. Shortened to "Individuals" and "Businesses".
  - Hid the browser's own clear (×) in the search box, which doubled up with ours.
- Ideas for a later pass: a short needle sweep on page load to show the dial is interactive; logo artwork with a transparent background, so the header does not need `mix-blend-mode`.
- Client remarks, December 2026:
  - The header keeps one height (72px, 66px on mobile). Shrinking it on scroll shortened the page and caused a flicker loop near the top.
  - "&" comes from a plain system face through `unicode-range`, because Archivo's ampersand looked like a different font.
  - The licence block is now a compact, left-aligned certificate with the seal beside the heading.
  - No cover counts on the site. The finder says "Cover Type" and gives a number only for search results.
  - The tab icon is a vector tracing of the logo's tick emblem.
