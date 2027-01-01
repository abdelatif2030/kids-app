// The reef map: ten places on a winding dotted route, each card wearing its own reef's colours, landmark and rival.
import { h } from './ui.js';
import { LEVELS, REEFS } from './sim.js';
import { THEMES } from './themes.js';
import { t, num, name } from './i18n.js';

export function reefMap(save, onPick) {
  const cards = LEVELS.map((lv, i) => {
    const reef = REEFS[i];
    const th = THEMES[reef.world];
    const locked = i + 1 > save.unlocked;
    const stars = save.stars[lv.id] ?? 0;
    return h('button', {
      class: `od-reef${locked ? ' lock' : ''}${i + 1 === save.unlocked ? ' next' : ''}`,
      style: `background:linear-gradient(160deg,${th.card[0]},${th.card[1]})`,
      'aria-label': `${t('level')} ${lv.id} ${name(lv)}`,
      onclick: () => onPick(i, locked),
    },
      h('span', { class: 'no' }, num(lv.id)),
      h('span', { class: 'art' }, h('span', {}, th.icon), h('span', { class: 'vs' }, locked ? '🔒' : reef.boss.icon)),
      h('span', { class: 'nm' }, name(lv)),
      h('span', { class: 'stars' }, '⭐'.repeat(stars) + '☆'.repeat(3 - stars)));
  });
  return h('div', { class: 'od-reefs' }, cards);
}

