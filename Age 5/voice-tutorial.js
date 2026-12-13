"use strict";

let tutorial = null;
let narration = null;
let speechGeneration = 0;
let resolveCurrentClip = null;

function cancelVoice() {
  speechGeneration++;
  resolveCurrentClip?.(false);
  resolveCurrentClip = null;
  if (narration) {
    narration.onended = null;
    narration.onerror = null;
    narration.pause();
  }
}

function startVoice() {
  cancelVoice();
  stopSound();
  const letters = arabicSets[letterSet];
  const mixed = arabicPrompts(letters);
  const layouts = arabicChoices(letters, mixed);
  const steps = [
    ...letters.map((letter, i) => ({ kind: "teach", letter, intro: i === 0 ? ["welcome"] : [] })),
    ...letters.map((letter, i) => ({ kind: "ordered", letter, choices: letters, intro: i === 0 ? ["ordered"] : [] })),
    ...mixed.map((letter, i) => ({ kind: "mixed", letter, choices: layouts[i], intro: i === 0 ? ["shuffle"] : [] })),
    ...shuffle(letters).map(letter => ({ kind: "recall", letter, intro: [] })),
    { kind: "end" }
  ];
  tutorial = { steps, index: 0, ready: false, attempted: false, picked: null, solved: false, revealed: false };
  go("voice");
  speakStep();
}

function renderVoice() {
  const step = tutorial.steps[tutorial.index];
  const stage = { teach: "দেখো ও শোনো", ordered: "শুনে খুঁজে নাও", mixed: "এলোমেলো অক্ষর খোঁজো", recall: "নিজে নাম বলো" }[step.kind];
  const canNext = !step.choices || tutorial.solved;
  const cards = step.choices ? step.choices.map(id =>
    `<button type="button" class="answer ${tutorial.picked === id ? (tutorial.solved ? "hit" : "missed") : ""}"
      data-action="voice-choice" data-choice="${id}" ${tutorial.ready ? "" : "disabled"}>${glyph(id)}</button>`).join("") : "";
  const stageButtons = `<div class="kid-controls">
    ${tutorial.index > 0 && step.kind === "teach" ? navButton("← আগের অক্ষর", "voice-previous", "", "secondary kid-button") : ""}
    ${navButton(step.kind === "recall" ? "🔊 নাম শোনো" : "🔊 আবার শোনো", step.kind === "recall" ? "voice-reveal" : "voice-repeat", "", "secondary kid-button")}
    ${navButton(step.kind === "teach" && tutorial.steps[tutorial.index + 1].kind === "teach" ? "পরের অক্ষর →" : "পরের ধাপ →", "voice-next", canNext ? "" : "disabled", "primary kid-button")}
  </div>`;
  return `<section class="compact panel lesson kid-lesson" lang="bn"><div class="lesson-top">
    <a href="${href("learn")}" data-view="learn" aria-label="মূল পাতায় ফিরুন">⌂</a>
    ${stage ? `<span class="kid-counter">${banglaCount.format(tutorial.index + 1)} / ${banglaCount.format(tutorial.steps.length - 1)}</span>` : ""}</div>
    ${stage ? `<progress class="kid-progress" value="${tutorial.index + 1}" max="${tutorial.steps.length - 1}" aria-label="পাঠের অগ্রগতি"></progress>` : ""}
    ${step.kind === "end" ? `<h1>খেলা শেষ! ⭐</h1><div class="kid-controls">
      ${navButton("↻ আবার খেলো", "voice-start", "", "secondary kid-button")}
      ${nextLetterGroup() ? navButton("পরের অক্ষরের দল →", "voice-group-next", "", "primary kid-button") : ""}</div>` :
      `<h1 tabindex="-1">${stage}</h1>${cards ? `<div class="answer-grid" style="--choices:${step.choices.length}">${cards}</div>` :
      `<div class="letter-card plain-letter">${glyph(step.letter)}</div>`}
      <p class="voice-status kid-feedback" role="status">${tutorial.solved ? "⭐ ঠিক ধরেছ!" : tutorial.revealed ? arabicLetters[step.letter].name : ""}</p>
      ${stageButtons}`}</section>`;
}

