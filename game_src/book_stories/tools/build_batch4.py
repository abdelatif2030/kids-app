#!/usr/bin/env python3
"""
build_batch4.py — build story.json files for BATCH 4 of the «كتاب الحكايات»
religious-stories expansion, from the APPROVED
docs/RELIGIOUS_VOICES_BATCH_4_v2.csv (Claude approved batch 4 v2 for
recording on 2026-11-28; Instinct records from the v2 CSV only, and the
clips have already landed — run make_timings.py after this builder to
replace the ESTIMATED timings with audio-analyzed ones).

Same contract as build_batch3.py: texts are copied EXACTLY from the CSV
(the source of truth — this script never edits a letter;
" ".join(words) == text is asserted per page).

Story ids follow the v2 CSV exactly (r7_53_wudu, r7_54_prayer,
r7_55_fasting, r8_56_basmala, r8_57_salam, r8_58_honesty, r8_59_parents,
r7_62_adhkar, r7_63_quran, r7_64_sadaqa) — the voice files are recorded
from the CSV, so the data stage follows it; the matching library.json
entries were renamed to the CSV ids (see
docs/RELIGIOUS_BATCH4_DATA_NOTES.md).

Per-page art + ambience and the end-screen fields live in STORIES below
(scene plan: the «ملاحظة بصرية» of each story in
docs/RELIGIOUS_REVIEW_BATCH_4_v2.md). Religious visual rules hold:
NO faces anywhere — Zain/Layan/Baba/Mama from behind (the shared
man()/woman()/child() helpers), the wise owl read by the narrator;
no prophets, companions or angels appear in these stories at all.
Every art id is validated against the player's ART table (parsed from
src/index.html).

Usage:
  python3 build_batch4.py --csv docs/RELIGIOUS_VOICES_BATCH_4_v2.csv \
      --assets ~/workspace/projects/rehlaty-moss/assets/book_stories
"""
import argparse, csv, json, re, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from build_story import estimate_timings  # noqa: E402
from build_batch import art_ids_from_player, AMBIENCES  # noqa: E402

