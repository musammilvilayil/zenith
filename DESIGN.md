---
name: Zenith Softworks
description: One drawing set. Every page is a numbered sheet, ruled in navy ink and signed off in redline.
colors:
  sheet: "#f5f7f9"
  sheet-deep: "#e9eff4"
  paper: "#ffffff"
  ink: "#0e2742"
  ink-2: "#475b70"
  hair: "#b6c4d2"
  redline: "#c73519"
  redline-ink: "#b02e15"
  print: "#123a63"
  print-deep: "#0d2d4f"
  print-ink-2: "#c6d6e6"
  print-red: "#ff8a6b"
  brand-blue: "#1160f2"
  brand-tile: "#04060b"
typography:
  display:
    fontFamily: "Saira, Saira Fallback, Arial Narrow, sans-serif"
    fontSize: "clamp(2.45rem, 1.2rem + 3.35vw, 4.25rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.028em"
  headline:
    fontFamily: "Saira, Saira Fallback, Arial Narrow, sans-serif"
    fontSize: "clamp(1.8rem, 1.25rem + 1.75vw, 2.9rem)"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.022em"
  title:
    fontFamily: "Saira, Saira Fallback, Arial Narrow, sans-serif"
    fontSize: "clamp(1.2rem, 1.06rem + 0.45vw, 1.5rem)"
    fontWeight: 700
    lineHeight: 1.18
    letterSpacing: "-0.01em"
  lede:
    fontFamily: "Atkinson Hyperlegible Next, Atkinson Fallback, system-ui, sans-serif"
    fontSize: "clamp(1.075rem, 0.98rem + 0.35vw, 1.3rem)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Atkinson Hyperlegible Next, Atkinson Fallback, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Saira, Saira Fallback, Arial Narrow, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    letterSpacing: "0.04em"
    fontFeature: "tnum"
rounded:
  none: "0px"
  balloon: "50%"
spacing:
  module: "8px"
  grid: "24px"
  gutter: "clamp(12px, 3.6vw, 56px)"
  sheet-pad: "clamp(18px, 3.2vw, 48px)"
  frame-x: "max(var(--gutter), calc((100% - 1320px) / 2))"
  section: "clamp(80px, 9vw, 136px)"
  max: "1320px"
components:
  button-primary:
    backgroundColor: "{colors.redline}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "0 24px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.redline-ink}"
  button-line:
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 24px"
    height: "52px"
  button-line-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
  button-light:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.print}"
    rounded: "{rounded.none}"
    padding: "0 24px"
    height: "52px"
  chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 18px"
    height: "44px"
  chip-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "12px 14px"
    height: "52px"
  balloon:
    textColor: "{colors.ink}"
    rounded: "{rounded.balloon}"
    size: "30px"
  title-block:
    backgroundColor: "{colors.print}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
---

# Design System: Zenith Softworks

## Overview

**Creative North Star: "The Drawing Set"**

Every Zenith project is a numbered drawing signed off in its title block before anything is built, and the site is that drawing set. Each route is one continuous sheet laid on a desk-grey ground: two 2px side rules run the full height of the page, every section is a band drawn between them, and the page closes on a blueprint title block. Each sheet carries its own drawing number (ZS-G-01, ZS-B-02...), an A–F zone ruler on the hero, dimension lines, callout balloons, schedules and a revision table. Navy line ink states facts; one redline orange marks actions, markup and sign-off; Prussian blueprint navy bands hold the client work, the closing call and the title block.

The density is a working drawing's: ruled schedules instead of cards, hairline dividers between rows and a 2px ink rule opening every list. Ornament is limited to the drafting vocabulary itself; the sheet frame is the only frame. Motion is a plotter's: lines plot in once with an exponential ease-out, never loop, and everything stays put under reduced motion.

The world explicitly refuses the dark glowing-tech agency page and the cream editorial page that preceded it.

