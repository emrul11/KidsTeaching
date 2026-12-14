"use strict";

// The English course for the six-and-a-half-year-old. Everything after "=" is strict JSON:
// tools/make-english-audio.py reads it to make the clips for every word, sentence, question and story line.
// Spelling is British, as in Bangladeshi schools. "bn" is the Bangla meaning and "bl" the Bangla sentence,
// heard after the English when Bangla help is on. Level 2 starts once every Level 1 word has been met.
// "tag" is a short label for a question card; "@in:🐱:📦" draws a small scene for a place word.
const englishCourse = {
  "units": [
    {"id": "hello", "title": "Hello!", "bn": "কথা বলি", "icon": "👋", "phrases": true, "level": 1,
      "words": [
        {"id": "hello", "en": "Hello!", "pic": "🙋", "bn": "হ্যালো", "line": "Hello! How are you?", "bl": "হ্যালো! তুমি কেমন আছো?"},
        {"id": "fine", "en": "I am fine.", "pic": "😊", "bn": "আমি ভালো আছি", "line": "I am fine, thank you.", "bl": "আমি ভালো আছি, ধন্যবাদ।"},
        {"id": "morning", "en": "Good morning!", "pic": "🌅", "bn": "সুপ্রভাত", "line": "Good morning, teacher!", "bl": "শুভ সকাল, শিক্ষক!"},
        {"id": "thanks", "en": "Thank you!", "pic": "🙏", "bn": "ধন্যবাদ", "line": "Thank you, Mum!", "bl": "ধন্যবাদ, মা!"},
        {"id": "please", "en": "Please.", "pic": "🤲", "bn": "দয়া করে", "line": "Water, please.", "bl": "দয়া করে পানি দাও।"},
        {"id": "sorry", "en": "Sorry!", "pic": "😔", "bn": "দুঃখিত", "line": "I am sorry.", "bl": "আমি দুঃখিত।"},
        {"id": "yesplease", "en": "Yes, please.", "pic": "👍", "bn": "হ্যাঁ, দাও", "line": "Do you want a mango? Yes, please.", "bl": "তুমি কি আম খাবে? হ্যাঁ, দাও।"},
        {"id": "bye", "en": "Goodbye!", "pic": "👋", "bn": "বিদায়", "line": "Goodbye! See you tomorrow.", "bl": "বিদায়! কাল দেখা হবে।"}
      ],
      "story": { "title": "At school", "lines": [
        ["Good morning, teacher!", "🏫", "শুভ সকাল, শিক্ষক!"],
        ["Good morning! How are you?", "🧑‍🏫", "শুভ সকাল! তুমি কেমন আছো?"],
        ["I am fine, thank you.", "😊", "আমি ভালো আছি, ধন্যবাদ।"],
        ["Here is your book.", "📖", "এই নাও তোমার বই।"],
        ["Thank you!", "🙏", "ধন্যবাদ!"]
      ], "q": "Your friend gives you a cake. What do you say?", "bq": "বন্ধু তোমাকে একটা কেক দিল। তুমি কী বলবে?", "options": ["thanks", "sorry", "bye"], "answer": "thanks" } },

    {"id": "animals", "title": "Animals", "bn": "পশুপাখি", "icon": "🐄", "yes": "a-yesit", "no": "a-noit", "level": 1,
      "words": [
        {"id": "cat", "en": "cat", "pic": "🐱", "bn": "বিড়াল", "line": "I have a cat.", "ask": "Is it a cat?", "bl": "আমার একটা বিড়াল আছে।"},
        {"id": "dog", "en": "dog", "pic": "🐶", "bn": "কুকুর", "line": "The dog is big.", "ask": "Is it a dog?", "bl": "কুকুরটা বড়।"},
        {"id": "cow", "en": "cow", "pic": "🐄", "bn": "গরু", "line": "The cow gives milk.", "ask": "Is it a cow?", "bl": "গরু দুধ দেয়।"},
        {"id": "hen", "en": "hen", "pic": "🐔", "bn": "মুরগি", "line": "The hen has an egg.", "ask": "Is it a hen?", "bl": "মুরগির একটা ডিম আছে।"},
        {"id": "duck", "en": "duck", "pic": "🦆", "bn": "হাঁস", "line": "The duck can swim.", "ask": "Is it a duck?", "bl": "হাঁস সাঁতার কাটতে পারে।"},
        {"id": "goat", "en": "goat", "pic": "🐐", "bn": "ছাগল", "line": "The goat eats grass.", "ask": "Is it a goat?", "bl": "ছাগল ঘাস খায়।"},
        {"id": "fish", "en": "fish", "pic": "🐟", "bn": "মাছ", "line": "The fish is in the pond.", "ask": "Is it a fish?", "bl": "মাছটা পুকুরে আছে।"},
        {"id": "bird", "en": "bird", "pic": "🐦", "bn": "পাখি", "line": "The bird can fly.", "ask": "Is it a bird?", "bl": "পাখি উড়তে পারে।"}
      ],
      "story": { "title": "On the farm", "lines": [
        ["This is a farm.", "🏡🌾", "এটা একটা খামার।"],
        ["I see a cow and a goat.", "🐄🐐", "আমি একটা গরু আর একটা ছাগল দেখি।"],
        ["The hen has an egg.", "🐔🥚", "মুরগির একটা ডিম আছে।"],
        ["The duck can swim.", "🦆💧", "হাঁস সাঁতার কাটতে পারে।"],
        ["I like the farm!", "😀", "খামারটা আমার ভালো লাগে!"]
      ], "q": "Who has an egg?", "bq": "কার ডিম আছে?", "options": ["hen", "cow", "duck"], "answer": "hen" } },

    {"id": "family", "title": "My family", "bn": "পরিবার", "icon": "👨‍👩‍👧", "level": 1,
      "words": [
        {"id": "mother", "en": "mother", "pic": "👩", "bn": "মা", "line": "This is my mother.", "bl": "ইনি আমার মা।"},
        {"id": "father", "en": "father", "pic": "👨", "bn": "বাবা", "line": "This is my father.", "bl": "ইনি আমার বাবা।"},
        {"id": "brother", "en": "brother", "pic": "👦", "bn": "ভাই", "line": "My brother is big.", "bl": "আমার ভাই বড়।"},
        {"id": "sister", "en": "sister", "pic": "👧", "bn": "বোন", "line": "My sister is small.", "bl": "আমার বোন ছোট।"},
        {"id": "baby", "en": "baby", "pic": "👶", "bn": "শিশু", "line": "The baby is sleeping.", "bl": "বাবুটা ঘুমাচ্ছে।"},
        {"id": "grandma", "en": "grandma", "pic": "👵", "bn": "দাদি / নানি", "line": "I love my grandma.", "bl": "আমি আমার দাদিকে ভালোবাসি।"},
        {"id": "grandpa", "en": "grandpa", "pic": "👴", "bn": "দাদা / নানা", "line": "My grandpa tells stories.", "bl": "আমার দাদা গল্প বলেন।"},
        {"id": "friend", "en": "friend", "pic": "🧒", "bn": "বন্ধু", "line": "He is my friend.", "bl": "সে আমার বন্ধু।"}
      ],
      "story": { "title": "My family", "lines": [
        ["This is my family.", "👨‍👩‍👧‍👦", "এটা আমার পরিবার।"],
        ["This is my father and my mother.", "👨👩", "ইনি আমার বাবা, আর ইনি আমার মা।"],
        ["My sister is small.", "👧", "আমার বোন ছোট।"],
        ["The baby is sleeping.", "👶😴", "বাবুটা ঘুমাচ্ছে।"],
        ["I love my family!", "❤️", "আমি আমার পরিবারকে ভালোবাসি!"]
      ], "q": "Who is sleeping?", "bq": "কে ঘুমাচ্ছে?", "options": ["baby", "father", "sister"], "answer": "baby" } },

    {"id": "body", "title": "My body", "bn": "শরীর", "icon": "✋", "yes": "a-yesit", "no": "a-noit", "level": 1,
      "words": [
        {"id": "eye", "en": "eye", "pic": "👁️", "bn": "চোখ", "line": "Close your eyes.", "ask": "Is it an eye?", "bl": "চোখ বন্ধ করো।"},
        {"id": "ear", "en": "ear", "pic": "👂", "bn": "কান", "line": "Touch your ear.", "ask": "Is it an ear?", "bl": "কান ছোঁও।"},
        {"id": "nose", "en": "nose", "pic": "👃", "bn": "নাক", "line": "Touch your nose.", "ask": "Is it a nose?", "bl": "নাক ছোঁও।"},
        {"id": "mouth", "en": "mouth", "pic": "👄", "bn": "মুখ", "line": "Open your mouth.", "ask": "Is it a mouth?", "bl": "মুখ খোলো।"},
        {"id": "hand", "en": "hand", "pic": "✋", "bn": "হাত", "line": "Clap your hands.", "ask": "Is it a hand?", "bl": "হাততালি দাও।"},
        {"id": "leg", "en": "leg", "pic": "🦵", "bn": "পা (পুরো পা)", "line": "Shake your leg.", "ask": "Is it a leg?", "bl": "পা নাড়াও।"},
        {"id": "foot", "en": "foot", "pic": "🦶", "bn": "পায়ের পাতা", "line": "Stamp your foot.", "ask": "Is it a foot?", "bl": "পা ঠোকো।"},
        {"id": "tooth", "en": "tooth", "pic": "🦷", "bn": "দাঁত", "line": "Brush your teeth.", "ask": "Is it a tooth?", "bl": "দাঁত ব্রাশ করো।"}
      ],
      "story": { "title": "Wake up!", "lines": [
        ["Wake up! Open your eyes.", "☀️👁️", "ওঠো! চোখ খোলো।"],
        ["Brush your teeth.", "🦷🪥", "দাঁত ব্রাশ করো।"],
        ["Wash your hands.", "✋💧", "হাত ধোও।"],
        ["Touch your nose.", "👃", "নাক ছোঁও।"],
        ["Now clap your hands!", "👏", "এবার হাততালি দাও!"]
      ], "q": "What do you brush?", "bq": "তুমি কী ব্রাশ করো?", "options": ["tooth", "ear", "leg"], "answer": "tooth" } },

    {"id": "food", "title": "Food", "bn": "খাবার", "icon": "🍚", "yes": "a-yesit", "no": "a-noit", "level": 1,
      "words": [
        {"id": "rice", "en": "rice", "pic": "🍚", "bn": "ভাত", "line": "I eat rice.", "ask": "Is it rice?", "bl": "আমি ভাত খাই।"},
        {"id": "egg", "en": "egg", "pic": "🥚", "bn": "ডিম", "line": "I eat an egg.", "ask": "Is it an egg?", "bl": "আমি একটা ডিম খাই।"},
        {"id": "milk", "en": "milk", "pic": "🥛", "bn": "দুধ", "line": "I drink milk.", "ask": "Is it milk?", "bl": "আমি দুধ খাই।"},
        {"id": "water", "en": "water", "pic": "💧", "bn": "পানি", "line": "I drink water.", "ask": "Is it water?", "bl": "আমি পানি খাই।"},
        {"id": "mango", "en": "mango", "pic": "🥭", "bn": "আম", "line": "I like mangoes.", "ask": "Is it a mango?", "bl": "আমি আম ভালোবাসি।"},
        {"id": "banana", "en": "banana", "pic": "🍌", "bn": "কলা", "line": "I eat a banana.", "ask": "Is it a banana?", "bl": "আমি একটা কলা খাই।"},
        {"id": "bread", "en": "bread", "pic": "🍞", "bn": "রুটি", "line": "I eat bread.", "ask": "Is it bread?", "bl": "আমি রুটি খাই।"},
        {"id": "cake", "en": "cake", "pic": "🎂", "bn": "কেক", "line": "The cake is sweet.", "ask": "Is it a cake?", "bl": "কেকটা মিষ্টি।"}
      ],
      "story": { "title": "Lunch time", "lines": [
        ["It is lunch time.", "🕛", "এখন দুপুরের খাবারের সময়।"],
        ["I eat rice and fish.", "🍚🐟", "আমি ভাত আর মাছ খাই।"],
        ["I drink water.", "💧", "আমি পানি খাই।"],
        ["Mum gives me a mango.", "👩🥭", "মা আমাকে একটা আম দেন।"],
        ["Yum! I like mangoes.", "😋", "মজা! আমি আম ভালোবাসি।"]
      ], "q": "What do I drink?", "bq": "আমি কী পান করি?", "options": ["water", "rice", "mango"], "answer": "water" } },

    {"id": "colours", "title": "Colours", "bn": "রং", "icon": "🎨", "yes": "a-yesit", "no": "a-noit", "level": 1,
      "words": [
        {"id": "red", "en": "red", "pic": "#e53935", "bn": "লাল", "line": "The apple is red.", "ask": "Is it red?", "bl": "আপেলটা লাল।"},
        {"id": "blue", "en": "blue", "pic": "#1e88e5", "bn": "নীল", "line": "The sky is blue.", "ask": "Is it blue?", "bl": "আকাশ নীল।"},
        {"id": "green", "en": "green", "pic": "#43a047", "bn": "সবুজ", "line": "The leaf is green.", "ask": "Is it green?", "bl": "পাতাটা সবুজ।"},
        {"id": "yellow", "en": "yellow", "pic": "#fdd835", "bn": "হলুদ", "line": "The banana is yellow.", "ask": "Is it yellow?", "bl": "কলাটা হলুদ।"},
        {"id": "black", "en": "black", "pic": "#212121", "bn": "কালো", "line": "The crow is black.", "ask": "Is it black?", "bl": "কাকটা কালো।"},
        {"id": "white", "en": "white", "pic": "#ffffff", "bn": "সাদা", "line": "The milk is white.", "ask": "Is it white?", "bl": "দুধ সাদা।"},
        {"id": "pink", "en": "pink", "pic": "#f06292", "bn": "গোলাপি", "line": "The flower is pink.", "ask": "Is it pink?", "bl": "ফুলটা গোলাপি।"},
        {"id": "orange", "en": "orange", "pic": "#fb8c00", "bn": "কমলা", "line": "The ball is orange.", "ask": "Is it orange?", "bl": "বলটা কমলা রঙের।"}
      ],
      "story": { "title": "The rainbow", "lines": [
        ["Look! A rainbow!", "🌈", "দেখো! রংধনু!"],
        ["I see red and yellow.", "🔴🟡", "আমি লাল আর হলুদ দেখি।"],
        ["I see green and blue.", "🟢🔵", "আমি সবুজ আর নীল দেখি।"],
        ["The sky is blue.", "🌤️", "আকাশ নীল।"],
        ["The rainbow is pretty.", "🌈😀", "রংধনুটা সুন্দর।"]
      ], "q": "What colour is the sky?", "bq": "আকাশ কোন রঙের?", "options": ["blue", "red", "black"], "answer": "blue" } },

    {"id": "numbers", "title": "Numbers", "bn": "সংখ্যা", "icon": "🔢", "level": 1,
      "words": [
        {"id": "one", "en": "one", "pic": "⭐", "bn": "এক", "line": "I see one star.", "bl": "আমি একটা তারা দেখি।"},
        {"id": "two", "en": "two", "pic": "⭐⭐", "bn": "দুই", "line": "I see two stars.", "bl": "আমি দুইটা তারা দেখি।"},
        {"id": "three", "en": "three", "pic": "⭐⭐⭐", "bn": "তিন", "line": "I see three stars.", "bl": "আমি তিনটা তারা দেখি।"},
        {"id": "four", "en": "four", "pic": "⭐⭐⭐⭐", "bn": "চার", "line": "I see four stars.", "bl": "আমি চারটা তারা দেখি।"},
        {"id": "five", "en": "five", "pic": "⭐⭐⭐⭐⭐", "bn": "পাঁচ", "line": "I have five fingers.", "bl": "আমার পাঁচটা আঙুল আছে।"},
        {"id": "six", "en": "six", "pic": "🥚🥚🥚🥚🥚🥚", "bn": "ছয়", "line": "I see six eggs.", "bl": "আমি ছয়টা ডিম দেখি।"},
        {"id": "seven", "en": "seven", "pic": "🌈", "bn": "সাত", "line": "A rainbow has seven colours.", "bl": "রংধনুতে সাতটা রং আছে।"},
        {"id": "ten", "en": "ten", "pic": "🖐️🖐️", "bn": "দশ", "line": "I have ten fingers.", "bl": "আমার দশটা আঙুল আছে।"}
      ],
      "story": { "title": "At the market", "lines": [
        ["We go to the market.", "🛒", "আমরা বাজারে যাই।"],
        ["Mum buys two mangoes.", "🥭🥭", "মা দুইটা আম কেনেন।"],
        ["Dad buys six eggs.", "🥚🥚🥚🥚🥚🥚", "বাবা ছয়টা ডিম কেনেন।"],
        ["I have one banana.", "🍌", "আমার কাছে একটা কলা।"],
        ["One, two, three. Let's go home!", "🏠", "এক, দুই, তিন। চলো বাড়ি যাই!"]
      ], "q": "How many eggs?", "bq": "কয়টা ডিম?", "options": ["six", "two", "ten"], "answer": "six" } },

    {"id": "things", "title": "My things", "bn": "আমার জিনিস", "icon": "🎒", "yes": "a-yesit", "no": "a-noit", "level": 1,
      "words": [
        {"id": "book", "en": "book", "pic": "📖", "bn": "বই", "line": "I read a book.", "ask": "Is it a book?", "bl": "আমি বই পড়ি।"},
        {"id": "pen", "en": "pen", "pic": "🖊️", "bn": "কলম", "line": "I write with a pen.", "ask": "Is it a pen?", "bl": "আমি কলম দিয়ে লিখি।"},
        {"id": "bag", "en": "bag", "pic": "🎒", "bn": "ব্যাগ", "line": "I have a bag.", "ask": "Is it a bag?", "bl": "আমার একটা ব্যাগ আছে।"},
        {"id": "ball", "en": "ball", "pic": "⚽", "bn": "বল", "line": "I kick the ball.", "ask": "Is it a ball?", "bl": "আমি বলে লাথি দিই।"},
        {"id": "bed", "en": "bed", "pic": "🛏️", "bn": "বিছানা", "line": "I sleep in my bed.", "ask": "Is it a bed?", "bl": "আমি আমার বিছানায় ঘুমাই।"},
        {"id": "chair", "en": "chair", "pic": "🪑", "bn": "চেয়ার", "line": "I sit on the chair.", "ask": "Is it a chair?", "bl": "আমি চেয়ারে বসি।"},
        {"id": "door", "en": "door", "pic": "🚪", "bn": "দরজা", "line": "Open the door.", "ask": "Is it a door?", "bl": "দরজা খোলো।"},
        {"id": "kite", "en": "kite", "pic": "🪁", "bn": "ঘুড়ি", "line": "I fly a kite.", "ask": "Is it a kite?", "bl": "আমি ঘুড়ি ওড়াই।"}
      ],
      "story": { "title": "My school bag", "lines": [
        ["This is my bag.", "🎒", "এটা আমার ব্যাগ।"],
        ["I have a book and a pen.", "📖🖊️", "আমার একটা বই আর একটা কলম আছে।"],
        ["I have a ball too.", "⚽", "আমার একটা বলও আছে।"],
        ["I go to school.", "🏫", "আমি স্কুলে যাই।"],
        ["I sit on my chair.", "🪑", "আমি আমার চেয়ারে বসি।"]
      ], "q": "What do I write with?", "bq": "আমি কী দিয়ে লিখি?", "options": ["pen", "ball", "door"], "answer": "pen" } },

    {"id": "actions", "title": "I can!", "bn": "কাজ", "icon": "🏃", "level": 1,
      "words": [
        {"id": "run", "en": "run", "pic": "🏃", "bn": "দৌড়ানো", "line": "I can run.", "bl": "আমি দৌড়াতে পারি।"},
        {"id": "walk", "en": "walk", "pic": "🚶", "bn": "হাঁটা", "line": "I can walk.", "bl": "আমি হাঁটতে পারি।"},
        {"id": "jump", "en": "jump", "pic": "🦘", "bn": "লাফানো", "line": "I can jump.", "bl": "আমি লাফাতে পারি।"},
        {"id": "swim", "en": "swim", "pic": "🏊", "bn": "সাঁতার কাটা", "line": "I can swim.", "bl": "আমি সাঁতার কাটতে পারি।"},
        {"id": "sing", "en": "sing", "pic": "🎤", "bn": "গান গাওয়া", "line": "I can sing.", "bl": "আমি গান গাইতে পারি।"},
        {"id": "write", "en": "write", "pic": "✍️", "bn": "লেখা", "line": "I can write.", "bl": "আমি লিখতে পারি।"},
        {"id": "sleep", "en": "sleep", "pic": "😴", "bn": "ঘুমানো", "line": "I sleep at night.", "bl": "আমি রাতে ঘুমাই।"},
        {"id": "eat", "en": "eat", "pic": "🍽️", "bn": "খাওয়া", "line": "I eat with my hand.", "bl": "আমি হাত দিয়ে খাই।"}
      ],
      "story": { "title": "Play time", "lines": [
        ["It is play time!", "⚽", "এখন খেলার সময়!"],
        ["I can run fast.", "🏃", "আমি জোরে দৌড়াতে পারি।"],
        ["I can jump high.", "🦘", "আমি উঁচুতে লাফাতে পারি।"],
        ["My friend can swim.", "🏊", "আমার বন্ধু সাঁতার কাটতে পারে।"],
        ["Now I am tired. I sleep.", "😴", "এখন আমি ক্লান্ত। আমি ঘুমাই।"]
      ], "q": "What can my friend do?", "bq": "আমার বন্ধু কী পারে?", "options": ["swim", "write", "sing"], "answer": "swim" } },

    {"id": "feelings", "title": "Feelings", "bn": "অনুভূতি", "icon": "😀", "yes": "a-yeshe", "no": "a-nohe", "level": 1,
      "words": [
        {"id": "happy", "en": "happy", "pic": "😀", "bn": "খুশি", "line": "I am happy.", "ask": "Is he happy?", "bl": "আমি খুশি।"},
        {"id": "sad", "en": "sad", "pic": "😢", "bn": "দুঃখী", "line": "I am sad.", "ask": "Is he sad?", "bl": "আমার মন খারাপ।"},
        {"id": "angry", "en": "angry", "pic": "😠", "bn": "রাগী", "line": "I am angry.", "ask": "Is he angry?", "bl": "আমার রাগ হয়েছে।"},
        {"id": "scared", "en": "scared", "pic": "😨", "bn": "ভয় পাওয়া", "line": "I am scared.", "ask": "Is he scared?", "bl": "আমার ভয় লাগছে।"},
        {"id": "tired", "en": "tired", "pic": "🥱", "bn": "ক্লান্ত", "line": "I am tired.", "ask": "Is he tired?", "bl": "আমি ক্লান্ত।"},
        {"id": "hungry", "en": "hungry", "pic": "🤤", "bn": "ক্ষুধার্ত", "line": "I am hungry.", "ask": "Is he hungry?", "bl": "আমার খিদে পেয়েছে।"},
        {"id": "hot", "en": "hot", "pic": "🥵", "bn": "গরম লাগা", "line": "I am hot.", "ask": "Is he hot?", "bl": "আমার গরম লাগছে।"},
        {"id": "cold", "en": "cold", "pic": "🥶", "bn": "ঠান্ডা লাগা", "line": "I am cold.", "ask": "Is he cold?", "bl": "আমার শীত লাগছে।"}
      ],
      "story": { "title": "Rafi's day", "lines": [
        ["Rafi is hungry.", "🤤", "রাফির খিদে পেয়েছে।"],
        ["He eats rice. Now he is happy.", "🍚😀", "সে ভাত খায়। এখন সে খুশি।"],
        ["It is winter. Rafi is cold.", "🥶", "এখন শীতকাল। রাফির শীত লাগছে।"],
        ["He puts on his coat.", "🧥", "সে কোট পরে।"],
        ["Rafi is tired. He sleeps.", "🥱😴", "রাফি ক্লান্ত। সে ঘুমায়।"]
      ], "q": "Rafi eats rice. Is he happy or sad?", "bq": "রাফি ভাত খায়। সে কি খুশি, না দুঃখী?", "options": ["happy", "sad"], "answer": "happy" } },

    {"id": "nature", "title": "Around me", "bn": "চারপাশ", "icon": "🌳", "yes": "a-yesit", "no": "a-noit", "level": 1,
      "words": [
        {"id": "sun", "en": "sun", "pic": "☀️", "bn": "সূর্য", "line": "The sun is hot.", "ask": "Is it the sun?", "bl": "সূর্য গরম।"},
        {"id": "moon", "en": "moon", "pic": "🌙", "bn": "চাঁদ", "line": "I see the moon at night.", "ask": "Is it the moon?", "bl": "আমি রাতে চাঁদ দেখি।"},
        {"id": "star", "en": "star", "pic": "⭐", "bn": "তারা", "line": "The star is bright.", "ask": "Is it a star?", "bl": "তারাটা উজ্জ্বল।"},
        {"id": "tree", "en": "tree", "pic": "🌳", "bn": "গাছ", "line": "The tree is tall.", "ask": "Is it a tree?", "bl": "গাছটা লম্বা।"},
        {"id": "flower", "en": "flower", "pic": "🌸", "bn": "ফুল", "line": "The flower is pretty.", "ask": "Is it a flower?", "bl": "ফুলটা সুন্দর।"},
        {"id": "rain", "en": "rain", "pic": "🌧️", "bn": "বৃষ্টি", "line": "I like the rain.", "ask": "Is it rain?", "bl": "আমি বৃষ্টি ভালোবাসি।"},
        {"id": "river", "en": "river", "pic": "🏞️", "bn": "নদী", "line": "The river is long.", "ask": "Is it a river?", "bl": "নদীটা লম্বা।"},
        {"id": "boat", "en": "boat", "pic": "🛶", "bn": "নৌকা", "line": "The boat is on the river.", "ask": "Is it a boat?", "bl": "নৌকাটা নদীতে।"}
      ],
      "story": { "title": "A rainy day", "lines": [
        ["Look at the sky.", "☁️", "আকাশের দিকে দেখো।"],
        ["Oh! It is raining.", "🌧️", "ওহ! বৃষ্টি হচ্ছে।"],
        ["The tree is wet.", "🌳💧", "গাছটা ভেজা।"],
        ["Now I see the sun.", "☀️", "এখন আমি সূর্য দেখি।"],
        ["The flowers are happy.", "🌸😀", "ফুলগুলো খুশি।"]
      ], "q": "What do I see after the rain?", "bq": "বৃষ্টির পরে আমি কী দেখি?", "options": ["sun", "moon", "boat"], "answer": "sun" } },

    {"id": "places", "title": "Going places", "bn": "যাতায়াত", "icon": "🚌", "yes": "a-yesit", "no": "a-noit", "level": 1,
      "words": [
        {"id": "bus", "en": "bus", "pic": "🚌", "bn": "বাস", "line": "I go by bus.", "ask": "Is it a bus?", "bl": "আমি বাসে যাই।"},
        {"id": "car", "en": "car", "pic": "🚗", "bn": "গাড়ি", "line": "The car is fast.", "ask": "Is it a car?", "bl": "গাড়িটা খুব জোরে চলে।"},
        {"id": "rickshaw", "en": "rickshaw", "pic": "🛺", "bn": "রিকশা", "line": "We go by rickshaw.", "ask": "Is it a rickshaw?", "bl": "আমরা রিকশায় যাই।"},
        {"id": "train", "en": "train", "pic": "🚆", "bn": "ট্রেন", "line": "The train is long.", "ask": "Is it a train?", "bl": "ট্রেনটা লম্বা।"},
        {"id": "bike", "en": "bike", "pic": "🚲", "bn": "সাইকেল", "line": "I ride my bike.", "ask": "Is it a bike?", "bl": "আমি আমার সাইকেল চালাই।"},
        {"id": "plane", "en": "plane", "pic": "✈️", "bn": "বিমান", "line": "The plane can fly.", "ask": "Is it a plane?", "bl": "বিমান উড়তে পারে।"},
        {"id": "school", "en": "school", "pic": "🏫", "bn": "স্কুল", "line": "I go to school.", "ask": "Is it a school?", "bl": "আমি স্কুলে যাই।"},
        {"id": "house", "en": "house", "pic": "🏠", "bn": "বাড়ি", "line": "This is my house.", "ask": "Is it a house?", "bl": "এটা আমার বাড়ি।"}
      ],
      "story": { "title": "Going to Grandma's", "lines": [
        ["We go to Grandma's house.", "👵🏠", "আমরা দাদির বাড়ি যাই।"],
        ["First we take a rickshaw.", "🛺", "প্রথমে আমরা রিকশা নিই।"],
        ["Then we go by bus.", "🚌", "তারপর আমরা বাসে যাই।"],
        ["Then we go by boat.", "🛶", "তারপর আমরা নৌকায় যাই।"],
        ["Hello, Grandma!", "👵👋", "হ্যালো, দাদি!"]
      ], "q": "What do we take first?", "bq": "আমরা প্রথমে কী নিই?", "options": ["rickshaw", "bus", "plane"], "answer": "rickshaw" } },

    {"id": "clothes", "title": "Clothes", "bn": "জামাকাপড়", "icon": "👕", "yes": "a-yesit", "no": "a-noit", "level": 1,
      "words": [
        {"id": "shirt", "en": "shirt", "pic": "👕", "bn": "শার্ট", "line": "I wear a shirt.", "ask": "Is it a shirt?", "bl": "আমি শার্ট পরি।"},
        {"id": "dress", "en": "dress", "pic": "👗", "bn": "জামা (মেয়েদের)", "line": "She has a pink dress.", "ask": "Is it a dress?", "bl": "ওর একটা গোলাপি জামা আছে।"},
        {"id": "cap", "en": "cap", "pic": "🧢", "bn": "টুপি", "line": "I wear a cap.", "ask": "Is it a cap?", "bl": "আমি টুপি পরি।"},
        {"id": "hat", "en": "hat", "pic": "👒", "bn": "হ্যাট", "line": "She has a big hat.", "ask": "Is it a hat?", "bl": "ওর একটা বড় হ্যাট আছে।"},
        {"id": "coat", "en": "coat", "pic": "🧥", "bn": "কোট", "line": "Wear your coat.", "ask": "Is it a coat?", "bl": "তোমার কোট পরো।"},
        {"id": "shoe", "en": "shoe", "pic": "👟", "bn": "জুতা", "line": "My shoe is black.", "ask": "Is it a shoe?", "bl": "আমার জুতা কালো।"},
        {"id": "watch", "en": "watch", "pic": "⌚", "bn": "ঘড়ি", "line": "My watch is new.", "ask": "Is it a watch?", "bl": "আমার ঘড়িটা নতুন।"},
        {"id": "umbrella", "en": "umbrella", "pic": "☂️", "bn": "ছাতা", "line": "Take your umbrella.", "ask": "Is it an umbrella?", "bl": "তোমার ছাতা নাও।"}
      ],
      "story": { "title": "Get ready", "lines": [
        ["It is time for school.", "🏫", "স্কুলের সময় হয়েছে।"],
        ["I put on my shirt.", "👕", "আমি শার্ট পরি।"],
        ["I put on my shoes.", "👟", "আমি জুতা পরি।"],
        ["It is raining. I take my umbrella.", "☂️", "বৃষ্টি হচ্ছে। আমি ছাতা নিই।"],
        ["Goodbye, Mum!", "👋", "বিদায়, মা!"]
      ], "q": "What do I take in the rain?", "bq": "বৃষ্টিতে আমি কী নিই?", "options": ["umbrella", "cap", "watch"], "answer": "umbrella" } },

    {"id": "aboutme", "level": 2, "title": "About me", "bn": "নিজের কথা", "icon": "🗣️", "phrases": true, "talk": true,
      "words": [
        {"id": "askname", "en": "What is your name?", "pic": "📛", "bn": "তোমার নাম কী?", "line": "My name is Rafi.", "bl": "আমার নাম রাফি।", "tag": "name"},
        {"id": "askage", "en": "How old are you?", "pic": "🎂", "bn": "তোমার বয়স কত?", "line": "I am six years old.", "bl": "আমার বয়স ছয় বছর।", "tag": "age"},
        {"id": "asklive", "en": "Where do you live?", "pic": "🏙️", "bn": "তুমি কোথায় থাকো?", "line": "I live in Dhaka.", "bl": "আমি ঢাকায় থাকি।", "tag": "Dhaka"},
        {"id": "askschool", "en": "Do you go to school?", "pic": "🏫", "bn": "তুমি কি স্কুলে যাও?", "line": "Yes, I go to school.", "bl": "হ্যাঁ, আমি স্কুলে যাই।", "tag": "school"},
        {"id": "askfood", "en": "What is your favourite food?", "pic": "🍛", "bn": "তোমার প্রিয় খাবার কী?", "line": "I like rice and fish.", "bl": "আমি ভাত আর মাছ পছন্দ করি।", "tag": "rice and fish"},
        {"id": "askcolour", "en": "What is your favourite colour?", "pic": "🎨", "bn": "তোমার প্রিয় রং কী?", "line": "My favourite colour is blue.", "bl": "আমার প্রিয় রং নীল।", "tag": "blue"},
        {"id": "askhungry", "en": "Are you hungry?", "pic": "🍽️", "bn": "তোমার কি খিদে পেয়েছে?", "line": "Yes, I am hungry.", "bl": "হ্যাঁ, আমার খিদে পেয়েছে।", "tag": "hungry"},
        {"id": "askplay", "en": "What do you like to do?", "pic": "⚽", "bn": "তুমি কী করতে ভালোবাসো?", "line": "I like to play football.", "bl": "আমি ফুটবল খেলতে ভালোবাসি।", "tag": "football"}
      ],
      "story": { "title": "Hello, I am Rafi", "lines": [
        ["Hello! My name is Rafi.", "👦", "হ্যালো! আমার নাম রাফি।"],
        ["I am six years old.", "🎂", "আমার বয়স ছয় বছর।"],
        ["I live in Dhaka.", "🏙️", "আমি ঢাকায় থাকি।"],
        ["I like rice and fish.", "🍛", "আমি ভাত আর মাছ পছন্দ করি।"],
        ["I like to play football.", "⚽", "আমি ফুটবল খেলতে ভালোবাসি।"]
      ], "q": "What does Rafi like to do?", "bq": "রাফি কী করতে ভালোবাসে?", "options": ["askplay", "askfood", "askschool"], "answer": "askplay" } },

    {"id": "myday", "level": 2, "title": "My day", "bn": "আমার দিন", "icon": "⏰", "phrases": true,
      "words": [
        {"id": "wakeup", "en": "wake up", "pic": "⏰", "bn": "ঘুম থেকে ওঠা", "line": "I wake up at seven.", "bl": "আমি সাতটায় ঘুম থেকে উঠি।"},
        {"id": "brush", "en": "brush my teeth", "pic": "🪥", "bn": "দাঁত ব্রাশ করা", "line": "I brush my teeth.", "bl": "আমি দাঁত ব্রাশ করি।"},
        {"id": "wash", "en": "wash my face", "pic": "🧼", "bn": "মুখ ধোয়া", "line": "I wash my face.", "bl": "আমি মুখ ধুই।"},
        {"id": "breakfast", "en": "eat breakfast", "pic": "🍳", "bn": "নাশতা খাওয়া", "line": "I eat breakfast with Mum.", "bl": "আমি মায়ের সঙ্গে নাশতা খাই।"},
        {"id": "goschool", "en": "go to school", "pic": "🎒", "bn": "স্কুলে যাওয়া", "line": "I go to school by rickshaw.", "bl": "আমি রিকশায় করে স্কুলে যাই।"},
        {"id": "play", "en": "play with friends", "pic": "🛝", "bn": "বন্ধুদের সঙ্গে খেলা", "line": "I play with my friends.", "bl": "আমি বন্ধুদের সঙ্গে খেলি।"},
        {"id": "homework", "en": "do homework", "pic": "📝", "bn": "বাড়ির কাজ করা", "line": "I do my homework.", "bl": "আমি আমার বাড়ির কাজ করি।"},
        {"id": "gotobed", "en": "go to bed", "pic": "🛌", "bn": "ঘুমাতে যাওয়া", "line": "I go to bed at nine.", "bl": "আমি নয়টায় ঘুমাতে যাই।"}
      ],
      "story": { "title": "Rafi's morning", "lines": [
        ["Rafi wakes up at seven.", "⏰", "রাফি সাতটায় ঘুম থেকে ওঠে।"],
        ["He brushes his teeth.", "🪥", "সে দাঁত ব্রাশ করে।"],
        ["He eats breakfast with Mum.", "🍳👩", "সে মায়ের সঙ্গে নাশতা খায়।"],
        ["He goes to school by rickshaw.", "🛺🏫", "সে রিকশায় করে স্কুলে যায়।"],
        ["After school, he plays with his friends.", "🛝", "স্কুলের পরে সে বন্ধুদের সঙ্গে খেলে।"]
      ], "q": "What does Rafi do first?", "bq": "রাফি প্রথমে কী করে?", "options": ["wakeup", "goschool", "gotobed"], "answer": "wakeup" } },

    {"id": "where", "level": 2, "title": "Where is it?", "bn": "কোথায়?", "icon": "📦", "reply": "line", "yes": "a-yesit", "no": "a-noit",
      "words": [
        {"id": "in", "en": "in", "pic": "@in:🐱:📦", "bn": "ভেতরে", "line": "The cat is in the box.", "bl": "বিড়ালটা বাক্সের ভেতরে।", "ask": "Is the cat in the box?"},
        {"id": "on", "en": "on", "pic": "@on:🐱:🛏️", "bn": "ওপরে", "line": "The cat is on the bed.", "bl": "বিড়ালটা বিছানার ওপরে।", "ask": "Is the cat on the bed?"},
        {"id": "under", "en": "under", "pic": "@under:🐱:🪑", "bn": "নিচে", "line": "The cat is under the chair.", "bl": "বিড়ালটা চেয়ারের নিচে।", "ask": "Is the cat under the chair?"},
        {"id": "behind", "en": "behind", "pic": "@behind:🐶:🌳", "bn": "পেছনে", "line": "The dog is behind the tree.", "bl": "কুকুরটা গাছের পেছনে।", "ask": "Is the dog behind the tree?"},
        {"id": "front", "en": "in front of", "pic": "@front:⚽:🚪", "bn": "সামনে", "line": "The ball is in front of the door.", "bl": "বলটা দরজার সামনে।", "ask": "Is the ball in front of the door?"},
        {"id": "next", "en": "next to", "pic": "@next:🐶:🏠", "bn": "পাশে", "line": "The dog is next to the house.", "bl": "কুকুরটা বাড়ির পাশে।", "ask": "Is the dog next to the house?"}
      ],
      "story": { "title": "Where is Mini?", "lines": [
        ["Where is Mini the cat?", "🐱❓", "মিনি বিড়ালটা কোথায়?"],
        ["Is she in the box? No!", "📦", "সে কি বাক্সের ভেতরে? না!"],
        ["Is she under the bed? No!", "🛏️", "সে কি বিছানার নিচে? না!"],
        ["Is she behind the door? No!", "🚪", "সে কি দরজার পেছনে? না!"],
        ["There she is! She is on the tree.", "🌳🐱", "ওই তো! সে গাছের ওপরে।"]
      ], "q": "Where is Mini?", "bq": "মিনি কোথায়?", "options": ["on", "in", "under"], "answer": "on" } },

    {"id": "opposites", "level": 2, "title": "Big and small", "bn": "উল্টো শব্দ", "icon": "🐘",
      "words": [
        {"id": "big", "en": "big", "pic": "🐘", "bn": "বড়", "line": "The elephant is big.", "bl": "হাতিটা বড়।"},
        {"id": "small", "en": "small", "pic": "🐭", "bn": "ছোট", "line": "The mouse is small.", "bl": "ইঁদুরটা ছোট।"},
        {"id": "fast", "en": "fast", "pic": "🐆", "bn": "দ্রুত", "line": "The cheetah is fast.", "bl": "চিতা খুব দ্রুত দৌড়ায়।"},
        {"id": "slow", "en": "slow", "pic": "🐢", "bn": "ধীর", "line": "The turtle is slow.", "bl": "কচ্ছপ ধীরে চলে।"},
        {"id": "tall", "en": "tall", "pic": "🦒", "bn": "লম্বা", "line": "The giraffe is tall.", "bl": "জিরাফটা লম্বা।"},
        {"id": "long", "en": "long", "pic": "🛤️", "bn": "লম্বা", "line": "The road is long.", "bl": "রাস্তাটা অনেক লম্বা।"}
      ],
      "story": { "title": "The race", "lines": [
        ["The cheetah is fast.", "🐆", "চিতা খুব দ্রুত।"],
        ["The turtle is slow.", "🐢", "কচ্ছপ ধীর।"],
        ["The cheetah runs, then it sleeps.", "🐆😴", "চিতা দৌড়ায়, তারপর ঘুমিয়ে পড়ে।"],
        ["The turtle walks and walks.", "🐢🐢", "কচ্ছপ হাঁটতেই থাকে।"],
        ["The turtle wins the race!", "🐢🏆", "কচ্ছপ দৌড়ে জিতে যায়!"]
      ], "q": "Who wins the race?", "bq": "দৌড়ে কে জেতে?", "options": ["slow", "fast", "big"], "answer": "slow" } },

    {"id": "jobs", "level": 2, "title": "People who help", "bn": "পেশা", "icon": "🧑‍🌾", "yes": "a-yeshe", "no": "a-nohe",
      "words": [
        {"id": "doctor", "en": "doctor", "pic": "🧑‍⚕️", "bn": "ডাক্তার", "line": "The doctor helps sick people.", "bl": "ডাক্তার অসুস্থ মানুষকে সাহায্য করেন।", "ask": "Is he a doctor?"},
        {"id": "teacher", "en": "teacher", "pic": "🧑‍🏫", "bn": "শিক্ষক", "line": "The teacher teaches us.", "bl": "শিক্ষক আমাদের পড়ান।", "ask": "Is he a teacher?"},
        {"id": "farmer", "en": "farmer", "pic": "🧑‍🌾", "bn": "কৃষক", "line": "The farmer grows rice.", "bl": "কৃষক ধান চাষ করেন।", "ask": "Is he a farmer?"},
        {"id": "cook", "en": "cook", "pic": "🧑‍🍳", "bn": "রাঁধুনি", "line": "The cook makes food.", "bl": "রাঁধুনি খাবার রান্না করেন।", "ask": "Is he a cook?"},
        {"id": "pilot", "en": "pilot", "pic": "🧑‍✈️", "bn": "পাইলট", "line": "The pilot flies a plane.", "bl": "পাইলট বিমান চালান।", "ask": "Is he a pilot?"},
        {"id": "police", "en": "police officer", "pic": "👮", "bn": "পুলিশ", "line": "The police officer keeps us safe.", "bl": "পুলিশ আমাদের নিরাপদ রাখেন।", "ask": "Is he a police officer?"},
        {"id": "fisherman", "en": "fisherman", "pic": "🎣", "bn": "জেলে", "line": "The fisherman catches fish.", "bl": "জেলে মাছ ধরেন।", "ask": "Is he a fisherman?"},
        {"id": "shopkeeper", "en": "shopkeeper", "pic": "🏪", "bn": "দোকানদার", "line": "The shopkeeper sells things.", "bl": "দোকানদার জিনিস বিক্রি করেন।", "ask": "Is he a shopkeeper?"}
      ],
      "story": { "title": "People who help us", "lines": [
        ["The farmer grows rice.", "🧑‍🌾🌾", "কৃষক ধান চাষ করেন।"],
        ["The fisherman catches fish.", "🎣🐟", "জেলে মাছ ধরেন।"],
        ["The cook makes food.", "🧑‍🍳🍛", "রাঁধুনি খাবার রান্না করেন।"],
        ["The doctor helps sick people.", "🧑‍⚕️", "ডাক্তার অসুস্থ মানুষকে সাহায্য করেন।"],
        ["Thank you, everyone!", "🙏", "সবাইকে ধন্যবাদ!"]
      ], "q": "Who grows rice?", "bq": "কে ধান চাষ করেন?", "options": ["farmer", "cook", "doctor"], "answer": "farmer" } },

    {"id": "weather", "level": 2, "title": "Weather", "bn": "আবহাওয়া ও ঋতু", "icon": "⛅", "reply": "line", "yes": "a-yesit", "no": "a-noit",
      "words": [
        {"id": "sunny", "en": "sunny", "pic": "☀️", "bn": "রোদেলা", "line": "It is sunny today.", "bl": "আজ রোদ উঠেছে।", "ask": "Is it sunny?"},
        {"id": "rainy", "en": "rainy", "pic": "🌧️", "bn": "বৃষ্টির দিন", "line": "It is rainy today.", "bl": "আজ বৃষ্টি হচ্ছে।", "ask": "Is it rainy?"},
        {"id": "cloudy", "en": "cloudy", "pic": "☁️", "bn": "মেঘলা", "line": "It is cloudy today.", "bl": "আজ আকাশ মেঘলা।", "ask": "Is it cloudy?"},
        {"id": "windy", "en": "windy", "pic": "🌬️", "bn": "বাতাস", "line": "It is windy today.", "bl": "আজ খুব বাতাস।", "ask": "Is it windy?"},
        {"id": "stormy", "en": "stormy", "pic": "⛈️", "bn": "ঝড়", "line": "It is stormy today.", "bl": "আজ ঝড় হচ্ছে।", "ask": "Is it stormy?"},
        {"id": "foggy", "en": "foggy", "pic": "🌫️", "bn": "কুয়াশা", "line": "It is foggy today.", "bl": "আজ কুয়াশা পড়েছে।", "ask": "Is it foggy?"},
        {"id": "summer", "en": "summer", "pic": "🌞", "bn": "গ্রীষ্মকাল", "line": "It is hot in summer.", "bl": "গ্রীষ্মকালে গরম লাগে।"},
        {"id": "winter", "en": "winter", "pic": "❄️", "bn": "শীতকাল", "line": "It is cold in winter.", "bl": "শীতকালে ঠান্ডা লাগে।"}
      ],
      "story": { "title": "Seasons in Bangladesh", "lines": [
        ["In summer it is hot and sunny.", "🌞", "গ্রীষ্মকালে গরম আর রোদ।"],
        ["We eat mangoes in summer.", "🥭", "গ্রীষ্মকালে আমরা আম খাই।"],
        ["In the rainy season it rains every day.", "🌧️", "বর্ষাকালে প্রতিদিন বৃষ্টি হয়।"],
        ["In winter it is cold and foggy.", "🌫️", "শীতকালে ঠান্ডা আর কুয়াশা।"],
        ["I like all the seasons!", "😊", "আমি সব ঋতু ভালোবাসি!"]
      ], "q": "When do we eat mangoes?", "bq": "আমরা কখন আম খাই?", "options": ["summer", "winter", "rainy"], "answer": "summer" } },

    {"id": "cooking", "level": 2, "title": "In the kitchen", "bn": "রান্নাঘর", "icon": "🧅", "yes": "a-yesit", "no": "a-noit",
      "words": [
        {"id": "potato", "en": "potato", "pic": "🥔", "bn": "আলু", "line": "We buy potatoes.", "bl": "আমরা আলু কিনি।", "ask": "Is it a potato?"},
        {"id": "onion", "en": "onion", "pic": "🧅", "bn": "পেঁয়াজ", "line": "Onions make me cry.", "bl": "পেঁয়াজে আমার চোখে পানি আসে।", "ask": "Is it an onion?"},
        {"id": "tomato", "en": "tomato", "pic": "🍅", "bn": "টমেটো", "line": "The tomato is red.", "bl": "টমেটোটা লাল।", "ask": "Is it a tomato?"},
        {"id": "carrot", "en": "carrot", "pic": "🥕", "bn": "গাজর", "line": "Rabbits like carrots.", "bl": "খরগোশ গাজর পছন্দ করে।", "ask": "Is it a carrot?"},
        {"id": "chicken", "en": "chicken", "pic": "🍗", "bn": "মুরগির মাংস", "line": "I eat chicken curry.", "bl": "আমি মুরগির তরকারি খাই।", "ask": "Is it chicken?"},
        {"id": "coconut", "en": "coconut", "pic": "🥥", "bn": "নারকেল", "line": "The coconut is hard.", "bl": "নারকেলটা শক্ত।", "ask": "Is it a coconut?"},
        {"id": "lemon", "en": "lemon", "pic": "🍋", "bn": "লেবু", "line": "The lemon is sour.", "bl": "লেবুটা টক।", "ask": "Is it a lemon?"},
        {"id": "tea", "en": "tea", "pic": "🍵", "bn": "চা", "line": "Dad drinks tea.", "bl": "বাবা চা খান।", "ask": "Is it tea?"}
      ],
      "story": { "title": "Cooking with Mum", "lines": [
        ["Mum is cooking.", "👩‍🍳", "মা রান্না করছেন।"],
        ["She cuts onions and tomatoes.", "🧅🍅", "তিনি পেঁয়াজ আর টমেটো কাটেন।"],
        ["She cooks chicken curry.", "🍗🍛", "তিনি মুরগির তরকারি রাঁধেন।"],
        ["Dad makes tea.", "👨🍵", "বাবা চা বানান।"],
        ["Dinner is ready! Yum!", "😋", "রাতের খাবার তৈরি! মজা!"]
      ], "q": "What does Dad make?", "bq": "বাবা কী বানান?", "options": ["tea", "chicken", "onion"], "answer": "tea" } },

    {"id": "wild", "level": 2, "title": "Wild animals", "bn": "বনের প্রাণী", "icon": "🐅", "yes": "a-yesit", "no": "a-noit",
      "words": [
        {"id": "tiger", "en": "tiger", "pic": "🐅", "bn": "বাঘ", "line": "The tiger lives in the Sundarbans.", "bl": "বাঘ সুন্দরবনে থাকে।", "ask": "Is it a tiger?"},
        {"id": "lion", "en": "lion", "pic": "🦁", "bn": "সিংহ", "line": "The lion is strong.", "bl": "সিংহ শক্তিশালী।", "ask": "Is it a lion?"},
        {"id": "elephant", "en": "elephant", "pic": "🐘", "bn": "হাতি", "line": "The elephant has a long nose.", "bl": "হাতির নাক লম্বা।", "ask": "Is it an elephant?"},
        {"id": "monkey", "en": "monkey", "pic": "🐒", "bn": "বানর", "line": "The monkey climbs trees.", "bl": "বানর গাছে চড়ে।", "ask": "Is it a monkey?"},
        {"id": "frog", "en": "frog", "pic": "🐸", "bn": "ব্যাঙ", "line": "The frog can jump.", "bl": "ব্যাঙ লাফাতে পারে।", "ask": "Is it a frog?"},
        {"id": "crocodile", "en": "crocodile", "pic": "🐊", "bn": "কুমির", "line": "The crocodile lives in the river.", "bl": "কুমির নদীতে থাকে।", "ask": "Is it a crocodile?"},
        {"id": "rabbit", "en": "rabbit", "pic": "🐰", "bn": "খরগোশ", "line": "The rabbit has long ears.", "bl": "খরগোশের কান লম্বা।", "ask": "Is it a rabbit?"},
        {"id": "horse", "en": "horse", "pic": "🐴", "bn": "ঘোড়া", "line": "The horse can run fast.", "bl": "ঘোড়া জোরে দৌড়াতে পারে।", "ask": "Is it a horse?"}
      ],
      "story": { "title": "A trip to the Sundarbans", "lines": [
        ["We go to the Sundarbans by boat.", "🛶🌳", "আমরা নৌকায় করে সুন্দরবনে যাই।"],
        ["I see a crocodile in the river.", "🐊", "আমি নদীতে একটা কুমির দেখি।"],
        ["I see monkeys in the trees.", "🐒🌳", "আমি গাছে বানর দেখি।"],
        ["Look! A tiger!", "🐅", "দেখো! একটা বাঘ!"],
        ["The tiger is big and strong.", "💪", "বাঘটা বড় আর শক্তিশালী।"]
      ], "q": "What do we see in the trees?", "bq": "আমরা গাছে কী দেখি?", "options": ["monkey", "tiger", "crocodile"], "answer": "monkey" } }
  ],

  "extras": [
    {"id": "bat", "en": "bat", "pic": "🏏", "bn": "ব্যাট", "line": "I hit the ball with my bat.", "bl": "আমি ব্যাট দিয়ে বলে মারি।"},
    {"id": "rat", "en": "rat", "pic": "🐀", "bn": "ইঁদুর", "line": "The rat is small.", "bl": "ইঁদুরটা ছোট।"},
    {"id": "man", "en": "man", "pic": "👨", "bn": "লোক", "line": "The man is tall.", "bl": "লোকটা লম্বা।"},
    {"id": "van", "en": "van", "pic": "🚐", "bn": "ভ্যান", "line": "The van is white.", "bl": "ভ্যানটা সাদা।"},
    {"id": "pan", "en": "pan", "pic": "🍳", "bn": "কড়াই", "line": "The egg is in the pan.", "bl": "ডিমটা কড়াইয়ে।"},
    {"id": "can", "en": "can", "pic": "🥫", "bn": "টিন", "line": "I have a can.", "bl": "আমার একটা টিন আছে।"},
    {"id": "pin", "en": "pin", "pic": "📌", "bn": "পিন", "line": "The pin is red.", "bl": "পিনটা লাল।"},
    {"id": "bin", "en": "bin", "pic": "🗑️", "bn": "ময়লার ঝুড়ি", "line": "Put it in the bin.", "bl": "এটা ময়লার ঝুড়িতে ফেলো।"},
    {"id": "win", "en": "win", "pic": "🏆", "bn": "জেতা", "line": "We win the game!", "bl": "আমরা খেলায় জিতেছি!"},
    {"id": "pot", "en": "pot", "pic": "🍲", "bn": "হাঁড়ি", "line": "The pot is hot.", "bl": "হাঁড়িটা গরম।"},
    {"id": "dot", "en": "dot", "pic": "⚫", "bn": "ফোঁটা", "line": "I see a black dot.", "bl": "আমি একটা কালো ফোঁটা দেখি।"},
    {"id": "bun", "en": "bun", "pic": "🍞", "bn": "বনরুটি", "line": "I eat a bun.", "bl": "আমি একটা বনরুটি খাই।"},
    {"id": "bug", "en": "bug", "pic": "🐛", "bn": "পোকা", "line": "The bug is green.", "bl": "পোকাটা সবুজ।"},
    {"id": "mug", "en": "mug", "pic": "☕", "bn": "মগ", "line": "Tea is in the mug.", "bl": "মগে চা আছে।"},
    {"id": "hug", "en": "hug", "pic": "🤗", "bn": "জড়িয়ে ধরা", "line": "I hug my mother.", "bl": "আমি মাকে জড়িয়ে ধরি।"}
  ],

  "families": [
    {"id": "at", "words": ["cat", "hat", "bat", "rat"]},
    {"id": "an", "words": ["man", "van", "pan", "can"]},
    {"id": "en", "words": ["hen", "pen", "ten"]},
    {"id": "in", "words": ["pin", "bin", "win"]},
    {"id": "ot", "words": ["hot", "pot", "dot"]},
    {"id": "un", "words": ["sun", "run", "bun"]},
    {"id": "ug", "words": ["bug", "mug", "hug"]},
    {"id": "ed", "words": ["bed", "red"]}
  ],

  "answers": {
    "a-yesit": "Yes, it is.",
    "a-noit": "No, it is not.",
    "a-yeshe": "Yes, he is.",
    "a-nohe": "No, he is not."
  },

  "prompts": {
    "listen": "Listen and touch.",
    "warm": "Do you remember?",
    "meet": "Look, listen and say.",
    "sayafter": "Now you say it.",
    "yesno": "Yes or no?",
    "spell": "Spell the word.",
    "sentence": "Make the sentence.",
    "say": "What is it? Say it in English.",
    "family": "Make a new word.",
    "story": "Let's read a story.",
    "again": "Try again.",
    "good": "Well done!",
    "great": "Great job!",
    "super": "Super!",
    "hello": "Hello! It's English time.",
    "bye": "Goodbye! See you tomorrow.",
    "answer": "Listen and answer."
  },

  "bangla": {
    "welcome": "এখন ইংরেজির সময়। ছবি দেখে ইংরেজিতে ভাববো, ইংরেজিতে বলবো।",
    "listen": "ইংরেজি শব্দটা শোনো, তারপর ঠিক ছবিতে চাপ দাও।",
    "warm": "আগের শব্দগুলো মনে আছে? দেখি তো!",
    "meet": "নতুন শব্দ! ছবিটা দেখো, শোনো, তারপর জোরে জোরে বলো।",
    "yesno": "প্রশ্নটা শোনো। ছবির সঙ্গে মিললে ইয়েস, না মিললে নো চাপো।",
    "spell": "শব্দটা শোনো। অক্ষর সাজিয়ে বানান করো।",
    "sentence": "বাক্যটা শোনো। শব্দগুলো ঠিক ক্রমে সাজাও।",
    "say": "ছবি দেখে ইংরেজিতে বলো। তারপর শুনে মিলিয়ে নাও।",
    "family": "শেষের অংশ একই থাকে। প্রথম অক্ষর বদলালে নতুন শব্দ হয়।",
    "story": "ছোট একটা গল্প শুনি। প্রতিটা লাইন শুনে আঙুল দিয়ে পড়ো।",
    "done": "দারুণ! আজকের ইংরেজি খেলা শেষ।",
    "answer": "প্রশ্নটা শোনো। তারপর ইংরেজিতে উত্তর দাও।"
  }
};
