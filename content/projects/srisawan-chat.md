---
title: Srisawan Chat
zone: mobile
client: Srisawan Hospital
year: 2026
role: Full-stack Developer
summary: The hospital's own staff chat — real-time messages, care-team alerts and a calm "liquid glass" 2.0 redesign with dark mode.
tags: [Flutter, MQTT, PHP, Firebase, n8n]
cover: projects/srisawan-chat-2.jpg
order: 2
---

## Overview
Srisawan Chat is the hospital's in-house chat app for staff: 1:1 and group chat, plus care-team groups that receive
automatic updates when something happens to a patient — a lab result, a ward transfer, an admission — and a short
Morning Brief each day. Around the chat it also carries small work tools such as a calendar and stock checking.

Version 2.0 is a full redesign. Because most staff already use LINE every day, I borrowed patterns they know by heart
and wrapped them in a soft "liquid glass" look in the hospital's teal, with a dark mode for night shifts.

## The Problem {cards}
- **Alerts that never showed up** — On Android, notifications did not appear while the app was closed or in the background, and tapping one did not open the chat.
- **Unread counts that disagreed** — The badge on the icon and the counts inside the app came from different sources, so they often did not match.
- **Heavy in the background** — The app polled the server every few seconds and kept several timers running, which cost battery.
- **A dated, inconsistent UI** — An embedded font, mixed icons, pop-up dialogs for everything and no dark mode for staff working at night.

## Goals
- Make messages and alerts arrive reliably, in the app and as push notifications.
- Feel instantly familiar by following chat patterns staff already know.
- Give the whole app one design system: colours, type and icons from a single place, with light and dark mode.
- Restructure the code so each feature is easier to change and test.

## Users {cards}
- **Care teams on the wards** — Need lab, transfer and admission updates for their patients in the group they already use.
- **All hospital staff** — Chat 1:1 and in groups, share photos and files, and see who has read a message.
- **Support units** — Use the work tools such as calendar and stock checking alongside chat.

## Process {steps}
1. **Audit the system** — Wrote an architecture analysis and code review of the app, the PHP API and the push service to find where badges, timers and notifications went wrong.
2. **Plan the fixes** — Turned the findings into an improvement plan: one source of truth for unread counts, fewer background timers, and real-time updates through MQTT.
3. **Restructure the code** — Moved the app to a feature-first structure with design tokens for colour and type in one theme folder.
4. **Redesign the screens** — Studied LINE's chat patterns, then redesigned the home, chat list, chat room, profile and settings in a liquid-glass style, swapping to system fonts and Phosphor icons.
5. **Dark mode and testing** — Added system / light / dark themes (moving about 470 hard-coded colours with a codemod), then tested with real accounts and checked key screens by eye.
6. **Launch to staff** — Announced version 2.0 to staff with a one-page release poster.

## User Flow
A care-team alert travels from a hospital event to the right group, and staff can see who has read it.

![Care-team alert from a hospital event to the right people](projects/srisawan-chat/flow.svg)

## Wireframes {gallery}
Low-fi boards of the 2.0 screens, drawn from the real app.

![Chat list, chat room and who-has-read sheet](projects/srisawan-chat/wf-1-chat-list-room.svg)
![New home, care-team alert and profile & settings](projects/srisawan-chat/wf-2-home-care-profile.svg)

## Design System
Srisawan Chat is a work tool that staff open dozens of times a shift, so version 2.0 aims to feel instantly
familiar and quiet. Neutrals, status colours and the chat-bubble pattern follow the LINE app staff already use every
day, while the hospital's teal stays the brand: buttons, links and my own message bubbles in a light teal. A warm
gold is the one accent, glowing softly behind the glass bars, and a cool blue-grey backdrop lets the frosted
"liquid glass" panels stand out.

