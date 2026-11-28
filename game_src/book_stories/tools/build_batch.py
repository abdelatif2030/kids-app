#!/usr/bin/env python3
"""
build_batch.py — build story.json files for a whole batch of «كتاب الحكايات»
stories from ONE voice-request CSV that holds several stories (rows grouped
by the story id embedded in each file_name, e.g. r1_01_ant_title.mp3).

Texts are copied EXACTLY from the CSV (the source of truth — this script
never edits a letter; " ".join(words) == text is asserted per page).
Timings are ESTIMATES (same estimator as build_story.py): the stories stay
`pending` in library.json — hidden from the child — until the real clips
arrive and make_timings.py replaces the timings with audio-analyzed ones.

Per-page art + ambience and the end-screen fields live in STORIES below
(scene plans: docs/RELIGIOUS_REVIEW_BATCH_1.md). Every art id is validated
against the player's ART table (parsed from src/index.html).

Usage:
  python3 build_batch.py --csv docs/RELIGIOUS_VOICES_BATCH_1.csv \
      --assets ~/workspace/projects/rehlaty-moss/assets/book_stories
"""
import argparse, csv, json, re, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from build_story import estimate_timings  # noqa: E402

# (art, ambience) per page key; end = (endText, endArt) for the end screen.
STORIES = {
 "r1_01_ant": {
  "pages": {"title": ("ant_valley", "calm"), "p01": ("prophet_back_valley", "calm"),
            "p02": ("ant_valley", "wind"), "p03": ("ant_call", "calm"),
            "p04": ("prophet_back_valley", "calm"), "p05": ("ant_valley", "calm"),
            "p06": ("prophet_back_valley", "calm"), "p07": ("ant_call", "calm"),
            "p08": ("sky", "calm")},
  "end": ("الرَّحْمَةُ بِأَصْغَرِ المَخْلُوقَاتِ تَجْعَلُ قُلُوبَنَا كَبِيرَةً", "sky")},
 "r1_02_hoopoe": {
  "pages": {"title": ("birds_check", "calm"), "p01": ("birds_check", "calm"),
            "p02": ("birds_check", "wind"), "p03": ("hoopoe_return", "calm"),
            "p04": ("hoopoe_return", "calm"), "p05": ("hoopoe_return", "calm"),
            "p06": ("birds_check", "calm"), "p07": ("letter_flight", "wind"),
            "p08": ("letter_flight", "calm")},
  "end": ("قَوْلُ الحَقِّ بِشَجَاعَةٍ يَنْفَعُ كَثِيرًا، مَهْمَا كُنْتَ صَغِيرًا", "sky")},
 "r1_03_yunus": {
  "pages": {"title": ("great_fish", "calm"), "p01": ("ship_sea", "calm"),
            "p02": ("ship_sea", "calm"), "p03": ("sea_gentle_storm", "wind"),
            "p04": ("great_fish", "calm"), "p05": ("great_fish", "calm"),
            "p06": ("great_fish", "calm"), "p07": ("shore_gourd", "calm"),
            "p08": ("shore_gourd", "calm")},
  "end": ("لَا نَيْأَسُ أَبَدًا مِنْ رَحْمَةِ اللَّهِ، فَاللَّهُ يَسْمَعُ دُعَاءَنَا دَائِمًا", "shore_gourd")},
 "r1_29_elephant": {
  "pages": {"title": ("kaaba", "calm"), "p01": ("kaaba", "calm"),
            "p02": ("elephants_distant", "wind"), "p03": ("kaaba", "calm"),
            "p04": ("birds_flock", "calm"), "p05": ("birds_flock", "wind"),
            "p06": ("kaaba", "calm"), "p07": ("kaaba", "calm"),
            "p08": ("kaaba", "calm")},
  "end": ("اللَّهُ يَحْمِي بَيْتَهُ وَيَحْمِي مَنْ يُحِبُّهُمْ", "kaaba")},
 "r4_30_ashab_alkahf": {
  "pages": {"title": ("cave_mouth", "calm"), "p01": ("city_changed", "calm"),
            "p02": ("cave_mouth", "wind"), "p03": ("cave_mouth", "calm"),
            "p04": ("dog", "calm"), "p05": ("cave_sleep", "calm"),
            "p06": ("cave_sleep", "calm"), "p07": ("city_changed", "calm"),
            "p08": ("sky", "calm")},
  "end": ("مَنْ يَثِقْ بِاللَّهِ، يَحْفَظْهُ اللَّهُ دَائِمًا", "sky")},
 "r4_31_luqman": {
  "pages": {"title": ("mustard_seed", "calm"), "p01": ("luqman_teach", "calm"),
            "p02": ("luqman_teach", "calm"), "p03": ("luqman_teach", "calm"),
            "p04": ("mustard_seed", "calm"), "p05": ("mustard_seed", "calm"),
            "p06": ("luqman_teach", "calm"), "p07": ("donkey_calm", "calm"),
            "p08": ("road", "calm")},
  "end": ("وَصَايَا لُقْمَانَ الغَالِيَةُ تَهْدِينَا كُلَّ يَوْمٍ", "sky")},
 "r5_37_three_in_cave": {
  "pages": {"title": ("rain_cave", "calm"), "p01": ("road", "wind"),
            "p02": ("rain_cave", "wind"), "p03": ("cave_rock", "calm"),
            "p04": ("cave_rock", "calm"), "p05": ("milk_cup", "calm"),
            "p06": ("cave_rock", "calm"), "p07": ("cave_rock", "calm"),
            "p08": ("sky", "calm")},
  "end": ("العَمَلُ الصَّالِحُ لِوَجْهِ اللَّهِ يُنْقِذُنَا وَقْتَ الشِّدَّةِ", "sky")},
 "r5_38_thorn": {
  "pages": {"title": ("thorn_branch", "calm"), "p01": ("road", "wind"),
            "p02": ("thorn_branch", "calm"), "p03": ("thorn_branch", "calm"),
            "p04": ("thorn_branch", "calm"), "p05": ("thorn_branch", "calm"),
            "p06": ("sky", "calm"), "p07": ("road", "calm"),
            "p08": ("road", "calm")},
  "end": ("كُلُّ عَمَلِ خَيْرٍ، حَتَّى لَوْ صَغِيرٌ، رَبُّنَا يَرَاهُ وَيُحِبُّهُ", "sky")},
 "r5_39_blind_bald_leper": {
  "pages": {"title": ("valley_camels", "calm"), "p01": ("road", "calm"),
            "p02": ("valley_camels", "calm"), "p03": ("valley_cows", "calm"),
            "p04": ("valley_sheep", "calm"), "p05": ("valley_camels", "calm"),
            "p06": ("valley_camels", "calm"), "p07": ("valley_cows", "calm"),
            "p08": ("giving_hands", "calm"), "p09": ("sky", "calm")},
  "end": ("الشُّكْرُ وَالكَرَمُ يُبْقِيَانِ النِّعْمَةَ", "giving_hands")},
 "r6_42_anas": {
  "pages": {"title": ("madinah_house", "calm"), "p01": ("madinah_house", "calm"),
            "p02": ("madinah_house", "calm"), "p03": ("well", "calm"),
            "p04": ("boy_errand", "calm"), "p05": ("boy_errand", "calm"),
            "p06": ("road", "calm"), "p07": ("madinah_house", "calm"),
            "p08": ("road", "calm")},
  "end": ("الخِدْمَةُ بِحُبٍّ وَاللُّطْفُ مَعَ النَّاسِ أَجْمَلُ مَا نَتَعَلَّمُهُ", "sky")},
}

