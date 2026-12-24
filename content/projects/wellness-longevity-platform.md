---
title: Longevity & Wellness Platform
zone: web
client: Srisawan Hospital
year: 2026
role: Full-stack Developer
summary: A preventive-health platform for the hospital's wellness centre — a shared patient file for the care team, and a plain-language "My" side for patients and their families.
tags: [PHP, MySQL, Tailwind, AI, Docker]
order: 1
---

## Overview
A web platform for the hospital's longevity and wellness centre. Doctors, nurses, dietitians and
physiotherapists plan preventive care together; patients and their families follow that plan at home.

Everything starts from a real hospital visit. The team finds the visit, enrols the person in a program,
and from then on works in one shared file — assessments, care plan, nutrition, exercise, vaccines and labs —
while the patient sees the same plan as a daily checklist on their own "My" pages.

## The Problem {cards}
- **Care starts in another system** — Visit details live in the hospital's records. The wellness team needs them to start a program, but must never change them.
- **Many specialists, one person** — Doctor, nurse, dietitian and physiotherapist each own part of the plan, so without one file the pieces end up in different places.
- **A plan has to leave the clinic** — A 90-day plan only works if the patient understands it at home: what to eat, how to move, what is due next.

## Goals
- Bring a visit into a program in a few steps without touching hospital data, and never import the same visit twice.
- One patient file for the whole team, with roles deciding who can change what.
- A patient side that shows only the person's own data (and linked family) in plain words.
- Keep the look of the approved mockup — teal and gold, cards, a score ring and timelines.

## Users {cards}
- **Care team** — Doctors, nurses, dietitians and physiotherapists; need fast intake, one file per person and tools for their own part of the plan.
- **Patients** — Log in with their hospital number; want today's to-dos, menus, exercise, results and appointments without medical jargon.
- **Families** — Linked accounts that let loved ones follow along and help.

## Process {steps}
1. **Start from the mockup** — Worked from a clickable HTML mockup (v0.9) and the centre's own documents: five fitness tests, a one-week exercise program and warm-up and cool-down moves.
2. **Design the system** — Wrote one design document with roles and permissions, a sitemap for both sides taken from the mockup, the visit-intake flow and the data model.
3. **Intake first** — Built login, visit intake, the patient registry and enrolment before anything else, because every other screen depends on them.
4. **Clinical modules** — Added care plans, labs with reference ranges, fitness assessments graded by age and sex, nutrition, exercise, and vaccines with side-effect reports.
5. **Patient side and helpers** — Built the "My" pages, family links, AI helpers that staff can configure, and a step-by-step intake guide for staff inside the system.

## User Flow
From a hospital visit to a 90-day plan the patient follows at home.

![Flow: find the visit, pick the person, enrol, patient file, assess and plan, food and movement, at home, follow up](projects/wellness-longevity-platform/flow.svg)

## Wireframes {gallery}
Low-fi versions of real screens from both sides, drawn from the provider and "My" pages of the platform.

![Visit intake — search, people grouped by hospital number, their visits and the enrol form](projects/wellness-longevity-platform/wf-1-visit-intake.svg)
![Patient file — body map, wellness score, lab flags and the 90-day care path](projects/wellness-longevity-platform/wf-2-patient-file.svg)
![Patient side on a phone — My home, My exercise and My vaccines](projects/wellness-longevity-platform/wf-3-my-app.svg)

## Design System
The platform has two audiences, so it has two moods built on one system. The care team's side keeps the approved
mockup's teal and gold — teal for actions and navigation, gold for highlights — on soft glass cards over a light
grey-teal page, so long clinical sessions feel calm and premium. The patient's "My" side is warmer: a summer aqua for
calm information, a coral reserved only for things to tap, and peach surfaces, chosen so a plan at home feels
encouraging rather than clinical. On both sides medical status colours (normal, watch, abnormal) are kept separate from
the action colour, so a patient never mistakes a button for a bad result.

