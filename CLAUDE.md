# CLAUDE.md

Context for AI assistants (and humans) picking this project up on a new machine.

## What this is
A personal portfolio presented as a **cozy illustrated room** ("my little studio"): mint walls,
sky-blue accents, chocolate wood. Visitors click objects in the room (bookshelf, computer,
sketchbook, phone, terrarium, corkboard) to open a panel for that category. Extras: day/night
mode, cursor sparkle trail, a sleeping cat easter egg, optional Spline 3D object.
The owner is a **full-stack developer** (not a UX/UI designer — they don't call themselves one yet) who wants it pretty, soft and feminine — not game-like
(an earlier RPG-map version was rejected). They write in Thai; site UI text is English.
Fonts: Quicksand (Latin) + Mali (Thai/handwritten). Avoid heavy outlines and pixel/game styling.

## Stack & constraints
- React 19 + TypeScript + Vite, Tailwind CSS v4 (`@theme` tokens in `src/index.css`), Motion (`motion/react`), optional `@splinetool/react-spline` (lazy-loaded).
- **No backend, no database.** Content is Markdown in `/content`, bundled at build time with
  `import.meta.glob(..., { query: '?raw', eager: true })` in `src/lib/content.ts`.
- Deployed as a static site to **GitHub Pages** via `.github/workflows/deploy.yml`.
  `vite.config.ts` reads `BASE_PATH`, so always build URLs to `/public` files with
  `assetUrl()` from `src/lib/content.ts` — never hard-code a leading `/`.
- Routing is hash-based (`#/zone/<id>/project/<slug>`, `src/lib/useHashRoute.ts`) so it works on Pages without rewrites.

## Room
- The scene is a 16:9 picture (`ROOM_RATIO`) that covers the viewport and can be dragged on narrow screens (`src/components/Room.tsx`).
- Picture = `site.roomImage` (AI image in `/public/room`, owner generates it — see `docs/AI-ART-GUIDE.md`) or, when empty,
  the placeholder SVG `src/components/room/RoomIllustration.tsx` (viewBox 1600×900).
- Clickable objects are `zones` in `src/data/zones.ts`; `hotspot` rects are in **percent** of the picture so they
  work for any image. When the image changes, re-measure the hotspots and `nightLights`.
- Night mode: `roomImageNight` if provided, else a multiply overlay + screen-blended glows at `nightLights`.
  A glow with `when: 'lamp'|'monitor'|'phone'` shows only while that thing is on: screens are off and light up only
  while their zone's panel is open; the lamp toggles via the `lampSwitch` button (`src/data/zones.ts`).

## Content format
Front-matter is parsed by a tiny custom parser (flat `key: value`, `[a, b]` arrays, numbers,
booleans, trailing `# comments`). No nested YAML. Fields: title, zone (uxui|web|mobile|lab), client, year, timeline,
role, summary, tags, cover, screens (up to 3 phone screenshots), demo, figma, repo, order, draft.
A project opens as a full-page case study (`ProjectModal.tsx`): header picture → title → facts row → Tech stack card → Markdown sections,
all inside one wide `.page-frame` (max 1560px, padding grows with the screen; see `src/index.css`), with a sticky section index on the left from `lg` up and a
"jump to section" select on smaller screens. Each `## ` heading becomes a numbered section; a heading may end with a layout tag:
`{cards}` (list items → cards), `{steps}` (numbered list → timeline), `{gallery}` (images two-up). An image alone on a line
becomes a figure; its alt text is the caption; images open in a zoom view. Files starting with `_` are ignored.
Wireframes/flows are hand-written low-fi SVGs in `public/projects/<slug>/`.
`## Design System` sections hold a fenced ```design block (JSON: colors, gradient, fonts, radius) that
`src/components/DesignSystem.tsx` renders live — swatches, type specimens in the real fonts (Google Fonts loaded on
demand; SVG-as-image can't load web fonts, so don't draw type specimens as SVG). Values must come from the project's code.

## Language
The site is **English only** (the owner felt the Thai version looked less professional). `src/lib/i18n.tsx` still holds
the UI strings and is fixed to `'en'`; Thai drafts of every case study are kept in `content/_drafts-th/` (not bundled).
To bring Thai back: move them to `content/projects/`, let `initialLang()` read the saved language, re-add a TH/EN button.

## Tech stack card
`src/data/stack.ts`: per project, the language mix (% of the project's own source, GitHub linguist colours; vendor libs,
generated code and platform templates excluded) and tools grouped by layer, taken from pubspec/composer/package files.
Files named `example-*.md` are placeholders to be replaced by real work.

## Commands
`npm run dev` (port 5173) · `npm run build` (tsc + vite) · `npm run lint` (oxlint) · `npm run preview`

## Conventions
- Keep it accessible: every hotspot is a real `<button>`; the top bar "Explore" menu lists every spot.
  Respect `prefers-reduced-motion` (CSS + `MotionConfig reducedMotion="user"`).
- Keep the mint / sky / chocolate palette (tokens in `src/index.css`), rounded 20–28px corners, soft shadows.
- README is in Thai for the owner; code comments in English.
