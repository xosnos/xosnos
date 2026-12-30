---
meta:
  contentType: Reference
contentPlan:
  overview: Visual tokens, component patterns, accessibility, and performance
  goal: Maintain a consistent and accessible portfolio interface
  audience: Contributors changing the portfolio interface
  sections: Colors, typography, layout, components, motion, and accessibility
  openQuestions: []
version: alpha
name: xosnos.com
description: Design system for Steven Nguyen's portfolio and career presence.
colors:
  primary: "#70CBFF"
  accent-ink-light: "#0369A1"
  accent-ink-dark: "#70CBFF"
  surface-tint-light: "#F4FAFF"
  surface-tint-dark: "#132238"
  background-light: "#FFFFFF"
  foreground-light: "#0F172A"
  card-light: "#F8FAFC"
  secondary-light: "#F1F5F9"
  muted-foreground-light: "#64748B"
  border-light: "#E2E8F0"
  destructive-light: "#EF4444"
  background-dark: "#0F172A"
  foreground-dark: "#F8FAFC"
  card-dark: "#1E293B"
  secondary-dark: "#1E293B"
  muted-foreground-dark: "#94A3B8"
  border-dark: "#334155"
  destructive-dark: "#DC2626"
typography:
  headline-display:
    fontFamily: Be Vietnam Pro
    fontSize: 6rem
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: Be Vietnam Pro
    fontSize: 3.75rem
    fontWeight: 800
    lineHeight: 1
    letterSpacing: -0.03em
  headline-md:
    fontFamily: Be Vietnam Pro
    fontSize: 2.25rem
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: -0.02em
  body-lg:
    fontFamily: Source Sans 3
    fontSize: 1.25rem
    fontWeight: 400
    lineHeight: 1.625
  body-md:
    fontFamily: Source Sans 3
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.5
  label-sm:
    fontFamily: Be Vietnam Pro
    fontSize: 0.75rem
    fontWeight: 700
    lineHeight: 1
    letterSpacing: 0.1em
spacing:
  xs: 0.25rem
  sm: 0.5rem
  md: 1rem
  lg: 1.5rem
  xl: 2rem
  2xl: 3rem
  section: 6rem
  container: 80rem
rounded:
  sm: 0.25rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
components:
  page-light:
    backgroundColor: "{colors.background-light}"
    textColor: "{colors.foreground-light}"
  page-dark:
    backgroundColor: "{colors.background-dark}"
    textColor: "{colors.foreground-dark}"
  content-card-light:
    backgroundColor: "{colors.card-light}"
    textColor: "{colors.foreground-light}"
    rounded: "{rounded.xl}"
    padding: "{spacing.xl}"
  content-card-dark:
    backgroundColor: "{colors.card-dark}"
    textColor: "{colors.foreground-dark}"
    rounded: "{rounded.xl}"
    padding: "{spacing.xl}"
  secondary-surface-light:
    backgroundColor: "{colors.secondary-light}"
  secondary-surface-dark:
    backgroundColor: "{colors.secondary-dark}"
  supporting-copy-light:
    backgroundColor: "{colors.background-light}"
    textColor: "{colors.muted-foreground-light}"
    typography: "{typography.body-md}"
  supporting-copy-dark:
    backgroundColor: "{colors.background-dark}"
    textColor: "{colors.muted-foreground-dark}"
    typography: "{typography.body-md}"
  divider-light:
    backgroundColor: "{colors.border-light}"
    height: 1px
  divider-dark:
    backgroundColor: "{colors.border-dark}"
    height: 1px
  error-indicator-light:
    backgroundColor: "{colors.destructive-light}"
    size: 0.5rem
    rounded: "{rounded.full}"
  error-indicator-dark:
    backgroundColor: "{colors.destructive-dark}"
    size: 0.5rem
    rounded: "{rounded.full}"
  social-button:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.background-dark}"
    rounded: "{rounded.full}"
    size: 3rem
---

# Maintain the xosnos.com design system

