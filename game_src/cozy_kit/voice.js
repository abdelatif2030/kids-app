// voice.js — VoiceCoach: live spoken encouragement for Rehlaty games (owner requirement, 2026-11-27).
// Plays pre-generated voice clips (mp3) for game events — nitro, overtakes, near misses, bumps, wins —
// with per-event phrase variants and cooldowns so the child hears a lively companion, not a loop.
// Clips live under <base>voice/<lang>/<event>_<n>.mp3 (n = 1..count). The game passes a manifest of
// which events/clips exist. Anything without a recorded clip stays SILENT: the device voice is never
// used (owner decision 2026-12-25). The phrase bank below is the text to be recorded.
// No network, no tracking: every clip is a local game asset.
//
// Usage:
//   import { VoiceCoach } from '../../cozy_kit/voice.js';
//   this.voice = new VoiceCoach({ base, lang: 'ar', girl: false, clips: { nitro: 3, overtake: 2 } });
//   this.voice.say('nitro');            // on the event
//   this.voice.setMuted(save.muted);    // follow the game's mute
//   this.voice.unlock();                // call from a user gesture (autoplay policy)
//   this.voice.dispose();

// Recordings that arrived after 2026-12-25 are listed per game in voice_remote.json as «lang/name». They ship inside the
// app next to the game like the older ones (2026-12-27), so no game asks a server for its sounds.
import REMOTE from './voice_remote.json' with { type: 'json' };

