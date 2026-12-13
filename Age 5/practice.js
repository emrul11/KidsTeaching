"use strict";

const pictureWords = {
  grapes: { arabic: "عِنَبًا", bangla: "আঙুর" },
  bird: { arabic: "طَيْرًا", bangla: "পাখি" },
  eye: { arabic: "عَيْنٌ", bangla: "চোখ" },
  fire: { arabic: "نَارًا", bangla: "আগুন" },
  water: { arabic: "مَاءٍ", bangla: "পানি" },
  lamp: { arabic: "سِرَاجًا", bangla: "প্রদীপ" },
  rope: { arabic: "حَبْلٌ", bangla: "দড়ি" },
  cup: { arabic: "كَأْسًا", bangla: "পেয়ালা" },
  doors: { arabic: "أَبْوَابًا", bangla: "দরজাগুলো" },
  food: { arabic: "طَعَامٍ", bangla: "খাবার" },
  plant: { arabic: "نَبَاتًا", bangla: "গাছপালা" },
  books: { arabic: "كُتُبٌ", bangla: "বইগুলো" },
  tongue: { arabic: "لِسَانًا", bangla: "জিভ" },
  clothes: { arabic: "لِبَاسًا", bangla: "পোশাক" }
};

// Older backups still contain attempts from the original picture deck.
const legacyPictureWordIds = new Set([
  "apple", "house", "cat", "fish", "book", "sun", "moon", "rabbit",
  "banana", "rose", "elephant", "lion", "star", "key"
]);

function knownPictureWord(id) {
  return owns(pictureWords, id) || legacyPictureWordIds.has(id);
}

let practice = null;
const banglaCount = new Intl.NumberFormat("bn-BD");

function wordText(id) {
  return `<span class="arabic word-text" lang="ar" dir="rtl">${pictureWords[id].arabic}</span>`;
}

function wordPicture(id, decorative = false) {
  return `<img src="Age%205/Pictures/${id}.png" alt="${decorative ? "" : pictureWords[id].bangla}" width="72" height="72">`;
}

function startPractice(mode) {
  cancelVoice();
  stopSound();
  const letters = Object.keys(arabicLetters);
  const words = Object.keys(pictureWords);
  practice = {
    mode,
    targets: shuffle(mode === "letters" ? letters : words),
    options: shuffle(letters),
    step: 0,
    firstCorrect: 0,
    attempted: false,
    ready: false,
    solved: false,
    picked: null,
    complete: false,
    message: ""
  };
  if (mode !== "letters") prepareWordChoices();
  go("practice");
  playPractice(true);
}

function prepareWordChoices() {
  const target = practice.targets[practice.step];
  practice.options = shuffle([target, ...shuffle(Object.keys(pictureWords).filter(id => id !== target)).slice(0, 3)]);
}

function renderPractice() {
  const { mode, step, targets, options, complete, picked, message, ready } = practice;
  const letters = mode === "letters";
  const pictures = mode === "pictures";
  const target = targets[step];
  const heading = letters ? "২৮ অক্ষরের পরীক্ষা" : pictures ? "শুনে ছবি খোঁজো" : "ছবি দেখে শব্দ খোঁজো";
  const restart = navButton("↻ আবার খেলো", "practice-start", `data-mode="${mode}"`, "secondary");
  return `<section class="practice-panel panel">
    <div class="lesson-top"><a href="${href("learn")}" data-view="learn">← খেলায় ফিরুন</a>${restart}</div>
    <div class="practice-heading"><div><h1>${heading}</h1>
    <p>${complete ? `প্রথম চেষ্টায় ঠিক ${banglaCount.format(practice.firstCorrect)} / ${banglaCount.format(targets.length)}` :
      `প্রশ্ন ${banglaCount.format(step + 1)} / ${banglaCount.format(targets.length)}`}</p></div>
    ${complete ? "" : navButton("🔊 আবার শোনো", "practice-hear", "", "primary")}</div>
    ${complete ? '<p>খেলা শেষ!</p>' : `
      ${mode === "words" ? `<div class="word-prompt">${wordPicture(target)}</div>` : ""}
      <div class="${letters ? "test-grid" : "word-choices"}">
        ${options.map(id => {
          const css = picked === id ? (id === target ? "hit" : "missed") : "";
          return `<button type="button" class="answer ${css}" data-action="practice-pick" data-choice="${id}" ${ready ? "" : "disabled"}>
            ${letters ? glyph(id) : pictures ? wordPicture(id) : wordText(id)}</button>`;
        }).join("")}
      </div>
      <div class="kid-controls practice-controls">
        <p class="practice-feedback kid-feedback" role="status">${message}</p>
        ${navButton(step + 1 === targets.length ? "ফলাফল দেখো →" : letters ? "পরের অক্ষর →" : "পরের শব্দ →",
          "practice-next", practice.solved ? "" : "disabled", "primary kid-button")}
      </div>
    `}
  </section>`;
}

