# BARMAGNA — Website Design System

> **Document:** `DESIGN.md` — the design contract for the BARMAGNA website and its coding agents  
> **Version:** 0.2.0 (section 0.1 records the direction in use)  
> **Status:** Brand identity **approved**; website UI design decisions **proposed defaults** until reviewed  
> **Stack assumption:** Next.js, React, TypeScript, Tailwind CSS, and planned shadcn/ui  
> **Design language:** Premium, precise, modular, calm, technologically credible, accessible  
> **Last authored:** 2026-11-20

## 0. Read this first — decision authority

This file defines how to translate **BARMAGNA (برمجنا)** into a consistent website UI. It must be read before agents build or change shared visual components, site layout, colors, typography, or animations.

**Authority hierarchy:**

1. **Approved BARMAGNA Modular Brand Identity Board** and existing approved logo artwork. These are immutable brand references.
2. **Official brand decisions** documented in the BARMAGNA brand/project handover and asset manifest.
3. **This file's confirmed UI decisions**, once the team approves and marks them as approved.
4. **Proposed UI defaults** in this file (good starting points, not already approved brand law).
5. Library defaults and shadcn-generated styles. These are implementation scaffolding, **not** brand authority.

If the brand board contradicts this document, the approved board wins. If a shadcn preset contradicts this document, change the preset or its generated tokens/components, **not the official brand identity**.

**Legend used below:**

- **[APPROVED]** Directly established by the supplied brand references.
- **[PROPOSED]** Recommended website-specific design decision that the team can revise.
- **[VERIFY]** Must be checked against the actual Next.js repository, assets, installed framework versions, browser behavior, or final product brief.
- **[TBD]** Intentionally not decided; do not invent a final company decision.

---

## 0.1 Current direction: Fit [APPROVED 2026-12-24]

This section describes what the site does now. Where it differs from a **[PROPOSED]** default further down, this section wins. The approved identity in section 1 is unchanged. The research and the two rejected directions are in `REDESIGN.md`.

**Idea.** "Software that fits your work" is acted out. Type changes its own width to fill the line, and the three-part ribbon becomes a strip that folds and unfolds.

**The planet.** One dotted planet opens the home page, becomes the dot of the nun in برمجنا, and returns behind the contact section. It is a single canvas for the whole page. Keep it on the home page only, never put reading text over its dots, and keep its routes starting in Cairo.

**Navigation.** A glass island in the middle of the page: logo, centred links, button. It is never as wide as the screen (66rem at the top, 55rem after the first 64 px of scroll) and never hides. On the first page it opens from its middle and then fills from the left. Its `view-transition-name` stays on `.nav__bar`: on a parent it would switch the blur off.

**Where you are.** An amber light sits behind the current link and slides to the next one as soon as it is pressed. Inner pages keep their parent lit: a member lights "Meet the team", a project lights "Projects".

**Page changes.** The new page rises over the old one like a sheet with a lit edge, 0.8s. A picture that is on both pages travels between them. The navigation stays live on top.

**Member page.** The picture lives in `ProfileCard`, which tilts and shines with the pointer. Everything we know about the person is beside it on the first screen, and their projects use the real project banners.

**Back to top.** A glass drop in the corner of every page, shown after most of one screen. Its liquid level is how far the page has been read. Keep the end of the footer clear of it.

**The team leader.** `lead: true` in `members.json` puts a member in the middle of every row of the team, larger, on amber, with a "Team leader" label.

**More about a member.** `expertise` (groups of skills) becomes a stack of coloured sheets. It is optional, so a member without it simply gets a shorter page. Write only what the member confirmed.

**Project pictures.** Every project is shown with its original banner. The drawn sketches in `src/components/sketches` are no longer on any page.

**Arriving.** One order for every page: navigation, large title, sentence, everything else. Large type rises from a cut, letter by letter in `FitText` and word by word in `CutText`. Sentences come into focus word by word (`CutText soft`). Anything after them uses `.follow`. `now` starts with the page; without it the text waits until it is in view. `reveals.tsx` arms this, and the page shows everything if its scripts do not start.

**Buttons.** One component, `Button`, always a pill. `liquid` is the main action and its surface follows the pointer; `charge` is a dark button with a live edge, used for the second action and in the navigation. All of them share one graphics context. The plain shape underneath is the finished button without WebGL or with reduced motion.

**Footer.** One rounded card, shorter than the screen, with the real pages, services, projects and contact details. برمجنا fills from below as the page ends, like the buttons do.

**Film.** Upright screens play their own cut of the intro. Do not crop the wide one.

**Light effects.** Fibres and the laser belong to the home hero on wide screens; the threads and the glass core belong to Who we are. Do not add a third place. Hide an effect that leaves the screen instead of removing it, because freeing graphics memory stalls the page.

**Type.** One family, Archivo, with its width axis (62 to 125) and weights 400 to 700. Display lines go through `FitText`, which picks a width for every line at build time so each one fills the measure. Hover and open states widen a name instead of moving it. Alexandria Bold draws only the Arabic name. Sizes are the `--text-*` tokens in `globals.css`.

**Colour.** Graphite and ivory are the main grounds. Sage and amber appear as whole surfaces, once or twice a page. Use the `ground ground--*` classes; they set text, muted text, line and focus colours together. Never stack sage, ivory and amber as neighbouring flat bands. Gradients are for light only: the glow around the planet and the second line of the hero title.

