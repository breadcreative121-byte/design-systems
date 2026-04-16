# JBIQ Design System

## 1. Visual Theme & Atmosphere

JBIQ is a voice-first AI assistant for the Indian market, built on Jio's services infrastructure. The visual language is calm, intelligent, and approachable — a white-dominant surface palette keeps chrome invisible while a deep purple primary (`#6d17ce`) anchors all action and intent. The app feels spacious and considered rather than dense, with generous vertical rhythm in the chat surface and clear surface layering for complex feature hubs.

Three semantic colour scales — **Primary** (purple), **Secondary** (green-teal), and **Sparkle** (blue) — each carry their own dedicated icon colour ramp. Icon colours are not derived from the main scale stops; they are independently specified values optimised for legibility at small sizes on their respective surface backgrounds.

Typography is set in **JioType**, a variable font (100–900). Black weight (900) for display and headlines gives the type a compressed, confident quality. Medium weight (500) for body keeps readability high at small sizes in varied lighting conditions. All headline sizes carry -3% letter-spacing.

Geometry is rounded and approachable. Pill shapes (`999px`) dominate interactive elements — buttons, chips, the chat input. Cards use `12px` radius. The voice orb is a 4-petal animated form rendered via CDN video assets, never CSS.

**Key Characteristics:**
- Deep purple primary on a white-and-ghost-grey surface palette
- JioType variable font — Black for headlines, Medium for body
- Pill (`999px`) and soft-round (`12px`) geometry; no sharp corners on interactive elements
- Three semantic scales (Primary, Secondary, Sparkle), each with a dedicated icon colour ramp
- JDS SVG icons exclusively — 1,281+ icons, never emoji or third-party libraries
- Skeleton shimmer for all loading states — never spinners
- Light mode default; no gradients on any UI surface

---

## 2. Color Palette & Roles

### Primary — Purple (Action)

**Scale**
- **Primary 20** `#f6f3ff` — Tinted backgrounds, subtle highlights
- **Primary 30** `#ede7ff` — Ghost-icon surface, icon container backgrounds
- **Primary 40** `#e4dbff` — Hover, lighter active tones
- **Primary 50** `#6d17ce` — **Default primary** — CTAs, send button, active states, focus rings
- **Primary 60** `#310064` — Pressed states, deep accents
- **Primary 70** `#13002d` — Near-black, maximum depth

**Icon colours**
- **icon-primary-light** `#9c65fe` — Icon on light primary-tinted surfaces
- **icon-primary-default** `#6d17ce` — Default icon on white / surface-default
- **icon-primary-dark** `#3f007f` — Icon on mid-dark primary surfaces
- **icon-primary-darkest** `#22004a` — Icon on bold / dark primary surfaces

---

### Secondary — Green-Teal (Value)

**Scale**
- **Secondary 20** `#ddfef2` — Background tint
- **Secondary 30** `#c0fae6` — Ghost surface, soft highlights
- **Secondary 40** `#a6f4db` — Hover, lighter tones
- **Secondary 50** `#00ad8b` — **Default secondary** — value signals, success moments
- **Secondary 60** `#014c3b` — Text on light secondary backgrounds
- **Secondary 70** `#05100c` — Deep accent, near-black

**Icon colours**
- **icon-secondary-light** `#028c70` — Icon on light secondary-tinted surfaces
- **icon-secondary-default** `#028c70` — Default icon in secondary contexts
- **icon-secondary-dark** `#015947` — Icon on mid-dark secondary surfaces
- **icon-secondary-darkest** `#072019` — Icon on bold / dark secondary surfaces

---

### Sparkle — Blue (AI / Contextual)

**Scale**
- **Sparkle 20** `#ecf7ff` — AI reply bubble background tint
- **Sparkle 30** `#d8effe` — Ghost surface for AI elements
- **Sparkle 40** `#c4e7ff` — Hover, lighter AI tones
- **Sparkle 50** `#0078ad` — **Default sparkle** — AI badges, contextual indicators
- **Sparkle 60** `#004566` — Text on light sparkle surfaces
- **Sparkle 70** `#000f1a` — Deep accent, near-black

**Icon colours**
- **icon-sparkle-light** `#3596cc` — Icon on light sparkle-tinted surfaces
- **icon-sparkle-default** `#0078ad` — Default icon in AI / sparkle contexts
- **icon-sparkle-dark** `#004566` — Icon on mid-dark sparkle surfaces
- **icon-sparkle-on-bold** `#002a40` — Icon on bold sparkle surfaces
- **icon-sparkle-darkest** `#013752` — Icon on darkest sparkle surfaces

---

### Neutral

