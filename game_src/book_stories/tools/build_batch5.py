#!/usr/bin/env python3
"""
build_batch5.py — build story.json files for BATCH 5 of the «كتاب الحكايات»
religious-stories expansion, from the APPROVED
docs/RELIGIOUS_VOICES_BATCH_5_v2.csv (Claude approved batch 5 (v2) for
recording on 2026-11-28; Instinct records from the v2 CSV only).

Same contract as build_batch3.py: texts are copied EXACTLY from the CSV
(the source of truth — this script never edits a letter;
" ".join(words) == text is asserted per page) and timings are ESTIMATES
(same estimator as build_story.py). The stories stay `pending` in
library.json — hidden from the child — until the real clips arrive and
make_timings.py replaces the timings with audio-analyzed ones, exactly
like batches 1–4.

Story ids follow the v2 CSV exactly (r3_09_fidaa, r2_10_musa_baby,
r2_17_ayyub, …) — the voice files are recorded from the CSV, so the
data stage follows it; the matching library.json entries were renamed
to the CSV ids (see docs/RELIGIOUS_BATCH5_DATA_NOTES.md).

Per-page art + ambience and the end-screen fields live in STORIES below
(scene plan: the «ملاحظة بصرية» of each story in
docs/RELIGIOUS_REVIEW_BATCH_5_v2.md). This batch reuses existing scenes
from the player's ART table — no new scenes were drawn for it (the
review file schedules dedicated batch-5 scenes — Fidaa mountain/sheep,
the Nile box, Maryam's palm, Yaqub's sunset window — as a parallel
scene stage; see the data notes). Religious visual rules hold: NO faces
of prophets/companions/angels — figures from behind (the shared
man()/woman()/child() helpers), silhouettes, nature and symbols only;
the sacrifice is never shown (dawn + road + light only); the baby in
the box is never drawn, only the Nile and the palace from afar; the
voice that calls Maryam is never drawn; the baby Jesus in the cradle
is never drawn (light only); gentle, nothing frightening. Every art id
is validated against the player's ART table (parsed from
src/index.html).

Usage:
  python3 build_batch5.py --csv docs/RELIGIOUS_VOICES_BATCH_5_v2.csv \
      --assets ~/workspace/projects/rehlaty-moss/assets/book_stories
"""
import argparse, csv, json, re, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from build_story import estimate_timings  # noqa: E402
from build_batch import art_ids_from_player, AMBIENCES  # noqa: E402

