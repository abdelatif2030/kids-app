#!/usr/bin/env python3
"""build_a2.py — build story.json for the A2-section stories of the 90 from
Claude's v2 scripts (STORIES_A2_SCRIPTS.md, texts VERBATIM; only trailing
markdown separators / production markers are stripped). Estimated timings
first; tools/make_timings.py then replaces them with measured ones once the
recorded clips sit in <story>/ar/.

Copied from build_a1.py with two fixes vs A1:
- format is "rehlaty-book-story/1" (what test_story.py asserts and what the
  pilot stories ship; build_a1.py writes "rehlaty-book/1" and its stories
  fail the test's format assert).
- ambience only uses {"calm", "wind", "well"} (the values test_story.py
  accepts; build_a1.py's "forest" fails the test's ambience check).
Usage: python3 build_a2.py --scripts <STORIES_A2_SCRIPTS.md> --out <assets/book_stories_90>
"""
import argparse, json, re
from pathlib import Path

def est_ms(text):
    n = len(re.sub(r"\s+", "", text))
    return int(2600 + n * 118)

def sentences_of(text):
    parts = re.split(r"(?<=[.!؟…])\s+", text.strip())
    return [p for p in parts if p]

def make_page(pid, audio, art, ambience, text, plan=None):
    plan = plan or {}
    words, t = [], 900
    for sent in sentences_of(text):
        ws = sent.split()
        total_chars = sum(len(w) for w in ws) or 1
        sent_ms = est_ms(sent)
        for w in ws:
            dur = max(240, int(sent_ms * len(w) / total_chars))
            words.append({"w": w, "start": t, "end": t + dur})
            t += dur
        t += 620
    page = {"id": pid, "audio": audio, "art": plan.get("art", art),
            "ambience": plan.get("ambience", ambience), "text": text,
            "durationMs": t + 500, "words": words}
    def find(ws, marker, after=0):
        for i in range(after, len(ws)):
            if marker in ws[i]["w"]:
                return i
        raise ValueError(f"marker {marker!r} not found in {pid} (after {after})")
    if "beats" in plan:
        page["beats"] = [{"at": find(words, b["marker"]), "art": b["art"]}
                         for b in plan["beats"]]
    if "talk" in plan:
        talk, after = [], 0
        for r in plan["talk"]:
            frm = find(words, r["start"], after)
            occ = [i for i in range(frm, len(words)) if r["end"] in words[i]["w"]]
            if not occ:
                raise ValueError(f"talk end {r['end']!r} not found in {pid}")
            to = occ[min(r.get("endSkip", 0), len(occ) - 1)]
            talk.append({"who": r["who"], "from": frm, "to": to})
            after = to
        page["talk"] = talk
    if "sfx" in plan:
        page["sfx"] = [{"at": find(words, s["marker"]), "kind": s["kind"]}
                       for s in plan["sfx"]]
    return page

