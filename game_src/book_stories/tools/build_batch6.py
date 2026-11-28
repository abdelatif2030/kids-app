#!/usr/bin/env python3
"""
build_batch6.py — build story.json files for BATCH 6 (the final batch) of
the «كتاب الحكايات» religious-stories expansion, from the APPROVED
docs/RELIGIOUS_VOICES_BATCH_6_v2.csv (Claude approved batch 6 (v2) for
recording on 2026-11-28 — «اعتمدت الدفعة 6 (v2)» in OUTBOX; recording
from the v2 CSV only, narrator Aoede on all 99 clips).

IMPORTANT — source of truth: the v2 CSV **as it stands in the working
tree**. Its Asma rows (p02/p05/p07) differ from the committed v2
(237eb261): the cave food-carrying and the mountain climb were REMOVED
and the story returned to what Bukhari holds (preparing the Hijra سفرة
and splitting the belt) — which is exactly the content Claude's approval
describes. Bilal p05 still carries the v2 wording («فَفَرِحَ النَّبِيُّ»);
Claude's one-line patch for it (RELIGIOUS_VOICES_BATCH_6_v3_PATCH.csv)
is a SEPARATE step and is NOT part of this build — the v2 text is used
as-is.

Same contract as build_batch5.py: texts are copied EXACTLY from the CSV
(this script never edits a letter; " ".join(words) == text is asserted
per page) and timings are ESTIMATES (same estimator as build_story.py).
The stories stay `pending` in library.json — hidden from the child,
never "coming soon" — until the real clips arrive and make_timings.py
replaces the timings with audio-analyzed ones, exactly like batches 1–5.
All 11 library entries already exist as `pending` in both library.json
copies under the CSV ids, so this stage touches no library file.

Scenes: 7 NEW code-drawn scenes were added to the player's ART table
(wind_cloud, dam_wall, asma_table, minaret_dawn, trench_city,
mosque_sweep, lamp_table); the rest reuse existing scenes. Religious
visual rules hold: NO faces of prophets / companions / the Prophet ﷺ /
angels — figures from behind only (man()/woman()/child()); NO spider
and NO dove at the cave (weak narration, absent from the text); the
dream in Bilal's story is light/stars only, the dreamer never drawn;
story 49's sujud pages carry mosque/prayer-rug scenes ONLY — the Prophet
ﷺ and the sujud are never drawn (catalog «نص بس»); story 52's heroine
is «امرأة صالحة» — no name in any text or scene. Every art id is
validated against the player's ART table (parsed from src/index.html).

Usage:
  python3 build_batch6.py --csv docs/RELIGIOUS_VOICES_BATCH_6_v2.csv \
      --assets ~/workspace/projects/rehlaty-moss/assets/book_stories
"""
import argparse, csv, json, re, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from build_story import estimate_timings  # noqa: E402
from build_batch import art_ids_from_player, AMBIENCES  # noqa: E402

