"use strict";

// Letter memory for age 5: picture stories, coloured dots and the dot detective game.
// Children who forget ب ت ث ن ي need a reason to remember each dot pattern, not more drills.
// Every letter has a story tied to its Bangla name (বা → বাচ্চা মাছ, তা → তারা, ছা → ছানা, নূন → নুন).
// Pictures fade in three steps: story picture → real letter with coloured dots → plain letter.

const letterFamilies = [
  { icon: "⛵", name: "নৌকা পরিবার", letters: ["baa", "taa", "thaa", "nun", "ya"],
    tip: "একই রকম বাঁক। শুধু ফোঁটা গুনে আর ফোঁটা ওপরে না নিচে দেখে চেনা যায়।" },
  { icon: "😮", name: "হাঁ-মুখ পরিবার", letters: ["jim", "haa", "kha"], tip: "ফোঁটা নেই, ভেতরে, না ওপরে?" },
  { icon: "👴", name: "দাদু পরিবার", letters: ["dal", "dhal"], tip: "দাদুর মাথায় টুপি আছে কি না দেখো।" },
  { icon: "↘️", name: "ঢাল পরিবার", letters: ["ra", "zay"], tip: "ঢালের মাথায় বল আছে কি না দেখো।" },
  { icon: "🪜", name: "দাঁত পরিবার", letters: ["sin", "shin"], tip: "দাঁতের ওপরে শিশির আছে কি না দেখো।" },
  { icon: "🥚", name: "ডিম-ঘর পরিবার", letters: ["sad", "dad"], tip: "ঘরের ওপরে ফোঁটা আছে কি না দেখো।" },
  { icon: "🌴", name: "তালগাছ পরিবার", letters: ["tah", "zah"], tip: "তালগাছের পাশে তাল আছে কি না দেখো।" },
  { icon: "👂", name: "কান পরিবার", letters: ["ayn", "ghayn"], tip: "কানের মাথায় পোকা আছে কি না দেখো।" },
  { icon: "🌷", name: "ফুল পরিবার", letters: ["fa", "qaf"], tip: "এক ফোঁটা না দুই ফোঁটা? লেজ কত নিচে?" },
  { icon: "✨", name: "একাই চেনা যায়", letters: ["alif", "lam", "kaf", "mim", "waw", "ha"], tip: "এদের আকার আলাদা। ছবিটা মনে রাখো।" }
];

const dotWords = ["কোনো ফোঁটা নেই", "এক ফোঁটা", "দুই ফোঁটা", "তিন ফোঁটা"];
const placeWords = { up: "ওপরে", down: "নিচে" };
for (const id of Object.keys(arabicLetters)) banglaClips.add("name-" + id);
for (const clip of ("dots-intro dots-count dots-place dots-name dots-try dots-0 dots-1 dots-2 dots-3 dots-up dots-down " +
  "story-intro story-real story-plain warm-intro detective-done").split(" ")) banglaClips.add(clip);

function familyOf(id) {
  return letterFamilies.find(family => family.letters.includes(id));
}

function dotRule(id) {
  const { dots, place } = arabicLetters[id];
  return dots ? `${dotWords[dots]}, ${placeWords[place]}` : dotWords[0];
}

function dotRuleClips(id) {
  const { dots, place } = arabicLetters[id];
  return dots ? ["dots-" + dots, "dots-" + place] : ["dots-0"];
}

