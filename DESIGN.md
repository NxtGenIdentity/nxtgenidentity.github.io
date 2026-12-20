# NxtGen Identity Solutions: design system

A bright, illustrated style for an identity governance consultancy. Warm cream pages, flat drawings with dark ink outlines, and motion that shows identity work happening: access requested, reviewed, provisioned. The animation techniques are modelled on linx.security; the look, illustrations and copy are our own.

## Rules

1. Every illustration shows something about identity governance (keys, doors, badges, connectors, reviews).
2. One action color: blue `#1052af` for buttons and links. The bright colors are for illustrations and tints, never for text.
3. Mock-ups that look like product screens carry an "Illustrative example" caption.
4. Everything works without JavaScript and with reduced motion.

## Color

| Token | Value | Role |
|---|---|---|
| `--cream` | `#fff8ec` | Page background |
| `--cream-2` | `#fdf0d9` | Alternate sections |
| `--white` | `#ffffff` | Cards, focused fields |
| `--ink` | `#17203a` | Text, outlines, hard shadows, footer |
| `--ink-muted` | `#4f5770` | Secondary text |
| `--line` | `#eadfca` | Dividers, quiet borders |
| `--blue` / `--blue-hover` | `#1052af` / `#0d4593` | Primary buttons, links, governance hub |
| `--sun` / `--sun-soft` | `#ffc23d` / `#fff0c7` | Pill labels, selected tab, illustration |
| `--coral` / `--coral-soft` | `#ff6f4f` / `#ffe1d8` | Illustration, "Revoke" status |
| `--sky` / `--sky-soft` | `#5aa9f5` / `#dcedff` | Illustration, progress |
| `--mint` / `--mint-soft` | `#2fbf9b` / `#d6f5ec` | Illustration, "Approved" and "Live" status |
| `--plum` / `--plum-soft` | `#8b6cf6` / `#ebe5ff` | Illustration, used sparingly |

Status pills use the soft tint as background with a dark shade of the same hue for text.

## Typography

Plus Jakarta Sans, 400–800, self-hosted from `fonts/` (one variable Latin file, SIL OFL licence alongside), so pages make no third-party requests.

| Style | Size / line height | Weight |
|---|---|---|
| Display (h1) | clamp(2.375rem, 4.6vw, 3.75rem) / 1.04, -0.035em | 800 |
| H2 | clamp(2rem, 4vw, 3rem) / 1.1, -0.03em | 800 |
| H3 | 20px / 1.3 | 700 |
| Lead | 19px / 1.6 | 400 |
| Body | 16px / 1.6 | 400 |
| Label | 14px | 700, blue |
| Meta, caption | 13–14px / 1.5 | 500–600 |

The hero marks one word with a hand-drawn coral underline that draws itself in.

## Spacing and layout

- Content width 75rem. Side padding 7.5rem, 3rem below 75rem, 1.25rem on phones.
- Sections 6.5rem top and bottom (4.5rem on phones). Section heads sit 3.5rem above their content.
- Card gaps 1.25–1.75rem.

## Shape and depth

- Radius: cards 22–24px, small cards 16px, fields 12px, buttons and tabs pill-shaped.
- Outlines: 1.5px ink on cards and controls, 2–2.5px ink in illustrations.
- Depth: hard offset shadow `0 4px 0 var(--ink)` (6px on large panels). On hover, cards rise 6px and the shadow grows to 10px.

## Components

- **Buttons**: primary blue pill and ghost white pill, both with ink outline and hard shadow. Hover lifts 2px with an overshoot; press scales to 0.96.
- **Pill label**: yellow, ink outline, above the hero and contact headings.
- **Identity cards**: tinted illustration area, then title and text.
- **Access review demo**: review list, donut progress, tally, confirmation toast.
- **Service tabs**: accessible tablist (arrow keys, Home, End); each panel has copy and an animated mock-up.
- **Timeline**: one colored bar per phase; the ongoing phase is striped.
- **Stat tiles**: tinted cards with large count-up numbers.
- **Call-to-action band**: yellow rounded panel with ink outline and hard shadow, heading and one primary button, two floating keys.
- **FAQ**: native `details` accordions in white cards; the plus icon turns into a cross when open.
- **Form**: cream fields with ink outline; focus shows a yellow ring.
- **Footer**: ink background, yellow column headings.

## Motion

| Token | Value | Use |
|---|---|---|
| `--expo` | `cubic-bezier(.16, 1, .3, 1)` | Reveals, card lifts, demo state changes |
| `--overshoot` | `cubic-bezier(.2, 1.8, .4, 1)` | Buttons, tabs, status pops, toast |
| `--spring` | critically damped `linear()` | Mobile menu, press feedback |

- **Hero scene**: seven identities (people, service accounts, bots, keys) orbit the governance hub on dashed rings; pulses travel out along connectors to applications; application chips tick green in turn; the hub ring pulses; light rays turn once a minute. Two floating cards: an access request switching between Pending and Approved, and a certification campaign filling its bar.
- **Ambient**: clouds drift across in 70–95s; keys, a padlock and a shield bob every 6–8s.
- **Identity cards**: the badge swings and the person blinks; terminal lines type and the gear turns; the robot's antenna glows and its eyes look around.
- **Access review demo**: starts when 35% visible. Rows are decided one by one (Keep or Revoke), the donut and tally update, then the toast confirms revocations were sent. Loops while in view, stops when scrolled away.
- **Service tabs**: switching replays the panel's mock-up: roadmap bars grow, connectors go from Connecting… to Live, code types line by line, health rings fill.
- **Scroll**: sections fade and rise 28px, staggered 90ms; timeline bars grow from the left; stats count up.
- **Ticker**: capability list scrolls at 45s per loop, pauses on hover, edges fade.
- **Closing band**: a row of doors; one swings open on a 7s loop while keys float above.
- **Depth**: floating decorations drift at different speeds as the page scrolls (at most 48px), using the `translate` property so it stacks with their float animation.
- **Tilt**: identity, platform and principle cards lean up to 4° toward the pointer, on mouse and trackpad only.
- **Pause control**: a small button fixed at the bottom left pauses every looping animation (CSS, SVG and the demo) and is remembered between visits. It meets WCAG 2.2.2. Entrance animations still play once.
- **Reduced motion**: CSS animations off, SVG animations paused, the demo shows its finished state, content appears in place; the pause button is hidden.

## Imagery

- Illustrations are inline SVG in this style: flat palette fills, ink outlines, round joins.
- No stock photos. Team photos only when they are real.
- Partner logos only with partner status and permission; until then, platform names in text.

## Content still needed

Domain email address, partner status and certifications, two or three anonymised case studies, team names with photos and LinkedIn profiles, office location, privacy policy.
