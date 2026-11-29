# ورقة شخصيات الحكايات التسعين — STORIES_90_CHARACTER_SHEET

**الحالة:** مرجع ثابت ملزم. أي حكاية من التسعين ترسم شخصية متكررة **لازم** تستخدم
الدوال دي بنفس الألوان والنِّسب — ممنوع إعادة رسم الشخصية من الصفر في حكاية تانية.
الكود المرجعي: `game_src/book_stories_90/src/index.html` (قسم `CHARACTERS 90`).

## ⚠️ قاعدة التصميم الجديدة — الحيوانات واقعية الشكل (قرار المالك 2026-11-28 23:35)
شخصيات الحيوانات لازم تبقى **قريبة من الحيوان الحقيقي**: تشريح ونِسَب واقعية
(الأسد يقرأ فورًا كأسد حقيقي الشكل، والفار كفار حقيقي) **داخل** الستايل الدافئ
اللطيف بتاعنا — ألوان دافئة ووشوش معبّرة، لكن **ممنوع أجسام مشوّهة أو نِسَب
تشيبي مبالغ فيها** (راس ضخم على جسم صغير، أرجل أعواد، إلخ). القاعدة دي ملزمة
لأي مكوّن حيواني جديد أو أي تعديل على الموجود من هنا ورايح. (فيديو «الأسد والفار
الصغير» اتسلّم واتعتمد من المالك كما هو — القاعدة تُطبق على كل اللي بعده.)

## نظام الحركة (الكل يعيش على الصفحة)

كل الشخصيات مرسومة SVG بالكود، ومتحركة بطبقات CSS + محرك كلام:

| الطبقة | التنفيذ | ملاحظات |
|---|---|---|
| رمش العيون | `eyeP()`: جفن بلون الجلد/الفراء يغطي العين كل ~4.6 ث (`anim-blink`) | كل الشخصيات بلا استثناء |
| تنفّس/تمايل خامل | `anim-breathe` على جسم الشخصية | حتى في اللقطات الساكنة |
| فم يتكلم | `mouthP(who, expr)`: الفم داخل `<g class="mouthG" data-mouth="who">` وبيتحرك (`anim-talk`) فقط أثناء كلمات الشخصية | المحرك `__book90` بيقرأ `talk: [{who, from, to}]` من story.json ويشغّل الفم في نطاق الكلمات دي بس — الفم ساكن برّه كلامه |
| مشي/جري | `anim-walkbob` للجسم + أرجل `anim-legswing` (وسريعة `anim-legswing-f`) + انتقال أفقي `anim-stride` بمتغيرات `--stride/--stridedur` | الشخصية تعبر المشهد فعليًا مش بتتبدل مكانها |
| إيماءات | ذراع ملوّحة `anim-wave`، هزّ رأس `anim-nod`، هزّ أذن `anim-ear`, نقر منقار `anim-peck`، رفرفة جناح `anim-flutter` | حسب المشهد |
| تعبيرات | معامل `expr` في كل دالة شخصية: `happy` افتراضي، `surprise` (عيون واسعة + حواجب مرفوعة + فم o)، `sad` (حواجب نازلة + فم مقلوب + دموع اختيارية)، `sleep` (عيون مقفولة)، `angry` (حواجب مائلة — ناعمة، ممنوع تخويف) | التعبير بيتبدل مع الـ beats حسب السرد |
| حركة محيطية | ذيل يهزّ، شعر بيطير (`anim-hairsway`)، مية بتتدفق (`anim-flow` على خطوط المية)، سحاب بيعدّي (`anim-drift`)، شمس بتلف ببطء، نجوم بتلمع، أوراق شجر بتتمايل | الخلفية نفسها حية |

قاعدة الأداء: الحركات transform/opacity فقط (مفيش layout)، وعدد العناصر المتحركة
في المشهد الواحد محدود — نفس ميزانية ALIVE بتاعة الألعاب.

## الشخصيات الثابتة

### الأسد سلطان — `lionSultan(x, y, s, o)`
- فراء ذهبي `#E8A33D`، لبدة بني غامق `#8A5A24` حوالين الوش كله، كمامة كريمي `#F7E3B0`.
- عيون كهرماني `#B97A1E`، أنف وردي غامق `#C96F5A`، شارب ٣ خطوط كل ناحية.
- أوضاع: `pose:'lie'` نايم (جسم ممدود + كفوف قدام)، `pose:'stand'` واقف، `walk:true` أرجل ماشية.
- تعبيرات: happy / surprise / sad / sleep / angry (غضب ناعم — زئيره صوت بس، شكله مش مخيف).

### الفأر الصغير — `mouse(x, y, s, o)`
- جسم رمادي فاتح `#B9BDC4`، ودنين كبار وردي من جوّه `#F2A7B8`، ذيل وردي طويل مموّج.
- عيون سودا كبيرة، أنف وردي، أسنان بيضاء صغيرة بتظهر مع `gnaw:true` (بيقرض).
- `run:true` = أرجل جارية + جسم بيتنطط. حجمه دايمًا صغير جنب الأسد (النسبة مقصودة قصصيًا).

### ميمو القط — `memoCat(x, y, s, o)` 🔒 تصميم مقفول من التطبيق
- برتقالي `#F59E0C` و أبيض: لهب أبيض على الجبهة، صدر وبطن وكفوف بيضاء.
- عيون **خضراء كبيرة**، أنف وردي، خطوط غامقة على الذيل والرجلين، ذيل مخطط بيهزّ دايمًا.
- ممنوع تغيير ألوانه — هو نفس قط التطبيق والحكايات الـ62.

### زين — `kid('zain', ...)` / سلمى — `kid('salma', ...)` / كريم — `kid('karim', ...)`
- زين: شعر بني مجعّد (دواير فوق الراس)، بشرة `#F2C094`، تيشيرت تركوازي `#2BB3A3`.
- سلمى: شعر بني طويل بضفيرتين مربوطين بشرايط، فستان وردي `#F28BB4`، بشرة `#F7CFA5`.
- كريم: شعر بني قصير مفرود، تيشيرت أخضر `#58B368`.
- كلهم: عيون بني غامق، خدود وردية، `variant:'wave'` ذراع بتلوّح.

### الست زمرد — `zumurrud(x, y, s, o)`
- ست كبيرة لطيفة: بشرة فاتحة، شعر رمادي تحت طرحة زرقاء هادية `#7FA8C9`، فستان بنفسجي غامق.
- تعبيراتها دايمًا ناعمة (خوفها خوف حنية مش شر) — ممنوع رسمها مخيفة.

### ربانزل — `rapunzelHead` / `rapunzelFull`
- بشرة فاتحة، عيون خضراء، فستان بنفسجي `#9B7EDE`.
- شعرها الذهبي `#F2C230` هو عنصر المشهد نفسه: `hairMass(h)` كتلة شعر نازلة من شباك البرج
  بتتمايل، وكريم بيتسلّق عليها (`anim-climb`) وبينزلوا عليها (`anim-descend`).
- البرج: برج حجري حوالين نخلة طويلة (`tower()`) — هوية مصرية بدل البرج الأوروبي.

### الذئب — `wolf(x, y, s, o)`
- رمادي `#9AA3AD`، كمامة فاتحة، ودنين مثلثة. شكله **طيب/محرج** مش شرير:
  تعبيره الافتراضي مرتبك، وممنوع أنياب بارزة أو عيون حمراء (قواعد اللطف).

### الكتاكيت — `chick(x, y, s, o)` و الفرخة الأم — `hen(x, y, s, o)`
- كتكوت: جسم أصفر `#FFD93B` دائري، منقار برتقالي بينقر (`variant:'peck'`)، رجلين برتقالي،
  خصلة ريش فوق الراس. بيتنطط (`anim-walkbob`) ويرفرف بجناح صغير.
- الأم: بيضاء، عرف أحمر صغير، منقار برتقالي، `variant:'cover'` جناحها بيغطي الكتاكيت.

### قطرة الماء — `qatra(x, y, s, o)`
- قطرة زرقاء `#4FB3E8` شفافة الحواف، وش جوّه القطرة (عيون + فم + خدود).
- `variant:'steam'` = نسخة البخار (أفتح + موجات حرارة طالعة) لمرحلة التبخّر في دورة الماء.

### شخصيات مساعدة مرسومة
سمكة `fishC`، خفاش طيب `batC`، فراشة `butterfly`، بومة الغابة (في مشاهد cf_owl)،
شمس و قمر و سحاب كعناصر خلفية حية في كل المشاهد.

## قواعد ملزمة لأي حكاية جاية
1. الشخصية المتكررة = نفس الدالة ونفس الألوان. شخصية جديدة تتضاف هنا الأول قبل أي حكاية.
2. كل صفحة فيها كلام لشخصية = `talk` range في story.json عشان فمها يتحرك مع كلماتها.
3. ممنوع وجوه للنبي ﷺ أو الأنبياء أو الصحابة أو الملائكة — دي قاعدة الحكايات الدينية
   وبتفضل سارية لو أي شخصية منهم ظهرت في التسعين (المفروض ما تظهرش أصلًا).
4. التعبيرات السلبية (حزن/خوف/غضب) دايمًا ناعمة وقصيرة — الطفل ما يتخضش.
5. كل مشهد جديد (`ART` id) يتسجل في `test_story.py` ART_IDS ويتاخد له فريمات مراجعة.
# ملحق ورقة الشخصيات — القسم A4 (يُدمج في docs/STORIES_90_CHARACTER_SHEET.md)

