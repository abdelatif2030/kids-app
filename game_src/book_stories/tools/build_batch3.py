#!/usr/bin/env python3
"""
build_batch3.py — build story.json files for BATCH 3 of the «كتاب الحكايات»
religious-stories expansion, from the APPROVED
docs/RELIGIOUS_VOICES_BATCH_3_v2.csv (Claude approved batches 2+3 for
recording on 2026-11-28; Instinct records from the v2 CSV only).

Same contract as build_batch2.py: texts are copied EXACTLY from the CSV
(the source of truth — this script never edits a letter;
" ".join(words) == text is asserted per page) and timings are ESTIMATES
(same estimator as build_story.py). The stories stay `pending` in
library.json — hidden from the child — until the real clips arrive and
make_timings.py replaces the timings with audio-analyzed ones, exactly
like batches 1–2.

Story ids follow the v2 CSV exactly (r2_15_yusuf3, r2_16_yusuf4,
r3_06_ibrahim_fire, …) — the voice files are recorded from the CSV, so
the data stage follows it; the matching library.json entries were
renamed to the CSV ids (see docs/RELIGIOUS_BATCH3_DATA_NOTES.md).

Per-page art + ambience and the end-screen fields live in STORIES below
(scene plan: the «ملاحظة بصرية» of each story in
docs/RELIGIOUS_REVIEW_BATCH_3_v2.md). Religious visual rules hold:
NO faces of prophets/companions/angels — figures from behind (the
shared man()/woman() helpers), silhouettes, nature and symbols only;
the angel at Zamzam is never drawn; the fire is distant and turns to
light; gentle, nothing frightening. Every art id is validated against
the player's ART table (parsed from src/index.html).

Usage:
  python3 build_batch3.py --csv docs/RELIGIOUS_VOICES_BATCH_3_v2.csv \
      --assets ~/workspace/projects/rehlaty-moss/assets/book_stories
"""
import argparse, csv, json, re, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from build_story import estimate_timings  # noqa: E402
from build_batch import art_ids_from_player, AMBIENCES  # noqa: E402