function nextLetterGroup() {
  const groups = Object.keys(arabicSets).filter(key => key.startsWith("g"));
  return groups[groups.indexOf(letterSet) + 1];
}

function startNextLetterGroup() {
  const next = nextLetterGroup();
  if (!next) return;
  letterSet = next;
  savePreferences();
  startVoice();
}

// A new generation cancels outstanding pauses as well as audio after navigation or replay.
async function narrate(parts, finished) {
  cancelVoice();
  const token = speechGeneration;
  narration ||= new Audio();
  for (const part of parts) {
    if (token !== speechGeneration) return;
    if (typeof part === "number") {
      await new Promise(resolve => setTimeout(resolve, part));
      continue;
    }
    const played = await new Promise(resolve => {
      resolveCurrentClip = resolve;
      narration.onended = () => resolve(true);
      narration.onerror = () => resolve(false);
      narration.src = practiceAudio(part);
      narration.play().catch(() => resolve(false));
    });
    if (token !== speechGeneration) return;
    if (!played) {
      const replay = document.querySelector("[data-action=voice-repeat]");
      if (replay) replay.disabled = false;
      const message = document.querySelector(".voice-status, .practice-feedback");
      if (message) message.textContent = "🔊 আবার শুনতে চাপ দাও";
      if (view === "practice" && practice.picked && !practice.solved) {
        practice.picked = null;
        practice.ready = true;
        render();
      }
      return;
    }
  }
  if (token === speechGeneration) finished?.();
}

function allowChoice() {
  tutorial.ready = true;
  document.querySelectorAll("[data-action=voice-choice]").forEach(button => button.disabled = false);
}

function nextVoiceStep(direction = 1) {
  const step = tutorial.steps[tutorial.index];
  if (step.kind === "end" || (step.choices && !tutorial.solved) || tutorial.index + direction < 0) return;
  tutorial.index += direction;
  tutorial.attempted = false;
  tutorial.solved = false;
  tutorial.picked = null;
  tutorial.revealed = false;
  speakStep();
  main.querySelector("h1")?.focus({ preventScroll: true });
}

function speakStep() {
  const step = tutorial.steps[tutorial.index];
  tutorial.ready = false;
  if (!tutorial.solved) tutorial.picked = null;
  render();
  if (step.kind === "end") return narrate(["end"]);
  const model = "ar" + step.letter;
  if (step.kind === "teach") {
    const cue = tutorial.index === 0 ? ["next-arrow"] : [];
    return narrate([...step.intro, model, step.letter, model, ...cue]);
  }
  if (step.kind === "recall") return narrate(["name"]);
  narrate([...step.intro, "find", model], tutorial.solved ? undefined : allowChoice);
}

function revealVoiceName() {
  const step = tutorial.steps[tutorial.index];
  if (step.kind !== "recall") return;
  tutorial.revealed = true;
  render();
  narrate(["ar" + step.letter]);
}

function voiceChoice(choice) {
  if (!tutorial.ready) return;
  const step = tutorial.steps[tutorial.index];
  if (!step.choices.includes(choice)) return;
  tutorial.ready = false;
  if (step.kind === "mixed" && !tutorial.attempted) record("find", { letter: step.letter, choice });
  tutorial.attempted = true;
  const right = choice === step.letter;
  tutorial.picked = choice;
  tutorial.solved = right;
  render();
  if (right) main.querySelector("[data-action=voice-next]")?.focus({ preventScroll: true });
  narrate(right ? ["good", "ar" + choice] : ["retry", step.letter, "ar" + step.letter], () => {
    if (!right) {
      tutorial.picked = null;
      tutorial.ready = true;
      render();
    }
  });
}