الكود المرجعي: `stories90_inbox/work/ext_a4.js` (يُدمج في `game_src/book_stories_90/src/index.html`
بنفس طريقة `ext_a1_a/b/c.js`). كل الشخصيات الجديدة بنفس نظام الحركة الملزم:
رمش (`eyeP`)، تنفّس (`anim-breath`)، فم `mouthP(who)` بيتحرك فقط أثناء
كلمات الشخصية (`talk` في story.json)، ونِسَب واقعية للحيوانات (قاعدة المالك
2026-11-28: ممنوع أجسام مشوّهة/تشيبي).

## قاعدة الأغاني (جديدة في A4)

التسجيلات قراءة مرحة بإيقاع، مش غناء. صفحات الأغاني (`story.song = true`)
بتستخدم نمط الكتاكيت: لحن مولّد بالكود (بنتاتونيك) + الكلمة الحالية بتنطّ
على الإيقاع (`songBounceK`). والشخصية الرئيسية في المشهد ملفوفة في
`dance()` — `anim-bob` بمدة `.6s` = نطّة كل ضربتين من اللحن (الضربة `.30s`).
التظليل تقريبي بالتصميم (القراءة الإيقاعية فيها وقفات قليلة، فمعظم الصفحات
SUSPICIOUS في `timings_validation.json` بسبب الاستيفاء — مش عيب في الصوت).

## شخصيات جديدة

### صدفة جنية البحر — `mermaid(x, y, s, o)` — فم `mermaid`
- جسم علوي لبنت صغيرة (بشرة `#f7cfa5`، شعر أخضر مزرق `#2e6f7e` طويل على
  الجنبين، صدفة وردية على الصدر) + ذيل سمكة لؤلؤي `#c9b8e8` بطول متناسق
  مع الجسم، زعنفة ذيل متفرعة وحراشف مرسومة. الذيل بيتمايل (`anim-tail`).
- تعبيرات: happy / sad / scared / laugh. بتظهر فوق الميّه أو جوّاها.
- أول ظهور: `a4_sultan_mermaid` (g041). اسمها صدفة — مش لولو.

### الحوتة الكبيرة — `whale(x, y, s, o)` — فم `whale`
- حوت أزرق رمادي `#7a9cc6` ببطن فاتحة، جسم جانبي ممتلئ متناسق، زعنفة ذيل
  مرفوعة، زعنفة صدرية، نافورة ميّه من فتحة النفث (`anim-bub`). عين واحدة
  باينة (راس مائلة زي باقي الحيوانات).

### الأخطبوط — `octopus(x, y, s, o)` — فم `octopus`
- راس قبة بنفسجي `#b678c9`، **8 أذرع** منحنية كل واحدة بتتمايل بتأخير
  مختلف، خدود وردية. العدد 8 مقصود قصصيًا (السمكة بتعدّ إيديه في g054 ص4).

### السلطعون — `crab(x, y, s, o)` — فم `crab`
- جسم بيضاوي أحمر برتقالي `#e2703d`، كماشتين، عيون على سيقان، 3 أرجل
  كل ناحية. بيمشي على جنب (المشهد بيحطّه في حركة `dance`).

### حيوانات المزرعة والبرية بأفواه تتكلم (كلها جسم جانبي + راس مائلة)
حيوانات الدفعة الدينية (`dog/cow/sheep/donkey/elephant` في index.html)
مفيهاش أفواه — دي نسخ جديدة بنفس النِسَب والألوان لكن بفم `mouthP`:
- `farmDog` — كلب بني `#d9a05f`، ودن مدلّية، لسان بيلهث — فم `dog`
- `farmCow` — بقرة بيضاء ببقع بني، قرون صغيرة، كمامة وردية — فم `cow`
- `farmSheep` — خروف صوف أبيض `#f7f3e8`، وش بني غامق — فم `sheep`
- `farmDuck` — بطة بيضاء، منقار برتقالي (فم منقار `data-mouth="duck"`)
- `farmDonkey` — حمار رمادي، ودنين طوال — فم `donkey`
- `farmHorse` — حصان بني `#b9834a`، عرف غامق — فم `horse`
- `rooster` — ديك بني/أحمر، عرف أحمر، ذيل ملوّن — فم `rooster`
- `farmElephant` — فيل رمادي `#8b99b0`، خرطوم بيتمايل — فم `elephant`
- `farmMonkey` — قرد بني `#8a6a42`، ذيل طويل ملفوف، كمامة فاتحة — فم `monkey`
- `songBird` — عصفور صغير (`color` حسب المشهد)، منقار — فم `bird`
- `farmDove` — حمامة بيضاء — فم `dove`
- `farmFrog` — ضفدع أخضر `#58b368`، عيون فوق الراس — فم `frog`
- `bearA` — دب بني صغير (بيكتوجرام لحرف الدال بس) — فم `bear`

### العيلة — `mamaA / babaA / tetaA / gedoA` (فم `mama/baba/teta/gedo`)
نفس نمط وشوش الأطفال (`kid`): بشرة `#f2c894`، عيون بني، خدود وردية.
- ماما: شعر بني طويل بضفيرتين، فستان وردي `#ef7d9b`.
- بابا: شعر قصير، شنب، قميص أزرق `#4f8fd0`.
- تيتة: شعر رمادي كعكة، نضارة، فستان بنفسجي `#7a6a9a`.
- جدو: شعر وشنب رمادي، نضارة، جلابية بيج `#d9c8a8`.
- تيتة شخصية مستقلة عن الست زمرد (`zumurrud`) — ما تتبدلش بيها.

## شخصيات مُعاد استخدامها بدون تغيير
- الأسد سلطان `lionSultan` (فم `lion`) — `a4_sultan_mermaid` + `a4_song_animals` ص5.
- ميمو القط `memoCat` (فم `memo`, تصميم مقفول) — مقدّم أغنية الألوان + ص1
  أغنية الحيوانات + ختامها.
- الأطفال `kid` (زين/سلمى/كريم) — الأرقام، الحروف، غسل الإيد، الجسم، الأسرة، الصبح.
- السمكة `fishC` (فم `fish`) — بطلة أغنية السمكة + حرف السين.
- الكتاكيت `chick` والفرخة `hen` — أغنية الحيوانات ص3.
- الخلفية: `sun/moon/cloud/hills/bigTree/butterfly/sparks/smallBird/palm`.

## أدوات ومشاهد مساعدة جديدة (في ext_a4.js)
- بحر: `bubbles/seaSand/seaWaves/shellA/coralA/weed/starfishA`
- بيت: `sinkA` (حوض + حنفية + ميّه جارية)، `soapA`، `towelA`، `bedA`، `brushA`
- تعليم: `numTile(n)` بطاقة رقم، `letterTile(L, word, color, kind)` بطاقة
  حرف + بيكتوجرام، `picto(kind)` (أرنب/بطة/تفاحة/ثعلب/جمل/حصان/خروف/دب/
  ذرة/رمان/زرافة/سمكة/شمس/صقر/ضفدع/طيارة/ظرف/عصفور/غراب/فيل/قمر/كلب/
  ليمونة/موزة/نخلة/هلال/وردة/يد)، `colorBall`، `labelTag`
- `fenceA` سور مزرعة. `dance(inner)` لفّة الرقص على الإيقاع (انظر أعلاه).

## مشاهد A4 (83 art id — القايمة الكاملة في `work/artids_a4.txt`)
- `sm_*` (11): سلطان وجنية البحر — شط (`wind`) + تحت الميّه (`calm`).
- `sf_*` (8): السمكة — تحت الميّه، و`sf_night` ليل (قمر + نجوم + سمكة نايمة).
- `sc_*` (8): الألوان — كل صفحة بلونها (أحمر/أصفر/أخضر/أزرق/برتقالي).
- `sn_*` (8): الأرقام — بطاقات كبيرة + أطفال بينطّوا.
- `sl_*` (8): الحروف — 4 بطاقات حرف في الصفحة (`sl_qklmn` فيها 5 بمقياس .8).
- `sa_*` (8): أصوات الحيوانات — مزرعة + برية + ختام بكل الحيوانات.
- `sw_*` (8): غسل الإيد — حمّام (حوض/حنفية/صابونة/فوطة).
- `sb_*` (8): الجسم — طفل + بطاقة توضيح للعضو.
- `fm_*` (8): الأسرة — بيت وجنينة.
- `mn_*` (8): الصبح والنوم — شمس/قمر، سرير وبيجاما في الختام.

# ورقة شخصيات قسم A3 — ملحق (لا يعدّل docs/STORIES_90_CHARACTER_SHEET.md)

مرجع ثابت ملزم لحكايات A3 العشر. كل الدوال في
`stories90_inbox/work/ext_a3.js` (أسماؤها تحمل لاحقة A3 عمدًا حتى لا تتصادم
مع دوال `ext_a4.js` / `ext_a8.js` مثل `mermaid` و`farmMonkey` و`farmFrog`).
الشخصيات المعاد استخدامها من المشغّل نفسه (بدون إعادة رسم): الأسد سلطان
`lionSultan`، الذئب `wolf`، الأرنب `rabbit`، الفأر `mouse`، ميمو `memoCat`،
الأطفال `kid` (زين/سلمى/كريم)، الدجاجة `hen`، الرجل من الخلف `man`، الست
`woman`، العش `nestB`، الشجرة `bigTree`، النخلة `palm`.

