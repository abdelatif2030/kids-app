#!/usr/bin/env python3
"""Prepares the drawing lessons («ارسم معايا») and the cartoon series for upload. It NEVER uploads anything, and it never
changes, moves or deletes anything on the Drive.

Drawing lessons come from EVERY folder on the Drive whose name starts with «Rehlaty Drawing Videos — Approved» (titles
from their INDEX.md files). Series episodes come from the folders listed in SERIES (title = file name), and are copied to
a local work folder before anything reads them. Written into the output folder:

    videos/draw_<level>_<name>_p.mp4   portrait cut  (1080x1920)
    videos/draw_<level>_<name>_l.mp4   landscape cut (1920x1080)
    posters/draw_<level>_<name>.jpg    the finished drawing (a late frame of the landscape cut)
    videos/series_<id>_NN.mp4          one episode (landscape only: there is no portrait master)
    posters/series_<id>_NN.jpg
    lessons.json                       the CURRENT public list, untouched, plus these entries

Drawing videos are never re-encoded. An episode is re-encoded (720p, H.264, like tools/prepare_videos.ps1) only when it is
much heavier than streaming needs. Otherwise only the MP4 index is moved to the front (when it is at the end), so a video
starts before it has all downloaded. New drawing lessons go at the TOP of the drawing block of lessons.json, so the app
shows the newest first; episodes are ordered by their number.

To add more later: a new «Rehlaty Drawing Videos — Approved ...» folder (<level>_<name>_p.mp4 and _l.mp4 with a row in an
INDEX.md), or a new «الحلقة N - title.mp4» in a series folder. Run this again (--only-new writes only what is not public
yet), upload the videos and posters, and upload lessons.json LAST.

Needs Python 3.10+, ffmpeg and ffprobe.
"""
import argparse
import json
import re
import shutil
import struct
import subprocess
import sys
import urllib.request
from pathlib import Path

DEFAULT_DRIVE = r"E:\My Drive"
DEFAULT_OUT = r"D:\dev-work\drawing_upload"
DEFAULT_WORK = r"D:\dev-work\series_work"
PUBLIC_LIST = "https://pub-9f36e80d6d2349feb9be77f9ef1dc3ad.r2.dev/lessons.json"
USER_AGENT = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"

DRAWING_PREFIX = "Rehlaty Drawing Videos — Approved"
LEVEL_AGES = {"l1": (2, 3), "l2": (4, 5), "l3": (6, 8)}
SIZES = {"p": (1080, 1920), "l": (1920, 1080)}
FILE_NAME = re.compile(r"^(L\d+)_([A-Za-z0-9-]+(?:_[A-Za-z0-9-]+)*)_([pl])\.mp4$")
ID_PATTERN = re.compile(r"^[a-z0-9][a-z0-9_-]{0,39}$")  # the same rule the app applies
# Only for an approved video whose folder's INDEX.md has no row for it; the title is the one written on screen in the
# video itself. A row in an INDEX.md always wins.
TITLES_SEEN_ON_SCREEN = {("l2", "turtle"): "سلحفاة"}  # batch 2 was indexed before the turtle arrived

# folder is relative to the Drive. A new series is one more row here; the app needs no change.
SERIES = [
    {"id": "zs", "name": "زين وسلمى وميمو", "ages": (1, 8),
     "folder": "Rehlaty Memo videos/زين وسلمى وميمو - الحلقات الكاملة (1-10)",
     "poster_at": {5: 5}},  # episode 5 is in the middle of a dissolve at the usual second
]
EPISODE_NAME = re.compile(r"^الحلقة\s+(\d+)\s*-\s*.+$")
MAX_KBPS = 2500  # above this (or above 720p) an episode is re-encoded


def fail(message):
    sys.exit(f"ERROR: {message}")


# ---- drawing -------------------------------------------------------------------------------------------------------

