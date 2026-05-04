# Design Brief — ManStyle

## Direction

ManStyle — premium men's fashion e-commerce platform with monochromatic luxury aesthetic inspired by Zara and H&M.

## Tone

Brutalist minimalism with refined warmth: black & white dominates, gold accents used sparingly for high-conversion moments. Typography-first, zero decoration.

## Differentiation

Bold typographic hierarchy with sharp angles (zero-radius buttons) and intentional surface elevation on secondary surfaces, creating premium discipline.

## Color Palette

| Token      | OKLCH         | Role                           |
|------------|---------------|--------------------------------|
| background | 0.12 0 0      | Pure black (dark mode primary) |
| foreground | 0.92 0.01 60  | Near-white text on dark        |
| card       | 0.16 0 0      | Lifted secondary surfaces      |
| primary    | 0.68 0.14 70  | Gold/champagne accent          |
| accent     | 0.68 0.14 70  | CTA, highlights, badges        |
| muted      | 0.22 0 0      | Tertiary backgrounds           |
| border     | 0.28 0 0      | Subtle dividers on dark mode   |

## Typography

- Display: Space Grotesk — hero headings, product titles, category labels
- Body: General Sans — product descriptions, labels, navigation
- Scale: Hero `text-5xl md:text-7xl font-bold tracking-tight`, Section `text-3xl font-bold`, Label `text-xs font-semibold uppercase`, Body `text-base`

## Elevation & Depth

Minimal shadow hierarchy: cards use subtle `shadow-card (0 2px 8px)`, interactive elements use `shadow-elevated (0 4px 12px)`. No glow or neon.

## Structural Zones

| Zone    | Background | Border         | Notes                              |
|---------|------------|----------------|---------------------------------|
| Header  | card       | border-b       | Sticky, product nav dropdown     |
| Content | background | —              | Main product grid and sections  |
| Footer  | card       | border-t       | Links, newsletter, social        |

## Spacing & Rhythm

Section gaps: `gap-12 md:gap-16`. Content grouping: `p-6 md:p-8`. Micro-spacing: `gap-2` between labels and inputs. Dense header, airy content sections.

## Component Patterns

- Buttons: `rounded-none` (sharp corners), `bg-accent text-accent-foreground` for CTAs, `border border-border` for secondaries
- Cards: `rounded-none`, `bg-card text-card-foreground`, `shadow-card`
- Badges: `rounded-none`, `bg-primary text-primary-foreground`, `text-xs font-semibold`

## Motion

- Entrance: Fade in `duration-150` on product cards during lazy load
- Hover: `duration-150` opacity/shadow lift on interactive elements
- Decorative: None — clarity prioritized over animation

## Constraints

- No gradients, full-page backgrounds, or decorative blur
- Stick to 3–5 colors (black, white, gold, greys, destructive red)
- Typography-driven hierarchy; avoid color alone to convey importance
- Accessibility: WCAG AA+ on all text/background combinations

## Signature Detail

Zero-radius buttons paired with refined gold accents on high-action moments (add-to-cart, checkout, hero CTA) — brutalist control meets premium warmth.