**IBM Plex Sans Thai** carries all text, chosen so Thai and English medical terms stay clear for staff and older
patients alike; **JetBrains Mono** sets hospital numbers, codes and schedules so digits line up and are easy to check.
Both fonts are bundled with the app so it works without internet. Shapes are soft — 12–16px cards, 20px panels on the
patient side and pill chips and buttons.

```design
{
  "colors": [
    { "name": "Wellness teal", "hex": "#0E9CB8", "role": "Primary — care team buttons, navigation, links" },
    { "name": "Honey gold", "hex": "#D9A850", "role": "Accent — highlights, badges, score details" },
    { "name": "Teal mist", "hex": "#E3F3F6", "role": "Tints — selected rows and soft panels" },
    { "name": "Summer aqua", "hex": "#79C9C5", "role": "Patient side — calm info, hero, normal values" },
    { "name": "Coral sunset", "hex": "#F96E5B", "role": "Patient side — buttons and icons to tap" },
    { "name": "Clinic grey", "hex": "#F0F4F5", "role": "Background — page behind glass cards" },
    { "name": "Deep ink", "hex": "#1A2C36", "role": "Text — headings and body" },
    { "name": "Alert red", "hex": "#C33D33", "role": "Status — abnormal results, danger" }
  ],
  "gradient": { "name": "Patient home hero — summer aqua", "css": "linear-gradient(145deg, #79C9C5 0%, #5EB5B0 58%, #6EC4C0 100%)" },
  "fonts": [
    { "family": "IBM Plex Sans Thai", "google": "IBM Plex Sans Thai:wght@400;600;700", "weight": 600, "role": "Headings and body — both sides", "sample": "แผนดูแลของฉัน · My plan" },
    { "family": "JetBrains Mono", "google": "JetBrains Mono:wght@400;600", "weight": 600, "fallback": "Consolas, monospace", "role": "Numbers — HN, codes, dose schedules", "sample": "Rabies PEP 0-3-7-14-28" }
  ],
  "radius": [12, 16, 20, 999]
}
```

## Key Features
- **Visit intake** — Search by visit or hospital number, name or ID card; results grouped by person, each visit marked as new or already imported; enrolling saves a snapshot of the visit and creates the patient's login.
- **Fitness assessments** — Five tests graded automatically against norms for age and sex.
- **Labs** — Results flagged against reference ranges, with trends over time and a printable summary.
- **Nutrition and exercise** — Daily targets and a weekly menu; a seven-day program built as warm-up, main moves and cool-down, logged by the patient.
- **Vaccines** — Courses kept separate from doses actually given, so catch-up, due and overdue are clear; patients can report side effects after a shot.
- **"My" pages** — A wellness score ring, today's checklist, a short coach message, appointments, a health book and a weekly summary to print, plus family accounts.
- **AI helpers and 3D anatomy** — Coaching, Q&A, lab summaries and food-photo analysis, with prompts managed by staff; plus a 3D anatomy viewer.

## How It's Built
Plain PHP with a light MVC structure and no framework. The platform has its own database and reads the
hospital's visit data through a separate read-only connection that only runs SELECT queries.

- PHP 8 with PDO · MySQL
- Tailwind CSS 4 (Metronic toolkit) bundled with webpack
- Docker: nginx, PHP-FPM and MySQL
- Session login, CSRF tokens on every form, hashed passwords, audit log of imports and plan changes
- AI through a pluggable client (OpenAI or Gemini); three.js with open anatomy models for the 3D viewer

## Outcome
- Both sides are built: a provider area for the care team and a "My" area for patients and families, with role-based access checked on every request.
- Visit intake runs on real hospital visit data without writing back to it, and the same visit cannot be imported twice.
- The intake workflow is documented for staff as a short guide inside the system and a fuller manual.

## Reflection
Designing the intake flow first was the right call — once "find visit, enrol" was simple, every other
screen had a clear starting point. The harder design work was language: the same plan had to read as clinical
detail for the team and as a friendly checklist for the patient, and I am still refining that balance.