def drawing_folders(drive):
    return sorted(p for p in drive.iterdir() if p.is_dir() and p.name.startswith(DRAWING_PREFIX))


def read_index_rows(sources):
    """(level, name) -> {'title', 'ages'} from every markdown table in every INDEX.md that has Lesson and Title (ar)."""
    rows = {}
    order = []
    for index in (i for source in sources for i in sorted(source.rglob("INDEX.md"))):
        header = None
        for line in index.read_text(encoding="utf-8-sig").splitlines():
            line = line.strip()
            if not line.startswith("|"):
                header = None
                continue
            cells = [c.strip() for c in line.strip("|").split("|")]
            if header is None:
                header = cells
                continue
            if all(set(c) <= set("-: ") for c in cells):
                continue
            row = dict(zip(header, cells))
            if not {"Lesson", "Title (ar)", "Level"} <= row.keys():
                continue
            key = (row["Level"].lower(), row["Lesson"].lower())
            if key not in rows:
                order.append(key)
            rows[key] = {"title": row["Title (ar)"], "ages": row.get("Age", "")}
    return rows, order


def find_videos(sources):
    videos = {}
    for path in (p for source in sources for p in sorted(source.rglob("*.mp4"))):
        m = FILE_NAME.match(path.name)
        if not m:
            fail(f"unexpected video name: {path}")
        key = (m[1].lower(), m[2].lower())
        cuts = videos.setdefault(key, {})
        if m[3] in cuts:
            fail(f"the same video twice: {cuts[m[3]]} and {path}")
        cuts[m[3]] = path
    return videos


# ---- files ---------------------------------------------------------------------------------------------------------

def probe(path):
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "stream=codec_type,codec_name,width,height,pix_fmt",
         "-show_entries", "format=duration,bit_rate", "-of", "json", str(path)],
        check=True, capture_output=True, text=True).stdout
    data = json.loads(out)
    video = next((s for s in data["streams"] if s["codec_type"] == "video"), None)
    audio = next((s for s in data["streams"] if s["codec_type"] == "audio"), None)
    if video is None or audio is None:
        fail(f"{path.name}: needs both picture and sound")
    return video, float(data["format"]["duration"]), int(data["format"]["bit_rate"]) // 1000


def playable(video):
    return video["codec_name"] == "h264" and video.get("pix_fmt") == "yuv420p"


def check_cut(path, cut):
    video, duration, _ = probe(path)
    if (video["width"], video["height"]) != SIZES[cut]:
        fail(f"{path.name}: expected {SIZES[cut]}, found {(video['width'], video['height'])}")
    if not playable(video):
        fail(f"{path.name}: must be H.264 yuv420p to play everywhere")
    return duration


def index_at_end(path):
    """True when the MP4 index (moov) comes after the data (mdat)."""
    with open(path, "rb") as f:
        while True:
            head = f.read(8)
            if len(head) < 8:
                return False
            size, kind = struct.unpack(">I4s", head)
            used = 8
            if size == 1:
                size = struct.unpack(">Q", f.read(8))[0]
                used = 16
            if kind == b"moov":
                return False
            if kind == b"mdat":
                return True
            if size < used:
                return False
            f.seek(size - used, 1)


def ffmpeg(*args):
    subprocess.run(["ffmpeg", "-v", "error", "-y", *map(str, args)], check=True)


def copy_video(source, target):
    if index_at_end(source):
        ffmpeg("-i", source, "-map", "0", "-c", "copy", "-movflags", "+faststart", target)
    else:
        shutil.copyfile(source, target)


def stream_video(source, target):
    """An episode: kept as it is unless much heavier than streaming needs."""
    video, _, kbps = probe(source)
    if playable(video) and video["height"] <= 720 and kbps <= MAX_KBPS:
        copy_video(source, target)
    else:
        ffmpeg("-i", source, "-vf", "scale=-2:'min(720,ih)'", "-c:v", "libx264", "-preset", "slow", "-crf", "24",
               "-pix_fmt", "yuv420p", "-profile:v", "main", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart",
               target)


