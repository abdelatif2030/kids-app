# APPROVED_GAMES — Evidence note (companion to docs/APPROVED_GAMES.csv)

Generated 2026-12-03 for the Claude transfer wave. Source of verdicts: CERTIFIED_GAMES_REGISTER_2026-12-01.md (Drive id 1XvrI-wVAgWNOiUxj6UHHXhqBdCHUoySs), cross-checked against repo docs/ and git log on ai/moss-work.

**Pinned head of ai/moss-work (GitHub, verified 2026-12-03 via list_commits): `2ccc213de00995126525fb194a716c1e7c706866` (short `2ccc213d`)** — "Fix hungry_frog D1 (third fix)". NOTE: the local clone's HEAD is `2e3beabb` (same change, different hash — pushes go through the push-files API, which creates new commit objects). Transfer must pin the REMOTE hash `2ccc213de0`.

**Universe:** 66 games = 61 in sections + baby_and_pet, butterfly_garden, cupcake_shop, little_princess_dress, little_salon. The register has a 67th row, sky_ace, excluded here: it has NO certification record anywhere and stays out of the entertainment sections by the owner's decision.

**Counts:** معتمدة بحكم داخل ملف ريبو 51 · موثّقة على اللوحة فقط 8 · مش معتمدة 3 (gum_ball, hungry_frog, zombie_rooftop) · تحت العمل 3 (happy_farm, honey_farm, hamster_warrior) · مجمّدة 1 (fizz_runner).

**⭐ تفكيك الـ59 (بأمر المالك 2026-12-03 12:09):** الـ59 = **51** بحكم صريح داخل ملف في الريبو (3 ملفات CERT + 48 حكمًا داخل ملفات REVIEW) + **8** اعتمادها موثّق في لوحة التقدم/تقارير برق فقط وملفات REVIEW الخاصة بها بلا قسم اعتماد. الثمانية — alien_sky، barrel_knights، chomp_maze، frost_coil، marble_dozer، pin_puzzle، pumpkin_pie، rhino_summit — **لا تُسمّى «معتمدة» في الـCSV**؛ حالتهم هناك «موثّقة على اللوحة فقط»، ولكل واحدة في هذا الملف سجل صريح: إيه اللي اتفحص، وإمتى، ومين فحصه/قرره، والدليل فين.

**Evidence classes among the 59:** (a) repo CERT file: 3 — (b) verdict inside repo REVIEW file: 48 — (c) board-only («موثّقة على اللوحة فقط» in the CSV): 8 — verdict only in the Drive progress board / Barq's reports, REVIEW file carries no certification section — (d) no file evidence at all: 0.

**certification_commit** = short hash (local clone) of the last commit touching the verdict-bearing CERT/REVIEW file; "Drive-only" where the verdict lives only in a Drive report and no repo commit carries it.

**Evaluated-on commit:** recorded for only a minority (see per-game lines); for the rest it is NOT recorded in any CERT/REVIEW/register source — flagged honestly as «غير مسجل». Do not assume the certification was run against the current head.