قاعدة الحيوانات الواقعية (قرار المالك 2026-11-28) سارية على كل مكوّن جديد
هنا: تشريح ونِسَب قريبة من الحيوان الحقيقي داخل الستايل الدافئ، ممنوع
الأجسام المشوّهة/التشيبي. كل الشخصيات: رمش (`eyeP` + `anim-blink`)، تنفّس
(`anim-breath`)، فم `mouthP(who)` يتحرك فقط داخل نطاق `talk` في story.json.

## شخصيات جديدة (A3)

### ليلى — `laylaA3(x, y, s, o)` — فم `layla`
- بنت صغيرة: طرحة/هود حمرا `#E2483D`، فستان وردي `#EF7D9B`، بشرة `#F2C894`.
- `o.basket:1` = سلة خبز وعسل في إيدها. تعبيرات: happy / surprise / sad.

### تيتة (الجدة) — `grandmaA3(x, y, s, o)`
- شعر رمادي `#D9D9D9` بكعكة، نضارة، شال بنفسجي `#7A6A9A`، بشرة `#EEC39A`.
- `o.pose:'bed'` = نايمة في السرير (للقطة الذئب في السرير). بلا فم — لا تتكلم.

### الحطّاب — `woodsmanA3(x, y, s, o)`
- راجل ملتحي: قميص كاروهات برتقالي `#C96F2E`، فأس في إيده. بلا فم — لا يتكلم.

### لؤلؤة حورية البحر — `mermaidA3(x, y, s, o)` — فم `mermaid`
- شعر غامق طويل `#3A2617` بوردتين، جسم علوي بشري، ذيل أخضر مموّج `#2E9E97`
  بزعنفة، توب صدف أصفر. `o.legs:1` = برجلين وفستان تركوازي (بعد الساحرة).
- الذيل يتمايل (`anim-sway`)؛ ممنوع نسخ ديزني/أرييل — تصميم أصلي.

### الساحرة العجوز (ساحرة البحر) — `witchA3(x, y, s, o)` — فم `witch`
- ست كبيرة لطيفة مش مخيفة: هود بنفسجي غامق `#5B3A7A`، بشرة `#D9C8A8`، شعر
  رمادي، عقد صدف ملوّن، عصا بكرة زرقا مضيئة.

### ماجد — يُرسم بـ `man(x, y, s, 'stand')` من المشغّل (شاب من الخلف، بلا وجه)
- لا يتكلم (سطوره سرد من الراوي) فلا يحتاج فمًا.

### العملاق — `giantA3(x, y, s, o)` — فم `giant`
- راجل ضخم: تونيك بني `#8A6A42`، حزام ذهبي، لحية `#6E4517`. يُرسم بمقياس
  كبير (1.1–1.5) جنب جاك. تعبير `sleep` للنوم والشخير.

### الدجاجة الذهبية — `henGoldA3(x, y, s, o)`
- دجاجة ذهبية `#F2C230`/`#FFD34D` ببيضة ذهب جنبها. بلا فم — لا تتكلم.

### خادم المصباح (الجني) — `genieA3(x, y, s, o)` — فم `genie`
- جلد أزرق `#4FB3E8`، عمامة بيضاء بجوهرة حمرا، صديري ذهبي `#F2C230`، ذيل
  دخان شفاف بدل الرجلين (يتمايل `anim-sway`).

### الراجل الشرير / التاجر — `wizardA3(x, y, s, o)` — فم `wizard`
- عباية بنفسجي غامق `#4A3A5E`، عمامة بنفسجي بجوهرة حمرا، لحية رمادية، عصا
  بكرة بنفسجي. تعبير `sly` افتراضي (يُحوَّل لـ happy في الفم).

### الضفدع — `frogA3(x, y, s, o)` — فم `frog`
- ضفدع أخضر واقعي `#58B368`: جسم منخفض، رجلين خلفيتين طويلتين مطويتين،
  عينين فوق الراس، بطن فاتح `#A9D18A`. ممنوع جسم كروي تشيبي.

### الأمير (الضفدع بعد التحوّل) — يُرسم بـ `kid('karim', ...)` + تاج ذهبي
- فم `karim` جاهز من المشغّل؛ التاج يُرسم كعنصر منفصل فوق راسه في المشهد.

### السلحفاة — `tortoiseA3(x, y, s, o)` — فم `tortoise`
- صدفة مقبّبة بني `#8A6A42` بخطوط `#6E5233`، جلد أخضر مائل `#A9C46A`، أربع
  رجلين قصيرة قوية. `o.walk:1` = رجلين ماشية (`anim-leg`/`anim-leg2`).

### القرد — `monkeyA3(x, y, s, o)` — فم `monkey`
- قرد بني واقعي `#8A6A42`: دراعين طوال، ذيل منحني يهزّ، وش بيج `#E8C8A0`.

### الطاووس — `peacockA3(x, y, s, o)` — فم `peacock`
- جسم أزرق `#2E7D9E`، ذيل مروحي بـ 7 ريشات بعين (`#2E9E97`/`#1D3550`)
  تتمايل (`anim-sway`)، تاج ريشة صغير.

### الفيل الصغير — `elephantA3(x, y, s, o)` — فم `elephant`
- فيل رمادي `#8B99B0` واقعي النِّسَب: ودنين كبار ترفرف (`anim-flap`)، خرطوم
  يتمايل، أربع رجلين. (فيل المشغّل بلا فم — لا يصلح لسطر «بنفسجي!».)

### الجمل — `camelA3(x, y, s, o)` — فم `camel`
- جمل بيج `#D9A05F` بسنام واحد، رقبة طويلة، ذيل يهزّ. (جمل المشغّل بلا فم.)

### العصفورة الصغيرة — `birdA3(x, y, s, o)` — فم `bird`
- عصفورة مستديرة `#E88A7A` (لون قابل للتغيير بـ `o.color`): جناح يرفرف
  (`anim-flap`)، منقار برتقالي، رجلين رفيعتين.

## إكسسوارات/أدوات A3 (دوال props في ext_a3.js)
- `sultanHelmet(x,y,s,o)` = الأسد سلطان + خوذة مطافي حمرا (لقصتي المطافي).
- `sultanChef(x,y,s,o)` = الأسد سلطان + طاقية شيف بيضا (لقصة البيتزا).
- `beanstalkA3` شجرة فاصوليا عملاقة، `castleA3` قصر بين السحاب، `caveA3`
  مغارة، `lampA3(x,y,s,glow)` مصباح (glow=1 لهالة)، `marketA3` دكان سوق،
  `mountainA3` جبل، `fireTruckA3(x,y,s,{siren})` عربية مطافي (siren=1
  لأنوار وامضة)، `stationA3` محطة مطافي، `ovenA3` فرن، `pizzaA3` بيتزا،
  `doughA3` عجينة، `rainbowA3` قوس قزح، `bedA3` سرير، `basketA3` سلة،
  `goldBallA3` كورة دهب، `finishLineA3` خط نهاية، `nileWaterA3` مية النيل،
  `seaA3(deep)` بحر (deep=1 أعمق/أغمق).

## ملاحظات التوافق
- `kid('karim')` يُستخدم لجاك ولعلاء الدين وللأمير — نفس الولد بتصميم
  المشغّل الثابت، والتمييز بالمشهد والملابس/الإكسسوار (تاج الأمير، عمامة
  التاجر لعلاء الدين في al_swap).
- `kid('salma')` = أمينة في قصة الضفدع (بنت النيل).
- أم علاء الدين وأم جاك وأم ليلى: `woman()` من المشغّل (بلا فم — سطورهن سرد).

# ورقة شخصيات القسم A5 — إضافات جديدة فقط (للاندماج في docs/STORIES_90_CHARACTER_SHEET.md)

**المصدر:** `work/ext_a5.js` (القسم A5 من التسعين: g023، g024، g025، g026، g027،
g028، g063، g064، g074، g079). الشخصيات دي جديدة في A5 و**لازم** أي حكاية تانية
تستخدمها تستدعي نفس الدوال بنفس الألوان والنِّسَب — ممنوع إعادة رسمها من الصفر.
الشخصيات المعاد استخدامها من غير تغيير: الثعلب `fox` (الغراب والثعلب + بينوكيو)،
الفرخة `hen` والكتاكيت `chick` (الدجاجة الحمرا)، ميمو القط `memoCat` والكلب `dog`
(الدجاجة الحمرا)، زين/سلمى/كريم `kid`، الست زمرد `zumurrud` (تيتة في أغنية الأسبوع)،
التجار `man`، الأم الفقيرة `woman`، الطفل النايم `sleeper`.

قاعدة الحيوانات الواقعية (قرار المالك 2026-11-28 23:35) سارية على كل اللي تحت:
تشريح ونِسَب قريبة من الحيوان الحقيقي داخل الستايل الدافئ — ممنوع أجسام مشوّهة/تشيبي.

## الشخصيات الجديدة

