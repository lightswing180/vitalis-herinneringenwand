# Vitalis Memory Wall — progress report

*Status on 2 December 2026*

## In short

We have a working prototype of the interactive memory wall for Vitalis. It runs in a browser on one large touchscreen and matches the agreed mockup: seven old Eindhoven photos in wooden and gold frames, a large centre frame for help with care technology, and a "Voor familie" card.

- **What works:** all main features run, and are tested with mouse and touch.
- **Not yet tested:** the camera and spoken answers need the real hardware.
- **Needs Vitalis:** checking the help texts, and confirming which medicine dispenser they use.

## What the wall does now

| Part | How it works |
|---|---|
| **7 photo frames** | Real old Eindhoven photos (1902–1958) in different frame shapes. Still pictures with no text; three have an old-newspaper look. |
| **Walk-past effect** | As someone walks past, each photo shifts and tilts slightly, like a lenticular card. When they stand still in front of a frame it settles flat. With nobody there the wall is still. A camera above the wall tracks the visitor; in the prototype the mouse plays the visitor. |
| **Photo stories** | Tapping a photo fills the big frame with only that photo, slowly zooming in. Period sounds play first, then a narrator tells the story. Afterwards the wall returns to the home screen by itself. |
| **Sound effects** | One soundscape per photo, generated live in the browser: a horse and cart on the cobbles, the Philips factory horn with bicycle bells, a steam train, a propeller plane, birds, church bells, a busy shopping street. |
| **Home screen (how-to videos)** | The big frame plays the compression-sock instructions, one clip per step, then the medicine-dispenser instructions, and keeps alternating (about 30–35 seconds each). The narrator only speaks when someone is there. All 10 steps are AI video clips; the guided step screens loop the same clips. |
| **Stap voor stap** | A big "☝ Stap voor stap" button, or saying "stap voor stap", switches to the guided mode for the topic on screen. |
| **NFC bracelet** | A box below the main frame says "Houd uw armband hier". A scan shows photos the family sent, narrated, then returns home. **Demo:** clicking the box plays a fictional resident's family photos. |
| **Narrator, step by step** | After "Ja", the narrator explains each step, asks "Is het gelukt?" and waits for a spoken "ja" or a tap on "Gelukt" before going on. After the last step it says goodbye and goes back home. |
| **Greeting** | When someone stops in front of the big frame, the narrator asks the home question out loud and listens for "ja". |
| **Ask a question** | "Andere vraag" leads to the topic buttons and a "Vraag het mij" button. Answers are only the prepared texts. If a question doesn't match a topic, the wall says to ask a carer. No AI-written answers. |
| **Back to start** | After 2 minutes with nobody using it, the wall returns to the home screen. |

## What we changed, in order

1. **Concept and hardware.** We chose **option C**: one large touchscreen behind a wooden panel with frame-shaped cut-outs, one PC, speakers and a camera.
2. **Input.** We chose **both** buttons and speech. Speech is only matched to prepared answers, which matters for safety around medication.
3. **Photos.** We found openly licensed photos from the Eindhoven archive, the Rijksmuseum, the Nationaal Archief and others via Wikimedia Commons, and checked each licence. **We swapped out one photo** (the 1955 Three Kings parade) because it shows blackface, and used a 1912 Kloosterdreef postcard instead.
4. **First build.** Wall layout, frames, walk-past motion, stories with text, help screens, narrator and "Vraag het mij".
5. **Feedback round 1:**
   - We removed all text from the photos. Stories are now photo-only, with narration.
   - We added a period soundscape for each photo.
   - The home screen now asks directly about compression socks, and the wall returns home after each story.
6. **Better illustrations.** The hand-drawn step icons looked too simple, so we generated professional step illustrations with **Higgsfield**: 6 for compression socks and 4 for the medicine dispenser, all in one calm style.
7. **Narrator confirms each step.** It waits for "ja" or "Gelukt" before moving on.
8. **The home screen rotates** between compression socks and the medicine dispenser.
9. **Matching dispenser images.** We regenerated the dispenser images using the first one as a reference, so the device looks the same in every step.
10. **Feedback round 2:**
    - The home screen now plays how-to videos per topic instead of asking a question, alternating socks and the dispenser.
    - "Stap voor stap" is available on request, by button or by voice.
    - The "Voor familie" QR card is replaced by an **NFC bracelet box**, with a click demo and fictional family photos.
