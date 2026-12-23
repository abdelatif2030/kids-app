#!/usr/bin/env bash
# Android STORE build: move the big assets into an install-time Play Asset Delivery pack (the base module of an AAB is limited to
# 200 MB). Nothing in assets/ is moved or deleted: the pack is a COPY staged in android/rehlaty_content, and pubspec.yaml is edited
# only for the duration of the build (restore puts it back byte for byte).
#   bash tool/store_asset_pack.sh prepare
#   flutter build appbundle --release
#   bash tool/store_asset_pack.sh restore
# What goes in the pack: every folder under assets/games/, assets/book_stories, assets/book_stories_90 and assets/coloring. The English, German, French and
# Italian voice clips are NOT bundled: they load from the R2 bucket on demand (needs the internet the first time; Arabic stays offline).
# Loose pictures, audio, branding and the story UI stay in the base module.
# Why a copy and not a plugin: Play's install-time packs are merged into the app's AssetManager, so the same paths keep working
# (rootBundle, WebView file:///android_asset/flutter_assets/...). See docs/APP_SIZE_PLAN.md.
set -e
cd "$(dirname "$0")/.."
PACK=android/rehlaty_content/src/main/assets/flutter_assets
BACKUP=build/store_pack_pubspec.orig
R2="${LEARN_VOICE_R2_URL-https://pub-0be2a52cbdc9457abd633a86141df8da.r2.dev}"
REMOTE_LANGS="en de fr it"
dirs=$(for d in assets/games/*/ assets/book_stories/ assets/book_stories_90/ assets/coloring/; do [ -d "$d" ] && echo "${d%/}"; done)
case "${1:-}" in
  prepare)
    [ -n "$R2" ] || { echo "LEARN_VOICE_R2_URL is empty: the foreign voices would have nowhere to load from"; exit 1; }
    [ -f "$BACKUP" ] && { echo "already prepared (run restore first)"; exit 1; }
    mkdir -p build && cp pubspec.yaml "$BACKUP"
    rm -rf android/rehlaty_content/src
    for d in $dirs; do
      mkdir -p "$PACK/$(dirname "$d")"
      if [ "$d" = assets/games/learn_voice ]; then
        mkdir -p "$PACK/$d"
        for f in "$d"/*; do
          b=$(basename "$f"); skip=0
          for l in $REMOTE_LANGS; do [ "$b" = "$l" ] && skip=1; done
          [ $skip = 1 ] || [ "$b" = manifest.js ] || cp -rl "$f" "$PACK/$d/"
        done
        cp "$d/manifest.js" "$PACK/$d/manifest.js"   # a real copy: it is edited, the originals are hard links
        printf 'window.__learnVoiceBases={%s};\n' "$(for l in $REMOTE_LANGS; do printf '"%s":"%s/learn_voice/",' "$l" "${R2%/}"; done | sed 's/,$//')" >> "$PACK/$d/manifest.js"
      else
        cp -rl "$d" "$PACK/$d"
      fi
    done
    python3 - $dirs <<'PY'
import sys,re
dirs=[d.rstrip('/') for d in sys.argv[1:]]
out=[]
for line in open('pubspec.yaml',encoding='utf-8').read().split('\n'):
    m=re.match(r'\s*-\s+(assets/\S+)',line)
    if m and any(m.group(1).rstrip('/')==d or m.group(1).startswith(d+'/') for d in dirs): continue
    out.append(line)
open('pubspec.yaml','w',encoding='utf-8',newline='').write('\n'.join(out))
PY
    echo "pack staged: $(du -sm android/rehlaty_content/src | cut -f1) MB. Now: flutter build appbundle --release, then: bash tool/store_asset_pack.sh restore"
    ;;
  restore)
    [ -f "$BACKUP" ] && cp "$BACKUP" pubspec.yaml && rm -f "$BACKUP"
    rm -rf android/rehlaty_content/src
    echo "restored pubspec.yaml and removed the staged pack"
    ;;
  *) echo "usage: $0 prepare|restore"; exit 2 ;;
esac