**Fold.** Panels turn about 24 to 34 degrees and always hinge on a shared edge. Every page uses it differently: a sideways sheet of projects on the home page, opening bands on Projects, a folding screen on Team, a letter on Contact.

**Motion.** `--ease-fold` for anything that turns, `--ease-out` for anything that settles. Scroll effects use CSS scroll timelines inside `@supports`, so older browsers get the finished state. The page always scrolls natively: sections may hold still while their content moves, but nothing changes the speed or direction of the wheel. Content is never hidden waiting for a script. Reduced motion shows the final state. Phones skip the font-width entrance because it is expensive there.

**The scroll moves things.** Each section has one movement of its own: the hero lines part, the Arabic name passes behind the planet and then fits, projects are drawn sideways, the services wheel turns over opposite rows of names, badges hang in front of the team title. On the other pages, project names open from narrow to full width, light and coloured sections open to the edges, برمجنا is written from the right, a project banner opens like a door, and long text lights up word by word (`Words`). Movement stops before the text reaches reading height, and two moving texts never cross. Do not add the same movement to a neighbouring section.

**Imagery.** The home page shows each project's banner. Project pages show a working sketch from `src/components/sketches`: small, interactive, and labelled as a sketch rather than a screenshot. Replace one with real product material when it is available.

**Avoid.** Small labels above headings, ghost words behind sections, two-tone headings, arrows on every link, numbering that is not a real sequence, and rows of identical cards.

---

## 1. Brand foundations [APPROVED]

### 1.1 Identity and positioning

- **Company name:** `BARMAGNA` — exactly eight letters, uppercase for the formal logotype.
- **Arabic name:** `برمجنا`.
- **Origin:** Egypt; internationally oriented software engineering and creative technology company.
- **Disciplines:** Frontend/backend/full-stack development, web and mobile applications, APIs and systems, AI/automation, motion and 3D, video and digital creative production.
- **Personality:** Expert, dependable, curious, deliberate, creative, technically fluent.
- **Never:** Use unrelated cyberpunk/neon motifs, generic code bracket logos, exaggerated AI-glow visuals, or stereotyped Egyptian imagery in place of the established identity.

### 1.2 Official logotype and symbol

The approved symbol is an interwoven **three-part ribbon**: sage-green upper element, ivory middle element, and warm amber lower element, with precise geometry and subtle depth. The approved horizontal lockup consists of this symbol, a thin vertical divider, and the **custom** BARMAGNA wordmark.

The wordmark is **bespoke artwork, not a typeface**. Each letter uses integrated engineering concepts:

| Letter   | Intended visual meaning  |
| -------- | ------------------------ |
| B        | Build / create           |
| First A  | Analytics / growth       |
| R        | Coding / terminal        |
| M        | Modular systems          |
| Second A | Data / storage           |
| G        | Media / process          |
| N        | Network / connectivity   |
| Final A  | Applications / platforms |

**Non-negotiable rules:**

1. Never reproduce the wordmark by typing `BARMAGNA` in a display font and calling it the logo.
2. Never redraw or simplify the ribbon mark, alter the character geometry, restyle the metallic/beveled artwork, or invent a new monogram.
3. Never stretch, rotate, recolor, crop or apply filters to approved logo files.
4. Never add a glowing stroke, a large shadow, or a gradient behind the logo that harms legibility.
5. Use the standalone symbol for small avatars/app icons; use the full horizontal lockup where there is enough width.
6. Preserve transparent backgrounds where the source provides transparency; provide clear space around the mark.
7. All current supplied imagery is **raster**. No editable vector master has been verified; never claim these files are SVG masters.

### 1.3 Actual supplied assets [APPROVED / VERIFY repository paths]

The following files have been inspected from the supplied project sources. Their **names are not guarantees of intended color mode**; select by visual contrast:

| Original filename                                             | Actual image size        | Intended use / observation                                                                                     |
| ------------------------------------------------------------- | ------------------------ | -------------------------------------------------------------------------------------------------------------- |
| `Barmagna Modular Brand Identity Board.png`                   | 1484 × 1060              | **Authoritative visual master**; includes letter construction, dark/light examples, palette and animation idea |
| `barmagna-logo-light.png`                                     | 2172 × 724, transparent  | **Ivory/light wordmark**: use on **dark/graphite** backgrounds                                                 |
| `barmagna-logo-dark.png`                                      | 2172 × 724, transparent  | **Graphite/dark wordmark**: use on **light/ivory** backgrounds                                                 |
| `BARMAGNA_Original_Symbol_Transparent_1200.png`               | 1200 × 1200, transparent | Standalone approved symbol on a transparent canvas                                                             |
| `BARMAGNA_Profile_Light_1080x1080.png`                        | 1080 × 1080              | Standalone symbol on light canvas                                                                              |
| `BARMAGNA_Profile_640x640.png`                                | **2560 × 2560**          | Dark branded profile image; **the filename and actual dimensions differ** in the supplied file                 |
| `BARMAGNA_Preview.png`                                        | 1440 × 1110              | Preview of platform profile asset variations; **not** a website hero graphic                                   |
| `favicon-16x16.png`, `favicon-32x32.png`, `favicon-48x48.png` | Sizes as named           | Small favicon sizes; inspect for readability                                                                   |
| `favicon-192x192.png`, `favicon-512x512.png`                  | Sizes as named           | App/PWA icons                                                                                                  |
| `apple-touch-icon.png`                                        | 180 × 180                | Apple touch icon                                                                                               |
| `site.webmanifest`                                            | JSON                     | Existing BARMAGNA name/icons and graphite theme                                                                |

