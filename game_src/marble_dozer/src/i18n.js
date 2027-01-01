const S = {
  title: ['جرّافة الكرات', 'Marble Dozer'],
  play: ['يلا نلعب', 'Play'], level: ['المرحلة', 'Level'], levels: ['المراحل', 'Levels'],
  drag: ['اسحب صباعك عشان تسوق', 'Drag to drive'],
  part: ['الحتة', 'Part'],
  of: ['من', 'of'],
  // the goal of each level, said by the foreman as the level opens
  tip_granite: ['زُق كل لون في الحفرة بتاعته، وبعدين اعمل كوبري من الكور!', 'Push each colour into its own pit, then build a marble bridge!'],
  tip_salt: ['اكنس الملح بسلاح الجرّافة ونضّف الملّاحة!', 'Sweep the salt away with the blade and clear the lake!'],
  tip_candy: ['السيور بتشيل البنبون، وبوابات ×٢ و×٣ بتكتّره!', 'Belts carry the candy, and the ×2 and ×3 gates make more!'],
  tip_snow: ['خلي بالك من الزحلقة! دحرج كورة التلج لحد ما تكبر', 'Careful, it is slippery! Roll the snowball until it grows'],
  tip_jungle: ['الطين بيبطّأك. كسّر الصناديق وعدّي من جنب الجذوع', 'Mud slows you down. Smash the crates and dodge the logs'],
  tip_night: ['الحلقة الزرقا بتاخد الكرة وتطلّعها من الحلقة الوردي!', 'The blue ring takes a marble and the pink ring gives it back!'],
  tip_shore: ['المد بيزق الكور يمين وشمال، استنى اللحظة الصح', 'The tide pushes the marbles left and right. Time it well'],
  tip_volcano: ['اعمل كوبري فوق الحمم، وسدّ الفتحات بالصخر', 'Bridge the lava with marbles and plug the vents with boulders'],
  tip_moon: ['إحنا على القمر! كل حاجة بتتزحلق وبتنط، والهوا بينفخ', 'We are on the moon! Things glide and bounce, and air jets blow'],
  tip_playroom: ['وقّع كل القزايز! وادحرج الكورة الكبيرة', 'Knock every pin down! Then roll the giant ball'],
  tip_harvest: ['سباق ودّي مع القط! جرّافتك الصفرا ليها ناحيتها، والقط ليه ناحيته', 'A friendly race with the cat! Your yellow dozer has its side, the cat has its own'],
  tip_treasure: ['آخر رحلة! كل اللي اتعلمته، وفي الآخر الكورة الدهب', 'The last ride! Everything you learned, then the golden ball'],
  zone2: ['برافو! البوابة اتفتحت، اطلع لقدام', 'Bravo! The gate is open, drive on'],
  zone3: ['آخر حتة! شد حيلك', 'Last part! You can do it'],
  refill: ['كور جديدة وصلت!', 'More marbles!'],
  awesome: ['رائع!', 'Awesome!'],
  bridge: ['الكوبري اتعمل!', 'The bridge is built!'],
  grown: ['كبرت! وديها مكانها', 'Big enough! Roll it home'],
  seated: ['دخلت مكانها!', 'In its place!'],
  rivalDone: ['القط خلّص! كمّل براحتك', 'The cat is done! Take your time'],
  youFirst: ['سبقت القط!', 'You beat the cat!'],
  blue: ['الأزرق', 'Blue'], red: ['الأحمر', 'Red'], yellow: ['الأصفر', 'Yellow'], green: ['الأخضر', 'Green'], purple: ['البنفسجي', 'Purple'],
  done: ['خلص!', 'done!'],
  complete: ['المرحلة خلصت!', 'Level complete!'],
  next: ['المرحلة الجاية', 'Next level'], replay: ['العب تاني', 'Replay'],
  gems: ['الجواهر', 'Gems'],
  allDone: ['خلصت كل المراحل! 🎉', 'All levels done! 🎉'],
  pause: ['وقفة', 'Paused'], resume: ['كمّل', 'Resume'], exit: ['خروج', 'Exit'],
  win_m: ['شطوووووور يا بطل! 🚜', 'Well done! 🚜'], win_f: ['شطووووورة يا بطلة! 🚜', 'Well done! 🚜'],
  sound: ['🔊 دوس هنا عشان الصوت', '🔊 Tap here for sound'],
};
let lang = 'ar';
let girl = false;
export const setLang = (l) => { lang = l === 'en' ? 'en' : 'ar'; };
export const setGirl = (g) => { girl = !!g; };
export const getLang = () => lang;
export const t = (k) => {
  const g = `${k}_${girl ? 'f' : 'm'}`;
  const key = S[g] ? g : k;
  return S[key] ? S[key][lang === 'en' ? 1 : 0] : k;
};
export const num = (n) => (lang === 'en' ? String(n) : String(n).replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]));
