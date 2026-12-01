---
name: justdarian
description: Freelance web design and development, priced like a quote you assemble.
colors:
  ink: "#231f20"
  ink-2: "#2d2829"
  ink-3: "#3a3435"
  pink: "#f7b5cd"
  pink-deep: "#f29cbd"
  pink-soft: "#fbd6e3"
  paper: "#fff4f8"
  white: "#ffffff"
  whatsapp-green: "#25d366"
typography:
  display:
    fontFamily: "Stack Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 6.6vw, 5.3rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  display-closing:
    fontFamily: "Stack Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3rem, 9vw, 7.5rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Stack Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 5.5vw, 4.5rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Stack Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  body-lead:
    fontFamily: "Stack Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Stack Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Stack Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.43
  figure:
    fontFamily: "Stack Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.025em"
    fontFeature: "tnum"
rounded:
  focus: "6px"
  inset: "12px"
  option: "16px"
  ticket: "18px"
  pill: "999px"
spacing:
  gutter: "20px"
  gutter-md: "40px"
  section: "80px"
  section-md: "112px"
  container: "1280px"
components:
  button-pink:
    backgroundColor: "{colors.pink}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.95rem 1.6rem"
  button-pink-hover:
    backgroundColor: "{colors.pink-deep}"
    textColor: "{colors.ink}"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.pink}"
    rounded: "{rounded.pill}"
    padding: "0.95rem 1.6rem"
  button-ghost:
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "0.95rem 1.6rem"
  button-ghost-hover:
    textColor: "{colors.pink}"
  button-ghost-ink:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.95rem 1.6rem"
  chip-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.pink}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
  plan-option:
    backgroundColor: "{colors.ink-2}"
    textColor: "{colors.white}"
    rounded: "{rounded.option}"
    padding: "16px 20px"
  plan-option-hover:
    backgroundColor: "{colors.ink-3}"
  plan-option-selected:
    backgroundColor: "{colors.pink}"
    textColor: "{colors.ink}"
  ticket:
    backgroundColor: "{colors.pink-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.ticket}"
    padding: "32px"
  icon-button:
    backgroundColor: "{colors.ink-2}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    size: "44px"
  icon-button-hover:
    backgroundColor: "{colors.pink}"
    textColor: "{colors.ink}"
---

# Design System: justdarian

## Overview

**Creative North Star: "The Printed Quote"**

The site behaves like a counter where a price gets printed for you, not a brochure you leaf through. Near-black ink is the ground; whole fields of brand pink break it into chapters; and one recurring object, a paper ticket with a perforated cut, notched edges and tabular figures, carries every number that matters (plan, price, delivery, payment split). Choosing a plan reprints that ticket.

Density is low and confident: one heavy headline per section, a short lead, then one structural device (a ruled grid, a numbered rail, a ticket). Type does the shouting; color does the zoning. Depth comes from tone steps inside the ink family and soft, colored glows under actions, never from glass or gradients. A memoji avatar of Darian (wave, laptop, heart, call poses) is the only illustration, and it sits next to the content as the person you are talking to.

**Key Characteristics:**
- Dark ink ground with full-bleed pink section fields; color changes the chapter, not ornaments within it.
- Stack Sans at weight 800 with tight negative tracking for every headline.
- The ticket: pink-soft paper, 18px corners, side notches masked out at the dashed perforation, tabular figures.
- Pill-shaped actions; WhatsApp is always the primary action.
- Motion is one easing (expo out) used for reveal, button lift and the ticket print.

## Colors

A two-color brand pair, extended only by tone steps of itself plus WhatsApp green as a functional signal.

### Primary
- **Counter Ink** (ink): page ground, text on pink, and the ink button. The brand dark; `primary` in the theme aliases it.
- **Receipt Pink** (pink): whole section fields (services, closing CTA), primary buttons, selected plan option, step discs, check badges, focus ring and text selection on dark. The brand pink; `secondary` in the theme aliases it.

### Secondary
- **Pressed Pink** (pink-deep): hover state of the pink button only.
- **Ticket Paper** (pink-soft): the ticket surface, and the testimonials band when it renders. Softer than Receipt Pink so the ticket reads as paper against a pink field.

### Tertiary
- **WhatsApp Green** (whatsapp-green): the floating WhatsApp button and the availability dot. Functional signal, never decoration.

### Neutral
- **Ink Raised** (ink-2): unselected plan options, the included-facts strip, the "why me" band, footer icon buttons.
- **Ink Lifted** (ink-3): plan option hover, FAQ toggle disc, scrollbar thumb.
- **White** (white): body text on ink. Secondary text uses white at 70% (leads), 55-65% (meta) and 45-50% (fine print); hairlines use white at 10-15%.
- **Blush Paper** (paper): defined in the theme but not used by the landing; available as a light ground if a future surface needs one.

