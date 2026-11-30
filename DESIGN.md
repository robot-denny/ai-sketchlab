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

<!-- impeccable:design-map -->
Name: AI Sketchlab
Colors: primary: signal-red #C23D2E; secondary: ink-bronze #7E5F3F; tertiary: slate-teal #4A6B6E; neutral: warm-stone-ink #1C1917; status: moss-success #3D7A4A; primary: signal-red-deep #A83428 (+17 more in the sidecar)
Fonts: Cormorant Garamond (display, headline, dek); Source Sans 3 (title, body, label); IBM Plex Mono (overline)
Spacing: xs 0.25rem, sm 0.5rem, md 1rem, lg 2rem, xl 4rem, 2xl 8rem, gutter 32px
Radius: none 0px
North Star: "Warm Paper, Dark Machine"
Rules:
- The One Red Rule. Signal Red is the only saturated hue in the UI.
- The Machine Stays in the Picture Rule. The Dark Constructivism range (`--dc-*`) is for imagery, mastheads, and code.
- The Two Voices Rule. Serif speaks (headlines, decks, quotes); sans and mono operate (labels, nav, metadata).
- The Italic Is the Human Rule. Light Cormorant italic is reserved for the authored voice: decks, pull quotes, emphasised words inside headings and wordmarks.
- The Ruled, Not Raised Rule. Separate things with a 1px Hairline Stone rule or a surface step, not a shadow.
Elevation:
- Focus halo: 0 0 0 4px #C23D2E
- Input focus wash: 0 0 0 2px rgba(194, 61, 46, 0.08)
- Hover lift: 0 8px 22px -12px rgba(26, 26, 30, 0.35)
Don't:
- Don't round corners or add resting drop shadows to cards, buttons, or panels.
- Don't introduce a second saturated accent alongside Signal Red.
- Don't use the Dark Constructivism range as a general UI surface on reading pages; it belongs to imagery, mastheads, and code.
- Don't set headings or decks in the sans, or UI labels in the serif.
- Don't set body-size text in Warm Bronze (#8B6B4A) on Linen; it fails AA (4.31:1).
- Don't adopt agency (Diagram) branding; the site keeps its own identity.
Do:
- Do keep corners square (0px) on every new component; circles only for true circular forms.
- Do use Signal Red (#C23D2E) for the primary action, focus, and one accent per view, and nothing decorative.
- Do set inline links in Ink Bronze (#7E5F3F), underlined at 1px with a 0.15em offset; thicken on hover.
- Do pair every hover/focus colour change with a non-colour cue (underline, weight, or ring).
- Do put metadata, eyebrows, counts and captions in IBM Plex Mono, uppercase, letter-spaced.
- Do separate regions with 1px Hairline Stone (#E0DAD4) rules and surface steps.
- (+1 more)
Full: .impeccable/design-full.md (read a section when you need its detail)