### الغراب — `crow(x, y, s, o)`
- أسود لامع `#2B2B33` مع لمعة زرقا `#3D3D4D`، منقار قوي مدبّب رمادي غامق `#4A4A55`،
  ذيل طويل، رجلين رفيعة — بروفايل جانبي والراس ملفوفة عشان المنقار/الفم يبان.
- الفم: الفك السفلي للمنقار داخل `<g class="mouthG" data-mouth="crow">` — بيتحرك
  بس أثناء كلام الغراب (`talk: who='crow'`).
- `o.cheese=true` = قطعة جبنة صفرا بين منقاره. تعبيرات: happy / sad / surprised / laugh.
- ظهر في: الغراب والثعلب والجبنة (كل الصفحات).

### السندباد — `sinbad(x, y, s, o)`
- بحّار شاب: عمامة بيضا `#FFF7DD` بجوهرة حمرا، قميص أبيض مخطط أزرق `#2E6F9E`،
  حزام أحمر، لحية صغيرة بني، بشرة `#E8B57E`. واجهة أمامية زي باقي شخصيات التسعين.
- الفم `mouthP('sinbad', ...)`. تعبيرات: happy / laugh / scared / surprised.
- ظهر في: السندباد ورحلة الجزيرة الغريبة.

### الأمير السعيد (تمثال) — `princeStatue(x, y, s, o)`
- تمثال ذهبي على قاعدة حجرية: ورق دهب `#D9A83C`/`#F2C63C`، عيون ياقوت أزرق،
  ياقوتة حمرا على مقبض السيف. التمثال بيتكلم في الحكاية — فمه `mouthP('prince', ...)`.
- `o.grey=true` = الدهب اتوزّع والتمثال بقى حجر رمادي `#9AA0A8` (من hp_gold وطالع).
- تعبيرات: happy / sad (مع دموع `anim-tear`).
- ظهر في: الأمير السعيد وطائر السنونو. ملحوظة: في hp_ruby1 وhp_ruby2 الأمير بيتكلم
  وهو مش في المشهد الأساسي — اتحط تمثال مصغّر في شباك فوق عشان فمه يتحرك مع كلامه.

### طائر السنونو — `swallow(x, y, s, o)`
- سنونو حقيقي الشكل: ضهر أزرق فولاذي `#2E4A6B`، بطن كريمي `#F7F0E0`، ذيل متشعّب،
  أجنحة طويلة مدبّبة، منقار برتقالي صغير. الفم: الفك السفلي داخل `data-mouth="swallow"`.
- `o.fly=true` = طيران بأجنحة مفرودة (`anim-flutter` سريع). تعبيرات: happy / sad /
  surprised / sleepy.
- ظهر في: الأمير السعيد وطائر السنونو.

### عم جمال النجّار — `geppetto(x, y, s, o)`
- راجل عجوز طيّب: شعر ولحية رمادية `#E8E2D6`، مريلة نجارة بني `#8A5A24` فوق قميص
  أزرق `#7A9FC9`، بشرة `#EEC39A`. الفم `mouthP('geppetto', ...)`.
- تعبيرات: happy / surprised / sad.
- ظهر في: بينوكيو الدمية الصغيرة.

### بينوكيو — `pinocchio(x, y, s, o)`
- عروسة خشب: جلد خشبي فاتح `#E8B96A`، مفاصل باينة في الإيدين والرجلين، جاكيت أزرق
  `#3F8FBF`، قبعة خضرا بريشة حمرا. الفم `mouthP('pinocchio', ...)`.
- `o.nose` بيطوّل الأنف: `1` = عادي، `1.6` = بدأ يطول (pn_lie)، `2.6` = طويل
  (beat pn_nose)، `3.4` = زي العصاية (pn_longnose). الأنف بيرجع عادي في pn_sorry
  (beat pn_normal).
- تعبيرات: happy / laugh / sad / scared / surprised.
- ظهر في: بينوكيو الدمية الصغيرة. ملحوظة: في pn_real بينوكيو بقى ولد حقيقي — اترسم
  بـ `kid('karim')` (ولد حقيقي) مش بالعروسة، عشان الفرق يبان للطفل.

### السلحفاة — `turtle(x, y, s, o)`
- سلحفاة برك حقيقية الشكل: صدفة مقبّبة زيتوني `#6E8A4A` بخطوط صدفة `#556B38`،
  أربع رجلين قوية، راس خارجة لقدّام، ذيل قصير. بروفايل جانبي والراس ملفوفة.
- الفم `mouthP('turtle', ...)` تحت الراس. تعبيرات: happy / laugh / sad / scared.
- ظهرت في: السلحفاة والبطتين.

### البطة — `duck(x, y, s, o)`
- بطة حقيقية الشكل: جسم أبيض-بيج `#F7F0E0`، جناح بني فاتح `#C9A86A`، منقار ورجلين
  برتقالي `#E2701D`. الفم: الفك السفلي للمنقار داخل `data-mouth="duck"`.
- تعبيرات: happy / laugh / sad / surprised.
- ظهرت في: السلحفاة والبطتين (بطتين صاحبتها) + الدجاجة الحمرا الصغيرة (بطة المزرعة).

### دينا — `dina(x, y, s, o)`
- بنت صاحبة سلمى: فستان بنفسجي `#9A6FD0`، شعر بني مجعّد بشريطة صفرا، بشرة `#F2C894`.
  واجهة أمامية بنفس بنية `kid()` لكن شكل مقفول مختلف عن سلمى.
- الفم `mouthP('dina', ...)`. تعبيرات: happy / laugh / sad / surprised.
- ظهرت في: الاعتذار بيصلّح كل حاجة.

### ماما — `mama(x, y, s, o)`
- أم شابة لطيفة: فستان تركوازي `#2E8A80`، طرحة كريمي `#F3E2B8`، بشرة `#EEC39A`.
  واجهة أمامية. الفم `mouthP('mama', ...)`.
- تعبيرات: happy / laugh (و`calm` = happy).
- ظهرت في: الاعتذار بيصلّح كل حاجة (ماما سلمى) + أغنية لو سمحت وشكراً (ماما في
  sp_please وsp_all).

## عناصر مشاهد جديدة (مش شخصيات — دوال مساعدة في ext_a5.js)

- `cheeseA5` جبنة صفرا، `shipA5` مركب شراعي (`tilt` للعاصفة)، `whaleA5` الحوت النايم
  كجزيرة (`move` لما بيتحرك)، `rocBird` الطير العملاق، `eggBigA5` البيضة الضخمة،
  `pearlA5` لؤلؤة، `toyCarA5` العربية الحمرا اللعبة، `flowerA5` وردة، `wheatA5`
  سنبلة قمح، `breadA5` رغيف عيش، `stickA5` العصاية الطويلة.
- `roomA5` أوضة (حيطة + أرضية خشب)، `tableA5` ترابيزة، `paintBoxA5` علبة ألوان،
  `drawingA5` رسمة حديقة (`stained` = متبقّعة بالألوان).
- `a5bounce` = غلاف رقص لصفحات الأغاني (`anim-bob` بمدة 0.6s = نطّة كل ضربتين من
  لحن الأغاني المولّد — نفس نمط `dance()` بتاع A4، باسم مختلف عشان ما يتعارضش).

## قواعد ملزمة (من ورقة الشخصيات الرئيسية — للتأكيد)

1. الشخصية المتكررة = نفس الدالة ونفس الألوان في أي حكاية تانية.
2. كل صفحة فيها كلام لشخصية = `talk` range في story.json + الشخصية موجودة في
   مشهد الصفحة بفم `data-mouth` مطابق — اتأكّد منه آليًا في A5 (كل الـ talk ranges
   ليها شخصية في المشهد، بمن فيهم الأمير في hp_ruby1/hp_ruby2 عبر الشباك).
3. التعبيرات السلبية (حزن/خوف) دايمًا ناعمة وقصيرة — الطفل ما يتخضش.
4. كل مشهد جديد (`ART` id) يتسجل في `test_story.py` ART_IDS — قائمة A5 في
   `work/artids_a5.txt` (97 id).

# Character Sheet — Wave A2 (90 stories, g003–g015)

Appendix to `docs/STORIES_90_CHARACTER_SHEET.md` — do NOT edit that file.
Source of truth: `work/ext_a2.js` (`ART90_A2`, 98 art ids, merged into
`game_src/book_stories_90/src/index.html` after the A1 blocks).
All mouths carry `data-mouth="<who>"` exactly matching `story.json` talk ranges,
so the player animates them ONLY while their words are spoken.
Faces are front-facing and expressive (90-collection rule); the religious-stories
"man from behind, no face" rule does NOT apply here.
Owner's rule (2026-11-28): animals keep REAL anatomy/proportions inside the warm
cute style — no chibi distortion. This applies to puss, duckling, swan, bird.

## Shared components (all in ext_a2.js)