function playPractice(intro = false) {
  if (practice.complete) return;
  if (practice.solved) {
    return narrate([(practice.mode === "letters" ? "ar" : "word-") + practice.targets[practice.step]]);
  }
  const { mode, targets, step } = practice;
  const clip = mode === "letters" ? "ar" + targets[step] : "word-" + targets[step];
  const instruction = { letters: "test-intro", words: "word-intro", pictures: "word-picture" }[mode];
  practice.ready = false;
  practice.picked = null;
  render();
  narrate(intro ? [instruction, clip] : [clip], () => {
    practice.ready = true;
    render();
    main.querySelector("[data-action=practice-hear]")?.focus({ preventScroll: true });
  });
}

function practicePick(choice) {
  if (!practice.ready || !practice.options.includes(choice)) return;
  const { mode, step, targets } = practice;
  const target = targets[step];
  const right = target === choice;
  if (!practice.attempted) {
    if (mode === "letters") record("find", { letter: target, choice });
    else record("word", { task: mode, word: target, choice });
    if (right) practice.firstCorrect++;
  }
  practice.attempted = true;
  practice.ready = false;
  practice.picked = choice;
  practice.solved = right;
  practice.message = right ? (mode === "letters" ? "⭐ ঠিক ধরেছ!" : `⭐ ${wordText(target)} · ${pictureWords[target].bangla}`) : "আবার শোনো ও চেষ্টা করো।";
  render();
  if (right) main.querySelector("[data-action=practice-next]")?.focus({ preventScroll: true });
  narrate([right ? "good" : "retry", (mode === "letters" ? "ar" : "word-") + target, 450], () => {
    if (!right) {
      practice.picked = null;
      practice.ready = true;
      render();
    }
  });
}

function nextPracticeStep() {
  if (!practice.solved || practice.complete) return;
  cancelVoice();
  practice.step++;
  practice.attempted = false;
  practice.solved = false;
  practice.picked = null;
  practice.message = "";
  if (practice.step === practice.targets.length) {
    practice.complete = true;
    render();
    if (practice.mode === "letters") narrate(["test-done"]);
    return;
  }
  if (practice.mode !== "letters") prepareWordChoices();
  playPractice();
}

function renderWordGallery() {
  return `<section class="section"><h2>ছবি দিয়ে আরবি শব্দ</h2><p>ছবিতে চাপ দিয়ে শব্দ শোনো।</p>
    <div class="word-gallery">${Object.keys(pictureWords).map(id => `
      <button type="button" data-action="word-hear" data-choice="${id}" class="answer">
        ${wordPicture(id, true)}${wordText(id)}<span>${pictureWords[id].bangla}</span>
      </button>`).join("")}</div>
    <small>ছবি © Twitter, Inc. ও Twemoji অবদানকারীরা · <a href="https://github.com/jdecked/twemoji">Twemoji</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>। ছবি অপরিবর্তিত।</small>
  </section>`;
}

