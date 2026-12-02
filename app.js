(() => {
  const C = window.CONTENT;
  const $ = (s) => document.querySelector(s);
  const stage = $("#stage");
  const W = 1920, H = 1080;

  /* ---------------- scale stage to window ---------------- */
  function fit() {
    const s = Math.min(innerWidth / W, innerHeight / H);
    stage.style.transform = `translate(-50%,-50%) scale(${s})`;
  }
  addEventListener("resize", fit); fit();

  /* ---------------- visitor position ----------------
     window.VIEWER is filled by tracking.js (camera) or by the mouse (fallback).
     x is in stage pixels (0..1920); present = someone is in front of the wall. */
  const VIEWER = window.VIEWER = { x: W / 2, present: false, source: "mouse", lastSeen: 0 };
  function stageX(clientX) {
    const r = stage.getBoundingClientRect();
    return (clientX - r.left) / r.width * W;
  }
  addEventListener("pointermove", (e) => {
    if (VIEWER.source !== "mouse" || e.pointerType === "touch") return;
    VIEWER.x = stageX(e.clientX); VIEWER.lastSeen = performance.now();
  });
  document.addEventListener("mouseleave", () => { if (VIEWER.source === "mouse") VIEWER.lastSeen = 0; });

  /* ---------------- small frames ---------------- */
  const framesEl = $("#frames");
  const frames = C.photos.map((p) => {
    const el = document.createElement("button");
    el.className = `frame frame--small shape-${p.shape}`;
    el.style.cssText = `left:${p.x}px;top:${p.y}px;width:${p.w}px;height:${p.h}px`;
    el.setAttribute("aria-label", `${p.title}, ${p.year}`);
    el.innerHTML = `<div class="frame__mat"><div class="frame__window">
        <img src="${p.img}" alt="" style="object-position:${p.focus}" draggable="false">
        <div class="frame__sheen"></div></div></div>`;
    el.addEventListener("click", () => openStory(p, el));
    framesEl.appendChild(el);
    return { p, el, img: el.querySelector("img"), sheen: el.querySelector(".frame__sheen"),
      cx: p.x + p.w / 2, cur: { tx: 0, ry: 0, s: 1, sh: 0 }, stillSince: 0, settled: false };
  });

  /* ---------------- walk-past motion loop ---------------- */
  let vx = W / 2, lastVx = W / 2, speed = 0, lastT = performance.now();
  let bigStill = 0, lastGreet = -1e9;
  const lerp = (a, b, t) => a + (b - a) * t;
  function tick(t) {
    const dt = Math.max(1, t - lastT); lastT = t;
    const present = VIEWER.source === "camera" ? VIEWER.present : (t - VIEWER.lastSeen < 2500);
    vx = lerp(vx, VIEWER.x, 0.12);
    speed = lerp(speed, Math.abs(vx - lastVx) / dt * 1000, 0.1); // px per second
    lastVx = vx;

    for (const f of frames) {
      const d = Math.max(-1, Math.min(1, (vx - f.cx) / 900));      // -1..1: where the visitor is relative to this frame
      const inFront = Math.abs(vx - f.cx) < f.p.w / 2 + 40;
      if (present && inFront && speed < 60) { f.stillSince ||= t; } else { f.stillSince = 0; }
      f.settled = present && f.stillSince && t - f.stillSince > 700;
      f.el.classList.toggle("is-settled", !!f.settled);

      let target;
      if (!present || f.settled) target = { tx: 0, ry: 0, s: 1, sh: 0 };     // quiet or standing in front: flat & still
      else target = { tx: -d * 42, ry: d * 14, s: 1.06, sh: Math.min(1, speed / 300) };
      const k = f.settled ? 0.06 : 0.1;
      for (const key in target) f.cur[key] = lerp(f.cur[key], target[key], k);

      f.img.style.transform = `translateX(${f.cur.tx}px) scale(${f.cur.s})`;
      f.el.style.transform = `perspective(900px) rotateY(${f.cur.ry}deg)`;
      f.sheen.style.opacity = (0.15 + f.cur.sh * 0.6) * Math.min(1, Math.abs(f.cur.ry) / 4);
      f.sheen.style.backgroundPosition = `${50 + d * 60}% 0`;
    }
    // someone stops in front of the big frame on the home screen -> the narrator asks the question once
    const atBig = present && Math.abs(vx - 954) < 420 && speed < 60;
    bigStill = atBig ? (bigStill || t) : 0;
    if (view === "home" && bigStill && t - bigStill > 1500 && t - lastGreet > 60000) { lastGreet = t; const ht = homeTopic(); say(`Hallo! ${ht.home.ask} Zeg ja, of tik op ja. Dan laat ik het u stap voor stap zien.`, () => { if (view === "home") askConfirm({ yes: () => topic(ht.id), repeat: () => {} }); }); }

    if (debugOn) debugEl.textContent =
      `bron: ${VIEWER.source}${VIEWER.camError ? " (" + VIEWER.camError + ")" : ""}\naanwezig: ${present}\nx: ${vx.toFixed(0)}  snelheid: ${speed.toFixed(0)} px/s`;
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  /* ---------------- narrator ---------------- */
  const synth = window.speechSynthesis;
  let nlVoice = null;
  function pickVoice() {
    const vs = synth ? synth.getVoices() : [];
    nlVoice = vs.find(v => /nl[-_]NL/i.test(v.lang) && /natural|online/i.test(v.name))
           || vs.find(v => /nl[-_]NL/i.test(v.lang)) || vs.find(v => /^nl/i.test(v.lang)) || null;
  }
  if (synth) { pickVoice(); synth.onvoiceschanged = pickVoice; }
  // Speaks sentence by sentence (long single utterances can stall in Chrome); onend runs after the last one.
  let sayToken = 0;
  function say(text, onend) {
    const token = ++sayToken;
    if (!synth) { onend && setTimeout(onend, 4000); return; }
    synth.cancel();
    const parts = text.match(/[^.!?]+[.!?]*/g) || [text];
    parts.forEach((part, i) => {
      const u = new SpeechSynthesisUtterance(part.trim());
      u.lang = "nl-NL"; u.rate = 0.88; u.pitch = 1; if (nlVoice) u.voice = nlVoice;
      if (i === parts.length - 1) u.onend = () => { if (token === sayToken && onend) onend(); };
      synth.speak(u);
    });
  }
  const hush = () => { sayToken++; synth && synth.cancel(); };

  /* ---------------- big frame views ---------------- */
  const bigText = $("#bigText"), bigInner = $(".big__inner");
  let bigImg = $("#bigImg"), bigCredit = $("#bigCredit");
  let rotTimer = null, view = "home";
  function setPhoto(src, credit) {
    bigImg.style.opacity = 0;
    setTimeout(() => { bigImg.src = src; bigImg.onload = () => (bigImg.style.opacity = 1); }, 250);
    bigCredit.textContent = credit || "";
  }
  function clearActive() { frames.forEach(f => f.el.classList.remove("is-active")); }
  const today = () => new Date().toLocaleDateString("nl-NL", { weekday: "long", day: "numeric", month: "long" });

  function setMode(mode) {          // "" = text + right side, "is-wide" = text only, "is-photo" = photo only
    stopConfirm(); stepToken++;          // leaving a step: stop listening for "ja"
    bigInner.classList.remove("is-wide", "is-story", "is-photo", "is-home");
    mode.split(" ").filter(Boolean).forEach(m => bigInner.classList.add(m));
  }

  // HOME: the big frame offers help with one topic, and switches topic every 30-45 seconds.
  const homeTopics = C.topics.filter(t => t.home);
  let homeIndex = 0, homeTimer = null;
  const homeTopic = () => homeTopics[homeIndex % homeTopics.length];
  function home() {
    view = "home"; hush(); clearActive(); clearTimeout(storyTimer); window.SFX && SFX.stop();
    setMode("is-home");
    renderHome();
    scheduleHomeSwitch();
  }
  function renderHome(fade) {
    const ht = homeTopic();
    const paint = () => {
      bigText.innerHTML = `
        <div class="brand">Vitalis</div>
        <div class="meta">${today()}</div>
        <h1>${ht.home.question}</h1>
        <div class="spacer"></div>
        <div class="btns">
          <button class="btn btn--big" data-topic="${ht.id}">Ja, laat het zien</button>
          <button class="btn btn--ghost" data-go="help">Andere vraag</button>
        </div>`;
      $("#bigPhoto").innerHTML = `<img id="bigImg" alt=""><div class="big__credit" id="bigCredit"></div><div class="big__art big__art--img"><img src="${ht.home.img}" alt=""></div>`;
      rebindPhoto();
      bigInner.classList.remove("is-fading");
    };
    if (fade) { bigInner.classList.add("is-fading"); setTimeout(paint, 600); } else paint();
  }
  function scheduleHomeSwitch() {
    clearTimeout(homeTimer);
    homeTimer = setTimeout(() => {
      // only switch when the wall is on home, nobody is standing at the big frame and the narrator is quiet
      if (view === "home" && !bigStill && !(synth && synth.speaking) && homeTopics.length > 1) { homeIndex++; renderHome(true); }
      scheduleHomeSwitch();
    }, (30 + Math.random() * 15) * 1000);
  }

  // STORY: tap a small frame -> only that photo in the big frame, sound + narrator, then back home.
  let storyTimer = null;
  function openStory(p, el) {
    view = "story"; clearTimeout(storyTimer); setMode("is-photo");
    clearActive(); el.classList.add("is-active");
    flyTo(el, p);
    bigText.innerHTML = "";
    $("#bigPhoto").innerHTML = `<img id="bigImg" alt="${p.title}"><div class="big__credit" id="bigCredit"></div>
      <button class="big__close" data-go="home" aria-label="Stoppen">✕</button>`;
    rebindPhoto(); setPhoto(p.img, "");
    window.SFX && SFX.play(p.id);
    const text = `${p.title}, ${p.year}. ${p.story.join(" ")}`;
    hush();
    storyTimer = setTimeout(() => {                      // let the sounds set the scene first
      window.SFX && SFX.duck(true);
      say(text, () => {
        window.SFX && SFX.duck(false);
        storyTimer = setTimeout(() => { if (view === "story") home(); }, 4000);   // linger a moment, then home
      });
    }, 2200);
    poke();
  }
  function rebindPhoto() { bigImg = $("#bigImg"); bigCredit = $("#bigCredit"); }

  function flyTo(el, p) {
    const sr = stage.getBoundingClientRect(), s = sr.width / W;
    const a = el.querySelector(".frame__window").getBoundingClientRect();
    const b = $("#bigPhoto").getBoundingClientRect();
    const r = (q) => ({ x: (q.left - sr.left) / s, y: (q.top - sr.top) / s, w: q.width / s, h: q.height / s });
    const A = r(a), B = r(b);
    const img = document.createElement("img");
    img.src = p.img; img.className = "fly";
    img.style.cssText += `left:${A.x}px;top:${A.y}px;width:${A.w}px;height:${A.h}px`;
    stage.appendChild(img);
    img.animate([
      { left: A.x + "px", top: A.y + "px", width: A.w + "px", height: A.h + "px", opacity: 1 },
      { left: B.x + "px", top: B.y + "px", width: B.w + "px", height: B.h + "px", opacity: 1, offset: .85 },
      { left: B.x + "px", top: B.y + "px", width: B.w + "px", height: B.h + "px", opacity: 0 }
    ], { duration: 900, easing: "cubic-bezier(.3,.7,.2,1)" }).onfinish = () => img.remove();
  }

  /* ----- help ----- */
  const ICONS = {
    sock:  `<path d="M60 18h40v64c0 10 6 16 18 24 16 10 22 22 18 36-5 15-22 22-40 14L50 136c-14-7-18-22-12-34l22-36z" fill="#e9dfcf" stroke="#173d2c" stroke-width="6" stroke-linejoin="round"/><path d="M60 34h40" stroke="#173d2c" stroke-width="6"/>`,
    pill:  `<rect x="30" y="50" width="120" height="100" rx="18" fill="#e9dfcf" stroke="#173d2c" stroke-width="6"/><circle cx="90" cy="90" r="22" fill="#fff" stroke="#173d2c" stroke-width="6"/><rect x="58" y="126" width="64" height="12" rx="6" fill="#173d2c"/><circle cx="130" cy="66" r="7" fill="#8b3a1e"/>`,
    sun:   `<circle cx="90" cy="90" r="30" fill="#f2c45a" stroke="#173d2c" stroke-width="6"/>${[0,45,90,135,180,225,270,315].map(a=>`<line x1="90" y1="38" x2="90" y2="20" stroke="#173d2c" stroke-width="6" stroke-linecap="round" transform="rotate(${a} 90 90)"/>`).join("")}`,
    glove: `<path d="M55 160V95l-14-30c-4-9 8-15 13-6l13 25V40c0-10 14-10 14 0v40-52c0-10 14-10 14 0v52-44c0-10 14-10 14 0v46-32c0-10 14-10 14 0v80c0 20-12 30-30 30H55z" fill="#f2c45a" stroke="#173d2c" stroke-width="6" stroke-linejoin="round"/>`,
    foot:  `<path d="M50 30h36v80c0 10 8 16 26 18 22 3 32 14 30 26-2 10-12 14-26 14H62c-10 0-16-6-14-16z" fill="#e9dfcf" stroke="#173d2c" stroke-width="6" stroke-linejoin="round"/><path d="M40 50l20-14M40 70l20-14" stroke="#8b3a1e" stroke-width="5" stroke-linecap="round"/>`,
    up:    `<path d="M70 160V60M110 160V60" stroke="#173d2c" stroke-width="6"/><path d="M90 20l-30 34h60z" fill="#173d2c"/><path d="M62 120h56M62 95h56" stroke="#c9a24e" stroke-width="6"/>`,
    knee:  `<path d="M70 20v60c0 14-6 22-6 34v48M110 20v60c0 14 6 22 6 34v48" stroke="#173d2c" stroke-width="6" fill="none"/><path d="M64 96h52" stroke="#8b3a1e" stroke-width="6" stroke-dasharray="6 6"/><path d="M66 112h48" stroke="#173d2c" stroke-width="8"/>`,
    bell:  `<path d="M90 30c-26 0-40 20-40 46v30l-12 18h104l-12-18V76c0-26-14-46-40-46z" fill="#f2c45a" stroke="#173d2c" stroke-width="6" stroke-linejoin="round"/><circle cx="90" cy="140" r="10" fill="#173d2c"/><path d="M30 50c-8 10-10 22-8 32M150 50c8 10 10 22 8 32" stroke="#8b3a1e" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    button:`<rect x="30" y="40" width="120" height="110" rx="18" fill="#e9dfcf" stroke="#173d2c" stroke-width="6"/><circle cx="90" cy="90" r="30" fill="#2e7d4f" stroke="#173d2c" stroke-width="6"/><path d="M120 150l20 20" stroke="#173d2c" stroke-width="6" stroke-linecap="round"/>`,
    check: `<circle cx="90" cy="90" r="60" fill="#dcefe2" stroke="#173d2c" stroke-width="6"/><path d="M62 92l20 20 38-42" stroke="#173d2c" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
  };
  const svg = (k) => (window.ILLUS && ILLUS.art[k])
    ? `<svg viewBox="0 0 240 240" aria-hidden="true">${ILLUS.defs}${ILLUS.art[k]}</svg>`
    : `<svg viewBox="0 0 180 180" aria-hidden="true">${ICONS[k] || ""}</svg>`;

  function help(msg) {
    view = "help"; clearInterval(rotTimer); clearActive(); window.SFX && SFX.stop(); setMode("is-wide");
    bigText.innerHTML = `
      <button class="back" data-go="home">‹ Terug</button>
      <h2>Waar kan ik u mee helpen?</h2>
      <div class="topics">${C.topics.map(t => `<button class="topic" data-topic="${t.id}">${svg(t.icon)}${t.label}</button>`).join("")}</div>
      <div class="btns btns--row"><button class="btn btn--mic" id="micBtn">🎤 Vraag het mij</button></div>
      <div class="answer" id="answer">${msg || "Tik op een onderwerp, of tik op 'Vraag het mij' en stel uw vraag."}</div>`;
    $("#micBtn").onclick = listen;
    if (msg) say(msg);
  }

  function topic(id, i = 0) {
    const t = C.topics.find(x => x.id === id); if (!t) return;
    view = "topic"; setMode("is-wide");
    const s = t.steps[i], last = i === t.steps.length - 1;
    bigText.innerHTML = `
      <div class="tstep">
      <div class="tstep__pic"><span class="step__num">${i + 1}</span>${s.img ? `<img src="${s.img}" alt="">` : svg(s.art)}</div>
      <div class="tstep__body">
      <button class="back" data-go="home">‹ Terug</button>
      <h2>${t.label}</h2>
      <div class="progress">${t.steps.map((_, n) => `<i class="${n <= i ? "on" : ""}"></i>`).join("")}</div>
      <p class="step__text">${s.text}</p>
      <div class="spacer"></div>
      <div class="btns btns--row">
        <button class="btn btn--ghost" data-again>Nog een keer</button>
        <button class="btn" data-ok>${last ? "Gelukt, klaar" : "Gelukt ›"}</button>
      </div>
      <div class="confirm" id="confirm"></div>
      <div class="note">Voorbeeldtekst — wordt nog gecontroleerd door Vitalis.</div>
      </div></div>`;

    // The narrator explains this step, asks if it worked, and waits for "ja" (voice) or a tap on "Gelukt".
    const token = ++stepToken;
    const next = () => {
      if (token !== stepToken) return; stopConfirm();
      if (last) { stepToken++; say("Goed gedaan! Uw steunkousen zitten goed. Fijne dag verder.", () => { if (view === "topic") home(); }); }
      else topic(id, i + 1);
    };
    const again = () => { if (token !== stepToken) return; stopConfirm(); explain(false); };
    const line = `Stap ${i + 1}. ${s.text}`;
    const question = last ? "Zit de kous goed? Zeg ja, of tik op gelukt." : "Is het gelukt? Zeg ja, of tik op gelukt. Dan gaan we verder.";
    function explain(first) {
      say(`${first && i === 0 ? `${t.label}. Ik leg het u stap voor stap uit. ` : ""}${line} ${question}`, () => {
        if (token !== stepToken || view !== "topic") return;
        askConfirm({ yes: next, repeat: again });
      });
    }
    bigText.querySelector("[data-ok]").onclick = next;
    bigText.querySelector("[data-again]").onclick = again;
    explain(true);
  }

  /* ----- spoken confirmation: listens briefly for "ja" / "nog een keer" ----- */
  let stepToken = 0, confirmRec = null;
  const YES = /\b(ja|jawel|gelukt|klaar|volgende|verder|oke|okay|ok|goed|zit goed)\b/;
  const REPEAT = /\b(nee|nog een keer|nog eens|herhaal|opnieuw|wat|pardon|niet gelukt)\b/;
  function stopConfirm() { if (confirmRec) { try { confirmRec.abort(); } catch {} confirmRec = null; } $("#listening").hidden = true; }
  function askConfirm({ yes, repeat }) {
    const box = $("#confirm"); if (box) box.textContent = "Tik op 'Gelukt' of zeg 'ja'.";
    if (!SR) return;                                    // no speech recognition: the button still works
    stopConfirm();
    const r = confirmRec = new SR(); r.lang = "nl-NL"; r.interimResults = false; r.maxAlternatives = 3;
    $("#listening").hidden = false;
    r.onresult = (e) => {
      const said = [...e.results[0]].map(a => a.transcript.toLowerCase()).join(" | ");
      if (REPEAT.test(said)) repeat(); else if (YES.test(said)) yes();
      else if (box) box.textContent = "Ik verstond u niet goed. Tik op 'Gelukt' of zeg 'ja'.";
    };
    r.onerror = () => {};
    r.onend = () => { if (confirmRec === r) { confirmRec = null; $("#listening").hidden = true; } };
    try { r.start(); } catch {}
    setTimeout(() => { if (confirmRec === r) r.stop(); }, 9000);
  }

  /* ----- "Vraag het mij": speech -> prepared topic only ----- */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  function match(text) {
    const words = text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    let best = null, score = 0;
    for (const t of C.topics) {
      const sc = t.keywords.filter(k => words.includes(k)).length;
      if (sc > score) { score = sc; best = t; }
    }
    return best;
  }
  function handleQuestion(text) {
    const t = match(text);
    if (t) topic(t.id);
    else help(`U vroeg: "${text}". Daar weet ik het antwoord niet op. Vraag het gerust aan een verzorgende.`);
  }
  let rec = null;
  function listen() {
    if (!SR) { help("Spreken werkt niet in deze browser. Tik op een onderwerp."); return; }
    if (rec) { rec.stop(); return; }
    hush();
    rec = new SR(); rec.lang = "nl-NL"; rec.interimResults = false; rec.maxAlternatives = 3;
    const mic = $("#micBtn"); mic && mic.classList.add("is-on"); $("#listening").hidden = false;
    let got = false;
    rec.onresult = (e) => { got = true; const alts = [...e.results[0]].map(a => a.transcript); handleQuestion(alts.find(a => match(a)) || alts[0]); };
    rec.onerror = () => {};
    rec.onend = () => { $("#listening").hidden = true; mic && mic.classList.remove("is-on"); rec = null;
      if (!got && view === "help") $("#answer").textContent = "Ik heb niets gehoord. Tik nog een keer op 'Vraag het mij'."; };
    rec.start();
    setTimeout(() => rec && rec.stop(), 8000);   // never listen longer than 8 seconds
  }

  /* ----- navigation clicks ----- */
  bigInner.addEventListener("click", (e) => {
    const g = e.target.closest("[data-go]"); if (g) ({ home, help })[g.dataset.go]();
    const t = e.target.closest("[data-topic]"); if (t) topic(t.dataset.topic);
  });

  /* ----- back to home after 2 minutes without interaction ----- */
  let idle = 0;
  const poke = () => (idle = performance.now());
  ["pointerdown", "keydown"].forEach(ev => addEventListener(ev, poke));
  setInterval(() => { if (view !== "home" && performance.now() - idle > 120000 && !(synth && synth.speaking)) home(); }, 5000);

  /* ----- demo QR ----- */
  (function qr() {
    let seed = 7, out = "";
    const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    const finder = (x, y) => `<path d="M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5z" fill-rule="evenodd"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3"/>`;
    for (let y = 1; y < 28; y++) for (let x = 1; x < 28; x++) {
      const inF = (x < 9 && y < 9) || (x > 19 && y < 9) || (x < 9 && y > 19);
      if (!inF && rnd() > .52) out += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
    }
    $("#qrSvg").innerHTML = `<g fill="#173d2c">${finder(1, 1)}${finder(21, 1)}${finder(1, 21)}${out}</g>`;
  })();

  /* ----- keyboard: D = debug, C = camera on/off ----- */
  const debugEl = $("#debug"); let debugOn = false;
  addEventListener("keydown", (e) => {
    if (e.key === "d" || e.key === "D") { debugOn = !debugOn; debugEl.hidden = !debugOn; }
    if (e.key === "c" || e.key === "C") window.toggleCamera && window.toggleCamera();
  });

  home();
})();
