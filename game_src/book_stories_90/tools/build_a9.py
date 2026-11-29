#!/usr/bin/env python3
"""build_a9.py — build story.json for the A9-section stories of the 90 from
Claude's v2 scripts (STORIES_A9_SCRIPTS.md, texts VERBATIM; only trailing
markdown separators / production markers are stripped). Estimated timings
first; tools/make_timings.py then replaces them with measured ones once the
recorded clips sit in <story>/ar/.
Usage: python3 build_a9.py --scripts <STORIES_A9_SCRIPTS.md> --out <assets/book_stories_90>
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
            after = to + 1
        page["talk"] = talk
    if "sfx" in plan:
        page["sfx"] = [{"at": find(words, s["marker"]), "kind": s["kind"]}
                       for s in plan["sfx"]]
    return page

PLANS = {
# g081 — ليه الشمس بتغيب؟ (science, sunset demo with flashlight + ball)
"a9_why_sunset": {"ambience": "calm", "pages": {
    "title": {"art": "ws_cover"},
    "p01": {"art": "ws_window", "talk": [{"who": "salma", "start": "بابا،", "end": "بتغيب؟»"}]},
    "p02": {"art": "ws_flashlight", "talk": [{"who": "baba", "start": "سؤال", "end": "أوريكي!»"}]},
    "p03": {"art": "ws_ball", "talk": [{"who": "baba", "start": "الكشاف", "end": "الأرض»."}]},
    "p04": {"art": "ws_daynight", "talk": [{"who": "baba", "start": "الجزء", "end": "الليل!»"}]},
    "p05": {"art": "ws_spin", "beats": [{"marker": "براحة", "art": "ws_spin2"}],
            "talk": [{"who": "baba", "start": "الأرض", "end": "يوم»."}]},
    "p06": {"art": "ws_question",
            "talk": [{"who": "salma", "start": "يعني", "end": "بعيد؟»"},
                     {"who": "baba", "start": "لا!", "end": "الأرض!»"}]},
    "p07": {"art": "ws_wonder",
            "talk": [{"who": "salma", "start": "وإحنا", "end": "حسيتش!»"},
                     {"who": "baba", "start": "بنلف", "end": "بنحسش»."}]},
    "p08": {"art": "ws_end"},
}},
# g082 — من البيضة للكتكوت (science, hen + chick)
"a9_egg_chick": {"ambience": "forest", "pages": {
    "title": {"art": "ec_cover"},
    "p01": {"art": "ec_nest", "talk": [{"who": "hen", "start": "كاك", "end": "بيضتي»."}],
            "sfx": [{"marker": "كاك", "kind": "cluck"}]},
    "p02": {"art": "ec_wait", "talk": [{"who": "hen", "start": "كاك", "end": "كاك."}],
            "sfx": [{"marker": "كاك", "kind": "cluck"}]},
    "p03": {"art": "ec_warm"},
    "p04": {"art": "ec_crack", "beats": [{"marker": "اتشققت", "art": "ec_cracked"}],
            "sfx": [{"marker": "طق", "kind": "knock"}]},
    "p05": {"art": "ec_hatch", "talk": [{"who": "chick", "start": "بيو!»", "end": "بيو!»"}],
            "sfx": [{"marker": "بيو", "kind": "chirp"}]},
    "p06": {"art": "ec_chick", "talk": [{"who": "chick", "start": "بيو", "end": "بيو!»"}],
            "sfx": [{"marker": "بيو", "kind": "chirp"}]},
    "p07": {"art": "ec_hug", "talk": [{"who": "hen", "start": "أهلًا", "end": "حبيبي!»"}]},
}},
# g083 — الديناصورات القدام (science, museum + guide)
"a9_dinosaurs": {"ambience": "calm", "pages": {
    "title": {"art": "dn_cover"},
    "p01": {"art": "dn_museum", "talk": [{"who": "zain", "start": "واو!", "end": "جدًا!»"}]},
    "p02": {"art": "dn_when",
            "talk": [{"who": "salma", "start": "الديناصورات", "end": "إمتى؟»"},
                     {"who": "guide", "start": "من", "end": "بكتير»."}]},
    "p03": {"art": "dn_sizes",
            "talk": [{"who": "zain", "start": "كانوا", "end": "كبار؟»"},
                     {"who": "guide", "start": "لا!", "end": "الفرخة»."}]},
    "p04": {"art": "dn_food",
            "talk": [{"who": "salma", "start": "كانوا", "end": "إيه؟»"},
                     {"who": "guide", "start": "بعضهم", "end": "الاتنين»."}]},
    "p05": {"art": "dn_fossils",
            "talk": [{"who": "zain", "start": "وإحنا", "end": "إزاي؟»"},
                     {"who": "guide", "start": "من", "end": "السنين»."}]},
    "p06": {"art": "dn_egg", "talk": [{"who": "guide", "start": "الديناصورات", "end": "الطيور»."}]},
    "p07": {"art": "dn_birds",
            "talk": [{"who": "salma", "start": "هو", "end": "منهم؟»"},
                     {"who": "guide", "start": "العلماء", "end": "الديناصورات»."}]},
    "p08": {"art": "dn_gone",
            "talk": [{"who": "zain", "start": "وراحوا", "end": "فين؟»"},
                     {"who": "guide", "start": "اختفوا", "end": "المناخ»."}]},
    "p09": {"art": "dn_draw"},
    "p10": {"art": "dn_end"},
}},
# g084 — اختراعات المصريين القدماء (science, Egyptian heritage, grandpa tells)
"a9_egypt_inventions": {"ambience": "calm", "pages": {
    "title": {"art": "ei_cover"},
    "p01": {"art": "ei_grandpa", "talk": [{"who": "geddo", "start": "تعالوا", "end": "القدماء!»"}]},
    "p02": {"art": "ei_papyrus", "talk": [{"who": "geddo", "start": "أول", "end": "كتيرة»."}]},
    "p03": {"art": "ei_hiero", "talk": [{"who": "geddo", "start": "والكتابة", "end": "حكاية»."}]},
    "p04": {"art": "ei_ink", "talk": [{"who": "geddo", "start": "والحبر", "end": "يكتب»."}]},
    "p05": {"art": "ei_calendar", "talk": [{"who": "geddo", "start": "والتقويم!", "end": "كبير»."}]},
    "p06": {"art": "ei_lock", "talk": [{"who": "geddo", "start": "وصنعوا", "end": "القمح»."}]},
    "p07": {"art": "ei_temple", "talk": [{"who": "geddo", "start": "وبنوا", "end": "ويحسبوا»."}]},
    "p08": {"art": "ei_proud",
            "talk": [{"who": "salma", "start": "ده", "end": "السنين!»"},
                     {"who": "geddo", "start": "أيوه،", "end": "بيهم»."}]},
    "p09": {"art": "ei_write", "talk": [{"who": "geddo", "start": "شاطر", "end": "منها»."}]},
    "p10": {"art": "ei_end"},
}},
# g085 — نجمة صغيرة بتدور على النوم (bedtime, star + moon + cloud + wind)
"a9_star_sleep": {"ambience": "calm", "pages": {
    "title": {"art": "ss_cover"},
    "p01": {"art": "ss_awake", "talk": [{"who": "star", "start": "أنا", "end": "أنام!»"}]},
    "p02": {"art": "ss_moon",
            "talk": [{"who": "star", "start": "ممكن", "end": "قمر؟»"},
                     {"who": "moon", "start": "روحي", "end": "هتساعدك»."}]},
    "p03": {"art": "ss_cloud",
            "talk": [{"who": "star", "start": "أنا", "end": "نوم»."},
                     {"who": "cloud", "start": "روحي", "end": "تهدّي»."}]},
    "p04": {"art": "ss_wind", "talk": [{"who": "wind", "start": "ششششش...", "end": "نامي»."}],
            "sfx": [{"marker": "ششششش", "kind": "blow"}]},
    "p05": {"art": "ss_close", "talk": [{"who": "wind", "start": "ششششش...", "end": "ششششش...»"}],
            "sfx": [{"marker": "ششششش", "kind": "blow"}]},
    "p06": {"art": "ss_watch"},
    "p07": {"art": "ss_sleep"},
}},
# g086 — الأرنب النعسان وأصحابه (bedtime, rabbit + cat + dog + duck)
"a9_sleepy_rabbit": {"ambience": "calm", "pages": {
    "title": {"art": "sr_cover"},
    "p01": {"art": "sr_yawn",
            "talk": [{"who": "rabbit", "start": "آآآه،", "end": "هنام»."},
                     {"who": "rabbit", "start": "تصبح", "end": "قمر!»"}]},
    "p02": {"art": "sr_cat", "talk": [{"who": "memo", "start": "ميو...", "end": "أرنب»."}]},
    "p03": {"art": "sr_dog", "talk": [{"who": "dog", "start": "هو", "end": "أرنب»."}]},
    "p04": {"art": "sr_duck", "talk": [{"who": "duck", "start": "كواك...", "end": "أصحابي»."}]},
    "p05": {"art": "sr_all"},
    "p06": {"art": "sr_blanket", "talk": [{"who": "rabbit", "start": "ششششش،", "end": "حبايبي»."}],
            "sfx": [{"marker": "ششششش", "kind": "blow"}]},
    "p07": {"art": "sr_sleep"},
}},
# g087 — الدب الصغير والغطا الدافي (bedtime, bear + mama bear)
"a9_bear_blanket": {"ambience": "calm", "pages": {
    "title": {"art": "bbl_cover"},
    "p01": {"art": "bb_bed", "talk": [{"who": "bear", "start": "ده", "end": "غطايا!»"}]},
    "p02": {"art": "bb_missing",
            "talk": [{"who": "bear", "start": "يلا", "end": "ننام!»"},
                     {"who": "bear", "start": "فين", "end": "غطايا؟»"}]},
    "p03": {"art": "bb_search",
            "talk": [{"who": "bear", "start": "مفيش».", "end": "مفيش»."},
                     {"who": "bear", "start": "مفيش».", "end": "مفيش»."},
                     {"who": "bear", "start": "مفيش».", "end": "مفيش»."}]},
    "p04": {"art": "bb_sad", "talk": [{"who": "mamabear", "start": "تعالى", "end": "حبيبي!»"}]},
    "p05": {"art": "bb_found", "talk": [{"who": "bear", "start": "لقيته!»", "end": "لقيته!»"}],
            "sfx": [{"marker": "لقيته", "kind": "sparkle"}]},
    "p06": {"art": "bb_tuck", "talk": [{"who": "mamabear", "start": "ششششش».", "end": "ششششش»."}],
            "sfx": [{"marker": "ششششش", "kind": "blow"}]},
    "p07": {"art": "bb_sleep"},
}},
# g088 — الحلم الجميل مع تيتة (bedtime, grandma tells the moon's walk)
"a9_dream_teta": {"ambience": "calm", "pages": {
    "title": {"art": "dt_cover"},
    "p01": {"art": "dt_pajama", "talk": [{"who": "salma", "start": "احكي", "end": "تيتة!»"}]},
    "p02": {"art": "dt_bed"},
    "p03": {"art": "dt_moon", "talk": [{"who": "teta", "start": "كان", "end": "نجومه»."}]},
    "p04": {"art": "dt_stars", "talk": [{"who": "teta", "start": "سلّم", "end": "قمر!»"}]},
    "p05": {"art": "dt_cloud", "talk": [{"who": "teta", "start": "وبعدين", "end": "ريح»."}]},
    "p06": {"art": "dt_sleepy", "talk": [{"who": "teta", "start": "وبعدين...»", "end": "وبعدين...»"}]},
    "p07": {"art": "dt_dream", "talk": [{"who": "teta", "start": "ونام", "end": "نجوم...»"}]},
    "p08": {"art": "dt_end"},
}},
# g089 — السفينة الصغيرة في بحر الأحلام (bedtime, Omar's dream boat)
"a9_dream_boat": {"ambience": "calm", "pages": {
    "title": {"art": "drb_cover"},
    "p01": {"art": "db_sea"},
    "p02": {"art": "db_omar"},
    "p03": {"art": "db_waves", "sfx": [{"marker": "شش", "kind": "blow"}]},
    "p04": {"art": "db_fish", "talk": [{"who": "fish", "start": "تصبح", "end": "عمر!»"}]},
    "p05": {"art": "db_whale", "talk": [{"who": "whale", "start": "أووو", "end": "أووو»."}]},
    "p06": {"art": "db_stars"},
    "p07": {"art": "db_sleep"},
    "p08": {"art": "db_morning"},
}},
# g090 — الفانوس الصغير (bedtime, little lantern + lost kitten)
"a9_little_lantern": {"ambience": "calm", "pages": {
    "title": {"art": "ll_cover"},
    "p01": {"art": "ll_shop"},
    "p02": {"art": "ll_sad", "talk": [{"who": "lantern", "start": "أنا", "end": "عليا!»"}]},
    "p03": {"art": "ll_cat", "talk": [{"who": "memo", "start": "ميو!", "end": "ميو!»"}]},
    "p04": {"art": "ll_light", "talk": [{"who": "lantern", "start": "نوّرني!", "end": "أساعدها!»"}]},
    "p05": {"art": "ll_home"},
    "p06": {"art": "ll_happy", "talk": [{"who": "memo", "start": "شكرًا", "end": "الصغير!»"}]},
    "p07": {"art": "ll_guide"},
    "p08": {"art": "ll_end"},
}},
}
GIDS = {"a9_why_sunset": "g081", "a9_egg_chick": "g082",
        "a9_dinosaurs": "g083", "a9_egypt_inventions": "g084",
        "a9_star_sleep": "g085", "a9_sleepy_rabbit": "g086",
        "a9_bear_blanket": "g087", "a9_dream_teta": "g088",
        "a9_dream_boat": "g089", "a9_little_lantern": "g090"}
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
                 "audioDir": "ar", "sourceCsv": "STORIES_A9_SCRIPTS.md (v2)",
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
