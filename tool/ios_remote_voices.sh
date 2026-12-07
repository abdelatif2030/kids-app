#!/usr/bin/env bash
# iOS store build: the English/German/French/Italian voice clips stream from the owner's R2 bucket (like the Android build),
# so the app stays near 800 MB. Usage: prepare (before `flutter build ipa`) | restore (after). Edits pubspec.yaml and the voice manifest.js, restore puts both back.
set -e
cd "$(dirname "$0")/.."
R2="${LEARN_VOICE_R2_URL-https://pub-0be2a52cbdc9457abd633a86141df8da.r2.dev}"
LANGS="en de fr it"
M=assets/games/learn_voice/manifest.js
B=build/ios_voices_backup
case "${1:-}" in
  prepare)
    [ -n "$R2" ] || { echo "LEARN_VOICE_R2_URL is empty"; exit 1; }
    [ -d "$B" ] && { echo "already prepared (run restore first)"; exit 1; }
    mkdir -p "$B" && cp pubspec.yaml "$B/pubspec.yaml" && cp "$M" "$B/manifest.js"
    for l in $LANGS; do sed -i "\#^[[:space:]]*- assets/games/learn_voice/$l/\$#d" pubspec.yaml; done
    printf '\nwindow.__learnVoiceBases={%s};\n' "$(for l in $LANGS; do printf '"%s":"%s/learn_voice/",' "$l" "${R2%/}"; done | sed 's/,$//')" >> "$M"
    echo "iOS voices prepared: $LANGS stream from $R2. Now build, then run: $0 restore" ;;
  restore)
    [ -d "$B" ] || { echo "nothing to restore"; exit 0; }
    cp "$B/pubspec.yaml" pubspec.yaml; cp "$B/manifest.js" "$M"; rm -rf "$B"; echo "restored" ;;
  *) echo "usage: $0 prepare|restore"; exit 2 ;;
esac