# (art, ambience) per page key; end = (endText, endArt) for the end screen.
STORIES = {
 "r3_09_fidaa": {
  "pages": {"title": ("dawn_all", "calm"), "p01": ("dawn_all", "calm"),
            "p02": ("night_house", "calm"), "p03": ("road", "calm"),
            "p04": ("heaven_light", "calm"), "p05": ("distant_dust", "wind"),
            "p06": ("heaven_light", "calm"), "p07": ("sky", "calm"),
            "p08": ("family_table", "calm")},
  "end": ("الطَّاعَةُ لِلَّهِ وَالصَّبْرُ الْجَمِيلُ يَأْتِيَانِ بِالْفَرَجِ، وَاللَّهُ يُحِبُّ الْمُطِيعِينَ الصَّابِرِينَ", "dawn_all")},
 "r2_10_musa_baby": {
  "pages": {"title": ("nile_caravan", "calm"), "p01": ("nile_town", "calm"),
            "p02": ("nile_caravan", "calm"), "p03": ("ship_sea", "calm"),
            "p04": ("egypt_palace", "calm"), "p05": ("palace_door", "calm"),
            "p06": ("egypt_palace", "calm"), "p07": ("family_reunion", "calm"),
            "p08": ("heaven_light", "calm")},
  "end": ("وَعْدُ اللَّهِ حَقٌّ لَا يَتَخَلَّفُ، وَاللَّهُ يَحْفَظُ عِبَادَهُ وَيَرُدُّهُمْ إِلَى أَحِبَّائِهِمْ", "family_reunion")},
 "r2_17_ayyub": {
  "pages": {"title": ("garden_farmer", "calm"), "p01": ("garden_farmer", "calm"),
            "p02": ("green_field", "calm"), "p03": ("madinah_house", "calm"),
            "p04": ("dua_hands", "calm"), "p05": ("zamzam_spring", "well"),
            "p06": ("well_field", "calm"), "p07": ("heaven_light", "calm"),
            "p08": ("sky", "calm")},
  "end": ("الصَّبْرُ الْجَمِيلُ عَلَى الْمَرَضِ وَالشِّدَّةِ لَهُ أَجْرٌ كَبِيرٌ عِنْدَ اللَّهِ، وَبَعْدَ الصَّبْرِ فَرَجٌ جَمِيلٌ", "zamzam_spring")},
 "r2_18_yaqub": {
  "pages": {"title": ("night_house", "calm"), "p01": ("distant_dust", "calm"),
            "p02": ("night_house", "calm"), "p03": ("dua_hands", "calm"),
            "p04": ("heaven_light", "calm"), "p05": ("road", "calm"),
            "p06": ("night_house", "calm"), "p07": ("heaven_light", "calm")},
  "end": ("الصَّبْرُ الْجَمِيلُ هُوَ الصَّبْرُ مِنْ غَيْرِ شَكْوَى، وَمَنْ يَصْبِرْ وَيَدْعُ اللَّهَ لَا يُضِيعُ اللَّهُ أَجْرَهُ أَبَدًا", "heaven_light")},
 "r2_19_maryam": {
  "pages": {"title": ("two_gardens", "calm"), "p01": ("two_gardens", "calm"),
            "p02": ("garden_river", "calm"), "p03": ("well_field", "well"),
            "p04": ("garden_farmer", "calm"), "p05": ("green_field", "calm"),
            "p06": ("road", "calm"), "p07": ("heaven_light", "calm"),
            "p08": ("sky", "calm")},
  "end": ("اللَّهُ يَرْزُقُ عِبَادَهُ مِنْ حَيْثُ لَا يَحْتَسِبُونَ، وَاللَّهُ مَعَ عِبَادِهِ الصَّالِحِينَ دَائِمًا", "two_gardens")},
 "r2_21_zakariya": {
  "pages": {"title": ("mosque_far", "calm"), "p01": ("mosque_far", "calm"),
            "p02": ("prayer_rug", "calm"), "p03": ("dua_hands", "calm"),
            "p04": ("heaven_light", "calm"), "p05": ("quran_read", "calm"),
            "p06": ("doors_learn", "calm"), "p07": ("sky", "calm")},
  "end": ("الدُّعَاءُ الْهَادِئُ يَصِلُ إِلَى اللَّهِ، وَاللَّهُ يَسْمَعُ دُعَاءَ عِبَادِهِ وَيَسْتَجِيبُ بِحِكْمَتِهِ", "mosque_far")},
 "r4_20_maida": {
  "pages": {"title": ("heaven_light", "calm"), "p01": ("heaven_light", "calm"),
            "p02": ("iftar_table", "calm"), "p03": ("heaven_light", "calm"),
            "p04": ("family_table", "calm"), "p05": ("heaven_light", "calm"),
            "p06": ("iftar_table", "calm"), "p07": ("sky", "calm")},
  "end": ("الشُّكْرُ لِلَّهِ يَزِيدُ الْقَلْبَ فَرَحًا، وَالطَّعَامُ نِعْمَةٌ مِنَ اللَّهِ تَسْتَحِقُّ الشُّكْرَ فِي كُلِّ يَوْمٍ", "iftar_table")},
 "r4_25_bilqis": {
  "pages": {"title": ("egypt_palace", "calm"), "p01": ("egypt_palace", "calm"),
            "p02": ("birds_check", "calm"), "p03": ("letter_flight", "wind"),
            "p04": ("palace_door", "calm"), "p05": ("egypt_palace", "calm"),
            "p06": ("egypt_palace", "calm"), "p07": ("heaven_light", "calm"),
            "p08": ("sky", "calm")},
  "end": ("الْحِكْمَةُ وَالتَّوَاضُعُ أَجْمَلُ مِنَ الْمُلْكِ وَالْمَالِ، وَمَنْ يَبْحَثُ عَنِ الْحَقِّ يَجِدْهُ", "egypt_palace")},
 "r8_60_nadhafa": {
  "pages": {"title": ("home_interior", "calm"), "p01": ("home_interior", "calm"),
            "p02": ("morning_window", "calm"), "p03": ("home_interior", "calm"),
            "p04": ("home_interior", "calm"), "p05": ("morning_window", "calm"),
            "p06": ("owl_tree", "calm"), "p07": ("heaven_light", "calm")},
  "end": ("النَّظَافَةُ جُزْءٌ مِنْ إِيمَانِنَا، وَالْمَكَانُ النَّضِيفُ يُفَرِّحُ الْقَلْبَ وَيُرِيحُهُ", "home_interior")},
 "r8_61_sharing": {
  "pages": {"title": ("gift_toy", "calm"), "p01": ("gift_toy", "calm"),
            "p02": ("home_interior", "calm"), "p03": ("morning_window", "calm"),
            "p04": ("home_interior", "calm"), "p05": ("gift_toy", "calm"),
            "p06": ("owl_tree", "calm"), "p07": ("home_interior", "calm"),
            "p08": ("heaven_light", "calm")},
  "end": ("الْمُشَارَكَةُ تَجْعَلُ الْفَرَحَ أَكْبَرَ، وَمَنْ يُحِبُّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ يَكُونُ قَلْبُهُ جَمِيلًا", "gift_toy")},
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