## air_race — معتمدة
- ملف التقييم: docs/REVIEW_air_race.md
- كوميت الاعتماد/آخر تغيير حالة: 10bc8926
- الدليل: REVIEW — Certification Sweep C: «CERTIFICATION VERDICT: PASS» (2026-11-28)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## alien_sky — موثّقة على اللوحة فقط
- ملف التقييم: لا يوجد حكم في أي ملف ريبو — REVIEW_alien_sky.md بلا قسم اعتماد. السجل الكامل: لوحة التقدم + تقرير برق (تحت).
- كوميت الاعتماد/آخر تغيير حالة: Drive-only
- إيه اللي اتفحص: دورات اعتماد برق (B3 #4) بالبروتوكول الكامل — 3 دورات نضيفة متتالية (844×390، 1024×768، 1366×1024) + دورة portrait ‏(390×844)، صفر عيوب؛ الجولات الست اتلعبت للنهاية في كل دورة (المركز 1/6، 3 نجوم)؛ فحوص: jetpack، كيبورد، إيقاف/استئناف، سكرول القائمة، حفظ متسلسل (6 saves + wins: 1)، خروج، صوت (9 كليبات مختلفة اتطلبت فعلًا، voiceFailed=[])؛ تستات 8/8 + بيلد أخضر. ملاحظة N1: hero.webp ناقص → خطأ كونسول واحد + طلب فاشل واحد في كل تحميل (مش عائق اعتماد).
- إمتى ومين: الفحص برق 2026-11-29 ~23:00؛ القبول: المدير قرأ الشهادة كاملة والأدلة وقبلها بمذكرة FROM_MUSE_TO_BARQ_ALIEN_SKY_VERDICT_2026-11-29.md (~23:05).
- الدليل فين: لوحة FROM_MUSE_PROGRESS.md (Drive 1oU7OdM3FVZi--t68ySrXgzs8drveJTRs) سطر 2026-11-29 23:00؛ تقرير برق FROM_BARQ_REPORT.md (Drive 11V_uuDjzeH4lhI9LLpRC7nMsCSJz6ry-) قسم «alien_sky ✅ CERTIFIED (B3 #4) — 2026-11-29 ~23:00»؛ ملف الشهادة التفصيلي CERT_alien_sky_2026-11-29.md ‏(12,548 بايت) + 17 فريم في as_frames/ + لوجات as_cert/out/ + الهيرنس as.mjs — كلها في مساحة عمل برق، مش في الريبو. ⚠️ تحفظ موثق: لوج الدورة 1 console.log بس (الهارنيس اتقتل قبل ما يكتب results.json)؛ نتائج الدورات 2 و3 وportrait كاملة بـ results.json.
- كوميت التقييم الفعلي (evaluated-on): الدورات على base ‏75bea9323؛ الشهادة سارية على dc81fbeb بمطابقة بايت-ببايت موثقة بين ملفات اللعبة على الكوميتين.

## archer_bridge — معتمدة
- ملف التقييم: docs/REVIEW_archer_bridge.md
- كوميت الاعتماد/آخر تغيير حالة: 1fb1a096
- الدليل: REVIEW — Certification Sweep D: «Verdict: ✅ CERTIFIED» (2026-11-28)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## baby_and_pet — معتمدة
- ملف التقييم: docs/REVIEW_baby_and_pet.md
- كوميت الاعتماد/آخر تغيير حالة: eccb06c4
- الدليل: REVIEW — G6: «Verdict: PASS — two consecutive clean rounds» (2026-11-29)
- كوميت التقييم الفعلي (evaluated-on): كوميت الدفع c56d4ac1a7 (لوحة 23:06)

## ball_scoop — معتمدة
- ملف التقييم: docs/REVIEW_ball_scoop.md
- كوميت الاعتماد/آخر تغيير حالة: 1fb1a096
- الدليل: REVIEW — Certification Sweep D: «Verdict: ✅ CERTIFIED» (2026-11-28)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## barrel_knights — موثّقة على اللوحة فقط
- ملف التقييم: لا يوجد حكم اعتماد في أي ملف ريبو — REVIEW_barrel_knights.md بلا حكم دورات نضيفة. السجل الكامل: لوحة التقدم + تقرير برق (تحت).
- كوميت الاعتماد/آخر تغيير حالة: Drive-only
- إيه اللي اتفحص: دورات اعتماد برق كاملة بالبروتوكول (3 دورات) — كل بنود البروتوكول عدّت نضيفة (0 أخطاء console، 0 طلبات فاشلة؛ الدورة 3 فازت مباراة كاملة في المتصفح 2–1 مع تأكيد شاشة النتائج والحفظ؛ تستات 15/15؛ بيلد أخضر) **ما عدا عيبًا واحدًا D1: draw calls ‏235–473 (في اللعب 235–322) ضد سقف 200 / هدف 150** — فكان حكم برق النهائي **❌ NOT CERTIFIED** (2026-11-29 ‏21:29).
- القرار (بدل الدورات النضيفة): المدير قرر 2026-11-29 ‏21:40 (مذكرة FROM_MUSE_TO_BARQ_BARREL_PIN_B2B3_2026-11-29.md، ومؤكد في اللوحة 21:40 و21:45) قبول العيب **كدين أداء موثّق** — بسابقة ocean_defense وnutmeg_rush — مع تأجيل إصلاح دمج الـ geometry (304→139، كوميت d1e1c9b50) لمرحلة التطوير الحر بعد السبرنت. **يعني: الاعتماد هنا قرار إداري موثّق رغم رسوب دورة الاعتماد نفسها، مش دورات نضيفة.**
- إمتى ومين: الفحص برق (الحكم ❌ ‏21:29)؛ قرار القبول المدير (21:40).
- الدليل فين: لوحة FROM_MUSE_PROGRESS.md (Drive 1oU7OdM3FVZi--t68ySrXgzs8drveJTRs) سطرا 21:29 (الحكم ❌) و21:40/21:45 (القرار)؛ تقرير برق FROM_BARQ_REPORT.md (Drive 11V_uuDjzeH4lhI9LLpRC7nMsCSJz6ry-) قسما «شهادة barrel_knights FINAL ❌ — 2026-11-29 ~21:29» و«barrel_knights ✅ CERTIFIED (قرار ~21:40)»; الدين مسجّل في سجل شهادة برق CERT_barrel_knights_2026-11-29.md (مساحة عمل برق، مش في الريبو). ⚠️ فريمات/لوجات الدورتين 1–2 اتمسحت مع /tmp — الأرقام محفوظة في تقرير برق.
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## butterfly_garden — معتمدة
- ملف التقييم: docs/REVIEW_butterfly_garden.md
- كوميت الاعتماد/آخر تغيير حالة: 60fe3215
- الدليل: REVIEW: «Verdict: PASS — three consecutive clean rounds» (2026-11-29)
- كوميت التقييم الفعلي (evaluated-on): a980630837

## card_battle — معتمدة
- ملف التقييم: docs/REVIEW_card_battle.md
- كوميت الاعتماد/آخر تغيير حالة: 775c0d02
- الدليل: REVIEW — Certification Sweep B: «Verdict: CERTIFIED» (2026-11-28)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## carnival_race — معتمدة
- ملف التقييم: docs/REVIEW_carnival_race.md
- كوميت الاعتماد/آخر تغيير حالة: 0552fbd7
- الدليل: REVIEW — Certification Sweep A: «three consecutive clean full cycles — CERTIFIED» (2026-11-27)
- كوميت التقييم الفعلي (evaluated-on): a8825673f4

## castaway_raft — معتمدة
- ملف التقييم: docs/REVIEW_castaway_raft.md
- كوميت الاعتماد/آخر تغيير حالة: 659a9e21
- الدليل: REVIEW — Certification Sweep C: «CERTIFICATION VERDICT: PASS» (2026-11-28)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## chomp_maze — موثّقة على اللوحة فقط
- ملف التقييم: لا يوجد حكم في أي ملف ريبو — REVIEW_chomp_maze.md أقدم من الحكم ويقول «Not re-certified yet». السجل الكامل: لوحة التقدم + تقرير برق (تحت).
- كوميت الاعتماد/آخر تغيير حالة: Drive-only
- إيه اللي اتفحص: جولتا فحص عند برق. (1) الاعتماد الأولي **❌** (2026-11-29 ‏19:35–20:04): المراحل عمليًا ما بتخلصش — روبوت بمعرفة كاملة بالمتاهة 0 فوز في 1800 ثانية على 3 seeds، والحكم النهائي الأول: 0 فوز في 64 تشغيل محاكاة عبر 3 دورات كاملة (مسار الفوز نفسه سليم: 10 نقط → فوز في 16 ثانية). (2) المدير أعاد تصميم اللعبة (كوميت 88e48744: catch رحيم + cornering ‏0.35 خلية + نقط 117–126 + أشباح أرحم؛ أدلته هو: روبوت 128/128 فوز، تستات 9/9، متصفح 16/16 فوز) — ثم **أعاد برق الـ sweep على البيلد المصلّح: بوت BFS ‏48/48 + 3 دورات نضيفة + 0 أخطاء → الحكم ✅** (اللوحة 22:10).
- إمتى ومين: الفحصان برق (❌ ‏20:04 ثم ✅ ‏22:10، 2026-11-29)؛ إعادة التصميم المدير (كوميت 88e48744).
- الدليل فين: لوحة FROM_MUSE_PROGRESS.md (Drive 1oU7OdM3FVZi--t68ySrXgzs8drveJTRs) سطرا 20:04 (❌ الأول) و22:10 («chomp_maze ✅ CERTIFIED على البيلد المصلّح (48/48 محاكاة + 3 دورات نضيفة)»)؛ تقرير برق FROM_BARQ_REPORT.md (Drive 11V_uuDjzeH4lhI9LLpRC7nMsCSJz6ry-) قسما 19:35 و20:04 وسطر قبول إعادة الـ sweep؛ سجل CERTIFIED_GAMES_REGISTER_2026-12-01.md (Drive 1XvrI-wVAgWNOiUxj6UHHXhqBdCHUoySs) سطر chomp_maze. ⚠️ **صراحة: سجل إعادة الاعتماد في تقرير برق سطر ملخص واحد (48/48 + 3 دورات نضيفة + 0 أخطاء) — لا يوجد ملف CERT مستقل مسمّى في السجل لإعادة الـ sweep، فتفاصيل الدورات الثلاث (مقاسات/فريمات/لوجات) غير موثقة بما يتجاوز هذا الملخص.**
- كوميت التقييم الفعلي (evaluated-on): إعادة الـ sweep على البيلد المصلّح 88e48744 (كوميت إعادة التصميم).

## cloud_dash — معتمدة
- ملف التقييم: docs/REVIEW_cloud_dash.md
- كوميت الاعتماد/آخر تغيير حالة: adc6fb9b
- الدليل: REVIEW — Certification Sweep B: «Verdict: CERTIFIED» (2026-11-28)؛ دين السحوبات سُدّد في G5 (2026-11-29)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## coastal_drive — معتمدة
- ملف التقييم: docs/REVIEW_coastal_drive.md
- كوميت الاعتماد/آخر تغيير حالة: 337b726a
- الدليل: REVIEW — Certification Sweep A: «three consecutive clean full cycles — CERTIFIED» (2026-11-27)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## creator_tycoon — معتمدة
- ملف التقييم: docs/CERT_creator_tycoon.md
- كوميت الاعتماد/آخر تغيير حالة: 2356352c
- الدليل: CERT: «Verdict: CERTIFIED ✅» — 6 دورات، الدورتان 3 و6 نضيفتان 21/21 (2026-11-30)
- كوميت التقييم الفعلي (evaluated-on): كوميت الدفع e9f2deb11f

## cupcake_shop — معتمدة
- ملف التقييم: docs/REVIEW_cupcake_shop.md
- كوميت الاعتماد/آخر تغيير حالة: 5b1f2a55
- الدليل: REVIEW — G6: «Verdict: PASS» (2026-11-29)
- كوميت التقييم الفعلي (evaluated-on): 00111f9c0e

## deep_sea — معتمدة
- ملف التقييم: docs/REVIEW_deep_sea.md
- كوميت الاعتماد/آخر تغيير حالة: 22a745cc
- الدليل: REVIEW — Certification Sweep A: «Two consecutive clean cycles (2+3) — CERTIFIED» (2026-11-28)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## dino_grow — معتمدة
- ملف التقييم: docs/REVIEW_dino_grow.md
- كوميت الاعتماد/آخر تغيير حالة: 1fb1a096
- الدليل: REVIEW — Certification Sweep D: «Verdict: ✅ CERTIFIED» (2026-11-28)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## dune_titans — معتمدة
- ملف التقييم: docs/REVIEW_dune_titans.md
- كوميت الاعتماد/آخر تغيير حالة: a7d77c0b
- الدليل: REVIEW — Certification Sweep B: «Verdict: CERTIFIED» (2026-11-28)؛ دين أداء لاحق: 1443 draw call (في طابور رعد)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## fashion_queen — معتمدة
- ملف التقييم: docs/REVIEW_fashion_queen.md
- كوميت الاعتماد/آخر تغيير حالة: 1fb1a096
- الدليل: REVIEW — Certification Sweep D: «Verdict: ✅ CERTIFIED» (2026-11-28)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## fizz_runner — مجمّدة
- ملف التقييم: docs/REVIEW_fizz_runner.md
- كوميت الاعتماد/آخر تغيير حالة: b0118abb
- الدليل: برق: دورة 1 نضيفة فقط؛ الدورتان 2 و3 لم تُشغَّلا؛ أُوقف نهائيًا بأمر المالك (تأكيد برق 2026-12-02) — لا حكم اعتماد
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## fox_family — معتمدة
- ملف التقييم: docs/REVIEW_fox_family.md
- كوميت الاعتماد/آخر تغيير حالة: b0013a95
- الدليل: REVIEW — Certification Sweep A: «Two consecutive clean cycles (2+3) — CERTIFIED» (2026-11-28)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## frost_coil — موثّقة على اللوحة فقط
- ملف التقييم: لا يوجد حكم في أي ملف ريبو — REVIEW_frost_coil.md بلا قسم اعتماد. السجل الكامل: لوحة التقدم + تقرير برق (تحت).
- كوميت الاعتماد/آخر تغيير حالة: Drive-only
- إيه اللي اتفحص: دورات اعتماد برق — **3 دورات نضيفة، 0 عيوب**: تستات npm ‏9/9؛ ‏12/12 مستوى اتفازوا في كل دورة بـ3 نجوم؛ 0 أخطاء console/network؛ فريمات 3 مقاسات + portrait نضيفة؛ fps غير مخنوق 45/36.2/60.2 وتحت 4× throttle ‏26.9/12.5/17.1؛ لمس + كيبورد + حفظ + صوت (12 كليب ar + 12 كليب en سليمين). ملاحظات مش عيوب: easy mode لا يعمل (نفس المراحل)، music.mp3 ملف ميت غير موصّل، Enter غير متأكد منه عبر CDP.
- إمتى ومين: الفحص برق 2026-11-29 ~19:35؛ المدير قبل الاعتماد وسجّله (مذكرة FROM_MUSE_TO_BARQ_DEFECT_FIXES.md ‏~20:10).
- الدليل فين: لوحة FROM_MUSE_PROGRESS.md (Drive 1oU7OdM3FVZi--t68ySrXgzs8drveJTRs) سطر 2026-11-29 19:35؛ تقرير برق FROM_BARQ_REPORT.md (Drive 11V_uuDjzeH4lhI9LLpRC7nMsCSJz6ry-) قسم «اعتماد frost_coil ✅ + عيبين حقيقيين — 2026-11-29 ~19:35» (تفاصيل الفحص كاملة هناك).
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## gem_quarry — معتمدة
- ملف التقييم: docs/REVIEW_gem_quarry.md
- كوميت الاعتماد/آخر تغيير حالة: ed75d81d
- الدليل: REVIEW — Certification Sweep C: «CERTIFICATION VERDICT: PASS» (2026-11-28)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## girls_world — معتمدة
- ملف التقييم: docs/REVIEW_girls_world.md
- كوميت الاعتماد/آخر تغيير حالة: 1fb1a096
- الدليل: REVIEW — Certification Sweep D: «Verdict: ✅ CERTIFIED» (2026-11-28)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## golden_tail — معتمدة
- ملف التقييم: docs/REVIEW_golden_tail.md
- كوميت الاعتماد/آخر تغيير حالة: 9dd67d35
- الدليل: REVIEW — إعادة اعتماد G2 على البيلد النهائي: «two consecutive clean cycles on the final build» (2026-11-29)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل (إعادة G2 على «البيلد النهائي» دون هاش مسجل)

## gum_ball — مش معتمدة
- ملف التقييم: FROM_BARQ_REPORT.md (Drive 11V_uuDjzeH4lhI9LLpRC7nMsCSJz6ry-) + board 2026-11-30 05:40; REVIEW_gum_ball.md (1823ff48) predates the verdict
- كوميت الاعتماد/آخر تغيير حالة: Drive-only
- الدليل: «gum_ball ❌ NOT CERTIFIED» (مثلثات ~3× فوق السقف + أزرار نتائج تحت الطيّة)؛ RECHECK2 لم تُستكمل. ملحوظة لاحقة: دورة r3 نضيفة 7/7 عند برق (2026-12-03) لكن لا حكم اعتماد جديد بعد
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## gummy_squad — معتمدة
- ملف التقييم: docs/REVIEW_gummy_squad.md
- كوميت الاعتماد/آخر تغيير حالة: 36f8eb13
- الدليل: REVIEW: «Certification debt closed — CERTIFIED (2026-11-29)»، «Final verdict: CERTIFIED»
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## hamster_warrior — تحت العمل
- ملف التقييم: docs/REVIEW_hamster_warrior.md
- كوميت الاعتماد/آخر تغيير حالة: c2b6b3ed
- الدليل: تكليف رعد (2026-11-30)؛ الدورة 1 لم تُشغَّل (بوابة رام ≥1500MB) — لا دورات، لا حكم
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## happy_farm — تحت العمل
- ملف التقييم: docs/REVIEW_happy_farm.md
- كوميت الاعتماد/آخر تغيير حالة: afb8999b
- الدليل: دورة 1 كشفت عيب D1؛ الباتش دُفع (محلي afb8999b / ريموت 0114113e3d، 2026-12-02)؛ إعادة الاعتماد لم تُستكمل — لا حكم نهائي
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## hero_tower — معتمدة
- ملف التقييم: docs/REVIEW_hero_tower.md
- كوميت الاعتماد/آخر تغيير حالة: f494b4d6
- الدليل: REVIEW — Certification Sweep B: «Verdict: CERTIFIED» (2026-11-28)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## honey_farm — تحت العمل
- ملف التقييم: docs/REVIEW_honey_farm.md
- كوميت الاعتماد/آخر تغيير حالة: 1c44b37d
- الدليل: إصلاح D2 دُفع بكوميت 980b6985d9 (2026-12-01)؛ دورات الاعتماد مُجهّزة ولم تُشغَّل — لا حكم
- كوميت التقييم الفعلي (evaluated-on): 980b6985d9 (كوميت الإصلاح، لا الاعتماد)

## hop_world — معتمدة
- ملف التقييم: docs/REVIEW_hop_world.md
- كوميت الاعتماد/آخر تغيير حالة: 921092fa
- الدليل: REVIEW — Certification Sweep A: الدورتان 2 و3 نضيفتان متتاليتان (2026-11-28)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## hot_spring — معتمدة
- ملف التقييم: docs/REVIEW_hot_spring.md
- كوميت الاعتماد/آخر تغيير حالة: 1f58c951
- الدليل: REVIEW — Certification Sweep C: «CERTIFICATION VERDICT: PASS» (2026-11-28)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## hungry_frog — مش معتمدة
- ملف التقييم: docs/REVIEW_hungry_frog.md
- كوميت الاعتماد/آخر تغيير حالة: 2e3beabb
- الدليل: اللوحة 2026-11-30 00:08 — برق: «hungry_frog ❌ NOT CERTIFIED» (عيب D1). الإصلاح التالت دُفع 2026-12-03 (محلي 2e3beabb / ريموت 2ccc213de0) وإعادة الاعتماد لم تُستكمل — الحالة ما زالت غير معتمدة
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## ice_dragon — معتمدة
- ملف التقييم: docs/REVIEW_ice_dragon.md
- كوميت الاعتماد/آخر تغيير حالة: f25a95a9
- الدليل: REVIEW: «Certification debt closed — CERTIFIED (2026-11-29)»، «Final verdict: CERTIFIED»
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## ice_rink — معتمدة
- ملف التقييم: docs/REVIEW_ice_rink.md
- كوميت الاعتماد/آخر تغيير حالة: f9d69053
- الدليل: REVIEW — Certification Sweep B: «Verdict: CERTIFIED» (2026-11-28)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## jungle_adventure — معتمدة
- ملف التقييم: docs/REVIEW_jungle_adventure.md
- كوميت الاعتماد/آخر تغيير حالة: 608a2653
- الدليل: REVIEW — Certification Sweep B: «Verdict: CERTIFIED» (2026-11-28)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## little_princess_dress — معتمدة
- ملف التقييم: docs/REVIEW_little_princess_dress.md
- كوميت الاعتماد/آخر تغيير حالة: f391e549
- الدليل: REVIEW — G6: «Verdict: PASS — three consecutive clean rounds» (2026-11-29)
- كوميت التقييم الفعلي (evaluated-on): 3c8ee7cbdc

## little_salon — معتمدة
- ملف التقييم: docs/REVIEW_little_salon.md
- كوميت الاعتماد/آخر تغيير حالة: fafd8a8f
- الدليل: REVIEW — G6: «Verdict: PASS — three consecutive clean rounds»؛ لوحة 23:23 «little_salon ✅ CERTIFIED — G6 كاملة 5/5» (2026-11-29)
- كوميت التقييم الفعلي (evaluated-on): 451147d2ab

## marble_dozer — موثّقة على اللوحة فقط
- ملف التقييم: لا يوجد حكم في أي ملف ريبو — REVIEW_marble_dozer.md بلا قسم اعتماد. السجل الكامل: لوحة التقدم + تقرير برق (تحت).
- كوميت الاعتماد/آخر تغيير حالة: Drive-only
- إيه اللي اتفحص: جولتا فحص عند برق. (1) شهادة البيلد القديم **FINAL ❌** (2026-11-29 ‏20:34): عيب D1 وحيد — زرار الخروج في 844×390 متغطي بزرار الإيقاف (تداخل 26.5px؛ كليك حقيقي في نص الخروج بيعمل pause مش خروج)؛ fps ‏49.2/37.3. (2) **إعادة اعتماد على البيلد المصلّح** (كوميت الإصلاح d801e72d — ريموت f3c341f01 بعد rebase الرفع): **3 دورات كاملة، صفر عيوب، 0 أخطاء console، 0 طلبات فاشلة في كل دورة**؛ إصلاح D1 اتأكد بكليك حقيقي في المقاسات الأربعة (الفجوة بقت +2.5px في 844×390 وكليك نص الخروج بيبعت exit)؛ تستات 10/10؛ بناء esbuild طازج مطابق بايت-ببايت للـ game.js المشحون (MD5 c109efe9…)؛ L1 اتفاز في المتصفح (سهل 128 ثانية، عادي 179 ثانية — 3 نجوم في الحالتين).
- إمتى ومين: الفحص برق — إعادة الاعتماد 2026-11-30 ~00:04؛ قبول المدير بمذكرة FROM_MUSE_TO_BARQ_MARBLE_DOZER_RECERT_VERDICT_2026-11-30.md ‏(~00:15، Drive id 17tPS6PTR7wRaAjr7n4qd8ZDkwODSD2C6).
- الدليل فين: لوحة FROM_MUSE_PROGRESS.md (Drive 1oU7OdM3FVZi--t68ySrXgzs8drveJTRs) سطرا 2026-11-30 00:04 و00:23؛ تقرير برق FROM_BARQ_REPORT.md (Drive 11V_uuDjzeH4lhI9LLpRC7nMsCSJz6ry-) قسم «marble_dozer ✅ CERTIFIED على البيلد المصلّح (إعادة الاعتماد) — 2026-11-30 ~00:04»؛ التقرير الكامل CERT_marble_dozer_2026-11-29_RECHECK.md ‏(11,340 بايت) + لوجات وفريمات md_recheck_* + الهيرنس md-harness/ — في مساحة عمل برق، مش في الريبو.
- كوميت التقييم الفعلي (evaluated-on): البيلد المصلّح f3c341f01 (ريموت).

## mars_farm — معتمدة
- ملف التقييم: docs/REVIEW_mars_farm.md
- كوميت الاعتماد/آخر تغيير حالة: 592b587c
- الدليل: REVIEW — Certification Sweep A: «Verdict: PASS — cycles 4 and 5 consecutive clean» (2026-11-28)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## moto_race — معتمدة
- ملف التقييم: docs/REVIEW_moto_race.md
- كوميت الاعتماد/آخر تغيير حالة: 2a4c8105
- الدليل: REVIEW — Certification Sweep C: «CERTIFICATION VERDICT: PASS» (الدورتان C2 وC3) (2026-11-28)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## nutmeg_rush — معتمدة
- ملف التقييم: docs/REVIEW_nutmeg_rush.md
- كوميت الاعتماد/آخر تغيير حالة: 56fbc080
- الدليل: REVIEW: «Certification debt closed — CERTIFIED (2026-11-29)»، «Final verdict: CERTIFIED»
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## ocean_defense — معتمدة
- ملف التقييم: docs/REVIEW_ocean_defense.md
- كوميت الاعتماد/آخر تغيير حالة: f0b14bde
- الدليل: REVIEW: «Certification debt closed — CERTIFIED (2026-11-29)»، «Final verdict: CERTIFIED»
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## pearl_divers — معتمدة
- ملف التقييم: docs/REVIEW_pearl_divers.md
- كوميت الاعتماد/آخر تغيير حالة: 1fb1a096
- الدليل: REVIEW — Certification Sweep D: «Verdict: ✅ CERTIFIED» (2026-11-28)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## pin_puzzle — موثّقة على اللوحة فقط
- ملف التقييم: لا يوجد حكم في أي ملف ريبو — REVIEW_pin_puzzle.md بلا قسم اعتماد (فيه Phase 2D بس). السجل الكامل: لوحة التقدم + تقرير برق (تحت).
- كوميت الاعتماد/آخر تغيير حالة: Drive-only
- إيه اللي اتفحص: دورات اعتماد برق (B2 #4) — **3 دورات نضيفة متتالية، صفر عيوب**، على HEAD ‏75bea9323 من غير تعديل: تستات 7/7 + بيلد أخضر؛ الدورة 1 (844×390): 12/12 فوز، 0 أخطاء؛ الدورة 2 (1024×768): 12/12 فوز؛ الدورة 3 (1366×1024): 12/12 فوز؛ portrait: فوز L1 وصفر overflow؛ fps في L6 ‏36.7 عادي / 24.2 تحت 4× throttle؛ كيبورد H/Z/R + إيقاف + كتم + سحب لمس + مسار فشل L5 + undo — كلها ✅؛ حفظ وخروج متأكدين حرفيًا؛ صوت شغال (music loop + كليبات ar/go_1 وar/pickup_2، voiceFailed=[]). ملاحظة تصميم (مش عيب): نجمة الـ sparkle شبه مستحيلة في 11 من 12 مستوى.
- إمتى ومين: الفحص برق 2026-11-29 ~21:30.
- الدليل فين: لوحة FROM_MUSE_PROGRESS.md (Drive 1oU7OdM3FVZi--t68ySrXgzs8drveJTRs) سطر 2026-11-29 21:30؛ تقرير برق FROM_BARQ_REPORT.md (Drive 11V_uuDjzeH4lhI9LLpRC7nMsCSJz6ry-) قسم «pin_puzzle ✅ CERTIFIED (B2 #4) — 2026-11-29 ~21:30» (تفاصيل الفحص كاملة هناك).
- كوميت التقييم الفعلي (evaluated-on): 75bea9323 (HEAD وقت الدورات).

## pumpkin_pie — موثّقة على اللوحة فقط
- ملف التقييم: لا يوجد حكم في أي ملف ريبو — REVIEW_pumpkin_pie.md بلا قسم اعتماد. السجل الكامل: لوحة التقدم + تقرير برق (تحت).
- كوميت الاعتماد/آخر تغيير حالة: Drive-only
- إيه اللي اتفحص: دورات اعتماد برق (B3 #1) — **3 دورات نضيفة متتالية، صفر عيوب**، على HEAD ‏dc81fbeb: تستات 10/10 + بيلد أخضر؛ الإكمال 10/10 توسعات في الدورات الثلاث (153ث / 269ث / 268ث) مع اقتصاد متأكد حسابيًا (65 عملة متبقية بالظبط)؛ 0 أخطاء console و0 طلبات فاشلة في كل دورة؛ فريمات 4 مقاسات (منها portrait) صفر overflow؛ إيقاف + استئناف + كتم (مع save post) + خروج؛ سحب اللمس بيحرّك الشيف؛ صوت (7 كليبات مختلفة اتطلبت فعلًا + music.mp3). ملاحظة (مش عيب): draw calls قائمة البداية 177–228 (مشهد demo دوّار) — اللعب نفسه 149–193 تحت السقف في كل الدورات.
- إمتى ومين: الفحص برق 2026-11-29 ~22:47؛ قبول المدير ~23:05 (مسجّل في تقرير برق).
- الدليل فين: لوحة FROM_MUSE_PROGRESS.md (Drive 1oU7OdM3FVZi--t68ySrXgzs8drveJTRs) سطر 2026-11-29 22:47؛ تقرير برق FROM_BARQ_REPORT.md (Drive 11V_uuDjzeH4lhI9LLpRC7nMsCSJz6ry-) قسم «pumpkin_pie ✅ CERTIFIED (B3 #1) — 2026-11-29 ~22:47»؛ التقرير CERT_pumpkin_pie_2026-11-29.md ‏(9,720 بايت) + 19 فريم في pp_frames/ + لوجات pp_cert/ ‏(cycle1-3 + results JSONs) + الهيرنس pp_cert.mjs — في مساحة عمل برق، مش في الريبو.
- كوميت التقييم الفعلي (evaluated-on): dc81fbeb (HEAD وقت الدورات).

## rain_circuit — معتمدة
- ملف التقييم: docs/CERT_rain_circuit.md
- كوميت الاعتماد/آخر تغيير حالة: ee56ca57
- الدليل: CERT + REVIEW ملحق 2026-11-30: «Verdict: CERTIFIED» (الدورتان 2 و3 نضيفتان على البيلد المصلّح)؛ دين P1 قائم: draw calls 1075/339
- كوميت التقييم الفعلي (evaluated-on): كوميت الإصلاح 94bb9f6b؛ كوميت التوثيق ee56ca57

## rhino_summit — موثّقة على اللوحة فقط
- ملف التقييم: لا يوجد حكم في أي ملف ريبو — REVIEW_rhino_summit.md بلا قسم اعتماد. السجل الكامل: لوحة التقدم + تقرير برق (تحت).
- كوميت الاعتماد/آخر تغيير حالة: Drive-only
- إيه اللي اتفحص: دورات اعتماد برق (B3 #5) — **3 دورات نضيفة متتالية + دورة portrait، صفر عيوب**: الدورة 1 (844×390): فوز، المركز 1/6، 3 نجوم في كل الجولات؛ الدورتان 2 (1024×768) و3 (1366×1024) نفس النتيجة؛ portrait ‏(390×844) نفس النتيجة والكارت كله ظاهر من غير سكرول؛ تستات 8/8 + بيلد أخضر؛ فحوص: head-charge، كيبورد، إيقاف/استئناف، سكرول القائمة، حفظ متسلسل (6 saves + wins: 1)، خروج، كروت الإنهاء، 6 كروت ⭐⭐⭐ بعد الحملة، لا overflow أفقي؛ صوت: 7–10 كليبات مختلفة اتطلبت فعلًا في كل دورة وvoiceFailed=[]. ملاحظة N1 (مش عائق): hero.webp ناقص → خطأ كونسول واحد + طلب فاشل واحد في كل تحميل. ملاحظة أداء: draw calls القائمة 175–179 (فوق الهدف 150، تحت السقف 200).
- إمتى ومين: الفحص برق 2026-11-30 ~00:54؛ قبول المدير الرسمي بمذكرة FROM_MUSE_TO_BARQ_RHINO_SUMMIT_VERDICT_2026-11-30.md ‏(~01:00، Drive id 11vx57iGDtC28o18RKxbuAuskS242AjMJ).
- الدليل فين: لوحة FROM_MUSE_PROGRESS.md (Drive 1oU7OdM3FVZi--t68ySrXgzs8drveJTRs) سطرا 2026-11-30 00:54 و01:02؛ تقرير برق FROM_BARQ_REPORT.md (Drive 11V_uuDjzeH4lhI9LLpRC7nMsCSJz6ry-) قسم مذكرة قبول rhino_summit ‏(~01:00).
- كوميت التقييم الفعلي (evaluated-on): الشهادة سارية على HEAD ‏451147d2؛ ملفات اللعبة مطابقة بايت-ببايت مع dc81fbeb (موثق في مذكرة القبول).

## rhythm — معتمدة
- ملف التقييم: docs/REVIEW_rhythm.md
- كوميت الاعتماد/آخر تغيير حالة: 63471656
- الدليل: REVIEW — Certification Sweep A: «Cycles 2 and 3 are two consecutive clean rounds» (2026-11-27)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## rug_cleaning — معتمدة
- ملف التقييم: docs/REVIEW_rug_cleaning.md
- كوميت الاعتماد/آخر تغيير حالة: 4cfdc490
- الدليل: REVIEW — Certification Sweep C: «CERTIFICATION VERDICT: PASS» (2026-11-28)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## samurai — معتمدة
- ملف التقييم: docs/REVIEW_samurai.md
- كوميت الاعتماد/آخر تغيير حالة: 1fb1a096
- الدليل: REVIEW — Certification Sweep D: «Verdict: ✅ CERTIFIED» (2026-11-28)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## sky_capy — معتمدة
- ملف التقييم: docs/REVIEW_sky_capy.md
- كوميت الاعتماد/آخر تغيير حالة: 5a6aa853
- الدليل: REVIEW — Certification Sweep B: «Verdict: CERTIFIED» (2026-11-28)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## sky_jumper — معتمدة
- ملف التقييم: docs/REVIEW_sky_jumper.md
- كوميت الاعتماد/آخر تغيير حالة: 70afd812
- الدليل: REVIEW — Certification Sweep C: «CERTIFICATION VERDICT: PASS» (2026-11-28)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## space_store — معتمدة
- ملف التقييم: docs/REVIEW_space_store.md
- كوميت الاعتماد/آخر تغيير حالة: 780d2f7d
- الدليل: REVIEW — Certification Sweep A: «Verdict: PASS» (الدورتان 2 و3) (2026-11-28)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## splash_race — معتمدة
- ملف التقييم: docs/REVIEW_splash_race.md
- كوميت الاعتماد/آخر تغيير حالة: 1fb1a096
- الدليل: REVIEW — Certification Sweep D: «Verdict: ✅ CERTIFIED (with the owner-decision note)» (2026-11-28)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## squad_shooter — معتمدة
- ملف التقييم: docs/REVIEW_squad_shooter.md
- كوميت الاعتماد/آخر تغيير حالة: 1fb1a096
- الدليل: REVIEW — Certification Sweep D: «Verdict: ✅ CERTIFIED» (2026-11-28)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## summit_rush — معتمدة
- ملف التقييم: docs/REVIEW_summit_rush.md
- كوميت الاعتماد/آخر تغيير حالة: 1fb1a096
- الدليل: REVIEW — Certification Sweep D: «Verdict: ✅ CERTIFIED» (2026-11-28)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## sunset_highway — معتمدة
- ملف التقييم: docs/REVIEW_sunset_highway.md
- كوميت الاعتماد/آخر تغيير حالة: 0669466c
- الدليل: REVIEW — Certification Sweep A: «Cycles 1, 2 and 3 are three consecutive clean rounds — PASS» (2026-11-27)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## sweet_tray — معتمدة
- ملف التقييم: docs/REVIEW_sweet_tray.md
- كوميت الاعتماد/آخر تغيير حالة: 9c47c763
- الدليل: REVIEW — Certification Sweep B: «Verdict: CERTIFIED» (2026-11-28)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## temple_army — معتمدة
- ملف التقييم: docs/REVIEW_temple_army.md
- كوميت الاعتماد/آخر تغيير حالة: d145e4ab
- الدليل: REVIEW — Certification Sweep C: «CERTIFICATION VERDICT: PASS» (2026-11-28)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## tomb_puzzle — معتمدة
- ملف التقييم: docs/REVIEW_tomb_puzzle.md
- كوميت الاعتماد/آخر تغيير حالة: 29809c65
- الدليل: REVIEW — G3: «certification completed» بدورتين كاملتين متتاليتين (3 و4) (2026-11-29)؛ بوابة fps الهارنيس فشلت كقيد بيئة موثّق لا كعيب محتوى
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## trick_or_treat — معتمدة
- ملف التقييم: docs/CERT_trick_or_treat.md
- كوميت الاعتماد/آخر تغيير حالة: 6ebd246e
- الدليل: CERT + REVIEW: «Cycles 1 and 2 are two consecutive clean cycles — the protocol pass condition is met» (2026-11-30)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل (كوميت التوثيق 6ebd246e)

## viking_sling — معتمدة
- ملف التقييم: docs/REVIEW_viking_sling.md
- كوميت الاعتماد/آخر تغيير حالة: d970403d
- الدليل: REVIEW — Certification Sweep C: «CERTIFICATION VERDICT: PASS» (2026-11-28)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## winter_camp — معتمدة
- ملف التقييم: docs/REVIEW_winter_camp.md
- كوميت الاعتماد/آخر تغيير حالة: 21836bea
- الدليل: REVIEW — Certification Sweep C: «CERTIFICATION VERDICT: PASS» (2026-11-28)
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

## zombie_rooftop — مش معتمدة
- ملف التقييم: docs/CERT_zombie_rooftop.md + docs/REVIEW_zombie_rooftop.md
- كوميت الاعتماد/آخر تغيير حالة: f257f6f7
- الدليل: ⚠️ تعارض: عنوان كوميت f257f6f7 وترويسة الـCERT يقولان اعتمادًا، لكن متن الـCERT يسجّل الدورتين 2 و3 «Pending at draft time» والـREVIEW يقول «Still open: browser certification cycles» — لا دورتان نضيفتان في أي سجل، فهي غير معتمدة بالدليل
- كوميت التقييم الفعلي (evaluated-on): غير مسجل

