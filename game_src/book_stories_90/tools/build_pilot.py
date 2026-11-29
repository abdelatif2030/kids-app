#!/usr/bin/env python3
"""
build_pilot.py — build the 5 pilot story.json files for the 90-collection
from PILOT90_VOICES_REQUEST.csv (Claude's v2 texts, verbatim) + the scene
plans below (art/beats/talk/sfx per page).

Texts are copied EXACTLY from the CSV — this script never edits a letter.
Words are the text split on single spaces (" ".join(words) == text asserted).

Timings are ESTIMATES (char-length based) until Instinct's clips land;
run make_timings.py afterwards to replace them with audio-analyzed ones
(same pipeline as the 62).

Talk ranges: {who, start, end} — word indices resolved by searching the
page's words for the marker substrings, in order (each search continues
after the previous range's end). The player animates that character's
mouth exactly inside the range.
Beats: {at: marker|0, art} — the illustration follows the narration.
Sfx: {marker, kind, count} — a synthesized sound at the sound-word.

Usage:
  python3 build_pilot.py --csv ~/workspace/stories90_inbox/PILOT90_VOICES_REQUEST.csv \
      --out assets/book_stories_90
"""
import argparse, csv, json, re, sys
from pathlib import Path

SENT_END = ".\u061f!\u2026"
COMMA = "\u060c"


def estimate_timings(words):
    t = 350
    out = []
    for w in words:
        letters = len([c for c in w if c.isalpha() or "\u064b" <= c <= "\u0652"])
        dur = max(240, min(950, 170 + 62 * max(letters, 2)))
        out.append({"w": w, "start": t, "end": t + dur})
        t += dur
        if w.endswith(COMMA):
            t += 260
        if w[-1:] in SENT_END:
            t += 620
    return out, t + 700


def find(words, marker, after=0):
    for i in range(after, len(words)):
        if marker in words[i]:
            return i
    raise ValueError(f"marker {marker!r} not found after {after} in {words}")


