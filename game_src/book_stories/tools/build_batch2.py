#!/usr/bin/env python3
"""
build_batch2.py — build story.json files for BATCH 2 of the «كتاب الحكايات»
religious-stories expansion, from docs/RELIGIOUS_VOICES_BATCH_2.csv.

Same contract as build_batch.py (batch 1): texts are copied EXACTLY from
the CSV (the source of truth — this script never edits a letter;
" ".join(words) == text is asserted per page) and timings are ESTIMATES
(same estimator as build_story.py). The stories stay `pending` in
library.json — hidden from the child — until the real clips arrive
(after Claude's «اعتمدت الدفعة» and Instinct's recording) and
make_timings.py replaces the timings with audio-analyzed ones.

Story ids follow the CSV exactly (r1_04_noah, r1_27_saleh, r2_13_yusuf1,
r2_14_yusuf2, …) — the voice files will be recorded from the CSV, so the
data stage follows it. See docs/RELIGIOUS_BATCH2_DATA_NOTES.md.

Per-page art + ambience and the end-screen fields live in STORIES below
(scene plan: docs/RELIGIOUS_REVIEW_BATCH_2.md «المشاهد البصرية المقترحة»).
Religious visual rules hold: NO faces of prophets/companions/angels —
figures from behind, silhouettes, nature and symbols only; gentle,
nothing frightening. Every art id is validated against the player's ART
table (parsed from src/index.html).

Usage:
  python3 build_batch2.py --csv docs/RELIGIOUS_VOICES_BATCH_2.csv \
      --assets ~/workspace/projects/rehlaty-moss/assets/book_stories
"""
import argparse, csv, json, re, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from build_story import estimate_timings  # noqa: E402
from build_batch import art_ids_from_player, AMBIENCES  # noqa: E402

