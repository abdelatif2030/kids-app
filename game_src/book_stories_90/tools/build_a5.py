#!/usr/bin/env python3
"""build_a5.py — build story.json for the A5-section stories of the 90 from
Claude's v2 scripts (STORIES_A5_SCRIPTS.md, texts VERBATIM; only trailing
markdown separators / production markers are stripped). Estimated timings
first; tools/make_timings.py then replaces them with measured ones once the
recorded clips sit in <story>/ar/.
Adapted from tools/build_a1.py: format is rehlaty-book-story/1 (what
test_story.py asserts), ambiences limited to the test's {wind, well, calm},
and talk ranges support startSkip (nth occurrence of the start marker).
Usage: python3 build_a5.py --scripts <STORIES_A5_SCRIPTS.md> --out <assets/book_stories_90>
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
            occ = [i for i in range(after, len(words)) if r["start"] in words[i]["w"]]
            if not occ:
                raise ValueError(f"talk start {r['start']!r} not found in {pid}")
            frm = occ[min(r.get("startSkip", 0), len(occ) - 1)]
            occ2 = [i for i in range(frm, len(words)) if r["end"] in words[i]["w"]]
            if not occ2:
                raise ValueError(f"talk end {r['end']!r} not found in {pid}")
            to = occ2[min(r.get("endSkip", 0), len(occ2) - 1)]
            talk.append({"who": r["who"], "from": frm, "to": to})
            after = to
        page["talk"] = talk
    if "sfx" in plan:
        page["sfx"] = [{"at": find(words, s["marker"]), "kind": s["kind"]}
                       for s in plan["sfx"]]
    return page

PLANS = {
"a5_crow_fox": {"ambience": "wind", "pages": {
    "title": {"art": "cx_cover"},
    "p01": {"art": "cx_tree"},
    "p02": {"art": "cx_perch", "talk": [{"who": "crow", "start": "دي", "end": "وأتبسط!»"}]},
    "p03": {"art": "cx_fox", "talk": [{"who": "fox", "start": "لازم", "end": "طريقة!»"}]},
    "p04": {"art": "cx_flatter", "talk": [{"who": "fox", "start": "صباح", "end": "حياتي!»"}]},
    "p05": {"art": "cx_praise", "talk": [{"who": "fox", "start": "وريشك", "end": "حلوة!»"}]},
    "p06": {"art": "cx_sing", "beats": [{"marker": "وقعت", "art": "cx_fall"}],
            "talk": [{"who": "crow", "start": "كااا", "end": "كااا!»"}],
            "sfx": [{"marker": "كااا", "kind": "chirp"}]},
    "p07": {"art": "cx_run", "talk": [{"who": "fox", "start": "شكرًا", "end": "غراب!»"}]},
    "p08": {"art": "cx_lesson"},
}},
"a5_sinbad": {"ambience": "wind", "pages": {
    "title": {"art": "snd_cover"},
    "p01": {"art": "sb_ship"},
    "p02": {"art": "sb_whale", "beats": [{"marker": "اتحركت", "art": "sb_whale_move"}],
            "sfx": [{"marker": "هزّتهم", "kind": "splash"}]},
    "p03": {"art": "sb_escape", "talk": [{"who": "sinbad", "start": "الدنيا", "end": "عجايب!»"}]},
    "p04": {"art": "sb_storm"},
    "p05": {"art": "sb_egg"},
    "p06": {"art": "sb_fly", "talk": [{"who": "sinbad", "start": "يا", "end": "سلام!»"}]},
    "p07": {"art": "sb_valley"},
    "p08": {"art": "sb_traders"},
    "p09": {"art": "sb_home"},
    "p10": {"art": "sb_end", "talk": [{"who": "sinbad", "start": "في", "end": "حاجة»."}]},
}},
"a5_happy_prince": {"ambience": "wind", "pages": {
    "title": {"art": "hp_cover"},
    "p01": {"art": "hp_statue"},
    "p02": {"art": "hp_swallow"},
    "p03": {"art": "hp_tears", "talk": [{"who": "prince", "start": "أنا", "end": "حزين»."}],
            "sfx": [{"marker": "قطرة.", "kind": "drip"}]},
    "p04": {"art": "hp_ruby1", "talk": [{"who": "prince", "start": "خد", "end": "مريض»."}]},
    "p05": {"art": "hp_ruby2", "talk": [{"who": "prince", "start": "خد", "end": "للنار»."}]},
    "p06": {"art": "hp_flower", "talk": [{"who": "swallow", "start": "هفضل", "end": "معاك»."}]},
    "p07": {"art": "hp_gold", "beats": [{"marker": "بقى", "art": "hp_grey"}],
            "talk": [{"who": "prince", "start": "خد", "end": "الفقراء»."}]},
    "p08": {"art": "hp_winter",
            "talk": [{"who": "swallow", "start": "يا", "end": "دافية»."},
                     {"who": "prince", "start": "روح،", "end": "صاحبي»."}]},
    "p09": {"art": "hp_spring"},
    "p10": {"art": "hp_return"},
}},
"a5_pinocchio": {"ambience": "calm", "pages": {
    "title": {"art": "pn_cover"},
    "p01": {"art": "pn_workshop"},
    "p02": {"art": "pn_school", "talk": [{"who": "geppetto", "start": "يا", "end": "وتتعلم»."}]},
    "p03": {"art": "pn_theatre", "talk": [{"who": "fox", "start": "تعالى", "end": "هتتبسط!»"}]},
    "p04": {"art": "pn_lie", "beats": [{"marker": "أنفه", "art": "pn_nose"}],
            "talk": [{"who": "geppetto", "start": "كنت", "end": "بينوكيو؟»"},
                     {"who": "pinocchio", "start": "كنت", "end": "المدرسة!»"}],
            "sfx": [{"marker": "أنفه", "kind": "pop"}]},
    "p05": {"art": "pn_longnose",
            "talk": [{"who": "pinocchio", "start": "والله", "end": "المدرسة!»"}],
            "sfx": [{"marker": "فطول", "kind": "pop"}]},
    "p06": {"art": "pn_sorry", "beats": [{"marker": "ورجع", "art": "pn_normal"}],
            "talk": [{"who": "pinocchio", "start": "أنا", "end": "العرايس»."}]},
    "p07": {"art": "pn_good"},
    "p08": {"art": "pn_real", "talk": [{"who": "geppetto", "start": "إنت", "end": "شاطر!»"}]},
}},
"a5_red_hen": {"ambience": "wind", "pages": {
    "title": {"art": "rh_cover"},
    "p01": {"art": "rh_find"},
    "p02": {"art": "rh_plant",
            "talk": [{"who": "hen", "start": "مين", "end": "أزرعها؟»"},
                     {"who": "hen", "start": "هزرعها", "end": "هزرعها!»"}],
            "sfx": [{"marker": "مين", "kind": "cluck"}]},
    "p03": {"art": "rh_harvest",
            "talk": [{"who": "hen", "start": "مين", "end": "أحصدها؟»"},
                     {"who": "hen", "start": "هحصدها", "end": "هحصدها!»"}]},
    "p04": {"art": "rh_mill",
            "talk": [{"who": "hen", "start": "مين", "end": "أطحنها؟»"},
                     {"who": "hen", "start": "هطحنها", "end": "هطحنها!»"}]},
    "p05": {"art": "rh_bake",
            "talk": [{"who": "hen", "start": "مين", "end": "وأخبزها؟»"},
                     {"who": "hen", "start": "هخبزها", "end": "هخبزها!»"}]},
    "p06": {"art": "rh_bread", "talk": [{"who": "hen", "start": "مين", "end": "ياكله؟»"}]},
    "p07": {"art": "rh_share", "talk": [{"who": "hen", "start": "اللي", "end": "ياكل!»"}]},
}},
"a5_turtle_ducks": {"ambience": "wind", "pages": {
    "title": {"art": "td_cover"},
    "p01": {"art": "td_lake"},
    "p02": {"art": "td_dry", "talk": [{"who": "duck", "start": "هنروح", "end": "سلحفاة!»"}]},
    "p03": {"art": "td_stick"},
    "p04": {"art": "td_warn", "talk": [{"who": "duck", "start": "طيري", "end": "حصل!»"}]},
    "p05": {"art": "td_fly"},
    "p06": {"art": "td_kids", "talk": [{"who": "turtle", "start": "أيوه!", "end": "بطير!»"}]},
    "p07": {"art": "td_fall", "beats": [{"marker": "ونزلت", "art": "td_lake2"}],
            "sfx": [{"marker": "ونزلت", "kind": "splash"}]},
    "p08": {"art": "td_sorry", "talk": [{"who": "turtle", "start": "أنا", "end": "وعدي!»"}]},
}},
"a5_song_please": {"ambience": "calm", "song": True, "pages": {
    "title": {"art": "sp_cover"},
    "p01": {"art": "sp_please", "talk": [{"who": "salma", "start": "لو", "end": "نقولها!"}]},
    "p02": {"art": "sp_thanks", "talk": [{"who": "zain", "start": "شكرًا", "end": "حاجة!"}]},
    "p03": {"art": "sp_fadlak", "talk": [{"who": "salma", "start": "من", "end": "حاجة!"}]},
    "p04": {"art": "sp_sorry", "talk": [{"who": "zain", "start": "آسف", "end": "نعتذر!"}]},
    "p05": {"art": "sp_greet", "talk": [{"who": "salma", "start": "صباح", "end": "الناس!"}]},
    "p06": {"art": "sp_tafaddal", "talk": [{"who": "zain", "start": "اتفضل،", "end": "لحد!"}]},
    "p07": {"art": "sp_all", "talk": [{"who": "salma", "start": "سمحت", "end": "وآسف!"}]},
}},
"a5_song_week": {"ambience": "calm", "song": True, "pages": {
    "title": {"art": "swk_cover"},
    "p01": {"art": "sw_sun", "talk": [{"who": "zain", "start": "أحد", "startSkip": 1, "end": "أحد!"}]},
    "p02": {"art": "sw_draw", "talk": [{"who": "salma", "start": "اتنين", "end": "اتنين!"}]},
    "p03": {"art": "sw_run", "talk": [{"who": "zain", "start": "تلات", "end": "تلات!"}]},
    "p04": {"art": "sw_read", "talk": [{"who": "salma", "start": "أربع", "startSkip": 1, "end": "أربع!"}]},
    "p05": {"art": "sw_grandma", "talk": [{"who": "zain", "start": "خميس", "startSkip": 1, "end": "خميس!"}]},
    "p06": {"art": "sw_family", "talk": [{"who": "salma", "start": "جمعة", "startSkip": 1, "end": "جمعة!"}]},
    "p07": {"art": "sw_garden", "talk": [{"who": "zain", "start": "سبت", "startSkip": 1, "end": "سبت!"}]},
}},
"a5_apology": {"ambience": "calm", "pages": {
    "title": {"art": "ap_cover"},
    "p01": {"art": "ap_play"},
    "p02": {"art": "ap_spill", "beats": [{"marker": "فوقعت", "art": "ap_spill2"}]},
    "p03": {"art": "ap_cry", "talk": [{"who": "dina", "start": "رسمتي!", "end": "رسمتي!»"}]},
    "p04": {"art": "ap_corner"},
    "p05": {"art": "ap_mama",
            "talk": [{"who": "mama", "start": "مالك", "end": "سلمى؟»"},
                     {"who": "mama", "start": "الاعتذار", "end": "حبيبتي»."}]},
    "p06": {"art": "ap_sorry", "talk": [{"who": "salma", "start": "أنا", "end": "تاني؟»"}]},
    "p07": {"art": "ap_redraw", "talk": [{"who": "dina", "start": "تمام!", "end": "تمام!»"}]},
    "p08": {"art": "ap_hang"},
}},
"a5_sharing_toy": {"ambience": "calm", "pages": {
    "title": {"art": "st_cover"},
    "p01": {"art": "st_car", "talk": [{"who": "zain", "start": "بيييب", "end": "بيييب!»"}]},
    "p02": {"art": "st_mine", "talk": [{"who": "zain", "start": "دي", "end": "بيها!»"}]},
    "p03": {"art": "st_ask",
            "talk": [{"who": "salma", "start": "ممكن", "end": "معاك؟»"},
                     {"who": "zain", "start": "لا!", "end": "أنا!»"}]},
    "p04": {"art": "st_alone"},
    "p05": {"art": "st_call", "talk": [{"who": "zain", "start": "سلمى!", "end": "سوا!»"}]},
    "p06": {"art": "st_together",
            "talk": [{"who": "zain", "start": "دورك...", "end": "دوري..."},
                     {"who": "salma", "start": "شكرًا", "end": "زين!»"},
                     {"who": "zain", "start": "العفو", "end": "سلمى!»"}]},
    "p07": {"art": "st_happy"},
}},
}
GIDS = {"a5_crow_fox": "g023", "a5_sinbad": "g024", "a5_happy_prince": "g025",
        "a5_pinocchio": "g026", "a5_red_hen": "g027", "a5_turtle_ducks": "g028",
        "a5_song_please": "g063", "a5_song_week": "g064",
        "a5_apology": "g074", "a5_sharing_toy": "g079"}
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
                 "audioDir": "ar", "sourceCsv": "STORIES_A5_SCRIPTS.md (v2)",
                 "endText": END_TEXT, "endArt": plan["pages"]["title"]["art"],
                 "pages": pages}
        if plan.get("song"):
            story["song"] = True
        d = out_root / sid
        d.mkdir(parents=True, exist_ok=True)
        (d / "story.json").write_text(json.dumps(story, ensure_ascii=False, indent=1),
                                      encoding="utf-8")
        print(f"wrote {d}/story.json: {len(pages)} pages, "
              f"{sum(len(p['words']) for p in pages)} words")

if __name__ == "__main__":
    main()