// Story pictures for the boat family. The curve is the letter body and the "dots" are the story objects.
function letterScene(id) {
  const water = `<path d="M0 140 Q20 132 40 140 T80 140 T120 140 T160 140 T200 140 T240 140 V190 H0Z" fill="#9ed6ea"/>`;
  const boat = `<path d="M36 64 Q20 128 120 122 Q214 116 204 60" fill="none" stroke="#7a4a26" stroke-width="15" stroke-linecap="round"/>`;
  const star = (x, y) => `<path fill="#ffc928" stroke="#c98a00" stroke-width="2" d="${Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 ? 7 : 16, a = Math.PI / 5 * i - Math.PI / 2;
    return (i ? "L" : "M") + (x + r * Math.cos(a)).toFixed(1) + " " + (y + r * Math.sin(a)).toFixed(1);
  }).join("")}Z"/>`;
  const chick = (x, y) => `<g transform="translate(${x} ${y})"><circle r="13" fill="#ffd84a" stroke="#d9a400" stroke-width="2"/>
    <path d="M12 -1 L21 3 L12 6Z" fill="#f08a24"/><circle cx="5" cy="-4" r="2.4" fill="#2b2118"/></g>`;
  const fish = `<g transform="translate(120 164)"><ellipse rx="21" ry="11" fill="#f08a24"/><path d="M17 0 L33 -11 L33 11Z" fill="#f08a24"/>
    <circle cx="-10" cy="-3" r="2.6" fill="#2b2118"/></g>`;
  const scenes = {
    baa: water + boat + fish,
    taa: water + boat + star(98, 40) + star(142, 40),
    thaa: water + boat + chick(98, 50) + chick(142, 50) + chick(120, 20),
    nun: `<path d="M20 168 H220" stroke="#c7b48c" stroke-width="6" stroke-linecap="round"/>
      <path d="M56 58 Q46 158 120 158 Q194 158 184 58" fill="none" stroke="#2f6aa8" stroke-width="15" stroke-linecap="round"/>
      <rect x="110" y="16" width="20" height="20" rx="4" fill="#fff" stroke="#8a8a8a" stroke-width="2.5" transform="rotate(12 120 26)"/>`,
    ya: `<path d="M182 40 Q150 28 146 56 Q144 82 176 92 Q206 104 186 128 Q158 150 100 146 Q52 142 44 112" fill="none" stroke="#5b4a9a" stroke-width="14" stroke-linecap="round"/>
      <circle cx="187" cy="44" r="4" fill="#5b4a9a"/><path d="M190 38 L204 42 L190 47Z" fill="#f08a24"/>
      ${[108, 136].map(x => `<ellipse cx="${x}" cy="172" rx="9" ry="11" fill="#fff4d6" stroke="#c9a66b" stroke-width="2.5"/>`).join("")}`
  };
  if (!scenes[id]) return `<div class="story-emoji" aria-hidden="true">${arabicLetters[id].icon}</div>${glyph(id)}`;
  return `<svg viewBox="0 0 240 190" class="story-scene" role="img" aria-label="${arabicLetters[id].name}: ${arabicLetters[id].clue}">${scenes[id]}</svg>`;
}

