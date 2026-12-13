"use strict";

const banglaClips = new Set([...Object.keys(arabicLetters), ..."welcome next-arrow name find retry good end ordered shuffle test-intro test-done word-intro word-picture trace match hide remember hint picked wanted again say nice bravo effort look ready finish preview".split(" ")]);
let banglaSpeaker = "Nabanita";
try {
  if (localStorage.getItem("age5.speaker") === "Pradeep") banglaSpeaker = "Pradeep";
} catch {}
let pattern = null;
const dotGroups = [["baa","taa","thaa"],["jim","haa","kha"],["dal","dhal"],["ra","zay"],["sin","shin"],["sad","dad"],["tah","zah"],["ayn","ghayn"],["fa","qaf"],["nun","ya"],["alif","lam"],["waw","mim"],["ha","kaf"]];

function suggestedPair() {
  const ids = ["alif","baa", ...Object.keys(arabicLetters).slice(2)];
  const attempts = progress.filter(e => e.profile === "age5" && ["find","name"].includes(e.kind));
  const history = id => attempts.filter(e => e.letter === id);
  const missed = e => e.kind === "name" ? e.result !== "named" : e.choice !== e.letter;
  const latest = ids.map(id => history(id).at(-1)).filter(e => e && missed(e))
    .sort((a,b)=>Date.parse(b.at)-Date.parse(a.at))[0];
  const fresh = ids.find(id=>!history(id).length);
  const first = latest?.letter || fresh || attempts[0].letter;
  const family = dotGroups.find(group=>group.includes(first));
  const success = history(first).some(e=> !missed(e));
  // Begin with contrasting outlines before comparing close neighbours.
  const second = success && latest?.choice && owns(arabicLetters,latest.choice) && latest.choice !== first
    ? latest.choice : ids.find(id=>id!==first && !family.includes(id) && history(id).length && !missed(history(id).at(-1)))
      || ids.find(id=>!family.includes(id));
  return [first,second];
}

function patternSettings() {
  const options = selected => Object.entries(arabicLetters).map(([id,l]) =>
    `<option value="${id}" ${selected===id?"selected":""}>${l.glyph} · ${l.name}</option>`).join("");
  const pair = suggestedPair();
  return `<div class="pattern-settings panel">
    <strong>আজকের জোড়া</strong>
    ${pair.map((id,i)=>`<select aria-label="${i?"দ্বিতীয়":"প্রথম"} অক্ষর" class="pair-select">${options(id)}</select>`).join("")}
    <span>বাংলাদেশি বাংলা</span>
    ${["Nabanita","Pradeep"].map((v,i)=>navButton("🔊 "+(i?"প্রদীপ":"নবনীতা"),"pattern-speaker",
      `data-choice="${v}" aria-pressed="${v===banglaSpeaker}"`,"secondary")).join("")}
    <details><summary>বড়দের জন্য · কীভাবে খেলবেন</summary>
    <p>প্রথমে আলিফ আর বা নিন। একটি আঙুল দিয়ে বাতাসে আঁকুন। শিশুকে মিলিয়ে দেখতে দিন। ভুল হলে আঙুল দিয়ে পার্থক্য দেখান। তাড়া দেবেন না।</p>
    <p>আজকের জোড়ায় আগে ভুল করা অক্ষর ফেরে। ইচ্ছে হলে যেকোনো দুটো বেছে নিন। দুটো আলাদা দিনে নিজে চিনতে পারলে কাছাকাছি অক্ষর যেমন বা আর তা একসঙ্গে দেখান। পরে কাগজে লিখে উল্টো ক্রমে জিজ্ঞেস করুন।</p>
    <p>শুধু নাম শুনে খোঁজার প্রথম চেষ্টাটি অগ্রগতিতে যোগ হয়। নিজে মুখে বলা যাচাই করতে ‘এলোমেলো অক্ষর’ খুলুন। কণ্ঠের বোতামে চাপ দিলে নমুনা শুনবেন। দুটি বাংলা কণ্ঠই কৃত্রিম।</p></details>
  </div>`;
}

function startPatterns(pair) {
  const [a,b] = pair;
  const tests = shuffle([a,b,a,b]);
  const layouts = arabicChoices(pair, tests);
  const steps = [
    {kind:"show",id:a},{kind:"match",id:a},{kind:"show",id:b},{kind:"match",id:b},
    {kind:"hide",id:a},{kind:"hint",id:b},
    ...tests.map((id,i)=>({kind:"find",id,options:layouts[i]})),
    ...shuffle(pair).map(id=>({kind:"say",id}))
  ];
  for (const s of steps) if (!s.options && !["show","say"].includes(s.kind)) s.options=shuffle(pair);
  pattern = { pair, steps, index:0, praise:0, reviewed:new Set() };
  go("patterns");
  speakPattern();
}