**[VERIFY]** The Next.js repository's final asset paths may differ from these uploaded filenames. Do not write imports based on guesses. Inspect `public/`, imported sources and actual paths when installing components. A suggested destination is `public/brand/` with clearly named `logo-on-dark.png`, `logo-on-light.png`, `symbol-transparent.png`, and `icons/` aliases, **only if** asset copying/renaming is approved; the pixels themselves must not change.

**Contrast-based logo selection is important:** `logo-light` refers to **light artwork**, not necessarily a _light page theme_.

---

## 2. Visual direction [PROPOSED]

**Design concept:** **Engineered clarity** — a restrained, premium technical aesthetic based on carefully aligned grids, readable hierarchy, modular cards, quiet precision and limited warm accents.

- Use neutral space to showcase actual engineering work, not visual spectacle.
- Let the distinctive ribbon and custom wordmark carry the personality; the supporting UI should be quieter.
- A dark graphite canvas is the recommended **initial/default presentation** for marketing pages; fully support a warm ivory light theme.
- Prefer rounded rectangles with controlled radii, one-pixel borders, systematic spacing and subtle depth.
- Use sage to signal key actions, selection and connection. Use amber as a **scarce secondary accent** for meaningful emphasis or a second visual highlight.
- Avoid default blue/purple SaaS themes, full-page gradients, aggressive glow, oversized glassmorphism, too many floating particles or noisy backgrounds.
- If a grid, line motif or motion detail is used, derive its rhythm from the approved modular construction idea; it must remain subtle and must not impersonate a new brand symbol.

### 2.1 Visual hierarchy

1. The brand mark/wordmark and the page's user goal are immediately clear.
2. One obvious main action per key section.
3. Headings are typographic, not made of glowing clip-art letters.
4. Supporting cards have meaningful grouping and enough whitespace.
5. Motion supports understanding and flow, rather than distracting from content.

### 2.2 Usage balance [PROPOSED]

- Most of the UI: graphite/ivory/neutral surfaces.
- Sage: primary action in dark mode, focused/select states and select technical visual accents.
- Amber: small highlights, separators, feature markers, select data or CTA moments.
- Prefer one prominent accent color per component; avoid making every component compete for attention.

---

## 3. Color system

### 3.1 Official brand palette [APPROVED]

These values **must remain exact** in the design system:

| Token            | Color            | Hex       | Role                                    |
| ---------------- | ---------------- | --------- | --------------------------------------- |
| `brand.graphite` | Deep Graphite    | `#0F1114` | Primary dark ground / high-contrast ink |
| `brand.sage`     | Muted Sage Green | `#8FAF9A` | Primary brand accent                    |
| `brand.amber`    | Warm Amber       | `#D69234` | Secondary brand accent                  |
| `brand.ivory`    | Soft Ivory       | `#F5F2E9` | Main light ground / pale text           |
| `brand.slate`    | Slate Gray       | `#66707A` | Neutral supporting color                |

**Important distinction:** Additional muted/surface/error colors specified later are **UI support tokens derived to make interfaces usable**. They do not replace or expand the five official brand colors.

### 3.2 Accessibility observations [VERIFIED calculations]

WCAG contrast ratios for the official colors:

| Foreground / background | Ratio       | Consequence                                                                      |
| ----------------------- | ----------- | -------------------------------------------------------------------------------- |
| Ivory on graphite       | **16.89:1** | Excellent for body and headlines                                                 |
| Sage on graphite        | **7.89:1**  | Strong text contrast; also good accent                                           |
| Amber on graphite       | **7.22:1**  | Strong contrast, but use sparingly                                               |
| Sage on ivory           | **2.14:1**  | **Not suitable for normal text**                                                 |
| Amber on ivory          | **2.34:1**  | **Not suitable for normal text**                                                 |
| Slate on ivory          | **4.51:1**  | Meets AA normal text narrowly; prefer darker support ink for small critical text |
| Slate on graphite       | **3.75:1**  | **Not suitable for normal-size body text**                                       |

**Rule:** Do not place raw sage/amber text on an ivory background and assume it is readable. On ivory, use graphite text over sage/amber fills, or darker semantic text variants. A colored decorative line does not need to act as body text.

### 3.3 Semantic color decisions for shadcn/ui [PROPOSED]

**Dark theme — recommended initial website theme:**

| Semantic token         | Hex       | Usage                                         |
| ---------------------- | --------- | --------------------------------------------- |
| `background`           | `#0F1114` | Page                                          |
| `foreground`           | `#F5F2E9` | Main text                                     |
| `card` / `popover`     | `#171C1E` | Raised content surfaces                       |
| `primary`              | `#8FAF9A` | Main CTA / selected state                     |
| `primary-foreground`   | `#0F1114` | Text/icons on primary                         |
| `secondary`            | `#27312C` | Muted sage-tinted control surface             |
| `secondary-foreground` | `#F5F2E9` | Text on secondary                             |
| `muted`                | `#202729` | Low emphasis surfaces                         |
| `muted-foreground`     | `#BBC4BE` | Supporting body text                          |
| `accent`               | `#D69234` | Intentional highlighted item or alternate CTA |
| `accent-foreground`    | `#0F1114` | Text/icons on accent                          |
| `border` / `input`     | `#384341` | Outlines and control boundaries               |
| `ring`                 | `#8FAF9A` | Keyboard focus                                |
| `destructive`          | `#F17E77` | Utility error color **not** a brand accent    |