export const MAP_CSS = `
.od-mapscreen{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*2);padding:calc(var(--u)*16) calc(var(--u)*3) calc(var(--u)*3);box-sizing:border-box;pointer-events:auto;background:linear-gradient(180deg,rgba(10,60,130,.25),rgba(4,30,80,.78))}
.od-mapscreen .od-logo{margin:0 !important;flex:none}
.od-mapscreen .od-sub{flex:none;background:rgba(255,255,255,.94);color:#0e3a66;font-weight:900;font-size:calc(var(--u)*3.6);border-radius:999px;padding:calc(var(--u)*.6) calc(var(--u)*3);text-align:center}
.od-mapscroll{flex:1;min-height:0;overflow-y:auto;width:100%;touch-action:pan-y;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.od-mapscroll::-webkit-scrollbar{display:none}
.od-reefs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(var(--u)*3) calc(var(--u)*5);max-width:calc(var(--u)*104);margin:0 auto;padding:calc(var(--u)*2) calc(var(--u)*2) calc(var(--u)*6)}
.od-land .od-reefs{grid-template-columns:repeat(5,minmax(0,1fr));max-width:calc(var(--u)*170);gap:calc(var(--u)*2.4)}
.od-reefs .od-reef:nth-child(even){transform:translateY(calc(var(--u)*5))}
.od-land .od-reefs .od-reef:nth-child(even){transform:translateY(calc(var(--u)*2))}
.od-reef{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:calc(var(--u)*.6);min-height:calc(var(--u)*30);padding:calc(var(--u)*1.4) calc(var(--u)*1);border:calc(var(--u)*.9) solid #fff;border-radius:calc(var(--u)*6);box-shadow:0 calc(var(--u)*1.2) 0 rgba(4,30,70,.65);color:#fff;font-family:inherit;font-weight:900;cursor:pointer}
.od-reef .no{position:absolute;inset-inline-start:calc(var(--u)*-1.6);top:calc(var(--u)*-1.6);width:calc(var(--u)*9);height:calc(var(--u)*9);border-radius:50%;background:#ffb020;border:calc(var(--u)*.6) solid #fff;display:flex;align-items:center;justify-content:center;font-size:calc(var(--u)*4.6);text-shadow:0 1px 2px #7a3a00}
.od-reef .art{display:flex;align-items:flex-end;justify-content:center;font-size:calc(var(--u)*13);line-height:1.1}
.od-reef .art .vs{font-size:calc(var(--u)*8)}
.od-reef .nm{font-size:calc(var(--u)*3.7);text-shadow:0 2px 3px rgba(0,0,0,.65);line-height:1.15;text-align:center}
.od-reef .stars{font-size:calc(var(--u)*3.6);color:#ffe25a;text-shadow:0 1px 2px #000}
.od-reef.lock{filter:grayscale(.75) brightness(.72)}
.od-reef.next{animation:odReef .8s infinite alternate;border-color:#ffe25a}
@keyframes odReef{to{box-shadow:0 calc(var(--u)*1.2) 0 rgba(4,30,70,.65),0 0 calc(var(--u)*4) calc(var(--u)*1.4) #ffe25a}}
.od-mapbar{flex:none;display:flex;gap:calc(var(--u)*2);flex-wrap:wrap;justify-content:center}
.od-mapbar .od-big{font-size:calc(var(--u)*5);padding:calc(var(--u)*1.6) calc(var(--u)*5)}
.od-land .od-mapscreen{padding-top:calc(var(--u)*15);gap:calc(var(--u)*1)}
.od-land .od-mapscreen .od-sub,.od-land .od-mapscreen .od-logo{display:none}
.od-land .od-reef{min-height:calc(var(--u)*25);padding:calc(var(--u)*.6)}
.od-land .od-reef .art{font-size:calc(var(--u)*8.5)}
.od-land .od-reef .art .vs{font-size:calc(var(--u)*6)}
.od-land .od-reef .nm{font-size:calc(var(--u)*3.3)}
.od-land .od-reef .stars{font-size:calc(var(--u)*3)}
.od-land .od-reefs{padding-bottom:calc(var(--u)*3)}
.od-land .od-bossbar{left:auto;transform:none;inset-inline-start:calc(var(--u)*3);top:calc(var(--u)*44);width:calc(var(--u)*45)}
.od-land .od-wallbar{left:auto;transform:none;inset-inline-end:calc(var(--u)*3);width:calc(var(--u)*55)}
.od-choice{pointer-events:auto;display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*2.4);max-width:96%;background:rgba(10,40,90,.86);border:calc(var(--u)*.8) solid #9fe8ff;border-radius:calc(var(--u)*5);padding:calc(var(--u)*3) calc(var(--u)*3);color:#fff}
.od-root .od-choice .od-title{color:#ffd23a}
.od-layer .od-toast{top:49%}
.od-land .od-layer .od-toast{top:30%}
.od-win .od-title{background:rgba(255,255,255,.94);border-radius:999px;padding:calc(var(--u)*.6) calc(var(--u)*3)}
.od-pops{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.od-pop{position:absolute;opacity:0;transform:translate(-50%,-50%);font-weight:900;font-size:calc(var(--u)*4.4);color:#fff;-webkit-text-stroke:calc(var(--u)*.7) #0f2a4a;paint-order:stroke fill;white-space:nowrap}
.od-pop.go{animation:odPop .75s ease-out forwards}
.od-pop.coin{color:#ffe25a;font-size:calc(var(--u)*4.8)}
.od-pop.big{color:#ffd23a;font-size:calc(var(--u)*6.6)}
.od-pop.boss{color:#ff9ae8;font-size:calc(var(--u)*5.4)}
@keyframes odPop{0%{opacity:1;transform:translate(-50%,-50%) scale(1.6)}25%{opacity:1;transform:translate(-50%,-80%) scale(1)}100%{opacity:0;transform:translate(-50%,-220%) scale(.9)}}
.od-blast{position:absolute;inset-inline-start:calc(var(--u)*3);bottom:calc(max(calc(var(--u)*3),env(safe-area-inset-bottom)) + var(--u)*9);width:calc(var(--u)*19);height:calc(var(--u)*19);border-radius:50%;border:calc(var(--u)*.8) solid #fff;padding:0;cursor:pointer;font-family:inherit;font-size:calc(var(--u)*8);color:#fff;display:flex;align-items:center;justify-content:center;background:conic-gradient(#3ae0ff calc(var(--p,0)*1%),rgba(10,40,80,.75) 0);box-shadow:0 calc(var(--u)*.8) 0 rgba(4,30,70,.7);pointer-events:auto}
.od-blast.ready{animation:odBlast .45s infinite alternate;background:radial-gradient(circle at 40% 35%,#c8fbff,#1aa8f0)}
@keyframes odBlast{to{transform:scale(1.12);box-shadow:0 0 calc(var(--u)*5) calc(var(--u)*1.5) #8af0ff}}
.od-card-intro{position:absolute;left:50%;top:61%;transform:translate(-50%,-50%) scale(.7);opacity:0;transition:opacity .3s,transform .3s;pointer-events:none;text-align:center;width:max-content;max-width:90%;background:rgba(8,36,80,.86);border:calc(var(--u)*.7) solid #ffd23a;border-radius:calc(var(--u)*4);padding:calc(var(--u)*2) calc(var(--u)*4);color:#fff;font-weight:900}
.od-card-intro.show{opacity:1;transform:translate(-50%,-50%) scale(1)}
.od-card-intro b{display:block;font-size:calc(var(--u)*6);color:#ffd23a}
.od-card-intro span{display:block;font-size:calc(var(--u)*4);white-space:normal;max-width:calc(var(--u)*80)}
.od-root.od-night .od-aimhint{color:#bfe0ff}
.od-layer .od-aimhint{top:74%}
.od-land .od-card-intro{top:52%}
`;
