---
title: CRM & Customer Care
zone: web
client: Srisawan Hospital
year: 2026
role: Full-stack Developer
summary: The hospital's CRM — memberships and points, insurance agents, Kids Club rewards and care follow-ups in one consistent back office.
tags: [PHP, MySQL, n8n, Docker]
order: 4
---

## Overview
The CRM is the back office the hospital's customer-care teams use every day. It brings
together Smart Membership (member cards, points and rewards), Smart Insurance (insurance agents,
their referrals and points), Kids Club point redemption and Personalized Care follow-ups,
so staff can see a person's relationship with the hospital in one place.

It matters because these programmes touch the same people: a member may also be referred by
an insurance agent or followed up by the care team. Keeping them in one system — with one
design language, one permission model and shared APIs — lets each team work faster and lets
other hospital systems ask the CRM who a person is.

## The Problem {cards}
- **One person, many programmes** — The same person can be a member, an agent's referral or a care-programme customer, and staff need to see that when they talk to them.
- **Points that must expire fairly** — Every point batch lasts 12 months, so balances, reminders, redemptions and reports all had to agree on what is left and when it expires.
- **Repetitive approvals** — Before the auto-approve jobs, new members and visit points waited for staff to approve them by hand each day.
- **Referrals by phone** — Insurance agents often told staff about an incoming customer by phone or chat, so the care team had nothing to prepare from.

## Goals
- One back office with a consistent UI for every module and team.
- One shared calculation for point balances and expiry, used everywhere.
- Automate routine jobs safely, with a dry-run mode and logs staff can read.
- Open read-only APIs so reporting and call-centre systems can use CRM data without copying it.

## Users {cards}
- **Membership and customer-care staff** — register and approve members, record visits, adjust and redeem points, and answer members' questions.
- **Insurance agent coordinators** — approve agents, manage companies and offices, and record case referrals from agents.
- **Managers and other systems** — read dashboards and reports, and pull data through the Data API and Person Lookup API.

## Process {steps}
1. **Project rules first** — Wrote a project rules document covering UI standards (searchable selects, required-field labels, Thai Buddhist-era date picker, server-side tables, one alert style), database change policy and a two-round review before anything is done.
2. **Modular structure** — Built a small PHP framework (router, controllers, models, views, middleware) and split features into membership, insurance, Kids Club, personalized care, API and scheduled-job modules.
3. **Writing down the business rules** — Documented tricky rules such as point expiry and member auto-approval as shared agreements, so the code, the documents and the job descriptions stay in step.
4. **Automation** — Added a scheduled-jobs screen with logs; jobs are triggered by n8n on a timetable and start in dry-run mode so results can be checked before they go live.
5. **Light and dark theme** — Moved colours into shared CSS variables and checked every page and modal for text contrast in both themes.
6. **Deploy guides** — Wrote step-by-step deployment guides for each release, with SQL files reviewed and run by a person rather than applied automatically.

## User Flow
The membership points lifecycle, which the expiry rules and scheduled jobs are built around.

![Points lifecycle: register, approve, member card, earn points, redeem, expiry notice, deduct](projects/crm-customer-care/flow.svg)

## Wireframes {gallery}
Low-fidelity layouts based on the real CRM screens.

![Members list with status tabs, filters and the register form](projects/crm-customer-care/wf-1-members.svg)
![Member points with the expiring-points tab and point batches](projects/crm-customer-care/wf-2-points.svg)
![Smart Insurance: approved agents and the case-referral form](projects/crm-customer-care/wf-3-referral.svg)

## Design System
The CRM is a working back office that several teams use every day, so the look is calm and consistent rather than
decorative: one design language across membership, insurance, Kids Club and care modules. A clinical teal is the
primary colour for buttons, modal headers and active states, with a warm gold as the secondary for less important
actions. Green and red are kept for meaning — approved, rejected, points going down — on soft tinted badges with a
label, so status never depends on colour alone.

All text uses **IBM Plex Sans Thai**, chosen so long Thai names, dates and point figures stay clear in dense tables
and forms. Shapes are quiet: 8–12px corners on inputs, buttons and cards, 20px on badges, light grey panels and soft
borders. Every colour lives in a shared CSS variable with a dark-mode value, so pages and modals switch to dark cards
and light text without breaking contrast.

```design
{
  "colors": [
    { "name": "Clinic teal", "hex": "#3997A6", "role": "Primary — buttons, modal headers, active states" },
    { "name": "Gold", "hex": "#CAA064", "role": "Secondary — less important actions" },
    { "name": "Light grey", "hex": "#F8F9FA", "role": "Background — panels and table stripes" },
    { "name": "Night card", "hex": "#262932", "role": "Dark mode — cards and modals" },
    { "name": "Charcoal", "hex": "#333333", "role": "Text — headings and body" },
    { "name": "Grey", "hex": "#6C757D", "role": "Secondary text and labels" },
    { "name": "Green", "hex": "#16A085", "role": "Status — approved, confirm" },
    { "name": "Red", "hex": "#E74C3C", "role": "Status — rejected, points going down" }
  ],
  "fonts": [
    { "family": "IBM Plex Sans Thai", "google": "IBM Plex Sans Thai:wght@400;600;700", "weight": 600, "role": "Headings — page and card titles", "sample": "รายการคะแนนสะสมล่าสุด" },
    { "family": "IBM Plex Sans Thai", "google": "IBM Plex Sans Thai:wght@400;600;700", "weight": 400, "role": "Body — tables, forms, badges", "sample": "ประวัติการใช้คะแนน · Points" }
  ],
  "radius": [8, 10, 12, 20]
}
```

## Key Features
- **Smart Membership** — member registration and approval, card types with eligibility criteria and upgrades, card benefits, visits that earn points, rewards, stores and promotions.
- **Point expiry** — 12-month batches, oldest points redeemed first, a reminder job before expiry, an overnight deduction job, and an expiry report tab.
- **Smart Insurance** — agent self-registration page, approval, agent dashboard, companies, offices and units, agent points, case referrals and reports.
- **Kids Club redemption** — staff redeem and refund Kids Club points from the CRM through an API shared with the Kids Club system.
- **Scheduled jobs** — job list, configuration and logs in the admin, triggered by n8n, with dry-run and per-run limits.
- **Data API and Person Lookup API** — read-only APIs with OAuth2 client credentials; reporting data comes from views with personal data removed by default.
- **Light / dark theme** — across insurance, membership and personalized-care pages, including charts.

## How It's Built
A modular PHP application with a shared UI kit, running in Docker alongside n8n for scheduling.

- PHP with a small in-house MVC core (router, middleware, controllers, models, views)
- MySQL, with reporting views for the Data API
- Bootstrap-based admin theme, Select2, DataTables (server-side), SweetAlert, ECharts
- PhpSpreadsheet for Excel exports
- n8n for scheduled jobs and workflows
- Docker

## Outcome
The CRM runs Smart Membership, Smart Insurance, Kids Club redemption and Personalized Care in
one system. The Data API is live in its first, read-only phase, and point expiry and member
auto-approval run as scheduled jobs with logs. Each release ships with its own deployment guide.

## Reflection
Writing the rules down — for the UI, for the database and for business logic like point expiry
— helped more than any single feature, because it kept many screens and jobs consistent. A small
detail I liked: staff did not read the red asterisk alone as "required", so every required
field now also says "(required)". I'd like to bring the same documented approach to the older
modules as they are updated.
