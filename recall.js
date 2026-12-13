"use strict";

let recall;
const countBn = n => n.toLocaleString("bn-BD");
const quickLengths = { age4: 3, age5: 5, age65: 8 };

function resetRecall() {
  const latest = new Map();
  for (const e of progress) {
    if (e.profile === profile && e.kind === "name") latest.set(e.letter, e.result);
  }
  const board = shuffle(Object.keys(arabicLetters));
  const review = board.filter(id => latest.has(id) && latest.get(id) !== "named");
  const unseen = board.filter(id => !latest.has(id));
  const known = board.filter(id => latest.get(id) === "named");
  recall = { board, review, selected: new Set(), quick: [...unseen, ...review, ...known].slice(0, quickLengths[profile]) };
}

function recallButton(label, choice, style = "secondary") {
  return navButton(label, "recall-start", `data-choice="${choice}"`, style);
}

function renderShuffle() {
  const { board, review, quick, selected } = recall;
  return `<section class="shuffle-intro">
    <p class="eyebrow">${learners[profile].label} · আরবি · বড়দের সঙ্গে</p>
    <h1>এলোমেলো অক্ষর</h1>
    <p>একবারে একটি অক্ষর দেখান। শিশুকে নাম বলতে দিন। উত্তর চিহ্নিত করলেই শিক্ষকের কণ্ঠে নাম শুনবে।</p>
    <div class="shuffle-row">
      ${recallButton("▶ ছোট পরীক্ষা · " + countBn(quick.length) + "টি", "quick", "")}
      ${recallButton("🔀 সব ২৮টি", "board")}
      ${review.length ? recallButton("↻ আবার দেখি · " + countBn(review.length) + "টি", "review", "gold") : ""}
    </div>
    ${review.length ? '<small>‘আবার দেখি’ খেলায় থাকছে গতবার যেগুলো নিজে বলতে পারেনি।</small>' : ""}
  </section>
  <section class="panel">
    <div class="shuffle-row"><h2>নিজে বেছে নিন</h2>
    ${navButton("↻ ওলটপালট করুন", "recall-mix", "", "secondary")}
    ${navButton("বাছাই করা অক্ষর দিয়ে শুরু · " + countBn(selected.size), "recall-start", 'data-choice="custom" ' + (selected.size ? "" : "disabled"), "")}</div>
    <div class="shuffle-board" dir="rtl">${board.map(id => `<button data-action="recall-select" data-choice="${id}" aria-pressed="${selected.has(id)}">${glyph(id)}</button>`).join("")}</div>
  </section>`;
}

function renderRecall() {
  const { deck, index, marks } = recall;
  const done = index === deck.length;
  const id = deck[index];
  const mark = marks[index];
  const top = `<div class="lesson-top"><a href="${href("shuffle")}" data-view="shuffle">← ফিরুন</a>
    <strong>${learners[profile].label} · ${countBn(Math.min(index + 1, deck.length))} / ${countBn(deck.length)}</strong></div>
    <progress class="kid-progress" value="${marks.length}" max="${deck.length}" aria-label="উত্তর দেওয়া হয়েছে"></progress>`;
  if (done) {
    const retry = deck.filter((letter, i) => marks[i] !== "named");
    return `<section class="panel recall-stage">${top}<h1>⭐ হয়ে গেছে!</h1>
      <p>নিজে বলেছে ${countBn(deck.length - retry.length)}টি · মোট ${countBn(deck.length)}টি</p>
      <div class="kid-controls">
        ${retry.length ? recallButton("↻ কঠিন " + countBn(retry.length) + "টি আবার দেখি", "retry", "primary kid-button") : ""}
        ${recallButton("🔀 আবার খেলো", "deck")}
        <a class="button secondary" href="${href("progress")}" data-view="progress">অগ্রগতি</a></div>
      ${Object.entries(namingResults).map(([key,label]) => {
        const group = deck.filter((letter,i) => marks[i] === key);
        return group.length ? `<h3>${label} · ${countBn(group.length)}</h3><div class="shuffle-board" dir="rtl">${group.map(letter =>
          `<button data-action="recall-listen" data-choice="${letter}">${glyph(letter)}</button>`).join("")}</div>` : "";
      }).join("")}
      <p class="voice-status">অক্ষরে চাপ দিলে নাম শুনবে।</p></section>`;
  }
  const controls = mark ? `${navButton("🔊 আবার শোনো", "recall-listen", `data-choice="${id}"`, "secondary kid-button")}
    ${navButton(index + 1 === deck.length ? "ফল দেখি ⭐" : "পরের অক্ষর →", "recall-next", "", "primary kid-button")}` :
    Object.entries(namingResults).map(([key,label],i) =>
      navButton(["✓ ", "◐ ", "↻ "][i] + label, "recall-mark", `data-choice="${key}"`, ["primary kid-button","gold kid-button","secondary kid-button"][i])).join("");
  return `<section class="panel recall-stage">${top}
    <h1>এটা কোন অক্ষর?</h1>
    <div class="recall-card">${glyph(id)}</div>
    <div class="voice-status" role="status">${mark ? `<strong>${arabicLetters[id].name}</strong> · ${arabicLetters[id].clue}` :
      navButton("🔊 প্রশ্ন আবার শোনো", "recall-question", "", "secondary")}</div>
    <div class="kid-controls">${controls}</div>
    <p class="muted">${mark ? namingResults[mark] : "বড়রা শুনে উত্তর চিহ্নিত করুন।"}</p>
  </section>`;
}

function recallAction(action, choice) {
  if (!["shuffle", "recall"].includes(view)) return;
  const { selected, deck, marks, index } = recall;
  if (action === "recall-mix") {
    recall.board = shuffle(recall.board);
    return render();
  }
  if (action === "recall-select") {
    if (selected.has(choice)) selected.delete(choice);
    else selected.add(choice);
    render();
    return main.querySelector(`[data-action="recall-select"][data-choice="${choice}"]`).focus({preventScroll:true});
  }
  if (action === "recall-start") {
    const pool = choice === "custom" ? [...selected] : choice === "retry" ?
      deck.filter((id,i) => marks[i] !== "named") : recall[choice];
    if (!pool.length) return;
    Object.assign(recall, { deck: shuffle(pool), marks: [], index: 0 });
    go("recall");
    return narrate(["name"]);
  }
  if (action === "recall-question") return narrate(["name"]);
  if (action === "recall-listen") return narrate(["ar" + choice]);
  if (action === "recall-mark" && !marks[index] && deck[index]) {
    marks.push(choice);
    record("name", { letter: deck[index], result: choice });
    render();
    return narrate(["ar" + deck[index]]);
  }
  if (action === "recall-next" && marks[index]) {
    recall.index++;
    go("recall");
    return narrate([recall.index === deck.length ? "end" : "name"]);
  }
}