# (art, ambience) per page key; end = (endText, endArt) for the end screen.
STORIES = {
 "r2_15_yusuf3": {
  "pages": {"title": ("egypt_palace", "calm"), "p01": ("egypt_palace", "calm"),
            "p02": ("palace_door", "calm"), "p03": ("palace_door", "calm"),
            "p04": ("prison_light", "calm"), "p05": ("prison_dreams", "calm"),
            "p06": ("prison_light", "calm"), "p07": ("dream_cows", "calm"),
            "p08": ("grain_stores", "calm"), "p09": ("grain_stores", "calm")},
  "end": ("الصَّبْرُ وَالْأَمَانَةُ يَرْفَعَانِ صَاحِبَهُمَا، وَاللَّهُ لَا يُضَيِّعُ أَجْرَ الْمُحْسِنِينَ", "grain_stores")},
 "r2_16_yusuf4": {
  "pages": {"title": ("nile_caravan", "calm"), "p01": ("grain_stores", "calm"),
            "p02": ("wheat_sacks", "calm"), "p03": ("green_field", "calm"),
            "p04": ("brothers_meet", "calm"), "p05": ("king_cup", "calm"),
            "p06": ("night_house", "calm"), "p07": ("grain_stores", "calm"),
            "p08": ("brothers_meet", "calm"), "p09": ("family_reunion", "calm")},
  "end": ("الْعَفْوُ عِنْدَ الْمَقْدِرَةِ أَجْمَلُ الْأَخْلَاقِ، وَالصَّبْرُ آخِرُهُ فَرَحٌ كَبِيرٌ", "family_reunion")},
 "r3_06_ibrahim_fire": {
  "pages": {"title": ("idols_temple", "calm"), "p01": ("idols_temple", "calm"),
            "p02": ("ibrahim_call", "calm"), "p03": ("idols_broken", "calm"),
            "p04": ("idols_broken", "calm"), "p05": ("ibrahim_call", "calm"),
            "p06": ("fire_distant", "wind"), "p07": ("fire_cool", "calm"),
            "p08": ("heaven_light", "calm")},
  "end": ("مَنْ كَانَ مَعَ اللَّهِ، فَاللَّهُ مَعَهُ دَائِمًا، يَحْمِيهِ وَيُسْعِدُهُ", "fire_cool")},
 "r3_07_ibrahim_kaaba": {
  "pages": {"title": ("kaaba", "calm"), "p01": ("makkah_valley", "calm"),
            "p02": ("kaaba_build", "calm"), "p03": ("kaaba_build", "calm"),
            "p04": ("kaaba_build", "calm"), "p05": ("dua_hands", "calm"),
            "p06": ("heaven_light", "calm"), "p07": ("kaaba", "calm")},
  "end": ("الْعَمَلُ مَعًا بِحُبٍّ وَالدُّعَاءُ الصَّادِقُ يَبْنِيَانِ أَجْمَلَ الْأَشْيَاءِ", "kaaba")},
 "r3_08_hajar_zamzam": {
  "pages": {"title": ("safa_marwa", "calm"), "p01": ("safa_marwa", "calm"),
            "p02": ("hajar_trust", "calm"), "p03": ("safa_marwa", "wind"),
            "p04": ("safa_marwa", "wind"), "p05": ("zamzam_spring", "calm"),
            "p06": ("zamzam_spring", "calm"), "p07": ("makkah_grows", "calm"),
            "p08": ("safa_marwa", "calm")},
  "end": ("نَثِقُ فِي اللَّهِ وَنَسْعَى بِقُوَّةٍ، فَاللَّهُ لَا يُضَيِّعُ مَنْ يَثِقُ فِيهِ أَبَدًا", "zamzam_spring")},
 "r4_12_musa_shuayb": {
  "pages": {"title": ("madyan_well", "calm"), "p01": ("road", "wind"),
            "p02": ("madyan_well", "calm"), "p03": ("madyan_well", "well"),
            "p04": ("dua_hands", "calm"), "p05": ("madyan_well", "calm"),
            "p06": ("madinah_house", "calm"), "p07": ("madinah_house", "calm"),
            "p08": ("sea_shore", "calm")},
  "end": ("مُسَاعَدَةُ النَّاسِ بِقُوَّةٍ وَأَمَانَةٍ أَجْمَلُ عَمَلٍ يُحِبُّهُ اللَّهُ", "madyan_well")},
 "r4_32_two_gardens": {
  "pages": {"title": ("two_gardens", "calm"), "p01": ("two_gardens", "calm"),
            "p02": ("garden_river", "calm"), "p03": ("two_gardens", "calm"),
            "p04": ("garden_river", "calm"), "p05": ("two_gardens", "calm"),
            "p06": ("gardens_withered", "calm"), "p07": ("gardens_withered", "calm"),
            "p08": ("heaven_light", "calm")},
  "end": ("نَقُولُ: مَا شَاءَ اللَّهُ، وَنَشْكُرُ اللَّهَ دَائِمًا، فَالشُّكْرُ يُبْقِي النِّعْمَةَ وَيَزِيدُهَا", "two_gardens")},
 "r5_40_forgiver": {
  "pages": {"title": ("market_shop", "calm"), "p01": ("market_shop", "calm"),
            "p02": ("market_shop", "calm"), "p03": ("giving_hands", "calm"),
            "p04": ("heaven_light", "calm"), "p05": ("heaven_light", "calm"),
            "p06": ("giving_hands", "calm"), "p07": ("giving_hands", "calm")},
  "end": ("نُسَامِحُ النَّاسَ وَنَكُونُ لُطَفَاءَ وَقْتَ صُعُوبَتِهِمْ، فَاللَّهُ يُحِبُّ الرُّحَمَاءَ", "giving_hands")},
 "r5_50_cloud": {
  "pages": {"title": ("cloud_land", "calm"), "p01": ("cloud_land", "calm"),
            "p02": ("rain_rocks", "calm"), "p03": ("garden_farmer", "calm"),
            "p04": ("garden_farmer", "calm"), "p05": ("giving_hands", "calm"),
            "p06": ("heaven_light", "calm"), "p07": ("rain_rocks", "calm")},
  "end": ("الْكَرَمُ يَجْلِبُ الْخَيْرَ، مِثْلَ مَا الْمَطَرُ يَجْلِبُ الزَّرْعَ الْجَمِيلَ", "garden_farmer")},
 "r6_43_ibn_abbas": {
  "pages": {"title": ("madinah_house", "calm"), "p01": ("madinah_house", "calm"),
            "p02": ("ride_teach", "calm"), "p03": ("heaven_light", "calm"),
            "p04": ("madinah_house", "calm"), "p05": ("doors_learn", "calm"),
            "p06": ("luqman_teach", "calm"), "p07": ("madinah_house", "calm"),
            "p08": ("heaven_light", "calm")},
  "end": ("نُحِبُّ الْعِلْمَ وَنَسْأَلُ كَثِيرًا، وَنَحْفَظُ اللَّهَ فِي قُلُوبِنَا فَيَحْفَظُنَا دَائِمًا", "madinah_house")},
}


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
