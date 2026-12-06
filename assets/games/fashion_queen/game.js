(()=>{function S(n,t={},...e){let i=document.createElement(n);for(let[s,a]of Object.entries(t))a==null||a===!1||(s==="class"?i.className=a:s.startsWith("on")?i.addEventListener(s.slice(2).toLowerCase(),a):s==="style"?i.style.cssText=a:i.setAttribute(s,a===!0?"":a));for(let s of e.flat())s!=null&&s!==!1&&i.append(s.nodeType?s:document.createTextNode(String(s)));return i}function Ol(n){let t="ar",e=!1;return{setLang:i=>{t=i==="en"?"en":"ar"},setGirl:i=>{e=!!i},getLang:()=>t,t:i=>{let s=`${i}_${e?"f":"m"}`,a=n[s]?s:i;return n[a]?n[a][t==="en"?1:0]:i},num:i=>t==="en"?String(i):String(i).replace(/[0-9]/g,s=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[s])}}function zl(n,t,e,i="#ffd23a"){return`
.${n}-root{position:absolute;inset:0;overflow:hidden;font-family:Tajawal,system-ui,sans-serif;color:#fff;user-select:none;-webkit-user-select:none;touch-action:none;-webkit-tap-highlight-color:transparent;background:${e}}
.${n}-root canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.${n}-layer{position:absolute;inset:0;pointer-events:none}
.${n}-layer button,.${n}-layer .${n}-card{pointer-events:auto}
.${n}-top{position:absolute;top:max(calc(var(--u)*2.5),env(safe-area-inset-top));left:calc(var(--u)*3);right:calc(var(--u)*3);display:flex;gap:calc(var(--u)*1.6);direction:ltr;align-items:center;justify-content:space-between}
.${n}-pill{background:linear-gradient(180deg,${t},${e});border:calc(var(--u)*.5) solid #fff;border-radius:999px;color:#fff;font-weight:900;font-size:calc(var(--u)*4);padding:calc(var(--u)*1) calc(var(--u)*3);display:flex;align-items:center;gap:calc(var(--u)*1.4);box-shadow:0 calc(var(--u)*.6) calc(var(--u)*1.4) rgba(0,20,40,.4);white-space:nowrap}
.${n}-bar{flex:1;height:calc(var(--u)*2.4);border-radius:99px;background:rgba(0,0,0,.4);border:calc(var(--u)*.35) solid #fff;overflow:hidden;position:relative}
.${n}-bar b{display:block;height:100%;background:linear-gradient(180deg,#7af0d0,#2ab898);border-radius:99px}
.${n}-round{width:calc(var(--u)*10.5);height:calc(var(--u)*10.5);border-radius:50%;font-size:calc(var(--u)*5);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;font-family:inherit;background:linear-gradient(180deg,${t},${e});border:calc(var(--u)*.5) solid #fff;color:#fff;box-shadow:0 calc(var(--u)*.6) calc(var(--u)*1.4) rgba(0,20,40,.4)}
.${n}-round:active{transform:scale(.94)}
.${n}-hint{position:absolute;left:50%;top:calc(var(--u)*17);transform:translateX(-50%);background:rgba(10,40,60,.78);border:calc(var(--u)*.4) solid #fff;border-radius:999px;color:#fff;font-weight:900;font-size:calc(var(--u)*3.8);padding:calc(var(--u)*1.2) calc(var(--u)*4);white-space:nowrap;opacity:0;transition:opacity .35s;pointer-events:none;max-width:94%;overflow:hidden;text-overflow:ellipsis}
.${n}-hint.show{opacity:1}
.${n}-dim{position:absolute;inset:0;background:rgba(5,25,40,.55);display:flex;align-items:center;justify-content:center;padding:calc(var(--u)*4);box-sizing:border-box;pointer-events:auto}
.${n}-card{background:linear-gradient(180deg,${t},${e});border:calc(var(--u)*.7) solid ${i};border-radius:calc(var(--u)*5);padding:calc(var(--u)*3.4) calc(var(--u)*5);display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*2);width:calc(var(--u)*80);max-width:100%;max-height:100%;overflow:auto;scrollbar-width:none;box-sizing:border-box;color:#fff;box-shadow:0 calc(var(--u)*2) calc(var(--u)*6) rgba(0,10,30,.5)}
.${n}-card::-webkit-scrollbar{display:none}
.${n}-logo{font-size:calc(var(--u)*10);font-weight:900;color:${i};-webkit-text-stroke:calc(var(--u)*.8) rgba(0,30,50,.9);paint-order:stroke fill;text-align:center;line-height:1.1}
.${n}-title{font-size:calc(var(--u)*8);font-weight:900;color:${i};-webkit-text-stroke:calc(var(--u)*.5) rgba(0,30,50,.8);paint-order:stroke fill;text-align:center;line-height:1.1}
.${n}-small{font-size:calc(var(--u)*3.8);font-weight:700;text-align:center;opacity:.95}
.${n}-stars{font-size:calc(var(--u)*11)}.${n}-stars .off{filter:grayscale(1);opacity:.3}
.${n}-btn{font-family:inherit;font-weight:900;font-size:calc(var(--u)*5);color:#fff;border:none;border-radius:999px;padding:calc(var(--u)*1.6) calc(var(--u)*6);min-height:calc(var(--u)*11.5);cursor:pointer;background:linear-gradient(180deg,#6ae08a,#2fa85a);box-shadow:0 calc(var(--u)*.9) 0 #1a6a3a,inset 0 calc(var(--u)*.5) 0 rgba(255,255,255,.35);width:100%}
.${n}-btn.alt{background:linear-gradient(180deg,#ff8a6a,#e0502a);box-shadow:0 calc(var(--u)*.9) 0 #902a0a}
.${n}-btn.dark{background:linear-gradient(180deg,#4a9ab8,#2a6a88);box-shadow:0 calc(var(--u)*.9) 0 #0a3a50;font-size:calc(var(--u)*4.2)}
.${n}-btn:active{transform:translateY(calc(var(--u)*.5))}
.${n}-btn:focus-visible,.${n}-round:focus-visible,.${n}-lv:focus-visible,.${n}-bld:focus-visible{outline:calc(var(--u)*.7) solid ${i};outline-offset:calc(var(--u)*.5)}
.${n}-lvs{display:grid;grid-template-columns:repeat(4,1fr);gap:calc(var(--u)*1.8);width:100%}
.${n}-lv{border:none;font-family:inherit;border-radius:calc(var(--u)*3);padding:calc(var(--u)*1.4) calc(var(--u)*.6);color:#fff;font-weight:900;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*.4);font-size:calc(var(--u)*2.8);background:linear-gradient(180deg,#4ab8d8,#2a78a8);box-shadow:0 calc(var(--u)*.6) 0 #0a3a60;min-height:calc(var(--u)*18)}
.${n}-lv i{font-style:normal;font-size:calc(var(--u)*6.5)}
.${n}-lv.lock{background:linear-gradient(180deg,#b8c4cc,#8a98a4);box-shadow:0 calc(var(--u)*.6) 0 #5a6a78}
.${n}-bot{position:absolute;left:calc(var(--u)*2);right:calc(var(--u)*2);bottom:max(calc(var(--u)*2),env(safe-area-inset-bottom));display:flex;gap:calc(var(--u)*1.6);justify-content:center;direction:ltr;align-items:flex-end}
.${n}-bld{font-family:inherit;font-weight:900;border:calc(var(--u)*.45) solid #fff;border-radius:calc(var(--u)*3);color:#fff;background:linear-gradient(180deg,${t},${e});padding:calc(var(--u)*1) calc(var(--u)*2);min-width:calc(var(--u)*17);font-size:calc(var(--u)*3);display:flex;flex-direction:column;align-items:center;cursor:pointer;gap:calc(var(--u)*.2);box-shadow:0 calc(var(--u)*.6) calc(var(--u)*1.4) rgba(0,20,40,.4)}
.${n}-bld i{font-style:normal;font-size:calc(var(--u)*6)}
.${n}-bld.can{background:linear-gradient(180deg,#6ae08a,#2fa85a);animation:${n}pulse 1s infinite}
.${n}-bld.done{opacity:.55;filter:grayscale(.5)}
.${n}-bld small{font-size:calc(var(--u)*2.5);opacity:.95;font-weight:700}
@keyframes ${n}pulse{50%{transform:scale(1.07)}}
@media (orientation:landscape){.${n}-card{width:calc(var(--u)*115);max-width:94vw}.${n}-logo{font-size:calc(var(--u)*8)}.${n}-lvs{grid-template-columns:repeat(8,1fr)}.${n}-lv{min-height:calc(var(--u)*24);font-size:calc(var(--u)*3.2)}}
.${n}-soundpill{position:absolute;left:50%;bottom:calc(var(--u)*22);transform:translateX(-50%);z-index:30;font-family:inherit;font-weight:900;font-size:calc(var(--u)*4.6);color:#1f2a24;background:#ffd166;border:calc(var(--u)*.6) solid #fff;border-radius:999px;padding:calc(var(--u)*2) calc(var(--u)*5);box-shadow:0 calc(var(--u)*1) calc(var(--u)*3) rgba(0,0,0,.4);cursor:pointer;display:none;pointer-events:auto}
`}var Gl=(n,t,e)=>n<t?t:n>e?e:n;var qu={rose:"#ff6aa8",white:"#ffffff",red:"#e8344a",purple:"#a86aff",blue:"#4a8aff",mint:"#5ae8b8",gold:"#ffd23a",black:"#2a2a3a",pink:"#ffa8d0",sky:"#8ad8ff",orange:"#ff8a3a",green:"#4ac86a",cream:"#fff0d0",silver:"#d0d8e8",denim:"#4a6aa8",brown:"#8a5a3a"},Vu=(n,t,e,i,s,a,o)=>({id:`${n}_${e}_${i}`,cat:n,slot:t,style:e,color:qu[i],colorName:i,tags:a,price:o===0?0:s+o*20,diamonds:0}),sa=[],on=(n,t,e,i,s,a)=>e.forEach((o,r)=>i.forEach((l,c)=>sa.push(Vu(n,t,o,l,s,a(o),r===0&&c===0?0:c+r))));on("dress","dress",["gown","mermaid","mini","aline","ball","wrap"],["rose","white","purple","blue","red"],60,n=>({gown:["wedding","royal","party","princess"],mermaid:["beach","party","fantasy"],mini:["school","casual","summer"],aline:["casual","school","summer"],ball:["royal","princess","fantasy"],wrap:["casual","winter"]})[n]);on("top","top",["tee","blouse","hoodie","sweater","crop"],["white","pink","sky"],30,n=>({tee:["casual","summer","school"],blouse:["school","party","casual"],hoodie:["winter","casual"],sweater:["winter","school"],crop:["summer","beach"]})[n]);on("bottom","bottom",["skirt","longskirt","pleat","jeans","leggings","shorts"],["black","denim","cream"],30,n=>({skirt:["party","school"],longskirt:["winter","wedding"],pleat:["school","casual"],jeans:["casual","winter"],leggings:["winter","school"],shorts:["summer","beach"]})[n]);on("shoes","shoes",["heels","flats","boots","sandals","sneakers","crystal"],["white","rose","gold"],25,n=>({heels:["party","wedding","royal"],flats:["school","casual"],boots:["winter"],sandals:["beach","summer"],sneakers:["casual","school"],crystal:["princess","royal","fantasy","wedding"]})[n]);on("bag","bag",["clutch","tote","mini","backpack","crossbody"],["rose","gold"],25,n=>({clutch:["party","wedding","royal"],tote:["casual","summer","beach"],mini:["party","princess"],backpack:["school"],crossbody:["casual","school"]})[n]);on("neck","neck",["pearls","heart","star","choker"],["white","gold"],30,n=>({pearls:["wedding","royal","party"],heart:["casual","school"],star:["party","fantasy"],choker:["party","princess"]})[n]);on("ears","ears",["studs","hoops","drops"],["gold","silver"],25,()=>["party","wedding","royal","casual"]);on("wrist","wrist",["bracelet","watch","bangles"],["gold","rose"],25,()=>["party","casual","wedding"]);on("head","head",["crown","tiara","bow","sunhat","flowers","veil","beanie"],["gold","rose"],40,n=>({crown:["royal","princess","fantasy"],tiara:["princess","wedding","party"],bow:["school","casual","party"],sunhat:["beach","summer"],flowers:["summer","fantasy","wedding"],veil:["wedding"],beanie:["winter"]})[n]);on("face","face",["sunglasses","heartglasses"],["black","rose"],25,()=>["beach","summer","casual"]);for(let n of sa)["crown","veil","crystal","ball"].includes(n.style)&&n.price>0&&(n.diamonds=3+(n.price>90?2:0),n.price=0);var ln=sa,An=["dress","top","bottom","shoes","bag","neck","ears","wrist","head","face"],Us={dress:"\u{1F457}",top:"\u{1F45A}",bottom:"\u{1F456}",shoes:"\u{1F460}",bag:"\u{1F45C}",neck:"\u{1F4FF}",ears:"\u2728",wrist:"\u231A",head:"\u{1F451}",face:"\u{1F576}\uFE0F"},Ii={dress:["\u0641\u0633\u0627\u062A\u064A\u0646","Dresses"],top:["\u0628\u0644\u0648\u0632\u0627\u062A","Tops"],bottom:["\u062A\u0646\u0627\u0646\u064A\u0631 \u0648\u0628\u0646\u0627\u0637\u064A\u0644","Skirts & Pants"],shoes:["\u0623\u062D\u0630\u064A\u0629","Shoes"],bag:["\u0634\u0646\u0637","Bags"],neck:["\u0639\u0642\u0648\u062F","Necklaces"],ears:["\u062D\u0644\u0642","Earrings"],wrist:["\u0623\u0633\u0627\u0648\u0631","Bracelets"],head:["\u062A\u064A\u062C\u0627\u0646","Crowns"],face:["\u0646\u0638\u0627\u0631\u0627\u062A","Glasses"]},ra={gown:["\u0641\u0633\u062A\u0627\u0646 \u0633\u0647\u0631\u0629","Gown"],mermaid:["\u0641\u0633\u062A\u0627\u0646 \u062D\u0648\u0631\u064A\u0629","Mermaid"],mini:["\u0641\u0633\u062A\u0627\u0646 \u0642\u0635\u064A\u0631","Mini dress"],aline:["\u0641\u0633\u062A\u0627\u0646 \u0648\u0627\u0633\u0639","A-line"],ball:["\u0641\u0633\u062A\u0627\u0646 \u0627\u0644\u062D\u0641\u0644\u0629 \u0627\u0644\u0645\u0644\u0643\u064A\u0629","Ball gown"],wrap:["\u0641\u0633\u062A\u0627\u0646 \u0644\u0641","Wrap dress"],tee:["\u062A\u064A\u0634\u064A\u0631\u062A","T-shirt"],blouse:["\u0628\u0644\u0648\u0632\u0629","Blouse"],hoodie:["\u0647\u0648\u062F\u064A","Hoodie"],sweater:["\u0633\u0648\u064A\u062A\u0631","Sweater"],crop:["\u062A\u0648\u0628 \u0642\u0635\u064A\u0631","Crop top"],skirt:["\u062A\u0646\u0648\u0631\u0629","Skirt"],longskirt:["\u062A\u0646\u0648\u0631\u0629 \u0637\u0648\u064A\u0644\u0629","Long skirt"],pleat:["\u062A\u0646\u0648\u0631\u0629 \u0645\u062F\u0631\u0633\u0629","Pleated skirt"],jeans:["\u062C\u064A\u0646\u0632","Jeans"],leggings:["\u0644\u064A\u062C\u0646","Leggings"],shorts:["\u0634\u0648\u0631\u062A","Shorts"],heels:["\u0643\u0639\u0628","Heels"],flats:["\u062D\u0630\u0627\u0621 \u0645\u0633\u0637\u062D","Flats"],boots:["\u0628\u0648\u062A","Boots"],sandals:["\u0635\u0646\u062F\u0644","Sandals"],sneakers:["\u0643\u0648\u062A\u0634\u064A","Sneakers"],crystal:["\u062D\u0630\u0627\u0621 \u0643\u0631\u064A\u0633\u062A\u0627\u0644","Crystal shoes"],clutch:["\u0643\u0644\u062A\u0634","Clutch"],tote:["\u0634\u0646\u0637\u0629 \u0643\u0628\u064A\u0631\u0629","Tote"],backpack:["\u0634\u0646\u0637\u0629 \u0636\u0647\u0631","Backpack"],crossbody:["\u0634\u0646\u0637\u0629 \u0643\u062A\u0641","Crossbody"],pearls:["\u0639\u0642\u062F \u0644\u0624\u0644\u0624","Pearls"],heart:["\u0639\u0642\u062F \u0642\u0644\u0628","Heart necklace"],star:["\u0639\u0642\u062F \u0646\u062C\u0645\u0629","Star necklace"],choker:["\u062A\u0634\u0648\u0643\u0631","Choker"],studs:["\u062D\u0644\u0642 \u0635\u063A\u064A\u0631","Studs"],hoops:["\u062D\u0644\u0642 \u062F\u0627\u0626\u0631\u064A","Hoops"],drops:["\u062D\u0644\u0642 \u0637\u0648\u064A\u0644","Drops"],bracelet:["\u0625\u0633\u0648\u0631\u0629","Bracelet"],watch:["\u0633\u0627\u0639\u0629","Watch"],bangles:["\u0623\u0633\u0627\u0648\u0631","Bangles"],crown:["\u062A\u0627\u062C","Crown"],tiara:["\u062A\u0627\u062C \u0635\u063A\u064A\u0631","Tiara"],bow:["\u0641\u064A\u0648\u0646\u0643\u0629","Bow"],sunhat:["\u0642\u0628\u0639\u0629 \u0635\u064A\u0641\u064A\u0629","Sun hat"],flowers:["\u062A\u0627\u062C \u0648\u0631\u062F","Flower crown"],veil:["\u0637\u0631\u062D\u0629","Veil"],beanie:["\u0637\u0627\u0642\u064A\u0629 \u0634\u062A\u0648\u064A","Beanie"],sunglasses:["\u0646\u0638\u0627\u0631\u0629 \u0634\u0645\u0633","Sunglasses"],heartglasses:["\u0646\u0638\u0627\u0631\u0629 \u0642\u0644\u0628","Heart glasses"]},Hl={rose:["\u0648\u0631\u062F\u064A","Rose"],white:["\u0623\u0628\u064A\u0636","White"],red:["\u0623\u062D\u0645\u0631","Red"],purple:["\u0628\u0646\u0641\u0633\u062C\u064A","Purple"],blue:["\u0623\u0632\u0631\u0642","Blue"],mint:["\u0646\u0639\u0646\u0627\u0639\u064A","Mint"],gold:["\u062F\u0647\u0628\u064A","Gold"],black:["\u0623\u0633\u0648\u062F","Black"],pink:["\u0628\u064A\u0646\u0643","Pink"],sky:["\u0633\u0645\u0627\u0648\u064A","Sky"],orange:["\u0628\u0631\u062A\u0642\u0627\u0644\u064A","Orange"],green:["\u0623\u062E\u0636\u0631","Green"],cream:["\u0643\u0631\u064A\u0645\u064A","Cream"],silver:["\u0641\u0636\u064A","Silver"],denim:["\u062C\u064A\u0646\u0632","Denim"],brown:["\u0628\u0646\u064A","Brown"]},$n=["long","curly","bun","pony","braid","bob","wavy","pigtails"],Wl={long:["\u0634\u0639\u0631 \u0637\u0648\u064A\u0644","Long"],curly:["\u0643\u064A\u0631\u0644\u064A","Curly"],bun:["\u0643\u0639\u0643\u0629","Bun"],pony:["\u0630\u064A\u0644 \u062D\u0635\u0627\u0646","Ponytail"],braid:["\u0636\u0641\u064A\u0631\u0629","Braid"],bob:["\u0643\u0627\u0631\u064A\u0647","Bob"],wavy:["\u0645\u0645\u0648\u0651\u062C","Wavy"],pigtails:["\u0636\u0641\u064A\u0631\u062A\u064A\u0646","Pigtails"]},Ds=["#7a4a2a","#2a1a1a","#f0d060","#e8452a","#ff8ac8","#b86aff","#5ab8ff","#c88a4a","#f4f4f4","#3ae8a8"],Ns=["#ffe0c8","#f0c8a0","#d8a070","#a87048","#7a4a30"];var Xl=["#ff4a7a","#e83a3a","#ff8ab8","#b8386a","#ff7a5a","#8a2a5a","#d84a9a","#ffa8a8"],Yl=["#ff9ab8","#ff7a8a","#ffb88a","#e86a9a","#ffc8d8"],jl=["#b86aff","#5ab8ff","#ff8ab8","#5af0a0","#ffd23a","#2a2a3a","#ff8a3a","#a8e8ff"],Kl=["#ff4a7a","#ffffff","#b86aff","#5ab8ff","#ffd23a","#e8344a","#5ae8b8","#2a2a3a"],Zl=["natural","long","wing","glam"],Ke=[{id:"puppy",ar:"\u062C\u0631\u0648",en:"Puppy",base:"#e8b878",ear:"floppy",cost:0,dia:0},{id:"kitten",ar:"\u0642\u0637\u0629",en:"Kitten",base:"#ffffff",ear:"point",cost:0,dia:0},{id:"rabbit",ar:"\u0623\u0631\u0646\u0628",en:"Rabbit",base:"#f4e8f0",ear:"long",cost:150,dia:0},{id:"panda",ar:"\u0628\u0627\u0646\u062F\u0627",en:"Panda",base:"#f4f4f4",ear:"round",cost:0,dia:5},{id:"pony",ar:"\u062D\u0635\u0627\u0646 \u0635\u063A\u064A\u0631",en:"Pony",base:"#d8a8e8",ear:"point",cost:0,dia:8},{id:"fluffy",ar:"\u0642\u0637\u0629 \u0641\u0644\u0627\u0641\u064A",en:"Fluffy kitten",base:"#ffd8e8",ear:"point",cost:300,dia:0},{id:"babydog",ar:"\u0643\u0644\u0628 \u0635\u063A\u064A\u0631",en:"Baby dog",base:"#c8a878",ear:"floppy",cost:200,dia:0}],ks=["none","bow","hat","scarf","crown","glasses"],as=["#ffa8d0","#a8d8ff","#d8c8ff","#ffe8a8","#a8ffd8","#ffc8a8"],Jl=[["\u{1F356}","bone"],["\u{1F955}","carrot"],["\u{1F41F}","fish"],["\u{1F34E}","apple"]],yn=[{id:"bedroom",ar:"\u063A\u0631\u0641\u0629 \u0627\u0644\u0623\u0645\u064A\u0631\u0629",en:"Princess Bedroom",furn:["\u{1F6CF}\uFE0F","\u{1FA9E}","\u{1F9F8}","\u{1FA91}","\u{1F4A1}","\u{1F5BC}\uFE0F","\u{1FAB4}","\u{1F380}"]},{id:"living",ar:"\u063A\u0631\u0641\u0629 \u0627\u0644\u0645\u0639\u064A\u0634\u0629",en:"Living Room",furn:["\u{1F6CB}\uFE0F","\u{1F4FA}","\u{1FAB4}","\u{1F5BC}\uFE0F","\u{1F4A1}","\u{1F3B9}","\u{1F9F8}","\u{1F4DA}"]},{id:"kitchen",ar:"\u0627\u0644\u0645\u0637\u0628\u062E",en:"Kitchen",furn:["\u{1F373}","\u{1F9CA}","\u{1F370}","\u{1FA91}","\u2615","\u{1F34E}","\u{1F95E}","\u{1F4A1}"]},{id:"bath",ar:"\u0627\u0644\u062D\u0645\u0627\u0645",en:"Bathroom",furn:["\u{1F6C1}","\u{1F6BF}","\u{1FA9E}","\u{1F9F4}","\u{1F9FC}","\u{1FAB4}","\u{1F56F}\uFE0F","\u{1F9F8}"]},{id:"dress",ar:"\u063A\u0631\u0641\u0629 \u0627\u0644\u0645\u0644\u0627\u0628\u0633",en:"Dressing Room",furn:["\u{1F457}","\u{1F460}","\u{1F45C}","\u{1FA9E}","\u{1F484}","\u{1F451}","\u{1F48D}","\u{1F6CD}\uFE0F"]},{id:"garden",ar:"\u0627\u0644\u062D\u062F\u064A\u0642\u0629",en:"Garden",furn:["\u{1F333}","\u{1F337}","\u{1FA91}","\u26F2","\u{1F98B}","\u{1F33B}","\u{1F3E1}","\u{1F3A0}"]}],Un=["#ffd8ec","#d8e8ff","#e8d8ff","#fff0c8","#d8ffe8","#ffe0d0"],Dn=["#e8c898","#c8a878","#e8e8f0","#a8d8a8","#d8b8d8"],os=[{id:"princess",ar:"\u0644\u064A\u0644\u0629 \u0627\u0644\u0623\u0645\u064A\u0631\u0627\u062A",en:"Princess Night",need:["princess","royal","party"],icon:"\u{1F478}"},{id:"beach",ar:"\u0634\u0627\u0637\u0626 \u0627\u0644\u0635\u064A\u0641",en:"Summer Beach",need:["beach","summer"],icon:"\u{1F3D6}\uFE0F"},{id:"wedding",ar:"\u062D\u0641\u0644\u0629 \u0627\u0644\u0632\u0641\u0627\u0641",en:"Wedding Party",need:["wedding","party","royal"],icon:"\u{1F48D}"},{id:"winter",ar:"\u0645\u0648\u0636\u0629 \u0627\u0644\u0634\u062A\u0627\u0621",en:"Winter Fashion",need:["winter"],icon:"\u2744\uFE0F"},{id:"school",ar:"\u0625\u0637\u0644\u0627\u0644\u0629 \u0627\u0644\u0645\u062F\u0631\u0633\u0629",en:"School Style",need:["school","casual"],icon:"\u{1F392}"},{id:"royal",ar:"\u0627\u0644\u062D\u0641\u0644\u0629 \u0627\u0644\u0645\u0644\u0643\u064A\u0629",en:"Royal Ball",need:["royal","princess","party"],icon:"\u{1F451}"},{id:"casual",ar:"\u064A\u0648\u0645 \u0639\u0627\u062F\u064A",en:"Casual Day",need:["casual","summer"],icon:"\u2600\uFE0F"},{id:"fantasy",ar:"\u0645\u0648\u0636\u0629 \u0627\u0644\u062E\u064A\u0627\u0644",en:"Fantasy Fashion",need:["fantasy","princess"],icon:"\u{1F984}"}],ti=[{id:"city",ar:"\u0645\u062F\u064A\u0646\u0629 \u0627\u0644\u0645\u0648\u0636\u0629",en:"Fashion City",icon:"\u{1F3D9}\uFE0F",need:0,levels:[{k:"equip",n:3,ar:"\u0627\u0644\u0628\u0633\u064A \u0663 \u0642\u0637\u0639",en:"Wear 3 items"},{k:"buy",n:1,ar:"\u0627\u0634\u062A\u0631\u064A \u0642\u0637\u0639\u0629",en:"Buy 1 item"},{k:"fav",n:1,ar:"\u0627\u062D\u0641\u0638\u064A \u0625\u0637\u0644\u0627\u0644\u0629",en:"Save a look"},{k:"equip",n:8,ar:"\u0627\u0644\u0628\u0633\u064A \u0668 \u0642\u0637\u0639",en:"Wear 8 items"},{k:"buy",n:3,ar:"\u0627\u0634\u062A\u0631\u064A \u0663 \u0642\u0637\u0639",en:"Buy 3 items"}]},{id:"beauty",ar:"\u0642\u0635\u0631 \u0627\u0644\u062C\u0645\u0627\u0644",en:"Beauty Palace",icon:"\u{1F484}",need:3,levels:[{k:"salon",n:1,ar:"\u062E\u0644\u0651\u0635\u064A \u0646\u0634\u0627\u0637 \u0635\u0627\u0644\u0648\u0646",en:"Finish a salon task"},{k:"salon",n:3,ar:"\u0663 \u0623\u0646\u0634\u0637\u0629 \u0635\u0627\u0644\u0648\u0646",en:"3 salon tasks"},{k:"makeup",n:3,ar:"\u0645\u064A\u0643 \u0622\u0628 \u0663 \u0645\u0631\u0627\u062A",en:"Makeup 3 times"},{k:"salon",n:6,ar:"\u0666 \u0623\u0646\u0634\u0637\u0629",en:"6 salon tasks"},{k:"salon",n:10,ar:"\u0661\u0660 \u0623\u0646\u0634\u0637\u0629",en:"10 salon tasks"}]},{id:"pets",ar:"\u062C\u0646\u0629 \u0627\u0644\u062D\u064A\u0648\u0627\u0646\u0627\u062A",en:"Pet Paradise",icon:"\u{1F436}",need:8,levels:[{k:"petcare",n:2,ar:"\u0627\u0639\u062A\u0646\u064A \u0628\u062D\u064A\u0648\u0627\u0646 \u0662 \u0645\u0631\u0629",en:"Care for a pet 2 times"},{k:"petcare",n:6,ar:"\u0666 \u0645\u0631\u0627\u062A",en:"6 times"},{k:"petunlock",n:1,ar:"\u0627\u0641\u062A\u062D\u064A \u062D\u064A\u0648\u0627\u0646 \u062C\u062F\u064A\u062F",en:"Unlock a new pet"},{k:"petcare",n:12,ar:"\u0661\u0662 \u0645\u0631\u0629",en:"12 times"},{k:"petunlock",n:3,ar:"\u0627\u0641\u062A\u062D\u064A \u0663 \u062D\u064A\u0648\u0627\u0646\u0627\u062A",en:"Unlock 3 pets"}]},{id:"house",ar:"\u0627\u0644\u0628\u064A\u062A \u0627\u0644\u062D\u0644\u0648",en:"Dream House",icon:"\u{1F3E0}",need:14,levels:[{k:"place",n:3,ar:"\u0636\u0639\u064A \u0663 \u0642\u0637\u0639 \u0623\u062B\u0627\u062B",en:"Place 3 furniture"},{k:"place",n:8,ar:"\u0668 \u0642\u0637\u0639",en:"8 pieces"},{k:"room",n:1,ar:"\u0627\u062D\u0641\u0638\u064A \u062A\u0635\u0645\u064A\u0645 \u063A\u0631\u0641\u0629",en:"Save a room"},{k:"place",n:16,ar:"\u0661\u0666 \u0642\u0637\u0639\u0629",en:"16 pieces"},{k:"room",n:4,ar:"\u0627\u062D\u0641\u0638\u064A \u0664 \u063A\u0631\u0641",en:"Save 4 rooms"}]},{id:"runway",ar:"\u0627\u0644\u0645\u0646\u0635\u0629 \u0627\u0644\u0645\u0644\u0643\u064A\u0629",en:"Royal Runway",icon:"\u{1F31F}",need:20,levels:[{k:"runway",n:1,ar:"\u0627\u0634\u062A\u0631\u0643\u064A \u0641\u064A \u0639\u0631\u0636",en:"Join a show"},{k:"runwayStars",n:2,ar:"\u0631\u064A\u062D\u064A \u0646\u062C\u0645\u062A\u064A\u0646 \u0641\u064A \u0639\u0631\u0636",en:"Win 2 stars"},{k:"runway",n:4,ar:"\u0664 \u0639\u0631\u0648\u0636",en:"4 shows"},{k:"runwayStars",n:3,ar:"\u0663 \u0646\u062C\u0648\u0645 \u0641\u064A \u0639\u0631\u0636",en:"3 stars"},{k:"runway",n:8,ar:"\u0668 \u0639\u0631\u0648\u0636",en:"8 shows"}]},{id:"island",ar:"\u062C\u0632\u064A\u0631\u0629 \u0627\u0644\u0645\u0648\u0636\u0629 \u0627\u0644\u0633\u062D\u0631\u064A\u0629",en:"Magical Island",icon:"\u{1F3DD}\uFE0F",need:28,levels:[{k:"daily",n:3,ar:"\u062E\u0644\u0651\u0635\u064A \u0663 \u0645\u0647\u0627\u0645 \u064A\u0648\u0645\u064A\u0629",en:"3 daily tasks"},{k:"runwayStars",n:3,ar:"\u0663 \u0646\u062C\u0648\u0645 \u062A\u0627\u0646\u064A",en:"3 stars again"},{k:"achieve",n:3,ar:"\u0663 \u0625\u0646\u062C\u0627\u0632\u0627\u062A",en:"3 achievements"},{k:"coins",n:800,ar:"\u0627\u062C\u0645\u0639\u064A \u0668\u0660\u0660 \u0639\u0645\u0644\u0629",en:"Earn 800 coins"},{k:"achieve",n:6,ar:"\u0666 \u0625\u0646\u062C\u0627\u0632\u0627\u062A",en:"6 achievements"}]}],_i=[{id:"a1",k:"equip",n:10,ar:"\u0639\u0627\u0634\u0642\u0629 \u0627\u0644\u0645\u0648\u0636\u0629",en:"Fashion lover",rw:{coins:50}},{id:"a2",k:"buy",n:5,ar:"\u0645\u062A\u0633\u0648\u0651\u0642\u0629",en:"Shopper",rw:{coins:80}},{id:"a3",k:"salon",n:5,ar:"\u062E\u0628\u064A\u0631\u0629 \u062C\u0645\u0627\u0644",en:"Beauty expert",rw:{coins:80}},{id:"a4",k:"petcare",n:10,ar:"\u0635\u062F\u064A\u0642\u0629 \u0627\u0644\u062D\u064A\u0648\u0627\u0646\u0627\u062A",en:"Pet friend",rw:{dia:2}},{id:"a5",k:"place",n:10,ar:"\u0645\u0635\u0645\u0651\u0645\u0629 \u062F\u064A\u0643\u0648\u0631",en:"Decorator",rw:{coins:80}},{id:"a6",k:"runway",n:3,ar:"\u0639\u0627\u0631\u0636\u0629",en:"Model",rw:{dia:2}},{id:"a7",k:"runwayStars",n:3,ar:"\u0645\u0644\u0643\u0629 \u0627\u0644\u0645\u0646\u0635\u0629",en:"Runway queen",rw:{dia:3}},{id:"a8",k:"fav",n:3,ar:"\u0645\u062C\u0645\u0648\u0639\u0629 \u0625\u0637\u0644\u0627\u0644\u0627\u062A",en:"Look collection",rw:{coins:60}},{id:"a9",k:"daily",n:3,ar:"\u0645\u0646\u0638\u0651\u0645\u0629",en:"Organised",rw:{dia:2}},{id:"a10",k:"coins",n:1e3,ar:"\u063A\u0646\u064A\u0629",en:"Rich",rw:{dia:4}}],Nn=[{k:"equip",n:3,ar:"\u0627\u0644\u0628\u0633\u064A \u0663 \u0642\u0637\u0639",en:"Wear 3 items",rw:{coins:40}},{k:"salon",n:1,ar:"\u0646\u0634\u0627\u0637 \u0635\u0627\u0644\u0648\u0646",en:"A salon task",rw:{coins:40}},{k:"petcare",n:2,ar:"\u0627\u0639\u062A\u0646\u064A \u0628\u062D\u064A\u0648\u0627\u0646\u0643",en:"Care for a pet",rw:{coins:40}},{k:"place",n:2,ar:"\u062F\u064A\u0643\u0648\u0631 \u063A\u0631\u0641\u0629",en:"Decorate",rw:{coins:40}},{k:"runway",n:1,ar:"\u0639\u0631\u0636 \u0623\u0632\u064A\u0627\u0621",en:"A runway show",rw:{dia:1}}];var Ql=["equip","buy","fav","salon","makeup","petcare","petunlock","place","room","runway","runwayStars","daily","achieve","coins"],Pu=["bag","neck","ears","wrist","head","face"],ec=12,$l=3,Pe={cols:8,rows:5},Fs=[null,"#ff6aa8","#a86aff","#4a8aff","#5ae8b8","#ffd23a","#ff8a3a"],Lu=250,Uu=5,ls=new Map(ln.map(n=>[n.id,n]));var Ze=(n,t,e)=>n<t?t:n>e?e:n,Oe=(n,t,e=0,i=1e9)=>typeof n=="number"&&Number.isFinite(n)?Ze(Math.floor(n),e,i):t,aa=(n,t,e)=>t.includes(n)?n:e;function oa(){return{skin:Ns[0],hairStyle:"long",hairColor:Ds[0],eye:"#4a2a1a",lips:null,blush:null,shadow:null,lash:"natural",nails:null,outfit:{dress:"dress_gown_rose",shoes:"shoes_heels_white"}}}function Bs(n){let t=oa();if(!n||typeof n!="object")return t;let e=(a,o)=>typeof a=="string"&&/^#[0-9a-fA-F]{6}$/.test(a)?a:o,i={skin:e(n.skin,t.skin),hairStyle:aa(n.hairStyle,$n,t.hairStyle),hairColor:e(n.hairColor,t.hairColor),eye:e(n.eye,t.eye),lips:e(n.lips,null),blush:e(n.blush,null),shadow:e(n.shadow,null),lash:aa(n.lash,["natural","long","wing","glam"],"natural"),nails:e(n.nails,null),outfit:{}},s=n.outfit&&typeof n.outfit=="object"?n.outfit:t.outfit;for(let a of An){let o=ls.get(s[a]);o&&o.slot===a&&(i.outfit[a]=o.id)}return i.outfit.dress&&(delete i.outfit.top,delete i.outfit.bottom),i}function Du(){return{hunger:80,clean:80,fur:80,fun:80,outfit:"none",bed:0}}function Nu(){return{wall:0,floor:0,items:[],saved:!1,dirty:!1}}function nc(n){let t=n&&typeof n=="object"?n:{},e={v:1,coins:Oe(t.coins,Lu),dia:Oe(t.dia,Uu),stars:Oe(t.stars,0),music:typeof t.music=="number"?Ze(t.music,0,1):.7,sfx:typeof t.sfx=="number"?Ze(t.sfx,0,1):.8,muted:!!t.muted,lang:t.lang==="en"||t.lang==="ar"?t.lang:null,own:{},look:Bs(t.look),favs:[],events:{},levels:{},runway:{},ach:{},pets:{},activePet:"puppy",petsT:Oe(t.petsT,0,0,1e15),rooms:{},room:"bedroom",daily:{day:"",base:{},pick:[],claimed:{},chest:!1},tutorial:!!t.tutorial};if(t.own&&typeof t.own=="object")for(let s of Object.keys(t.own))t.own[s]&&Le(...s.split(/:(.*)/s).slice(0,2))&&(e.own[s]=1);for(let s of Ql)e.events[s]=Oe(t.events&&t.events[s],0);for(let s of ti)e.levels[s.id]=Oe(t.levels&&t.levels[s.id],0,0,s.levels.length);if(t.runway&&typeof t.runway=="object")for(let s of os)e.runway[s.id]=Oe(t.runway[s.id],0,0,3);if(t.ach&&typeof t.ach=="object")for(let s of _i)t.ach[s.id]&&(e.ach[s.id]=1);if(Array.isArray(t.favs))for(let s of t.favs.slice(0,ec))e.favs.push(Bs(s));for(let s of Ke){let a=t.pets&&t.pets[s.id],o=Du();if(a&&typeof a=="object"){for(let r of["hunger","clean","fur","fun"])o[r]=Oe(a[r],o[r],0,100);o.outfit=aa(a.outfit,ks,"none"),o.bed=Oe(a.bed,0,0,as.length-1)}e.pets[s.id]=o}Ke.some(s=>s.id===t.activePet)&&(e.activePet=t.activePet);for(let s of yn){let a=t.rooms&&t.rooms[s.id],o=Nu();if(a&&typeof a=="object"&&(o.wall=Oe(a.wall,0,0,Un.length-1),o.floor=Oe(a.floor,0,0,Dn.length-1),o.saved=!!a.saved,Array.isArray(a.items)))for(let r of a.items.slice(0,Pe.cols*Pe.rows)){if(!r||typeof r.e!="string"||r.e.length>8||!s.furn.includes(r.e))continue;let l=r.x,c=r.y;!da(l,c)||o.items.some(h=>h.x===l&&h.y===c)||o.items.push({x:l,y:c,e:r.e,c:Fs.includes(r.c)?r.c:null,f:!!r.f})}e.rooms[s.id]=o}yn.some(s=>s.id===t.room)&&(e.room=t.room);let i=t.daily;if(i&&typeof i=="object"){e.daily.day=typeof i.day=="string"?i.day.slice(0,10):"";for(let s of Ql)e.daily.base[s]=Oe(i.base&&i.base[s],0);if(e.daily.pick=Array.isArray(i.pick)?i.pick.filter(s=>Number.isInteger(s)&&s>=0&&s<Nn.length).slice(0,3):[],i.claimed&&typeof i.claimed=="object")for(let s of Object.keys(i.claimed))i.claimed[s]&&(e.daily.claimed[s]=1);e.daily.chest=!!i.chest}return e}function Le(n,t){return ku(n,t)?{coins:0,dia:0}:null}function ku(n,t){if(n==="item"){let e=ls.get(t);return e?{coins:e.price,dia:e.diamonds}:null}if(n==="hair"){let e=$n.indexOf(t);return e<0?null:{coins:e<$l?0:60+(e-$l)*20,dia:0}}if(n==="pet"){let e=Ke.find(i=>i.id===t);return e?{coins:e.cost,dia:e.dia}:null}if(n==="deco"){let[e,i,s]=String(t).split(":");if(e==="w"){let a=Number(i);return Number.isInteger(a)&&a>=0&&a<Un.length?{coins:a<2?0:40+(a-2)*15,dia:0}:null}if(e==="f"){let a=Number(i);return Number.isInteger(a)&&a>=0&&a<Dn.length?{coins:a<2?0:40+(a-2)*15,dia:0}:null}if(e==="m"){let a=yn.find(r=>r.id===i),o=Number(s);return a&&Number.isInteger(o)&&o>=0&&o<a.furn.length?{coins:o<5?0:30+(o-5)*10,dia:0}:null}}return null}function me(n,t,e){let i=Le(t,e);return!!i&&(i.coins===0&&i.dia===0||!!n.own[`${t}:${e}`])}var Fu=(n,t)=>!!t&&n.coins>=t.coins&&n.dia>=t.dia;function Bu(n,t){return Fu(n,t)?(n.coins-=t.coins,n.dia-=t.dia,!0):!1}function kn(n,t){let e=Math.max(0,Math.floor(t.coins||0)),i=Math.max(0,Math.floor(t.dia||0)),s=Math.max(0,Math.floor(t.stars||0));n.coins=Ze(n.coins+e,0,99999999),n.dia=Ze(n.dia+i,0,999999),n.stars=Ze(n.stars+s,0,99999),n.events.coins+=e}function cn(n,t,e=1){return t in n.events?(t==="runwayStars"?n.events[t]=Math.max(n.events[t],e):n.events[t]+=e,n.events[t]):0}function ic(n,t,e){let i=Le(t,e);return i?me(n,t,e)?{ok:!1,reason:"owned"}:Bu(n,i)?(n.own[`${t}:${e}`]=1,t==="pet"?cn(n,"petunlock"):cn(n,"buy"),{ok:!0}):{ok:!1,reason:"poor"}:{ok:!1,reason:"unknown"}}function sc(n,t){let e=ls.get(t);return e?n.outfit[e.slot]===t?(delete n.outfit[e.slot],"off"):(n.outfit[e.slot]=t,e.slot==="dress"&&(delete n.outfit.top,delete n.outfit.bottom),(e.slot==="top"||e.slot==="bottom")&&delete n.outfit.dress,"on"):null}function rc(n,t){return n.favs.length>=ec?!1:(n.favs.push(Bs(JSON.parse(JSON.stringify(t)))),cn(n,"fav"),!0)}function ac(n,t){let e=n.favs[t];if(!e)return!1;let i=Bs(JSON.parse(JSON.stringify(e)));for(let s of Object.keys(i.outfit))me(n,"item",i.outfit[s])||delete i.outfit[s];return me(n,"hair",i.hairStyle)||(i.hairStyle=n.look.hairStyle),n.look=i,!0}function oc(n,t){return t>=0&&t<n.favs.length?(n.favs.splice(t,1),!0):!1}function zs(n,t){let e=n.outfit||{},i={};for(let f of An)e[f]&&ls.get(e[f])&&(i[f]=ls.get(e[f]));let s=new Set(t.need),a=f=>f.tags.some(b=>s.has(b)),o=0;i.dress||i.top&&i.bottom?o+=20:(i.top||i.bottom)&&(o+=8),i.shoes&&(o+=10);let r=["dress","top","bottom","shoes"].filter(f=>i[f]),l=0,c=0;for(let f of r)l+=2,a(i[f])&&(c+=2);let h=Pu.filter(f=>i[f]);for(let f of h)l+=1,a(i[f])&&(c+=1);let u=l?Math.round(50*c/l):0,p=0;for(let f of h)p+=a(i[f])?2.5:1;p=Math.min(10,p);let d=(n.lips?3:0)+(n.blush?2:0)+(n.shadow?3:0)+(n.lash&&n.lash!=="natural"?2:0),m=Ze(Math.round(o+u+p+d),0,100),x=m>=72?3:m>=45?2:1,g=Object.values(i).filter(a).length;return{total:m,stars:x,parts:{basics:o,style:u,acc:p,makeup:d},matched:g,count:Object.keys(i).length}}function Ou(n,t,e){let i=n.runway[t]||0,s=Math.max(0,e-i);return{coins:20+e*25,dia:e===3?1:0,stars:s}}function lc(n,t,e){let i=Ou(n,t,e);return kn(n,i),n.runway[t]=Math.max(n.runway[t]||0,e),cn(n,"runway"),cn(n,"runwayStars",e),i}function Gs(n,t){let e=n.stars>=t.need,i=n.levels[t.id]||0,s=i>=t.levels.length,a=s?null:t.levels[i],o=a?n.events[a.k]:0;return{unlocked:e,idx:i,done:s,cur:a,have:a?Math.min(o,a.n):0,ready:!!a&&o>=a.n,last:i===t.levels.length-1}}function la(n,t){let e=ti.indexOf(n),i=t===n.levels.length-1;return{level:{coins:30+t*20,stars:1+(i?1:0)},chest:i?{coins:150+e*50,dia:2}:null}}function cc(n,t){let e=ti.find(a=>a.id===t);if(!e)return{ok:!1};let i=Gs(n,e);if(!i.unlocked||i.done||!i.ready)return{ok:!1};let s=la(e,i.idx);return kn(n,s.level),s.chest&&kn(n,s.chest),n.levels[e.id]=i.idx+1,{ok:!0,level:s.level,chest:s.chest}}function zu(n=new Date){let t=e=>String(e).padStart(2,"0");return`${n.getFullYear()}-${t(n.getMonth()+1)}-${t(n.getDate())}`}function Gu(n){let[t,e,i]=n.split("-").map(Number);return Math.floor(Date.UTC(t,e-1,i)/864e5)}function Hs(n,t=zu()){if(n.daily.day===t&&n.daily.pick.length)return!1;let e=Gu(t);return n.daily={day:t,base:{...n.events},pick:[0,1,2].map(i=>(e+i*2)%Nn.length),claimed:{},chest:!1},!0}var ca=(n,t)=>{let e=Nn[t];return Math.max(0,n.events[e.k]-(n.daily.base[e.k]||0))},Ws=(n,t)=>ca(n,t)>=Nn[t].n&&!n.daily.claimed[t];function hc(n,t){if(!n.daily.pick.includes(t)||!Ws(n,t))return null;let e=Nn[t];return n.daily.claimed[t]=1,kn(n,e.rw),cn(n,"daily"),e.rw}var Xs=n=>Object.keys(n.daily.claimed).length,Os={coins:60,dia:1};function uc(n){return n.daily.chest||Xs(n)<n.daily.pick.length?null:(n.daily.chest=!0,kn(n,Os),Os)}var Ys=(n,t)=>!n.ach[t.id]&&n.events[t.k]>=t.n;function dc(n,t){let e=_i.find(i=>i.id===t);return!e||!Ys(n,e)?null:(n.ach[e.id]=1,kn(n,e.rw),cn(n,"achieve"),e.rw)}function cs(n){let t=0;for(let e of n.daily.pick)Ws(n,e)&&t++;!n.daily.chest&&n.daily.pick.length&&Xs(n)>=n.daily.pick.length&&t++;for(let e of _i)Ys(n,e)&&t++;return t}function hs(n){return ti.filter(t=>{let e=Gs(n,t);return e.unlocked&&e.ready}).length}var tc={hunger:1/40,clean:1/70,fur:1/90,fun:1/60},Hu=8;function ha(n,t){for(let e of Object.keys(tc))n[e]=Ze(n[e]-t*tc[e],Hu,100)}function fc(n){return Math.min(n.hunger,n.clean,n.fur,n.fun)<25?"sad":(n.hunger+n.clean+n.fur+n.fun)/4>70?"happy":"ok"}function pc(n,t=30){return n.hunger>=95?!1:(n.hunger=Ze(n.hunger+t,0,100),!0)}function ua(n,t,e){n[t]=Ze(n[t]+e,0,100)}function gc(n,t){if(n.petsT){let e=Ze((t-n.petsT)/1e3,0,1200);for(let i of Object.keys(n.pets))ha(n.pets[i],e)}n.petsT=t}var da=(n,t)=>Number.isInteger(n)&&Number.isInteger(t)&&n>=0&&t>=0&&n<Pe.cols&&t<Pe.rows,js=(n,t,e)=>n.items.findIndex(i=>i.x===t&&i.y===e);function mc(n,t,e,i){return!da(t,e)||js(n,t,e)>=0?!1:(n.items.push({x:t,y:e,e:i,c:null,f:!1}),n.dirty=!0,!0)}function Ac(n,t,e,i){return!n.items[t]||!da(e,i)||js(n,e,i)>=0?!1:(n.items[t].x=e,n.items[t].y=i,n.dirty=!0,!0)}function yc(n,t){return n.items[t]?(n.items[t].f=!n.items[t].f,n.dirty=!0,!0):!1}function xc(n,t){if(!n.items[t])return!1;let e=Fs.indexOf(n.items[t].c);return n.items[t].c=Fs[(e+1)%Fs.length],n.dirty=!0,!0}function vc(n,t){return n.items[t]?(n.items.splice(t,1),n.dirty=!0,!0):!1}function Cc(n,t){let e=n.rooms[t];return!e||!e.dirty&&e.saved?!1:(e.saved=!0,e.dirty=!1,cn(n,"room"),!0)}function Ic(n,t,e={}){let i=n.prototype.play,s=n.prototype.unlock;function a(o){if(!(o._smp||!o.ctx)){o._smp={};for(let[r,l]of Object.entries(t))try{let c=atob(l.split(",")[1]),h=new Uint8Array(c.length);for(let p=0;p<c.length;p++)h[p]=c.charCodeAt(p);let u=o.ctx.decodeAudioData(h.buffer,p=>{o._smp[r]=p},()=>{});u&&u.catch&&u.catch(()=>{})}catch{}}}s&&(n.prototype.unlock=function(...o){let r=s.apply(this,o);return a(this),r}),n.prototype.play=function(o,r){let l=this.ctx;if(l&&l.state==="running"&&!this.muted&&this.on!==!1){a(this);let c=this._smp&&this._smp[o];if(c){let h=l.createBufferSource(),u=l.createGain();h.buffer=c,u.gain.value=e[o]||.8,h.connect(u),u.connect(this.sfx||this.master||l.destination),h.start(l.currentTime+.005);return}}return i.call(this,o,r)}}function _c(n,{gain:t=.5,file:e="music.mp3"}={}){let i=n.prototype.unlock,s=n.prototype.setTune;function a(o){if(o._song||!o.ctx)return;o._song="loading";let r;try{r=new URL(e,document.baseURI).href}catch{return}let l=o.ctx;fetch(r).then(c=>c.ok?c.arrayBuffer():Promise.reject()).then(c=>l.decodeAudioData(c)).then(c=>{if(o.ctx!==l)return;let h=l.createBufferSource(),u=l.createGain();h.buffer=c,h.loop=!0,u.gain.value=t,h.connect(u),u.connect(o.master||l.destination),h.start(),o._song=h,o.music&&o.music.gain&&(o.music.gain.value=0),s&&s.call(o,null)}).catch(()=>{o._song=null})}n.prototype.unlock=function(...o){let r=i?i.apply(this,o):void 0;return a(this),r},s&&(n.prototype.setTune=function(o){if(!this._song)return s.call(this,o)})}var bc={sparkle:"data:audio/mpeg;base64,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",applause:"data:audio/mpeg;base64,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Z0JiGPcdsr20VU46HXU3EwgAgAAVor/VBUdQiF5ZOCYUeyfEoekbcJFE4ZpTEdk6g8lc28pP4mtRuK4DlTuMbmoZszhqGVbBWpAq6imVi4LzN/a9I6DAq1ZG1WL9Nd961ELv/7zzWw7uk7uSv/rWLWv9RuUQ/u0OMkgABgrGd5o7DRrHl+UVsJyuPl6QxHolEsYQDwfwp2D8qpovx95iB/8Z3F8S5xRCg2JBgbADhGLD2BZqRhckSZEoxxn/+zjE6QGMwQFVwyRvAaWq6rCTDlAONAwjbkXAVtirSOz3Xf/uXUkkAGdM5zBqVAFICM8WwsnT0qDJKOh/K5qVxMicp5RSPFLRDYqeZ22ilTrYcTY9a4j9WvadmZfSzdY2yImddac38Q9ZbfJhbkbb+m+9SxE8YeHsij0hQseWdAMNrag6nOskSNR6+sSjUgBJAAAqAxFGI6Gnkryz/rmmqa48dkmAtQwHy4ghS0ucxsQSSuMTEpDsIx9BfT3q5aoclVdKupVUAjwzoeezbMZ0TG+kzHVyFAT/+zjE4oAKpGVZ4YhiAZ6YaTCWDeEULHSSGvhq4wYA3Erq1ho5cDWYIzgFF693cAKroP/YQgiS0iaTQuQoaIkWhyesYCZYBB0FcSgIOgsJSwdK4ND3BoGnqiUNA08koOlXhpUGSwdEruJRoKqPf+tQdK/2IX5ZbvrqTEFNRTMuMTAwqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqSW0kyiQkQhGhsYGg+cLoEbDeZVw3/+zjE5YAK4HVJgzBtQZ+ZJxTHmhiMoyWTSnDUKIhIREIRobKI0C84Tzf/0VDBQwMEDIcjOxlRUVUX/+qIqKi////9F+yKi7syhgYIFUcjVrUMmChgYIEDBOhqyqGtNUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjE54AMVM0vJLBpwSaHpeSQjYhVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjEzYPLzW68RIh5CAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=",flash:"data:audio/mpeg;base64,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/eICI4fxV3za/Og8yx76Pn1bQAAECACGKpZOVTIdFuKWdDNh/tGnc+2tcf00GLjFHM4iwVg089KZRpczTjQo6dm+aX6lkQ84VOtQn0a12Hefr6rLKc51jwXCEJYtkJ925Di3H6dOs73jP+OqNqed4801p9Vq1iVzFBesLc+ffHx/r//9sQyI/V6runHCP/SDXNt1rX/wq5//+zjEw4PJpNUOJ5imwTCaocD0lOD//+f///3kRnfzwIlIcfcS//9YPyTVVUoGAiYCY8v//+39S//QxnlK8pejoY0pUDARUMY0oCAuUKJLMGFMhjGdQoC2CmwhgUFdBegrsjshvgvgpuR2QV4L0Fdx+R36/////4tMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjE2AAM7PUOFPMACmowI8se8ABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjEuIPJvNjoHDEACAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=",reward:"data:audio/mpeg;base64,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",equip:"data:audio/mpeg;base64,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",buy:"data:audio/mpeg;base64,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JgMAhQVI5suEXmOa3hFaByDUf+93z/hlPnOKnd90v6q1Dq2Zlubbp///OOy3/+lZx5wUACZBYlr///////9rqaSkhGXm03/+u1kZQDBCUy5Wt7iz7HyheGtCp4EF7VrcMbtD3en+HcEIyqIVRBYCEdQNFMxoopAonK2Fazo5yOrBjhRRyvmb//UIsQRzE///3UKb3///s6+ujaur//3rSY8gQDCX0ff7bWRpgYq0WEokSQ/hQ+xpkoOis0j/+zjEDAALpY1jpIz1GVGxa/TBniPJVvttNppZnYwUGu7taKUiXVHWDrwWbl/l8YtKYaTh0QRdgRf//2Vmq7P///NWBAif1/3M849UPbnNqZoif/RKzXLgXVPLbtr9ta2iABQTj8rw5yuq8Omvw3nIU7TtUBB6sDCIODtQSCCqXTU5Sr9BmIWk6at6NReo4yGnnsff2//ozmH0Qv///oICDP////////20EYFwFXDFV3Z3eId99LGAH6JDfORtbnCdlWHzJAiPI0FcsZglRRigUvb4Rc0BlSn/+zjEFIAK2Y1r54zv0UgxrLTzKPsJJ9by3Wf985/nmIEC8IhWXZ0Lf/9EPLGypB//bS+Y7iAQl8z////////0UqXa7bff7fWRoAEhMwUSWgOaielOD1MmpJAumm358tk7MkURlQ3e9kZSW7XubNPZUL686962PNOSxxM1TGf//OkuQr///0gqLrb////////skjInmVJbbtd7W2gB1FyscEItOas4Tap5WGyzPJ6VNTyQTQpIl6TXj/I5rGdo1f2aH/zL85SHYz1Sn9MRP//7Szxk3/+3WzD/+zjEIYAKtZFZpI1W0WQxq7T0KXs6BWNrR////////U5JzjEYDYqzl2+23+0lQAmrO3W3Ro1YoFVoEMyT1GlyFqcMEINCjWHTb46MfdzzYpeNdo0edPZ6V1Q0sx7nzHbPJlsv/nmMMJQKFpvX//Y0SQgP3///////+lXoPR6ULSJOSW26WyNggQLYSu17yqnBc680L3Gyvh/9HkhNSLaa8DqEDAmwLEG50E+ot2cE+Q6Z5RseLPUMcDM4rJeP4QBLv/7TUY0scMjK///6Bz//+rf////nNmn/+zjEK4ALyZFPpg1TUWSxq3TDKmLoXBaAqiKJXbttt9/tY4BPryxncET0K9F8nHSnplcc1koOYB53OfaDRVsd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"};var Wu="data:audio/wav;base64,UklGRmQfAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YUAfAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==",we=null,fa=!1;function Mc(){try{navigator.audioSession&&navigator.audioSession.type!=="playback"&&(navigator.audioSession.type="playback")}catch{}}function Sc(){Mc(),fa=!0;try{if(we||(we=document.createElement("audio"),we.src=Wu,we.loop=!0,we.preload="auto",we.setAttribute("playsinline",""),we.setAttribute("webkit-playsinline",""),we.setAttribute("x-webkit-airplay","deny"),we.volume=.01,we.addEventListener("pause",()=>{fa&&!document.hidden&&setTimeout(()=>fa&&we.paused&&we.play().catch(()=>{}),300)})),we.paused){let n=we.play();n&&n.catch&&n.catch(()=>{})}}catch{}}function wc(n,t){Mc();try{n.addEventListener("statechange",()=>{n.state==="interrupted"&&!t()&&!document.hidden&&n.resume().catch(()=>{})})}catch{}}var ni=n=>440*Math.pow(2,(n-69)/12),Ks=class{constructor(){this.ctx=null,this.muted=!1,this.tune=null,this.bed=null}unlock(){if(Sc(),!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;wc(e,()=>!1),this.master=e.createGain(),this.master.gain.value=this.muted?0:.9;let i=e.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=6,this.master.connect(i).connect(e.destination);let s=Math.floor(e.sampleRate*1.7),a=e.createBuffer(2,s,e.sampleRate);for(let c=0;c<2;c++){let h=a.getChannelData(c);for(let u=0;u<s;u++)h[u]=(Math.random()*2-1)*Math.pow(1-u/s,2.6)}let o=e.createConvolver();o.buffer=a,this.rev=e.createGain(),this.rev.gain.value=.22,this.rev.connect(o).connect(this.master),this.music=e.createGain(),this.music.gain.value=.35,this.music.connect(this.master),this.music.connect(this.rev),this.sfx=e.createGain(),this.sfx.gain.value=.85,this.sfx.connect(this.master),this.sfx.connect(this.rev);let r=e.createBuffer(1,e.sampleRate*2,e.sampleRate),l=r.getChannelData(0);for(let c=0;c<l.length;c++)l[c]=Math.random()*2-1;this.noiseBuf=r,this.nextBeat=0,this._timer=setInterval(()=>this._schedule(),40),this.bedName&&this.setBed(this.bedName)}if(this.ctx.state!=="running"){try{let t=this.ctx.createBufferSource();t.buffer=this.ctx.createBuffer(1,1,this.ctx.sampleRate),t.connect(this.ctx.destination),t.start(0)}catch{}try{let t=new Audio("data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQQAAACAgICA");t.volume=.01,t.play().catch(()=>{})}catch{}this.ctx.resume()}}get on(){return!!this.ctx&&this.ctx.state==="running"}setMuted(t){this.muted=t,this.master&&this.master.gain.setTargetAtTime(t?0:.9,this.ctx.currentTime,.05)}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend()}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}dispose(){if(clearInterval(this._timer),this.setBed(null),this.ctx)try{this.ctx.close()}catch{}this.ctx=null}tone(t,e,i,s,a,o=this.sfx,r=.005){let l=this.ctx;if(!l)return;let c=l.createGain();c.gain.setValueAtTime(1e-4,i),c.gain.exponentialRampToValueAtTime(a,i+r),c.gain.exponentialRampToValueAtTime(1e-4,i+s);let h=c;if(t==="sawtooth"||t==="square"){let p=l.createBiquadFilter();p.type="lowpass",p.frequency.value=Math.min(9e3,e*6+800),p.Q.value=.7,c.connect(p),h=p}h.connect(o);let u=t==="sine"?[0]:[-6,6];for(let p of u){let d=l.createOscillator();d.type=t,d.frequency.value=e,d.detune.value=p,d.connect(c),d.start(i),d.stop(i+s+.05)}}noise(t,e,i,s="lowpass",a=1e3,o=1,r=this.sfx,l){let c=this.ctx;if(!c)return;let h=c.createBufferSource();h.buffer=this.noiseBuf;let u=c.createBiquadFilter();u.type=s,u.frequency.setValueAtTime(a,t),l&&u.frequency.exponentialRampToValueAtTime(l,t+e),u.Q.value=o;let p=c.createGain();p.gain.setValueAtTime(1e-4,t),p.gain.exponentialRampToValueAtTime(i,t+Math.min(.03,e/3)),p.gain.exponentialRampToValueAtTime(1e-4,t+e),h.connect(u).connect(p).connect(r),h.start(t,Math.random()),h.stop(t+e+.05)}slide(t,e,i,s,a,o,r=this.sfx){let l=this.ctx;if(!l)return;let c=l.createOscillator();c.type=t,c.frequency.setValueAtTime(e,s),c.frequency.exponentialRampToValueAtTime(i,s+a);let h=l.createGain();h.gain.setValueAtTime(1e-4,s),h.gain.exponentialRampToValueAtTime(o,s+.02),h.gain.exponentialRampToValueAtTime(1e-4,s+a),c.connect(h).connect(r),c.start(s),c.stop(s+a+.05)}setBed(t){this.bedName=t;let e=this.ctx;if(!e)return;if(this.bed){let l=this.bed;l.g.gain.setTargetAtTime(1e-4,e.currentTime,.2),setTimeout(()=>{try{l.s.stop(),l.lfo.stop()}catch{}},900),this.bed=null}if(!t)return;let i=e.createBufferSource();i.buffer=this.noiseBuf,i.loop=!0;let s=e.createBiquadFilter();s.type=t==="wind"?"bandpass":"lowpass",s.frequency.value=t==="wind"?420:520,s.Q.value=t==="wind"?1.4:.6;let a=e.createGain();a.gain.value=1e-4;let o=e.createOscillator();o.frequency.value=t==="wind"?.12:.17;let r=e.createGain();r.gain.value=t==="wind"?.03:.045,o.connect(r).connect(a.gain),i.connect(s).connect(a).connect(this.sfx),i.start(),o.start(),a.gain.setTargetAtTime(t==="wind"?.06:.07,e.currentTime,.5),this.bed={s:i,g:a,lfo:o,f:s}}setTune(t){this.tune=t,this.nextBeat=0,this.loopStart=null}_schedule(){let t=this.ctx;if(!t||t.state!=="running"||!this.tune||this.muted)return;let e=this.tune,i=60/e.tempo;this.loopStart==null&&(this.loopStart=t.currentTime+.1);let s=t.currentTime+.25;for(;this.loopStart+this.nextBeat*i<s;){let a=this.nextBeat%e.beats,o=this.loopStart+this.nextBeat*i;if(o<t.currentTime-.5){this.loopStart=t.currentTime+.1,this.nextBeat=0;break}for(let[r,l,c]of e.notes)Math.abs(r-a)<1e-6&&this.tone(e.wave||"triangle",ni(l),o,c*i*1.4,e.vol||.12,this.music,.01);e.groove!==!1&&!e.noGroove&&this._groove(e,a,o,i),this.nextBeat+=.5}}_groove(t,e,i,s){let a=Math.min(.2,(t.vol||.1)*1.3),o=c=>Math.abs(e-c)<1e-6,r=Math.abs(e-Math.round(e))<1e-6,l=e%4;r&&(l===0||l===2&&t.tempo>=100)&&(this.slide("sine",150,42,i,.17,a*1.9,this.music),this.noise(i,.02,a*.5,"lowpass",900,1,this.music)),r&&(l===1||l===3)&&t.tempo>=100&&this.noise(i,.12,a*.9,"bandpass",1800,.8,this.music),r||this.noise(i,.04,a*.45,"highpass",7e3,1,this.music),(o(0)||r&&l===0&&e%8===0)&&this.tone("sine",55,i,s*1.6,a*1.1,this.music,.02)}};var Xu={menu:{tempo:116,beats:16,wave:"triangle",vol:.1,notes:[[0,76,1],[1,79,1],[2,84,1],[3,79,1],[4,77,1],[5,81,1],[6,84,1],[7,81,1],[8,79,1],[9,83,1],[10,86,1],[11,83,1],[12,84,2],[14,79,1],[15,76,1],[0,48,2],[4,53,2],[8,55,2],[12,48,2],[2,60,.5],[6,65,.5],[10,67,.5],[14,60,.5]]},calm:{tempo:84,beats:16,wave:"sine",vol:.12,notes:[[0,72,2],[2,76,2],[4,79,2],[6,76,2],[8,74,2],[10,77,2],[12,81,2],[14,77,2],[0,48,4],[4,53,4],[8,55,4],[12,52,4]]},show:{tempo:128,beats:16,wave:"square",vol:.05,notes:[[0,72,.5],[1,72,.5],[2,76,1],[3,79,1],[4,77,.5],[5,77,.5],[6,81,1],[7,84,1],[8,79,.5],[9,79,.5],[10,83,1],[11,86,1],[12,84,2],[14,79,1],[15,76,1],[0,48,1],[2,48,1],[4,53,1],[6,53,1],[8,55,1],[10,55,1],[12,48,1],[14,55,1]]}},bi=class extends Ks{constructor(){super(),this.mv=.7,this.sv=.8,this.mode=null}unlock(){super.unlock(),this.applyVol()}setVol(t,e){this.mv=t,this.sv=e,this.applyVol()}applyVol(){if(!this.ctx)return;let t=this.ctx.currentTime;this.music.gain.setTargetAtTime(this.mv*.55,t,.04),this.sfx.gain.setTargetAtTime(this.sv,t,.04)}setMode(t){this.mode!==t&&(this.mode=t,this.setTune(t?Xu[t]:null))}play(t){typeof window!="undefined"&&window.__cheerSfx&&window.__cheerSfx(t);let e=this.ctx;if(!e||e.state!=="running"||this.muted||this.sv<=0)return;let i=e.currentTime,s=(a,o,r,l="triangle",c=.25)=>a.forEach((h,u)=>this.tone(l,ni(h),i+u*o,c,r));switch(t){case"tap":this.tone("sine",700,i,.06,.1);break;case"back":this.slide("sine",600,380,i,.1,.09);break;case"equip":s([84,88,91],.05,.1,"sine",.2),this.noise(i,.12,.03,"highpass",5e3);break;case"unequip":this.slide("sine",700,420,i,.12,.09);break;case"buy":case"coin":s([88,95],.07,.12,"triangle",.22),this.noise(i+.02,.06,.05,"bandpass",6e3,3);break;case"reward":s([72,76,79,84,88],.08,.12,"triangle",.3);break;case"star":s([88,95,100],.09,.1,"sine",.4);break;case"sparkle":for(let a=0;a<5;a++)this.tone("sine",ni(90+a*5%12),i+a*.04,.18,.06);break;case"splash":this.noise(i,.35,.12,"bandpass",1400,.8,this.sfx,600);break;case"scrub":this.noise(i,.09,.06,"highpass",3500,.6);break;case"dry":this.noise(i,.16,.07,"bandpass",2400,.5);break;case"snip":this.noise(i,.04,.12,"bandpass",3800,4),this.noise(i+.09,.04,.12,"bandpass",3800,4);break;case"brush":this.noise(i,.12,.05,"bandpass",2200,1);break;case"paint":this.slide("sine",500,900,i,.18,.07),this.noise(i,.14,.04,"bandpass",4e3,2);break;case"place":this.tone("triangle",520,i,.08,.12),this.tone("triangle",780,i+.05,.1,.1);break;case"remove":this.slide("triangle",600,200,i,.18,.1);break;case"error":this.slide("sawtooth",220,120,i,.22,.07);break;case"nom":this.tone("sine",190,i,.1,.16),this.tone("sine",170,i+.16,.1,.16),this.tone("sine",190,i+.32,.1,.14);break;case"bark":this.slide("sawtooth",340,180,i,.13,.1),this.slide("sawtooth",380,200,i+.2,.13,.1),this.noise(i,.1,.05,"bandpass",900,2);break;case"meow":this.slide("triangle",520,820,i,.18,.1),this.slide("triangle",820,480,i+.18,.28,.1);break;case"squeak":this.slide("sine",900,1500,i,.1,.1),this.slide("sine",1500,1e3,i+.1,.1,.08);break;case"neigh":this.slide("sawtooth",300,700,i,.2,.07),this.slide("sawtooth",700,260,i+.2,.3,.07);break;case"purr":for(let a=0;a<6;a++)this.tone("sawtooth",70,i+a*.07,.07,.05);break;case"step":this.noise(i,.04,.1,"bandpass",2500,5),this.tone("sine",140,i,.05,.1);break;case"flash":this.noise(i,.05,.1,"highpass",6e3),this.tone("sine",1800,i,.06,.05);break;case"applause":for(let a=0;a<16;a++)this.noise(i+a*.09+Math.random()*.05,.1,.06,"bandpass",1800+Math.random()*2500,.8);break;case"win":s([72,76,79,84],.12,.14,"triangle",.5),this.tone("triangle",ni(84),i+.55,.9,.12),this.tone("triangle",ni(88),i+.55,.9,.1),this.tone("triangle",ni(91),i+.55,.9,.1);break;case"ok":s([72,79],.1,.1,"triangle",.35);break;default:break}}};Ic(bi,bc);_c(bi);var Yu=`
.fq-root{background:#ffd8f0}
.fq-topbar{position:absolute;top:max(2u,env(safe-area-inset-top));left:2.5u;right:2.5u;display:flex;gap:1.1u;align-items:center;pointer-events:none;z-index:6}
.fq-topbar>*{pointer-events:auto}
.fq-topbar .sp{flex:1;pointer-events:none}
.fq-topbar .fq-round{width:8.6u;height:8.6u;font-size:4u;flex:none}
.fq-topbar .fq-pill{font-size:3.1u;padding:.4u 1.7u;border-width:.35u;gap:1u;min-height:7u;box-sizing:border-box;flex:none}
/* the shared shell pins a sound button with data-sk to the top-left corner (shared_controls.js, written for a menu toggle);
   in this game the mute button lives in the topbar, so keep it in the row or it covers the star pill */
.fq-topbar [data-sk="on"],.fq-topbar [data-sk="off"]{position:static!important;top:auto!important;left:auto!important;bottom:auto!important;right:auto!important;transform:none!important;z-index:auto!important}
.fq-pill.pop{animation:fqpop .4s}
@keyframes fqpop{40%{transform:scale(1.25)}}
.fq-badge{position:absolute;top:-.8u;right:-.8u;min-width:3.8u;height:3.8u;border-radius:99px;background:#ff3a5a;color:#fff;font-size:2.6u;font-weight:900;display:flex;align-items:center;justify-content:center;border:.3u solid #fff;padding:0 .6u;box-sizing:border-box}
.fq-panel{position:absolute;box-sizing:border-box;background:linear-gradient(180deg,#fff,#ffeaf6);color:#5a1f55;border:.7u solid #ff7ac0;border-bottom:none;border-radius:4u 4u 0 0;padding:1.6u 2u;display:flex;flex-direction:column;gap:1.2u;overflow:hidden;pointer-events:auto;box-shadow:0 -1u 3u rgba(120,20,90,.25);z-index:3}
.fq-land .fq-panel{border:.7u solid #ff7ac0;border-right:none;border-radius:4u 0 0 4u}
.fq-panel.full{border-radius:0;border-left:none;border-right:none;background:linear-gradient(180deg,rgba(255,255,255,.93),rgba(255,230,246,.95))}
.fq-wrap{width:100%;max-width:118u;margin:0 auto;display:flex;flex-direction:column;gap:1.4u;flex:1;min-height:0}
.fq-tools{position:absolute;display:flex;gap:1.1u;align-items:center;justify-content:center;pointer-events:none;z-index:4;direction:ltr}
.fq-tools>*{pointer-events:auto}
.fq-tools .fq-round{width:9.6u;height:9.6u;font-size:4.4u;flex:none}
.fq-tools .fq-btn{width:auto;min-width:22u;font-size:4u;min-height:9.6u;padding:.4u 3u}
.fq-h2{font-size:4.4u;font-weight:900;color:#c0187a;text-align:center;line-height:1.15}
.fq-hd{font-size:3.2u;font-weight:800;color:#8a3a85;text-align:center;line-height:1.25}
.fq-card .fq-h2{color:#c0187a}
.fq-card{background:linear-gradient(180deg,#fff,#ffe8f5);color:#5a1f55;border-color:#ffc21a;width:62u;gap:1.6u}
.fq-card .fq-small{color:#7a3a75}
.fq-card .fq-bigicon{font-size:12u;line-height:1}
.fq-card img.th{width:22u;height:22u;object-fit:contain;background:#fff;border-radius:3u;border:.4u solid #f5c0e0}
.fq-card .fq-price{font-size:5u;font-weight:900;color:#a8186a}
.fq-card .fq-row{display:flex;gap:1.4u;width:100%}
.fq-card .fq-row .fq-btn{flex:1;font-size:4.2u;padding:.8u 1u}
.fq-pop{animation:fqin .25s ease-out}
@keyframes fqin{from{transform:scale(.8);opacity:0}}
.fq-btn{background:linear-gradient(180deg,#ff8ad0,#e0409a);box-shadow:0 .8u 0 #902068,inset 0 .4u 0 rgba(255,255,255,.4)}
.fq-btn.alt{background:linear-gradient(180deg,#c9a0ff,#8a4ae0);box-shadow:0 .8u 0 #4a1a90}
.fq-btn.gold{background:linear-gradient(180deg,#ffe36a,#ffb81a);color:#6a3000;box-shadow:0 .8u 0 #b07800,inset 0 .4u 0 rgba(255,255,255,.5)}
.fq-btn.dark{background:linear-gradient(180deg,#b8a0e8,#8a6ad0);box-shadow:0 .8u 0 #4a2a90}
.fq-btn:disabled{filter:grayscale(.8);opacity:.55;cursor:default}
.fq-btn.sm{width:auto;min-height:8u;font-size:3.4u;padding:.5u 2.4u}
.fq-btn.big{font-size:6u;min-height:14u}
.fq-tab i{font-size:6.4u;font-style:normal}
.fq-tab.sm{font-size:2.9u}.fq-tab.sm i{font-size:3.4u}
.fq-tabs{display:flex;gap:1.2u;overflow-x:auto;touch-action:pan-x;flex:none;padding:.2u .2u 1u;scrollbar-width:none;direction:inherit}
.fq-tabs::-webkit-scrollbar{display:none}
.fq-tab{flex:none;font-family:inherit;font-weight:900;border:.4u solid #fff;border-radius:2.4u;background:linear-gradient(#ffb0dc,#ff7ac0);color:#fff;padding:.9u 1.8u;font-size:0;display:flex;flex-direction:column;align-items:center;min-width:12u;cursor:pointer;box-shadow:0 .5u 0 #c04a90;position:relative}
.fq-tab i{font-style:normal;font-size:5u;line-height:1.1}
.fq-tab.on{background:linear-gradient(#ffe36a,#ffb81a);color:#6a3000;box-shadow:0 .5u 0 #b07800}
.fq-tab.sm{min-width:0;padding:.5u 1.6u;font-size:3u;flex-direction:row;gap:.6u;box-shadow:0 .4u 0 #c04a90}
.fq-tab.sm.on{box-shadow:0 .4u 0 #b07800}
.fq-scroll{overflow-y:auto;touch-action:pan-y;flex:1;min-height:0;padding:.4u;overscroll-behavior:contain}
.fq-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(19u,1fr));gap:1.6u}
.fq-grid.wide{grid-template-columns:repeat(auto-fill,minmax(24u,1fr))}
.fq-cell{position:relative;font-family:inherit;border:.4u solid #f5c0e0;border-radius:2.4u;background:#fff;padding:.6u;color:#5a1f55;font-weight:800;font-size:2.7u;display:flex;flex-direction:column;align-items:center;gap:.3u;cursor:pointer;min-width:0}
.fq-cell img,.fq-cell canvas{width:100%;aspect-ratio:1;object-fit:contain;display:block}
.fq-cell .nm{max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fq-cell.on{border-color:#ffb81a;background:#fff6c8;box-shadow:0 0 0 .5u #ffd23a}
.fq-cell.lock img{opacity:.75}
.fq-cell .pr{background:#5a1f55;color:#ffe36a;border-radius:99px;padding:.1u 1.2u;font-size:2.6u;white-space:nowrap}
.fq-cell .ck{position:absolute;top:.3u;right:.3u;width:4u;height:4u;border-radius:50%;background:#2fb86a;color:#fff;font-size:2.6u;display:flex;align-items:center;justify-content:center}
.fq-sw{width:8.4u;height:8.4u;border-radius:50%;border:.5u solid #fff;box-shadow:0 0 0 .35u #d890c0,0 .5u 1u rgba(0,0,0,.2);cursor:pointer;padding:0;position:relative;flex:none}
.fq-sw.on{box-shadow:0 0 0 .7u #ffb81a,0 .5u 1u rgba(0,0,0,.2);transform:scale(1.1)}
.fq-sw.none{background:repeating-linear-gradient(45deg,#fff,#fff .8u,#f0b0d0 .8u,#f0b0d0 1.2u)}
.fq-sw .lk{position:absolute;inset:0;border-radius:50%;background:rgba(60,20,70,.55);display:flex;align-items:center;justify-content:center;font-size:3.6u;color:#fff}
.fq-sws{display:flex;flex-wrap:wrap;gap:1.4u;justify-content:center;padding:.8u}
.fq-chip{font-family:inherit;font-weight:900;border:.4u solid #f5c0e0;border-radius:99px;background:#fff;color:#5a1f55;padding:.6u 1.8u;font-size:3u;cursor:pointer;display:inline-flex;align-items:center;gap:.6u;white-space:nowrap}
.fq-chip.on{border-color:#ffb81a;background:#fff0a8}
.fq-chips{display:flex;flex-wrap:wrap;gap:1u;justify-content:center}
.fq-prog{height:2.6u;border-radius:99px;background:#f5d0e8;overflow:hidden;border:.3u solid #fff;box-shadow:inset 0 .2u .4u rgba(0,0,0,.18);flex:1;min-width:8u}
.fq-prog b{display:block;height:100%;background:linear-gradient(180deg,#ffb0dc,#ff4aa8);border-radius:99px;transition:width .2s}
.fq-prog.gold b{background:linear-gradient(180deg,#ffe36a,#ffa81a)}
.fq-prog.green b{background:linear-gradient(180deg,#7af0a0,#2fb86a)}
.fq-row{display:flex;gap:1.2u;align-items:center}
.fq-row.c{justify-content:center}
.fq-list{display:flex;flex-direction:column;gap:1.3u}
.fq-item{background:#fff;border:.4u solid #f5c0e0;border-radius:3u;padding:1.2u 1.6u;display:flex;align-items:center;gap:1.4u;color:#5a1f55}
.fq-item .ic{font-size:7u;line-height:1;flex:none}
.fq-item .tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:.5u}
.fq-item .tt{font-weight:900;font-size:3.5u;line-height:1.2}
.fq-item .ss{font-weight:700;font-size:2.8u;opacity:.85}
.fq-item.lock{background:#efe3ec;filter:grayscale(.5);opacity:.88}
.fq-item.done{background:#f0fff4;border-color:#8ae0a8}
.fq-item.ready{border-color:#ffb81a;background:#fff9dc;animation:fqglow 1.2s infinite}
@keyframes fqglow{50%{box-shadow:0 0 0 .8u rgba(255,200,40,.5)}}
.fq-dots{display:flex;gap:.7u}
.fq-dots i{width:2.6u;height:2.6u;border-radius:50%;background:#f0cfe4;border:.25u solid #fff}
.fq-dots i.on{background:linear-gradient(#ffe36a,#ffb81a)}
.fq-menu{display:grid;grid-template-columns:repeat(3,1fr);gap:1.8u}
.fq-menu .fq-mb{font-size:3.8u;padding:2.2u .6u}
.fq-menu .fq-mb i{font-size:7.5u}
.fq-mb{position:relative;font-family:inherit;font-weight:900;color:#fff;border:.45u solid #fff;border-radius:3u;background:linear-gradient(180deg,#ff9ad4,#d83a98);box-shadow:0 .7u 0 #902068;padding:1u .6u;font-size:3.1u;display:flex;flex-direction:column;align-items:center;gap:.3u;cursor:pointer;line-height:1.1;min-height:14.5u}
.fq-mb i{font-style:normal;font-size:6.6u;line-height:1.1}
.fq-mb:active{transform:translateY(.4u)}
.fq-mb.p2{background:linear-gradient(180deg,#c9a0ff,#8a4ae0);box-shadow:0 .7u 0 #4a1a90}
.fq-mb.p3{background:linear-gradient(180deg,#ffe36a,#ffb81a);color:#6a3000;box-shadow:0 .7u 0 #b07800}
.fq-mb.p4{background:linear-gradient(180deg,#8ae8d0,#2ab898);box-shadow:0 .7u 0 #0a6a58}
.fq-title-big{position:absolute;left:0;right:0;text-align:center;pointer-events:none;z-index:2;display:flex;flex-direction:column;align-items:center;gap:.3u}
.fq-title-big .a{font-size:10.5u;font-weight:900;color:#ffd23a;-webkit-text-stroke:.9u #a8186a;paint-order:stroke fill;text-shadow:0 1u 0 #701050;line-height:1}
.fq-title-big .b{font-size:4.2u;font-weight:900;color:#fff;letter-spacing:.4u;-webkit-text-stroke:.5u #a8186a;paint-order:stroke fill}
.fq-toast{position:absolute;left:50%;top:15u;transform:translateX(-50%);z-index:20;background:linear-gradient(180deg,#a85ae8,#7a2ac0);border:.5u solid #fff;border-radius:99px;color:#fff;font-weight:900;font-size:3.6u;padding:1u 4u;max-width:92%;text-align:center;box-shadow:0 1u 2.5u rgba(60,0,80,.4);animation:fqtoast 2.4s forwards;pointer-events:none}
@keyframes fqtoast{0%{opacity:0;transform:translate(-50%,-1.5u)}10%,80%{opacity:1;transform:translate(-50%,0)}100%{opacity:0}}
.fq-slider{display:flex;align-items:center;gap:1.6u;background:#fff;border:.4u solid #f5c0e0;border-radius:3u;padding:1.4u 2u}
.fq-slider .lb{font-weight:900;font-size:3.6u;min-width:20u}
.fq-slider input{flex:1;min-width:0;height:5u;accent-color:#e0409a;touch-action:pan-x}
.fq-meter{display:flex;align-items:center;gap:1.2u;background:#fff;border:.4u solid #f5c0e0;border-radius:3u;padding:.8u 1.4u}
.fq-meter .ic{font-size:6u;line-height:1}
.fq-tags{display:flex;gap:.6u;flex-wrap:wrap}
.fq-tags span{background:#ffe0f2;border-radius:99px;padding:.1u 1.2u;font-size:2.7u;font-weight:800}
.fq-stars{font-size:11u;line-height:1.1;display:flex;gap:1u;justify-content:center}
.fq-stars span{display:inline-block;transform:scale(0);opacity:0}
.fq-stars span.in{animation:fqstar .5s forwards}
.fq-stars span.off.in{filter:grayscale(1);opacity:.35;animation:fqstar2 .4s forwards}
@keyframes fqstar{0%{transform:scale(0) rotate(-40deg);opacity:0}70%{transform:scale(1.3) rotate(8deg);opacity:1}100%{transform:scale(1);opacity:1}}
@keyframes fqstar2{from{transform:scale(0)}to{transform:scale(1)}}
.fq-note{font-size:3u;font-weight:700;color:#7a3a75;text-align:center;line-height:1.3}
.fq-looks{display:grid;grid-template-columns:repeat(auto-fill,minmax(19u,1fr));gap:1.2u;width:100%;max-height:52vh;overflow:auto;touch-action:pan-y}
.fq-look{background:#fff;border:.4u solid #f5c0e0;border-radius:2.4u;padding:.6u;display:flex;flex-direction:column;align-items:center;gap:.6u}
.fq-look img{width:100%;aspect-ratio:3/4;object-fit:contain}
.fq-look .fq-row{width:100%}
.fq-look button{flex:1;font-family:inherit;font-weight:900;border:none;border-radius:1.8u;padding:.6u;font-size:2.8u;cursor:pointer;background:#ff7ac0;color:#fff}
.fq-look button.x{background:#d8d0e0;color:#5a1f55;flex:none;padding:.6u 1.4u}
.fq-prog-lb{font-size:2.8u;font-weight:900;white-space:nowrap}
.fq-land .fq-title-big .a{font-size:8u}
@media (orientation:landscape){.fq-card{width:78u}}
`,ju=/(-?\d*\.?\d+)u\b/g,Ec=zl("fq","#ff7ac0","#b04ae8","#ffd23a")+Yu.replace(ju,(n,t)=>`calc(var(--u)*${t})`);var Ku={title:["\u0645\u0644\u0643\u0629 \u0627\u0644\u0645\u0648\u0636\u0629","FASHION QUEEN"],subtitle:["\u0639\u0627\u0644\u0645 \u0627\u0644\u0628\u0646\u0627\u062A \u0627\u0644\u0623\u062C\u0645\u0644","Ultimate Girls World"],play:["\u064A\u0644\u0627 \u0646\u0644\u0639\u0628","PLAY"],m_studio:["\u0627\u0633\u062A\u0648\u062F\u064A\u0648 \u0627\u0644\u0623\u0632\u064A\u0627\u0621","Fashion Studio"],m_salon:["\u0635\u0627\u0644\u0648\u0646 \u0627\u0644\u062C\u0645\u0627\u0644","Beauty Salon"],m_pets:["\u0639\u0627\u0644\u0645 \u0627\u0644\u062D\u064A\u0648\u0627\u0646\u0627\u062A","Pet World"],m_house:["\u0628\u064A\u062A \u0627\u0644\u0623\u062D\u0644\u0627\u0645","Dream House"],m_runway:["\u0627\u0644\u0645\u0646\u0635\u0629","Runway"],m_shop:["\u0627\u0644\u0645\u062A\u062C\u0631","Shop"],m_missions:["\u0627\u0644\u0645\u0647\u0627\u0645","Missions"],m_settings:["\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A","Settings"],m_exit:["\u062E\u0631\u0648\u062C","Exit"],back:["\u0631\u062C\u0648\u0639","Back"],sound:["\u0627\u0644\u0635\u0648\u062A","Sound"],tapSound:[" \u062F\u0648\u0633\u064A \u0647\u0646\u0627 \u0639\u0634\u0627\u0646 \u0627\u0644\u0635\u0648\u062A"," Tap here for sound"],yes:["\u0623\u064A\u0648\u0647","Yes"],no:["\u0644\u0623","No"],buy:["\u0627\u0634\u062A\u0631\u064A","Buy"],buyAsk:["\u062A\u0634\u062A\u0631\u064A \u0627\u0644\u0642\u0637\u0639\u0629 \u062F\u064A\u061F","Buy this?"],bought:["\u0627\u0634\u062A\u0631\u064A\u062A\u064A!","Bought!"],poor:["\u0645\u0641\u064A\u0634 \u0639\u0645\u0644\u0627\u062A \u0643\u0641\u0627\u064A\u0629","Not enough coins"],oops:["\u062D\u0627\u0648\u0644\u064A \u062A\u0627\u0646\u064A","Try again"],missionReady:["\u0645\u0647\u0645\u0629 \u062C\u0627\u0647\u0632\u0629!","A mission is ready!"],close:["\u0625\u063A\u0644\u0627\u0642","Close"],delete:["\u0645\u0633\u062D","Delete"],none:["\u0628\u062F\u0648\u0646","None"],turn:["\u0644\u0641\u0651\u064A","Turn"],spin:["\u0644\u0641\u0629 \u0643\u0627\u0645\u0644\u0629","Spin"],clearSlot:["\u0634\u064A\u0644\u064A \u0627\u0644\u0642\u0637\u0639\u0629","Take off"],saveLook:["\u0627\u062D\u0641\u0638\u064A \u0627\u0644\u0625\u0637\u0644\u0627\u0644\u0629","Save look"],myLooks:["\u0625\u0637\u0644\u0627\u0644\u0627\u062A\u064A","My looks"],noLooks:["\u0644\u0633\u0647 \u0645\u0641\u064A\u0634 \u0625\u0637\u0644\u0627\u0644\u0627\u062A \u0645\u062D\u0641\u0648\u0638\u0629","No saved looks yet"],wear:["\u0627\u0644\u0628\u0633\u064A","Wear"],lookSaved:["\u0627\u062A\u062D\u0641\u0638\u062A \u0627\u0644\u0625\u0637\u0644\u0627\u0644\u0629","Look saved"],looksFull:["\u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0645\u0644\u064A\u0627\u0646\u0629\u060C \u0627\u0645\u0633\u062D\u064A \u0648\u0627\u062D\u062F\u0629","The list is full, delete one"],go:["\u064A\u0644\u0627","Go"],act_wash:["\u063A\u0633\u064A\u0644 \u0627\u0644\u0634\u0639\u0631","Hair wash"],act_dry:["\u062A\u062C\u0641\u064A\u0641 \u0627\u0644\u0634\u0639\u0631","Hair dry"],act_style:["\u0642\u0635\u0651\u0629 \u0648\u062A\u0633\u0631\u064A\u062D\u0629","Cut & style"],act_color:["\u0644\u0648\u0646 \u0627\u0644\u0634\u0639\u0631","Hair colour"],act_makeup:["\u0645\u064A\u0643 \u0623\u0628","Makeup"],act_jewel:["\u0645\u062C\u0648\u0647\u0631\u0627\u062A","Jewelry"],hint_wash:["\u0627\u0641\u0631\u0643\u064A \u0627\u0644\u0634\u0639\u0631 \u0628\u0635\u0628\u0627\u0639\u0643 \u0644\u062D\u062F \u0645\u0627 \u064A\u0637\u0644\u0639 \u0631\u063A\u0627\u0648\u064A","Rub the hair with your finger until it is foamy"],hint_dry:["\u0627\u0641\u0631\u0643\u064A \u0627\u0644\u0634\u0639\u0631 \u0639\u0634\u0627\u0646 \u064A\u0646\u0634\u0641","Rub the hair to dry it"],allDone:["\u062E\u0644\u0635\u062A\u064A! \u0639\u0638\u064A\u0645\u0629","All done! Great"],mk_shadow:["\u0638\u0644\u0627\u0644","Shadow"],mk_lips:["\u0631\u0648\u062C","Lips"],mk_blush:["\u0628\u0644\u0627\u0634\u0631","Blush"],mk_skin:["\u0643\u0631\u064A\u0645 \u0623\u0633\u0627\u0633","Foundation"],mk_lash:["\u0631\u0645\u0648\u0634","Lashes"],mk_nails:["\u0623\u0638\u0627\u0641\u0631","Nails"],lash_natural:["\u0637\u0628\u064A\u0639\u064A","Natural"],lash_long:["\u0637\u0648\u064A\u0644","Long"],lash_wing:["\u062C\u0646\u0627\u062D","Wing"],lash_glam:["\u0645\u0628\u0647\u0631","Glam"],pact_feed:["\u0623\u0643\u0644","Feed"],pact_wash:["\u0627\u0633\u062A\u062D\u0645\u0627\u0645","Wash"],pact_brush:["\u062A\u0633\u0631\u064A\u062D","Brush"],pact_play:["\u0644\u0639\u0628","Play"],pact_outfit:["\u0645\u0644\u0627\u0628\u0633","Outfits"],pact_bed:["\u0633\u0631\u064A\u0631","Bed"],hint_feed:["\u0627\u062E\u062A\u0627\u0631\u064A \u0623\u0643\u0644\u0629 \u0644\u0644\u062D\u064A\u0648\u0627\u0646","Pick a food for your pet"],petFull:["\u0634\u0628\u0639\u0627\u0646 \u062E\u0627\u0644\u0635!","Full already!"],act_pet_wash:["\u0627\u0633\u062A\u062D\u0645\u0627\u0645","Bath time"],hint_pet_wash:["\u0627\u0641\u0631\u0643\u064A \u0627\u0644\u062D\u064A\u0648\u0627\u0646 \u0628\u0627\u0644\u0635\u0627\u0628\u0648\u0646","Rub your pet with soap"],act_pet_brush:["\u062A\u0633\u0631\u064A\u062D \u0627\u0644\u0641\u0631\u0648","Brush time"],hint_pet_brush:["\u0633\u0631\u0651\u062D\u064A \u0627\u0644\u0641\u0631\u0648 \u0628\u0635\u0628\u0627\u0639\u0643","Brush the fur with your finger"],hint_play:["\u062F\u0648\u0633\u064A \u0639\u0644\u0649 \u0627\u0644\u0644\u0639\u0628\u0629 \u0665 \u0645\u0631\u0627\u062A","Tap the toy 5 times"],startPlay:["\u0627\u0628\u062F\u0623\u064A \u0627\u0644\u0644\u0639\u0628","Start playing"],petOwned:["\u0639\u0646\u062F\u0643 \u0627\u0644\u062D\u064A\u0648\u0627\u0646 \u062F\u0647","You have this pet"],hint_house:["\u0627\u062E\u062A\u0627\u0631\u064A \u0642\u0637\u0639\u0629 \u0623\u062B\u0627\u062B \u0648\u0628\u0639\u062F\u064A\u0646 \u062F\u0648\u0633\u064A \u0639\u0644\u0649 \u0645\u0631\u0628\u0639","Pick furniture, then tap a square"],hint_place:["\u062F\u0648\u0633\u064A \u0639\u0644\u0649 \u0645\u0631\u0628\u0639 \u0641\u0627\u0636\u064A \u0639\u0634\u0627\u0646 \u062A\u062D\u0637\u064A\u0647\u0627","Tap an empty square to place it"],hint_picked:["\u062F\u0648\u0633\u064A \u0639\u0644\u0649 \u0645\u0631\u0628\u0639 \u0641\u0627\u0636\u064A \u0639\u0634\u0627\u0646 \u062A\u0646\u0642\u0644\u064A\u0647\u0627","Tap an empty square to move it"],flip:["\u0627\u0642\u0644\u0628\u064A","Flip"],recolor:["\u0644\u0648\u0651\u0646\u064A","Recolour"],remove:["\u0634\u064A\u0644\u064A","Remove"],saveRoom:["\u0627\u062D\u0641\u0638\u064A \u0627\u0644\u063A\u0631\u0641\u0629","Save room"],roomSaved:["\u0627\u062A\u062D\u0641\u0638\u062A \u0627\u0644\u063A\u0631\u0641\u0629","Room saved"],roomSame:["\u0644\u0633\u0647 \u0645\u0641\u064A\u0634 \u062A\u063A\u064A\u064A\u0631 \u062C\u062F\u064A\u062F","No new changes"],wallpaper:["\u0648\u0631\u0642 \u0627\u0644\u062D\u064A\u0637\u0629","Wallpaper"],floor:["\u0627\u0644\u0623\u0631\u0636\u064A\u0629","Floor"],furniture:["\u0623\u062B\u0627\u062B","Furniture"],runwayTitle:["\u0627\u0644\u0645\u0646\u0635\u0629 \u0627\u0644\u0645\u0644\u0643\u064A\u0629","Royal Runway"],runwayPick:["\u0627\u062E\u062A\u0627\u0631\u064A \u0645\u0648\u0636\u0648\u0639 \u0627\u0644\u0639\u0631\u0636","Pick a show theme"],tag_casual:["\u0643\u0627\u062C\u0648\u0627\u0644","casual"],tag_school:["\u0645\u062F\u0631\u0633\u0629","school"],tag_party:["\u062D\u0641\u0644\u0629","party"],tag_royal:["\u0645\u0644\u0643\u064A","royal"],tag_princess:["\u0623\u0645\u064A\u0631\u0629","princess"],tag_wedding:["\u0641\u0631\u062D","wedding"],tag_beach:["\u0634\u0627\u0637\u0626","beach"],tag_summer:["\u0635\u064A\u0641","summer"],tag_winter:["\u0634\u062A\u0627","winter"],tag_fantasy:["\u062E\u064A\u0627\u0644","fantasy"],judge1:["\u062D\u0644\u0648! \u0645\u0645\u0643\u0646 \u0623\u062D\u0644\u0649","Nice! Even better next time"],judge2:["\u062C\u0645\u064A\u0644 \u062C\u062F\u0627\u064B!","Very pretty!"],judge3:["\u0645\u0644\u0643\u0629 \u0627\u0644\u0645\u0648\u0636\u0629!","Fashion Queen!"],tipStyle:["\u062C\u0631\u0651\u0628\u064A \u0642\u0637\u0639 \u0641\u064A\u0647\u0627 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0645\u0648\u0636\u0648\u0639","Try pieces that match the theme words"],tipBasics:["\u0627\u0644\u0628\u0633\u064A \u0641\u0633\u062A\u0627\u0646 (\u0623\u0648 \u0628\u0644\u0648\u0632\u0629 \u0648\u062A\u0646\u0648\u0631\u0629) \u0648\u062D\u0630\u0627\u0621","Wear a dress (or top and skirt) and shoes"],tipMakeup:["\u0627\u0644\u0645\u064A\u0643 \u0623\u0628 \u0628\u064A\u0632\u0648\u0651\u062F \u0627\u0644\u0646\u0642\u0637","Makeup adds points"],tipGreat:["\u0625\u0637\u0644\u0627\u0644\u0629 \u0631\u0627\u0626\u0639\u0629!","A wonderful look!"],themes:["\u0627\u0644\u0645\u0648\u0627\u0636\u064A\u0639","Themes"],again:["\u062A\u0627\u0646\u064A","Again"],menu:["\u0627\u0644\u0642\u0627\u0626\u0645\u0629","Menu"],worlds:["\u0639\u0648\u0627\u0644\u0645 \u0627\u0644\u0645\u0648\u0636\u0629","Fashion Worlds"],needStars:["\u0645\u062D\u062A\u0627\u062C\u0629 \u0646\u062C\u0648\u0645","Needs stars"],worldDone:["\u0627\u0644\u0639\u0627\u0644\u0645 \u062E\u0644\u0635!","World complete!"],level:["\u0627\u0644\u0645\u0633\u062A\u0648\u0649","Level"],collect:["\u0627\u0633\u062A\u0644\u0645\u064A","Collect"],goDo:["\u064A\u0644\u0627","Go"],chest:["\u0635\u0646\u062F\u0648\u0642 \u0627\u0644\u062C\u0648\u0627\u064A\u0632","Reward chest"],tab_daily:["\u064A\u0648\u0645\u064A\u0629","Daily"],tab_ach:["\u0625\u0646\u062C\u0627\u0632\u0627\u062A","Achievements"],dailyChest:["\u0635\u0646\u062F\u0648\u0642 \u0627\u0644\u064A\u0648\u0645","Daily chest"],open:["\u0627\u0641\u062A\u062D\u064A","Open"],shop_clothes:["\u0645\u0644\u0627\u0628\u0633","Clothes"],shop_hair:["\u062A\u0633\u0631\u064A\u062D\u0627\u062A","Hair"],shop_pets:["\u062D\u064A\u0648\u0627\u0646\u0627\u062A","Pets"],shop_decor:["\u062F\u064A\u0643\u0648\u0631","Decor"],have:["\u0639\u0646\u062F\u0643 \u062F\u0647","You have this"],music:["\u0627\u0644\u0645\u0648\u0633\u064A\u0642\u0649","Music"],sfx:["\u0627\u0644\u0645\u0624\u062B\u0631\u0627\u062A","Effects"],soundOn:["\u0627\u0644\u0635\u0648\u062A \u0634\u063A\u0651\u0627\u0644","Sound on"],soundOff:["\u0627\u0644\u0635\u0648\u062A \u0645\u0642\u0641\u0648\u0644","Sound off"],language:["\u0627\u0644\u0644\u063A\u0629","Language"],privacy:["\u0627\u0644\u0644\u0639\u0628\u0629 \u0628\u062A\u0634\u062A\u063A\u0644 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643 \u0628\u0633\u060C \u0645\u0641\u064A\u0634 \u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0648\u0644\u0627 \u0631\u0648\u0627\u0628\u0637.","This game runs on your device only: no ads, no links."]},us=Ol(Ku),Ue=n=>us.t(n);var Tc="rgba(70,30,60,.85)";function de(n,t){n.lineWidth=Math.max(.7,t*.09),n.strokeStyle=Tc,n.lineJoin="round",n.stroke()}function Zu(n,t){let e=t*.52,i=t*.5;n.beginPath(),n.moveTo(0,i),n.bezierCurveTo(-e*1.5,-i*.1,-e*.75,-i*1.15,0,-i*.45),n.bezierCurveTo(e*.75,-i*1.15,e*1.5,-i*.1,0,i),n.closePath(),n.fillStyle="#e0245e",n.fill(),de(n,t),t>14&&(n.beginPath(),n.ellipse(-e*.42,-i*.35,e*.22,i*.16,-.5,0,6.3),n.fillStyle="rgba(255,255,255,.75)",n.fill())}function Ju(n,t){let e=t*(t<=12?.3:.24);if(t<=12){for(let i=0;i<5;i++){let s=-Math.PI/2+i*(Math.PI*2/5);n.beginPath(),n.arc(Math.cos(s)*e,Math.sin(s)*e,e*.72,0,6.3),n.fillStyle="#ff8fc4",n.fill(),de(n,t)}n.beginPath(),n.arc(0,0,e*.55,0,6.3),n.fillStyle="#ffe066",n.fill(),de(n,t);return}for(let i=0;i<5;i++){let s=-Math.PI/2+i*(Math.PI*2/5);n.beginPath(),n.ellipse(Math.cos(s)*e*1.15,Math.sin(s)*e*1.15,e*.86,e*.72,s,0,6.3),n.fillStyle="#cfa8f0",n.fill(),de(n,t)}n.beginPath(),n.arc(0,0,e*.5,0,6.3),n.fillStyle="#ffe066",n.fill(),de(n,t)}function Qu(n,t){let e=t*(t<=12?.42:.34),i=t*(t<=12?.38:.3);if(t<=12){n.beginPath(),n.moveTo(-e,-i*.9),n.lineTo(-e*.75,i),n.lineTo(0,i*1.3),n.lineTo(e*.75,i),n.lineTo(e,-i*.9),n.lineTo(e*.3,-i*.3),n.lineTo(0,-i*.95),n.lineTo(-e*.3,-i*.3),n.closePath(),n.fillStyle="#ff5f9f",n.fill(),de(n,t);return}n.beginPath(),n.moveTo(-e,-i*1.1),n.lineTo(-e*.7,i*.9),n.lineTo(0,i*1.25),n.lineTo(e*.7,i*.9),n.lineTo(e,-i*1.1),n.lineTo(e*.35,-i*.35),n.lineTo(0,-i*1.05),n.lineTo(-e*.35,-i*.35),n.closePath(),n.fillStyle="#ff6fae",n.fill(),de(n,t),n.beginPath(),n.moveTo(0,i*1.2),n.lineTo(0,i*2.05),n.lineWidth=Math.max(.9,t*.1),n.strokeStyle="#2f9e52",n.stroke(),n.beginPath(),n.ellipse(-e*.75,i*1.5,e*.6,i*.26,-.5,0,6.3),n.fillStyle="#43b862",n.fill(),de(n,t)}function $u(n,t){let e=t*(t<=12?.4:.32);if(t<=12){n.beginPath(),n.arc(0,-e*.2,e,0,6.3),n.fillStyle="#e83a63",n.fill(),de(n,t),n.beginPath(),n.arc(-e*.22,-e*.42,e*.5,0,6.3),n.fillStyle="#ff9ab4",n.fill(),n.beginPath(),n.arc(-e*.22,-e*.42,e*.22,0,6.3),n.fillStyle="#c02448",n.fill();return}n.beginPath(),n.arc(0,-e*.35,e,0,6.3),n.fillStyle="#e83a63",n.fill(),de(n,t),n.beginPath(),n.arc(0,-e*.35,e*.62,.6,5.4),n.lineWidth=Math.max(.8,t*.1),n.strokeStyle="rgba(255,255,255,.8)",n.stroke(),n.beginPath(),n.arc(0,-e*.35,e*.3,1.2,6),n.strokeStyle=Tc,n.lineWidth=Math.max(.7,t*.07),n.stroke(),n.beginPath(),n.moveTo(0,e*.6),n.lineTo(0,e*1.9),n.lineWidth=Math.max(.9,t*.1),n.strokeStyle="#2f9e52",n.stroke(),n.beginPath(),n.ellipse(e*.55,e*1.25,e*.55,e*.24,.5,0,6.3),n.fillStyle="#43b862",n.fill(),de(n,t)}function td(n,t){let e=t*.55,i=t*.15;n.beginPath(),n.moveTo(0,-e),n.quadraticCurveTo(i,-i,e,0),n.quadraticCurveTo(i,i,0,e),n.quadraticCurveTo(-i,i,-e,0),n.quadraticCurveTo(-i,-i,0,-e),n.closePath(),n.fillStyle="#ffe066",n.fill(),de(n,t),t>20&&(n.beginPath(),n.arc(0,0,i*.55,0,6.3),n.fillStyle="#fff",n.fill())}function ed(n,t){let e=t*(t<=12?.42:.46),i=t*(t<=12?.4:.3);if(t<=12){n.beginPath(),n.roundRect(-e,-i,e*2,i*2,i*.7),n.fillStyle="#a9e2ff",n.fill(),de(n,t),n.beginPath(),n.roundRect(-e*.72,i*.15,e*1.44,i*.55,i*.28),n.fillStyle="#6cc6ee",n.fill(),n.beginPath(),n.arc(e*.95,-i*1.15,Math.max(1.1,t*.18),0,6.3),n.fillStyle="#fff",n.fill(),de(n,t);return}if(n.beginPath(),n.roundRect(-e,-i,e*2,i*2,i*.55),n.fillStyle="#bfe9ff",n.fill(),de(n,t),n.beginPath(),n.roundRect(-e*.6,-i*.55,e*1.2,i*.45,i*.3),n.fillStyle="rgba(255,255,255,.9)",n.fill(),t>12)for(let[s,a,o]of[[e*.95,-i*1.25,t*.1],[e*1.25,-i*.55,t*.07]])n.beginPath(),n.arc(s,a,o,0,6.3),n.fillStyle="rgba(210,245,255,.95)",n.fill(),de(n,t)}function nd(n,t){let e=t*(t<=12?.46:.42),i=t*(t<=12?.2:.16),s=t<=12?2:5;n.beginPath(),n.roundRect(-e,-i*2.1,e*2,i*1.5,i*.6),n.fillStyle="#9b6bd6",n.fill(),de(n,t);for(let a=0;a<s;a++){let o=-e*.55+a*(e*1.1)/(s-1);n.beginPath(),n.roundRect(o-i*.42,-i*.75,i*(t<=12?.84:.68),i*(t<=12?2.5:2.9),i*.3),n.fillStyle="#9b6bd6",n.fill(),de(n,t)}}function id(n,t){let e=t*.3,i=t*.42;n.beginPath(),n.moveTo(0,-i*1.35),n.bezierCurveTo(e*.95,-i*.35,e,i*.35,0,i),n.bezierCurveTo(-e,i*.35,-e*.95,-i*.35,0,-i*1.35),n.closePath(),n.fillStyle="#5cc8f0",n.fill(),de(n,t),t>14&&(n.beginPath(),n.ellipse(-e*.32,i*.2,e*.2,i*.28,-.3,0,6.3),n.fillStyle="rgba(255,255,255,.8)",n.fill())}var sd={heart:Zu,blossom:Ju,tulip:Qu,rose:$u,sparkle:td,soap:ed,comb:nd,drop:id};function hn(n,t,e,i,s){let a=sd[t];return a?(n.save(),n.translate(e,i),a(n,s),n.restore(),!0):!1}var rd=new Map(ln.map(n=>[n.id,n]));var xn=(n,t)=>{let e=parseInt(n.slice(1),16),i=e>>16,s=e>>8&255,a=e&255;return i=Math.max(0,Math.min(255,Math.round(i*t))),s=Math.max(0,Math.min(255,Math.round(s*t))),a=Math.max(0,Math.min(255,Math.round(a*t))),`rgb(${i},${s},${a})`},Je=(n,t,e,i,s,a)=>{let o=n.createLinearGradient(t,e,i,s);return o.addColorStop(0,xn(a,1.18)),o.addColorStop(.55,a),o.addColorStop(1,xn(a,.78)),o};function Mi(n,t,e,i,s,a,o={}){var gt;let r=Z=>Z*i,l=(gt=o.turn)!=null?gt:0,c=Math.cos(l*Math.PI*.5),h=s.outfit||{},u=Z=>h[Z]?rd.get(h[Z]):null,p=Math.sin(a*2)*i*.5,d=o.walk?Math.sin(a*8):0;n.save(),n.translate(t+p*.2,e+(o.walk?Math.abs(Math.sin(a*8))*i*-1.2:0)),n.scale(c||.05,1);let m=s.skin||"#ffe0c8",x=s.hairColor||"#7a4a2a";n.fillStyle=Je(n,-r(20),0,r(20),r(80),x);let g=s.hairStyle||"long";if(g==="long"||g==="wavy"){if(n.beginPath(),n.ellipse(0,r(36),r(24),r(42),0,0,6.3),n.fill(),g==="wavy")for(let Z=0;Z<6;Z++)n.beginPath(),n.arc(r(-22+Z*8.8),r(72+Z%2*3),r(5.5),0,6.3),n.fill()}else if(g==="curly"){n.beginPath(),n.ellipse(0,r(32),r(28),r(36),0,0,6.3),n.fill();for(let Z=0;Z<9;Z++)n.beginPath(),n.arc(r(-26+Z*6.5),r(66+Z%2*4),r(6.5),0,6.3),n.fill()}else if(g==="pony")n.beginPath(),n.ellipse(r(26),r(46+d*3),r(9),r(26),.3+d*.15,0,6.3),n.fill();else if(g==="braid")for(let Z=0;Z<7;Z++)n.beginPath(),n.arc(r(-3+Z%2*3),r(56+Z*6),r(5.2),0,6.3),n.fill();else if(g==="pigtails")for(let Z of[-1,1])n.beginPath(),n.ellipse(Z*r(24),r(44),r(8),r(22),Z*.2,0,6.3),n.fill();n.fillStyle=Je(n,0,0,r(8),0,m);let f=Z=>{n.save(),n.translate(Z*r(21),r(62)),n.rotate(Z*(.12+(o.walk?d*.35*Z:0))+(o.wave&&Z>0?-2.3+Math.sin(a*9)*.4:0)),n.beginPath(),n.roundRect(-r(5),0,r(10),r(46),r(5)),n.fill(),n.restore()};f(-1),f(1);let b=Z=>{n.save(),n.translate(Z*r(6),r(142)),n.rotate(o.walk?-d*.28*Z:0),n.beginPath(),n.roundRect(-r(4.5),0,r(9),r(56),r(4.5)),n.fill(),n.restore()};b(-1),b(1);let M=u("dress"),I=u("top"),P=u("bottom"),E=(Z,_t)=>{n.fillStyle=Je(n,-r(30),r(60),r(30),r(180),Z),n.strokeStyle="rgba(0,0,0,.14)",n.lineWidth=r(.8),n.beginPath(),_t(),n.closePath(),n.fill(),n.stroke()},q=Z=>E(Z,()=>{n.moveTo(-r(17),r(58)),n.lineTo(r(17),r(58)),n.lineTo(r(16),r(100)),n.lineTo(-r(16),r(100))});if(M){let Z=M.color,_t=M.style;if(E(Z,()=>{_t==="gown"?(n.moveTo(-r(16),r(58)),n.lineTo(r(16),r(58)),n.lineTo(r(19),r(100)),n.lineTo(r(46),r(204)),n.quadraticCurveTo(0,r(218),-r(46),r(204)),n.lineTo(-r(19),r(100))):_t==="ball"?(n.moveTo(-r(16),r(58)),n.lineTo(r(16),r(58)),n.lineTo(r(18),r(96)),n.bezierCurveTo(r(70),r(120),r(70),r(190),r(52),r(208)),n.quadraticCurveTo(0,r(222),-r(52),r(208)),n.bezierCurveTo(-r(70),r(190),-r(70),r(120),-r(18),r(96))):_t==="mermaid"?(n.moveTo(-r(16),r(58)),n.lineTo(r(16),r(58)),n.lineTo(r(17),r(120)),n.quadraticCurveTo(r(20),r(168),r(40),r(206)),n.quadraticCurveTo(0,r(194),-r(40),r(206)),n.quadraticCurveTo(-r(20),r(168),-r(17),r(120))):_t==="mini"?(n.moveTo(-r(16),r(58)),n.lineTo(r(16),r(58)),n.lineTo(r(18),r(100)),n.lineTo(r(30),r(138)),n.lineTo(-r(30),r(138)),n.lineTo(-r(18),r(100))):_t==="wrap"?(n.moveTo(-r(16),r(58)),n.lineTo(r(16),r(58)),n.lineTo(r(18),r(104)),n.lineTo(r(34),r(160)),n.lineTo(-r(34),r(160)),n.lineTo(-r(18),r(104))):(n.moveTo(-r(16),r(58)),n.lineTo(r(16),r(58)),n.lineTo(r(18),r(100)),n.lineTo(r(38),r(174)),n.lineTo(-r(38),r(174)),n.lineTo(-r(18),r(100)))}),n.fillStyle="rgba(255,255,255,.35)",n.beginPath(),n.ellipse(-r(5),r(80),r(8),r(12),0,0,6.3),n.fill(),n.strokeStyle=xn(Z,.7),n.lineWidth=r(1.2),n.beginPath(),n.moveTo(-r(16),r(100)),n.lineTo(r(16),r(100)),n.stroke(),_t==="ball"||_t==="gown"){n.fillStyle="rgba(255,255,255,.7)";for(let j=0;j<9;j++)n.beginPath(),n.arc(r(-20+j*11%40),r(120+j*17%70),r(1.4),0,6.3),n.fill()}}else{if(P){let Z=P.color;E(Z,()=>{let _t=P.style;_t==="skirt"?(n.moveTo(-r(17),r(98)),n.lineTo(r(17),r(98)),n.lineTo(r(28),r(134)),n.lineTo(-r(28),r(134))):_t==="longskirt"?(n.moveTo(-r(17),r(98)),n.lineTo(r(17),r(98)),n.lineTo(r(34),r(180)),n.lineTo(-r(34),r(180))):_t==="pleat"?(n.moveTo(-r(17),r(98)),n.lineTo(r(17),r(98)),n.lineTo(r(30),r(140)),n.lineTo(-r(30),r(140))):_t==="shorts"?(n.moveTo(-r(17),r(98)),n.lineTo(r(17),r(98)),n.lineTo(r(19),r(128)),n.lineTo(r(2),r(128)),n.lineTo(0,r(112)),n.lineTo(-r(2),r(128)),n.lineTo(-r(19),r(128))):(n.moveTo(-r(17),r(98)),n.lineTo(r(17),r(98)),n.lineTo(r(15),r(196)),n.lineTo(r(2),r(196)),n.lineTo(0,r(120)),n.lineTo(-r(2),r(196)),n.lineTo(-r(15),r(196)))})}else E("#f0c0d0",()=>{n.moveTo(-r(17),r(98)),n.lineTo(r(17),r(98)),n.lineTo(r(21),r(128)),n.lineTo(-r(21),r(128))});if(I){if(q(I.color),I.style==="hoodie"&&(n.fillStyle=xn(I.color,.85),n.beginPath(),n.ellipse(0,r(58),r(14),r(5),0,0,6.3),n.fill()),I.style==="sweater"){n.strokeStyle=xn(I.color,.75),n.lineWidth=r(.9);for(let Z=0;Z<4;Z++)n.beginPath(),n.moveTo(-r(16),r(66+Z*8)),n.lineTo(r(16),r(66+Z*8)),n.stroke()}n.fillStyle="rgba(255,255,255,.3)",n.beginPath(),n.ellipse(-r(5),r(76),r(7),r(10),0,0,6.3),n.fill()}else q("#ffd8e8")}let R=u("shoes");if(R){n.fillStyle=Je(n,0,r(196),0,r(210),R.color),n.strokeStyle="rgba(0,0,0,.25)",n.lineWidth=r(.8);for(let Z of[-1,1])n.save(),n.translate(Z*r(6),r(198)-(o.walk?d*Z*3:0)),n.beginPath(),R.style==="boots"?n.roundRect(-r(6),-r(14),r(13),r(24),r(3)):n.roundRect(-r(7),0,r(15),r(10),r(4)),n.fill(),n.stroke(),(R.style==="heels"||R.style==="crystal")&&(n.fillStyle=R.color,n.fillRect(r(3),r(8),r(2.5),r(6))),n.restore()}n.fillStyle=Je(n,0,r(40),r(8),r(58),m),n.fillRect(-r(4),r(46),r(8),r(12)),n.fillStyle=Je(n,-r(20),r(10),r(20),r(52),m),n.beginPath(),n.ellipse(0,r(30),r(20),r(23),0,0,6.3),n.fill();let A=s.blush;A&&(n.fillStyle=A,n.globalAlpha=.5,n.beginPath(),n.ellipse(-r(12),r(38),r(5),r(3.4),0,0,6.3),n.ellipse(r(12),r(38),r(5),r(3.4),0,0,6.3),n.fill(),n.globalAlpha=1);let y=s.shadow;y&&(n.fillStyle=y,n.globalAlpha=.75,n.beginPath(),n.ellipse(-r(8),r(26.5),r(6.6),r(3.8),0,0,6.3),n.ellipse(r(8),r(26.5),r(6.6),r(3.8),0,0,6.3),n.fill(),n.globalAlpha=1),n.fillStyle="#fff",n.beginPath(),n.ellipse(-r(8),r(30),r(5),r(4.6),0,0,6.3),n.ellipse(r(8),r(30),r(5),r(4.6),0,0,6.3),n.fill();let C=Math.sin(a*1.3)>.985||o.blink,V=s.eye||"#4a2a1a";n.fillStyle=V,n.beginPath(),n.arc(-r(8),r(30.5),r(C?.1:3.3),0,6.3),n.arc(r(8),r(30.5),r(C?.1:3.3),0,6.3),n.fill(),n.fillStyle="#111",n.beginPath(),n.arc(-r(8),r(30.6),r(C?.05:1.6),0,6.3),n.arc(r(8),r(30.6),r(C?.05:1.6),0,6.3),n.fill(),n.fillStyle="#fff",n.beginPath(),n.arc(-r(7),r(29.3),r(1.1),0,6.3),n.arc(r(9),r(29.3),r(1.1),0,6.3),n.fill(),n.strokeStyle="#3a2a3a",n.lineWidth=r(s.lash==="glam"?1.5:s.lash==="long"?1.2:.9);let L=s.lash==="glam"?3:s.lash==="wing"||s.lash==="long"?2:1;for(let Z of[-1,1]){n.beginPath();for(let _t=0;_t<L;_t++)n.moveTo(Z*r(12.5),r(27+_t*1.6)),n.lineTo(Z*r(14.5+_t*.8),r(25-_t*1.2));n.stroke()}n.strokeStyle="rgba(120,70,50,.5)",n.lineWidth=r(.8),n.beginPath(),n.moveTo(0,r(34)),n.quadraticCurveTo(r(1.5),r(37),-r(.5),r(37.5)),n.stroke();let U=s.lips||"#d88a8a";if(n.fillStyle=Je(n,0,r(42),0,r(49),U),n.beginPath(),n.moveTo(-r(5),r(44)),n.quadraticCurveTo(0,r(41.5),r(5),r(44)),n.quadraticCurveTo(0,r(o.smile?50:48.5),-r(5),r(44)),n.fill(),n.fillStyle=Je(n,-r(22),r(0),r(22),r(30),x),n.beginPath(),n.ellipse(0,r(15),r(22),r(13),0,Math.PI,0),n.fill(),n.beginPath(),n.ellipse(-r(19),r(26),r(5),r(13),.1,0,6.3),n.ellipse(r(19),r(26),r(5),r(13),-.1,0,6.3),n.fill(),g==="bun"&&(n.beginPath(),n.arc(0,r(2),r(9),0,6.3),n.fill()),g==="bob"&&(n.beginPath(),n.roundRect(-r(23),r(14),r(46),r(36),r(14)),n.globalCompositeOperation="destination-over",n.fill(),n.globalCompositeOperation="source-over"),s.nails){n.fillStyle=s.nails;for(let Z of[-1,1])n.beginPath(),n.ellipse(Z*r(24),r(108),r(2.2),r(1.6),0,0,6.3),n.fill()}let X=u("neck");if(X)if(n.strokeStyle=X.color,n.fillStyle=X.color,n.lineWidth=r(1.2),X.style==="pearls")for(let Z=0;Z<9;Z++){let _t=Math.PI*(.15+Z*.088);n.beginPath(),n.arc(r(Math.cos(_t)*11),r(53+Math.sin(_t)*7),r(1.6),0,6.3),n.fill()}else n.beginPath(),n.arc(0,r(50),r(10),.2,Math.PI-.2),n.stroke(),n.font=`${r(7)}px Tajawal, system-ui`,n.textAlign="center",X.style==="heart"&&hn(n,"heart",0,r(64),r(7)),X.style==="star"&&n.fillText("\u2B50",0,r(64));let T=u("ears");if(T){n.fillStyle=T.color,n.strokeStyle=T.color,n.lineWidth=r(1);for(let Z of[-1,1])T.style==="hoops"?(n.beginPath(),n.arc(Z*r(20),r(42),r(3),0,6.3),n.stroke()):T.style==="drops"?(n.beginPath(),n.moveTo(Z*r(20),r(40)),n.lineTo(Z*r(20),r(50)),n.stroke(),n.beginPath(),n.arc(Z*r(20),r(51),r(1.8),0,6.3),n.fill()):(n.beginPath(),n.arc(Z*r(20),r(41),r(1.8),0,6.3),n.fill())}let N=u("wrist");if(N){n.strokeStyle=N.color,n.lineWidth=r(2);for(let Z of[-1,1])n.beginPath(),n.ellipse(Z*r(24),r(104),r(4),r(1.5),0,0,6.3),n.stroke()}let D=u("bag");if(D){n.fillStyle=Je(n,0,r(100),0,r(120),D.color),n.strokeStyle=xn(D.color,.6),n.lineWidth=r(1);let Z=r(30);n.beginPath(),n.roundRect(Z-r(7),r(104),r(16),r(13),r(3)),n.fill(),n.stroke(),n.beginPath(),n.arc(Z+r(1),r(104),r(6),Math.PI,0),n.stroke()}let tt=u("head");tt&&ad(n,tt,r);let st=u("face");if(st){n.strokeStyle=st.color,n.fillStyle=st.colorName==="black"?"rgba(20,20,30,.85)":"rgba(255,120,170,.65)",n.lineWidth=r(1);for(let Z of[-1,1])n.beginPath(),st.style==="heartglasses"?n.arc(Z*r(8)-r(2),r(29),r(5),0,6.3):n.roundRect(Z*r(8)-r(6),r(25),r(12),r(9),r(3)),n.fill(),n.stroke();n.beginPath(),n.moveTo(-r(3),r(29)),n.lineTo(r(3),r(29)),n.stroke()}n.restore()}function ad(n,t,e){let i=t.color;if(n.save(),t.style==="crown")n.fillStyle=Je(n,0,e(-6),0,e(12),i),n.strokeStyle=xn(i,.6),n.lineWidth=e(.8),n.beginPath(),n.moveTo(-e(14),e(12)),n.lineTo(-e(14),e(0)),n.lineTo(-e(7),e(7)),n.lineTo(0,e(-5)),n.lineTo(e(7),e(7)),n.lineTo(e(14),e(0)),n.lineTo(e(14),e(12)),n.closePath(),n.fill(),n.stroke(),n.fillStyle="#ff4a7a",n.beginPath(),n.arc(0,e(8),e(2.2),0,6.3),n.fill();else if(t.style==="tiara")n.strokeStyle=i,n.lineWidth=e(1.8),n.beginPath(),n.arc(0,e(14),e(14),Math.PI*1.15,Math.PI*1.85),n.stroke(),n.fillStyle="#7ad8ff",n.beginPath(),n.arc(0,e(0),e(2.4),0,6.3),n.fill();else if(t.style==="bow")n.fillStyle=i,n.beginPath(),n.moveTo(e(14),e(8)),n.lineTo(e(26),e(2)),n.lineTo(e(26),e(14)),n.closePath(),n.moveTo(e(14),e(8)),n.lineTo(e(2),e(2)),n.lineTo(e(2),e(14)),n.closePath(),n.fill();else if(t.style==="sunhat")n.fillStyle="#f0d890",n.strokeStyle="#b8984a",n.beginPath(),n.ellipse(0,e(12),e(34),e(8),0,0,6.3),n.fill(),n.stroke(),n.beginPath(),n.ellipse(0,e(6),e(16),e(10),0,Math.PI,0),n.fill(),n.stroke(),n.fillStyle=i,n.fillRect(-e(16),e(6),e(32),e(3));else if(t.style==="flowers"){n.font=`${e(9)}px Tajawal, system-ui`,n.textAlign="center";for(let s of[-16,-8,0,8,16])hn(n,["blossom","tulip","rose","tulip","blossom"][(s+16)/8],e(s),e(14+Math.abs(s)*.3),e(9))}else t.style==="veil"?(n.fillStyle="rgba(255,255,255,.55)",n.strokeStyle="rgba(200,200,220,.7)",n.beginPath(),n.moveTo(-e(8),e(10)),n.quadraticCurveTo(-e(50),e(90),-e(44),e(190)),n.lineTo(e(44),e(190)),n.quadraticCurveTo(e(50),e(90),e(8),e(10)),n.closePath(),n.fill(),n.stroke()):t.style==="beanie"&&(n.fillStyle=i,n.beginPath(),n.ellipse(0,e(12),e(22),e(16),0,Math.PI,0),n.fill(),n.fillRect(-e(22),e(10),e(44),e(6)),n.fillStyle="#fff",n.beginPath(),n.arc(0,e(-4),e(4),0,6.3),n.fill());n.restore()}function Zs(n,t,e,i,s,a,o={}){let r=s.base,l=Math.sin(a*4)*i*.03*(o.happy?3:1);n.save(),n.translate(t,e+l);let c=(d,m,x,g,f)=>{n.fillStyle=Je(n,d-x,m-g,d+x,m+g,f),n.beginPath(),n.ellipse(d*i,m*i,x*i,g*i,0,0,6.3),n.fill()};n.fillStyle="rgba(0,0,0,.12)",n.beginPath(),n.ellipse(0,i*.72,i*.6,i*.12,0,0,6.3),n.fill(),c(0,.35,.55,.42,r);for(let d of[-1,1])c(d*.3,.72,.14,.1,xn(r,.9));let h=s.ear;for(let d of[-1,1])n.fillStyle=s.id==="panda"?"#222":xn(r,.82),n.beginPath(),h==="floppy"?n.ellipse(d*i*.42,-i*.12,i*.14,i*.3,d*.3,0,6.3):h==="long"?n.ellipse(d*i*.2,-i*.78,i*.12,i*.34,d*.1,0,6.3):h==="round"?n.arc(d*i*.36,-i*.38,i*.15,0,6.3):(n.moveTo(d*i*.45,-i*.2),n.lineTo(d*i*.3,-i*.7),n.lineTo(d*i*.1,-i*.3),n.closePath()),n.fill();if(c(0,-.1,.5,.45,r),s.id==="panda"){n.fillStyle="#222";for(let d of[-1,1])n.beginPath(),n.ellipse(d*i*.2,-i*.12,i*.12,i*.15,d*.4,0,6.3),n.fill()}s.id==="pony"&&(n.fillStyle="#ff8ac8",n.beginPath(),n.ellipse(0,-i*.5,i*.3,i*.16,0,Math.PI,0),n.fill());let u=Math.sin(a*1.1+s.cost)>.97;n.fillStyle="#fff";for(let d of[-1,1])n.beginPath(),n.ellipse(d*i*.2,-i*.12,i*.1,u?i*.01:i*.12,0,0,6.3),n.fill();n.fillStyle="#222";for(let d of[-1,1])n.beginPath(),n.arc(d*i*.2,-i*.1,u?.2:i*.06,0,6.3),n.fill();n.fillStyle="#ff7a9a",n.beginPath(),n.ellipse(0,i*.02,i*.06,i*.045,0,0,6.3),n.fill(),n.strokeStyle="#a04a5a",n.lineWidth=i*.02,n.beginPath(),n.arc(0,i*.04,i*(o.sad?.05:.1),o.sad?Math.PI*1.1:.15,o.sad?Math.PI*1.9:Math.PI-.15),n.stroke(),o.happy&&(n.fillStyle="#ff6a9a",n.font=`${i*.3}px Tajawal, system-ui`,n.textAlign="center",hn(n,"heart",i*.5,-i*.5-a*40%i*.4,i*.3));let p=o.outfit;if(p==="bow")n.fillStyle="#ff4a8a",n.beginPath(),n.moveTo(i*.2,-i*.5),n.lineTo(i*.42,-i*.6),n.lineTo(i*.42,-i*.4),n.closePath(),n.moveTo(i*.2,-i*.5),n.lineTo(0,-i*.6),n.lineTo(0,-i*.4),n.closePath(),n.fill();else if(p==="hat")n.fillStyle="#7a4ad8",n.beginPath(),n.moveTo(-i*.25,-i*.5),n.lineTo(0,-i*.95),n.lineTo(i*.25,-i*.5),n.closePath(),n.fill();else if(p==="scarf")n.fillStyle="#e8344a",n.fillRect(-i*.45,i*.2,i*.9,i*.1),n.fillRect(i*.2,i*.2,i*.1,i*.3);else if(p==="crown")n.fillStyle="#ffd23a",n.beginPath(),n.moveTo(-i*.2,-i*.52),n.lineTo(-i*.2,-i*.7),n.lineTo(-i*.1,-i*.6),n.lineTo(0,-i*.76),n.lineTo(i*.1,-i*.6),n.lineTo(i*.2,-i*.7),n.lineTo(i*.2,-i*.52),n.closePath(),n.fill();else if(p==="glasses"){n.strokeStyle="#222",n.lineWidth=i*.025;for(let d of[-1,1])n.beginPath(),n.arc(d*i*.2,-i*.1,i*.12,0,6.3),n.stroke()}n.restore()}var pa={},od={palace:"palace",map:"palace",shop:"studio",studio:"studio",salon:"salon",pets:"pets",house:"house",runway:"runway"};function Rc(n,t,e,i,s){let a=pa[od[i]];if(a){let l=Math.max(t/a.naturalWidth,e/a.naturalHeight),c=a.naturalWidth*l,h=a.naturalHeight*l;n.drawImage(a,(t-c)/2,(e-h)/2,c,h),n.fillStyle="rgba(255,240,250,.14)",n.fillRect(0,0,t,e),n.font="26px Tajawal, system-ui",n.textAlign="center";for(let u=0;u<6;u++){let p=["sparkle","heart","star"][u%3];n.globalAlpha=.55,p==="star"?n.fillText("\u2B50",t*(.12+u*.15),e*(.08+.03*Math.sin(s*2+u))):hn(n,p,t*(.12+u*.15),e*(.08+.03*Math.sin(s*2+u)),26)}n.globalAlpha=1;return}let o=n.createLinearGradient(0,0,0,e),r={palace:["#ffd8f0","#d8a8f0"],studio:["#ffe4f2","#f8b8d8"],salon:["#e8d8ff","#ffb8d8"],pets:["#c8f0ff","#a8e8a0"],house:["#fff0f8","#ffd0e8"],runway:["#2a1a5a","#6a2a9a"],map:["#a8e8ff","#a8f0a8"],shop:["#fff0c8","#ffc8e8"]}[i]||["#ffd8f0","#d8a8f0"];if(o.addColorStop(0,r[0]),o.addColorStop(1,r[1]),n.fillStyle=o,n.fillRect(0,0,t,e),i==="palace"||i==="map"){n.fillStyle="rgba(255,255,255,.55)";for(let l of[.12,.3,.7,.88])n.fillRect(t*l-22,e*.15,44,e*.4),n.beginPath(),n.moveTo(t*l-28,e*.15),n.lineTo(t*l,e*.04),n.lineTo(t*l+28,e*.15),n.fill()}if(i==="runway"){for(let l=0;l<14;l++)n.fillStyle=`rgba(255,255,255,${.04+l%3*.03})`,n.beginPath(),n.moveTo(t*(l/14),0),n.lineTo(t*(l/14)+40,0),n.lineTo(t*.5+(l-7)*8,e),n.closePath(),n.fill();n.fillStyle="#ff8ad8",n.beginPath(),n.moveTo(t*.38,e*.2),n.lineTo(t*.62,e*.2),n.lineTo(t*.92,e),n.lineTo(t*.08,e),n.closePath(),n.fill()}n.font="26px Tajawal, system-ui",n.textAlign="center";for(let l=0;l<9;l++){let c=["sparkle","heart","star"][l%3];n.globalAlpha=.6,c==="star"?n.fillText("\u2B50",t*(.08+l*.105),e*(.1+.03*Math.sin(s*2+l))):hn(n,c,t*(.08+l*.105),e*(.1+.03*Math.sin(s*2+l)),26)}n.globalAlpha=1}function qc(n,t,e,i,s,a,o){n.save(),n.translate(t,e),o&&n.scale(-1,1),n.fillStyle="rgba(0,0,0,.12)",n.beginPath(),n.ellipse(0,i*.42,i*.42,i*.1,0,0,6.3),n.fill(),a&&(n.fillStyle=a,n.globalAlpha=.5,n.beginPath(),n.arc(0,0,i*.46,0,6.3),n.fill(),n.globalAlpha=1),n.font=`${i*.85}px Tajawal, system-ui`,n.textAlign="center",n.textBaseline="middle",n.fillText(s,0,0),n.restore()}var xl="170";var ld=0,Vc=1,cd=2;var Dh=1,hd=2,Mn=3,jn=0,qe=1,Ge=2,Xn=0,Oi=1,Pc=2,Lc=3,Uc=4,ud=5,hi=100,dd=101,fd=102,pd=103,gd=104,md=200,Ad=201,yd=202,xd=203,Ka=204,Za=205,vd=206,Cd=207,Id=208,_d=209,bd=210,Md=211,Sd=212,wd=213,Ed=214,Ja=0,Qa=1,$a=2,Wi=3,to=4,eo=5,no=6,io=7,Nh=0,Td=1,Rd=2,Yn=0,qd=1,Vd=2,Pd=3,vl=4,Ld=5,Ud=6,Dd=7;var kh=300,Xi=301,Yi=302,so=303,ro=304,Zr=306,ao=1e3,fi=1001,oo=1002,nn=1003,Nd=1004;var Js=1005;var dn=1006,ga=1007;var pi=1008;var Rn=1009,Fh=1010,Bh=1011,Is=1012,Cl=1013,gi=1014,wn=1015,Ts=1016,Il=1017,_l=1018,ji=1020,Oh=35902,zh=1021,Gh=1022,en=1023,Hh=1024,Wh=1025,zi=1026,Ki=1027,Xh=1028,bl=1029,Yh=1030,Ml=1031;var Sl=1033,vr=33776,Cr=33777,Ir=33778,_r=33779,lo=35840,co=35841,ho=35842,uo=35843,fo=36196,po=37492,go=37496,mo=37808,Ao=37809,yo=37810,xo=37811,vo=37812,Co=37813,Io=37814,_o=37815,bo=37816,Mo=37817,So=37818,wo=37819,Eo=37820,To=37821,br=36492,Ro=36494,qo=36495,jh=36283,Vo=36284,Po=36285,Lo=36286;var Mr=2300,Uo=2301,ma=2302,Dc=2400,Nc=2401,kc=2402;var kd=3200,Fd=3201;var Kh=0,Bd=1,Wn="",Te="srgb",es="srgb-linear",Jr="linear",Qt="srgb";var Si=7680;var Fc=519,Od=512,zd=513,Gd=514,Zh=515,Hd=516,Wd=517,Xd=518,Yd=519,Bc=35044;var Oc="300 es",En=2e3,Sr=2001,Kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let a=0,o=s.length;a<o;a++)s[a].call(this,t);t.target=null}}},ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Aa=Math.PI/180,Do=180/Math.PI;function Rs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ve[n&255]+ve[n>>8&255]+ve[n>>16&255]+ve[n>>24&255]+"-"+ve[t&255]+ve[t>>8&255]+"-"+ve[t>>16&15|64]+ve[t>>24&255]+"-"+ve[e&63|128]+ve[e>>8&255]+"-"+ve[e>>16&255]+ve[e>>24&255]+ve[i&255]+ve[i>>8&255]+ve[i>>16&255]+ve[i>>24&255]).toLowerCase()}function ye(n,t,e){return Math.max(t,Math.min(e,n))}function jd(n,t){return(n%t+t)%t}function ya(n,t,e){return(1-e)*n+e*t}function ds(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ee(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var mt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),a=this.x-t.x,o=this.y-t.y;return this.x=a*i-o*s+t.x,this.y=a*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Lt=class n{constructor(t,e,i,s,a,o,r,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,a,o,r,l,c)}set(t,e,i,s,a,o,r,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=r,h[3]=e,h[4]=a,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,a=this.elements,o=i[0],r=i[3],l=i[6],c=i[1],h=i[4],u=i[7],p=i[2],d=i[5],m=i[8],x=s[0],g=s[3],f=s[6],b=s[1],M=s[4],I=s[7],P=s[2],E=s[5],q=s[8];return a[0]=o*x+r*b+l*P,a[3]=o*g+r*M+l*E,a[6]=o*f+r*I+l*q,a[1]=c*x+h*b+u*P,a[4]=c*g+h*M+u*E,a[7]=c*f+h*I+u*q,a[2]=p*x+d*b+m*P,a[5]=p*g+d*M+m*E,a[8]=p*f+d*I+m*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*r*c-i*a*h+i*r*l+s*a*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8],u=h*o-r*c,p=r*l-h*a,d=c*a-o*l,m=e*u+i*p+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(r*i-s*o)*x,t[3]=p*x,t[4]=(h*e-s*l)*x,t[5]=(s*a-r*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*a)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,a,o,r){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*o+c*r)+o+t,-s*c,s*l,-s*(-c*o+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(xa.makeScale(t,e)),this}rotate(t){return this.premultiply(xa.makeRotation(-t)),this}translate(t,e){return this.premultiply(xa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},xa=new Lt;function Jh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function wr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Kd(){let n=wr("canvas");return n.style.display="block",n}var zc={};function As(n){n in zc||(zc[n]=!0,console.warn(n))}function Zd(n,t,e){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}function Jd(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Qd(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Wt={enabled:!0,workingColorSpace:es,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Qt&&(n.r=Tn(n.r),n.g=Tn(n.g),n.b=Tn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Qt&&(n.r=Gi(n.r),n.g=Gi(n.g),n.b=Gi(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Wn?Jr:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Tn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Gi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Gc=[.64,.33,.3,.6,.15,.06],Hc=[.2126,.7152,.0722],Wc=[.3127,.329],Xc=new Lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yc=new Lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Wt.define({[es]:{primaries:Gc,whitePoint:Wc,transfer:Jr,toXYZ:Xc,fromXYZ:Yc,luminanceCoefficients:Hc,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:Gc,whitePoint:Wc,transfer:Qt,toXYZ:Xc,fromXYZ:Yc,luminanceCoefficients:Hc,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}});var wi,No=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{wi===void 0&&(wi=wr("canvas")),wi.width=t.width,wi.height=t.height;let i=wi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=wi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=wr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let o=0;o<a.length;o++)a[o]=Tn(a[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Tn(e[i]/255)*255):e[i]=Tn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$d=0,Er=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Rs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let o=0,r=s.length;o<r;o++)s[o].isDataTexture?a.push(va(s[o].image)):a.push(va(s[o]))}else a=va(s);i.url=a}return e||(t.images[this.uuid]=i),i}};function va(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?No.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var tf=0,We=class n extends Kn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=fi,s=fi,a=dn,o=pi,r=en,l=Rn,c=n.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Rs(),this.name="",this.source=new Er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=o,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ao:t.x=t.x-Math.floor(t.x);break;case fi:t.x=t.x<0?0:1;break;case oo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ao:t.y=t.y-Math.floor(t.y);break;case fi:t.y=t.y<0?0:1;break;case oo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=kh;We.DEFAULT_ANISOTROPY=1;var oe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,a=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*a,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*a,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*a,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,a,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],d=l[5],m=l[9],x=l[2],g=l[6],f=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,I=(d+1)/2,P=(f+1)/2,E=(h+p)/4,q=(u+x)/4,R=(m+g)/4;return M>I&&M>P?M<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(M),s=E/i,a=q/i):I>P?I<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(I),i=E/s,a=R/s):P<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(P),i=q/a,s=R/a),this.set(i,s,a,e),this}let b=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(p-h)*(p-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(u-x)/b,this.z=(p-h)/b,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ko=class extends Kn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new We(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let r=0;r<o;r++)this.textures[r]=a.clone(),this.textures[r].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Er(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends ko{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Tr=class extends We{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fo=class extends We{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,a,o,r){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],p=a[o+0],d=a[o+1],m=a[o+2],x=a[o+3];if(r===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(r===1){t[e+0]=p,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==p||c!==d||h!==m){let g=1-r,f=l*p+c*d+h*m+u*x,b=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){let P=Math.sqrt(M),E=Math.atan2(P,f*b);g=Math.sin(g*E)/P,r=Math.sin(r*E)/P}let I=r*b;if(l=l*g+p*I,c=c*g+d*I,h=h*g+m*I,u=u*g+x*I,g===1-r){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,a,o){let r=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=a[o],p=a[o+1],d=a[o+2],m=a[o+3];return t[e]=r*m+h*u+l*d-c*p,t[e+1]=l*m+h*p+c*u-r*d,t[e+2]=c*m+h*d+r*p-l*u,t[e+3]=h*m-r*u-l*p-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,a=t._z,o=t._order,r=Math.cos,l=Math.sin,c=r(i/2),h=r(s/2),u=r(a/2),p=l(i/2),d=l(s/2),m=l(a/2);switch(o){case"XYZ":this._x=p*h*u+c*d*m,this._y=c*d*u-p*h*m,this._z=c*h*m+p*d*u,this._w=c*h*u-p*d*m;break;case"YXZ":this._x=p*h*u+c*d*m,this._y=c*d*u-p*h*m,this._z=c*h*m-p*d*u,this._w=c*h*u+p*d*m;break;case"ZXY":this._x=p*h*u-c*d*m,this._y=c*d*u+p*h*m,this._z=c*h*m+p*d*u,this._w=c*h*u-p*d*m;break;case"ZYX":this._x=p*h*u-c*d*m,this._y=c*d*u+p*h*m,this._z=c*h*m-p*d*u,this._w=c*h*u+p*d*m;break;case"YZX":this._x=p*h*u+c*d*m,this._y=c*d*u+p*h*m,this._z=c*h*m-p*d*u,this._w=c*h*u-p*d*m;break;case"XZY":this._x=p*h*u-c*d*m,this._y=c*d*u-p*h*m,this._z=c*h*m+p*d*u,this._w=c*h*u+p*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],a=e[8],o=e[1],r=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=i+r+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(a-c)*d,this._z=(o-s)*d}else if(i>r&&i>u){let d=2*Math.sqrt(1+i-r-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(a+c)/d}else if(r>u){let d=2*Math.sqrt(1+r-i-u);this._w=(a-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-r);this._w=(o-s)/d,this._x=(a+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,a=t._z,o=t._w,r=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*r+s*c-a*l,this._y=s*h+o*l+a*r-i*c,this._z=a*h+o*c+i*l-s*r,this._w=o*h-i*r-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,a=this._z,o=this._w,r=o*t._w+i*t._x+s*t._y+a*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=o,this._x=i,this._y=s,this._z=a,this;let l=1-r*r;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*a+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,r),u=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=o*u+this._w*p,this._x=i*u+this._x*p,this._y=s*u+this._y*p,this._z=a*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*s,this.y=a[1]*e+a[4]*i+a[7]*s,this.z=a[2]*e+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,a=t.elements,o=1/(a[3]*e+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*s+a[12])*o,this.y=(a[1]*e+a[5]*i+a[9]*s+a[13])*o,this.z=(a[2]*e+a[6]*i+a[10]*s+a[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,a=t.x,o=t.y,r=t.z,l=t.w,c=2*(o*s-r*i),h=2*(r*e-a*s),u=2*(a*i-o*e);return this.x=e+l*c+o*u-r*h,this.y=i+l*h+r*c-a*u,this.z=s+l*u+a*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s,this.y=a[1]*e+a[5]*i+a[9]*s,this.z=a[2]*e+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,a=t.z,o=e.x,r=e.y,l=e.z;return this.x=s*l-a*r,this.y=a*o-i*l,this.z=i*r-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ca.copy(this).projectOnVector(t),this.sub(Ca)}reflect(t){return this.sub(Ca.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ca=new O,jc=new Zn,mi=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Qe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Qe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Qe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let o=0,r=a.count;o<r;o++)t.isMesh===!0?t.getVertexPosition(o,Qe):Qe.fromBufferAttribute(a,o),Qe.applyMatrix4(t.matrixWorld),this.expandByPoint(Qe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qs.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qs.copy(i.boundingBox)),Qs.applyMatrix4(t.matrixWorld),this.union(Qs)}let s=t.children;for(let a=0,o=s.length;a<o;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qe),Qe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fs),$s.subVectors(this.max,fs),Ei.subVectors(t.a,fs),Ti.subVectors(t.b,fs),Ri.subVectors(t.c,fs),Fn.subVectors(Ti,Ei),Bn.subVectors(Ri,Ti),ii.subVectors(Ei,Ri);let e=[0,-Fn.z,Fn.y,0,-Bn.z,Bn.y,0,-ii.z,ii.y,Fn.z,0,-Fn.x,Bn.z,0,-Bn.x,ii.z,0,-ii.x,-Fn.y,Fn.x,0,-Bn.y,Bn.x,0,-ii.y,ii.x,0];return!Ia(e,Ei,Ti,Ri,$s)||(e=[1,0,0,0,1,0,0,0,1],!Ia(e,Ei,Ti,Ri,$s))?!1:(tr.crossVectors(Fn,Bn),e=[tr.x,tr.y,tr.z],Ia(e,Ei,Ti,Ri,$s))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},vn=[new O,new O,new O,new O,new O,new O,new O,new O],Qe=new O,Qs=new mi,Ei=new O,Ti=new O,Ri=new O,Fn=new O,Bn=new O,ii=new O,fs=new O,$s=new O,tr=new O,si=new O;function Ia(n,t,e,i,s){for(let a=0,o=n.length-3;a<=o;a+=3){si.fromArray(n,a);let r=s.x*Math.abs(si.x)+s.y*Math.abs(si.y)+s.z*Math.abs(si.z),l=t.dot(si),c=e.dot(si),h=i.dot(si);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>r)return!1}return!0}var ef=new mi,ps=new O,_a=new O,_s=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):ef.setFromPoints(t).getCenter(i);let s=0;for(let a=0,o=t.length;a<o;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ps.subVectors(t,this.center);let e=ps.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ps,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_a.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ps.copy(t.center).add(_a)),this.expandByPoint(ps.copy(t.center).sub(_a))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Cn=new O,ba=new O,er=new O,On=new O,Ma=new O,nr=new O,Sa=new O,Bo=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cn.copy(this.origin).addScaledVector(this.direction,e),Cn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ba.copy(t).add(e).multiplyScalar(.5),er.copy(e).sub(t).normalize(),On.copy(this.origin).sub(ba);let a=t.distanceTo(e)*.5,o=-this.direction.dot(er),r=On.dot(this.direction),l=-On.dot(er),c=On.lengthSq(),h=Math.abs(1-o*o),u,p,d,m;if(h>0)if(u=o*l-r,p=o*r-l,m=a*h,u>=0)if(p>=-m)if(p<=m){let x=1/h;u*=x,p*=x,d=u*(u+o*p+2*r)+p*(o*u+p+2*l)+c}else p=a,u=Math.max(0,-(o*p+r)),d=-u*u+p*(p+2*l)+c;else p=-a,u=Math.max(0,-(o*p+r)),d=-u*u+p*(p+2*l)+c;else p<=-m?(u=Math.max(0,-(-o*a+r)),p=u>0?-a:Math.min(Math.max(-a,-l),a),d=-u*u+p*(p+2*l)+c):p<=m?(u=0,p=Math.min(Math.max(-a,-l),a),d=p*(p+2*l)+c):(u=Math.max(0,-(o*a+r)),p=u>0?a:Math.min(Math.max(-a,-l),a),d=-u*u+p*(p+2*l)+c);else p=o>0?-a:a,u=Math.max(0,-(o*p+r)),d=-u*u+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ba).addScaledVector(er,p),d}intersectSphere(t,e){Cn.subVectors(t.center,this.origin);let i=Cn.dot(this.direction),s=Cn.dot(Cn)-i*i,a=t.radius*t.radius;if(s>a)return null;let o=Math.sqrt(a-s),r=i-o,l=i+o;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,a,o,r,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(a=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(a=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),i>o||a>s||((a>i||isNaN(i))&&(i=a),(o<s||isNaN(s))&&(s=o),u>=0?(r=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(r=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),i>l||r>s)||((r>i||i!==i)&&(i=r),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Cn)!==null}intersectTriangle(t,e,i,s,a){Ma.subVectors(e,t),nr.subVectors(i,t),Sa.crossVectors(Ma,nr);let o=this.direction.dot(Sa),r;if(o>0){if(s)return null;r=1}else if(o<0)r=-1,o=-o;else return null;On.subVectors(this.origin,t);let l=r*this.direction.dot(nr.crossVectors(On,nr));if(l<0)return null;let c=r*this.direction.dot(Ma.cross(On));if(c<0||l+c>o)return null;let h=-r*On.dot(Sa);return h<0?null:this.at(h/o,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class n{constructor(t,e,i,s,a,o,r,l,c,h,u,p,d,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,a,o,r,l,c,h,u,p,d,m,x,g)}set(t,e,i,s,a,o,r,l,c,h,u,p,d,m,x,g){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=a,f[5]=o,f[9]=r,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=p,f[3]=d,f[7]=m,f[11]=x,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/qi.setFromMatrixColumn(t,0).length(),a=1/qi.setFromMatrixColumn(t,1).length(),o=1/qi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,a=t.z,o=Math.cos(i),r=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){let p=o*h,d=o*u,m=r*h,x=r*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=p-x*c,e[9]=-r*l,e[2]=x-p*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,d=l*u,m=c*h,x=c*u;e[0]=p+x*r,e[4]=m*r-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-r,e[2]=d*r-m,e[6]=x+p*r,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,d=l*u,m=c*h,x=c*u;e[0]=p-x*r,e[4]=-o*u,e[8]=m+d*r,e[1]=d+m*r,e[5]=o*h,e[9]=x-p*r,e[2]=-o*c,e[6]=r,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,d=o*u,m=r*h,x=r*u;e[0]=l*h,e[4]=m*c-d,e[8]=p*c+x,e[1]=l*u,e[5]=x*c+p,e[9]=d*c-m,e[2]=-c,e[6]=r*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,d=o*c,m=r*l,x=r*c;e[0]=l*h,e[4]=x-p*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-r*h,e[2]=-c*h,e[6]=d*u+m,e[10]=p-x*u}else if(t.order==="XZY"){let p=o*l,d=o*c,m=r*l,x=r*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+x,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=r*h,e[10]=x*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(nf,t,sf)}lookAt(t,e,i){let s=this.elements;return De.subVectors(t,e),De.lengthSq()===0&&(De.z=1),De.normalize(),zn.crossVectors(i,De),zn.lengthSq()===0&&(Math.abs(i.z)===1?De.x+=1e-4:De.z+=1e-4,De.normalize(),zn.crossVectors(i,De)),zn.normalize(),ir.crossVectors(De,zn),s[0]=zn.x,s[4]=ir.x,s[8]=De.x,s[1]=zn.y,s[5]=ir.y,s[9]=De.y,s[2]=zn.z,s[6]=ir.z,s[10]=De.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,a=this.elements,o=i[0],r=i[4],l=i[8],c=i[12],h=i[1],u=i[5],p=i[9],d=i[13],m=i[2],x=i[6],g=i[10],f=i[14],b=i[3],M=i[7],I=i[11],P=i[15],E=s[0],q=s[4],R=s[8],A=s[12],y=s[1],C=s[5],V=s[9],L=s[13],U=s[2],X=s[6],T=s[10],N=s[14],D=s[3],tt=s[7],st=s[11],gt=s[15];return a[0]=o*E+r*y+l*U+c*D,a[4]=o*q+r*C+l*X+c*tt,a[8]=o*R+r*V+l*T+c*st,a[12]=o*A+r*L+l*N+c*gt,a[1]=h*E+u*y+p*U+d*D,a[5]=h*q+u*C+p*X+d*tt,a[9]=h*R+u*V+p*T+d*st,a[13]=h*A+u*L+p*N+d*gt,a[2]=m*E+x*y+g*U+f*D,a[6]=m*q+x*C+g*X+f*tt,a[10]=m*R+x*V+g*T+f*st,a[14]=m*A+x*L+g*N+f*gt,a[3]=b*E+M*y+I*U+P*D,a[7]=b*q+M*C+I*X+P*tt,a[11]=b*R+M*V+I*T+P*st,a[15]=b*A+M*L+I*N+P*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],a=t[12],o=t[1],r=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],d=t[14],m=t[3],x=t[7],g=t[11],f=t[15];return m*(+a*l*u-s*c*u-a*r*p+i*c*p+s*r*d-i*l*d)+x*(+e*l*d-e*c*p+a*o*p-s*o*d+s*c*h-a*l*h)+g*(+e*c*u-e*r*d-a*o*u+i*o*d+a*r*h-i*c*h)+f*(-s*r*h-e*l*u+e*r*p+s*o*u-i*o*p+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],d=t[11],m=t[12],x=t[13],g=t[14],f=t[15],b=u*g*c-x*p*c+x*l*d-r*g*d-u*l*f+r*p*f,M=m*p*c-h*g*c-m*l*d+o*g*d+h*l*f-o*p*f,I=h*x*c-m*u*c+m*r*d-o*x*d-h*r*f+o*u*f,P=m*u*l-h*x*l-m*r*p+o*x*p+h*r*g-o*u*g,E=e*b+i*M+s*I+a*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/E;return t[0]=b*q,t[1]=(x*p*a-u*g*a-x*s*d+i*g*d+u*s*f-i*p*f)*q,t[2]=(r*g*a-x*l*a+x*s*c-i*g*c-r*s*f+i*l*f)*q,t[3]=(u*l*a-r*p*a-u*s*c+i*p*c+r*s*d-i*l*d)*q,t[4]=M*q,t[5]=(h*g*a-m*p*a+m*s*d-e*g*d-h*s*f+e*p*f)*q,t[6]=(m*l*a-o*g*a-m*s*c+e*g*c+o*s*f-e*l*f)*q,t[7]=(o*p*a-h*l*a+h*s*c-e*p*c-o*s*d+e*l*d)*q,t[8]=I*q,t[9]=(m*u*a-h*x*a-m*i*d+e*x*d+h*i*f-e*u*f)*q,t[10]=(o*x*a-m*r*a+m*i*c-e*x*c-o*i*f+e*r*f)*q,t[11]=(h*r*a-o*u*a-h*i*c+e*u*c+o*i*d-e*r*d)*q,t[12]=P*q,t[13]=(h*x*s-m*u*s+m*i*p-e*x*p-h*i*g+e*u*g)*q,t[14]=(m*r*s-o*x*s-m*i*l+e*x*l+o*i*g-e*r*g)*q,t[15]=(o*u*s-h*r*s+h*i*l-e*u*l-o*i*p+e*r*p)*q,this}scale(t){let e=this.elements,i=t.x,s=t.y,a=t.z;return e[0]*=i,e[4]*=s,e[8]*=a,e[1]*=i,e[5]*=s,e[9]*=a,e[2]*=i,e[6]*=s,e[10]*=a,e[3]*=i,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),a=1-i,o=t.x,r=t.y,l=t.z,c=a*o,h=a*r;return this.set(c*o+i,c*r-s*l,c*l+s*r,0,c*r+s*l,h*r+i,h*l-s*o,0,c*l-s*r,h*l+s*o,a*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,a,o){return this.set(1,i,a,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,a=e._x,o=e._y,r=e._z,l=e._w,c=a+a,h=o+o,u=r+r,p=a*c,d=a*h,m=a*u,x=o*h,g=o*u,f=r*u,b=l*c,M=l*h,I=l*u,P=i.x,E=i.y,q=i.z;return s[0]=(1-(x+f))*P,s[1]=(d+I)*P,s[2]=(m-M)*P,s[3]=0,s[4]=(d-I)*E,s[5]=(1-(p+f))*E,s[6]=(g+b)*E,s[7]=0,s[8]=(m+M)*q,s[9]=(g-b)*q,s[10]=(1-(p+x))*q,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,a=qi.set(s[0],s[1],s[2]).length(),o=qi.set(s[4],s[5],s[6]).length(),r=qi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],$e.copy(this);let c=1/a,h=1/o,u=1/r;return $e.elements[0]*=c,$e.elements[1]*=c,$e.elements[2]*=c,$e.elements[4]*=h,$e.elements[5]*=h,$e.elements[6]*=h,$e.elements[8]*=u,$e.elements[9]*=u,$e.elements[10]*=u,e.setFromRotationMatrix($e),i.x=a,i.y=o,i.z=r,this}makePerspective(t,e,i,s,a,o,r=En){let l=this.elements,c=2*a/(e-t),h=2*a/(i-s),u=(e+t)/(e-t),p=(i+s)/(i-s),d,m;if(r===En)d=-(o+a)/(o-a),m=-2*o*a/(o-a);else if(r===Sr)d=-o/(o-a),m=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,a,o,r=En){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-a),p=(e+t)*c,d=(i+s)*h,m,x;if(r===En)m=(o+a)*u,x=-2*u;else if(r===Sr)m=a*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},qi=new O,$e=new le,nf=new O(0,0,0),sf=new O(1,1,1),zn=new O,ir=new O,De=new O,Kc=new le,Zc=new Zn,fn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,a=s[0],o=s[4],r=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(ye(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(r,d));break;case"XZY":this._z=Math.asin(-ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(r,a)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Kc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zc.setFromEuler(this),this.setFromQuaternion(Zc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rf=0,Jc=new O,Vi=new Zn,In=new le,sr=new O,gs=new O,af=new O,of=new Zn,Qc=new O(1,0,0),$c=new O(0,1,0),th=new O(0,0,1),eh={type:"added"},lf={type:"removed"},Pi={type:"childadded",child:null},wa={type:"childremoved",child:null},_e=class n extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new O,e=new fn,i=new Zn,s=new O(1,1,1);function a(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Lt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.premultiply(Vi),this}rotateX(t){return this.rotateOnAxis(Qc,t)}rotateY(t){return this.rotateOnAxis($c,t)}rotateZ(t){return this.rotateOnAxis(th,t)}translateOnAxis(t,e){return Jc.copy(t).applyQuaternion(this.quaternion),this.position.add(Jc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qc,t)}translateY(t){return this.translateOnAxis($c,t)}translateZ(t){return this.translateOnAxis(th,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?sr.copy(t):sr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(gs,sr,this.up):In.lookAt(sr,gs,this.up),this.quaternion.setFromRotationMatrix(In),s&&(In.extractRotation(s.matrixWorld),Vi.setFromRotationMatrix(In),this.quaternion.premultiply(Vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(eh),Pi.child=t,this.dispatchEvent(Pi),Pi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lf),wa.child=t,this.dispatchEvent(wa),wa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),In.multiply(t.parent.matrixWorld)),t.applyMatrix4(In),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(eh),Pi.child=t,this.dispatchEvent(Pi),Pi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,t,af),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,of,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){let l=r.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];a(t.shapes,u)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(a(t.materials,this.material[l]));s.material=r}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){let l=this.animations[r];s.animations.push(a(t.animations,l))}}if(e){let r=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),p=o(t.skeletons),d=o(t.animations),m=o(t.nodes);r.length>0&&(i.geometries=r),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(r){let l=[];for(let c in r){let h=r[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};_e.DEFAULT_UP=new O(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tn=new O,_n=new O,Ea=new O,bn=new O,Li=new O,Ui=new O,nh=new O,Ta=new O,Ra=new O,qa=new O,Va=new oe,Pa=new oe,La=new oe,ui=class n{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),tn.subVectors(t,e),s.cross(tn);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,i,s,a){tn.subVectors(s,e),_n.subVectors(i,e),Ea.subVectors(t,e);let o=tn.dot(tn),r=tn.dot(_n),l=tn.dot(Ea),c=_n.dot(_n),h=_n.dot(Ea),u=o*c-r*r;if(u===0)return a.set(0,0,0),null;let p=1/u,d=(c*l-r*h)*p,m=(o*h-r*l)*p;return a.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,bn)===null?!1:bn.x>=0&&bn.y>=0&&bn.x+bn.y<=1}static getInterpolation(t,e,i,s,a,o,r,l){return this.getBarycoord(t,e,i,s,bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,bn.x),l.addScaledVector(o,bn.y),l.addScaledVector(r,bn.z),l)}static getInterpolatedAttribute(t,e,i,s,a,o){return Va.setScalar(0),Pa.setScalar(0),La.setScalar(0),Va.fromBufferAttribute(t,e),Pa.fromBufferAttribute(t,i),La.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Va,a.x),o.addScaledVector(Pa,a.y),o.addScaledVector(La,a.z),o}static isFrontFacing(t,e,i,s){return tn.subVectors(i,e),_n.subVectors(t,e),tn.cross(_n).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return tn.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),tn.cross(_n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,a){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,a)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,a=this.c,o,r;Li.subVectors(s,i),Ui.subVectors(a,i),Ta.subVectors(t,i);let l=Li.dot(Ta),c=Ui.dot(Ta);if(l<=0&&c<=0)return e.copy(i);Ra.subVectors(t,s);let h=Li.dot(Ra),u=Ui.dot(Ra);if(h>=0&&u<=h)return e.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Li,o);qa.subVectors(t,a);let d=Li.dot(qa),m=Ui.dot(qa);if(m>=0&&d<=m)return e.copy(a);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return r=c/(c-m),e.copy(i).addScaledVector(Ui,r);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return nh.subVectors(a,s),r=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(nh,r);let f=1/(g+x+p);return o=x*f,r=p*f,e.copy(i).addScaledVector(Li,o).addScaledVector(Ui,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},rr={h:0,s:0,l:0};function Ua(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ot=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Wt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Wt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Wt.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Wt.workingColorSpace){if(t=jd(t,1),e=ye(e,0,1),i=ye(i,0,1),e===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+e):i+e-i*e,o=2*i-a;this.r=Ua(o,a,t+1/3),this.g=Ua(o,a,t),this.b=Ua(o,a,t-1/3)}return Wt.toWorkingColorSpace(this,s),this}setStyle(t,e=Te){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,o=s[1],r=s[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Te){let i=Qh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Tn(t.r),this.g=Tn(t.g),this.b=Tn(t.b),this}copyLinearToSRGB(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Te){return Wt.fromWorkingColorSpace(Ce.copy(this),t),Math.round(ye(Ce.r*255,0,255))*65536+Math.round(ye(Ce.g*255,0,255))*256+Math.round(ye(Ce.b*255,0,255))}getHexString(t=Te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Wt.workingColorSpace){Wt.fromWorkingColorSpace(Ce.copy(this),e);let i=Ce.r,s=Ce.g,a=Ce.b,o=Math.max(i,s,a),r=Math.min(i,s,a),l,c,h=(r+o)/2;if(r===o)l=0,c=0;else{let u=o-r;switch(c=h<=.5?u/(o+r):u/(2-o-r),o){case i:l=(s-a)/u+(s<a?6:0);break;case s:l=(a-i)/u+2;break;case a:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Wt.workingColorSpace){return Wt.fromWorkingColorSpace(Ce.copy(this),e),t.r=Ce.r,t.g=Ce.g,t.b=Ce.b,t}getStyle(t=Te){Wt.fromWorkingColorSpace(Ce.copy(this),t);let e=Ce.r,i=Ce.g,s=Ce.b;return t!==Te?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Gn),this.setHSL(Gn.h+t,Gn.s+e,Gn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Gn),t.getHSL(rr);let i=ya(Gn.h,rr.h,e),s=ya(Gn.s,rr.s,e),a=ya(Gn.l,rr.l,e);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*s,this.g=a[1]*e+a[4]*i+a[7]*s,this.b=a[2]*e+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ce=new Ot;Ot.NAMES=Qh;var cf=0,Ai=class extends Kn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Rs(),this.name="",this.blending=Oi,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ka,this.blendDst=Za,this.blendEquation=hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Si,this.stencilZFail=Si,this.stencilZPass=Si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Oi&&(i.blending=this.blending),this.side!==jn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ka&&(i.blendSrc=this.blendSrc),this.blendDst!==Za&&(i.blendDst=this.blendDst),this.blendEquation!==hi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Wi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Si&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Si&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Si&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let o=[];for(let r in a){let l=a[r];delete l.metadata,o.push(l)}return o}if(e){let a=s(t.textures),o=s(t.images);a.length>0&&(i.textures=a),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},qr=class extends Ai{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ue=new O,ar=new mt,He=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Bc,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ar.fromBufferAttribute(this,e),ar.applyMatrix3(t),this.setXY(e,ar.x,ar.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix3(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix4(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ue.fromBufferAttribute(this,e),ue.applyNormalMatrix(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ue.fromBufferAttribute(this,e),ue.transformDirection(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ds(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ee(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ds(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ds(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ds(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ds(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),s=Ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,a){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),s=Ee(s,this.array),a=Ee(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Bc&&(t.usage=this.usage),t}};var Vr=class extends He{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Pr=class extends He{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var he=class extends He{constructor(t,e,i){super(new Float32Array(t),e,i)}},hf=0,ze=new le,Da=new _e,Di=new O,Ne=new mi,ms=new mi,Ae=new O,sn=class n extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jh(t)?Pr:Vr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Lt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ze.makeRotationFromQuaternion(t),this.applyMatrix4(ze),this}rotateX(t){return ze.makeRotationX(t),this.applyMatrix4(ze),this}rotateY(t){return ze.makeRotationY(t),this.applyMatrix4(ze),this}rotateZ(t){return ze.makeRotationZ(t),this.applyMatrix4(ze),this}translate(t,e,i){return ze.makeTranslation(t,e,i),this.applyMatrix4(ze),this}scale(t,e,i){return ze.makeScale(t,e,i),this.applyMatrix4(ze),this}lookAt(t){return Da.lookAt(t),Da.updateMatrix(),this.applyMatrix4(Da.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,a=t.length;s<a;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new he(i,3))}else{for(let i=0,s=e.count;i<s;i++){let a=t[i];e.setXYZ(i,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let a=e[i];Ne.setFromBufferAttribute(a),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,Ne.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,Ne.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(Ne.min),this.boundingBox.expandByPoint(Ne.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(Ne.setFromBufferAttribute(t),e)for(let a=0,o=e.length;a<o;a++){let r=e[a];ms.setFromBufferAttribute(r),this.morphTargetsRelative?(Ae.addVectors(Ne.min,ms.min),Ne.expandByPoint(Ae),Ae.addVectors(Ne.max,ms.max),Ne.expandByPoint(Ae)):(Ne.expandByPoint(ms.min),Ne.expandByPoint(ms.max))}Ne.getCenter(i);let s=0;for(let a=0,o=t.count;a<o;a++)Ae.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(Ae));if(e)for(let a=0,o=e.length;a<o;a++){let r=e[a],l=this.morphTargetsRelative;for(let c=0,h=r.count;c<h;c++)Ae.fromBufferAttribute(r,c),l&&(Di.fromBufferAttribute(t,c),Ae.add(Di)),s=Math.max(s,i.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),r=[],l=[];for(let R=0;R<i.count;R++)r[R]=new O,l[R]=new O;let c=new O,h=new O,u=new O,p=new mt,d=new mt,m=new mt,x=new O,g=new O;function f(R,A,y){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,A),u.fromBufferAttribute(i,y),p.fromBufferAttribute(a,R),d.fromBufferAttribute(a,A),m.fromBufferAttribute(a,y),h.sub(c),u.sub(c),d.sub(p),m.sub(p);let C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(C),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(C),r[R].add(x),r[A].add(x),r[y].add(x),l[R].add(g),l[A].add(g),l[y].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let R=0,A=b.length;R<A;++R){let y=b[R],C=y.start,V=y.count;for(let L=C,U=C+V;L<U;L+=3)f(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let M=new O,I=new O,P=new O,E=new O;function q(R){P.fromBufferAttribute(s,R),E.copy(P);let A=r[R];M.copy(A),M.sub(P.multiplyScalar(P.dot(A))).normalize(),I.crossVectors(E,A);let C=I.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,C)}for(let R=0,A=b.length;R<A;++R){let y=b[R],C=y.start,V=y.count;for(let L=C,U=C+V;L<U;L+=3)q(t.getX(L+0)),q(t.getX(L+1)),q(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,d=i.count;p<d;p++)i.setXYZ(p,0,0,0);let s=new O,a=new O,o=new O,r=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let p=0,d=t.count;p<d;p+=3){let m=t.getX(p+0),x=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,m),a.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,a),u.subVectors(s,a),h.cross(u),r.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),r.add(h),l.add(h),c.add(h),i.setXYZ(m,r.x,r.y,r.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),a.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,a),u.subVectors(s,a),h.cross(u),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(r,l){let c=r.array,h=r.itemSize,u=r.normalized,p=new c.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){r.isInterleavedBufferAttribute?d=l[x]*r.data.stride+r.offset:d=l[x]*h;for(let f=0;f<h;f++)p[m++]=c[d++]}return new He(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let r in s){let l=s[r],c=t(l,i);e.setAttribute(r,c)}let a=this.morphAttributes;for(let r in a){let l=[],c=a[r];for(let h=0,u=c.length;h<u;h++){let p=c[h],d=t(p,i);l.push(d)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let r=0,l=o.length;r<l;r++){let c=o[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let a=t.morphAttributes;for(let c in a){let h=[],u=a[c];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ih=new le,ri=new Bo,or=new _s,sh=new O,lr=new O,cr=new O,hr=new O,Na=new O,ur=new O,rh=new O,dr=new O,Zt=class extends _e{constructor(t=new sn,e=new qr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){let r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let r=this.morphTargetInfluences;if(a&&r){ur.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=r[l],u=a[l];h!==0&&(Na.fromBufferAttribute(u,t),o?ur.addScaledVector(Na,h):ur.addScaledVector(Na.sub(e),h))}e.add(ur)}return e}raycast(t,e){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),or.copy(i.boundingSphere),or.applyMatrix4(a),ri.copy(t.ray).recast(t.near),!(or.containsPoint(ri.origin)===!1&&(ri.intersectSphere(or,sh)===null||ri.origin.distanceToSquared(sh)>(t.far-t.near)**2))&&(ih.copy(a).invert(),ri.copy(t.ray).applyMatrix4(ih),!(i.boundingBox!==null&&ri.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ri)))}_computeIntersections(t,e,i){let s,a=this.geometry,o=this.material,r=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,p=a.groups,d=a.drawRange;if(r!==null)if(Array.isArray(o))for(let m=0,x=p.length;m<x;m++){let g=p[m],f=o[g.materialIndex],b=Math.max(g.start,d.start),M=Math.min(r.count,Math.min(g.start+g.count,d.start+d.count));for(let I=b,P=M;I<P;I+=3){let E=r.getX(I),q=r.getX(I+1),R=r.getX(I+2);s=fr(this,f,t,i,c,h,u,E,q,R),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(r.count,d.start+d.count);for(let g=m,f=x;g<f;g+=3){let b=r.getX(g),M=r.getX(g+1),I=r.getX(g+2);s=fr(this,o,t,i,c,h,u,b,M,I),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=p.length;m<x;m++){let g=p[m],f=o[g.materialIndex],b=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let I=b,P=M;I<P;I+=3){let E=I,q=I+1,R=I+2;s=fr(this,f,t,i,c,h,u,E,q,R),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,f=x;g<f;g+=3){let b=g,M=g+1,I=g+2;s=fr(this,o,t,i,c,h,u,b,M,I),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function uf(n,t,e,i,s,a,o,r){let l;if(t.side===qe?l=i.intersectTriangle(o,a,s,!0,r):l=i.intersectTriangle(s,a,o,t.side===jn,r),l===null)return null;dr.copy(r),dr.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(dr);return c<e.near||c>e.far?null:{distance:c,point:dr.clone(),object:n}}function fr(n,t,e,i,s,a,o,r,l,c){n.getVertexPosition(r,lr),n.getVertexPosition(l,cr),n.getVertexPosition(c,hr);let h=uf(n,t,e,i,lr,cr,hr,rh);if(h){let u=new O;ui.getBarycoord(rh,lr,cr,hr,u),s&&(h.uv=ui.getInterpolatedAttribute(s,r,l,c,u,new mt)),a&&(h.uv1=ui.getInterpolatedAttribute(a,r,l,c,u,new mt)),o&&(h.normal=ui.getInterpolatedAttribute(o,r,l,c,u,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a:r,b:l,c,normal:new O,materialIndex:0};ui.getNormal(lr,cr,hr,p.normal),h.face=p,h.barycoord=u}return h}var yi=class n extends sn{constructor(t=1,e=1,i=1,s=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:a,depthSegments:o};let r=this;s=Math.floor(s),a=Math.floor(a),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,d=0;m("z","y","x",-1,-1,i,e,t,o,a,0),m("z","y","x",1,-1,i,e,-t,o,a,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,a,4),m("x","y","z",-1,-1,t,e,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2));function m(x,g,f,b,M,I,P,E,q,R,A){let y=I/q,C=P/R,V=I/2,L=P/2,U=E/2,X=q+1,T=R+1,N=0,D=0,tt=new O;for(let st=0;st<T;st++){let gt=st*C-L;for(let Z=0;Z<X;Z++){let _t=Z*y-V;tt[x]=_t*b,tt[g]=gt*M,tt[f]=U,c.push(tt.x,tt.y,tt.z),tt[x]=0,tt[g]=0,tt[f]=E>0?1:-1,h.push(tt.x,tt.y,tt.z),u.push(Z/q),u.push(1-st/R),N+=1}}for(let st=0;st<R;st++)for(let gt=0;gt<q;gt++){let Z=p+gt+X*st,_t=p+gt+X*(st+1),j=p+(gt+1)+X*(st+1),it=p+(gt+1)+X*st;l.push(Z,_t,it),l.push(_t,j,it),D+=6}r.addGroup(d,D,A),d+=D,p+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Zi(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ie(n){let t={};for(let e=0;e<n.length;e++){let i=Zi(n[e]);for(let s in i)t[s]=i[s]}return t}function df(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function $h(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Wt.workingColorSpace}var ff={clone:Zi,merge:Ie},pf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends Ai{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pf,this.fragmentShader=gf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zi(t.uniforms),this.uniformsGroups=df(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Lr=class extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=En}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hn=new O,ah=new mt,oh=new mt,ke=class extends Lr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Do*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Aa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Do*2*Math.atan(Math.tan(Aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Hn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z),Hn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z)}getViewSize(t,e){return this.getViewBounds(t,ah,oh),e.subVectors(oh,ah)}setViewOffset(t,e,i,s,a,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Aa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,a=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;a+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let r=this.filmOffset;r!==0&&(a+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ni=-90,ki=1,Oo=class extends _e{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ke(Ni,ki,t,e);s.layers=this.layers,this.add(s);let a=new ke(Ni,ki,t,e);a.layers=this.layers,this.add(a);let o=new ke(Ni,ki,t,e);o.layers=this.layers,this.add(o);let r=new ke(Ni,ki,t,e);r.layers=this.layers,this.add(r);let l=new ke(Ni,ki,t,e);l.layers=this.layers,this.add(l);let c=new ke(Ni,ki,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,a,o,r,l]=e;for(let c of e)this.remove(c);if(t===En)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Sr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,o,r,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,a),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,r),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,p,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Ur=class extends We{constructor(t,e,i,s,a,o,r,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Xi,super(t,e,i,s,a,o,r,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zo=class extends qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ur(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:dn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new yi(5,5,5),a=new pn({name:"CubemapFromEquirect",uniforms:Zi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qe,blending:Xn});a.uniforms.tEquirect.value=e;let o=new Zt(s,a),r=e.minFilter;return e.minFilter===pi&&(e.minFilter=dn),new Oo(1,10,this).update(t,o),e.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let a=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(a)}},ka=new O,mf=new O,Af=new Lt,Sn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ka.subVectors(i,e).cross(mf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(ka),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Af.getNormalMatrix(t),s=this.coplanarPoint(ka).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ai=new _s,pr=new O,bs=class{constructor(t=new Sn,e=new Sn,i=new Sn,s=new Sn,a=new Sn,o=new Sn){this.planes=[t,e,i,s,a,o]}set(t,e,i,s,a,o){let r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(i),r[3].copy(s),r[4].copy(a),r[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=En){let i=this.planes,s=t.elements,a=s[0],o=s[1],r=s[2],l=s[3],c=s[4],h=s[5],u=s[6],p=s[7],d=s[8],m=s[9],x=s[10],g=s[11],f=s[12],b=s[13],M=s[14],I=s[15];if(i[0].setComponents(l-a,p-c,g-d,I-f).normalize(),i[1].setComponents(l+a,p+c,g+d,I+f).normalize(),i[2].setComponents(l+o,p+h,g+m,I+b).normalize(),i[3].setComponents(l-o,p-h,g-m,I-b).normalize(),i[4].setComponents(l-r,p-u,g-x,I-M).normalize(),e===En)i[5].setComponents(l+r,p+u,g+x,I+M).normalize();else if(e===Sr)i[5].setComponents(r,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ai)}intersectsSprite(t){return ai.center.set(0,0,0),ai.radius=.7071067811865476,ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(ai)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(pr.x=s.normal.x>0?t.max.x:t.min.x,pr.y=s.normal.y>0?t.max.y:t.min.y,pr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function tu(){let n=null,t=!1,e=null,i=null;function s(a,o){e(a,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){n=a}}}function yf(n){let t=new WeakMap;function e(r,l){let c=r.array,h=r.usage,u=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,h),r.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:u}}function i(r,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,r),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let p=0;for(let d=1;d<u.length;d++){let m=u[p],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++p,u[p]=x)}u.length=p+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function a(r){r.isInterleavedBufferAttribute&&(r=r.data);let l=t.get(r);l&&(n.deleteBuffer(l.buffer),t.delete(r))}function o(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let h=t.get(r);(!h||h.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let c=t.get(r);if(c===void 0)t.set(r,e(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,r,l),c.version=r.version}}return{get:s,remove:a,update:o}}var Ji=class n extends sn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let a=t/2,o=e/2,r=Math.floor(i),l=Math.floor(s),c=r+1,h=l+1,u=t/r,p=e/l,d=[],m=[],x=[],g=[];for(let f=0;f<h;f++){let b=f*p-o;for(let M=0;M<c;M++){let I=M*u-a;m.push(I,-b,0),x.push(0,0,1),g.push(M/r),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<r;b++){let M=b+c*f,I=b+c*(f+1),P=b+1+c*(f+1),E=b+1+c*f;d.push(M,I,E),d.push(I,P,E)}this.setIndex(d),this.setAttribute("position",new he(m,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},xf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Cf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,If=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_f=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Sf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ef=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Vf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Pf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ff=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Of=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,zf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Gf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Hf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Wf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Qf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$f=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ep=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ip=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ap=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,op=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,up=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,dp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ap=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,yp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,xp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,vp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ip=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_p=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ep=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Up=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Np=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Op=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,zp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,jp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$p=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,eg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ng=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ig=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,sg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ag=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,og=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,lg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ug=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,dg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,fg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ag=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Mg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Sg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,wg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Pg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ug=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ng=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Fg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Bg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Og=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Gg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Yg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,jg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Kg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Zg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Jg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Dt={alphahash_fragment:xf,alphahash_pars_fragment:vf,alphamap_fragment:Cf,alphamap_pars_fragment:If,alphatest_fragment:_f,alphatest_pars_fragment:bf,aomap_fragment:Mf,aomap_pars_fragment:Sf,batching_pars_vertex:wf,batching_vertex:Ef,begin_vertex:Tf,beginnormal_vertex:Rf,bsdfs:qf,iridescence_fragment:Vf,bumpmap_pars_fragment:Pf,clipping_planes_fragment:Lf,clipping_planes_pars_fragment:Uf,clipping_planes_pars_vertex:Df,clipping_planes_vertex:Nf,color_fragment:kf,color_pars_fragment:Ff,color_pars_vertex:Bf,color_vertex:Of,common:zf,cube_uv_reflection_fragment:Gf,defaultnormal_vertex:Hf,displacementmap_pars_vertex:Wf,displacementmap_vertex:Xf,emissivemap_fragment:Yf,emissivemap_pars_fragment:jf,colorspace_fragment:Kf,colorspace_pars_fragment:Zf,envmap_fragment:Jf,envmap_common_pars_fragment:Qf,envmap_pars_fragment:$f,envmap_pars_vertex:tp,envmap_physical_pars_fragment:up,envmap_vertex:ep,fog_vertex:np,fog_pars_vertex:ip,fog_fragment:sp,fog_pars_fragment:rp,gradientmap_pars_fragment:ap,lightmap_pars_fragment:op,lights_lambert_fragment:lp,lights_lambert_pars_fragment:cp,lights_pars_begin:hp,lights_toon_fragment:dp,lights_toon_pars_fragment:fp,lights_phong_fragment:pp,lights_phong_pars_fragment:gp,lights_physical_fragment:mp,lights_physical_pars_fragment:Ap,lights_fragment_begin:yp,lights_fragment_maps:xp,lights_fragment_end:vp,logdepthbuf_fragment:Cp,logdepthbuf_pars_fragment:Ip,logdepthbuf_pars_vertex:_p,logdepthbuf_vertex:bp,map_fragment:Mp,map_pars_fragment:Sp,map_particle_fragment:wp,map_particle_pars_fragment:Ep,metalnessmap_fragment:Tp,metalnessmap_pars_fragment:Rp,morphinstance_vertex:qp,morphcolor_vertex:Vp,morphnormal_vertex:Pp,morphtarget_pars_vertex:Lp,morphtarget_vertex:Up,normal_fragment_begin:Dp,normal_fragment_maps:Np,normal_pars_fragment:kp,normal_pars_vertex:Fp,normal_vertex:Bp,normalmap_pars_fragment:Op,clearcoat_normal_fragment_begin:zp,clearcoat_normal_fragment_maps:Gp,clearcoat_pars_fragment:Hp,iridescence_pars_fragment:Wp,opaque_fragment:Xp,packing:Yp,premultiplied_alpha_fragment:jp,project_vertex:Kp,dithering_fragment:Zp,dithering_pars_fragment:Jp,roughnessmap_fragment:Qp,roughnessmap_pars_fragment:$p,shadowmap_pars_fragment:tg,shadowmap_pars_vertex:eg,shadowmap_vertex:ng,shadowmask_pars_fragment:ig,skinbase_vertex:sg,skinning_pars_vertex:rg,skinning_vertex:ag,skinnormal_vertex:og,specularmap_fragment:lg,specularmap_pars_fragment:cg,tonemapping_fragment:hg,tonemapping_pars_fragment:ug,transmission_fragment:dg,transmission_pars_fragment:fg,uv_pars_fragment:pg,uv_pars_vertex:gg,uv_vertex:mg,worldpos_vertex:Ag,background_vert:yg,background_frag:xg,backgroundCube_vert:vg,backgroundCube_frag:Cg,cube_vert:Ig,cube_frag:_g,depth_vert:bg,depth_frag:Mg,distanceRGBA_vert:Sg,distanceRGBA_frag:wg,equirect_vert:Eg,equirect_frag:Tg,linedashed_vert:Rg,linedashed_frag:qg,meshbasic_vert:Vg,meshbasic_frag:Pg,meshlambert_vert:Lg,meshlambert_frag:Ug,meshmatcap_vert:Dg,meshmatcap_frag:Ng,meshnormal_vert:kg,meshnormal_frag:Fg,meshphong_vert:Bg,meshphong_frag:Og,meshphysical_vert:zg,meshphysical_frag:Gg,meshtoon_vert:Hg,meshtoon_frag:Wg,points_vert:Xg,points_frag:Yg,shadow_vert:jg,shadow_frag:Kg,sprite_vert:Zg,sprite_frag:Jg},rt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Lt}},envmap:{envMap:{value:null},envMapRotation:{value:new Lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Lt},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0},uvTransform:{value:new Lt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}}},un={basic:{uniforms:Ie([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:Dt.meshbasic_vert,fragmentShader:Dt.meshbasic_frag},lambert:{uniforms:Ie([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Dt.meshlambert_vert,fragmentShader:Dt.meshlambert_frag},phong:{uniforms:Ie([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:Dt.meshphong_vert,fragmentShader:Dt.meshphong_frag},standard:{uniforms:Ie([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag},toon:{uniforms:Ie([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Dt.meshtoon_vert,fragmentShader:Dt.meshtoon_frag},matcap:{uniforms:Ie([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:Dt.meshmatcap_vert,fragmentShader:Dt.meshmatcap_frag},points:{uniforms:Ie([rt.points,rt.fog]),vertexShader:Dt.points_vert,fragmentShader:Dt.points_frag},dashed:{uniforms:Ie([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Dt.linedashed_vert,fragmentShader:Dt.linedashed_frag},depth:{uniforms:Ie([rt.common,rt.displacementmap]),vertexShader:Dt.depth_vert,fragmentShader:Dt.depth_frag},normal:{uniforms:Ie([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:Dt.meshnormal_vert,fragmentShader:Dt.meshnormal_frag},sprite:{uniforms:Ie([rt.sprite,rt.fog]),vertexShader:Dt.sprite_vert,fragmentShader:Dt.sprite_frag},background:{uniforms:{uvTransform:{value:new Lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Dt.background_vert,fragmentShader:Dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Lt}},vertexShader:Dt.backgroundCube_vert,fragmentShader:Dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Dt.cube_vert,fragmentShader:Dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Dt.equirect_vert,fragmentShader:Dt.equirect_frag},distanceRGBA:{uniforms:Ie([rt.common,rt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Dt.distanceRGBA_vert,fragmentShader:Dt.distanceRGBA_frag},shadow:{uniforms:Ie([rt.lights,rt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Dt.shadow_vert,fragmentShader:Dt.shadow_frag}};un.physical={uniforms:Ie([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Lt},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Lt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Lt},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Lt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Lt},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Lt}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag};var gr={r:0,b:0,g:0},oi=new fn,Qg=new le;function $g(n,t,e,i,s,a,o){let r=new Ot(0),l=a===!0?0:1,c,h,u=null,p=0,d=null;function m(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function x(b){let M=!1,I=m(b);I===null?f(r,l):I&&I.isColor&&(f(I,1),M=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(b,M){let I=m(M);I&&(I.isCubeTexture||I.mapping===Zr)?(h===void 0&&(h=new Zt(new yi(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Zi(un.backgroundCube.uniforms),vertexShader:un.backgroundCube.vertexShader,fragmentShader:un.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,E,q){this.matrixWorld.copyPosition(q.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),oi.copy(M.backgroundRotation),oi.x*=-1,oi.y*=-1,oi.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),h.material.uniforms.envMap.value=I,h.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(oi)),h.material.toneMapped=Wt.getTransfer(I.colorSpace)!==Qt,(u!==I||p!==I.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=I,p=I.version,d=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new Zt(new Ji(2,2),new pn({name:"BackgroundMaterial",uniforms:Zi(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Wt.getTransfer(I.colorSpace)!==Qt,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(u!==I||p!==I.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=I,p=I.version,d=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function f(b,M){b.getRGB(gr,$h(n)),i.buffers.color.setClear(gr.r,gr.g,gr.b,M,o)}return{getClearColor:function(){return r},setClearColor:function(b,M=1){r.set(b),l=M,f(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,f(r,l)},render:x,addToRenderList:g}}function tm(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),a=s,o=!1;function r(y,C,V,L,U){let X=!1,T=u(L,V,C);a!==T&&(a=T,c(a.object)),X=d(y,L,V,U),X&&m(y,L,V,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,I(y,C,V,L),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,C,V){let L=V.wireframe===!0,U=i[y.id];U===void 0&&(U={},i[y.id]=U);let X=U[C.id];X===void 0&&(X={},U[C.id]=X);let T=X[L];return T===void 0&&(T=p(l()),X[L]=T),T}function p(y){let C=[],V=[],L=[];for(let U=0;U<e;U++)C[U]=0,V[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:V,attributeDivisors:L,object:y,attributes:{},index:null}}function d(y,C,V,L){let U=a.attributes,X=C.attributes,T=0,N=V.getAttributes();for(let D in N)if(N[D].location>=0){let st=U[D],gt=X[D];if(gt===void 0&&(D==="instanceMatrix"&&y.instanceMatrix&&(gt=y.instanceMatrix),D==="instanceColor"&&y.instanceColor&&(gt=y.instanceColor)),st===void 0||st.attribute!==gt||gt&&st.data!==gt.data)return!0;T++}return a.attributesNum!==T||a.index!==L}function m(y,C,V,L){let U={},X=C.attributes,T=0,N=V.getAttributes();for(let D in N)if(N[D].location>=0){let st=X[D];st===void 0&&(D==="instanceMatrix"&&y.instanceMatrix&&(st=y.instanceMatrix),D==="instanceColor"&&y.instanceColor&&(st=y.instanceColor));let gt={};gt.attribute=st,st&&st.data&&(gt.data=st.data),U[D]=gt,T++}a.attributes=U,a.attributesNum=T,a.index=L}function x(){let y=a.newAttributes;for(let C=0,V=y.length;C<V;C++)y[C]=0}function g(y){f(y,0)}function f(y,C){let V=a.newAttributes,L=a.enabledAttributes,U=a.attributeDivisors;V[y]=1,L[y]===0&&(n.enableVertexAttribArray(y),L[y]=1),U[y]!==C&&(n.vertexAttribDivisor(y,C),U[y]=C)}function b(){let y=a.newAttributes,C=a.enabledAttributes;for(let V=0,L=C.length;V<L;V++)C[V]!==y[V]&&(n.disableVertexAttribArray(V),C[V]=0)}function M(y,C,V,L,U,X,T){T===!0?n.vertexAttribIPointer(y,C,V,U,X):n.vertexAttribPointer(y,C,V,L,U,X)}function I(y,C,V,L){x();let U=L.attributes,X=V.getAttributes(),T=C.defaultAttributeValues;for(let N in X){let D=X[N];if(D.location>=0){let tt=U[N];if(tt===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(tt=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(tt=y.instanceColor)),tt!==void 0){let st=tt.normalized,gt=tt.itemSize,Z=t.get(tt);if(Z===void 0)continue;let _t=Z.buffer,j=Z.type,it=Z.bytesPerElement,vt=j===n.INT||j===n.UNSIGNED_INT||tt.gpuType===Cl;if(tt.isInterleavedBufferAttribute){let ot=tt.data,wt=ot.stride,qt=tt.offset;if(ot.isInstancedInterleavedBuffer){for(let Nt=0;Nt<D.locationSize;Nt++)f(D.location+Nt,ot.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Nt=0;Nt<D.locationSize;Nt++)g(D.location+Nt);n.bindBuffer(n.ARRAY_BUFFER,_t);for(let Nt=0;Nt<D.locationSize;Nt++)M(D.location+Nt,gt/D.locationSize,j,st,wt*it,(qt+gt/D.locationSize*Nt)*it,vt)}else{if(tt.isInstancedBufferAttribute){for(let ot=0;ot<D.locationSize;ot++)f(D.location+ot,tt.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ot=0;ot<D.locationSize;ot++)g(D.location+ot);n.bindBuffer(n.ARRAY_BUFFER,_t);for(let ot=0;ot<D.locationSize;ot++)M(D.location+ot,gt/D.locationSize,j,st,gt*it,gt/D.locationSize*ot*it,vt)}}else if(T!==void 0){let st=T[N];if(st!==void 0)switch(st.length){case 2:n.vertexAttrib2fv(D.location,st);break;case 3:n.vertexAttrib3fv(D.location,st);break;case 4:n.vertexAttrib4fv(D.location,st);break;default:n.vertexAttrib1fv(D.location,st)}}}}b()}function P(){R();for(let y in i){let C=i[y];for(let V in C){let L=C[V];for(let U in L)h(L[U].object),delete L[U];delete C[V]}delete i[y]}}function E(y){if(i[y.id]===void 0)return;let C=i[y.id];for(let V in C){let L=C[V];for(let U in L)h(L[U].object),delete L[U];delete C[V]}delete i[y.id]}function q(y){for(let C in i){let V=i[C];if(V[y.id]===void 0)continue;let L=V[y.id];for(let U in L)h(L[U].object),delete L[U];delete V[y.id]}}function R(){A(),o=!0,a!==s&&(a=s,c(a.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:R,resetDefaultState:A,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfProgram:q,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function em(n,t,e){let i;function s(c){i=c}function a(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function r(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,i,1)}function l(c,h,u,p){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],p[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,p,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*p[x];e.update(m,i,1)}}this.setMode=s,this.render=a,this.renderInstances=o,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function nm(n,t,e,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let q=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(q.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(q){return!(q!==en&&i.convert(q)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(q){let R=q===Ts&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(q!==Rn&&i.convert(q)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&q!==wn&&!R)}function l(q){if(q==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";q="mediump"}return q==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),I=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:I,vertexTextures:P,maxSamples:E}}function im(n){let t=this,e=null,i=0,s=!1,a=!1,o=new Sn,r=new Lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let d=u.length!==0||p||i!==0||s;return s=p,i=u.length,d},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,f=n.get(u);if(!s||m===null||m.length===0||a&&!g)a?h(null):c();else{let b=a?0:i,M=b*4,I=f.clippingState||null;l.value=I,I=h(m,p,M,d);for(let P=0;P!==M;++P)I[P]=e[P];f.clippingState=I,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,p,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let f=d+x*4,b=p.matrixWorldInverse;r.getNormalMatrix(b),(g===null||g.length<f)&&(g=new Float32Array(f));for(let M=0,I=d;M!==x;++M,I+=4)o.copy(u[M]).applyMatrix4(b,r),o.normal.toArray(g,I),g[I+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function sm(n){let t=new WeakMap;function e(o,r){return r===so?o.mapping=Xi:r===ro&&(o.mapping=Yi),o}function i(o){if(o&&o.isTexture){let r=o.mapping;if(r===so||r===ro)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new zo(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let r=o.target;r.removeEventListener("dispose",s);let l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}var Qi=class extends Lr{constructor(t=-1,e=1,i=1,s=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-t,o=i+t,r=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,o=a+c*this.view.width,r-=h*this.view.offsetY,l=r-h*this.view.height}this.projectionMatrix.makeOrthographic(a,o,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bi=4,lh=[.125,.215,.35,.446,.526,.582],di=20,Fa=new Qi,ch=new Ot,Ba=null,Oa=0,za=0,Ga=!1,ci=(1+Math.sqrt(5))/2,Fi=1/ci,hh=[new O(-ci,Fi,0),new O(ci,Fi,0),new O(-Fi,0,ci),new O(Fi,0,ci),new O(0,ci,-Fi),new O(0,ci,Fi),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Dr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Ba=this._renderer.getRenderTarget(),Oa=this._renderer.getActiveCubeFace(),za=this._renderer.getActiveMipmapLevel(),Ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,i,s,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ba,Oa,za),this._renderer.xr.enabled=Ga,t.scissorTest=!1,mr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Xi||t.mapping===Yi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ba=this._renderer.getRenderTarget(),Oa=this._renderer.getActiveCubeFace(),za=this._renderer.getActiveMipmapLevel(),Ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:Ts,format:en,colorSpace:es,depthBuffer:!1},s=uh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uh(t,e,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rm(a)),this._blurMaterial=am(a,t,e)}return s}_compileMaterial(t){let e=new Zt(this._lodPlanes[0],t);this._renderer.compile(e,Fa)}_sceneToCubeUV(t,e,i,s){let r=new ke(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(ch),h.toneMapping=Yn,h.autoClear=!1;let d=new qr({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),m=new Zt(new yi,d),x=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy(ch),x=!0);for(let f=0;f<6;f++){let b=f%3;b===0?(r.up.set(0,l[f],0),r.lookAt(c[f],0,0)):b===1?(r.up.set(0,0,l[f]),r.lookAt(0,c[f],0)):(r.up.set(0,l[f],0),r.lookAt(0,0,c[f]));let M=this._cubeSize;mr(s,b*M,f>2?M:0,M,M),h.setRenderTarget(s),x&&h.render(m,r),h.render(t,r)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Xi||t.mapping===Yi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=fh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dh());let a=s?this._cubemapMaterial:this._equirectMaterial,o=new Zt(this._lodPlanes[0],a),r=a.uniforms;r.envMap.value=t;let l=this._cubeSize;mr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Fa)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let a=1;a<s;a++){let o=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),r=hh[(s-a-1)%hh.length];this._blur(t,a-1,a,o,r)}e.autoClear=i}_blur(t,e,i,s,a){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",a),this._halfBlur(o,t,i,i,s,"longitudinal",a)}_halfBlur(t,e,i,s,a,o,r){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Zt(this._lodPlanes[s],c),p=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*di-1),x=a/m,g=isFinite(a)?1+Math.floor(h*x):di;g>di&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${di}`);let f=[],b=0;for(let q=0;q<di;++q){let R=q/x,A=Math.exp(-R*R/2);f.push(A),q===0?b+=A:q<g&&(b+=2*A)}for(let q=0;q<f.length;q++)f[q]=f[q]/b;p.envMap.value=t.texture,p.samples.value=g,p.weights.value=f,p.latitudinal.value=o==="latitudinal",r&&(p.poleAxis.value=r);let{_lodMax:M}=this;p.dTheta.value=m,p.mipInt.value=M-i;let I=this._sizeLods[s],P=3*I*(s>M-Bi?s-M+Bi:0),E=4*(this._cubeSize-I);mr(e,P,E,3*I,2*I),l.setRenderTarget(e),l.render(u,Fa)}};function rm(n){let t=[],e=[],i=[],s=n,a=n-Bi+1+lh.length;for(let o=0;o<a;o++){let r=Math.pow(2,s);e.push(r);let l=1/r;o>n-Bi?l=lh[o-n+Bi-1]:o===0&&(l=0),i.push(l);let c=1/(r-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,f=1,b=new Float32Array(x*m*d),M=new Float32Array(g*m*d),I=new Float32Array(f*m*d);for(let E=0;E<d;E++){let q=E%3*2/3-1,R=E>2?0:-1,A=[q,R,0,q+2/3,R,0,q+2/3,R+1,0,q,R,0,q+2/3,R+1,0,q,R+1,0];b.set(A,x*m*E),M.set(p,g*m*E);let y=[E,E,E,E,E,E];I.set(y,f*m*E)}let P=new sn;P.setAttribute("position",new He(b,x)),P.setAttribute("uv",new He(M,g)),P.setAttribute("faceIndex",new He(I,f)),t.push(P),s>Bi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function uh(n,t,e){let i=new qn(n,t,e);return i.texture.mapping=Zr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function mr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function am(n,t,e){let i=new Float32Array(di),s=new O(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:di,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function dh(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function fh(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function wl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function om(n){let t=new WeakMap,e=null;function i(r){if(r&&r.isTexture){let l=r.mapping,c=l===so||l===ro,h=l===Xi||l===Yi;if(c||h){let u=t.get(r),p=u!==void 0?u.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==p)return e===null&&(e=new Dr(n)),u=c?e.fromEquirectangular(r,u):e.fromCubemap(r,u),u.texture.pmremVersion=r.pmremVersion,t.set(r,u),u.texture;if(u!==void 0)return u.texture;{let d=r.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Dr(n)),u=c?e.fromEquirectangular(r):e.fromCubemap(r),u.texture.pmremVersion=r.pmremVersion,t.set(r,u),r.addEventListener("dispose",a),u.texture):null}}}return r}function s(r){let l=0,c=6;for(let h=0;h<c;h++)r[h]!==void 0&&l++;return l===c}function a(r){let l=r.target;l.removeEventListener("dispose",a);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function lm(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&As("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function cm(n,t,e,i){let s={},a=new WeakMap;function o(u){let p=u.target;p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);for(let m in p.morphAttributes){let x=p.morphAttributes[m];for(let g=0,f=x.length;g<f;g++)t.remove(x[g])}p.removeEventListener("dispose",o),delete s[p.id];let d=a.get(p);d&&(t.remove(d),a.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function r(u,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(u){let p=u.attributes;for(let m in p)t.update(p[m],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let x=d[m];for(let g=0,f=x.length;g<f;g++)t.update(x[g],n.ARRAY_BUFFER)}}function c(u){let p=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let b=d.array;x=d.version;for(let M=0,I=b.length;M<I;M+=3){let P=b[M+0],E=b[M+1],q=b[M+2];p.push(P,E,E,q,q,P)}}else if(m!==void 0){let b=m.array;x=m.version;for(let M=0,I=b.length/3-1;M<I;M+=3){let P=M+0,E=M+1,q=M+2;p.push(P,E,E,q,q,P)}}else return;let g=new(Jh(p)?Pr:Vr)(p,1);g.version=x;let f=a.get(u);f&&t.remove(f),a.set(u,g)}function h(u){let p=a.get(u);if(p){let d=u.index;d!==null&&p.version<d.version&&c(u)}else c(u);return a.get(u)}return{get:r,update:l,getWireframeAttribute:h}}function hm(n,t,e){let i;function s(p){i=p}let a,o;function r(p){a=p.type,o=p.bytesPerElement}function l(p,d){n.drawElements(i,d,a,p*o),e.update(d,i,1)}function c(p,d,m){m!==0&&(n.drawElementsInstanced(i,d,a,p*o,m),e.update(d,i,m))}function h(p,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,a,p,0,m);let g=0;for(let f=0;f<m;f++)g+=d[f];e.update(g,i,1)}function u(p,d,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<p.length;f++)c(p[f]/o,d[f],x[f]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,a,p,0,x,0,m);let f=0;for(let b=0;b<m;b++)f+=d[b]*x[b];e.update(f,i,1)}}this.setMode=s,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function um(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,o,r){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=r*(a/3);break;case n.LINES:e.lines+=r*(a/2);break;case n.LINE_STRIP:e.lines+=r*(a-1);break;case n.LINE_LOOP:e.lines+=r*a;break;case n.POINTS:e.points+=r*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function dm(n,t,e){let i=new WeakMap,s=new oe;function a(o,r,l){let c=o.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,u=h!==void 0?h.length:0,p=i.get(r);if(p===void 0||p.count!==u){let A=function(){q.dispose(),i.delete(r),r.removeEventListener("dispose",A)};p!==void 0&&p.texture.dispose();let d=r.morphAttributes.position!==void 0,m=r.morphAttributes.normal!==void 0,x=r.morphAttributes.color!==void 0,g=r.morphAttributes.position||[],f=r.morphAttributes.normal||[],b=r.morphAttributes.color||[],M=0;d===!0&&(M=1),m===!0&&(M=2),x===!0&&(M=3);let I=r.attributes.position.count*M,P=1;I>t.maxTextureSize&&(P=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);let E=new Float32Array(I*P*4*u),q=new Tr(E,I,P,u);q.type=wn,q.needsUpdate=!0;let R=M*4;for(let y=0;y<u;y++){let C=g[y],V=f[y],L=b[y],U=I*P*4*y;for(let X=0;X<C.count;X++){let T=X*R;d===!0&&(s.fromBufferAttribute(C,X),E[U+T+0]=s.x,E[U+T+1]=s.y,E[U+T+2]=s.z,E[U+T+3]=0),m===!0&&(s.fromBufferAttribute(V,X),E[U+T+4]=s.x,E[U+T+5]=s.y,E[U+T+6]=s.z,E[U+T+7]=0),x===!0&&(s.fromBufferAttribute(L,X),E[U+T+8]=s.x,E[U+T+9]=s.y,E[U+T+10]=s.z,E[U+T+11]=L.itemSize===4?s.w:1)}}p={count:u,texture:q,size:new mt(I,P)},i.set(r,p),r.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=r.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:a}}function fm(n,t,e,i){let s=new WeakMap;function a(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return u}function o(){s=new WeakMap}function r(l){let c=l.target;c.removeEventListener("dispose",r),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}var Nr=class extends We{constructor(t,e,i,s,a,o,r,l,c,h=zi){if(h!==zi&&h!==Ki)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===zi&&(i=gi),i===void 0&&h===Ki&&(i=ji),super(null,s,a,o,r,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:nn,this.minFilter=l!==void 0?l:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},eu=new We,ph=new Nr(1,1),nu=new Tr,iu=new Fo,su=new Ur,gh=[],mh=[],Ah=new Float32Array(16),yh=new Float32Array(9),xh=new Float32Array(4);function ns(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,a=gh[s];if(a===void 0&&(a=new Float32Array(s),gh[s]=a),t!==0){i.toArray(a,0);for(let o=1,r=0;o!==t;++o)r+=e,n[o].toArray(a,r)}return a}function fe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function pe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Qr(n,t){let e=mh[t];e===void 0&&(e=new Int32Array(t),mh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function pm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function gm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fe(e,t))return;n.uniform2fv(this.addr,t),pe(e,t)}}function mm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fe(e,t))return;n.uniform3fv(this.addr,t),pe(e,t)}}function Am(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fe(e,t))return;n.uniform4fv(this.addr,t),pe(e,t)}}function ym(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),pe(e,t)}else{if(fe(e,i))return;xh.set(i),n.uniformMatrix2fv(this.addr,!1,xh),pe(e,i)}}function xm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),pe(e,t)}else{if(fe(e,i))return;yh.set(i),n.uniformMatrix3fv(this.addr,!1,yh),pe(e,i)}}function vm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),pe(e,t)}else{if(fe(e,i))return;Ah.set(i),n.uniformMatrix4fv(this.addr,!1,Ah),pe(e,i)}}function Cm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Im(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fe(e,t))return;n.uniform2iv(this.addr,t),pe(e,t)}}function _m(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fe(e,t))return;n.uniform3iv(this.addr,t),pe(e,t)}}function bm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fe(e,t))return;n.uniform4iv(this.addr,t),pe(e,t)}}function Mm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Sm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fe(e,t))return;n.uniform2uiv(this.addr,t),pe(e,t)}}function wm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fe(e,t))return;n.uniform3uiv(this.addr,t),pe(e,t)}}function Em(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fe(e,t))return;n.uniform4uiv(this.addr,t),pe(e,t)}}function Tm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?(ph.compareFunction=Zh,a=ph):a=eu,e.setTexture2D(t||a,s)}function Rm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||iu,s)}function qm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||su,s)}function Vm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||nu,s)}function Pm(n){switch(n){case 5126:return pm;case 35664:return gm;case 35665:return mm;case 35666:return Am;case 35674:return ym;case 35675:return xm;case 35676:return vm;case 5124:case 35670:return Cm;case 35667:case 35671:return Im;case 35668:case 35672:return _m;case 35669:case 35673:return bm;case 5125:return Mm;case 36294:return Sm;case 36295:return wm;case 36296:return Em;case 35678:case 36198:case 36298:case 36306:case 35682:return Tm;case 35679:case 36299:case 36307:return Rm;case 35680:case 36300:case 36308:case 36293:return qm;case 36289:case 36303:case 36311:case 36292:return Vm}}function Lm(n,t){n.uniform1fv(this.addr,t)}function Um(n,t){let e=ns(t,this.size,2);n.uniform2fv(this.addr,e)}function Dm(n,t){let e=ns(t,this.size,3);n.uniform3fv(this.addr,e)}function Nm(n,t){let e=ns(t,this.size,4);n.uniform4fv(this.addr,e)}function km(n,t){let e=ns(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Fm(n,t){let e=ns(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Bm(n,t){let e=ns(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Om(n,t){n.uniform1iv(this.addr,t)}function zm(n,t){n.uniform2iv(this.addr,t)}function Gm(n,t){n.uniform3iv(this.addr,t)}function Hm(n,t){n.uniform4iv(this.addr,t)}function Wm(n,t){n.uniform1uiv(this.addr,t)}function Xm(n,t){n.uniform2uiv(this.addr,t)}function Ym(n,t){n.uniform3uiv(this.addr,t)}function jm(n,t){n.uniform4uiv(this.addr,t)}function Km(n,t,e){let i=this.cache,s=t.length,a=Qr(e,s);fe(i,a)||(n.uniform1iv(this.addr,a),pe(i,a));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||eu,a[o])}function Zm(n,t,e){let i=this.cache,s=t.length,a=Qr(e,s);fe(i,a)||(n.uniform1iv(this.addr,a),pe(i,a));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||iu,a[o])}function Jm(n,t,e){let i=this.cache,s=t.length,a=Qr(e,s);fe(i,a)||(n.uniform1iv(this.addr,a),pe(i,a));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||su,a[o])}function Qm(n,t,e){let i=this.cache,s=t.length,a=Qr(e,s);fe(i,a)||(n.uniform1iv(this.addr,a),pe(i,a));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||nu,a[o])}function $m(n){switch(n){case 5126:return Lm;case 35664:return Um;case 35665:return Dm;case 35666:return Nm;case 35674:return km;case 35675:return Fm;case 35676:return Bm;case 5124:case 35670:return Om;case 35667:case 35671:return zm;case 35668:case 35672:return Gm;case 35669:case 35673:return Hm;case 5125:return Wm;case 36294:return Xm;case 36295:return Ym;case 36296:return jm;case 35678:case 36198:case 36298:case 36306:case 35682:return Km;case 35679:case 36299:case 36307:return Zm;case 35680:case 36300:case 36308:case 36293:return Jm;case 36289:case 36303:case 36311:case 36292:return Qm}}var Go=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Pm(e.type)}},Ho=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$m(e.type)}},Wo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let a=0,o=s.length;a!==o;++a){let r=s[a];r.setValue(t,e[r.id],i)}}},Ha=/(\w+)(\])?(\[|\.)?/g;function vh(n,t){n.seq.push(t),n.map[t.id]=t}function t0(n,t,e){let i=n.name,s=i.length;for(Ha.lastIndex=0;;){let a=Ha.exec(i),o=Ha.lastIndex,r=a[1],l=a[2]==="]",c=a[3];if(l&&(r=r|0),c===void 0||c==="["&&o+2===s){vh(e,c===void 0?new Go(r,n,t):new Ho(r,n,t));break}else{let u=e.map[r];u===void 0&&(u=new Wo(r),vh(e,u)),e=u}}}var Hi=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let a=t.getActiveUniform(e,s),o=t.getUniformLocation(e,a.name);t0(a,o,this)}}setValue(t,e,i,s){let a=this.map[e];a!==void 0&&a.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let a=0,o=e.length;a!==o;++a){let r=e[a],l=i[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,a=t.length;s!==a;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Ch(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var e0=37297,n0=0;function i0(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let o=s;o<a;o++){let r=o+1;i.push(`${r===t?">":" "} ${r}: ${e[o]}`)}return i.join(`
`)}var Ih=new Lt;function s0(n){Wt._getMatrix(Ih,Wt.workingColorSpace,n);let t=`mat3( ${Ih.elements.map(e=>e.toFixed(4))} )`;switch(Wt.getTransfer(n)){case Jr:return[t,"LinearTransferOETF"];case Qt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function _h(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+i0(n.getShaderSource(t),o)}else return s}function r0(n,t){let e=s0(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function a0(n,t){let e;switch(t){case qd:e="Linear";break;case Vd:e="Reinhard";break;case Pd:e="Cineon";break;case vl:e="ACESFilmic";break;case Ud:e="AgX";break;case Dd:e="Neutral";break;case Ld:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ar=new O;function o0(){Wt.getLuminanceCoefficients(Ar);let n=Ar.x.toFixed(4),t=Ar.y.toFixed(4),e=Ar.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ys).join(`
`)}function c0(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function h0(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=n.getActiveAttrib(t,s),o=a.name,r=1;a.type===n.FLOAT_MAT2&&(r=2),a.type===n.FLOAT_MAT3&&(r=3),a.type===n.FLOAT_MAT4&&(r=4),e[o]={type:a.type,location:n.getAttribLocation(t,o),locationSize:r}}return e}function ys(n){return n!==""}function bh(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Mh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var u0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xo(n){return n.replace(u0,f0)}var d0=new Map;function f0(n,t){let e=Dt[t];if(e===void 0){let i=d0.get(t);if(i!==void 0)e=Dt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Xo(e)}var p0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sh(n){return n.replace(p0,g0)}function g0(n,t,e,i){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function wh(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function m0(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Dh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===hd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Mn&&(t="SHADOWMAP_TYPE_VSM"),t}function A0(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Xi:case Yi:t="ENVMAP_TYPE_CUBE";break;case Zr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function y0(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Yi:t="ENVMAP_MODE_REFRACTION";break}return t}function x0(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Nh:t="ENVMAP_BLENDING_MULTIPLY";break;case Td:t="ENVMAP_BLENDING_MIX";break;case Rd:t="ENVMAP_BLENDING_ADD";break}return t}function v0(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function C0(n,t,e,i){let s=n.getContext(),a=e.defines,o=e.vertexShader,r=e.fragmentShader,l=m0(e),c=A0(e),h=y0(e),u=x0(e),p=v0(e),d=l0(e),m=c0(a),x=s.createProgram(),g,f,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ys).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ys).join(`
`),f.length>0&&(f+=`
`)):(g=[wh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ys).join(`
`),f=[wh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?Dt.tonemapping_pars_fragment:"",e.toneMapping!==Yn?a0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Dt.colorspace_pars_fragment,r0("linearToOutputTexel",e.outputColorSpace),o0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ys).join(`
`)),o=Xo(o),o=bh(o,e),o=Mh(o,e),r=Xo(r),r=bh(r,e),r=Mh(r,e),o=Sh(o),r=Sh(r),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===Oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=b+g+o,I=b+f+r,P=Ch(s,s.VERTEX_SHADER,M),E=Ch(s,s.FRAGMENT_SHADER,I);s.attachShader(x,P),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function q(C){if(n.debug.checkShaderErrors){let V=s.getProgramInfoLog(x).trim(),L=s.getShaderInfoLog(P).trim(),U=s.getShaderInfoLog(E).trim(),X=!0,T=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,P,E);else{let N=_h(s,P,"vertex"),D=_h(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+V+`
`+N+`
`+D)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(L===""||U==="")&&(T=!1);T&&(C.diagnostics={runnable:X,programLog:V,vertexShader:{log:L,prefix:g},fragmentShader:{log:U,prefix:f}})}s.deleteShader(P),s.deleteShader(E),R=new Hi(s,x),A=h0(s,x)}let R;this.getUniforms=function(){return R===void 0&&q(this),R};let A;this.getAttributes=function(){return A===void 0&&q(this),A};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,e0)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=n0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=E,this}var I0=0,Yo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),a=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new jo(t),e.set(t,i)),i}},jo=class{constructor(t){this.id=I0++,this.code=t,this.usedTimes=0}};function _0(n,t,e,i,s,a,o){let r=new Rr,l=new Yo,c=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(A){return c.add(A),A===0?"uv":`uv${A}`}function g(A,y,C,V,L){let U=V.fog,X=L.geometry,T=A.isMeshStandardMaterial?V.environment:null,N=(A.isMeshStandardMaterial?e:t).get(A.envMap||T),D=N&&N.mapping===Zr?N.image.height:null,tt=m[A.type];A.precision!==null&&(d=s.getMaxPrecision(A.precision),d!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",d,"instead."));let st=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,gt=st!==void 0?st.length:0,Z=0;X.morphAttributes.position!==void 0&&(Z=1),X.morphAttributes.normal!==void 0&&(Z=2),X.morphAttributes.color!==void 0&&(Z=3);let _t,j,it,vt;if(tt){let Jt=un[tt];_t=Jt.vertexShader,j=Jt.fragmentShader}else _t=A.vertexShader,j=A.fragmentShader,l.update(A),it=l.getVertexShaderID(A),vt=l.getFragmentShaderID(A);let ot=n.getRenderTarget(),wt=n.state.buffers.depth.getReversed(),qt=L.isInstancedMesh===!0,Nt=L.isBatchedMesh===!0,re=!!A.map,Gt=!!A.matcap,ce=!!N,z=!!A.aoMap,Fe=!!A.lightMap,kt=!!A.bumpMap,Ft=!!A.normalMap,Mt=!!A.displacementMap,ee=!!A.emissiveMap,bt=!!A.metalnessMap,w=!!A.roughnessMap,v=A.anisotropy>0,G=A.clearcoat>0,J=A.dispersion>0,$=A.iridescence>0,K=A.sheen>0,Ct=A.transmission>0,lt=v&&!!A.anisotropyMap,dt=G&&!!A.clearcoatMap,Ht=G&&!!A.clearcoatNormalMap,et=G&&!!A.clearcoatRoughnessMap,ft=$&&!!A.iridescenceMap,St=$&&!!A.iridescenceThicknessMap,Et=K&&!!A.sheenColorMap,pt=K&&!!A.sheenRoughnessMap,Bt=!!A.specularMap,Ut=!!A.specularColorMap,$t=!!A.specularIntensityMap,k=Ct&&!!A.transmissionMap,at=Ct&&!!A.thicknessMap,Y=!!A.gradientMap,Q=!!A.alphaMap,ut=A.alphaTest>0,ct=!!A.alphaHash,Vt=!!A.extensions,ae=Yn;A.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(ae=n.toneMapping);let xe={shaderID:tt,shaderType:A.type,shaderName:A.name,vertexShader:_t,fragmentShader:j,defines:A.defines,customVertexShaderID:it,customFragmentShaderID:vt,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:d,batching:Nt,batchingColor:Nt&&L._colorsTexture!==null,instancing:qt,instancingColor:qt&&L.instanceColor!==null,instancingMorph:qt&&L.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ot===null?n.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:es,alphaToCoverage:!!A.alphaToCoverage,map:re,matcap:Gt,envMap:ce,envMapMode:ce&&N.mapping,envMapCubeUVHeight:D,aoMap:z,lightMap:Fe,bumpMap:kt,normalMap:Ft,displacementMap:p&&Mt,emissiveMap:ee,normalMapObjectSpace:Ft&&A.normalMapType===Bd,normalMapTangentSpace:Ft&&A.normalMapType===Kh,metalnessMap:bt,roughnessMap:w,anisotropy:v,anisotropyMap:lt,clearcoat:G,clearcoatMap:dt,clearcoatNormalMap:Ht,clearcoatRoughnessMap:et,dispersion:J,iridescence:$,iridescenceMap:ft,iridescenceThicknessMap:St,sheen:K,sheenColorMap:Et,sheenRoughnessMap:pt,specularMap:Bt,specularColorMap:Ut,specularIntensityMap:$t,transmission:Ct,transmissionMap:k,thicknessMap:at,gradientMap:Y,opaque:A.transparent===!1&&A.blending===Oi&&A.alphaToCoverage===!1,alphaMap:Q,alphaTest:ut,alphaHash:ct,combine:A.combine,mapUv:re&&x(A.map.channel),aoMapUv:z&&x(A.aoMap.channel),lightMapUv:Fe&&x(A.lightMap.channel),bumpMapUv:kt&&x(A.bumpMap.channel),normalMapUv:Ft&&x(A.normalMap.channel),displacementMapUv:Mt&&x(A.displacementMap.channel),emissiveMapUv:ee&&x(A.emissiveMap.channel),metalnessMapUv:bt&&x(A.metalnessMap.channel),roughnessMapUv:w&&x(A.roughnessMap.channel),anisotropyMapUv:lt&&x(A.anisotropyMap.channel),clearcoatMapUv:dt&&x(A.clearcoatMap.channel),clearcoatNormalMapUv:Ht&&x(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&x(A.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&x(A.iridescenceMap.channel),iridescenceThicknessMapUv:St&&x(A.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&x(A.sheenColorMap.channel),sheenRoughnessMapUv:pt&&x(A.sheenRoughnessMap.channel),specularMapUv:Bt&&x(A.specularMap.channel),specularColorMapUv:Ut&&x(A.specularColorMap.channel),specularIntensityMapUv:$t&&x(A.specularIntensityMap.channel),transmissionMapUv:k&&x(A.transmissionMap.channel),thicknessMapUv:at&&x(A.thicknessMap.channel),alphaMapUv:Q&&x(A.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Ft||v),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!X.attributes.uv&&(re||Q),fog:!!U,useFog:A.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:wt,skinning:L.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Z,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:re&&A.map.isVideoTexture===!0&&Wt.getTransfer(A.map.colorSpace)===Qt,decodeVideoTextureEmissive:ee&&A.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(A.emissiveMap.colorSpace)===Qt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Ge,flipSided:A.side===qe,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Vt&&A.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&A.extensions.multiDraw===!0||Nt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}function f(A){let y=[];if(A.shaderID?y.push(A.shaderID):(y.push(A.customVertexShaderID),y.push(A.customFragmentShaderID)),A.defines!==void 0)for(let C in A.defines)y.push(C),y.push(A.defines[C]);return A.isRawShaderMaterial===!1&&(b(y,A),M(y,A),y.push(n.outputColorSpace)),y.push(A.customProgramCacheKey),y.join()}function b(A,y){A.push(y.precision),A.push(y.outputColorSpace),A.push(y.envMapMode),A.push(y.envMapCubeUVHeight),A.push(y.mapUv),A.push(y.alphaMapUv),A.push(y.lightMapUv),A.push(y.aoMapUv),A.push(y.bumpMapUv),A.push(y.normalMapUv),A.push(y.displacementMapUv),A.push(y.emissiveMapUv),A.push(y.metalnessMapUv),A.push(y.roughnessMapUv),A.push(y.anisotropyMapUv),A.push(y.clearcoatMapUv),A.push(y.clearcoatNormalMapUv),A.push(y.clearcoatRoughnessMapUv),A.push(y.iridescenceMapUv),A.push(y.iridescenceThicknessMapUv),A.push(y.sheenColorMapUv),A.push(y.sheenRoughnessMapUv),A.push(y.specularMapUv),A.push(y.specularColorMapUv),A.push(y.specularIntensityMapUv),A.push(y.transmissionMapUv),A.push(y.thicknessMapUv),A.push(y.combine),A.push(y.fogExp2),A.push(y.sizeAttenuation),A.push(y.morphTargetsCount),A.push(y.morphAttributeCount),A.push(y.numDirLights),A.push(y.numPointLights),A.push(y.numSpotLights),A.push(y.numSpotLightMaps),A.push(y.numHemiLights),A.push(y.numRectAreaLights),A.push(y.numDirLightShadows),A.push(y.numPointLightShadows),A.push(y.numSpotLightShadows),A.push(y.numSpotLightShadowsWithMaps),A.push(y.numLightProbes),A.push(y.shadowMapType),A.push(y.toneMapping),A.push(y.numClippingPlanes),A.push(y.numClipIntersection),A.push(y.depthPacking)}function M(A,y){r.disableAll(),y.supportsVertexTextures&&r.enable(0),y.instancing&&r.enable(1),y.instancingColor&&r.enable(2),y.instancingMorph&&r.enable(3),y.matcap&&r.enable(4),y.envMap&&r.enable(5),y.normalMapObjectSpace&&r.enable(6),y.normalMapTangentSpace&&r.enable(7),y.clearcoat&&r.enable(8),y.iridescence&&r.enable(9),y.alphaTest&&r.enable(10),y.vertexColors&&r.enable(11),y.vertexAlphas&&r.enable(12),y.vertexUv1s&&r.enable(13),y.vertexUv2s&&r.enable(14),y.vertexUv3s&&r.enable(15),y.vertexTangents&&r.enable(16),y.anisotropy&&r.enable(17),y.alphaHash&&r.enable(18),y.batching&&r.enable(19),y.dispersion&&r.enable(20),y.batchingColor&&r.enable(21),A.push(r.mask),r.disableAll(),y.fog&&r.enable(0),y.useFog&&r.enable(1),y.flatShading&&r.enable(2),y.logarithmicDepthBuffer&&r.enable(3),y.reverseDepthBuffer&&r.enable(4),y.skinning&&r.enable(5),y.morphTargets&&r.enable(6),y.morphNormals&&r.enable(7),y.morphColors&&r.enable(8),y.premultipliedAlpha&&r.enable(9),y.shadowMapEnabled&&r.enable(10),y.doubleSided&&r.enable(11),y.flipSided&&r.enable(12),y.useDepthPacking&&r.enable(13),y.dithering&&r.enable(14),y.transmission&&r.enable(15),y.sheen&&r.enable(16),y.opaque&&r.enable(17),y.pointsUvs&&r.enable(18),y.decodeVideoTexture&&r.enable(19),y.decodeVideoTextureEmissive&&r.enable(20),y.alphaToCoverage&&r.enable(21),A.push(r.mask)}function I(A){let y=m[A.type],C;if(y){let V=un[y];C=ff.clone(V.uniforms)}else C=A.uniforms;return C}function P(A,y){let C;for(let V=0,L=h.length;V<L;V++){let U=h[V];if(U.cacheKey===y){C=U,++C.usedTimes;break}}return C===void 0&&(C=new C0(n,y,A,a),h.push(C)),C}function E(A){if(--A.usedTimes===0){let y=h.indexOf(A);h[y]=h[h.length-1],h.pop(),A.destroy()}}function q(A){l.remove(A)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:I,acquireProgram:P,releaseProgram:E,releaseShaderCache:q,programs:h,dispose:R}}function b0(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let r=n.get(o);return r===void 0&&(r={},n.set(o,r)),r}function i(o){n.delete(o)}function s(o,r,l){n.get(o)[r]=l}function a(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:a}}function M0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Eh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Th(){let n=[],t=0,e=[],i=[],s=[];function a(){t=0,e.length=0,i.length=0,s.length=0}function o(u,p,d,m,x,g){let f=n[t];return f===void 0?(f={id:u.id,object:u,geometry:p,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},n[t]=f):(f.id=u.id,f.object=u,f.geometry=p,f.material=d,f.groupOrder=m,f.renderOrder=u.renderOrder,f.z=x,f.group=g),t++,f}function r(u,p,d,m,x,g){let f=o(u,p,d,m,x,g);d.transmission>0?i.push(f):d.transparent===!0?s.push(f):e.push(f)}function l(u,p,d,m,x,g){let f=o(u,p,d,m,x,g);d.transmission>0?i.unshift(f):d.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,p){e.length>1&&e.sort(u||M0),i.length>1&&i.sort(p||Eh),s.length>1&&s.sort(p||Eh)}function h(){for(let u=t,p=n.length;u<p;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:a,push:r,unshift:l,finish:h,sort:c}}function S0(){let n=new WeakMap;function t(i,s){let a=n.get(i),o;return a===void 0?(o=new Th,n.set(i,[o])):s>=a.length?(o=new Th,a.push(o)):o=a[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function w0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Ot};break;case"SpotLight":e={position:new O,direction:new O,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function E0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var T0=0;function R0(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function q0(n){let t=new w0,e=E0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);let s=new O,a=new le,o=new le;function r(c){let h=0,u=0,p=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let d=0,m=0,x=0,g=0,f=0,b=0,M=0,I=0,P=0,E=0,q=0;c.sort(R0);for(let A=0,y=c.length;A<y;A++){let C=c[A],V=C.color,L=C.intensity,U=C.distance,X=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=V.r*L,u+=V.g*L,p+=V.b*L;else if(C.isLightProbe){for(let T=0;T<9;T++)i.probe[T].addScaledVector(C.sh.coefficients[T],L);q++}else if(C.isDirectionalLight){let T=t.get(C);if(T.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let N=C.shadow,D=e.get(C);D.shadowIntensity=N.intensity,D.shadowBias=N.bias,D.shadowNormalBias=N.normalBias,D.shadowRadius=N.radius,D.shadowMapSize=N.mapSize,i.directionalShadow[d]=D,i.directionalShadowMap[d]=X,i.directionalShadowMatrix[d]=C.shadow.matrix,b++}i.directional[d]=T,d++}else if(C.isSpotLight){let T=t.get(C);T.position.setFromMatrixPosition(C.matrixWorld),T.color.copy(V).multiplyScalar(L),T.distance=U,T.coneCos=Math.cos(C.angle),T.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),T.decay=C.decay,i.spot[x]=T;let N=C.shadow;if(C.map&&(i.spotLightMap[P]=C.map,P++,N.updateMatrices(C),C.castShadow&&E++),i.spotLightMatrix[x]=N.matrix,C.castShadow){let D=e.get(C);D.shadowIntensity=N.intensity,D.shadowBias=N.bias,D.shadowNormalBias=N.normalBias,D.shadowRadius=N.radius,D.shadowMapSize=N.mapSize,i.spotShadow[x]=D,i.spotShadowMap[x]=X,I++}x++}else if(C.isRectAreaLight){let T=t.get(C);T.color.copy(V).multiplyScalar(L),T.halfWidth.set(C.width*.5,0,0),T.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=T,g++}else if(C.isPointLight){let T=t.get(C);if(T.color.copy(C.color).multiplyScalar(C.intensity),T.distance=C.distance,T.decay=C.decay,C.castShadow){let N=C.shadow,D=e.get(C);D.shadowIntensity=N.intensity,D.shadowBias=N.bias,D.shadowNormalBias=N.normalBias,D.shadowRadius=N.radius,D.shadowMapSize=N.mapSize,D.shadowCameraNear=N.camera.near,D.shadowCameraFar=N.camera.far,i.pointShadow[m]=D,i.pointShadowMap[m]=X,i.pointShadowMatrix[m]=C.shadow.matrix,M++}i.point[m]=T,m++}else if(C.isHemisphereLight){let T=t.get(C);T.skyColor.copy(C.color).multiplyScalar(L),T.groundColor.copy(C.groundColor).multiplyScalar(L),i.hemi[f]=T,f++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=rt.LTC_FLOAT_1,i.rectAreaLTC2=rt.LTC_FLOAT_2):(i.rectAreaLTC1=rt.LTC_HALF_1,i.rectAreaLTC2=rt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=p;let R=i.hash;(R.directionalLength!==d||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==f||R.numDirectionalShadows!==b||R.numPointShadows!==M||R.numSpotShadows!==I||R.numSpotMaps!==P||R.numLightProbes!==q)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=f,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=I,i.spotShadowMap.length=I,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=I+P-E,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=q,R.directionalLength=d,R.pointLength=m,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=f,R.numDirectionalShadows=b,R.numPointShadows=M,R.numSpotShadows=I,R.numSpotMaps=P,R.numLightProbes=q,i.version=T0++)}function l(c,h){let u=0,p=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let f=0,b=c.length;f<b;f++){let M=c[f];if(M.isDirectionalLight){let I=i.directional[u];I.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(g),u++}else if(M.isSpotLight){let I=i.spot[d];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(g),I.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(g),d++}else if(M.isRectAreaLight){let I=i.rectArea[m];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(g),o.identity(),a.copy(M.matrixWorld),a.premultiply(g),o.extractRotation(a),I.halfWidth.set(M.width*.5,0,0),I.halfHeight.set(0,M.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){let I=i.point[p];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(g),p++}else if(M.isHemisphereLight){let I=i.hemi[x];I.direction.setFromMatrixPosition(M.matrixWorld),I.direction.transformDirection(g),x++}}}return{setup:r,setupView:l,state:i}}function Rh(n){let t=new q0(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function a(h){e.push(h)}function o(h){i.push(h)}function r(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:r,setupLightsView:l,pushLight:a,pushShadow:o}}function V0(n){let t=new WeakMap;function e(s,a=0){let o=t.get(s),r;return o===void 0?(r=new Rh(n),t.set(s,[r])):a>=o.length?(r=new Rh(n),o.push(r)):r=o[a],r}function i(){t=new WeakMap}return{get:e,dispose:i}}var Ko=class extends Ai{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zo=class extends Ai{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},P0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function U0(n,t,e){let i=new bs,s=new mt,a=new mt,o=new oe,r=new Ko({depthPacking:Fd}),l=new Zo,c={},h=e.maxTextureSize,u={[jn]:qe,[qe]:jn,[Ge]:Ge},p=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:P0,fragmentShader:L0}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let m=new sn;m.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Zt(m,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dh;let f=this.type;this.render=function(E,q,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let A=n.getRenderTarget(),y=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),V=n.state;V.setBlending(Xn),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let L=f!==Mn&&this.type===Mn,U=f===Mn&&this.type!==Mn;for(let X=0,T=E.length;X<T;X++){let N=E[X],D=N.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let tt=D.getFrameExtents();if(s.multiply(tt),a.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/tt.x),s.x=a.x*tt.x,D.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/tt.y),s.y=a.y*tt.y,D.mapSize.y=a.y)),D.map===null||L===!0||U===!0){let gt=this.type!==Mn?{minFilter:nn,magFilter:nn}:{};D.map!==null&&D.map.dispose(),D.map=new qn(s.x,s.y,gt),D.map.texture.name=N.name+".shadowMap",D.camera.updateProjectionMatrix()}n.setRenderTarget(D.map),n.clear();let st=D.getViewportCount();for(let gt=0;gt<st;gt++){let Z=D.getViewport(gt);o.set(a.x*Z.x,a.y*Z.y,a.x*Z.z,a.y*Z.w),V.viewport(o),D.updateMatrices(N,gt),i=D.getFrustum(),I(q,R,D.camera,N,this.type)}D.isPointLightShadow!==!0&&this.type===Mn&&b(D,R),D.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(A,y,C)};function b(E,q){let R=t.update(x);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new qn(s.x,s.y)),p.uniforms.shadow_pass.value=E.map.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(q,null,R,p,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(q,null,R,d,x,null)}function M(E,q,R,A){let y=null,C=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)y=C;else if(y=R.isPointLight===!0?l:r,n.localClippingEnabled&&q.clipShadows===!0&&Array.isArray(q.clippingPlanes)&&q.clippingPlanes.length!==0||q.displacementMap&&q.displacementScale!==0||q.alphaMap&&q.alphaTest>0||q.map&&q.alphaTest>0){let V=y.uuid,L=q.uuid,U=c[V];U===void 0&&(U={},c[V]=U);let X=U[L];X===void 0&&(X=y.clone(),U[L]=X,q.addEventListener("dispose",P)),y=X}if(y.visible=q.visible,y.wireframe=q.wireframe,A===Mn?y.side=q.shadowSide!==null?q.shadowSide:q.side:y.side=q.shadowSide!==null?q.shadowSide:u[q.side],y.alphaMap=q.alphaMap,y.alphaTest=q.alphaTest,y.map=q.map,y.clipShadows=q.clipShadows,y.clippingPlanes=q.clippingPlanes,y.clipIntersection=q.clipIntersection,y.displacementMap=q.displacementMap,y.displacementScale=q.displacementScale,y.displacementBias=q.displacementBias,y.wireframeLinewidth=q.wireframeLinewidth,y.linewidth=q.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let V=n.properties.get(y);V.light=R}return y}function I(E,q,R,A,y){if(E.visible===!1)return;if(E.layers.test(q.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===Mn)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let L=t.update(E),U=E.material;if(Array.isArray(U)){let X=L.groups;for(let T=0,N=X.length;T<N;T++){let D=X[T],tt=U[D.materialIndex];if(tt&&tt.visible){let st=M(E,tt,A,y);E.onBeforeShadow(n,E,q,R,L,st,D),n.renderBufferDirect(R,null,L,st,E,D),E.onAfterShadow(n,E,q,R,L,st,D)}}}else if(U.visible){let X=M(E,U,A,y);E.onBeforeShadow(n,E,q,R,L,X,null),n.renderBufferDirect(R,null,L,X,E,null),E.onAfterShadow(n,E,q,R,L,X,null)}}let V=E.children;for(let L=0,U=V.length;L<U;L++)I(V[L],q,R,A,y)}function P(E){E.target.removeEventListener("dispose",P);for(let R in c){let A=c[R],y=E.target.uuid;y in A&&(A[y].dispose(),delete A[y])}}}var D0={[Ja]:Qa,[$a]:no,[to]:io,[Wi]:eo,[Qa]:Ja,[no]:$a,[io]:to,[eo]:Wi};function N0(n,t){function e(){let k=!1,at=new oe,Y=null,Q=new oe(0,0,0,0);return{setMask:function(ut){Y!==ut&&!k&&(n.colorMask(ut,ut,ut,ut),Y=ut)},setLocked:function(ut){k=ut},setClear:function(ut,ct,Vt,ae,xe){xe===!0&&(ut*=ae,ct*=ae,Vt*=ae),at.set(ut,ct,Vt,ae),Q.equals(at)===!1&&(n.clearColor(ut,ct,Vt,ae),Q.copy(at))},reset:function(){k=!1,Y=null,Q.set(-1,0,0,0)}}}function i(){let k=!1,at=!1,Y=null,Q=null,ut=null;return{setReversed:function(ct){if(at!==ct){let Vt=t.get("EXT_clip_control");at?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);let ae=ut;ut=null,this.setClear(ae)}at=ct},getReversed:function(){return at},setTest:function(ct){ct?ot(n.DEPTH_TEST):wt(n.DEPTH_TEST)},setMask:function(ct){Y!==ct&&!k&&(n.depthMask(ct),Y=ct)},setFunc:function(ct){if(at&&(ct=D0[ct]),Q!==ct){switch(ct){case Ja:n.depthFunc(n.NEVER);break;case Qa:n.depthFunc(n.ALWAYS);break;case $a:n.depthFunc(n.LESS);break;case Wi:n.depthFunc(n.LEQUAL);break;case to:n.depthFunc(n.EQUAL);break;case eo:n.depthFunc(n.GEQUAL);break;case no:n.depthFunc(n.GREATER);break;case io:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Q=ct}},setLocked:function(ct){k=ct},setClear:function(ct){ut!==ct&&(at&&(ct=1-ct),n.clearDepth(ct),ut=ct)},reset:function(){k=!1,Y=null,Q=null,ut=null,at=!1}}}function s(){let k=!1,at=null,Y=null,Q=null,ut=null,ct=null,Vt=null,ae=null,xe=null;return{setTest:function(Jt){k||(Jt?ot(n.STENCIL_TEST):wt(n.STENCIL_TEST))},setMask:function(Jt){at!==Jt&&!k&&(n.stencilMask(Jt),at=Jt)},setFunc:function(Jt,Ye,gn){(Y!==Jt||Q!==Ye||ut!==gn)&&(n.stencilFunc(Jt,Ye,gn),Y=Jt,Q=Ye,ut=gn)},setOp:function(Jt,Ye,gn){(ct!==Jt||Vt!==Ye||ae!==gn)&&(n.stencilOp(Jt,Ye,gn),ct=Jt,Vt=Ye,ae=gn)},setLocked:function(Jt){k=Jt},setClear:function(Jt){xe!==Jt&&(n.clearStencil(Jt),xe=Jt)},reset:function(){k=!1,at=null,Y=null,Q=null,ut=null,ct=null,Vt=null,ae=null,xe=null}}}let a=new e,o=new i,r=new s,l=new WeakMap,c=new WeakMap,h={},u={},p=new WeakMap,d=[],m=null,x=!1,g=null,f=null,b=null,M=null,I=null,P=null,E=null,q=new Ot(0,0,0),R=0,A=!1,y=null,C=null,V=null,L=null,U=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,N=0,D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(D)[1]),T=N>=1):D.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),T=N>=2);let tt=null,st={},gt=n.getParameter(n.SCISSOR_BOX),Z=n.getParameter(n.VIEWPORT),_t=new oe().fromArray(gt),j=new oe().fromArray(Z);function it(k,at,Y,Q){let ut=new Uint8Array(4),ct=n.createTexture();n.bindTexture(k,ct),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Vt=0;Vt<Y;Vt++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(at,0,n.RGBA,1,1,Q,0,n.RGBA,n.UNSIGNED_BYTE,ut):n.texImage2D(at+Vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ut);return ct}let vt={};vt[n.TEXTURE_2D]=it(n.TEXTURE_2D,n.TEXTURE_2D,1),vt[n.TEXTURE_CUBE_MAP]=it(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[n.TEXTURE_2D_ARRAY]=it(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),vt[n.TEXTURE_3D]=it(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),r.setClear(0),ot(n.DEPTH_TEST),o.setFunc(Wi),kt(!1),Ft(Vc),ot(n.CULL_FACE),z(Xn);function ot(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function wt(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function qt(k,at){return u[k]!==at?(n.bindFramebuffer(k,at),u[k]=at,k===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=at),k===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=at),!0):!1}function Nt(k,at){let Y=d,Q=!1;if(k){Y=p.get(at),Y===void 0&&(Y=[],p.set(at,Y));let ut=k.textures;if(Y.length!==ut.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let ct=0,Vt=ut.length;ct<Vt;ct++)Y[ct]=n.COLOR_ATTACHMENT0+ct;Y.length=ut.length,Q=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,Q=!0);Q&&n.drawBuffers(Y)}function re(k){return m!==k?(n.useProgram(k),m=k,!0):!1}let Gt={[hi]:n.FUNC_ADD,[dd]:n.FUNC_SUBTRACT,[fd]:n.FUNC_REVERSE_SUBTRACT};Gt[pd]=n.MIN,Gt[gd]=n.MAX;let ce={[md]:n.ZERO,[Ad]:n.ONE,[yd]:n.SRC_COLOR,[Ka]:n.SRC_ALPHA,[bd]:n.SRC_ALPHA_SATURATE,[Id]:n.DST_COLOR,[vd]:n.DST_ALPHA,[xd]:n.ONE_MINUS_SRC_COLOR,[Za]:n.ONE_MINUS_SRC_ALPHA,[_d]:n.ONE_MINUS_DST_COLOR,[Cd]:n.ONE_MINUS_DST_ALPHA,[Md]:n.CONSTANT_COLOR,[Sd]:n.ONE_MINUS_CONSTANT_COLOR,[wd]:n.CONSTANT_ALPHA,[Ed]:n.ONE_MINUS_CONSTANT_ALPHA};function z(k,at,Y,Q,ut,ct,Vt,ae,xe,Jt){if(k===Xn){x===!0&&(wt(n.BLEND),x=!1);return}if(x===!1&&(ot(n.BLEND),x=!0),k!==ud){if(k!==g||Jt!==A){if((f!==hi||I!==hi)&&(n.blendEquation(n.FUNC_ADD),f=hi,I=hi),Jt)switch(k){case Oi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pc:n.blendFunc(n.ONE,n.ONE);break;case Lc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Uc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Oi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Lc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Uc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}b=null,M=null,P=null,E=null,q.set(0,0,0),R=0,g=k,A=Jt}return}ut=ut||at,ct=ct||Y,Vt=Vt||Q,(at!==f||ut!==I)&&(n.blendEquationSeparate(Gt[at],Gt[ut]),f=at,I=ut),(Y!==b||Q!==M||ct!==P||Vt!==E)&&(n.blendFuncSeparate(ce[Y],ce[Q],ce[ct],ce[Vt]),b=Y,M=Q,P=ct,E=Vt),(ae.equals(q)===!1||xe!==R)&&(n.blendColor(ae.r,ae.g,ae.b,xe),q.copy(ae),R=xe),g=k,A=!1}function Fe(k,at){k.side===Ge?wt(n.CULL_FACE):ot(n.CULL_FACE);let Y=k.side===qe;at&&(Y=!Y),kt(Y),k.blending===Oi&&k.transparent===!1?z(Xn):z(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),a.setMask(k.colorWrite);let Q=k.stencilWrite;r.setTest(Q),Q&&(r.setMask(k.stencilWriteMask),r.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),r.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ee(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ot(n.SAMPLE_ALPHA_TO_COVERAGE):wt(n.SAMPLE_ALPHA_TO_COVERAGE)}function kt(k){y!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),y=k)}function Ft(k){k!==ld?(ot(n.CULL_FACE),k!==C&&(k===Vc?n.cullFace(n.BACK):k===cd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):wt(n.CULL_FACE),C=k}function Mt(k){k!==V&&(T&&n.lineWidth(k),V=k)}function ee(k,at,Y){k?(ot(n.POLYGON_OFFSET_FILL),(L!==at||U!==Y)&&(n.polygonOffset(at,Y),L=at,U=Y)):wt(n.POLYGON_OFFSET_FILL)}function bt(k){k?ot(n.SCISSOR_TEST):wt(n.SCISSOR_TEST)}function w(k){k===void 0&&(k=n.TEXTURE0+X-1),tt!==k&&(n.activeTexture(k),tt=k)}function v(k,at,Y){Y===void 0&&(tt===null?Y=n.TEXTURE0+X-1:Y=tt);let Q=st[Y];Q===void 0&&(Q={type:void 0,texture:void 0},st[Y]=Q),(Q.type!==k||Q.texture!==at)&&(tt!==Y&&(n.activeTexture(Y),tt=Y),n.bindTexture(k,at||vt[k]),Q.type=k,Q.texture=at)}function G(){let k=st[tt];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function J(){try{n.compressedTexImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $(){try{n.compressedTexImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function K(){try{n.texSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ct(){try{n.texSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function lt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function dt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ht(){try{n.texStorage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function et(){try{n.texStorage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ft(){try{n.texImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function St(){try{n.texImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Et(k){_t.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),_t.copy(k))}function pt(k){j.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),j.copy(k))}function Bt(k,at){let Y=c.get(at);Y===void 0&&(Y=new WeakMap,c.set(at,Y));let Q=Y.get(k);Q===void 0&&(Q=n.getUniformBlockIndex(at,k.name),Y.set(k,Q))}function Ut(k,at){let Q=c.get(at).get(k);l.get(at)!==Q&&(n.uniformBlockBinding(at,Q,k.__bindingPointIndex),l.set(at,Q))}function $t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},tt=null,st={},u={},p=new WeakMap,d=[],m=null,x=!1,g=null,f=null,b=null,M=null,I=null,P=null,E=null,q=new Ot(0,0,0),R=0,A=!1,y=null,C=null,V=null,L=null,U=null,_t.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),a.reset(),o.reset(),r.reset()}return{buffers:{color:a,depth:o,stencil:r},enable:ot,disable:wt,bindFramebuffer:qt,drawBuffers:Nt,useProgram:re,setBlending:z,setMaterial:Fe,setFlipSided:kt,setCullFace:Ft,setLineWidth:Mt,setPolygonOffset:ee,setScissorTest:bt,activeTexture:w,bindTexture:v,unbindTexture:G,compressedTexImage2D:J,compressedTexImage3D:$,texImage2D:ft,texImage3D:St,updateUBOMapping:Bt,uniformBlockBinding:Ut,texStorage2D:Ht,texStorage3D:et,texSubImage2D:K,texSubImage3D:Ct,compressedTexSubImage2D:lt,compressedTexSubImage3D:dt,scissor:Et,viewport:pt,reset:$t}}function qh(n,t,e,i){let s=k0(i);switch(e){case zh:return n*t;case Hh:return n*t;case Wh:return n*t*2;case Xh:return n*t/s.components*s.byteLength;case bl:return n*t/s.components*s.byteLength;case Yh:return n*t*2/s.components*s.byteLength;case Ml:return n*t*2/s.components*s.byteLength;case Gh:return n*t*3/s.components*s.byteLength;case en:return n*t*4/s.components*s.byteLength;case Sl:return n*t*4/s.components*s.byteLength;case vr:case Cr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ir:case _r:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case co:case uo:return Math.max(n,16)*Math.max(t,8)/4;case lo:case ho:return Math.max(n,8)*Math.max(t,8)/2;case fo:case po:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case go:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case mo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case yo:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case xo:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case vo:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Co:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Io:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case _o:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case bo:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case So:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case wo:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Eo:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case To:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case br:case Ro:case qo:return Math.ceil(n/4)*Math.ceil(t/4)*16;case jh:case Vo:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Po:case Lo:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function k0(n){switch(n){case Rn:case Fh:return{byteLength:1,components:1};case Is:case Bh:case Ts:return{byteLength:2,components:1};case Il:case _l:return{byteLength:2,components:4};case gi:case Cl:case wn:return{byteLength:4,components:1};case Oh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function F0(n,t,e,i,s,a,o){let r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new mt,h=new WeakMap,u,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,v){return d?new OffscreenCanvas(w,v):wr("canvas")}function x(w,v,G){let J=1,$=bt(w);if(($.width>G||$.height>G)&&(J=G/Math.max($.width,$.height)),J<1)if(typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&w instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&w instanceof ImageBitmap||typeof VideoFrame!="undefined"&&w instanceof VideoFrame){let K=Math.floor(J*$.width),Ct=Math.floor(J*$.height);u===void 0&&(u=m(K,Ct));let lt=v?m(K,Ct):u;return lt.width=K,lt.height=Ct,lt.getContext("2d").drawImage(w,0,0,K,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+K+"x"+Ct+")."),lt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),w;return w}function g(w){return w.generateMipmaps}function f(w){n.generateMipmap(w)}function b(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(w,v,G,J,$=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let K=v;if(v===n.RED&&(G===n.FLOAT&&(K=n.R32F),G===n.HALF_FLOAT&&(K=n.R16F),G===n.UNSIGNED_BYTE&&(K=n.R8)),v===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.R8UI),G===n.UNSIGNED_SHORT&&(K=n.R16UI),G===n.UNSIGNED_INT&&(K=n.R32UI),G===n.BYTE&&(K=n.R8I),G===n.SHORT&&(K=n.R16I),G===n.INT&&(K=n.R32I)),v===n.RG&&(G===n.FLOAT&&(K=n.RG32F),G===n.HALF_FLOAT&&(K=n.RG16F),G===n.UNSIGNED_BYTE&&(K=n.RG8)),v===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RG8UI),G===n.UNSIGNED_SHORT&&(K=n.RG16UI),G===n.UNSIGNED_INT&&(K=n.RG32UI),G===n.BYTE&&(K=n.RG8I),G===n.SHORT&&(K=n.RG16I),G===n.INT&&(K=n.RG32I)),v===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGB8UI),G===n.UNSIGNED_SHORT&&(K=n.RGB16UI),G===n.UNSIGNED_INT&&(K=n.RGB32UI),G===n.BYTE&&(K=n.RGB8I),G===n.SHORT&&(K=n.RGB16I),G===n.INT&&(K=n.RGB32I)),v===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),G===n.UNSIGNED_INT&&(K=n.RGBA32UI),G===n.BYTE&&(K=n.RGBA8I),G===n.SHORT&&(K=n.RGBA16I),G===n.INT&&(K=n.RGBA32I)),v===n.RGB&&G===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),v===n.RGBA){let Ct=$?Jr:Wt.getTransfer(J);G===n.FLOAT&&(K=n.RGBA32F),G===n.HALF_FLOAT&&(K=n.RGBA16F),G===n.UNSIGNED_BYTE&&(K=Ct===Qt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function I(w,v){let G;return w?v===null||v===gi||v===ji?G=n.DEPTH24_STENCIL8:v===wn?G=n.DEPTH32F_STENCIL8:v===Is&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===gi||v===ji?G=n.DEPTH_COMPONENT24:v===wn?G=n.DEPTH_COMPONENT32F:v===Is&&(G=n.DEPTH_COMPONENT16),G}function P(w,v){return g(w)===!0||w.isFramebufferTexture&&w.minFilter!==nn&&w.minFilter!==dn?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function E(w){let v=w.target;v.removeEventListener("dispose",E),R(v),v.isVideoTexture&&h.delete(v)}function q(w){let v=w.target;v.removeEventListener("dispose",q),y(v)}function R(w){let v=i.get(w);if(v.__webglInit===void 0)return;let G=w.source,J=p.get(G);if(J){let $=J[v.__cacheKey];$.usedTimes--,$.usedTimes===0&&A(w),Object.keys(J).length===0&&p.delete(G)}i.remove(w)}function A(w){let v=i.get(w);n.deleteTexture(v.__webglTexture);let G=w.source,J=p.get(G);delete J[v.__cacheKey],o.memory.textures--}function y(w){let v=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(v.__webglFramebuffer[J]))for(let $=0;$<v.__webglFramebuffer[J].length;$++)n.deleteFramebuffer(v.__webglFramebuffer[J][$]);else n.deleteFramebuffer(v.__webglFramebuffer[J]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[J])}else{if(Array.isArray(v.__webglFramebuffer))for(let J=0;J<v.__webglFramebuffer.length;J++)n.deleteFramebuffer(v.__webglFramebuffer[J]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let J=0;J<v.__webglColorRenderbuffer.length;J++)v.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[J]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let G=w.textures;for(let J=0,$=G.length;J<$;J++){let K=i.get(G[J]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(G[J])}i.remove(w)}let C=0;function V(){C=0}function L(){let w=C;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),C+=1,w}function U(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function X(w,v){let G=i.get(w);if(w.isVideoTexture&&Mt(w),w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){let J=w.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(G,w,v);return}}e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+v)}function T(w,v){let G=i.get(w);if(w.version>0&&G.__version!==w.version){j(G,w,v);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+v)}function N(w,v){let G=i.get(w);if(w.version>0&&G.__version!==w.version){j(G,w,v);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+v)}function D(w,v){let G=i.get(w);if(w.version>0&&G.__version!==w.version){it(G,w,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+v)}let tt={[ao]:n.REPEAT,[fi]:n.CLAMP_TO_EDGE,[oo]:n.MIRRORED_REPEAT},st={[nn]:n.NEAREST,[Nd]:n.NEAREST_MIPMAP_NEAREST,[Js]:n.NEAREST_MIPMAP_LINEAR,[dn]:n.LINEAR,[ga]:n.LINEAR_MIPMAP_NEAREST,[pi]:n.LINEAR_MIPMAP_LINEAR},gt={[Od]:n.NEVER,[Yd]:n.ALWAYS,[zd]:n.LESS,[Zh]:n.LEQUAL,[Gd]:n.EQUAL,[Xd]:n.GEQUAL,[Hd]:n.GREATER,[Wd]:n.NOTEQUAL};function Z(w,v){if(v.type===wn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===dn||v.magFilter===ga||v.magFilter===Js||v.magFilter===pi||v.minFilter===dn||v.minFilter===ga||v.minFilter===Js||v.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,tt[v.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,tt[v.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,tt[v.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,st[v.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,st[v.minFilter]),v.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,gt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===nn||v.minFilter!==Js&&v.minFilter!==pi||v.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(w,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function _t(w,v){let G=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",E));let J=v.source,$=p.get(J);$===void 0&&($={},p.set(J,$));let K=U(v);if(K!==w.__cacheKey){$[K]===void 0&&($[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),$[K].usedTimes++;let Ct=$[w.__cacheKey];Ct!==void 0&&($[w.__cacheKey].usedTimes--,Ct.usedTimes===0&&A(v)),w.__cacheKey=K,w.__webglTexture=$[K].texture}return G}function j(w,v,G){let J=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(J=n.TEXTURE_3D);let $=_t(w,v),K=v.source;e.bindTexture(J,w.__webglTexture,n.TEXTURE0+G);let Ct=i.get(K);if(K.version!==Ct.__version||$===!0){e.activeTexture(n.TEXTURE0+G);let lt=Wt.getPrimaries(Wt.workingColorSpace),dt=v.colorSpace===Wn?null:Wt.getPrimaries(v.colorSpace),Ht=v.colorSpace===Wn||lt===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);let et=x(v.image,!1,s.maxTextureSize);et=ee(v,et);let ft=a.convert(v.format,v.colorSpace),St=a.convert(v.type),Et=M(v.internalFormat,ft,St,v.colorSpace,v.isVideoTexture);Z(J,v);let pt,Bt=v.mipmaps,Ut=v.isVideoTexture!==!0,$t=Ct.__version===void 0||$===!0,k=K.dataReady,at=P(v,et);if(v.isDepthTexture)Et=I(v.format===Ki,v.type),$t&&(Ut?e.texStorage2D(n.TEXTURE_2D,1,Et,et.width,et.height):e.texImage2D(n.TEXTURE_2D,0,Et,et.width,et.height,0,ft,St,null));else if(v.isDataTexture)if(Bt.length>0){Ut&&$t&&e.texStorage2D(n.TEXTURE_2D,at,Et,Bt[0].width,Bt[0].height);for(let Y=0,Q=Bt.length;Y<Q;Y++)pt=Bt[Y],Ut?k&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,pt.width,pt.height,ft,St,pt.data):e.texImage2D(n.TEXTURE_2D,Y,Et,pt.width,pt.height,0,ft,St,pt.data);v.generateMipmaps=!1}else Ut?($t&&e.texStorage2D(n.TEXTURE_2D,at,Et,et.width,et.height),k&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,et.width,et.height,ft,St,et.data)):e.texImage2D(n.TEXTURE_2D,0,Et,et.width,et.height,0,ft,St,et.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ut&&$t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,at,Et,Bt[0].width,Bt[0].height,et.depth);for(let Y=0,Q=Bt.length;Y<Q;Y++)if(pt=Bt[Y],v.format!==en)if(ft!==null)if(Ut){if(k)if(v.layerUpdates.size>0){let ut=qh(pt.width,pt.height,v.format,v.type);for(let ct of v.layerUpdates){let Vt=pt.data.subarray(ct*ut/pt.data.BYTES_PER_ELEMENT,(ct+1)*ut/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,ct,pt.width,pt.height,1,ft,Vt)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,pt.width,pt.height,et.depth,ft,pt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,Et,pt.width,pt.height,et.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?k&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,pt.width,pt.height,et.depth,ft,St,pt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Y,Et,pt.width,pt.height,et.depth,0,ft,St,pt.data)}else{Ut&&$t&&e.texStorage2D(n.TEXTURE_2D,at,Et,Bt[0].width,Bt[0].height);for(let Y=0,Q=Bt.length;Y<Q;Y++)pt=Bt[Y],v.format!==en?ft!==null?Ut?k&&e.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,pt.width,pt.height,ft,pt.data):e.compressedTexImage2D(n.TEXTURE_2D,Y,Et,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?k&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,pt.width,pt.height,ft,St,pt.data):e.texImage2D(n.TEXTURE_2D,Y,Et,pt.width,pt.height,0,ft,St,pt.data)}else if(v.isDataArrayTexture)if(Ut){if($t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,at,Et,et.width,et.height,et.depth),k)if(v.layerUpdates.size>0){let Y=qh(et.width,et.height,v.format,v.type);for(let Q of v.layerUpdates){let ut=et.data.subarray(Q*Y/et.data.BYTES_PER_ELEMENT,(Q+1)*Y/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,et.width,et.height,1,ft,St,ut)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,ft,St,et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Et,et.width,et.height,et.depth,0,ft,St,et.data);else if(v.isData3DTexture)Ut?($t&&e.texStorage3D(n.TEXTURE_3D,at,Et,et.width,et.height,et.depth),k&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,ft,St,et.data)):e.texImage3D(n.TEXTURE_3D,0,Et,et.width,et.height,et.depth,0,ft,St,et.data);else if(v.isFramebufferTexture){if($t)if(Ut)e.texStorage2D(n.TEXTURE_2D,at,Et,et.width,et.height);else{let Y=et.width,Q=et.height;for(let ut=0;ut<at;ut++)e.texImage2D(n.TEXTURE_2D,ut,Et,Y,Q,0,ft,St,null),Y>>=1,Q>>=1}}else if(Bt.length>0){if(Ut&&$t){let Y=bt(Bt[0]);e.texStorage2D(n.TEXTURE_2D,at,Et,Y.width,Y.height)}for(let Y=0,Q=Bt.length;Y<Q;Y++)pt=Bt[Y],Ut?k&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,ft,St,pt):e.texImage2D(n.TEXTURE_2D,Y,Et,ft,St,pt);v.generateMipmaps=!1}else if(Ut){if($t){let Y=bt(et);e.texStorage2D(n.TEXTURE_2D,at,Et,Y.width,Y.height)}k&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ft,St,et)}else e.texImage2D(n.TEXTURE_2D,0,Et,ft,St,et);g(v)&&f(J),Ct.__version=K.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function it(w,v,G){if(v.image.length!==6)return;let J=_t(w,v),$=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+G);let K=i.get($);if($.version!==K.__version||J===!0){e.activeTexture(n.TEXTURE0+G);let Ct=Wt.getPrimaries(Wt.workingColorSpace),lt=v.colorSpace===Wn?null:Wt.getPrimaries(v.colorSpace),dt=v.colorSpace===Wn||Ct===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Ht=v.isCompressedTexture||v.image[0].isCompressedTexture,et=v.image[0]&&v.image[0].isDataTexture,ft=[];for(let Q=0;Q<6;Q++)!Ht&&!et?ft[Q]=x(v.image[Q],!0,s.maxCubemapSize):ft[Q]=et?v.image[Q].image:v.image[Q],ft[Q]=ee(v,ft[Q]);let St=ft[0],Et=a.convert(v.format,v.colorSpace),pt=a.convert(v.type),Bt=M(v.internalFormat,Et,pt,v.colorSpace),Ut=v.isVideoTexture!==!0,$t=K.__version===void 0||J===!0,k=$.dataReady,at=P(v,St);Z(n.TEXTURE_CUBE_MAP,v);let Y;if(Ht){Ut&&$t&&e.texStorage2D(n.TEXTURE_CUBE_MAP,at,Bt,St.width,St.height);for(let Q=0;Q<6;Q++){Y=ft[Q].mipmaps;for(let ut=0;ut<Y.length;ut++){let ct=Y[ut];v.format!==en?Et!==null?Ut?k&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut,0,0,ct.width,ct.height,Et,ct.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut,Bt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut,0,0,ct.width,ct.height,Et,pt,ct.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut,Bt,ct.width,ct.height,0,Et,pt,ct.data)}}}else{if(Y=v.mipmaps,Ut&&$t){Y.length>0&&at++;let Q=bt(ft[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,at,Bt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(et){Ut?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ft[Q].width,ft[Q].height,Et,pt,ft[Q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Bt,ft[Q].width,ft[Q].height,0,Et,pt,ft[Q].data);for(let ut=0;ut<Y.length;ut++){let Vt=Y[ut].image[Q].image;Ut?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut+1,0,0,Vt.width,Vt.height,Et,pt,Vt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut+1,Bt,Vt.width,Vt.height,0,Et,pt,Vt.data)}}else{Ut?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Et,pt,ft[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Bt,Et,pt,ft[Q]);for(let ut=0;ut<Y.length;ut++){let ct=Y[ut];Ut?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut+1,0,0,Et,pt,ct.image[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut+1,Bt,Et,pt,ct.image[Q])}}}g(v)&&f(n.TEXTURE_CUBE_MAP),K.__version=$.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function vt(w,v,G,J,$,K){let Ct=a.convert(G.format,G.colorSpace),lt=a.convert(G.type),dt=M(G.internalFormat,Ct,lt,G.colorSpace),Ht=i.get(v),et=i.get(G);if(et.__renderTarget=v,!Ht.__hasExternalTextures){let ft=Math.max(1,v.width>>K),St=Math.max(1,v.height>>K);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?e.texImage3D($,K,dt,ft,St,v.depth,0,Ct,lt,null):e.texImage2D($,K,dt,ft,St,0,Ct,lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,w),Ft(v)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,$,et.__webglTexture,0,kt(v)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,$,et.__webglTexture,K),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(w,v,G){if(n.bindRenderbuffer(n.RENDERBUFFER,w),v.depthBuffer){let J=v.depthTexture,$=J&&J.isDepthTexture?J.type:null,K=I(v.stencilBuffer,$),Ct=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=kt(v);Ft(v)?r.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,K,v.width,v.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,K,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,K,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ct,n.RENDERBUFFER,w)}else{let J=v.textures;for(let $=0;$<J.length;$++){let K=J[$],Ct=a.convert(K.format,K.colorSpace),lt=a.convert(K.type),dt=M(K.internalFormat,Ct,lt,K.colorSpace),Ht=kt(v);G&&Ft(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht,dt,v.width,v.height):Ft(v)?r.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ht,dt,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,dt,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function wt(w,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(v.depthTexture);J.__renderTarget=v,(!J.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),X(v.depthTexture,0);let $=J.__webglTexture,K=kt(v);if(v.depthTexture.format===zi)Ft(v)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,$,0);else if(v.depthTexture.format===Ki)Ft(v)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function qt(w){let v=i.get(w),G=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let J=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),J){let $=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,J.removeEventListener("dispose",$)};J.addEventListener("dispose",$),v.__depthDisposeCallback=$}v.__boundDepthTexture=J}if(w.depthTexture&&!v.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");wt(v.__webglFramebuffer,w)}else if(G){v.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[J]),v.__webglDepthbuffer[J]===void 0)v.__webglDepthbuffer[J]=n.createRenderbuffer(),ot(v.__webglDepthbuffer[J],w,!1);else{let $=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=v.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,K)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),ot(v.__webglDepthbuffer,w,!1);else{let J=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,$)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Nt(w,v,G){let J=i.get(w);v!==void 0&&vt(J.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&qt(w)}function re(w){let v=w.texture,G=i.get(w),J=i.get(v);w.addEventListener("dispose",q);let $=w.textures,K=w.isWebGLCubeRenderTarget===!0,Ct=$.length>1;if(Ct||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=v.version,o.memory.textures++),K){G.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(v.mipmaps&&v.mipmaps.length>0){G.__webglFramebuffer[lt]=[];for(let dt=0;dt<v.mipmaps.length;dt++)G.__webglFramebuffer[lt][dt]=n.createFramebuffer()}else G.__webglFramebuffer[lt]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){G.__webglFramebuffer=[];for(let lt=0;lt<v.mipmaps.length;lt++)G.__webglFramebuffer[lt]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Ct)for(let lt=0,dt=$.length;lt<dt;lt++){let Ht=i.get($[lt]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&Ft(w)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let lt=0;lt<$.length;lt++){let dt=$[lt];G.__webglColorRenderbuffer[lt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[lt]);let Ht=a.convert(dt.format,dt.colorSpace),et=a.convert(dt.type),ft=M(dt.internalFormat,Ht,et,dt.colorSpace,w.isXRRenderTarget===!0),St=kt(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,St,ft,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,G.__webglColorRenderbuffer[lt])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),ot(G.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Z(n.TEXTURE_CUBE_MAP,v);for(let lt=0;lt<6;lt++)if(v.mipmaps&&v.mipmaps.length>0)for(let dt=0;dt<v.mipmaps.length;dt++)vt(G.__webglFramebuffer[lt][dt],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,dt);else vt(G.__webglFramebuffer[lt],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);g(v)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let lt=0,dt=$.length;lt<dt;lt++){let Ht=$[lt],et=i.get(Ht);e.bindTexture(n.TEXTURE_2D,et.__webglTexture),Z(n.TEXTURE_2D,Ht),vt(G.__webglFramebuffer,w,Ht,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,0),g(Ht)&&f(n.TEXTURE_2D)}e.unbindTexture()}else{let lt=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(lt=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(lt,J.__webglTexture),Z(lt,v),v.mipmaps&&v.mipmaps.length>0)for(let dt=0;dt<v.mipmaps.length;dt++)vt(G.__webglFramebuffer[dt],w,v,n.COLOR_ATTACHMENT0,lt,dt);else vt(G.__webglFramebuffer,w,v,n.COLOR_ATTACHMENT0,lt,0);g(v)&&f(lt),e.unbindTexture()}w.depthBuffer&&qt(w)}function Gt(w){let v=w.textures;for(let G=0,J=v.length;G<J;G++){let $=v[G];if(g($)){let K=b(w),Ct=i.get($).__webglTexture;e.bindTexture(K,Ct),f(K),e.unbindTexture()}}}let ce=[],z=[];function Fe(w){if(w.samples>0){if(Ft(w)===!1){let v=w.textures,G=w.width,J=w.height,$=n.COLOR_BUFFER_BIT,K=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=i.get(w),lt=v.length>1;if(lt)for(let dt=0;dt<v.length;dt++)e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let dt=0;dt<v.length;dt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),lt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[dt]);let Ht=i.get(v[dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ht,0)}n.blitFramebuffer(0,0,G,J,0,0,G,J,$,n.NEAREST),l===!0&&(ce.length=0,z.length=0,ce.push(n.COLOR_ATTACHMENT0+dt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(ce.push(K),z.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,z)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ce))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),lt)for(let dt=0;dt<v.length;dt++){e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[dt]);let Ht=i.get(v[dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,Ht,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let v=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function kt(w){return Math.min(s.maxSamples,w.samples)}function Ft(w){let v=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Mt(w){let v=o.render.frame;h.get(w)!==v&&(h.set(w,v),w.update())}function ee(w,v){let G=w.colorSpace,J=w.format,$=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||G!==es&&G!==Wn&&(Wt.getTransfer(G)===Qt?(J!==en||$!==Rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),v}function bt(w){return typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame!="undefined"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=V,this.setTexture2D=X,this.setTexture2DArray=T,this.setTexture3D=N,this.setTextureCube=D,this.rebindTextures=Nt,this.setupRenderTarget=re,this.updateRenderTargetMipmap=Gt,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Ft}function B0(n,t){function e(i,s=Wn){let a,o=Wt.getTransfer(s);if(i===Rn)return n.UNSIGNED_BYTE;if(i===Il)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_l)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Oh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Fh)return n.BYTE;if(i===Bh)return n.SHORT;if(i===Is)return n.UNSIGNED_SHORT;if(i===Cl)return n.INT;if(i===gi)return n.UNSIGNED_INT;if(i===wn)return n.FLOAT;if(i===Ts)return n.HALF_FLOAT;if(i===zh)return n.ALPHA;if(i===Gh)return n.RGB;if(i===en)return n.RGBA;if(i===Hh)return n.LUMINANCE;if(i===Wh)return n.LUMINANCE_ALPHA;if(i===zi)return n.DEPTH_COMPONENT;if(i===Ki)return n.DEPTH_STENCIL;if(i===Xh)return n.RED;if(i===bl)return n.RED_INTEGER;if(i===Yh)return n.RG;if(i===Ml)return n.RG_INTEGER;if(i===Sl)return n.RGBA_INTEGER;if(i===vr||i===Cr||i===Ir||i===_r)if(o===Qt)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===vr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Cr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ir)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_r)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===vr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Cr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ir)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_r)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===lo||i===co||i===ho||i===uo)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===lo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===co)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ho)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===uo)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fo||i===po||i===go)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===fo||i===po)return o===Qt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===go)return o===Qt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===mo||i===Ao||i===yo||i===xo||i===vo||i===Co||i===Io||i===_o||i===bo||i===Mo||i===So||i===wo||i===Eo||i===To)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===mo)return o===Qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ao)return o===Qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yo)return o===Qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xo)return o===Qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vo)return o===Qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Co)return o===Qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Io)return o===Qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_o)return o===Qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bo)return o===Qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mo)return o===Qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===So)return o===Qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wo)return o===Qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Eo)return o===Qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===To)return o===Qt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===br||i===Ro||i===qo)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===br)return o===Qt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ro)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===qo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jh||i===Vo||i===Po||i===Lo)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===br)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Vo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Po)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lo)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ji?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Jo=class extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Re=class extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}},O0={type:"move"},xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,a=null,o=null,r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),f=this._getHandJoint(c,x);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&p>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(O0)))}return r!==null&&(r.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Re;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},z0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Qo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new We,a=t.properties.get(s);a.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new pn({vertexShader:z0,fragmentShader:G0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new Ji(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$o=class extends Kn{constructor(t,e){super();let i=this,s=null,a=1,o=null,r="local-floor",l=1,c=null,h=null,u=null,p=null,d=null,m=null,x=new Qo,g=e.getContextAttributes(),f=null,b=null,M=[],I=[],P=new mt,E=null,q=new ke;q.viewport=new oe;let R=new ke;R.viewport=new oe;let A=[q,R],y=new Jo,C=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let it=M[j];return it===void 0&&(it=new xs,M[j]=it),it.getTargetRaySpace()},this.getControllerGrip=function(j){let it=M[j];return it===void 0&&(it=new xs,M[j]=it),it.getGripSpace()},this.getHand=function(j){let it=M[j];return it===void 0&&(it=new xs,M[j]=it),it.getHandSpace()};function L(j){let it=I.indexOf(j.inputSource);if(it===-1)return;let vt=M[it];vt!==void 0&&(vt.update(j.inputSource,j.frame,c||o),vt.dispatchEvent({type:j.type,data:j.inputSource}))}function U(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",X);for(let j=0;j<M.length;j++){let it=I[j];it!==null&&(I[j]=null,M[j].disconnect(it))}C=null,V=null,x.reset(),t.setRenderTarget(f),d=null,p=null,u=null,s=null,b=null,_t.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",U),s.addEventListener("inputsourceschange",X),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){let it={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new qn(d.framebufferWidth,d.framebufferHeight,{format:en,type:Rn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let it=null,vt=null,ot=null;g.depth&&(ot=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=g.stencil?Ki:zi,vt=g.stencil?ji:gi);let wt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:a};u=new XRWebGLBinding(s,e),p=u.createProjectionLayer(wt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),b=new qn(p.textureWidth,p.textureHeight,{format:en,type:Rn,depthTexture:new Nr(p.textureWidth,p.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(r),_t.setContext(s),_t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function X(j){for(let it=0;it<j.removed.length;it++){let vt=j.removed[it],ot=I.indexOf(vt);ot>=0&&(I[ot]=null,M[ot].disconnect(vt))}for(let it=0;it<j.added.length;it++){let vt=j.added[it],ot=I.indexOf(vt);if(ot===-1){for(let qt=0;qt<M.length;qt++)if(qt>=I.length){I.push(vt),ot=qt;break}else if(I[qt]===null){I[qt]=vt,ot=qt;break}if(ot===-1)break}let wt=M[ot];wt&&wt.connect(vt)}}let T=new O,N=new O;function D(j,it,vt){T.setFromMatrixPosition(it.matrixWorld),N.setFromMatrixPosition(vt.matrixWorld);let ot=T.distanceTo(N),wt=it.projectionMatrix.elements,qt=vt.projectionMatrix.elements,Nt=wt[14]/(wt[10]-1),re=wt[14]/(wt[10]+1),Gt=(wt[9]+1)/wt[5],ce=(wt[9]-1)/wt[5],z=(wt[8]-1)/wt[0],Fe=(qt[8]+1)/qt[0],kt=Nt*z,Ft=Nt*Fe,Mt=ot/(-z+Fe),ee=Mt*-z;if(it.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(ee),j.translateZ(Mt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),wt[10]===-1)j.projectionMatrix.copy(it.projectionMatrix),j.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let bt=Nt+Mt,w=re+Mt,v=kt-ee,G=Ft+(ot-ee),J=Gt*re/w*bt,$=ce*re/w*bt;j.projectionMatrix.makePerspective(v,G,J,$,bt,w),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function tt(j,it){it===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(it.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let it=j.near,vt=j.far;x.texture!==null&&(x.depthNear>0&&(it=x.depthNear),x.depthFar>0&&(vt=x.depthFar)),y.near=R.near=q.near=it,y.far=R.far=q.far=vt,(C!==y.near||V!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,V=y.far),q.layers.mask=j.layers.mask|2,R.layers.mask=j.layers.mask|4,y.layers.mask=q.layers.mask|R.layers.mask;let ot=j.parent,wt=y.cameras;tt(y,ot);for(let qt=0;qt<wt.length;qt++)tt(wt[qt],ot);wt.length===2?D(y,q,R):y.projectionMatrix.copy(q.projectionMatrix),st(j,y,ot)};function st(j,it,vt){vt===null?j.matrix.copy(it.matrixWorld):(j.matrix.copy(vt.matrixWorld),j.matrix.invert(),j.matrix.multiply(it.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(it.projectionMatrix),j.projectionMatrixInverse.copy(it.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Do*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(j){l=j,p!==null&&(p.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let gt=null;function Z(j,it){if(h=it.getViewerPose(c||o),m=it,h!==null){let vt=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let ot=!1;vt.length!==y.cameras.length&&(y.cameras.length=0,ot=!0);for(let qt=0;qt<vt.length;qt++){let Nt=vt[qt],re=null;if(d!==null)re=d.getViewport(Nt);else{let ce=u.getViewSubImage(p,Nt);re=ce.viewport,qt===0&&(t.setRenderTargetTextures(b,ce.colorTexture,p.ignoreDepthValues?void 0:ce.depthStencilTexture),t.setRenderTarget(b))}let Gt=A[qt];Gt===void 0&&(Gt=new ke,Gt.layers.enable(qt),Gt.viewport=new oe,A[qt]=Gt),Gt.matrix.fromArray(Nt.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Nt.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(re.x,re.y,re.width,re.height),qt===0&&(y.matrix.copy(Gt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ot===!0&&y.cameras.push(Gt)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")){let qt=u.getDepthInformation(vt[0]);qt&&qt.isValid&&qt.texture&&x.init(t,qt,s.renderState)}}for(let vt=0;vt<M.length;vt++){let ot=I[vt],wt=M[vt];ot!==null&&wt!==void 0&&wt.update(ot,it,c||o)}gt&&gt(j,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),m=null}let _t=new tu;_t.setAnimationLoop(Z),this.setAnimationLoop=function(j){gt=j},this.dispose=function(){}}},li=new fn,H0=new le;function W0(n,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,$h(n)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,b,M,I){f.isMeshBasicMaterial||f.isMeshLambertMaterial?a(g,f):f.isMeshToonMaterial?(a(g,f),u(g,f)):f.isMeshPhongMaterial?(a(g,f),h(g,f)):f.isMeshStandardMaterial?(a(g,f),p(g,f),f.isMeshPhysicalMaterial&&d(g,f,I)):f.isMeshMatcapMaterial?(a(g,f),m(g,f)):f.isMeshDepthMaterial?a(g,f):f.isMeshDistanceMaterial?(a(g,f),x(g,f)):f.isMeshNormalMaterial?a(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&r(g,f)):f.isPointsMaterial?l(g,f,b,M):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===qe&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===qe&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let b=t.get(f),M=b.envMap,I=b.envMapRotation;M&&(g.envMap.value=M,li.copy(I),li.x*=-1,li.y*=-1,li.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),g.envMapRotation.value.setFromMatrix4(H0.makeRotationFromEuler(li)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function r(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,b,M){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*b,g.scale.value=M*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function p(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function d(g,f,b){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===qe&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function x(g,f){let b=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function X0(n,t,e,i){let s={},a={},o=[],r=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let I=M.program;i.uniformBlockBinding(b,I)}function c(b,M){let I=s[b.id];I===void 0&&(m(b),I=h(b),s[b.id]=I,b.addEventListener("dispose",g));let P=M.program;i.updateUBOMapping(b,P);let E=t.render.frame;a[b.id]!==E&&(p(b),a[b.id]=E)}function h(b){let M=u();b.__bindingPointIndex=M;let I=n.createBuffer(),P=b.__size,E=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,I),n.bufferData(n.UNIFORM_BUFFER,P,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,I),I}function u(){for(let b=0;b<r;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(b){let M=s[b.id],I=b.uniforms,P=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let E=0,q=I.length;E<q;E++){let R=Array.isArray(I[E])?I[E]:[I[E]];for(let A=0,y=R.length;A<y;A++){let C=R[A];if(d(C,E,A,P)===!0){let V=C.__offset,L=Array.isArray(C.value)?C.value:[C.value],U=0;for(let X=0;X<L.length;X++){let T=L[X],N=x(T);typeof T=="number"||typeof T=="boolean"?(C.__data[0]=T,n.bufferSubData(n.UNIFORM_BUFFER,V+U,C.__data)):T.isMatrix3?(C.__data[0]=T.elements[0],C.__data[1]=T.elements[1],C.__data[2]=T.elements[2],C.__data[3]=0,C.__data[4]=T.elements[3],C.__data[5]=T.elements[4],C.__data[6]=T.elements[5],C.__data[7]=0,C.__data[8]=T.elements[6],C.__data[9]=T.elements[7],C.__data[10]=T.elements[8],C.__data[11]=0):(T.toArray(C.__data,U),U+=N.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,V,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(b,M,I,P){let E=b.value,q=M+"_"+I;if(P[q]===void 0)return typeof E=="number"||typeof E=="boolean"?P[q]=E:P[q]=E.clone(),!0;{let R=P[q];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return P[q]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function m(b){let M=b.uniforms,I=0,P=16;for(let q=0,R=M.length;q<R;q++){let A=Array.isArray(M[q])?M[q]:[M[q]];for(let y=0,C=A.length;y<C;y++){let V=A[y],L=Array.isArray(V.value)?V.value:[V.value];for(let U=0,X=L.length;U<X;U++){let T=L[U],N=x(T),D=I%P,tt=D%N.boundary,st=D+tt;I+=tt,st!==0&&P-st<N.storage&&(I+=P-st),V.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=I,I+=N.storage}}}let E=I%P;return E>0&&(I+=P-E),b.__size=I,b.__cache={},this}function x(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function g(b){let M=b.target;M.removeEventListener("dispose",g);let I=o.indexOf(M.__bindingPointIndex);o.splice(I,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete a[M.id]}function f(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},a={}}return{bind:l,update:c,dispose:f}}var kr=class{constructor(t={}){let{canvas:e=Kd(),context:i=null,depth:s=!0,stencil:a=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,f=null,b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Te,this.toneMapping=Yn,this.toneMappingExposure=1;let I=this,P=!1,E=0,q=0,R=null,A=-1,y=null,C=new oe,V=new oe,L=null,U=new Ot(0),X=0,T=e.width,N=e.height,D=1,tt=null,st=null,gt=new oe(0,0,T,N),Z=new oe(0,0,T,N),_t=!1,j=new bs,it=!1,vt=!1,ot=new le,wt=new le,qt=new O,Nt=new oe,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Gt=!1;function ce(){return R===null?D:1}let z=i;function Fe(_,F){return e.getContext(_,F)}try{let _={alpha:!0,depth:s,stencil:a,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${xl}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",ct,!1),z===null){let F="webgl2";if(z=Fe(F,_),z===null)throw Fe(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let kt,Ft,Mt,ee,bt,w,v,G,J,$,K,Ct,lt,dt,Ht,et,ft,St,Et,pt,Bt,Ut,$t,k;function at(){kt=new lm(z),kt.init(),Ut=new B0(z,kt),Ft=new nm(z,kt,t,Ut),Mt=new N0(z,kt),Ft.reverseDepthBuffer&&p&&Mt.buffers.depth.setReversed(!0),ee=new um(z),bt=new b0,w=new F0(z,kt,Mt,bt,Ft,Ut,ee),v=new sm(I),G=new om(I),J=new yf(z),$t=new tm(z,J),$=new cm(z,J,ee,$t),K=new fm(z,$,J,ee),Et=new dm(z,Ft,w),et=new im(bt),Ct=new _0(I,v,G,kt,Ft,$t,et),lt=new W0(I,bt),dt=new S0,Ht=new V0(kt),St=new $g(I,v,G,Mt,K,d,l),ft=new U0(I,K,Ft),k=new X0(z,ee,Ft,Mt),pt=new em(z,kt,ee),Bt=new hm(z,kt,ee),ee.programs=Ct.programs,I.capabilities=Ft,I.extensions=kt,I.properties=bt,I.renderLists=dt,I.shadowMap=ft,I.state=Mt,I.info=ee}at();let Y=new $o(I,z);this.xr=Y,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let _=kt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=kt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(_){_!==void 0&&(D=_,this.setSize(T,N,!1))},this.getSize=function(_){return _.set(T,N)},this.setSize=function(_,F,H=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}T=_,N=F,e.width=Math.floor(_*D),e.height=Math.floor(F*D),H===!0&&(e.style.width=_+"px",e.style.height=F+"px"),this.setViewport(0,0,_,F)},this.getDrawingBufferSize=function(_){return _.set(T*D,N*D).floor()},this.setDrawingBufferSize=function(_,F,H){T=_,N=F,D=H,e.width=Math.floor(_*H),e.height=Math.floor(F*H),this.setViewport(0,0,_,F)},this.getCurrentViewport=function(_){return _.copy(C)},this.getViewport=function(_){return _.copy(gt)},this.setViewport=function(_,F,H,W){_.isVector4?gt.set(_.x,_.y,_.z,_.w):gt.set(_,F,H,W),Mt.viewport(C.copy(gt).multiplyScalar(D).round())},this.getScissor=function(_){return _.copy(Z)},this.setScissor=function(_,F,H,W){_.isVector4?Z.set(_.x,_.y,_.z,_.w):Z.set(_,F,H,W),Mt.scissor(V.copy(Z).multiplyScalar(D).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(_){Mt.setScissorTest(_t=_)},this.setOpaqueSort=function(_){tt=_},this.setTransparentSort=function(_){st=_},this.getClearColor=function(_){return _.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor.apply(St,arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha.apply(St,arguments)},this.clear=function(_=!0,F=!0,H=!0){let W=0;if(_){let B=!1;if(R!==null){let nt=R.texture.format;B=nt===Sl||nt===Ml||nt===bl}if(B){let nt=R.texture.type,ht=nt===Rn||nt===gi||nt===Is||nt===ji||nt===Il||nt===_l,At=St.getClearColor(),yt=St.getClearAlpha(),Tt=At.r,Pt=At.g,xt=At.b;ht?(m[0]=Tt,m[1]=Pt,m[2]=xt,m[3]=yt,z.clearBufferuiv(z.COLOR,0,m)):(x[0]=Tt,x[1]=Pt,x[2]=xt,x[3]=yt,z.clearBufferiv(z.COLOR,0,x))}else W|=z.COLOR_BUFFER_BIT}F&&(W|=z.DEPTH_BUFFER_BIT),H&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),dt.dispose(),Ht.dispose(),bt.dispose(),v.dispose(),G.dispose(),K.dispose(),$t.dispose(),k.dispose(),Ct.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Pl),Y.removeEventListener("sessionend",Ll),Qn.stop()};function Q(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let _=ee.autoReset,F=ft.enabled,H=ft.autoUpdate,W=ft.needsUpdate,B=ft.type;at(),ee.autoReset=_,ft.enabled=F,ft.autoUpdate=H,ft.needsUpdate=W,ft.type=B}function ct(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Vt(_){let F=_.target;F.removeEventListener("dispose",Vt),ae(F)}function ae(_){xe(_),bt.remove(_)}function xe(_){let F=bt.get(_).programs;F!==void 0&&(F.forEach(function(H){Ct.releaseProgram(H)}),_.isShaderMaterial&&Ct.releaseShaderCache(_))}this.renderBufferDirect=function(_,F,H,W,B,nt){F===null&&(F=re);let ht=B.isMesh&&B.matrixWorld.determinant()<0,At=Eu(_,F,H,W,B);Mt.setMaterial(W,ht);let yt=H.index,Tt=1;if(W.wireframe===!0){if(yt=$.getWireframeAttribute(H),yt===void 0)return;Tt=2}let Pt=H.drawRange,xt=H.attributes.position,Yt=Pt.start*Tt,te=(Pt.start+Pt.count)*Tt;nt!==null&&(Yt=Math.max(Yt,nt.start*Tt),te=Math.min(te,(nt.start+nt.count)*Tt)),yt!==null?(Yt=Math.max(Yt,0),te=Math.min(te,yt.count)):xt!=null&&(Yt=Math.max(Yt,0),te=Math.min(te,xt.count));let ne=te-Yt;if(ne<0||ne===1/0)return;$t.setup(B,W,At,H,yt);let Se,jt=pt;if(yt!==null&&(Se=J.get(yt),jt=Bt,jt.setIndex(Se)),B.isMesh)W.wireframe===!0?(Mt.setLineWidth(W.wireframeLinewidth*ce()),jt.setMode(z.LINES)):jt.setMode(z.TRIANGLES);else if(B.isLine){let It=W.linewidth;It===void 0&&(It=1),Mt.setLineWidth(It*ce()),B.isLineSegments?jt.setMode(z.LINES):B.isLineLoop?jt.setMode(z.LINE_LOOP):jt.setMode(z.LINE_STRIP)}else B.isPoints?jt.setMode(z.POINTS):B.isSprite&&jt.setMode(z.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)jt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))jt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let It=B._multiDrawStarts,mn=B._multiDrawCounts,Kt=B._multiDrawCount,je=yt?J.get(yt).bytesPerElement:1,Ci=bt.get(W).currentProgram.getUniforms();for(let Ve=0;Ve<Kt;Ve++)Ci.setValue(z,"_gl_DrawID",Ve),jt.render(It[Ve]/je,mn[Ve])}else if(B.isInstancedMesh)jt.renderInstances(Yt,ne,B.count);else if(H.isInstancedBufferGeometry){let It=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,mn=Math.min(H.instanceCount,It);jt.renderInstances(Yt,ne,mn)}else jt.render(Yt,ne)};function Jt(_,F,H){_.transparent===!0&&_.side===Ge&&_.forceSinglePass===!1?(_.side=qe,_.needsUpdate=!0,Ls(_,F,H),_.side=jn,_.needsUpdate=!0,Ls(_,F,H),_.side=Ge):Ls(_,F,H)}this.compile=function(_,F,H=null){H===null&&(H=_),f=Ht.get(H),f.init(F),M.push(f),H.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),_!==H&&_.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights();let W=new Set;return _.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let nt=B.material;if(nt)if(Array.isArray(nt))for(let ht=0;ht<nt.length;ht++){let At=nt[ht];Jt(At,H,B),W.add(At)}else Jt(nt,H,B),W.add(nt)}),M.pop(),f=null,W},this.compileAsync=function(_,F,H=null){let W=this.compile(_,F,H);return new Promise(B=>{function nt(){if(W.forEach(function(ht){bt.get(ht).currentProgram.isReady()&&W.delete(ht)}),W.size===0){B(_);return}setTimeout(nt,10)}kt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let Ye=null;function gn(_){Ye&&Ye(_)}function Pl(){Qn.stop()}function Ll(){Qn.start()}let Qn=new tu;Qn.setAnimationLoop(gn),typeof self!="undefined"&&Qn.setContext(self),this.setAnimationLoop=function(_){Ye=_,Y.setAnimationLoop(_),_===null?Qn.stop():Qn.start()},Y.addEventListener("sessionstart",Pl),Y.addEventListener("sessionend",Ll),this.render=function(_,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(F),F=Y.getCamera()),_.isScene===!0&&_.onBeforeRender(I,_,F,R),f=Ht.get(_,M.length),f.init(F),M.push(f),wt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),j.setFromProjectionMatrix(wt),vt=this.localClippingEnabled,it=et.init(this.clippingPlanes,vt),g=dt.get(_,b.length),g.init(),b.push(g),Y.enabled===!0&&Y.isPresenting===!0){let nt=I.xr.getDepthSensingMesh();nt!==null&&ia(nt,F,-1/0,I.sortObjects)}ia(_,F,0,I.sortObjects),g.finish(),I.sortObjects===!0&&g.sort(tt,st),Gt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Gt&&St.addToRenderList(g,_),this.info.render.frame++,it===!0&&et.beginShadows();let H=f.state.shadowsArray;ft.render(H,_,F),it===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=g.opaque,B=g.transmissive;if(f.setupLights(),F.isArrayCamera){let nt=F.cameras;if(B.length>0)for(let ht=0,At=nt.length;ht<At;ht++){let yt=nt[ht];Dl(W,B,_,yt)}Gt&&St.render(_);for(let ht=0,At=nt.length;ht<At;ht++){let yt=nt[ht];Ul(g,_,yt,yt.viewport)}}else B.length>0&&Dl(W,B,_,F),Gt&&St.render(_),Ul(g,_,F);R!==null&&(w.updateMultisampleRenderTarget(R),w.updateRenderTargetMipmap(R)),_.isScene===!0&&_.onAfterRender(I,_,F),$t.resetDefaultState(),A=-1,y=null,M.pop(),M.length>0?(f=M[M.length-1],it===!0&&et.setGlobalState(I.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function ia(_,F,H,W){if(_.visible===!1)return;if(_.layers.test(F.layers)){if(_.isGroup)H=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(F);else if(_.isLight)f.pushLight(_),_.castShadow&&f.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||j.intersectsSprite(_)){W&&Nt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(wt);let ht=K.update(_),At=_.material;At.visible&&g.push(_,ht,At,H,Nt.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||j.intersectsObject(_))){let ht=K.update(_),At=_.material;if(W&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Nt.copy(_.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Nt.copy(ht.boundingSphere.center)),Nt.applyMatrix4(_.matrixWorld).applyMatrix4(wt)),Array.isArray(At)){let yt=ht.groups;for(let Tt=0,Pt=yt.length;Tt<Pt;Tt++){let xt=yt[Tt],Yt=At[xt.materialIndex];Yt&&Yt.visible&&g.push(_,ht,Yt,H,Nt.z,xt)}}else At.visible&&g.push(_,ht,At,H,Nt.z,null)}}let nt=_.children;for(let ht=0,At=nt.length;ht<At;ht++)ia(nt[ht],F,H,W)}function Ul(_,F,H,W){let B=_.opaque,nt=_.transmissive,ht=_.transparent;f.setupLightsView(H),it===!0&&et.setGlobalState(I.clippingPlanes,H),W&&Mt.viewport(C.copy(W)),B.length>0&&Ps(B,F,H),nt.length>0&&Ps(nt,F,H),ht.length>0&&Ps(ht,F,H),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Dl(_,F,H,W){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[W.id]===void 0&&(f.state.transmissionRenderTarget[W.id]=new qn(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?Ts:Rn,minFilter:pi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Wt.workingColorSpace}));let nt=f.state.transmissionRenderTarget[W.id],ht=W.viewport||C;nt.setSize(ht.z,ht.w);let At=I.getRenderTarget();I.setRenderTarget(nt),I.getClearColor(U),X=I.getClearAlpha(),X<1&&I.setClearColor(16777215,.5),I.clear(),Gt&&St.render(H);let yt=I.toneMapping;I.toneMapping=Yn;let Tt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),f.setupLightsView(W),it===!0&&et.setGlobalState(I.clippingPlanes,W),Ps(_,H,W),w.updateMultisampleRenderTarget(nt),w.updateRenderTargetMipmap(nt),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let xt=0,Yt=F.length;xt<Yt;xt++){let te=F[xt],ne=te.object,Se=te.geometry,jt=te.material,It=te.group;if(jt.side===Ge&&ne.layers.test(W.layers)){let mn=jt.side;jt.side=qe,jt.needsUpdate=!0,Nl(ne,H,W,Se,jt,It),jt.side=mn,jt.needsUpdate=!0,Pt=!0}}Pt===!0&&(w.updateMultisampleRenderTarget(nt),w.updateRenderTargetMipmap(nt))}I.setRenderTarget(At),I.setClearColor(U,X),Tt!==void 0&&(W.viewport=Tt),I.toneMapping=yt}function Ps(_,F,H){let W=F.isScene===!0?F.overrideMaterial:null;for(let B=0,nt=_.length;B<nt;B++){let ht=_[B],At=ht.object,yt=ht.geometry,Tt=W===null?ht.material:W,Pt=ht.group;At.layers.test(H.layers)&&Nl(At,F,H,yt,Tt,Pt)}}function Nl(_,F,H,W,B,nt){_.onBeforeRender(I,F,H,W,B,nt),_.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),B.onBeforeRender(I,F,H,W,_,nt),B.transparent===!0&&B.side===Ge&&B.forceSinglePass===!1?(B.side=qe,B.needsUpdate=!0,I.renderBufferDirect(H,F,W,B,_,nt),B.side=jn,B.needsUpdate=!0,I.renderBufferDirect(H,F,W,B,_,nt),B.side=Ge):I.renderBufferDirect(H,F,W,B,_,nt),_.onAfterRender(I,F,H,W,B,nt)}function Ls(_,F,H){F.isScene!==!0&&(F=re);let W=bt.get(_),B=f.state.lights,nt=f.state.shadowsArray,ht=B.state.version,At=Ct.getParameters(_,B.state,nt,F,H),yt=Ct.getProgramCacheKey(At),Tt=W.programs;W.environment=_.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(_.isMeshStandardMaterial?G:v).get(_.envMap||W.environment),W.envMapRotation=W.environment!==null&&_.envMap===null?F.environmentRotation:_.envMapRotation,Tt===void 0&&(_.addEventListener("dispose",Vt),Tt=new Map,W.programs=Tt);let Pt=Tt.get(yt);if(Pt!==void 0){if(W.currentProgram===Pt&&W.lightsStateVersion===ht)return Fl(_,At),Pt}else At.uniforms=Ct.getUniforms(_),_.onBeforeCompile(At,I),Pt=Ct.acquireProgram(At,yt),Tt.set(yt,Pt),W.uniforms=At.uniforms;let xt=W.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(xt.clippingPlanes=et.uniform),Fl(_,At),W.needsLights=Ru(_),W.lightsStateVersion=ht,W.needsLights&&(xt.ambientLightColor.value=B.state.ambient,xt.lightProbe.value=B.state.probe,xt.directionalLights.value=B.state.directional,xt.directionalLightShadows.value=B.state.directionalShadow,xt.spotLights.value=B.state.spot,xt.spotLightShadows.value=B.state.spotShadow,xt.rectAreaLights.value=B.state.rectArea,xt.ltc_1.value=B.state.rectAreaLTC1,xt.ltc_2.value=B.state.rectAreaLTC2,xt.pointLights.value=B.state.point,xt.pointLightShadows.value=B.state.pointShadow,xt.hemisphereLights.value=B.state.hemi,xt.directionalShadowMap.value=B.state.directionalShadowMap,xt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,xt.spotShadowMap.value=B.state.spotShadowMap,xt.spotLightMatrix.value=B.state.spotLightMatrix,xt.spotLightMap.value=B.state.spotLightMap,xt.pointShadowMap.value=B.state.pointShadowMap,xt.pointShadowMatrix.value=B.state.pointShadowMatrix),W.currentProgram=Pt,W.uniformsList=null,Pt}function kl(_){if(_.uniformsList===null){let F=_.currentProgram.getUniforms();_.uniformsList=Hi.seqWithValue(F.seq,_.uniforms)}return _.uniformsList}function Fl(_,F){let H=bt.get(_);H.outputColorSpace=F.outputColorSpace,H.batching=F.batching,H.batchingColor=F.batchingColor,H.instancing=F.instancing,H.instancingColor=F.instancingColor,H.instancingMorph=F.instancingMorph,H.skinning=F.skinning,H.morphTargets=F.morphTargets,H.morphNormals=F.morphNormals,H.morphColors=F.morphColors,H.morphTargetsCount=F.morphTargetsCount,H.numClippingPlanes=F.numClippingPlanes,H.numIntersection=F.numClipIntersection,H.vertexAlphas=F.vertexAlphas,H.vertexTangents=F.vertexTangents,H.toneMapping=F.toneMapping}function Eu(_,F,H,W,B){F.isScene!==!0&&(F=re),w.resetTextureUnits();let nt=F.fog,ht=W.isMeshStandardMaterial?F.environment:null,At=R===null?I.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:es,yt=(W.isMeshStandardMaterial?G:v).get(W.envMap||ht),Tt=W.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Pt=!!H.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),xt=!!H.morphAttributes.position,Yt=!!H.morphAttributes.normal,te=!!H.morphAttributes.color,ne=Yn;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ne=I.toneMapping);let Se=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,jt=Se!==void 0?Se.length:0,It=bt.get(W),mn=f.state.lights;if(it===!0&&(vt===!0||_!==y)){let Be=_===y&&W.id===A;et.setState(W,_,Be)}let Kt=!1;W.version===It.__version?(It.needsLights&&It.lightsStateVersion!==mn.state.version||It.outputColorSpace!==At||B.isBatchedMesh&&It.batching===!1||!B.isBatchedMesh&&It.batching===!0||B.isBatchedMesh&&It.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&It.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&It.instancing===!1||!B.isInstancedMesh&&It.instancing===!0||B.isSkinnedMesh&&It.skinning===!1||!B.isSkinnedMesh&&It.skinning===!0||B.isInstancedMesh&&It.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&It.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&It.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&It.instancingMorph===!1&&B.morphTexture!==null||It.envMap!==yt||W.fog===!0&&It.fog!==nt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==et.numPlanes||It.numIntersection!==et.numIntersection)||It.vertexAlphas!==Tt||It.vertexTangents!==Pt||It.morphTargets!==xt||It.morphNormals!==Yt||It.morphColors!==te||It.toneMapping!==ne||It.morphTargetsCount!==jt)&&(Kt=!0):(Kt=!0,It.__version=W.version);let je=It.currentProgram;Kt===!0&&(je=Ls(W,F,B));let Ci=!1,Ve=!1,ss=!1,ie=je.getUniforms(),an=It.uniforms;if(Mt.useProgram(je.program)&&(Ci=!0,Ve=!0,ss=!0),W.id!==A&&(A=W.id,Ve=!0),Ci||y!==_){Mt.buffers.depth.getReversed()?(ot.copy(_.projectionMatrix),Jd(ot),Qd(ot),ie.setValue(z,"projectionMatrix",ot)):ie.setValue(z,"projectionMatrix",_.projectionMatrix),ie.setValue(z,"viewMatrix",_.matrixWorldInverse);let Pn=ie.map.cameraPosition;Pn!==void 0&&Pn.setValue(z,qt.setFromMatrixPosition(_.matrixWorld)),Ft.logarithmicDepthBuffer&&ie.setValue(z,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ie.setValue(z,"isOrthographic",_.isOrthographicCamera===!0),y!==_&&(y=_,Ve=!0,ss=!0)}if(B.isSkinnedMesh){ie.setOptional(z,B,"bindMatrix"),ie.setOptional(z,B,"bindMatrixInverse");let Be=B.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),ie.setValue(z,"boneTexture",Be.boneTexture,w))}B.isBatchedMesh&&(ie.setOptional(z,B,"batchingTexture"),ie.setValue(z,"batchingTexture",B._matricesTexture,w),ie.setOptional(z,B,"batchingIdTexture"),ie.setValue(z,"batchingIdTexture",B._indirectTexture,w),ie.setOptional(z,B,"batchingColorTexture"),B._colorsTexture!==null&&ie.setValue(z,"batchingColorTexture",B._colorsTexture,w));let rs=H.morphAttributes;if((rs.position!==void 0||rs.normal!==void 0||rs.color!==void 0)&&Et.update(B,H,je),(Ve||It.receiveShadow!==B.receiveShadow)&&(It.receiveShadow=B.receiveShadow,ie.setValue(z,"receiveShadow",B.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(an.envMap.value=yt,an.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&F.environment!==null&&(an.envMapIntensity.value=F.environmentIntensity),Ve&&(ie.setValue(z,"toneMappingExposure",I.toneMappingExposure),It.needsLights&&Tu(an,ss),nt&&W.fog===!0&&lt.refreshFogUniforms(an,nt),lt.refreshMaterialUniforms(an,W,D,N,f.state.transmissionRenderTarget[_.id]),Hi.upload(z,kl(It),an,w)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Hi.upload(z,kl(It),an,w),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ie.setValue(z,"center",B.center),ie.setValue(z,"modelViewMatrix",B.modelViewMatrix),ie.setValue(z,"normalMatrix",B.normalMatrix),ie.setValue(z,"modelMatrix",B.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Be=W.uniformsGroups;for(let Pn=0,Ln=Be.length;Pn<Ln;Pn++){let Bl=Be[Pn];k.update(Bl,je),k.bind(Bl,je)}}return je}function Tu(_,F){_.ambientLightColor.needsUpdate=F,_.lightProbe.needsUpdate=F,_.directionalLights.needsUpdate=F,_.directionalLightShadows.needsUpdate=F,_.pointLights.needsUpdate=F,_.pointLightShadows.needsUpdate=F,_.spotLights.needsUpdate=F,_.spotLightShadows.needsUpdate=F,_.rectAreaLights.needsUpdate=F,_.hemisphereLights.needsUpdate=F}function Ru(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(_,F,H){bt.get(_.texture).__webglTexture=F,bt.get(_.depthTexture).__webglTexture=H;let W=bt.get(_);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=H===void 0,W.__autoAllocateDepthBuffer||kt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(_,F){let H=bt.get(_);H.__webglFramebuffer=F,H.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(_,F=0,H=0){R=_,E=F,q=H;let W=!0,B=null,nt=!1,ht=!1;if(_){let yt=bt.get(_);if(yt.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(z.FRAMEBUFFER,null),W=!1;else if(yt.__webglFramebuffer===void 0)w.setupRenderTarget(_);else if(yt.__hasExternalTextures)w.rebindTextures(_,bt.get(_.texture).__webglTexture,bt.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let xt=_.depthTexture;if(yt.__boundDepthTexture!==xt){if(xt!==null&&bt.has(xt)&&(_.width!==xt.image.width||_.height!==xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(_)}}let Tt=_.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(ht=!0);let Pt=bt.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Pt[F])?B=Pt[F][H]:B=Pt[F],nt=!0):_.samples>0&&w.useMultisampledRTT(_)===!1?B=bt.get(_).__webglMultisampledFramebuffer:Array.isArray(Pt)?B=Pt[H]:B=Pt,C.copy(_.viewport),V.copy(_.scissor),L=_.scissorTest}else C.copy(gt).multiplyScalar(D).floor(),V.copy(Z).multiplyScalar(D).floor(),L=_t;if(Mt.bindFramebuffer(z.FRAMEBUFFER,B)&&W&&Mt.drawBuffers(_,B),Mt.viewport(C),Mt.scissor(V),Mt.setScissorTest(L),nt){let yt=bt.get(_.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,yt.__webglTexture,H)}else if(ht){let yt=bt.get(_.texture),Tt=F||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,yt.__webglTexture,H||0,Tt)}A=-1},this.readRenderTargetPixels=function(_,F,H,W,B,nt,ht){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=bt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ht!==void 0&&(At=At[ht]),At){Mt.bindFramebuffer(z.FRAMEBUFFER,At);try{let yt=_.texture,Tt=yt.format,Pt=yt.type;if(!Ft.textureFormatReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=_.width-W&&H>=0&&H<=_.height-B&&z.readPixels(F,H,W,B,Ut.convert(Tt),Ut.convert(Pt),nt)}finally{let yt=R!==null?bt.get(R).__webglFramebuffer:null;Mt.bindFramebuffer(z.FRAMEBUFFER,yt)}}},this.readRenderTargetPixelsAsync=async function(_,F,H,W,B,nt,ht){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=bt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ht!==void 0&&(At=At[ht]),At){let yt=_.texture,Tt=yt.format,Pt=yt.type;if(!Ft.textureFormatReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=_.width-W&&H>=0&&H<=_.height-B){Mt.bindFramebuffer(z.FRAMEBUFFER,At);let xt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,xt),z.bufferData(z.PIXEL_PACK_BUFFER,nt.byteLength,z.STREAM_READ),z.readPixels(F,H,W,B,Ut.convert(Tt),Ut.convert(Pt),0);let Yt=R!==null?bt.get(R).__webglFramebuffer:null;Mt.bindFramebuffer(z.FRAMEBUFFER,Yt);let te=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Zd(z,te,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,xt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,nt),z.deleteBuffer(xt),z.deleteSync(te),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(_,F=null,H=0){_.isTexture!==!0&&(As("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,_=arguments[1]);let W=Math.pow(2,-H),B=Math.floor(_.image.width*W),nt=Math.floor(_.image.height*W),ht=F!==null?F.x:0,At=F!==null?F.y:0;w.setTexture2D(_,0),z.copyTexSubImage2D(z.TEXTURE_2D,H,0,0,ht,At,B,nt),Mt.unbindTexture()},this.copyTextureToTexture=function(_,F,H=null,W=null,B=0){_.isTexture!==!0&&(As("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,_=arguments[1],F=arguments[2],B=arguments[3]||0,H=null);let nt,ht,At,yt,Tt,Pt,xt,Yt,te,ne=_.isCompressedTexture?_.mipmaps[B]:_.image;H!==null?(nt=H.max.x-H.min.x,ht=H.max.y-H.min.y,At=H.isBox3?H.max.z-H.min.z:1,yt=H.min.x,Tt=H.min.y,Pt=H.isBox3?H.min.z:0):(nt=ne.width,ht=ne.height,At=ne.depth||1,yt=0,Tt=0,Pt=0),W!==null?(xt=W.x,Yt=W.y,te=W.z):(xt=0,Yt=0,te=0);let Se=Ut.convert(F.format),jt=Ut.convert(F.type),It;F.isData3DTexture?(w.setTexture3D(F,0),It=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(w.setTexture2DArray(F,0),It=z.TEXTURE_2D_ARRAY):(w.setTexture2D(F,0),It=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);let mn=z.getParameter(z.UNPACK_ROW_LENGTH),Kt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),je=z.getParameter(z.UNPACK_SKIP_PIXELS),Ci=z.getParameter(z.UNPACK_SKIP_ROWS),Ve=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,ne.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ne.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,yt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Tt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Pt);let ss=_.isDataArrayTexture||_.isData3DTexture,ie=F.isDataArrayTexture||F.isData3DTexture;if(_.isRenderTargetTexture||_.isDepthTexture){let an=bt.get(_),rs=bt.get(F),Be=bt.get(an.__renderTarget),Pn=bt.get(rs.__renderTarget);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,Be.__webglFramebuffer),Mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Pn.__webglFramebuffer);for(let Ln=0;Ln<At;Ln++)ss&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,bt.get(_).__webglTexture,B,Pt+Ln),_.isDepthTexture?(ie&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,bt.get(F).__webglTexture,B,te+Ln),z.blitFramebuffer(yt,Tt,nt,ht,xt,Yt,nt,ht,z.DEPTH_BUFFER_BIT,z.NEAREST)):ie?z.copyTexSubImage3D(It,B,xt,Yt,te+Ln,yt,Tt,nt,ht):z.copyTexSubImage2D(It,B,xt,Yt,te+Ln,yt,Tt,nt,ht);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ie?_.isDataTexture||_.isData3DTexture?z.texSubImage3D(It,B,xt,Yt,te,nt,ht,At,Se,jt,ne.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(It,B,xt,Yt,te,nt,ht,At,Se,ne.data):z.texSubImage3D(It,B,xt,Yt,te,nt,ht,At,Se,jt,ne):_.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,B,xt,Yt,nt,ht,Se,jt,ne.data):_.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,B,xt,Yt,ne.width,ne.height,Se,ne.data):z.texSubImage2D(z.TEXTURE_2D,B,xt,Yt,nt,ht,Se,jt,ne);z.pixelStorei(z.UNPACK_ROW_LENGTH,mn),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Kt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,je),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ci),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ve),B===0&&F.generateMipmaps&&z.generateMipmap(It),Mt.unbindTexture()},this.copyTextureToTexture3D=function(_,F,H=null,W=null,B=0){return _.isTexture!==!0&&(As("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,W=arguments[1]||null,_=arguments[2],F=arguments[3],B=arguments[4]||0),As('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(_,F,H,W,B)},this.initRenderTarget=function(_){bt.get(_).__webglFramebuffer===void 0&&w.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?w.setTextureCube(_,0):_.isData3DTexture?w.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?w.setTexture2DArray(_,0):w.setTexture2D(_,0),Mt.unbindTexture()},this.resetState=function(){E=0,q=0,R=null,Mt.reset(),$t.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Wt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Wt._getUnpackColorSpace()}};var Fr=class extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Xe=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),a=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),a+=i.distanceTo(s),e.push(a),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,a=i.length,o;e?o=e:o=t*i[a-1];let r=0,l=a-1,c;for(;r<=l;)if(s=Math.floor(r+(l-r)/2),c=i[s]-o,c<0)r=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(a-1);let h=i[s],p=i[s+1]-h,d=(o-h)/p;return(s+d)/(a-1)}getTangent(t,e){let s=t-1e-4,a=t+1e-4;s<0&&(s=0),a>1&&(a=1);let o=this.getPoint(s),r=this.getPoint(a),l=e||(o.isVector2?new mt:new O);return l.copy(r).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new O,s=[],a=[],o=[],r=new O,l=new le;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new O)}a[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),p<=c&&i.set(0,0,1),r.crossVectors(s[0],i).normalize(),a[0].crossVectors(s[0],r),o[0].crossVectors(s[0],a[0]);for(let d=1;d<=t;d++){if(a[d]=a[d-1].clone(),o[d]=o[d-1].clone(),r.crossVectors(s[d-1],s[d]),r.length()>Number.EPSILON){r.normalize();let m=Math.acos(ye(s[d-1].dot(s[d]),-1,1));a[d].applyMatrix4(l.makeRotationAxis(r,m))}o[d].crossVectors(s[d],a[d])}if(e===!0){let d=Math.acos(ye(a[0].dot(a[t]),-1,1));d/=t,s[0].dot(r.crossVectors(a[0],a[t]))>0&&(d=-d);for(let m=1;m<=t;m++)a[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],a[m])}return{tangents:s,normals:a,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ms=class extends Xe{constructor(t=0,e=0,i=1,s=1,a=0,o=Math.PI*2,r=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=o,this.aClockwise=r,this.aRotation=l}getPoint(t,e=new mt){let i=e,s=Math.PI*2,a=this.aEndAngle-this.aStartAngle,o=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(o?a=0:a=s),this.aClockwise===!0&&!o&&(a===s?a=-s:a=a-s);let r=this.aStartAngle+t*a,l=this.aX+this.xRadius*Math.cos(r),c=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*h-d*u+this.aX,c=p*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},tl=class extends Ms{constructor(t,e,i,s,a,o){super(t,e,i,i,s,a,o),this.isArcCurve=!0,this.type="ArcCurve"}};function El(){let n=0,t=0,e=0,i=0;function s(a,o,r,l){n=a,t=r,e=-3*a+3*o-2*r-l,i=2*a-2*o+r+l}return{initCatmullRom:function(a,o,r,l,c){s(o,r,c*(r-a),c*(l-o))},initNonuniformCatmullRom:function(a,o,r,l,c,h,u){let p=(o-a)/c-(r-a)/(c+h)+(r-o)/h,d=(r-o)/h-(l-o)/(h+u)+(l-r)/u;p*=h,d*=h,s(o,r,p,d)},calc:function(a){let o=a*a,r=o*a;return n+t*a+e*o+i*r}}}var yr=new O,Wa=new El,Xa=new El,Ya=new El,el=class extends Xe{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new O){let i=e,s=this.points,a=s.length,o=(a-(this.closed?0:1))*t,r=Math.floor(o),l=o-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/a)+1)*a:l===0&&r===a-1&&(r=a-2,l=1);let c,h;this.closed||r>0?c=s[(r-1)%a]:(yr.subVectors(s[0],s[1]).add(s[0]),c=yr);let u=s[r%a],p=s[(r+1)%a];if(this.closed||r+2<a?h=s[(r+2)%a]:(yr.subVectors(s[a-1],s[a-2]).add(s[a-1]),h=yr),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(p),d),g=Math.pow(p.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Wa.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,m,x,g),Xa.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,m,x,g),Ya.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Wa.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),Xa.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),Ya.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return i.set(Wa.calc(l),Xa.calc(l),Ya.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Vh(n,t,e,i,s){let a=(i-t)*.5,o=(s-e)*.5,r=n*n,l=n*r;return(2*e-2*i+a+o)*l+(-3*e+3*i-2*a-o)*r+a*n+e}function Y0(n,t){let e=1-n;return e*e*t}function j0(n,t){return 2*(1-n)*n*t}function K0(n,t){return n*n*t}function vs(n,t,e,i){return Y0(n,t)+j0(n,e)+K0(n,i)}function Z0(n,t){let e=1-n;return e*e*e*t}function J0(n,t){let e=1-n;return 3*e*e*n*t}function Q0(n,t){return 3*(1-n)*n*n*t}function $0(n,t){return n*n*n*t}function Cs(n,t,e,i,s){return Z0(n,t)+J0(n,e)+Q0(n,i)+$0(n,s)}var Br=class extends Xe{constructor(t=new mt,e=new mt,i=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new mt){let i=e,s=this.v0,a=this.v1,o=this.v2,r=this.v3;return i.set(Cs(t,s.x,a.x,o.x,r.x),Cs(t,s.y,a.y,o.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},nl=class extends Xe{constructor(t=new O,e=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new O){let i=e,s=this.v0,a=this.v1,o=this.v2,r=this.v3;return i.set(Cs(t,s.x,a.x,o.x,r.x),Cs(t,s.y,a.y,o.y,r.y),Cs(t,s.z,a.z,o.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Or=class extends Xe{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},il=class extends Xe{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zr=class extends Xe{constructor(t=new mt,e=new mt,i=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new mt){let i=e,s=this.v0,a=this.v1,o=this.v2;return i.set(vs(t,s.x,a.x,o.x),vs(t,s.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sl=class extends Xe{constructor(t=new O,e=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new O){let i=e,s=this.v0,a=this.v1,o=this.v2;return i.set(vs(t,s.x,a.x,o.x),vs(t,s.y,a.y,o.y),vs(t,s.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gr=class extends Xe{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let i=e,s=this.points,a=(s.length-1)*t,o=Math.floor(a),r=a-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Vh(r,l.x,c.x,h.x,u.x),Vh(r,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new mt().fromArray(s))}return this}},Ph=Object.freeze({__proto__:null,ArcCurve:tl,CatmullRomCurve3:el,CubicBezierCurve:Br,CubicBezierCurve3:nl,EllipseCurve:Ms,LineCurve:Or,LineCurve3:il,QuadraticBezierCurve:zr,QuadraticBezierCurve3:sl,SplineCurve:Gr}),rl=class extends Xe{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ph[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),a=0;for(;a<s.length;){if(s[a]>=i){let o=s[a]-i,r=this.curves[a],l=r.getLength(),c=l===0?0:1-o/l;return r.getPointAt(c,e)}a++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,a=this.curves;s<a.length;s++){let o=a[s],r=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(r);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Ph[s.type]().fromJSON(s))}return this}},al=class extends rl{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Or(this.currentPoint.clone(),new mt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let a=new zr(this.currentPoint.clone(),new mt(t,e),new mt(i,s));return this.curves.push(a),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,a,o){let r=new Br(this.currentPoint.clone(),new mt(t,e),new mt(i,s),new mt(a,o));return this.curves.push(r),this.currentPoint.set(a,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Gr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,a,o){let r=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+r,e+l,i,s,a,o),this}absarc(t,e,i,s,a,o){return this.absellipse(t,e,i,i,s,a,o),this}ellipse(t,e,i,s,a,o,r,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,a,o,r,l),this}absellipse(t,e,i,s,a,o,r,l){let c=new Ms(t,e,i,s,a,o,r,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ss=class n extends sn{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ye(s,0,Math.PI*2);let a=[],o=[],r=[],l=[],c=[],h=1/e,u=new O,p=new mt,d=new O,m=new O,x=new O,g=0,f=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:g=t[b+1].x-t[b].x,f=t[b+1].y-t[b].y,d.x=f*1,d.y=-g,d.z=f*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[b+1].x-t[b].x,f=t[b+1].y-t[b].y,d.x=f*1,d.y=-g,d.z=f*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(m)}for(let b=0;b<=e;b++){let M=i+b*h*s,I=Math.sin(M),P=Math.cos(M);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*I,u.y=t[E].y,u.z=t[E].x*P,o.push(u.x,u.y,u.z),p.x=b/e,p.y=E/(t.length-1),r.push(p.x,p.y);let q=l[3*E+0]*I,R=l[3*E+1],A=l[3*E+0]*P;c.push(q,R,A)}}for(let b=0;b<e;b++)for(let M=0;M<t.length-1;M++){let I=M+b*t.length,P=I,E=I+t.length,q=I+t.length+1,R=I+1;a.push(P,E,R),a.push(q,R,E)}this.setIndex(a),this.setAttribute("position",new he(o,3)),this.setAttribute("uv",new he(r,2)),this.setAttribute("normal",new he(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},Hr=class n extends Ss{constructor(t=1,e=1,i=4,s=8){let a=new al;a.absarc(0,-e/2,t,Math.PI*1.5,0),a.absarc(0,e/2,t,0,Math.PI*.5),super(a.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}};var ws=class n extends sn{constructor(t=1,e=1,i=1,s=32,a=1,o=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:a,openEnded:o,thetaStart:r,thetaLength:l};let c=this;s=Math.floor(s),a=Math.floor(a);let h=[],u=[],p=[],d=[],m=0,x=[],g=i/2,f=0;b(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(p,3)),this.setAttribute("uv",new he(d,2));function b(){let I=new O,P=new O,E=0,q=(e-t)/i;for(let R=0;R<=a;R++){let A=[],y=R/a,C=y*(e-t)+t;for(let V=0;V<=s;V++){let L=V/s,U=L*l+r,X=Math.sin(U),T=Math.cos(U);P.x=C*X,P.y=-y*i+g,P.z=C*T,u.push(P.x,P.y,P.z),I.set(X,q,T).normalize(),p.push(I.x,I.y,I.z),d.push(L,1-y),A.push(m++)}x.push(A)}for(let R=0;R<s;R++)for(let A=0;A<a;A++){let y=x[A][R],C=x[A+1][R],V=x[A+1][R+1],L=x[A][R+1];(t>0||A!==0)&&(h.push(y,C,L),E+=3),(e>0||A!==a-1)&&(h.push(C,V,L),E+=3)}c.addGroup(f,E,0),f+=E}function M(I){let P=m,E=new mt,q=new O,R=0,A=I===!0?t:e,y=I===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,g*y,0),p.push(0,y,0),d.push(.5,.5),m++;let C=m;for(let V=0;V<=s;V++){let U=V/s*l+r,X=Math.cos(U),T=Math.sin(U);q.x=A*T,q.y=g*y,q.z=A*X,u.push(q.x,q.y,q.z),p.push(0,y,0),E.x=X*.5+.5,E.y=T*.5*y+.5,d.push(E.x,E.y),m++}for(let V=0;V<s;V++){let L=P+V,U=C+V;I===!0?h.push(U,U+1,L):h.push(U+1,U,L),R+=3}c.addGroup(f,R,I===!0?1:2),f+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wr=class n extends ws{constructor(t=1,e=1,i=32,s=1,a=!1,o=0,r=Math.PI*2){super(0,t,e,i,s,a,o,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:r}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var $i=class n extends sn{constructor(t=1,e=32,i=16,s=0,a=Math.PI*2,o=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:a,thetaStart:o,thetaLength:r},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+r,Math.PI),c=0,h=[],u=new O,p=new O,d=[],m=[],x=[],g=[];for(let f=0;f<=i;f++){let b=[],M=f/i,I=0;f===0&&o===0?I=.5/e:f===i&&l===Math.PI&&(I=-.5/e);for(let P=0;P<=e;P++){let E=P/e;u.x=-t*Math.cos(s+E*a)*Math.sin(o+M*r),u.y=t*Math.cos(o+M*r),u.z=t*Math.sin(s+E*a)*Math.sin(o+M*r),m.push(u.x,u.y,u.z),p.copy(u).normalize(),x.push(p.x,p.y,p.z),g.push(E+I,1-M),b.push(c++)}h.push(b)}for(let f=0;f<i;f++)for(let b=0;b<e;b++){let M=h[f][b+1],I=h[f][b],P=h[f+1][b],E=h[f+1][b+1];(f!==0||o>0)&&d.push(M,I,E),(f!==i-1||l<Math.PI)&&d.push(I,P,E)}this.setIndex(d),this.setAttribute("position",new he(m,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Vn=class n extends sn{constructor(t=1,e=.4,i=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:a},i=Math.floor(i),s=Math.floor(s);let o=[],r=[],l=[],c=[],h=new O,u=new O,p=new O;for(let d=0;d<=i;d++)for(let m=0;m<=s;m++){let x=m/s*a,g=d/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),r.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),p.subVectors(u,h).normalize(),l.push(p.x,p.y,p.z),c.push(m/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=s;m++){let x=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,f=(s+1)*(d-1)+m,b=(s+1)*d+m;o.push(x,g,b),o.push(g,f,b)}this.setIndex(o),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Xr=class extends Ai{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kh,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function xr(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function tA(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ts=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],a=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let r=i+2;;){if(s===void 0){if(t<a)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===r)break;if(a=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=a)){let r=e[1];t<r&&(i=2,a=r);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=e[--i-1],t>=a)break t}o=i,i=0;break e}break n}for(;i<o;){let r=i+o>>>1;t<e[r]?o=r:i=r+1}if(s=e[i],a=e[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=t*s;for(let o=0;o!==s;++o)e[o]=i[a+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ol=class extends ts{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dc,endingEnd:Dc}}intervalChanged_(t,e,i){let s=this.parameterPositions,a=t-2,o=t+1,r=s[a],l=s[o];if(r===void 0)switch(this.getSettings_().endingStart){case Nc:a=t,r=2*e-i;break;case kc:a=s.length-2,r=e+s[a]-s[a+1];break;default:a=t,r=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Nc:o=t,l=2*i-e;break;case kc:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-r),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let a=this.resultBuffer,o=this.sampleValues,r=this.valueSize,l=t*r,c=l-r,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),x=m*m,g=x*m,f=-p*g+2*p*x-p*m,b=(1+p)*g+(-1.5-2*p)*x+(-.5+p)*m+1,M=(-1-d)*g+(1.5+d)*x+.5*m,I=d*g-d*x;for(let P=0;P!==r;++P)a[P]=f*o[h+P]+b*o[c+P]+M*o[l+P]+I*o[u+P];return a}},ll=class extends ts{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let a=this.resultBuffer,o=this.sampleValues,r=this.valueSize,l=t*r,c=l-r,h=(i-e)/(s-e),u=1-h;for(let p=0;p!==r;++p)a[p]=o[c+p]*u+o[l+p]*h;return a}},cl=class extends ts{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},rn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xr(e,this.TimeBufferType),this.values=xr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:xr(t.times,Array),values:xr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ol(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Mr:e=this.InterpolantFactoryMethodDiscrete;break;case Uo:e=this.InterpolantFactoryMethodLinear;break;case ma:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mr;case this.InterpolantFactoryMethodLinear:return Uo;case this.InterpolantFactoryMethodSmooth:return ma}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,a=0,o=s-1;for(;a!==s&&i[a]<t;)++a;for(;o!==-1&&i[o]>e;)--o;if(++o,a!==0||o!==s){a>=o&&(o=Math.max(o,1),a=o-1);let r=this.getValueSize();this.times=i.slice(a,o),this.values=this.values.slice(a*r,o*r)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let r=0;r!==a;r++){let l=i[r];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,r,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,r,l,o),t=!1;break}o=l}if(s!==void 0&&tA(s))for(let r=0,l=s.length;r!==l;++r){let c=s[r];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,r,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ma,a=t.length-1,o=1;for(let r=1;r<a;++r){let l=!1,c=t[r],h=t[r+1];if(c!==h&&(r!==1||c!==t[0]))if(s)l=!0;else{let u=r*i,p=u-i,d=u+i;for(let m=0;m!==i;++m){let x=e[u+m];if(x!==e[p+m]||x!==e[d+m]){l=!0;break}}}if(l){if(r!==o){t[o]=t[r];let u=r*i,p=o*i;for(let d=0;d!==i;++d)e[p+d]=e[u+d]}++o}}if(a>0){t[o]=t[a];for(let r=a*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[r+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};rn.prototype.TimeBufferType=Float32Array;rn.prototype.ValueBufferType=Float32Array;rn.prototype.DefaultInterpolation=Uo;var xi=class extends rn{constructor(t,e,i){super(t,e,i)}};xi.prototype.ValueTypeName="bool";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=Mr;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends rn{};hl.prototype.ValueTypeName="color";var ul=class extends rn{};ul.prototype.ValueTypeName="number";var dl=class extends ts{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let a=this.resultBuffer,o=this.sampleValues,r=this.valueSize,l=(i-e)/(s-e),c=t*r;for(let h=c+r;c!==h;c+=4)Zn.slerpFlat(a,0,o,c-r,o,c,l);return a}},Yr=class extends rn{InterpolantFactoryMethodLinear(t){return new dl(this.times,this.values,this.getValueSize(),t)}};Yr.prototype.ValueTypeName="quaternion";Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var vi=class extends rn{constructor(t,e,i){super(t,e,i)}};vi.prototype.ValueTypeName="string";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=Mr;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends rn{};fl.prototype.ValueTypeName="vector";var pl=class{constructor(t,e,i){let s=this,a=!1,o=0,r=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){r++,a===!1&&s.onStart!==void 0&&s.onStart(h,o,r),a=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,r),o===r&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},eA=new pl,gl=class{constructor(t){this.manager=t!==void 0?t:eA,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,a){i.load(t,s,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var jr=class extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Kr=class extends jr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ja=new le,Lh=new O,Uh=new O,ml=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bs,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Lh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lh),Uh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Uh),e.updateMatrixWorld(),ja.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ja),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ja)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Al=class extends ml{constructor(){super(new Qi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Es=class extends jr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new Al}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Tl="\\[\\]\\.:\\/",nA=new RegExp("["+Tl+"]","g"),Rl="[^"+Tl+"]",iA="[^"+Tl.replace("\\.","")+"]",sA=/((?:WC+[\/:])*)/.source.replace("WC",Rl),rA=/(WCOD+)?/.source.replace("WCOD",iA),aA=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rl),oA=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rl),lA=new RegExp("^"+sA+rA+aA+oA+"$"),cA=["material","materials","bones","map"],yl=class{constructor(t,e,i){let s=i||se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},se=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nA,"")}static parseTrackName(t){let e=lA.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);cA.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(a){for(let o=0;o<a.length;o++){let r=a[o];if(r.name===e||r.uuid===e)return r;let l=i(r.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,a=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let r=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?r=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(r=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};se.Composite=yl;se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};se.prototype.GetterByBindingType=[se.prototype._getValue_direct,se.prototype._getValue_array,se.prototype._getValue_arrayElement,se.prototype._getValue_toArray];se.prototype.SetterByBindingTypeAndVersioning=[[se.prototype._setValue_direct,se.prototype._setValue_direct_setNeedsUpdate,se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[se.prototype._setValue_array,se.prototype._setValue_array_setNeedsUpdate,se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[se.prototype._setValue_arrayElement,se.prototype._setValue_arrayElement_setNeedsUpdate,se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[se.prototype._setValue_fromArray,se.prototype._setValue_fromArray_setNeedsUpdate,se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var XA=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xl}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xl);var uA=new Map(ln.map(n=>[n.id,n])),ge=n=>-n,ru=420,au=690,ta=140,ou=230,zt=(n,t={})=>new Xr({color:n,roughness:.55,metalness:.02,...t});function Rt(n,t,e=0,i=0,s=0,a=1,o=1,r=1){let l=new Zt(n,t);return l.position.set(e,ge(i),s),l.scale.set(a,o,r),l}var Xt=new $i(1,28,20),be=new ws(1,1,1,24),is=(n,t,e=36,i={})=>{let s=new Ss(n.map(([r,l])=>new mt(r,ge(l))),e),a=zt(t,{side:Ge,roughness:.45,...i}),o=new Zt(s,a);return o.scale.z=.78,o},qs=(n,t,e,i={})=>{let s=new Hr(t,Math.max(.1,n-2*t),8,16);return new Zt(s,zt(e,i))};function dA(n){let t=new Re,e=new Re;t.add(e),t.userData.body=e;let i=n.outfit||{},s=T=>i[T]?uA.get(i[T]):null,a=n.skin||"#ffe0c8",o=n.hairColor||"#7a4a2a",r=n.hairStyle||"long",l=zt(a,{roughness:.62,emissive:a,emissiveIntensity:.12}),c=zt(o,{roughness:.38,metalness:.08});if(r==="long"||r==="wavy")e.add(Rt(Xt,c,0,40,-7,25,44,17));else if(r==="curly"){for(let T=0;T<14;T++){let N=T/14*Math.PI*2;e.add(Rt(Xt,c,Math.cos(N)*21,34+Math.sin(N*2)*5+T%2*14,-5+Math.sin(N)*6,9,9,9))}e.add(Rt(Xt,c,0,32,-6,25,36,16))}else if(r==="pony"){let T=qs(46,7,o,{roughness:.4});T.position.set(26,ge(52),-6),T.rotation.z=-.35,e.add(T),e.userData.pony=T,e.add(Rt(Xt,c,0,30,-6,22,26,17))}else if(r==="braid"){for(let T=0;T<8;T++)e.add(Rt(Xt,c,-3+T%2*4,54+T*6.5,-9,5.5,5.5,5.5));e.add(Rt(Xt,c,0,30,-6,22,26,17))}else if(r==="pigtails"){for(let T of[-1,1]){let N=qs(40,7,o,{roughness:.4});N.position.set(T*25,ge(54),-2),N.rotation.z=T*.15,e.add(N)}e.add(Rt(Xt,c,0,30,-6,22,26,17))}else r==="bob"?e.add(Rt(Xt,c,0,38,-4,25,28,21)):e.add(Rt(Xt,c,0,30,-6,22,26,17));let h=new Re,u=new Re,p=[h,u];h.position.set(-21,ge(62),0),u.position.set(21,ge(62),0);for(let T of p){let N=qs(46,4.4,a,{roughness:.62});N.position.y=-23,T.add(N);let D=new Zt(Xt,zt(a,{roughness:.6,emissive:a,emissiveIntensity:.12}));D.scale.set(4.8,5.6,4),D.position.y=-47,T.add(D),e.add(T)}e.userData.armL=h,e.userData.armR=u;let d=new Re,m=new Re;d.position.set(-6,ge(142),0),m.position.set(6,ge(142),0);for(let T of[d,m]){let N=qs(58,4.8,a,{roughness:.62});N.position.y=-28,T.add(N),e.add(T)}e.userData.legL=d,e.userData.legR=m,e.add(Rt(be,l,0,113,0,17,32,11)),e.add(Rt(be,l,0,79,0,16.5,44,10.5)),e.add(Rt(be,l,0,52,0,4.2,14,4.2));let x=s("dress"),g=s("top"),f=s("bottom"),b=(T,N)=>{for(let D of p){let tt=qs(T,5.2,N,{roughness:.6});tt.position.y=-T/2+2,D.add(tt)}};if(x){let T=x.color,N=x.style,D;N==="gown"?D=[[.1,56],[16,58],[16.5,80],[16,100],[24,140],[46,204],[30,214],[.1,214]]:N==="ball"?D=[[.1,56],[16,58],[16.5,80],[16,100],[38,118],[66,160],[58,200],[52,210],[.1,210]]:N==="mermaid"?D=[[.1,56],[16,58],[17,90],[16,120],[19,160],[26,190],[40,208],[.1,208]]:N==="mini"?D=[[.1,56],[16,58],[16.5,80],[16,100],[30,138],[.1,138]]:N==="wrap"?D=[[.1,56],[16,58],[16.5,80],[17,104],[34,160],[.1,160]]:D=[[.1,56],[16,58],[16.5,80],[16,100],[38,174],[.1,174]],e.add(is(D,T,48)),b(14,T)}else{if(f){let T=f.color,N=f.style;if(N==="skirt")e.add(is([[.1,96],[17,98],[28,134],[.1,134]],T));else if(N==="longskirt")e.add(is([[.1,96],[17,98],[24,150],[34,196],[.1,196]],T));else if(N==="pleat")e.add(is([[.1,96],[17,98],[29,132],[.1,132]],T,14,{flatShading:!0}));else{let D=N==="shorts"?34:98,tt=st=>{let gt=Rt(be,zt(T,{roughness:.7}),st*6.2,98+D/2,0,6.3,D,6.3);e.add(gt)};tt(-1),tt(1),e.add(Rt(be,zt(T,{roughness:.7}),0,108,0,17.3,22,11.6))}}else e.add(Rt(be,zt("#f0c0d0"),0,112,0,17.4,26,11.6));if(g){let T=g.color,N=g.style,D=N==="crop"?84:100;e.add(is([[.1,56],[17,58],[17.5,80],[16.8,D],[.1,D]],T,36)),N==="tee"?b(16,T):N==="hoodie"||N==="sweater"?b(40,T):N==="blouse"&&b(24,T),N==="hoodie"&&e.add(Rt(Xt,zt(T),0,58,-4,14,5,9))}else e.add(is([[.1,56],[17,58],[16.5,80],[16,100],[.1,100]],"#ffd8e8"))}let M=s("shoes");if(M)for(let T of[-1,1]){let N=zt(M.color,{roughness:.3,metalness:M.style==="crystal"?.4:.05}),D=Rt(Xt,N,T*6,202,3,6,3.4,9.5);e.add(D),M.style==="boots"&&e.add(Rt(be,N,T*6,184,0,5.8,30,5.8)),M.style==="heels"&&e.add(Rt(be,N,T*6,204,-5,1.2,8,1.2))}e.add(Rt(Xt,l,0,30,0,20,23,19));let I=zt("#ffffff",{roughness:.2}),P=zt(n.eye||"#4a2a1a",{roughness:.2}),E=zt("#111"),q=[];for(let T of[-1,1]){let N=new Re;N.position.set(T*8.5,ge(31),16.6);let D=new Zt(Xt,I);D.scale.set(6.6,6.8,1.8);let tt=new Zt(Xt,P);tt.scale.set(4.6,4.9,1),tt.position.z=1.1;let st=new Zt(Xt,E);st.scale.set(2.5,2.7,1),st.position.z=1.7;let gt=new Zt(Xt,zt("#fff",{emissive:16777215}));gt.scale.set(1,1,.5),gt.position.set(1.2,1.4,2.1),N.add(D,tt,st,gt),e.add(N),q.push(N)}e.userData.eyes=q;let R=n.lash==="glam"?3:n.lash==="wing"||n.lash==="long"?2:1;for(let T of[-1,1])for(let N=0;N<R;N++){let D=Rt(be,zt("#2a1a2a"),T*(13+N*.9),27-N*1.3,15.4-N*.7,.35,3.4,.35);D.rotation.z=T*(.9+N*.4),e.add(D)}if(n.shadow)for(let T of[-1,1]){let N=Rt(Xt,zt(n.shadow,{transparent:!0,opacity:.8}),T*8,25.5,16.6,6.6,3.2,1);e.add(N)}if(n.blush)for(let T of[-1,1]){let N=Rt(Xt,zt(n.blush,{transparent:!0,opacity:.55}),T*12.5,38,15.8,4.8,3.2,1.4);e.add(N)}e.add(Rt(Xt,l,0,36,18.8,1.8,2.1,1.8));{let T=new Zt(new Vn(5.2,.95,8,20,Math.PI*.75),zt(n.lips||"#e0607a",{roughness:.25}));T.position.set(0,ge(43),17.2),T.rotation.z=Math.PI*1.125,e.add(T)}let A=new Zt(new $i(1,32,18,0,Math.PI*2,0,1.22),c);A.scale.set(21.5,24.5,20.6),A.position.set(0,ge(30),-.5),e.add(A);for(let T of[-1,1])e.add(Rt(Xt,c,T*19.5,27,2,4.2,12,10));r==="bun"&&e.add(Rt(Xt,c,0,2,-2,9,9,9));let y=s("neck");if(y){let T=zt(y.color,{metalness:.5,roughness:.25});if(y.style==="pearls")for(let N=0;N<9;N++){let D=Math.PI*(.12+N*.095);e.add(Rt(Xt,zt("#fff",{roughness:.15}),Math.cos(D)*7*-1+0,58+Math.sin(D)*6,5+Math.sin(D)*2,1.6,1.6,1.6))}else{let N=new Zt(new Vn(6,.9,8,24),T);N.position.set(0,ge(56),1),N.rotation.x=Math.PI/2-.2,e.add(N),e.add(Rt(Xt,T,0,66,8.5,2.6,2.6,1.4))}}let C=s("ears");if(C){let T=zt(C.color,{metalness:.6,roughness:.2});for(let N of[-1,1])if(C.style==="hoops"){let D=new Zt(new Vn(3.2,.5,6,16),T);D.position.set(N*20,ge(36),0),D.rotation.y=Math.PI/2,e.add(D)}else C.style==="drops"?(e.add(Rt(be,T,N*20,40,0,.5,9,.5)),e.add(Rt(Xt,T,N*20,46,0,1.8,1.8,1.8))):e.add(Rt(Xt,T,N*20,36,0,1.6,1.6,1.6))}let V=s("wrist");if(V){let T=zt(V.color,{metalness:.6,roughness:.25});for(let N of p){let D=new Zt(new Vn(4.8,.9,8,18),T);D.position.y=-40,D.rotation.x=Math.PI/2,N.add(D)}}let L=s("bag");if(L){let T=Rt(new yi(1,1,1),zt(L.color,{roughness:.35}),0,0,0,12,L.style==="tote"||L.style==="backpack"?16:10,5);T.position.set(0,-46,5),u.add(T),L.style==="backpack"&&(T.position.set(0,-60,-14),T.scale.set(20,26,8),u.remove(T),e.add(T),T.position.set(0,ge(80),-12))}let U=s("head");if(U){let T=zt(U.color,{metalness:.5,roughness:.25});if(U.style==="crown"){for(let N=0;N<5;N++){let D=new Zt(new Wr(2.6,9,8),T),tt=N/5*Math.PI*2;D.position.set(Math.cos(tt)*8,ge(0),Math.sin(tt)*6),e.add(D)}e.add(Rt(be,T,0,3,0,9.2,5,7.4))}else if(U.style==="tiara"){let N=new Zt(new Vn(15,1.3,8,28,Math.PI*.7),T);N.position.set(0,ge(16),4),N.rotation.z=Math.PI*.15,e.add(N),e.add(Rt(Xt,zt("#7ad8ff",{emissive:2263210}),0,4,12,2.6,2.6,2.2))}else if(U.style==="bow"){for(let N of[-1,1]){let D=Rt(Xt,T,18+N*7,6,4,6.5,4.2,3);D.rotation.z=N*.5,e.add(D)}e.add(Rt(Xt,T,18,6,4,2.4,2.4,2.4))}else if(U.style==="sunhat")e.add(Rt(be,zt("#f0d890"),0,7,0,36,2,33)),e.add(Rt(be,zt("#f0d890"),0,0,0,16,14,15)),e.add(Rt(be,T,0,5,0,16.4,3,15.4));else if(U.style==="flowers")["#ff8ac8","#ffd23a","#ff5a7a","#fff","#ff8ac8"].forEach((N,D)=>e.add(Rt(Xt,zt(N),-14+D*7,6-Math.sin(D*.8+.4)*2,8,3.2,3.2,3.2))),e.add(Rt(Xt,zt("#ffd23a"),0,4,10,2,2,2));else if(U.style==="veil"){let N=new Zt(new Ji(40,110),zt("#ffffff",{transparent:!0,opacity:.45,side:Ge}));N.position.set(0,ge(66),-14),e.add(N)}else if(U.style==="beanie"){let N=new Zt(new $i(1,24,14,0,Math.PI*2,0,1.55),T);N.scale.set(22.5,18,21.5),N.position.set(0,ge(14),0),e.add(N),e.add(Rt(Xt,zt("#fff"),0,-4,0,5,5,5))}}let X=s("face");if(X){let T=X.colorName==="black"?"#141420":"#ff78aa";for(let N of[-1,1]){let D=new Zt(new Vn(6.4,.9,8,24),zt(X.color));D.position.set(N*8,ge(30),19.6),e.add(D);let tt=Rt(Xt,zt(T,{transparent:!0,opacity:.78,roughness:.1}),N*8,30,19.3,6.2,6.2,.8);e.add(tt)}e.add(Rt(be,zt(X.color),0,29,19.6,.8,3,.8))}return t}var $r=null;function fA(){if($r)return $r;let n=document.createElement("canvas");n.width=ru,n.height=au;let t=new kr({canvas:n,alpha:!0,antialias:!0,preserveDrawingBuffer:!0});t.setClearColor(0,0),t.setSize(ru,au,!1),t.outputColorSpace=Te,t.toneMapping=vl,t.toneMappingExposure=1.15;let e=new Fr;e.add(new Kr(16774382,12098248,1.15));let i=new Es(16777215,1.9);i.position.set(-70,60,160),e.add(i);let s=new Es(16763120,1.1);s.position.set(90,40,-120),e.add(s);let a=new Qi(-ta/2,ta/2,0,-ou,1,1e3);return a.position.set(0,0,400),a.lookAt(0,0,0),$r={r:t,cv:n,scene:e,cam:a,cache:new Map},$r}function lu(n,t,e,i,s,a,o={}){let r=fA(),l=JSON.stringify([s.skin,s.hairStyle,s.hairColor,s.eye,s.lips,s.blush,s.shadow,s.lash,s.outfit]),c=r.cache.get(l);if(!c){if(r.cache.size>8){let d=r.cache.keys().next().value,m=r.cache.get(d);r.scene.remove(m),r.cache.delete(d)}c=dA(s),r.scene.add(c),r.cache.set(l,c)}for(let d of r.cache.values())d.visible=d===c;let h=c.userData.body,u=o.walk?Math.sin(a*8):0;c.rotation.y=o.angle||0,h.position.y=(o.walk?Math.abs(Math.sin(a*8))*1.2:0)+Math.sin(a*2)*.35,h.rotation.z=Math.sin(a*2)*.01,h.userData.armL.rotation.z=-(.12+(o.walk?-u*.35:0)),h.userData.armR.rotation.z=.12+(o.walk?u*.35:0),o.wave&&(h.userData.armR.rotation.z=2.3-Math.sin(a*9)*.4),h.userData.legL.rotation.x=o.walk?u*.28:0,h.userData.legR.rotation.x=o.walk?-u*.28:0,h.userData.pony&&(h.userData.pony.rotation.z=-.35-(o.walk?u*.15:Math.sin(a*2)*.04));let p=Math.sin(a*1.3)>.985||o.blink;for(let d of h.userData.eyes)d.scale.y=p?.12:1;r.r.render(r.scene,r.cam),n.drawImage(r.cv,t-ta/2*i,e-1*i,ta*i,ou*i)}function cu(n,t){let e=(n||"./").replace(/\/?$/,"/");return Promise.all(t.map(i=>new Promise(s=>{let a=new Image,o=!1,r=l=>{o||(o=!0,s([i,l]))};a.onload=()=>r(a.naturalWidth>0?a:null),a.onerror=()=>r(null),setTimeout(()=>r(null),6e3),a.src=`${e}art/${i}.webp`}))).then(i=>Object.fromEntries(i))}var pA={dress:[0,135,170],top:[0,80,62],bottom:[0,150,110],shoes:[0,204,40],bag:[30,110,40],neck:[0,56,44],ears:[0,42,62],wrist:[24,106,40],head:[0,12,70],face:[0,30,48]},Me=112;function ea(n,t){let e=document.createElement("canvas");return e.width=n,e.height=t,e}function hu(){let n=new Map,t=(i,s)=>{let a=n.get(i);return a||(a=s(),n.set(i,a)),a},e=()=>{let i=oa();return i.outfit={},i.hairStyle="long",i};return{item(i){return t(`i:${i.id}`,()=>{let s=ea(Me,Me),a=s.getContext("2d"),[o,r,l]=pA[i.slot]||[0,100,200],c=Me/l,h=e();return h.outfit={[i.slot]:i.id},Mi(a,Me/2-o*c,Me/2-r*c,c,h,0,{}),s.toDataURL()})},hair(i,s){return t(`h:${i}:${s}`,()=>{let a=ea(Me,Me),o=a.getContext("2d"),r=e();r.hairStyle=i,r.hairColor=s;let l=Me/100;return Mi(o,Me/2,Me*.18,l,r,0,{}),a.toDataURL()})},pet(i){return t(`p:${i}`,()=>{let s=ea(Me,Me),a=s.getContext("2d"),o=Ke.find(r=>r.id===i);return Zs(a,Me/2,Me*.5,Me*.42,o,0,{}),s.toDataURL()})},look(i){let s=ea(90,120),a=s.getContext("2d"),o=118/228;return Mi(a,45,2+12*o,o,i,0,{}),s.toDataURL()},clear(){n.clear()}}}var uu={dress:'<path d="M9 2h6l-1 6 5 14H5l5-14z" fill="#ff7ab8"/><path d="M9 2h6" stroke="#b03070" stroke-width="1.5"/>',top:'<path d="M8 3l-5 4 2 4 3-1v11h8V10l3 1 2-4-5-4c-1 2-5 2-8 0z" fill="#9b7cf0"/>',bottom:'<path d="M6 3h12l1 19h-6l-1-11-1 11H5z" fill="#5a8ff0"/>',shoes:'<path d="M4 6h6v8l9 3v3H4z" fill="#ff5a7a"/><path d="M4 20h15" stroke="#7a1a3a" stroke-width="1.5"/>',bag:'<rect x="4" y="9" width="16" height="12" rx="3" fill="#f0a030"/><path d="M8 9a4 4 0 018 0" fill="none" stroke="#8a5410" stroke-width="2"/>',neck:'<path d="M5 4c0 12 14 12 14 0" fill="none" stroke="#d8b050" stroke-width="2"/><circle cx="12" cy="16" r="3.4" fill="#ff7ab8"/>',ears:'<path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2z" fill="#ffd23a"/>',wrist:'<circle cx="12" cy="12" r="8" fill="none" stroke="#d8b050" stroke-width="3"/><circle cx="12" cy="4.5" r="2.4" fill="#ff7ab8"/>',head:'<path d="M3 18l2-11 5 5 2-8 2 8 5-5 2 11z" fill="#ffd23a"/><path d="M3 20h18" stroke="#b08010" stroke-width="2"/>',face:'<circle cx="7" cy="13" r="4.5" fill="#222" stroke="#222"/><circle cx="17" cy="13" r="4.5" fill="#222"/><path d="M11 12h2" stroke="#222" stroke-width="2"/>'};function du(n){return`<svg viewBox="0 0 24 24" width="1.1em" height="1.1em" style="vertical-align:middle">${uu[n]||uu.ears}</svg>`}function fu(n,t,e){let i=sc(n.save.look,t.id),s=n.dollFit(n.stage);i==="on"?(n.event("equip"),n.sound.play("equip"),n.burst(s.cx,n.stage.y+n.stage.h*.4,["\u2728","\u{1F496}"],6,{speed:90})):n.sound.play("unequip"),n.commit(),e&&e(i)}function Vs(n,t,e){let i=S("div",{class:"fq-grid"}),s=S("div",{class:"fq-scroll"},i);function a(){i.replaceChildren();let o=ln.filter(r=>r.slot===t);o.sort((r,l)=>me(n.save,"item",l.id)-me(n.save,"item",r.id));for(let r of o){let l=me(n.save,"item",r.id),c=n.save.look.outfit[t]===r.id,h=()=>{if(!l){n.buyDialog("item",r.id,{img:n.thumb(r),title:n.itemName(r),after:()=>{fu(n,r,()=>{a(),e&&e("on")}),a()}});return}fu(n,r,u=>{a(),e&&e(u)})};i.append(S("button",{class:`fq-cell${c?" on":""}${l?"":" lock"}`,"aria-label":n.itemName(r),onclick:h},S("img",{src:n.thumb(r),alt:""}),S("span",{class:"nm"},n.nameOf(n.styleNames[r.style])),c?S("span",{class:"ck"},"\u2713"):null,l?null:S("span",{class:"pr"},"\u{1F512} ",n.priceStr({coins:r.price,dia:r.diamonds}))))}}return a(),{node:s,refresh:a}}function gA(n,t){let e=()=>{let s=S("div",{class:"fq-card fq-pop"},S("div",{class:"fq-h2"},"\u{1F4C2} ",n.t("myLooks")));n.save.favs.length||s.append(S("div",{class:"fq-note"},n.t("noLooks")));let a=S("div",{class:"fq-looks"});return n.save.favs.forEach((o,r)=>a.append(S("div",{class:"fq-look"},S("img",{src:n.thumbs.look(o),alt:""}),S("div",{class:"fq-row"},S("button",{onclick:()=>{ac(n.save,r),n.sound.play("equip"),n.commit(),i.remove(),t()}},n.t("wear")),S("button",{class:"x","aria-label":n.t("delete"),onclick:()=>{oc(n.save,r),n.commit();let l=e();i.replaceChildren(l)}},"\u{1F5D1}"))))),s.append(a,S("button",{class:"fq-btn alt",onclick:()=>i.remove()},n.t("close"))),s},i=n.modal(e())}function pu(n,t={}){let e=t.mode==="runway",i=t.theme,s=An[0],a=0,o=0,r=null,l=S("div",{class:"fq-tabs"}),c=S("div",{style:"display:flex;flex-direction:column;flex:1;min-height:0"}),h=null,u=e?S("div",{class:"fq-meter"}):null,p=S("b",{style:"width:0"}),d=S("span",{class:"fq-prog-lb"},"");function m(){if(!e)return;let R=zs(n.save.look,i);p.style.width=`${R.total}%`,d.textContent=`${"\u2B50".repeat(R.stars)}`}function x(R){s=R;for(let A of l.children)A.classList.toggle("on",A.dataset.slot===R);h=Vs(n,R,()=>{m()}),c.replaceChildren(h.node),n.sound.play("tap")}for(let R of An)l.append(S("button",{class:"fq-tab","data-slot":R,onclick:()=>x(R)},(()=>{let A=S("i",{});return A.innerHTML=du(R),A})(),n.nameOf(Ii[R])));e&&u.append(S("div",{class:"ic"},i.icon),S("div",{style:"flex:1;display:flex;flex-direction:column;gap:.5em;min-width:0"},S("div",{class:"fq-hd",style:"text-align:start;font-weight:900"},n.nameOf([i.ar,i.en])),S("div",{class:"fq-tags"},i.need.map(R=>S("span",{},n.t(`tag_${R}`)))),S("div",{class:"fq-row"},S("div",{class:"fq-prog gold"},p),d)));let g=S("div",{class:"fq-wrap"},u,l,c),f=R=>{let A=document.createElement("span");return A.style.cssText="display:inline-block;width:1.05em;height:1.05em;vertical-align:-.12em",A.innerHTML=`<svg viewBox="0 0 24 24" width="100%" height="100%">${R}</svg>`,A},b='<path d="M12 4a8 8 0 107.5 5.3" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M19 3v5h-5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',M='<path d="M14 3l4 4-6 7-4-4z" fill="#c98b4b" stroke="#8a5a24" stroke-width="1.4" stroke-linejoin="round"/><path d="M8 10l-4 8c2 .5 4 1 6 0l2-4z" fill="#f2d27a" stroke="#b98a2e" stroke-width="1.2" stroke-linejoin="round"/>',I='<path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2z" fill="#ffd76a" stroke="#c99b2a" stroke-width="1.4"/><path d="M3 10h18" stroke="#c99b2a" stroke-width="1.2"/>',P=(R,A,y,C="fq-round")=>S("button",{class:C,"aria-label":A,onclick:()=>{n.sound.play("tap"),y()}},R),E=S("div",{style:"display:contents"},P("\u25C0",n.t("turn"),()=>{o-=Math.PI}),P(f(b),n.t("spin"),()=>{o+=Math.PI*2}),P("\u25B6",n.t("turn"),()=>{o+=Math.PI}),P(f(M),n.t("clearSlot"),()=>{n.save.look.outfit[s]&&(delete n.save.look.outfit[s],n.sound.play("unequip"),n.commit(),h.refresh(),m())}),P("\u2764",n.t("saveLook"),()=>{rc(n.save,n.save.look)?(n.sound.play("reward"),n.toast(n.t("lookSaved")),n.burst(n.cw/2,n.stage.y+n.stage.h*.4,["\u{1F496}","\u2728"],8),n.afterEvent(),n.commit()):n.toast(n.t("looksFull"))}),P(f(I),n.t("myLooks"),()=>gA(n,()=>{h.refresh(),m()})),e?S("button",{class:"fq-btn gold",onclick:()=>{n.sound.play("ok"),n.go("show",{theme:i})}},"\u25B6 ",n.t("go")):null);x(s),m();let q=(R,A)=>R>=n.stage.x&&R<=n.stage.x+n.stage.w&&A>=n.stage.y&&A<=n.stage.y+n.stage.h;return{layout:"split",music:"menu",panel:g,tools:E,panelH:.52,back(){n.go(e?"runway":"menu")},ptr:{down(R,A){q(R,A)&&(r={x:R,a:o})},move(R){r&&(o=r.a+(R-r.x)/(n.stage.w*.35)*Math.PI,a=o)},up(){r&&(o=Math.round(o/Math.PI)*Math.PI,r=null)}},tick(R){r||(a+=(o-a)*Math.min(1,R*7))},draw(R,A,y){n.bg("studio");let C=n.dollFit(n.stage);n.floorShadow(R,C.cx,C.y0+212*C.s,C.s),n.paintDoll(R,C.cx,C.y0,C.s,n.save.look,y,{angle:a,smile:!0})}}}var mA={equip:"studio",fav:"studio",buy:"shop",salon:"salon",makeup:"salon",petcare:"pets",petunlock:"pets",place:"house",room:"house",runway:"runway",runwayStars:"runway",daily:"missions",achieve:"missions",coins:"runway"},Jn=(n,t)=>[t.coins?`+${n.num(t.coins)} \u{1FA99}`:"",t.dia?`+${n.num(t.dia)} \u25C6`:"",t.stars?`+${n.num(t.stars)} \u2B50`:""].filter(Boolean).join(" "),gu=n=>n>0?S("span",{class:"fq-badge"},n):null;function mu(n){let t=(o,r,l,c,h)=>S("button",{class:`fq-mb ${o}`,onclick:()=>{n.sound.play("tap"),c()}},S("i",{},r),l,gu(h)),e=S("button",{class:"fq-btn gold big",style:"position:relative",onclick:()=>{n.sound.play("ok"),n.go("map")}},"\u25B6 ",n.t("play"),gu(hs(n.save))),i=S("div",{class:"fq-menu"},t("","\u{1F457}",n.t("m_studio"),()=>n.go("studio")),t("p2","\u{1F484}",n.t("m_salon"),()=>n.go("salon")),t("p4","\u{1F436}",n.t("m_pets"),()=>n.go("pets")),t("p3","\u{1F3E0}",n.t("m_house"),()=>n.go("house")),t("","\u{1F31F}",n.t("m_runway"),()=>n.go("runway")),t("p4","\u{1F3AF}",n.t("m_missions"),()=>n.go("missions"),cs(n.save))),s=S("div",{class:"fq-wrap",style:"justify-content:center"},e,i),a=S("div",{class:"fq-title-big",style:"top:calc(var(--u)*13.5)"},S("div",{class:"a"},"\u{1F451} ",n.t("title")),S("div",{class:"b"},n.t("subtitle")));return{layout:"split",music:"menu",panel:s,overlay:a,panelH:.5,draw(o,r,l){n.bg("palace");let c=n.stage,h={x:c.x,y:c.y+n.u*14,w:c.w,h:c.h-n.u*14},u=n.dollFit(h);n.floorShadow(o,u.cx,u.y0+212*u.s,u.s),n.paintDoll(o,u.cx,u.y0,u.s,n.save.look,l,{wave:!0,smile:!0,angle:Math.sin(l*.7)*.35})}}}function Au(n){let t=S("div",{class:"fq-list"}),e=()=>{t.replaceChildren();for(let s of ti){let a=Gs(n.save,s),o=S("div",{class:"fq-dots"},s.levels.map((c,h)=>S("i",{class:h<a.idx?"on":""}))),r;if(!a.unlocked)r=S("div",{class:"ss"},`\u{1F512} ${n.t("needStars")} ${n.num(s.need)} \u2B50 (${n.num(n.save.stars)})`);else if(a.done)r=S("div",{class:"ss"},`\u{1F3C6} ${n.t("worldDone")}`);else{let c=a.cur,h=la(s,a.idx);r=S("div",{style:"display:flex;flex-direction:column;gap:.5em"},S("div",{class:"ss",style:"font-weight:900;opacity:1"},`${n.t("level")} ${n.num(a.idx+1)}: ${n.nameOf([c.ar,c.en])}`),S("div",{class:"fq-row"},S("div",{class:"fq-prog gold"},S("b",{style:`width:${a.have/c.n*100}%`})),S("span",{class:"fq-prog-lb"},`${n.num(a.have)}/${n.num(c.n)}`)),S("div",{class:"ss"},`\u{1F381} ${Jn(n,h.level)}${h.chest?`  \u{1F4E6} ${Jn(n,h.chest)}`:""}`))}let l=!a.unlocked||a.done?null:a.ready?S("button",{class:"fq-btn gold sm",onclick:()=>{let c=cc(n.save,s.id);c.ok&&(n.reward({coins:c.level.coins+(c.chest?c.chest.coins:0),dia:c.chest?c.chest.dia:0,stars:c.level.stars},n.cw/2,n.ch*.4),n.save.coins-=0,n.confetti(),c.chest&&n.toast(`\u{1F4E6} ${n.t("chest")}!`),e())}},n.t("collect")):S("button",{class:"fq-btn sm",onclick:()=>{n.sound.play("tap"),n.go(mA[a.cur.k])}},n.t("goDo"));t.append(S("div",{class:`fq-item${a.unlocked?a.done?" done":a.ready?" ready":"":" lock"}`},S("div",{class:"ic"},s.icon),S("div",{class:"tx"},S("div",{class:"tt"},n.nameOf([s.ar,s.en])),o,r),l))}};return e(),{layout:"full",music:"menu",panel:S("div",{class:"fq-wrap"},S("div",{class:"fq-h2"},"\u{1F5FA}\uFE0F ",n.t("worlds")),S("div",{class:"fq-scroll"},t)),draw(){n.bg("map")}}}function yu(n){let t="daily",e=S("div",{class:"fq-tabs",style:"justify-content:center"}),i=S("div",{class:"fq-scroll"}),s=S("div",{class:"fq-wrap"},S("div",{class:"fq-h2"},"\u{1F3AF} ",n.t("m_missions")),e,i),a=()=>{for(let r of e.children)r.classList.toggle("on",r.dataset.t===t);let o=S("div",{class:"fq-list"});if(t==="daily"){Hs(n.save);for(let l of n.save.daily.pick){let c=Nn[l],h=Math.min(c.n,ca(n.save,l)),u=!!n.save.daily.claimed[l],p=Ws(n.save,l);o.append(S("div",{class:`fq-item${u?" done":p?" ready":""}`},S("div",{class:"ic"},u?"\u2705":"\u{1F4CB}"),S("div",{class:"tx"},S("div",{class:"tt"},n.nameOf([c.ar,c.en])),S("div",{class:"fq-row"},S("div",{class:"fq-prog"},S("b",{style:`width:${h/c.n*100}%`})),S("span",{class:"fq-prog-lb"},`${n.num(h)}/${n.num(c.n)}`)),S("div",{class:"ss"},`\u{1F381} ${Jn(n,c.rw)}`)),u?null:S("button",{class:"fq-btn gold sm",disabled:!p,onclick:()=>{let d=hc(n.save,l);d&&(n.reward({},n.cw/2,n.ch*.4),n.refreshBar(),n.floatText(n.cw/2,n.ch*.4,Jn(n,d),"#ffd23a"),n.afterEvent(),n.commit(),a())}},n.t("collect"))))}let r=Xs(n.save)>=n.save.daily.pick.length;o.append(S("div",{class:`fq-item${n.save.daily.chest?" done":r?" ready":" lock"}`},S("div",{class:"ic"},"\u{1F4E6}"),S("div",{class:"tx"},S("div",{class:"tt"},n.t("dailyChest")),S("div",{class:"ss"},`\u{1F381} ${Jn(n,Os)}`)),n.save.daily.chest?null:S("button",{class:"fq-btn gold sm",disabled:!r,onclick:()=>{let l=uc(n.save);l&&(n.reward({}),n.floatText(n.cw/2,n.ch*.4,Jn(n,l),"#ffd23a"),n.confetti(),n.commit(),a())}},n.t("open"))))}else for(let r of _i){let l=Math.min(r.n,n.save.events[r.k]),c=!!n.save.ach[r.id],h=Ys(n.save,r);o.append(S("div",{class:`fq-item${c?" done":h?" ready":""}`},S("div",{class:"ic"},c?"\u{1F3C5}":"\u{1F396}\uFE0F"),S("div",{class:"tx"},S("div",{class:"tt"},n.nameOf([r.ar,r.en])),S("div",{class:"fq-row"},S("div",{class:"fq-prog gold"},S("b",{style:`width:${l/r.n*100}%`})),S("span",{class:"fq-prog-lb"},`${n.num(l)}/${n.num(r.n)}`)),S("div",{class:"ss"},`\u{1F381} ${Jn(n,r.rw)}`)),c?null:S("button",{class:"fq-btn gold sm",disabled:!h,onclick:()=>{let u=dc(n.save,r.id);u&&(n.reward({}),n.floatText(n.cw/2,n.ch*.4,Jn(n,u),"#ffd23a"),n.confetti(),n.afterEvent(),n.commit(),a())}},n.t("collect"))))}i.replaceChildren(o)};for(let[o,r]of[["daily","\u{1F4C5}"],["ach","\u{1F3C5}"]])e.append(S("button",{class:"fq-tab sm","data-t":o,onclick:()=>{t=o,n.sound.play("tap"),a()}},r," ",n.t(`tab_${o}`)));return a(),{layout:"full",music:"menu",panel:s,draw(){n.bg("shop")}}}function xu(n){let t="clothes",e=An[0],i=S("div",{class:"fq-tabs",style:"justify-content:center"}),s=S("div",{class:"fq-tabs"}),a=S("div",{style:"display:flex;flex-direction:column;flex:1;min-height:0;gap:1em"}),o=S("div",{class:"fq-wrap"},i,s,a),r=null,l=(h,u,p,d,m,x)=>S("button",{class:`fq-cell${x?" on":""}${p?"":" lock"}`,onclick:m},h,S("span",{class:"nm"},u),p?S("span",{class:"ck"},"\u2713"):S("span",{class:"pr"},"\u{1F512} ",n.priceStr(d))),c=()=>{for(let h of i.children)h.classList.toggle("on",h.dataset.t===t);if(s.style.display=t==="clothes"?"flex":"none",a.replaceChildren(),r=null,t==="clothes"){for(let h of s.children)h.classList.toggle("on",h.dataset.s===e);r=Vs(n,e),a.append(r.node)}else if(t==="hair"){let h=S("div",{class:"fq-grid"});for(let u of $n){let p=me(n.save,"hair",u);h.append(l(S("img",{src:n.thumbs.hair(u,n.save.look.hairColor),alt:""}),n.nameOf(n.hairNames[u]),p,Le("hair",u),()=>{p?(n.save.look.hairStyle=u,n.sound.play("equip"),n.commit(),c()):n.buyDialog("hair",u,{img:n.thumbs.hair(u,n.save.look.hairColor),title:n.nameOf(n.hairNames[u]),after:()=>{n.save.look.hairStyle=u,c()}})},n.save.look.hairStyle===u))}a.append(S("div",{class:"fq-scroll"},h))}else if(t==="pets"){let h=S("div",{class:"fq-grid"});for(let u of Ke){let p=me(n.save,"pet",u.id);h.append(l(S("img",{src:n.thumbs.pet(u.id),alt:""}),n.nameOf([u.ar,u.en]),p,Le("pet",u.id),()=>{p?(n.sound.play("tap"),n.toast(n.t("petOwned"))):n.buyDialog("pet",u.id,{img:n.thumbs.pet(u.id),title:n.nameOf([u.ar,u.en]),after:c})},!1))}a.append(S("div",{class:"fq-scroll"},h))}else{let h=S("div",{class:"fq-grid"}),u=(p,d,m)=>{let x=me(n.save,"deco",p);h.append(l(d,m,x,Le("deco",p),()=>{x?(n.sound.play("tap"),n.toast(n.t("have"))):n.buyDialog("deco",p,{icon:"\u{1F3E0}",title:m,after:c})},!1))};Un.forEach((p,d)=>u(`w:${d}`,S("div",{style:`background:${p};aspect-ratio:1;border-radius:.6em;width:100%`}),`${n.t("wallpaper")} ${n.num(d+1)}`)),Dn.forEach((p,d)=>u(`f:${d}`,S("div",{style:`background:${p};aspect-ratio:1;border-radius:.6em;width:100%`}),`${n.t("floor")} ${n.num(d+1)}`));for(let p of yn)p.furn.forEach((d,m)=>{m>=5&&u(`m:${p.id}:${m}`,S("div",{style:"aspect-ratio:1;display:flex;align-items:center;justify-content:center;font-size:calc(var(--u)*8)"},d),`${d} ${n.nameOf([p.ar,p.en])}`)});a.append(S("div",{class:"fq-scroll"},h))}};for(let[h,u]of[["clothes","\u{1F457}"],["hair","\u{1F487}"],["pets","\u{1F43E}"],["decor","\u{1F3E0}"]])i.append(S("button",{class:"fq-tab sm","data-t":h,onclick:()=>{t=h,n.sound.play("tap"),c()}},u," ",n.t(`shop_${h}`)));for(let h of An)s.append(S("button",{class:"fq-tab sm","data-s":h,onclick:()=>{e=h,n.sound.play("tap"),c()}},Us[h]," ",n.nameOf(Ii[h])));return c(),{layout:"split",music:"menu",panel:o,panelH:.56,draw(h,u,p){n.bg("shop");let d=n.dollFit(n.stage);n.floorShadow(h,d.cx,d.y0+212*d.s,d.s),n.paintDoll(h,d.cx,d.y0,d.s,n.save.look,p,{smile:!0,angle:Math.sin(p*.8)*.3})}}}function vu(n){let t=(a,o,r)=>{let l=S("input",{type:"range",min:"0",max:"100",value:String(Math.round(n.save[o]*100)),"aria-label":a});return l.addEventListener("input",()=>{n.save[o]=Number(l.value)/100,r()}),l.addEventListener("change",()=>{n.sound.unlock(),n.sound.play(o==="sfx"?"reward":"tap"),n.commit()}),S("div",{class:"fq-slider"},S("span",{class:"lb"},a),l)},e=()=>n.sound.setVol(n.save.music,n.save.sfx),i=S("div",{class:"fq-row c"},["ar","en"].map(a=>S("button",{class:`fq-chip${n.lang===a?" on":""}`,style:"font-size:calc(var(--u)*4.2)",onclick:()=>n.setLang(a)},a==="ar"?"\u0627\u0644\u0639\u0631\u0628\u064A\u0629":"English")));return{layout:"full",music:"menu",panel:S("div",{class:"fq-wrap"},S("div",{class:"fq-h2"},"\u2699\uFE0F ",n.t("m_settings")),t(`\u{1F3B5} ${n.t("music")}`,"music",e),t(`\u{1F514} ${n.t("sfx")}`,"sfx",e),S("div",{class:"fq-row c"},S("button",{class:"fq-btn alt sm",onclick:()=>{n.setMuted(!n.sound.muted)}},n.sound.muted?`\u{1F507} ${n.t("soundOff")}`:`\u{1F50A} ${n.t("soundOn")}`)),S("div",{class:"fq-hd"},n.t("language")),i,S("div",{class:"fq-note"},n.t("privacy"))),draw(){n.bg("palace")}}}var AA=(n,t,e)=>{let i=parseInt(n.slice(1),16),s=parseInt(t.slice(1),16),a=o=>Math.round((i>>o&255)*(1-e)+(s>>o&255)*e).toString(16).padStart(2,"0");return`#${a(16)}${a(8)}${a(0)}`},yA=[["wash","\u{1FAE7}"],["dry","\u{1F4A8}"],["style","\u2702\uFE0F"],["color","\u{1F3A8}"],["makeup","\u{1F484}"],["jewel","\u{1F48D}"]],xA=[["shadow","\u{1F441}\uFE0F"],["lips","\u{1F48B}"],["blush","\u{1F338}"],["skin","\u{1F9F4}"],["lash","\u2728"],["nails","\u{1F485}"]];function Cu(n){let t="wash",e="shadow",i="neck",s=0,a=!1,o=[],r=1,l=0,c=null,h=null,u=0,p=null,d={},m=n.save.look,x=S("div",{class:"fq-tabs"}),g=S("div",{style:"display:flex;flex-direction:column;gap:1.2em;flex:1;min-height:0"}),f=S("div",{class:"fq-wrap"},x,g),b=()=>{let A=n.stage,y=A.h*.97/138;return{r:A,s:y,cx:A.x+A.w/2,y0:A.y+10*y}};function M(A,y){n.event("salon"),y&&n.event("makeup");let C=b(),V=performance.now(),L=A==="wash"||A==="dry"?20:10;V-(d[A]||0)>2e4||L>=20?(d[A]=V,n.reward({coins:L},C.cx,C.y0+20*C.s)):n.sound.play("sparkle"),n.burst(C.cx,C.y0+30*C.s,["\u2728","\u{1F496}","\u2B50"],10)}function I(A,y,C,V,L,U,X){if(c)return;let T=b();c={e:A,x0:T.cx+T.r.w*.3,y0:T.y0+60*T.s,x1:T.cx+y*T.s,y1:T.y0+C*T.s,t:0,dur:.65,then:()=>{V(),n.sound.play("sparkle"),M(L,U),n.commit(),E()}},n.sound.play(X||"paint")}let P=(A,y,C,V={})=>{let L=S("div",{class:"fq-sws"});V.none&&L.append(S("button",{class:`fq-sw none${y?"":" on"}`,"aria-label":n.t("none"),onclick:()=>C(null)}));for(let U of A)L.append(S("button",{class:`fq-sw${y===U?" on":""}`,style:`background:${U}`,"aria-label":U,onclick:()=>C(U)}));return L};function E(){g.replaceChildren();for(let A of x.children)A.classList.toggle("on",A.dataset.a===t);if(t==="wash"||t==="dry")g.append(S("div",{class:"fq-h2"},n.t(`act_${t}`)),S("div",{class:"fq-hd"},n.t(`hint_${t}`)),S("div",{class:"fq-row"},S("div",{class:"fq-prog"},S("b",{id:"fqprog",style:`width:${s*100}%`}))),S("div",{class:"fq-note",id:"fqmsg"},a?`\u2728 ${n.t("allDone")}`:""));else if(t==="style"){let A=S("div",{class:"fq-grid"});for(let y of $n){let C=me(n.save,"hair",y),V=()=>{let L=()=>{m.hairStyle!==y&&I("\u2702\uFE0F",0,12,()=>{m.hairStyle=y},"style",!1,"snip")};C?L():n.buyDialog("hair",y,{img:n.thumbs.hair(y,m.hairColor),title:n.nameOf(n.hairNames[y]),after:()=>{E(),L()}})};A.append(S("button",{class:`fq-cell${m.hairStyle===y?" on":""}${C?"":" lock"}`,onclick:V},S("img",{src:n.thumbs.hair(y,m.hairColor),alt:""}),S("span",{class:"nm"},n.nameOf(n.hairNames[y])),C?null:S("span",{class:"pr"},"\u{1F512} ",n.priceStr(Le("hair",y)))))}g.append(S("div",{class:"fq-h2"},n.t("act_style")),S("div",{class:"fq-scroll"},A))}else if(t==="color")g.append(S("div",{class:"fq-h2"},n.t("act_color")),P(Ds,m.hairColor,A=>{A!==m.hairColor&&I("\u{1F58C}\uFE0F",0,12,()=>{m.hairColor=A},"color")}));else if(t==="makeup"){let A=S("div",{class:"fq-tabs"});for(let[V,L]of xA)A.append(S("button",{class:`fq-tab sm${e===V?" on":""}`,onclick:()=>{e=V,n.sound.play("tap"),E()}},L," ",n.t(`mk_${V}`)));let y=(V,L,U,X)=>T=>{T!==m[V]&&I(L,U,X,()=>{m[V]=T},"makeup",!0)},C;e==="shadow"?C=P(jl,m.shadow,y("shadow","\u{1F58C}\uFE0F",8,27),{none:!0}):e==="lips"?C=P(Xl,m.lips,y("lips","\u{1F484}",0,45),{none:!0}):e==="blush"?C=P(Yl,m.blush,y("blush","\u{1F58C}\uFE0F",12,38),{none:!0}):e==="skin"?C=P(Ns,m.skin,y("skin","\u{1F9FD}",0,36)):e==="nails"?C=P(Kl,m.nails,y("nails","\u{1F485}",24,106),{none:!0}):C=S("div",{class:"fq-chips"},Zl.map(V=>S("button",{class:`fq-chip${m.lash===V?" on":""}`,onclick:()=>{V!==m.lash&&I("\u{1FA84}",8,26,()=>{m.lash=V},"makeup",!0)}},n.t(`lash_${V}`)))),g.append(A,S("div",{class:"fq-scroll"},C))}else{let A=S("div",{class:"fq-tabs"});for(let y of["neck","ears","wrist","head"])A.append(S("button",{class:`fq-tab sm${i===y?" on":""}`,onclick:()=>{i=y,n.sound.play("tap"),E()}},Us[y]," ",n.nameOf(Ii[y])));g.append(A,Vs(n,i,y=>{y==="on"&&M("jewel",!1)}).node)}}for(let[A,y]of yA)x.append(S("button",{class:"fq-tab","data-a":A,onclick:()=>{t=A,s=0,a=!1,o=[],r=1,l=A==="dry"?1:0,n.sound.play("tap"),E()}},S("i",{},y),n.t(`act_${A}`)));E();let q=(A,y)=>{let C=b(),V=(A-C.cx)/(36*C.s),L=(y-(C.y0+38*C.s))/(52*C.s);return V*V+L*L<=1};function R(A,y){if(!(t==="wash"||t==="dry")||!h)return;let C=b();if(!a){if(p&&q(A,y)){let V=Math.min(60,Math.hypot(A-p.x,y-p.y));s=Math.min(1,s+V/(C.s*260));let L=performance.now();t==="wash"?(V>3&&o.length<70&&Math.random()<.7&&o.push({x:(Math.random()-.5)*60,y:8+Math.random()*56,r:3+Math.random()*6}),l=s):(l=1-s,Math.random()<.25&&n.burst(A,y,["\u{1F4A8}"],1,{speed:60,up:20,size:.03,life:.6})),L-u>110&&(u=L,n.sound.play(t==="wash"?"scrub":"dry"));let U=document.getElementById("fqprog");if(U&&(U.style.width=`${s*100}%`),s>=1){a=!0,t==="wash"?(r=1,l=1,n.sound.play("splash")):l=0,M(t,!1);let X=document.getElementById("fqmsg");X&&(X.textContent=`\u2728 ${n.t("allDone")}`)}}p={x:A,y}}}return{layout:"split",music:"calm",panel:f,panelH:.5,ptr:{down(A,y){h=!0,p={x:A,y},(t==="wash"||t==="dry")&&a&&(s=0,a=!1,o=[],l=t==="dry"?1:0,r=1,E())},move(A,y){R(A,y)},up(){h=null,p=null}},tick(A){if(c&&(c.t+=A,c.t>=c.dur)){let y=c;c=null,y.then()}a&&t==="wash"&&r>0&&(r=Math.max(0,r-A*.8))},draw(A,y,C){n.bg("salon");let V=b();A.save(),A.beginPath(),A.rect(V.r.x,V.r.y,V.r.w,V.r.h),A.clip();let L={...m,hairColor:l>0?AA(m.hairColor,"#303050",.45*l):m.hairColor};if(n.paintDoll(A,V.cx,V.y0,V.s,L,C,{smile:!0,angle:0}),t==="wash"){let U=a?r:1;A.fillStyle=`rgba(255,255,255,${.9*U})`,A.strokeStyle=`rgba(150,200,255,${.8*U})`,A.lineWidth=1.2;for(let X of o)A.beginPath(),A.arc(V.cx+X.x*V.s*.55,V.y0+X.y*V.s*.55-4*V.s+(a?(1-U)*30*V.s:0),X.r*V.s*.8,0,6.3),A.fill(),A.stroke()}if(t==="dry"&&n.pointer.down&&(A.save(),A.translate(n.pointer.x,n.pointer.y),A.rotate(-.5),A.fillStyle="#ff6ab0",A.strokeStyle="#fff",A.lineWidth=3,A.beginPath(),A.roundRect(-V.s*9,-V.s*5,V.s*18,V.s*10,V.s*3),A.fill(),A.stroke(),A.fillStyle="#b04ae8",A.fillRect(-V.s*3,V.s*4,V.s*6,V.s*10),A.restore()),c){let U=c.t/c.dur,X=U*U*(3-2*U),T=c.x0+(c.x1-c.x0)*X+Math.sin(U*24)*V.s*1.5,N=c.y0+(c.y1-c.y0)*X+Math.cos(U*20)*V.s;A.font=`${V.s*14}px Tajawal, system-ui`,A.textBaseline="middle",A.fillText(c.e,T,N)}A.restore()}}}var vA={none:"\u274C",bow:"\u{1F380}",hat:"\u{1F3A9}",scarf:"\u{1F9E3}",crown:"\u{1F451}",glasses:"\u{1F576}\uFE0F"},ql={puppy:"bark",babydog:"bark",kitten:"meow",fluffy:"meow",rabbit:"squeak",panda:"squeak",pony:"neigh"},CA=[["feed","\u{1F356}"],["wash","\u{1F6C1}"],["brush","\u{1FAAE}"],["play","\u{1F3BE}"],["outfit","\u{1F452}"],["bed","\u{1F6CF}\uFE0F"]],Iu=[["hunger","\u{1F356}"],["clean","\u{1F6C1}"],["fur","\u{1FAAE}"],["fun","\u{1F3BE}"]];function _u(n){let t=n.save,e="feed",i=0,s=0,a=0,o=null,r=null,l=0,c=!1,h=null,u=0,p=0,d=()=>Ke.find(C=>C.id===t.activePet),m=()=>t.pets[t.activePet],x=S("div",{class:"fq-tabs"}),g=S("div",{class:"fq-row",style:"gap:.8em"}),f={};for(let[C,V]of Iu){let L=S("b",{style:"width:50%"});f[C]=L,g.append(S("div",{class:"fq-row",style:"flex:1;gap:.4em"},S("span",{style:"font-size:calc(var(--u)*4)"},V),S("div",{class:"fq-prog green"},L)))}let b=S("div",{class:"fq-tabs"}),M=S("div",{style:"display:flex;flex-direction:column;gap:1.2em;flex:1;min-height:0"}),I=S("div",{class:"fq-wrap"},x,g,b,M),P=()=>{let C=n.stage;return{s:Math.min(C.h/2.6,C.w/1.9),cx:C.x+C.w/2,cy:C.y+C.h*.52}};function E(){n.event("petcare");let C=P();n.reward({coins:12},C.cx,C.cy-C.s),n.burst(C.cx,C.cy-C.s*.4,["\u{1F496}","\u2728","\u{1F495}"],10),s=2.4,a=.5,n.sound.play(ql[t.activePet])}function q(){x.replaceChildren();for(let C of Ke){let V=me(t,"pet",C.id);x.append(S("button",{class:`fq-tab${t.activePet===C.id?" on":""}`,onclick:()=>{let L=()=>{t.activePet=C.id,n.commit(),i=0,r=null,q(),R()};V?(n.sound.play(ql[C.id]),L()):n.buyDialog("pet",C.id,{img:n.thumbs.pet(C.id),title:n.nameOf([C.ar,C.en]),after:L})}},S("img",{src:n.thumbs.pet(C.id),alt:"",style:"width:calc(var(--u)*11);height:calc(var(--u)*11)"}),n.nameOf([C.ar,C.en]),V?null:S("span",{class:"fq-badge",style:"right:auto;left:-.5em;padding:0 .5em"},"\u{1F512}")))}}function R(){for(let C of b.children)C.classList.toggle("on",C.dataset.a===e);M.replaceChildren(),e==="feed"?M.append(S("div",{class:"fq-hd"},n.t("hint_feed")),S("div",{class:"fq-chips"},Jl.map(([C])=>S("button",{class:"fq-chip",style:"font-size:calc(var(--u)*8)","aria-label":C,onclick:()=>{if(!o){if(!pc(m())){n.toast(n.t("petFull")),n.sound.play("error");return}o={e:C,t:0},n.sound.play("tap")}}},C)))):e==="wash"||e==="brush"?M.append(S("div",{class:"fq-h2"},n.t(`act_pet_${e}`)),S("div",{class:"fq-hd"},n.t(`hint_pet_${e}`)),S("div",{class:"fq-prog"},S("b",{id:"fqpp",style:`width:${i*100}%`}))):e==="play"?(l=0,r=null,M.append(S("div",{class:"fq-hd"},n.t("hint_play")),S("button",{class:"fq-btn",onclick:()=>{l=0,A(),n.sound.play("tap")}},"\u{1F3BE} ",n.t("startPlay")))):e==="outfit"?M.append(S("div",{class:"fq-chips"},ks.map(C=>S("button",{class:`fq-chip${m().outfit===C?" on":""}`,style:"font-size:calc(var(--u)*7)","aria-label":C,onclick:()=>{m().outfit=C,n.sound.play("equip"),s=1.2,n.commit(),R()}},vA[C])))):M.append(S("div",{class:"fq-sws"},as.map((C,V)=>S("button",{class:`fq-sw${m().bed===V?" on":""}`,style:`background:${C}`,"aria-label":C,onclick:()=>{m().bed=V,n.sound.play("place"),n.commit(),R()}}))))}function A(){let C=P(),V=n.stage;r={x:V.x+V.w*(.15+Math.random()*.7),y:V.y+V.h*(.15+Math.random()*.25),vy:0,e:["\u{1F3BE}","\u{1F9F8}","\u{1F9B4}","\u{1FA80}"][Math.floor(Math.random()*4)]}}for(let[C,V]of CA)b.append(S("button",{class:"fq-tab sm","data-a":C,onclick:()=>{e=C,i=0,r=null,n.sound.play("tap"),R()}},V," ",n.t(`pact_${C}`)));q(),R();function y(C,V){if(!c||!(e==="wash"||e==="brush"))return;let L=P();if(h&&Math.hypot(C-L.cx,V-L.cy)<L.s*.9){let U=Math.min(60,Math.hypot(C-h.x,V-h.y));i=Math.min(1,i+U/(L.s*7)),Math.random()<.3&&n.burst(C,V,e==="wash"?["\u{1FAE7}"]:["\u{1F495}"],1,{speed:50,up:40,size:.035,life:.8});let X=performance.now();X-u>130&&(u=X,n.sound.play(e==="wash"?"scrub":"brush"));let T=document.getElementById("fqpp");T&&(T.style.width=`${i*100}%`),i>=1&&(i=0,ua(m(),e==="wash"?"clean":"fur",100),n.sound.play(e==="wash"?"splash":"purr"),E(),T&&(T.style.width="0%"))}h={x:C,y:V}}return{layout:"split",music:"calm",panel:I,panelH:.52,ptr:{down(C,V){c=!0,h={x:C,y:V},r&&Math.hypot(C-r.x,V-r.y)<P().s*.5&&(l++,ua(m(),"fun",14),a=.5,n.sound.play(ql[t.activePet]),n.burst(r.x,r.y,["\u2B50","\u2728"],5),l>=5?(r=null,E()):A())},move:y,up(){c=!1,h=null}},tick(C){for(let[V]of Iu)f[V].style.width=`${Math.round(m()[V])}%`;s=Math.max(0,s-C),a=Math.max(0,a-C),p=Math.max(0,p-C),o&&(o.t+=C,o.t>=.8&&(o=null,p=1,n.sound.play("nom"),n.burst(P().cx,P().cy-P().s*.2,["\u{1F60B}","\u{1F496}"],4),E()))},draw(C,V,L){n.bg("pets");let U=P(),X=n.stage;C.fillStyle="rgba(90,170,90,.45)",C.beginPath(),C.ellipse(U.cx,X.y+X.h*.9,X.w*.5,X.h*.18,0,0,6.3),C.fill(),C.fillStyle=as[m().bed],C.strokeStyle="#fff",C.lineWidth=U.s*.05,C.beginPath(),C.ellipse(U.cx,U.cy+U.s*.78,U.s*.95,U.s*.26,0,0,6.3),C.fill(),C.stroke();let T=fc(m()),N=a>0?-Math.abs(Math.sin((.5-a)*6.3))*U.s*.4:0;if(Zs(C,U.cx,U.cy+N,U.s*.9,d(),L+(p>0?p*8:0),{happy:s>0,sad:T==="sad"&&s<=0,outfit:m().outfit}),e==="wash"&&c&&hn(C,"soap",n.pointer.x,n.pointer.y,U.s*.4),e==="brush"&&c&&hn(C,"comb",n.pointer.x,n.pointer.y,U.s*.4),r&&(C.font=`${U.s*.55}px Tajawal, system-ui`,C.textBaseline="middle",C.fillText(r.e,r.x,r.y+Math.sin(L*5)*6)),o){let D=o.t/.8;C.font=`${U.s*.5}px Tajawal, system-ui`,C.textBaseline="middle",C.fillText(o.e,U.cx+(1-D)*U.s*1.2,U.cy-U.s*1.3*(1-D)+D*U.s*.05)}T==="sad"&&(C.font=`${U.s*.3}px Tajawal, system-ui`,C.textBaseline="middle",hn(C,"drop",U.cx+U.s*.45,U.cy-U.s*.2+Math.sin(L*3)*4,U.s*.3))}}}function bu(n){let t=n.save,e=null,i=-1,s=null,a=()=>t.rooms[t.room],o=()=>yn.find(m=>m.id===t.room),r=S("div",{class:"fq-tabs"}),l=S("div",{class:"fq-scroll",style:"display:flex;flex-direction:column;gap:1.2em"}),c=S("div",{class:"fq-wrap"},r,l),h=()=>{let m=n.stage,x=Math.min(m.w*.96/Pe.cols,m.h*.94/Pe.rows),g=m.x+(m.w-x*Pe.cols)/2,f=m.y+(m.h-x*Pe.rows)/2;return{cell:x,ox:g,oy:f}},u=(m,x)=>{let g=h(),f=Math.floor((m-g.ox)/g.cell),b=Math.floor((x-g.oy)/g.cell);return f>=0&&b>=0&&f<Pe.cols&&b<Pe.rows?[f,b]:null},p=(m,x,g,f)=>S("div",{class:"fq-sws"},x.map((b,M)=>{let I=`${m}:${M}`,P=me(t,"deco",I);return S("button",{class:`fq-sw${g===M?" on":""}`,style:`background:${b}`,"aria-label":b,onclick:()=>{let E=()=>{f(M),n.sound.play("place"),n.commit(),d()};P?E():n.buyDialog("deco",I,{icon:m==="w"?"\u{1F5BC}\uFE0F":"\u{1FAB5}",title:n.t(m==="w"?"wallpaper":"floor"),after:E})}},P?null:S("span",{class:"lk"},"\u{1F512}"))}));function d(){for(let b of r.children)b.classList.toggle("on",b.dataset.r===t.room);l.replaceChildren();let m=a(),x=o();l.append(S("div",{class:"fq-hd"},i>=0?n.t("hint_picked"):e?n.t("hint_place"):n.t("hint_house")));let g=S("div",{class:"fq-chips"},x.furn.map((b,M)=>{let I=`m:${x.id}:${M}`,P=me(t,"deco",I);return S("button",{class:`fq-chip${e===b?" on":""}`,style:"font-size:calc(var(--u)*6.4);position:relative","aria-label":b,onclick:()=>{P?(()=>{e=e===b?null:b,i=-1,n.sound.play("tap"),d()})():n.buyDialog("deco",I,{icon:b,title:n.t("furniture"),after:()=>{e=b,d()}})}},b,P?null:S("span",{class:"fq-badge",style:"font-size:calc(var(--u)*2.2)"},`\u{1F512}${n.num(Le("deco",I).coins)}`))})),f=S("div",{class:"fq-row c",style:"flex-wrap:wrap"},S("button",{class:"fq-btn sm alt",disabled:i<0,onclick:()=>{yc(m,i),n.sound.play("tap"),n.commit()}},"\u2194 ",n.t("flip")),S("button",{class:"fq-btn sm alt",disabled:i<0,onclick:()=>{xc(m,i),n.sound.play("paint"),n.commit()}},"\u{1F3A8} ",n.t("recolor")),S("button",{class:"fq-btn sm alt",disabled:i<0,onclick:()=>{vc(m,i),i=-1,n.sound.play("remove"),n.commit(),d()}},"\u{1F5D1} ",n.t("remove")),S("button",{class:"fq-btn sm gold",onclick:()=>{Cc(t,t.room)?(n.afterEvent(),n.sound.play("reward"),n.toast(n.t("roomSaved")),n.burst(n.cw/2,n.ch*.35,["\u{1F496}","\u2728","\u{1F3E0}"],8),n.reward({coins:15})):(n.toast(n.t("roomSame")),n.sound.play("tap")),n.commit()}},"\u{1F4BE} ",n.t("saveRoom")));l.append(g,f,S("div",{class:"fq-hd"},n.t("wallpaper")),p("w",Un,m.wall,b=>{m.wall=b,m.dirty=!0}),S("div",{class:"fq-hd"},n.t("floor")),p("f",Dn,m.floor,b=>{m.floor=b,m.dirty=!0}))}for(let m of yn)r.append(S("button",{class:"fq-tab sm","data-r":m.id,onclick:()=>{t.room=m.id,e=null,i=-1,n.sound.play("tap"),n.commit(),d()}},m.furn[0]," ",n.nameOf([m.ar,m.en])));return d(),{layout:"split",music:"calm",panel:c,panelH:.5,back(){n.go("menu")},ptr:{move(m,x){s=u(m,x)},down(m,x){let g=u(m,x);if(s=g,!g)return;let f=a(),b=js(f,g[0],g[1]);if(e){if(b>=0){i=b,e=null,n.sound.play("tap"),d();return}if(mc(f,g[0],g[1],e)){n.event("place"),n.sound.play("place");let M=h();n.burst(M.ox+(g[0]+.5)*M.cell,M.oy+(g[1]+.5)*M.cell,["\u2728"],4,{speed:60}),n.commit()}}else b>=0?(i=b,n.sound.play("tap"),d()):i>=0&&Ac(f,i,g[0],g[1])&&(n.sound.play("place"),n.commit())}},draw(m,x,g){n.bg("house");let f=h(),b=a(),M=f.cell*Pe.cols,I=f.cell*Pe.rows,P=f.oy+f.cell*2.4;m.fillStyle=Un[b.wall],m.fillRect(f.ox,f.oy,M,P-f.oy),m.fillStyle=Dn[b.floor],m.fillRect(f.ox,P,M,f.oy+I-P),m.strokeStyle="rgba(0,0,0,.08)",m.lineWidth=2;for(let q=1;q<10;q++)m.beginPath(),m.moveTo(f.ox,P+(f.oy+I-P)*q/10),m.lineTo(f.ox+M,P+(f.oy+I-P)*q/10),m.stroke();m.fillStyle="rgba(255,255,255,.7)",m.fillRect(f.ox,P-f.cell*.12,M,f.cell*.14),m.strokeStyle="#fff",m.lineWidth=6,m.strokeRect(f.ox,f.oy,M,I),s&&(m.fillStyle=e?"rgba(255,90,170,.28)":"rgba(255,255,255,.2)",m.fillRect(f.ox+s[0]*f.cell,f.oy+s[1]*f.cell,f.cell,f.cell));let E=b.items.map((q,R)=>[q,R]).sort((q,R)=>q[0].y-R[0].y);for(let[q,R]of E){let A=f.ox+(q.x+.5)*f.cell,y=f.oy+(q.y+.5)*f.cell;R===i&&(m.strokeStyle="#ffb81a",m.lineWidth=4,m.setLineDash([8,6]),m.strokeRect(A-f.cell/2+2,y-f.cell/2+2,f.cell-4,f.cell-4),m.setLineDash([])),qc(m,A,y+(R===i?Math.sin(g*6)*3:0),f.cell,q.e,q.c,q.f)}m.textBaseline="alphabetic"}}}function Mu(n){let t=S("div",{class:"fq-grid wide"});for(let i of os){let s=n.save.runway[i.id]||0;t.append(S("button",{class:"fq-item",style:"cursor:pointer;font-family:inherit;text-align:start",onclick:()=>{n.sound.play("ok"),n.go("studio",{mode:"runway",theme:i})}},S("div",{class:"ic"},i.icon),S("div",{class:"tx"},S("div",{class:"tt"},n.nameOf([i.ar,i.en])),S("div",{class:"fq-tags"},i.need.map(a=>S("span",{},n.t(`tag_${a}`)))),S("div",{class:"ss"},s?"\u2B50".repeat(s)+"\u2606".repeat(3-s):"\u2606\u2606\u2606"))))}return{layout:"full",music:"show",panel:S("div",{class:"fq-wrap"},S("div",{class:"fq-h2"},"\u{1F31F} ",n.t("runwayTitle")),S("div",{class:"fq-hd"},n.t("runwayPick")),S("div",{class:"fq-scroll"},t)),draw(){n.bg("runway")}}}function Su(n,t){let e=t.theme,i=JSON.parse(JSON.stringify(n.save.look)),s=zs(i,e),a=0,o="walk",r=0,l=[],c=5,h=2.2,u=Array.from({length:14},(d,m)=>({side:m%2?1:-1,row:Math.floor(m/2),e:["\u{1F600}","\u{1F60D}","\u{1F929}","\u{1F44F}","\u{1F973}","\u{1F60A}","\u{1F496}"][m%7],ph:Math.random()*6}));function p(){o="result";let d=lc(n.save,e.id,s.stars);n.refreshBar(),n.afterEvent(),n.commit(),n.sound.play(s.stars===3?"win":"ok"),n.sound.play("applause"),s.stars>=2&&n.confetti();let m=S("div",{class:"fq-stars"},[0,1,2].map(f=>S("span",{class:f<s.stars?"":"off"},"\u2B50")));[...m.children].forEach((f,b)=>setTimeout(()=>{f.classList.add("in"),b<s.stars&&n.sound.play("star")},500+b*450));let g=[d.coins?`+${n.num(d.coins)} \u{1FA99}`:"",d.dia?`+${n.num(d.dia)} \u25C6`:"",d.stars?`+${n.num(d.stars)} \u2B50`:""].filter(Boolean).join("   ");n.modal(S("div",{class:"fq-card fq-pop"},S("div",{class:"fq-bigicon"},s.stars===3?"\u{1F451}":e.icon),S("div",{class:"fq-h2"},n.t(`judge${s.stars}`)),m,S("div",{class:"fq-price"},`${n.num(s.total)} / ${n.num(100)}`),S("div",{class:"fq-small"},n.t(s.parts.style<25?"tipStyle":s.parts.basics<30?"tipBasics":s.parts.makeup<6?"tipMakeup":"tipGreat")),S("div",{class:"fq-price",style:"font-size:calc(var(--u)*4.4)"},g),S("div",{class:"fq-row"},S("button",{class:"fq-btn alt",onclick:()=>n.go("runway")},n.t("themes")),S("button",{class:"fq-btn",onclick:()=>n.go("studio",{mode:"runway",theme:e})},n.t("again"))),S("button",{class:"fq-btn dark",onclick:()=>n.go("menu")},n.t("menu"))),{dismiss:!1})}return{layout:"stage",music:"show",back(){n.go("runway")},tick(d){if(a+=d,o==="walk"){let m=Math.sin(a*8);m*r<=0&&m!==0&&n.sound.play("step"),r=m,a>=c&&(o="pose",n.sound.play("applause"))}else o==="pose"&&(Math.random()<.25&&(l.push({x:Math.random(),y:.3+Math.random()*.6,t:0}),Math.random()<.5&&n.sound.play("flash")),a>=c+h&&p());for(let m of l)m.t+=d;for(;l.length&&l[0].t>.25;)l.shift()},draw(d,m,x){let g=n.cw,f=n.ch;n.bg("runway"),d.textBaseline="middle";for(let y of u){let C=f*(.42+y.row*.075),V=g*(y.side<0?.08+y.row%3*.05:.92-y.row%3*.05);d.font=`${f*(.042+y.row*.004)}px Tajawal, system-ui`,d.fillText(y.e,V,C+Math.sin(x*4+y.ph)*f*.008)}let b=o==="walk"?Math.min(1,a/c):1,M=b*b*(3-2*b),I=f*(.4+.5*M),P=f*(.26+.42*M)/228,E=g/2+(o==="walk"?Math.sin(a*4)*g*.012*M:0),q=d.createRadialGradient(E,I-100*P,10,E,I-100*P,f*.55);q.addColorStop(0,"rgba(255,255,230,.5)"),q.addColorStop(1,"rgba(255,255,230,0)"),d.fillStyle=q,d.fillRect(0,0,g,f),d.save(),d.globalAlpha=.18,d.fillStyle="#fff";for(let y of[-1,1])d.beginPath(),d.moveTo(g/2+y*g*.45,0),d.lineTo(E+Math.sin(x*1.5+y)*g*.12-P*20,I),d.lineTo(E+Math.sin(x*1.5+y)*g*.12+P*20,I),d.closePath(),d.fill();d.restore(),n.floorShadow(d,E,I,P);let R=o!=="walk";n.paintDoll(d,E,I-212*P,P,i,x,{walk:o==="walk",wave:R&&s.stars>=2,smile:!0,angle:0});for(let y of l)d.fillStyle=`rgba(255,255,255,${.9-y.t*3.6})`,d.beginPath(),d.arc(y.x*g,y.y*f,f*.04,0,6.3),d.fill();d.font=`900 ${f*.045}px Tajawal,system-ui`,d.fillStyle="#ffd23a",d.strokeStyle="#7a1a60",d.lineWidth=f*.01;let A=`${e.icon} ${n.nameOf([e.ar,e.en])}`;d.textBaseline="middle",d.strokeText(A,g/2,f*.17),d.fillText(A,g/2,f*.17)}}}if(typeof document!="undefined"&&!document.getElementById("tw-emoji-font")){let n=document.createElement("style");n.id="tw-emoji-font";let t=new URL("../../fonts/TwemojiMozilla.ttf",location.href).href,e="U+1F000-1FAFF,U+2600-27BF,U+2B00-2BFF,U+2300-23FF,U+FE0F,U+200D,U+2122,U+2139,U+2194-21AA,U+2934-2935,U+3030,U+303D,U+3297,U+3299,U+00A9,U+00AE,U+203C,U+2049,U+25AA-25FE";n.textContent=`@font-face{font-family:Tajawal;src:url(${t});unicode-range:${e};font-weight:100 900;font-display:swap}`,document.head.appendChild(n);try{let i=document.fonts.add.bind(document.fonts);document.fonts.add=s=>{let a=i(s);if(s&&!s.__tw&&String(s.family).replace(/["']/g,"")==="Tajawal"){let o=new FontFace("Tajawal",`url(${t})`,{unicodeRange:e,weight:"100 900"});o.__tw=1,o.load().then(()=>i(o)).catch(()=>{})}return a}}catch{}}if(typeof document!="undefined"&&!document.getElementById("tw-icons")){let n=document.createElement("style");n.id="tw-icons",n.textContent=`.tw-lock{display:inline-block;position:relative;width:.85em;height:.62em;background:linear-gradient(#f2f6fc,#b8c6dc);border-radius:.12em;vertical-align:-.04em;margin:.25em .2em 0}
.tw-lock::before{content:"";position:absolute;left:18%;top:-.42em;width:64%;height:.5em;border:.13em solid #c9d6ea;border-bottom:0;border-radius:.4em .4em 0 0;box-sizing:border-box}
.tw-lock::after{content:"";position:absolute;left:44%;top:.18em;width:12%;height:.22em;background:#5a6a88;border-radius:.1em}
.tw-star{display:inline-block;width:.95em;height:.95em;background:linear-gradient(#ffe680,#ffb300);clip-path:polygon(50% 0,62% 36%,100% 38%,70% 60%,80% 100%,50% 76%,20% 100%,30% 60%,0 38%,38% 36%);vertical-align:-.12em;margin:0 .08em}
.tw-coin{display:inline-block;width:.88em;height:.88em;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff1a8,#f5b400 60%,#c98400);border:.09em solid #b87400;box-sizing:border-box;vertical-align:-.12em;margin:0 .1em;position:relative}
.tw-heart{display:inline-block;width:.9em;height:.82em;background:linear-gradient(#ff8aa0,#e8284a);clip-path:path('M.45em .8em C-.3em .25 .1em -.15em .45em .2em C.8em -.15em 1.2em .25em .45em .8em');vertical-align:-.1em;margin:0 .1em;clip-path:polygon(50% 100%,8% 55%,0 30%,10% 8%,30% 0,50% 18%,70% 0,90% 8%,100% 30%,92% 55%)}
.tw-pause{display:inline-block;width:.8em;height:.8em;vertical-align:-.1em;background:linear-gradient(90deg,#fff 0 36%,transparent 36% 64%,#fff 64% 100%);border-radius:.1em;margin:0 .05em}
.tw-up{display:inline-block;width:.8em;height:.9em;background:linear-gradient(#fff,#d8e8ff);clip-path:polygon(50% 0,100% 50%,66% 50%,66% 100%,34% 100%,34% 50%,0 50%);vertical-align:-.1em;margin:0 .1em}
.tw-flag{display:inline-block;width:.85em;height:.9em;background:linear-gradient(90deg,#fff 0 12%,transparent 12%),linear-gradient(45deg,#222 25%,#fff 25% 50%,#222 50% 75%,#fff 75%);background-size:100% 100%,.3em .3em;clip-path:polygon(0 0,100% 10%,100% 60%,12% 70%,12% 100%,0 100%);vertical-align:-.1em;margin:0 .1em}
.tw-coin::after{content:"";position:absolute;inset:.17em;border:.07em solid rgba(150,90,0,.55);border-radius:50%}
.tw-crown,.tw-horns,.tw-jester,.tw-restart{display:inline-block;width:1em;height:1em;background:center/80% no-repeat;vertical-align:-.16em;margin:0 .05em}
.tw-crown{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cpath d='M6 54 L9 18 L23 32 L32 10 L41 32 L55 18 L58 54 Z' fill='%23ffd23a' stroke='%23b8801a' stroke-width='3' stroke-linejoin='round'/%3E%3Crect x='7' y='45' width='50' height='9' rx='3' fill='%23ffe680' stroke='%23b8801a' stroke-width='3'/%3E%3Ccircle cx='9' cy='16' r='4.5' fill='%23ff8a6a'/%3E%3Ccircle cx='32' cy='8' r='4.5' fill='%235ae8ff'/%3E%3Ccircle cx='55' cy='16' r='4.5' fill='%23ff8a6a'/%3E%3C/svg%3E")}
.tw-horns{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cpath d='M20 21C10 17 4 8 7 2c6 1 11 7 12 15z' fill='%23efe0bd' stroke='%23a9855a' stroke-width='2.5' stroke-linejoin='round'/%3E%3Cpath d='M44 21C54 17 60 8 57 2c-6 1-11 7-12 15z' fill='%23efe0bd' stroke='%23a9855a' stroke-width='2.5' stroke-linejoin='round'/%3E%3Cpath d='M32 14c-10 0-17 7-17 16 0 12 8 22 17 22s17-10 17-22c0-9-7-16-17-16z' fill='%23c69a6a' stroke='%237a5230' stroke-width='2.5'/%3E%3Cellipse cx='32' cy='43' rx='9' ry='7' fill='%23f0d6b4' stroke='%237a5230' stroke-width='2'/%3E%3Ccircle cx='25.5' cy='31' r='2.8' fill='%232b1a0e'/%3E%3Ccircle cx='38.5' cy='31' r='2.8' fill='%232b1a0e'/%3E%3Ccircle cx='28.5' cy='44' r='1.8' fill='%236b4a2a'/%3E%3Ccircle cx='35.5' cy='44' r='1.8' fill='%236b4a2a'/%3E%3C/svg%3E")}
.tw-jester{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cpath d='M12 28 L32 4 L52 28 Z' fill='%23ff5a8a' stroke='%23c22a5a' stroke-width='2.5' stroke-linejoin='round'/%3E%3Ccircle cx='9' cy='27' r='5' fill='%23ffd23a'/%3E%3Ccircle cx='55' cy='27' r='5' fill='%23ffd23a'/%3E%3Ccircle cx='32' cy='4' r='5' fill='%235ae8ff'/%3E%3Ccircle cx='32' cy='40' r='17' fill='%23fff6ea' stroke='%23c9b8a8' stroke-width='2'/%3E%3Ccircle cx='32' cy='41' r='5' fill='%23ff3b30'/%3E%3Ccircle cx='25' cy='34' r='2.4' fill='%232b1a0e'/%3E%3Ccircle cx='39' cy='34' r='2.4' fill='%232b1a0e'/%3E%3Cpath d='M24 50c4 4 12 4 16 0' stroke='%232b1a0e' stroke-width='2.6' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")}
.tw-restart{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cpath d='M33 11a22 22 0 1 1-15 6.2' fill='none' stroke='%23eef4ff' stroke-width='7' stroke-linecap='round'/%3E%3Cpath d='M6 8 L30 13 L11 31 Z' fill='%23eef4ff'/%3E%3C/svg%3E")}
`,document.head.appendChild(n);let t=/(\u{1F512}|\u2B50|\u{1FA99}|\u2764|\u23F8|\u2B06|\u{1F3C1}|\u{1F451}|\u{1F402}|\u{1F921}|\u{1F504})\uFE0F?/gu,e={"\u{1F512}":"tw-lock","\u2B50":"tw-star","\u{1FA99}":"tw-coin","\u2764":"tw-heart","\u23F8":"tw-pause","\u2B06":"tw-up","\u{1F3C1}":"tw-flag","\u{1F451}":"tw-crown","\u{1F402}":"tw-horns","\u{1F921}":"tw-jester","\u{1F504}":"tw-restart"},i=()=>{if(!document.body)return;let r=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),l=[];for(let c=r.nextNode();c;c=r.nextNode()){let h=c.parentNode;h&&/^(SCRIPT|STYLE|TEXTAREA|OPTION)$/.test(h.nodeName)||(t.lastIndex=0,t.test(c.nodeValue)&&l.push(c))}for(let c of l){let h=document.createDocumentFragment(),u=0,p=c.nodeValue;t.lastIndex=0;let d;for(;d=t.exec(p);){d.index>u&&h.append(p.slice(u,d.index));let m=document.createElement("span");m.className=e[d[1]],h.append(m),u=d.index+d[0].length}u<p.length&&h.append(p.slice(u)),c.parentNode.replaceChild(h,c)}},s=0,a=()=>{s||(s=setTimeout(()=>{s=0,i()},30))},o=()=>{new MutationObserver(a).observe(document.body,{childList:!0,subtree:!0,characterData:!0}),i()};document.body?o():document.addEventListener("DOMContentLoaded",o)}var IA={win:"win",finish:"win",goal:"win",arrive:"win",lose:"lose",lost:"lose",crash:"oops",hit:"oops",hurt:"oops",bump:"oops",splat:"oops",fall:"oops",coin:"collect",star:"collect",pick:"collect",crystal:"collect",power:"collect",overtake:"overtake",nitro:"boost",boost:"boost",dash:"boost",combo:"combo",unlock:"levelup",lap:"levelup",wave:"levelup",miss:"near",draft:"near",leap:"near",go:"start"},wu={};typeof window!="undefined"&&(window.__cheerSfx=n=>{let t=IA[n];if(!t||!window.__cheer)return;let e=performance.now(),i=t==="collect"||t==="oops"?9e3:4500;e-(wu[t]||-1e9)<i||(wu[t]=e,window.__cheer(t,t==="win"||t==="lose"||t==="levelup"))});var _A={menu:mu,map:Au,missions:yu,shop:xu,settings:vu,studio:pu,salon:Cu,pets:_u,house:bu,runway:Mu,show:Su},bA=n=>{let t=document.createElement("span");return t.style.cssText="display:inline-block;width:1em;height:1em;vertical-align:-.12em",t.innerHTML=`<svg viewBox="0 0 24 24" width="100%" height="100%">${n}</svg>`,t},MA='<path d="M12 2l7 6-7 14L5 8z" fill="#7fd4ff" stroke="#2a9fd8" stroke-width="1.4" stroke-linejoin="round"/><path d="M5 8h14M12 2l-3 6 3 14 3-14z" fill="none" stroke="#2a9fd8" stroke-width="1"/>',na=class{constructor(t,e,i){this.el=t,this.post=i||(()=>{}),this.cfg=e||{},this.save=nc(this.cfg.save),this.lang=this.save.lang||(this.cfg.lang==="en"?"en":"ar"),us.setLang(this.lang),this.base=this.cfg.base||"./",gc(this.save,Date.now()),Hs(this.save),this.sound=new bi,this.sound.muted=!!this.save.muted,this.sound.mv=this.save.music,this.sound.sv=this.save.sfx,document.getElementById("fq-style")||document.head.append(S("style",{id:"fq-style"},Ec)),this.root=S("div",{class:"fq-root",dir:this.lang==="en"?"ltr":"rtl"}),t.append(this.root),this.cv=S("canvas"),this.root.append(this.cv),this.c=this.cv.getContext("2d"),this.layer=S("div",{class:"fq-layer"}),this.root.append(this.layer),this.panelEl=S("div",{class:"fq-panel"}),this.toolsEl=S("div",{class:"fq-tools"}),this.layer.append(this.panelEl,this.toolsEl),this._buildBar(),this.thumbs=hu(),this.styleNames=ra,this.hairNames=Wl,this.fx=[],this.clock=0,this.pointer={x:0,y:0,down:!1},this.view=null,this.stage={x:0,y:0,w:100,h:100},this._ready=cs(this.save)+hs(this.save),this._resize(),this.ro=new ResizeObserver(()=>this._resize()),this.ro.observe(t),this._bind(),this.last=performance.now(),Promise.all([this._fonts(),cu(this.base,["bg_palace","bg_studio","bg_salon","bg_pets","bg_house","bg_runway"]).then(s=>{for(let a of["palace","studio","salon","pets","house","runway"])s["bg_"+a]&&(pa[a]=s["bg_"+a])})]).then(()=>{this.go("menu"),this._loop()})}async _fonts(){try{let t=new FontFace("Tajawal",`url(${this.base}../../fonts/Tajawal-ExtraBold.ttf)`,{weight:"900"});await Promise.race([t.load().then(e=>document.fonts.add(e)),new Promise(e=>setTimeout(e,900))])}catch{}}t(t){return Ue(t)}num(t){return us.num(t)}get en(){return this.lang==="en"}pick(t,e){return this.en?e:t}nameOf(t){return t[this.en?1:0]}priceStr(t){return[t.coins?`\u{1FA99}${this.num(t.coins)}`:"",t.dia?`\u25C6${this.num(t.dia)}`:""].filter(Boolean).join(" ")}_resize(){let t=this.el.getBoundingClientRect();this.cw=t.width||window.innerWidth,this.ch=t.height||window.innerHeight,this.dpr=Math.min(window.devicePixelRatio||1,2),this.cv.width=Math.round(this.cw*this.dpr),this.cv.height=Math.round(this.ch*this.dpr),this.u=Gl(Math.min(this.cw,this.ch)/100,3.4,7),this.root.style.setProperty("--u",`${this.u}px`),this.portrait=this.cw<this.ch*1.05,this.root.classList.toggle("fq-land",!this.portrait),this._applyLayout()}_applyLayout(){let{cw:t,ch:e,u:i}=this,s=this.view,a=s&&s.layout||"split",o=i*13.5,r,l=null;if(a==="stage")r={x:0,y:0,w:t,h:e};else if(a==="full"&&this.portrait)r={x:0,y:o,w:t,h:e-o},l={x:0,y:o,w:t,h:e-o};else if(this.portrait){let u=Math.round(e*(s&&s.panelH?s.panelH:.5));r={x:0,y:o,w:t,h:e-u-o},l={x:0,y:e-u,w:t,h:u}}else{let u=Math.round(Math.min(t*.46,i*78));r={x:0,y:o,w:t-u,h:e-o},l={x:t-u,y:o,w:u,h:e-o}}this.stage=r;let c=this.panelEl.style;l?(c.display="flex",c.left=`${l.x}px`,c.top=`${l.y}px`,c.width=`${l.w}px`,c.height=`${l.h}px`):c.display="none",this.panelEl.classList.toggle("full",a==="full"&&this.portrait);let h=this.toolsEl.style;h.left=`${r.x}px`,h.width=`${r.w}px`,h.top=`${r.y+r.h-i*11.5}px`,h.height=`${i*10}px`}go(t,e){this.view&&this.view.dispose&&this.view.dispose(),this.closeModals(),this.fx.length=0,this.panelEl.replaceChildren(),this.toolsEl.replaceChildren(),this.screen=t;let i=_A[t](this,e);this.view=i,this.view.name=t,i.panel&&this.panelEl.append(i.panel),i.tools&&this.toolsEl.append(i.tools),this._ov&&this._ov.remove(),this._ov=i.overlay||null,this._ov&&this.layer.append(this._ov),this.toolsEl.style.display=i.tools?"flex":"none",this._applyLayout(),this.sound.setMode(i.music||"menu"),this.backBtn.style.display=t==="menu"?"none":"flex",this.refreshBar(),this.commit()}back(){this.sound.play("back"),this.view&&this.view.back?this.view.back():this.go("menu")}_buildBar(){this.backBtn=S("button",{class:"fq-round","aria-label":Ue("back"),onclick:()=>this.back()},this.lang==="en"?"\u2190":"\u2192"),this.pCoins=S("span",{},"0"),this.pDia=S("span",{},"0"),this.pStars=S("span",{},"0"),this.cPill=S("div",{class:"fq-pill"},"\u{1FA99}",this.pCoins),this.dPill=S("div",{class:"fq-pill"},bA(MA),this.pDia),this.sPill=S("div",{class:"fq-pill"},"\u2B50",this.pStars),this.muteBtn=S("button",{class:"fq-round","aria-label":Ue("sound"),onclick:()=>{this.sound.unlock(),this.setMuted(!this.sound.muted)}},"\u{1F50A}"),this.bar=S("div",{class:"fq-topbar"},this.backBtn,S("div",{class:"sp"}),this.cPill,this.dPill,this.sPill,this.muteBtn),this.layer.append(this.bar),this.layer.append(S("button",{class:"fq-soundpill",onclick:()=>this.sound.unlock()},Ue("tapSound"))),this.soundPill=this.layer.lastChild}refreshBar(){let t=this.save,e=(i,s,a)=>{let o=this.num(a);i.textContent!==o&&(i.textContent=o,s.classList.remove("pop"),s.offsetWidth,s.classList.add("pop"))};e(this.pCoins,this.cPill,t.coins),e(this.pDia,this.dPill,t.dia),e(this.pStars,this.sPill,t.stars),this.muteBtn.textContent=this.sound.muted?"\u{1F507}":"\u{1F50A}"}setLang(t){this.lang=t,this.save.lang=t,us.setLang(t),this.root.setAttribute("dir",t==="en"?"ltr":"rtl"),this.bar.remove(),this.soundPill.remove(),this._buildBar(),this.go(this.screen)}setMuted(t){this.sound.muted=t,this.sound.ctx&&this.sound.setMuted(t),this.save.muted=t,this.refreshBar(),this.commit()}commit(){clearTimeout(this._ct),this._ct=setTimeout(()=>this.flush(),350)}flush(){clearTimeout(this._ct),this.save.petsT=Date.now();try{this.post({type:"save",save:JSON.parse(JSON.stringify(this.save))})}catch{}}event(t,e=1){cn(this.save,t,e),this.afterEvent(),this.commit()}afterEvent(){let t=cs(this.save)+hs(this.save);t>this._ready&&(this.toast(Ue("missionReady")),this.sound.play("ok")),this._ready=t}reward(t,e,i){kn(this.save,t);let s=[t.coins?`+${this.num(t.coins)} \u{1FA99}`:"",t.dia?`+${this.num(t.dia)} \u25C6`:"",t.stars?`+${this.num(t.stars)} \u2B50`:""].filter(Boolean);s.length&&this.floatText(e!=null?e:this.stage.x+this.stage.w/2,i!=null?i:this.stage.y+this.stage.h*.4,s.join("  "),"#ffd23a"),this.sound.play(t.dia||t.stars?"reward":"coin"),this.refreshBar(),this.afterEvent(),this.commit()}buyDialog(t,e,i={}){let s=Le(t,e);s&&this.confirm({img:i.img,icon:i.icon,title:i.title,text:Ue("buyAsk"),price:this.priceStr(s),yes:`${Ue("buy")}`,onYes:()=>{let a=ic(this.save,t,e);a.ok?(this.sound.play("buy"),this.toast(Ue("bought")),this.burst(this.cw/2,this.ch*.4,["\u2728","\u{1F496}","\u2B50"],10),this.refreshBar(),this.afterEvent(),this.commit(),i.after&&i.after()):(this.sound.play("error"),this.toast(a.reason==="poor"?Ue("poor"):Ue("oops")))}})}toast(t){let e=S("div",{class:"fq-toast"},t);this.layer.append(e),setTimeout(()=>e.remove(),2500)}modal(t,e={}){let i=S("div",{class:"fq-dim fq-modal"},t);return e.dismiss!==!1&&i.addEventListener("pointerdown",s=>{s.target===i&&i.remove()}),this.layer.append(i),i}closeModals(){for(let t of this.layer.querySelectorAll(".fq-modal"))t.remove()}confirm({img:t,icon:e,title:i,text:s,price:a,yes:o,no:r,onYes:l}){let c,h=()=>c.remove();c=this.modal(S("div",{class:"fq-card fq-pop"},t?S("img",{class:"th",src:t,alt:""}):e?S("div",{class:"fq-bigicon"},e):null,S("div",{class:"fq-h2"},i),s?S("div",{class:"fq-small"},s):null,a?S("div",{class:"fq-price"},a):null,S("div",{class:"fq-row"},S("button",{class:"fq-btn alt",onclick:()=>{this.sound.play("back"),h()}},r||Ue("no")),S("button",{class:"fq-btn",onclick:()=>{h(),l()}},o||Ue("yes")))))}burst(t,e,i,s=8,a={}){var o,r;for(let l=0;l<s;l++){let c=Math.random()*6.283,h=(a.speed||120)*(.4+Math.random()*.9);this.fx.push({x:t,y:e,vx:Math.cos(c)*h,vy:Math.sin(c)*h-((o=a.up)!=null?o:80),g:(r=a.g)!=null?r:160,life:0,max:a.life||1.1+Math.random()*.5,txt:i[l%i.length],size:(a.size||.045)*this.ch*(.7+Math.random()*.6)})}}floatText(t,e,i,s="#fff"){this.fx.push({x:t,y:e,vx:0,vy:-this.u*9,g:0,life:0,max:1.5,txt:i,size:this.u*5,color:s,text:!0})}confetti(){let t=["\u{1F389}","\u2728","\u{1F496}","\u2B50","\u{1F38A}","\u{1F451}","\u{1F338}"];for(let e=0;e<4;e++)setTimeout(()=>this.burst(this.cw*(.2+Math.random()*.6),this.ch*.25,t,8,{speed:220,up:220,g:380,life:2}),e*250)}thumb(t){return this.thumbs.item(t)}itemName(t){return`${this.nameOf(ra[t.style])} \xB7 ${this.nameOf(Hl[t.colorName])}`}bg(t){Rc(this.c,this.cw,this.ch,t,this.clock)}dollFit(t,e=228){let i=Math.min(t.h*.93/e,t.w*.47/72);return{s:i,cx:t.x+t.w/2,y0:t.y+t.h*.035+12*i}}paintDoll(t,e,i,s,a,o,r={}){let l=r.angle||0,c=Math.cos(l),h=2/Math.PI*Math.acos(Math.min(1,Math.abs(c)));if(!this._no3d)try{lu(t,e,i,s,a,o,r);return}catch{this._no3d=!0}t.save(),c<0&&(t.translate(e,0),t.scale(-1,1),t.translate(-e,0)),Mi(t,e,i,s,a,o,{...r,turn:h}),t.restore()}floorShadow(t,e,i,s){t.fillStyle="rgba(90,20,80,.18)",t.beginPath(),t.ellipse(e,i,s*46,s*7,0,0,6.3),t.fill()}_bind(){let t=()=>this.sound.unlock();for(let s of["pointerdown","pointerup","touchend","click","keydown"])this.root.addEventListener(s,t,{capture:!0,passive:!0});let e=s=>{let a=this.root.getBoundingClientRect();return[s.clientX-a.left,s.clientY-a.top]};this.cv.addEventListener("pointerdown",s=>{let[a,o]=e(s);this.pointer={x:a,y:o,down:!0};try{this.cv.setPointerCapture(s.pointerId)}catch{}this.view&&this.view.ptr&&this.view.ptr.down&&this.view.ptr.down(a,o,s)}),this.cv.addEventListener("pointermove",s=>{let[a,o]=e(s);this.pointer.x=a,this.pointer.y=o,this.view&&this.view.ptr&&this.view.ptr.move&&this.view.ptr.move(a,o,s)});let i=s=>{let[a,o]=e(s),r=this.pointer.down;this.pointer.down=!1,r&&this.view&&this.view.ptr&&this.view.ptr.up&&this.view.ptr.up(a,o,s)};this.cv.addEventListener("pointerup",i),this.cv.addEventListener("pointercancel",i),this._onKey=s=>{if(s.key==="Escape"&&this.screen!=="menu"){let a=this.layer.querySelector(".fq-modal");a?a.remove():this.back()}},window.addEventListener("keydown",this._onKey),this._onVis=()=>{document.hidden?(this.sound.suspend(),this.flush()):this.sound.resume()},document.addEventListener("visibilitychange",this._onVis),this._pill=setInterval(()=>{this.soundPill.style.display=this.pointer.x!==0&&!this.sound.muted&&!this.sound.on&&!document.hidden?"block":"none"},700)}_loop(){let t=e=>{if(!this.root.isConnected)return;let i=Math.min(.05,(e-this.last)/1e3);this.last=e,this.clock+=i,this._tick(i),this._draw(i),this._raf=requestAnimationFrame(t)};this._raf=requestAnimationFrame(t)}_tick(t){for(let e of Object.keys(this.save.pets))ha(this.save.pets[e],t);for(let e=this.fx.length-1;e>=0;e--){let i=this.fx[e];i.life+=t,i.x+=i.vx*t,i.y+=i.vy*t,i.vy+=i.g*t,i.life>=i.max&&this.fx.splice(e,1)}this.view&&this.view.tick&&this.view.tick(t)}_draw(t){let e=this.c;e.setTransform(this.dpr,0,0,this.dpr,0,0),e.clearRect(0,0,this.cw,this.ch),e.textBaseline="alphabetic",e.textAlign="center",e.globalAlpha=1,this.view&&this.view.draw&&this.view.draw(e,t,this.clock),e.textBaseline="middle",e.textAlign="center";for(let i of this.fx){let s=i.life/i.max;e.globalAlpha=s>.7?1-(s-.7)/.3:1,e.font=i.text?`900 ${i.size}px Tajawal,system-ui`:`${i.size}px Tajawal, system-ui`,i.text&&(e.lineWidth=i.size*.22,e.strokeStyle="#7a1a60",e.strokeText(i.txt,i.x,i.y),e.fillStyle=i.color),e.fillText(i.txt,i.x,i.y)}e.globalAlpha=1}pause(){this.sound.suspend(),this.flush()}dispose(){cancelAnimationFrame(this._raf),clearInterval(this._pill),this.flush(),this.view&&this.view.dispose&&this.view.dispose(),this.sound.dispose(),this.ro&&this.ro.disconnect(),document.removeEventListener("visibilitychange",this._onVis),window.removeEventListener("keydown",this._onKey),this.root.remove()}},Vl={start(n,t,e){let i=new na(n,t||{},e);return Vl.last=i,{dispose:()=>i.dispose(),pause:()=>i.pause()}},Game:na};window.FashionQueen=Vl;var Hy=Vl;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