**Scale**
- **White** `#ffffff` — Primary screen background
- **Neutral 20** `#f5f5f5` — Subtle background separation (`surface-minimal`)
- **Neutral 30** `#eeeeef` — Input fields, ghost buttons (`surface-ghost`)
- **Neutral 40** `#e3e3e4` — Dividers, separators (`surface-moderate`)
- **Neutral 70** `#3c4047` — Mid-dark, secondary text on dark surfaces
- **Neutral 100** `#0c0d10` — Near-black; body text, icons, high-contrast elements

**Icon colours** *(mirrors Primary icon ramp)*
- **icon-neutral-light** `#9c65fe` — Icon on light neutral surfaces with primary tint
- **icon-neutral-default** `#6d17ce` — Default icon on neutral / white surfaces
- **icon-neutral-dark** `#3f007f` — Icon on mid-dark neutral surfaces
- **icon-neutral-darkest** `#22004a` — Icon on dark neutral or bold surfaces

---

### Semantic
- **Error** `#fa2f40`
- **Warning** `#f06d0f`
- **Success** `#25ab21`

### Surface & Background
- **Surface Default** `#ffffff` — Primary screen and card background
- **Surface Ghost** `#eeeeef` — Input fields, ghost buttons, secondary surfaces
- **Surface Ghost Icon** `#ede7ff` — Icon container backgrounds (primary-30 tint)
- **Surface Bold** `#6d17ce` — High-contrast dark purple sections
- **Surface Minimal** `#f5f5f5` — Subtle background separation
- **Surface Moderate** `#e3e3e4` — Dividers, separators

### Text
- **Text High** `#0c0d10` — Primary body text and headings
- **Text Low** `rgba(12,13,16,0.65)` — Secondary, supporting text
- **Text Disabled** `rgba(12,13,16,0.38)` — Placeholder, inactive labels
- **Text on Bold** `#ffffff` — Text on `surface-bold` or `primary-50`

### Stroke
- **Stroke Subtle** `rgba(12,13,16,0.12)` — Borders, dividers
- **Stroke Minimal** `rgba(12,13,16,0.08)` — Hairline separators

---

## 3. Typography Rules

### Font Family
- **Primary**: `JioType` (variable, 100–900), also `JioTypeVar`
- **Code**: `JetBrains Mono` at 13px
- **CDN woff2**: `https://raw.githubusercontent.com/sunit1986/JioBharatIQ_Server/main/assets/fonts/woff2/JioTypeVarW05-Regular.woff2`
- Never use: Inter, Arial, Helvetica, Roboto, system-ui

### Type Scale

| Token | Size | Weight | Line Height | Letter Spacing | Usage |
|---|---|---|---|---|---|
| `display-l` | 52px | Black | — | -3% | Hero headlines |
| `display-m` | 44px | Black | — | -3% | Section hero text |
| `display-s` | 36px | Black | — | -3% | Large feature titles |
| `headline-l` | 32px | Black/Bold | — | -3% | Screen titles |
| `headline-m` | 28px | Black/Bold | — | -3% | Section headings |
| `headline-s` | 24px | Black/Bold | — | -3% | Card headings |
| `headline-xs` | 22px | Black/Bold | — | — | Sub-section titles |
| `headline-2xs` | 20px | Black/Bold | — | — | List headings |
| `headline-3xs` | 18px | Black/Bold | — | — | Compact headings |
| `title-l` | 20px | Bold | — | — | Widget headers |
| `title-m` | 18px | Bold | — | — | Card titles |
| `title-s` | 16px | Bold | — | — | Compact card titles |
| `title-2xs` | 14px | Bold | — | — | Tight list titles |
| `body-2xl` | 20px | Medium | 1.5 | -0.5% | Lead / intro body |
| `body-l` | 16px | Medium | 1.5 | -0.5% | Standard body copy |
| `body-m` | 15px | Medium | 1.5 | — | Default body, chat bubbles |
| `body-s` | 14px | Medium | 1.5 | — | Secondary body, descriptions |
| `body-xs` | 13px | Medium | 1.4 | — | Dense body, metadata |
| `body-2xs` | 12px | Medium | — | +0.5% | Timestamps, small labels |
| `label-l` | 14px | Bold | — | — | Chip labels, tags |
| `label-s` | 12px | Bold | — | — | Badges |
| `button` | 14px | Bold | — | — | All button text |
| `overline` | 10px | Bold | — | +0.5% | UPPERCASE section signpost labels |

### Principles
- Black weight (900) for all `display-*` and `headline-*` — strong, anchored hierarchy
- Medium (500) as the body base — more legible than Regular on mobile at varied sizes
- -3% letter-spacing on all display/headline; always negative or neutral on body; +0.5% on micro labels only
- Never approximate font sizes with ad-hoc px values — always use a named token