### Named Rules
**The Two Inks Rule.** Every surface is either ink-family or pink-family. On ink, text is white and accents are pink; on pink, text and accents are ink. Sections on pink carry the `on-pink` scope so selection and focus invert to ink.

**The Whole Field Rule.** Pink appears as entire sections, filled controls or the ticket, not as thin decorative strokes or gradients. No gradients anywhere.

## Typography

**Display Font:** Stack Sans (self-hosted woff2: 400, 500-600, 700-900; fallback ui-sans-serif, system-ui)
**Body Font:** Stack Sans (same family)

**Character:** A single grotesque at two extremes: 800 weight and -0.035em tracking at 0.98 line-height for headlines, regular weight with relaxed leading for reading. The contrast is all weight and size, never a second family.

### Hierarchy
- **Display** (800, clamp(2.4rem, 6.6vw, 5.3rem), 0.98): hero H1 only. The rotating word sits in pink inside it.
- **Display Closing** (800, clamp(3rem, 9vw, 7.5rem), 0.98): the closing CTA question; the largest type on the page.
- **Headline** (800, clamp(2.4rem, 5.5vw, 4.5rem), 0.98): every section H2. May end with a pink phrase on ink.
- **Title** (800, 1.5rem to 1.875rem at md, -0.025em): service names, step names, ticket plan title, "why me" items (pink on ink).
- **Body Lead** (400, 1.125rem to 1.25rem, 1.625): the paragraph beside each headline; max-width about 36rem.
- **Body** (400, 1rem, 1.625): answers, descriptions; max-width about 42rem.
- **Label** (700, 0.875rem): plan group names, chips, nav (500 weight).
- **Figure** (800, up to 3rem, tabular nums): ticket prices and quote numbers.

### Named Rules
**The Tabular Money Rule.** Every price, payment split, step number and quote number uses tabular figures. Money is always written "desde ARS 390.000" style, never a bare number.

**The One Weight Shout Rule.** Headlines are 800 weight with negative tracking and balanced wrapping; there is no italic, no outline text and no second display face.

## Layout

A 1280px container with 20px side gutters (40px from md). Sections stack with 80px vertical padding (112px from md). Inside, a 12-column grid splits 7/5 (headline and content left, supporting object right) or 5/7 (sticky headline left, list right on FAQ and "why me"); below lg everything stacks in one column, and the hero avatar moves above the copy. Section headers align headline and lead on a shared baseline row (`items-end`) rather than centering. Lists use rules instead of cards: services sit in a 2-column grid divided by 2px ink lines, "why me" and FAQ by 10-15% white hairlines. The quote builder pins its ticket (`sticky`, top 96px) beside the plan options on desktop and scrolls the ticket into view on mobile after a choice.

## Elevation & Depth

Mostly flat, layered by tone: ink, ink-2, ink-3 step up as surfaces rise. Shadows are soft, long and negative-spread, and appear in two jobs only: a colored glow under filled buttons (pink glow under pink, dark under ink) that grows on hover lift, and a deep drop shadow under objects that float over others (the hero ticket stub, the floating WhatsApp button). The scrolled header uses a 92% ink fill with a 10px backdrop blur as the one translucent surface.

### Shadow Vocabulary
- **Pink Glow** (`box-shadow: 0 10px 30px -12px rgb(247 181 205 / 0.55)`; hover `0 16px 36px -14px rgb(247 181 205 / 0.7)`): under the pink button.
- **Ink Drop** (`box-shadow: 0 12px 30px -14px rgb(35 31 32 / 0.6)`): under the ink button on pink fields.
- **Float** (`box-shadow: 0 24px 50px -20px rgb(0 0 0 / 0.7)`): the overlapping hero ticket stub.
- **Fab** (`box-shadow: 0 12px 30px -8px rgb(0 0 0 / 0.5)`): the floating WhatsApp button.

### Named Rules
**The Glow Follows Fill Rule.** A filled button's shadow takes the color of its fill. Only objects floating over other content (hero ticket stub, floating WhatsApp) get a dark drop. No hard offset shadows, no gray card shadows on resting content.

## Shapes

Two silhouettes: the pill and the ticket. Every action, chip, icon button, step disc and avatar backdrop is fully round (999px). Containers that hold choices or data use soft rounded rectangles (16px plan options, 12px inset panels). The ticket is an 18px rounded rectangle with two semicircular notches (11px radius) cut out of its sides by a CSS mask, positioned at the dashed perforation line (a 2px rule of 5px ink dashes at 28% opacity). Perforation reappears as the dashed pink rail connecting process steps. Focus rings are 2px with a 3px offset and 6px corners.