const BANKS = {
  ar: {
    nb_go: ['يلا بينا على النيل!'],
    nb_bravo: ['برافو يا ريس!'],
    nb_pass: ['شطارة! عديت المركب اللي قدامك'],
    nb_rock: ['خد بالك من الصخرة!'],
    nb_bump: ['ولا يهمك، كمّل'],
    nb_boost: ['السرعة كاملة!'],
    nb_star: ['نجمة كمان!'],
    nb_win: ['وصلت الأول! مبروك'],
    nb_lose: ['سباق جامد، جرّب تاني'],
    st_go: ['يلا يا سواق، القطر مستني!'],
    st_hint: ['دوس على الزرار والقطر يمشي'],
    st_slow: ['هدّي، المحطة قربت'],
    st_stopped: ['وقفت مظبوط! برافو'],
    st_riders: ['الركاب فرحانين بيك'],
    st_goat: ['صفّر للمعزة عشان تعدي'],
    st_drift: ['تلج كتير، عدّي عليه!'],
    st_done: ['خلصت الخط كله! مبروك'],
    st_again: ['سوقة حلوة، جرّب خط كمان'],
    go: ['يالا بينا يا وحش!', 'دوس بنزين يا بطل!'],
    nitro: ['نيترووو! طير يا وحش!', 'يا سلام على السرعة!', 'نيترو! امسك الطريق!'],
    overtake: ['عدّيته! برافو عليك!', 'تجاوز رائع يا بطل!', 'ايوه كده! سبقته!'],
    overtaken: ['ولا يهمك، هتعديه!', 'خليك وراه، فرصتك جاية!'],
    near: ['ياااه! كانت قريبة!', 'عدّت على خير! قلبك جامد!', 'اووه! قريبة قوي!'],
    bump: ['اوبس! خبطة صغيرة، كمّل!', 'ولا يهمك يا بطل، كمّل!'],
    charge: ['نيترو جديد جاهز!', 'عندك نيترو!'],
    pickup: ['أيوه! عملة!', 'جمعت عملة! برافو!'],
    refill: ['ما تقلقش! العيال جابوا كور تانية، كمّل لعب!'],
    trick: ['حركة بهلوانية! واو!', 'يا سلام على الحركة!'],
    draft: ['راكب وراه! الهوا بيزقّك!', 'سليب ستريم! سرعة زيادة!'],
    lap: ['لفّة جديدة! كمّل يا بطل!', 'آخر لفّة! اديها كل اللي عندك!'],
    win: ['كسبت يا بطل! انت الأول!', 'مبروووك! بطل السباق!'],
    lose: ['لعبت حلو قوي! جرّب تاني وهتكسب!', 'كنت قريب! المرة الجاية بتاعتك!'],
    count: ['استعد!'],
    shield: ['برافو! كسبت درع قرص الشمس! هيصدّ عنك ضربة ويرجع يتشحن', 'الدرع صدّها! الشمس حارساك'],
    campaign: ['خلّصت كل المعابد! إنت حارس المعبد الأعظم!'],
    gust: ['الله! رياح الجبل بتهب! اتمسّك كويس!'],
    sled: ['يلا بينا! نزول بالمزلجة لحد المعسكر!'],
    zone_giftun: ['عمق جديد! حدائق جفتون في الغردقة — مرجان ملوّن ودلافين!'],
    zone_ras_temple: ['أعمق عمق! معبد رأس محمد الغارق — كنز اللؤلؤ الكبير مستنيك!'],
    fact_siwa: ['رمل سيوة بيخبّي حفريات بحر قديم!'],
    fact_dakhla: ['هنا لقوا ديناصور المنصوراصورس!'],
    fact_redsea: ['تلال البحر الأحمر فيها حفريات بحر قديم!'],
    place_1: ['يلا من مطار القاهرة! اربط الحزام يا كابتن!'],
    place_2: ['بص تحت! العاصمة الجديدة وأطول برج في أفريقيا!'],
    place_3: ['طايرين فوق إسكندرية! شوف البحر ومكتبة إسكندرية!'],
    place_4: ['صباح الفل من المنتزه! القصر والجناين تحتك!'],
    place_5: ['الليل نزل! قصر البارون منوّر يا كابتن!'],
    place_6: ['وصلنا الأقصر! المعابد مستنياك!'],
    place_7: ['النيل الجميل في أسوان! شوف المراكب!'],
    place_8: ['أبو سمبل! سلّم على التماثيل الكبيرة!'],
    place_9: ['الغردقة يا بطل! البحر الأحمر كله ألوان!'],
    place_10: ['وادي الريان! فين الشلالات؟ أهي!'],
    place_11: ['قناة السويس! شوف المراكب العملاقة!'],
    place_12: ['واحة سيوة! نخل وزيتون وبحيرات ملح!'],
    place_13: ['الصحرا البيضا! صخور شكلها عيش الغراب!'],
    place_14: ['سانت كاترين! أعلى جبل في مصر!'],
    place_15: ['شرم الشيخ! آخر محطة يا نجم الطيارين!'],
    plane_grey: ['النفّاثة الرمادي! سريعة زي البرق!'],
    plane_red: ['الصاروخة الحمرا! ماسكة نار!'],
    plane_gold: ['النسر الدهبي! طيارة الأبطال!'],
    plane_liner: ['طيارة الركاب! اتفضلوا يا جماعة!'],
    plane_prop: ['أم مروحة! تك تك تك ويلا بينا!'],
    plane_biplane: ['أم جناحين! طيارة جدو الجامدة!'],
    plane_rocket: ['صاروخ الفضا! تلاتة، اتنين، واحد!'],
  },
  en: {
    go: ["Let's go!", 'Go, champion, go!'],
    nitro: ['Nitrooo! Fly, superstar!', 'Wow, so fast!', 'Nitro boost! Hold on tight!'],
    overtake: ['You passed him! Bravo!', 'Great overtake, champion!', 'Yes! You are ahead!'],
    overtaken: ["Don't worry, you'll pass him!", 'Stay close, your chance is coming!'],
    near: ['Whoa! That was close!', 'Phew! Great driving!', 'Ooh! So close!'],
    bump: ['Oops! Small bump, keep going!', "No worries, champion, keep going!"],
    charge: ['New nitro ready!', 'You have a nitro!'],
    pickup: ['Yes! A coin!', 'You got a coin! Bravo!'],
    refill: ["Don't worry! The kids fetched more balls — play on!"],
    trick: ['Amazing trick! Wow!', 'What a move!'],
    draft: ['Right behind him! The wind pushes you!', 'Slipstream! Extra speed!'],
    lap: ['New lap! Keep going, champion!', 'Last lap! Give it everything!'],
    win: ['You won, champion! First place!', 'Hooray! Racing star!'],
    lose: ['Great racing! Try again and win!', 'So close! Next one is yours!'],
    count: ['Get ready!'],
    shield: ['Bravo! You earned the sun-disc shield! It blocks a hit for you, then charges back up', 'The shield blocked it! The sun is guarding you'],
    campaign: ['You finished every temple! You are the greatest temple guardian!'],
    gust: ['Whoa! The mountain wind is blowing! Hold on tight!'],
    sled: ['Here we go! Sled ride home to base camp!'],
    zone_giftun: ['New depth! Giftun Coral Gardens in Hurghada — colourful coral and dolphins!'],
    zone_ras_temple: ['The deepest depth! The Ras Mohammed Sunken Temple — the great pearl treasure is waiting for you!'],
    fact_siwa: ["Siwa's sand hides fossils of an ancient sea!"],
    fact_dakhla: ['Mansourasaurus the dinosaur was found here!'],
    fact_redsea: ['These hills hold fossils of an ancient sea!'],
    place_1: ['Welcome to Cairo Airport!'],
    place_2: ['Welcome to the New Capital!'],
    place_3: ['Welcome to Alexandria!'],
    place_4: ['Welcome to Montaza!'],
    place_5: ['Welcome to the Baron Palace!'],
    place_6: ['Welcome to Luxor!'],
    place_7: ['Welcome to Aswan!'],
    place_8: ['Welcome to Abu Simbel!'],
    place_9: ['Welcome to Hurghada!'],
    place_10: ['Welcome to Wadi El Rayan!'],
    place_11: ['Welcome to the Suez Canal!'],
    place_12: ['Welcome to Siwa Oasis!'],
    place_13: ['Welcome to the White Desert!'],
    place_14: ['Welcome to Saint Catherine!'],
    place_15: ['Welcome to Sharm El Sheikh!'],
    plane_grey: ['The grey jet!'],
    plane_red: ['The red rocket jet!'],
    plane_gold: ['The golden eagle!'],
    plane_liner: ['The airliner!'],
    plane_prop: ['The propeller plane!'],
    plane_biplane: ['The biplane!'],
    plane_rocket: ['The space rocket!'],
  },
};

