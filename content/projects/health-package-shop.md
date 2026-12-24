---
title: Health Package Shop
zone: web
client: Srisawan Hospital
year: 2026
role: Full-stack Developer
summary: An online shop for health check-up packages — pick a package, pay online, get a coupon for each person and book a time at your branch.
tags: [Laravel, Tailwind, Omise, Docker]
order: 2
---

## Overview
Health Package Shop is the hospital's online store for health check-up packages. Visitors browse
packages by category, buy for themselves or for family members, pay online, and receive one
check-up coupon per person. Each coupon is then used to book a date and time at the branch
they prefer.

Behind the shop is an admin back office for the team that runs it: packages, categories,
branches and their time slots, orders, coupons, promo codes, appointments and reports. The goal
was to turn "buying a check-up" into a short, self-service journey while giving staff one place
to follow every order through to the day of the visit.

## The Problem {cards}
- **Buying and booking were separate** — A package is only useful once there is an appointment, so the purchase had to lead straight into choosing a branch and a time.
- **One order, several people** — Families often buy check-ups together, so every person needs their own details, coupon and appointment.
- **Many ways to pay** — Visitors expect cards, PromptPay QR, mobile banking and e-wallets, and staff need to reconcile all of them afterwards.
- **Hard to follow up** — Staff need to see payment status, coupon use and appointments per branch without digging through separate lists.

## Goals
- Make the path from package to booked appointment short and clear on a phone.
- Support several examinees in one order, each with their own coupon.
- Offer the common Thai online payment methods through one payment gateway.
- Give staff a back office with role-based permissions and exportable reports.

## Users {cards}
- **Customers** — want to compare packages, pay quickly, and pick a convenient branch and time, without calling the hospital.
- **Shop and branch staff** — manage packages, prices, time slots and promo codes, and update orders and appointments.
- **Finance and managers** — need transaction, coupon and reconciliation reports they can open in Excel.

## Process {steps}
1. **Mapping the journey** — Broke the purchase into its real stages: package → cart → checkout → payment → coupon → appointment, and modelled orders, order persons, coupons and time slots around it.
2. **Designing a short checkout** — Split checkout into three steps (buyer, examinees, tax-invoice details) with a running summary, PDPA consent and promo codes.
3. **Connecting payments** — Integrated Omise for cards, installments, PromptPay QR, mobile banking and wallets, with webhooks confirming payment and a 15-minute payment window.
4. **Coupons and booking** — Generated a coupon for each examinee after payment, sent by email and SMS, and built the booking page on branch time slots.
5. **Back office** — Built the admin with per-menu permissions (view, create, edit, export), an appointment calendar, audit and mail logs, and Excel exports.
6. **Growing from an earlier version** — Started from a smaller first version of the shop, then added reports and user management with permissions in the current app.

## User Flow
The customer journey runs from browsing to a booked appointment, with order lookup for anyone who comes back later.

![Customer flow: browse, package, cart, checkout, pay, coupons, book a slot, look up the order](projects/health-package-shop/flow.svg)

## Wireframes {gallery}
Low-fidelity layouts of the main screens, drawn from the pages in the app.

![Home, package detail and the 3-step checkout on mobile](projects/health-package-shop/wf-1-shop.svg)
![Payment methods, coupons per examinee and booking a time slot](projects/health-package-shop/wf-2-pay-book.svg)
![Admin back office: appointment calendar with day detail](projects/health-package-shop/wf-3-admin.svg)

## Design System
Buying a health check-up should feel clean and trustworthy, a bit like a calm pharmacy counter rather than a busy
sale page. The shop uses the hospital's own teal as its one action colour, so buttons, prices and the next step are
always easy to spot, and pairs it with a soft gold for premium touches like featured packages and the order lookup.
Everything else stays on white and light grey cards, with green and red kept only for paid and failed states.

**Noto Sans Thai** carries the whole site, chosen so long Thai package names, prices and form labels stay clear on a
phone for every age group, from the person buying to the parents they are buying for. Shapes are friendly but
tidy: 12px cards, 16px panels and pill badges for the cart count and coupon status.

```design
{
  "colors": [
    { "name": "Hospital teal", "hex": "#1EA7C2", "role": "Primary — buttons, links, prices" },
    { "name": "Deep teal", "hex": "#178A9E", "role": "Hover and pressed states, gradient end" },
    { "name": "Teal mist", "hex": "#E0F5F9", "role": "Tints — selected cards, soft highlights" },
    { "name": "Gold", "hex": "#CAA064", "role": "Accent — featured packages, premium touches" },
    { "name": "Champagne", "hex": "#F5EAD8", "role": "Soft gold fills — badges and banners" },
    { "name": "Paper", "hex": "#F9FAFB", "role": "Background behind white cards" },
    { "name": "Ink", "hex": "#1F2937", "role": "Text — headings and body" },
    { "name": "Alert red", "hex": "#EF4444", "role": "Errors, failed payments, required fields" }
  ],
  "gradient": { "name": "Primary buttons and headings", "css": "linear-gradient(135deg, #1EA7C2, #178A9E)" },
  "fonts": [
    { "family": "Noto Sans Thai", "google": "Noto Sans Thai:wght@400;600;700", "weight": 600, "fallback": "sans-serif", "role": "All text — Thai and English", "sample": "แพ็กเกจตรวจสุขภาพ · คูปองของฉัน" }
  ],
  "radius": [8, 12, 16, 999]
}
```

## Key Features
- **Package catalogue** — categories, recommended packages, check-up item lists and free extras bundled with a package.
- **Cart and 3-step checkout** — buyer details, one form per examinee, optional tax invoice with Thai address lookup, PDPA consent and promo codes.
- **Online payment** — cards, installments, PromptPay QR, mobile banking and e-wallets through Omise, confirmed by webhook.
- **Coupon per examinee** — issued after payment and sent by email and SMS; each coupon opens its own booking page.
- **Branch appointments** — pick a branch, date and free time slot generated from each branch's schedule.
- **Order lookup** — find an order again by order number, email or phone.
- **Admin back office** — dashboard, packages, orders, coupons, promo codes, branches, appointment calendar, settings, users with permissions, and Excel reports (transactions, coupons, reconciliation).

## How It's Built
A server-rendered Laravel app with a small JSON API behind the interactive parts (cart, checkout,
payment, time slots), packaged in Docker.

- Laravel 12 (PHP 8.2), Blade views, Sanctum
- Tailwind CSS 4 and Vite
- Omise payment gateway with webhooks
- Laravel Excel for exports, QR code generation
- Jobs and event listeners for coupons, email and SMS notifications
- MySQL, Docker

## Outcome
The shop covers the whole path from choosing a package to a booked appointment, with a back
office for staff and Excel exports for finance. It grew out of a smaller first version, which
did not yet have reports or user management, into a single Laravel 12 application.

## Reflection
The trickiest part was not the payment itself but everything around it: one order holding
several people, and a coupon that has to become an appointment later. Modelling those steps
clearly first made both the customer screens and the admin much easier to build. Next time I
would test the checkout with real customers earlier.
