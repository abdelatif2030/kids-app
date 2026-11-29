#!/usr/bin/env python3
"""build_a7.py — build story.json for the A7-section stories of the 90 from
Claude's v2 scripts (STORIES_A7_SCRIPTS.md, texts VERBATIM; only trailing
markdown separators / production markers are stripped). Estimated timings
first; tools/make_timings.py then replaces them with measured ones once the
recorded clips sit in <story>/ar/.
Usage: python3 build_a7.py --scripts <STORIES_A7_SCRIPTS.md> --out <assets/book_stories_90>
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
"a7_lost_shoe": {"ambience": "calm", "pages": {
    "title": {"art": "ls_cover"},
    "p01": {"art": "ls_morning",
            "talk": [{"who": "zain", "start": "«فين", "end": "جزمتي؟»", "endSkip": 1}]},
    "p02": {"art": "ls_search",
            "talk": [{"who": "zain", "start": "«مفيش».", "end": "مفيش».", "endSkip": 1},
                     {"who": "zain", "start": "«فين", "end": "جزمتي؟»"}]},
    "p03": {"art": "ls_sad",
            "talk": [{"who": "zain", "start": "«مفيش!»", "end": "مفيش!»", "endSkip": 2}]},
    "p04": {"art": "ls_memo",
            "talk": [{"who": "memo", "start": "«ميو", "end": "ميو»."}]},
    "p05": {"art": "ls_box", "beats": [{"marker": "وفتح", "art": "ls_open"}],
            "talk": [{"who": "zain", "start": "«إنت", "end": "ميمو؟»"}]},
    "p06": {"art": "ls_found",
            "talk": [{"who": "zain", "start": "«لقيتها!", "end": "ميمو!»"},
                     {"who": "zain", "start": "«هاها", "end": "هاها!»"}]},
    "p07": {"art": "ls_end"},
}},
"a7_who_drew_wall": {"ambience": "calm", "pages": {
    "title": {"art": "wd_cover"},
    "p01": {"art": "wd_found",
            "talk": [{"who": "baba", "start": "«مين", "end": "الحيطة؟»"}]},
    "p02": {"art": "wd_deny",
            "talk": [{"who": "zain", "start": "«مش", "end": "أنا!»"},
                     {"who": "salma", "start": "«ولا", "end": "أنا!»"}]},
    "p03": {"art": "wd_worry"},
    "p04": {"art": "wd_hands",
            "talk": [{"who": "baba", "start": "«أنا", "end": "الحقيقة»."}]},
    "p05": {"art": "wd_confess",
            "talk": [{"who": "zain", "start": "«أنا", "end": "غلط»."}]},
    "p06": {"art": "wd_forgive",
            "talk": [{"who": "baba", "start": "«شكرًا", "end": "الحيطة»."}]},
    "p07": {"art": "wd_paint"},
    "p08": {"art": "wd_end"},
}},
"a7_memo_supermarket": {"ambience": "calm", "pages": {
    "title": {"art": "ms_cover"},
    "p01": {"art": "ms_enter",
            "talk": [{"who": "mama", "start": "«خليك", "end": "عني!»"}]},
    "p02": {"art": "ms_fish",
            "talk": [{"who": "memo", "start": "«ميو", "end": "ميو!»"}]},
    "p03": {"art": "ms_lost"},
    "p04": {"art": "ms_scared",
            "talk": [{"who": "memo", "start": "«ميو؟", "end": "ماما؟»"}]},
    "p05": {"art": "ms_think"},
    "p06": {"art": "ms_help",
            "talk": [{"who": "memo", "start": "«أنا", "end": "ماما؟»"}]},
    "p07": {"art": "ms_reunion",
            "talk": [{"who": "mama", "start": "«الحمد", "end": "عليك!»"},
                     {"who": "memo", "start": "«أنا", "end": "تاني»."}]},
    "p08": {"art": "ms_end"},
}},
"a7_first_school_day": {"ambience": "calm", "pages": {
    "title": {"art": "fs_cover"},
    "p01": {"art": "fs_ready"},
    "p02": {"art": "fs_afraid",
            "talk": [{"who": "salma", "start": "«يا", "end": "حد»."},
                     {"who": "mama", "start": "«ده", "end": "هتحبيها»."}]},
    "p03": {"art": "fs_arrive"},
    "p04": {"art": "fs_door",
            "talk": [{"who": "mama", "start": "«هستناكي", "end": "بيكي»."}]},
    "p05": {"art": "fs_meet",
            "talk": [{"who": "nour", "start": "«أنا", "end": "إيه؟»"}]},
    "p06": {"art": "fs_play",
            "talk": [{"who": "salma", "start": "«أنا", "end": "سلمى!»"}]},
    "p07": {"art": "fs_home",
            "talk": [{"who": "salma", "start": "«المدرسة", "end": "نور!»"}]},
    "p08": {"art": "fs_end"},
}},
"a7_power_cut_party": {"ambience": "calm", "pages": {
    "title": {"art": "pcp_cover"},
    "p01": {"art": "pc_ready"},
    "p02": {"art": "pc_help"},
    "p03": {"art": "pc_dark"},
    "p04": {"art": "pc_idea",
            "talk": [{"who": "zain", "start": "«لا!", "end": "والمصابيح!»"}]},
    "p05": {"art": "pc_candles"},
    "p06": {"art": "pc_light"},
    "p07": {"art": "pc_sing",
            "talk": [{"who": "saad", "start": "«من", "end": "بصوتنا!»"}]},
    "p08": {"art": "pc_shadow",
            "talk": [{"who": "salma", "start": "«تعالوا", "end": "الحيطة!»"}]},
    "p09": {"art": "pc_back"},
    "p10": {"art": "pcp_end",
            "talk": [{"who": "zain", "start": "«دي", "end": "حفلة!»"}]},
}},
"a7_microbus_bag": {"ambience": "wind", "pages": {
    "title": {"art": "mb_cover"},
    "p01": {"art": "mb_ride"},
    "p02": {"art": "mb_forget"},
    "p03": {"art": "mb_school",
            "talk": [{"who": "yassin", "start": "«شنطتي!", "end": "والأقلام!»"}]},
    "p04": {"art": "mb_sister",
            "talk": [{"who": "salma", "start": "«ما", "end": "مميزة؟»"}]},
    "p05": {"art": "mb_clue"},
    "p06": {"art": "mb_station",
            "talk": [{"who": "yassin", "start": "«شفتوا", "end": "زرقا؟»"}]},
    "p07": {"art": "mb_mahmoud",
            "talk": [{"who": "mahmoud", "start": "«آه!", "end": "هنا!»"}]},
    "p08": {"art": "mb_fathi",
            "talk": [{"who": "fathi", "start": "«أنا", "end": "الكراسة!»"}]},
    "p09": {"art": "mb_thanks",
            "talk": [{"who": "yassin", "start": "«شكرًا", "end": "أمين!»"}]},
    "p10": {"art": "mb_end"},
}},
"a7_pyramid_treasure": {"ambience": "wind", "pages": {
    "title": {"art": "pt_cover"},
    "p01": {"art": "pt_arrive",
            "talk": [{"who": "nadiya", "start": "«النهارده", "end": "كنز!»"}]},
    "p02": {"art": "pt_maps",
            "talk": [{"who": "nadiya", "start": "«هتلاقوا", "end": "الخريطة»."}]},
    "p03": {"art": "pt_riddle1",
            "talk": [{"who": "zain", "start": "«أنا", "end": "سلام»."},
                     {"who": "salma", "start": "«ده", "end": "الهرم!»"}]},
    "p04": {"art": "pt_riddle2"},
    "p05": {"art": "pt_mirror", "beats": [{"marker": "وفكّوا", "art": "pt_code"}],
            "talk": [{"who": "zain", "start": "«نقراها", "end": "المراية!»"}]},
    "p06": {"art": "pt_shadow",
            "talk": [{"who": "salma", "start": "«بص!", "end": "الرمل!»"}]},
    "p07": {"art": "pt_dig", "beats": [{"marker": "ولقوا", "art": "pt_box"}]},
    "p08": {"art": "pt_open"},
    "p09": {"art": "pt_share"},
    "p10": {"art": "pt_end"},
}},
"a7_detective_memo": {"ambience": "forest", "pages": {
    "title": {"art": "dm_cover"},
    "p01": {"art": "dm_case",
            "talk": [{"who": "memo", "start": "«النهارده", "end": "لغز!»"}]},
    "p02": {"art": "dm_missing",
            "talk": [{"who": "zain", "start": "«كورتنا", "end": "الجنينة!»"},
                     {"who": "memo", "start": "«ما", "end": "الله!»"}]},
    "p03": {"art": "dm_clues",
            "talk": [{"who": "memo", "start": "«فيه", "end": "ولد!»"}]},
    "p04": {"art": "dm_fountain",
            "talk": [{"who": "memo", "start": "«الأقدام", "end": "الماية!»"},
                     {"who": "memo", "start": "«يبقى", "end": "الماية»."}]},
    "p05": {"art": "dm_suspect",
            "talk": [{"who": "zain", "start": "«يمكن", "end": "أخدها؟»"},
                     {"who": "memo", "start": "«ما", "end": "زين!»"}]},
    "p06": {"art": "dm_search", "beats": [{"marker": "وسمع", "art": "dm_hear"}],
            "talk": [{"who": "memo", "start": "«ده", "end": "جديد!»"}]},
    "p07": {"art": "dm_puppy"},
    "p08": {"art": "dm_warm",
            "talk": [{"who": "memo", "start": "«القضية", "end": "اتحلت!»"}]},
    "p09": {"art": "dm_owner"},
    "p10": {"art": "dm_end"},
}},
"a7_rocket_zizo": {"ambience": "calm", "pages": {
    "title": {"art": "zo_cover"},
    "p01": {"art": "zo_dream",
            "talk": [{"who": "zizo", "start": "«يلا", "end": "بسرعة!»"}]},
    "p02": {"art": "zo_count",
            "talk": [{"who": "zain", "start": "«خمسة...", "end": "انطلق!»"}],
            "sfx": [{"marker": "شششش!", "kind": "blow"}]},
    "p03": {"art": "zo_stars",
            "talk": [{"who": "zain", "start": "«النجوم", "end": "أوي!»"},
                     {"who": "salma", "start": "«ما", "end": "أحلاها!»"}]},
    "p04": {"art": "zo_moon",
            "talk": [{"who": "zain", "start": "«إحنا", "end": "الريشة!»"}]},
    "p05": {"art": "zo_earth",
            "talk": [{"who": "salma", "start": "«بص!", "end": "وجميلة!»"}]},
    "p06": {"art": "zo_planets",
            "talk": [{"who": "star", "start": "«أهلًا", "end": "أصحابي!»"}]},
    "p07": {"art": "zo_return",
            "talk": [{"who": "zizo", "start": "«وقت", "end": "أصحابي!»"},
                     {"who": "zizo", "start": "«تصبحوا", "end": "خير!»"}]},
    "p08": {"art": "zo_wake"},
}},
"a7_museum_statue": {"ambience": "calm", "pages": {
    "title": {"art": "mu_cover"},
    "p01": {"art": "mu_trip",
            "talk": [{"who": "teacher", "start": "«خليكوا", "end": "ولاد»."}]},
    "p02": {"art": "mu_lost"},
    "p03": {"art": "mu_hall", "beats": [{"marker": "بص", "art": "mu_awake"}],
            "talk": [{"who": "scribe", "start": "«اتفضل", "end": "بني!»"}]},
    "p04": {"art": "mu_smile",
            "talk": [{"who": "scribe", "start": "«ما", "end": "الطيبين»."}]},
    "p05": {"art": "mu_name",
            "talk": [{"who": "scribe", "start": "«أنا", "end": "اسمك!»"}]},
    "p06": {"art": "mu_learn",
            "talk": [{"who": "yassin", "start": "«إنتو", "end": "الكتابة!»"},
                     {"who": "scribe", "start": "«واخترعنا", "end": "كبيرة»."}]},
    "p07": {"art": "mu_back",
            "talk": [{"who": "scribe", "start": "«بس", "end": "عليك»."}]},
    "p08": {"art": "mu_found",
            "talk": [{"who": "teacher", "start": "«كنا", "end": "ياسين!»"}]},
    "p09": {"art": "mu_sorry",
            "talk": [{"who": "yassin", "start": "«أنا", "end": "أتأخر»."}]},
    "p10": {"art": "mu_end",
            "talk": [{"who": "yassin", "start": "«التماثيل", "end": "حكايات!»"}]},
}},
}
GIDS = {"a7_lost_shoe": "g047", "a7_who_drew_wall": "g048",
        "a7_memo_supermarket": "g049", "a7_first_school_day": "g050",
        "a7_power_cut_party": "g051", "a7_microbus_bag": "g052",
        "a7_pyramid_treasure": "g065", "a7_detective_memo": "g066",
        "a7_rocket_zizo": "g067", "a7_museum_statue": "g068"}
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
                 "audioDir": "ar", "sourceCsv": "STORIES_A7_SCRIPTS.md (v2)",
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
