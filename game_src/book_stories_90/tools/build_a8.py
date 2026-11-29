#!/usr/bin/env python3
"""build_a8.py — build story.json for the A8-section stories of the 90 from
Claude's v2 scripts (STORIES_A8_SCRIPTS.md, texts VERBATIM; only trailing
markdown separators / production markers are stripped). Estimated timings
first; tools/make_timings.py then replaces them with measured ones once the
recorded clips sit in <story>/ar/.
Interactive stories (choose_space) carry page.choice / page.next exactly
like the a8_choose_forest pilot. choose_forest + drop_water are NOT built
here — they already exist as pilots and are rebuilt on the A8 takes by
replacing their clips and re-running make_timings.py.
Usage: python3 build_a8.py --scripts <STORIES_A8_SCRIPTS.md> --out <assets/book_stories_90>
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
    if "choice" in plan:
        page["choice"] = plan["choice"]
    if "next" in plan:
        page["next"] = plan["next"]
    return page

PLANS = {
"a8_train_aswan": {"ambience": "wind", "pages": {
    "title": {"art": "tr_cover"},
    "p01": {"art": "tr_board",
            "beats": [{"marker": "أسرع", "art": "tr_move"}],
            "sfx": [{"marker": "توت", "kind": "blow"}, {"marker": "تشك", "kind": "knock"}]},
    "p02": {"art": "tr_window",
            "beats": [{"marker": "النيل", "art": "tr_nile"}]},
    "p03": {"art": "tr_station",
            "talk": [{"who": "zain", "start": "ريحة", "end": "أوي!»"}]},
    "p04": {"art": "tr_minya",
            "talk": [{"who": "salma", "start": "بابا،", "end": "إيه؟»"}]},
    "p05": {"art": "tr_game",
            "talk": [{"who": "zain", "start": "أنا", "end": "حمرا!»"}]},
    "p06": {"art": "tr_night",
            "beats": [{"marker": "وصلنا", "art": "tr_arrive"}],
            "sfx": [{"marker": "تشك", "kind": "knock"}]},
    "p07": {"art": "tr_aswan",
            "talk": [{"who": "zain", "start": "يا", "end": "الصور!»"}]},
    "p08": {"art": "tr_end"},
}},
"a8_choose_space": {"ambience": "wind", "pages": {
    "title": {"art": "cs_cover"},
    "p01": {"art": "cs_ship",
            "talk": [{"who": "zain", "start": "يلا", "end": "الفضاء!»"}]},
    "p02": {"art": "cs_stars",
            "beats": [{"marker": "نداء", "art": "cs_call"}]},
    "p03": {"art": "cs_fork"},
    "p04": {"art": "cs_fork",
            "choice": {"options": [{"label": "كوكب الجليد", "goto": "p05"},
                                    {"label": "كوكب الغابة", "goto": "p07"}]}},
    "p05": {"art": "cs_ice",
            "talk": [{"who": "beep", "start": "أنا", "end": "دفا!»"}]},
    "p06": {"art": "cs_warm", "next": "p09",
            "talk": [{"who": "beep", "start": "شكرًا", "end": "أصحابي!»"}]},
    "p07": {"art": "cs_jungle",
            "talk": [{"who": "plant", "start": "أنا", "end": "عطشانة!»"}]},
    "p08": {"art": "cs_bloom", "next": "p09"},
    "p09": {"art": "cs_return",
            "talk": [{"who": "najma", "start": "برافو", "end": "ساعدتم!»"}]},
    "p10": {"art": "cs_home"},
    "p11": {"art": "cs_end"},
}},
"a8_lost_robot": {"ambience": "calm", "pages": {
    "title": {"art": "lr_cover"},
    "p01": {"art": "lr_lost",
            "sfx": [{"marker": "بيب!", "kind": "chirp"}]},
    "p02": {"art": "lr_dark",
            "talk": [{"who": "beep", "start": "بيب!", "end": "بيتي»."}],
            "sfx": [{"marker": "بيب!", "kind": "chirp"}]},
    "p03": {"art": "lr_meet",
            "talk": [{"who": "omar", "start": "إنت", "end": "مين؟»"},
                     {"who": "beep", "start": "أنا", "end": "ضايع»."},
                     {"who": "omar", "start": "«ما", "end": "هساعدك»."}]},
    "p04": {"art": "lr_clue",
            "talk": [{"who": "beep", "start": "فيه", "end": "صغيرة»."}]},
    "p05": {"art": "lr_search",
            "talk": [{"who": "omar", "start": "شفتي", "end": "صغيرة؟»"}]},
    "p06": {"art": "lr_found"},
    "p07": {"art": "lr_home",
            "beats": [{"marker": "نورت", "art": "lr_glow"}],
            "talk": [{"who": "beep", "start": "بيب!", "end": "عليك!»"}]},
    "p08": {"art": "lr_end"},
}},
"a8_desert_stars": {"ambience": "wind", "pages": {
    "title": {"art": "ds_cover"},
    "p01": {"art": "ds_arrive"},
    "p02": {"art": "ds_fire"},
    "p03": {"art": "ds_quiet",
            "talk": [{"who": "salma", "start": "الصحرا", "end": "أوي!»"},
                     {"who": "zain", "start": "سمعت", "end": "الرمل!»"}]},
    "p04": {"art": "ds_stars",
            "talk": [{"who": "zain", "start": "أنا", "end": "بتلمع!»"}]},
    "p05": {"art": "ds_ancient",
            "beats": [{"marker": "نجمة", "art": "ds_bright"}]},
    "p06": {"art": "ds_dipper"},
    "p07": {"art": "ds_north",
            "talk": [{"who": "salma", "start": "ودي؟»", "end": "ودي؟»"}]},
    "p08": {"art": "ds_name",
            "talk": [{"who": "salma", "start": "«نجمة", "end": "الورد»،"},
                     {"who": "zain", "start": "نجمة", "end": "الصحرا»."}]},
    "p09": {"art": "ds_sleep"},
    "p10": {"art": "ds_dawn"},
}},
"a8_no_mocking": {"ambience": "calm", "pages": {
    "title": {"art": "nm_cover"},
    "p01": {"art": "nm_school"},
    "p02": {"art": "nm_laugh"},
    "p03": {"art": "nm_alone"},
    "p04": {"art": "nm_talk",
            "talk": [{"who": "salma", "start": "إنت", "end": "صوتك؟»"}]},
    "p05": {"art": "nm_think",
            "talk": [{"who": "memo", "start": "أنا", "end": "أزعله»."}]},
    "p06": {"art": "nm_sorry",
            "talk": [{"who": "memo", "start": "أنا", "end": "أقلدك»."}]},
    "p07": {"art": "nm_forgive",
            "talk": [{"who": "karim", "start": "شكرًا", "end": "سامحتك»."},
                     {"who": "memo", "start": "علّمني", "end": "لهجتك؟»"}]},
    "p08": {"art": "nm_word"},
    "p09": {"art": "nm_friends"},
    "p10": {"art": "nm_end"},
}},
"a8_honest_wallet": {"ambience": "calm", "pages": {
    "title": {"art": "hw_cover"},
    "p01": {"art": "hw_walk"},
    "p02": {"art": "hw_found"},
    "p03": {"art": "hw_tempt",
            "talk": [{"who": "mazen", "start": "الفلوس", "end": "اللعبة!»"}]},
    "p04": {"art": "hw_remember"},
    "p05": {"art": "hw_decide",
            "talk": [{"who": "mazen", "start": "هرجّعها", "end": "له!»"}]},
    "p06": {"art": "hw_knock",
            "sfx": [{"marker": "تك", "kind": "knock"}]},
    "p07": {"art": "hw_sabry"},
    "p08": {"art": "hw_gift",
            "talk": [{"who": "mazen", "start": "«ما", "end": "أمانة»."}]},
    "p09": {"art": "hw_school"},
    "p10": {"art": "hw_end"},
}},
"a8_brave_dark": {"ambience": "calm", "pages": {
    "title": {"art": "bd_cover"},
    "p01": {"art": "bd_fear",
            "talk": [{"who": "zain", "start": "سيبي", "end": "مفتوح!»"}]},
    "p02": {"art": "bd_dark"},
    "p03": {"art": "bd_monster",
            "talk": [{"who": "zain", "start": "ده...", "end": "وحش!»"}]},
    "p04": {"art": "bd_mama",
            "talk": [{"who": "zain", "start": "شفت", "end": "الكرسي!»"}]},
    "p05": {"art": "bd_reveal",
            "beats": [{"marker": "معطفك", "art": "bd_reveal"}]},
    "p06": {"art": "bd_calm"},
    "p07": {"art": "bd_stars"},
    "p08": {"art": "bd_end",
            "talk": [{"who": "zain", "start": "أنا", "end": "شجاع!»"}]},
}},
"a8_help_neighbor": {"ambience": "calm", "pages": {
    "title": {"art": "hn_cover"},
    "p01": {"art": "hn_intro"},
    "p02": {"art": "hn_bags"},
    "p03": {"art": "hn_help",
            "talk": [{"who": "zain", "start": "تعالى", "end": "هساعدك!»"},
                     {"who": "salma", "start": "وأنا", "end": "كمان!»"}]},
    "p04": {"art": "hn_door"},
    "p05": {"art": "hn_everyday",
            "talk": [{"who": "salma", "start": "تحب", "end": "يوم؟»"}]},
    "p06": {"art": "hn_soup"},
    "p07": {"art": "hn_happy"},
    "p08": {"art": "hn_end"},
}},
}
GIDS = {"a8_train_aswan": "g069", "a8_choose_space": "g071",
        "a8_lost_robot": "g072", "a8_desert_stars": "g073",
        "a8_no_mocking": "g075", "a8_honest_wallet": "g076",
        "a8_brave_dark": "g077", "a8_help_neighbor": "g078"}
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
                 "audioDir": "ar", "sourceCsv": "STORIES_A8_SCRIPTS.md (v2)",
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
