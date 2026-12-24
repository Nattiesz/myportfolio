---
title: Calicat — Food Plan
zone: lab
client: Personal project
timeline: Oct – Dec 2026
year: 2026
role: Product Owner & Developer
summary: A Thai meal-planning app that turns your weekly plan into a shopping list, counts calories against your goal and tracks water — all offline.
problem: My meal plan never told me what to buy, Thai dishes are hard to count calories for, and real days with street food broke every plan.
built: An installable offline web app with a Thai ingredient and recipe library that turns a plan into calories per day and a shopping list with real quantities — and turns a pasted recipe into ingredients.
result: Live on GitHub Pages and installed on my iPhone, deployed from git with tests. One plan now drives both my shopping list and my calorie goal.
tags: [PWA, JavaScript, Vite, Vitest, Offline, Service Worker]
cover: projects/calicat-desktop.jpg
demo: https://nattiesz.github.io/calicat/
repo: https://github.com/Nattiesz/calicat
order: 2
---

## Overview
Calicat ("cali" + cat) is a meal-planning app in Thai. You plan breakfast, lunch, snack, dinner and dessert for the
week, month or year; the app adds up each day's calories against your goal, writes the shopping list from the recipes,
and suggests what you can cook from what's already in the fridge.

It's for home cooks who eat mostly Thai food and want to watch calories without a spreadsheet — including people with
allergies or dislikes, which are flagged in menus and left off the shopping list. It installs to the home screen,
works without internet and keeps everything on the device.

## The Problem {cards}
- **Planning and shopping are separate jobs** — A meal plan didn't tell me what or how much to buy, so lists were written by hand and things were forgotten.
- **Calories need maths** — Counting a Thai dish means adding up every ingredient by weight; per meal, that simply doesn't happen.
- **The fridge is a mystery** — With half a bag of basil and a few eggs, it's hard to remember which recipes use them.
- **Eating out breaks the plan** — Real days include street food, delivery and drinks; a plan that can't record them stops being honest.

## How It Works {gallery}
The main loop: set a goal, plan, shop, then log what really happened. Below it, a screen map of the main tabs, drawn from the finished app.

![Calicat flow: set my goal, plan the week, check the days, get the list, shop and tick, cook from the fridge, log the day, sip water](projects/calicat-food-plan/flow.svg)
![Screen map — Plan: today's calories and meals, the water card, and the week view with calorie bars](projects/calicat-food-plan/wf-1-plan.svg)
![Screen map — Mobile: the menu book, the auto-built shopping list and the fridge matcher](projects/calicat-food-plan/wf-2-menu-shopping-fridge.svg)
![Screen map — Mobile: photo calorie estimate, profile with goal and allergies, and water history](projects/calicat-food-plan/wf-3-photo-profile-water.svg)

## Design System
A food tool used at home should feel like a recipe notebook, not a diet tracker: cream paper, cocoa-brown ink, soft pink
and sky blue keep calorie numbers friendly instead of judging. Colour carries meaning — sky blue for a day under the goal,
pistachio for on target, candy pink for over. Round **Fredoka** matches the cat mascot, **Mali** covers Thai headings,
and **Anuphan** keeps ingredient lists and quantities clear.

```design
{
  "colors": [
    { "name": "Sky", "hex": "#8ACAEE", "role": "Primary — highlights, rings, under-goal days" },
    { "name": "Pistachio", "hex": "#699407", "role": "Accent — on-target days, success" },
    { "name": "Candy", "hex": "#F07DB5", "role": "Over-goal days, favourites" },
    { "name": "Blush", "hex": "#F4CBC9", "role": "Logo mark and soft background glows" },
    { "name": "Frost", "hex": "#E6F1FA", "role": "Soft fills — chips and inputs" },
    { "name": "Cream", "hex": "#FFFCF8", "role": "Page background" },
    { "name": "Cocoa", "hex": "#4F2317", "role": "Text, icons and shadows" }
  ],
  "gradient": { "name": "Hero — sky melting into cream", "css": "linear-gradient(180deg, #8ACAEE 0%, #BFE2F6 45%, #FFF8EE 100%)" },
  "fonts": [
    { "family": "Fredoka", "google": "Fredoka:wght@600", "weight": 600, "fallback": "system-ui, sans-serif", "role": "Display — headings and numbers", "sample": "Calicat" },
    { "family": "Mali", "google": "Mali:wght@600", "weight": 600, "role": "Thai headings", "sample": "ต้องซื้อ · มีของแบบนี้" },
    { "family": "Anuphan", "google": "Anuphan:wght@400;600", "weight": 400, "fallback": "system-ui, sans-serif", "role": "Body — lists and quantities", "sample": "เป้าหมายประจำวัน" }
  ],
  "radius": [18, 26, 34, 999]
}
```

## UI Design {gallery}
![Menu book](projects/calicat/screen-menu.jpg)
![Shopping list](projects/calicat/screen-shopping.jpg)
![Fridge](projects/calicat/screen-fridge.jpg)

## Key Features
- **Week / month / year plan** — five meal slots a day, random fill from all menus or favourites, copy last week.
- **Calories that add up** — each recipe's kcal comes from its ingredients; every day shows under, on or over the goal.
- **Automatic shopping list** — any date range, grouped by category with real quantities; tick off, copy or print.
- **What's in the fridge?** — tick what you have and see recipes ranked by match, with what's still missing.
- **Profile & goal** — TDEE and BMI helper, allergies flagged and avoided, dislikes skipped when shopping.
- **Paste a recipe** — paste recipe text or a photo of one; ingredients are matched to the library, reviewed, then saved (works offline without AI).
- **Real-life logging** — mark meals as eaten, log food eaten out, or estimate calories from a photo with AI.
- **Water tracker** — quick-add buttons, a filling bottle and a 7- or 30-day history.

## Technical Challenges
Calicat is a static site with a service worker and no server — free to host, works offline, no account. It started as
plain files and is now ES modules built with Vite, tested with Vitest and deployed by GitHub Actions. The hard parts
were in the data, not the UI.

### 1. Turning Thai portions into grams — and into a shopping list.
Recipes are written the way people cook: a ladle of rice, a plate, a piece of sausage. So every one of the **106
built-in ingredients** carries its calories per 100 g plus its own household units in grams, and a few carry a
"buy as" rule — cooked rice is bought as raw rice at 0.4×, sticky rice at 0.55×.

```js
// [id, name, category, kcal per 100 g, household units in grams, options]
['rice', 'ข้าวสวย', 'carb', 130, { 'จาน': 180, 'ทัพพี': 60 }, { shopAs: ['rice_raw', 0.4] }],
```

The shopping list then walks every dish in the date range, scales each ingredient by servings, converts it to grams,
swaps in the "buy as" ingredient, and sums by item — skipping the user's dislikes. Quantities are rounded the way you
shop: up to whole pieces when an item is bought by the piece, otherwise to the nearest 5 g or ml. The calorie values
are approximate per-100 g figures for common Thai ingredients, so the app shows them as a guide, not a medical number.

### 2. No server, so the browser's storage is the database.
Plans, recipes, profile and water history live in `localStorage`, which is small (a few MB) and can fill up once
people upload their own food photos. Saving is wrapped so a full storage shows a clear message instead of silently
losing changes, and the app prunes empty days before saving. Backup and import are JSON with merge or replace — and
before any import the current data is kept as a snapshot, so one tap undoes a bad import. Every backup is now
schema-checked before it is merged or replaces anything: a broken file is refused with a list of what's wrong (in Thai,
naming the dish or day), and picture fields only accept image data or https links, so an edited backup can't inject HTML.

