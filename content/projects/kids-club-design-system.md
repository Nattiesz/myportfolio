---
title: Kids Club — Design System & Redesign
zone: uxui
client: Srisawan Hospital
year: 2026
role: Full-stack Developer
summary: A membership web app for parents, rebuilt page by page on a documented design system — every version tied to the review comment that shaped it.
tags: [Design System, UX/UI Redesign, Accessibility, Laravel]
order: 1
---

## Overview
Kids Club is the hospital's membership web app for families. Parents keep their child's profile,
vaccine schedule, growth and development checks in one place, find doctors, read articles, take
quizzes and collect points for rewards. Staff run it from a back office.

Most parents open it on a phone, often inside the LINE app's browser. I audited the existing interface,
wrote a design system for it (now v1.2) and rebuilt every parent-facing page on it in phases — then started
a sister system for the staff screens.

## The Problem {cards}
- **Three ways of styling at once** — Before the redesign, styles were split between one large stylesheet, page-specific CSS files and thousands of lines of `<style>` written inside the views. Tailwind was installed but no layout loaded it.
- **Tokens with gaps** — There were brand colours and a couple of radii, but no type scale, spacing, motion or focus tokens, so each page solved the same problem in its own way.
- **The busiest page was the hardest** — The vaccine schedule, one of the most-used pages, was a single view of over 2,000 lines with its own styles.
- **Repeated and mixed signals** — 3D images, an icon font and emoji were mixed, and some dashboard shortcuts repeated cards already on the same screen.

## Goals
- One source of truth: design tokens and shared components, no inline styles in pages.
- Mobile-first and comfortable for Thai text — generous line height, nothing smaller than 12px, large tap targets, WCAG AA contrast wherever possible.
- Keep the system's own words and admin-controlled menus — change how it looks, not what it says.
- Ship in phases with no build step, so every phase works in production on its own.

## Users {cards}
- **Parents of young children** — Mostly on phones; want to see what their child needs next (vaccines, check-ups) and collect points without being taught how.
- **Hospital staff** — Manage menus, rewards, articles and events in the back office; need dense, fast screens, clear required fields and a preview before saving.
- **Whoever builds the next page** — Needs one set of tokens and components so a new page never adds new CSS.

## Process {steps}
1. **Inventory** — Audited every layout, component, token and inline style in the code, and ranked pages by real usage from the site's own analytics to decide what to fix first.
2. **Write the system** — Drafted the design system and a page-patterns guide, then iterated from v0.1 to v1.2. Each version records the review comment and what changed — the decorative hero went, the 60-30-10 colour rule came in, the pink got brighter.
3. **Prototype first** — Got the new home dashboard approved as a prototype before touching anything else.
4. **Frame first, then pages** — Replaced the whole app shell (header, navigation, background, theme) in one go, then rebuilt pages in order of usage over six phases, so parents never saw two navigation styles at once.
5. **Check every page** — A definition of done for each page: a review checklist adapted from "58 rules for beautiful UI design", visual and measured checks at ten widths from 360 to 1920px, edge cases such as no child or very long names, and skeleton loading.
6. **Extend to staff screens** — Started a separate admin token set on the same brand colours, with dark mode, dense tables and a live design-system page.

## User Flow
The parent journey from the first visit to a redeemed reward, with the dashboard as the hub.

![Parent journey: landing, register, dashboard, vaccine schedule, dose details, rewards and coupon](projects/kids-club-design-system/flow.svg)

## Wireframes {gallery}
Low-fi versions of the real screens, drawn from the Blade views of the rebuilt app.

![Member app on a phone — home dashboard, vaccine schedule and rewards with a confirmation sheet](projects/kids-club-design-system/wf-1-member-app.svg)
![Desktop dashboard — floating sidebar, member band and a two-column layout](projects/kids-club-design-system/wf-2-desktop.svg)
![Before login — logo-led landing, log in and register with two required consents](projects/kids-club-design-system/wf-3-before-login.svg)

## Design System
Kids Club is used by parents keeping track of their children's vaccines and rewards, so it had to feel cute and light
but still trustworthy and easy on the eyes. Colour follows a 60-30-10 rule built on the club's original sky blue and
pink: a soft sky-to-pink page and white cards take most of the screen, sky blue marks the top band and icon bubbles,
and a brighter pink is kept for the one thing to tap — the main button, the selected menu item or progress. Status
colours (done, due, error) always come with a word, never colour alone.

