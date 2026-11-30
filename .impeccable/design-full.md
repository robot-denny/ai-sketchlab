---
name: AI Sketchlab
description: Warm paper for the human prose, dark machine for the imagery; the tone lives where they meet.
colors:
  signal-red: "#C23D2E"
  signal-red-deep: "#A83428"
  signal-red-blush: "#E8ADA7"
  ink-bronze: "#7E5F3F"
  ink-bronze-deep: "#5F4731"
  warm-bronze: "#8B6B4A"
  slate-teal: "#4A6B6E"
  warm-stone-ink: "#1C1917"
  muted-stone: "#57534E"
  soft-stone: "#78716C"
  cream-paper: "#FFFCF9"
  linen: "#F5F0EB"
  oat-well: "#EDE8E3"
  hairline-stone: "#E0DAD4"
  rule-stone: "#C4BCB4"
  machine-anthracite: "#1A1A1E"
  machine-charcoal: "#252530"
  machine-rule: "#3A3A42"
  machine-obsidian: "#101014"
  bone-on-dark: "#F0EDE8"
  ash-on-dark: "#A8A29E"
  moss-success: "#3D7A4A"
  ochre-warning: "#B8860B"
typography:
  display:
    fontFamily: "Cormorant Garamond, Georgia, Times New Roman, serif"
    fontSize: "clamp(2.5rem, calc(1.8rem + 2.5vw), 4rem)"
    fontWeight: 400
    lineHeight: 1.03
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Cormorant Garamond, Georgia, Times New Roman, serif"
    fontSize: "clamp(1.75rem, 1.4rem + 1.5vw, 2.25rem)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  dek:
    fontFamily: "Cormorant Garamond, Georgia, Times New Roman, serif"
    fontSize: "clamp(1.1rem, calc(1rem + .4vw), 1.375rem)"
    fontWeight: 300
    lineHeight: 1.4
  title:
    fontFamily: "Source Sans 3, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem)"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "0.02em"
  body:
    fontFamily: "Source Sans 3, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Source Sans 3, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.04em"
  overline:
    fontFamily: "IBM Plex Mono, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.16em"
rounded:
  none: "0px"
spacing:
  xs: "0.25rem"
  sm: "0.5rem"
  md: "1rem"
  lg: "2rem"
  xl: "4rem"
  2xl: "8rem"
  gutter: "32px"
components:
  button-primary:
    backgroundColor: "{colors.signal-red}"
    textColor: "{colors.bone-on-dark}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.75em 1.5em"
  button-primary-hover:
    backgroundColor: "{colors.signal-red-deep}"
    textColor: "{colors.bone-on-dark}"
  button-ink:
    backgroundColor: "{colors.warm-stone-ink}"
    textColor: "{colors.cream-paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "10px 20px"
  button-ink-hover:
    backgroundColor: "{colors.signal-red}"
  chip-filter:
    backgroundColor: "{colors.cream-paper}"
    textColor: "{colors.warm-stone-ink}"
    rounded: "{rounded.none}"
    padding: "5px 12px"
  chip-filter-on:
    backgroundColor: "{colors.warm-stone-ink}"
    textColor: "{colors.cream-paper}"
  input-text:
    backgroundColor: "{colors.cream-paper}"
    textColor: "{colors.warm-stone-ink}"
    rounded: "{rounded.none}"
    padding: "0.625rem 0.875rem"
  card-article:
    backgroundColor: "{colors.cream-paper}"
    textColor: "{colors.warm-stone-ink}"
    rounded: "{rounded.none}"
  page-head:
    backgroundColor: "{colors.cream-paper}"
    textColor: "{colors.warm-stone-ink}"
    padding: "72px 32px 56px"
  masthead-dark:
    backgroundColor: "{colors.machine-anthracite}"
    textColor: "{colors.bone-on-dark}"
---

# Design System: AI Sketchlab

## Overview

**Creative North Star: "Warm Paper, Dark Machine"**

Two materials share every page. The first is **warm paper**: cream and linen surfaces, warm-stone ink, a humanist serif for headlines and decks, and a soft sans for running prose. It is the human hand, the author writing for a reader. The second is the **dark machine**: near-black Dark Constructivism imagery behind the mastheads, hard geometric planes, mono-type eyebrows and colophons, square corners, hairline rules. It is the system that helps write, illustrate, and ship the site.