**Key Characteristics:**
- One full-height sheet per page, framed by 2px side rules on a desk-grey ground.
- Navy ink for all text and linework; redline only for actions, markup and approval.
- Blueprint navy bands (with a white 24px grid) for work, the close and the title block.
- Square corners everywhere; the only circle is the callout balloon.
- Flat: depth comes from rules, tone and the blueprint field, never shadow.
- Saira for lettering and figures, Atkinson Hyperlegible Next for reading.

## Colors

A two-ink drafting palette on cool white, with a blueprint field as the one dark ground.

### Primary
- **Redline** (redline): the action and sign-off colour. Primary buttons, the phone action bar's estimate cell, focus outlines, link underline sweeps, active-nav rules, the "Approved in writing" stamp, dimension lines and the process chain, caret and accent colour.
- **Redline Ink** (redline-ink): the darker redline for text and hover: red text on white (tags, stamps, dimension figures), hovered links and buttons. Use this, not Redline, wherever red is text.

### Secondary
- **Blueprint Navy** (print): the band colour for work details, the closing call and the title-block footer, ruled with a white 16%-alpha 24px grid; on these bands the side rules turn navy too. **Blueprint Deep** (print-deep) sits behind blueprint image plates.
- **Print Redline** (print-red): redline's on-blueprint counterpart for hovers and focus on navy bands.
- **Print Ink 2** (print-ink-2): secondary text on blueprint bands; primary text there is pure white.

### Neutral
- **Drafting White** (sheet): the desk ground outside the sheet frame, the header and the action bar.
- **Sheet Deep** (sheet-deep): alternate section band inside the frame, and the scrollbar track.
- **Paper** (paper): the default section band, the hero sheet, RFQ form, inputs and chips.
- **Navy Ink** (ink): all headings, body text, 2px frame rules, linework and list marks.
- **Ink 2** (ink-2): ledes, labels, descriptions, breadcrumbs.
- **Hairline** (hair): 1px row dividers, zone separators, construction lines in drawings.

### Brand
- **Brand Blue** (brand-blue) and **Brand Tile** (brand-tile) belong to the pinned logo only. The glowing blue Z always sits on its own near-black tile with a 1.5px border; Brand Blue appears only inside the brand lockup.

### Named Rules
**The Colour Is Law Rule.** Navy states facts; redline marks actions and sign-off. A red element is something to press, something approved, or a measured dimension. Redline is never a plain list mark, decoration or body emphasis.

**The Logo Stays On Black Rule.** The logo is never placed on a light ground with its glow cut out; it lives on its black tile, at every size.

## Typography

**Display Font:** Saira (variable 100–900, self-hosted, metric-matched Arial fallback)
**Body Font:** Atkinson Hyperlegible Next (variable 200–800, with italic, metric-matched Arial fallback)

**Character:** Saira is the draughtsman's lettering: squared, technical, carrying every heading, label, button, figure and drawing annotation. Atkinson carries reading at full legibility for low-end phones.

### Hierarchy
- **Display** (700, clamp 2.45–4.25rem, 0.98): the home hero H1 only.
- **H1** (700, clamp 2.2–4.1rem, 1.02, -0.024em): inner sheet heroes, max 20ch.
- **Headline** (700, clamp 1.8–2.9rem, 1.06): section heads, max 24ch, balanced.
- **Title** (700, clamp 1.2–1.5rem, 1.18): schedule rows, chain stations, notes; detail plate titles run larger (clamp 1.5–2.1rem).
- **Lede** (400, clamp 1.075–1.3rem, 1.55, ink-2): max 54ch.
- **Body** (400, 1.0625rem, 1.6): articles at 1.125rem / 1.7 within 70ch; general prose 68ch.
- **Label** (Saira 600, 0.8125rem, +0.04em, tabular figures, ink-2): sheet bars, title-block cells, spec terms, drawing and sheet references. Sentence case, never uppercase.