This reference defines the visual intent and implemented tokens for [xosnos.com](https://www.xosnos.com). Use it to keep portfolio updates recognizable, readable, and consistent across light and dark themes.

## Design goals and audience

xosnos.com presents Steven Nguyen's career as a polished technical portfolio. Recruiters, collaborators, and visitors should understand his role, specialties, and project impact without searching through the interface.

The site should feel confident, energetic, and precise. Spacious editorial sections keep career content readable, while sky-blue accents, bold geometric headings, clean depth, and restrained motion add personality. Content remains more prominent than decoration.

## Colors

The palette combines high-contrast slate neutrals with one sky-blue brand color. [`src/app/globals.css`](../src/app/globals.css) defines the runtime values and maps them to Tailwind Cascading Style Sheets (CSS) utilities.

| Role             | Light theme | Dark theme | Usage                                       |
| ---------------- | ----------- | ---------- | ------------------------------------------- |
| Background       | `#FFFFFF`   | `#0F172A`  | Page canvas                                 |
| Foreground       | `#0F172A`   | `#F8FAFC`  | Headings and primary text                   |
| Card             | `#F8FAFC`   | `#1E293B`  | Cards, popovers, and raised regions         |
| Primary          | `#70CBFF`   | `#70CBFF`  | Filled actions, accent bars, focus rings    |
| Accent ink       | `#0369A1`   | `#70CBFF`  | Colored heading accents, orgs, active links |
| Surface tint     | `#F4FAFF`   | `#132238`  | Alternating sky-tinted section bands        |
| Secondary        | `#F1F5F9`   | `#1E293B`  | Supporting surfaces                         |
| Muted foreground | `#64748B`   | `#94A3B8`  | Metadata and supporting copy                |
| Border           | `#E2E8F0`   | `#334155`  | Controls, dividers, and boundaries          |
| Destructive      | `#EF4444`   | `#DC2626`  | Errors and destructive states               |

Use `primary` selectively so actions and focus states remain identifiable. The theme follows the operating system by default, and the theme provider disables transitions during theme changes.

## Typography

Typography separates expressive headings from readable narrative and UI copy. Next Font preloads both Google font families with `display: swap`.

- **Headings**: Use Be Vietnam Pro (`font-display`) at weight `700` or `800`. Large headings use tight tracking (up to `-0.03em`), compact line height, solid foreground color, and `text-wrap: balance`.
- **Body and UI copy**: Use Source Sans 3 (`font-sans`) at weight `400` (with `600` or `700` when hierarchy requires emphasis). Paragraphs apply `text-wrap: pretty` to prevent single-word last-line stragglers.
- **Controls and section metadata**: Use Be Vietnam Pro (`600`/`700`) for navigation links, primary call-to-action controls, and compact uppercase section labels; keep chips, tags, inputs, and secondary metadata in Source Sans 3.
- **Italics**: Reserve italic Source Sans 3 for quotations and supporting details.

## Layout

The site uses a fluid, mobile-first layout that becomes a centered fixed-max-width composition on larger screens. Tailwind CSS Grid and Flexbox utilities control local composition.

- Keep primary sections within an `80rem` maximum width.
- Use `1.5rem` horizontal gutters on small screens and `3rem` gutters from the `md` breakpoint.
- Separate major sections with `6rem` vertical padding.
- Keep long-form copy narrower than its surrounding section.
- Stack content on small screens before introducing columns at `md` or `lg`.

## Elevation and depth

Borders, tonal surfaces, and neutral shadows establish hierarchy without colored glow halos. Cards start with a clean border or tinted surface, then increase border contrast or neutral shadow depth on hover without shifting surrounding layout.

Use blurred sky-blue or blue shapes sparingly as low-opacity background atmosphere. Reserve strong shadows and backdrop blur for overlays, modal dialogs, floating controls, and featured media.

## Shapes

Rounded geometry makes the interface approachable without weakening its technical character. The base radius is `0.75rem`.

- Use `1.5rem` radii for cards, modals, and featured media.
- Use `1rem` radii for nested media and compact panels.
- Use full rounding for avatars, badges, social controls, and primary call-to-action buttons.
- Keep decorative glow shapes circular and visually subordinate to content.

## Components

Components apply the shared tokens while preserving clear hierarchy and interaction states.

### Navigation and floating actions

Keep navigation visually quiet until interaction. Show hover and focus states through the primary color, a visible focus ring, or a small transform that does not reflow the page.

### Section headings

Anchor each section with a top hairline rule (`border-border/80`) and a short flush `bg-accent` datum bar (`3px × 64px`), followed by a two-tone Be Vietnam Pro heading combining `text-foreground` with `text-accent-ink` on the focal closing word or phrase. Alternate `bg-background` and `bg-surface-tint` across consecutive homepage bands so each section carries clear visual pacing without eyebrow or kicker pills.

### Cards

Use the theme's card surface, border, and large radius. Project, experience, and education cards may increase shadow depth, border contrast, or media scale on hover. Keep essential content visible without hover.

### Buttons and links

Reserve filled primary buttons for the main action in a section. Keep inline links distinguishable from body text, and provide visible keyboard focus for every interactive element.

### Dialogs and inputs

Place dialogs above a darkened, blurred overlay. Keep labels or meaningful placeholders available, use rounded inputs with clear borders, and show errors next to the affected field.

## Design requirements

Follow these requirements when you change the interface:

- Do keep role, experience, and project impact readable without interaction.
- Do preserve semantic light and dark theme tokens.
- Do use the primary color for actions, focus, and selected highlights.
- Do maintain visible keyboard focus and Web Content Accessibility Guidelines (WCAG) AA contrast.
- Do use motion to clarify hierarchy or state changes.
- Don't hide essential information behind hover, animation, or a modal.
- Don't add competing accent colors without updating the palette and its semantic roles.
- Don't mix unrelated corner-radius styles in the same component group.
- Don't let decorative glows, gradients, or shadows reduce text readability.
- Don't add persistent motion without a reduced-motion alternative.

## Responsive behavior

The site uses Tailwind CSS 4's default mobile-first minimum-width breakpoints. Current components primarily use `sm`, `md`, and `lg` variants.

| Prefix | Minimum width |
| ------ | ------------- |
| `sm`   | `640px`       |
| `md`   | `768px`       |
| `lg`   | `1024px`      |
| `xl`   | `1280px`      |
| `2xl`  | `1536px`      |

## Motion

Apply motion only to interactive islands: the hero role rotation, card reveals, dialogs, mobile navigation, artificial intelligence (AI) assistant, and mobile scroll-to-top action. `Skills`, `About`, and `Footer` are server components that ship no client JavaScript.

Viewport reveals fire once, when 15% of an element enters the viewport. Most direct interactions finish within `300 ms`. Hero atmosphere uses static CSS blurs instead of repeating scale animations. Repeating effects are limited to the rotating role's pulsing cursor and the assistant's status and loading indicators.

`Projects`, `Education`, `ResumeGate`, and `AIAssistant` call Motion’s `useReducedMotion` hook. `HeroGreeting`, `RotatingRoleTitle`, and `ScrollReveal` use the custom `usePrefersReducedMotion` hook. It reads the preference after mount so the first browser render matches the server output. These components provide a reduced-motion path when `prefers-reduced-motion: reduce` is set.

`Navigation` and `FloatingActions` rely on the global reduced-motion rule in `globals.css`. The rule shortens animations and transitions and disables smooth scrolling.

Every `animate-pulse` utility includes `motion-reduce:animate-none`. The Spotify buffering spinner uses the same utility. The `Loader2` resume spinner relies on the global rule instead.

Add the explicit utility to new repeating animations. Treat new motion as an accessibility change. Every repeating or entrance animation needs a reduced-motion path.

## Performance

The repository does not enforce Lighthouse, paint-time, or bundle-size budgets. It does apply the following measures:

- Next.js image optimization with AVIF and WebP output
- Responsive image widths and lazy loading for non-hero content
- Preloaded fonts with `display: swap`
- Optimized `lucide-react` package imports
- Vercel Analytics and Speed Insights in the root layout

### Images

Project thumbnails and About imagery use `next/image` with explicit intrinsic dimensions. Education card artwork uses `fill` inside a positioned, fixed-height container with responsive `sizes`. Hero artwork sets `priority`; every other image is `loading="lazy"`. Alternative text names the subject: `alt={heroContent.name}` for the hero portrait, `alt={item.title}` for projects, and `alt={item.name}` for education.

Skill badges are the one exception. `SkillBadge` in `src/components/Skills.tsx` renders a plain `<img>` behind a Biome `noImgElement` ignore because Shield badges are variable-width remote SVGs: `next/image` emits both a width and a height, then the `h-8 w-auto` rule leaves the height alone and trips its aspect-ratio warning. The tag keeps `loading="lazy"` and `decoding="async"`, and the reason sits in a comment beside the ignore. Any further exception needs the same three things: an ignore, an adjacent comment naming the reason, and the lazy-loading attributes.

## Accessibility

The page is landmark-first. `src/app/layout.tsx` renders a visually hidden skip link that targets `#main-content` and becomes visible on focus, `src/app/page.tsx` renders `<main id="main-content">`, and the sections supply the rest: `<header>` in `Hero`, `<nav aria-label="Primary">` in `Navigation`, and `<footer>` in `Footer`. Preserve that structure when adding a section, and give any new navigation region its own `aria-label`.

`useDialog` in `src/hooks/useDialog.ts` controls the project, education, resume, and AI assistant dialogs. Its module-level stack supports nested dialogs. Escape closes only the topmost dialog, and Tab keeps focus inside it. A reference count prevents nested dialogs from unlocking body scroll early.

The `scrollbar-gutter: stable` rule on `html` prevents layout shifts during scroll lock. On open, the hook focuses the dialog immediately and on the next animation frame. On close, it returns focus to the remaining dialog or the trigger.

All four dialogs set `role="dialog"`, `aria-modal="true"`, and an `aria-labelledby` that identifies the title. Use the hook for new dialogs instead of reimplementing this behavior.

Focus visibility comes from utilities rather than the browser default. Interactive elements pair `focus-visible:outline-none` with `focus-visible:ring-2 focus-visible:ring-ring`, some add `focus-visible:ring-offset-2` with `focus-visible:ring-offset-background`, and the assistant and resume-email inputs use an accent-colored ring instead. Do not remove a ring without replacing it.

Live regions announce status changes. `aria-live="polite"` covers the rotating hero role, assistant messages, Spotify state, and resume form status. The resume form moves focus to its error message when validation fails. The Motion section describes reduced-motion handling.
