---
title: moodrobe
zone: lab
client: Personal project
timeline: Nov 2026
year: 2026
role: Product Owner & Developer
summary: A styling companion for people who love online shopping — plan the month's buys, know what's already in the closet, mix outfits, and turn every look into an affiliate post.
problem: I overbought online, forgot what I already owned, and wanted affiliate income — but I'm too shy for on-camera videos.
built: A web app that links wishlist, closet, outfit board and diary, and turns any look into a post image with a caption and affiliate links.
result: Live on GitHub Pages and used on my own phone. It runs with no server, and its two weak spots (photo cut-out, data kept only in the browser) set the next phase.
tags: [JavaScript, IndexedDB, Canvas API]
cover: projects/moodrobe-desktop.jpg
demo: https://nattiesz.github.io/moodrobe/
repo: https://github.com/Nattiesz/moodrobe
order: 1
---

## Overview
Affiliate marketing is a side job almost anyone can start: share a product you love, add your link, and earn a
commission when someone buys. I already shop online a lot and love putting outfits together — but I'm shy, and
talking-to-camera videos aren't for me.

moodrobe is the tool I built for that: it plans what I'll buy this month, remembers what's already in my closet, lets
me mix pieces into looks, and turns a finished look into a ready-to-post image for Lemon8, Instagram, Facebook or X.
It's for people like me — online shoppers, everyday stylists and shy affiliates who'd rather post photos than film.

## The Problem {cards}
- **Buying too much, twice** — Shopping online is easy, so I ordered more than I planned and sometimes bought something I already had.
- **"What do I wear?"** — Lots of pieces and no overview, so I didn't know what went with what.
- **Content without a camera** — Most affiliate content is creators talking on video — the biggest barrier for a shy person.
- **Too many apps** — Shop links in notes, clothes in the gallery, outfit ideas in screenshots — nothing connected.

## How It Works {gallery}
One loop runs through the whole app: a wish becomes a closet piece, then part of a look, then a worn outfit — and
finally a post that can earn. Below it, a screen map of the main tabs, drawn from the finished app.

![The moodrobe loop: add a wish with its affiliate link, keep to a budget, tick bought, clean the photo, style a look, plan the day, log the fit, then share and earn](projects/moodrobe/flow.svg)
![Screen map — Wishlist: month switcher, budget tiles and wish cards with a Bought tick](projects/moodrobe/wf-1-wishlist.svg)
![Screen map — Styling: the outfit board, its toolbar and the closet picker](projects/moodrobe/wf-2-styling.svg)
![Screen map — Mobile: closet by category, adding a piece with Cut background, and the diary calendar](projects/moodrobe/wf-3-closet-diary.svg)

## Design System
A calm fashion feed, not a spreadsheet: soft winter-sky blues over a warm milk background keep product photos the most
colourful thing on screen, and a muted red appears only for warnings like going over budget. Wide **Archivo**
headlines read like a magazine cover, an italic **Instrument Serif** adds a diary tone, and **IBM Plex Sans Thai**
keeps Thai and English clear on a phone.

```design
{
  "colors": [
    { "name": "Sky", "hex": "#73BDE0", "role": "Primary — buttons, active tab, highlights" },
    { "name": "Deep sky", "hex": "#2F7FA8", "role": "Ink — links, outlines, sticker strokes" },
    { "name": "Ice", "hex": "#BEE2F4", "role": "Tints — selected states, sky at the top of the page" },
    { "name": "Frost", "hex": "#DDF0F9", "role": "Soft fills — chips and inputs" },
    { "name": "Milk", "hex": "#F5F1E8", "role": "Background — lets photos stand out" },
    { "name": "Charcoal", "hex": "#262D37", "role": "Text and dark buttons" },
    { "name": "Slate", "hex": "#5E6876", "role": "Secondary text" },
    { "name": "Rose clay", "hex": "#C0625A", "role": "Warnings — over budget, delete" }
  ],
  "gradient": { "name": "Page background — sky fading into milk", "css": "linear-gradient(90deg, #BEE2F4, #DDF0F9 40%, #F5F1E8)" },
  "fonts": [
    { "family": "Archivo", "google": "Archivo:wdth,wght@125,800", "weight": 800, "role": "Display — big section titles", "sample": "WISHLIST" },
    { "family": "Instrument Serif", "google": "Instrument Serif:ital@1", "weight": 400, "italic": true, "fallback": "Georgia, serif", "role": "Accent — soft subtitles", "sample": "things i want this month" },
    { "family": "IBM Plex Sans Thai", "google": "IBM Plex Sans Thai:wght@400;600", "weight": 400, "role": "Body — Thai and English text", "sample": "ตู้เสื้อผ้าของฉัน · My closet" }
  ],
  "radius": [12, 20, 26, 999]
}
```

