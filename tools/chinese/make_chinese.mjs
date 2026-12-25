// Builds the Chinese (Mandarin) world from the English word list (the same pictures and Arabic names) and the Chinese words written in
// tools/chinese/zh_words.txt (line = english row number | hanzi | pinyin | kind). Chinese has no alphabet, so the ABC rows are left out.
//   game_src/learn_games/src/chinese/words.json   the rows, in the same format as italian/words.json (+ py = pinyin)
//   docs/CHINESE_WORDLIST.csv                     for a native speaker to check (+ the clips each word needs)
//   docs/CHINESE_VOICE_REQUEST.csv                the clips to record (word, slowly, sentence), file names the game looks for
//   docs/CHINESE_UI_LINES.csv                     the lines of the «اتعلّم» mode and its screens, numbers included
// kind: a measure word (只 个 条 ...) | F family | U no measure word | C colour | D day | M month / season / time of day | R routine | P place |
//       A feeling | A2 weather | - number
// Run: node tools/chinese/make_chinese.mjs   (nothing is generated, only listed)
import fs from 'node:fs';
import { clipId } from '../../game_src/learn_games/src/kit/voice.js';
import { numberWords, numberSequence } from '../../game_src/learn_games/src/learn/numbers.js';
import { numberWord } from '../../game_src/learn_games/src/letters/numbers.js';

const here = (p) => new URL(p, import.meta.url);
const EN = JSON.parse(fs.readFileSync(here('../../game_src/learn_games/src/english/words.json'), 'utf8'));
const ZH = new Map();
for (const ln of fs.readFileSync(here('./zh_words.txt'), 'utf8').split('\n')) { if (!ln.trim()) continue; const [i, w, py, g] = ln.split('|'); ZH.set(Number(i), { w: w.trim(), py: py.trim(), g: g.trim() }); }

const sentence = (w, g) => ({ F: `这是我${w}。`, U: `这是${w}。`, C: `这是${w}。`, D: `今天是${w}。`, M: `现在是${w}。`, R: `我${w}。`, P: `球${w}。`, A: `我很${w}。`, A2: `今天很${w}。`, '-': `这是数字${w}。` })[g] ?? `这是一${g}${w}。`; // numbers: «this is the number ...» (2026-12-25; silent until recorded)
// Arabic names that must be fuller than in the English list (needs its own Arabic clip)
const AR_FIX = { 'ringed planet': 'كوكب بحلقة' };
const rows = [];
EN.forEach((e, i) => {
  if (e.cat.startsWith('letters')) return;
  const z = ZH.get(i);
  if (!z) throw new Error(`no Chinese for row ${i} ${e.en}`);
  const row = { ...e, eng: e.eng !== undefined ? e.eng : e.en, en: z.w, w: z.w, py: z.py, s: sentence(z.w, z.g), lang: 'zh' };
  if (AR_FIX[e.en]) row.ar = AR_FIX[e.en];
  if (z.g === 'D' || e.cat === 'months') row.ch = z.w;
  else if (row.ch !== undefined) row.ch = z.w;
  rows.push(row);
});
fs.mkdirSync(here('../../game_src/learn_games/src/chinese/'), { recursive: true });
fs.writeFileSync(here('../../game_src/learn_games/src/chinese/words.json'), JSON.stringify(rows));

const q = (v) => `"${String(v).replace(/"/g, '""')}"`;
const write = (name, table) => fs.writeFileSync(here(`../../docs/${name}`), '﻿' + table.map((r) => r.map(q).join(',')).join('\n') + '\n');
const csv = [['category', 'english_word', 'arabic', 'chinese_word', 'pinyin', 'chinese_sentence', 'file_word', 'file_slow', 'file_sentence']];
const req = [['language', 'kind', 'text', 'pinyin', 'file_name']]; const seen = new Set();
const add = (kind, text, py, slow) => { const id = clipId(text, 'zh') + (slow ? '_slow' : ''); if (seen.has(id)) return; seen.add(id); req.push(['zh', kind, text, py, `${id}.mp3`]); };
for (const r of rows) {
  csv.push([r.cat, r.eng, r.ar || (r.n != null ? numberWord(r.n) : ''), r.w, r.py, r.s, `${clipId(r.w, 'zh')}.mp3`, `${clipId(r.w, 'zh')}_slow.mp3`, r.s ? `${clipId(r.s, 'zh')}.mp3` : '']);
  add('word', r.w, r.py, false); add('word slowly', r.w, r.py, true); if (r.s) add('sentence', r.s, '', false);
}
write('CHINESE_WORDLIST.csv', csv);
write('CHINESE_VOICE_REQUEST.csv', req);

