---
title: Hospital Internal Tools
zone: web
client: Srisawan Hospital
year: 2026
role: Full-stack Developer
summary: A family of small web apps for the hospital's daily work — documents and e-signatures, KPIs, stock checks, doctor schedules, reminder calls and more — all built on one shared stack.
tags: [PHP, JavaScript, MySQL, Docker]
order: 5
---

## Overview
Instead of one big system, the hospital's day-to-day work runs on a family of small web apps:
DIGIDOC for documents and approvals, KPI management, document control for package requests,
doctor scheduling and notifications, Smart Stock, a reminder-call worklist, surgical case cost
tracking and many more. Each tool is small and focused on one team's job.

What ties them together is a shared foundation: one Docker stack, one login, one permission
system that decides which apps and menus each person sees, and one page shell (top bar,
sidebar, breadcrumb, footer). That makes it possible to build a new tool quickly while staff
still feel they are using one familiar system.

## The Problem {cards}
- **Many teams, many small needs** — Before these tools, a lot of this work lived in forms, spreadsheets and call lists — too small for a big system, but too important to ignore.
- **Approvals with many steps** — Documents need several signatures in order, and people need to see who has a document at any moment.
- **Different tools, different logins** — Without a shared base, every new tool would bring its own login, menu and look.
- **Keeping it maintainable** — One developer looking after many apps needs them deployed and structured the same way.

## Goals
- Give each team a focused tool for its own workflow.
- Share login, permissions, layout and deployment across every app.
- Let staff configure things like forms and approval flows without code.
- Keep each tool small enough to change safely on its own.

## Users {cards}
- **Staff in every department** — create documents, sign approvals, count stock, log reminder calls and record their KPIs.
- **Department heads and managers** — approve documents, follow KPIs across years and read reports.
- **Specific teams** — medical staff coordinators for doctor schedules, and the teams that track surgical case costs and package requests.

## Process {steps}
1. **One shared stack** — Set up a single Docker stack (Nginx, PHP-FPM, MySQL, plus small Node and Python services and mail) that every app runs on.
2. **Shared shell and permissions** — Built common page partials and a Permission app where apps, groups, menus and users are managed, so the sidebar shows each person only their apps.
3. **Tool by tool** — Built each tool around one team's real workflow, starting with its list or worklist screen and the form behind it.
4. **Configurable workflows** — For DIGIDOC, built a form-template builder and a flow builder, so new document types and approval chains are set up by staff.
5. **Refactoring as tools grow** — Revisited older parts, for example moving DIGIDOC signatures out of the database into organised image files with one class responsible for their paths.

## User Flow
DIGIDOC is the largest tool in the family; this is its path from a template to a signed document.

![DIGIDOC flow: form template, approval flow, new document, approvers sign, track status, done](projects/hospital-internal-tools/flow.svg)

## Wireframes {gallery}
Low-fidelity layouts drawn from the real screens of three of the tools.

![DIGIDOC: documents waiting for approval and the signing panel](projects/hospital-internal-tools/wf-1-digidoc.svg)
![KPI management: comparing KPI groups across years](projects/hospital-internal-tools/wf-2-kpi.svg)
![The shared page shell, here holding the appointment reminder-call worklist](projects/hospital-internal-tools/wf-3-shell.svg)

## Design System
These tools are used all day by hospital staff, so the shared look aims to be quiet, familiar and the same in every
app. The page shell is built on an admin template, re-themed with the hospital's own colours: a navy-to-teal top bar
with a thin gold line, a teal theme colour for buttons and active menus, and a light grey workspace so tables and
forms stay the focus. Green, amber and red are kept for status — approved, waiting and rejected.

**IBM Plex Sans Thai**, self-hosted in several weights, is the house font, chosen so dense Thai tables, menu names and
document titles stay readable for staff of all ages on older office screens. The shell also had to run on very old
browsers, so it relies on plain colours and simple shapes: 5–12px corners on cards and inputs and pill badges.

```design
{
  "colors": [
    { "name": "Theme teal", "hex": "#3997A6", "role": "Primary — buttons, active menu, links" },
    { "name": "Harbour navy", "hex": "#123F6E", "role": "Top bar and footer — start of the brand gradient" },
    { "name": "Gold", "hex": "#CAA064", "role": "Secondary — highlights and badges" },
    { "name": "Gold line", "hex": "#E3C286", "role": "Hairline under the top bar, small accents" },
    { "name": "Workspace", "hex": "#F6F7F9", "role": "Background behind cards and tables" },
    { "name": "Ink", "hex": "#2F2F3B", "role": "Body text" },
    { "name": "Approved", "hex": "#54BA4A", "role": "Success — approved, done" },
    { "name": "Rejected", "hex": "#FC4438", "role": "Danger — rejected, delete" }
  ],
  "gradient": { "name": "Top bar — navy into teal", "css": "linear-gradient(100deg, #123F6E 0%, #1A6D8F 50%, #27A3B2 100%)" },
  "fonts": [
    { "family": "IBM Plex Sans Thai", "google": "IBM Plex Sans Thai:wght@400;500;600", "weight": 500, "fallback": "sans-serif", "role": "All text — menus, tables, forms", "sample": "Applications · เพิ่มกลุ่มสิทธิ์" }
  ],
  "radius": [5, 10, 12, 999]
}
```

## Key Features
- **DIGIDOC** — form templates, an approval-flow builder, documents with attachments, step-by-step approval with drawn signatures, and reports.
- **KPI management** — KPIs by year, a personal dashboard for each user, trends across years, and permissions for who manages what.
- **Document control** — controlled request forms for check-up package items, with a dashboard and reports.
- **Doctor scheduling and notifications** — doctors, job types and roles, monthly schedule tables and timelines, unavailable days, and LINE notifications for doctors.
- **Smart Stock** — floor stock per location from an Excel / CSV base file, item codes, and stock checks that compare counted value with the base stock.
- **Reminder-call worklist** — appointments synced by a scheduled job into a call list with statuses and a report.
- **Surgical case cost tracking** — estimated versus actual costs per case, insurance coverage and pre-authorisation, with Excel export.

## How It's Built
Each app is a small PHP + JavaScript module inside one shared codebase and Docker stack, reusing
the same partials, assets and permission checks.

- PHP (PDO) and JavaScript / jQuery
- Bootstrap-based admin theme shared by all apps
- MySQL
- Docker: Nginx, PHP-FPM, MySQL, phpMyAdmin, plus Node and Python services
- Cron jobs for syncing and notifications, Composer packages where needed

## Outcome
Many internal apps now share one stack, one login, one permission system and one layout,
so a new tool starts from a working base rather than from scratch. DIGIDOC moved document
approvals and signatures onto the web, with forms and flows configured by staff.

## Reflection
Small tools are quick to build, but only stay easy to look after when they share the same
foundations. Looking back, I would pull common pieces such as tables, filters and status
badges into shared components earlier, because many tools ended up solving the same UI
problems in slightly different ways.