def make_poster(video, at, target):
    ffmpeg("-ss", f"{at:.2f}", "-i", video, "-frames:v", "1", "-vf", "scale=640:360", "-q:v", "4", target)
    if not target.exists():
        fail(f"no poster frame from {video.name}")


def entry(lesson_id, title, category, ages, duration, size_from, video, poster, **more):
    if not ID_PATTERN.match(lesson_id):
        fail(f"id not accepted by the app: {lesson_id}")
    return {
        "id": lesson_id, "title": title, "category": category, "minAge": ages[0], "maxAge": ages[1],
        "durationSec": round(duration), "sizeMB": round(size_from.stat().st_size / 1048576, 1),
        "video": video, "poster": poster, **more,
    }


# ---- the list ------------------------------------------------------------------------------------------------------

def current_list(where):
    if where.startswith("https://"):
        request = urllib.request.Request(where, headers={"User-Agent": USER_AGENT, "Cache-Control": "no-cache"})
        with urllib.request.urlopen(request, timeout=30) as response:
            raw = response.read()
    else:
        raw = Path(where).read_bytes()
    data = json.loads(raw.decode("utf-8-sig"))
    if not isinstance(data, list) or not data:
        fail(f"the current list at {where} is not a non-empty JSON array; refusing to build a list that would drop lessons")
    return data


def merge(current, ours):
    """The current list with [ours] added. Other entries are never touched. An entry that is already published keeps its
    place (and is refreshed); new drawing lessons go at the top of the drawing block, new episodes at the end."""
    fresh = {e["id"]: e for e in ours}
    clash = [e["id"] for e in current if e.get("id") in fresh and e.get("category") != fresh[e["id"]]["category"]]
    if clash:
        fail(f"these ids already belong to other lessons: {clash}")
    published = {e.get("id") for e in current}
    new = [e for e in ours if e["id"] not in published]
    out = [fresh.get(e.get("id"), e) for e in current]
    drawing = [e for e in new if e["category"] == "drawing"]
    first = next((i for i, e in enumerate(out) if e.get("category") == "drawing"), len(out))
    out[first:first] = drawing
    return out + [e for e in new if e["category"] != "drawing"]


# ---- the two kinds -------------------------------------------------------------------------------------------------

def build_drawing(sources, out, skip):
    rows, order = read_index_rows(sources)
    videos = find_videos(sources)
    missing = [k for k in rows if k not in videos]
    if missing:
        print(f"note: listed in an INDEX but no video (skipped): {missing}")
    for key, title in TITLES_SEEN_ON_SCREEN.items():
        if key in videos and key not in rows:
            print(f"note: {key[0]}_{key[1]} has no INDEX row; using the title shown in the video")
            rows[key] = {"title": title, "ages": ""}
            order.append(key)
    untitled = [k for k in videos if k not in rows]
    if untitled:
        fail(f"videos with no title in any INDEX.md (add a row, titles are never invented): {untitled}")

    entries = []
    for key in sorted(videos, key=lambda k: (k[0], order.index(k))):
        level, name = key
        cuts = videos[key]
        if set(cuts) != {"p", "l"}:
            fail(f"{level}_{name}: needs both a portrait (_p) and a landscape (_l) file")
        if level not in LEVEL_AGES:
            fail(f"unknown level {level}")
        ages = LEVEL_AGES[level]
        written = rows[key]["ages"]
        if written and written != f"{ages[0]}-{ages[1]}":
            fail(f"{level}_{name}: the INDEX says ages {written}, level {level} is {ages[0]}-{ages[1]}")
        lesson_id = f"draw_{level}_{name}"
        durations = {cut: check_cut(path, cut) for cut, path in cuts.items()}
        portrait, landscape, poster = f"videos/{lesson_id}_p.mp4", f"videos/{lesson_id}_l.mp4", f"posters/{lesson_id}.jpg"
        if lesson_id not in skip:
            copy_video(cuts["p"], out / portrait)
            copy_video(cuts["l"], out / landscape)
            make_poster(cuts["l"], max(0.0, durations["l"] - 1.0), out / poster)
        # sizeMB is the portrait file, as for the other lessons
        entries.append(entry(lesson_id, rows[key]["title"], "drawing", ages, durations["p"], cuts["p"], portrait, poster,
                             videoLandscape=landscape))
    return entries


