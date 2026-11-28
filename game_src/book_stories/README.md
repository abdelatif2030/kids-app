# كتاب الحكايات — Story Book template

An interactive read-along storybook for Rehlaty: a big open book, a narrator
reads aloud, and **each word appears on the page as it is spoken** and glows
while it is being said. When a page ends, a real page-curl turn (with a soft
paper sound) brings the next page. Every page has a small illustration drawn
in code (SVG) with gentle motion.

- Player: `assets/book_stories/index.html` (built from `game_src/book_stories/src/index.html`)
- Pilot story: `assets/book_stories/s01_thirsty_dog/` — «قصة الرجل الطيب والكلب العطشان»
- Fully offline: no CDN, no external fonts, no tracking, no ads, no links.
  The only files loaded are the story's own `story.json`, its narration mp3s,
  and the app's Tajawal fonts (`assets/fonts/`, referenced as `../fonts/`).
- The narrator's voice is the ONLY voice. `speechSynthesis` is never used.
  Music, ambience (wind / well water / birds) and the page-turn sound are all
  synthesized in code with WebAudio — original, no copyrighted material.

## Run it locally

```sh
sh game_src/book_stories/play.sh     # or play.bat on Windows
# open http://127.0.0.1:8123/book_stories/index.html
```

## Add a NEW story (no code changes)

1. Create a folder `assets/book_stories/<story_id>/` with a subfolder per
   language (e.g. `ar/`) holding one mp3 per page.
2. Write the voice-request CSV (columns: `file_name,voice,text,delivery_style`;
   one `*_title.mp3` row + `*_p01.mp3 … *_pNN.mp3` rows) — the text in the CSV
   is the source of truth and is copied **exactly** into the story.
3. Build `story.json`:
   ```sh
   python3 game_src/book_stories/tools/build_story.py \
     --csv docs/<YOUR_VOICE_REQUEST>.csv --story-dir assets/book_stories/<story_id>
   ```
   This writes estimated word timings (good enough to test the motion
   silently). Then compute the REAL timings from the recorded clips:
   ```sh
   python3 game_src/book_stories/tools/make_timings.py \
     --story-dir assets/book_stories/<story_id>
   ```
   The tool anchors words to the narrator's actual pauses (detected with
   ffmpeg silencedetect), writes `timingsSource: "audio-analyzed"` into
   story.json, and prints a validation report (also saved as
   `timings_validation.json`). **Read the flags** — a page marked SUSPICIOUS
   has interpolated timings somewhere and deserves a listen.
4. Per page, set `art` (illustration id) and `ambience` (`wind` | `well` |
   `calm`) in story.json. Pilot art ids: `cover, road, thirst, well, dog,
   thought, shoe, drink, sky`. Batch-1 (religious stories) added: `ant_valley,
   ant_call, prophet_back_valley, birds_check, hoopoe_return, letter_flight,
   ship_sea, sea_gentle_storm, great_fish, shore_gourd, kaaba,
   elephants_distant, birds_flock, cave_mouth, cave_sleep, city_changed,
   mustard_seed, luqman_teach, donkey_calm, rain_cave, cave_rock, milk_cup,
   thorn_branch, valley_camels, valley_cows, valley_sheep, giving_hands,
   madinah_house, boy_errand`. A new scene means adding one SVG function to
   the `ART` table in the player source — that is the only code a truly new
   scene ever needs; reusing an existing scene needs none.
5. Open the player with `?story=<story_id>` (the pilot is the default).