---

## 4. Component Stylings

### Buttons

**Primary Pill**
- Background: `primary-50` (`#6d17ce`) · Text: `#ffffff` · Font: `button` (14px Bold)
- Radius: `shape-pill` (999px) · Disabled: opacity 0.38
- Icon (if present): `icon-primary-darkest` (`#22004a`) — icon on bold purple surface

**Secondary Pill**
- Background: `surface-ghost` (`#eeeeef`) · Text: `text-high` (`#0c0d10`)
- Radius: `shape-pill` (999px)
- Icon (if present): `icon-neutral-default` (`#6d17ce`)

**Ghost Pill**
- Background: transparent · Border: `stroke-subtle` · Text: `primary-50` (`#6d17ce`)
- Radius: `shape-pill` (999px)

**Icon Button (Circle)**
- Background: `surface-ghost` (`#eeeeef`) · Icon: `icon-neutral-default` (`#6d17ce`)
- Background (ghost-icon variant): `surface-ghost-icon` (`#ede7ff`) · Icon: `icon-primary-default` (`#6d17ce`)
- Radius: 50% · Size: 40×40px standard
- Active state icon: `icon-primary-dark` (`#3f007f`)

### Chips & Tabs

**Chip (default)**: `surface-ghost` bg · `text-high` label at `label-l` · `shape-pill` radius · 8px vertical / 16px horizontal padding · Icon: `icon-neutral-default` (`#6d17ce`)

**Chip (active)**: `primary-50` (`#6d17ce`) bg · `text-on-bold` (`#ffffff`) label · Icon: `icon-primary-darkest` (`#22004a`)

### Cards
- Background: `surface-default` (`#ffffff`)
- Radius: `shape-md` (12px) standard · `shape-sm` (8px) compact/image
- Border: `stroke-subtle` or none
- Icon on card: `icon-neutral-default` (`#6d17ce`)
- Loading: skeleton shimmer only

### Chat Input

Figma source: node `20031:7452` (full states), `20567:52971` (default)

| State | Visual |
|---|---|
| Default | `surface-ghost` pill, mic icon (`icon-neutral-default` `#6d17ce`) right, `+` attach left |
| Focused | `primary-50` (`#6d17ce`) outline ring |
| Typing | Send arrow in `#6d17ce` springs in, mic hides |
| Attach open | `+` rotates to `×`, chips appear |
| Voice | Mic pulses `primary-50`, waveform animates |

Pill radius: `shape-4xl` (23px). Never build a custom chat input.

### Voice Mode & JBIQ Orb
- Orb: 4-petal animated form, 66×66px
- Always rendered as `<video autoplay loop muted playsinline>` using CDN MP4 from `get_assets('states')`
- CDN paths: `assets/states/Light/` (light mode), `assets/states/Dark/` (dark mode)
- States: `idle`, `listening`, `thinking`, `speaking`
- Stop pill: `primary-50` (`#6d17ce`) · Icon on pill: `icon-primary-darkest` (`#22004a`)
- **Never** build the orb with CSS, coloured divs, or gradients

---

## 5. Layout Principles

### Spacing Scale

| Token | Value | Common Use |
|---|---|---|
| `4xs` | 2px | Hairline gaps |
| `3xs` | 4px | Micro padding |
| `2xs` | 6px | Tight inner padding |
| `xs` | 8px | Default inner gap |
| `s` | 12px | Component internal spacing |
| `base` | 14px | Base text spacing |
| `m` | 16px | **Screen horizontal margins** |
| `l` | 20px | Component gap |
| `xl` | 24px | Section gap |
| `2xl` | 32px | Large section spacing |
| `3xl` | 40px | Section breathing room |
| `4xl` | 48px | Hero spacing |
| `huge` | 64px | Major section breaks |
| `massive` | 80px | Page-level separation |

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `shape-xs` | 4px | Tags, indicators |
| `shape-sm` | 8px | Images, compact cards |
| `shape-md` | 12px | **Standard card** |
| `shape-lg` | 16px | Large cards, sheets |
| `shape-xl` | 24px | Bottom sheets |
| `shape-4xl` | 23px | Chat input pill |
| `shape-pill` | 999px | Buttons, chips, all pill geometry |

### Grid & Container
- Reference frame: 360px width
- Horizontal margins: `m` (16px) on all screens
- Safe area insets respected everywhere, especially the input bar

---

## 6. Depth & Elevation

