---
title: Personalized Care — Staff Workflow UX
zone: uxui
client: Srisawan Hospital
year: 2026
role: Developer
summary: Turning a paper hand-over form, a paper service card and eight disagreeing reports into one calm workflow for the Customer Care team.
tags: [Workflow Design, Requirements, UAT, Dashboard]
order: 2
---

## Overview
Personalized Care is a module in the hospital's CRM for customers the Customer Care team chooses to look
after personally. They may be members or not, patients or not. The team cares for them on the day they
visit, follows up afterwards, and remembers what each person prefers for next time.

The hospital system stores notes per visit, so looking back across visits is awkward. This module is the
team's long-term memory: one file per person, a daily worklist, and screens that follow the paper forms the
team already used. The team started recording real data in it on 11 November 2026.

## The Problem {cards}
- **Requests on paper** — "Please look after this customer" arrived on a paper hand-over form, and after each visit staff wrote on a paper service card that an admin then had to key in.
- **History split by visit** — Hospital records are tied to each visit number, so seeing what happened across visits was slow, and notes could be lost if a new hospital number was opened.
- **Numbers that disagreed** — Eight Excel reports on four pages counted in different ways (per visit number versus per person per day), so a chart and its file did not always match.
- **Who needs me today?** — With hundreds of customers shared by a small team, there was no single place to see today's work, and a customer without a caretaker could slip through.

## Goals
- Register each person once, with duplicate checks across the module, membership and hospital patients.
- Make the screens follow the paper forms staff already know, using the names the team agreed on.
- Answer "who do I care for today?" on one worklist.
- One dashboard where every chart and every Excel file come from the same rows.

## Users {cards}
- **Customer Care staff** — Care for customers on the day; need preferences, alerts and history before the customer walks in.
- **Admins** — Key in the service card after every visit; need a fast form that is hard to get wrong.
- **Team lead and management** — Check every day that nobody was missed, and pull monthly reports that match the dashboard.

## Process {steps}
1. **Requirements from meetings** — Turned meeting recordings and the paper forms into seven requirement groups, marked every unclear point as "interpreted", and confirmed them in three rounds of questions before building.
2. **Fit with what exists** — Checked each requirement against the CRM's data and code, so identity stays read-only in membership and staff never type the same thing twice.
3. **Agree on words and flow** — Wrote a simple flow for the team (intake, day before, visit day, after the visit) and fixed the names of pages and buttons with them.
4. **Follow the paper** — Built the hand-over request and its printed sheet on the paper form's layout, and the care record on the service card's Customer Care section.
5. **Two UAT rounds** — Walked through the real daily process screen by screen, first on test data, then on a production-sized copy, and fixed what was found the same day.
6. **Redesign the reports** — Replaced eight reports on four pages with one dashboard, one filter bar and three reports.

## User Flow
One customer's path through the team's day, from intake to the monthly report.

![Customer Care flow: intake, add customer, hand-over request, printed sheet, day before, visit day, care record, dashboard](projects/personalized-care-ux/flow.svg)

## Wireframes {gallery}
Low-fi versions of the three screens the team uses most, drawn from the module's real pages.

![Worklist — tabs, one shared filter bar, a banner for customers without a caretaker and one main button per row](projects/personalized-care-ux/wf-1-worklist.svg)
![Care file next to the care record form that mirrors the paper service card](projects/personalized-care-ux/wf-2-care-file.svg)
![Dashboard — shared filters, birthdays, key numbers and an Excel button on every chart](projects/personalized-care-ux/wf-3-dashboard.svg)

## Design System
Personalized Care lives inside the hospital's CRM, so it had to feel like part of the same system — calm, clinical
and quick to scan for staff who keep it open all day. A teal from the CRM theme leads: main buttons, active filters
and the selected tab, with a pale teal tint behind cards and chosen options. A warm pink is kept for the human side —
the heart icon and "care" actions — so personal details stand out from routine admin work. Green and red only show
care status and alerts, always next to a label.

Text uses **IBM Plex Sans Thai**, the CRM's own typeface, chosen so Thai names, notes and preferences read clearly
in dense tables and forms. Shapes stay modest — 8–12px corners on inputs, buttons and cards, 20px on soft chips —
with light grey borders instead of heavy shadows, and every colour has a matching dark-mode value so the module follows the CRM's dark mode.