# (art, ambience) per page key; end = (endText, endArt) for the end screen.
STORIES = {
 "r7_53_wudu": {
  "pages": {"title": ("wudu_tap", "calm"), "p01": ("home_interior", "calm"),
            "p02": ("wudu_tap", "calm"), "p03": ("wudu_tap", "calm"),
            "p04": ("wudu_tap", "calm"), "p05": ("home_interior", "calm"),
            "p06": ("wudu_tap", "calm"), "p07": ("owl_tree", "calm"),
            "p08": ("wudu_tap", "calm"), "p09": ("mosque_far", "calm")},
  "end": ("الْوُضُوءُ نَظَافَةٌ وَطَهَارَةٌ، وَبِهِ نَسْتَعِدُّ لِلصَّلَاةِ بِقُلُوبٍ نَضِيفَةٍ", "mosque_far")},
 "r7_54_prayer": {
  "pages": {"title": ("prayer_rug", "calm"), "p01": ("mosque_far", "calm"),
            "p02": ("prayer_rug", "calm"), "p03": ("prayer_rug", "calm"),
            "p04": ("heaven_light", "calm"), "p05": ("prayer_rug", "calm"),
            "p06": ("owl_tree", "calm"), "p07": ("prayer_rug", "calm"),
            "p08": ("heaven_light", "calm")},
  "end": ("الصَّلَاةُ نُورٌ وَرَاحَةٌ، وَهِيَ أَجْمَلُ لِقَاءٍ مَعَ اللَّهِ", "prayer_rug")},
 "r7_55_fasting": {
  "pages": {"title": ("ramadan_crescent", "calm"), "p01": ("ramadan_crescent", "calm"),
            "p02": ("ramadan_crescent", "calm"), "p03": ("home_interior", "calm"),
            "p04": ("heaven_light", "calm"), "p05": ("iftar_table", "calm"),
            "p06": ("owl_tree", "calm"), "p07": ("iftar_table", "calm"),
            "p08": ("iftar_table", "calm")},
  "end": ("رَمَضَانُ شَهْرُ الْخَيْرِ وَالصَّبْرِ وَالْعَطَاءِ، نَصُومُ وَنَشْكُرُ وَنُسَاعِدُ", "iftar_table")},
 "r8_56_basmala": {
  "pages": {"title": ("family_table", "calm"), "p01": ("family_table", "calm"),
            "p02": ("family_table", "calm"), "p03": ("family_table", "calm"),
            "p04": ("owl_tree", "calm"), "p05": ("family_table", "calm"),
            "p06": ("family_table", "calm"), "p07": ("heaven_light", "calm")},
  "end": ("نَقُولُ بِسْمِ اللَّهِ قَبْلَ كُلِّ شَيْءٍ جَمِيلٍ، فَيُبَارِكُ اللَّهُ لَنَا فِيهِ", "family_table")},
 "r8_57_salam": {
  "pages": {"title": ("egypt_street", "calm"), "p01": ("egypt_street", "calm"),
            "p02": ("egypt_street", "calm"), "p03": ("egypt_street", "calm"),
            "p04": ("egypt_street", "calm"), "p05": ("egypt_street", "calm"),
            "p06": ("owl_tree", "calm"), "p07": ("egypt_street", "calm"),
            "p08": ("egypt_street", "calm")},
  "end": ("السَّلَامُ يَنْشُرُ الْمَحَبَّةَ بَيْنَ النَّاسِ، وَيَجْعَلُ الْقُلُوبَ قَرِيبَةً", "egypt_street")},
 "r8_58_honesty": {
  "pages": {"title": ("broken_vase", "calm"), "p01": ("home_interior", "calm"),
            "p02": ("home_interior", "calm"), "p03": ("owl_tree", "calm"),
            "p04": ("broken_vase", "calm"), "p05": ("broken_vase", "calm"),
            "p06": ("broken_vase", "calm"), "p07": ("home_interior", "calm")},
  "end": ("الصِّدْقُ يُنْجِي صَاحِبَهُ دَائِمًا، وَالْكَذِبُ يُوقِعُ فِي الْمَشَاكِلِ", "broken_vase")},
 "r8_59_parents": {
  "pages": {"title": ("market_bags", "calm"), "p01": ("market_bags", "calm"),
            "p02": ("market_bags", "calm"), "p03": ("heaven_light", "calm"),
            "p04": ("home_interior", "calm"), "p05": ("night_house", "calm"),
            "p06": ("owl_tree", "calm"), "p07": ("night_house", "calm"),
            "p08": ("heaven_light", "calm")},
  "end": ("بِرُّ الْوَالِدَيْنِ خَيْرٌ كَبِيرٌ عِنْدَ اللَّهِ، وَالْإِحْسَانُ إِلَيْهِمَا أَجْمَلُ عَمَلٍ", "home_interior")},
 "r7_62_adhkar": {
  "pages": {"title": ("bedroom_night", "calm"), "p01": ("bedroom_night", "calm"),
            "p02": ("bedroom_night", "calm"), "p03": ("bedroom_night", "calm"),
            "p04": ("morning_window", "calm"), "p05": ("heaven_light", "calm"),
            "p06": ("owl_tree", "calm"), "p07": ("morning_window", "calm"),
            "p08": ("morning_window", "calm")},
  "end": ("ذِكْرُ اللَّهِ حِصْنٌ لِلْمُسْلِمِ الصَّغِيرِ، وَنُورٌ فِي قَلْبِهِ", "morning_window")},
 "r7_63_quran": {
  "pages": {"title": ("quran_read", "calm"), "p01": ("quran_read", "calm"),
            "p02": ("quran_read", "calm"), "p03": ("quran_read", "calm"),
            "p04": ("quran_read", "calm"), "p05": ("quran_read", "calm"),
            "p06": ("heaven_light", "calm"), "p07": ("owl_tree", "calm"),
            "p08": ("quran_read", "calm")},
  "end": ("الْقُرْآنُ نُورٌ وَهُدًى، وَأَجْمَلُ هَدِيَّةٍ أَنْ نُعَلِّمَهُ لِغَيْرِنَا", "quran_read")},
 "r7_64_sadaqa": {
  "pages": {"title": ("money_box", "calm"), "p01": ("money_box", "calm"),
            "p02": ("money_box", "calm"), "p03": ("egypt_market", "calm"),
            "p04": ("heaven_light", "calm"), "p05": ("gift_toy", "calm"),
            "p06": ("owl_tree", "calm"), "p07": ("giving_hands", "calm"),
            "p08": ("money_box", "calm")},
  "end": ("الصَّدَقَةُ فَرَحَةٌ لِلْقَلْبِ وَخَيْرٌ كَبِيرٌ عِنْدَ اللَّهِ", "giving_hands")},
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
