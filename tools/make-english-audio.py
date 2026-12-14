"""Make the age 6.5 English clips from Age 6.5/english-course.js.

Usage:  python tools/make-english-audio.py            (only missing or empty clips)
        python tools/make-english-audio.py --force    (remake every clip)

Needs the edge-tts package (pip install edge-tts) and an internet connection while it runs.
The text is sent to Microsoft's speech service. The finished MP3 files work offline.

English clips (British voice, Age 6.5/English):
  e-w-<id>    the word or phrase          e-l-<id>   its sentence
  e-q-<id>    its yes/no question         e-sp-<id>  the word spelled out, then said
  e-s-<unit>-<n>  a story line            e-sq-<unit>  the story question
  e-a-*, e-p-*    answers and instructions
Bangla help (Bangladesh Bangla voice, Age 6.5/Bangla):
  eb-w-<id>   the Bangla meaning          eb-l-<id>  the sentence in Bangla
  eb-s-<unit>-<n>, eb-sq-<unit>  story lines and question in Bangla
  eb-<name>   how-to-play instructions
"""

import asyncio
import json
import pathlib
import re
import sys

import edge_tts

ROOT = pathlib.Path(__file__).resolve().parent.parent
COURSE = ROOT / "Age 6.5" / "english-course.js"
ENGLISH = ("en-GB-SoniaNeural", "-10%", ROOT / "Age 6.5" / "English")
BANGLA = ("bn-BD-NabanitaNeural", "-8%", ROOT / "Age 6.5" / "Bangla")
SPELLABLE = re.compile(r"^[a-z]{2,6}$")


def course():
    source = COURSE.read_text(encoding="utf-8")
    match = re.search(r"const englishCourse = (\{.*\});", source, re.S)
    if not match:
        sys.exit(f"Could not find englishCourse in {COURSE}")
    return json.loads(match.group(1))


def spelled(word):
    return ". ".join(letter.upper() for letter in word) + ". " + word.capitalize() + "."


def spoken(meaning):
    # "দাদি / নানি" and "পা (পুরো পা)" are written for parents; say "দাদি বা নানি" and "পা".
    return re.sub(r"\s*\(.*?\)", "", meaning).replace(" / ", " বা ").strip()


def clip_texts(data):
    english, bangla = {}, {}
    words = [word for unit in data["units"] for word in unit["words"]] + data["extras"]
    for word in words:
        english["e-w-" + word["id"]] = word["en"]
        english["e-l-" + word["id"]] = word["line"]
        bangla["eb-w-" + word["id"]] = spoken(word["bn"])
        bangla["eb-l-" + word["id"]] = word["bl"]
        if word.get("ask"):
            english["e-q-" + word["id"]] = word["ask"]
        if SPELLABLE.match(word["en"]):
            english["e-sp-" + word["id"]] = spelled(word["en"])
    for unit in data["units"]:
        story = unit["story"]
        for index, (line, _, line_bn) in enumerate(story["lines"]):
            english[f"e-s-{unit['id']}-{index}"] = line
            bangla[f"eb-s-{unit['id']}-{index}"] = line_bn
        english["e-sq-" + unit["id"]] = story["q"]
        bangla["eb-sq-" + unit["id"]] = story["bq"]
    for key, text in data["answers"].items():
        english["e-" + key] = text
    for key, text in data["prompts"].items():
        english["e-p-" + key] = text
    for key, text in data["bangla"].items():
        bangla["eb-" + key] = text
    return english, bangla


async def make(limit, voice, rate, clip, text, path):
    # Write to a temporary file so a failed request never leaves an empty clip behind.
    temp = path.with_suffix(".part")
    async with limit:
        for attempt in range(6):
            try:
                await edge_tts.Communicate(text, voice, rate=rate).save(str(temp))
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
    english, bangla = clip_texts(course())
    limit = asyncio.Semaphore(2)
    jobs = []
    for (voice, rate, folder), texts in ((ENGLISH, english), (BANGLA, bangla)):
        folder.mkdir(parents=True, exist_ok=True)
        for clip, text in texts.items():
            path = folder / (clip + ".mp3")
            if force or not path.exists() or path.stat().st_size < 1000:
                jobs.append(make(limit, voice, rate, clip, text, path))
    done = [clip for clip in await asyncio.gather(*jobs) if clip]
    print(f"Made {len(done)} of {len(jobs)} clips ({len(english)} English, {len(bangla)} Bangla in the course).")
    if len(done) != len(jobs):
        sys.exit(1)


if __name__ == "__main__":
    asyncio.run(main())