# ---------------------------------------------------------------- plans
PLANS = {
"a1_lion_mouse": {
  "endText": "الصغير ممكن يساعد، والصداقة والمساعدة حلوين",
  "endArt": "lm_end",
  "pages": {
    "title": {"art": "lm_cover", "ambience": "calm"},
    "p01": {"art": "lm_sleep", "ambience": "calm",
            "sfx": [{"marker": "زززز", "kind": "snore", "count": 1}]},
    "p02": {"art": "lm_run", "ambience": "calm",
            "talk": [{"who": "mouse", "start": "هيهي", "end": "هيهي!"}]},
    "p03": {"art": "lm_wake", "ambience": "calm",
            "beats": [{"at": 0, "art": "lm_wake"}, {"at": "آسف", "art": "lm_sorry"}],
            "talk": [{"who": "lion", "start": "جرررر", "end": "صحّاني؟"},
                     {"who": "mouse", "start": "آسف", "end": "قصدتش!"}],
            "sfx": [{"marker": "جرررر", "kind": "roar", "count": 1}]},
    "p04": {"art": "lm_laugh", "ambience": "calm",
            "beats": [{"at": 0, "art": "lm_laugh"}, {"at": "سامحه", "art": "lm_forgive"}],
            "talk": [{"who": "mouse", "start": "هساعدك", "end": "أوعدك!"},
                     {"who": "lion", "start": "صغير", "end": "إزاي؟"}]},
    "p05": {"art": "lm_net", "ambience": "calm",
            "talk": [{"who": "lion", "start": "الحقوني!", "end": "الحقوني!", "endSkip": 1}],
            "sfx": [{"marker": "فزأر", "kind": "roar", "count": 1}]},
    "p06": {"art": "lm_rescue", "ambience": "calm",
            "beats": [{"at": 0, "art": "lm_rescue"}, {"at": "وقرض", "art": "lm_gnaw"}],
            "talk": [{"who": "mouse", "start": "تخافش", "end": "جيت!"}],
            "sfx": [{"marker": "طق", "kind": "knock", "count": 4}]},
    "p07": {"art": "lm_friends", "ambience": "calm",
            "talk": [{"who": "lion", "start": "شكرًا", "end": "أوي!"}]},
  },
},
"a1_chicks_chant": {
  "song": True,
  "endText": "تصبحوا على خير يا كتاكيت",
  "endArt": "ch_night",
  "pages": {
    "title": {"art": "ch_cover", "ambience": "calm"},
    "p01": {"art": "ch_morning", "ambience": "calm",
            "talk": [{"who": "chick", "start": "بيو", "end": "بيو!", "endSkip": 1}],
            "sfx": [{"marker": "بيو", "kind": "chirp", "count": 1}]},
    "p02": {"art": "ch_follow", "ambience": "calm",
            "talk": [{"who": "hen", "start": "كاك", "end": "كاك!", "endSkip": 1}],
            "sfx": [{"marker": "كاك", "kind": "cluck", "count": 1}]},
    "p03": {"art": "ch_run", "ambience": "calm",
            "talk": [{"who": "chick", "start": "بيو", "end": "بيو!"}],
            "sfx": [{"marker": "بيو", "kind": "chirp", "count": 1}]},
    "p04": {"art": "ch_grain", "ambience": "calm",
            "sfx": [{"marker": "لقط", "kind": "peck", "count": 6}]},
    "p05": {"art": "ch_drink", "ambience": "calm",
            "talk": [{"who": "chick", "start": "بيو", "end": "بيو!"}],
            "sfx": [{"marker": "بلوب", "kind": "splash", "count": 4}]},
    "p06": {"art": "ch_circle", "ambience": "calm",
            "talk": [{"who": "chick", "start": "بيو", "end": "بيو!"}],
            "sfx": [{"marker": "بيو", "kind": "chirp", "count": 1}]},
    "p07": {"art": "ch_night", "ambience": "calm",
            "talk": [{"who": "chick", "start": "بيو...", "end": "بيو...", "endSkip": 2}]},
  },
},
"a1_rapunzel": {
  "endText": "الحب مش معناه الحبس، والصداقة بتفتح لنا الدنيا",
  "endArt": "rz_end",
  "pages": {
    "title": {"art": "rz_cover", "ambience": "wind"},
    "p01": {"art": "rz_tower", "ambience": "wind",
            "talk": [{"who": "rapunzel", "start": "بتمشطه", "end": "حلو."}]},
    "p02": {"art": "rz_arrive", "ambience": "wind",
            "beats": [{"at": 0, "art": "rz_arrive"}, {"at": "نفسها", "art": "rz_wish"}],
            "talk": [{"who": "zumurrud", "start": "الدنيا", "end": "البرج»."}]},
    "p03": {"art": "rz_karim", "ambience": "wind",
            "talk": [{"who": "karim", "start": "مين", "end": "كده؟"}]},
    "p04": {"art": "rz_call", "ambience": "wind",
            "beats": [{"at": 0, "art": "rz_call"}, {"at": "ونزل", "art": "rz_hairdown"}],
            "talk": [{"who": "zumurrud", "start": "ربانزل،", "end": "شعرك!"}]},
    "p05": {"art": "rz_climb", "ambience": "wind",
            "talk": [{"who": "karim", "start": "ربانزل،", "end": "شعرك!"}]},
    "p06": {"art": "rz_meet", "ambience": "calm",
            "talk": [{"who": "rapunzel", "start": "مين؟", "end": "مين؟"},
                     {"who": "karim", "start": "تخافيش،", "end": "الحلو»."}]},
    "p07": {"art": "rz_angry", "ambience": "calm",
            "beats": [{"at": 0, "art": "rz_angry"}, {"at": "بتبكي", "art": "rz_cry"}],
            "talk": [{"who": "zumurrud", "start": "أنا", "end": "بحميكي!"},
                     {"who": "rapunzel", "start": "أنا", "end": "زمرد»"}]},
    "p08": {"art": "rz_think", "ambience": "calm"},
    "p09": {"art": "rz_apology", "ambience": "calm",
            "beats": [{"at": 0, "art": "rz_apology"}, {"at": "ونزلوا", "art": "rz_descend"}],
            "talk": [{"who": "zumurrud", "start": "آسفة", "end": "أحبسك»."},
                     {"who": "zumurrud", "start": "تعالي", "end": "سوا»."}]},
    "p10": {"art": "rz_nile", "ambience": "wind",
            "talk": [{"who": "rapunzel", "start": "وغنّت", "end": "قلبها."}]},
  },
},
"a8_drop_water": {
  "endText": "الماية بتدور دورة: بتتبخر وتبقى سحابة وتنزل مطر وترجع بحر، ولازم نحافظ عليها",
  "endArt": "dw_end",
  "pages": {
    "title": {"art": "dw_cover", "ambience": "well"},
    "p01": {"art": "dw_sea", "ambience": "well"},
    "p02": {"art": "dw_warm", "ambience": "well",
            "beats": [{"at": 0, "art": "dw_warm"}, {"at": "وارتفعت", "art": "dw_rise"}],
            "talk": [{"who": "qatra", "start": "بطير!", "end": "بطير!", "endSkip": 1}]},
    "p03": {"art": "dw_cloud", "ambience": "calm"},
    "p04": {"art": "dw_grey", "ambience": "well",
            "beats": [{"at": 0, "art": "dw_grey"}, {"at": "ونزلت", "art": "dw_rain"}],
            "talk": [{"who": "qatra", "start": "تقيلة", "end": "دلوقتي!"}],
            "sfx": [{"marker": "تك", "kind": "drip", "count": 3}]},
    "p05": {"art": "dw_stream", "ambience": "well",
            "sfx": [{"marker": "شلل", "kind": "splash", "count": 1}]},
    "p06": {"art": "dw_arrive", "ambience": "well"},
    "p07": {"art": "dw_cycle", "ambience": "calm",
            "talk": [{"who": "qatra", "start": "وغنّت", "end": "صغيرة."}]},
    "p08": {"art": "dw_end", "ambience": "calm"},
  },
},
"a8_choose_forest": {
  "endText": "أي طريق نختاره بالطيبة والمساعدة بيوصلنا لحاجة حلوة",
  "endArt": "cf_end",
  "pages": {
    "title": {"art": "cf_cover", "ambience": "wind"},
    "p01": {"art": "cf_enter", "ambience": "wind",
            "talk": [{"who": "zain", "start": "معاك", "end": "سلمى!"}]},
    "p02": {"art": "cf_song", "ambience": "wind"},
    "p03": {"art": "cf_fork", "ambience": "wind"},
    "p04": {"art": "cf_fork", "ambience": "wind",
            "choice": {"options": [{"label": "النهر الفضي", "goto": "p05"},
                                   {"label": "الكهف المضيء", "goto": "p07"}]}},
    "p05": {"art": "cf_river", "ambience": "calm", "path": "A",
            "talk": [{"who": "fish", "start": "ساعدوني!", "end": "ساعدوني!"}]},
    "p06": {"art": "cf_pearl", "ambience": "calm", "path": "A", "next": "p09",
            "talk": [{"who": "fish", "start": "شكرًا", "end": "أصحابي!"}]},
    "p07": {"art": "cf_cave", "ambience": "calm", "path": "B",
            "talk": [{"who": "bat", "start": "مش", "end": "أمي!"}]},
    "p08": {"art": "cf_crystal", "ambience": "calm", "path": "B", "next": "p09"},
    "p09": {"art": "cf_owl", "ambience": "wind",
            "sfx": [{"marker": "بومة", "kind": "hoot", "count": 1}]},
    "p10": {"art": "cf_home", "ambience": "calm"},
    "p11": {"art": "cf_end", "ambience": "calm"},
  },
},
}