**Light theme — supported alternative:**

| Semantic token         | Hex       | Usage                                      |
| ---------------------- | --------- | ------------------------------------------ |
| `background`           | `#F5F2E9` | Page                                       |
| `foreground`           | `#0F1114` | Main text                                  |
| `card` / `popover`     | `#FFFEFA` | Quiet brighter surface                     |
| `primary`              | `#0F1114` | High-contrast main CTA                     |
| `primary-foreground`   | `#F5F2E9` | Text/icons on primary                      |
| `secondary`            | `#E3E9E0` | Muted sage-tinted surface                  |
| `secondary-foreground` | `#22312A` | Text on secondary                          |
| `muted`                | `#EAE7DE` | Low emphasis surface                       |
| `muted-foreground`     | `#505855` | Supporting body text                       |
| `accent`               | `#8FAF9A` | Highlight fill, not small text on ivory    |
| `accent-foreground`    | `#0F1114` | Text/icons on accent                       |
| `border` / `input`     | `#CDD2C9` | Outlines and control boundaries            |
| `ring`                 | `#4B6B56` | Keyboard focus                             |
| `destructive`          | `#AD382F` | Utility error color **not** a brand accent |

**[PROPOSED]** Sage is the primary dark-mode action color; graphite is the primary light-mode action color. This is intentional. A fixed primary color in both themes would compromise contrast or consistency in one of them.

**[VERIFY]** The precise shadcn preset and generated CSS must be inspected before integration. Its variable names and Tailwind conventions may vary by version; the token roles above are the source-of-truth **design decisions**, not a claim about what the linked preset already contains.

### 3.4 State rules [PROPOSED]

- Hover: change surface or brightness subtly; preserve text contrast, avoid flashy chromatic transitions.
- Active/pressed: small tone change; no major layout shift.
- Focus-visible: a clearly visible **2 px** outline or ring with offset where needed; never rely only on color.
- Disabled: muted visuals **and** semantic disabled state (`disabled`, `aria-disabled` where appropriate).
- Destructive: use a dedicated semantic error hue; do not hijack amber for critical errors.
- Success: may use a deeper sage/green **utility variant** if accessible; do not communicate status using color alone.

---

## 4. Typography [PROPOSED, not an approved logo font]

**The official logo typography is unique raster artwork.** The website requires a separate readable interface type system. The brand board shows a geometric, technically precise direction but **does not identify a licensed family or exact font name** for web UI.

### 4.1 Recommended website font stack

| Role                                | Recommended family            | Fallback / purpose                                             |
| ----------------------------------- | ----------------------------- | -------------------------------------------------------------- |
| English headings and interface      | **Geist Sans**                | `Inter`, `Arial`, system sans; precise modern engineering tone |
| English body copy                   | **Geist Sans**                | Same family for consistency and performance                    |
| Arabic website text                 | **IBM Plex Sans Arabic**      | `Noto Sans Arabic`, Arabic-capable sans fallback               |
| Code, command lines, technical tags | **Geist Mono**                | `ui-monospace`, monospace                                      |
| Brand wordmark                      | **Approved PNG artwork only** | Never replace with a text font                                 |

These fonts are **design recommendations**, pending typographic review and actual Next.js font setup. Do not claim they were extracted from the identity board. Avoid adding two or more competing display fonts by default.

### 4.2 Text sizing scale

| Role                | Desktop recommendation        | Mobile recommendation         | Notes                                       |
| ------------------- | ----------------------------- | ----------------------------- | ------------------------------------------- |
| Display / home hero | `clamp(3.25rem, 6vw, 5.5rem)` | `clamp(2.5rem, 9vw, 3.25rem)` | Weight 600–700; line-height about 1.05–1.12 |
| Page H1             | `clamp(2.5rem, 4vw, 4rem)`    | `2.25–2.75rem`                | One semantic H1 per page                    |
| H2                  | `clamp(2rem, 3vw, 3rem)`      | `1.75–2.25rem`                | Clear section hierarchy                     |
| H3                  | `1.375–1.75rem`               | `1.25–1.5rem`                 | Card/section heading                        |
| Lead paragraph      | `1.125–1.25rem`               | `1.0625–1.125rem`             | Line-height 1.55–1.65                       |
| Body                | `1rem`                        | `1rem`                        | Line-height 1.6–1.75                        |
| Small/meta          | `0.875rem`                    | `0.875rem`                    | Avoid undersized vital information          |
| Micro-label         | `0.75–0.8125rem`              | `0.75–0.8125rem`              | Only for noncritical metadata               |

- Use optical rather than arbitrary line breaks in headlines. Avoid widespread all-caps body text.
- English eyebrow labels can use uppercase and `letter-spacing: 0.12em–0.18em`; body copy should not.
- For Arabic, use correct **RTL** layout, proper Arabic glyph shaping and **no forced letter spacing**. Test mixed Arabic/English, numerals and inline code.
- Keep long-form text to roughly **60–75 characters per line**, with readable line length and generous vertical rhythm.
- Use real heading hierarchy, not visually styled `<div>` elements masquerading as headings.

---

## 5. Layout, spacing and geometry [PROPOSED]

### 5.1 Layout principles

