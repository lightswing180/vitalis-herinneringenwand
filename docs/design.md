# Vitalis Herinneringenwand — design (v1)

## Why
A hallway wall at Vitalis that (1) invites residents to linger with old Eindhoven photos and stories, and (2) explains Vitalis care technology (compression socks, medicine dispenser) in a calm, narrated way.

## Users
Older residents, including people with memory problems. Big text, calm slow narrator, short warm stories, never quizzing.

## Hardware (option C)
One large touchscreen behind a wooden panel with frame cut-outs, one PC, speakers, a camera above the wall. The screen layout is fixed at 1920×1080 and matches the user's mockup; the panel cut-outs follow it.

## Approaches considered
- **Web app in kiosk browser (chosen)** — easiest for 2D photos, motion and Dutch speech; easy to update content.
- Unity / TouchDesigner — strong for installations but heavier to maintain; overkill for a 2D photo wall.

## Behaviour
- 7 small frames (arch, square, oval, rounded, wide) with real old Eindhoven photos (Wikimedia Commons; see images/CREDITS.md).
- Walk-past motion: a visitor's position (camera body tracking; mouse as fallback) makes each photo shift and tilt slightly, like a lenticular card. When the visitor stands still in front of a frame, it settles flat.
- Nobody there → wall is still and quiet.
- Tap a small frame → photo flies into the big frame, narrator tells its story, with source credit.
- Big frame home: "Herinneringen & Innovaties", two buttons (Hulpmiddelen ontdekken / Herinneringen bekijken), rotating photo.
- Help: topic buttons + "Vraag het mij" (listens only while active). Prepared, staff-checked answers only; speech is matched to topics; no match → "vraag het een verzorgende". Step-by-step with Vorige / Nog een keer / Volgende stap.
- "Voor familie" QR card shown as in mockup (demo QR; family uploads not in v1).
- Idle 2 min → back to home.

## Left for later
- Real narrator recordings (v1 uses the browser's Dutch computer voice).
- Help texts must be checked by Vitalis staff (v1 texts are marked as examples).
- Confirm the archive partner name/logo (RHCe?) and permission.
- Self-host fonts and the tracking library for offline use.