### Named Rules
**The Lettering And Reading Rule.** Saira for anything that is lettered on a drawing (headings, labels, controls, figures); Atkinson for anything read as a sentence. Figures use tabular lining numerals.

## Layout

The page is a desk with one sheet on it. The sheet's side rules sit at the frame inset (`frame-x`: the gutter, or centred at the 1320px max), and every section and the close paint their band between those rules: Paper by default, Sheet Deep for alternates, Blueprint Navy with its grid for print bands, with an optional 2px ink top rule. Content inside a band gets the sheet padding (18–48px) on both sides. Heroes sit flush against the first band (no bottom padding), so the hero sheet and the bands read as one continuous drawing. The gutter is fluid at 12–56px, leaving a sliver of desk on phones; reading pages narrow to 1120px.

Sections breathe on a fluid 80–136px block rhythm. Everything snaps to the 8px module, and paper surfaces show the 24px grid. Two-column splits use asymmetric drafting proportions (5/7, 7/5, 4/8; hero 6.4/5.6) from 1024px, and section heads split heading-left, lede-right. Lists are schedules with fixed first columns from 900px, collapsing to stacks below. Work details sit on a 12-column grid in alternating 7/5 then 5/7 pairs from 900px.

The header is 72px (64px under 1024px); full nav appears at 1100px. Under 768px a fixed two-cell action bar (64px: WhatsApp, redline estimate) sits at the bottom; it stays held off-screen while the hero's own estimate button is visible, then slides in. Every target is at least 44px.

### Named Rules
**The One Sheet Rule.** A page is one continuous sheet: sections are bands inside the frame's two side rules, never full-bleed slabs. The desk grey only shows outside the frame.

**The Schedule Not Cards Rule.** Collections are ruled schedules: a 2px ink rule on top, 1px hairline between rows. Hovering a row dims its siblings to 50% rather than lifting the row.

## Elevation & Depth

The system is flat. There are no box-shadows; depth is conveyed by the sheet frame on the desk ground, tonal bands (Paper, Sheet Deep), the grid texture and the blueprint bands. The one inset effect is the input focus ring (`inset 0 0 0 1px` redline), which is a stroke, not elevation.

### Named Rules
**The No Lift Rule.** Surfaces never cast shadows. State is shown by fill inversion, a 2px translate on buttons and chips, or a redline rule, never by shadow.

## Shapes

Square corners throughout (0px, inputs included). Strokes come in three weights: 2px ink for the sheet frame, section openings and buttons; 1.5px for tags, chips, balloons, inputs, the revision table and the logo tile; 1px hairline for dividers. The callout balloon (a 30px circle with a numeral or detail letter) is the only round form. The approval stamp is a 2px redline box with a 1px outline offset 3px, a double-ruled stamp. Dimension lines carry 35-degree end ticks. List marks are a 12px horizontal navy rule.

## Components

### Buttons
- **Shape:** square, 2px border, 52px tall (44px small), Saira 600 at 1.0625rem.
- **Primary (Redline):** redline fill, white text; hover deepens to Redline Ink. One per view.
- **Line:** transparent with navy border; hover inverts to navy fill.
- **Light / Ghost Light:** on blueprint bands, white fill with navy text, or a 70%-white outline that fills white on hover.
- **Hover / Active / Focus:** lift 2px on hover, press 1px down on active, arrow icons slide 3px; 2px redline focus outline offset 3px (Print Redline on blueprint).

### Text Links
Saira 600 with a 1px current-colour baseline; on hover a 2px redline rule sweeps across it (0.35s ease-out) and the arrow nudges up-right. Inline prose links use a 1.5px redline underline.

### Chips and Tags
- **Chip:** 44px, 1.5px ink border on Paper; hover or pressed inverts to navy fill and lifts 2px. Used for course and city filters.
- **Tag:** small 1.5px bordered label carrying a drawing number.