- Mobile-first, responsive and content-driven; never depend on a single desktop screenshot size.
- Maximum content width: around **1200–1280 px** for standard sections. Long prose: about **720–800 px**.
- Horizontal gutters: **20–24 px mobile**, **32 px tablet**, **40–64 px desktop** depending on viewport.
- Section padding: roughly **64–80 px mobile**, **96–144 px desktop**; dense sections may be smaller.
- Build reusable layout primitives: `Container`, `Section`, `Stack`, `Cluster` and optionally `Grid`, rather than duplicating arbitrary spacing on every page.
- Use an **8 px rhythm** for common spacing, with 4 px for fine alignment. Recommended scale: `4, 8, 12, 16, 24, 32, 48, 64, 80, 96, 128` px.
- Design and test at approximately **375, 768, 1024, 1440 and 1920 px**. Breakpoint names must match the project's actual Tailwind configuration.

### 5.2 Corners and borders

- Suggested shared base radius: **12 px (`0.75rem`)**.
- Buttons and text inputs: ~**10–12 px**; cards: **16–20 px**; large feature panels: **20–24 px**.
- Pills/badges: fully rounded **only** when appropriate.
- Use thin 1 px borders on cards, inputs and navigation dividers. Avoid showing a heavy border around every element.
- Shadows should be restrained and often replaced by layered surface tone plus an edge highlight, especially on dark backgrounds.

### 5.3 Grids and cards

- Use 12-column or responsive CSS grids for content; cards typically transition from 1 column (mobile) to 2 or 3 (desktop) depending on content.
- Typical card padding: **24–32 px**. Avoid cards that require shrinking body text to fit.
- Use left-aligned content for most technical sections; selected hero statements may be centered where it improves comprehension.
- Modular graphics can use discreet guides or lines; they must stay behind content with adequate contrast and must not imitate the trademarked mark.

---

## 6. Components and interaction [PROPOSED]

**Implementation preference:** shadcn/ui supplies accessible composition and behavior. The BARMAGNA tokens and design specifications determine appearance. Do not import dozens of components in advance; add what the site actually needs.

### 6.1 Buttons

| Variant     | Dark theme                                | Light theme                              | Usage                                 |
| ----------- | ----------------------------------------- | ---------------------------------------- | ------------------------------------- |
| Primary     | Sage fill + graphite text                 | Graphite fill + ivory text               | One main action per immediate context |
| Secondary   | Sage-dark/charcoal fill + ivory text      | Sage-tinted pale surface + graphite text | Complementary action                  |
| Outline     | Transparent + visible border + ivory text | Transparent + graphite text              | Lower emphasis                        |
| Ghost       | Transparent; subtle hover                 | Transparent; subtle hover                | Toolbars and lightweight actions      |
| Destructive | Semantic error color                      | Semantic error color                     | Irreversible user actions only        |

- Minimum comfortable interactive target: **44 × 44 px**, especially on touch screens.
- Suggested heights: `sm` 36 px for compact desktop utility, `default` 44 px, `lg` 48–52 px.
- Text must remain clearly legible in normal, hover, focused, pressed and disabled states.
- Use motion carefully (about 150–200 ms for ordinary interactive feedback); do not make every button bounce.

### 6.2 Common component rules

- **Navigation:** Clear active state, correct theme-specific logo, responsive menu, keyboard operability and visible focus.
- **Cards:** Primary heading, concise description and a clear action only when necessary. Avoid gratuitous iconography and nested cards.
- **Inputs/forms:** Visible labels, clear required states, descriptive errors, autocomplete where useful, and no placeholder-only labels.
- **Dialogs/sheets:** Follow accessible shadcn primitives. Restore focus after close and support Escape where appropriate.
- **Badges/chips:** Semantic and minimal; avoid amber on ivory as small badge text.
- **Tabs/accordions:** Use for meaningful content grouping; do not hide information merely for visual cleanliness.
- **Toasts:** Inform users of actual outcomes; do not use a toast instead of inline form validation.
- **Icons:** Use one consistent library (for example Lucide) in consistent stroke/size. Do not make icon art compete with the brand symbol.
- **Theme switch:** If included, accessible by keyboard; avoid a flash of incorrect theme. Respect an explicit saved preference; initial dark default is a product proposal.

### 6.3 Component implementation contract

1. Prefer semantic shadcn/Tailwind tokens (`bg-background`, `text-foreground`, `bg-primary`, `text-primary-foreground`, `border-border`) over hardcoded hex values.
2. Implement visual variants centrally (component recipes / class variants), rather than writing new color rules on each page.
3. Extend shadcn components **through the local codebase**, not by modifying library internals or losing the ability to update.
4. Use consistent loading/empty/error states and support keyboard and screen-reader behavior.
5. Keep view components reusable and composed; no page should invent a competing Button/Card/Input visual language.

---

## 7. Images, illustration and iconography

### 7.1 Approved imagery [APPROVED]

- Brand symbol/logo assets must be reused _as files_, not reconstructed with CSS/SVG or generative approximations.
- Use the full logo on desktop headers and other wide lockups when it stays legible; on narrow layouts use the standalone symbol **only if** the layout makes identity clear.
- Use appropriate Next.js image handling to maintain aspect ratio and avoid layout shifts. Never use `object-fit: cover` on the full logo in a way that crops lettering.
- Keep asset scaling moderate; raster quality is limited by its actual source pixels.
- Avoid using the entire brand identity presentation board as a website hero image; it is a reference and design artifact.

### 7.2 Future visual material [PROPOSED]