| Level | Treatment | Use |
|---|---|---|
| Flat (0) | No shadow, `surface-default` | Base screens |
| Surface (1) | `surface-ghost` on `surface-default` | Input areas, secondary cards |
| Elevated (2) | Low-opacity drop shadow | Floating cards, tooltips |
| Overlay (3) | `surface-default` + `overlay-tint` (0.4) backdrop | Bottom sheets, dialogs |
| Bold (4) | `surface-bold` (`#6d17ce`) | High-contrast feature moments |

### Opacity Tokens

| Token | Value | Use |
|---|---|---|
| `disabled` | 0.38 | All disabled states |
| `text-low` | 0.65 | Secondary text |
| `overlay-tint` | 0.40 | Scrim behind modals |
| `overlay-blur` | 0.80 | Frosted glass overlays |

---

## 7. Do's and Don'ts

### Do
- Use `JioType` exclusively
- Use JDS SVG icons — always resolve path via `find_icon`
- Apply the correct icon colour token for the surface context (light / default / dark / darkest)
- Use `shape-pill` (999px) for all buttons and chips
- Use skeleton shimmer for every loading state
- Run `validate_prototype` before any dev handoff

### Don't
- Don't use the main scale stops (e.g. `primary-60`) as icon colours — use the dedicated icon tokens
- Don't use a single global `icon-medium` value — icon colour depends on surface context
- Don't use gradients on any UI surface
- Don't build the voice orb with CSS or coloured divs
- Don't build a custom chat input
- Don't use spinners
- Don't use old values: primary `#3535f3`, secondary `#f7ab20`, sparkle `#1eccb0`, black `#141414`

---

## 8. Responsive Behavior

### Breakpoints

| Name | Width | Key Changes |
|---|---|---|
| Mobile (reference) | 360px | Base design target |
| Mobile Large | 390–430px | Minor layout adjustments |
| Tablet | 600–768px | 2-column grids for Hub/cards |
| Desktop (web) | 960px+ | Expanded containers, sidebar nav |

### Touch Targets
- Minimum tap target: 44×44px
- Icon buttons: 40×40px component, 44px tap area
- Bottom tab bar: full-width, 56px height minimum

---

## 9. Agent Prompt Guide

### Quick Color Reference
```
Primary:               #6d17ce  (primary-50)
Secondary:             #00ad8b  (secondary-50)
Sparkle / AI:          #0078ad  (sparkle-50)
Error:                 #fa2f40
Surface default:       #ffffff
Surface ghost:         #eeeeef
Surface ghost-icon:    #ede7ff  (primary-30)
Surface bold:          #6d17ce
Text high:             #0c0d10
Text low:              rgba(12,13,16,0.65)
Text placeholder:      rgba(12,13,16,0.38)

Icon on white/neutral:      #6d17ce  (icon-neutral-default)
Icon on ghost-icon surface: #6d17ce  (icon-primary-default)
Icon on bold/dark surface:  #22004a  (icon-primary-darkest)
Icon highlighted (light bg):#9c65fe  (icon-neutral-light)

Icon in secondary context:  #028c70  (icon-secondary-default)
Icon on secondary dark:     #072019  (icon-secondary-darkest)

Icon in AI/sparkle context: #0078ad  (icon-sparkle-default)
Icon on sparkle dark:       #013752  (icon-sparkle-darkest)
```

### Example Component Prompts

**Primary CTA with icon:**
`"Pill button (999px), background #6d17ce, white text 14px JioType Bold. Icon: #22004a (on bold surface). Disabled at 0.38 opacity."`

**Icon button on white surface:**
`"Circle button 40px, background #eeeeef (surface-ghost). JDS SVG icon at #6d17ce (icon-neutral-default)."`

**Icon button on primary-tinted surface:**
`"Circle button 40px, background #ede7ff (surface-ghost-icon). JDS SVG icon at #6d17ce (icon-primary-default). Active state icon: #3f007f (icon-primary-dark)."`

**AI / sparkle badge with icon:**
`"Badge: #0078ad background, white text 12px JioType Bold, 999px radius. Icon: #3596cc (icon-sparkle-light) when shown on dark sparkle surface; #0078ad (icon-sparkle-default) on white."`

**Chat input — default:**
`"Pill container 23px radius, background #eeeeef. Left: + circle button (surface-ghost, icon #6d17ce). Right: mic circle button, icon #6d17ce (default), active icon #3f007f. Placeholder rgba(12,13,16,0.38). JioType 14px Medium."`

### Pre-flight Checklist
1. `resolve_token(category)` before writing any value
2. `find_icon(query)` → use returned `svg_path` — no other icon sources
3. `lookup_component(name)` before implementing any component
4. Match icon colour to surface context — use the dedicated icon token, not scale stops
5. `validate_prototype` — zero errors before handoff
