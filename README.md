# Vitalis Herinneringenwand

## Starten
```
python -m http.server 8765
```
Open daarna `http://localhost:8765` in Chrome of Edge (volledig scherm: F11).

- `http://localhost:8765/?camera=1` — camera volgt bezoekers langs de wand.
- Zonder camera simuleert de muis een bezoeker die langs de wand loopt.
- Toets **C**: camera aan/uit · toets **D**: debug-info.

## Inhoud aanpassen
Alle teksten (verhalen, hulpstappen, trefwoorden voor "Vraag het mij") staan in `content.js`.
Foto's staan in `images/`, bronvermelding in `images/CREDITS.md`.

## Let op
- Hulpteksten zijn voorbeelden en moeten door Vitalis worden gecontroleerd.
- Stem is nu de Nederlandse computerstem van Windows; later te vervangen door opnames.
- "Vraag het mij" gebruikt de spraakherkenning van Chrome/Edge (heeft internet nodig).

## NFC-armband (Arduino)
- **Demo:** klik op het vak "Houd uw armband hier" onder het grote frame.
- **Arduino via USB:** druk op **N**, kies de poort. De Arduino stuurt per scan de tag-ID op een eigen regel (9600 baud), bijvoorbeeld `04A1B2C3D4`.
- **Toetsenbord-lezer:** een lezer die de ID typt en daarna Enter geeft, werkt ook vanzelf.
- **Koppelen:** zet de tag-ID (hoofdletters) als sleutel in `content.js` → `residents`, met de foto's van die bewoner.
