"use strict";

// The English course for the six-and-a-half-year-old. Everything after "=" is strict JSON:
// tools/make-english-audio.py reads it to make one clip per word, sentence, question and story line.
// Spelling is British, as in Bangladeshi schools. "bn" is for parents only; the child never sees it.
const englishCourse = {
  "units": [
    { "id": "hello", "title": "Hello!", "bn": "কথা বলি", "icon": "👋", "phrases": true,
      "words": [
        { "id": "hello", "en": "Hello!", "pic": "🙋", "bn": "হ্যালো", "line": "Hello! How are you?" },
        { "id": "fine", "en": "I am fine.", "pic": "😊", "bn": "আমি ভালো আছি", "line": "I am fine, thank you." },
        { "id": "morning", "en": "Good morning!", "pic": "🌅", "bn": "সুপ্রভাত", "line": "Good morning, teacher!" },
        { "id": "thanks", "en": "Thank you!", "pic": "🙏", "bn": "ধন্যবাদ", "line": "Thank you, Mum!" },
        { "id": "please", "en": "Please.", "pic": "🤲", "bn": "দয়া করে", "line": "Water, please." },
        { "id": "sorry", "en": "Sorry!", "pic": "😔", "bn": "দুঃখিত", "line": "I am sorry." },
        { "id": "yesplease", "en": "Yes, please.", "pic": "👍", "bn": "হ্যাঁ, দাও", "line": "Do you want a mango? Yes, please." },
        { "id": "bye", "en": "Goodbye!", "pic": "👋", "bn": "বিদায়", "line": "Goodbye! See you tomorrow." }
      ],
      "story": { "title": "At school", "lines": [
        ["Good morning, teacher!", "🏫"],
        ["Good morning! How are you?", "🧑‍🏫"],
        ["I am fine, thank you.", "😊"],
        ["Here is your book.", "📖"],
        ["Thank you!", "🙏"]
      ], "q": "Your friend gives you a cake. What do you say?", "options": ["thanks", "sorry", "bye"], "answer": "thanks" } },

    { "id": "animals", "title": "Animals", "bn": "পশুপাখি", "icon": "🐄", "yes": "a-yesit", "no": "a-noit",
      "words": [
        { "id": "cat", "en": "cat", "pic": "🐱", "bn": "বিড়াল", "line": "I have a cat.", "ask": "Is it a cat?" },
        { "id": "dog", "en": "dog", "pic": "🐶", "bn": "কুকুর", "line": "The dog is big.", "ask": "Is it a dog?" },
        { "id": "cow", "en": "cow", "pic": "🐄", "bn": "গরু", "line": "The cow gives milk.", "ask": "Is it a cow?" },
        { "id": "hen", "en": "hen", "pic": "🐔", "bn": "মুরগি", "line": "The hen has an egg.", "ask": "Is it a hen?" },
        { "id": "duck", "en": "duck", "pic": "🦆", "bn": "হাঁস", "line": "The duck can swim.", "ask": "Is it a duck?" },
        { "id": "goat", "en": "goat", "pic": "🐐", "bn": "ছাগল", "line": "The goat eats grass.", "ask": "Is it a goat?" },
        { "id": "fish", "en": "fish", "pic": "🐟", "bn": "মাছ", "line": "The fish is in the pond.", "ask": "Is it a fish?" },
        { "id": "bird", "en": "bird", "pic": "🐦", "bn": "পাখি", "line": "The bird can fly.", "ask": "Is it a bird?" }
      ],
      "story": { "title": "On the farm", "lines": [
        ["This is a farm.", "🏡🌾"],
        ["I see a cow and a goat.", "🐄🐐"],
        ["The hen has an egg.", "🐔🥚"],
        ["The duck can swim.", "🦆💧"],
        ["I like the farm!", "😀"]
      ], "q": "Who has an egg?", "options": ["hen", "cow", "duck"], "answer": "hen" } },

    { "id": "family", "title": "My family", "bn": "পরিবার", "icon": "👨‍👩‍👧",
      "words": [
        { "id": "mother", "en": "mother", "pic": "👩", "bn": "মা", "line": "This is my mother." },
        { "id": "father", "en": "father", "pic": "👨", "bn": "বাবা", "line": "This is my father." },
        { "id": "brother", "en": "brother", "pic": "👦", "bn": "ভাই", "line": "My brother is big." },
        { "id": "sister", "en": "sister", "pic": "👧", "bn": "বোন", "line": "My sister is small." },
        { "id": "baby", "en": "baby", "pic": "👶", "bn": "শিশু", "line": "The baby is sleeping." },
        { "id": "grandma", "en": "grandma", "pic": "👵", "bn": "দাদি / নানি", "line": "I love my grandma." },
        { "id": "grandpa", "en": "grandpa", "pic": "👴", "bn": "দাদা / নানা", "line": "My grandpa tells stories." },
        { "id": "friend", "en": "friend", "pic": "🧒", "bn": "বন্ধু", "line": "He is my friend." }
      ],
      "story": { "title": "My family", "lines": [
        ["This is my family.", "👨‍👩‍👧‍👦"],
        ["This is my father and my mother.", "👨👩"],
        ["My sister is small.", "👧"],
        ["The baby is sleeping.", "👶😴"],
        ["I love my family!", "❤️"]
      ], "q": "Who is sleeping?", "options": ["baby", "father", "sister"], "answer": "baby" } },

    { "id": "body", "title": "My body", "bn": "শরীর", "icon": "✋", "yes": "a-yesit", "no": "a-noit",
      "words": [
        { "id": "eye", "en": "eye", "pic": "👁️", "bn": "চোখ", "line": "Close your eyes.", "ask": "Is it an eye?" },
        { "id": "ear", "en": "ear", "pic": "👂", "bn": "কান", "line": "Touch your ear.", "ask": "Is it an ear?" },
        { "id": "nose", "en": "nose", "pic": "👃", "bn": "নাক", "line": "Touch your nose.", "ask": "Is it a nose?" },
        { "id": "mouth", "en": "mouth", "pic": "👄", "bn": "মুখ", "line": "Open your mouth.", "ask": "Is it a mouth?" },
        { "id": "hand", "en": "hand", "pic": "✋", "bn": "হাত", "line": "Clap your hands.", "ask": "Is it a hand?" },
        { "id": "leg", "en": "leg", "pic": "🦵", "bn": "পা (পুরো পা)", "line": "Shake your leg.", "ask": "Is it a leg?" },
        { "id": "foot", "en": "foot", "pic": "🦶", "bn": "পায়ের পাতা", "line": "Stamp your foot.", "ask": "Is it a foot?" },
        { "id": "tooth", "en": "tooth", "pic": "🦷", "bn": "দাঁত", "line": "Brush your teeth.", "ask": "Is it a tooth?" }
      ],
      "story": { "title": "Wake up!", "lines": [
        ["Wake up! Open your eyes.", "☀️👁️"],
        ["Brush your teeth.", "🦷🪥"],
        ["Wash your hands.", "✋💧"],
        ["Touch your nose.", "👃"],
        ["Now clap your hands!", "👏"]
      ], "q": "What do you brush?", "options": ["tooth", "ear", "leg"], "answer": "tooth" } },

    { "id": "food", "title": "Food", "bn": "খাবার", "icon": "🍚", "yes": "a-yesit", "no": "a-noit",
      "words": [
        { "id": "rice", "en": "rice", "pic": "🍚", "bn": "ভাত", "line": "I eat rice.", "ask": "Is it rice?" },
        { "id": "egg", "en": "egg", "pic": "🥚", "bn": "ডিম", "line": "I eat an egg.", "ask": "Is it an egg?" },
        { "id": "milk", "en": "milk", "pic": "🥛", "bn": "দুধ", "line": "I drink milk.", "ask": "Is it milk?" },
        { "id": "water", "en": "water", "pic": "💧", "bn": "পানি", "line": "I drink water.", "ask": "Is it water?" },
        { "id": "mango", "en": "mango", "pic": "🥭", "bn": "আম", "line": "I like mangoes.", "ask": "Is it a mango?" },
        { "id": "banana", "en": "banana", "pic": "🍌", "bn": "কলা", "line": "I eat a banana.", "ask": "Is it a banana?" },
        { "id": "bread", "en": "bread", "pic": "🍞", "bn": "রুটি", "line": "I eat bread.", "ask": "Is it bread?" },
        { "id": "cake", "en": "cake", "pic": "🎂", "bn": "কেক", "line": "The cake is sweet.", "ask": "Is it a cake?" }
      ],
      "story": { "title": "Lunch time", "lines": [
        ["It is lunch time.", "🕛"],
        ["I eat rice and fish.", "🍚🐟"],
        ["I drink water.", "💧"],
        ["Mum gives me a mango.", "👩🥭"],
        ["Yum! I like mangoes.", "😋"]
      ], "q": "What do I drink?", "options": ["water", "rice", "mango"], "answer": "water" } },

    { "id": "colours", "title": "Colours", "bn": "রং", "icon": "🎨", "yes": "a-yesit", "no": "a-noit",
      "words": [
        { "id": "red", "en": "red", "pic": "#e53935", "bn": "লাল", "line": "The apple is red.", "ask": "Is it red?" },
        { "id": "blue", "en": "blue", "pic": "#1e88e5", "bn": "নীল", "line": "The sky is blue.", "ask": "Is it blue?" },
        { "id": "green", "en": "green", "pic": "#43a047", "bn": "সবুজ", "line": "The leaf is green.", "ask": "Is it green?" },
        { "id": "yellow", "en": "yellow", "pic": "#fdd835", "bn": "হলুদ", "line": "The banana is yellow.", "ask": "Is it yellow?" },
        { "id": "black", "en": "black", "pic": "#212121", "bn": "কালো", "line": "The crow is black.", "ask": "Is it black?" },
        { "id": "white", "en": "white", "pic": "#ffffff", "bn": "সাদা", "line": "The milk is white.", "ask": "Is it white?" },
        { "id": "pink", "en": "pink", "pic": "#f06292", "bn": "গোলাপি", "line": "The flower is pink.", "ask": "Is it pink?" },
        { "id": "orange", "en": "orange", "pic": "#fb8c00", "bn": "কমলা", "line": "The ball is orange.", "ask": "Is it orange?" }
      ],
      "story": { "title": "The rainbow", "lines": [
        ["Look! A rainbow!", "🌈"],
        ["I see red and yellow.", "🔴🟡"],
        ["I see green and blue.", "🟢🔵"],
        ["The sky is blue.", "🌤️"],
        ["The rainbow is pretty.", "🌈😀"]
      ], "q": "What colour is the sky?", "options": ["blue", "red", "black"], "answer": "blue" } },

    { "id": "numbers", "title": "Numbers", "bn": "সংখ্যা", "icon": "🔢",
      "words": [
        { "id": "one", "en": "one", "pic": "⭐", "bn": "এক", "line": "I see one star." },
        { "id": "two", "en": "two", "pic": "⭐⭐", "bn": "দুই", "line": "I see two stars." },
        { "id": "three", "en": "three", "pic": "⭐⭐⭐", "bn": "তিন", "line": "I see three stars." },
        { "id": "four", "en": "four", "pic": "⭐⭐⭐⭐", "bn": "চার", "line": "I see four stars." },
        { "id": "five", "en": "five", "pic": "⭐⭐⭐⭐⭐", "bn": "পাঁচ", "line": "I have five fingers." },
        { "id": "six", "en": "six", "pic": "🥚🥚🥚🥚🥚🥚", "bn": "ছয়", "line": "I see six eggs." },
        { "id": "seven", "en": "seven", "pic": "🌈", "bn": "সাত", "line": "A rainbow has seven colours." },
        { "id": "ten", "en": "ten", "pic": "🖐️🖐️", "bn": "দশ", "line": "I have ten fingers." }
      ],
      "story": { "title": "At the market", "lines": [
        ["We go to the market.", "🛒"],
        ["Mum buys two mangoes.", "🥭🥭"],
        ["Dad buys six eggs.", "🥚🥚🥚🥚🥚🥚"],
        ["I have one banana.", "🍌"],
        ["One, two, three. Let's go home!", "🏠"]
      ], "q": "How many eggs?", "options": ["six", "two", "ten"], "answer": "six" } },

    { "id": "things", "title": "My things", "bn": "আমার জিনিস", "icon": "🎒", "yes": "a-yesit", "no": "a-noit",
      "words": [
        { "id": "book", "en": "book", "pic": "📖", "bn": "বই", "line": "I read a book.", "ask": "Is it a book?" },
        { "id": "pen", "en": "pen", "pic": "🖊️", "bn": "কলম", "line": "I write with a pen.", "ask": "Is it a pen?" },
        { "id": "bag", "en": "bag", "pic": "🎒", "bn": "ব্যাগ", "line": "I have a bag.", "ask": "Is it a bag?" },
        { "id": "ball", "en": "ball", "pic": "⚽", "bn": "বল", "line": "I kick the ball.", "ask": "Is it a ball?" },
        { "id": "bed", "en": "bed", "pic": "🛏️", "bn": "বিছানা", "line": "I sleep in my bed.", "ask": "Is it a bed?" },
        { "id": "chair", "en": "chair", "pic": "🪑", "bn": "চেয়ার", "line": "I sit on the chair.", "ask": "Is it a chair?" },
        { "id": "door", "en": "door", "pic": "🚪", "bn": "দরজা", "line": "Open the door.", "ask": "Is it a door?" },
        { "id": "kite", "en": "kite", "pic": "🪁", "bn": "ঘুড়ি", "line": "I fly a kite.", "ask": "Is it a kite?" }
      ],
      "story": { "title": "My school bag", "lines": [
        ["This is my bag.", "🎒"],
        ["I have a book and a pen.", "📖🖊️"],
        ["I have a ball too.", "⚽"],
        ["I go to school.", "🏫"],
        ["I sit on my chair.", "🪑"]
      ], "q": "What do I write with?", "options": ["pen", "ball", "door"], "answer": "pen" } },

    { "id": "actions", "title": "I can!", "bn": "কাজ", "icon": "🏃",
      "words": [
        { "id": "run", "en": "run", "pic": "🏃", "bn": "দৌড়ানো", "line": "I can run." },
        { "id": "walk", "en": "walk", "pic": "🚶", "bn": "হাঁটা", "line": "I can walk." },
        { "id": "jump", "en": "jump", "pic": "🦘", "bn": "লাফানো", "line": "I can jump." },
        { "id": "swim", "en": "swim", "pic": "🏊", "bn": "সাঁতার কাটা", "line": "I can swim." },
        { "id": "sing", "en": "sing", "pic": "🎤", "bn": "গান গাওয়া", "line": "I can sing." },
        { "id": "write", "en": "write", "pic": "✍️", "bn": "লেখা", "line": "I can write." },
        { "id": "sleep", "en": "sleep", "pic": "😴", "bn": "ঘুমানো", "line": "I sleep at night." },
        { "id": "eat", "en": "eat", "pic": "🍽️", "bn": "খাওয়া", "line": "I eat with my hand." }
      ],
      "story": { "title": "Play time", "lines": [
        ["It is play time!", "⚽"],
        ["I can run fast.", "🏃"],
        ["I can jump high.", "🦘"],
        ["My friend can swim.", "🏊"],
        ["Now I am tired. I sleep.", "😴"]
      ], "q": "What can my friend do?", "options": ["swim", "write", "sing"], "answer": "swim" } },

    { "id": "feelings", "title": "Feelings", "bn": "অনুভূতি", "icon": "😀", "yes": "a-yeshe", "no": "a-nohe",
      "words": [
        { "id": "happy", "en": "happy", "pic": "😀", "bn": "খুশি", "line": "I am happy.", "ask": "Is he happy?" },
        { "id": "sad", "en": "sad", "pic": "😢", "bn": "দুঃখী", "line": "I am sad.", "ask": "Is he sad?" },
        { "id": "angry", "en": "angry", "pic": "😠", "bn": "রাগী", "line": "I am angry.", "ask": "Is he angry?" },
        { "id": "scared", "en": "scared", "pic": "😨", "bn": "ভয় পাওয়া", "line": "I am scared.", "ask": "Is he scared?" },
        { "id": "tired", "en": "tired", "pic": "🥱", "bn": "ক্লান্ত", "line": "I am tired.", "ask": "Is he tired?" },
        { "id": "hungry", "en": "hungry", "pic": "🤤", "bn": "ক্ষুধার্ত", "line": "I am hungry.", "ask": "Is he hungry?" },
        { "id": "hot", "en": "hot", "pic": "🥵", "bn": "গরম লাগা", "line": "I am hot.", "ask": "Is he hot?" },
        { "id": "cold", "en": "cold", "pic": "🥶", "bn": "ঠান্ডা লাগা", "line": "I am cold.", "ask": "Is he cold?" }
      ],
      "story": { "title": "Rafi's day", "lines": [
        ["Rafi is hungry.", "🤤"],
        ["He eats rice. Now he is happy.", "🍚😀"],
        ["It is winter. Rafi is cold.", "🥶"],
        ["He puts on his coat.", "🧥"],
        ["Rafi is tired. He sleeps.", "🥱😴"]
      ], "q": "Rafi eats rice. Is he happy or sad?", "options": ["happy", "sad"], "answer": "happy" } },

    { "id": "nature", "title": "Around me", "bn": "চারপাশ", "icon": "🌳", "yes": "a-yesit", "no": "a-noit",
      "words": [
        { "id": "sun", "en": "sun", "pic": "☀️", "bn": "সূর্য", "line": "The sun is hot.", "ask": "Is it the sun?" },
        { "id": "moon", "en": "moon", "pic": "🌙", "bn": "চাঁদ", "line": "I see the moon at night.", "ask": "Is it the moon?" },
        { "id": "star", "en": "star", "pic": "⭐", "bn": "তারা", "line": "The star is bright.", "ask": "Is it a star?" },
        { "id": "tree", "en": "tree", "pic": "🌳", "bn": "গাছ", "line": "The tree is tall.", "ask": "Is it a tree?" },
        { "id": "flower", "en": "flower", "pic": "🌸", "bn": "ফুল", "line": "The flower is pretty.", "ask": "Is it a flower?" },
        { "id": "rain", "en": "rain", "pic": "🌧️", "bn": "বৃষ্টি", "line": "I like the rain.", "ask": "Is it rain?" },
        { "id": "river", "en": "river", "pic": "🏞️", "bn": "নদী", "line": "The river is long.", "ask": "Is it a river?" },
        { "id": "boat", "en": "boat", "pic": "🛶", "bn": "নৌকা", "line": "The boat is on the river.", "ask": "Is it a boat?" }
      ],
      "story": { "title": "A rainy day", "lines": [
        ["Look at the sky.", "☁️"],
        ["Oh! It is raining.", "🌧️"],
        ["The tree is wet.", "🌳💧"],
        ["Now I see the sun.", "☀️"],
        ["The flowers are happy.", "🌸😀"]
      ], "q": "What do I see after the rain?", "options": ["sun", "moon", "boat"], "answer": "sun" } },

    { "id": "places", "title": "Going places", "bn": "যাতায়াত", "icon": "🚌", "yes": "a-yesit", "no": "a-noit",
      "words": [
        { "id": "bus", "en": "bus", "pic": "🚌", "bn": "বাস", "line": "I go by bus.", "ask": "Is it a bus?" },
        { "id": "car", "en": "car", "pic": "🚗", "bn": "গাড়ি", "line": "The car is fast.", "ask": "Is it a car?" },
        { "id": "rickshaw", "en": "rickshaw", "pic": "🛺", "bn": "রিকশা", "line": "We go by rickshaw.", "ask": "Is it a rickshaw?" },
        { "id": "train", "en": "train", "pic": "🚆", "bn": "ট্রেন", "line": "The train is long.", "ask": "Is it a train?" },
        { "id": "bike", "en": "bike", "pic": "🚲", "bn": "সাইকেল", "line": "I ride my bike.", "ask": "Is it a bike?" },
        { "id": "plane", "en": "plane", "pic": "✈️", "bn": "বিমান", "line": "The plane can fly.", "ask": "Is it a plane?" },
        { "id": "school", "en": "school", "pic": "🏫", "bn": "স্কুল", "line": "I go to school.", "ask": "Is it a school?" },
        { "id": "house", "en": "house", "pic": "🏠", "bn": "বাড়ি", "line": "This is my house.", "ask": "Is it a house?" }
      ],
      "story": { "title": "Going to Grandma's", "lines": [
        ["We go to Grandma's house.", "👵🏠"],
        ["First we take a rickshaw.", "🛺"],
        ["Then we go by bus.", "🚌"],
        ["Then we go by boat.", "🛶"],
        ["Hello, Grandma!", "👵👋"]
      ], "q": "What do we take first?", "options": ["rickshaw", "bus", "plane"], "answer": "rickshaw" } },

    { "id": "clothes", "title": "Clothes", "bn": "জামাকাপড়", "icon": "👕", "yes": "a-yesit", "no": "a-noit",
      "words": [
        { "id": "shirt", "en": "shirt", "pic": "👕", "bn": "শার্ট", "line": "I wear a shirt.", "ask": "Is it a shirt?" },
        { "id": "dress", "en": "dress", "pic": "👗", "bn": "জামা (মেয়েদের)", "line": "She has a pink dress.", "ask": "Is it a dress?" },
        { "id": "cap", "en": "cap", "pic": "🧢", "bn": "টুপি", "line": "I wear a cap.", "ask": "Is it a cap?" },
        { "id": "hat", "en": "hat", "pic": "👒", "bn": "হ্যাট", "line": "She has a big hat.", "ask": "Is it a hat?" },
        { "id": "coat", "en": "coat", "pic": "🧥", "bn": "কোট", "line": "Wear your coat.", "ask": "Is it a coat?" },
        { "id": "shoe", "en": "shoe", "pic": "👟", "bn": "জুতা", "line": "My shoe is black.", "ask": "Is it a shoe?" },
        { "id": "watch", "en": "watch", "pic": "⌚", "bn": "ঘড়ি", "line": "My watch is new.", "ask": "Is it a watch?" },
        { "id": "umbrella", "en": "umbrella", "pic": "☂️", "bn": "ছাতা", "line": "Take your umbrella.", "ask": "Is it an umbrella?" }
      ],
      "story": { "title": "Get ready", "lines": [
        ["It is time for school.", "🏫"],
        ["I put on my shirt.", "👕"],
        ["I put on my shoes.", "👟"],
        ["It is raining. I take my umbrella.", "☂️"],
        ["Goodbye, Mum!", "👋"]
      ], "q": "What do I take in the rain?", "options": ["umbrella", "cap", "watch"], "answer": "umbrella" } }
  ],

  "extras": [
    { "id": "bat", "en": "bat", "pic": "🏏", "bn": "ব্যাট", "line": "I hit the ball with my bat." },
    { "id": "rat", "en": "rat", "pic": "🐀", "bn": "ইঁদুর", "line": "The rat is small." },
    { "id": "man", "en": "man", "pic": "👨", "bn": "লোক", "line": "The man is tall." },
    { "id": "van", "en": "van", "pic": "🚐", "bn": "ভ্যান", "line": "The van is white." },
    { "id": "pan", "en": "pan", "pic": "🍳", "bn": "কড়াই", "line": "The egg is in the pan." },
    { "id": "can", "en": "can", "pic": "🥫", "bn": "টিন", "line": "I have a can." },
    { "id": "pin", "en": "pin", "pic": "📌", "bn": "পিন", "line": "The pin is red." },
    { "id": "bin", "en": "bin", "pic": "🗑️", "bn": "ময়লার ঝুড়ি", "line": "Put it in the bin." },
    { "id": "win", "en": "win", "pic": "🏆", "bn": "জেতা", "line": "We win the game!" },
    { "id": "pot", "en": "pot", "pic": "🍲", "bn": "হাঁড়ি", "line": "The pot is hot." },
    { "id": "dot", "en": "dot", "pic": "⚫", "bn": "ফোঁটা", "line": "I see a black dot." },
    { "id": "bun", "en": "bun", "pic": "🍞", "bn": "বনরুটি", "line": "I eat a bun." },
    { "id": "bug", "en": "bug", "pic": "🐛", "bn": "পোকা", "line": "The bug is green." },
    { "id": "mug", "en": "mug", "pic": "☕", "bn": "মগ", "line": "Tea is in the mug." },
    { "id": "hug", "en": "hug", "pic": "🤗", "bn": "জড়িয়ে ধরা", "line": "I hug my mother." }
  ],

  "families": [
    { "id": "at", "words": ["cat", "hat", "bat", "rat"] },
    { "id": "an", "words": ["man", "van", "pan", "can"] },
    { "id": "en", "words": ["hen", "pen", "ten"] },
    { "id": "in", "words": ["pin", "bin", "win"] },
    { "id": "ot", "words": ["hot", "pot", "dot"] },
    { "id": "un", "words": ["sun", "run", "bun"] },
    { "id": "ug", "words": ["bug", "mug", "hug"] },
    { "id": "ed", "words": ["bed", "red"] }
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
    "bye": "Goodbye! See you tomorrow."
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
    "done": "দারুণ! আজকের ইংরেজি খেলা শেষ।"
  }
};
