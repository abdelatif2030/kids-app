# docs/STORIES_90_FEASIBILITY.md (which stories fit the 62-story method and which must be checked by Muse first)
# + docs/STORIES_90_SFX_HINTS.csv (the sound words found on every page, so the book's synthesized sound effects can follow the text).
import csv, importlib, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
from batch_a1 import STORIES as A1
WAVES = {'A1': A1}
for n in range(2, 10):
    WAVES[f'A{n}'] = importlib.import_module(f'batch_a{n}').STORIES
master = {r['id']: r for r in csv.DictReader(open('docs/STORIES_90_MASTER.csv', encoding='utf-8-sig'))}

COMPLEX = {  # many places / many characters / special effects in one story: the code-drawn art must be tested
    'ali_baba': 'مغارة بكنوز + جرار + حرس', 'twelve_princesses': 'اتناشر أميرة + جنينة سحرية تحت الأرض', 'snow_queen': 'ثلج + قصر جليد + سفر',
    'sinbad': 'حوت + جزيرة + طير عملاق + وادي لؤلؤ', 'little_mermaid': 'عالم تحت البحر + ميناء + عاصفة', 'rapunzel': 'برج عالي + شعر طويل + النيل',
    'hansel_gretel': 'غابة + بيت من الحلوى + ليل', 'shater_hassan': 'قصر + ألغاز + نمل وعصفورة', 'pyramid_treasure': 'الأهرامات + خريطة + شفرة',
    'museum_statue': 'متحف + تمثال بيتحرك', 'desert_stars': 'سما نجوم + مجموعات نجوم', 'train_aswan': 'قطر ماشي + مناظر متغيرة',
    'power_cut_party': 'حارة بالليل + شموع + ظلال', 'beauty_beast': 'قصر + وحش بوجه حنين', 'cinderella': 'تحول فستان + فرح + ساعة',
    'puss_boots': 'قط بجزمة + عملاق + قرية', 'aladdin': 'مغارة + مصباح + خادم', 'jack_beanstalk': 'شجرة فاصوليا عملاقة بين السحاب',
}
SCIENCE = {'why_sunset': 'كشاف وكورة: رسم توضيحي للضوء والظل', 'drop_water': 'دورة الماء: رسم متحرك لقطرة', 'dinosaurs': 'ديناصورات وحفريات: رسوم علمية',
           'egypt_inventions': 'ورق بردي وكتابة وتقويم: رسوم تعليمية', 'egg_chick': 'مراحل البيضة للكتكوت'}
SFX = ['طق', 'فوو', 'بوو', 'بلوو', 'كاك', 'بيو', 'ميو', 'هو هو', 'كواك', 'مووو', 'مااا', 'ززز', 'دونج', 'تك', 'ششش', 'توت', 'نو نو', 'بوم', 'تق ', 'دينج', 'كراك', 'هاها', 'آآ', 'عوم', 'لقط', 'جرر', 'دعك', 'بووف', 'ني هاو', 'ويهيهي', 'شد وشد', 'قرض', 'زأر', 'أتشي', 'كحّ', 'صفّر']

classes = {}
rows = [['wave', 'id', 'title', 'class', 'why']]
sfx_rows = [['id', 'title', 'page', 'sound_words']]
for wave, stories in WAVES.items():
    for s in stories:
        m = master[s['gid']]
        if s['kind'] == 'نشيد': c, why = 'برتقالي: نشيد', 'إيقاع بدون لحن: يلزم قرار (لحن بالكود أم لا) واختبار كتابة الكلمات مع الصوت'
        elif s['kind'] == 'تفاعلية': c, why = 'برتقالي: تفاعلية', 'يلزم محرك اختيارات (مسار أ/ب) واختبار الرجوع'
        elif s['code'] in SCIENCE: c, why = 'برتقالي: علمية', SCIENCE[s['code']]
        elif s['code'] in COMPLEX: c, why = 'أصفر: مشهد معقد', COMPLEX[s['code']]
        else: c, why = 'أخضر: شخصيات بسيطة', 'شخصيات (أطفال/حيوانات) بوجوه معبّرة ومشاهد بسيطة'
        classes.setdefault(c, []).append((s['gid'], m['title'], wave))
        rows.append([wave, s['gid'], m['title'], c, why])
        for i, (who, text, vis) in enumerate(s['pages'], 1):
            found = [w.strip() for w in SFX if w in text]
            if found: sfx_rows.append([s['gid'], m['title'], i, ' | '.join(found)])
with open('docs/STORIES_90_FEASIBILITY.csv', 'w', encoding='utf-8-sig', newline='') as f:
    csv.writer(f).writerows(rows)