PLANS = {
# g003 — الحذاء الأحمر الراقص (nora + grandma zumurrud)
"a2_red_shoes": {"ambience": "calm", "pages": {
    "title": {"art": "rs_cover"},
    "p01": {"art": "rs_home"},
    "p02": {"art": "rs_market",
            "talk": [{"who": "nora", "start": "يا", "end": "أحلاها"}]},
    "p03": {"art": "rs_proud",
            "talk": [{"who": "nora", "start": "بص", "end": "الدنيا"}]},
    "p04": {"art": "rs_proud", "beats": [{"marker": "بدأت", "art": "rs_dance"}],
            "talk": [{"who": "nora", "start": "وقفي", "end": "وقفي", "endSkip": 1}],
            "sfx": [{"marker": "تك", "kind": "knock"}]},
    "p05": {"art": "rs_tired"},
    "p06": {"art": "rs_grandma",
            "talk": [{"who": "nora", "start": "ساعديني", "end": "تيتة"},
                     {"who": "zumurrud", "start": "يا", "end": "بيحلّي"}]},
    "p07": {"art": "rs_rest",
            "talk": [{"who": "nora", "start": "آسفة", "end": "الناس"}]},
    "p08": {"art": "rs_give"},
}},
# g004 — الأميرات الاثنتا عشرة والرقص السري (sultan, salim, princesses, zumurrud)
"a2_twelve_princesses": {"ambience": "calm", "pages": {
    "title": {"art": "tp_cover"},
    "p01": {"art": "tp_palace"},
    "p02": {"art": "tp_shoes",
            "talk": [{"who": "sultan", "start": "إزاي", "end": "يحصل"}]},
    "p03": {"art": "tp_puzzle",
            "talk": [{"who": "sultan", "start": "اللي", "end": "كبيرة"}]},
    "p04": {"art": "tp_salim",
            "talk": [{"who": "salim", "start": "أنا", "end": "بالقوة"}]},
    "p05": {"art": "tp_cloak",
            "talk": [{"who": "zumurrud", "start": "لو", "end": "هتختفي"}]},
    "p06": {"art": "tp_bed", "beats": [{"marker": "فتحوا", "art": "tp_secret"}]},
    "p07": {"art": "tp_garden", "ambience": "wind",
            "sfx": [{"marker": "بتلمع", "kind": "sparkle"}]},
    "p08": {"art": "tp_branch",
            "talk": [{"who": "salim", "start": "السر", "end": "أوي"}]},
    "p09": {"art": "tp_palace",
            "talk": [{"who": "salim", "start": "تعاقبهمش", "end": "الكل"}]},
    "p10": {"art": "tp_party"},
}},
# g005 — الجميلة والوحش في قصر القلعة (belle, beast, merchant)
"a2_beauty_beast": {"ambience": "calm", "pages": {
    "title": {"art": "bb_cover"},
    "p01": {"art": "bb_home"},
    "p02": {"art": "bb_rose",
            "talk": [{"who": "merchant", "start": "هتفرح", "end": "بيها"}]},
    "p03": {"art": "bb_beast",
            "talk": [{"who": "beast", "start": "أخدت", "end": "إذن"}]},
    "p04": {"art": "bb_farewell",
            "talk": [{"who": "beast", "start": "ابعت", "end": "فترة"},
                     {"who": "belle", "start": "هروح", "end": "خايفة"}]},
    "p05": {"art": "bb_welcome",
            "talk": [{"who": "beast", "start": "القصر", "end": "قصرك"}]},
    "p06": {"art": "bb_garden"},
    "p07": {"art": "bb_leave",
            "talk": [{"who": "belle", "start": "وحشني", "end": "بابا"},
                     {"who": "beast", "start": "روحي", "end": "فضلك"}]},
    "p08": {"art": "bb_family"},
    "p09": {"art": "bb_sick",
            "talk": [{"who": "belle", "start": "آسفة", "end": "إنت", "endSkip": 1}]},
    "p10": {"art": "bb_sick", "beats": [{"marker": "اتحول", "art": "bb_prince"}],
            "sfx": [{"marker": "اتحول", "kind": "sparkle"}]},
}},
# g006 — ملكة الثلج والولد كاي (kai, yasmin, snowqueen, bird)
"a2_snow_queen": {"ambience": "calm", "pages": {
    "title": {"art": "sq_cover"},
    "p01": {"art": "sq_roof"},
    "p02": {"art": "sq_roof", "beats": [{"marker": "دخلت", "art": "sq_shard"}],
            "ambience": "wind"},
    "p03": {"art": "sq_cold",
            "talk": [{"who": "yasmin", "start": "هو", "end": "لصاحبي"}]},
    "p04": {"art": "sq_carriage", "ambience": "wind"},
    "p05": {"art": "sq_search",
            "talk": [{"who": "yasmin", "start": "شفتوا", "end": "كاي"}]},
    "p06": {"art": "sq_bird",
            "talk": [{"who": "bird", "start": "شفت", "end": "الثلج"}],
            "sfx": [{"marker": "عصفورة", "kind": "chirp"}]},
    "p07": {"art": "sq_palace", "ambience": "wind",
            "sfx": [{"marker": "الرياح", "kind": "blow"}]},
    "p08": {"art": "sq_hug", "ambience": "wind"},
    "p09": {"art": "sq_wake",
            "talk": [{"who": "kai", "start": "ياسمين", "end": "بارد"}],
            "sfx": [{"marker": "ذوّبت", "kind": "sparkle"}]},
    "p10": {"art": "sq_home"},
}},
# g007 — الأميرة وحبة البازلاء (prince, queen, princess)
"a2_pea_princess": {"ambience": "calm", "pages": {
    "title": {"art": "pp_cover"},
    "p01": {"art": "pp_prince"},
    "p02": {"art": "pp_storm", "ambience": "wind",
            "sfx": [{"marker": "خبط", "kind": "knock"}]},
    "p03": {"art": "pp_wet",
            "talk": [{"who": "princess", "start": "أميرة", "end": "العاصفة"}]},
    "p04": {"art": "pp_queen", "beats": [{"marker": "حطت", "art": "pp_bed"}],
            "talk": [{"who": "queen", "start": "هنشوف", "end": "حقيقية"}]},
    "p05": {"art": "pp_morning",
            "talk": [{"who": "queen", "start": "نمتي", "end": "أميرة"}]},
    "p06": {"art": "pp_truth",
            "talk": [{"who": "princess", "start": "الحقيقة", "end": "هي"}]},
    "p07": {"art": "pp_truth",
            "talk": [{"who": "queen", "start": "الأميرة", "end": "كده"}]},
    "p08": {"art": "pp_friends"},
}},
# g008 — بياض الثلج والأقزام السبعة في الواحة (snowwhite, dwarfs, auntie)
"a2_snow_white_siwa": {"ambience": "calm", "pages": {
    "title": {"art": "sws_cover"},
    "p01": {"art": "sw_home"},
    "p02": {"art": "sw_oasis", "ambience": "wind"},
    "p03": {"art": "sw_cottage",
            "talk": [{"who": "dwarf", "start": "إنتي", "end": "الثلج"}]},
    "p04": {"art": "sw_life",
            "talk": [{"who": "dwarf", "start": "تفتحيش", "end": "الشغل"}]},
    "p05": {"art": "sw_apple",
            "talk": [{"who": "auntie", "start": "تفاح", "end": "حلوة"}],
            "sfx": [{"marker": "دقت", "kind": "knock"}]},
    "p06": {"art": "sw_apple", "beats": [{"marker": "نامت", "art": "sw_sleep"}],
            "talk": [{"who": "dwarf", "start": "اصحي", "end": "الثلج"}]},
    "p07": {"art": "sw_wake"},
    "p08": {"art": "sw_joy"},
}},
# g011 — البطة القبيحة (duckling, swan, mother duck)
"a2_ugly_duckling": {"ambience": "calm", "pages": {
    "title": {"art": "ud_cover"},
    "p01": {"art": "ud_pond"},
    "p02": {"art": "ud_sad",
            "talk": [{"who": "sibling", "start": "إنت", "end": "بطوط"},
                     {"who": "duckling", "start": "ليه", "end": "الكل"}]},
    "p03": {"art": "ud_wander",
            "talk": [{"who": "sibling", "start": "روح", "end": "غريب"}]},
    "p04": {"art": "ud_winter", "ambience": "wind"},
    "p05": {"art": "ud_farmer"},
    "p06": {"art": "ud_spring",
            "sfx": [{"marker": "نزل", "kind": "splash"}]},
    "p07": {"art": "ud_spring", "beats": [{"marker": "شاف", "art": "ud_swan"}],
            "talk": [{"who": "swan", "start": "تعالى", "end": "مننا"}]},
    "p08": {"art": "ud_swan"},
}},
# g012 — علي بابا والأربعين حرامي (alibaba, chief, morgana, qasim)
"a2_ali_baba": {"ambience": "calm", "pages": {
    "title": {"art": "ab_cover"},
    "p01": {"art": "ab_wood", "ambience": "wind"},
    "p02": {"art": "ab_mountain", "beats": [{"marker": "انفتح", "art": "ab_cave"}],
            "ambience": "wind",
            "talk": [{"who": "chief", "start": "افتح", "end": "سمسم"}],
            "sfx": [{"marker": "انفتح", "kind": "pop"}]},
    "p03": {"art": "ab_cave", "ambience": "well",
            "talk": [{"who": "chief", "start": "اقفل", "end": "سمسم"},
                     {"who": "alibaba", "start": "افتح", "end": "سمسم"}]},
    "p04": {"art": "ab_home",
            "talk": [{"who": "alibaba", "start": "ده", "end": "أهلي"}]},
    "p05": {"art": "ab_qasim"},
    "p06": {"art": "ab_found"},
    "p07": {"art": "ab_mark"},
    "p08": {"art": "ab_jars"},
    "p09": {"art": "ab_guards"},
    "p10": {"art": "ab_give"},
}},
# g014 — القط أبو جزمة (puss, saad, sultan, giant)
"a2_puss_boots": {"ambience": "calm", "pages": {
    "title": {"art": "pb_cover"},
    "p01": {"art": "pb_saad",
            "talk": [{"who": "saad", "start": "هعمل", "end": "غيره"}]},
    "p02": {"art": "pb_boots",
            "talk": [{"who": "puss", "start": "تقلقش", "end": "هتشوف"}]},
    "p03": {"art": "pb_gift",
            "talk": [{"who": "puss", "start": "هدية", "end": "الطيب"}]},
    "p04": {"art": "pb_sultan",
            "talk": [{"who": "puss", "start": "هدية", "end": "سعد"}]},
    "p05": {"art": "pb_well",
            "talk": [{"who": "puss", "start": "أحلّها", "end": "أحلّها"}]},
    "p06": {"art": "pb_giant",
            "talk": [{"who": "puss", "start": "سمعت", "end": "كتير"},
                     {"who": "giant", "start": "أقدر", "end": "حاجة"}]},
    "p07": {"art": "pb_giant", "beats": [{"marker": "تحول", "art": "pb_mouse"}],
            "talk": [{"who": "puss", "start": "حتى", "end": "صغيرة"}],
            "sfx": [{"marker": "تحول", "kind": "sparkle"}]},
    "p08": {"art": "pb_water"},
}},
# g015 — الفتاة الكسولة والفتاة المجتهدة (salma, soso, mrswinter, oven, tree)
"a2_lazy_hardworking": {"ambience": "calm", "pages": {
    "title": {"art": "lh_cover"},
    "p01": {"art": "lh_sisters"},
    "p02": {"art": "lh_well", "beats": [{"marker": "لقت", "art": "lh_land"}],
            "ambience": "well",
            "sfx": [{"marker": "نطّت", "kind": "splash"}]},
    "p03": {"art": "lh_oven",
            "talk": [{"who": "oven", "start": "طلّعوني", "end": "هتحرق"},
                     {"who": "oven", "start": "شكرًا", "end": "سلمى"}]},
    "p04": {"art": "lh_tree",
            "talk": [{"who": "tree", "start": "هزّوني", "end": "عليّا"}]},
    "p05": {"art": "lh_winter", "ambience": "wind",
            "talk": [{"who": "mrswinter", "start": "ساعدتيني", "end": "الدنيا"}]},
    "p06": {"art": "lh_gift"},
    "p07": {"art": "lh_lazy",
            "talk": [{"who": "soso", "start": "فاضية", "end": "فاضية"}]},
    "p08": {"art": "lh_learn"},
}},
}
GIDS = {"a2_red_shoes": "g003", "a2_twelve_princesses": "g004",
        "a2_beauty_beast": "g005", "a2_snow_queen": "g006",
        "a2_pea_princess": "g007", "a2_snow_white_siwa": "g008",
        "a2_ugly_duckling": "g011", "a2_ali_baba": "g012",
        "a2_puss_boots": "g014", "a2_lazy_hardworking": "g015"}
