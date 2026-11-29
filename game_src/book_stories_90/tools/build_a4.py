#!/usr/bin/env python3
"""build_a4.py — build story.json for the A4-section stories of the 90 from
Claude's v2 scripts (STORIES_A4_SCRIPTS.md, texts VERBATIM; only trailing
markdown separators / production markers are stripped). Estimated timings
first; tools/make_timings.py then replaces them with measured ones once the
recorded clips sit in <story>/ar/.

Fixes vs build_a1.py (per 2026-11-29 correction):
- format is "rehlaty-book-story/1" (what test_story.py asserts), NOT "rehlaty-book/1".
- ambience values only from {wind, well, calm, forest}.
- pages carry timingsSource "estimated" until make_timings upgrades them.
- the 9 song stories carry "song": true (chicks-chant pattern: generated
  pentatonic melody + beat-bounce on the current word; the recorded clips
  are cheerful reading, not sung, so highlighting is approximate by design).

Usage: python3 build_a4.py --scripts <STORIES_A4_SCRIPTS.md> --out <assets/book_stories_90>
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

# SONG stories: story.song = true -> generated melody + beat-bounce (chicks pattern).
SONG_STORIES = {"a4_song_fish", "a4_song_colors", "a4_song_numbers",
                "a4_song_letters", "a4_song_animals", "a4_song_wash_hands",
                "a4_song_body", "a4_song_family", "a4_song_morning_night"}

PLANS = {
"a4_sultan_mermaid": {"ambience": "wind", "pages": {
    "title": {"art": "sm_cover"},
    "p01": {"art": "sm_beach", "ambience": "wind",
            "talk": [{"who": "lion", "start": "يا", "end": "السمك!»"}]},
    "p02": {"art": "sm_song", "ambience": "calm",
            "talk": [{"who": "mermaid", "start": "أهلًا", "end": "معانا؟»"}],
            "sfx": [{"marker": "بيلمع", "kind": "sparkle"}]},
    "p03": {"art": "sm_afraid", "ambience": "calm",
            "beats": [{"marker": "وبص", "art": "sm_look"}],
            "talk": [{"who": "mermaid", "start": "إنت", "end": "تخاف»."},
                     {"who": "lion", "start": "أنا", "end": "كبير»."}]},
    "p04": {"art": "sm_teach", "ambience": "calm",
            "talk": [{"who": "mermaid", "start": "أنا", "end": "جنبك»."}]},
    "p05": {"art": "sm_splash", "ambience": "calm",
            "talk": [{"who": "lion", "start": "بتدغدغني!", "end": "هاها!»"}],
            "sfx": [{"marker": "رشّت", "kind": "splash"}]},
    "p06": {"art": "sm_swim", "ambience": "calm",
            "beats": [{"marker": "حرّك", "art": "sm_kick"}],
            "talk": [{"who": "mermaid", "start": "برافو", "end": "بتعوم!»"}]},
    "p07": {"art": "sm_happy", "ambience": "calm",
            "talk": [{"who": "lion", "start": "شكرًا", "end": "علّمتيني!»"}]},
    "p08": {"art": "sm_brave", "ambience": "wind",
            "talk": [{"who": "lion", "start": "أنا", "end": "شجاع!»"}]},
}},
"a4_song_fish": {"ambience": "calm", "pages": {
    "title": {"art": "sf_cover"},
    "p01": {"art": "sf_swim",
            "talk": [{"who": "fish", "start": "مرحبا!", "end": "مرحبا!", "endSkip": 1}],
            "sfx": [{"marker": "عوم!", "kind": "pop"}]},
    "p02": {"art": "sf_whale",
            "talk": [{"who": "fish", "start": "صباح", "end": "الخير!"}],
            "sfx": [{"marker": "بلوب", "kind": "pop"}]},
    "p03": {"art": "sf_shells",
            "talk": [{"who": "fish", "start": "هيهي", "end": "هيهي!"}],
            "sfx": [{"marker": "لفة!", "kind": "pop"}]},
    "p04": {"art": "sf_octopus",
            "talk": [{"who": "octopus", "start": "أنا", "end": "إيدين!"},
                     {"who": "fish", "start": "هاها!", "end": "هاها!"}],
            "sfx": [{"marker": "تمانية!", "kind": "pop"}]},
    "p05": {"art": "sf_bubbles",
            "talk": [{"who": "fish", "start": "بلوب", "end": "بلوب!"}],
            "sfx": [{"marker": "بلوب", "kind": "pop"}]},
    "p06": {"art": "sf_crab",
            "talk": [{"who": "crab", "start": "العبي", "end": "معايا!"}],
            "sfx": [{"marker": "تق!", "kind": "knock"}]},
    "p07": {"art": "sf_night",
            "talk": [{"who": "fish", "start": "تصبح", "end": "بحر!"}],
            "sfx": [{"marker": "ونامت.", "kind": "snore"}]},
}},
"a4_song_colors": {"ambience": "calm", "pages": {
    "title": {"art": "sc_cover"},
    "p01": {"art": "sc_intro"},
    "p02": {"art": "sc_red",
            "talk": [{"who": "memo", "start": "ميو!", "end": "ميو!"}],
            "sfx": [{"marker": "تفاح!", "kind": "pop"}]},
    "p03": {"art": "sc_yellow",
            "talk": [{"who": "memo", "start": "ميو!", "end": "ميو!"}],
            "sfx": [{"marker": "شمس!", "kind": "pop"}]},
    "p04": {"art": "sc_green",
            "talk": [{"who": "memo", "start": "ميو!", "end": "ميو!"}],
            "sfx": [{"marker": "شجر!", "kind": "pop"}]},
    "p05": {"art": "sc_blue",
            "talk": [{"who": "memo", "start": "ميو!", "end": "ميو!"}],
            "sfx": [{"marker": "موج!", "kind": "splash"}]},
    "p06": {"art": "sc_orange",
            "talk": [{"who": "memo", "start": "ميو!", "end": "ميو!"}],
            "sfx": [{"marker": "حلو!", "kind": "pop"}]},
    "p07": {"art": "sc_all",
            "talk": [{"who": "memo", "start": "ميو", "end": "ميو!"}]},
}},
"a4_song_numbers": {"ambience": "calm", "pages": {
    "title": {"art": "sn_cover"},
    "p01": {"art": "sn_12",
            "talk": [{"who": "zain", "start": "واحد...", "end": "اتنين..."}],
            "sfx": [{"marker": "يلا!", "kind": "pop"}]},
    "p02": {"art": "sn_34",
            "talk": [{"who": "zain", "start": "تلاتة...", "end": "أربعة..."}],
            "sfx": [{"marker": "تق!", "kind": "knock"}]},
    "p03": {"art": "sn_56",
            "talk": [{"who": "zain", "start": "خمسة...", "end": "ستة..."}],
            "sfx": [{"marker": "نطّ!", "kind": "pop"}]},
    "p04": {"art": "sn_78",
            "talk": [{"who": "zain", "start": "سبعة...", "end": "تمانية..."}],
            "sfx": [{"marker": "لفّ!", "kind": "pop"}]},
    "p05": {"art": "sn_910",
            "talk": [{"who": "zain", "start": "تسعة...", "end": "عشرة..."}],
            "sfx": [{"marker": "برافو!", "kind": "sparkle"}]},
    "p06": {"art": "sn_back",
            "talk": [{"who": "zain", "start": "عشرة،", "end": "واحد!"}],
            "sfx": [{"marker": "واحد!", "kind": "pop"}]},
    "p07": {"art": "sn_all",
            "talk": [{"who": "zain", "start": "واحد", "end": "تلاتة،"}],
            "sfx": [{"marker": "بصوا!", "kind": "sparkle"}]},
}},
"a4_song_letters": {"ambience": "calm", "pages": {
    "title": {"art": "sl_cover"},
    "p01": {"art": "sl_abt",
            "talk": [{"who": "zain", "start": "حروفنا", "end": "ولاد!"}],
            "sfx": [{"marker": "بطة،", "kind": "pop"}]},
    "p02": {"art": "sl_jhd",
            "talk": [{"who": "salma", "start": "حروفنا", "end": "ولاد!"}],
            "sfx": [{"marker": "حصان،", "kind": "pop"}]},
    "p03": {"art": "sl_drs",
            "talk": [{"who": "karim", "start": "حروفنا", "end": "ولاد!"}],
            "sfx": [{"marker": "زرافة،", "kind": "pop"}]},
    "p04": {"art": "sl_sdt",
            "talk": [{"who": "zain", "start": "حروفنا", "end": "ولاد!"}],
            "sfx": [{"marker": "طيارة.", "kind": "pop"}]},
    "p05": {"art": "sl_zgh",
            "talk": [{"who": "salma", "start": "حروفنا", "end": "ولاد!"}],
            "sfx": [{"marker": "فيل.", "kind": "pop"}]},
    "p06": {"art": "sl_qklmn",
            "talk": [{"who": "zain", "start": "حروفنا", "end": "ولاد!"}],
            "sfx": [{"marker": "موزة،", "kind": "pop"}]},
    "p07": {"art": "sl_hwy",
            "talk": [{"who": "zain", "start": "برافو", "end": "علينا!"}],
            "sfx": [{"marker": "برافو", "kind": "sparkle"}]},
}},
"a4_song_animals": {"ambience": "calm", "pages": {
    "title": {"art": "sa_cover"},
    "p01": {"art": "sa_catdog",
            "talk": [{"who": "memo", "start": "ميو", "end": "ميو!"},
                     {"who": "dog", "start": "هوهو", "end": "هوهو!"}],
            "sfx": [{"marker": "هوهو!", "kind": "pop"}]},
    "p02": {"art": "sa_cow",
            "talk": [{"who": "cow", "start": "مووو", "end": "مووو!"},
                     {"who": "sheep", "start": "مااا", "end": "مااا!"}],
            "sfx": [{"marker": "مااا!", "kind": "pop"}]},
    "p03": {"art": "sa_birds",
            "talk": [{"who": "duck", "start": "كواك", "end": "كواك!"},
                     {"who": "hen", "start": "كاك", "end": "كاك!"},
                     {"who": "chick", "start": "بيو", "end": "بيو!"}],
            "sfx": [{"marker": "كاك!", "kind": "cluck"}]},
    "p04": {"art": "sa_donkey",
            "talk": [{"who": "donkey", "start": "ني", "end": "هاو!"},
                     {"who": "horse", "start": "ويهيهيهي!", "end": "ويهيهيهي!"},
                     {"who": "rooster", "start": "كوكو", "end": "كوكو!"}],
            "sfx": [{"marker": "كوكو!", "kind": "pop"}]},
    "p05": {"art": "sa_wild",
            "talk": [{"who": "lion", "start": "جرررر", "end": "جرررر!"},
                     {"who": "elephant", "start": "بووو", "end": "بووو!"},
                     {"who": "monkey", "start": "أوو", "end": "أوو!"}],
            "sfx": [{"marker": "جرررر", "kind": "roar"}]},
    "p06": {"art": "sa_small",
            "talk": [{"who": "bird", "start": "تيت", "end": "تيت!"},
                     {"who": "dove", "start": "غوغو", "end": "غوغو!"},
                     {"who": "frog", "start": "نق", "end": "نق!"}],
            "sfx": [{"marker": "تيت!", "kind": "chirp"}]},
    "p07": {"art": "sa_all",
            "talk": [{"who": "memo", "start": "ميو،", "end": "ميو،"}],
            "sfx": [{"marker": "أهلًا", "kind": "sparkle"}]},
}},
"a4_song_wash_hands": {"ambience": "calm", "pages": {
    "title": {"art": "sw_cover"},
    "p01": {"art": "sw_intro",
            "talk": [{"who": "zain", "start": "اغسل", "end": "إيدك،"}],
            "sfx": [{"marker": "والصابونة!", "kind": "drip"}]},
    "p02": {"art": "sw_tap",
            "talk": [{"who": "salma", "start": "شششش!", "end": "شششش!"},
                     {"who": "zain", "start": "دعك", "end": "دعك!"}],
            "sfx": [{"marker": "شششش!", "kind": "drip"}]},
    "p03": {"art": "sw_scrub",
            "talk": [{"who": "zain", "start": "دعك", "end": "الصوابع!"}],
            "sfx": [{"marker": "بتطلع!", "kind": "pop"}]},
    "p04": {"art": "sw_nails",
            "talk": [{"who": "salma", "start": "نضّف", "end": "الضوافر!"}],
            "sfx": [{"marker": "الاتنين!", "kind": "pop"}]},
    "p05": {"art": "sw_rinse",
            "talk": [{"who": "zain", "start": "اشطف", "end": "شططف!"}],
            "sfx": [{"marker": "شططف!", "kind": "splash"}]},
    "p06": {"art": "sw_dry",
            "talk": [{"who": "salma", "start": "نشّف", "end": "إيديك!"}],
            "sfx": [{"marker": "حلوة!", "kind": "pop"}]},
    "p07": {"art": "sw_clean",
            "talk": [{"who": "zain", "start": "إيدينا", "end": "نضيفة،"}],
            "sfx": [{"marker": "وسلامة!", "kind": "sparkle"}]},
}},
"a4_song_body": {"ambience": "calm", "pages": {
    "title": {"art": "sb_cover"},
    "p01": {"art": "sb_eyes",
            "talk": [{"who": "salma", "start": "عيون", "end": "عيون!"}],
            "sfx": [{"marker": "عيون!", "kind": "pop"}]},
    "p02": {"art": "sb_ears",
            "talk": [{"who": "zain", "start": "تك", "end": "تك!"}],
            "sfx": [{"marker": "هيهي!", "kind": "pop"}]},
    "p03": {"art": "sb_hands",
            "talk": [{"who": "salma", "start": "تق", "end": "تق!"}],
            "sfx": [{"marker": "تق!", "kind": "knock"}]},
    "p04": {"art": "sb_legs",
            "talk": [{"who": "zain", "start": "جري", "end": "جري،"}],
            "sfx": [{"marker": "نطّ!", "kind": "pop"}]},
    "p05": {"art": "sb_belly",
            "talk": [{"who": "karim", "start": "هاها", "end": "هاها!"}],
            "sfx": [{"marker": "تلاتة!", "kind": "pop"}]},
    "p06": {"art": "sb_dance",
            "talk": [{"who": "salma", "start": "دق", "end": "دق!"}],
            "sfx": [{"marker": "دق!", "kind": "knock"}]},
    "p07": {"art": "sb_all",
            "talk": [{"who": "zain", "start": "راس،", "end": "رجلين!"}],
            "sfx": [{"marker": "بحبه!", "kind": "sparkle"}]},
}},
"a4_song_family": {"ambience": "calm", "pages": {
    "title": {"art": "fm_cover"},
    "p01": {"art": "fm_mama",
            "talk": [{"who": "mama", "start": "ماما", "end": "ماما!"}],
            "sfx": [{"marker": "أوي!", "kind": "pop"}]},
    "p02": {"art": "fm_baba",
            "talk": [{"who": "baba", "start": "بابا", "end": "بابا!"}],
            "sfx": [{"marker": "هاها!", "kind": "pop"}]},
    "p03": {"art": "fm_teta",
            "talk": [{"who": "teta", "start": "تيتة", "end": "تيتة!"}],
            "sfx": [{"marker": "يخلّيك!", "kind": "sparkle"}]},
    "p04": {"art": "fm_gedo",
            "talk": [{"who": "gedo", "start": "جدو", "end": "جدو!"}],
            "sfx": [{"marker": "الجنينة!", "kind": "pop"}]},
    "p05": {"art": "fm_sibs",
            "talk": [{"who": "zain", "start": "أخويا", "end": "أخويا،"}],
            "sfx": [{"marker": "ونتشارك!", "kind": "pop"}]},
    "p06": {"art": "fm_big",
            "talk": [{"who": "mama", "start": "كلنا", "end": "بعض!"}],
            "sfx": [{"marker": "بعض!", "kind": "sparkle"}]},
    "p07": {"art": "fm_love",
            "talk": [{"who": "mama", "start": "بحبك!", "end": "بحبك!"}],
            "sfx": [{"marker": "عيلة!", "kind": "sparkle"}]},
}},
"a4_song_morning_night": {"ambience": "calm", "pages": {
    "title": {"art": "mn_cover"},
    "p01": {"art": "mn_morning",
            "talk": [{"who": "zain", "start": "شمس!", "end": "شمس!"}],
            "sfx": [{"marker": "شمس!", "kind": "chirp"}]},
    "p02": {"art": "mn_wash",
            "talk": [{"who": "zain", "start": "شششش!", "end": "شششش!"},
                     {"who": "salma", "start": "بررر", "end": "بررر!"}],
            "sfx": [{"marker": "شششش!", "kind": "drip"}]},
    "p03": {"art": "mn_breakfast",
            "talk": [{"who": "bird", "start": "تيت", "end": "تيت!"}],
            "sfx": [{"marker": "تيت!", "kind": "chirp"}]},
    "p04": {"art": "mn_play",
            "talk": [{"who": "zain", "start": "جميل", "end": "جميل!"}],
            "sfx": [{"marker": "شاطر!", "kind": "pop"}]},
    "p05": {"art": "mn_lunch",
            "talk": [{"who": "zain", "start": "راحة", "end": "راحة"}],
            "sfx": [{"marker": "مبسوط", "kind": "pop"}]},
    "p06": {"art": "mn_night",
            "talk": [{"who": "mama", "start": "حدوتة", "end": "هادية."}],
            "sfx": [{"marker": "القمر.", "kind": "sparkle"}]},
    "p07": {"art": "mn_sleep",
            "talk": [{"who": "zain", "start": "قمر!", "end": "قمر!"}],
            "sfx": [{"marker": "زززز.", "kind": "snore"}]},
}},
}
GIDS = {"a4_sultan_mermaid": "g041", "a4_song_fish": "g054",
        "a4_song_colors": "g055", "a4_song_numbers": "g056",
        "a4_song_letters": "g057", "a4_song_animals": "g058",
        "a4_song_wash_hands": "g059", "a4_song_body": "g060",
        "a4_song_family": "g061", "a4_song_morning_night": "g062"}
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
                 "audioDir": "ar", "sourceCsv": "STORIES_A4_SCRIPTS.md (v2)",
                 "endText": END_TEXT, "endArt": plan["pages"]["title"]["art"],
                 "pages": pages}
        if sid in SONG_STORIES:
            # chicks-chant pattern: generated melody + beat-bounce on the
            # current word. Clips are cheerful reading, not sung — the
            # highlighting stays approximate by design (see timings notes).
            story["song"] = True
        d = out_root / sid
        d.mkdir(parents=True, exist_ok=True)
        (d / "story.json").write_text(json.dumps(story, ensure_ascii=False, indent=1),
                                      encoding="utf-8")
        print(f"wrote {d}/story.json: {len(pages)} pages, "
              f"{sum(len(p['words']) for p in pages)} words, song={sid in SONG_STORIES}")

if __name__ == "__main__":
    main()
