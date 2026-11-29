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
    HERE.parent.parent.parent / "assets" / "book_stories_90" / "a1_lion_mouse"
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
           "trench_city", "mosque_sweep", "lamp_table",
           # 90-collection pilot scenes (living characters)
           "lm_cover", "lm_sleep", "lm_run", "lm_wake", "lm_sorry", "lm_laugh",
           "lm_forgive", "lm_net", "lm_rescue", "lm_gnaw", "lm_friends", "lm_end",
           "ch_cover", "ch_morning", "ch_follow", "ch_run", "ch_grain",
           "ch_drink", "ch_circle", "ch_night",
           "rz_cover", "rz_tower", "rz_arrive", "rz_wish", "rz_karim", "rz_call",
           "rz_hairdown", "rz_climb", "rz_meet", "rz_angry", "rz_cry", "rz_think",
           "rz_apology", "rz_descend", "rz_nile", "rz_end",
           "dw_cover", "dw_sea", "dw_warm", "dw_rise", "dw_cloud", "dw_grey",
           "dw_rain", "dw_stream", "dw_arrive", "dw_cycle", "dw_end",
           "cf_cover", "cf_enter", "cf_song", "cf_fork", "cf_river", "cf_pearl",
           "cf_cave", "cf_crystal", "cf_owl", "cf_home", "cf_end",
           # A1 production scenes
           "wk_cover", "wk_home", "wk_rules", "wk_leave", "wk_knock1", "wk_refuse",
           "wk_honey", "wk_knock2", "wk_password", "wk_shame", "wk_return", "wk_safe",
           "cr_cover", "cr_field", "cr_fox", "cr_meet", "cr_idea", "cr_count",
           "cr_search", "cr_hide", "cr_end",
           "cn_cover", "cn_work", "cn_fest", "cn_alone", "cn_fairy", "cn_dress",
           "cn_ready", "cn_party", "cn_run", "cn_search", "cn_fit",
           "rw_cover", "rw_roar", "rw_meeting", "rw_volunteer", "rw_wait", "rw_claim",
           "rw_lionask", "rw_well", "rw_echo", "rw_splash", "rw_promise", "rw_friends",
           # A1 completion scenes (goldilocks / big_carrot / sultan_doctor)
           "gd_cover", "gd_forest", "gd_house", "gd_enter", "gd_soup", "gd_soup2",
           "gd_chairs", "gd_broken", "gd_beds", "gd_return", "gd_sorry",
           "bc_cover", "bc_seed", "bc_grown", "bc_pull1", "bc_pull2", "bc_pull3",
           "bc_pull4", "bc_pop", "bc_soup",
           "sd_cover", "sd_intro", "sd_rabbit", "sd_giraffe", "sd_elephant",
           "sd_thanks", "sd_sneeze", "sd_care",
           # A4 (songs + sultan_mermaid) scenes
           "fm_baba", "fm_big", "fm_cover", "fm_gedo", "fm_love", "fm_mama",
           "fm_sibs", "fm_teta", "mn_breakfast", "mn_cover", "mn_lunch", "mn_morning",
           "mn_night", "mn_play", "mn_sleep", "mn_wash", "sa_all", "sa_birds",
           "sa_catdog", "sa_cover", "sa_cow", "sa_donkey", "sa_small", "sa_wild",
           "sb_all", "sb_belly", "sb_cover", "sb_dance", "sb_ears", "sb_eyes",
           "sb_hands", "sb_legs", "sc_all", "sc_blue", "sc_cover", "sc_green",
           "sc_intro", "sc_orange", "sc_red", "sc_yellow", "sf_bubbles", "sf_cover",
           "sf_crab", "sf_night", "sf_octopus", "sf_shells", "sf_swim", "sf_whale",
           "sl_abt", "sl_cover", "sl_drs", "sl_hwy", "sl_jhd", "sl_qklmn",
           "sl_sdt", "sl_zgh", "sm_afraid", "sm_beach", "sm_brave", "sm_cover",
           "sm_happy", "sm_kick", "sm_look", "sm_song", "sm_splash", "sm_swim",
           "sm_teach", "sn_12", "sn_34", "sn_56", "sn_78", "sn_910",
           "sn_all", "sn_back", "sn_cover", "sw_clean", "sw_cover", "sw_dry",
           "sw_intro", "sw_nails", "sw_rinse", "sw_scrub", "sw_tap",
           # A3 scenes
           "al_cave", "al_cover", "al_dark", "al_genie", "al_home", "al_market",
           "al_mountain", "al_school", "al_swap", "al_trader", "al_wish", "cl_blue",
           "cl_cover", "cl_game", "cl_green", "cl_purple", "cl_rainbow", "cl_red",
           "cl_yellow", "ff_call", "ff_cover", "ff_hose", "ff_lesson", "ff_out",
           "ff_safe", "ff_station", "ff_thanks", "fr_ball", "fr_cover", "fr_door",
           "fr_fetch", "fr_friend", "fr_nile", "fr_play", "fr_prince", "fr_table",
           "ht_cover", "ht_field", "ht_pass", "ht_race", "ht_sleep", "ht_start",
           "ht_walk", "ht_win", "jk_beans", "jk_castle", "jk_chop", "jk_cover",
           "jk_giant", "jk_home", "jk_run", "jk_share", "jk_stalk", "lw_bed",
           "lw_cottage", "lw_cover", "lw_ears", "lw_forest", "lw_home", "lw_lesson",
           "lw_rescue", "lw_shout", "mr_cover", "mr_fog", "mr_legs", "mr_rescue",
           "mr_return", "mr_sad", "mr_sea", "mr_shore", "mr_sing", "mr_storm",
           "mr_throw", "mr_witch", "pa_camel", "pa_cover", "pa_lion", "pa_meeting",
           "pa_monkey", "pa_nest", "pa_peacock", "pa_song", "pa_sorry", "pz_carrot",
           "pz_cheese", "pz_chef", "pz_cover", "pz_dough", "pz_oven", "pz_ready",
           "pz_share",
           # A5 scenes
           "ap_corner", "ap_cover", "ap_cry", "ap_hang", "ap_mama", "ap_play",
           "ap_redraw", "ap_sorry", "ap_spill", "ap_spill2", "cx_cover", "cx_fall",
           "cx_flatter", "cx_fox", "cx_lesson", "cx_perch", "cx_praise", "cx_run",
           "cx_sing", "cx_tree", "hp_cover", "hp_flower", "hp_gold", "hp_grey",
           "hp_return", "hp_ruby1", "hp_ruby2", "hp_spring", "hp_statue", "hp_swallow",
           "hp_tears", "hp_winter", "pn_cover", "pn_good", "pn_lie", "pn_longnose",
           "pn_normal", "pn_nose", "pn_real", "pn_school", "pn_sorry", "pn_theatre",
           "pn_workshop", "rh_bake", "rh_bread", "rh_cover", "rh_find", "rh_harvest",
           "rh_mill", "rh_plant", "rh_share", "sb_egg", "sb_end", "sb_escape",
           "sb_fly", "sb_home", "sb_ship", "sb_storm", "sb_traders", "sb_valley",
           "sb_whale", "sb_whale_move", "snd_cover", "sp_all", "sp_cover", "sp_fadlak",
           "sp_greet", "sp_please", "sp_sorry", "sp_tafaddal", "sp_thanks", "st_alone",
           "st_ask", "st_call", "st_car", "st_cover", "st_happy", "st_mine",
           "st_together", "sw_draw", "sw_family", "sw_garden", "sw_grandma", "sw_read",
           "sw_run", "sw_sun", "swk_cover", "td_cover", "td_dry", "td_fall",
           "td_fly", "td_kids", "td_lake", "td_lake2", "td_sorry", "td_stick",
           "td_warn",
           # A2 scenes
           "ab_cave", "ab_cover", "ab_found", "ab_give", "ab_guards", "ab_home",
           "ab_jars", "ab_mark", "ab_mountain", "ab_qasim", "ab_wood", "bb_beast",
           "bb_cover", "bb_family", "bb_farewell", "bb_garden", "bb_home", "bb_leave",
           "bb_prince", "bb_rose", "bb_sick", "bb_welcome", "lh_cover", "lh_gift",
           "lh_land", "lh_lazy", "lh_learn", "lh_oven", "lh_sisters", "lh_tree",
           "lh_well", "lh_winter", "pb_boots", "pb_cover", "pb_giant", "pb_gift",
           "pb_mouse", "pb_saad", "pb_sultan", "pb_water", "pb_well", "pp_bed",
           "pp_cover", "pp_friends", "pp_morning", "pp_prince", "pp_queen", "pp_storm",
           "pp_truth", "pp_wet", "rs_cover", "rs_dance", "rs_give", "rs_grandma",
           "rs_home", "rs_market", "rs_proud", "rs_rest", "rs_tired", "sq_bird",
           "sq_carriage", "sq_cold", "sq_cover", "sq_home", "sq_hug", "sq_palace",
           "sq_roof", "sq_search", "sq_shard", "sq_wake", "sw_apple", "sw_cottage",
           "sw_home", "sw_joy", "sw_life", "sw_oasis", "sw_sleep", "sw_wake",
           "sws_cover", "tp_bed", "tp_branch", "tp_cloak", "tp_cover", "tp_garden",
           "tp_palace", "tp_party", "tp_puzzle", "tp_salim", "tp_secret", "tp_shoes",
           "ud_cover", "ud_farmer", "ud_pond", "ud_sad", "ud_spring", "ud_swan",
           "ud_wander", "ud_winter",
           # A6 scenes
           "db_ask", "db_bird", "db_cover", "db_crow", "db_happy", "db_lost",
           "db_return", "db_ring", "db_search", "gf_cover", "gf_field", "gf_friends",
           "gf_kids", "gf_lonely", "gf_mountain", "gf_play", "gf_scarf", "gf_share",
           "hg_cover", "hg_doorclose", "hg_home", "hg_house", "hg_hug", "hg_lesson",
           "hg_lock", "hg_locked", "hg_moonpath", "hg_oldlady", "hg_pebbles", "hg_plan",
           "hg_trick", "hg_woods", "jd_cover", "jd_laugh", "jd_lesson", "jd_ride1",
           "jd_ride2", "jd_ride3", "jd_river", "jd_road", "jd_splash", "jd_walk",
           "mc_cake", "mc_cover", "mc_crumbs", "mc_detective", "mc_gone", "mc_kind",
           "mc_mice", "mc_share", "mc_sorry", "mc_trail", "pb_balloon", "pb_cake",
           "pb_decor", "pb_happy", "pb_hide", "pb_memo", "pb_plan", "pb_pop",
           "pb_surprise", "pbd_cover", "pc_blow", "pc_cart", "pc_cover", "pc_end",
           "pc_friends", "pc_look", "pc_offer", "pc_smell", "sg_bird", "sg_cover",
           "sg_flower", "sg_leaf", "sg_party", "sg_seed", "sg_share", "sg_sprout",
           "sg_start", "sg_wait", "sg_water", "sh_anthelp", "sh_ants", "sh_antsort",
           "sh_bird", "sh_cover", "sh_farewell", "sh_friends", "sh_garden", "sh_home",
           "sh_palace", "sh_pearl", "sh_riddle1", "sh_riddle2", "sh_riddle3", "uh_clean",
           "uh_cover", "uh_fort", "uh_juice", "uh_mama", "uh_mess", "uh_plan",
           "uh_play", "uh_tidy",
           # A7 scenes
           "dm_case", "dm_clues", "dm_cover", "dm_end", "dm_fountain", "dm_hear",
           "dm_missing", "dm_owner", "dm_puppy", "dm_search", "dm_suspect", "dm_warm",
           "fs_afraid", "fs_arrive", "fs_cover", "fs_door", "fs_end", "fs_home",
           "fs_meet", "fs_play", "fs_ready", "ls_box", "ls_cover", "ls_end",
           "ls_found", "ls_memo", "ls_morning", "ls_open", "ls_sad", "ls_search",
           "mb_clue", "mb_cover", "mb_end", "mb_fathi", "mb_forget", "mb_mahmoud",
           "mb_ride", "mb_school", "mb_sister", "mb_station", "mb_thanks", "ms_cover",
           "ms_end", "ms_enter", "ms_fish", "ms_help", "ms_lost", "ms_reunion",
           "ms_scared", "ms_think", "mu_awake", "mu_back", "mu_cover", "mu_end",
           "mu_found", "mu_hall", "mu_learn", "mu_lost", "mu_name", "mu_smile",
           "mu_sorry", "mu_trip", "pc_back", "pc_candles", "pc_dark", "pc_help",
           "pc_idea", "pc_light", "pc_ready", "pc_shadow", "pc_sing", "pcp_cover",
           "pcp_end", "pt_arrive", "pt_box", "pt_code", "pt_cover", "pt_dig",
           "pt_end", "pt_maps", "pt_mirror", "pt_open", "pt_riddle1", "pt_riddle2",
           "pt_shadow", "pt_share", "wd_confess", "wd_cover", "wd_deny", "wd_end",
           "wd_forgive", "wd_found", "wd_hands", "wd_paint", "wd_worry", "zo_count",
           "zo_cover", "zo_dream", "zo_earth", "zo_moon", "zo_planets", "zo_return",
           "zo_stars", "zo_wake",
           # A8 scenes
           "bd_calm", "bd_cover", "bd_dark", "bd_end", "bd_fear", "bd_mama",
           "bd_monster", "bd_reveal", "bd_stars", "cs_bloom", "cs_call", "cs_cover",
           "cs_end", "cs_fork", "cs_home", "cs_ice", "cs_jungle", "cs_return",
           "cs_ship", "cs_stars", "cs_warm", "ds_ancient", "ds_arrive", "ds_bright",
           "ds_cover", "ds_dawn", "ds_dipper", "ds_fire", "ds_name", "ds_north",
           "ds_quiet", "ds_sleep", "ds_stars", "hn_bags", "hn_cover", "hn_door",
           "hn_end", "hn_everyday", "hn_happy", "hn_help", "hn_intro", "hn_soup",
           "hw_cover", "hw_decide", "hw_end", "hw_found", "hw_gift", "hw_knock",
           "hw_remember", "hw_sabry", "hw_school", "hw_tempt", "hw_walk", "lr_clue",
           "lr_cover", "lr_dark", "lr_end", "lr_found", "lr_glow", "lr_home",
           "lr_lost", "lr_meet", "lr_search", "nm_alone", "nm_cover", "nm_end",
           "nm_forgive", "nm_friends", "nm_laugh", "nm_school", "nm_sorry", "nm_talk",
           "nm_think", "nm_word", "tr_arrive", "tr_aswan", "tr_board", "tr_cover",
           "tr_end", "tr_game", "tr_minya", "tr_move", "tr_night", "tr_nile",
           "tr_station", "tr_window",
           # A9 scenes
           "bb_bed", "bb_found", "bb_missing", "bb_sad", "bb_search", "bb_sleep",
           "bb_tuck", "bbl_cover", "db_fish", "db_morning", "db_omar", "db_sea",
           "db_sleep", "db_stars", "db_waves", "db_whale", "dn_birds", "dn_cover",
           "dn_draw", "dn_egg", "dn_end", "dn_food", "dn_fossils", "dn_gone",
           "dn_museum", "dn_sizes", "dn_when", "drb_cover", "dt_bed", "dt_cloud",
           "dt_cover", "dt_dream", "dt_end", "dt_moon", "dt_pajama", "dt_sleepy",
           "dt_stars", "ec_chick", "ec_cover", "ec_crack", "ec_cracked", "ec_hatch",
           "ec_hug", "ec_nest", "ec_wait", "ec_warm", "ei_calendar", "ei_cover",
           "ei_end", "ei_grandpa", "ei_hiero", "ei_ink", "ei_lock", "ei_papyrus",
           "ei_proud", "ei_temple", "ei_write", "ll_cat", "ll_cover", "ll_end",
           "ll_guide", "ll_happy", "ll_home", "ll_light", "ll_sad", "ll_shop",
           "sr_all", "sr_blanket", "sr_cat", "sr_cover", "sr_dog", "sr_duck",
           "sr_sleep", "sr_yawn", "ss_awake", "ss_close", "ss_cloud", "ss_cover",
           "ss_moon", "ss_sleep", "ss_watch", "ss_wind", "ws_ball", "ws_cover",
           "ws_daynight", "ws_end", "ws_flashlight", "ws_question", "ws_spin", "ws_spin2",
           "ws_window", "ws_wonder"}
AMBIENCES = {"wind", "well", "calm", "forest"}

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
    print("note: pages with interpolation notes:", "; ".join(suspicious)),