For a whole BATCH of stories in one CSV (the religious-stories batches),
`tools/build_batch.py --csv docs/<BATCH>.csv --assets assets/book_stories`
builds every story.json at once (per-page art/ambience + end fields live in
its `STORIES` table; every text is copied byte-exact from the CSV and every
art id is validated against the player's ART table).

Optional story.json fields for the end screen (data-driven since batch 1):
`endText` (the story's own closing moral line) and `endArt` (an ART id).
The cover screen shows the title page's `art`. When the fields are absent
the player falls back to the pilot's original end text/art, so the pilot
renders exactly as before.

## Narration beats — the illustration follows the words

A page may add `beats`: a list of `{at, art}` where `at` is a word index.
While the narrator reads, the illustration swaps (gentle fade) the moment
the spoken word reaches a beat — so the picture always shows what the
voice is talking about (the army marches in when the army is mentioned,
the ants hurry home when the ant warns them, …). Without `beats` a page
keeps its single `art` scene, exactly as before. `test/test_story.py`
validates beat art ids and ordering. First story using beats:
`r1_01_ant` («سليمان والنملة», batch 1) — including two scenes drawn for
it: `army_march` (Suleiman leading his soldiers, all from behind) and
`ants_home` (the ants streaming into their holes).

## Story videos (`?video=1` + `tools/render_video.mjs`)

The owner reviews stories as videos. Open the player with `&video=1`
for the presentation mode: the book fills the whole frame, controls and
buttons are hidden, and the text grows to fill its half of the screen
(the in-app text was also enlarged: it now scales up to 50px instead of
34px, and up to 36px in portrait). To render a full story video:

```sh
node game_src/book_stories/tools/render_video.mjs <story_id> <out.mp4>
```

The renderer drives the REAL player deterministically: it steps every
page through its audio-analyzed word timings (headless audio clocks do
not run at wall speed, so seeks — not playback — keep words and voice in
sync), captures the book's own page-curl flips, and muxes the story's
original narration mp3s on a timeline built from the same segment table
(cover hold → page → pause+flip → … → end screen). Output: 1280×720 MP4.

## story.json format (`rehlaty-book-story/1`)

```jsonc
{
  "format": "rehlaty-book-story/1",
  "id": "s01_thirsty_dog",
  "title": "<title text — shown on the cover and the title page>",
  "lang": "ar", "dir": "rtl",
  "narrator": "Aoede",
  "audioDir": "ar",              // subfolder holding the mp3s
  "sourceCsv": "BOOK_STORY_PILOT_VOICE_REQUEST.csv",
  "pages": [
    {
      "id": "title",             // first page: id "title", then "p01", "p02", …
      "audio": "s01_title.mp3",
      "art": "cover",            // ART table key
      "ambience": "calm",        // wind | well | calm
      "text": "<the page's full text, exactly as narrated>",
      "durationMs": 4400,        // real clip duration once analysed
      "timingsSource": "audio-analyzed",   // or "estimated"
      "words": [ {"w": "قِصَّةُ", "start": 231, "end": 716}, … ]
      // " ".join(words.w) MUST equal text. start/end are ms from page start.
    }
  ]
}
```

Rules the template keeps for every story:
- Words appear only when spoken (target tolerance ≈ 80 ms) and the current
  word is highlighted; nothing is shown early.
- Pages turn automatically when the narration ends; the child can also go
  next / previous / replay with big buttons.
- Calm end screen — no stars, no scores, no pressure, ever.
- `prefers-reduced-motion` is respected (fade instead of curl, still art).
- Religious-content rule for this series: never draw the Prophet ﷺ, any
  prophet, or any companion. People are drawn from behind, without facial
  features; a page carrying a saying of the Prophet ﷺ shows text with a calm
  nature scene only.

## Files

| Path | What |
|---|---|
| `game_src/book_stories/src/index.html` | player source (HTML+CSS+JS, ART table, WebAudio engine) |
| `game_src/book_stories/build.mjs` | copies the player to `assets/book_stories/` (`--standalone <dir>` bundles fonts+story for a zip) |
| `game_src/book_stories/tools/build_story.py` | CSV → story.json (exact text, estimated timings) |
| `game_src/book_stories/tools/make_timings.py` | real word timings from the mp3s + validation report |
| `game_src/book_stories/tools/render_video.mjs` | renders a whole story as one MP4 (real player, real narration, beat-following art) |
| `game_src/book_stories/play.sh` / `play.bat` | local server for trying the demo |
| `assets/book_stories/index.html` | built player |
| `assets/book_stories/s01_thirsty_dog/story.json` | pilot story data (real timings) |
| `assets/book_stories/s01_thirsty_dog/ar/*.mp3` | narrator clips (owner-provided) |
| `docs/BOOK_STORY_PILOT_REPORT.md` | pilot review report (evidence, gaps, risks) |
