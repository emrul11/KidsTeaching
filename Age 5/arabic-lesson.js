"use strict";

// Names follow Bangladeshi Noorani Qaida spelling. Each clue is a picture story that ties
// the Bangla name to the dots, e.g. বা → বাচ্চা মাছ under the boat, তা → two তারা above.
const arabicLetters = {
  "alif": { "glyph": "ا", "name": "আলিফ", "clue": "আঙুলের মতো সোজা দাঁড়িয়ে আছে। কোনো ফোঁটা নেই।", "dots": 0, "place": "", "icon": "☝️" },
  "baa": { "glyph": "ب", "name": "বা", "clue": "নৌকার নিচে একটা বাচ্চা মাছ। এক ফোঁটা, নিচে।", "dots": 1, "place": "down", "icon": "🐟" },
  "taa": { "glyph": "ت", "name": "তা", "clue": "নৌকার ওপরে দুইটা তারা। দুই ফোঁটা, ওপরে।", "dots": 2, "place": "up", "icon": "⭐" },
  "thaa": { "glyph": "ث", "name": "ছা", "clue": "নৌকার ওপরে তিনটা মুরগির ছানা। তিন ফোঁটা, ওপরে।", "dots": 3, "place": "up", "icon": "🐥" },
  "jim": { "glyph": "ج", "name": "জীম", "clue": "হাঁ করা মুখে একটা কালো জাম। এক ফোঁটা, পেটের ভেতরে নিচে।", "dots": 1, "place": "down", "icon": "🫐" },
  "haa": { "glyph": "ح", "name": "হা", "clue": "বড় করে হাঁ করা মুখ। মুখে কিছু নেই, কোনো ফোঁটা নেই।", "dots": 0, "place": "", "icon": "😮" },
  "kha": { "glyph": "خ", "name": "খা", "clue": "হাঁ করা মুখের ওপরে একটা খই উড়ছে। এক ফোঁটা, ওপরে।", "dots": 1, "place": "up", "icon": "🍿" },
  "dal": { "glyph": "د", "name": "দাল", "clue": "দাদুর বাঁকা পিঠ। কোনো ফোঁটা নেই।", "dots": 0, "place": "", "icon": "👴" },
  "dhal": { "glyph": "ذ", "name": "যাল", "clue": "দাদুর মাথায় একটা টুপি। এক ফোঁটা, ওপরে।", "dots": 1, "place": "up", "icon": "🧢" },
  "ra": { "glyph": "ر", "name": "রা", "clue": "রাস্তা ঢালু হয়ে নিচে নেমে গেছে। কোনো ফোঁটা নেই।", "dots": 0, "place": "", "icon": "↘️" },
  "zay": { "glyph": "ز", "name": "যা", "clue": "ঢালের মাথায় একটা বল, এখনই গড়িয়ে যাবে! এক ফোঁটা, ওপরে।", "dots": 1, "place": "up", "icon": "⚽" },
  "sin": { "glyph": "س", "name": "সীন", "clue": "সিঁড়ির মতো তিনটা ছোট দাঁত। কোনো ফোঁটা নেই।", "dots": 0, "place": "", "icon": "🪜" },
  "shin": { "glyph": "ش", "name": "শীন", "clue": "তিন দাঁতের ওপরে তিন ফোঁটা শিশির। তিন ফোঁটা, ওপরে।", "dots": 3, "place": "up", "icon": "💧" },
  "sad": { "glyph": "ص", "name": "ছোয়াদ", "clue": "লম্বা ডিমের মতো একটা ঘর, পাশে বাটি। কোনো ফোঁটা নেই।", "dots": 0, "place": "", "icon": "🥚" },
  "dad": { "glyph": "ض", "name": "দোয়াদ", "clue": "ডিমের মতো ঘরের ওপরে একটা ফোঁটা। এক ফোঁটা, ওপরে।", "dots": 1, "place": "up", "icon": "🐣" },
  "tah": { "glyph": "ط", "name": "ত্বোয়া", "clue": "ঘরের ওপরে লম্বা তালগাছ দাঁড়িয়ে আছে। কোনো ফোঁটা নেই।", "dots": 0, "place": "", "icon": "🌴" },
  "zah": { "glyph": "ظ", "name": "যোয়া", "clue": "তালগাছের পাশে একটা পাকা তাল। এক ফোঁটা, ওপরে।", "dots": 1, "place": "up", "icon": "🥥" },
  "ayn": { "glyph": "ع", "name": "আইন", "clue": "ওপরে ছোট্ট কানের মতো বাঁক, নিচে বড় বাঁক। কোনো ফোঁটা নেই।", "dots": 0, "place": "", "icon": "👂" },
  "ghayn": { "glyph": "غ", "name": "গাইন", "clue": "কানের মাথায় একটা গুবরে পোকা। এক ফোঁটা, ওপরে।", "dots": 1, "place": "up", "icon": "🐞" },
  "fa": { "glyph": "ف", "name": "ফা", "clue": "গোল ফুলের কুঁড়ির ওপরে একটা ফোঁটা। এক ফোঁটা, ওপরে।", "dots": 1, "place": "up", "icon": "🌷" },
  "qaf": { "glyph": "ق", "name": "ক্বাফ", "clue": "গোল মাথার ওপরে দুই ফোঁটা, আর লেজ নেমেছে গভীর নিচে। দুই ফোঁটা, ওপরে।", "dots": 2, "place": "up", "icon": "🪝" },
  "kaf": { "glyph": "ك", "name": "কাফ", "clue": "বড় কাপের ভেতরে ছোট্ট একটা ঢেউ। কোনো ফোঁটা নেই।", "dots": 0, "place": "", "icon": "☕" },
  "lam": { "glyph": "ل", "name": "লাম", "clue": "ছাতার হাতলের মতো লম্বা লাঠি, নিচে বাঁকা। কোনো ফোঁটা নেই।", "dots": 0, "place": "", "icon": "☂️" },
  "mim": { "glyph": "م", "name": "মীম", "clue": "মাথায় গোল মার্বেল, নিচে সোজা লেজ। কোনো ফোঁটা নেই।", "dots": 0, "place": "", "icon": "🔵" },
  "nun": { "glyph": "ن", "name": "নূন", "clue": "গভীর বাটির ওপরে এক দানা নুন। এক ফোঁটা, ওপরে।", "dots": 1, "place": "up", "icon": "🧂" },
  "ha": { "glyph": "ه", "name": "গোল হা", "clue": "ছোট্ট গোল ডিমের মতো, ভেতরে ফাঁকা। কোনো ফোঁটা নেই।", "dots": 0, "place": "", "icon": "⭕" },
  "waw": { "glyph": "و", "name": "ওয়াও", "clue": "গোল মাথা আর বাঁকা লেজ, যেন একটা কমা। কোনো ফোঁটা নেই।", "dots": 0, "place": "", "icon": "🐌" },
  "ya": { "glyph": "ي", "name": "ইয়া", "clue": "হাঁসের মতো বাঁকা, নিচে দুইটা ডিম। দুই ফোঁটা, নিচে।", "dots": 2, "place": "down", "icon": "🦆" }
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
  meet: { label: "অক্ষর দেখো", detail: "ফোঁটা দেখো, নাম শোনো।", icon: "letter" },
  find: { label: "অক্ষর খুঁজে নাও", detail: "নাম শুনে ঠিক অক্ষরটা বেছে নাও।", icon: "◎" },
  name: { label: "নাম বলো", detail: "বড়দের সঙ্গে মুখে নাম বলো।", icon: "◌" }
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