// Draw a letter in the page's Arabic font and colour every detached mark (the dots) orange.
function paintLetter(canvas) {
  const id = canvas.dataset.letter;
  if (!owns(arabicLetters, id)) return;
  const align = (canvas.dataset.align || id).split(",").filter(key => owns(arabicLetters, key));
  const ctx = canvas.getContext("2d");
  const { width: w, height: h } = canvas;
  ctx.clearRect(0, 0, w, h);
  ctx.font = Math.round(h * 0.66) + "px " + getComputedStyle(document.body).getPropertyValue("--arabic");
  ctx.textAlign = "center";
  // Keep the bases of compared letters level even when one has dots above and the other below.
  const metrics = align.map(key => ctx.measureText(arabicLetters[key].glyph));
  const ascent = Math.max(...metrics.map(m => m.actualBoundingBoxAscent));
  const descent = Math.max(...metrics.map(m => m.actualBoundingBoxDescent));
  ctx.fillStyle = "#193830";
  ctx.fillText(arabicLetters[id].glyph, w / 2, (h + ascent - descent) / 2, w - 50);
  const pixels = ctx.getImageData(0, 0, w, h);
  const seen = new Uint8Array(w * h);
  const pieces = [];
  for (let start = 0; start < seen.length; start++) {
    if (seen[start] || !pixels.data[start * 4 + 3]) continue;
    const region = [start];
    seen[start] = 1;
    for (let i = 0; i < region.length; i++) {
      const pos = region[i];
      const x = pos % w;
      for (const n of [x + 1 < w ? pos + 1 : -1, x ? pos - 1 : -1, pos + w, pos - w]) {
        if (n >= 0 && n < seen.length && pixels.data[n * 4 + 3] && !seen[n]) {
          region.push(n);
          seen[n] = 1;
        }
      }
    }
    pieces.push(region);
  }
  pieces.sort((a, b) => b.length - a.length);
  // Small marks are dots. The hamza-like stroke inside ك is part of the letter, so keep it dark.
  const body = pieces[0]?.length || 0;
  const dots = [];
  for (const mark of pieces.slice(1)) {
    if (arabicLetters[id].dots === 0 || mark.length > body * 0.25) continue;
    for (const pixel of mark) pixels.data.set([214, 70, 18], pixel * 4);
    const xs = mark.map(pixel => pixel % w), ys = mark.map(pixel => Math.floor(pixel / w));
    dots.push([(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2, Math.max(...xs) - Math.min(...xs)]);
  }
  ctx.putImageData(pixels, 0, 0);
  // Enlarge each dot into a bright circle so a small child can see and touch it while counting.
  for (const [x, y, size] of dots) {
    // Grow each dot, but never so much that neighbouring dots merge into one blob.
    const gap = Math.min(Infinity, ...dots.filter(d => d[0] !== x || d[1] !== y).map(d => Math.hypot(d[0] - x, d[1] - y)));
    const radius = Math.min(Math.max(size * 0.8, h * 0.035), gap * 0.42);
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = "#e0521b";
    ctx.fill();
    ctx.lineWidth = Math.max(3, h * 0.01);
    ctx.strokeStyle = "#ffd27a";
    ctx.stroke();
  }
}

function dotCanvas(id, align = id, size = [420, 330]) {
  return `<canvas class="dot-canvas" width="${size[0]}" height="${size[1]}" data-letter="${id}" data-align="${align}"
    role="img" aria-label="${arabicLetters[id].glyph} · ${dotRule(id)}"></canvas>`;
}

function dotPips(count) {
  return count ? `<span class="dot-pips" aria-hidden="true">${"●".repeat(count)}</span>` : `<span class="dot-pips none" aria-hidden="true">○</span>`;
}

const memory = (() => {
  let story = null;
  let hunt = null;

  // Async narration that reports whether it finished without being replaced by newer speech.
  async function say(...parts) {
    let finished = false;
    const playback = narrate(parts, () => { finished = true; });
    const token = speechGeneration;
    await playback;
    return finished && token === speechGeneration;
  }

  function attempts() {
    return progress.filter(entry => entry.profile === "age5" && owns(arabicLetters, entry.letter || ""));
  }

  function misses(id) {
    return attempts().filter(entry => entry.letter === id &&
      (entry.kind === "name" ? entry.result !== "named" : entry.choice && entry.choice !== entry.letter)).length;
  }

  // Most-confused pairs, so parents see exactly which letters swap places in the child's memory.
  function confusions(limit = 5) {
    const counts = new Map();
    for (const entry of attempts()) {
      if (!entry.choice || entry.choice === entry.letter || !owns(arabicLetters, entry.choice)) continue;
      const key = [entry.letter, entry.choice].sort().join(",");
      counts.set(key, (counts.get(key) || 0) + 1);
    }
    return [...counts].sort((a, b) => b[1] - a[1]).slice(0, limit).map(([key, count]) => ({ pair: key.split(","), count }));
  }

  /* ---------- Story gallery and story card ---------- */

  function gallery() {
    if (story) return storyCard();
    return `<section class="story-home">
      <div class="paper-hero story-hero"><div>
        <div class="daily-tag">৫ বছর · মনে রাখার খেলা</div>
        <h1>অক্ষরের গল্প</h1>
        <p>প্রতিটি অক্ষরের একটা ছবি-গল্প আছে। গল্প মনে থাকলে ফোঁটা আর নামও মনে থাকে।</p>
        <div class="story-actions">${navButton("🔍 ফোঁটা গোয়েন্দা", "memory-detective", "", "daily-play")}
        ${navButton("⛵ নৌকা পরিবার দিয়ে শুরু", "memory-open", 'data-choice="baa"', "secondary")}</div></div>
        <div class="story-hero-art">${letterScene("taa")}</div></div>
      ${letterFamilies.map(family => `<section class="panel story-family">
        <div class="section-head"><h2>${family.icon} ${family.name}</h2>
        ${family.letters.length < 6 ? `<div class="daily-links">${navButton("🔍 গোয়েন্দা", "memory-focus", `data-choice="${family.letters.join(",")}"`, "secondary")}
        ${navButton("দুটো একসঙ্গে খেলি", "memory-pair", `data-choice="${family.letters.slice(0, 2).join(",")}"`, "secondary")}</div>` : ""}</div>
        <p class="muted">${family.tip}</p>
        <div class="story-grid" dir="rtl">${family.letters.map(id => `
          <button type="button" class="story-tile" data-action="memory-open" data-choice="${id}">
            ${glyph(id)}<span class="story-icon" aria-hidden="true">${arabicLetters[id].icon}</span>
            <span class="story-name" dir="ltr">${arabicLetters[id].name}</span>
            <small dir="ltr">${dotRule(id)}</small></button>`).join("")}</div>
      </section>`).join("")}
      <section class="panel story-family"><h2>বড়দের জন্য</h2>
        <p>প্রথমে ছবির গল্প বলুন, তারপর আসল অক্ষরে রঙিন ফোঁটা দেখান, শেষে সাধারণ অক্ষর। শিশু ভুলে গেলে নাম না বলে গল্পটা মনে করিয়ে দিন: “নৌকার নিচে কী ছিল?”</p>
        <p>কাছাকাছি অক্ষর একসঙ্গে শেখানোর আগে প্রতিটি আলাদা করে দুই দিন চিনুক। ভুল হলে দুটো গল্প পাশাপাশি দেখান।</p>
        <div class="daily-links">${navButton("🖨 গল্পের কার্ড ছাপুন", "memory-print", "", "secondary")}
        <a class="button secondary" href="Age%205/Letter%20Cards.html">সাধারণ অক্ষর কার্ড</a></div>
      </section>
    </section>`;
  }

  function storyCard() {
    const { id, stage } = story;
    const letter = arabicLetters[id];
    const family = familyOf(id);
    const visual = stage === 0 ? letterScene(id) : stage === 1 ? dotCanvas(id) : `<div class="story-plain">${glyph(id)}</div>`;
    const order = letterFamilies.flatMap(group => group.letters);
    const next = order[(order.indexOf(id) + 1) % order.length];
    return `<section class="panel recall-stage story-card">
      <div class="lesson-top">${navButton("← সব গল্প", "memory-close", "", "secondary")}${mascot(profile)}
        <strong>${["ছবির গল্প", "রঙিন ফোঁটা", "আসল অক্ষর"][stage]}</strong></div>
      <div class="story-steps" aria-hidden="true">${[0, 1, 2].map(i => `<span class="${i <= stage ? "done" : ""}"></span>`).join("")}</div>
      <h1><span class="story-icon-big" aria-hidden="true">${letter.icon}</span> ${letter.name}</h1>
      <div class="story-visual">${visual}</div>
      <p class="story-text">${letter.clue}</p>
      <p class="story-rule">${dotPips(letter.dots)} ${dotRule(id)}</p>
      ${family.letters.length > 1 && family.letters.length < 6 ? `<div class="story-cousins"><span>দেখতে কাছাকাছি:</span>
        ${family.letters.filter(other => other !== id).map(other => `<button type="button" class="button secondary" data-action="memory-open" data-choice="${other}">
          ${glyph(other)} <span aria-hidden="true">${arabicLetters[other].icon}</span> ${arabicLetters[other].name}</button>`).join("")}</div>` : ""}
      <div class="kid-controls">${navButton("🔊 আবার শোনো", "memory-hear", "", "secondary kid-button")}
        ${stage < 2 ? navButton("পরের ধাপ →", "memory-stage", "", "primary kid-button") :
          navButton(`পরের অক্ষর ${arabicLetters[next].glyph} →`, "memory-open", `data-choice="${next}"`, "primary kid-button")}</div>
    </section>`;
  }

  function storyClips(id, stage) {
    if (stage === 0) return ["ar" + id, "name-" + id, id];
    if (stage === 1) return ["story-real", ...dotRuleClips(id)];
    return ["story-plain", "ar" + id];
  }

  function openStory(id) {
    story = { id, stage: 0 };
    if (view !== "stories") go("stories");
    else {
      refresh();
      window.scrollTo(0, 0);
    }
    narrate(storyClips(id, 0));
  }

  function printCards() {
    const sheet = document.createElement("article");
    sheet.id = "practice-paper";
    sheet.innerHTML = `<header>সিংহের বন · অক্ষরের গল্প <span>${savedTime.format(new Date())}</span></header>
      <div class="story-print">${letterFamilies.flatMap(family => family.letters).map(id => `<div>
        <strong>${glyph(id)}</strong><b>${arabicLetters[id].icon} ${arabicLetters[id].name}</b>
        <p>${arabicLetters[id].clue}</p></div>`).join("")}</div>`;
    cancelVoice();
    document.body.append(sheet);
    try { window.print(); } finally { sheet.remove(); }
  }

  /* ---------- Dot detective ---------- */

  function chooseLetters(focus) {
    // A short focus list plays twice so each letter is seen again after its neighbour.
    if (focus?.length) return shuffle(focus.length < 4 ? [...focus, ...focus] : focus);
    const met = new Set(attempts().map(entry => entry.letter));
    const lookAlike = Object.keys(arabicLetters).filter(id => familyOf(id).letters.length < 6);
    const boat = familyOf("baa").letters;
    // Missed letters first, then letters already met, then the boat family that most children mix up.
    const ranked = lookAlike.slice().sort((a, b) => misses(b) - misses(a) ||
      Number(met.has(b)) - Number(met.has(a)) || Number(boat.includes(b)) - Number(boat.includes(a)));
    const chosen = ranked.slice(0, 6);
    return shuffle(chosen);
  }

  function nameOptions(id) {
    const family = familyOf(id).letters.filter(other => other !== id);
    const { dots } = arabicLetters[id];
    // Prefer the neighbour the child actually confused, then one with a different number of dots.
    const confused = confusions(20).find(c => c.pair.includes(id) && family.includes(c.pair.find(x => x !== id)));
    const picks = [];
    if (confused) picks.push(confused.pair.find(x => x !== id));
    for (const other of shuffle(family)) {
      if (picks.length >= 2) break;
      if (!picks.includes(other) && (picks.length || arabicLetters[other].dots !== dots || family.length === 1)) picks.push(other);
    }
    for (const other of shuffle(family)) if (picks.length < 2 && !picks.includes(other)) picks.push(other);
    return shuffle([id, ...picks.slice(0, 2)]);
  }

  function startDetective(focus) {
    cancelVoice();
    stopSound();
    hunt = { rounds: chooseLetters(focus).map(id => ({ id, phase: "count", options: nameOptions(id), scaffold: false })), index: 0, ready: false, firstTry: 0 };
    go("detective");
    promptRound(true);
  }

  function round() {
    return hunt?.rounds[hunt.index];
  }

  function detective() {
    const r = round();
    const home = `<a class="button secondary" href="${href("stories")}" data-view="stories">⌂ গল্পে ফিরি</a>`;
    if (!r) {
      const played = hunt.rounds.map(item => item.id);
      return `<section class="panel recall-stage detective">
        <div class="lesson-top">${home}${mascot(profile)}<strong>⭐</strong></div>
        <h1>⭐ দারুণ গোয়েন্দা!</h1>
        <p>প্রথম চেষ্টায় নাম ঠিক: ${countBn(hunt.firstTry)} / ${countBn(played.length)}</p>
        <div class="detective-summary">${played.map(id => `<button type="button" class="story-tile" data-action="memory-open" data-choice="${id}">
          ${glyph(id)}<span class="story-icon" aria-hidden="true">${arabicLetters[id].icon}</span><span class="story-name">${arabicLetters[id].name}</span>
          <small>${dotRule(id)}</small></button>`).join("")}</div>
        <div class="kid-controls">${navButton("↻ আবার খেলি", "memory-detective", "", "primary kid-button")}${home}</div>
      </section>`;
    }
    const letter = arabicLetters[r.id];
    const title = { count: "কয়টা ফোঁটা?", place: "ফোঁটা কোথায়?", name: "এটা কোন অক্ষর?", done: letter.name }[r.phase];
    const visual = r.scaffold || r.phase === "done" ? dotCanvas(r.id) : `<div class="detective-letter">${glyph(r.id)}</div>`;
    let options = "";
    if (r.phase === "count") {
      options = `<div class="dot-options count">${[0, 1, 2, 3].map(n => `<button type="button" class="dot-option" data-action="memory-count" data-choice="${n}"
        ${hunt.ready ? "" : "disabled"} aria-label="${dotWords[n]}">${dotPips(n)}<span>${n ? countBn(n) : "নেই"}</span></button>`).join("")}</div>`;
    } else if (r.phase === "place") {
      options = `<div class="dot-options place">${["up", "down"].map(place => `<button type="button" class="dot-option" data-action="memory-place" data-choice="${place}"
        ${hunt.ready ? "" : "disabled"}><span class="place-art ${place}" aria-hidden="true"><i></i><b></b></span><span>${placeWords[place]}</span></button>`).join("")}</div>`;
    } else if (r.phase === "name") {
      options = `<div class="dot-options names" style="--n:${r.options.length}">${r.options.map(id => `<button type="button" class="dot-option name-card ${r.wrong === id ? "missed" : ""}"
        data-action="memory-name" data-choice="${id}" ${hunt.ready && r.wrong !== id ? "" : "disabled"}>
        <span class="story-icon" aria-hidden="true">${arabicLetters[id].icon}</span><strong>${arabicLetters[id].name}</strong></button>`).join("")}</div>`;
    } else {
      options = `<p class="story-text">${letter.clue}</p>`;
    }
    return `<section class="panel recall-stage detective">
      <div class="lesson-top">${home}${mascot(profile)}<strong>${countBn(hunt.index + 1)} / ${countBn(hunt.rounds.length)}</strong></div>
      <progress class="kid-progress" value="${hunt.index + Number(r.phase === "done")}" max="${hunt.rounds.length}" aria-label="গোয়েন্দা খেলা"></progress>
      <h1>🔍 ${title}</h1>
      <div class="detective-visual">${visual}</div>
      ${r.phase !== "count" && r.phase !== "done" ? `<p class="story-rule">${dotPips(letter.dots)} ${dotRule(r.id)}</p>` : ""}
      ${options}
      <div class="voice-status" role="status"></div>
      <div class="kid-controls">${navButton("🔊 আবার শোনো", "memory-repeat", "", "secondary kid-button")}
        ${r.phase === "done" ? navButton(hunt.index + 1 === hunt.rounds.length ? "শেষ করি ⭐" : "পরের অক্ষর →", "memory-advance", "", "primary kid-button") : ""}</div>
    </section>`;
  }

  function enable() {
    hunt.ready = true;
    for (const option of main.querySelectorAll(".dot-option")) option.disabled = option.classList.contains("missed");
  }

  function signal(choice) {
    for (const option of main.querySelectorAll(".dot-option")) option.dataset.signal = option.dataset.choice === choice ? "talk" : "";
  }

  async function promptRound(first = false) {
    const r = round();
    if (!r) return narrate(["detective-done"]);
    hunt.ready = false;
    refresh();
    if (r.phase === "done") return say("ar" + r.id, "name-" + r.id, r.id);
    if (r.phase === "count") {
      if (!await say(...(first && hunt.index === 0 ? ["dots-intro"] : []), "dots-count")) return;
    } else if (r.phase === "place") {
      if (!await say("dots-place")) return;
    } else {
      if (!await say("dots-name")) return;
      for (const id of r.options) {
        if (view !== "detective" || round() !== r) return;
        signal(id);
        if (!await say("name-" + id, 200)) return;
      }
      signal(null);
    }
    enable();
  }

  async function answer(kind, choice) {
    const r = round();
    if (!r || !hunt.ready || r.phase !== kind) return;
    const letter = arabicLetters[r.id];
    hunt.ready = false;
    if (kind === "count") {
      const n = Number(choice);
      if (n !== letter.dots) {
        r.scaffold = true;
        refresh();
        // Colour the dots instead of saying the answer, so the child still does the counting.
        if (!await say("dots-try")) return;
        return promptRound();
      }
      r.phase = letter.dots ? "place" : "name";
      refresh();
      if (!await say("good", "dots-" + n)) return;
      return promptRound();
    }
    if (kind === "place") {
      if (choice !== letter.place) {
        r.scaffold = true;
        refresh();
        if (!await say("dots-try")) return;
        return promptRound();
      }
      r.phase = "name";
      refresh();
      if (!await say("nice", "dots-" + choice)) return;
      return promptRound();
    }
    if (!r.options.includes(choice)) return;
    if (!r.recorded) {
      r.recorded = true;
      record("sound", { source: "detective", letter: r.id, choice });
      if (choice === r.id) hunt.firstTry++;
    }
    if (choice !== r.id) {
      // Contrast the two stories so the child links each dot pattern to its own picture.
      r.wrong = choice;
      r.scaffold = true;
      refresh();
      signal(choice);
      if (!await say("picked", "name-" + choice, choice)) return;
      if (!await say("wanted", "name-" + r.id, r.id)) return;
      signal(null);
      return enable();
    }
    r.phase = "done";
    refresh();
    say(r.wrong ? "effort" : ["good", "nice", "bravo"][hunt.index % 3], "ar" + r.id, "name-" + r.id, r.id);
  }

  function refresh() {
    render();
  }

  function act(action, choice) {
    if (profile !== "age5") return;
    if (action === "memory-open" && owns(arabicLetters, choice)) return openStory(choice);
    if (action === "memory-close") {
      story = null;
      cancelVoice();
      return refresh();
    }
    if (action === "memory-print") return printCards();
    if (action === "memory-detective") return startDetective();
    if (action === "memory-pair") {
      const pair = (choice || "").split(",");
      if (pair.length === 2 && pair.every(id => owns(arabicLetters, id)) && pair[0] !== pair[1]) return startPatterns(pair);
      return;
    }
    if (action === "memory-focus") {
      const ids = (choice || "").split(",").filter(id => owns(arabicLetters, id));
      if (ids.length) return startDetective(ids);
      return;
    }
    if (view === "stories" && story) {
      if (action === "memory-hear") return narrate(storyClips(story.id, story.stage));
      if (action === "memory-stage" && story.stage < 2) {
        story.stage++;
        refresh();
        return narrate(storyClips(story.id, story.stage));
      }
    }
    if (view !== "detective" || !hunt) return;
    if (action === "memory-repeat") return promptRound();
    if (action === "memory-count") return answer("count", choice);
    if (action === "memory-place") return answer("place", choice);
    if (action === "memory-name") return answer("name", choice);
    if (action === "memory-advance" && round()?.phase === "done") {
      hunt.index++;
      return promptRound();
    }
  }

  // Opening a story from another screen keeps it; choosing the stories tab again shows the gallery.
  function leave(page, from) {
    if (page !== "stories" || from === "stories") story = null;
    if (page !== "detective") hunt = null;
  }

  return { gallery, detective, act, leave, confusions, startDetective };
})();
