# ANANTA FF — Design Brief

**Brand:** India's Ultimate Battle — next-generation esports tournament platform. Ultra-premium, Dribbble-level dark futuristic UI.

**Aesthetic:** Neon cyberpunk esports. Deep black base with electric purple/cyan accents. Electrifying, sophisticated, high-energy gaming interface.

**Tone:** Bold, futuristic, premium tech. Electrifying CTAs, real-time urgency, high-confidence interactions.

## Color Palette

| Token | Light | Dark (OKLCH) | Usage |
|-------|-------|------|-------|
| Background | — | `0.11 0 0` (Deep black) | Page canvas |
| Foreground | — | `0.95 0 0` (Off-white) | Primary text |
| Card | — | `0.16 0 0` (Dark navy) | Component surfaces |
| Primary | — | `0.55 0.35 300` (Neon purple) | Key CTAs, highlights, focus ring |
| Secondary | — | `0.58 0.25 200` (Neon cyan) | Borders, accents, secondary actions |
| Accent | — | `0.65 0.28 150` (Neon lime) | Earnings, gains, success states |
| Destructive | — | `0.58 0.32 10` (Neon magenta) | Losses, warnings, LIVE badges |
| Muted | — | `0.2 0 0` (Charcoal) | Disabled states, secondary info |
| Border | — | `0.22 0.08 200` (Cyan-tinted dark) | Subtle outlines, dividers |

## Typography

| Layer | Font | Usage |
|-------|------|-------|
| Display | General Sans | Headings, tournament titles, badges (600–700 weight) |
| Body | DM Sans | Descriptions, stats, form inputs (400–500 weight) |
| Mono | Geist Mono | Wallet amounts, room codes, technical details |

**Type Scale:** 12px (xs), 14px (sm), 16px (base), 18px (lg), 20px (xl), 24px (2xl), 28px (3xl), 32px (4xl)

## Structural Zones

| Zone | Treatment | Details |
|------|-----------|---------|
| Header/Nav | `bg-background border-b border-secondary/30` | Wallet display with green earnings, notifications |
| Main Content | `bg-background` | Tournament cards, live section, leaderboards |
| Cards | `bg-card neon-border-primary` | Shadow with 20% primary glow, hover lift |
| Status Badges | Inline | LIVE = destructive (red), UPCOMING = secondary (cyan) |
| Footer/CTA | `bg-muted/20 border-t border-secondary/30` | Join buttons in primary purple |

## Component Patterns

- **Tournament Cards:** Grid layout, `neon-border-primary`, rounded-md corners, hover state with shadow elevation
- **Seat Selection Grid:** 4×4 grid, color-coded (available=secondary/60, selected=primary, booked=muted/40)
- **Neon Buttons:** `bg-primary text-primary-foreground`, hover shadow glow (20-40px blur), no text-shadow
- **Status Badges:** `status-live` (destructive bg + inline), `status-upcoming` (secondary bg + inline)
- **Earnings Text:** `text-earnings` (accent green), losses `text-loss` (destructive red)
- **Loading State:** Shimmer animation on skeleton cards (1.5s loop)

## Motion & Animation

- **Transitions:** Default smooth (all, 0.3s, cubic-bezier)
- **Pulse:** LIVE badges, real-time indicators (2s loop, 0.7 opacity)
- **Shimmer:** Loading skeletons (1.5s loop, background-position sweep)
- **Hover:** Card lift, shadow elevation, border opacity increase
- **No bounce:** Crisp, intentional motion only

## Spacing & Rhythm

- **Base unit:** 4px
- **Components:** 8px (tight), 12px (standard), 16px (generous)
- **Cards:** 16px padding, 12px gap between elements
- **Density:** High information density in tournament cards (title, mode, entry, prize, slots, timer, status)

## Responsive & Mobile-First

- **Viewport min:** 320px (mobile)
- **Breakpoints:** sm (640px), md (768px), lg (1024px), xl (1280px)
- **Mobile:** Full-width cards, stacked layout, bottom action bar for CTAs
- **Tablet+:** 2–3 column grid, sidebar navigation

## Signature Detail

**Neon border glow on interactive elements:** Primary purple glow (20–40px blur) on tournament cards on hover, with 20% opacity shadow. Not full-page glow — targeted, purposeful neon accents only. Differentiates ANANTA FF as a premium esports UI.

## Constraints

- No rounded pill buttons (use rounded-md rectangles)
- No full-page gradient backgrounds (depth through layers only)
- No bounce animations (crisp motion only)
- No text shadows or 3D effects
- Neon saturation is high; always test contrast AA+
- Dark mode only (no light variant)
