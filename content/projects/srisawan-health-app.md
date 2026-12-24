---
title: Srisawan Health
zone: mobile
client: Srisawan Hospital
year: 2026
role: Full-stack Developer
summary: The hospital's member app — health dashboard, video visits, queue tracking, rewards and medical timelines in one calm place.
tags: [Flutter, Dart, Bloc, PHP, MySQL, Firebase]
order: 1
---

## Overview
Srisawan Health is the member app of Srisawan Hospital on iOS and Android. Members use it to follow their own
health, see their hospital records, talk to a doctor by video, follow their queue on the day of a visit and enjoy
membership perks — points, rewards, coupons and health-check packages.

The app touches a lot of personal and health data, so the design had two jobs at once: make a very wide feature
set feel simple, and make sign-in, consent and privacy feel safe and clear rather than scary.

## The Problem {cards}
- **Too many separate tasks** — Health data, hospital records, queues, doctors and membership perks are different jobs that members would otherwise handle through different channels.
- **Records are hard to read** — Lab values, vaccines and X-ray visits mean more when they are shown over time, not as a single result.
- **Health data needs trust** — Linking hospital records and phone health data asks a lot of people, so consent and sign-in have to be clear and easy to control.
- **A growing codebase** — With so many features, screen state had grown hard to maintain and test, which slowed down every new release.

## Goals
- Put the most common tasks one tap away from Home.
- Show health information as friendly dashboards and timelines.
- Make sign-in fast but secure: OTP, passcode and Face ID / fingerprint, with clear PDPA consent.
- Keep the app maintainable and safe to release as it grows toward version 2.0.

## Users {cards}
- **Hospital members and patients** — Check records, follow a queue, book a video visit and use their points.
- **Health-conscious members** — Track steps, workouts, body composition and nutrition, and set health goals.
- **New visitors (guests)** — Browse articles, doctors and health-check packages before they sign up.

## Process {steps}
1. **Map the features** — Grouped a large feature list into clear areas: Home, Health, Doctors, Exercise and membership, each with its own folder in the app.
2. **Design the screens** — Designed Home with a member card and quick menu, the health dashboard, timelines and the sign-in and consent flow.
3. **Build in Flutter** — Built the app feature by feature, connected to the hospital API, phone health data and video calling.
4. **Refactor to BLoC** — Moved screen state from setState to BLoC/Cubit on a refactor branch, with written regression test cases run on an iOS simulator and an Android emulator.
5. **Security-first plan for 2.0** — Wrote an upgrade plan based on OWASP mobile and API standards and Thai PDPA, so the next version ships on a new, safer v2 API.

## User Flow
A new member goes from first launch to daily use in a few short, clear steps; returning members unlock straight into Home.

![Member journey from first launch to daily use](projects/srisawan-health-app/flow.svg)

## Wireframes {gallery}
Low-fi boards redrawn from the real screens in the app.

![Home, health dashboard and telemedicine call](projects/srisawan-health-app/wf-1-home-health.svg)
![Queue tracking, rewards and vaccine timeline](projects/srisawan-health-app/wf-2-queue-rewards.svg)
![Phone OTP sign-in, passcode and PDPA consent](projects/srisawan-health-app/wf-3-sign-in.svg)

## Design System
Srisawan Health is used by hospital members of every age, often while they are thinking about their own health, so
it needed to feel calm and trustworthy rather than clinical. The hospital's teal does most of the work — headers,
buttons, active tabs — with a deeper teal for gradients and a pale teal wash behind cards. Each health-check
package category gets its own two-tone gradient (coral for heart, violet for cancer, amber for diabetes and so on)
so packages can be told apart at a glance, while coral and emerald also carry warnings and good results.

**IBM Plex Sans Thai** sets every screen: its open, even Thai letterforms stay readable for lab values, dates and
small labels, and several screens let members make the text bigger. **IBM Plex Mono** is kept for the live
heart-monitor screen, where the beat count and timer need steady, technical-looking numbers. Shapes are soft but
not playful — 12px inputs and buttons, 16px cards and 20px for larger cards and sheets.

```design
{
  "colors": [
    { "name": "Srisawan teal", "hex": "#3997A6", "role": "Primary — headers, buttons, active tabs" },
    { "name": "Deep teal", "hex": "#2B7A87", "role": "Gradients and pressed states" },
    { "name": "Lagoon", "hex": "#1EA7C2", "role": "Accent — health packages and X-ray timeline" },
    { "name": "Teal mist", "hex": "#E8F5F7", "role": "Card and icon backgrounds" },
    { "name": "Cloud", "hex": "#F4F8FA", "role": "Page background" },
    { "name": "Night ink", "hex": "#0F1E2D", "role": "Main text" },
    { "name": "Coral", "hex": "#FF6B6B", "role": "Errors, alerts, heart category" },
    { "name": "Emerald", "hex": "#10B981", "role": "Success and healthy results" }
  ],
  "gradient": { "name": "Brand teal — health-check package cards", "css": "linear-gradient(135deg, #3997A6, #2B7A87)" },
  "fonts": [
    { "family": "IBM Plex Sans Thai", "google": "IBM Plex Sans Thai:wght@400;600", "weight": 600, "role": "Headings and UI — Thai and English", "sample": "Srisawan Health" },
    { "family": "IBM Plex Sans Thai", "google": "IBM Plex Sans Thai:wght@400;600", "weight": 400, "role": "Body text", "sample": "ปรับขนาดตัวอักษรในหน้านี้" },
    { "family": "IBM Plex Mono", "google": "IBM Plex Mono:wght@700", "weight": 700, "fallback": "ui-monospace, monospace", "role": "Live heart-monitor numbers", "sample": "Cardiac Alert · Live" }
  ],
  "radius": [12, 16, 20]
}
```

## Key Features
- **Health dashboard** — Steps, workouts, body composition, nutrition with food logging and air quality; syncs with Apple Health / Health Connect.
- **Telemedicine** — Video visits with a doctor.
- **Queue tracking** — Scan the QR code on a paper queue ticket and follow it in the app, with active and past queues.
- **Membership** — Points, rewards, coupons, cash vouchers, point transfers and a points-expiry view.
- **Medical timelines** — Vaccine and X-ray timelines, lab graphs and medical history.
- **Doctors and content** — Search doctors by specialty, see schedules, read articles, take health assessments and buy health-check packages.
- **Secure sign-in** — Phone OTP or social login, passcode with Face ID / fingerprint, and a consent page with one checkbox per purpose.

## How It's Built
A feature-first Flutter app with BLoC/Cubit for state, talking to a PHP REST API. The refactor and the 2.0 plan
are documented with test cases so each release can be checked the same way.

- Flutter & Dart, flutter_bloc (BLoC / Cubit)
- PHP REST API with MySQL
- Firebase for push notifications
- Agora for video calls
- health package for Apple Health / Health Connect, local_auth for Face ID / fingerprint
- Hive for offline cache and flutter_secure_storage for sensitive data on the device
- Syncfusion and fl_chart for charts; iOS Live Activity for workout tracking

## Outcome
- Version 1.5.3 is the current release on iOS and Android.
- The move from setState to BLoC/Cubit was completed on the refactor branch and checked with written regression test cases.
- Version 2.0 is planned around a new v2 API and a security checklist based on OWASP MASVS / ASVS and PDPA.

## Reflection
This project taught me that a "simple" health app is mostly about what you hide: the feature list is huge, so
Home has to stay calm. I also learned to treat privacy as part of the design, not a legal page at the end —
clear consent and a strong sign-in flow are what make people comfortable linking their records.
