---
title: My Little Studio
zone: web
client: Personal project
year: 2026
role: Product Owner & Developer
summary: This site — a cozy illustrated room you click around, with day / night mode, a lamp you can switch, screens that wake up and a cat who walks to bed.
tags: [React, TypeScript, Tailwind CSS, Motion, SVG]
order: 6
---

## Overview
My Little Studio is my portfolio, drawn as a small room: mint walls, sky-blue accents and chocolate-brown wood.
Each object is a doorway to part of my work — the bookshelf is "About me", the computer holds web projects, the
sketchbook UX/UI, the phone mobile apps, the terrarium experiments and the corkboard is where you say hi.

It's for recruiters, clients and other designers who want to see how I think, not just a list of links. The room
gives a feeling first, then every project opens into a proper case study with the process, wireframes and results.

## The Problem {cards}
- **Portfolios start to look the same** — A grid of thumbnails with a hero headline says little about who made it or how they think.
- **A CV can't show taste** — As a UX/UI designer who also codes, I wanted the site itself to be a piece of work, not a container for it.
- **Fun can get in the way** — An earlier version styled as an RPG map felt too game-like and made the work harder to find.
- **Stories need room** — Thumbnails alone hide the process; each project needed a page for the problem, decisions and outcome.

## Goals
- Make the first impression warm, soft and personal, without slowing down people who just want the work.
- Keep it accessible: every object is a real button, and a top-bar menu lists every spot.
- Tell each project as a case study, in English and Thai.
- Keep content easy to update — Markdown files, no backend — and host it for free.

## Users {cards}
- **Recruiters and hiring managers** — want to reach projects quickly and skim role, timeline and outcome.
- **Clients** — want to see finished work and how I approach a problem.
- **Designers and developers** — enjoy the small details and want to see how they were built.

## Process {steps}
1. **Finding the concept** — Moved away from an RPG-map idea that felt too game-like, towards a cozy "studio" room that is pretty and calm.
2. **Drawing the room** — Hand-built the whole room in SVG (window, bookshelf, desk, monitor, sketchbook, phone, lamp, chair, terrarium, rug and cat) on a 1600 × 900 canvas, so it scales cleanly and can be animated.
3. **Making objects clickable** — Placed hotspots in percent of the picture so they also work for a future AI-painted room; on narrow screens the room can be dragged sideways.
4. **Little moments** — Added day / night, a lamp switch, screens that wake when their panel opens, fairy lights, fireflies, a sparkle trail and a cat who walks to bed at night, all respecting reduced-motion settings.
5. **Case-study pages** — Designed a project page with a cover, a facts row, link pills and sections that can render as cards, steps or galleries, plus a Thai version of each project.
6. **Content and deploy** — Moved all text into Markdown files bundled at build time and set up GitHub Pages deployment with hash-based routing.

## User Flow
A visit starts in the room and always leads back to it.

![Visitor flow: step into the room, look around, open a spot, read a case study, switch language, back to the room](projects/my-little-studio/flow.svg)

## Wireframes {gallery}
Low-fidelity layouts of the two main screens, drawn from the real components.

![The room: top bar with day / night, language and Explore; dashed hotspots over every object](projects/my-little-studio/wf-1-room.svg)
![Case-study page: back to the room, cover, facts row, links, then sections as cards, steps and a gallery](projects/my-little-studio/wf-2-case-study.svg)

## Design System
The studio had to feel soft, warm and personal rather than game-like, so the palette comes straight from the room:
mint walls, sky-blue accents and chocolate-brown wood on a cream base. Mint and sky carry the calm, friendly mood,
chocolate does the work of ink so text stays readable without harsh black, and a single blush pink is kept for small
touches of charm.

**Quicksand** is the main typeface — rounded, light and friendly for headings and English text — while **Mali**
brings a handwritten feel and covers Thai, so both languages read as one voice. Panels are soft glassy cards with
28px corners, buttons are pills, and shadows are tinted chocolate instead of grey, so every piece looks like it
belongs in the same cozy room.

```design
{
  "colors": [
    { "name": "Mint", "hex": "#8FD3B6", "role": "Primary — walls, active states, highlights" },
    { "name": "Mint mist", "hex": "#DFF4EA", "role": "Tints — soft fills and selected cards" },
    { "name": "Sky", "hex": "#5EA8DC", "role": "Accent — focus rings, links, window sky" },
    { "name": "Sky haze", "hex": "#CFE9FB", "role": "Soft fills — chips and tags" },
    { "name": "Cream", "hex": "#FFFAF3", "role": "Background — panels and pill buttons" },
    { "name": "Cocoa", "hex": "#3F2A22", "role": "Text — headings and body" },
    { "name": "Milk chocolate", "hex": "#A8755A", "role": "Wood, secondary text, page backdrop" },
    { "name": "Blush", "hex": "#F7B6C2", "role": "Small accents — hearts, cheeks, charm" }
  ],
  "fonts": [
    { "family": "Quicksand", "google": "Quicksand:wght@500;700", "weight": 700, "role": "Display and body — headings, UI, English text", "sample": "My Little Studio" },
    { "family": "Mali", "google": "Mali:wght@400;500;600", "weight": 500, "fallback": "cursive", "role": "Handwritten — Thai text and notes", "sample": "สตูดิโอเล็ก ๆ ของฉัน · Say hi!" }
  ],
  "radius": [16, 20, 28, 999]
}
```

## Key Features
- **A room as navigation** — bookshelf, computer, sketchbook, phone, terrarium and corkboard each open a panel with that category's projects.
- **Day / night** — a moonlit window, fairy lights that only twinkle at night, fireflies in the terrarium and a desk lamp you can switch on and off.
- **Screens that wake** — the monitor and phone light up when you open their panels.
- **The cat** — sits by day, walks across the rug when night falls (leaving paw prints) and curls up to sleep; you can pet her.
- **Case studies in two languages** — each project has an English and a Thai Markdown file, switched with one button.
- **Accessible by default** — real buttons with labels, an Explore menu listing every spot, and reduced motion respected.

## How It's Built
A React single-page app with the room drawn as one SVG component and animated with Motion. Projects are Markdown
files with simple front-matter, read at build time — there is no backend or database.

- React 19, TypeScript and Vite
- Tailwind CSS v4 with design tokens for the mint / sky / chocolate palette
- Motion for animation, with `MotionConfig reducedMotion="user"`
- Hand-written SVG illustration (viewBox 1600 × 900) and percent-based hotspots
- Markdown content via `import.meta.glob`, rendered with react-markdown
- Hash-based routing and a GitHub Actions workflow deploying to GitHub Pages; optional lazy-loaded Spline 3D object

## Outcome
The site is a static build on GitHub Pages. It replaced the earlier RPG-map concept, and every project now opens
into a case-study page in English or Thai, with content updated by editing Markdown files instead of code.

## Reflection
Designing my own portfolio was harder than designing for a client — every detail felt like a statement. I learned to
keep the playful parts as a layer on top of a plain, accessible structure, so the cat and the lamp add charm without
standing between visitors and the work. Next I'd like to swap the placeholder room for a painted one and re-measure the hotspots.