END_TEXT = "خلصت الحكاية"

def parse_scripts(path):
    txt = Path(path).read_text(encoding="utf-8")
    out = {}
    for sec in re.split(r"\n## ", txt):
        m = re.match(r"(g\d+) — (.+)", sec)
        if not m:
            continue
        title = re.search(r"\*\*العنوان:\*\*\s*(.+)", sec).group(1).strip()
        pages = {}
        for pm in re.finditer(r"\*\*ص(\d+)\*\*[^:]*:\s*(.+?)(?=\n\*\*ص\d+\*\*|\n## |\Z)", sec, re.S):
            t = re.sub(r"\s+", " ", pm.group(2)).strip()
            t = re.sub(r"\s*---\s*$", "", t)
            t = re.sub(r"\s*>\s*مسار:.*$", "", t)
            pages[f"p{int(pm.group(1)):02d}"] = t
        out[m.group(1)] = {"title": title, "pages": pages}
    return out

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--scripts", required=True)
    ap.add_argument("--out", required=True)
    args = ap.parse_args()
    scripts = parse_scripts(args.scripts)
    out_root = Path(args.out)
    for sid, plan in PLANS.items():
        src = scripts[GIDS[sid]]
        pages = [make_page("title", f"{sid}_title.mp3", plan["pages"]["title"]["art"],
                           plan["ambience"], src["title"], plan["pages"]["title"])]
        for pid in sorted(src["pages"]):
            pages.append(make_page(pid, f"{sid}_{pid}.mp3",
                                   plan["pages"][pid]["art"], plan["ambience"],
                                   src["pages"][pid], plan["pages"][pid]))
        story = {"format": "rehlaty-book-story/1", "id": sid, "title": src["title"],
                 "lang": "ar", "dir": "rtl", "narrator": "Aoede (الراوي)",
                 "audioDir": "ar", "sourceCsv": "STORIES_A2_SCRIPTS.md (v2)",
                 "endText": END_TEXT, "endArt": plan["pages"]["title"]["art"],
                 "pages": pages}
        d = out_root / sid
        d.mkdir(parents=True, exist_ok=True)
        (d / "story.json").write_text(json.dumps(story, ensure_ascii=False, indent=1),
                                      encoding="utf-8")
        print(f"wrote {d}/story.json: {len(pages)} pages, "
              f"{sum(len(p['words']) for p in pages)} words")

if __name__ == "__main__":
    main()