# (art, ambience) per page key; end = (endText, endArt) for the end screen.
STORIES = {
 "r1_04_noah": {
  "pages": {"title": ("ark_build", "calm"), "p01": ("ark_build", "wind"),
            "p02": ("ark_build", "wind"), "p03": ("ark_build", "calm"),
            "p04": ("ark_build", "calm"), "p05": ("ark_sail", "calm"),
            "p06": ("ark_sail", "calm"), "p07": ("ark_rest", "calm"),
            "p08": ("ark_rest", "calm")},
  "end": ("السَّلَامُ وَالطُّمَأْنِينَةُ لِمَنْ يَثِقُ بِاللَّهِ وَيَصْبِرُ", "ark_rest")},
 "r1_24_dawud": {
  "pages": {"title": ("dawud_valley", "calm"), "p01": ("dawud_valley", "calm"),
            "p02": ("dawud_valley", "calm"), "p03": ("dawud_valley", "calm"),
            "p04": ("iron_hands", "calm"), "p05": ("iron_hands", "calm"),
            "p06": ("dawud_valley", "calm"), "p07": ("dawud_valley", "calm")},
  "end": ("صَوْتُ الشُّكْرِ الْجَمِيلُ يُسْعِدُ الْقَلْبَ وَيُقَرِّبُنَا مِنَ اللَّهِ", "dawud_valley")},
 "r1_27_saleh": {
  "pages": {"title": ("hijr_houses", "calm"), "p01": ("hijr_houses", "calm"),
            "p02": ("hijr_houses", "calm"), "p03": ("camel_well", "well"),
            "p04": ("camel_well", "well"), "p05": ("camel_meadow", "calm"),
            "p06": ("camel_meadow", "calm"), "p07": ("new_earth", "calm"),
            "p08": ("camel_meadow", "calm")},
  "end": ("نَحْنُ نُحِبُّ مَخْلُوقَاتِ اللَّهِ وَنَحْمِيهَا دَائِمًا", "camel_meadow")},
 "r1_41_hummara": {
  "pages": {"title": ("nest_branch", "calm"), "p01": ("nest_branch", "calm"),
            "p02": ("nest_branch", "calm"), "p03": ("nest_branch", "calm"),
            "p04": ("nest_search", "calm"), "p05": ("heaven_light", "calm"),
            "p06": ("nest_branch", "calm"), "p07": ("nest_branch", "calm")},
  "end": ("الرَّحْمَةُ بِالطُّيُورِ وَالْحَيَوَانَاتِ مِنْ أَجْمَلِ الْأَعْمَالِ", "nest_branch")},
 "r2_13_yusuf1": {
  "pages": {"title": ("dream_stars", "calm"), "p01": ("night_house", "calm"),
            "p02": ("dream_stars", "calm"), "p03": ("stars_duo", "calm"),
            "p04": ("stars_duo", "calm"), "p05": ("night_house", "calm"),
            "p06": ("night_house", "calm"), "p07": ("dream_stars", "calm")},
  "end": ("اللَّهُ يَرَى كُلَّ شَيْءٍ، وَيَحْفَظُ مَنْ يُحِبُّهُمْ", "dream_stars")},
 "r2_14_yusuf2": {
  "pages": {"title": ("well_field", "calm"), "p01": ("green_field", "calm"),
            "p02": ("green_field", "calm"), "p03": ("madinah_house", "calm"),
            "p04": ("green_field", "calm"), "p05": ("well_field", "well"),
            "p06": ("night_house", "calm"), "p07": ("madinah_house", "calm"),
            "p08": ("well_field", "calm"), "p09": ("nile_caravan", "calm")},
  "end": ("مَهْمَا حَصَلَ، اللَّهُ مَعَنَا وَيَحْفَظُنَا", "nile_caravan")},
 "r3_22_adam_names": {
  "pages": {"title": ("paradise", "calm"), "p01": ("paradise", "calm"),
            "p02": ("names_light", "calm"), "p03": ("names_light", "calm"),
            "p04": ("heaven_light", "calm"), "p05": ("names_light", "calm"),
            "p06": ("heaven_light", "calm"), "p07": ("paradise", "calm")},
  "end": ("الْعِلْمُ نُورٌ جَمِيلٌ، نَتَعَلَّمُ بِهِ كُلَّ يَوْمٍ شَيْئًا جَدِيدًا", "names_light")},
 "r3_23_adam_tawba": {
  "pages": {"title": ("paradise_tree", "calm"), "p01": ("paradise_tree", "calm"),
            "p02": ("paradise_tree", "calm"), "p03": ("paradise_tree", "calm"),
            "p04": ("paradise_tree", "calm"), "p05": ("dua_hands", "calm"),
            "p06": ("heaven_light", "calm"), "p07": ("new_earth", "calm"),
            "p08": ("new_earth", "calm")},
  "end": ("اللَّهُ يُحِبُّ مَنْ يَعْتَذِرُ وَيَتُوبُ، وَبَابُهُ مَفْتُوحٌ دَائِمًا", "heaven_light")},
 "r3_05_ibrahim_star": {
  "pages": {"title": ("star_boy", "calm"), "p01": ("dawn_all", "calm"),
            "p02": ("star_boy", "calm"), "p03": ("star_boy", "calm"),
            "p04": ("moon_boy", "calm"), "p05": ("sun_boy", "calm"),
            "p06": ("dawn_all", "calm"), "p07": ("dawn_all", "calm"),
            "p08": ("dawn_all", "calm")},
  "end": ("نُفَكِّرُ وَنَنْظُرُ حَوْلَنَا، فَنَعْرِفُ أَنَّ اللَّهَ هُوَ الْخَالِقُ الْعَظِيمُ", "dawn_all")},
 "r4_11_musa_sea": {
  "pages": {"title": ("sea_path", "calm"), "p01": ("nile_town", "calm"),
            "p02": ("night_walk", "calm"), "p03": ("distant_dust", "calm"),
            "p04": ("sea_shore", "calm"), "p05": ("musa_staff", "calm"),
            "p06": ("sea_path", "calm"), "p07": ("sea_path", "calm"),
            "p08": ("sea_path", "calm"), "p09": ("safe_shore", "calm")},
  "end": ("اللَّهُ يَفْتَحُ لَنَا الطَّرِيقَ دَائِمًا، فَلَا نَخَافُ أَبَدًا", "sea_path")},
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