- Favor actual product screenshots, engineering diagrams, motion demonstrations, interface excerpts and credible work examples.
- Use modular shapes and geometric layouts in a supporting role; gradients can be discreet sage/amber edge light, **not** an all-purpose page background.
- Do not fabricate clients, testimonials, metrics, awards, case studies or completed projects.
- Images need informative alt text; purely decorative graphics use empty alt text.
- Document the asset's rights, origin and optimization, and avoid shipping unnecessarily huge files.

---

## 8. Animation and motion [APPROVED direction + PROPOSED timings]

**Approved logo-intro concept:** construction grid → ribbon elements align → approved standalone symbol forms → subtle lighting → approved wordmark appears → complete lockup. The **final logo must be the approved artwork**, not a generated near-match.

### 8.1 Motion guidelines [PROPOSED]

| Type                 | Suggested duration         | Behavior                                                     |
| -------------------- | -------------------------- | ------------------------------------------------------------ |
| Hover/focus feedback | 120–200 ms                 | Fast, restrained color/position response                     |
| Small reveal         | 250–450 ms                 | Fade + slight translation/scale, no bounce                   |
| Menu/dialog          | 180–320 ms                 | Smooth but prompt; match interaction semantics               |
| Staggered content    | 50–100 ms between children | Only when it meaningfully improves reading order             |
| Logo-intro sequence  | **TBD**                    | Separate production specification and accessibility fallback |

- Prefer opacity and transform changes over layout-affecting motion.
- Never block access to content behind an intro animation.
- Respect `prefers-reduced-motion: reduce`; disable nonessential animation and offer a static finished-logo state.
- Avoid heavy particles, constant parallax, strobing, large 3D rotations or animation that runs continuously in every section.
- A future animation implementation will need verified editable source components or carefully controlled render assets; raster assets alone do not become editable vector animation parts.

---

## 9. Accessibility and responsive quality [REQUIRED]

- Target **WCAG 2.2 AA** for text contrast, keyboard operability, labels, focus and motion preferences.
- Normal text contrast: target at least **4.5:1**; large text may use **3:1** minimum. Interactive boundaries/focus indicators also require adequate distinguishability.
- Use semantic landmarks (`header`, `nav`, `main`, `footer`) and sensible heading order.
- All menus, dialogs, forms and interactive cards must be usable with keyboard alone.
- Respect user's text scaling, mobile zoom, reduced-motion and RTL language mode where applicable.
- No essential information conveyed solely through color, animation, hover or a decorative icon.
- Maintain usable line lengths and touch targets at narrow screens; avoid horizontal scroll from fixed widths.
- Check components in dark and light modes at every breakpoint.

---

## 10. Initial website information architecture [PROPOSED, not a final sitemap]

The design system must support a marketing site for a serious software company, but actual pages, copy and product claims require product/team confirmation.

**Likely modules:**

1. **Site header:** brand, primary navigation, contact/engagement action and responsive menu.
2. **Hero:** clear value proposition, concise supporting description, one primary and optional secondary CTA.
3. **Capabilities/services:** scoped software engineering and creative services with clear grouping.
4. **Selected work:** real projects, only when assets and project details are authorized and verified.
5. **Approach/process:** credible explanation of engineering practice and delivery.
6. **About/team:** Egyptian roots and international ambitions without fabricated scale/claims.
7. **Contact:** real verified ways to get in touch and transparent form states.
8. **Footer:** navigation, brand, social accounts, legal items once finalized.

**[TBD]** Final routes, content hierarchy, CTA labels, translations, case studies, legal pages, analytics and contact information. Do not invent these as approved details.

---

## 11. shadcn/ui preset blueprint [FOR NEXT SETUP STEP — NOT YET INSTALLED]

**The preset is the output of the design decisions, not their source.** Do not let an attractive random preset override the BARMAGNA palette.

### 11.1 Suggested configuration choices

| Choice                   | Recommendation                                         | Status                                            |
| ------------------------ | ------------------------------------------------------ | ------------------------------------------------- |
| Component system         | shadcn/ui with local source components                 | Proposed                                          |
| Foundation               | Tailwind + CSS semantic variables                      | Proposed; verify installed versions               |
| Starting neutral palette | Neutral / charcoal rather than blue or purple          | Proposed; override with exact brand hex tokens    |
| Primary accent           | Sage in dark theme, graphite in light theme            | Proposed mapping                                  |
| Secondary brand accent   | Amber, sparingly                                       | Approved color / proposed usage                   |
| Base radius              | 0.75rem                                                | Proposed                                          |
| Font                     | Geist Sans, IBM Plex Sans Arabic and Geist Mono        | Proposed, subject to font licensing/Next.js setup |
| Default theme            | Dark graphite, with fully functional ivory light theme | Proposed                                          |
| Component aesthetic      | Refined, low-noise, modest borders, restrained shadows | Proposed                                          |
| Icon system              | Single consistent stroked icon family                  | Proposed                                          |
| RTL / accessibility      | Required when Arabic is implemented                    | Required                                          |

**[VERIFY]** A shared shadcn preset URL was provided: `https://ui.shadcn.com/create?preset=bIkeymG`. The contents of that specific live preset were **not available for inspection while writing this file**. Do not assume it already matches these values. Compare its exported tokens and font/radius settings against this document before using the install command. shadcn's interface and CLI options may change; follow the current official instructions during setup.

### 11.2 Initial shadcn CSS variable targets

