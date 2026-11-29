#!/usr/bin/env python3
"""build_a3.py — build story.json for the A3-section stories of the 90 from
Claude's v2 scripts (STORIES_A3_SCRIPTS.md, texts VERBATIM; only trailing
markdown separators / production markers are stripped). Estimated timings
first; tools/make_timings.py then replaces them with measured ones once the
recorded clips sit in <story>/ar/.

Based on build_a4.py (corrected format "rehlaty-book-story/1", ambience
only from {wind, well, calm, forest}, timingsSource "estimated"). A3 has no
song stories, so no SONG_STORIES set.
Usage: python3 build_a3.py --scripts <STORIES_A3_SCRIPTS.md> --out <assets/book_stories_90>
"""
import argparse, json, re
from pathlib import Path

FORMAT = "rehlaty-book-story/1"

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
            "durationMs": t + 500, "timingsSource": "estimated", "words": words}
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
"a3_layla_wolf": {"ambience": "forest", "pages": {
    "title": {"art": "lw_cover"},
    "p01": {"art": "lw_home"},
    "p02": {"art": "lw_forest",
            "talk": [{"who": "wolf", "start": "رايحة", "end": "ليلى؟»"}]},
    "p03": {"art": "lw_cottage"},
    "p04": {"art": "lw_bed",
            "talk": [{"who": "layla", "start": "تيتة!", "end": "النهارده!»"}]},
    "p05": {"art": "lw_ears",
            "talk": [{"who": "wolf", "start": "عشان", "end": "أسمعك»."}]},
    "p06": {"art": "lw_shout",
            "talk": [{"who": "layla", "start": "ده", "end": "الذئب!»"}]},
    "p07": {"art": "lw_rescue"},
    "p08": {"art": "lw_lesson",
            "talk": [{"who": "layla", "start": "أنا", "end": "وصيتك»."}]},
}},
"a3_little_mermaid": {"ambience": "wind", "pages": {
    "title": {"art": "mr_cover"},
    "p01": {"art": "mr_sea"},
    "p02": {"art": "mr_shore",
            "talk": [{"who": "mermaid", "start": "نفسي", "end": "قريب!»"}]},
    "p03": {"art": "mr_storm",
            "sfx": [{"marker": "بيتقلب", "kind": "splash"}]},
    "p04": {"art": "mr_fog"},
    "p05": {"art": "mr_witch",
            "talk": [{"who": "mermaid", "start": "نفسي", "end": "اليابسة»."},
                     {"who": "witch", "start": "هديك", "end": "مقابلهم»."}]},
    "p06": {"art": "mr_legs"},
    "p07": {"art": "mr_sad"},
    "p08": {"art": "mr_rescue",
            "beats": [{"marker": "رمته", "art": "mr_throw"}],
            "sfx": [{"marker": "رمته", "kind": "splash"}]},
    "p09": {"art": "mr_return",
            "talk": [{"who": "witch", "start": "يا", "end": "الحقيقي»."}]},
    "p10": {"art": "mr_sing"},
}},
"a3_jack_beanstalk": {"ambience": "forest", "pages": {
    "title": {"art": "jk_cover"},
    "p01": {"art": "jk_home"},
    "p02": {"art": "jk_beans"},
    "p03": {"art": "jk_stalk",
            "talk": [{"who": "karim", "start": "يا", "end": "فوق!»"}]},
    "p04": {"art": "jk_castle"},
    "p05": {"art": "jk_giant",
            "sfx": [{"marker": "خررر!", "kind": "snore"}]},
    "p06": {"art": "jk_run",
            "talk": [{"who": "giant", "start": "هات", "end": "دجاجتي!»"}]},
    "p07": {"art": "jk_chop"},
    "p08": {"art": "jk_share"},
}},
"a3_aladdin": {"ambience": "calm", "pages": {
    "title": {"art": "al_cover"},
    "p01": {"art": "al_market"},
    "p02": {"art": "al_mountain",
            "talk": [{"who": "wizard", "start": "أنا", "end": "عمك!»"},
                     {"who": "wizard", "start": "ادخل", "end": "فلوس»."}]},
    "p03": {"art": "al_cave",
            "talk": [{"who": "karim", "start": "أنا", "end": "وبس»."}]},
    "p04": {"art": "al_dark",
            "talk": [{"who": "wizard", "start": "هاته", "end": "الأول!»"}]},
    "p05": {"art": "al_genie",
            "talk": [{"who": "genie", "start": "أنا", "end": "أمنية»."}],
            "sfx": [{"marker": "ظهر", "kind": "sparkle"}]},
    "p06": {"art": "al_home",
            "talk": [{"who": "karim", "start": "أنا", "end": "هنا»."}]},
    "p07": {"art": "al_school"},
    "p08": {"art": "al_trader",
            "talk": [{"who": "wizard", "start": "مصابيح", "end": "بجديد!»"}]},
    "p09": {"art": "al_swap",
            "talk": [{"who": "karim", "start": "عندي", "end": "أحلى!»"}]},
    "p10": {"art": "al_wish"},
}},
"a3_frog_prince": {"ambience": "well", "pages": {
    "title": {"art": "fr_cover"},
    "p01": {"art": "fr_nile"},
    "p02": {"art": "fr_ball",
            "talk": [{"who": "frog", "start": "أنا", "end": "أصحاب»."}],
            "sfx": [{"marker": "بلوب!", "kind": "splash"}]},
    "p03": {"art": "fr_fetch"},
    "p04": {"art": "fr_door",
            "talk": [{"who": "frog", "start": "يا", "end": "بوعدك!»"}]},
    "p05": {"art": "fr_table"},
    "p06": {"art": "fr_friend",
            "talk": [{"who": "salma", "start": "تعالى", "end": "وعدي»."}]},
    "p07": {"art": "fr_prince",
            "talk": [{"who": "karim", "start": "ساحر", "end": "بلطف»."}]},
    "p08": {"art": "fr_play"},
}},
"a3_hare_tortoise": {"ambience": "forest", "pages": {
    "title": {"art": "ht_cover"},
    "p01": {"art": "ht_field",
            "talk": [{"who": "rabbit", "start": "أنا", "end": "بكتير!»"}]},
    "p02": {"art": "ht_start",
            "talk": [{"who": "tortoise", "start": "تعالى", "end": "أرنب!»"}]},
    "p03": {"art": "ht_race"},
    "p04": {"art": "ht_walk"},
    "p05": {"art": "ht_sleep",
            "sfx": [{"marker": "زززز...", "kind": "snore"}]},
    "p06": {"art": "ht_pass"},
    "p07": {"art": "ht_win",
            "talk": [{"who": "rabbit", "start": "ياااي!", "end": "ياااي!»"}]},
}},
"a3_sultan_firefighter": {"ambience": "calm", "pages": {
    "title": {"art": "ff_cover"},
    "p01": {"art": "ff_station"},
    "p02": {"art": "ff_call",
            "talk": [{"who": "lion", "start": "أنا", "end": "جاي!»"}]},
    "p03": {"art": "ff_hose",
            "sfx": [{"marker": "طلعت", "kind": "splash"}]},
    "p04": {"art": "ff_safe"},
    "p05": {"art": "ff_out",
            "sfx": [{"marker": "ششششش!", "kind": "blow"}]},
    "p06": {"art": "ff_thanks",
            "talk": [{"who": "rabbit", "start": "شكرًا", "end": "شجاع!»"}]},
    "p07": {"art": "ff_lesson",
            "talk": [{"who": "lion", "start": "لو", "end": "الكبار!»"}]},
}},
"a3_sultan_pizza": {"ambience": "calm", "pages": {
    "title": {"art": "pz_cover"},
    "p01": {"art": "pz_chef"},
    "p02": {"art": "pz_dough",
            "talk": [{"who": "lion", "start": "العجينة", "end": "وجميلة!»"}]},
    "p03": {"art": "pz_carrot",
            "talk": [{"who": "rabbit", "start": "أنا", "end": "البيتزا!»"}]},
    "p04": {"art": "pz_cheese",
            "talk": [{"who": "memo", "start": "أنا", "end": "جبنة!»"},
                     {"who": "mouse", "start": "وأنا", "end": "كمان!»"}]},
    "p05": {"art": "pz_oven"},
    "p06": {"art": "pz_ready",
            "talk": [{"who": "lion", "start": "يلا", "end": "الكل!»"}],
            "sfx": [{"marker": "دينج!", "kind": "pop"}]},
    "p07": {"art": "pz_share"},
}},
"a3_sultan_colors": {"ambience": "forest", "pages": {
    "title": {"art": "cl_cover"},
    "p01": {"art": "cl_game",
            "talk": [{"who": "lion", "start": "يلا", "end": "لونه!»"}]},
    "p02": {"art": "cl_red",
            "talk": [{"who": "rabbit", "start": "أحمر!", "end": "حمرا!»"}]},
    "p03": {"art": "cl_yellow",
            "talk": [{"who": "memo", "start": "أصفر!", "end": "صفرا!»"}]},
    "p04": {"art": "cl_green",
            "talk": [{"who": "monkey", "start": "أخضر!", "end": "خضرا!»"}]},
    "p05": {"art": "cl_purple",
            "talk": [{"who": "elephant", "start": "بنفسجي!", "end": "بنفسجي!»"}]},
    "p06": {"art": "cl_blue",
            "talk": [{"who": "lion", "start": "أزرق!", "end": "زرقا!»"}]},
    "p07": {"art": "cl_rainbow"},
}},
"a3_proud_animals": {"ambience": "forest", "pages": {
    "title": {"art": "pa_cover"},
    "p01": {"art": "pa_nest"},
    "p02": {"art": "pa_camel",
            "talk": [{"who": "bird", "start": "ساعدني", "end": "جمل!»"},
                     {"who": "camel", "start": "أنا", "end": "ومشغول!»"}]},
    "p03": {"art": "pa_peacock",
            "talk": [{"who": "bird", "start": "ساعدني", "end": "طاووس!»"},
                     {"who": "peacock", "start": "أنا", "end": "ريشي!»"}]},
    "p04": {"art": "pa_monkey",
            "talk": [{"who": "bird", "start": "ساعدني", "end": "قرد!»"},
                     {"who": "monkey", "start": "أنا", "end": "بلعب!»"}]},
    "p05": {"art": "pa_lion",
            "talk": [{"who": "lion", "start": "ما", "end": "معاكي!»"}]},
    "p06": {"art": "pa_meeting",
            "talk": [{"who": "lion", "start": "المساعدة", "end": "حد!»"}]},
    "p07": {"art": "pa_sorry"},
    "p08": {"art": "pa_song"},
}},
}
GIDS = {"a3_layla_wolf": "g016", "a3_little_mermaid": "g017",
        "a3_jack_beanstalk": "g018", "a3_aladdin": "g019",
        "a3_frog_prince": "g020", "a3_hare_tortoise": "g022",
        "a3_sultan_firefighter": "g036", "a3_sultan_pizza": "g037",
        "a3_sultan_colors": "g038", "a3_proud_animals": "g039"}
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
        story = {"format": FORMAT, "id": sid, "title": src["title"],
                 "lang": "ar", "dir": "rtl", "narrator": "Aoede (الراوي)",
                 "audioDir": "ar", "sourceCsv": "STORIES_A3_SCRIPTS.md (v2)",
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
