"use strict";

const arabicLetters = {
  "alif": {
    "glyph": "ا",
    "name": "আলিফ",
    "clue": "একটি লম্বা সোজা দাগ।"
  },
  "baa": {
    "glyph": "ب",
    "name": "বা",
    "clue": "নিচে একটি ফোঁটা।"
  },
  "taa": {
    "glyph": "ت",
    "name": "তা",
    "clue": "ওপরে দুটি ফোঁটা।"
  },
  "thaa": {
    "glyph": "ث",
    "name": "ছা",
    "clue": "ওপরে তিনটি ফোঁটা।"
  },
  "jim": {
    "glyph": "ج",
    "name": "জিম",
    "clue": "বাঁকের ভেতরে একটি ফোঁটা।"
  },
  "haa": {
    "glyph": "ح",
    "name": "হা",
    "clue": "জিমের মতো বাঁক, কিন্তু কোনো ফোঁটা নেই।"
  },
  "kha": {
    "glyph": "خ",
    "name": "খা",
    "clue": "বাঁকের ওপরে একটি ফোঁটা।"
  },
  "dal": {
    "glyph": "د",
    "name": "দাল",
    "clue": "ছোট বাঁকটি দেখো। কোনো ফোঁটা নেই।"
  },
  "dhal": {
    "glyph": "ذ",
    "name": "যাল",
    "clue": "দালের মতো বাঁক। ওপরে একটি ফোঁটা।"
  },
  "ra": {
    "glyph": "ر",
    "name": "রা",
    "clue": "লেজটা নিচে নেমেছে। কোনো ফোঁটা নেই।"
  },
  "zay": {
    "glyph": "ز",
    "name": "যাই",
    "clue": "রার মতো লেজ। ওপরে একটি ফোঁটা।"
  },
  "sin": {
    "glyph": "س",
    "name": "সিন",
    "clue": "দাঁতের মতো ঢেউ আছে। ফোঁটা নেই।"
  },
  "shin": {
    "glyph": "ش",
    "name": "শিন",
    "clue": "ঢেউয়ের ওপরে তিনটি ফোঁটা।"
  },
  "sad": {
    "glyph": "ص",
    "name": "সোয়াদ",
    "clue": "ডান দিকে গোল ঘর। ফোঁটা নেই।"
  },
  "dad": {
    "glyph": "ض",
    "name": "দোয়াদ",
    "clue": "গোল ঘরের ওপরে একটি ফোঁটা।"
  },
  "tah": {
    "glyph": "ط",
    "name": "ত্বা",
    "clue": "গোল ঘরের ওপর লম্বা দাগ। ফোঁটা নেই।"
  },
  "zah": {
    "glyph": "ظ",
    "name": "য্বা",
    "clue": "লম্বা দাগের পাশে একটি ফোঁটা।"
  },
  "ayn": {
    "glyph": "ع",
    "name": "আইন",
    "clue": "ওপরে ছোট বাঁক। নিচে বড় বাঁক। ফোঁটা নেই।"
  },
  "ghayn": {
    "glyph": "غ",
    "name": "গইন",
    "clue": "আইনের মতো বাঁক। ওপরে একটি ফোঁটা।"
  },
  "fa": {
    "glyph": "ف",
    "name": "ফা",
    "clue": "ছোট গোল মাথার ওপরে একটি ফোঁটা।"
  },
  "qaf": {
    "glyph": "ق",
    "name": "ক্বাফ",
    "clue": "গোল মাথার ওপরে দুটি ফোঁটা।"
  },
  "kaf": {
    "glyph": "ك",
    "name": "কাফ",
    "clue": "লম্বা দাগ আর ভেতরে ছোট একটি চিহ্ন।"
  },
  "lam": {
    "glyph": "ل",
    "name": "লাম",
    "clue": "লম্বা দাগটি নিচে এসে বেঁকেছে।"
  },
  "mim": {
    "glyph": "م",
    "name": "মিম",
    "clue": "ছোট গোল মাথা আর নিচে নামা লেজ।"
  },
  "nun": {
    "glyph": "ن",
    "name": "নুন",
    "clue": "বাটির মতো বাঁকের ওপরে একটি ফোঁটা।"
  },
  "ha": {
    "glyph": "ه",
    "name": "হা",
    "clue": "ছোট একটি বদ্ধ ঘর। ফোঁটা নেই।"
  },
  "waw": {
    "glyph": "و",
    "name": "ওয়াও",
    "clue": "গোল মাথা আর নিচে বাঁকানো লেজ।"
  },
  "ya": {
    "glyph": "ي",
    "name": "ইয়া",
    "clue": "বাঁকানো অক্ষরটির নিচে দুটি ফোঁটা।"
  }
};
const arabicSets = {
  "pair": [
    "baa",
    "taa"
  ],
  "trio": [
    "baa",
    "taa",
    "thaa"
  ],
  "g0": [
    "alif",
    "baa",
    "taa"
  ],
  "g3": [
    "thaa",
    "jim",
    "haa"
  ],
  "g6": [
    "kha",
    "dal",
    "dhal"
  ],
  "g9": [
    "ra",
    "zay",
    "sin"
  ],
  "g12": [
    "shin",
    "sad",
    "dad"
  ],
  "g15": [
    "tah",
    "zah",
    "ayn"
  ],
  "g18": [
    "ghayn",
    "fa",
    "qaf"
  ],
  "g21": [
    "kaf",
    "lam",
    "mim"
  ],
  "g24": [
    "nun",
    "ha"
  ],
  "g27": [
    "waw",
    "ya"
  ]
};
const lessonModes = {
  meet: { label: "অক্ষর দেখো", detail: "See the dots and hear each name.", icon: "letter" },
  find: { label: "অক্ষর খুঁজে নাও", detail: "Listen, then pick the matching letter.", icon: "◎" },
  name: { label: "নাম বলো", detail: "Name one letter aloud with a grown-up.", icon: "◌" }
};

const namingResults = { named: "নিজে বলেছে", helped: "সাহায্য লেগেছে", mixed: "গুলিয়ে ফেলেছে" };

function shuffle(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

function arabicPrompts(letterIds) {
  const balanced = Array.from({ length: 6 }, (_, index) => letterIds[index % letterIds.length]);
  return shuffle(balanced);
}

function arabicChoices(letterIds, prompts) {
  // A target appears at each possible position as evenly as a six-turn set permits.
  const positionQueues = Object.fromEntries(letterIds.map(id => [id, shuffle(letterIds.map((_, index) => index))]));
  return prompts.map(target => {
    const positions = positionQueues[target];
    const targetIndex = positions.length ? positions.pop() : Math.floor(Math.random() * letterIds.length);
    const choices = shuffle(letterIds.filter(id => id !== target));
    choices.splice(targetIndex, 0, target);
    return choices;
  });
}
