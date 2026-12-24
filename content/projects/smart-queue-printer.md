---
title: Smart Queue Printer
zone: mobile
client: Srisawan Hospital
year: 2025
role: Mobile Developer
summary: A small Flutter app that turns a phone or tablet and a pocket Bluetooth printer into a queue-ticket counter, with a QR code on every ticket.
tags: [Flutter, Bluetooth, QR Code]
order: 3
---

## Overview
Smart Queue Printer lets counter staff issue a patient's queue ticket from a phone or tablet and print it on a
portable Bluetooth thermal printer. Staff enter the visit number, pick the queue type and the department, check a
preview, and a ticket with a big queue number and a QR code comes out.

It is a small tool, but it sits at the very first moment of a hospital visit. The aim was to make it fast enough
for a busy counter and clear enough that nobody prints the wrong ticket.

## The Problem {cards}
- **Tied to one spot** — The brief was to print tickets without a PC or a fixed printer, so a counter can be set up anywhere.
- **Several kinds of queue** — Appointments, walk-ins and urgent cases need different queue letters, and each department has its own line.
- **Paper is easy to waste** — A wrong ticket means reprinting and confusing the patient, so staff need to check before printing.
- **Bluetooth can be fiddly** — Pairing a printer every morning, or losing the connection mid-shift, slows the counter down.

## Goals
- Issue a ticket in a few taps, one-handed.
- Make queue type and department impossible to miss.
- Show a preview and a confirm step before using paper.
- Pair the printer once and reconnect automatically after that.

## Users {cards}
- **Counter and registration staff** — Need to issue the right ticket quickly while talking to the patient.
- **Patients** — Need a clear ticket with a big number, their queue type and a QR code to scan for details.

## Process {steps}
1. **Define the ticket** — Decided what a ticket must show: hospital name, queue number, queue type, patient, HN, date in the Thai calendar, time and a QR code.
2. **Design the counter screen** — Laid the screen out as four numbered steps — VN, queue type, department, support service — with one big print button.
3. **Build the print pipeline** — Rendered the ticket as a Flutter widget, turned it into an image and sent it to the printer as ESC/POS commands, so Thai text and the logo print correctly.
4. **Handle the printer** — Built a settings screen to scan, connect and disconnect, saved the last printer, and added clear messages for Bluetooth permission and print errors.

## User Flow
Once the printer is paired, issuing a ticket is a straight line from visit number to a printed QR ticket.

![Issuing a queue ticket at the counter](projects/smart-queue-printer/flow.svg)

## Wireframes {gallery}
Low-fi boards drawn from the app's three screens and the printed ticket.

![Issue a ticket, confirm dialog and the printed 58 mm ticket](projects/smart-queue-printer/wf-1-issue-ticket.svg)
![Printer settings while searching and when connected](projects/smart-queue-printer/wf-2-printer-settings.svg)

## Design System
Smart Queue Printer lives on a busy registration counter, so the screen is plain and high-contrast: white cards on a
pale slate background, with the hospital's teal for the header, the selected department and the big print button.
The three queue types each own one strong colour — amber for walk-in (W), blue for appointment (A) and red for
urgent (E) — so staff can see at a glance which kind of ticket they are about to print.

There is no custom typeface: the app asks for Sarabun but does not bundle it, so phones show **their own system
font** (SF Pro / Roboto with the system Thai font), which keeps labels crisp and quick to load. On the printed
58 mm ticket the queue number is set very large in black, because thermal paper only prints one colour. Corners are
12px for inputs and buttons, 16px for cards and fully round for status pills, and the teal header has a soft curved
bottom edge.

```design
{
  "colors": [
    { "name": "Srisawan teal", "hex": "#3997A6", "role": "Primary — header, selection, print button" },
    { "name": "Deep teal", "hex": "#2C7A86", "role": "Header gradient" },
    { "name": "Mint", "hex": "#F0FDFA", "role": "Selected options" },
    { "name": "Paper", "hex": "#F8FAFC", "role": "Page background" },
    { "name": "Slate ink", "hex": "#1E293B", "role": "Main text" },
    { "name": "Amber", "hex": "#F59E0B", "role": "W — walk-in queue" },
    { "name": "Blue", "hex": "#3B82F6", "role": "A — appointment queue" },
    { "name": "Red", "hex": "#EF4444", "role": "E — urgent queue, errors" }
  ],
  "gradient": { "name": "Counter header", "css": "linear-gradient(135deg, #3997A6, #2C7A86)" },
  "fonts": [
    { "family": "SF Pro / Roboto (system)", "weight": 600, "fallback": "system-ui, sans-serif", "role": "UI — Thai and English labels", "sample": "ระบบปริ้นคิวคนไข้" },
    { "family": "SF Pro / Roboto (system)", "weight": 600, "fallback": "system-ui, sans-serif", "role": "Queue number on the printed ticket", "sample": "A042" }
  ],
  "radius": [12, 16, 999]
}
```

## Key Features
- **Four-step counter screen** — Visit number, queue type (A appointment, W walk-in, E urgent), department and support services such as finance and pharmacy.
- **Waiting count per department** — Each department card shows how many people are waiting or that it is free.
- **Preview and confirm** — A confirm dialog shows the queue number, VN, name and type before printing.
- **QR ticket** — Large queue number, patient details, Thai-calendar date and a QR code to scan for details.
- **Bluetooth printer settings** — Scan, connect and disconnect, with automatic reconnect to the last printer.
- **Clear status** — A printer status in the header and friendly messages when Bluetooth is off or printing fails.

## How It's Built
A single-purpose Flutter app with Provider for the Bluetooth state. The ticket is drawn as a normal Flutter widget,
captured as an image and printed as a raster, which keeps Thai fonts and the logo sharp on a thermal printer.

- Flutter & Dart, Provider
- flutter_blue_plus for Bluetooth Low Energy, permission_handler
- esc_pos_utils and image for ESC/POS raster printing
- qr_flutter for the QR code
- shared_preferences to remember the last printer

## Outcome
- Version 1.0 runs the full flow: pair a printer, issue a ticket, preview, confirm and print with a QR code.
- Departments and queue numbers are sample data on the device for now; connecting them to the hospital's queue system is the next step.

## Reflection
Designing for a counter taught me to count taps and think about the person on the other side of the desk. The
hardest part was not the UI but the printer — rendering the ticket as an image was the simple trick that made
Thai text print reliably.