```design
{
  "colors": [
    { "name": "Care teal", "hex": "#3997A6", "role": "Primary — main buttons, active filters, focus" },
    { "name": "Deep teal", "hex": "#2C7B88", "role": "Links and teal text on white" },
    { "name": "Teal mist", "hex": "#DFF1F3", "role": "Tints — selected options and soft panels" },
    { "name": "Heart pink", "hex": "#E83E8C", "role": "Accent — heart icon, care actions" },
    { "name": "Paper", "hex": "#F7F9FA", "role": "Background — soft panels behind white cards" },
    { "name": "Ink", "hex": "#1F2D3D", "role": "Text — headings and card titles" },
    { "name": "Slate", "hex": "#5B6B7A", "role": "Secondary text and table headers" },
    { "name": "Alert red", "hex": "#C0392B", "role": "Status — overdue, danger links" }
  ],
  "fonts": [
    { "family": "IBM Plex Sans Thai", "google": "IBM Plex Sans Thai:wght@400;600;700", "weight": 700, "role": "Headings — page and card titles", "sample": "แดชบอร์ด Personalized Care" },
    { "family": "IBM Plex Sans Thai", "google": "IBM Plex Sans Thai:wght@400;600;700", "weight": 400, "role": "Body — tables, forms and notes", "sample": "แผนการดูแล · รายการติดตาม" }
  ],
  "radius": [8, 10, 12, 20]
}
```

## Testing
Two user-acceptance rounds walked through the team's real daily process — adding a customer, taking a
hand-over request, recording care, using the care file, printing and reporting.

- **Round 1 (11 Nov 2026, test data)** — Most of the flow worked as specified: duplicate checks, required fields, hand-over statuses, both printed sheets, care records, the care file and every Excel report.
- **What it caught** — A care record made from a hand-over was counted twice; new customers with no caretaker were invisible on everyone's worklist; a starred preference became a warning; reopening a request kept old results. All were fixed and re-checked the same day.
- **What changed in the design** — A banner now says how many customers have no main caretaker, with a link to them, and the worklist includes unassigned customers by default. The request section "received by" became "caretaker", filled in from the actual care record.
- **Round 2 (13 Nov 2026, production-sized copy)** — Confirmed the fixes and found a few more: a "no answer" call counted as cared for, hand-over rows missing a "view result" link, and a request changing owner when notes were prepared before the visit. The first three were fixed and re-checked.
- **What the real data showed** — Real records were rarely linked to the day's visit, so the visit-based view showed them as not cared for — a training point for the team, not only a bug.
- **Not tested yet** — Role permissions, printing on real paper, phones and tablets, and the oldest office browsers.

## Key Features
- **Add Customer** — Branch, hospital-number search and only the fields that matter; required fields are outlined in red. Same name and phone is blocked; same name with a different phone asks for confirmation.
- **"Customer Care" hand-over** — Find or add the customer, who referred them, what they need (with "Other" as free text), a visit date or "no date yet" and urgency; prints in two versions.
- **Clear statuses** — Marking a request done asks what was done; cancelling asks why; reopening clears the old result and keeps it in the log.
- **Care file** — Three tabs (overview, plan and follow-ups, history), alerts on the header every time (do not call, allergies, cautions), main and backup caretakers, preferences, emergency contacts, and pause or resume with a reason.
- **Care record from the service card** — Caretaker and at least one topic are required only when the customer was reached; a starred special request becomes a preference; a follow-up date creates the next task.
- **Worklist** — Tabs for all, to do, hospital appointments and visits; the same filter bar as the customer list; cells are read-only text and each row has one labelled main button.
- **Dashboard and three reports** — One filter bar for every chart, a birthday strip, numbers compared with the previous period, and an Excel button on each chart that exports exactly the rows behind it.

## How It's Built
A module inside the hospital's existing PHP CRM. It writes only to its own database and reads membership
and hospital visit data read-only, linked by hospital and visit numbers.

- PHP (object-oriented, no framework) · MySQL
- Live hospital appointment data from the HIS API
- One shared Excel format: raw table with filters, summary below
- Print layouts in CSS only (hand-over sheet, care result, care document)
- Light and dark themes; CSS and JS kept compatible with older office browsers

## Outcome
- The team started recording real data in the module on 11 November 2026.
- The paper hand-over form and the service card's Customer Care section now live in the system, with printable versions that match the paper layout.
- Eight Excel reports on four pages became three reports, all on one dashboard with one filter bar.
- Every issue from the first UAT round, and the most important ones from the second, were fixed and re-checked in the browser.

## Reflection
Management stressed "agree how we work before we build", and they were right — the early work done before
agreeing, like a first set of care topics, was exactly what had to be redone. Testing on a production-sized copy taught me something no
test data could: the hardest problems were habits, like not linking a note to the visit, not code.
