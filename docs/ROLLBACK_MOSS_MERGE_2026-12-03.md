# Rollback plan: the Manager's games merge (2026-12-03)

What was merged into `feature/rehlaty`: branch `integrate/moss-games-2026-12-03` (50 approved games taken one by one from `ai/moss-work` at handover pin `1ca8baa91`, plus the 26-situations work and its voices, plus the girls' games voice pack).

## Rollback points (all exist on GitHub)
| What | Ref | Meaning |
|---|---|---|
| Source before the merge | tag `pre-moss-merge-2026-12-03` = `cbe10c663` | the last `feature/rehlaty` before this merge |
| Live demo before the merge | tag `pre-moss-demo-2026-12-03` = `1b6de178e` | the `demo-site` branch before the 50 games |
| The Manager's untouched source | branch `ai/moss-work` = `1ca8baa91` (frozen) | never modified by this work |

## A. One game is bad (most likely case)
Restore only that game from the tag, commit, then patch the demo:
```
git checkout pre-moss-merge-2026-12-03 -- assets/games/<game> game_src/<source folder>
git commit -m "Revert <game> to the pre-merge version"
```
A game that did not exist before the merge cannot be restored this way: delete its folder and its pubspec entries instead.

## B. The whole merge is bad
Revert the single merge commit (no history rewrite, no force push):
```
git switch feature/rehlaty
git log --merges -1 --format=%H          # the merge commit of integrate/moss-games-2026-12-03
git revert -m 1 <that commit>
git push origin feature/rehlaty
```
Only use `git reset --hard pre-moss-merge-2026-12-03` with the owner's explicit yes (it rewrites the branch).

## C. The live demo is bad
Put the old build back with a NEW commit on `demo-site` (no force push):
```
git switch demo-site            # or a worktree of origin/demo-site
git checkout pre-moss-demo-2026-12-03 -- .
git commit -m "Revert demo to the pre-moss state"
git push origin demo-site
```
Cloudflare Pages serves it within 1 to 3 minutes. Verify by content-type and file size, not only HTTP 200.

## D. What needs no rollback
- Voice clips on R2 only add files; old clips are untouched and unused files cost nothing.
- Backups of the new voices: `D:\rehlaty_backups\SITUATIONS_NEW26_AND_AR_2026-12-03.zip`.

## Known issues that exist before and after the merge (not caused by it)
- `test/apple_review_test.dart`: the words "coming soon" inside a code comment in `lib/stories/book_library.dart`.
- `test/fun_sections_test.dart`: `sky_ace` has a card but is outside every section on purpose (owner decision).
- The letters game bundle (2.2 MB) is over the 1.8 MB asset-budget test: situations should load on demand.