// Girl variants for the few Arabic lines that address the child directly.
const GIRL_SWAPS = [[/يا بطل/g, 'يا بطلة']];

export class VoiceCoach {
  /** opts: { base, lang ('ar'|'en'), girl, clips: {event: count}, cooldown (s), gap (s) } */
  constructor(opts = {}) {
    this.base = opts.base || './';
    this.lang = opts.lang === 'en' ? 'en' : 'ar';
    this.girl = !!opts.girl;
    this.clips = opts.clips || {};
    const here = new URL(this.base, globalThis.location?.href || 'http://local/').pathname;
    this.game = opts.game || (/games\/([^/]+)\/$/.exec(here) || [])[1] || '';
    this.remote = new Set(REMOTE[this.game] || []);
    this.cooldown = opts.cooldown ?? 9.0;
    this.gap = opts.gap ?? 4.0;
    this.muted = false;
    this.unlocked = false;
    this.lastSay = -Infinity;
    this.lastEvent = {};
    this.pick = {};
    this.audio = null;
    this.failed = new Set();
    // a line must not keep talking after the child leaves the game or the app
    this._onHide = () => { if (globalThis.document?.hidden) this._stop(); };
    globalThis.document?.addEventListener?.('visibilitychange', this._onHide);
  }

  setMuted(m) {
    const next = !!m;
    if (next === this.muted) return;
    this.muted = next;
    if (this.muted) this._stop();
  }

  unlock() {
    this.unlocked = true;
  }

  _stop() {
    if (this.audio) { try { this.audio.pause(); } catch (_) { /* fine */ } this.audio = null; }
  }

  /** URL of a clip file stem (e.g. 'refill_1', 'reef3_1') for the current language. */
  voiceUrl(name) {
    return `${this.base}voice/${this.lang}/${name}.mp3`;
  }

  /** Play one specific clip right now — for user-requested narration (album
   * cards, story pages) where say()'s event cooldown/gap would swallow rapid
   * browsing. Stops whatever is playing first. A missing/unplayable file stays
   * silent. Returns true when a clip was started. */
  playClip(name) {
    if (this.muted || !this.unlocked) return false;
    this._stop();
    this.lastSay = performance.now() / 1000;
    return this._play(name);
  }

  _play(name) {
    if (this.failed.has(name)) return false;
    const a = new Audio(this.voiceUrl(name));
    a.volume = 0.95;
    a.onerror = () => { this.failed.add(name); };
    const pr = a.play();
    // a play() refused by the autoplay rule or cut off by the next line says nothing about the file
    if (pr && pr.catch) pr.catch((e) => { if (e && e.name === 'NotSupportedError') this.failed.add(name); });
    this.audio = a;
    return true;
  }

  _phrase(event) {
    const bank = (BANKS[this.lang] && BANKS[this.lang][event]) || BANKS.ar[event] || [];
    if (!bank.length) return null;
    // Rotate variants so repeats do not sound like a loop.
    const i = ((this.pick[event] = (this.pick[event] || 0) + 1) - 1) % bank.length;
    let text = bank[i];
    if (this.girl && this.lang === 'ar') for (const [re, rep] of GIRL_SWAPS) text = text.replace(re, rep);
    return { text, n: i + 1 };
  }

  /** Play the recorded clip for an event. Returns true when a clip was started; an event with no recording stays silent. */
  say(event, now = performance.now() / 1000) {
    if (this.muted || !this.unlocked) return false;
    if (now - this.lastSay < this.gap) return false;
    if (now - (this.lastEvent[event] ?? -Infinity) < this.cooldown) return false;
    const p = this._phrase(event);
    if (!p) return false;
    // the variant whose turn it is has no recording: silent (never another line, never the device voice)
    const recorded = (this.clips[event] || 0) >= p.n || this.remote.has(`${this.lang}/${event}_${p.n}`);
    if (!recorded || !this._play(`${event}_${p.n}`)) return false;
    this.lastSay = now;
    this.lastEvent[event] = now;
    return true;
  }

  dispose() { this._stop(); globalThis.document?.removeEventListener?.('visibilitychange', this._onHide); }
}
