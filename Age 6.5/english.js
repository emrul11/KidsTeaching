"use strict";

// English for the six-and-a-half-year-old.
// The child meets every word through a picture and English audio, never through a Bangla
// translation, so the picture links straight to the English word. Bangla is used only for
// short "how to play" instructions, which parents can switch off.

const englishTasks = ["meet", "listen", "yesno", "spell", "sentence", "say", "family", "story"];
const englishWords = {};
const englishUnitOf = {};
for (const unit of englishCourse.units) {
  for (const word of unit.words) {
    englishWords[word.id] = word;
    englishUnitOf[word.id] = unit;
  }
}
for (const word of englishCourse.extras) englishWords[word.id] = word;
const englishOrder = englishCourse.units.flatMap(unit => unit.words.map(word => word.id));

const english = (() => {
  const draftKey = "little-learning-club.age65.english.v1";
  const prefsKey = "little-learning-club.age65.english-prefs.v1";
  // Days until a word returns, by level. A word is "learned" at level 3: right on three separate days.
  const intervals = [1, 1, 2, 4, 7, 14];
  // Word-family rounds practise spelling patterns and are reported separately: a word heard there
  // (hat, cat) must not count as met before its own topic teaches it.
  const scored = ["listen", "yesno", "spell", "sentence", "story"];
  const praise = ["e-p-good", "e-p-great", "e-p-super"];
  const praiseText = { "e-p-good": "Well done!", "e-p-great": "Great job!", "e-p-super": "Super!" };
  const instructions = {
    meet: "Look, listen and say.", listen: "Listen and touch.", warm: "Do you remember?", yesno: "Yes or no?",
    spell: "Spell the word.", sentence: "Make the sentence.", say: "What is it? Say it in English.",
    family: "Make a new word.", story: "Let's read a story."
  };
  let session = null;
  let tab = "words";
  let openUnit = null;
  let prefs = read(prefsKey) || { bangla: true };
  let recorder = null;

  function read(key) {
    try {
      return JSON.parse(localStorage.getItem(key));
    } catch {
      return null;
    }
  }

  function write(key, value) {
    try {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Progress events are still saved; only the resume point is lost.
    }
  }

  const today = () => dayKey(new Date());
  function addDays(day, count) {
    const [year, month, date] = day.split("-").map(Number);
    return dayKey(new Date(year, month - 1, date + count));
  }
  const pick = items => items[Math.floor(Math.random() * items.length)];
  const spellable = id => !englishUnitOf[id]?.phrases && /^[a-z]{2,6}$/.test(englishWords[id].en);
  const wordText = id => englishWords[id].en;

  function events() {
    return progress.filter(entry => entry.profile === "age65" && entry.kind === "english");
  }

  // One state per word, replayed day by day from the saved answers.
  function wordState() {
    const days = {};
    for (const entry of events()) {
      if (entry.task === "family") continue;
      const byDay = days[entry.word] ||= {};
      const day = byDay[entry.day] ||= { tried: 0, missed: 0 };
      if (scored.includes(entry.task)) {
        day.tried++;
        if (!entry.ok) day.missed++;
      }
    }
    const state = {};
    for (const [id, byDay] of Object.entries(days)) {
      let level = 0;
      let last = null;
      let misses = 0;
      let tries = 0;
      for (const day of Object.keys(byDay).sort()) {
        const { tried, missed } = byDay[day];
        last = day;
        if (!tried) continue;
        tries += tried;
        misses += missed;
        // A miss sends the word back two steps (so it returns tomorrow or the day after), not to the start.
        level = missed ? Math.max(level - 2, 0) : Math.min(level + 1, intervals.length - 1);
      }
      state[id] = { level, last, misses, tries, due: addDays(last, intervals[level]) };
    }
    return state;
  }

  const storyDone = unit => events().some(entry => entry.task === "story" && entry.word === unit.story.answer);

  function unitWords(id) {
    return englishUnitOf[id].words.map(word => word.id);
  }

  function others(id, filter = () => true) {
    const picture = englishWords[id].pic;
    return shuffle(unitWords(id).filter(other => other !== id && englishWords[other].pic !== picture && filter(other)));
  }

  function listenStep(id, warm = false) {
    return { type: "listen", id, warm, options: shuffle([id, ...others(id).slice(0, 3)]) };
  }

  function yesnoStep(id) {
    const other = others(id, other => englishWords[other].ask)[0];
    const match = !other || Math.random() < 0.5;
    return { type: "yesno", id, pic: match ? id : other, answer: match };
  }

  function mixed(items) {
    if (items.length < 2) return items;
    for (let attempt = 0; attempt < 6; attempt++) {
      const order = shuffle(items);
      if (order.some((item, index) => item !== items[index])) return order;
    }
    return items.slice().reverse();
  }

  function spellStep(id) {
    const letters = wordText(id).split("");
    const spare = shuffle("abcdefghijklmnoprstuw".split("").filter(letter => !letters.includes(letter))).slice(0, 2);
    return { type: "spell", id, built: [], tiles: mixed([...letters, ...spare]).map(ch => ({ ch, used: false })) };
  }

  function sentenceStep(id) {
    const parts = englishWords[id].line.split(" ");
    return { type: "sentence", id, built: [], tiles: mixed(parts).map(ch => ({ ch, used: false })) };
  }

  function familyStep(family, target) {
    const onsets = [...new Set(family.words.map(id => wordText(id)[0]))];
    const first = wordText(target)[0];
    // Other first letters of the same family come first: hearing "cat" and choosing c, not h, is the skill.
    const spare = [...new Set([...shuffle(onsets), ...shuffle("bcdfghlmnprstw".split(""))])].filter(letter => letter !== first);
    const options = shuffle([first, ...spare.slice(0, 2)]);
    return { type: "family", id: target, family: family.id, options };
  }

  const storyStep = unit => ({ type: "story", id: unit.story.answer, unit: unit.id, phase: "read" });

  function planDaily() {
    const state = wordState();
    const now = today();
    const seen = englishOrder.filter(id => state[id]);
    const due = seen.filter(id => state[id].due <= now)
      .sort((a, b) => state[a].level - state[b].level || state[a].due.localeCompare(state[b].due));
    const weak = seen.filter(id => state[id].level < 2).length;
    const fresh = englishOrder.filter(id => !state[id]);
    // Fewer new words while many are still shaky, but some progress every day unless the review pile is very big.
    let count = due.length > 20 ? 0 : weak > 12 ? 2 : weak > 6 ? 3 : 4;
    // Even in a heavy review stretch, two new words every third day keep the game moving forward.
    const lastNew = events().filter(entry => entry.task === "meet").map(entry => entry.day).sort().at(-1);
    if (!count && lastNew && addDays(lastNew, 3) <= now) count = 2;
    // New words come from one unit at a time, so a day's words belong together.
    const learn = fresh.filter(id => englishUnitOf[id] === englishUnitOf[fresh[0]]).slice(0, count);
    let review = due.slice(0, learn.length ? 6 : 10);
    if (!learn.length && !review.length) {
      review = seen.slice().sort((a, b) => state[a].level - state[b].level || state[a].last.localeCompare(state[b].last)).slice(0, 5);
    }
    const steps = [];
    review.slice(0, 3).forEach(id => steps.push(listenStep(id, true)));
    learn.forEach(id => steps.push({ type: "meet", id }));
    shuffle(learn).forEach(id => steps.push(listenStep(id)));
    review.slice(3).forEach(id => steps.push(listenStep(id)));
    const pool = [...learn, ...review];
    shuffle(pool.filter(id => englishWords[id].ask)).slice(0, 2).forEach(id => steps.push(yesnoStep(id)));
    [...learn.filter(spellable).slice(0, 2), ...review.filter(spellable).slice(0, learn.length ? 1 : 3)]
      .forEach(id => steps.push(spellStep(id)));
    [...learn.slice(0, 2), ...review.slice(0, learn.length ? 1 : 2)].forEach(id => steps.push(sentenceStep(id)));
    (learn.length ? learn : review).slice(-2).forEach(id => steps.push({ type: "say", id }));
    const playedDays = new Set(events().map(entry => entry.day)).size;
    const family = englishCourse.families[playedDays % englishCourse.families.length];
    steps.push(familyStep(family, pick(family.words)));
    const known = new Set([...seen, ...learn]);
    const story = englishCourse.units.find(unit => unit.words.every(word => known.has(word.id)) && !storyDone(unit));
    if (story) steps.push(storyStep(story));
    return { learn, review, steps };
  }

  function planUnit(unitId) {
    const unit = englishCourse.units.find(item => item.id === unitId);
    const ids = unit.words.map(word => word.id);
    const state = wordState();
    const steps = ids.filter(id => !state[id]).map(id => ({ type: "meet", id }));
    shuffle(ids).slice(0, 6).forEach(id => steps.push(listenStep(id)));
    shuffle(ids.filter(id => englishWords[id].ask)).slice(0, 3).forEach(id => steps.push(yesnoStep(id)));
    shuffle(ids.filter(spellable)).slice(0, 2).forEach(id => steps.push(spellStep(id)));
    shuffle(ids).slice(0, 2).forEach(id => steps.push(sentenceStep(id)));
    steps.push({ type: "say", id: pick(ids) });
    return steps;
  }

  function begin(mode, steps, extra = {}) {
    cancelVoice();
    session = { mode, day: today(), steps, index: 0, intro: [], requeued: [], words: [], ...extra };
    save();
    go("english");
    prompt(true);
  }

  function startDaily() {
    const draft = read(draftKey);
    // After today's session, "play again" reviews today's words instead of adding more new ones.
    if (draft?.day === today() && draft.done && Array.isArray(draft.words) && draft.words.every(id => owns(englishUnitOf, id)) && draft.words.length) {
      const ids = draft.words;
      const steps = shuffle(ids).map(id => listenStep(id));
      shuffle(ids.filter(spellable)).slice(0, 2).forEach(id => steps.push(spellStep(id)));
      shuffle(ids).slice(0, 2).forEach(id => steps.push(sentenceStep(id)));
      return begin("again", steps, { words: ids });
    }
    if (draft?.day === today() && !draft.done && validDraft(draft)) {
      session = { ...draft, mode: "daily", intro: [] };
      go("english");
      return prompt(false);
    }
    const plan = planDaily();
    begin("daily", plan.steps, { words: [...plan.learn, ...plan.review] });
  }

  function validDraft(draft) {
    return Array.isArray(draft.steps) && draft.steps.length > 0 && draft.steps.length <= 40 &&
      Number.isInteger(draft.index) && draft.index >= 0 && draft.index < draft.steps.length &&
      draft.steps.every(step => englishTasks.includes(step.type) && owns(englishWords, step.id)) &&
      Array.isArray(draft.words) && draft.words.every(id => owns(englishWords, id));
  }

  function save() {
    if (session?.mode !== "daily") return;
    const { mode, intro, ...rest } = session;
    write(draftKey, rest);
  }

  const step = () => session?.steps[session.index];

  // Plays one clip or waits a number of milliseconds. A missing clip is skipped, never fatal.
  function play(clip) {
    if (typeof clip === "number") return new Promise(resolve => setTimeout(resolve, clip));
    narration ||= new Audio();
    return new Promise(resolve => {
      resolveCurrentClip = resolve;
      narration.onended = () => resolve(true);
      narration.onerror = () => resolve(false);
      narration.src = practiceAudio(clip);
      narration.play().catch(() => resolve(false));
    });
  }

  // "step" items run a function between clips, used to highlight story lines.
  async function speak(clips, done) {
    cancelVoice();
    const token = speechGeneration;
    for (const clip of clips) {
      if (token !== speechGeneration) return;
      if (typeof clip === "function") clip();
      else await play(clip);
    }
    if (token === speechGeneration) done?.();
  }

  // Speak, then run "after" only if the child is still on the same step.
  function speakHere(clips, after) {
    const current = step();
    const active = session;
    speak(clips, () => {
      if (session !== active || step() !== current || view !== "english") return;
      after?.(current);
    });
  }

  function ready(current) {
    current.ready = true;
    render();
  }

  function introClips(type) {
    if (session.intro.includes(type)) return [];
    session.intro.push(type);
    return [...(prefs.bangla ? ["eb-" + type] : []), "e-p-" + type, 300];
  }

  function core(current) {
    if (current.type === "meet") return ["e-w-" + current.id, 500, "e-l-" + current.id, 500, "e-p-sayafter"];
    if (current.type === "listen" || current.type === "spell" || current.type === "family") return ["e-w-" + current.id];
    if (current.type === "yesno") return ["e-q-" + current.id];
    if (current.type === "sentence") return ["e-l-" + current.id];
    return [];
  }

  function prompt(opening) {
    const current = step();
    if (!current) {
      render();
      return speak(session.mode === "daily" ? ["e-p-great", 300, "e-p-bye", ...(prefs.bangla ? [300, "eb-done"] : [])] : ["e-p-great"]);
    }
    const start = opening && session.mode === "daily" ? ["e-p-hello", 300, ...(prefs.bangla ? ["eb-welcome", 300] : [])] : [];
    if (current.type === "story") return readStory(current, [...start, ...introClips("story")]);
    current.ready = current.type === "say";
    render();
    speakHere([...start, ...introClips(current.warm ? "warm" : current.type), ...core(current)], ready);
  }

  function mark(current, ok, word = current.id) {
    if (current.tried) return;
    current.tried = true;
    current.failed = !ok;
    record("english", { word, task: current.type, ok });
  }

  function readStory(current, lead = []) {
    const unit = englishCourse.units.find(item => item.id === current.unit);
    current.phase = current.phase === "quiz" ? "quiz" : "read";
    current.ready = false;
    render();
    // Story lines are spoken one by one so the line being read is highlighted.
    const clips = [...lead];
    unit.story.lines.forEach((_, index) => clips.push(() => highlight(index), "e-s-" + unit.id + "-" + index, 450));
    clips.push(() => highlight(-1));
    speakHere(clips, () => {
      current.phase = "quiz";
      render();
      speakHere(["e-sq-" + unit.id], ready);
    });
  }

  function highlight(index) {
    main.querySelectorAll(".e-story-line").forEach(line => line.classList.toggle("reading", Number(line.dataset.line) === index));
  }

  function answer(current, ok, clips, word) {
    mark(current, ok, word);
    if (ok) {
      current.solved = true;
      session.stars = (session.stars || 0) + (current.failed ? 0 : 1);
    }
    save();
    render();
    speakHere(clips, ok ? undefined : ready);
  }

  function next() {
    const current = step();
    if (!current || (current.type === "meet" ? !current.ready : !current.solved)) return;
    if (current.type === "meet") record("english", { word: current.id, task: "meet", ok: true });
    // A word missed at the first try comes back once at the end of the session (up to four words,
    // so a hard day does not become a long one; the rest return tomorrow anyway).
    if (current.failed && current.type !== "story" && englishUnitOf[current.id] && !session.requeued.includes(current.id) &&
        session.requeued.length < 4) {
      session.requeued.push(current.id);
      session.steps.push(listenStep(current.id));
    }
    session.index++;
    if (session.index >= session.steps.length && session.mode === "daily") write(draftKey, { day: session.day, done: true, words: session.words });
    else save();
    window.scrollTo(0, 0);
    prompt(false);
  }

  function act(action, choice) {
    if (action === "daily") return startDaily();
    if (action === "bangla") {
      prefs = { ...prefs, bangla: !prefs.bangla };
      write(prefsKey, prefs);
      return render();
    }
    if (action === "tab") {
      tab = ["words", "families", "stories"].includes(choice) ? choice : "words";
      openUnit = null;
      if (view !== "words") return go("words");
      return render();
    }
    if (action === "unit") {
      openUnit = englishCourse.units.some(unit => unit.id === choice) ? choice : null;
      tab = "words";
      if (view !== "words") go("words");
      else render();
      window.scrollTo(0, 0);
      return;
    }
    if (action === "hear" && owns(englishWords, choice)) return speak(["e-w-" + choice, 350, "e-l-" + choice]);
    if (action === "hear-word" && owns(englishWords, choice)) return speak(["e-w-" + choice]);
    if (action === "unit-play" && englishCourse.units.some(unit => unit.id === choice)) return begin("unit", planUnit(choice));
    if (action === "family-play") {
      const family = englishCourse.families.find(item => item.id === choice);
      if (family) return begin("family", shuffle(family.words).map(id => familyStep(family, id)));
      return;
    }
    if (action === "story-play") {
      const unit = englishCourse.units.find(item => item.id === choice);
      if (unit) return begin("story", [storyStep(unit)]);
      return;
    }
    if (view !== "english" || !session) return;
    const current = step();
    if (action === "home") return go("learn");
    if (!current) return;
    if (action === "next") return next();
    if (action === "replay") {
      if (current.type === "story") return current.phase === "quiz" ? speakHere(["e-sq-" + current.unit], ready) : readStory(current);
      if (current.type === "say") return speak(["e-w-" + current.id, 350, "e-l-" + current.id]);
      return speakHere(core(current), ready);
    }
    if (action === "line") {
      const unit = englishCourse.units.find(item => item.id === current.unit);
      const index = Number(choice);
      if (unit && unit.story.lines[index]) {
        highlight(index);
        speak(["e-s-" + unit.id + "-" + index], () => highlight(-1));
      }
      return;
    }
    // Answers count only once the question has been heard, and only until the step is solved.
    if (current.type !== "say" && (!current.ready || current.solved)) return;
    if (current.type === "listen" && action === "pick") {
      if (!current.options.includes(choice)) return;
      if (choice === current.id) return answer(current, true, [pick(praise), 300, "e-l-" + current.id]);
      current.wrong = [...new Set([...(current.wrong || []), choice])];
      current.ready = false;
      return answer(current, false, ["e-w-" + choice, 400, "e-p-again", 300, "e-w-" + current.id]);
    }
    if (current.type === "yesno" && action === "yesno") {
      const unit = englishUnitOf[current.id];
      const ok = (choice === "yes") === current.answer;
      current.choice = choice;
      if (ok) return answer(current, true, ["e-" + (current.answer ? unit.yes : unit.no), 400, "e-w-" + current.pic]);
      current.ready = false;
      return answer(current, false, ["e-p-again", 300, "e-q-" + current.id]);
    }
    if ((current.type === "spell" || current.type === "sentence") && action === "tile") {
      const tile = current.tiles[Number(choice)];
      if (!tile || tile.used) return;
      const target = current.type === "spell" ? wordText(current.id).split("") : englishWords[current.id].line.split(" ");
      if (tile.ch !== target[current.built.length]) {
        current.misses = (current.misses || 0) + 1;
        current.shake = Number(choice);
        mark(current, false);
        save();
        render();
        current.shake = null;
        if (current.misses === 2) speak([current.type === "spell" ? "e-sp-" + current.id : "e-l-" + current.id]);
        return;
      }
      tile.used = true;
      current.built.push(tile.ch);
      if (current.built.length < target.length) {
        save();
        return render();
      }
      // Finished: the step is solved even if a tile was wrong on the way (that miss is already saved).
      mark(current, true);
      current.solved = true;
      if (!current.failed) session.stars = (session.stars || 0) + 1;
      save();
      render();
      return speakHere(current.type === "spell" ? ["e-sp-" + current.id, 300, pick(praise)] : ["e-l-" + current.id, 300, pick(praise)]);
    }
    if (current.type === "spell" && action === "letters") {
      current.helped = true;
      mark(current, false);
      return speak(["e-sp-" + current.id]);
    }
    if (current.type === "family" && action === "onset") {
      if (!current.options.includes(choice)) return;
      if (choice === wordText(current.id)[0]) return answer(current, true, ["e-w-" + current.id, 300, pick(praise)]);
      current.wrong = [...new Set([...(current.wrong || []), choice])];
      current.ready = false;
      return answer(current, false, ["e-p-again", 300, "e-w-" + current.id]);
    }
    if (current.type === "story" && action === "pick" && current.phase === "quiz") {
      const unit = englishCourse.units.find(item => item.id === current.unit);
      if (!unit.story.options.includes(choice)) return;
      if (choice === unit.story.answer) return answer(current, true, [pick(praise)], unit.story.answer);
      current.wrong = [...new Set([...(current.wrong || []), choice])];
      current.ready = false;
      return answer(current, false, ["e-p-again", 300, "e-sq-" + unit.id], unit.story.answer);
    }
    if (current.type === "say") {
      if (action === "reveal") {
        current.revealed = true;
        render();
        return speak(["e-w-" + current.id, 350, "e-l-" + current.id]);
      }
      if (action === "said" && current.revealed) {
        current.solved = true;
        record("english", { word: current.id, task: "say", ok: true });
        save();
        render();
        return speak([pick(praise)]);
      }
      if (action === "record") return toggleRecording(current);
      if (action === "mine" && current.recording) {
        cancelVoice();
        narration ||= new Audio();
        narration.src = current.recording;
        narration.play().catch(() => {});
      }
    }
  }

  async function toggleRecording(current) {
    if (recorder?.state === "recording") return recorder.stop();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks = [];
      recorder = new MediaRecorder(stream);
      recorder.ondataavailable = event => chunks.push(event.data);
      recorder.onstop = () => {
        stream.getTracks().forEach(track => track.stop());
        if (current.recording) URL.revokeObjectURL(current.recording);
        current.recording = URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType }));
        recorder = null;
        if (step() !== current) return;
        render();
        cancelVoice();
        narration ||= new Audio();
        narration.src = current.recording;
        narration.play().catch(() => {});
      };
      recorder.start();
      cancelVoice();
      current.micError = false;
      render();
      // A short limit keeps a forgotten recording from running on.
      setTimeout(() => recorder?.state === "recording" && recorder.stop(), 6000);
    } catch {
      current.micError = true;
      recorder = null;
      render();
    }
  }

  function leave(page) {
    if (page === "english") return;
    if (recorder?.state === "recording") recorder.stop();
    session = null;
  }

  // ---------- Drawing ----------

  function pic(id, size = "") {
    const word = englishWords[id];
    if (word.pic.startsWith("#")) {
      return `<span class="e-swatch ${size}" style="--swatch:${word.pic}" aria-hidden="true"></span>`;
    }
    return `<span class="e-pic ${size}" aria-hidden="true">${word.pic}</span>`;
  }

  function wordCard(id, action = "hear") {
    return `<button type="button" class="e-word-card" data-action="eng-${action}" data-choice="${id}" aria-label="${escapeText(wordText(id))}">
      ${pic(id)}<strong>${escapeText(wordText(id))}</strong></button>`;
  }

  function top() {
    const total = session.steps.length;
    const done = session.index + Number(!!(step()?.solved));
    return `<div class="lesson-top"><a class="button secondary" data-view="learn" href="${href("learn")}">⌂ Home</a>${mascot("age65")}
      <strong>${Math.min(session.index + 1, total)} / ${total}</strong></div>
      <progress class="kid-progress" value="${done}" max="${total}"></progress>`;
  }

  function controls(current, { replay = "🔊 Listen again", nextReady = !!current.solved } = {}) {
    return `<div class="kid-controls">${navButton(replay, "eng-replay", "", "secondary kid-button")}
      ${navButton(session.index + 1 === session.steps.length ? "Finish ⭐" : "Next →", "eng-next", nextReady ? "" : "disabled", "primary kid-button")}</div>`;
  }

  function feedback(current) {
    if (current.solved) return `<p class="voice-status e-good">⭐ ${current.failed ? "Good. You got it!" : "Well done!"}</p>`;
    if (current.wrong?.length || current.misses || current.choice) return `<p class="voice-status">Try again.</p>`;
    return `<p class="voice-status">${current.ready ? "" : "🔈 Listen…"}</p>`;
  }

  function slots(target, built) {
    return target.map((part, index) => `<span class="e-slot ${index < built.length ? "filled" : ""}">${index < built.length ? escapeText(part) : ""}</span>`).join("");
  }

  function tiles(current, target) {
    const wanted = target[current.built.length];
    const hintAt = current.misses >= 2 ? current.tiles.findIndex(tile => !tile.used && tile.ch === wanted) : -1;
    return current.tiles.map((tile, index) => `<button type="button" class="e-tile ${current.type === "sentence" ? "word" : ""} ${tile.used ? "used" : ""}
      ${index === hintAt ? "hint" : ""} ${index === current.shake ? "shake" : ""}" data-action="eng-tile" data-choice="${index}"
      ${tile.used || !current.ready || current.solved ? "disabled" : ""}>${escapeText(tile.ch)}</button>`).join("");
  }

  function renderStep(current) {
    const word = englishWords[current.id];
    const heading = `<p class="e-task">${instructions[current.warm ? "warm" : current.type]}</p>`;
    if (current.type === "meet") {
      return `${heading}<div class="e-card">${pic(current.id, "big")}
        <p class="e-word">${escapeText(word.en)}</p><p class="e-line">${escapeText(word.line)}</p></div>
        <p class="voice-status">${current.ready ? "🗣 Now you say it!" : "🔈 Listen…"}</p>${controls(current, { nextReady: current.ready })}`;
    }
    if (current.type === "listen") {
      return `${heading}<div class="e-options" style="--n:${current.options.length}">${current.options.map(id => {
        const state = current.solved && id === current.id ? "hit" : current.wrong?.includes(id) ? "missed" : "";
        const hint = !current.solved && (current.wrong?.length || 0) >= 2 && id === current.id ? "e-hint" : "";
        return `<button type="button" class="answer e-option ${state} ${hint}" data-action="eng-pick" data-choice="${id}"
          ${!current.ready || current.solved || current.wrong?.includes(id) ? "disabled" : ""} aria-label="${escapeText(englishWords[id].en)}">
          ${pic(id)}${current.solved && id === current.id || current.wrong?.includes(id) ? `<span class="e-label">${escapeText(englishWords[id].en)}</span>` : ""}</button>`;
      }).join("")}</div>${current.solved ? `<p class="e-line">${escapeText(word.line)}</p>` : ""}${feedback(current)}${controls(current)}`;
    }
    if (current.type === "yesno") {
      const unit = englishUnitOf[current.id];
      const reply = englishCourse.answers[current.answer ? unit.yes : unit.no];
      return `${heading}<div class="e-card">${pic(current.pic, "big")}</div><p class="e-question">${escapeText(word.ask)}</p>
        <div class="e-yesno">${["yes", "no"].map(choice => `<button type="button" class="answer e-${choice}
          ${current.choice === choice ? (current.solved ? "hit" : "missed") : ""}" data-action="eng-yesno" data-choice="${choice}"
          ${!current.ready || current.solved ? "disabled" : ""}>${choice === "yes" ? "👍 Yes" : "👎 No"}</button>`).join("")}</div>
        ${current.solved ? `<p class="e-line">${escapeText(reply)} <strong>${escapeText(englishWords[current.pic].en)}</strong>.</p>` : ""}
        ${feedback(current)}${controls(current)}`;
    }
    if (current.type === "spell") {
      const target = word.en.split("");
      return `${heading}<div class="e-card small">${pic(current.id, "mid")}</div>
        <div class="e-slots" aria-label="${current.built.length} of ${target.length} letters">${slots(target, current.built)}</div>
        <div class="e-tiles">${tiles(current, target)}</div>
        ${current.solved ? "" : `<p class="e-help">${navButton("🔤 Hear the letters", "eng-letters", current.ready ? "" : "disabled", "secondary")}</p>`}
        ${feedback(current)}${controls(current, { replay: "🔊 Hear the word" })}`;
    }
    if (current.type === "sentence") {
      const target = word.line.split(" ");
      return `${heading}<div class="e-card small">${pic(current.id, "mid")}</div>
        <div class="e-slots sentence">${slots(target, current.built)}</div>
        <div class="e-tiles">${tiles(current, target)}</div>${feedback(current)}${controls(current, { replay: "🔊 Hear the sentence" })}`;
    }
    if (current.type === "say") {
      const canRecord = !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
      const recordingNow = recorder?.state === "recording";
      return `${heading}<div class="e-card">${pic(current.id, "big")}
        ${current.revealed ? `<p class="e-word">${escapeText(word.en)}</p><p class="e-line">${escapeText(word.line)}</p>` : `<p class="e-line muted">It is …</p>`}</div>
        <div class="kid-controls">
          ${canRecord ? navButton(recordingNow ? "■ Stop" : "🎤 Record me", "eng-record", "", (recordingNow ? "primary " : "secondary ") + "kid-button e-record") : ""}
          ${current.recording ? navButton("▶ My voice", "eng-mine", "", "secondary kid-button") : ""}
          ${navButton("🔊 Check", "eng-reveal", "", "secondary kid-button")}
          ${current.revealed && !current.solved ? navButton("😀 I said it!", "eng-said", "", "primary kid-button") : ""}
        </div>
        ${current.micError ? `<p class="voice-status">The microphone is not available. Just say it out loud!</p>` : ""}
        ${current.solved ? `<p class="voice-status e-good">⭐ Well done!</p>` : ""}
        <div class="kid-controls">${navButton(session.index + 1 === session.steps.length ? "Finish ⭐" : "Next →", "eng-next", current.solved ? "" : "disabled", "primary kid-button")}</div>`;
    }
    if (current.type === "family") {
      const family = englishCourse.families.find(item => item.id === current.family);
      return `${heading}<div class="e-card small">${pic(current.id, "mid")}</div>
        <p class="e-rime"><span class="e-slot ${current.solved ? "filled" : ""}">${current.solved ? word.en[0] : "?"}</span>${escapeText(word.en.slice(1))}</p>
        <div class="e-tiles">${current.options.map(letter => `<button type="button" class="e-tile
          ${current.wrong?.includes(letter) ? "used" : ""}" data-action="eng-onset" data-choice="${letter}"
          ${!current.ready || current.solved || current.wrong?.includes(letter) ? "disabled" : ""}>${letter}</button>`).join("")}</div>
        ${current.solved ? `<p class="e-family-title">The <strong>-${family.id}</strong> family</p>
          <div class="e-family">${family.words.map(id => wordCard(id, "hear-word")).join("")}</div>` : ""}
        ${feedback(current)}${controls(current, { replay: "🔊 Hear the word" })}`;
    }
    if (current.type === "story") {
      const unit = englishCourse.units.find(item => item.id === current.unit);
      const story = unit.story;
      return `${heading}<h2 class="e-story-title">${unit.icon} ${escapeText(story.title)}</h2>
        <ol class="e-story">${story.lines.map(([text, art], index) => `<li class="e-story-line" data-line="${index}">
          <button type="button" data-action="eng-line" data-choice="${index}"><span class="e-pic" aria-hidden="true">${art}</span><span>${escapeText(text)}</span></button></li>`).join("")}</ol>
        ${current.phase === "quiz" ? `<div class="e-quiz"><p class="e-question">${escapeText(story.q)}</p>
          <div class="e-options" style="--n:${story.options.length}">${story.options.map(id => {
            const state = current.solved && id === story.answer ? "hit" : current.wrong?.includes(id) ? "missed" : "";
            return `<button type="button" class="answer e-option ${state}" data-action="eng-pick" data-choice="${id}"
              ${!current.ready || current.solved || current.wrong?.includes(id) ? "disabled" : ""}>${pic(id)}<span class="e-label">${escapeText(englishWords[id].en)}</span></button>`;
          }).join("")}</div></div>${feedback(current)}` : `<p class="voice-status">🔈 Listen and read with your finger.</p>`}
        ${controls(current, { replay: current.phase === "quiz" ? "🔊 Hear the question" : "🔊 Read it again" })}`;
    }
    return "";
  }

  function renderDone() {
    const words = session.words?.length ? session.words : [...new Set(session.steps.map(item => item.id))];
    const stars = session.stars || 0;
    return `<section class="panel recall-stage e-stage e-done">${worldArt("age65")}
      <h1>Well done! ⭐</h1><p class="e-line">${"⭐".repeat(Math.min(stars, 12))} ${stars ? `${stars} stars` : ""}</p>
      ${session.mode === "daily" ? "<p>Goodbye! See you tomorrow.</p>" : ""}
      <h2 class="e-done-title">Words today</h2><div class="e-family">${words.slice(0, 12).map(id => wordCard(id)).join("")}</div>
      <div class="kid-controls"><a class="button primary kid-button" data-view="learn" href="${href("learn")}">⌂ Home</a>
        <a class="button secondary kid-button" data-view="words" href="${href("words")}">📚 Word book</a></div></section>`;
  }

  function renderSession() {
    if (!session) return renderHome();
    const current = step();
    if (!current) return renderDone();
    return `<section class="panel recall-stage e-stage" lang="en">${top()}${renderStep(current)}</section>`;
  }

  function weekStrip() {
    const played = new Set(events().map(entry => entry.day));
    const days = Array.from({ length: 7 }, (_, index) => addDays(today(), index - 6));
    const names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    return `<div class="e-week" aria-label="English days this week">${days.map(day => {
      const [year, month, date] = day.split("-").map(Number);
      return `<span class="${played.has(day) ? "on" : ""}"><b>${played.has(day) ? "★" : "·"}</b>${day === today() ? "Today" : names[new Date(year, month - 1, date).getDay()]}</span>`;
    }).join("")}</div>`;
  }

  function counts(state = wordState()) {
    const learned = englishOrder.filter(id => state[id]?.level >= 3).length;
    const practising = englishOrder.filter(id => state[id] && state[id].level < 3).length;
    return { learned, practising, total: englishOrder.length };
  }

  function unitTiles(state) {
    return `<div class="e-units">${englishCourse.units.map(unit => {
      const ids = unit.words.map(word => word.id);
      const learned = ids.filter(id => state[id]?.level >= 3).length;
      const seen = ids.filter(id => state[id]).length;
      return `<button type="button" class="e-unit ${seen ? "" : "new"}" data-action="eng-unit" data-choice="${unit.id}">
        <span class="e-pic" aria-hidden="true">${unit.icon}</span><strong>${escapeText(unit.title)}</strong>
        <span class="e-meter" aria-label="${learned} of ${ids.length} learned"><i style="width:${Math.round(100 * learned / ids.length)}%"></i></span>
        <small>${seen ? `${learned} / ${ids.length} ⭐` : "New"}${storyDone(unit) ? " · 📖" : ""}</small></button>`;
    }).join("")}</div>`;
  }

  function renderHome() {
    const state = wordState();
    const draft = read(draftKey);
    const doneToday = draft?.day === today() && draft.done;
    const resumable = draft?.day === today() && !draft.done && validDraft(draft);
    const { learned, total } = counts(state);
    return `<section class="hero e-hero" lang="en"><div class="hero-copy">
      <p class="eyebrow">সাড়ে ৬ বছর · English</p><h1>English time</h1>
      <p>Look, listen, think and talk in English.</p>
      ${navButton(doneToday ? "✓ Done today · Play again" : resumable ? `▶ Continue · ${draft.steps.length - draft.index} left` : "☀ Today's English", "eng-daily", "", "primary voice-play")}
      <div class="hero-row">
        ${navButton("📚 Word book", "eng-tab", 'data-choice="words"', "voice-play daily-link")}
        ${navButton("🔤 Word families", "eng-tab", 'data-choice="families"', "voice-play daily-link")}
        ${navButton("📖 Stories", "eng-tab", 'data-choice="stories"', "voice-play daily-link")}
      </div>
      <p class="e-count"><strong>${learned}</strong> / ${total} words learned</p>
      </div>${worldArt(profile)}</section>
      ${weekStrip()}
      <section class="section"><h2 lang="en">My word book</h2>${unitTiles(state)}</section>
      <section class="panel section e-arabic"><h2>আরবি · ফোঁটার রহস্য</h2><p>${worlds.age65.hint}</p>
        <div class="daily-links">${navButton("▶ খেলা শুরু", "challenge-start", "", "primary")}
        <a class="button secondary" href="${href("shuffle")}" data-view="shuffle">🔀 এলোমেলো অক্ষর দেখে বলো</a></div></section>
      <div class="helper-strip" lang="bn"><strong>বড়দের জন্য</strong>
        ${navButton(`বাংলা নির্দেশনা: ${prefs.bangla ? "চালু" : "বন্ধ"}`, "eng-bangla", `aria-pressed="${prefs.bangla}"`, "secondary")}
        <a href="${href("plan")}" data-view="plan">ইংরেজি শেখানোর নিয়ম</a>
        <a href="${href("progress")}" data-view="progress">অগ্রগতি</a>
        <a target="_blank" rel="noopener" href="Age%205/Teacher%20Voice/উৎস.html">কণ্ঠের উৎস</a></div>`;
  }

  function renderBook() {
    const state = wordState();
    const tabs = `<div class="e-tabs" role="tablist" lang="en">${[["words", "📚 Words"], ["families", "🔤 Word families"], ["stories", "📖 Stories"]].map(([id, label]) =>
      `<button type="button" role="tab" aria-selected="${tab === id}" class="button ${tab === id ? "primary" : "secondary"}" data-action="eng-tab" data-choice="${id}">${label}</button>`).join("")}</div>`;
    if (tab === "families") {
      return `<section lang="en">${pageHeading("Spelling", "Word families", "Change the first letter to make a new word: cat, hat, bat.")}${tabs}
        <div class="e-units">${englishCourse.families.map(family => `<button type="button" class="e-unit" data-action="eng-family-play" data-choice="${family.id}">
          <span class="e-pic" aria-hidden="true">${family.words.map(id => englishWords[id].pic.startsWith("#") ? "🎨" : englishWords[id].pic).slice(0, 2).join(" ")}</span>
          <strong>-${family.id}</strong><small>${family.words.map(wordText).join(" · ")}</small></button>`).join("")}</div></section>`;
    }
    if (tab === "stories") {
      return `<section lang="en">${pageHeading("Reading", "Stories", "Listen, read with your finger, then answer.")}${tabs}
        <div class="e-units">${englishCourse.units.map(unit => {
          const ready = unit.words.every(word => state[word.id]);
          return `<button type="button" class="e-unit ${ready ? "" : "new"}" data-action="eng-story-play" data-choice="${unit.id}">
            <span class="e-pic" aria-hidden="true">${unit.story.lines[0][1]}</span><strong>${escapeText(unit.story.title)}</strong>
            <small>${storyDone(unit) ? "📖 Read ⭐" : ready ? "Ready to read" : `Learn “${escapeText(unit.title)}” first`}</small></button>`;
        }).join("")}</div></section>`;
    }
    const unit = englishCourse.units.find(item => item.id === openUnit);
    if (!unit) {
      return `<section lang="en">${pageHeading("Word book", "My words", "Touch a group to see and hear its words.")}${tabs}${unitTiles(state)}</section>`;
    }
    return `<section lang="en">${pageHeading("Word book", `${unit.icon} ${escapeText(unit.title)}`, "Touch a picture to hear it.")}${tabs}
      <div class="daily-links e-unit-actions">${navButton("▶ Play these words", "eng-unit-play", `data-choice="${unit.id}"`, "primary")}
        ${navButton("📖 " + escapeText(unit.story.title), "eng-story-play", `data-choice="${unit.id}"`, "secondary")}
        ${navButton("← All groups", "eng-tab", 'data-choice="words"', "secondary")}</div>
      <div class="e-book">${unit.words.map(word => `<button type="button" class="e-book-card ${state[word.id]?.level >= 3 ? "learned" : ""}" data-action="eng-hear" data-choice="${word.id}">
        ${pic(word.id, "mid")}<strong>${escapeText(word.en)}</strong><span>${escapeText(word.line)}</span>
        ${state[word.id]?.level >= 3 ? '<i aria-label="learned">⭐</i>' : ""}</button>`).join("")}</div></section>`;
  }

  // ---------- For parents (Bangla) ----------

  function report() {
    const state = wordState();
    const { learned, practising, total } = counts(state);
    const rows = events();
    const days = new Set(rows.map(entry => entry.day)).size;
    const hard = Object.entries(state).filter(([, item]) => item.misses).sort((a, b) => b[1].misses - a[1].misses).slice(0, 8);
    const taskRatio = task => {
      const tries = rows.filter(entry => entry.task === task);
      return ratio(tries.filter(entry => entry.ok).length, tries.length);
    };
    return `<div class="metrics">
      <div class="panel metric"><span class="muted">শেখা শব্দ (তিন দিন ঠিক)</span><strong>${countBn(learned)} / ${countBn(total)}</strong></div>
      <div class="panel metric"><span class="muted">অনুশীলন চলছে</span><strong>${countBn(practising)}</strong></div>
      <div class="panel metric"><span class="muted">যত দিন ইংরেজি খেলেছে</span><strong>${countBn(days)}</strong></div></div>
    <section class="panel section"><h2>ইংরেজি · কোন কাজে কেমন</h2>
      <p class="muted">প্রথম চেষ্টায় সঠিক / মোট। শোনা থেকে বানান, তারপর বাক্য, এই ক্রমে কঠিন হয়।</p>
      <ul class="check-list"><li>শুনে ছবি চেনা · ${taskRatio("listen")}</li><li>হ্যাঁ/না প্রশ্ন · ${taskRatio("yesno")}</li>
        <li>বানান · ${taskRatio("spell")}</li><li>বাক্য সাজানো · ${taskRatio("sentence")}</li>
        <li>শব্দ পরিবার (cat, hat) · ${taskRatio("family")}</li><li>গল্প বোঝা · ${taskRatio("story")}</li></ul>
      ${hard.length ? `<h3>যে শব্দগুলো বেশি ভুল হয়</h3><ul class="e-hard">${hard.map(([id, item]) =>
        `<li>${pic(id)} <strong lang="en">${escapeText(wordText(id))}</strong> <span class="muted">${escapeText(englishWords[id].bn)}</span> · ${countBn(item.misses)} বার</li>`).join("")}</ul>
        <p class="muted">এই শব্দগুলো বাসায় আসল জিনিস দেখিয়ে ইংরেজিতে বলুন: “Look, a ${escapeText(wordText(hard[0][0]))}!”</p>` : ""}
      <h3>গ্রুপ ধরে</h3><ul class="check-list">${englishCourse.units.map(unit => {
        const ids = unit.words.map(word => word.id);
        return `<li>${unit.icon} <span lang="en">${escapeText(unit.title)}</span> (${unit.bn}) · ${countBn(ids.filter(id => state[id]?.level >= 3).length)} / ${countBn(ids.length)} শেখা${storyDone(unit) ? " · গল্প পড়া হয়েছে" : ""}</li>`;
      }).join("")}</ul></section>`;
  }

  function guide() {
    return `<section class="section panel e-guide"><h2>ইংরেজিতে ভাবতে শেখানো</h2>
      <p>শিশু ইংরেজি শব্দ শুনে মনে মনে বাংলায় অনুবাদ করলে কথা বলতে দেরি হয়। তাই এই খেলায় প্রতিটি শব্দ আসে <strong>ছবি আর ইংরেজি শব্দ</strong> একসঙ্গে, মাঝে বাংলা অর্থ থাকে না। ছবি দেখলেই মাথায় ইংরেজি শব্দ আসবে, এটাই লক্ষ্য।</p>
      <ol class="plan-steps">
        <li><strong>প্রতিদিন ১০–১৫ মিনিট “Today's English”।</strong> প্রথমে পুরোনো শব্দ ফেরত আসে, তারপর ৪টি নতুন শব্দ: দেখা → শোনা → হ্যাঁ/না প্রশ্ন → বানান → বাক্য → মুখে বলা। ভুল হওয়া শব্দ পরের দিন আবার আসে। ঠিক হলে ১, ২, ৪, ৭, ১৪ দিন পরপর ফেরে।</li>
        <li><strong>অর্থ বাংলায় বলে দেবেন না।</strong> “cat মানে বিড়াল” না বলে ছবি বা আসল জিনিস দেখিয়ে বলুন “Look, a cat!” শিশু না বুঝলে ইশারা করুন, অভিনয় করুন।</li>
        <li><strong>পুরো বাক্যে কথা বলুন।</strong> শিশু “cat” বললে আপনি বলুন “Yes! It is a cat.” শিশু ভুল বললে (“I hungry”) বকবেন না, ঠিকটা আনন্দ নিয়ে বলুন: “Oh, you are hungry!”</li>
        <li><strong>বাসায় ইংরেজি মুহূর্ত।</strong> খাবারের সময় “Water, please.” আর “Thank you!”; সকালে “Good morning!”; খেলায় “Touch your nose!” বা “Find something red!” শিশুকেও আপনাকে নির্দেশ দিতে দিন।</li>
        <li><strong>বানান শব্দ-পরিবার দিয়ে।</strong> cat, hat, bat: শেষের অংশ একই, প্রথম অক্ষর বদলায়। চক বা কার্ডে একসঙ্গে বানান।</li>
        <li><strong>গল্প আঙুল দিয়ে পড়া।</strong> একটি গ্রুপের সব শব্দ শেখা হলে তার ছোট গল্প খোলে। লাইনে চাপ দিলে সেই লাইন শোনা যায়।</li>
        <li><strong>বাংলা নির্দেশনা।</strong> প্রথম দুই সপ্তাহ চালু রাখুন, খেলার নিয়ম বুঝতে সুবিধা হবে। তারপর হোম পাতায় বন্ধ করুন, পুরো খেলা ইংরেজিতে চলবে।</li>
      </ol>
      <details class="teacher-prompt"><summary>শব্দের তালিকা ও অর্থ (শুধু বড়দের জন্য)</summary>
        ${englishCourse.units.map(unit => `<h3>${unit.icon} <span lang="en">${escapeText(unit.title)}</span> · ${unit.bn}</h3>
          <p>${unit.words.map(word => `<span lang="en">${escapeText(word.en)}</span> = ${escapeText(word.bn)}`).join(" · ")}</p>`).join("")}
      </details></section>`;
  }

  return { act, leave, render: renderSession, home: renderHome, book: renderBook, report, guide, startDaily };
})();
