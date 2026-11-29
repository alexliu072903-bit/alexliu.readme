---
name: Alex Liu — Field Notes
description: A precise, exploratory personal site about making useful things under uncertainty.
colors:
  field-white: "#ffffff"
  instrument-ink: "#151815"
  quiet-surface: "#f3f5f1"
  structural-line: "#d9ded7"
  moss-signal: "oklch(0.5 0.09 140)"
  historical-brown: "oklch(0.44 0.065 55)"
  secondary-ink: "#596158"
typography:
  display:
    fontFamily: "Bricolage Grotesque Variable, PingFang SC, sans-serif"
    fontSize: "clamp(2.15rem, 4vw, 3.4rem)"
    fontWeight: 520
    lineHeight: 1.2
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bricolage Grotesque Variable, PingFang SC, sans-serif"
    fontSize: "clamp(1.55rem, 2.5vw, 2rem)"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Bricolage Grotesque Variable, PingFang SC, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "Bricolage Grotesque Variable, PingFang SC, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 520
    lineHeight: 1.3
rounded:
  tight: "2px"
  control: "8px"
  surface: "12px"
spacing:
  xs: "6px"
  sm: "12px"
  md: "24px"
  lg: "48px"
  xl: "96px"
components:
  link-primary:
    textColor: "{colors.instrument-ink}"
    typography: "{typography.label}"
    padding: "8px 0"
  status-open:
    backgroundColor: "{colors.quiet-surface}"
    textColor: "{colors.instrument-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.tight}"
    padding: "6px 9px"
---

# Design System: Alex Liu — Field Notes

## Overview

**Creative North Star: "The Calibrated Frontier"**

The site should feel like an instrument for navigating an open field: the space is expansive, but the marks are exact. White is used as a literal field rather than a warm lifestyle surface. Ink gives the reading order; moss green marks available work and links; a restrained brown identifies historical work.

The design is calm without becoming an editorial template. Its distinctiveness comes from clear reading hierarchy, factual status, and real project artifacts rather than ornamental typography or decorative technology. The visual system should communicate judgment through evidence.

**Key Characteristics:**

- direct, single-column reading paths;
- readable density instead of empty or theatrical whitespace;
- flat, honest surfaces with no decorative glass;
- real product and repository captures rather than illustrative mockups;
- motion that resolves uncertainty into a stable state.

## Colors

The palette is neutral and literal, interrupted by two infrequent signals.

### Primary

- **Moss Signal** (`oklch(0.5 0.09 140)`): verified paths, active states, and open-source links. It must occupy less than 10% of a page.

### Secondary

- **Historical Brown** (`oklch(0.44 0.065 55)`): historical project status. It is never a generic CTA color.

### Neutral

- **Field White** (`#ffffff`): the primary canvas.
- **Instrument Ink** (`#151815`): headings and body text.
- **Quiet Surface** (`#f3f5f1`): diagrams, code specimens, and secondary regions.
- **Structural Line** (`#d9ded7`): rules and coordinate guides.
- **Secondary Ink** (`#596158`): metadata and secondary copy, only where contrast remains sufficient.

**The Two-Signal Rule.** Green identifies available work; brown identifies historical work. Neither color is decoration. Small status text uses the darker implemented tokens to preserve contrast on white.

## Typography

**Display Font:** Bricolage Grotesque Variable with PingFang SC fallback
**Body Font:** Bricolage Grotesque Variable with PingFang SC fallback

**Character:** One variable family creates continuity while controlled width, size, and weight changes separate observation from conclusion. Chinese text remains native and highly readable rather than being forced into an imported editorial voice.

### Hierarchy

- **Display** (550, `clamp(2.15rem, 4vw, 3.4rem)`, `1.2`): project and route titles. The homepage name is a compact `2.2rem`, followed immediately by the work.
- **Headline** (550, `clamp(1.55rem, 2.5vw, 2rem)`, `1.2`): section titles and major transitions.
- **Title** (520, `1.25rem`, `1.25`): specimen and journal headings.
- **Body** (400, `1rem`, `1.75`): prose capped at `68ch`.
- **Label** (520, `0.8125rem`, normal case): status, date, source visibility, and short controls.

**The Native-Language Rule.** Do not use uppercase, tracking, or monospace as a costume for technical credibility. Labels should read like language, not interface chrome.