function patternArt(id) {
  // The boat is a temporary visual cue. All independent trials use the ordinary font.
  if (!["baa","taa","thaa"].includes(id)) return glyph(id);
  const points = {baa:[[90,104]],taa:[[79,36],[101,36]],thaa:[[79,36],[101,36],[90,17]]};
  return `<svg viewBox="0 0 180 125" role="img" aria-label="${arabicLetters[id].glyph}"><path d="M24 50 Q9 94 93 83 Q168 76 151 43" fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round"/>${points[id].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="8" fill="#bc4117"/>`).join("")}</svg>`;
}

function renderPatterns() {
  const {index,steps} = pattern;
  const s = steps[index];
  const back = `<a href="${href("learn")}" data-view="learn" aria-label="খেলার পাতায় ফিরি">⌂</a>`;
  if (!s) return `<section class="panel compact recall-stage"><div class="lesson-top">${back}</div>${worldArt(profile)}
    <h1>⭐ আজকের খেলা শেষ!</h1>
    <div class="kid-controls">${navButton("↻ আবার খেলি","pattern-repeat","","secondary kid-button")}<a class="button primary kid-button" href="${href("learn")}" data-view="learn">⌂ ফিরে যাই</a></div></section>`;
  const showing = s.kind==="show" || s.kind==="match" || s.kind==="say" || (s.kind==="hide" && !s.hidden);
  const canNext = s.kind==="show" || s.revealed || s.solved;
  const title = {show:"দেখো আর আঁকো",match:"জোড়া মেলাও",hide:s.hidden?"কোনটা দেখেছিলে?":"মনে রাখো",hint:"ধাঁধা",find:"শুনে খুঁজে দাও",say:"নিজে বলো"}[s.kind];
  return `<section class="panel compact recall-stage pattern-game">
    <div class="lesson-top">${back}${mascot(profile)}<strong>${countBn(index+1)} / ${countBn(steps.length)}</strong></div>
    <progress class="kid-progress" value="${index+1}" max="${steps.length}"></progress><h1>${title}</h1>
    ${showing ? `<div class="pattern-model ${s.kind==="match"?"small":""}">${s.kind==="show"?patternArt(s.id):glyph(s.id)}</div>`:""}
    ${s.options && (s.kind!=="hide" || s.hidden) ? `<div class="answer-grid" style="--choices:2">${s.options.map(id=>
      `<button class="answer ${id===s.highlight?"highlight":""} ${s.solved && id===s.id?"hit":""}" data-action="pattern-pick" data-choice="${id}" ${s.ready?"":"disabled"}>${glyph(id)}</button>`).join("")}</div>`:""}
    <div class="voice-status" role="status">${s.solved?"⭐":s.revealed?arabicLetters[s.id].name:""}</div>
    <div class="kid-controls">${navButton("🔊 আবার শোনো","pattern-hear","","secondary kid-button")}
    ${s.kind==="say" && !s.revealed ? navButton("🔊 নাম শোনো","pattern-answer","","blue kid-button") : navButton("পরের ধাপ →","pattern-next",canNext?"":"disabled","primary kid-button")}</div></section>`;
}

function speakPattern() {
  const s = pattern.steps[pattern.index];
  s.ready=false;
  s.highlight=null;
  s.hidden=false;
  render();
  const model = "ar"+s.id;
  if (s.solved || s.revealed) return narrate([model]);
  if (s.kind==="show") return narrate([model,s.id,"trace",model,"next-arrow"]);
  if (s.kind==="say") return narrate(["say"]);
  const enable = () => {s.ready=true;render()};
  if (s.kind==="hide") return narrate(["hide",1400],()=>{
    s.hidden=true;
    render();
    narrate(["remember"],enable);
  });
  const prompt = s.kind==="match"?["match"]:s.kind==="hint"?["hint",s.id]:[pattern.index===6?"ready":"find",model];
  narrate(prompt,enable);
}

function patternAction(action, choice) {
  if (profile!=="age5") return;
  if (action==="pattern-speaker") {
    banglaSpeaker=choice;
    try { localStorage.setItem("age5.speaker",choice); } catch {}
    main.querySelectorAll("[data-action=pattern-speaker]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.choice===choice));
    stopSound();
    return narrate(["preview"]);
  }
  if (action==="pattern-start") {
    const pair = Array.from(main.querySelectorAll(".pair-select"),e=>e.value);
    if(pair[0]===pair[1]) {
      main.querySelectorAll(".pair-select")[1].focus();
      return;
    }
    return startPatterns(pair);
  }
  if (!pattern) return;
  if (action==="pattern-repeat") return startPatterns(pattern.pair);
  const s = pattern.steps[pattern.index];
  if (!s) return;
  if (action==="pattern-hear") return speakPattern();
  if (action==="pattern-answer") {
    s.revealed=true;
    render();
    return narrate(["ar"+s.id]);
  }
  if (action==="pattern-next") {
    if (++pattern.index===pattern.steps.length) { render(); return narrate(["finish"]); }
    return speakPattern();
  }
  if (action!=="pattern-pick" || !s.ready || !s.options.includes(choice)) return;
  s.ready=false;
  if (s.kind==="find" && !s.attempted) record("find",{letter:s.id,choice});
  if (choice===s.id) {
    s.solved=true;
    render();
    const praise = s.attempted?"effort":["good","nice","bravo"][pattern.praise++%3];
    return narrate([praise,"ar"+choice,"next-arrow"]);
  }
  s.attempted=true;
  if (s.kind==="find" && !pattern.reviewed.has(s.id)) {
    pattern.reviewed.add(s.id);
    pattern.steps.splice(Math.min(pattern.index+3,pattern.steps.length),0,{kind:"find",id:s.id,options:shuffle(pattern.pair)});
  }
  s.highlight=choice;
  render();
  narrate(["picked","ar"+choice,choice],()=>{
    s.highlight=s.id;
    render();
    narrate(["wanted","ar"+s.id,s.id],()=>{
      s.highlight=null;
      s.options=shuffle(pattern.pair);
      render();
      narrate(["again","ar"+s.id],()=>{s.ready=true;render()});
    });
  });
}

document.addEventListener("change",e=>{
  if (!e.target.matches(".pair-select")) return;
  const other = [...main.querySelectorAll(".pair-select")].find(s=>s!==e.target);
  if(other.value===e.target.value) other.value=other.value==="alif"?"baa":"alif";
});
