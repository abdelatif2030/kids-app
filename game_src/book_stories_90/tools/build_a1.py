#!/usr/bin/env python3
"""build_a1.py — build story.json for the A1-section stories of the 90 from
Claude's v2 scripts (STORIES_A1_SCRIPTS.md, texts VERBATIM; only trailing
markdown separators / production markers are stripped). Estimated timings
first; tools/make_timings.py then replaces them with measured ones once the
recorded clips sit in <story>/ar/.
Usage: python3 build_a1.py --scripts <STORIES_A1_SCRIPTS.md> --out <assets/book_stories_90>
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
"a1_wolf_kids": {"ambience": "forest", "pages": {
    "title": {"art": "wk_cover"},
    "p01": {"art": "wk_home", "talk": [{"who": "goat", "start": "أروح", "end": "أكل»."}]},
    "p02": {"art": "wk_rules", "talk": [{"who": "goat", "start": "تفتحوش", "end": "أنا»."}]},
    "p03": {"art": "wk_leave", "beats": [{"marker": "خبط", "art": "wk_knock1"}],
            "talk": [{"who": "wolf", "start": "افتحوا", "end": "ماما!»"}],
            "sfx": [{"marker": "خبط", "kind": "knock"}]},
    "p04": {"art": "wk_refuse", "talk": [{"who": "kidgoat", "start": "لا!", "end": "ورقيق!»"}]},
    "p05": {"art": "wk_honey", "beats": [{"marker": "رجع", "art": "wk_knock2"}],
            "talk": [{"who": "wolf", "start": "افتحوا", "end": "ماما!»"}],
            "sfx": [{"marker": "عسل", "kind": "drip"}, {"marker": "يخبط", "kind": "knock"}]},
    "p06": {"art": "wk_password", "talk": [{"who": "kidgoat", "start": "قول", "end": "السر!»"}]},
    "p07": {"art": "wk_shame", "beats": [{"marker": "رجعت", "art": "wk_return"}],
            "talk": [{"who": "kidgoat", "start": "إنت", "end": "الذئب!»"},
                     {"who": "goat", "start": "الجبنة", "end": "الحلوة!»"}]},
    "p08": {"art": "wk_safe", "talk": [{"who": "goat", "start": "إنتوا", "end": "أمان»."}]},
}},
"a1_clever_rabbit": {"ambience": "forest", "pages": {
    "title": {"art": "cr_cover"},
    "p01": {"art": "cr_field"},
    "p02": {"art": "cr_fox", "talk": [{"who": "fox", "start": "أنا", "end": "الدنيا!»"}]},
    "p03": {"art": "cr_meet", "talk": [{"who": "fox", "start": "هاكلك", "end": "أرنب!»"}]},
    "p04": {"art": "cr_idea", "talk": [{"who": "rabbit", "start": "استنى", "end": "هوريهالك»."}]},
    "p05": {"art": "cr_count", "talk": [{"who": "fox", "start": "واحد...", "end": "أربعة...»"}]},
    "p06": {"art": "cr_search", "talk": [{"who": "fox", "start": "فين", "end": "الكبيرة؟»"}]},
    "p07": {"art": "cr_hide", "talk": [{"who": "rabbit", "start": "هيهي", "end": "هيهي»."}]},
    "p08": {"art": "cr_end"},
}},
"a1_rabbit_lion_well": {"ambience": "forest", "pages": {
    "title": {"art": "rw_cover"},
    "p01": {"art": "rw_roar", "talk": [{"who": "lion", "start": "جرررر", "end": "جرررر!»"}],
            "sfx": [{"marker": "جرررر", "kind": "roar"}]},
    "p02": {"art": "rw_meeting"},
    "p03": {"art": "rw_volunteer", "talk": [{"who": "rabbit", "start": "أنا", "end": "الأسد."}]},
    "p04": {"art": "rw_wait", "talk": [{"who": "lion", "start": "فين", "end": "اتأخر؟»"}]},
    "p05": {"art": "rw_claim", "beats": [{"marker": "زأر", "art": "rw_lionask"}],
            "talk": [{"who": "rabbit", "start": "يا", "end": "منه!»"},
                     {"who": "lion", "start": "أسد", "end": "هو؟!»"}],
            "sfx": [{"marker": "زأر", "kind": "roar"}]},
    "p06": {"art": "rw_well", "talk": [{"who": "rabbit", "start": "هوريك", "end": "بنفسك»."}]},
    "p07": {"art": "rw_echo", "talk": [{"who": "lion", "start": "ده", "end": "التاني!»"},
                     {"who": "lion", "start": "جرررر", "end": "جرررر!»"}],
            "sfx": [{"marker": "وزأر", "kind": "roar"}]},
    "p08": {"art": "rw_splash", "talk": [{"who": "lion", "start": "الحقوني!", "end": "أطلع!»"}],
            "sfx": [{"marker": "بلووووب!", "kind": "splash"}]},
    "p09": {"art": "rw_splash", "beats": [{"marker": "أوعدكم", "art": "rw_promise"}],
            "talk": [{"who": "rabbit", "start": "هنساعدك", "end": "أبدًا»."},
                     {"who": "lion", "start": "أوعدكم!", "end": "الغابة»."}]},
    "p10": {"art": "rw_friends"},
}},
"a1_goldilocks": {"ambience": "forest", "pages": {
    "title": {"art": "gd_cover"},
    "p01": {"art": "gd_forest"},
    "p02": {"art": "gd_house", "beats": [{"marker": "فتحت", "art": "gd_enter"}],
            "sfx": [{"marker": "خبطت:", "kind": "knock"}]},
    "p03": {"art": "gd_soup", "beats": [{"marker": "مظبوطة!", "art": "gd_soup2"}]},
    "p04": {"art": "gd_chairs", "beats": [{"marker": "كراك!", "art": "gd_broken"}],
            "talk": [{"who": "goldie", "start": "أوه", "end": "أوه!»"}],
            "sfx": [{"marker": "كراك!", "kind": "knock"}]},
    "p05": {"art": "gd_beds", "sfx": [{"marker": "زززز.", "kind": "snore"}]},
    "p06": {"art": "gd_return",
            "talk": [{"who": "bearpapa", "start": "مين", "end": "شوربتي؟»"},
                     {"who": "bearmama", "start": "مين", "end": "كرسيّ؟»"},
                     {"who": "bearbaby", "start": "ومين", "end": "سريري؟»"}]},
    "p07": {"art": "gd_sorry",
            "talk": [{"who": "goldie", "start": "آسفة", "end": "إذن!»"}]},
}},
"a1_big_carrot": {"ambience": "forest", "pages": {
    "title": {"art": "bc_cover"},
    "p01": {"art": "bc_seed", "beats": [{"marker": "وكبرت...", "art": "bc_grown"}],
            "talk": [{"who": "gedo", "start": "كبري", "end": "كبري!»"}]},
    "p02": {"art": "bc_pull1", "talk": [{"who": "gedo", "start": "سلام!", "end": "وأطلعها!»"}]},
    "p03": {"art": "bc_pull2", "talk": [{"who": "gedo", "start": "تعالي", "end": "ساعديني!»"}]},
    "p04": {"art": "bc_pull3"},
    "p05": {"art": "bc_pull4", "talk": [{"who": "memo", "start": "ميو", "end": "ميو!»"}]},
    "p06": {"art": "bc_pop", "talk": [{"who": "salma", "start": "هاها", "end": "هاها!»"}],
            "sfx": [{"marker": "بووووف!", "kind": "pop"}]},
    "p07": {"art": "bc_soup"},
}},
"a1_sultan_doctor": {"ambience": "calm", "pages": {
    "title": {"art": "sd_cover"},
    "p01": {"art": "sd_intro", "talk": [{"who": "lion", "start": "النهارده", "end": "تعبان؟»"}]},
    "p02": {"art": "sd_rabbit",
            "talk": [{"who": "rabbit", "start": "كحّ", "end": "بيوجعني»."},
                     {"who": "lion", "start": "افتح", "end": "آآآ»."},
                     {"who": "rabbit", "start": "آآآآ", "end": "آآآآ»."},
                     {"who": "lion", "start": "ده", "end": "راحة»."}]},
    "p03": {"art": "sd_giraffe",
            "talk": [{"who": "giraffe", "start": "رقبتي", "end": "بتوجعني!»"},
                     {"who": "lion", "start": "ريّحي", "end": "دافية»."}]},
    "p04": {"art": "sd_elephant",
            "talk": [{"who": "elephant", "start": "بطني", "end": "بتوجعني!»"},
                     {"who": "lion", "start": "اقعد", "end": "بالنعناع»."}]},
    "p05": {"art": "sd_thanks",
            "talk": [{"who": "rabbit", "start": "شكرًا", "end": "سلطان!»"},
                     {"who": "lion", "start": "بحب", "end": "أصحابي»."}]},
    "p06": {"art": "sd_sneeze",
            "talk": [{"who": "lion", "start": "أتشي", "end": "أتشي!»", "endSkip": 1},
                     {"who": "lion", "start": "أنا", "end": "تعبان!»"}]},
    "p07": {"art": "sd_care"},
}},
"a1_cinderella": {"ambience": "calm", "pages": {
    "title": {"art": "cn_cover"},
    "p01": {"art": "cn_work"},
    "p02": {"art": "cn_fest", "beats": [{"marker": "قعدت", "art": "cn_alone"}]},
    "p03": {"art": "cn_alone", "beats": [{"marker": "ظهرت", "art": "cn_fairy"},
                                          {"marker": "حوّلت", "art": "cn_dress"}],
            "talk": [{"who": "ummkhair", "start": "تعيطيش", "end": "الفرح»."}]},
    "p04": {"art": "cn_ready", "talk": [{"who": "ummkhair", "start": "روحي", "end": "هيخلص»."}]},
    "p05": {"art": "cn_party"},
    "p06": {"art": "cn_party", "beats": [{"marker": "جريت", "art": "cn_run"}]},
    "p07": {"art": "cn_search", "talk": [{"who": "karim", "start": "أنا", "end": "صاحبتها!»"}]},
    "p08": {"art": "cn_fit"},
}},
}
GIDS = {"a1_wolf_kids": "g002", "a1_cinderella": "g009",
        "a1_clever_rabbit": "g040", "a1_rabbit_lion_well": "g029",
        "a1_goldilocks": "g013", "a1_big_carrot": "g021",
        "a1_sultan_doctor": "g035"}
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
    ap.add_argument("--only", default="",
                    help="comma-separated story ids to build (default: all). "
                         "Use it to avoid rewriting already-timed stories.")
    args = ap.parse_args()
    scripts = parse_scripts(args.scripts)
    out_root = Path(args.out)
    only = {s.strip() for s in args.only.split(",") if s.strip()}
    for sid, plan in PLANS.items():
        if only and sid not in only:
            continue
        src = scripts[GIDS[sid]]
        pages = [make_page("title", f"{sid}_title.mp3", plan["pages"]["title"]["art"],
                           plan["ambience"], src["title"], plan["pages"]["title"])]
        for pid in sorted(src["pages"]):
            pages.append(make_page(pid, f"{sid}_{pid}.mp3",
                                   plan["pages"][pid]["art"], plan["ambience"],
                                   src["pages"][pid], plan["pages"][pid]))
        story = {"format": "rehlaty-book-story/1", "id": sid, "title": src["title"],
                 "lang": "ar", "dir": "rtl", "narrator": "Aoede (الراوي)",
                 "audioDir": "ar", "sourceCsv": "STORIES_A1_SCRIPTS.md (v2)",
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
