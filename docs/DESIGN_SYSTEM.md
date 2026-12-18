# ClubFlow React Design System

Authoritative design-system reference for the active React + Vite client (`client/src/`).  
*(The historical PA#2 static prototype contract remains preserved unchanged at [docs/SHARED_CSS_CONTRACT.md](SHARED_CSS_CONTRACT.md).)*

## Architecture & Single Source of Truth

All shared design tokens, base styles, reusable primitives, and application shell layouts live in `client/src/styles/` and are imported in deterministic cascade order by [client/src/styles.css](../client/src/styles.css):

1. [client/src/styles/fonts.css](../client/src/styles/fonts.css) — Self-hosted OFL 1.1 `@font-face` declarations (`Be Vietnam Pro` 400–700 + `JetBrains Mono` 400/600, Latin and Vietnamese subsets, zero external CDN requests).
2. [client/src/styles/tokens.css](../client/src/styles/tokens.css) — Color palette, ink hierarchy, semantic status tokens, control borders, typography scale, spacing scale, geometry, shadows, and motion timings.
3. [client/src/styles/base.css](../client/src/styles/base.css) — Reset, typographic hierarchy, tabular numerals, accessible `:focus-visible` dual ring, off-screen `.skip` link, and `prefers-reduced-motion` handling.
4. [client/src/styles/primitives.css](../client/src/styles/primitives.css) — Panels, action groups, button hierarchy, unified form controls, semantic badges, callouts, KPI tiles, and loading/empty/error states.
5. [client/src/styles/shell.css](../client/src/styles/shell.css) — Anchored topbar, Executive 5-stage workflow sidebar, focused Applicant/Interviewer workspace bar, sign-in card, and Executive demo controls drawer.

Shared React UI primitives live in `client/src/components/`:

- [Icons.jsx](../client/src/components/Icons.jsx) — Uniform 1.8px-stroke inline SVG icon set (`aria-hidden="true"`).
- [StatusBadge.jsx](../client/src/components/StatusBadge.jsx) — Unified semantic badge pairing explicit text, distinct icon/dot indicator, and WCAG 2.2 AA contrast.
- [Callout.jsx](../client/src/components/Callout.jsx) — Unified info/success/warning/danger/neutral callout banner supporting alert and status live regions.

## Color & Status Semantics

Every foreground/background pair is verified at >= 4.5:1 text contrast (measured minimum `5.36:1` across all 18 audited rendered states) and control borders use `--control-border: #7c8ba1` (>= 3.4:1 on white, meeting WCAG 1.4.11). Status is never communicated by color alone.

| Domain Status | Tone | Text / Background / Border | Cue |
| --- | --- | --- | --- |
| `Open for applications`, `Shortlisted`, `Confirmed`, `Pass`, `Attended`, `Assessment recorded`, `Published` | `success` | `#115e38` / `#ecfdf3` / `#a6f4c5` | Check-circle icon or green dot + label |
| `Proposed`, `Ready for assessment`, `Preview mode` | `info` | `#1d4ed8` / `#eff6ff` / `#bfdbfe` | Info icon + label |
| `Unassigned`, `Needs review`, `Unsaved preview`, `Pending publication` *(after screening)*, `Applicant windows frozen` | `warning` | `#8a3c0c` / `#fffbeb` / `#fde68a` | Warning triangle icon + label |
| `Conflict`, `Rejected`, `Fail`, `Absent` | `danger` | `#991b1b` / `#fef2f2` / `#fecaca` | X-circle icon + label (+ left row accent in Schedule table) |
| `Submitted`, `Scheduled`, `Intake closed`, `Pending`, `Pending publication` *(unscreened)*, `Awaiting interviews`, `Assessment not open` | `neutral` | `#334155` / `#f1f5f9` / `#cbd5e1` | Clock icon or neutral dot + label |
| `Schedule locked`, `Read-only` | `locked` | `#334155` / `#f1f5f9` / `#cbd5e1` | Lock icon + label |

## Typography

- **UI Sans:** `'Be Vietnam Pro', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif` (weights 400, 500, 600, 700, OFL 1.1 license in `client/src/assets/fonts/LICENSE-BeVietnamPro-OFL-1.1.txt`).
- **Monospace:** `'JetBrains Mono', ui-monospace, 'Cascadia Code', monospace` (weights 400, 600, OFL 1.1 license in `client/src/assets/fonts/LICENSE-JetBrainsMono-OFL-1.1.txt`) used for application IDs (`A01`), student numbers (`ST01`), time ranges (`09:00–09:20`), and revision numbers.
- **Numeric Alignment:** `font-variant-numeric: tabular-nums` applied to KPI counters, quotas, dates, timestamps, word counts, and pagination.

## Layout, Navigation & Accessibility Conventions

- **Role-appropriate shell:** Executive routes use a left 5-stage recruitment rail (`1. Campaign editor` → `5. Results`) with a live campaign status badge synced on mutations. Applicant and Interviewer routes use a centered focused workspace with a compact top context bar rather than a single-link sidebar.
- **One primary action per task zone:** Secondary controls use bordered neutral `.button`; destructive row removals use `.button--danger`; disabled controls use explicit muted solid surfaces (`#f1f5f9` bg / `#475569` text) instead of low-contrast translucent blue.
- **Responsive breakpoints:** Mobile-first with breakpoints at `40rem` (640 px), `48rem` (768 px), and `80rem` (1280 px). Verified at `320`, `360`, `390`, `430`, `768`, `1024`, `1280`, `1440`, and `1920` px with zero unintended horizontal overflow and 200% text-resize reflow.
- **Accessibility:** Native HTML landmarks, single visible `<h1>` per page, anchored non-obscuring topbar (WCAG 2.4.11), focus-only `.skip` link, focus management on form validation / drawer open-close / schedule confirmation, and `prefers-reduced-motion: reduce` support.
