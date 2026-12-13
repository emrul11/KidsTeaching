"use strict";

const worlds = {
  age4: { title: "খরগোশের বাগান", game: "জোড়া মেলাই", hint: "উপরের অক্ষরটা দেখো। নিচে ওর জোড়া খুঁজে দাও।" },
  age5: { title: "সিংহের বন" },
  age65: { title: "পেঁচার তারাঘর", game: "ফোঁটার রহস্য", hint: "নামটা শোনো। ফোঁটা গুনে আর বাঁক দেখে ঠিক অক্ষরটা খুঁজে নাও।" }
};

function mascot(id) {
  const bunny = id === "age4";
  const owl = id === "age65";
  const face = owl ? `
    <path fill="#8065c7" d="M31 111 Q12 67 25 30 L65 54 Q100 42 135 54 L175 30 Q188 67 169 111 Q187 189 100 189 Q13 189 31 111"/>
    <path fill="#fff3dc" d="M100 99 C33 27 1 142 66 164 Q100 187 134 164 C199 142 167 27 100 99"/>
    <path fill="#ffac37" d="M85 129 Q100 119 115 129 L100 147Z"/>
    <path stroke="#524184" stroke-width="5" fill="none" d="M30 106a35 35 0 1 0 70 0a35 35 0 1 0-70 0 M100 106a35 35 0 1 0 70 0a35 35 0 1 0-70 0"/>` :
    (bunny ? `
    <g stroke="#fffdf3" stroke-width="36"><path d="M72 99Q43 7 61 24Q71 34 79 90M128 99Q157 7 139 24Q129 34 121 90"/></g>
    <path stroke="#ffb1af" stroke-width="14" stroke-linecap="round" d="M58 29L72 81M142 29L128 81"/>
    <ellipse cx="100" cy="125" rx="78" ry="61" fill="#fffdf3"/>` : `
    <g fill="#d65f25">${Array.from({length:12},(_,i)=>`<circle cx="100" cy="45" r="32" transform="rotate(${30*i} 100 104)"/>`).join("")}</g>
    <g fill="#a34624" stroke="#ffbe44" stroke-width="10"><circle cx="49" cy="67" r="18"/><circle cx="151" cy="67" r="18"/></g>
    <ellipse cx="100" cy="111" rx="70" ry="66" fill="#ffbe44"/>
    <ellipse cx="100" cy="138" rx="39" ry="29" fill="#ffe8af"/>`) + `
    <path fill="${bunny ? "#e77e82" : "#563024"}" d="M89 126Q100 121 111 126Q110 136 100 137Q90 136 89 126"/>
    <path stroke="#563024" stroke-width="4" fill="none" stroke-linecap="round" d="M100 136C100 149 83 149 82 141M100 136C100 149 117 149 118 141"/>`;
  return `<svg viewBox="0 0 200 200" class="mascot" aria-hidden="true">${face}
    ${[65,135].map(x=>`<ellipse cx="${x}" cy="${bunny ? 114 : 106}" rx="9" ry="12" fill="#302139"/>
    <circle cx="${x-3}" cy="${bunny ? 110 : 102}" r="3" fill="white"/>
    <ellipse cx="${x < 100 ? 49 : 151}" cy="${bunny ? 135 : 127}" rx="10" ry="5" fill="#ff8e87" opacity=".78"/>`).join("")}</svg>`;
}

function worldArt(id) {
  return `<div class="habitat" aria-hidden="true"><i>✦</i><i>✦</i><i>✦</i>${mascot(id)}</div>`;
}

function renderChooser() {
  return `<section class="chooser">
    <div class="school-name">ছোটদের পাঠশালা</div>
    <h1>আজ কে খেলবে?</h1>
    <p>তোমার বন্ধুর ছবিতে চাপ দাও</p>
    <div class="world-list">${Object.entries(worlds).map(([id,world])=>`
      <button class="world-card" data-profile="${id}" data-world="${id}">
        ${worldArt(id)}
        <span class="world-label"><strong>${learners[id].label}</strong><span>${world.title}</span></span>
        <span class="world-go" aria-hidden="true">▶</span>
      </button>`).join("")}</div>
  </section>`;
}

