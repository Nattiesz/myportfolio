---
title: Fitness Room People Counter
zone: lab
client: Srisawan Hospital
timeline: Nov – Dec 2026
year: 2026
role: Full-stack & Computer Vision
summary: Fine-tuning an object-detection model on the hospital's own CCTV until it could count people in a gym with mirrors, machines and night-time infrared — then building the system around it.
problem: An off-the-shelf detector counted mirrors, machines and dark corners as people, so the room's hourly usage couldn't be trusted.
built: A data and training loop for RT-DETR — frame pulling, labelling and review tools, hard-example mining, held-out testing — plus the counting worker, pages and API.
result: Six training rounds took validation mAP50 from 0.839 to 0.919 and false counts in the empty room to almost zero; in a full-day check, 96% of frames were counted correctly.
tags: [Python, PyTorch, RT-DETR, Fine-tuning, OpenCV, Docker]
cover: projects/fitness-room-camera/cover.svg
order: 3
---

## Overview
The hospital's fitness room is booked by the hour and has a limit on how many members can train at once. This system
reads two existing CCTV cameras — one at the door, one inside the room — counts people with an object-detection model,
and fills in an hourly log that staff compare with bookings.

The hard part was the model. A detector trained on everyday photos (COCO) didn't understand this room: mirrors,
dark machines, afternoon sun and infrared at night. Most of this project was teaching it — with data from the room
itself — and proving each new model was really better before switching. All numbers below are from my own offline
evaluation on frames and clips held out from training.

## The Problem {cards}
- **Mirrors double people** — A wall of mirrors turns one person into two, especially when someone lies down or does push-ups.
- **Machines look like people** — Benches and machines behind the dumbbell rack were detected as people, with confidence up to 0.84.
- **Light changes all day** — Afternoon sun, dusk noise and night-time infrared each fooled the model in a different way.
- **People in hard poses** — Crouching, sitting on a machine in a dark corner, or standing behind someone else were easy to miss.

## The Training Loop {steps}
1. **Pull frames from the recorder** — Scripts pulled frames from the CCTV recorder across two weeks — 900 to start, then more for each round — at chosen times and intervals.
2. **Pre-label, then fix by hand** — The current model drew boxes first; I corrected every frame in a small web labelling tool I built. The first set had 651 people in 273 frames, and empty frames teach the model too.
3. **Split by day, not by frame** — Frames from the same day look almost identical, so whole days were kept for validation (127 frames) and later days were locked away as a test set that was never trained on.
4. **Fine-tune** — RT-DETR-x from COCO weights, keeping its 80-class head; AdamW, learning rate 2e-5, no warm-up, 15 epochs, 640 px, on an Apple-silicon GPU (2–3 hours a run).
5. **Test beyond mAP** — Each model was replayed through the real pipeline on held-out clips and empty-room sets, not just scored on validation.
6. **Mine what it got wrong** — Frames where the model was unsure or wrong became the next round's data: hard poses in round 3, empty-room "negatives" in round 4, a reviewed day's misses in round 5.

## Six Training Rounds
Every round was trained the same way and scored on the same validation days, so the curves can be compared directly.
Round 1 is missing because it collapsed — the library's default warm-up with a 1e-4 learning rate wrecked the
pretrained weights and validation mAP50 stayed between 0.05 and 0.18. Lowering the rate to 2e-5 with no warm-up fixed it.

![Validation mAP50 per epoch for training rounds 2 to 6, against the original COCO model at 0.839](projects/fitness-room-camera/training-curves.svg)

| Round | Added to training | Best mAP50 | Result |
|---|---|---|---|
| Original | — | 0.839 | Machines and reflections counted as people |
| 1 | 773 room frames | 0.18 | Failed: warm-up too strong |
| 2 | same frames, lower LR | 0.880 | Empty room at night: 15 false counts → 0 |
| 3 | 272 hard poses | 0.911 | Better on crouching and overlapping people; new failure in afternoon sun |
| 4 | 120 empty-room frames | 0.919 | Afternoon-sun false counts fixed |
| 5 | 72 reviewed misses | 0.913 | On par with round 4 on an untouched test day |
| 6 | 40 crowded frames (×3) | in training | Targets crowds, where people hide behind each other |

## How I Measured It
Validation mAP alone was misleading: round 3 scored higher than round 2 but, on a 10-minute clip of the **empty room
in afternoon sun**, it counted someone in **99 of 99 checks** — it had learned that "something behind the rack" is
often a person. Round 4 added 120 labelled frames from 3–6 pm, many with no people at all, and the same clip went
to **1 of 99**. So every candidate model went through four kinds of test before replacing the old one:

- **Held-out frames** — the validation days and a hand-labelled night set (41 frames), counted per frame.
- **Clip replay** — recorded clips run through the full pipeline (scene gate, mirror rule, 5-check median), compared with what really happened second by second.
- **Empty-room sets** — 192 frames plus clips from night, dusk and afternoon sun; the target is zero.
- **A full day, reviewed by eye** — one frame per minute from 9 am to midnight, checked in a review page I built. Round 4: **647 of 674 frames right (96%)** — every one of the 554 empty-room frames, including 356 in infrared, but only 93 of 120 frames with people, mostly missing someone seated in a dark corner.

Confidence thresholds were tuned the same way: a sweep from 0.30 to 0.60 kept daytime at 0.40, because raising it
removed the last false boxes but lost more real people; night uses 0.52.

## Beyond the Model
Some errors are cheaper to fix with rules than with data, so the model sits inside a small pipeline:

- **Mirror rule** — boxes whose feet fall inside a drawn mirror zone are dropped; a later version also drops boxes that are 75% inside the mirror with feet just past its edge, which removed 69 reflections in test clips without cutting the two real people walking past.
- **Night scene gate and part merging** — an infrared-only check, and half-body boxes merged into the full-body box around them.
- **Smoothing** — the room is counted every 2 seconds and the median of the last five checks is recorded, so one bad frame doesn't change the hour.
- **Door counting** — a person counts as entering only when their track disappears into the door zone while heading toward the door, tested against 24 simulated walking paths.

![The pipeline: door and room camera lanes from frame to RT-DETR, tracking and smoothing, into MySQL, the Monitor page and the API](projects/fitness-room-camera/pipeline.svg)

## The Product {gallery}
Around the model: a Python worker in Docker writes minute stats, hourly slots and events to MySQL; PHP pages in the
hospital portal show the hours and let staff draw zones; a JWT-protected REST API (OpenAPI 3.0) serves other systems.
Evidence photos are kept only when the room stays full, behind login, and deleted automatically.

![Staff flow: set up zones and rules, let it count, hourly slots fill in, key in bookings, read the status, check evidence, add a note](projects/fitness-room-camera/flow.svg)
![Screen map — Monitor: live camera, today's entries, hourly chart and the slot table with bookings and status](projects/fitness-room-camera/wf-1-monitor.svg)
![Screen map — Setting: rules, and drawing the tracking area and door zone on the camera image](projects/fitness-room-camera/wf-2-setting.svg)

## Design System
A monitor that stays open on a staff screen for hours should feel calm, not like a security console: frosted panels over
pale sage in the hospital's teal, with quiet status chips — teal for normal, gold for filling up, muted red for over the
limit. **Noto Sans Thai** keeps times and counts readable from across the desk.

```design
{
  "colors": [
    { "name": "Theme teal", "hex": "#3997A6", "role": "Primary — brand, live indicators" },
    { "name": "Deep teal", "hex": "#24616B", "role": "Buttons, links, emphasised text" },
    { "name": "Teal tint", "hex": "#CFE8EC", "role": "Icon tiles, soft fills" },
    { "name": "Glass", "hex": "#F7FBFB", "role": "Panel background" },
    { "name": "Ink", "hex": "#203E45", "role": "Headings and body text" },
    { "name": "Muted", "hex": "#5C7278", "role": "Secondary text, captions" },
    { "name": "Gold", "hex": "#CAA064", "role": "Warning — slot nearly full" },
    { "name": "Brick", "hex": "#B4414E", "role": "Over the room limit" }
  ],
  "fonts": [
    { "family": "Noto Sans Thai", "google": "Noto Sans Thai:wght@400;600;700", "weight": 700, "fallback": "Sarabun, sans-serif", "role": "All text — headings, counts, labels", "sample": "บันทึกการใช้ห้องฟิตเนส" }
  ],
  "radius": [12, 20, 26]
}
```

## What's Next {steps}
The system is live on the hospital server with an earlier model; a new round goes up only after it beats the current
one on the held-out tests.

1. **Crowds** — on a busy afternoon the model counted 6 of 10 people: those standing behind others scored just under the threshold (0.35–0.39). Round 6 adds 40 crowded frames labelled with a new rule — box only the visible part, head and shoulders are enough — and needs a new crowded test day.
2. **A threshold per zone** — people at the far end of the room and in the dark corner are seen at lower confidence, so a lower threshold for that band of the image is the next thing to test.
3. **Dark clothes on a dark floor** — collect and label more of these before the next round.

## Outcome & Lessons
Over six rounds the room model went from 0.839 to 0.919 validation mAP50, false counts in the empty room dropped to
almost zero across night, dusk and afternoon light, and a full reviewed day came out 96% right. The lessons I'd take
to any ML project: split data by time, not by frame; keep a test set you never train on; and never trust one number —
round 3 had the better score and the worse behaviour. Most of the remaining gains came from choosing the right
frames to label, not from changing the model.