One typeface, **IBM Plex Sans Thai**, carries everything from the member card name to small chips, chosen so Thai
text stays clear on a phone, with roomy line height so vowels and tone marks never feel cramped. Shapes are soft:
rounded cards, a 30px member card and sheets, pill chips and buttons, and gentle blue-tinted shadows instead of hard
borders.

```design
{
  "colors": [
    { "name": "Club sky", "hex": "#60CDF6", "role": "Secondary 30% — top band, icon bubbles, link pills" },
    { "name": "Candy pink", "hex": "#E0558F", "role": "Accent 10% — main button, selected menu, progress" },
    { "name": "Sky mist", "hex": "#EAFAFF", "role": "Tints — icon backgrounds and info chips" },
    { "name": "Ocean text", "hex": "#1A6FA8", "role": "Links and blue text on white" },
    { "name": "Cloud", "hex": "#F5F9FC", "role": "Page background under white cards" },
    { "name": "Navy ink", "hex": "#1D2A3A", "role": "Text — names, headings, body" },
    { "name": "Mint", "hex": "#2FBF8A", "role": "Status — vaccinated" },
    { "name": "Amber", "hex": "#F5A524", "role": "Status — vaccine due" }
  ],
  "gradient": { "name": "Page — light sky fading into soft pink", "css": "linear-gradient(180deg, #BDE8FB 0%, #D9F1FC 35%, #F9DCEB 72%, #F7C9DE 100%)" },
  "fonts": [
    { "family": "IBM Plex Sans Thai", "google": "IBM Plex Sans Thai:wght@400;500;600;700", "weight": 700, "role": "Headings — member card, page titles", "sample": "ตารางวัคซีน" },
    { "family": "IBM Plex Sans Thai", "google": "IBM Plex Sans Thai:wght@400;500;600;700", "weight": 400, "role": "Body, labels and chips", "sample": "ดูคะแนนของฉัน · แลกคะแนน" }
  ],
  "radius": [12, 24, 30, 999]
}
```

![Kids Club design system v1.2 — colour tokens, type scale, radius and core components](projects/kids-club-design-system/design-tokens.svg)

## Key Features
- **Member band** — The child's photo, age and point balances in one band. Its colour follows the main child (pink or blue); buttons and status colours never change with it.
- **Vaccine schedule** — A timeline by age with the current step highlighted and announced to screen readers, summary counts, tabs and dose details in a bottom sheet. Status is always a word plus a symbol, and vaccine names are shown in Thai only.
- **Navigation that floats** — On phones, a bottom bar with a curved notch around a pink home button; on desktop, a floating sidebar that keeps the menu groups staff already set in the admin.
- **Skeletons everywhere** — Moving between pages shows a skeleton of the next page instead of a spinner, and late-loading content uses the same skeleton blocks.
- **Points, rewards and coupons** — Spending points always asks first in a bottom sheet; coupons show a code with QR or barcode to use at the hospital.
- **"Kids Club sky" before login** — The logo, not the mascot, is the focal point; iOS-style fields, a 54px main button, and the two required consents open in a sheet so the form keeps its data.
- **Accessibility built in** — Visible focus, tap targets of at least 44px for main actions, checked contrast pairs and every animation switched off for reduced motion.

## How It's Built
The production server has no build step, so the design system is plain CSS on custom properties
rather than a framework — tokens and components in one stylesheet, Blade components for each pattern,
and a small vanilla JS file for sheets, tabs, skeletons and the sidebar animation.

- Laravel 11 · PHP 8.4 · Blade components
- Hand-written CSS with `--ds-*` tokens, cache-busted by file time
- Vanilla JavaScript (no framework), View Transitions between pages
- MySQL in development (Docker), MariaDB in production
- Filament for the original back office, with a new Blade-based admin in progress

## Outcome
- Every parent-facing page now runs on design system v1.2; old layout partials and components were removed, and new pages no longer load the legacy stylesheet.
- Menu icons uploaded by staff are thumbnailed automatically — about 700 KB of dashboard icons became 36 KB.
- The before-login pages were checked for horizontal scrolling at twelve screen widths from 360 to 2560px.
- Staff screens have their own design system (still in review at v0.8) with light and dark modes.

## Reflection
Colour was my biggest lesson. I first chased contrast numbers to a deep pink that reviewers felt looked
"scary", then chose a brighter pink and limited it to bold text of 15px and up — and wrote that trade-off
down instead of hiding it. Logging each piece of feedback next to the change it caused made it much easier
to say no to decoration later.