The tone is **warm, technical, uncanny**, and it forms at the seam between the two rather than inside either. The paper is never slick and the machine is never cosy; one signal-red stroke runs between them as the only loud colour, shared by the annotator's pen on the page and the force line in the imagery. The site is a specimen of AI-assisted publishing, so the design lets both hands show instead of blending them into a neutral middle.

Density is editorial: generous vertical rhythm, a 780px reading column for prose, a 1160px frame for listings. Nothing is rounded, nothing floats on a shadow; structure comes from type, rules, and the light/dark split.

**Key Characteristics:**
- Warm-stone light surfaces for reading; near-black only for imagery, mastheads, and code.
- Cormorant Garamond display (often italic for decks and emphasis) against Source Sans 3 body and IBM Plex Mono labels.
- Square corners everywhere (radius 0); hairline 1px rules instead of shadows.
- A single signal red for action, focus, and the accent rule; bronze for inline links.
- Uppercase, letter-spaced sans for UI labels; mono, wider-spaced, for metadata.

## Colors

A warm-stone paper palette with a cool, compressed dark range for the machine layer, joined by one signal red.

### Primary
- **Signal Red** (#C23D2E): the one loud colour. Primary buttons, focus rings, the 48px accent rule under page heads, the pull-quote bar, active carousel ticks, and the single wedge in imagery placeholders. Also serves as the error colour.
- **Signal Red Deep** (#A83428): hover/pressed state of anything Signal Red.
- **Signal Red Blush** (#E8ADA7): light tint for red on dark grounds; the 8% red wash (`rgba(194, 61, 46, 0.08)`) backs subtle focus halos.

### Secondary
- **Ink Bronze** (#7E5F3F): inline link colour in prose, darkened from Warm Bronze so it clears WCAG AA on all three paper surfaces (5.71 / 5.16 / 4.80:1). Hover deepens to **Ink Bronze Deep** (#5F4731).
- **Warm Bronze** (#8B6B4A): decorative/large-scale bronze (carousel arrows on narrow screens, ornaments). Not for body-size text on Linen; it fails AA there.

### Tertiary
- **Slate Teal** (#4A6B6E): quiet cool counterweight and the info status colour. Used sparingly.

### Neutral
- **Cream Paper** (#FFFCF9): page background and the default surface for components.
- **Linen** (#F5F0EB): cards, alternating sections, stochastic-pattern page heads.
- **Oat Well** (#EDE8E3): subtle wells and the empty thumbnail background.
- **Hairline Stone** (#E0DAD4): 1px dividers under heads, around pagers, between footer rows.
- **Rule Stone** (#C4BCB4): stronger borders: inputs, filter chips, secondary buttons.
- **Warm Stone Ink** (#1C1917): primary text and the "inked" inverse button.
- **Muted Stone** (#57534E): secondary text, decks, captions, metadata.
- **Soft Stone** (#78716C): tertiary text, placeholders, colophon.
- **Machine Anthracite** (#1A1A1E), **Machine Charcoal** (#252530), **Machine Obsidian** (#101014), **Machine Rule** (#3A3A42): the dark machine range: mastheads, on-dark sections, generated imagery, code, and the imageless-card placeholder.
- **Bone** (#F0EDE8) and **Ash** (#A8A29E): primary and secondary text on dark.

Status colours: **Moss** (#3D7A4A) success, **Ochre** (#B8860B) warning, Signal Red error, Slate Teal info.

### Named Rules
**The One Red Rule.** Signal Red is the only saturated hue in the UI. It marks action, focus, and emphasis, and nothing else competes with it. A second loud accent breaks the system.

**The Machine Stays in the Picture Rule.** The Dark Constructivism range (`--dc-*`) is for imagery, mastheads, and code. It is never used as a general UI surface on reading pages.

## Typography

**Display Font:** Cormorant Garamond (with Georgia, Times New Roman)
**Body Font:** Source Sans 3 (with system sans)
**Label/Mono Font:** IBM Plex Mono (with SFMono-Regular, Menlo)

**Character:** A literary, high-contrast serif carries the human voice; its light italic is the site's signature for decks and emphasised words. Source Sans 3 keeps prose and UI clear and neutral, and Plex Mono is the machine's handwriting: eyebrows, counts, figure captions, colophons.

Root size is **18px**; every rem below resolves against it.

### Hierarchy
- **Display** (Cormorant 400, clamp(2.5rem → 4rem), line-height 1.03, -0.02em): page-head and article H1s, capped at ~18–22ch. Article heads run larger (to 4.25rem).
- **Headline** (Cormorant 400, H1 clamp(2rem → 3rem) / H2 clamp(1.75rem → 2.25rem), line-height 1.1): in-body section headings, card titles (1.375–1.5rem), archive year markers.
- **Dek** (Cormorant 300 italic, clamp(1.1rem → 1.375rem), line-height 1.4, Muted Stone): standfirsts under display heads, max 38–48ch. Pull quotes use the same voice at 1.75rem.
- **Title** (Source Sans 600 uppercase, clamp(1.25rem → 1.5rem), +0.02em): H3. H4–H6 stay sans 600, sentence case, stepping 1.25rem → 1rem.
- **Body** (Source Sans 400, 18px, line-height 1.6): prose in a 780px column. Lead paragraphs go to 1.25rem weight 300.
- **Label** (Source Sans 600 uppercase, 0.875rem, +0.03–0.04em): buttons, main nav, footer nav, footer column heads (11px, +0.1em).
- **Overline / Meta** (Plex Mono, 10–12px, +0.08–0.16em, uppercase): page-head eyebrows, filter labels and counts, pager, figure captions, colophon.

### Named Rules
**The Two Voices Rule.** Serif speaks (headlines, decks, quotes); sans and mono operate (labels, nav, metadata). A serif label or a sans headline crosses the voices and flattens the juxtaposition.

**The Italic Is the Human Rule.** Light Cormorant italic is reserved for the authored voice: decks, pull quotes, emphasised words inside headings and wordmarks. Don't use it for UI.

## Layout

Two frames: a **1160px** outer frame (`.wrap`, listings, page heads, footer) and a **780px** reading column (`.wrap-narrow`, article bodies, forms). Side gutters are 32px, dropping to 20–22px below 820px. The 18px-based spacing scale steps xs 0.25rem → 2xl 8rem; section rhythm runs on large steps (page heads 72/56px, archive pages 56/96px, footer 56/40px).

Listings use a three-column grid with generous gutters (48px row, 40px column), collapsing to one column below 820px. Content and documentation pages pair a sticky section-nav rail with the block body. The main breakpoint is **820px**; 760px and 640px handle finer type and image adjustments.

Page bodies are editor-assembled blocks (Block List and Block Grid), so every component must hold at arbitrary lengths and orderings.

## Elevation & Depth

The system is **flat**. Depth comes from the light/dark material split and tonal layering (Cream → Linen → Oat), with 1px hairlines marking structure. Shadows appear only as functional signals, never as resting elevation.

### Shadow Vocabulary
- **Focus halo** (`box-shadow: 0 0 0 4px #C23D2E` with a 2px cream outline): the two-layer focus ring on red buttons.
- **Input focus wash** (`box-shadow: 0 0 0 2px rgba(194, 61, 46, 0.08)`): soft red glow under a focused field's red border.
- **Hover lift** (`box-shadow: 0 8px 22px -12px rgba(26, 26, 30, 0.35)`): feature cards (`.exp-card`) on hover/focus-within only, paired with a 2px rise and a Rule Stone border over 250ms. Flat at rest.

### Named Rules
**The Ruled, Not Raised Rule.** Separate things with a 1px Hairline Stone rule or a surface step, not a shadow. If a component seems to need elevation, give it a rule or a darker ground.

## Shapes

**Crisp and architectural.** Every corner is square (radius 0): buttons, inputs, cards, thumbnails, chips, pager cells. Bootstrap's radii are zeroed throughout. The only curves are true circles (avatars, round indicator dots). Form language is planar: hard-stop gradients, angled planes, and thin force lines in the imagery placeholders; 1px rules and a 3px Signal Red bar for accents. Image thumbnails crop to 4:3.

## Components

Crisp and architectural: square planes, hairline rules, and letter-spaced labels. The typography does the work that radius and shadow would do elsewhere.

### Buttons
- **Shape:** square (0px).
- **Primary:** Signal Red ground, Bone text, uppercase Source Sans 600 at 0.875rem with +0.04–0.05em tracking, padding 0.75em 1.5em.
- **Hover / Focus:** ground deepens to Signal Red Deep over 150ms; pressed nudges down 1px. Focus is a two-layer ring (2px cream outline, 4px red halo) so it reads on both red and cream.
- **Ink (inverse):** Warm Stone Ink ground, Cream text; hover turns Signal Red. Used for empty-state and secondary actions.
- **Outline / Link:** transparent with a 1px Rule Stone border.

### Chips (filters)
- **Style:** Cream ground, 1px Rule Stone border, 13px sans, padding 5px 12px, square.
- **State:** selected inverts to Warm Stone Ink ground with Cream text. Labels and counts beside them are Plex Mono uppercase.

### Cards / Containers
- **Corner Style:** square.
- **Background:** none or Cream Paper; Linen for wells.
- **Shadow Strategy:** none at rest (see Elevation).
- **Feature cards:** Cream ground, 1px Hairline Stone border, 2rem padding; on hover they rise 2px and pick up the hover-lift shadow.
- **Article card structure:** 4:3 thumbnail, then Plex Mono meta, Cormorant title (1.375rem), sans excerpt (0.875rem). The whole card is clickable through the title link. Imageless cards get a deterministic Dark Constructivism placeholder: a dark plane, a graphite force line, one red wedge.

### Inputs / Fields
- **Style:** Cream ground, 1px Rule Stone border, square, padding 0.625rem 0.875rem, 1rem sans.
- **Focus:** border turns Signal Red with a 2px red wash; no default outline.
- **Error:** border Signal Red. Placeholder in Soft Stone.

### Navigation
- **Main nav:** uppercase Source Sans 600 at 0.875rem, +0.03em. The compact sticky head uses 14px sans links with a transparent 1px baseline that turns Signal Red on hover/focus (an underline cue, not colour alone); the current page is weight 600 with a Warm Stone Ink underline.
- **Wordmark:** Cormorant 500 with an italic 400 part.
- **Footer:** Cream, top hairline, three columns; mono uppercase colophon at 10px.

### Page Head (signature)
Text-led header for every secondary page: Plex Mono eyebrow (11px, +0.16em), Cormorant display H1 with an optional light-italic phrase, italic dek, then a 48px × 1px Signal Red rule. Optional scatter or stochastic pattern backgrounds are chosen per page in the CMS. Articles use the image-led dark masthead instead.

### Pull Quote (signature)
Cormorant 300 italic at 1.75rem, with a 3px Signal Red left bar and 1.5rem inset, held to 75% width.

## Do's and Don'ts

### Do:
- **Do** keep corners square (0px) on every new component; circles only for true circular forms.
- **Do** use Signal Red (#C23D2E) for the primary action, focus, and one accent per view, and nothing decorative.
- **Do** set inline links in Ink Bronze (#7E5F3F), underlined at 1px with a 0.15em offset; thicken on hover.
- **Do** pair every hover/focus colour change with a non-colour cue (underline, weight, or ring).
- **Do** put metadata, eyebrows, counts and captions in IBM Plex Mono, uppercase, letter-spaced.
- **Do** separate regions with 1px Hairline Stone (#E0DAD4) rules and surface steps.
- **Do** build on the CSS custom properties in `typography.css` and `tokens-extras.css` rather than raw hex.

### Don't:
- **Don't** round corners or add resting drop shadows to cards, buttons, or panels.
- **Don't** introduce a second saturated accent alongside Signal Red.
- **Don't** use the Dark Constructivism range as a general UI surface on reading pages; it belongs to imagery, mastheads, and code.
- **Don't** set headings or decks in the sans, or UI labels in the serif.
- **Don't** set body-size text in Warm Bronze (#8B6B4A) on Linen; it fails AA (4.31:1). Use Ink Bronze.
- **Don't** adopt agency (Diagram) branding; the site keeps its own identity.