const localVoiceKey = "little-learning-club.local-voice.v1";
let localClips;
try {
  localClips = JSON.parse(localStorage.getItem(localVoiceKey)) || {};
} catch {
  localClips = {};
}

function practiceAudio(clip) {
  if (clip.startsWith("e-")) return "Age 6.5/English/" + clip + ".mp3";
  if (clip.startsWith("eb-")) return "Age 6.5/Bangla/" + clip + ".mp3";
  if (profile === "age5" && banglaClips.has(clip)) return "Age 5/Bangla/" + banglaSpeaker + "/" + clip + ".mp3";
  const recorded = clip.startsWith("ar") && owns(arabicLetters, clip.slice(2)) ||
    clip.startsWith("word-") && owns(pictureWords, clip.slice(5));
  const folder = recorded ? "Teacher Voice" : "Voice";
  return localClips[clip] || "Age 5/" + folder + "/" + clip + ".mp3";
}

function renderLocalVoice() {
  return `<details class="panel section"><summary>বড়দের জন্য · শিক্ষকের উচ্চারণ যোগ করুন</summary>
    <p>অক্ষর ও শব্দে ভারতের মুফতি মোহাম্মদ গিয়াস মহিউদ্দিনের রেকর্ডিং অফলাইনে বাজে। বাংলা নির্দেশ সংশ্লেষিত কণ্ঠে। চাইলে নিজের শিক্ষকের কণ্ঠও যোগ করতে পারেন।</p>
    <p><a href="Age%205/Teacher%20Voice/উৎস.html">রেকর্ডিংয়ের উৎস ও লাইসেন্স</a></p>
    <label>অক্ষর বা শব্দ <select id="local-voice-clip">
      ${Object.keys(arabicLetters).map(id => `<option value="ar${id}">${arabicLetters[id].glyph} · ${arabicLetters[id].name}</option>`).join("")}
      ${Object.keys(pictureWords).map(id => `<option value="word-${id}">${pictureWords[id].arabic} · ${pictureWords[id].bangla}</option>`).join("")}
    </select></label>
    <label>ছোট MP3 ফাইল <input id="local-voice-file" type="file" accept=".mp3,audio/mpeg"></label>
    <p id="local-voice-status" role="status">${banglaCount.format(Object.keys(localClips).length)}টি রেকর্ডিং যোগ হয়েছে।</p>
    <p><a href="https://www.youtube.com/watch?v=vXbXoKe05oU">ভারতের মুফতি মোহাম্মদ গিয়াস মহিউদ্দিনের নূরানি কায়দার প্রথম পাঠ · অনলাইন</a></p>
  </details>`;
}

document.addEventListener("change", async event => {
  if (event.target.id !== "local-voice-file") return;
  const file = event.target.files[0];
  if (!file) return;
  const clip = document.querySelector("#local-voice-clip").value;
  const message = document.querySelector("#local-voice-status");
  try {
    if (file.size > 75000 || !/\.mp3$/i.test(file.name)) throw Error();
    const bytes = new Uint8Array(await file.arrayBuffer());
    const url = "data:audio/mpeg;base64," + btoa(String.fromCharCode(...bytes));
    await new Promise((resolve, reject) => {
      const audio = new Audio();
      audio.onloadedmetadata = () => Number.isFinite(audio.duration) ? resolve() : reject();
      audio.onerror = reject;
      audio.src = url;
    });
    const updated = { ...localClips, [clip]: url };
    localStorage.setItem(localVoiceKey, JSON.stringify(updated));
    localClips = updated;
    message.textContent = "রেকর্ডিং রাখা হয়েছে। এখন খেলায় শোনা যাবে।";
  } catch {
    message.textContent = "রেকর্ডিং রাখা যায়নি। ৭৫ কিলোবাইটের মধ্যে একটি MP3 দিন এবং ব্রাউজারে জায়গা আছে কি দেখুন।";
  }
  event.target.value = "";
});