**This is a reference mapping, not a ready-to-paste replacement for your unknown `globals.css`.** Merge it into the **actual** version-generated CSS while preserving required Tailwind imports, `@theme` mappings and base styles. CSS custom properties may contain hex colors; if a preset emits OKLCH values, convert these colors faithfully instead of guessing.

```css
/* Light theme — proposed website UI roles */
:root {
  --background: #f5f2e9;
  --foreground: #0f1114;
  --card: #fffefa;
  --card-foreground: #0f1114;
  --popover: #fffefa;
  --popover-foreground: #0f1114;
  --primary: #0f1114;
  --primary-foreground: #f5f2e9;
  --secondary: #e3e9e0;
  --secondary-foreground: #22312a;
  --muted: #eae7de;
  --muted-foreground: #505855;
  --accent: #8faf9a;
  --accent-foreground: #0f1114;
  --destructive: #ad382f;
  --border: #cdd2c9;
  --input: #cdd2c9;
  --ring: #4b6b56;
  --radius: 0.75rem;
  --chart-1: #4b6b56;
  --chart-2: #b76b20;
  --chart-3: #66707a;
  --chart-4: #235d50;
  --chart-5: #7a4c2d;
  --sidebar: #eeeae0;
  --sidebar-foreground: #0f1114;
  --sidebar-primary: #0f1114;
  --sidebar-primary-foreground: #f5f2e9;
  --sidebar-accent: #e3e9e0;
  --sidebar-accent-foreground: #22312a;
  --sidebar-border: #cdd2c9;
  --sidebar-ring: #4b6b56;
}

/* Dark theme — proposed initial/default marketing-site presentation */
.dark {
  --background: #0f1114;
  --foreground: #f5f2e9;
  --card: #171c1e;
  --card-foreground: #f5f2e9;
  --popover: #171c1e;
  --popover-foreground: #f5f2e9;
  --primary: #8faf9a;
  --primary-foreground: #0f1114;
  --secondary: #27312c;
  --secondary-foreground: #f5f2e9;
  --muted: #202729;
  --muted-foreground: #bbc4be;
  --accent: #d69234;
  --accent-foreground: #0f1114;
  --destructive: #f17e77;
  --border: #384341;
  --input: #384341;
  --ring: #8faf9a;
  --chart-1: #8faf9a;
  --chart-2: #d69234;
  --chart-3: #93a4b0;
  --chart-4: #c0d7c6;
  --chart-5: #e7bd79;
  --sidebar: #14191a;
  --sidebar-foreground: #f5f2e9;
  --sidebar-primary: #8faf9a;
  --sidebar-primary-foreground: #0f1114;
  --sidebar-accent: #27312c;
  --sidebar-accent-foreground: #f5f2e9;
  --sidebar-border: #384341;
  --sidebar-ring: #8faf9a;
}
```

**CAUTION:** Generated component code sometimes assumes `accent` is a _subtle hover background_ rather than a strong amber brand color. **Do not blindly accept that behavior.** For hover states on menu items, use `secondary`/`muted` or a dedicated subtle hover token; reserve the strong amber accent for intentional emphasis. Adjust local component variants centrally. Any optional `--destructive-foreground` or framework-specific tokens should follow contrast requirements.

### 11.3 Brand constants separate from theme-specific component roles

Keep exact brand values available independently of the light/dark semantic mapping:

```css
:root {
  --brand-graphite: #0f1114;
  --brand-sage: #8faf9a;
  --brand-amber: #d69234;
  --brand-ivory: #f5f2e9;
  --brand-slate: #66707a;
}
```

The actual Tailwind v4 `@theme inline` block or Tailwind v3 config must map semantic tokens to utility classes **according to the installed version**. Do not paste a version-incompatible configuration just because it appears in an older tutorial.

### 11.4 Recommended integration sequence

1. **Complete the Next.js foundation** and inspect its actual `package.json`, Tailwind version, routing convention, root `globals.css` and existing `public/` assets.
2. **Place this file at the website repository root:** `DESIGN.md`.
3. Add one short instruction to the website `AGENTS.md`: **"Before making UI, theme, styling, layout or animation changes, read and follow `/DESIGN.md`; approved brand artwork takes precedence over component-library defaults."**
4. Open the shadcn preset builder and set the closest available neutral style, correct radius and CSS-variable configuration. **Avoid unrelated default colors.**
5. Compare/export the preset's light/dark values and its install command. **Do not assume the currently shared preset code matches the brand.**
6. Run the installation method shown by the current official shadcn docs **inside the Next.js repository**, not in this documentation project. Do not run `create` if it would replace a prepared Next.js project instead of initializing its components.
7. Merge the generated theme variables with the semantic mapping above. Check variable names, fonts, `@theme`, imports and generated component assumptions.
8. Install only needed components initially (e.g., button, card, navigation-related components, form fields) and extend incrementally.
9. Build a **temporary internal UI showcase** (not a new marketing page) covering buttons, cards, headings, inputs, dialogs, badges, focus states and both themes.
10. Verify color contrast, visual fit, RTL text and multiple screen sizes. Only then treat the preset as the accepted BARMAGNA UI baseline.

**[VERIFY]** The exact initialization command and flags depend on the repository and shadcn CLI version. The typical existing-project workflow uses the current shadcn CLI's `init` and then `add` commands; confirm in the current official docs instead of blindly running a preset-specific create command.

---

## 12. Next.js and coding-agent implementation rules

