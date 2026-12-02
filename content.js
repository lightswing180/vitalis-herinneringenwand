// Alle inhoud van de wand. Teksten aanpassen kan hier, zonder de rest van de code te raken.
window.CONTENT = {
  archive: "Foto's: Regionaal Historisch Centrum Eindhoven e.a., via Wikimedia Commons",

  // Kleine lijsten. x/y/w/h in pixels op een scherm van 1920 x 1080.
  photos: [
    { id: "rechtestraat", img: "images/01-rechtestraat-1902.jpg", shape: "arch",
      x: 107, y: 79, w: 353, h: 295, focus: "50% 70%",
      title: "De Rechtestraat", year: "rond 1902",
      credit: "Rechtestraat hoek Jan van Hooffstraat, ca. 1902 · Publiek domein",
      story: [
        "Dit is de Rechtestraat, een van de oudste straten van Eindhoven. Rond 1902 was de stad nog klein. U ziet de kinderkopjes op straat en de rails in het midden.",
        "Er reden nog nauwelijks auto's. Mensen liepen, fietsten of gingen met paard en wagen. De huizen hadden kleine ramen en vaak zat er een winkeltje in.",
        "Misschien kent u deze straat nog van later, toen het er druk werd met winkels."
      ]},
    { id: "stadhuis1904", img: "images/07-stadhuis-wilhelmina-1904.jpg", shape: "rect",
      x: 140, y: 410, w: 286, h: 258, focus: "50% 40%",
      title: "Feest voor de koningin", year: "1904",
      credit: "Oude stadhuis versierd voor Koningin Wilhelmina en Prins Hendrik, 1904 · Publiek domein",
      story: [
        "In 1904 kwamen Koningin Wilhelmina en Prins Hendrik naar Eindhoven. De hele stad was versierd.",
        "Kijk maar naar het oude stadhuis met zijn hoge, puntige toren. Er hangen vlaggen en slingers met lampionnen over de straat.",
        "Vooraan staan kinderen in hun nette kleren. Zij hadden vast vrij van school om de koningin te zien."
      ]},
    { id: "winkelstraat1958", img: "images/03-oud-stadhuis-1958.jpg", shape: "oval",
      x: 112, y: 712, w: 349, h: 260, focus: "45% 55%",
      title: "Winkelen in de stad", year: "eind jaren vijftig",
      credit: "Rechtestraat met het oude stadhuis, ca. 1958 · Foto: Mifons79, CC BY-SA 4.0",
      story: [
        "Een foto in kleur uit de jaren vijftig. Het is druk in de winkelstraat. Mensen fietsen en lopen met hun boodschappentas.",
        "U ziet de letters van de HEMA en het bord van Lampe. In de etalage hangt een bordje: verlaagde prijzen.",
        "Achteraan staat de toren van het oude stadhuis. Dat stadhuis is later afgebroken. Ging u hier ook weleens winkelen op zaterdag?"
      ]},
    { id: "welschap", img: "images/06-welschap-klm.jpg", shape: "rect",
      x: 672, y: 62, w: 563, h: 160, focus: "70% 62%",
      title: "Vliegen vanaf Welschap", year: "1935",
      credit: "Vliegveld Welschap, verkeerstoren en een Fokker van de KLM, 1935 · CC BY-SA 4.0",
      story: [
        "Dit is vliegveld Welschap, in 1935. Een groot Fokker-vliegtuig van de KLM staat op het gras.",
        "Achter het vliegtuig ziet u het witte gebouw met de verkeerstoren en een grote klok. Op het terras staan rieten stoelen.",
        "Vliegen was toen heel bijzonder. Veel mensen kwamen alleen kijken hoe de vliegtuigen landden en opstegen."
      ]},
    { id: "kloosterdreef", img: "images/04-kloosterdreef-briefkaart.jpg", shape: "round",
      x: 1462, y: 69, w: 300, h: 223, focus: "45% 60%",
      title: "Een groet van de Kloosterdreef", year: "1912",
      credit: "Ansichtkaart Kloosterdreef, 1912 · Publiek domein",
      story: [
        "Dit is een ansichtkaart van de Kloosterdreef, verstuurd in 1912. De kaart is met de hand ingekleurd.",
        "U ziet een statige villa tussen de bomen, een gaslantaarn langs het pad en links de spits van een kerktoren.",
        "Zulke kaarten stuurde men naar familie: een groet uit Eindhoven."
      ]},
    { id: "station", img: "images/05-station-perron-1955.jpg", shape: "rect",
      x: 1473, y: 332, w: 300, h: 277, focus: "65% 60%",
      title: "Op het perron", year: "1955",
      credit: "Wachtkamer met buffet op het derde perron, station Eindhoven, 1955 · CC0",
      story: [
        "Station Eindhoven in 1955. Op het perron staat een wachtkamer met een buffet. Buiten staan rieten stoeltjes en tafeltjes.",
        "Aan de grote klok kon iedereen zien hoe laat de trein ging. Hier dronk men een kopje koffie, voordat men vertrok.",
        "Kort daarna, in 1956, kreeg Eindhoven een nieuw stationsgebouw."
      ]},
    { id: "philips", img: "images/02-philips-fabriek.jpg", shape: "rect",
      x: 1437, y: 662, w: 369, h: 282, focus: "50% 72%",
      title: "Einde van de werkdag bij Philips", year: "jaren vijftig",
      credit: "Het uitgaan van de Philips fabriek, ca. 1950-1960 · Rijksmuseum, CC0",
      story: [
        "Het is het einde van de werkdag. Duizenden mensen komen tegelijk naar buiten bij Philips. Velen hebben hun fiets aan de hand.",
        "Op het hoge gebouw staat: Philips Radio. Bijna iedere familie in Eindhoven had wel iemand die bij Philips werkte.",
        "Werkte u, of iemand uit uw familie, ook bij Philips?"
      ]}
  ],

  // Hulpmiddelen. VOORBEELDTEKSTEN — moeten door Vitalis-zorgmedewerkers worden gecontroleerd.
  topics: [
    { id: "kousen", label: "Steunkousen aantrekken", icon: "sock",
      home: { title: "Zo trekt u uw steunkousen aan", about: "hoe u uw steunkousen aantrekt", intro: "Zo trekt u uw steunkousen aan.", img: "images/steps/kousen-1.png" },
      keywords: ["kous", "kousen", "steunkous", "steunkousen", "compressie", "sok", "sokken", "been", "benen", "aantrekken"],
      steps: [
        { img: "images/steps/kousen-1.png", video: "videos/kousen-1.mp4", art: "sun",   text: "Trek uw steunkousen 's ochtends aan. Dan zijn uw benen nog niet dik." },
        { img: "images/steps/kousen-2.png", video: "videos/kousen-2.mp4", art: "glove", text: "Doe als het kan rubberen handschoenen aan. Dan heeft u meer grip op de kous." },
        { img: "images/steps/kousen-3.png", video: "videos/kousen-3.mp4", art: "sock",  text: "Steek uw hand in de kous en pak de hiel vast. Draai de kous binnenstebuiten, tot aan de hiel." },
        { img: "images/steps/kousen-4.png", video: "videos/kousen-4.mp4", art: "foot",  text: "Schuif uw voet erin, tot de hiel van de kous precies op uw hiel zit." },
        { img: "images/steps/kousen-5.png", video: "videos/kousen-5.mp4", art: "up",    text: "Trek de kous rustig omhoog, stukje voor stukje. Strijk plooien glad met uw handen." },
        { img: "images/steps/kousen-6.png", video: "videos/kousen-6.mp4", art: "knee",  text: "De bovenkant zit ongeveer twee vingers onder uw knieholte. Doet het pijn of knelt het? Vraag een verzorgende." }
      ]},
    { id: "dispenser", label: "De medicijndispenser", icon: "pill",
      home: { title: "Zo werkt uw medicijndispenser", about: "hoe de medicijndispenser werkt", intro: "Zo werkt uw medicijndispenser.", img: "images/steps/dispenser-1.png" },
      keywords: ["medicijn", "medicijnen", "pil", "pillen", "dispenser", "tablet", "tabletten", "medicatie", "apparaat", "piept"],
      steps: [
        { img: "images/steps/dispenser-1.png", video: "videos/dispenser-1.mp4", art: "bell",   text: "Als het tijd is voor uw medicijnen, piept de dispenser en gaat er een lampje branden." },
        { img: "images/steps/dispenser-2.png", video: "videos/dispenser-2.mp4", art: "button", text: "Druk op de grote knop. De dispenser geeft dan het zakje of bakje met uw medicijnen." },
        { img: "images/steps/dispenser-3.png", video: "videos/dispenser-3.mp4", art: "pill",   text: "Haal de medicijnen eruit en neem ze in met een glas water." },
        { img: "images/steps/dispenser-4.png", video: "videos/dispenser-4.mp4", art: "check",  text: "Klaar! Het piepen stopt. Vergeet u het? Dan krijgt een verzorgende vanzelf een seintje." }
      ]}
  ],

  // NFC bracelets -> resident and the photos/videos their family sent. DEMO DATA: fictional people.
  // Later this comes from the family app / server; the Arduino sends the tag id of the bracelet.
  demoTag: "DEMO",
  residents: {
    DEMO: {
      name: "mevrouw Jansen",
      items: [
        { img: "images/family-demo/1-park.png",   says: "Dit is uw kleindochter Sanne, met Tom en de kinderen in het park. Ze doen u de groeten." },
        { img: "images/family-demo/2-strand.png", says: "Hier zijn Daan en Lotte op het strand. Ze hebben een groot zandkasteel gebouwd." },
        { img: "images/family-demo/3-diner.png",  says: "En hier proosten uw dochter Anja en Peter op u. Met uw recept voor appeltaart!" }
      ]
    }
  }
};