function renderWorldHome() {
  const world = worlds[profile];
  return `<section class="hero"><div class="hero-copy">
    <p class="eyebrow">${learners[profile].label} · আরবি</p>
    <h1>${world.game}</h1><p>${world.hint}</p>
    ${navButton("▶　খেলা শুরু", "challenge-start", "", "primary voice-play")}
    </div>${worldArt(profile)}</section>
    <div class="practice-launch">
      <a class="button" href="${href("shuffle")}" data-view="shuffle">🔀 এলোমেলো অক্ষর দেখে বলো</a>
      <a class="button secondary" href="${href("plan")}" data-view="plan">বড়দের সঙ্গে খেলা</a>
      <a class="button secondary" target="_blank" rel="noopener" href="Age%205/Teacher%20Voice/উৎস.html">কণ্ঠের উৎস</a>
    </div>`;
}

let challenge;
function challengeAction(action, choice) {
  if (action === "challenge-start") {
    const groups = profile === "age4" ? [["alif","baa"],["mim","lam"],["waw","sin"]] :
      [["baa","taa","thaa"],["jim","haa","kha"],["dal","dhal"],["ra","zay"],["sin","shin"],
       ["sad","dad"],["tah","zah"],["ayn","ghayn"],["fa","qaf"]];
    const rounds = shuffle(groups).map(group => ({letter:shuffle(group)[0], options:shuffle(group)}));
    challenge = { rounds, index:0 };
    go("challenge");
    return challengeAction("challenge-hear");
  }
  if (view !== "challenge") return;
  const round = challenge.rounds[challenge.index];
  if (!round) return;
  if (action === "challenge-hear") return narrate(["find", "ar"+round.letter]);
  if (action === "challenge-pick" && !round.solved && round.options.includes(choice)) {
    if (!round.choice) record("find", { letter:round.letter, choice });
    round.choice = choice;
    round.solved = choice === round.letter;
    render();
    return narrate([round.solved ? "good" : "retry", "ar"+round.letter]);
  }
  if (action === "challenge-next" && round.solved) {
    challenge.index++;
    render();
    if (challenge.index === challenge.rounds.length) return narrate(["end"]);
    challengeAction("challenge-hear");
  }
}

function renderChallenge() {
  const { rounds,index } = challenge;
  const round = rounds[index];
  const home = `<a class="button secondary" data-view="learn" href="${href("learn")}">⌂ ফিরে যাই</a>`;
  if (!round) return `<section class="panel recall-stage">${worldArt(profile)}
    <h1>দারুণ খেলেছ! ⭐</h1><div class="kid-controls">${home}${navButton("↻ আবার খেলো","challenge-start","","primary kid-button")}</div></section>`;
  return `<section class="panel recall-stage challenge">
    <div class="lesson-top">${home}${mascot(profile)}<strong>${countBn(index+1)} / ${countBn(rounds.length)}</strong></div>
    <progress class="kid-progress" value="${index + Number(!!round.solved)}" max="${rounds.length}"></progress>
    ${profile === "age4" ? `<div class="sample">${glyph(round.letter)}</div>` : "<h1>কোনটি শুনলে?</h1>"}
    <div class="answer-grid" style="--choices:${round.options.length}">${round.options.map(id=>
      `<button class="answer ${round.choice===id ? round.solved ? "hit":"missed":""}" data-action="challenge-pick" data-choice="${id}" ${round.solved?"disabled":""}>${glyph(id)}</button>`).join("")}</div>
    <div class="voice-status">${round.solved ? "⭐ ঠিক ধরেছ!" : round.choice ? "আবার চেষ্টা করো" : ""}</div>
    <div class="kid-controls">${navButton("🔊 আবার শোনো","challenge-hear","","secondary kid-button")}
    ${navButton(index+1===rounds.length?"শেষ করি ⭐":"পরের অক্ষর →","challenge-next",round.solved?"":"disabled","primary kid-button")}</div></section>`;
}