The app uses **the phone's own system font** (SF Pro with Thonburi for Thai on iPhone, Roboto with Noto Sans Thai on
Android), the same choice LINE makes, so text looks native and reads well at chat sizes; bold is kept to semi-bold
for a calmer page. Shapes come in two sizes: 12–20px corners for buttons, inputs and cards, and 30px capsules for
the floating glass header and menu bar. A dark palette mirrors every token for night shifts.

```design
{
  "colors": [
    { "name": "Srisawan teal", "hex": "#3997A6", "role": "Brand — buttons, links, active states" },
    { "name": "Deep teal", "hex": "#2B7A87", "role": "Gradients and teal text on light tints" },
    { "name": "Bubble teal", "hex": "#BFE4EA", "role": "My message bubbles" },
    { "name": "Sea mist", "hex": "#E9F1F3", "role": "Chat room background" },
    { "name": "Warm gold", "hex": "#EDBD76", "role": "Accent glow behind the glass bars" },
    { "name": "Ink", "hex": "#111111", "role": "Main text" },
    { "name": "LINE green", "hex": "#06C755", "role": "Unread badges and online dot" },
    { "name": "Alert red", "hex": "#FF334B", "role": "Errors and destructive actions" }
  ],
  "gradient": { "name": "Ambient backdrop behind the liquid glass", "css": "linear-gradient(135deg, #CBD8E1, #D9E1E8 50%, #DDD9D4)" },
  "fonts": [
    { "family": "SF Pro / Roboto (system)", "weight": 600, "fallback": "system-ui, sans-serif", "role": "Headings — semi-bold, never heavier", "sample": "Srisawan Chat" },
    { "family": "Thonburi / Noto Sans Thai (system)", "weight": 400, "fallback": "system-ui, sans-serif", "role": "Body and chat messages", "sample": "อ่านแล้ว · Read" }
  ],
  "radius": [12, 16, 20, 30]
}
```

## UI Design {gallery}
The final 2.0 design: dark mode, chat list, the new home, chat room with stickers, and profile & settings.

![Srisawan Chat 2.0 — dark mode, chat list, new home, chat room with stickers, profile and settings](projects/srisawan-chat-2.jpg)

## Key Features
- **Real-time chat** — 1:1 and group chat with photos, files, stickers and emoji, delivered instantly over MQTT.
- **Care-team alerts** — Automatic cards in care-team groups for lab results, transfers and admissions, plus a daily Morning Brief with an acknowledge button.
- **Read receipts in groups** — Avatars under a message show who has read it; tap to see "read" and "not yet".
- **Familiar chat gestures** — Swipe to reply, long-press menu (reply, copy, select, forward, save), photo preview before sending.
- **Reliable push** — Notifications that arrive with the app closed and open the right room when tapped.
- **Liquid-glass UI and dark mode** — Floating glass tab bar and header, with system / light / dark themes.
- **Work tools** — Calendar, stock checking, device management and online status.

## How It's Built
Flutter on the front, so the same app runs on Android, iOS, web and desktop. A PHP REST API stores messages,
MQTT pushes them live, Firebase Cloud Messaging covers the app when it is closed, and n8n workflows create the
automatic care-team messages.

- Flutter & Dart, Provider, feature-first folders with shared design tokens
- PHP REST API
- MQTT for real-time delivery and presence
- Firebase Cloud Messaging for push notifications
- n8n workflows for care-team alerts and the Morning Brief
- SQLite (sqflite) cache on the device, Phosphor icons

## Outcome
- Version 2.0 is released (current build 2.0.3), with the redesigned home, chat list, chat room, profile and dark mode.
- Fixed the Android background notifications, notification taps, logout leaks and several message bugs found in the audit.
- The app builds for Android, iOS, web and desktop from one codebase.

## Reflection
Copying the right things was the most useful design decision here: staff did not want a new way to chat, they
wanted the one they already know, inside a hospital-safe app. I also learned that a redesign is only half the work —
the trust in a chat app comes from notifications that always arrive and counts that are always right.
