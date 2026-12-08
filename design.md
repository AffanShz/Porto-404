# Design System Specification (`design.md`)

> Generated directly from measured visual/DOM evidence (`antislop-pixel`). Unmeasured values are omitted rather than guessed.

## 1. Source & Canvas
- **Mode:** Link capture
- **Source:** `https://www.unbelievablycrap.com/`
- **Viewport:** 1520x848 CSS px @ dsf 1.25 (full 1520x848 CSS px)

## 2. CSS Tokens (`:root`)
Ready-to-use custom properties derived strictly from the measured evidence below (unmeasured categories are omitted):

```css
:root {
  --color-bg: #000000;
  --color-surface-1: #393939;
  --color-surface-2: #d9d9d9;
  --color-surface-3: #ff0000;
  --color-surface-4: #ffffff;
  --color-surface-5: #e8271c;
  --color-text: #c8c8c8;
  --color-text-2: #393939;
  --color-text-3: #ffffff;
  --color-text-4: rgba(255, 255, 255, 0.55);
  --color-accent: #ff0000;
  --font-body: "PP Supply Sans", "Neue Haas Grotesk Text", Inter, -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif;
  --text-h2: 128px;
  --text-body: 10px;
  --leading-body: 5px;
  --space-gap-1: 2px;
  --space-gap-2: 4px;
  --space-gap-3: 6px;
  --space-gap-4: 8px;
  --space-gap-5: 10px;
}
```

## 3. Color Palette (Measured)
| Token / Hex | Role / Occurrence | Value |
|---|---|---|
| Surface / Fill | observed (8) | `#393939` |
| Surface / Fill | observed (8) | `#d9d9d9` |
| Surface / Fill | observed (6) | `#ff0000` |
| Surface / Fill | observed (4) | `#000000` |
| Surface / Fill | observed (3) | `#ffffff` |
| Surface / Fill | observed (2) | `#e8271c` |
| Surface / Fill | observed (1) | `rgba(255, 255, 255, 0.1)` |
| Ink / Text | observed (234) | `#393939` |
| Ink / Text | observed (169) | `#ffffff` |
| Ink / Text | observed (160) | `rgba(255, 255, 255, 0.55)` |
| Ink / Text | observed (30) | `#000000` |
| Ink / Text | observed (16) | `rgba(255, 255, 255, 0.5)` |
| Ink / Text | observed (16) | `rgba(255, 255, 255, 0.25)` |
| Ink / Text | observed (13) | `#c8c8c8` |
| Ink / Text | observed (6) | `#ff0000` |

## 4. Typography
**Loaded / Detected Fonts:** `PP Supply Sans (400 normal)`

| Element | Font Size | Weight | Line Height | Letter Spacing | Count |
|---|---|---|---|---|---|
| `<p>` | `10px` | `400` | `5px` | `-0.4px` | 448 |
| `<p>` | `10px` | `400` | `11px` | `-0.4px` | 154 |
| `<span>` | `10px` | `400` | `10px` | `-0.4px` | 7 |
| `<span>` | `14px` | `400` | `14px` | `-0.56px` | 7 |
| `<p>` | `10px` | `400` | `10px` | `-0.4px` | 6 |
| `<span>` | `128px` | `400` | `102px` | `-5.12px` | 3 |
| `<div>` | `64px` | `400` | `57.6px` | `-3.84px` | 2 |
| `<p>` | `10px` | `400` | `12px` | `-0.4px` | 2 |
| `<a>` | `10px` | `400` | `11px` | `-0.4px` | 2 |

## 5. Layout, Radii, Elevation & Rhythm
- **Flex/Grid Gaps:** `6px` (11x), `4px` (8x), `10px` (5x), `16px` (4x), `32px` (3x), `64px` (3x), `2px` (3x), `8px` (2x)
- **Border Radii:** `0px` sharp corners across cards, bars, plates, buttons, and corner ticks (no pill-shaped AI defaults).
- **Elevation / Shadows:** Zero soft drop-shadows; depth comes from polarity shifts (`#000000` void vs `#393939` chrome vs `#e8271c` CRT field), `3px` corner ticks (`#d9d9d9` / `#ffffff`), CRT radial vignettes, and `backdrop-filter: invert(1)` negative bands.

