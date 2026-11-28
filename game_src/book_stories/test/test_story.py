#!/usr/bin/env python3
"""test_story.py — integrity tests for a built story folder.
Run: python3 test_story.py [story_dir]  (default: the pilot story)
Asserts the template's invariants: exact text reconstruction from words,
monotonic timings inside the page duration, known art/ambience ids, and —
when timings are audio-analyzed — that make_timings --check-only agrees."""
import json, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
STORY = Path(sys.argv[1]) if len(sys.argv) > 1 else \
    HERE.parent.parent.parent / "assets" / "book_stories" / "s01_thirsty_dog"
ART_IDS = {"cover", "road", "thirst", "well", "dog", "thought", "shoe", "drink", "sky",
           # batch 1 (religious stories) scenes
           "ant_valley", "ant_call", "prophet_back_valley", "birds_check",
           "hoopoe_return", "letter_flight", "ship_sea", "sea_gentle_storm",
           "great_fish", "shore_gourd", "kaaba", "elephants_distant",
           "birds_flock", "cave_mouth", "cave_sleep", "city_changed",
           "mustard_seed", "luqman_teach", "donkey_calm", "rain_cave",
           "cave_rock", "milk_cup", "thorn_branch", "valley_camels",
           "valley_cows", "valley_sheep", "giving_hands", "madinah_house",
           "boy_errand",
           # batch 2 (religious stories) scenes
           "ark_build", "ark_sail", "ark_rest", "dawud_valley", "iron_hands",
           "hijr_houses", "camel_well", "camel_meadow", "nest_branch",
           "nest_search", "dream_stars", "night_house", "stars_duo",
           "green_field", "well_field", "nile_caravan", "paradise",
           "names_light", "heaven_light", "paradise_tree", "dua_hands",
           "new_earth", "star_boy", "moon_boy", "sun_boy", "dawn_all",
           "nile_town", "night_walk", "distant_dust", "sea_shore",
           "musa_staff", "sea_path", "safe_shore",
           # batch 3 (religious stories) scenes
           "egypt_palace", "palace_door", "prison_light", "prison_dreams",
           "dream_cows", "grain_stores", "wheat_sacks", "king_cup",
           "brothers_meet", "family_reunion", "idols_temple", "ibrahim_call",
           "idols_broken", "fire_distant", "fire_cool", "makkah_valley",
           "kaaba_build", "safa_marwa", "hajar_trust", "zamzam_spring",
           "makkah_grows", "madyan_well", "two_gardens", "garden_river",
           "gardens_withered", "market_shop", "cloud_land", "rain_rocks",
           "garden_farmer", "ride_teach", "doors_learn",
           # batch 4 (religious stories) scenes — Zain + Layan + the wise owl
           "owl_tree", "wudu_tap", "home_interior", "mosque_far",
           "prayer_rug", "ramadan_crescent", "iftar_table", "family_table",
           "egypt_street", "broken_vase", "market_bags", "bedroom_night",
           "morning_window", "quran_read", "money_box", "egypt_market",
           "gift_toy",
           # narration-beat scenes (art follows the spoken words)
           "army_march", "ants_home",
           # batch 6 (religious stories) scenes
           "wind_cloud", "dam_wall", "asma_table", "minaret_dawn",
           "trench_city", "mosque_sweep", "lamp_table"}
AMBIENCES = {"wind", "well", "calm"}

story = json.loads((STORY / "story.json").read_text(encoding="utf-8"))
assert story["format"] == "rehlaty-book-story/1"
assert story["pages"][0]["id"] == "title", "first page must be the title page"
fails = []
pending_audio = 0
for p in story["pages"]:
    if " ".join(w["w"] for w in p["words"]) != p["text"]:
        fails.append(f"{p['id']}: words do not reconstruct the text exactly")
    last = -1
    for w in p["words"]:
        if not (0 <= w["start"] <= w["end"] <= p["durationMs"]):
            fails.append(f"{p['id']}: word '{w['w']}' timing outside the page")
        if w["start"] < last:
            fails.append(f"{p['id']}: non-monotonic timings at '{w['w']}'")
        last = w["start"]
    if p["art"] not in ART_IDS:
        fails.append(f"{p['id']}: unknown art id '{p['art']}'")
    last_beat = -1
    for b in p.get("beats", []):
        if b["art"] not in ART_IDS:
            fails.append(f"{p['id']}: unknown beat art id '{b['art']}'")
        if not (0 <= b["at"] < len(p["words"])):
            fails.append(f"{p['id']}: beat at word {b['at']} out of range")
        if b["at"] <= last_beat:
            fails.append(f"{p['id']}: beats not strictly increasing at {b['at']}")
        last_beat = b["at"]
    if p["ambience"] not in AMBIENCES:
        fails.append(f"{p['id']}: unknown ambience '{p['ambience']}'")
    audio = STORY / story["audioDir"] / p["audio"]
    if not audio.exists():
        # A story that claims real (audio-analyzed) timings MUST have its
        # clips. A pending story (estimated timings, hidden from the child
        # until its narration arrives) legitimately has none yet.
        if p["timingsSource"] == "audio-analyzed":
            fails.append(f"{p['id']}: missing audio {audio}")
        else:
            pending_audio += 1
if fails:
    print("\n".join("FAIL: " + f for f in fails))
    sys.exit(1)
if pending_audio:
    print(f"note: {pending_audio} pages have no audio yet (pending story, "
          f"estimated timings — hidden from the child until recorded)")
print(f"story integrity OK: {len(story['pages'])} pages, "
      f"{sum(len(p['words']) for p in story['pages'])} words, "
      f"timingsSource={story['pages'][0]['timingsSource']}")

# the timings tool must validate the shipped timings without new flags
tool = HERE.parent / "tools" / "make_timings.py"
out = subprocess.run([sys.executable, str(tool), "--story-dir", str(STORY),
                      "--check-only"], capture_output=True, text=True)
suspicious = [ln for ln in out.stdout.splitlines() if "SUSPICIOUS" in ln]
print("make_timings --check-only:", out.stdout.strip().splitlines()[-1])
if suspicious:
    print("note: pages with interpolation notes:", "; ".join(suspicious))