### Lists and Notes
- **Ticked lists** (feature lists, list grids, article bullets): each item is marked by a 12px, 2px-thick navy rule in currentColor.
- **Notes:** a ruled list with a balloon per item only where order is real; unordered notes use the plain variant without balloons.
- **General notes strip:** a dt/dd strip of four short commitments under the process chain, ruled like a schedule (2px top, hairline rows), four across from 1100px.

### Cards / Containers
There are no cards. The container is the **sheet**: the hero's Paper sheet with an A–F zone ruler (four zones on phones), a sheet bar with the location label and drawing number, and the section bands that continue it.

### Inputs / Fields
1.5px ink border, square, 52px, Paper fill; hover turns the border Redline Ink; focus sets a redline border plus a 1px inset redline stroke. Field labels are Saira 600; optional hints sit in Ink 2. The enquiry form is an RFQ sheet with a ruled head bar.

### Navigation
Saira 500 links, 44px targets; a 2px redline rule scales in from the left on hover and stays on the active page. The header is Drafting White at 97% with a 2px ink bottom rule. Mobile: a 48px square menu button opens a full-height list of 64px Saira 600 rows; the current page is in Redline Ink.

### Scope Drawing (signature)
The home hero's tick-to-draw elevation: a four-row scope schedule of square checkboxes with balloons drives an SVG drawing in which each ticked module plots in (normalised dash 2/2, offset 2 to 0, 0.9s ease-out, 45ms stagger) with numbered callouts; focusing a row isolates its callout and fades the rest. Base linework plots once on load. Line weights: 1.5px default, 2.25 mid, 1 thin, hairline construction, redline dimensions. Beneath it a three-cell drawing block (Drawing / Studio / Scale) sits on a revision table (Rev / Item / Status) listing the ticked scope.

### Process Chain
Four stations on a redline dimension chain (GSAP, plots once on entry) with balloons; the sign-off station has a 2px redline balloon and the "Approved in writing" stamp. The general notes strip follows it.

### Detail Plates
Client work as blueprint details on a print band: a plate image treated as a print (grayscale, screen-blended over Blueprint Deep, white 24px grid overlay, 3% scale on hover), then a bar with a lettered balloon, the project title and its sheet reference, a label line carrying the category and the note that the image is an illustrative render, not to scale, and a short description in Print Ink 2.

### Title Block Footer
The sheet closes on a blueprint title block joined to the frame: an identity cell with the logo tile, link cells and a five-cell meta row (Drawing, Drawing no., Revision, Email, WhatsApp). Cells are ruled by 1px gaps showing white at 30% alpha; heads are labels in Print Ink 2, values Saira 600 tabular.

## Do's and Don'ts

### Do:
- **Do** draw every section as a band between the sheet's two side rules, with sheet padding inside.
- **Do** give every route a sheet: hero frame, zone ruler, breadcrumbs and its drawing number from the sheet register.
- **Do** keep redline for actions, approval and dimensions; set red text in Redline Ink (#b02e15).
- **Do** open every list with a 2px ink rule, divide rows with 1px hairline, and mark list items with a 12px navy rule.
- **Do** use balloons only where order or reference is real; use plain notes otherwise.
- **Do** plot lines in once with the ease-out curve and show everything static under reduced motion.
- **Do** keep the logo on its black tile.

### Don't:
- **Don't** paint full-bleed bands across the desk; the desk grey shows only outside the frame.
- **Don't** add border-radius anywhere except the balloon circle.
- **Don't** use box-shadows, glows or gradients on the sheet; the build has none.
- **Don't** use card grids for collections; use schedules or detail plates.
- **Don't** use redline as a bullet or square list mark.
- **Don't** bring back the dark glowing-tech or cream editorial looks.
- **Don't** use Brand Blue outside the logo lockup.
- **Don't** set uppercase tracked labels; labels are sentence case at +0.04em (the uppercase SOFTWORKS line belongs to the logo lockup only).
- **Don't** set a small label above a heading as a kicker; labels annotate sheet bars, cells, references and specs.
