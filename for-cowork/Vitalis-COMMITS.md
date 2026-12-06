# Vitalis memory wall: commit history

All changes to the project, oldest first. Each commit lists its date, its description and the files it touched.
Generated from the project's git history on 2026-12-06. For the full status and open points, see REPORT.md.

## Vitalis memory wall prototype

- **Commit:** a2b1f46
- **Date:** 2026-12-02 13:35

Interactive frame wall with old Eindhoven photos (walk-past motion,
photo-only stories with narration and soundscapes) and a home screen
that rotates between compression-sock and medicine-dispenser help,
explained step by step by a narrator that waits for confirmation.
Includes progress report (REPORT.md) and design notes.


**Files changed:**

- added: `.claude/launch.json`
- added: `.gitignore`
- added: `README.md`
- added: `REPORT.md`
- added: `app.js`
- added: `content.js`
- added: `docs/design.md`
- added: `illustrations.js`
- added: `images/01-rechtestraat-1902.jpg`
- added: `images/02-philips-fabriek.jpg`
- added: `images/03-oud-stadhuis-1958.jpg`
- added: `images/04-kloosterdreef-briefkaart.jpg`
- added: `images/05-station-perron-1955.jpg`
- added: `images/06-welschap-klm.jpg`
- added: `images/07-stadhuis-wilhelmina-1904.jpg`
- added: `images/CREDITS.md`
- added: `images/credits.json`
- added: `images/steps/dispenser-1.png`
- added: `images/steps/dispenser-2.png`
- added: `images/steps/dispenser-3.png`
- added: `images/steps/dispenser-4.png`
- added: `images/steps/kousen-1.png`
- added: `images/steps/kousen-2.png`
- added: `images/steps/kousen-3.png`
- added: `images/steps/kousen-4.png`
- added: `images/steps/kousen-5.png`
- added: `images/steps/kousen-6.png`
- added: `index.html`
- added: `sound.js`
- added: `style.css`
- added: `tracking.js`

## Feedback round 2: how-to videos, step-by-step on request, NFC box

- **Commit:** 7177829
- **Date:** 2026-12-02 13:58

- Home plays the how-to per topic (clip per step, AI video for step 5),
  alternating compression socks and medicine dispenser
- "Stap voor stap" button / voice command opens guided steps
- Dispenser images regenerated from one reference for a consistent device
- NFC bracelet box replaces the QR card; demo click shows fictional
  family photos; Arduino serial and keyboard-reader input supported
- Report and README updated


**Files changed:**

- changed: `README.md`
- changed: `REPORT.md`
- changed: `app.js`
- changed: `content.js`
- added: `images/family-demo/1-park.png`
- added: `images/family-demo/2-strand.png`
- added: `images/family-demo/3-diner.png`
- changed: `index.html`
- changed: `style.css`
- added: `videos/kousen-5.mp4`

## Add AI video clips for all how-to steps

- **Commit:** d27d2a2
- **Date:** 2026-12-02 14:07

Ten 5-second Higgsfield (MAGI-2) clips animated from the step
illustrations: 6 compression-sock steps and 4 medicine-dispenser steps.
The home playlist plays them in order; guided step screens loop them.
Report updated with the new costs and clip review.


**Files changed:**

- changed: `REPORT.md`
- changed: `app.js`
- changed: `content.js`
- changed: `index.html`
- changed: `style.css`
- added: `videos/dispenser-1.mp4`
- added: `videos/dispenser-2.mp4`
- added: `videos/dispenser-3.mp4`
- added: `videos/dispenser-4.mp4`
- added: `videos/kousen-1.mp4`
- added: `videos/kousen-2.mp4`
- added: `videos/kousen-3.mp4`
- added: `videos/kousen-4.mp4`
- added: `videos/kousen-6.mp4`

## Report: correct remaining credits

- **Commit:** 77f416c
- **Date:** 2026-12-02 14:07


**Files changed:**

- changed: `REPORT.md`

## NFC family slideshow: 15 seconds total, 5 s per photo, shorter narration

- **Commit:** 6a4f8d4
- **Date:** 2026-12-02 14:12


**Files changed:**

- changed: `app.js`
- changed: `content.js`
- changed: `index.html`

## Feedback round 3: still photos, sleep mode, NFC photos in small frames

- **Commit:** 8e98eef
- **Date:** 2026-12-02 15:03

- Remove walk-past motion, photo stories and soundscapes (sound.js)
- Narrator only speaks when someone walks up or taps
- Sleep mode after 12 s without a visitor: Van Gogh's Water mill at
  Kollen (1884, public domain) in the big frame
- NFC scan shows family photos in all 7 small frames for 15 s while the
  big frame keeps the how-to; 4 more fictional demo photos
- Newspaper / low-resolution look on three of the archive photos
- Report updated


**Files changed:**

- changed: `REPORT.md`
- changed: `app.js`
- changed: `content.js`
- added: `images/family-demo/1-park.jpg`
- removed: `images/family-demo/1-park.png`
- added: `images/family-demo/2-strand.jpg`
- removed: `images/family-demo/2-strand.png`
- added: `images/family-demo/3-diner.jpg`
- removed: `images/family-demo/3-diner.png`
- added: `images/family-demo/4-voetbal.jpg`
- added: `images/family-demo/5-baby.jpg`
- added: `images/family-demo/6-hond.jpg`
- added: `images/family-demo/7-diploma.jpg`
- added: `images/painting/van-gogh-watermolen-kollen-1884.jpg`
- added: `images/print/01-rechtestraat-1902.jpg`
- added: `images/print/05-station-perron-1955.jpg`
- added: `images/print/07-stadhuis-wilhelmina-1904.jpg`
- changed: `index.html`
- removed: `sound.js`
- changed: `style.css`

## Fix white big frame in sleep mode; no white flash between how-to clips

- **Commit:** ed61c1f
- **Date:** 2026-12-02 15:09

Sleep could start during the topic fade, leaving the frame faded out.
Clips now start over the previous one with the step picture as poster.


**Files changed:**

- changed: `app.js`
- changed: `index.html`