![Stickers from the styling board — outlined in the same blues so any look stays on-brand](projects/moodrobe/stickers.svg)

## UI Design {gallery}
![Wishlist — this month's buys and the budget at a glance](projects/moodrobe-desktop.jpg)
![Closet — everything I own, by category](projects/moodrobe/screen-closet.jpg)
![Styling board — mix pieces into a look](projects/moodrobe/screen-styling.jpg)
![Diary — what I actually wore, day by day](projects/moodrobe/screen-diary.jpg)

## Key Features
- **Monthly wishlist & budget** — photo, price, shop and affiliate link per item, with a meter that turns red when you overspend.
- **Bought → Closet** — ticking "Bought" moves the item into the closet, which shows how often each piece was worn.
- **Styling board** — drag, resize, rotate, layer, add stickers, Shuffle a random look and save it with a date.
- **OOTD diary** — a calendar of real outfit photos with a score and notes.
- **Share kit** — one tap makes 3:4 post images and a caption listing each piece with its affiliate link (Shopee, TikTok and others).
- **Backup & restore** — everything as one `.json` file, to keep it safe or move it to another phone.

## Technical Challenges
moodrobe is one `index.html` with vanilla JavaScript and no server — chosen so it's free to host, works offline and
needs no account. That choice shaped the three hardest problems.

### 1. Cutting out the background — works, but not well enough yet.

There's no image AI in the browser by default, so I wrote my own cut-out with Canvas: shrink the photo to 1000px,
read the colour of the four corners, then flood-fill inward from the edges and make every pixel that's close to a
corner colour transparent. Edge pixels are softened and the result is cropped to the clothing.

```js
// flood fill from the edges: clear pixels close to a corner colour
while (stack.length) {
  const i = stack.pop()
  if (seen[i]) continue
  seen[i] = 1
  if (!closeToCorner(i)) continue   // stop at the clothing's edge
  pixels[i * 4 + 3] = 0             // make it transparent
  pushNeighbours(i)
}
```

It's fast and fine for product photos on plain white or solid backgrounds, but it fails on real-life photos: busy
backgrounds, shadows, and clothes the same colour as the background (a white shirt on white leaks away). The cut also
replaces the original photo, so a bad cut means adding the photo again. *Next:* keep the original, and test an
on-device segmentation model for photos the flood fill can't handle.

### 2. No database — if the browser's data goes, everything goes.

All items, outfits and diary photos live in IndexedDB on one device. That keeps it private and free to run, but
clearing the browser, losing the phone, or the browser deleting storage for a site that hasn't been opened in a while
means the closet is gone. What I did: a backup / restore to a `.json` file (checked to be a moodrobe file, with a
confirm before it replaces anything), a note in the menu to back up often, and photos shrunk to 1000px WebP so the
data stays small. *Next:* ask the browser for persistent storage, then add optional cloud sync with an account —
the first thing to build if beta users start keeping real closets in it.

### 3. Shop photos the canvas isn't allowed to read.

Pasting a product image link from a shop works for showing it, but the browser blocks a canvas from reading pixels from
another site (CORS). So the cut-out and the share image can't use those photos. Instead of failing silently, the app
catches it and tells the user to save the photo and upload it, and the share kit lists which pieces are missing.

## What's Next {steps}
Launch first, build second: real users decide what comes next.

1. **Open beta & feedback** — Share it with friends and followers, gather every comment in one place, and rank each by impact against effort.
2. **Keep data safe** — Persistent storage and backup reminders first; cloud sync with a login if beta users rely on it.
3. **Better cut-out** — Keep the original photo and try an on-device model for real-life photos.
4. **Video clip maker, if the beta asks for it** — Turn a look into a short clip for TikTok and Shopee Video, still with no talking to camera.

## Outcome & Lessons
The first version is live and replaced my notes, gallery albums and screenshots with one place; the share kit gives
me a way into affiliate content without being on camera. Building it alone taught me to make trade-offs on purpose:
no server made it free, private and quick to ship, but it's also why data safety is now the top item on the roadmap.
And testing the cut-out on my own real photos showed me where a simple algorithm stops being enough.
