"""Make the age 5 Bangla voice clips with Bangladesh Bangla neural voices.

Usage:  python tools/make-bangla-audio.py            (only missing or empty clips)
        python tools/make-bangla-audio.py --force    (remake every clip this script owns)

Needs the edge-tts package (pip install edge-tts) and an internet connection while it runs.
The text is sent to Microsoft's speech service. The finished MP3 files work offline.

Clips made here:
  name-<letter>.mp3   the Bangladeshi Bangla name of each Arabic letter, e.g. "বা", "ছোয়াদ"
  <letter>.mp3        the picture story for each letter, read from Age 5/arabic-lesson.js
  dots-*.mp3 and a few prompts for the story pages and the dot detective game
Other clips in Age 5/Bangla were made earlier and are left alone.
"""

import asyncio
import pathlib
import re
import sys

import edge_tts

ROOT = pathlib.Path(__file__).resolve().parent.parent
LETTERS = ROOT / "Age 5" / "arabic-lesson.js"
OUT = ROOT / "Age 5" / "Bangla"
VOICES = {"Nabanita": "bn-BD-NabanitaNeural", "Pradeep": "bn-BD-PradeepNeural"}
RATE = "-12%"  # A little slower for five-year-olds.

PROMPTS = {
    "dots-intro": "চলো ফোঁটা গোয়েন্দা খেলি! আগে ফোঁটা গুনবো, তারপর দেখবো ফোঁটা কোথায়।",
    "dots-count": "অক্ষরটায় কয়টা ফোঁটা? আঙুল দিয়ে গুনে দেখো।",
    "dots-place": "ফোঁটা কোথায়? ওপরে, না নিচে?",
    "dots-name": "তাহলে এটা কোন অক্ষর? নামগুলো শোনো।",
    "dots-try": "আরেকবার দেখো। রঙিন ফোঁটাগুলো আঙুল দিয়ে ছুঁয়ে গোনো।",
    "dots-0": "কোনো ফোঁটা নেই।",
    "dots-1": "এক ফোঁটা।",
    "dots-2": "দুই ফোঁটা।",
    "dots-3": "তিন ফোঁটা।",
    "dots-up": "ওপরে।",
    "dots-down": "নিচে।",
    "story-intro": "এসো, অক্ষরের গল্প শুনি।",
    "story-real": "এবার আসল অক্ষরটা দেখো। রঙিন ফোঁটাগুলোই গল্পের জিনিস।",
    "story-plain": "এখন ছবি ছাড়া। নামটা মনে আছে? শিক্ষকের সঙ্গে বলো।",
    "warm-intro": "আগের অক্ষরগুলো মনে আছে? চলো একবার দেখি।",
    "detective-done": "দারুণ! তুমি একজন পাকা ফোঁটা গোয়েন্দা।",
}


def clip_texts():
    source = LETTERS.read_text(encoding="utf-8")
    rows = re.findall(r'"(\w+)": \{ "glyph": "[^"]+", "name": "([^"]+)", "clue": "([^"]+)"', source)
    if len(rows) != 28:
        sys.exit(f"Expected 28 letters in {LETTERS}, found {len(rows)}")
    texts = dict(PROMPTS)
    for letter, name, clue in rows:
        texts["name-" + letter] = name + "।"
        texts[letter] = clue
    return texts


async def make(limit, voice, clip, text, path):
    # Write to a temporary file so a failed request never leaves an empty clip behind.
    temp = path.with_suffix(".part")
    async with limit:
        for attempt in range(6):
            try:
                await edge_tts.Communicate(text, voice, rate=RATE).save(str(temp))
                if temp.stat().st_size < 1000:
                    raise RuntimeError("clip too short")
                temp.replace(path)
                return clip
            except Exception as error:  # The service throttles bursts; wait and try again.
                temp.unlink(missing_ok=True)
                if attempt == 5:
                    print(f"FAILED {path.parent.name}/{clip}: {error}")
                    return None
                await asyncio.sleep(3 * (attempt + 1))


async def main():
    force = "--force" in sys.argv
    texts = clip_texts()
    limit = asyncio.Semaphore(2)
    jobs = []
    for folder, voice in VOICES.items():
        (OUT / folder).mkdir(parents=True, exist_ok=True)
        for clip, text in texts.items():
            path = OUT / folder / f"{clip}.mp3"
            if force or not path.exists() or path.stat().st_size < 1000:
                jobs.append(make(limit, voice, clip, text, path))
    done = [clip for clip in await asyncio.gather(*jobs) if clip]
    print(f"Made {len(done)} of {len(jobs)} clips.")


if __name__ == "__main__":
    asyncio.run(main())