- `girlA2(x,y,s,o)` — front-facing girl. `o={who, expr, dress, hair, hairC, skin, wave}`.
  `hair`: `braids` | `bun` | `loose` | `long` | `scarf`. `expr`: `happy` | `laugh` |
  `surprised` | `sad` | `sleepy`. Locked looks:
  - **nora** (red shoes) — dress `#E2483D`, braids, dark hair.
  - **belle** (beauty/beast) — dress `#7FB2E8`, long hair.
  - **yasmin** (snow queen) — dress `#EF7D9B`, braids.
  - **princess** (pea) — dress `#EF7D9B` (cover, long hair) / `#7FB2E8` (sad, loose hair).
  - **snowwhite** (Siwa) — dress `#E2483D`, long hair, hairC `#2C2019`.
  - **salma** (lazy/hardworking) — dress `#58B368`, braids.
  - **soso** (lazy sister) — dress `#EF7D9B`, bun, often `sleepy`.
  - **morgana** (ali baba) — dress `#4FB3E8`, scarf, hairC `#E8DCC0`.
  - **sis2** (belle's sister) — dress `#58B368`, braids.
- `boyA2(x,y,s,o)` — front-facing boy. `o={who, expr, shirt, hair}`.
  `hair`: `curly` | `straight` | `cap`. Locked looks:
  - **salim** (twelve princesses) — shirt `#5DA352`, straight hair.
  - **kai** (snow queen) — shirt `#4FB3E8`, straight hair.
  - **saad** (puss) — shirt `#5DA352`, straight hair.
  - **prince** (pea / beauty-beast prince form) — shirt `#4FB3E8`, straight hair.
- `manA2(x,y,s,o)` — adult man. `o={who, expr, robe, shirt, beard, beardC, crown, turban, turbanC, hat, sash}`.
  Locked looks:
  - **sultan** (twelve princesses) — robe `#7A6A9A`, crown, beard.
  - **merchant** (beauty/beast) — robe `#8A6A42`, beard.
  - **chief** (ali baba, the forty thieves' chief) — robe `#B5441D`, turban `#3A2F28`, beard.
  - **alibaba** — robe `#7A6A9A`, turban `#F7F0E0`.
  - **qasim** (ali baba's brother) — robe `#B5441D`, turban `#F7F0E0`, beard.
  - **giant** (puss) — robe `#5B4632`, beard `#8A8A8A` (grey).
  - **farmer** (ugly duckling) — robe `#8A6A42`, hat, beard.
  - **driver** (snow queen, carriage driver) — shirt `#F2C230`, straight hair.
  - **king** — robe `#7A6A9A`, crown, beard.
  - **prince** (man form, beauty/beast finale) — robe `#4FB3E8`, crown.
- `ladyA2(x,y,s,o)` — adult woman. `o={who, expr, dress, scarf, crown, whiteHair}`.
  - **queen** (pea / snow white) — dress `#9B7EDE`, crown.
  - **auntie** (lazy/hardworking) — dress `#7A6A9A`, scarf `#5B4A7A`.
  - **mrswinter** (lazy/hardworking) — dress `#7A6A9A`, whiteHair.
  - **mother** — default dress, no crown/scarf.
- `dwarfA2(x,y,s,o)` — one of the seven dwarfs, `who:'dwarf'`, pointed cap.
  Cap colors in use: `#E2483D`, `#58B368`, `#F2C230`, `#4FB3E8`.
- `beastA2(x,y,s,o)` — the Beast, `who:'beast'`. `expr`: `happy` | `angry` (also sad).
  Big horned beast, blue-grey fur, warm eyes — never cute-chibi, never scary.
- `pussA2(x,y,s,o)` — Puss in Boots, `who:'puss'`. Grey tabby (realistic cat
  anatomy: long body, four legs, tail), red boots, feathered hat, bag.
  ⚠️ Deliberately NOT `memoCat` — memoCat's design is locked to the A1 lion/mouse
  stories; puss is a separate character.
- `ducklingA2(x,y,s,o)` — the ugly duckling, `who:'duckling'`. Grey, long neck,
  realistic duckling proportions (not a round ball).
- `duckYA2(x,y,s,o)` — yellow duck, `who:'sibling'` (sibling duckling) or `'mother'`.
- `swanA2(x,y,s,o)` — white swan, `who:'swan'`, long S-curved neck.
- `songBirdA2(x,y,s,o)` — small songbird, `who:'bird'`, `o.c` sets feather color
  (e.g. `#E2701D`).
- `ovenA2(x,y,s,o)` — the talking oven (lazy/hardworking), `who:'oven'`,
  `expr`: `happy` | `sad`. Face on the oven door.
- `treeA2(x,y,s,o)` — the talking tree (lazy/hardworking), `who:'tree'`,
  `expr`: `happy` | `sad`. Face in the trunk, apples on branches.
- `snowQueenA2(x,y,s,o)` — the Snow Queen. Tall, DEEP violet-blue gown `#5B6ABF`
  with `#3A4A8A` outline, white fur trim, GOLD crown `#F2C230`, pale-lavender skin,
  ice-blue hair `#DCE9F7` outlined `#7FB2E8`.
  ⚠️ NO mouth — she has no talk ranges in any A2 story (static smile only).
  (FIX 2026-11-29: first version had a pale-ice gown `#BFE6F7` and was nearly
  invisible against the ice palace/sky — verified fixed in sq_palace/sq_carriage
  review frames.)
- `princessDoll(x,y,s,c)` — tiny chorus princess (twelve princesses), `c` = dress
  color. No mouth, no talk — background chorus only.

## Scenery helpers (ext_a2.js)

`redShoe`, `castleA2`, `icePalace`, `caveA2`, `marketStall`, `bridgeA2`,
`bedTall` (the 20-mattress bed), `jarsA2` (the forty thieves' oil jars),
`carriageA2`, `boatA2`, `carA2`, `roseBush`, `goldPile`, `thiefA2` (wraps `manA2`).

## Notes / gotchas

- `well(x,y)` in the merged player is the A1 2-arg redefinition — call with 2 args.
- `kid(x,y,s,o)` takes `o.who`; do NOT copy A1's `cn_search` bug
  (`kid('karim',140,168,1,...)` — wrong argument order).
- `sw_sleep` uses the player's `sleeper()` (blanket-covered sleeper) for sleeping
  Snow White, not a standing `girlA2`.
- Talk/beat overlap: where a talk range starts AFTER a beat switches the art, the
  mouth must be in the BEAT art, not just the base art — verified for
  `rs_dance` (nora), `sw_sleep` (dwarf), `ud_swan` (swan). Talk-before-beat cases
  only need the mouth in base art (`ab_mountain` chief, `pp_queen` queen,
  `pb_giant` puss+giant).
- Reused from the player (defined in `src/index.html` incl. A1 blocks):
  `scene/sun/cloud/moon/star5/hills/palm/sparks/leafP/bird/smallBird/butterfly/
  musicNote/bigTree/tower/towerWin/well/man/woman/child/sleeper/donkey/camel/
  sheep/cow/dog/owl/soldier/cottage/alleyHouses/bunting/slipper/doorScene/horse/
  goat/rabbit/fox/cinderella/ummKhair/zumurrud/kid/lionSultan/mouse/memoCat/
  wolf/chick/hen/fishC/batC/qatra/crystal/ropeNet/hairMass/rapunzelHead/
  rapunzelFull/palmHand/waveBand/eyeP/browsP/mouthP`.
- `zumurrud` (the storyteller owl) appears in `rs_home` — same owl as A1.

## Per-story cast

| story | cast (who) |
|---|---|
| a2_red_shoes | nora, zumurrud |
| a2_twelve_princesses | salim, sultan, princess chorus (princessDoll) |
| a2_beauty_beast | belle, beast, merchant, prince, sis2 |
| a2_snow_queen | yasmin, kai, snowQueen (no mouth), driver |
| a2_pea_princess | princess, queen, prince, king |
| a2_snow_white_siwa | snowwhite, dwarf ×4, queen |
| a2_ugly_duckling | duckling, sibling, mother, swan, farmer |
| a2_ali_baba | alibaba, qasim, morgana, chief, thief |
| a2_puss_boots | puss, saad, sultan, giant |
| a2_lazy_hardworking | salma, soso, auntie, mrswinter, oven, tree |

# شخصيات قسم A6 — إضافات لورقة الشخصيات (docs/STORIES_90_CHARACTER_SHEET.md)

مرجع الكود: `stories90_inbox/work/ext_a6.js` (يُدمج في `game_src/book_stories_90/src/index.html`).
كل الشخصيات الجديدة تستخدم `eyeP() / browsP() / mouthP()` من المحرك — رمش وتنفّس
وفم يتحرك فقط داخل نطاق كلام الشخصية (`talk` في story.json).
قاعدة الحيوانات الواقعية ملزمة: تشريح ونِسَب قريبة من الحيوان الحقيقي داخل
الستايل الدافئ — ممنوع أجسام مشوّهة/تشيبي.

## شخصيات أطفال شعبيين — `folkKid(x, y, s, o)` (o.who يحدد الشخصية)

- **هانسل** — `who:'hansel'`: ولد، شعر بني مجعّد `#6b4226`، تيشيرت أخضر `#5da352`، بنطلون بني.
- **جريتل** — `who:'gretel'`: بنت، شعر أشقر `#e8b53c` بضفيرتين وشرايط حمراء، فستان أزرق `#7fb2e8`.
- **علي** (ولد الفلاح) — `who:'ali'`: ولد، شعر أسود قصير `#2c2019` + قبعة قش صفراء، تيشيرت برتقالي `#e2701d`.
- **ريم** (بنت السلطان) — `who:'reem'`: بنت، شعر بني بضفيرتين وشرايط وردية، فستان ذهبي `#f2c230` + تاج صغير.
- `walk:true` أرجل ماشية، `wave:true` ذراع ملوّحة. الفم `data-mouth` = اسم الشخصية نفسه.

## الشاطر حسن — `hassanMan(x, y, s, o)`

- شاب مصري: جلابية كريمي `#f3e2b8` + صدرية بني `#8a5a24`، شعر أسود قصير، بشرة `#eec39a`.
- الفم `data-mouth="hassan"`. `walk:true` للمشي في الطريق.

## ست الحسن — `princessSeth(x, y, s, o)`

- أميرة طويلة: فستان بنفسجي `#7a5fa0` بنقط ذهبية، شعر بني طويل، تاج ذهبي.
- الفم `data-mouth="sethassan"`.

## العجوز اللطيفة (هانسل وجريتل — نسخة هادية) — `oldLady(x, y, s, o)`

- **هادية ولطيفة، ممنوع تخويف**: فستان وردي غامق `#b57e9a` + مريلة كريمي، طرحة بيج،
  شعر رمادي (كعكة)، نظارة، ابتسامة دافئة. الفم `data-mouth="oldlady"`.
- تُستخدم أيضًا كأم حسن في `sh_home` / `sh_farewell` (نفس الشكل اللطيف).

## الغولة — `ghoula(x, y, s, o)`

- **كبيرة ومضحكة ووحيدة — ممنوع رعب**: جسم دائري كبير أخضر مائي `#5da39a`،
  طرحة وردية ضخمة `#e86a92` بتتكعبل فيها (بتتمايل `anim-sway`)، خدود وردية،
  عيون كبيرة وابتسامة واسعة. الفم `data-mouth="ghoula"`.

## جحا — `juha(x, y, s, o)`

- رجل عجوز: لحية بيضاء كبيرة، عمامة بيضاء، جلابية بني `#a9743f`، عصا.
- الفم `data-mouth="juha"`. `walk:true` للمشي للسوق.

## الحمار (جحا) — `donkeyReal(x, y, s, o)`

- **حمار واقعي الشكل**: جسم رمادي-بني `#b3a696` ببطن فاتح، أذنان طويلتان
  (إحداهما `anim-flap`)، رأس بروفايل بخطم واضح ومنخر، حوافر، ذيل بشراشيب يهزّ،
  عين ترمش `eyeP`. لا يتكلم (بلا فم متحرك) — حركته تنفّس/مشي/هز ذيل.
- `walk:true` أرجل ماشية (4 أرجل بأطوار `anim-leg`/`anim-leg2`).

## العصافير — `songBird(x, y, s, o)` / `wiseBird(x, y, s, o)` / `crowBird(x, y, s, o)`

- **عصفورة** (`songBird`): بني ذهبي `#c98a3a` + صدر كريمي، منقار برتقالي،
  جناح يرفرف، الفم `data-mouth="bird"` (عصفورة حسن + عصفورة سلطان).
- **العصفورة الحكيمة** (`wiseBird`): أزرق رمادي `#7fa8c9` + صدر كريمي + ريشة
  تاج على الرأس، عيون واسعة ذكية، الفم `data-mouth="wise"`.
- **الغراب** (`crowBird`): أسود `#3f3f3f` بجناح لامع، منقار أصفر `#f2c230`،
  رأس يميل `anim-look` + رمش. لا يتكلم.

## ناس السوق — `crowd(x, y, s, o)`

- 3 أهل حارة بسيطين (رجل بعمامة بيضاء، رجل بشعر بني، ست بطرحة وردية).
- المتكلم في الوسط فقط: الفم `data-mouth="people"`.

## ماما — `mamaChar(x, y, s, o)`

- أم: طرحة تركوازي `#2e9e97`، فستان وردي `#ef7d9b` + مريلة كريمي.
- الفم `data-mouth="mama"`.

## تيتة — `tetaChar(x, y, s, o)`

- جدة: كعكة شعر رمادي، نظارة، شال بنفسجي `#9a6fd0` على فستان `#7a5fa0`.
- الفم `data-mouth="teta"`.

## بابا — `dadChar(x, y, s, o)` (o.who يحدد النسخة)

- **بابا الحطّاب** (`who:'papa'`): جلابية بني `#8a5a24` + صدرية كريمي + فأس على الكتف.
- **بابا عيد الميلاد** (`who:'baba'`): قميص أزرق `#4f7ec9` + قبعة حفلة برتقالية.
- الاثنان: شعر أسود قصير + شارب، الفم `data-mouth` = قيمة `who`.

## عم سيد بائع البطاطا — `sayedChar(x, y, s, o)`

- رجل كبير: طاقية بيضاء، شارب، جلابية بني `#8a5a24` + مريلة كريمي، بشرة `#e8b57e`.
- الفم `data-mouth="sayed"`.

## شخصيات معاد استخدامها من المحرك (بدون تغيير)

- الأسد سلطان `lionSultan` (الفم `lion`) — حديقة سلطان.
- ميمو القط `memoCat` (الفم `memo`) — الكعكة الغايبة + بائع البطاطا (القطة الجعانة).
- زين/سلمى `kid('zain'/'salma')` — البيت المقلوب + عيد ميلاد بابا + الكعكة.
- الأرنب `rabbit`، الخروف `sheep` — ضيوف حديقة سلطان. الفأر `mouse` — عيلة الفيران.
- النمل `ant()` + `antLine()` — نمل حسن. النخلة `palm()`، الشجرة `bigTree()`.

## مشاهد مساعدة جديدة (في ext_a6.js)

- `gingerHouse` بيت الكعك والسكر (هانسل) — ألوان حلوى دافئة، ممنوع شكل مخيف.
- `candyCane`، `potatoCart` عربية البطاطا (بخار متحرك)، `gardenBed` (3 مراحل: بذرة/ورقة/وردة)،
  `pillowFort` قلعة المخدات، `caveMouth` مغارة الغولة، `nestTree` شجرة بعش،
  `egyptHouse` بيت مصري بسقف مثلث وباب أزرق، `cakeTable` ترابيزة الكعكة،
  `balloons` بلالين، `wheatPile` كوم قمح وعدس، `palmWithPearl` نخلة بلؤلؤة،
  `flowerPatch` ورد، `pebblePath` حصى بتلمع في القمر، `fieldRows`، `riverBand`، `interior`.

# ورقة شخصيات A7 — إلحاق بـ docs/STORIES_90_CHARACTER_SHEET.md

**القسم:** A7 من الحكايات التسعين (g047–g052, g065–g068). الشخصيات الثابتة
من الورقة الرئيسية (زين/سلمى/كريم `kid()`، ميمو `memoCat()`) تُعاد كما هي
بدون أي تغيير. دي بس الشخصيات **الجديدة** اللي اترسمت لقسم A7 في
`stories90_inbox/work/ext_a7.js`.

## قواعد A7

- كل شخصية جديدة ليها `who` ثابت بيطابق `talk.who` في story.json، والفم
  `mouthP(who, ...)` بيتحرك بس جوه نطاق كلامها.
- التعبيرات السلبية (حزن/خوف) ناعمة وقصيرة — الطفل ما يتخضش.
- الحيوانات واقعية الشكل (قرار المالك 2026-11-28): الجرو جسم جانبي
  بأرجل قصيرة وودنين مدلّية، والقط ميمو هو نفس تصميم التطبيق المقفول.

## الرجالة — `manA7(x, y, s, o)` (وش أمامي، نفس نسب kid())

| who | الشكل | الاستخدام |
|---|---|---|
| `baba` | شعر بني، شنب، تيشيرت تركوازي غامق `#2e7d8a`، بشرة `#eec39a` | بابا زين وسلمى (مين رسم على الحيطة؟) |
| `saad` | شعر أبيض، شنب أبيض، جلابية بيج `#d9c9a3` | عم سعد (حفلة الحارة) |
| `mahmoud` | كاب أخضر `#5b7a3a`، قميص بني `#8a5a24`، شنب | عم محمود (الميكروباص) |
| `fathi` | كاب أزرق `#2e5a9e`، قميص أزرق `#4f7ec9`، شنب | عم فتحي سواق الميكروباص الأمين |

## الستات — `womanA7(x, y, s, o)` (وش أمامي)

| who | الشكل | الاستخدام |
|---|---|---|
| `mama` | طرحة وردي `#e86a92`، فستان وردي `#ef7d9b` | ماما (السوبر ماركت، المدرسة، الحيطة) |
| `clerk` | كاب أخضر + مريلة خضرا `#58b368` | موظفة الكاشير (السوبر ماركت) |
| `teacher` | نضارة، فستان أزرق `#4f7ec9`، شعر كعكة | المعلمة (المدرسة، المتحف) |
| `nadiya` | قبعة مرشدة صفرا `#d9a41c` + فيست كاكي `#c9a86a` | المرشدة نادية (لغز الكنز في الهرم) |

## الأطفال الجداد — `kidA7(x, y, s, o)` (وش أمامي، نفس نسب kid())

| who | الشكل | الاستخدام |
|---|---|---|
| `yassin` | شعر قصير مفرود، تيشيرت أزرق `#4f7ec9` | ياسين (الميكروباص، المتحف) |
| `nour` | ضفيرتين كورتين، فستان أصفر `#f2c230` | نور صاحبة سلمى (يوم المدرسة الأول) |
| `menna` | طوق وردي، شعر قصير، فستان بنفسجي `#9b7ede` | منة صاحبة الجرو (المحقق ميمو) |

## زيزو الصاروخ — `zizoRocket(x, y, s, o)` (who: `zizo`)

- صاروخ أبيض بخطوط حمرا `#e2483d`، زعانف وردي `#ef7d9b`، شباك دائري
  أزرق فاتح فيه وش (عيون + فم `mouthP('zizo')`)، لهب برتقالي متحرك
  (`anim-flow`) ونقط مضيئة. بيتنطط بخفة (`anim-bob`) — هو شخصية مش مركبة.
- بيظهر في كل صفحات رحلة القمر (zo_*).

## تمثال الكاتب المصري — `scribeStatue(x, y, s, o)` (who: `scribe`)

- **تمثال مش شخص**: حجر دافي `#d9c9a3`، قاعد متربع، ورقة بردي على حجره،
  غطاء راس مخطط أزرق/دهبي، ابتسامة لطيفة. بيصحى وبيتكلم مع ياسين في
  المتحف — من غير رعب، ومن غير ما يتحرك من مكانه.
- التعبير الافتراضي happy؛ `expr:'sleepy'` وهو لسه تمثال ساكن قبل ما يصحى.

## الجرو الصغير — `puppyA7(x, y, s, o)` (who: `puppy`)

- جرو واقعي الشكل: جسم جانبي بني `#b9834a` وصدر أبيض، أرجل قصيرة، ودنين
  مدلّية بني غامق، ديل بيهزّ دايمًا (`anim-wag`)، وش أمامي مائل بفم
  `mouthP('puppy')` — بينبح «هو هو!» في المحقق ميمو.
- حجمه صغير جنب ميمو والولاد (النسبة مقصودة قصصيًا).

## النجم الصغير — `starFriend(x, y, s, o)` (who: `star`)

- نجمة صفرا `#ffd34d` بخمس رؤوس ووش جواها (عيون + فم)، بتلمع
  (`anim-glow`) وبتسلّم على زين وسلمى في الفضاء.

## عناصر خلفية A7 (مش شخصيات)

- `pyramidA7` — هرم رملي دافي `#e8c97a` بخطوط حجر وقمة فاتحة.
- `microbusA7` — ميكروباص أبيض بخط أزرق وستيكر نجمة صفرا.
- `schoolBldg` — مدرسة بعلامة «مدرسة» وعلم أحمر.
- `fountainA7` / `fishBoxA7` / `shelfA7` / `toyBoxA7` / `candleA7` /
  `lanternA7` / `mapA7` / `hieroA7` / `shadowPuppet` — عناصر مشاهد A7.

# A8 — إضافات ورقة الشخصيات (تُدمج في docs/STORIES_90_CHARACTER_SHEET.md)

> شخصيات جديدة من الموجة A8 فقط. الشخصيات المقفولة من قبل (زain/سلمى/كريم `kid()`،
> ميمو `memoCat()`، البومة `owl()`، السمكة `fishC()`، الخفاش `batC()`، قطرة `qatra()`)
> أُعيد استخدامها كما هي بدون أي تغيير.

## بيب الروبوت — `beepBot(x, y, s, o)` 🆕

- روبوت صغير لطيف: جسم معدني مستدير أزرق فاتح `#7ec3ee`، هوائي بكرة بتنوّر،
  عيون مضيئة (أخضر = فرحان، أحمر = خايف، أصفر = حزين)، عجلات بدل رجلين.
- الفم: `mouthP('beep', ...)` — يتكلم في `a8_lost_robot` (ص2–ص5، ص7) وفي
  `a8_choose_space` ص5–ص6 (روبوت كوكب الجليد، نفس التصميم بلون أزرق ثلجي
  `o.color='#a8d8f0'`).
- الحالات: `expr` = happy / scared / sad. العيون بتومض (`anim-blink`) والكرة
  بتاعة الهوائي بتلمع (`anim-glow`) — لونها بيتغير مع الحالة.

## عمر — `boyA8(x, y, s, {who:'omar'})` 🆕

- ولد مصري (صديق بيب): شعر أسود قصير مستقيم، تيشيرت برتقالي `#e2701d`.
- نفس جسم `kid()` بالظبط (وضعية وحجم متطابقين) عشان يبان من نفس العيلة البصرية.
- الفم: `data-mouth="omar"` — يتكلم في `a8_lost_robot` ص3 (3 مرات) وص5.

## مازن — `boyA8(x, y, s, {who:'mazen'})` 🆕

- ولد مصري (بطل الأمانة): شعر بني كيرلي، تيشيرت أزرق `#4f7ec9`.
- نفس جسم `kid()` بالظبط.
- الفم: `data-mouth="mazen"` — يتكلم في `a8_honest_wallet` ص3 وص5 وص8.

## عم صبري / عم رشاد — `oldManA8(x, y, s, o)` 🆕

- جيران كبار لطيفين: جلابية، شعر أبيض على الجناب، شنب أبيض، وش بشوش.
- صبري: جلابية بني `#8a6a4a` — `a8_honest_wallet` (صاحب المحفظة).
- رشاد: جلابية أزرق رمادي `#5b7a99` + عصاية — `a8_help_neighbor`.
- الفم: `data-mouth="sabry"` / `"rashad"` — **بلا talk ranges** (كلامهم سرد فقط في
  النص؛ الفم ثابت بابتسامة). زي قاعدة `zumurrud`: وش أمامي بسيط لكبار السن.

## نجمة سفينة الفضاء — `shipNajma(x, y, s, o)` 🆕

- سفينة فضاء صغيرة فضي/أبيض بقبة زجاجية زرقا، جناحين برتقالي، لهب متحرك،
  وش ودود على جسم السفينة (عيون + فم).
- الفم: `data-mouth="najma"` — بتتكلم في `a8_choose_space` ص9
  («برافو يا أبطال! النداء خلص لأنكم ساعدتم!»).
- بتطفو (`anim-bob`) واللهب بيرفرف (`anim-flap`).

## النبتة العملاقة — `plantGiant(x, y, s, o)` 🆕

- نبتة كوكب الغابة: ساق خضرا، ورق كبير، وردة كبيرة وشها في النص.
- عطشانة: `expr:'sad'`، بتلات باهتة `#c9a86a`، ورق مدلّي.
- بعد السقي: `o.bloom=true`، بتلات وردي `#ef7d9b`، ورد صغير منوّر حواليها.
- الفم: `data-mouth="plant"` — بتتكلم في `a8_choose_space` ص7 («أنا عطشانة!»).

## مركبات وأماكن (props، بلا فم)

- `trainA8(x, y, s, {moving})` — القطر المصري: قاطرة زرقا `#2b6cb0` بخط أحمر،
  عربيتين بيج، شبابيك زرقا، دخان، عجلات، خطوط سرعة لما `moving:true`.
- `felucca(x, y, s)` — مركب شراعي أبيض على النيل (أسوان).
- `stationHouse(x, y, s, sign)` — محطة بسقف أحمر ولافتة (محطة / المنيا / أسوان).
- `schoolHouse(x, y, s)` — مدرسة بعلم أحمر ولافتة «مدرسة».
- `buildingA8(x, y, s)` — عمارة مصرية بشبابيك ملوّنة وحبل غسيل.
- `tentA8(x, y, s)` + `campfire(x, y, s)` — خيمة ونار مخيم للصحراء.
- `benchA8(x, y, s)` — دكة خشبية (فسحة المدرسة).
- `walletProp(x, y, s, open)` — محفظة بني (مفتوحة = فلوس وبطاقة باينين).
- `coatChair(x, y, s, lit)` — معطف على كرسي (شكل «الوحش» في الضلمة؛
  `lit:true` بيبيّن إنه معطف عادي).
- `greenLamp(x, y, s)` + `fountainA8(x, y, s)` — اللمبة الخضرا والنافورة
  الصغيرة (بيت بيب).
- `bedA8(x, y, s, blanket)` + `bedroomA8(wall, floor)` — أوضة نوم زين.
- `thoughtBubble(x, y, inner)` — فقاعة تفكير بيضا (المحتوى بإحداثيات نسبية
  لمركز الفقاعة).
- `nightStars()` — نجوم ثابتة للسما الليلية. `planetBall(x, y, r, c1, c2)` —
  كوكب ملوّن.

## ملاحظات تصميم A8

- بابا وماما في القطر والصحراء مرسومين من الخلف (`man()` / `woman()`) زي
  القاعدة الأصلية — كلامهم سرد في النص، بلا talk ranges.
- القطر والنيل وأسوان والصحراء مرسومين بألوان دافية مصرية (رمل، نخل، نيل
  أزرق، مراكب بيضا) — أماكن حقيقية مش خلفيات عامة.
- كل الحيوانات (ميمو، السمكة، الخفاش) بنفس التصاميم المقفولة — مفيش حيوان
  جديد في A8 غير النبتة (نبات مش حيوان) والسفينة.

# A9 — إضافات ورقة الشخصيات (تُدمج في docs/STORIES_90_CHARACTER_SHEET.md)

> شخصيات جديدة من الموجة A9 فقط. الشخصيات المقفولة من قبل (زين/سلمى/كريم `kid()`،
> ميمو `memoCat()`، الأرنب `rabbit()`، الفرخة والكتكوت `hen()`/`chick()`،
> الشمس والقمر والسحاب `sun()`/`moon()`/`cloud()`، الراجل والست من الضهر `man()`/`woman()`)
> أُعيد استخدامها كما هي بدون أي تغيير.

## بابا — `dadA9(x, y, s, o)` 🆕

- أب مصري شاب: شعر أسود قصير، شنب، تيشيرت/قميص أزرق `#4f7ec9` (أو `o.shirt`).
- وش من قدام، عيون بتومض (`anim-look`)، تعابير `happy` / `surprise` / `laugh`.
- الفم: `mouthP('baba', ...)` — يتكلم في `a9_why_sunset` ص2–ص7.

## جدو حكيم — `grandpaA9(x, y, s, o)` 🆕

- جد مصري: شنب أبيض وشعر أبيض على الجناب، نضارة، جلابية بيج `#d9c8a8` (أو `o.robe`).
- راس بتهز بخفة (`anim-nod`) وهو بيحكي، تعابير `happy` / `laugh`.
- الفم: `mouthP('geddo', ...)` — يتكلم في `a9_egypt_inventions` ص1–ص9 (كل الصفحات).

## تيتة — `tetaA9(x, y, s, o)` 🆕

- جدة مصرية: شعر رمادي بكحكة، نضارة، فستان موف هادي `#9b7ede` (أو `o.dress`).
- راس بتهز بخفة (`anim-nod`)، صوتها الهادي قبل النوم؛ تعابير `happy` / `laugh`.
- الفم: `mouthP('teta', ...)` — تتكلم في `a9_dream_teta` ص3–ص7.

## المرشد — `guideA9(x, y, s, o)` 🆕

- مرشد متحف: فيست كاكي `#b59a6a` فوق قميص فاتح، كاب، شارة صفرا على الصدر.
- وش من قدام، عيون بتومض (`anim-look`)، تعابير `happy` / `laugh`.
- الفم: `mouthP('guide', ...)` — يتكلم في `a9_dinosaurs` ص2–ص8.

## عمر — `omarKid(x, y, s, o)` 🆕

- ولد مصري (بطل السفينة): نفس جسم `kid()` بالظبط (وضعية وحجم متطابقين)،
  شعر أسود مستقيم، تيشيرت برتقالي `#e2701d`.
- ملحوظة: `boyA8` في A8 كان عمر تاني (صديق الروبوت) — دي نسخة A9-local بنفس
  الستايل، والفم هنا `data-mouth="omar"`.
- تعابير `happy` / `laugh` / `sleepy`. عمر ما بيتكلمش في A9 (الراوي بيحكي عنه) —
  الفم موجود للتوافق بس.

## النجمة الصغيرة — `starA9(x, y, s, o)` 🆕

- نجمة خماسية صفرا `#ffe9a8` (أو `o.color`) بوش لطيف، بتتنطط (`anim-bob`)
  وبتلمع (`anim-glow`)، خدود وردي.
- تعابير `happy` / `sleepy` (عينين بتتقفل وابتسامة هادية).
- الفم: `mouthP('star', ...)` — تتكلم في `a9_star_sleep` ص1–ص3.

## القمر الكبير — `moonFaceA9(x, y, s, o)` 🆕

- قمر مكتمل بوش طيّب: لون `#fdf3d3`، بقع خفيفة، هالة بتلمع (`anim-glow`).
- تعابير `happy` / `sleepy`.
- الفم: `mouthP('moon', ...)` — يتكلم في `a9_star_sleep` ص2.
- (القمر الصامت `moon()` من اللاعب لسه مستخدم في المشاهد اللي القمر فيها خلفية بس.)

## السحابة — `cloudFaceA9(x, y, s, o)` 🆕

- سحابة بيضا ناعمة بوش هادي، بتتحرك ببطء (`anim-cloud`).
- تعابير `happy` / `sleepy`.
- الفم: `mouthP('cloud', ...)` — تتكلم في `a9_star_sleep` ص3.

## الريح — `windA9(x, y, s, o)` 🆕

- دوامة هوا زرقا فاتحة (`anim-flow`) بوش صغير بيوشوش.
- تعابير `happy` / `sleepy`.
- الفم: `mouthP('wind', ...)` — تتكلم في `a9_star_sleep` ص4–ص5.

## الديناصور — `dinoA9(x, y, s, o)` 🆕

- **قاعدة الواقعية ملزمة:** تشريح قريب من الحقيقة جوه الستايل الدافي —
  جسم تقيل، رقبة طويلة وراس صغيرة (longneck) أو رجلين قويتين وديل طويل
  (small)؛ ممنوع أجسام مشوّهة/شيبي. بروفايل جانبي والراس ملفوفة عشان الفم يبان.
- نوعان: `o.kind='longneck'` (أربع رجلين عمودية) و`o.kind='small'` (رجلين + ديل).
  ألوان `o.color`/`o.dark` (أخضر افتراضي `#7a9a5b`).
- تنفّس (`anim-breath`) وديل بيتحرك (`anim-wag`)؛ تعابير `happy` / `sad`.
- الفم: `mouthP('dino', ...)` — الديناصور ما بيتكلمش في A9 (الفم للتوافق بس).
- الهيكل العظمي: `dinoSkeletonA9(x, y, s, o)` — عضم بس، من غير وش (مشاهد المتحف).

## الدب الصغير وماما الدبة — `bearA9(x, y, s, o)` 🆕

- **قاعدة الواقعية ملزمة:** دب بني صغير بأربع رجلين قوية، ودان مدوّرة، بوز قصير؛
  بروفايل جانبي والراس ملفوفة عشان الفم يبان. ممنوع تشويه/شيبي.
- الصغير بني `#8a5a24`؛ ماما أكبر بلون أغمق `#6e4a2a` + سكارف أزرق (`o.mama=true`).
- تنفّس (`anim-breath`) وديل صغير بيتحرك؛ تعابير `happy` / `sad` / `surprise` / `sleepy` / `laugh`.
- الفم: `mouthP('bear', ...)` و`mouthP('mamabear', ...)` مع `o.who` —
  الدب يتكلم في `a9_bear_blanket` ص1–ص3 وص5، وماما في ص4 وص6.

## الكلب الصغير — `dogA9(x, y, s, o)` 🆕

- كلب بني فاتح `#d9a05f` بودان مدلدلة وديل بيهز (`anim-wag`)؛ تشريح واقعي
  بأربع رجلين، بروفايل جانبي والراس ملفوفة.
- تعابير `happy` / `sleepy`.
- الفم: `mouthP('dog', ...)` — يتكلم في `a9_sleepy_rabbit` ص3.

## البطة — `duckA9(x, y, s, o)` 🆕

- بطة صفرا `#ffd94d` بمنقار برتقالي، بروفايل جانبي واقعي، جناح بيتحرك (`anim-flap`).
- تعابير `happy` / `sleepy`.
- الفم: `mouthP('duck', ...)` — تتكلم في `a9_sleepy_rabbit` ص4.

## سمكة النور — `lightFishA9(x, y, s, o)` 🆕

- سمكة فضية بتلمع (`anim-glow`)، ديل بيتحرك (`anim-tail`)، شرارات نور حواليها.
- تعابير `happy` / `sleepy`.
- الفم: `mouthP('fish', ...)` — تتكلم في `a9_dream_boat` ص4.

## الحوت الكبير الهادي — `whaleA9(x, y, s, o)` 🆕

- حوت أزرق هادي `#5b8fc9` ببطن فاتحة، ديل بيتحرك (`anim-tail`)، فقاعات طالعة
  (`anim-bub`)، جسم بيتمايل ببطء (`anim-bob`).
- بيغني مع `o.sing=true` (نوتات ♪ حواليه)؛ تعابير `happy` / `sleepy`.
- الفم: `mouthP('whale', ...)` — يتكلم/يغني في `a9_dream_boat` ص5.

## الفانوس الصغير — `lanternA9(x, y, s, o)` 🆕

- فانوس نحاسي بإزاز فيه وش صغير: لما يكون والع (`o.lit=true`، الافتراضي)
  بينوّر بهالة دافية (`anim-glow`) وشرارات؛ ولما يكون مطفي (`lit:false`)
  الإزاز باهت والوش حزين.
- تعابير `happy` / `sad` / `laugh`.
- الفم: `mouthP('lantern', ...)` — يتكلم في `a9_little_lantern` ص2 وص4.

## مساعدين مشاهد (A9-local، مش شخصيات)

- `nightStarsA9()` — سما ليل بنجوم بتلمع؛ `roomA9(wall, floor, night)` — أوضة
  بشباك (شمس/نجوم حسب الليل)؛ `bedA9(x, y, s, blanket)` — سرير؛
  `blanketA9(x, y, s, color)` — غطا مطوي (الأزرق `#7fb2e8` هو غطا الدب)؛
  `shopA9(x, y, s)` — دكان قديم؛ `museumA9()` — قاعة متحف؛
  `pyramidA9` / `templeA9` / `papyrusScrollA9` / `hieroTabletA9` / `reedPenA9` /
  `sunDialA9` / `woodLockA9` / `plowA9` — آثار واختراعات مصرية؛
  `eggA9` (تشقق 0/1/2)، `earthBallA9` (نص نهار/نص ليل، `o.rot`)،
  `flashlightA9`، `boatA9` (سفينة «حلم» بشراع هلال).