def build_page(key, row, plan):
    text = row["text"]
    words = text.split(" ")
    assert " ".join(words) == text, f"text/words mismatch on {key}"
    timings, dur = estimate_timings(words)
    page = {
        "id": key,
        "audio": row["file_name"],
        "art": plan.get("art", "cover"),
        "ambience": plan.get("ambience", "calm"),
        "text": text,
        "durationMs": dur,
        "timingsSource": "estimated",
        "words": timings,
    }
    if "beats" in plan:
        beats, after = [], 0
        for b in plan["beats"]:
            at = b["at"] if isinstance(b["at"], int) else find(words, b["at"], after)
            beats.append({"at": at, "art": b["art"]})
            after = at
        page["beats"] = beats
    if "talk" in plan:
        talk, after = [], 0
        for r in plan["talk"]:
            frm = find(words, r["start"], after)
            occ = [i for i in range(frm, len(words)) if r["end"] in words[i]]
            if not occ:
                raise ValueError(f"talk end {r['end']!r} not found in {key}")
            to = occ[min(r.get("endSkip", 0), len(occ) - 1)]
            talk.append({"who": r["who"], "from": frm, "to": to})
            after = to
        page["talk"] = talk
    if "sfx" in plan:
        sfx = []
        for s in plan["sfx"]:
            after = 0
            for _ in range(s["count"]):
                at = find(words, s["marker"], after)
                sfx.append({"at": at, "kind": s["kind"]})
                after = at + 1
        page["sfx"] = sorted(sfx, key=lambda e: e["at"])
    if "choice" in plan:
        page["choice"] = plan["choice"]
    if "next" in plan:
        page["next"] = plan["next"]
    if "path" in plan:
        page["path"] = plan["path"]
    return page


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--csv", required=True)
    ap.add_argument("--out", required=True)
    args = ap.parse_args()

    rows = list(csv.DictReader(open(args.csv, encoding="utf-8-sig")))
    stories = {}
    for r in rows:
        m = re.match(r"(.+)_(title|p\d+)\.mp3$", r["file_name"])
        if not m:
            sys.exit(f"unexpected file name {r['file_name']}")
        stories.setdefault(m.group(1), {})[m.group(2)] = r

    out_root = Path(args.out)
    for sid, pages_map in stories.items():
        plan = PLANS[sid]
        title_row = pages_map.pop("title")
        page_keys = sorted(pages_map.keys())
        pages = [build_page("title", title_row, plan["pages"]["title"])]
        for k in page_keys:
            pages.append(build_page(k, pages_map[k], plan["pages"][k]))
        story = {
            "format": "rehlaty-book-story/1",
            "id": sid,
            "title": title_row["text"],
            "lang": "ar",
            "dir": "rtl",
            "narrator": title_row["voice"].split(" ")[0],
            "audioDir": "ar",
            "sourceCsv": "PILOT90_VOICES_REQUEST.csv",
            "endText": plan["endText"],
            "endArt": plan["endArt"],
            "pages": pages,
        }
        if plan.get("song"):
            story["song"] = True
        d = out_root / sid
        d.mkdir(parents=True, exist_ok=True)
        (d / "story.json").write_text(
            json.dumps(story, ensure_ascii=False, indent=1), encoding="utf-8")
        total = sum(p["durationMs"] for p in pages) / 1000
        print(f"wrote {d}/story.json: {len(pages)} pages, "
              f"{sum(len(p['words']) for p in pages)} words, est {total:.0f}s")


if __name__ == "__main__":
    main()
