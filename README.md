# Vitalis Herinneringenwand (Memory Wall)

An interactive memory wall for a hallway at **Vitalis**, a care organisation in Eindhoven.
It looks like a wall of picture frames, but behind the wood is one large touchscreen.

- **7 small frames** show old photos of Eindhoven (1902–1958). Three of them have an old-newspaper look.
- **The big centre frame** helps residents with care technology: putting on **compression socks** and using the **medicine dispenser**. It plays short how-to videos and has a narrator that explains each step in Dutch.
- **The NFC box** under the big frame: a resident holds their bracelet against it, and photos sent by their family appear in the small frames for 15 seconds.

> Student prototype. The help texts are examples and still need to be checked by Vitalis care staff.

## How it works

| Situation | What the wall does |
|---|---|
| Nobody near | **Sleep mode.** The big frame shows a Van Gogh painting (*Watermolen te Kollen bij Nuenen*, 1884). |
| Someone walks up | Wakes up, greets the visitor and plays the how-to videos, alternating socks and dispenser. |
| "Stap voor stap" (button or voice) | Guided mode. The narrator explains one step, asks "Is het gelukt?" and waits for "ja" or a tap on **Gelukt**. |
| "Andere vraag" → "Vraag het mij" | The resident asks a question out loud. It is matched to **prepared answers only**; no AI-written answers. If nothing matches, the wall says to ask a carer. |
| Bracelet scan | Family photos fade into the 7 small frames, then the old photos return. |

## Run it

You need Python and Chrome or Edge.

```
python -m http.server 8765
```

Open `http://localhost:8765` and press **F11** for full screen.

| Key / option | Does |
|---|---|
| `?camera=1` in the address | Uses the camera to detect visitors. Without it, the mouse plays the visitor. |
| **C** | Camera on/off |
| **D** | Debug info |
| **N** | Connect an Arduino NFC reader over USB |
| Click the NFC box | Demo scan with a fictional resident |

## Walk the hallway (first-person demo)

Open `http://localhost:8765/walk.html` to walk down a 3D care-home hallway with the real wall on it.
Walk with **W A S D**, look with the mouse, **click** what you look at, and press **E** at the box to scan the demo bracelet.
Walk away and the wall falls asleep as a painting; walk up and it wakes. Built with Three.js; the wall itself is the live `index.html`.

## NFC bracelet (Arduino)

- **Arduino over USB:** press **N** and pick the port. The Arduino sends one tag ID per line at 9600 baud, for example `04A1B2C3D4`.
- **Keyboard-style reader:** a reader that types the ID and then Enter works without setup.
- **Link a bracelet:** add the tag ID (uppercase) in `content.js` under `residents`, with that resident's photos.

## Project files

| File | What it is |
|---|---|
| `index.html`, `style.css` | The wall page and its look |
| `walk.html` | First-person 3D hallway with the live wall |
| `app.js` | Behaviour: presence, sleep mode, videos, steps, narrator, speech, NFC |
| `content.js` | **All texts**: help steps, keywords, NFC residents. Edit texts here |
| `tracking.js` | Camera body tracking (MediaPipe) |
| `images/` | Archive photos, step illustrations, demo family photos, painting |
| `videos/` | The 10 how-to clips |
| `REPORT.md` | Progress report, per feedback round |
| `COMMITS.md` | Full change history |
| `docs/design.md` | Design decisions |

## Built with

- Plain HTML, CSS and JavaScript, with no build step
- Web Speech API for the Dutch narrator and speech recognition
- MediaPipe Pose for visitor detection
- Web Serial API for the Arduino NFC reader
- Step illustrations and video clips generated with Higgsfield (GPT Image, MAGI-2)

## Credits

The old Eindhoven photos come from Wikimedia Commons and are public domain, CC0 or CC BY-SA. The full list with authors and licences is in [`images/CREDITS.md`](images/CREDITS.md).
The family photos in the demo are AI-generated, fictional people.

## Notes

- Speech recognition needs Chrome or Edge with internet.
- The narrator uses the built-in Dutch voice of Windows.
- In a real installation, run the browser in kiosk mode with autoplay allowed.