11. **AI video for all steps.** We tested one 5-second Higgsfield clip (MAGI-2) first. It looked good, so we made all 10: 6 for compression socks and 4 for the dispenser. We checked each clip frame by frame: smooth motion, same style, and the same dispenser throughout. The weakest is the gloves clip (step 2), where the grip dots fade halfway. The guided step screens now loop the clips too.

## Tested

- **Layout:** matches the mockup at 1920×1080 and scales to any screen.
- **Walk-past motion:** frames tilt as the visitor moves and go flat when they stand still. Tested with a simulated visitor.
- **Stories:** tapping the Philips photo gave the photo-only view with sound and narration. The wall was back home after 28 seconds.
- **Steps:** all compression-sock steps worked through "Gelukt". The wall waits on each step and goes home after the last one.
- **Rotation:** the home screen switched from socks to the dispenser after 42 seconds, and "Ja" opened the right steps.
- **No errors** in the browser console.

## Not tested yet (needs the real setup)

- **Camera tracking.** No camera was available while testing. To try it, add `?camera=1` to the address.
- **Speech recognition** ("ja" and "Vraag het mij"). The microphone was blocked in the test browser. This needs Chrome or Edge with a microphone and internet.
- **How the sound effects actually sound.** They're synthesized; real recordings may be better.
- **Autoplay.** Browsers only allow sound and speech after the first touch. The wall PC should run the browser in kiosk mode with autoplay allowed.

## Open points and decisions needed

1. **Help texts need checking by Vitalis care staff.** They're marked as examples on screen.
2. **Which medicine dispenser does Vitalis use?** The steps and images describe a generic device. The beep, the light and the carer alert depend on the real model.
3. **Archive partner.** Is it the RHCe (Regionaal Historisch Centrum Eindhoven)? This decides the logo, credit and permission.
4. **Photo credits.** Two photos are CC BY-SA and need a credit. Because the photos carry no text, the credits should go on a small plaque next to the wall. They're listed in `images/CREDITS.md`.
5. **Narrator voice.** The prototype uses the Windows Dutch computer voice (Microsoft Frank). Real recordings would sound warmer.
6. **Offline use.** Fonts and the camera-tracking library load from the internet, so they should be stored on the PC. Speech recognition always needs internet.
7. **NFC/Arduino.** The wall accepts a bracelet ID from a USB-serial Arduino (press N, 9600 baud, one ID per line) or a keyboard-style reader. Bracelet IDs and their photos are in `content.js` → `residents`. For now there's only the fictional demo resident; a real version needs a secure way for families to send photos.
8. **One camera only sees left and right,** so the three frames stacked on the left respond together.

## Costs so far

- **Higgsfield:** 16 images (13 step pictures and 3 demo family photos) and 10 video clips, about 144 credits. About 354 credits are left.
- **Photos:** free (public domain, CC0 and CC BY-SA).

## Feedback round 3 (latest)

- **Still pictures.** The walk-past motion is removed. The old photos simply hang still.
- **No more stories or sounds** with the photos. Tapping a photo does nothing now.
- **Newspaper look.** Three photos (Rechtestraat 1902, the town hall in 1904, the station platform in 1955) are shown low-resolution, grainy and halftoned, like an old newspaper clipping. The other four are normal.
- **Voice only when someone is there.** The narrator greets a visitor who walks up (at most once a minute) and reads along with the how-to only while someone is near. Taps on buttons still trigger the voice.
- **Sleep mode.** After 12 seconds with nobody near, the big frame shows Van Gogh's *Water mill at Kollen near Nuenen* (1884, public domain). It wakes when someone walks up or taps.
- **NFC photos in the small frames.** A bracelet scan fades the family photos into all 7 small frames for 15 seconds, then back to the old photos. The big frame keeps showing the how-to. The demo now has 7 fictional family photos (4 more generated).

## Project files

| File | What it is |
|---|---|
| `index.html`, `style.css` | The wall page and its look |
| `app.js` | Behaviour: presence, sleep mode, home videos, steps, narrator, speech, NFC |
| `content.js` | **All texts**: help steps, keywords, NFC demo resident. Edit texts here |
| `tracking.js` | Camera body tracking |
| `images/` | Archive photos, credits, step illustrations, demo family photos, sleep painting |
| `videos/` | The 10 AI how-to clips |
| `COMMITS.md` | Full commit history with changed files |
| `docs/design.md` | Design decisions |
| `README.md` | How to run it |