const GEN = ['我们一起学习吧！', '看！', '跟我说！', '再来一次！', '太棒了！', '下一个！', '你全都学会了！真棒！', '我们一起数一数！'];
const SECTIONS = ['字母', '数字', '所有的动物', '农场动物', '野生动物', '鸟类', '海洋动物', '昆虫', '爬行动物和恐龙', '颜色', '形状',
  '星期', '月份', '季节和时间', '我的身体', '心情', '衣服', '家人', '食物', '水果', '蔬菜', '职业', '学校', '音乐', '天气',
  '交通工具', '在家里', '城市和地方', '我的一天', '我的周围', '很多东西', '跟我一起数', '第一、第二、第三', '短句子',
  '故事：饿了的小猫', '故事：晴朗的一天', '故事：在农场', '故事：亚当的一天', '故事：红苹果', '认一认汉字', '拼音'];
const SCREENS = ['欢迎回来！', '从上次的地方继续，还是重新开始？', '今天你想学什么？', '你想玩游戏，还是学习？', '玩游戏', '学习', '选一个关卡', '选一段旅程', '找一个词', '你想找什么？'];
const STORIES = ['有一只饿了的小猫。', '她看见一条鱼。', '她喝了一点牛奶。', '现在她去睡觉了。晚安！',
  '太阳高高的。', '萨米有一个红色的风筝。', '飘来一朵大云。', '下雨了！萨米跑回家。',
  '奶牛哞哞叫。', '马儿跑得快。', '鸭子在池塘里游泳。', '小狗汪汪叫。早上好，农场！',
  '亚当醒了。', '他早饭吃面包。', '他坐公共汽车上学。', '他看一本书。多美好的一天！',
  '有一棵高高的树。', '一个红苹果掉下来了。', '努尔把它捡起来。', '她和小弟弟一起分享。'];
const ORD = ['第一', '第二', '第三', '第四', '第五', '第六', '第七', '第八', '第九', '第十', '第十一', '第十二', '第十三', '第十四', '第十五', '第十六', '第十七', '第十八', '第十九', '第二十'];
const SIGHT = '一 二 三 人 口 手 大 小 上 下 中 山 水 火 木 日 月 天 地 我 你 他 她 妈 爸 好 不 是 有 在'.split(' ');
const lines = [['kind', 'text', 'file_name']]; const had = new Set();
const line = (kind, text) => { const id = clipId(text, 'zh'); if (had.has(id)) return; had.add(id); lines.push([kind, text, `${id}.mp3`]); };
for (const t of GEN) line('general line', t);
for (const t of SECTIONS) line('section name', t);
for (const t of SCREENS) line('screen / question', t);
for (const t of STORIES) line('story page', t);
for (const t of ORD) line('ordinal', t);
for (const t of SIGHT) line('word to read', t);
for (const n of numberSequence(100000)) line('number', numberWords(n, 'zh').text);
write('CHINESE_UI_LINES.csv', lines);
console.log('Chinese rows', rows.length, '| word clips', req.length - 1, '| screen lines', lines.length - 1);
console.log([0, 2, 10, 11, 20, 100, 105, 110, 200, 1000, 2000, 10000, 20000, 100000, 1000000, 10005].map((n) => `${n}=${numberWords(n, 'zh').text}`).join(' '));

// The extra words of «اتعلّم»: Instinct translates them (and names the clips by the row id; they are renamed when imported)
const x = fs.readFileSync(here('../../assets/games/learn_voice/extra_words.js'), 'utf8');
const EXTRA = JSON.parse(x.slice(x.indexOf('=') + 1).trim().replace(/;$/, ''));
write('CHINESE_EXTRA_TO_TRANSLATE.csv', [['row_id', 'section', 'english', 'arabic', 'chinese', 'pinyin', 'chinese_sentence'],
  ...EXTRA.en.map((e, i) => [`x${String(i + 1).padStart(4, '0')}`, e.cat, e.w, e.ar || '', '', '', ''])]);
