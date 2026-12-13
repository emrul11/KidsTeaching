"use strict";

const daily = (() => {
  const key = "little-learning-club.age5.daily.v1";
  const titles = {
    speak:"নিজে নাম বলো", say:"নিজে নাম বলো", trace:"আঙুল দিয়ে আঁকো",
    match:"জোড়া মেলাও", find:"শুনে খুঁজে দাও", sound:"কে ঠিক বলেছে?",
    compare:"পার্থক্যটা দেখো", clue:"ধাঁধা শুনে খোঁজো", story:"অক্ষরের গল্প", dots:"ফোঁটা গোয়েন্দা"
  };
  for (const id of "pencil sun moon which point tip watch touch later mouth done rest yourturn compare repeat start".split(" ")) {
    banglaClips.add("daily-" + id);
  }
  const today = () => dayKey(new Date());
  const plan = () => dailyPlan.schedule(progress,today());
  const button = (label,action,style="",extra="") => navButton(label,"daily-"+action,extra,style);
  const smallDate = new Intl.DateTimeFormat("bn-BD",{month:"short",day:"numeric",timeZone:"UTC"});
  const dateText = n => smallDate.format(new Date(n*86400000));
  const link = (page,label) => `<a class="button secondary" href="${href(page)}" data-view="${page}">${label}</a>`;
  let session = null, draft = null, boardPair, adult = false, saveFailed = false;
  const step = () => session.steps[session.index];
  const isQuestion = s => ["match","sound","find","clue"].includes(s.type);
  const canAdvance = s => s.done || ["trace","compare","story"].includes(s.type);
  const scored = s => !s.retry && ["match","sound","find"].includes(s.type);

  function restore() {
    try {
      const d = JSON.parse(localStorage.getItem(key));
      if (d?.day === today() && dailyPlan.validPair(d.pair) && Array.isArray(d.steps) &&
          d.steps.length <= 30 && Number.isInteger(d.index) && d.index >= 0 && d.index < d.steps.length &&
          d.steps.every(s=>s && Object.hasOwn(titles,s.type) && dailyPlan.validPair(s.options) && s.options.includes(s.id) &&
            (s.warm ? s.type==="sound" : d.pair.includes(s.id) && s.options.every(id=>d.pair.includes(id))))) return d;
    } catch {}
    return null;
  }

  function save() {
    draft = step() ? session : null;
    try {
      if (draft) localStorage.setItem(key,JSON.stringify(draft));
      else localStorage.removeItem(key);
      saveFailed = false;
    } catch { saveFailed = true; }
  }

  function leave() {
    session = null;
  }

  function week(schedule) {
    const days = new Set(schedule.finished.map(e=>e.day));
    return `<div class="day-row" aria-label="গত সাত দিনের খেলা">${Array.from({length:7},(_,i)=>{
      const n = schedule.today - 6 + i;
      const day = new Date(n*86400000).toISOString().slice(0,10);
      return `<span class="${days.has(day)?"done":""} ${i===6?"today":""}" aria-label="${dateText(n)} ${days.has(day)?"খেলেছে":"খেলেনি"}">
        <b>${days.has(day)?"★":"·"}</b>${i===6?"আজ":countBn(Number(day.slice(-2)))}</span>`;
    }).join("")}</div>`;
  }

  function home() {
    const p = plan();
    if (!draft || draft.day!==today()) draft = restore();
    boardPair = draft?.pair || p.pair;
    if (draft) adult = draft.adult;
    const select = (id,i) => `<select class="daily-select" aria-label="${i?"দ্বিতীয়":"প্রথম"} অক্ষর" ${draft?"disabled":""}>
      ${Object.entries(arabicLetters).map(([k,l])=>`<option value="${k}" ${k===id?"selected":""}>${l.glyph} · ${l.name}</option>`).join("")}</select>`;
    return `<section class="daily-home">
      <div class="paper-hero">
        <div><div class="daily-tag">কুমন থেকে অনুপ্রাণিত · ৫ বছর</div>
        <h1>${draft?"যেখানে থেমেছিলে":p.complete?"আজকের তারা পেয়েছ!":"একটু একটু করে শিখি"}</h1>
        <p>${draft?`আর ${countBn(draft.steps.length-draft.index)}টি ধাপ।`:p.complete?"আজ এতটুকুই যথেষ্ট। কাল আবার দেখা হবে।":"দুটো অক্ষর। এঁকে দেখি, খুঁজে দেখি, নিজে বলি।"}</p>
        ${button(draft?"▶ বাকি খেলা খেলি":p.complete?"↻ আবার খেলি":"▶ আজকের খেলা","start","daily-play")}</div>
        <div class="daily-friends" aria-hidden="true">${friend(0)}${mascot(profile)}${friend(1)}</div>
      </div>
      <div class="daily-panels">
        <article class="panel"><h2>আমার তারা</h2>${week(p)}<p>খেলা শেষ করলেই একটা তারা।</p></article>
        <article class="panel"><h2>বড়দের সঙ্গে</h2>
          <label class="adult-option"><input type="checkbox" id="daily-adult" ${adult?"checked":""} ${draft?"disabled":""}> আমি শুনে মুখের উত্তর চিহ্নিত করব</label>
          <div class="daily-links">${button("✎ আজকের ছাপার পাতা","print","secondary")}${link("progress","অগ্রগতি →")}</div>
        </article>
      </div>
      <details class="panel daily-parent"><summary>বড়দের জন্য · আজকের অক্ষর ও শেখানোর পদ্ধতি</summary>
        <div class="daily-links">${boardPair.map(select).join("")}
        ${draft?button("এই অসমাপ্ত খেলা ছেড়ে নতুন জোড়া বাছুন","new","secondary"):""}</div>
        <p>${draft?"থেমে যাওয়া খেলার জোড়া রাখা আছে। আগের উত্তর অগ্রগতিতে থাকবে।":p.complete?"আজকের জোড়া আবার খেলতে পারেন। একই দিনে বারবার খেলে পরের স্তরে যাবে না।":
          p.pending.length?"আগের উত্তর দেখে অনুশীলনের সময় হয়েছে এমন অক্ষর বাছা হয়েছে।":"প্রথমে আলাদা দেখতে দুটো অক্ষর নিন। পরে কাছাকাছি দুটো মেলান।"} চাইলে শুরুর আগে অক্ষর বদলান।</p>
        <p>শিশুকে সময় দিন। নাম বলে দেওয়ার আগে অপেক্ষা করুন। সূর্য আর চাঁদ দুটো নাম শোনাবে। যে ঠিক বলেছে, তার ছবিতে চাপ দিতে বলুন। হলুদ বাতিতে সাহায্য পাওয়া যাবে।</p>
        <p>নিজে নাম বলা যাচাই করতে উপরের ঘরে টিক দিন। চেনা অক্ষরের নাম আগে জিজ্ঞেস করা হবে। টিক না দিলে শিশু নিজে বলে নাম শুনতে পারবে। মাইক লাগবে না।</p>
        <p>কাগজে অক্ষর লিখে উল্টো ক্রমে দেখান। ক্লান্ত হলে বিরতি দিন। একই দিনে আবার খুললে থামার জায়গা থেকে শুরু করা যাবে।</p>
        <small>এটি আমাদের তৈরি খেলা। কুমনের ছোট ধাপে শেখার ধারণা ব্যবহার করা হয়েছে। কুমনের অনুমোদিত পাঠ্যক্রম নয়। সূর্য ও চাঁদ © Twitter, Inc. ও Twemoji অবদানকারীরা · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>।</small>
      </details>
      ${saveFailed?'<p role="alert">এই ব্রাউজারে বিরতির জায়গা রাখা যায়নি।</p>':""}
    </section>`;
  }

  function tipFor(id, row) {
    if (row.match===false) return "একই অক্ষরের দুটো কার্ড পাশাপাশি রাখুন। তারপর একটির জায়গা বদলে জোড়া খুঁজতে বলুন।";
    if (row.find===false) return "নাম শুনিয়ে আলাদা দেখতে দুটো অক্ষর থেকে খুঁজতে দিন।";
    if (row.sound===false) return "অক্ষরটি দেখান। দুটো নাম বলুন। সঠিক নামটি বেছে নিয়ে বলতে দিন।";
    if (row.name===false) return "নাম শোনানোর পর একসঙ্গে বলুন। একটু পরে শুধু অক্ষরটি দেখিয়ে অপেক্ষা করুন।";
    if (row.sound && row.find) return "পরের বার নাম শোনানোর আগেই কাগজে লিখে দেখান। নিজে কী বলে শুনুন।";
    return arabicLetters[id].clue;
  }

  function report() {
    const p = plan();
    const recent = progress.filter(e=>e.profile==="age5" && e.source==="daily");
    const letters = dailyPlan.order.filter(id=>p.stats[id].seen && recent.some(e=>e.letter===id));
    const active = letters.filter(id=>Object.keys(p.stats[id].today).length);
    const results = (id,kind) => {
      const rows = recent.filter(e=>e.letter===id && e.kind===kind);
      return rows.length ? countBn(rows.filter(e=>kind==="name"?e.result==="named":e.choice===id).length)+" / "+countBn(rows.length) : "—";
    };
    return `<section class="panel daily-report"><div class="section-head"><h2>কুমন · দৈনিক অনুশীলন</h2>${link("kumon","আজকের খেলা →")}</div>
      ${week(p)}
      ${active.length?`<h3>আজকের প্রথম উত্তর থেকে কিছু পরামর্শ</h3>
        ${active.map(id=>`<p class="daily-suggestion">${glyph(id)} ${tipFor(id,p.stats[id].today)}</p>`).join("")}`:""}
      ${letters.length?`<p>সঠিক / চেষ্টা। বাতির সাহায্য নিলে আলাদা করে রাখা হয়। নিজে বলার ফল বড়রা চিহ্নিত করেন।</p>
        <div class="table-scroll"><table>
        <thead><tr><th>অক্ষর</th><th>জোড়া মিলিয়েছে</th><th>শুনে চিনেছে</th><th>দেখে নাম বেছেছে</th><th>নিজে বলেছে</th><th>বাতি</th><th>আবার দেখুন</th></tr></thead>
        <tbody>${letters.map(id=>{
          const stats=p.stats[id];
          return `<tr><th class="progress-glyph">${glyph(id)}</th><td>${results(id,"match")}</td><td>${results(id,"find")}</td><td>${results(id,"sound")}</td><td>${results(id,"name")}</td>
          <td>${countBn(recent.filter(e=>e.letter===id && e.kind==="support").length)}</td>
          <td>${stats.due<=p.today?"আজ":dateText(stats.due)}</td></tr>`;
        }).join("")}</tbody></table></div>
        <p>${countBn(letters.filter(id=>p.stats[id].level>=2).length)}টি অক্ষর অন্তত দুই আলাদা দিনে দুই দিক থেকেই চিনেছে।</p>`:"<p>প্রথম খেলার পর এখানে অক্ষর ধরে ফল দেখা যাবে।</p>"}
      <details><summary>পরের দিন কীভাবে ঠিক হয়?</summary>
      <p>কুমনের খেলায় প্রতিদিন প্রতিটি দক্ষতার প্রথম উত্তর দিয়ে পরের অনুশীলন বাছি। সূত্র ছাড়া দুদিক থেকেই চিনলে প্রথমে ১ দিন পর, তারপর ২, ৪, ৭ ও ১৪ দিন পর আবার দেখাই। ভুল হলে বা সাহায্য নিলে পরদিন আবার চেষ্টা, আগে অক্ষরের গল্প দিয়ে। প্রতিদিনের শুরুতে আগের দুটো অক্ষর একবার করে ফিরে আসে, যাতে পুরোনো অক্ষর ভুলে না যায়। এই ব্যবধান আমাদের খেলার নিয়ম।</p>
      <p>আগের অন্য খেলাগুলোর ভুলও জোড়া বাছতে কাজে লাগে। একসঙ্গে দুটো অক্ষর নেওয়ায় বাকি অক্ষর পরের খেলায় আসতে পারে।</p></details>
    </section>`;
  }

  function friend(i) {
    return `<img src="Age%205/Pictures/${i?"moon":"sun"}.png" alt="${i?"চাঁদ":"সূর্য"}" draggable="false">`;
  }

  function start() {
    if (!draft) {
      const p = plan();
      const pair = boardPair;
      session = {day:today(), pair, adult, index:0, steps:dailyPlan.steps(pair,p.stats,adult)};
    } else session = draft;
    save();
    go("daily");
    promptStep();
  }

  function worksheet() {
    const pair = boardPair;
    const sheet = document.createElement("article");
    sheet.id = "practice-paper";
    const line = (id,choices) => `<div class="practice-line"><strong>${glyph(id)}</strong>${choices.map(glyph).join("")}</div>`;
    const [a,b] = pair;
    sheet.innerHTML = `<header>সিংহের বন · ৫ বছর <span>${savedTime.format(new Date())}</span></header>
      <h1>আজকের দুই অক্ষর</h1>
      <h2>১　দেখে নাম বলো</h2><p>বড়রা আলাদা করে একটি করে দেখান। আগে থেকে নাম বলবেন না।</p>
      <div class="paper-say">${shuffle(pair).map(glyph).join("")}</div>
      <h2>২　একই অক্ষরগুলো গোল করো</h2>
      ${line(a,shuffle([a,a,b,b]))}${line(b,shuffle([a,a,b,b]))}
      <h2>৩　আঙুল বোলাও, তারপর নিজে আঁকো</h2>
      ${pair.map(id=>`<div class="practice-line pencil"><strong>${glyph(id)}</strong>${glyph(id)}${glyph(id)}<span></span><span></span></div>`).join("")}
      <p>একটু পরে আবার উল্টো ক্রমে দেখান। ফোঁটা কোথায় বা বাঁক কেমন জিজ্ঞেস করুন।</p>
      <p>□ নিজে বলেছে　 □ একটু সাহায্য লেগেছে　 □ পরে আবার দেখব</p>`;
    cancelVoice();
    document.body.append(sheet);
    try { window.print(); } finally { sheet.remove(); }
  }

  function endScreen() {
    const { pair, steps } = session;
    const revisit = [...new Set(steps.filter(s=>s.help || s.scaffold).map(s=>s.id))];
    const forParent = revisit.length ? "আগামীকাল আবার দেখান " + revisit.map(glyph).join("　") :
      "পরের বার কাগজে একটি করে দেখিয়ে নাম জিজ্ঞেস করুন।";
    return `<section class="panel daily-end">
      <div class="daily-friends">${friend(0)}${mascot(profile)}${friend(1)}</div>
      <h1>⭐ আজকের তারা পেয়েছ!</h1>
      <div class="today-pair">${pair.map(id=>button(glyph(id),"listen","secondary",`data-choice="${id}"`)).join("")}</div>
      <p class="voice-status">অক্ষরে চাপ দিলে নাম শুনবে।</p>
      <div class="daily-links">${link("kumon","⌂ ফিরে যাই")}${link("progress","অগ্রগতি")}</div>
      <div class="daily-advice">বড়দের জন্য · ${forParent}</div>
      ${storageError?"<p>অগ্রগতি এই ব্রাউজারে রাখা যায়নি। অগ্রগতি থেকে কপি রাখুন।</p>":""}
    </section>`;
  }

  // Coloured dots use the shared painter in memory.js. Plain glyphs return for the quiz.
  function show() {
    main.innerHTML = render();
    main.querySelectorAll("canvas[data-letter]").forEach(paintLetter);
  }

  function exercise(s) {
    if (s.type==="compare") return `<div class="daily-options compare">${s.options.map(id=>
      `<button class="daily-tile" data-action="daily-compare" data-choice="${id}" aria-label="${arabicLetters[id].name}">
        <canvas width="360" height="340" aria-hidden="true" data-letter="${id}" data-align="${s.options.join(",")}"></canvas><span class="mark-icon">🔊</span>
        <span class="tile-story"><span aria-hidden="true">${arabicLetters[id].icon}</span> ${arabicLetters[id].name}</span>
      </button>`).join("")}</div>`;
    if (s.type==="story") return `<div class="daily-story">${letterScene(s.id)}</div>
      <p class="story-text"><strong>${arabicLetters[s.id].name}</strong> · ${arabicLetters[s.id].clue}</p>`;
    if (s.type==="dots") {
      const letter = arabicLetters[s.id];
      const phase = s.done ? "done" : s.phase || "count";
      const choices = phase==="count" ? [0,1,2,3].map(n=>`<button type="button" class="dot-option" data-action="daily-count" data-choice="${n}" disabled
          aria-label="${dotWords[n]}">${dotPips(n)}<span>${n?countBn(n):"নেই"}</span></button>`).join("")
        : phase==="place" ? ["up","down"].map(p=>`<button type="button" class="dot-option" data-action="daily-place" data-choice="${p}" disabled>
          <span class="place-art ${p}" aria-hidden="true"><i></i><b></b></span><span>${placeWords[p]}</span></button>`).join("") : "";
      return `<div class="detective-visual">${s.scaffold || s.done ? dotCanvas(s.id, s.options.join(","), [360,300]) : `<div class="detective-letter">${glyph(s.id)}</div>`}</div>
        ${phase==="done" ? `<p class="story-rule">${dotPips(letter.dots)} ${dotRule(s.id)}</p>` : `<div class="dot-options ${phase}">${choices}</div>`}`;
    }
    if (s.type==="trace") {
      return `<div class="inkpad"><div>${glyph(s.id)}</div><canvas width="800" height="480" aria-label="অক্ষরের ওপর আঁকো"></canvas>
        ${button("↺ মুছি","clear","secondary")}</div>`;
    }
    if (s.type==="say" || s.type==="speak") {
      return `<div class="say-letter">${glyph(s.id)}</div>
        ${s.type==="speak" && !s.done?`<div class="daily-marks">${Object.entries(namingResults).map(([result,label])=>
        button(label,"mark","secondary",`data-choice="${result}"`)).join("")}${button("বাদ দিন","mark","secondary",'data-choice="skip"')}</div>`:""}`;
    }
    return `<div class="daily-task ${s.type}">
      <div class="daily-sample">${s.type==="clue"?'<span aria-hidden="true">🔎</span>':s.type==="find"?'<span aria-hidden="true">🎧</span>':glyph(s.id)}</div>
      <div class="daily-options">${s.options.map((id,i)=>`<button class="daily-tile" data-action="daily-pick" data-choice="${id}" disabled>
        ${s.type==="sound"?friend(i):glyph(id)}
        <span class="mark-icon" aria-hidden="true"></span>
        ${s.help ? `<span class="tile-story"><span aria-hidden="true">${arabicLetters[id].icon}</span> ${arabicLetters[id].name}</span>` : ""}</button>`).join("")}
      </div></div>`;
  }

  function render() {
    const s = step();
    if (!s) return endScreen();
    return `<section class="daily-game panel">
      <div class="daily-top">${button("Ⅱ বিরতি","pause","secondary")}${mascot(profile)}
        <strong>${countBn(session.index+1)} / ${countBn(session.steps.length)}</strong></div>
      <progress class="kid-progress" value="${session.index+Number(!!s.done)}" max="${session.steps.length}" aria-label="আজকের খেলা"></progress>
      <h1>${s.warm ? "আগের অক্ষর মনে আছে?" : titles[s.type]}</h1>
      ${exercise(s)}
      <div class="voice-status" role="status"></div>
      <div class="daily-controls">
        ${button("🔊 <span>আবার শোনো</span>","hear","secondary",'aria-label="আবার শোনো"')}
        ${isQuestion(s) && !s.done?button("💡","hint","lamp",'aria-label="সাহায্য নাও" disabled'):""}
        ${s.type==="say" && !s.done ? button("🔊 নাম শোনো","answer","blue"):
          button('পরের ধাপ <b>→</b>',"next","forward",canAdvance(s) ? "" : "disabled")}
      </div>
      ${saveFailed || storageError?"<p>সাময়িক বিরতি নিতে পারেন। ব্রাউজার বন্ধ করলে খেলার তথ্য হারাতে পারে।</p>":""}
    </section>`;
  }

  // Audio cancellation also cancels every subsequent visual cue in the same sequence.
  async function speak(...parts) {
    const active = session;
    const current = step();
    let ok = false;
    const playback = narrate(parts,()=>{ok = true});
    const token = speechGeneration;
    await playback;
    return ok && token===speechGeneration && active===session && current===step();
  }

  function markTiles(id, state) {
    for (const tile of main.querySelectorAll(".daily-tile")) {
      const selected = tile.dataset.choice===id;
      tile.dataset.signal = selected ? state : "";
      tile.querySelector(".mark-icon").textContent = selected ? ({talk:"🔊",show:"☞",win:"✓"}[state] || "") : "";
    }
  }

  function allow(s) {
    s.ready = true;
    for (const tile of main.querySelectorAll(".daily-tile")) tile.disabled = !!s.help && tile.dataset.choice!==s.id;
    for (const option of main.querySelectorAll(".dot-option")) option.disabled = false;
    const hint = main.querySelector("[data-action=daily-hint]");
    if (hint) hint.disabled = !!s.help;
  }

  async function promptStep() {
    const s = step();
    if (!s) return narrate(["daily-done"]);
    s.ready = false;
    if (s.type!=="trace") show();
    if (s.done) {
      markTiles(s.id,"win");
      return speak("ar"+s.id,"next-arrow");
    }
    if (s.help) return guide(s);
    if (s.retry && !await speak("daily-later")) return;
    switch (s.type) {
      case "story":
        return speak(...(session.steps.find(item=>item.type==="story")===s?["story-intro"]:[]),"ar"+s.id,"name-"+s.id,s.id,"next-arrow");
      case "dots":
        if (!await speak(s.phase==="place"?"dots-place":"dots-count")) return;
        return allow(s);
      case "compare":
        if (!await speak("daily-compare")) return;
        for (const id of s.options) {
          markTiles(id,"talk");
          if (!await speak("ar"+id,id)) return;
        }
        markTiles(null);
        return speak("next-arrow");
      case "clue":
        if (!await speak("hint",s.id)) return;
        break;
      case "trace":
        return speak(...(session.index===0?["daily-start"]:[]),"ar"+s.id,s.id,"daily-pencil",900,"next-arrow");
      case "speak": return speak("daily-mouth");
      case "say": return speak("say");
      case "match":
        if (!await speak("match")) return;
        break;
      case "find":
        if (!await speak("find","ar"+s.id)) return;
        break;
      case "sound": {
        const first = session.steps.find(item=>item.type==="sound")===s;
        if (s.warm && session.steps.find(item=>item.warm)===s && !await speak("warm-intro")) return;
        if (!await speak("daily-point")) return;
        for (let i=0; i<2; i++) {
          markTiles(s.options[i],"talk");
          const intro = first ? [i?"daily-moon":"daily-sun"] : [];
          if (!await speak(...intro,"ar"+s.options[i],250)) return;
        }
        markTiles(null);
        allow(s);
        return speak(first?"daily-which":"daily-yourturn");
      }
    }
    allow(s);
    if (session.steps.find(isQuestion)===s) speak("daily-tip");
  }

  async function guide(s) {
    markTiles(null);
    if (s.wrong) {
      markTiles(s.wrong,"talk");
      if (!await speak("picked","ar"+s.wrong)) return;
    }
    markTiles(s.id,"show");
    if (!await speak(s.wrong?"wanted":"daily-watch","ar"+s.id,s.id)) return;
    allow(s);
    speak("daily-touch");
  }

  function help(s, wrong) {
    s.help = true;
    s.wrong = wrong;
    s.ready = false;
    if (scored(s)) {
      if (wrong) record(s.type,{source:"daily",letter:s.id,choice:wrong});
      else record("support",{source:"daily",letter:s.id,task:s.type});
      // Only one short extra check per letter. Corrections and retries never raise scores.
      if (!session.steps.some(other=>other.retry && other.id===s.id)) {
        const later = {type:s.type,id:s.id,options:shuffle(s.options),retry:true,warm:s.warm};
        session.steps.splice(Math.min(session.index+3,session.steps.length),0,later);
      }
    }
    save();
    show();
    guide(s);
  }

  function solve(s) {
    s.done = true;
    s.ready = false;
    save();
    show();
    markTiles(s.id,"win");
    main.querySelector(".voice-status").textContent = "⭐";
    const praise = s.help || s.scaffold?"effort":["good","nice","bravo"][session.index%3];
    speak(...(isQuestion(s) || s.type==="dots"?[praise]:[]),"ar"+s.id,...(s.type==="dots"?dotRuleClips(s.id):[]),"next-arrow");
  }

  function act(action,choice) {
    if (profile!=="age5") return;
    if (view==="kumon") {
      if (action==="start") return start();
      if (action==="print") return worksheet();
      if (action==="new") {
        draft = null;
        try { localStorage.removeItem(key); } catch {}
        main.innerHTML = home();
        main.querySelector(".daily-parent").open=true;
      }
      return;
    }
    if (view!=="daily" || !session) return;
    const s = step();
    if (!s) {
      if (action==="listen" && session.pair.includes(choice)) narrate(["ar"+choice]);
      return;
    }
    if (action==="pause") {
      save();
      go("kumon");
      return narrate(["daily-rest"]);
    }
    if (action==="hear") return promptStep();
    if (action==="compare" && s.type==="compare" && s.options.includes(choice)) {
      markTiles(choice,"talk");
      return speak("ar"+choice,choice);
    }
    if (action==="next" && canAdvance(s)) {
      session.index++;
      if (!step()) record("daily",{pair:session.pair});
      save();
      show();
      window.scrollTo(0,0);
      return promptStep();
    }
    if (action==="clear" && s.type==="trace") {
      const canvas = main.querySelector(".inkpad canvas");
      return canvas.getContext("2d").clearRect(0,0,canvas.width,canvas.height);
    }
    if (s.done) return;
    if (action==="answer" && s.type==="say") return solve(s);
    if ((action==="count" || action==="place") && s.type==="dots" && s.ready) {
      const letter = arabicLetters[s.id];
      const right = action==="count" ? Number(choice)===letter.dots : choice===letter.place;
      s.ready = false;
      if (!right) {
        // Colour the dots and let the child count again instead of giving the number away.
        s.scaffold = true;
        save();
        show();
        speak("dots-try").then(ok=>ok && promptStep());
        return;
      }
      if (action==="count" && letter.dots) {
        s.phase = "place";
        save();
        show();
        speak("good","dots-"+choice).then(ok=>ok && promptStep());
        return;
      }
      return solve(s);
    }
    if (action==="mark" && s.type==="speak") {
      if (Object.hasOwn(namingResults,choice)) record("name",{source:"daily",letter:s.id,result:choice});
      return solve(s);
    }
    if (!isQuestion(s) || !s.ready) return;
    if (action==="hint" && !s.help) return help(s);
    if (action!=="pick" || !s.options.includes(choice)) return;
    if (choice!==s.id) {
      if (!s.help) help(s,choice);
      return;
    }
    if (scored(s) && !s.help) record(s.type,{source:"daily",letter:s.id,choice});
    solve(s);
  }

  document.addEventListener("change",event=>{
    if (event.target.id==="daily-adult") adult=event.target.checked;
    if (!event.target.matches(".daily-select")) return;
    const boxes = [...main.querySelectorAll(".daily-select")];
    const index = boxes.indexOf(event.target);
    if (boxes[0].value===boxes[1].value) boxes[1-index].value=boardPair[index];
    boardPair=boxes.map(b=>b.value);
  });

  // Drawing is optional motor practice. Never treat pixels, speed or motor control as knowledge.
  document.addEventListener("pointerdown",event=>{
    const canvas = event.target;
    if (!canvas.matches(".inkpad canvas") || !event.isPrimary || event.button!==0) return;
    canvas.setPointerCapture(event.pointerId);
    const ctx = canvas.getContext("2d");
    ctx.strokeStyle="#197967";
    ctx.lineWidth=19;
    ctx.lineCap="round";
    const draw = e=>{
      if (e.pointerId!==event.pointerId) return;
      const r=canvas.getBoundingClientRect();
      const x=(e.clientX-r.left)*canvas.width/r.width;
      const y=(e.clientY-r.top)*canvas.height/r.height;
      if (e.type==="pointerdown") {
        ctx.beginPath();
        ctx.moveTo(x,y);
      }
      ctx.lineTo(x,y);
      ctx.stroke();
    };
    draw(event);
    canvas.onpointermove=draw;
    canvas.onlostpointercapture=()=>{ canvas.onpointermove=null; };
  });

  return { home, render, report, act, leave };
})();