AMBIENCES = {"wind", "well", "calm"}


def art_ids_from_player(player_src: Path):
    txt = player_src.read_text(encoding="utf-8")
    m = re.search(r"const ART=\{(.*?)\n\};", txt, re.S)
    assert m, "ART table not found in player source"
    return set(re.findall(r"^(\w+)\(\)\{", m.group(1), re.M))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--csv", required=True)
    ap.add_argument("--assets", required=True, help="assets/book_stories folder")
    ap.add_argument("--lang", default="ar")
    args = ap.parse_args()

    here = Path(__file__).resolve()
    known_art = art_ids_from_player(here.parent.parent / "src" / "index.html")

    rows = list(csv.DictReader(open(args.csv, encoding="utf-8-sig")))
    groups = {}
    for r in rows:
        m = re.match(r"(.+)_(title|p\d+)\.mp3$", r["file_name"])
        assert m, f"unparsable file_name {r['file_name']}"
        groups.setdefault(m.group(1), {})[m.group(2)] = r

    for sid, spec in STORIES.items():
        assert sid in groups, f"{sid}: no rows in CSV"
        grows = groups[sid]
        assert "title" in grows, f"{sid}: missing title row"
        page_keys = ["title"] + sorted(k for k in grows if k != "title")
        assert set(page_keys) == set(spec["pages"]), \
            f"{sid}: art map pages {sorted(spec['pages'])} != CSV pages {page_keys}"

        def page_obj(key):
            row = grows[key]
            text = row["text"]
            words = text.split(" ")
            assert " ".join(words) == text, f"{sid}/{key}: text/words mismatch"
            timings, dur = estimate_timings(words)
            art, amb = spec["pages"][key]
            assert art in known_art, f"{sid}/{key}: art id '{art}' not in player ART table"
            assert amb in AMBIENCES, f"{sid}/{key}: bad ambience '{amb}'"
            return {"id": key, "audio": row["file_name"], "art": art,
                    "ambience": amb, "text": text, "durationMs": dur,
                    "timingsSource": "estimated", "words": timings}

        end_text, end_art = spec["end"]
        assert end_art in known_art, f"{sid}: endArt '{end_art}' not in ART table"
        story = {
            "format": "rehlaty-book-story/1",
            "id": sid,
            "title": grows["title"]["text"],
            "lang": args.lang, "dir": "rtl",
            "narrator": grows["title"]["voice"].split(" ")[0],
            "audioDir": args.lang,
            "sourceCsv": Path(args.csv).name,
            "endText": end_text,
            "endArt": end_art,
            "pages": [page_obj(k) for k in page_keys],
        }
        out = Path(args.assets) / sid / "story.json"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(json.dumps(story, ensure_ascii=False, indent=1), encoding="utf-8")
        print(f"wrote {out}: title + {len(page_keys) - 1} pages, "
              f"{sum(len(p['words']) for p in story['pages'])} words, timings=estimated")


if __name__ == "__main__":
    main()
