# AGENTS Log

## Goal
Redesign agency website with excellent features, eye-catching style, and aesthetic perfection.

## Constraints & Preferences
- Full dark theme with green/mint primary (#22e6a8), amber secondary (#f59e0b), purple accent (#8b5cf6)
- Fonts → Poppins (headings), Inter + system stack (body)
- Portfolio must show 3 projects per line with many projects (12+)
- Everything must look perfect — style, colors, animations, layout
- Light/dark theme toggle built in (data-theme attribute)
- Mouse-following spotlight effect (--mx/--my on body ::before)

## Architecture
- Multi-page static site: index.html (home), about.html, services.html, portfolio.html, contact.html
- All pages share css/styles.css and js/scripts.js
- Works directly from file:// — no server needed, no fetch/routing
- scroll-progress bar, back-to-top button, toast notifications
- IntersectionObserver for reveal animations and counter animations
- FAQ accordion, portfolio filter buttons, contact form validation
- Theme persistence via localStorage("nexus-theme")

## Color Palette
- `--primary: #22e6a8` (mint green)
- `--secondary: #f59e0b` (amber)
- `--accent: #8b5cf6` (purple)
- Dark bg: #070b18, Light bg: #fff8ec
- Dark text: #f8fbff, Light text: #162033

## Design Patterns
- Glassmorphism cards with backdrop-filter blur
- Gradient buttons with shine hover effect
- Floating insight cards with float animation
- Dashboard mockup in hero section
- Grid layouts: 3-col services, 4-col stats/process/team, 3-col portfolio
- Responsive breakpoints at 1050px, 880px, 640px

## Key Decisions
- Multi-page (not SPA) for file:// compatibility
- Shared CSS + JS across all pages
- Green primary, dark theme, Poppins + Inter fonts
- Observers initialized per-page via shared scripts.js

## Relevant Files
- `index.html`: home page (all sections inline)
- `about.html`, `services.html`, `portfolio.html`, `contact.html`: individual pages
- `css/styles.css`: shared styles (~2241 lines)
- `js/scripts.js`: shared JS — detects current page, initializes features