# (art, ambience) per page key; end = (endText, endArt) for the end screen.
STORIES = {
 "r4_26_hud": {
  "pages": {"title": ("hijr_houses", "wind"), "p01": ("hijr_houses", "calm"),
            "p02": ("prophet_back_valley", "calm"), "p03": ("hijr_houses", "calm"),
            "p04": ("prophet_back_valley", "calm"), "p05": ("wind_cloud", "wind"),
            "p06": ("wind_cloud", "wind"), "p07": ("distant_dust", "wind"),
            "p08": ("heaven_light", "calm")},
  "end": ("الْقُوَّةُ وَالنِّعَمُ مِنَ اللَّهِ، وَالشُّكْرُ يَحْفَظُ النِّعَمَ، وَالتَّكَبُّرُ لَا يَنْفَعُ صَاحِبَهُ أَبَدًا", "hijr_houses")},
 "r4_34_garden": {
  "pages": {"title": ("two_gardens", "calm"), "p01": ("two_gardens", "calm"),
            "p02": ("night_house", "calm"), "p03": ("bedroom_night", "calm"),
            "p04": ("gardens_withered", "calm"), "p05": ("gardens_withered", "calm"),
            "p06": ("dua_hands", "calm"), "p07": ("heaven_light", "calm"),
            "p08": ("giving_hands", "calm")},
  "end": ("لِلْمِسْكِينِ حَقٌّ فِي خَيْرِنَا، وَالشُّكْرُ وَالْعَطَاءُ يَحْفَظَانِ النِّعَمَ وَيَزِيدَانِهَا", "giving_hands")},
 "r4_35_dhulqarnayn": {
  "pages": {"title": ("dam_wall", "calm"), "p01": ("road", "calm"),
            "p02": ("valley_camels", "calm"), "p03": ("dam_wall", "calm"),
            "p04": ("money_box", "calm"), "p05": ("dam_wall", "calm"),
            "p06": ("iron_hands", "calm"), "p07": ("dam_wall", "calm"),
            "p08": ("heaven_light", "calm")},
  "end": ("الْقُوَّةُ الْحَقِيقِيَّةُ لِمُسَاعَدَةِ النَّاسِ وَحِمَايَتِهِمْ، وَالْفَضْلُ كُلُّهُ لِلَّهِ", "dam_wall")},
 "r6_44_abubakr": {
  "pages": {"title": ("cave_mouth", "calm"), "p01": ("madinah_house", "calm"),
            "p02": ("dawn_all", "calm"), "p03": ("night_walk", "wind"),
            "p04": ("cave_mouth", "calm"), "p05": ("cave_mouth", "calm"),
            "p06": ("heaven_light", "calm"), "p07": ("madinah_house", "calm"),
            "p08": ("heaven_light", "calm")},
  "end": ("اللَّهُ مَعَ عِبَادِهِ الصَّادِقِينَ دَائِمًا، وَالصَّدِيقُ الْحَقِيقِيُّ يَقِفُ بِجَانِبِ صَدِيقِهِ فِي الشِّدَّةِ", "cave_mouth")},
 "r6_45_asma": {
  "pages": {"title": ("asma_table", "calm"), "p01": ("home_interior", "calm"),
            "p02": ("asma_table", "calm"), "p03": ("asma_table", "calm"),
            "p04": ("asma_table", "calm"), "p05": ("giving_hands", "calm"),
            "p06": ("home_interior", "calm"), "p07": ("road", "calm"),
            "p08": ("heaven_light", "calm")},
  "end": ("الذَّكَاءُ وَسُرْعَةُ التَّفْكِيرِ يَحُلَّانِ الْمَشَاكِلَ، وَمُسَاعَدَةُ مَنْ نُحِبُّ عَمَلٌ جَمِيلٌ يُحِبُّهُ اللَّهُ", "asma_table")},
 "r6_46_uthman": {
  "pages": {"title": ("well", "well"), "p01": ("madinah_house", "calm"),
            "p02": ("well", "well"), "p03": ("heaven_light", "calm"),
            "p04": ("money_box", "calm"), "p05": ("well", "well"),
            "p06": ("giving_hands", "calm"), "p07": ("well", "well"),
            "p08": ("heaven_light", "calm")},
  "end": ("الصَّدَقَةُ الْجَارِيَةُ يَبْقَى نَفْعُهَا لِلنَّاسِ زَمَنًا طَوِيلًا، وَالْكَرِيمُ يُعْطِي بِحُبٍّ وَسُرُورٍ", "well")},
 "r6_47_bilal": {
  "pages": {"title": ("minaret_dawn", "calm"), "p01": ("madinah_house", "calm"),
            "p02": ("mosque_far", "calm"), "p03": ("dream_stars", "calm"),
            "p04": ("heaven_light", "calm"), "p05": ("dawn_all", "calm"),
            "p06": ("mosque_far", "calm"), "p07": ("minaret_dawn", "calm"),
            "p08": ("mosque_far", "calm")},
  "end": ("الصَّوْتُ الْجَمِيلُ نِعْمَةٌ مِنَ اللَّهِ، وَالْأَذَانُ نِدَاءٌ جَمِيلٌ يَدْعُونَا إِلَى الصَّلَاةِ وَالْخَيْرِ", "minaret_dawn")},
 "r6_48_guest": {
  "pages": {"title": ("lamp_table", "calm"), "p01": ("night_house", "calm"),
            "p02": ("lamp_table", "calm"), "p03": ("lamp_table", "calm"),
            "p04": ("lamp_table", "calm"), "p05": ("lamp_table", "calm"),
            "p06": ("dawn_all", "calm"), "p07": ("heaven_light", "calm"),
            "p08": ("giving_hands", "calm")},
  "end": ("إِكْرَامُ الضَّيْفِ عَمَلٌ عَظِيمٌ يُحِبُّهُ اللَّهُ، وَالْإِيثَارُ أَنْ تُقَدِّمَ غَيْرَكَ عَلَى نَفْسِكَ بِحُبٍّ", "lamp_table")},
 "r5_49_hasan_husayn": {
  "pages": {"title": ("prayer_rug", "calm"), "p01": ("home_interior", "calm"),
            "p02": ("mosque_far", "calm"), "p03": ("prayer_rug", "calm"),
            "p04": ("mosque_far", "calm"), "p05": ("prayer_rug", "calm"),
            "p06": ("mosque_far", "calm"), "p07": ("heaven_light", "calm"),
            "p08": ("family_table", "calm")},
  "end": ("الرَّحْمَةُ بِالْأَطْفَالِ وَاللُّطْفُ مَعَهُمْ مِنْ أَخْلَاقِ النَّبِيِّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ الْجَمِيلَةِ", "prayer_rug")},
 "r6_51_jabir": {
  "pages": {"title": ("trench_city", "calm"), "p01": ("madinah_house", "calm"),
            "p02": ("trench_city", "calm"), "p03": ("trench_city", "calm"),
            "p04": ("home_interior", "calm"), "p05": ("family_table", "calm"),
            "p06": ("family_table", "calm"), "p07": ("iftar_table", "calm"),
            "p08": ("heaven_light", "calm")},
  "end": ("الْكَرَمُ بِالْقَلِيلِ الَّذِي عِنْدَنَا يُبَارِكُهُ اللَّهُ وَيَجْعَلُهُ كَثِيرًا", "trench_city")},
 "r5_52_umm_mihjan": {
  "pages": {"title": ("mosque_sweep", "calm"), "p01": ("mosque_sweep", "calm"),
            "p02": ("mosque_sweep", "calm"), "p03": ("mosque_far", "calm"),
            "p04": ("night_house", "calm"), "p05": ("dawn_all", "calm"),
            "p06": ("distant_dust", "calm"), "p07": ("mosque_far", "calm"),
            "p08": ("heaven_light", "calm")},
  "end": ("الْعَمَلُ الصَّغِيرُ الَّذِي نَعْمَلُهُ بِحُبٍّ وَإِخْلَاصٍ كَبِيرٌ عِنْدَ اللَّهِ", "mosque_sweep")},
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
