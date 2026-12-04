#!/usr/bin/env bash
# Store builds: keep ONLY the Arabic voice clips inside the app and fetch the other languages from the R2 bucket on demand.
#   bash tool/store_voice_pack.sh prepare     (before `flutter build appbundle` / `ipa`)
#   bash tool/store_voice_pack.sh restore     (after the build: puts every clip back)
# Nothing is deleted: the clips are MOVED to $STASH (default build/voice_stash) and restored byte for byte (checked by a count).
# Without this script nothing changes: every build still bundles all five languages (about 1.2 GB), which no store accepts well.
# Needs the owner's decision: those four languages then need the internet the first time a child plays them (docs/APP_SIZE_PLAN.md).
set -e
cd "$(dirname "$0")/.."
VOICE=assets/games/learn_voice
STASH="${STASH:-build/voice_stash}"
LANGS="en de fr it"
R2="${LEARN_VOICE_R2_URL-https://pub-0be2a52cbdc9457abd633a86141df8da.r2.dev}"
case "${1:-}" in
  prepare)
    [ -n "$R2" ] || { echo "LEARN_VOICE_R2_URL is empty: refusing to remove clips with nowhere to fetch them"; exit 1; }
    cp "$VOICE/manifest.js" "$STASH.manifest.js.orig" 2>/dev/null || { mkdir -p "$(dirname "$STASH")"; cp "$VOICE/manifest.js" "$STASH.manifest.js.orig"; }
    for l in $LANGS; do
      [ -d "$VOICE/$l" ] || continue
      mkdir -p "$STASH/$l"
      n=$(ls "$VOICE/$l" | wc -l)
      mv "$VOICE/$l"/* "$STASH/$l"/
      echo "$n" > "$STASH/$l.count"
      echo "# keeps the folder in the bundle" > "$VOICE/$l/.keep"
      echo "moved $n $l clips to $STASH/$l"
    done
    printf 'window.__learnVoiceBases={%s};\n' "$(for l in $LANGS; do printf '"%s":"%s/learn_voice/",' "$l" "${R2%/}"; done | sed 's/,$//')" >> "$VOICE/manifest.js"
    echo "Arabic stays inside the app; en/de/fr/it load from ${R2%/}. Run 'restore' after the build."
    ;;
  restore)
    for l in $LANGS; do
      [ -d "$STASH/$l" ] || continue
      rm -f "$VOICE/$l/.keep"
      mv "$STASH/$l"/* "$VOICE/$l"/
      want=$(cat "$STASH/$l.count"); have=$(ls "$VOICE/$l" | wc -l)
      [ "$want" = "$have" ] || { echo "COUNT MISMATCH for $l: expected $want, found $have"; exit 1; }
      rmdir "$STASH/$l"; rm -f "$STASH/$l.count"
      echo "restored $have $l clips"
    done
    cp "$STASH.manifest.js.orig" "$VOICE/manifest.js" && rm -f "$STASH.manifest.js.orig"
    ;;
  *) echo "usage: $0 prepare|restore"; exit 2 ;;
esac