### 3. AI photo estimates without a backend.
Estimating calories from a photo needs an AI model, but there's no server to hide a key. Users bring their own Gemini
or Claude key; the app recognises which provider from the key's prefix, calls the API straight from the browser, and
stores the key separately so it never ends up in a backup file. If a Gemini model's free quota runs out or it's busy,
it falls back to a lighter model. The trade-off: a key in the browser is only as safe as that device, so the feature
is optional and the app works fully without it. The same request code now also reads recipes (below).

### 4. Adding a recipe without typing every ingredient.
Typing each ingredient, weight and calorie by hand was the main reason people gave up adding recipes. Now you paste the
recipe (or photos of it). Without AI, a small parser reads lines such as `อกไก่ 200 กรัม` or `2 ช้อนโต๊ะ น้ำปลา` —
fractions, ranges and Thai unit abbreviations included — and matches names to the library while ignoring tone marks and
spacing, so a typo still finds the right ingredient. With AI, the model gets the library's ids and returns structured
JSON: each ingredient mapped to an existing id, or proposed as new with an estimated kcal per 100 g. Nothing is trusted
blindly: unknown ids are re-matched by name, a known ingredient always keeps the library's own calories, AI-estimated
values are labelled for review, and the rows land in the normal recipe editor before anything is saved.

```js
// an id from the AI is only used if it exists; otherwise match the name ourselves
let I = ingId && ING[ingId] ? ING[ingId] : matchIng(name);
// the model's kcal is only used for ingredients the library doesn't have
kcal100: x.ing_id && ING[x.ing_id] ? null : x.kcal_per_100g,
```

### 5. Refactoring a live app without breaking it.
Splitting the 2,400-line file into 25 modules was done by a script that cuts at section boundaries and computes each
module's imports, so no code was retyped. To prove nothing changed, the old and new builds were rendered side by side in
headless Chrome and their HTML compared tab by tab — identical. The service worker now gets the build's hashed file list
and a version hash at build time (no more hand-edited `?v=70`), and always revalidates the page so a stale page can't
point at deleted files. A simulated phone with the old version installed picked up the new one on its next launch.

## What's Next {steps}
Using Calicat myself showed its biggest weakness: there's no shared master data, so anyone cooking something outside the
31 built-in recipes had to type in every ingredient, weight and calorie by hand. The first round of fixes shipped in
December 2026 — a modular codebase with unit tests (66) running on every deploy, validated backups, and paste-a-recipe
with instant ingredient search. What's left needs data and a backend:

1. **A real master data set** — Grow the ingredient library from a published Thai food-composition table, so every calorie value has a cited source instead of an approximate figure.
2. **A backend and accounts** — Shared master data in Postgres (Supabase), personal plans synced across phone and laptop, still offline-first, with existing on-device data moved up on first login.
3. **Community recipes** — Let people submit their recipes to the shared library, reviewed before they go public.

## Outcome & Lessons
Calicat runs as an installable web app: it opens full-screen from the iPhone home screen, works without internet and
updates itself when a new version is deployed. It replaced my handwritten shopping lists and separate calorie notes with
one plan that drives both. The biggest lesson was that the data decides whether people trust the app — getting Thai
portions, units and rice conversions right mattered more than any screen — and that designing for imperfect days, with
quick logs for food eaten out, made the plan honest.