def build_series(drive, work, out, skip):
    entries = []
    for series in SERIES:
        source = drive / series["folder"]
        if not source.is_dir():
            fail(f"no series folder {source}")
        local = work / series["id"]
        local.mkdir(parents=True, exist_ok=True)
        episodes = {}
        for path in sorted(source.glob("*.mp4")):
            m = EPISODE_NAME.match(path.stem)
            if not m:
                fail(f"an episode file must be named «الحلقة N - title.mp4»: {path.name}")
            if int(m[1]) in episodes:
                fail(f"two files for episode {m[1]} in {source}")
            episodes[int(m[1])] = path
        for number, path in sorted(episodes.items()):
            copy = local / path.name
            if not copy.exists() or copy.stat().st_size != path.stat().st_size:
                shutil.copy2(path, copy)
            lesson_id = f"series_{series['id']}_{number:02d}"
            video, poster = f"videos/{lesson_id}.mp4", f"posters/{lesson_id}.jpg"
            _, duration, _ = probe(copy)
            if lesson_id not in skip:
                stream_video(copy, out / video)
                at = series.get("poster_at", {}).get(number, min(max(duration * 0.12, 1), 8))
                make_poster(copy, at, out / poster)
            size_from = out / video if (out / video).exists() else copy
            entries.append(entry(lesson_id, " ".join(path.stem.split()), "series", series["ages"], duration, size_from,
                                 video, poster, series=series["name"], episode=number))
    return entries


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--drive", default=DEFAULT_DRIVE)
    parser.add_argument("--out", default=DEFAULT_OUT)
    parser.add_argument("--work", default=DEFAULT_WORK, help="where episodes are copied before they are read")
    parser.add_argument("--current", default=PUBLIC_LIST, help="https address or file of the list that is public now")
    parser.add_argument("--only-new", action="store_true", help="write videos and posters only for what is not public yet")
    args = parser.parse_args()

    drive, out = Path(args.drive), Path(args.out)
    if not drive.is_dir():
        fail(f"no folder {drive} (is Google Drive running?)")
    for tool in ("ffmpeg", "ffprobe"):
        if shutil.which(tool) is None:
            fail(f"{tool} is not installed")
    sources = drawing_folders(drive)
    if not sources:
        fail(f"no «{DRAWING_PREFIX}...» folder in {drive}")
    for source in sources:
        print(f"reading {source.name}")

    current = current_list(args.current)
    skip = {e.get("id") for e in current} if args.only_new else set()
    (out / "videos").mkdir(parents=True, exist_ok=True)
    (out / "posters").mkdir(parents=True, exist_ok=True)

    drawing = build_drawing(sources, out, skip)
    episodes = build_series(drive, Path(args.work), out, skip)
    ours = drawing + episodes
    merged = merge(current, ours)
    ids = [e.get("id") for e in merged]
    if len(ids) != len(set(ids)):
        fail("duplicate ids in the merged list")
    (out / "lessons.json").write_text(json.dumps(merged, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    published = {e.get("id") for e in current}
    new = sum(1 for e in ours if e["id"] not in published)
    print(f"{len(drawing)} drawing lessons and {len(episodes)} episodes ({new} new); "
          f"lessons.json has {len(merged)} entries ({len(current)} before)")
    print(f"ready in {out}  (nothing was uploaded)")


if __name__ == "__main__":
    main()