### 12.1 Design-to-code contract

When implementing a feature, coding agents **MUST**:

1. Read this document and the official asset references **before** building or modifying UI.
2. Inspect the real repository and current dependencies rather than assuming library versions or project structure.
3. Reuse approved logo/image files. Do not redraw them with CSS, SVG approximations, icon sets or generative tools.
4. Reuse theme tokens and existing design-system components. Do not inject ad-hoc `#3b82f6`, `#a855f7` or other arbitrary brand-substitute colors.
5. Respect actual light/dark modes, responsive breakpoints, keyboard access, semantic markup and reduced-motion preference.
6. Keep shared components in the project's established architecture; don't invent new folders that conflict with its configured aliases.
7. Prefer Server Components by default when applicable to the installed Next.js routing model; add client boundaries only when interactivity requires them.
8. Use actual content. Do not fabricate business metrics, customer logos, testimonials, certifications or project history.
9. Avoid introducing packages until a specific use case justifies them. Prefer the project's installed versions and conventions.
10. Update this specification (with a clear approved/proposed status) if a genuine design-system decision changes; never silently diverge in code.

### 12.2 Suggested component ownership [VERIFY repo structure]

This is a **conceptual** separation; do not reorganize existing code blindly:

```text
src/
  app/
    globals.css                  # Theme variables + Tailwind integration
  components/
    ui/                          # shadcn source components / primitives
    layout/                      # Header, footer, container, section
    brand/                       # BrandLogo, BrandSymbol, safe theme mapping
    sections/                    # Marketing-specific sections
  lib/
    utils.ts                     # shadcn utility if generated
public/
  brand/                          # Approved original raster assets (example)
DESIGN.md                         # This source-of-truth design specification
AGENTS.md                         # Short pointer to this file
```

**[VERIFY]** Actual project aliases and source root may differ (for example no `src/` folder). Adapt the diagram to the real repository instead of forcing a structure for its own sake.

### 12.3 Definition of done for a new UI component

- [ ] Matches brand direction and uses design tokens.
- [ ] Responsive across compact mobile, tablet and desktop.
- [ ] Works in both graphite dark and ivory light themes.
- [ ] Contrast and keyboard focus are usable.
- [ ] No approved brand image is altered or distorted.
- [ ] Uses actual component variant API; no cloned inconsistent styles.
- [ ] Includes meaningful loading, empty and error behavior if interactive.
- [ ] Reduced-motion preference is respected when animation exists.
- [ ] New dependencies are justified and compatible with the repo.
- [ ] Any intentional deviation is documented for team review.

---

## 13. Open decisions and implementation checkpoints

These are deliberately **not** asserted as company-approved decisions yet:

| Item                         | Current working recommendation                      | How to confirm                                                               |
| ---------------------------- | --------------------------------------------------- | ---------------------------------------------------------------------------- |
| UI fonts                     | Geist Sans + IBM Plex Sans Arabic + Geist Mono      | Review real headings/body in browser, licensing/loading and Arabic rendering |
| Default theme                | Dark graphite first, warm ivory optional            | Team preview of hero, navigation and full-page layouts                       |
| Radius                       | 12 px base; slightly larger cards                   | shadcn component showcase                                                    |
| Button role                  | Sage dark / graphite light                          | Visual and contrast QA                                                       |
| Component palette            | Exact official five colors plus UI utility neutrals | Check generated light/dark styles                                            |
| shadcn preset                | To be configured from this file                     | Inspect actual preset values and exported command                            |
| Hero and site routes         | Suggested sections only                             | Confirm content, strategy and scope                                          |
| Actual Next.js project paths | Unknown until repository inspection                 | Inspect uploaded website repo after setup                                    |
| Logo animation               | Direction approved; implementation unspecified      | Asset fidelity, storyboard and reduced-motion review                         |
| Official web-font selection  | Not present in the original brand board             | Team approval after comparison                                               |

### Updating this document

Use small, reviewable changes. When a proposal is approved by the team, change **[PROPOSED]** to **[APPROVED UI]** _for that decision_, record its date and rationale, and ensure the implementation reflects it. Never elevate a website recommendation into a claim about the original approved logo/brand unless the official identity source is updated by the brand owners.

---

## 14. Reference material and provenance

This document was composed from the supplied BARMAGNA project context and the following **directly inspected** uploaded files:

- `Barmagna Modular Brand Identity Board.png` — visual identity authority.
- `barmagna-logo-dark.png` and `barmagna-logo-light.png` — transparent horizontal logo versions.
- `BARMAGNA_Original_Symbol_Transparent_1200.png` — symbol-only reference.
- `BARMAGNA_Profile_Light_1080x1080.png`, `BARMAGNA_Profile_640x640.png`, `BARMAGNA_Preview.png` — profile/preview applications.
- Supplied favicon PNGs and `apple-touch-icon.png`.
- `assets_manifest.json` — exact five-color official palette and source metadata.
- `site.webmanifest` — BARMAGNA name, theme and icon references.
- `Pasted text.txt` — project/brand handover, approved decisions, exclusions and company direction.

**Not inspected:** the live contents of the shared shadcn preset page, current website repository's `package.json` and directory structure, or generated `globals.css`. Those are the immediate inputs for the **next** implementation step, not prerequisites for defining this foundational design contract.

**Guiding principle:** _The official BARMAGNA identity stays exact. The website UI stays calm, usable, consistent, and ready to grow._
