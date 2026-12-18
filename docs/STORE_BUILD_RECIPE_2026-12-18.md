# Store build recipe (fixes blocker 2 of STORE_READINESS_AUDIT_2026-12-18)

A store build must pass the lessons host or the lessons section is empty (Apple 2.1/4.2 risk):

```
flutter build appbundle --release --dart-define=LESSONS_BASE_URL=https://pub-9f36e80d6d2349feb9be77f9ef1dc3ad.r2.dev
```

- That is the owner's public lessons bucket (`rehlaty-lessons`, not secret). A custom domain (e.g. lessons.<owner domain>) is better before launch; change only the define.
- Also add the same `--dart-define` to codemagic.yaml / any CI script when one exists.
- Rebuild the AAB after the 2026-12-18 game changes (the last AAB predates them).
- Owner-only blockers: kPublisherContact + privacy/support/terms e-mail, Play/Apple accounts, keystore backup, real-device test, Quran/Songs tiles (fill or hide).