with open('docs/STORIES_90_SFX_HINTS.csv', 'w', encoding='utf-8-sig', newline='') as f:
    csv.writer(f).writerows(sfx_rows)
n = {k: len(v) for k, v in classes.items()}
print(n, 'sfx pages', len(sfx_rows) - 1)
md = ['# هل الـ90 حكاية تتعمل بنفس طريقة الـ62؟ (للتأكد عند ميوس قبل الإنتاج الكبير)', '',
      '**الطريقة اللي اتعملت بيها الـ62:** كتاب كبير، الراوي بيحكي والكلمة بتظهر مع صوته، رسم كرتوني بالكود لكل صفحة، قلب صفحة، مؤثرات صوتية بالكود، `story.json` وأزمنة حقيقية بعد التسجيل.', '',
      '## ⚠️ فرق جوهري عن الـ62 (لازم ميوس تنتبه له)',
      '- الـ62 حكاية دينية **من غير وجوه** (أنبياء وصحابة: من الخلف أو ظل). الـ90 فيها **أطفال وحيوانات بوجوه معبّرة** (زين، سلمى، ميمو، الأسد سلطان، ذئب، أرنب...). يعني **أسلوب الرسم بالكود للشخصيات المعبّرة لم يُختبر عندنا بعد**، وهو أكبر خطر على الجودة.',
      '- شخصيات متكررة (الأسد سلطان، زين، سلمى، ميمو، قطرة، بيب، زيزو) لازم **ورقة تصميم ثابتة** عشان تفضل شبه بعض في كل الصفحات والحكايات.', '',
      '## تصنيف الـ90',
      f"- 🟢 **أخضر (شخصيات بسيطة):** {n.get('أخضر: شخصيات بسيطة', 0)}",
      f"- 🟡 **أصفر (مشهد معقد):** {n.get('أصفر: مشهد معقد', 0)}",
      f"- 🟠 **برتقالي (نشيد):** {n.get('برتقالي: نشيد', 0)} — **تفاعلية:** {n.get('برتقالي: تفاعلية', 0)} — **علمية:** {n.get('برتقالي: علمية', 0)}", '',
      'القائمة الكاملة بالسبب لكل حكاية: `STORIES_90_FEASIBILITY.csv`.', '',
      '## المطلوب من ميوس قبل ما تبدأ الإنتاج الكبير: **اختبار تجريبي (Pilot) لـ5 حكايات** ثم ردّ بجدول',
      '1. **الأسد والفار الصغير (A1، 2–4):** شخصيتين حيوانين بوجوه معبّرة + شبكة حبال. يختبر أسلوب الشخصيات.',
      '2. **الكتاكيت الصغيرة (A1، نشيد):** يختبر كتابة الكلمات مع إيقاع بدون لحن، وهل المقاطع القصيرة جدًا شكلها حلو.',
      '3. **ربانزل في برج النخيل (A1، 6–8):** مشهد معقد (برج عالي + شعر طويل).',
      '4. **الماء بتروح فين؟ (A8، علمية):** رسم متحرك بسيط للقطرة.',
      '5. **اختار نهايتك: الغابة السحرية (A8، تفاعلية):** يختبر محرك الاختيارات والرجوع.', '',
      '**اللي أطلبه منها في ردها (`FROM_MUSE_STORIES_FEASIBILITY.md`):**',
      '- لكل فئة: ينفع بنفس الطريقة؟ كام ساعة/يوم للحكاية الواحدة؟ إيه اللي مش حلو؟',
      '- **أي حكاية شايفة إنها مش هتتعمل كويس بالطريقة دي**، تسميها وتقترح بديل. أنا هعدّل النص أو أبدّلها بحكاية أبسط من نفس النوع.',
      '- قرار: الأناشيد (لحن بالكود أم لا).', '',
      '## جذب الطفل (اللي ضفته في النصوص)',
      '- **تكرار مرح** للصغار («شدّوا وشدّوا»، «بيو بيو بيو»، «براحة براحة»)، **أصوات** (طق، فووو، بوووف)، و**خاتمة واضحة** لكل حكاية.',
      '- `STORIES_90_SFX_HINTS.csv`: كل صفحة فيها كلمات صوت (طق، فووو، ميو...) عشان المؤثرات اللي بتتصنع بالكود تتبع النص.',
      '- ملاحظة: **ما نضيفش** مكافآت ولا نجوم ولا ضغط (قواعد التطبيق).']
open('docs/STORIES_90_FEASIBILITY.md', 'w', encoding='utf-8').write('\n'.join(md) + '\n')