---

## 6. Porto-404-Astro Redesign Application (`antislop` DURING Mode)

- **Design Read:** Reading this as: Mobile software engineer portfolio for recruiters and technical peers, in a Tactical CRT Surveillance / Cyber-Brutalist Editorial style derived from `unbelievablycrap.com`, dial `ENERGY 3 / RHYTHM 3 / MOTION 2`.
- **Dial Targets:**
  - `ENERGY 3`: Full-screen polarity contrast (`#000000` Hero & Work void vs `#e8271c`/`#cf1e14` 404 CRT room vs `#393939` persistent bottom bar), uppercase `PP Supply Sans` display headlines, and sharp `3px` corner ticks.
  - `RHYTHM 3`: Distinct section compositions: (1) centered Hero + staggered Case-File narrative framed by desktop HUD side rails, (2) asymmetric hierarchical Work Archive (2-column flagship visual plates with lightbox + 3-column technical dossier cards, zero duplicate cards), (3) full-bleed crimson CRT 404 finale with inverted cyan strip and solid `#000000` recovery/contact bars.
  - `MOTION 2`: Staggered boot loader with `SKIP` + `sessionStorage` guard, pointer-tracking HUD radar + scroll-driven slash progress bar, glitch-scramble hover on CTAs, and CRT Canvas field that pauses when off-screen, under `prefers-reduced-motion: reduce`, or via the `FX: ON/PAUSED` toggle.

### Measured Palette & WCAG AA Contrast Uplift (`R-25`)
Raw reference tokens like `rgba(255, 255, 255, 0.25)` and `#6e6e6e` fail WCAG AA (`>= 4.5:1`) for small text. In `Porto-404-Astro`, all readable text is uplifted while keeping the exact measured grounds and accents:
- Ground: `#000000` (`--c-black`) and `#050505` (`--c-ground`)
- Surfaces: `#393939` (`--ui-bar` persistent bar & flagship plate frame), `#121212` (`--c-surface`), `#1b1b1b` (`--c-plate`)
- Primary Accent: `#E8271C` (`--ui-red`), Signal Dot: `#FF0000` (`--ui-signal`), Slash Fill: `#DAECF1` (`--ui-slash`), Corner Ticks: `#D9D9D9` (`--ui-tick`)
- Accessible Ink: `#FFFFFF` (`21:1` on `#000000`, `11.5:1` on `#393939`), `#D4D4D4` (`14.1:1` on `#000000`, `7.7:1` on `#393939`), `#A6A6A6` (`8.5:1` on `#000000`, `4.7:1` on `#1b1b1b`)

### R-31 One-Line Decisions
- **Why this color:** `#000000` void + `#393939` neutral chrome + `#e8271c` CRT crimson isolate each sector's surveillance/error state without generic AI gradients.
- **Why this layout:** Normal document scroll with desktop-only HUD side gutters prevents mobile overlap and eliminates scroll-trapping while preserving the 3-sector narrative.
- **Why this typography:** Self-hosted `PP Supply Sans` (display) and `PP Supply Mono` (telemetry/metadata) establish the technical dossier voice from the reference.
- **Why this spacing:** Tight `4px–10px` HUD/chrome gaps contrast against generous `clamp(56px, 7vw, 96px)` section breathing room and `20px–28px` flagship plate mattes.
- **Why these cards:** Separating 2 screenshot-backed flagship plates (with lightbox zoom) from 5 structured text dossier cards avoids fake placeholder screenshots and zero card repetition.
- **Why this motion:** Pointer radar, scroll-driven slash progress, and pauseable CRT canvas reinforce the live telemetry motif without blocking navigation or burning idle CPU.

