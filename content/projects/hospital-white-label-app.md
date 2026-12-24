---
title: White-label Hospital App
zone: mobile
client: Concept / prototype
year: 2026
role: Architect & UI Developer
summary: One shared core that becomes a separately branded app for each hospital — name, colours, corner style and features all come from one config file.
tags: [React Native, Expo, TypeScript, Monorepo]
order: 4
---

## Overview
Every hospital wants its own app with its own name and colours, yet most of what patients need is the same:
appointments, queue, lab results and payment. This prototype explores how one shared core can turn into a separate,
properly branded app for each hospital, driven by a single `hospital.json` file.

It is a design-system problem as much as a code problem. Each brand has to feel designed, not just recoloured, while
the team keeps one codebase to fix and improve.

## The Problem {cards}
- **Same features, many apps** — Building a separate app for each hospital means fixing the same bug and shipping the same feature again and again.
- **Brands must still feel their own** — A different logo is not enough; colours, surfaces and even corner style shape how a hospital feels.
- **Not every hospital needs everything** — One hospital takes payments in the app, another does not; one wants its own special screen.
- **Customisation can break the core** — If each hospital's requests go straight into shared code, the core slowly turns into a tangle of special cases.

## Goals
- Launch a new hospital from config, without writing new code.
- Let each hospital switch modules on and off and tune settings.
- Build a UI kit that reads every colour and radius from the theme.
- Keep hospital-only screens outside the shared core.

## Users {cards}
- **Patients of each hospital** — See their hospital's name, colours and only the services that hospital offers.
- **Hospital teams** — Get an app in their own brand and choose which modules to turn on.
- **The product team** — Maintain one core and add a new hospital by copying a small shell app.

## Process {steps}
1. **Find the shared core** — Listed what every hospital needs — appointments, queue, lab results, payment — and made each one a module in a registry.
2. **Design the theme tokens** — Defined a small token set: primary, primary text, background, surface, text, muted and corner radius.
3. **Build the UI kit** — Made screens, cards, titles and buttons that read their style from the theme, so a brand change reaches every screen.
4. **Make thin shells** — Each hospital is a small app folder with `hospital.json`, icons and an optional custom folder, started with one `createHospitalApp()` call.
5. **Prove it with two brands** — Built two fictional hospitals with different colours, corner styles, modules and one custom screen, on a mock API.
6. **Write the rules and the roadmap** — Wrote the "golden rules" for what may and may not go into the core, plus a phased plan toward a real multi-tenant backend.

## User Flow
Launching a new hospital is a config job: copy a shell, edit one file, build, and the core does the rest.

![Launching a new hospital — config, not new code](projects/hospital-white-label-app/flow.svg)

## Wireframes {gallery}
Low-fi boards drawn from the prototype's real screens and its two demo hospitals.

![hospital.json next to the home screens of Hospital A and Hospital B](projects/hospital-white-label-app/wf-1-two-brands.svg)
![Queue and lab results from the core, and a custom checkup screen for Hospital B](projects/hospital-white-label-app/wf-2-modules.svg)

## Design System
Here the design system is the product: every hospital gets the same screens, so its identity has to come from a
small, well-chosen set of tokens in `hospital.json` — primary, primary text, background, surface, text, muted and
one corner radius. Every component in the shared UI kit reads only these tokens, so changing the file re-brands the
whole app. Status badges keep fixed red and green tints so a warning looks like a warning in every brand.

The two demo themes show how far the same tokens can stretch. **Hospital A** is a calm, green and rounded community
hospital (16px corners); **Hospital B** is a crisp, blue, modern city hospital with tight 6px corners — the
swatches below are Hospital A's set plus Hospital B's primary. Type stays on **the phone's system font** in both, so
Thai and English read natively and the brand comes from colour and shape rather than a typeface.

```design
{
  "colors": [
    { "name": "primary (Hospital A)", "hex": "#0F8B6C", "role": "Primary — header, buttons, active tab" },
    { "name": "primaryText", "hex": "#FFFFFF", "role": "Text on the header and buttons" },
    { "name": "background", "hex": "#F3F8F6", "role": "Screen background" },
    { "name": "surface", "hex": "#FFFFFF", "role": "Cards" },
    { "name": "text", "hex": "#13261F", "role": "Titles and body text" },
    { "name": "muted", "hex": "#5D7069", "role": "Secondary text" },
    { "name": "primary (Hospital B)", "hex": "#3346C4", "role": "Hospital B's brand — same token, new value" },
    { "name": "warn", "hex": "#B42318", "role": "Warning badges — fixed across brands" }
  ],
  "fonts": [
    { "family": "SF Pro / Roboto (system)", "weight": 700, "fallback": "system-ui, sans-serif", "role": "Titles and buttons", "sample": "บริการของเรา" },
    { "family": "SF Pro / Roboto (system)", "weight": 400, "fallback": "system-ui, sans-serif", "role": "Body text", "sample": "นัดหมาย · คิว · ผลตรวจ" }
  ],
  "radius": [6, 16, 999]
}
```

## Key Features
- **Config-driven branding** — App name, bundle id, logo, tagline, colours and corner radius come from `hospital.json`.
- **Module registry** — Appointments, queue, lab results and payment can be switched on per hospital; tabs and the home screen show only what is enabled.
- **Per-hospital settings** — For example how often the queue refreshes, how many days ahead appointments open, and whether lab prices are shown.
- **Custom screens without forking** — A hospital can add its own screen (like a checkup-package page) from its shell folder.
- **Themable UI kit** — Shared components read every colour and radius from the theme.
- **Ready for a shared backend** — Every API call carries a hospital id header, with a mock API in place for now.

## How It's Built
An npm-workspaces monorepo: `packages/core` holds the app, the UI kit, the API client and the modules; each folder
in `apps/` is a thin shell for one hospital. Expo reads `hospital.json` at build time for the app name, icon and
bundle id, and the same code also runs in a web browser.

- Expo and React Native, React 19
- TypeScript
- React Navigation (bottom tabs)
- npm workspaces monorepo
- Mock API client that adds a hospital id header to every request

## Outcome
- A working prototype with two fictional demo hospitals that differ in colour, corner style, modules and one custom screen.
- Runs in Expo Go and in the browser; adding a third hospital is a documented five-step copy-and-edit.
- A phased master plan describes how to grow it into a real multi-tenant platform with a shared backend.

## Reflection
This project made me think about branding as a set of tokens rather than a coat of paint — even a corner radius
changes how a hospital feels. The most important design decision was actually a rule: never change the core for
one hospital. Writing that down early is what keeps a white-label product healthy.