## Components

### Buttons
Tactile pills that lift on hover and press on click.
- **Shape:** full pill (999px), 0.95rem by 1.6rem padding, 700 weight, icon gap 0.6rem; hero and section CTAs step up to 1.125rem text.
- **Pink (primary on ink):** Receipt Pink fill, ink text, Pink Glow. Hover: Pressed Pink, lifts 2px, glow grows.
- **Ink (primary on pink/ticket):** ink fill, pink text, Ink Drop. Hover: pure black, lifts 2px.
- **Ghost / Ghost Ink (secondary):** transparent with a 1.5px inset ring (white 22% on ink, ink 35% on pink). Hover: ring goes solid pink (or solid ink) and text follows.
- **Active:** translate 1px down and scale 0.98. Transforms use the expo-out easing over 0.35s.
- **Text links:** 1.5px underline at 0.25em offset; underline turns pink on hover.

### Chips
- **Deliverable chip:** ink pill on pink field, pink 700-weight text, 8px by 16px.
- **Badge:** small pink-at-15% pill with pink text ("Más elegido") inside a plan option; inverts to ink when its option is selected.

### Cards / Containers
There are no generic cards. Content sits in ruled lists; the only boxed objects are plan options and the ticket.
- **Plan option:** ink-2 rounded rectangle (16px), 16px by 20px padding, name over a tabular price, custom radio at the right. Hover: ink-3. Selected: whole option turns Receipt Pink with ink text; the radio fills.
- **Ticket inset:** 12px rounded panel of white at 45% inside the ticket for the 2x2 delivery and payment grid.

### Inputs / Fields
- **Plan radios:** native radio visually hidden; a 24px ring (2px white 25%) with an inner dot that scales in on selection. Keyboard focus outlines the whole option in pink.

### Navigation
- **Header:** fixed, transparent over the hero; past 24px of scroll it becomes 92% ink with 10px blur and a 6% white hairline. Desktop links are 0.875rem 500 weight at white 75%, pink on hover, with a compact pink WhatsApp pill at the right.
- **Mobile:** two-bar toggle that crosses into an X; the menu drops open with a grid-rows transition into large 1.5rem bold links divided by hairlines. Escape closes it.
- **Floating WhatsApp:** 56px green disc bottom-right; hidden while the hero, the ticket or the closing CTA is on screen.

### The Ticket (signature)
The quote itself. Pink-soft paper, ink text, plan title, description, inset data grid, check list, dashed perforation with side notches, a large tabular price, a full-width ink WhatsApp button that pre-writes the message for that plan, and a footer line "justdarian · Presupuesto N.º 00X". Plan selection is CSS only: `:has(:checked)` on the builder shows the matching ticket, which plays a 0.7s "print" animation (clip-path revealing from the top while sliding 14px down). The hero carries a small tilted stub (-6deg, straightens on hover) of the cheapest plan overlapping the avatar disc.

### Process Rail
Numbered pink discs (48px, ink tabular numerals) joined by a dashed pink rail at 40% opacity: vertical on mobile, horizontal from md.

### FAQ
Native details/summary rows between hairlines, bold question, ink-3 disc with a pink plus that rotates 45deg when open; the answer height animates through grid-rows 0fr to 1fr.

## Do's and Don'ts

### Do:
- **Do** keep every surface in the ink family or the pink family, and invert text and focus with the `on-pink` scope on pink fields.
- **Do** set headlines in Stack Sans 800 at -0.035em and 0.98 line-height, sized with the display or headline clamps.
- **Do** put prices, durations and payment splits on the ticket, in tabular figures, written as "desde ARS".
- **Do** make WhatsApp the primary action in every section that has one; email is the ghost secondary.
- **Do** use pills for every action and chip, and the expo-out easing `cubic-bezier(0.16, 1, 0.3, 1)` for movement.
- **Do** use the memoji poses (wave, laptop, heart, call) as the only illustration.
- **Do** honor reduced motion: reveals render visible, the rotator stops, transitions collapse.

### Don't:
- **Don't** use gradients, glass panels (the scrolled header is the only blur), or confetti and seasonal decoration.
- **Don't** wrap content in generic shadowed cards or icon-card grids; use ruled lists, the plan option or the ticket.
- **Don't** use hard offset shadows or gray drop shadows on resting content; button shadows glow in the color of their fill.
- **Don't** introduce a second typeface or a system display face for headlines.
- **Don't** use WhatsApp green outside the floating WhatsApp button and the availability dot.
