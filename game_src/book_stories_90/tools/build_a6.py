#!/usr/bin/env python3
"""build_a6.py — build story.json for the A6-section stories of the 90 from
Claude's v2 scripts (STORIES_A6_SCRIPTS.md, texts VERBATIM; only trailing
markdown separators / production markers are stripped). Estimated timings
first; tools/make_timings.py then replaces them with measured ones once the
recorded clips sit in <story>/ar/.
Format is "rehlaty-book-story/1" (test_story.py asserts it).
Usage: python3 build_a6.py --scripts <STORIES_A6_SCRIPTS.md> --out <assets/book_stories_90>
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
# g030 — هانسل وجريتل (نسخة هادية): gentle, never scary
"a6_hansel_gretel": {"ambience": "forest", "pages": {
    "title": {"art": "hg_cover"},
    "p01": {"art": "hg_home"},
    "p02": {"art": "hg_woods",
            "talk": [{"who": "hansel", "start": "كده", "end": "هنتوه»."}]},
    "p03": {"art": "hg_house"},
    "p04": {"art": "hg_oldlady",
            "talk": [{"who": "oldlady", "start": "أهلًا", "end": "البيت»."}]},
    "p05": {"art": "hg_locked",
            "beats": [{"marker": "قفلت", "art": "hg_lock"}],
            "talk": [{"who": "oldlady", "start": "هتفضلوا", "end": "هتمشوا!»"}]},
    "p06": {"art": "hg_plan",
            "talk": [{"who": "gretel", "start": "لازم", "end": "بحيلة»."}]},
    "p07": {"art": "hg_trick",
            "beats": [{"marker": "قفل", "art": "hg_doorclose"}],
            "talk": [{"who": "gretel", "start": "شوفي،", "end": "ده!»"}]},
    "p08": {"art": "hg_moonpath",
            "beats": [{"marker": "الحصى", "art": "hg_pebbles"}]},
    "p09": {"art": "hg_hug",
            "talk": [{"who": "papa", "start": "كنت", "end": "عليكم!»"}]},
    "p10": {"art": "hg_lesson"},
}},
# g031 — الشاطر حسن وست الحسن
"a6_shater_hassan": {"ambience": "forest", "pages": {
    "title": {"art": "sh_cover"},
    "p01": {"art": "sh_home"},
    "p02": {"art": "sh_palace",
            "talk": [{"who": "sethassan", "start": "اللي", "end": "صاحبي»."}]},
    "p03": {"art": "sh_farewell",
            "talk": [{"who": "hassan", "start": "أنا", "end": "أجرب!»"}]},
    "p04": {"art": "sh_ants",
            "beats": [{"marker": "ساعدهم", "art": "sh_anthelp"}]},
    "p05": {"art": "sh_bird",
            "talk": [{"who": "bird", "start": "شكرًا", "end": "احتجتني»."}]},
    "p06": {"art": "sh_riddle1",
            "talk": [{"who": "sethassan", "start": "إيه", "end": "رجلين؟»"},
                     {"who": "hassan", "start": "الوقت!»", "end": "الوقت!»"},
                     {"who": "sethassan", "start": "صح!»", "end": "صح!»"}]},
    "p07": {"art": "sh_riddle2",
            "beats": [{"marker": "فرزهم", "art": "sh_antsort"}]},
    "p08": {"art": "sh_riddle3",
            "beats": [{"marker": "جابتها", "art": "sh_pearl"}]},
    "p09": {"art": "sh_friends",
            "talk": [{"who": "sethassan", "start": "إنت", "end": "حاجة»."},
                     {"who": "sethassan", "start": "أنا", "end": "صاحبي»."}]},
    "p10": {"art": "sh_garden"},
}},
# g032 — حدوتة الغولة وولد الفلاح (الغولة مضحكة ووحيدة، مفيش رعب)
"a6_ghoula_farmer": {"ambience": "forest", "pages": {
    "title": {"art": "gf_cover"},
    "p01": {"art": "gf_field"},
    "p02": {"art": "gf_kids",
            "talk": [{"who": "ali", "start": "أنا", "end": "بنفسي»."}]},
    "p03": {"art": "gf_mountain"},
    "p04": {"art": "gf_scarf",
            "talk": [{"who": "ghoula", "start": "أنا", "end": "مني!»"},
                     {"who": "ali", "start": "إنتي", "end": "جعانة!»"}]},
    "p05": {"art": "gf_share",
            "talk": [{"who": "ghoula", "start": "أيوه،", "end": "جدًا!»"},
                     {"who": "ali", "start": "ماما", "end": "نقسم»."}]},
    "p06": {"art": "gf_lonely",
            "talk": [{"who": "ghoula", "start": "أنا", "end": "معايا»."}]},
    "p07": {"art": "gf_play",
            "talk": [{"who": "ali", "start": "تعالي", "end": "الأطفال!»"}]},
    "p08": {"art": "gf_friends"},
}},
# g033 — جحا والحمار
"a6_juha_donkey": {"ambience": "wind", "pages": {
    "title": {"art": "jd_cover"},
    "p01": {"art": "jd_road"},
    "p02": {"art": "jd_walk",
            "talk": [{"who": "people", "start": "يا", "end": "بيركبوه!»"}]},
    "p03": {"art": "jd_ride1",
            "talk": [{"who": "people", "start": "ده", "end": "يمشي!»"}]},
    "p04": {"art": "jd_ride2",
            "talk": [{"who": "people", "start": "ولد", "end": "يمشي!»"}]},
    "p05": {"art": "jd_ride3",
            "talk": [{"who": "people", "start": "يا", "end": "هيستحمل!»"}]},
    "p06": {"art": "jd_river",
            "beats": [{"marker": "نط", "art": "jd_splash"}],
            "sfx": [{"marker": "بلوووب!", "kind": "splash"}]},
    "p07": {"art": "jd_laugh",
            "talk": [{"who": "juha", "start": "شفت", "end": "الحمار!»"}]},
    "p08": {"art": "jd_lesson"},
}},
# g034 — بنت السلطان والعصفورة الحكيمة
"a6_sultan_daughter_bird": {"ambience": "forest", "pages": {
    "title": {"art": "db_cover"},
    "p01": {"art": "db_ring"},
    "p02": {"art": "db_lost"},
    "p03": {"art": "db_search"},
    "p04": {"art": "db_bird",
            "talk": [{"who": "wise", "start": "أنا", "end": "أساعدك!»"},
                     {"who": "reem", "start": "إنتي", "end": "صغيرة!»"}]},
    "p05": {"art": "db_crow",
            "talk": [{"who": "wise", "start": "أنا", "end": "بتلمع!»"}]},
    "p06": {"art": "db_ask",
            "talk": [{"who": "reem", "start": "ممكن", "end": "حلو»."}]},
    "p07": {"art": "db_return",
            "talk": [{"who": "reem", "start": "إنتي", "end": "حكيمة!»"}]},
    "p08": {"art": "db_happy"},
}},
# g042 — الأسد سلطان يزرع حديقة
"a6_sultan_garden": {"ambience": "forest", "pages": {
    "title": {"art": "sg_cover"},
    "p01": {"art": "sg_start",
            "talk": [{"who": "lion", "start": "النهارده", "end": "جميلة!»"}]},
    "p02": {"art": "sg_seed",
            "talk": [{"who": "lion", "start": "اتفضلي", "end": "وارتاحي!»"}]},
    "p03": {"art": "sg_water",
            "talk": [{"who": "lion", "start": "كبري", "end": "كبري!»"}],
            "sfx": [{"marker": "شششش!", "kind": "blow"}]},
    "p04": {"art": "sg_wait",
            "talk": [{"who": "lion", "start": "هو", "end": "كبرتش؟»"}]},
    "p05": {"art": "sg_bird",
            "talk": [{"who": "bird", "start": "الصبر", "end": "تكبر!»"}]},
    "p06": {"art": "sg_sprout",
            "beats": [{"marker": "ظهرت", "art": "sg_leaf"}]},
    "p07": {"art": "sg_flower",
            "beats": [{"marker": "حفلة", "art": "sg_party"}]},
    "p08": {"art": "sg_share",
            "talk": [{"who": "lion", "start": "الحديقة", "end": "بيها»."}]},
}},
# g043 — زين وسلمى والبيت المقلوب
"a6_upside_down_house": {"ambience": "calm", "pages": {
    "title": {"art": "uh_cover"},
    "p01": {"art": "uh_plan",
            "talk": [{"who": "zain", "start": "يلا", "end": "كبيرة!»"}]},
    "p02": {"art": "uh_fort"},
    "p03": {"art": "uh_play",
            "talk": [{"who": "salma", "start": "أنا", "end": "الملكة!»"},
                     {"who": "zain", "start": "وأنا", "end": "الفارس!»"}]},
    "p04": {"art": "uh_mess",
            "talk": [{"who": "zain", "start": "يا", "end": "سلام!»"},
                     {"who": "salma", "start": "أحلى", "end": "لعبة!»"}]},
    "p05": {"art": "uh_mama",
            "talk": [{"who": "mama", "start": "يا", "end": "ده؟!"},
                     {"who": "zain", "start": "آسفين", "end": "نرتّب!»"}]},
    "p06": {"art": "uh_tidy",
            "talk": [{"who": "mama", "start": "مفيش", "end": "مكانها!»"}]},
    "p07": {"art": "uh_clean"},
    "p08": {"art": "uh_juice"},
}},
# g044 — ميمو والكعكة الغايبة
"a6_missing_cake": {"ambience": "calm", "pages": {
    "title": {"art": "mc_cover"},
    "p01": {"art": "mc_cake"},
    "p02": {"art": "mc_gone",
            "talk": [{"who": "zain", "start": "سلمى", "end": "أكلتها!»"},
                     {"who": "salma", "start": "لا!", "end": "أكلها!»"}]},
    "p03": {"art": "mc_detective",
            "beats": [{"marker": "فتات", "art": "mc_crumbs"}],
            "talk": [{"who": "memo", "start": "ميو!»", "end": "ميو!»"}]},
    "p04": {"art": "mc_trail"},
    "p05": {"art": "mc_mice"},
    "p06": {"art": "mc_kind",
            "talk": [{"who": "teta", "start": "جعانين", "end": "حبايبي؟»"},
                     {"who": "teta", "start": "شفتوا؟", "end": "دليل»."}]},
    "p07": {"art": "mc_sorry",
            "talk": [{"who": "zain", "start": "آسفين", "end": "بعض!»"}]},
    "p08": {"art": "mc_share"},
}},
# g045 — يوم عيد ميلاد بابا
"a6_papa_birthday": {"ambience": "calm", "pages": {
    "title": {"art": "pbd_cover"},
    "p01": {"art": "pb_plan",
            "talk": [{"who": "zain", "start": "عايزين", "end": "جميلة!»"},
                     {"who": "mama", "start": "فكرة", "end": "حلوة!»"}]},
    "p02": {"art": "pb_decor",
            "talk": [{"who": "mama", "start": "حلو!", "end": "التورتة»."}]},
    "p03": {"art": "pb_balloon",
            "beats": [{"marker": "اتفرقعت", "art": "pb_pop"}],
            "sfx": [{"marker": "بوووم!", "kind": "pop"}]},
    "p04": {"art": "pb_memo"},
    "p05": {"art": "pb_cake",
            "talk": [{"who": "salma", "start": "حلوة", "end": "شكلها!»"}]},
    "p06": {"art": "pb_hide",
            "talk": [{"who": "zain", "start": "ششش!", "end": "الكنبة!»"}],
            "sfx": [{"marker": "تك", "kind": "knock"}]},
    "p07": {"art": "pb_surprise",
            "talk": [{"who": "zain", "start": "مفاجأة!", "end": "طيب!»"}]},
    "p08": {"art": "pb_happy",
            "talk": [{"who": "baba", "start": "أحلى", "end": "معايا»."}]},
}},
# g046 — بائع البطاطا والقطة الجعانة
"a6_potato_cat": {"ambience": "wind", "pages": {
    "title": {"art": "pc_cover"},
    "p01": {"art": "pc_cart",
            "talk": [{"who": "sayed", "start": "بطاطا!", "end": "سخنة!»"}]},
    "p02": {"art": "pc_smell",
            "talk": [{"who": "memo", "start": "ميو؟", "end": "ميو؟»"}]},
    "p03": {"art": "pc_look",
            "talk": [{"who": "memo", "start": "ميو", "end": "ميو!»"}],
            "sfx": [{"marker": "غرغر", "kind": "gnaw"}]},
    "p04": {"art": "pc_offer",
            "talk": [{"who": "sayed", "start": "إنتي", "end": "حلوة؟»"},
                     {"who": "sayed", "start": "استني", "end": "لك»."}]},
    "p05": {"art": "pc_blow",
            "talk": [{"who": "memo", "start": "مممم!»", "end": "مممم!»"}],
            "sfx": [{"marker": "فووو", "kind": "blow"}]},
    "p06": {"art": "pc_friends",
            "talk": [{"who": "memo", "start": "ميو!»", "end": "ميو!»"}]},
    "p07": {"art": "pc_end"},
}},
}
GIDS = {"a6_hansel_gretel": "g030", "a6_shater_hassan": "g031",
        "a6_ghoula_farmer": "g032", "a6_juha_donkey": "g033",
        "a6_sultan_daughter_bird": "g034", "a6_sultan_garden": "g042",
        "a6_upside_down_house": "g043", "a6_missing_cake": "g044",
        "a6_papa_birthday": "g045", "a6_potato_cat": "g046"}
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
                 "audioDir": "ar", "sourceCsv": "STORIES_A6_SCRIPTS.md (v2)",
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
