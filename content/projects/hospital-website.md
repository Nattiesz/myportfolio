---
title: Hospital Website
zone: web
client: Srisawan Hospital
year: 2026
role: Front-end & Full-stack Developer
summary: The hospital's public website — doctors, departments, packages and news for every branch, in more than one language, run from a CMS the team updates themselves.
tags: [Next.js, React, TypeScript, Laravel]
order: 3
---

## Overview
This is the hospital's public website: the place where patients look up doctors and their
schedules, departments, check-up packages, patient rooms, insurance partners, membership,
articles, events and job openings. The hospital has more than one branch, so every section
works both for the hospital as a whole and for each branch on its own pages.

The site is split into a Next.js front end and a Laravel CMS. Every piece of content —
from the home banners to a doctor's profile — is managed in the CMS, with a separate
translation for each language, so the marketing team can keep the site up to date without
asking a developer.

## The Problem {cards}
- **A lot of content, changing often** — Doctors, schedules, packages, articles and events change all the time, so editing could not depend on a developer.
- **Several branches, one brand** — Each branch needs its own doctors, packages and contact details while still feeling like one hospital.
- **More than one language** — Every content type needs translated text without duplicating images, links and settings.
- **Finding the right doctor** — Visitors usually arrive with a specialty or a branch in mind and need to narrow the list quickly.

## Goals
- Let the content team manage every section and language from one CMS.
- Give each branch its own set of pages using the same components.
- Make doctors, packages and departments easy to filter and cross-link.
- Keep pages fast and search-friendly with server-rendered Next.js pages and per-page meta data.

## Users {cards}
- **Patients and families** — want to find a doctor, check a schedule, compare packages and get contact details for their branch.
- **Marketing and content staff** — publish banners, articles, events and package updates, in each language.
- **Job seekers and partners** — look for careers, insurance partners and membership information.

## Process {steps}
1. **Content inventory** — Listed every content type the hospital publishes (doctors, departments, packages, rooms, insurance, membership, articles, events, careers) and how they relate to branches.
2. **Data model with translations** — Designed each type as a base record plus a translation table, with link tables between doctors, departments, packages, articles and branches.
3. **CMS screens** — Built a consistent insert / update / update-translation pattern for every type, plus a language manager and an image and file library with trash.
4. **Front-end pages** — Built the Next.js pages under a language segment, then reused the same components for branch pages.
5. **Search and schedules** — Added doctor filters by branch, department and name, a doctor schedule calendar, and related content blocks.
6. **Ongoing additions** — Added campaign pages such as a running-event page with live stats, cookie consent and a sitemap.

## User Flow
A typical visit: from the home page to the right doctor, then to related packages and contact details.

![Visitor flow: home, pick a branch, find a doctor, doctor profile, related info, contact](projects/hospital-website/flow.svg)

## Wireframes {gallery}
Low-fidelity layouts drawn from the real page components and CMS screens.

![Home page: banner slider, quick links, packages and highlights](projects/hospital-website/wf-1-home.svg)
![Mobile: doctor search with filters, doctor profile with schedule, package detail](projects/hospital-website/wf-2-mobile.svg)
![CMS: editing a doctor's translation, with shared fields on the side](projects/hospital-website/wf-3-cms.svg)

## Design System
A hospital website has to feel calm and dependable first, so the palette is built from the hospital's clear
medical teal and lighter sky blues on white, with soft aqua rings around doctor photos and a pale mist behind content
sections. A warm gold is used sparingly for hover states and call-to-action highlights, giving the brand a touch of
care and premium service without turning the site into an advert.

**IBM Plex Sans Thai** is used for both headings and body, chosen because it reads well in Thai and English side by
side, which matters on a site that switches language per page and is read by patients of every age. Headings sit in
a deep blue-grey ink and body copy in a softer slate so long articles stay easy on the eyes. Corners are gently
rounded — 10px cards, 20px panels and pill buttons — to keep a soft, approachable look.

```design
{
  "colors": [
    { "name": "Hospital teal", "hex": "#009DBC", "role": "Primary — buttons, links, active tabs" },
    { "name": "Sky", "hex": "#4DAAC6", "role": "Secondary — icons, section accents" },
    { "name": "Aqua", "hex": "#81CBDB", "role": "Doctor photo rings, soft dividers" },
    { "name": "Mist", "hex": "#F0F9FB", "role": "Background — content sections and cards" },
    { "name": "Warm gold", "hex": "#D4B77F", "role": "Accent — hover states and highlights" },
    { "name": "Ink", "hex": "#223645", "role": "Headings" },
    { "name": "Slate", "hex": "#647589", "role": "Body text" },
    { "name": "Alert red", "hex": "#EF4444", "role": "Errors and urgent notices" }
  ],
  "fonts": [
    { "family": "IBM Plex Sans Thai", "google": "IBM Plex Sans Thai:wght@400;500;600;700", "weight": 600, "fallback": "sans-serif", "role": "Headings and body — Thai and English", "sample": "ค้นหาแพทย์ · Find a doctor" }
  ],
  "radius": [10, 20, 999]
}
```

## Key Features
- **Language-aware URLs** — every page lives under a language segment, and content comes from per-language translation tables.
- **Branch pages** — each branch gets its own home, doctors, packages, departments, rooms, events and contact pages from the same components.
- **Find a doctor** — filter by branch, department and name, with paging and filters kept in the URL.
- **Doctor schedule calendar** — shown on each doctor's profile, with related articles and departments.
- **Packages, rooms and departments** — detail pages with related packages, articles and sub-departments.
- **Membership, insurance and careers** — information pages for members, insurance partners and job openings.
- **Self-service CMS** — banners, highlights, all content types, languages, page meta data and a media library.

## How It's Built
A headless setup: the Laravel CMS stores content and exposes an API, and the Next.js app renders
pages on the server per language and branch.

- Next.js 13 (App Router), React 18, TypeScript
- Bootstrap 5 and Sass, Swiper / Slick for sliders, React Hook Form + Yup
- Laravel 11 CMS and API with Sanctum
- MariaDB and Redis, Docker with Nginx

## Outcome
The website runs as two parts — a Next.js front end and a Laravel CMS — and covers the whole
hospital plus each branch from one codebase. The structure supports several languages; the
sitemap still leaves out the English pages while the English content is being completed.

## Reflection
Designing the data model with translations and branch links from the start was the decision
that paid off most; adding a new section became mostly a matter of reusing patterns. If I
started again I would build a shared component set for the CMS earlier, because the
insert / update / translation screens ended up very similar.
