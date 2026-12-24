# Night plan, 2026-12-24 23:00 to 2026-12-25 16:00

Owner (24-12, 23:05): keep working with several agents until tomorrow at 4; when the usage limit ends, continue after it resets; take the decisions that would need his approval; he wants to wake up to a much stronger learning app and games.

**Whoever resumes (same or new session): read this file, then do the first unfinished item. Tick items and add one line to the log at the bottom after each step.**

## Limits of the delegated decisions (not covered, ever)
No passwords, accounts or payments; no paid generation or credits (Higgsfield, ElevenLabs...); no making or editing audio; no Firebase rules publish; no store submission; no deleting Drive files, storage objects or other people's files; no push to anything but origin; no secrets in files. New packages: avoid; if truly needed, free only, and write why in the log.

## Limits of time and machine
- 5-hour usage window resets about 02:10, then every 5 hours. Weekly limit resets 15:00 on 25-12 and was 58% used at 23:07: it can end the night early. When it is high, stop starting agents and finish merge + publish.
- Low memory: at most one flutter/dart build or test, one headless browser per agent. Never build while another heavy job runs if free RAM < 2 GB.
- Publish only after tests pass. Roll back point: demo-site `d4055ab96`, feature branch `ba9a432b1`.

## Using the limit (owner, 23:27: use it up fully before 16:00, at maximum output)
- Run as many agents as the machine allows (heavy: one flutter user, browsers one per agent; extra agents must be text or code only).
- **Reserve the end of the budget:** when the weekly limit is at 85% or more, tell agents to commit and stop, then only merge, test, publish and report. Unmerged work is worth nothing to the owner.
- Agents commit after every small step.
- At 23:27: 5-hour 50% (about 0.5% a minute with 4 agents), weekly 60% (about 6% an hour).

## Waves
- [ ] Wave 1 (running): `wt_store` store readiness; `wt_games` fun-games QA; `wt_learn` learning games; read-only code review (report in `D:\dev-work\audit\`).
- [ ] Checkpoint A: review each diff, run tests, merge into feature/rehlaty, publish demo, check live files.
- [ ] Wave 2: fix the code-review findings (by severity); parent weekly report share and curriculum map (competitor gaps); fun games not reached in wave 1; more learning levels/exercises per language; apply verified Hermes corrections (`D:\dev-work\hermes\review\out`).
- [ ] Checkpoint B: merge, full `flutter test` file by file, publish, check live.
- [ ] Android AAB build and size check (only when memory is free).
- [ ] Instinct folder (`G:\My Drive\Muse × Instinct — أصوات الألعاب`): look at every checkpoint; install delivered recordings (upload to R2), reply in «ردود من كلود كود».
- [ ] Morning report: README section 0 + simple Egyptian Arabic summary to the owner: done, not verified, needs him.

## Still needing the owner (do not block on these)
Real-phone test; publisher name/email/country; Play and Apple accounts and signing; listening to voices; credits list for the hidden series (from Instinct).

## Log
- 23:07 plan written; Chinese world live; Zein/Salma series hidden; Hermes reviewing word lists.
