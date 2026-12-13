# ছোটদের পাঠশালা

A Bangla-guided learning app for children aged 4, 5 and 6½. The main activity is recognizing Arabic letters in any order. Lessons, pictures and recordings work offline.

## চালু করার নিয়ম

১. পুরো ফোল্ডারটি ডাউনলোড করুন। জিপ ফাইল হলে আগে খুলে নিন।

২. ফোল্ডারের ভেতর থেকে **Start Learning.html** ফাইলটি Chrome বা Edge-এ খুলুন।

৩. খরগোশ, সিংহ বা পেঁচার ছবি বেছে নিন। পাঁচ বছরের শিশুর দৈনিক পাঠের জন্য **সিংহ → কুমন → আজকের খেলা** চাপুন।

## Run offline

1. Use **Code → Download ZIP** on GitHub, then extract the entire folder. You can also clone the repository.
2. Open [Start Learning.html](Start%20Learning.html) in Chrome or Edge. Keep the three age folders and their files together.
3. Select the rabbit for matching, the lion for guided Arabic practice or the owl for similar-letter challenges.

No installation, server or account is needed to play. The five-year-old's daily activity uses small steps inspired by Kumon. It is an independent family learning activity.

## Age 5: remembering look-alike letters

Five-year-olds often mix up ب ت ث ن ي because the letters share one shape and differ only in their dots. The lion's world is built around that problem:

- **অক্ষরের গল্প (letter stories).** Every letter has a short Bangla picture story tied to its name: বা has a baby fish (বাচ্চা মাছ) under the boat, তা has two stars (তারা) above, ছা has three chicks (ছানা), নূন has a grain of salt (নুন) over a bowl, ইয়া is a duck with two eggs below. Each story moves from a picture, to the real letter with coloured dots, to the plain letter.
- **ফোঁটা গোয়েন্দা (dot detective).** The child counts the dots, says whether they sit above or below, then picks the name. A wrong count colours the dots instead of giving the answer. A wrong name plays both stories side by side.
- **Daily game.** New or forgotten letters start with their story. Each day opens with two older letters, so earlier letters are not forgotten. Reviews come back after 1, 1, 2, 4, 7 and 14 days.
- **Mix-ups for parents.** The home and progress pages list the pairs the child confuses most, with a button to practise each pair.

Letter names follow Bangladeshi Noorani Qaida spelling (জীম, ছোয়াদ, ত্বোয়া, যোয়া, গাইন, ক্বাফ, নূন).

## Age 6½: English time

The owl's world is now an English course for a child who knows the alphabet but is weak in vocabulary, spelling and sentences, and who translates from Bangla in his head.

- **Think in English.** Every word is taught with a picture and English audio, never a Bangla translation, so the picture links straight to the English word. Bangla is used only for short "how to play" instructions, and parents can switch it off on the home page.
- **Today's English (10–15 minutes).** Older words come back first. Then four new words from one topic, then: listen and touch the picture, a yes/no question ("Is it a cat?"), spelling with letter tiles, building the sentence ("The cat is on the bed."), and saying it aloud. The child can record his own voice and compare it with the model. A word missed at the first try comes back at the end of the session, and again the next day.
- **Spaced review.** Words return after 1, 1, 2, 4, 7 and 14 days. A word counts as learned when it is right on three separate days.
- **13 topics, 104 words.** Greetings and polite phrases, animals, family, body (action commands such as "Touch your nose"), food, colours, numbers, my things, actions ("I can jump"), feelings, around me, going places (rickshaw, bus, boat), clothes. The examples are everyday Bangladeshi life, with British spelling as in Bangladeshi schools.
- **Stories.** When all the words in a topic have been met, a five-line story opens. It is read aloud line by line with highlighting, then a question checks understanding.
- **Word families.** cat/hat/bat, pen/hen/ten and six more families teach spelling by changing the first letter.
- **For parents.** The plan page explains how to speak English at home without translating. The progress page shows words learned, the words missed most (with their Bangla meaning) and results by task.

The English audio uses the British neural voice Sonia (`en-GB`), and the Bangla instructions use Nabanita (`bn-BD`). To remake them after editing `Age 6.5/english-course.js`, run `python tools/make-english-audio.py --force`.

## Progress and privacy

Scores, notes, preferences and any added voice clips are saved in the local browser. They do not sync through GitHub. The three profiles are separate learning histories on the same device.

Before switching computers, moving the folder or clearing browser data, open **অগ্রগতি → কপি নামান** for each child. Use **কপি ফেরান** under the matching child to restore the exported progress. Keep those JSON files private. Added voice clips are separate from the progress backup.

## Recordings and artwork

- Arabic letter and word recordings are by Mufti Mohammed Ghiyas Mohiuddin from Qamar Apps' [Noorani Qaida (Pakistani Edition)](https://apps.apple.com/pk/app/noorani-qaida-pakistani-edition/id1069753264). The 42 clips in `Age 5/Teacher Voice` were renamed without changing the audio. See the [source notes](Age%205/Teacher%20Voice/উৎস.html), [publisher's license](https://www.qamarapps.com/license) and [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- The Bangla instructions, letter names and letter stories for age 5 use synthetic Bangladesh Bangla voices, Nabanita and Pradeep (`bn-BD`). To remake them after changing a story in `Age 5/arabic-lesson.js`, install `edge-tts` and run `python tools/make-bangla-audio.py --force`. The script sends the text to Microsoft's speech service; the saved MP3 files play offline.
- The pictures in `Age 5/Pictures` are unmodified [Twemoji](https://github.com/jdecked/twemoji) graphics © Twitter, Inc. and other contributors, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