## Elevation

The system is flat by default. Hierarchy comes from image scale, alignment, spacing, and occasional tonal surfaces. Shadows are not part of the default vocabulary.

**The Evidence Stays Flat Rule.** Product specimens, code, and project facts must never be placed inside floating glass cards.

## Components

### Buttons and links

- **Shape:** text-first with a precise underline or an 8px control radius when a filled control is required.
- **Primary:** ink text on white; filled signal colors are reserved for semantic states.
- **Hover / Focus:** the structural line resolves into ink or moss; focus uses a visible 2px outline.

### Chips

- **Style:** compact status labels with a 2px radius, quiet surface, and no pill silhouette.
- **State:** vocabulary is factual: `Public product`, `Private source`, `Open source`, `Historical`, `Experimental`.

### Cards / Containers

- **Corner Style:** mostly square; 12px only for product specimens that reproduce an interface surface.
- **Background:** white or quiet surface.
- **Shadow Strategy:** none at rest.
- **Border:** use one structural rule or tonal contrast, never border plus wide shadow.
- **Internal Padding:** varies with content; repeated identical card dimensions are prohibited.

### Navigation

Navigation is a quiet coordinate system. The active destination gains an ink rule and `aria-current="page"`. Mobile navigation wraps beneath the name without a drawer. A visible language control and the supplied CV downloads remain in the shared header.

### Project evidence

Every project detail keeps one current, verifiable visual: the real product interface or its public repository. The Projects index may lead with a mechanism illustration when the workflow is otherwise hard to understand, but the illustration must be labeled as explanatory, must not invent product state, and must never replace the real evidence on the detail page. All images carry specific alt text.

## Do's and Don'ts

### Do:

- **Do** let project status and source visibility remain visible near the title.
- **Do** use mechanism illustrations to explain a documented workflow, then preserve the real screenshot or repository as evidence on the detail page.
- **Do** keep primary reading content in one clear column, with short summaries before detail.
- **Do** vary the density and specimen treatment for each project.
- **Do** keep prose between 45–68ch and preserve generous paragraph rhythm.
- **Do** use motion to show branching, correction, continuity, or resolution.

### Don't:

- **Don't** produce a generic AI enthusiast portfolio or a "future of AI" narrative.
- **Don't** use startup-bro confidence, exaggerated founder narratives, or technical overclaiming.
- **Don't** use cyberpunk, neon, glassmorphism, purple gradients, or particle fields.
- **Don't** default to a beige editorial template with a display serif, tiny monospace labels, and ruled three-column grids.
- **Don't** repeat identical project cards, expose internal concept words as navigation, or turn project journals into feature-list case studies.
- **Don't** publish company work, private source, internal screenshots, or unverified status.
- **Don't** present a generated mechanism illustration as a product screenshot or proof that a feature exists.


## Page composition

- **Home:** a compact name, role, direction, and current role lead directly to AirJelly. The current public website demo is explicitly labeled as example data and links to its source; the detail page keeps its historical website capture with its original date. Resume.AI follows with its product evidence. Cairn Context and the remaining three open-source tools use editorial covers without caption labels. Two existing writing illustrations lead to the full Writing index.
- **Projects:** two product artifacts at large scale, then four open-source projects. Cairn Context is a horizontal featured entry, followed by three editorial cover entries for Telegram Mini App Fastbuild, Obsidian AI Starter, and Obsidian Git Sync. Covers have descriptive alt text and no caption labels; repository screenshots and mechanism illustrations remain separate on detail pages. Status and source visibility sit with every title.
- **Project detail:** return link, title and factual metadata, three-row brief, actual screenshot or repository link, optional figures and reactions, labeled mechanism explanation, expandable README and notes, then next and return links.
- **Writing:** retain the approved featured story and three-column paper-illustration index. Article title areas retain their existing personal photos; body prose stays at roughly 66ch with wider mechanism illustrations.
- **About:** contact and portrait, experience, education, awards, skills, and other factual CV information. The existing everyday photo gallery follows the CV.
- **404:** bilingual recovery copy with direct Home and Projects links.

The site uses a 78rem outer shell and a 60–68ch reading column. On narrow screens the order becomes a single reading path; navigation, titles, and status rows wrap. Under reduced motion, transitions and smooth scrolling are disabled.
