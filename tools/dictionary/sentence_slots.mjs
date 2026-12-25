// Word slots for tools/dictionary/build_sentences.mjs (2026-12-25). One word per line, fields split by «|». Every form is written out by hand
// (no guessing), child-safe words only. Order inside a list = how common the word is for a child: the recording list follows it.

const rows = (text, names) => text.trim().split('\n').map((l) => {
  const cells = l.split('|');
  if (cells.length !== names.length) throw new Error(`slot line has ${cells.length} fields, expected ${names.length}: ${l}`);
  return Object.fromEntries(names.map((n, i) => [n, cells[i].trim()]));
});

// food: «a» = what is asked for, «kind» = liked in general, «the» = the one on the table (de: nominative). pl = the «the» and «kind» forms are plural.
export const FOODS = rows(`
تفاحة|التفاح|التفاحة|an apple|apples|the apple|einen Apfel|Äpfel|der Apfel|une pomme|les pommes|la pomme|una mela|le mele|la mela|一个苹果|苹果|k
موزة|الموز|الموزة|a banana|bananas|the banana|eine Banane|Bananen|die Banane|une banane|les bananes|la banane|una banana|le banane|la banana|一根香蕉|香蕉|k
مكرونة|المكرونة|المكرونة|some pasta|pasta|the pasta|Nudeln|Nudeln|die Nudeln|des pâtes|les pâtes|les pâtes|la pasta|la pasta|la pasta|意大利面|意大利面|d
رز|الرز|الرز|some rice|rice|the rice|Reis|Reis|der Reis|du riz|le riz|le riz|il riso|il riso|il riso|米饭|米饭|m
فراخ|الفراخ|الفراخ|some chicken|chicken|the chicken|Hähnchen|Hähnchen|das Hähnchen|du poulet|le poulet|le poulet|il pollo|il pollo|il pollo|鸡肉|鸡肉|m
عيش|العيش|العيش|some bread|bread|the bread|Brot|Brot|das Brot|du pain|le pain|le pain|il pane|il pane|il pane|面包|面包|m
بيضة|البيض|البيضة|an egg|eggs|the egg|ein Ei|Eier|das Ei|un œuf|les œufs|l'œuf|un uovo|le uova|l'uovo|一个鸡蛋|鸡蛋|k
جبنة|الجبنة|الجبنة|some cheese|cheese|the cheese|Käse|Käse|der Käse|du fromage|le fromage|le fromage|il formaggio|il formaggio|il formaggio|奶酪|奶酪|m
بيتزا|البيتزا|البيتزا|a pizza|pizza|the pizza|eine Pizza|Pizza|die Pizza|une pizza|la pizza|la pizza|la pizza|la pizza|la pizza|披萨|披萨|m
سندوتش|السندوتشات|السندوتش|a sandwich|sandwiches|the sandwich|ein Sandwich|Sandwiches|das Sandwich|un sandwich|les sandwichs|le sandwich|un panino|i panini|il panino|一个三明治|三明治|k
شوربة|الشوربة|الشوربة|some soup|soup|the soup|Suppe|Suppe|die Suppe|de la soupe|la soupe|la soupe|la minestra|la minestra|la minestra|汤|汤|m
بطاطس|البطاطس|البطاطس|some potatoes|potatoes|the potatoes|Kartoffeln|Kartoffeln|die Kartoffeln|des pommes de terre|les pommes de terre|les pommes de terre|le patate|le patate|le patate|土豆|土豆|d
سمك|السمك|السمك|some fish|fish|the fish|Fisch|Fisch|der Fisch|du poisson|le poisson|le poisson|il pesce|il pesce|il pesce|鱼|鱼|m
لحمة|اللحمة|اللحمة|some meat|meat|the meat|Fleisch|Fleisch|das Fleisch|de la viande|la viande|la viande|la carne|la carne|la carne|肉|肉|m
سلطة|السلطة|السلطة|some salad|salad|the salad|Salat|Salat|der Salat|de la salade|la salade|la salade|l'insalata|l'insalata|l'insalata|沙拉|沙拉|m
زبادي|الزبادي|الزبادي|a yoghurt|yoghurt|the yoghurt|einen Joghurt|Joghurt|der Joghurt|un yaourt|le yaourt|le yaourt|uno yogurt|lo yogurt|lo yogurt|酸奶|酸奶|m
عسل|العسل|العسل|some honey|honey|the honey|Honig|Honig|der Honig|du miel|le miel|le miel|il miele|il miele|il miele|蜂蜜|蜂蜜|m
برتقانة|البرتقان|البرتقانة|an orange|oranges|the orange|eine Orange|Orangen|die Orange|une orange|les oranges|l'orange|un'arancia|le arance|l'arancia|一个橙子|橙子|k
فراولة|الفراولة|الفراولة|some strawberries|strawberries|the strawberries|Erdbeeren|Erdbeeren|die Erdbeeren|des fraises|les fraises|les fraises|le fragole|le fragole|le fragole|草莓|草莓|d
مانجا|المانجا|المانجا|a mango|mangoes|the mango|eine Mango|Mangos|die Mango|une mangue|les mangues|la mangue|un mango|i manghi|il mango|一个芒果|芒果|k
بطيخ|البطيخ|البطيخ|some watermelon|watermelon|the watermelon|Wassermelone|Wassermelone|die Wassermelone|de la pastèque|la pastèque|la pastèque|l'anguria|l'anguria|l'anguria|西瓜|西瓜|m
عنب|العنب|العنب|some grapes|grapes|the grapes|Trauben|Trauben|die Trauben|du raisin|le raisin|le raisin|l'uva|l'uva|l'uva|葡萄|葡萄|d
خوخة|الخوخ|الخوخة|a peach|peaches|the peach|einen Pfirsich|Pfirsiche|der Pfirsich|une pêche|les pêches|la pêche|una pesca|le pesche|la pesca|一个桃子|桃子|k
كمترى|الكمترى|الكمترى|a pear|pears|the pear|eine Birne|Birnen|die Birne|une poire|les poires|la poire|una pera|le pere|la pera|一个梨|梨|k
جزرة|الجزر|الجزرة|a carrot|carrots|the carrot|eine Karotte|Karotten|die Karotte|une carotte|les carottes|la carotte|una carota|le carote|la carota|一根胡萝卜|胡萝卜|k
خيارة|الخيار|الخيارة|a cucumber|cucumbers|the cucumber|eine Gurke|Gurken|die Gurke|un concombre|les concombres|le concombre|un cetriolo|i cetrioli|il cetriolo|一根黄瓜|黄瓜|k
طماطم|الطماطم|الطماطم|a tomato|tomatoes|the tomato|eine Tomate|Tomaten|die Tomate|une tomate|les tomates|la tomate|un pomodoro|i pomodori|il pomodoro|一个西红柿|西红柿|k
كيكة|الكيك|الكيكة|some cake|cake|the cake|Kuchen|Kuchen|der Kuchen|du gâteau|le gâteau|le gâteau|la torta|la torta|la torta|蛋糕|蛋糕|m
بسكوت|البسكوت|البسكوت|a biscuit|biscuits|the biscuit|einen Keks|Kekse|der Keks|un biscuit|les biscuits|le biscuit|un biscotto|i biscotti|il biscotto|一块饼干|饼干|k
شوكولاتة|الشوكولاتة|الشوكولاتة|some chocolate|chocolate|the chocolate|Schokolade|Schokolade|die Schokolade|du chocolat|le chocolat|le chocolat|la cioccolata|la cioccolata|la cioccolata|巧克力|巧克力|m
آيس كريم|الآيس كريم|الآيس كريم|an ice cream|ice cream|the ice cream|ein Eis|Eis|das Eis|une glace|la glace|la glace|un gelato|il gelato|il gelato|冰淇淋|冰淇淋|m
فشار|الفشار|الفشار|some popcorn|popcorn|the popcorn|Popcorn|Popcorn|das Popcorn|du pop-corn|le pop-corn|le pop-corn|i popcorn|i popcorn|i popcorn|爆米花|爆米花|d
بلح|البلح|البلح|some dates|dates|the dates|Datteln|Datteln|die Datteln|des dattes|les dattes|les dattes|i datteri|i datteri|i datteri|椰枣|椰枣|d
`, ['a', 'kind', 'the', 'ena', 'enk', 'ent', 'dea', 'dek', 'det', 'fra', 'frk', 'frt', 'ita', 'itk', 'itt', 'zha', 'zhk', 'num']);

export const DRINKS = rows(`
مية|water|Wasser|de l'eau|l'eau|dell'acqua|l'acqua|水
لبن|milk|Milch|du lait|le lait|del latte|il latte|牛奶
عصير|juice|Saft|du jus|le jus|del succo|il succo|果汁
عصير برتقان|orange juice|Orangensaft|du jus d'orange|le jus d'orange|del succo d'arancia|il succo d'arancia|橙汁
عصير مانجا|mango juice|Mangosaft|du jus de mangue|le jus de mangue|del succo di mango|il succo di mango|芒果汁
عصير تفاح|apple juice|Apfelsaft|du jus de pomme|le jus de pomme|del succo di mela|il succo di mela|苹果汁
لبن بالشوكولاتة|chocolate milk|Kakao|du lait au chocolat|le lait au chocolat|del latte al cioccolato|il latte al cioccolato|巧克力牛奶
شاي|tea|Tee|du thé|le thé|del tè|il tè|茶
عصير قصب|sugarcane juice|Zuckerrohrsaft|du jus de canne|le jus de canne|del succo di canna|il succo di canna|甘蔗汁
عصير ليمون|lemonade|Limonade|de la limonade|la limonade|della limonata|la limonata|柠檬水
`, ['ar', 'en', 'de', 'fra', 'frk', 'ita', 'itk', 'zh']);

// things: g = Arabic gender (m/f); d / f / i = German, French and Italian gender; brk = can break.
export const THINGS = rows(`
كورة|الكورة|f|ball|Ball|m|ballon|m|palla|f|球|个|
لعبة|اللعبة|f|toy|Spielzeug|n|jouet|m|giocattolo|m|玩具|个|brk
شنطة|الشنطة|f|bag|Tasche|f|sac|m|borsa|f|包|个|
كتاب|الكتاب|m|book|Buch|n|livre|m|libro|m|书|本|
قلم|القلم|m|pencil|Stift|m|crayon|m|matita|f|铅笔|支|brk
كراسة|الكراسة|f|notebook|Heft|n|cahier|m|quaderno|m|本子|本|
أستيكة|الأستيكة|f|rubber|Radiergummi|m|gomme|f|gomma|f|橡皮|块|
مسطرة|المسطرة|f|ruler|Lineal|n|règle|f|righello|m|尺子|把|brk
مقلمة|المقلمة|f|pencil case|Federmäppchen|n|trousse|f|astuccio|m|笔袋|个|
ألوان|الألوان|p|||m||m||m|||
عروسة|العروسة|f|doll|Puppe|f|poupée|f|bambola|f|娃娃|个|brk
عربية|العربية|f|toy car|Spielzeugauto|n|petite voiture|f|macchinina|f|玩具车|辆|brk
دبدوب|الدبدوب|m|teddy bear|Teddybär|m|nounours|m|orsacchiotto|m|泰迪熊|只|
مكعب|المكعب|m|block|Bauklotz|m|cube|m|cubo|m|积木|块|
بازل|البازل|m|puzzle|Puzzle|n|puzzle|m|puzzle|m|拼图|个|
طيارة ورق|الطيارة الورق|f|kite|Drachen|m|cerf-volant|m|aquilone|m|风筝|只|brk
عجلة|العجلة|f|bike|Fahrrad|n|vélo|m|bicicletta|f|自行车|辆|brk
بالونة|البالونة|f|balloon|Luftballon|m|ballon de baudruche|m|palloncino|m|气球|个|
موبايل|الموبايل|m|phone|Handy|n|téléphone|m|telefono|m|手机|个|brk
تابلت|التابلت|m|tablet|Tablet|n|tablette|f|tablet|m|平板电脑|台|brk
ريموت|الريموت|m|remote control|Fernbedienung|f|télécommande|f|telecomando|m|遥控器|个|brk
مفتاح|المفتاح|m|key|Schlüssel|m|clé|f|chiave|f|钥匙|把|
معلقة|المعلقة|f|spoon|Löffel|m|cuillère|f|cucchiaio|m|勺子|把|
شوكة|الشوكة|f|fork|Gabel|f|fourchette|f|forchetta|f|叉子|把|
طبق|الطبق|m|plate|Teller|m|assiette|f|piatto|m|盘子|个|brk
كوباية|الكوباية|f|cup|Becher|m|verre|m|bicchiere|m|杯子|个|brk
فوطة|الفوطة|f|towel|Handtuch|n|serviette|f|asciugamano|m|毛巾|条|
فرشة سنان|فرشة السنان|f|toothbrush|Zahnbürste|f|brosse à dents|f|spazzolino|m|牙刷|把|
مشط|المشط|m|comb|Kamm|m|peigne|m|pettine|m|梳子|把|brk
بطانية|البطانية|f|blanket|Decke|f|couverture|f|coperta|f|毯子|条|
مخدة|المخدة|f|pillow|Kissen|n|oreiller|m|cuscino|m|枕头|个|
جزمة|الجزمة|f|||m||m||m|||
جاكيت|الجاكيت|m|jacket|Jacke|f|veste|f|giacca|f|外套|件|
تيشيرت|التيشيرت|m|T-shirt|T-Shirt|n|t-shirt|m|maglietta|f|T恤|件|
فستان|الفستان|m|dress|Kleid|n|robe|f|vestito|m|裙子|条|
طاقية|الطاقية|f|hat|Mütze|f|bonnet|m|cappello|m|帽子|顶|
نضارة|النضارة|f|||f||f||m|||
ساعة|الساعة|f|watch|Uhr|f|montre|f|orologio|m|手表|块|brk
كرسي|الكرسي|m|chair|Stuhl|m|chaise|f|sedia|f|椅子|把|brk
ترابيزة|الترابيزة|f|table|Tisch|m|table|f|tavolo|m|桌子|张|brk
سرير|السرير|m|bed|Bett|n|lit|m|letto|m|床|张|brk
صورة|الصورة|f|picture|Bild|n|image|f|foto|f|照片|张|
هدية|الهدية|f|present|Geschenk|n|cadeau|m|regalo|m|礼物|个|
سماعة|السماعة|f|headset|Kopfhörer|m|casque|m|cuffia|f|耳机|副|brk
شمسية|الشمسية|f|umbrella|Regenschirm|m|parapluie|m|ombrello|m|雨伞|把|brk
قصة|القصة|f|story book|Geschichtenbuch|n|livre d'histoires|m|libro di fiabe|m|故事书|本|
`, ['ar', 'the', 'g', 'en', 'de', 'd', 'fr', 'f', 'it', 'i', 'zh', 'mw', 'brk']).filter((t) => t.en);

// animals: deo = German object form of weak masculine nouns (den Löwen), else the same as de.
export const ANIMALS = rows(`
قطة|القطة|القطط|f|cat|cats|Katze|f|Katze|Katzen|chat|m|chats|gatto|m|gatti|猫|只
كلب|الكلب|الكلاب|m|dog|dogs|Hund|m|Hund|Hunde|chien|m|chiens|cane|m|cani|狗|只
أسد|الأسد|الأسود|m|lion|lions|Löwe|m|Löwen|Löwen|lion|m|lions|leone|m|leoni|狮子|只
فيل|الفيل|الأفيال|m|elephant|elephants|Elefant|m|Elefanten|Elefanten|éléphant|m|éléphants|elefante|m|elefanti|大象|头
قرد|القرد|القرود|m|monkey|monkeys|Affe|m|Affen|Affen|singe|m|singes|scimmia|f|scimmie|猴子|只
أرنب|الأرنب|الأرانب|m|rabbit|rabbits|Hase|m|Hasen|Hasen|lapin|m|lapins|coniglio|m|conigli|兔子|只
حصان|الحصان|الأحصنة|m|horse|horses|Pferd|n|Pferd|Pferde|cheval|m|chevaux|cavallo|m|cavalli|马|匹
بقرة|البقرة|البقر|f|cow|cows|Kuh|f|Kuh|Kühe|vache|f|vaches|mucca|f|mucche|奶牛|头
خروف|الخروف|الخرفان|m|sheep|sheep|Schaf|n|Schaf|Schafe|mouton|m|moutons|pecora|f|pecore|绵羊|只
معزة|المعزة|المعيز|f|goat|goats|Ziege|f|Ziege|Ziegen|chèvre|f|chèvres|capra|f|capre|山羊|只
حمار|الحمار|الحمير|m|donkey|donkeys|Esel|m|Esel|Esel|âne|m|ânes|asino|m|asini|驴|头
جمل|الجمل|الجمال|m|camel|camels|Kamel|n|Kamel|Kamele|chameau|m|chameaux|cammello|m|cammelli|骆驼|头
فرخة|الفرخة|الفراخ|f|hen|hens|Henne|f|Henne|Hennen|poule|f|poules|gallina|f|galline|母鸡|只
ديك|الديك|الديوك|m|rooster|roosters|Hahn|m|Hahn|Hähne|coq|m|coqs|gallo|m|galli|公鸡|只
بطة|البطة|البط|f|duck|ducks|Ente|f|Ente|Enten|canard|m|canards|anatra|f|anatre|鸭子|只
سمكة|السمكة|السمك|f|fish|fish|Fisch|m|Fisch|Fische|poisson|m|poissons|pesce|m|pesci|鱼|条
عصفورة|العصفورة|العصافير|f|bird|birds|Vogel|m|Vogel|Vögel|oiseau|m|oiseaux|uccellino|m|uccellini|小鸟|只
فراشة|الفراشة|الفراشات|f|butterfly|butterflies|Schmetterling|m|Schmetterling|Schmetterlinge|papillon|m|papillons|farfalla|f|farfalle|蝴蝶|只
نحلة|النحلة|النحل|f|bee|bees|Biene|f|Biene|Bienen|abeille|f|abeilles|ape|f|api|蜜蜂|只
نملة|النملة|النمل|f|ant|ants|Ameise|f|Ameise|Ameisen|fourmi|f|fourmis|formica|f|formiche|蚂蚁|只
سلحفاة|السلحفاة|السلاحف|f|turtle|turtles|Schildkröte|f|Schildkröte|Schildkröten|tortue|f|tortues|tartaruga|f|tartarughe|乌龟|只
ضفدعة|الضفدعة|الضفادع|f|frog|frogs|Frosch|m|Frosch|Frösche|grenouille|f|grenouilles|rana|f|rane|青蛙|只
دب|الدب|الدببة|m|bear|bears|Bär|m|Bären|Bären|ours|m|ours|orso|m|orsi|熊|只
نمر|النمر|النمور|m|tiger|tigers|Tiger|m|Tiger|Tiger|tigre|m|tigres|tigre|f|tigri|老虎|只
زرافة|الزرافة|الزراف|f|giraffe|giraffes|Giraffe|f|Giraffe|Giraffen|girafe|f|girafes|giraffa|f|giraffe|长颈鹿|只
تمساح|التمساح|التماسيح|m|crocodile|crocodiles|Krokodil|n|Krokodil|Krokodile|crocodile|m|crocodiles|coccodrillo|m|coccodrilli|鳄鱼|条
ديناصور|الديناصور|الديناصورات|m|dinosaur|dinosaurs|Dinosaurier|m|Dinosaurier|Dinosaurier|dinosaure|m|dinosaures|dinosauro|m|dinosauri|恐龙|只
دولفين|الدولفين|الدلافين|m|dolphin|dolphins|Delfin|m|Delfin|Delfine|dauphin|m|dauphins|delfino|m|delfini|海豚|只
بطريق|البطريق|البطاريق|m|penguin|penguins|Pinguin|m|Pinguin|Pinguine|pingouin|m|pingouins|pinguino|m|pinguini|企鹅|只
فار|الفار|الفيران|m|mouse|mice|Maus|f|Maus|Mäuse|souris|f|souris|topo|m|topi|老鼠|只
`, ['ar', 'the', 'pl', 'g', 'en', 'enp', 'de', 'd', 'deo', 'dep', 'fr', 'f', 'frp', 'it', 'i', 'itp', 'zh', 'mw']);

// places: to = going there, at = being there (each language's own preposition).
export const PLACES = rows(`
المدرسة|في المدرسة|to school|at school|in die Schule|in der Schule|à l'école|a scuola|学校
الحضانة|في الحضانة|to nursery|at nursery|in den Kindergarten|im Kindergarten|à la maternelle|all'asilo|幼儿园
البيت|في البيت|home|at home|nach Hause|zu Hause|à la maison|a casa|家
النادي|في النادي|to the club|at the club|in den Sportverein|im Sportverein|au club|al circolo|俱乐部
الجنينة|في الجنينة|to the garden|in the garden|in den Garten|im Garten|au jardin|in giardino|花园
الملاهي|في الملاهي|to the funfair|at the funfair|in den Freizeitpark|im Freizeitpark|au parc d'attractions|al luna park|游乐园
جنينة الحيوانات|في جنينة الحيوانات|to the zoo|at the zoo|in den Zoo|im Zoo|au zoo|allo zoo|动物园
البحر|على البحر|to the sea|by the sea|ans Meer|am Meer|à la mer|al mare|海边
السوبر ماركت|في السوبر ماركت|to the supermarket|at the supermarket|in den Supermarkt|im Supermarkt|au supermarché|al supermercato|超市
السوق|في السوق|to the market|at the market|auf den Markt|auf dem Markt|au marché|al mercato|市场
المطبخ|في المطبخ|to the kitchen|in the kitchen|in die Küche|in der Küche|à la cuisine|in cucina|厨房
الحمام|في الحمام|to the bathroom|in the bathroom|ins Bad|im Bad|à la salle de bains|in bagno|浴室
أوضتي|في أوضتي|to my room|in my room|in mein Zimmer|in meinem Zimmer|dans ma chambre|in camera mia|我的房间
المكتبة|في المكتبة|to the library|at the library|in die Bibliothek|in der Bibliothek|à la bibliothèque|in biblioteca|图书馆
الدكتور|عند الدكتور|to the doctor|at the doctor's|zum Arzt|beim Arzt|chez le médecin|dal dottore|医生那里
المستشفى|في المستشفى|to the hospital|at the hospital|ins Krankenhaus|im Krankenhaus|à l'hôpital|all'ospedale|医院
الصيدلية|في الصيدلية|to the chemist's|at the chemist's|in die Apotheke|in der Apotheke|à la pharmacie|in farmacia|药店
المطعم|في المطعم|to the restaurant|at the restaurant|ins Restaurant|im Restaurant|au restaurant|al ristorante|餐厅
السينما|في السينما|to the cinema|at the cinema|ins Kino|im Kino|au cinéma|al cinema|电影院
المسجد|في المسجد|to the mosque|at the mosque|in die Moschee|in der Moschee|à la mosquée|alla moschea|清真寺
الكنيسة|في الكنيسة|to church|at church|in die Kirche|in der Kirche|à l'église|in chiesa|教堂
حمام السباحة|في حمام السباحة|to the swimming pool|at the swimming pool|ins Schwimmbad|im Schwimmbad|à la piscine|in piscina|游泳池
المزرعة|في المزرعة|to the farm|on the farm|auf den Bauernhof|auf dem Bauernhof|à la ferme|in fattoria|农场
المتحف|في المتحف|to the museum|at the museum|ins Museum|im Museum|au musée|al museo|博物馆
المطار|في المطار|to the airport|at the airport|zum Flughafen|am Flughafen|à l'aéroport|all'aeroporto|机场
المحطة|في المحطة|to the station|at the station|zum Bahnhof|am Bahnhof|à la gare|alla stazione|车站
الشغل|في الشغل|to work|at work|zur Arbeit|bei der Arbeit|au travail|al lavoro|公司
`, ['to', 'at', 'ent', 'ena', 'det', 'dea', 'fr', 'it', 'zh']);

// actions: a1 = «I», a2 = «you», an = «we»; de, fr and it are infinitive phrases.
export const ACTIONS = rows(`
ألعب|تلعب|نلعب|play|spielen|jouer|giocare|玩
أنام|تنام|ننام|sleep|schlafen|dormir|dormire|睡觉
آكل|تاكل|ناكل|eat|essen|manger|mangiare|吃东西
أشرب|تشرب|نشرب|have a drink|etwas trinken|boire|bere|喝东西
أرسم|ترسم|نرسم|draw|malen|dessiner|disegnare|画画
ألون|تلون|نلون|colour|ausmalen|colorier|colorare|涂色
أقرا|تقرا|نقرا|read|lesen|lire|leggere|看书
أكتب|تكتب|نكتب|write|schreiben|écrire|scrivere|写字
أغني|تغني|نغني|sing|singen|chanter|cantare|唱歌
أرقص|ترقص|نرقص|dance|tanzen|danser|ballare|跳舞
أجري|تجري|نجري|run|rennen|courir|correre|跑步
أنط|تنط|ننط|jump|springen|sauter|saltare|跳
أعوم|تعوم|نعوم|swim|schwimmen|nager|nuotare|游泳
أتمرجح|تتمرجح|نتمرجح|go on the swing|schaukeln|faire de la balançoire|andare sull'altalena|荡秋千
ألعب كورة|تلعب كورة|نلعب كورة|play football|Fußball spielen|jouer au foot|giocare a calcio|踢足球
ألعب بالكورة|تلعب بالكورة|نلعب بالكورة|play with the ball|mit dem Ball spielen|jouer au ballon|giocare con la palla|玩球
ألعب بالمكعبات|تلعب بالمكعبات|نلعب بالمكعبات|play with blocks|mit Bausteinen spielen|jouer aux cubes|giocare con le costruzioni|玩积木
ألعب استغماية|تلعب استغماية|نلعب استغماية|play hide and seek|Verstecken spielen|jouer à cache-cache|giocare a nascondino|玩捉迷藏
أعمل بازل|تعمل بازل|نعمل بازل|do a puzzle|ein Puzzle machen|faire un puzzle|fare un puzzle|玩拼图
أركب العجلة|تركب العجلة|نركب العجلة|ride the bike|Fahrrad fahren|faire du vélo|andare in bicicletta|骑自行车
أتفرج على الكرتون|تتفرج على الكرتون|نتفرج على الكرتون|watch cartoons|Zeichentrickfilme schauen|regarder des dessins animés|guardare i cartoni|看动画片
أتفرج على التلفزيون|تتفرج على التلفزيون|نتفرج على التلفزيون|watch television|fernsehen|regarder la télé|guardare la televisione|看电视
أسمع قصة|تسمع قصة|نسمع قصة|listen to a story|eine Geschichte hören|écouter une histoire|ascoltare una storia|听故事
أذاكر|تذاكر|نذاكر|study|lernen|étudier|studiare|学习
أعمل الواجب|تعمل الواجب|نعمل الواجب|do the homework|die Hausaufgaben machen|faire les devoirs|fare i compiti|做作业
أغسل إيدي|تغسل إيدك|نغسل إيدينا|wash {p} hands|Hände waschen|se laver les mains|lavarsi le mani|洗手
أطبخ|تطبخ|نطبخ|cook|kochen|cuisiner|cucinare|做饭
أزرع وردة|تزرع وردة|نزرع وردة|plant a flower|eine Blume pflanzen|planter une fleur|piantare un fiore|种花
أصلي|تصلي|نصلي|pray|beten|prier|pregare|祈祷
أستحمى|تستحمى|نستحمى|have a bath|baden|prendre un bain|fare il bagno|洗澡
أساعد ماما|تساعد ماما|نساعد ماما|help Mum|Mama helfen|aider maman|aiutare la mamma|帮妈妈
أمشي|تمشي|نمشي|go for a walk|spazieren gehen|se promener|fare una passeggiata|散步
`, ['a1', 'a2', 'an', 'en', 'de', 'fr', 'it', 'zh']);

// people: dat = German after «mit», acc = German object, dea = adult (can be «at work»), m = verbs agree with he / she in Arabic.
export const PEOPLE = rows(`
ماما|f|Mum|Mama|Mama|Mama|maman|la mamma|妈妈|a
بابا|m|Dad|Papa|Papa|Papa|papa|il papà|爸爸|a
تيتة|f|Grandma|Oma|Oma|Oma|mamie|la nonna|奶奶|
جدو|m|Grandpa|Opa|Opa|Opa|papi|il nonno|爷爷|
أختي|f|my sister|meine Schwester|meiner Schwester|meine Schwester|ma sœur|mia sorella|我的姐妹|
أخويا|m|my brother|mein Bruder|meinem Bruder|meinen Bruder|mon frère|mio fratello|我的兄弟|
صاحبي|m|my friend|mein Freund|meinem Freund|meinen Freund|mon ami|il mio amico|我的朋友|
صاحبتي|f|my friend (girl)|meine Freundin|meiner Freundin|meine Freundin|mon amie|la mia amica|我的女性朋友|
عمو|m|my uncle|mein Onkel|meinem Onkel|meinen Onkel|mon oncle|mio zio|我叔叔|a
خالتو|f|my aunt|meine Tante|meiner Tante|meine Tante|ma tante|mia zia|我阿姨|a
البيبي|m|the baby|das Baby|dem Baby|das Baby|le bébé|il bebè|小宝宝|
`, ['ar', 'g', 'en', 'nom', 'dat', 'acc', 'fr', 'it', 'zh', 'adult']);

export const COLOURS = rows(`
أحمر|حمرا|red|rot|rouge|rouge|rosso|rossa|红色
أزرق|زرقا|blue|blau|bleu|bleue|blu|blu|蓝色
أصفر|صفرا|yellow|gelb|jaune|jaune|giallo|gialla|黄色
أخضر|خضرا|green|grün|vert|verte|verde|verde|绿色
أبيض|بيضا|white|weiß|blanc|blanche|bianco|bianca|白色
أسود|سودا|black|schwarz|noir|noire|nero|nera|黑色
برتقاني|برتقاني|orange|orange|orange|orange|arancione|arancione|橙色
بمبي|بمبي|pink|rosa|rose|rose|rosa|rosa|粉色
بنفسجي|بنفسجي|purple|lila|violet|violette|viola|viola|紫色
بني|بني|brown|braun|marron|marron|marrone|marrone|棕色
`, ['am', 'af', 'en', 'de', 'frm', 'frf', 'itm', 'itf', 'zh']);

// counted things: one, two (Arabic dual), the Arabic plural after 3-10.
export const COUNTED = rows(`
تفاحة|تفاحتين|تفاحات|apples|Äpfel|pommes|mele|个苹果|
موزة|موزتين|موزات|bananas|Bananen|bananes|banane|根香蕉|
كتاب|كتابين|كتب|books|Bücher|livres|libri|本书|
قلم|قلمين|أقلام|pencils|Stifte|crayons|matite|支铅笔|
كورة|كورتين|كور|balls|Bälle|ballons|palle|个球|
عربية|عربيتين|عربيات|toy cars|Spielzeugautos|petites voitures|macchinine|辆玩具车|
بالونة|بالونتين|بالونات|balloons|Luftballons|ballons de baudruche|palloncini|个气球|
عروسة|عروستين|عرايس|dolls|Puppen|poupées|bambole|个娃娃|
قطة|قطتين|قطط|cats|Katzen|chats|gatti|只猫|s
كلب|كلبين|كلاب|dogs|Hunde|chiens|cani|只狗|s
سمكة|سمكتين|سمكات|fish|Fische|poissons|pesci|条鱼|s
أرنب|أرنبين|أرانب|rabbits|Hasen|lapins|conigli|只兔子|s
وردة|وردتين|وردات|flowers|Blumen|fleurs|fiori|朵花|s
نجمة|نجمتين|نجوم|stars|Sterne|étoiles|stelle|颗星星|s
بسكوتة|بسكوتتين|بسكوتات|biscuits|Kekse|biscuits|biscotti|块饼干|
`, ['one', 'two', 'many', 'en', 'de', 'fr', 'it', 'zh', 'saw']);

export const NUMBERS = rows(`
2|two|zwei|deux|due|两
3|three|drei|trois|tre|三
4|four|vier|quatre|quattro|四
5|five|fünf|cinq|cinque|五
6|six|sechs|six|sei|六
7|seven|sieben|sept|sette|七
8|eight|acht|huit|otto|八
9|nine|neun|neuf|nove|九
10|ten|zehn|dix|dieci|十
`, ['n', 'en', 'de', 'fr', 'it', 'zh']);
export const AR_NUMBER = { 3: 'تلات', 4: 'أربع', 5: 'خمس', 6: 'ست', 7: 'سبع', 8: 'تمن', 9: 'تسع', 10: 'عشر' };

// body parts: me / you = Arabic «my» / «your» with the verb, pl = plural in German.
export const BODY = rows(`
بطني بتوجعني|بطنك بتوجعك|tummy|Bauch|m|au ventre|la pancia|肚子
راسي بتوجعني|راسك بتوجعك|head|Kopf|m|à la tête|la testa|头
سناني بتوجعني|سنانك بتوجعك|teeth|Zähne|p|aux dents|i denti|牙
ودني بتوجعني|ودنك بتوجعك|ear|Ohr|n|à l'oreille|l'orecchio|耳朵
رجلي بتوجعني|رجلك بتوجعك|leg|Bein|n|à la jambe|la gamba|腿
إيدي بتوجعني|إيدك بتوجعك|hand|Hand|f|à la main|la mano|手
عيني بتوجعني|عينك بتوجعك|eye|Auge|n|à l'œil|l'occhio|眼睛
زوري بيوجعني|زورك بيوجعك|throat|Hals|m|à la gorge|la gola|嗓子
ضهري بيوجعني|ضهرك بيوجعك|back|Rücken|m|au dos|la schiena|背
صباعي بيوجعني|صباعك بيوجعك|finger|Finger|m|au doigt|il dito|手指
ركبتي بتوجعني|ركبتك بتوجعك|knee|Knie|n|au genou|il ginocchio|膝盖
مناخيري بتوجعني|مناخيرك بتوجعك|nose|Nase|f|au nez|il naso|鼻子
كتفي بيوجعني|كتفك بيوجعك|shoulder|Schulter|f|à l'épaule|la spalla|肩膀
`, ['me', 'you', 'en', 'de', 'd', 'fr', 'it', 'zh']);

export const FEELINGS = rows(`
مبسوط|مبسوطة|happy|glücklich|content|contente|contento|contenta|开心|
زعلان|زعلانة|sad|traurig|triste|triste|triste|triste|难过|n
خايف|خايفة|scared|ängstlich|effrayé|effrayée|spaventato|spaventata|害怕|n
تعبان|تعبانة|tired|müde|fatigué|fatiguée|stanco|stanca|累|
جعان|جعانة|hungry|hungrig|affamé|affamée|affamato|affamata|饿|
عطشان|عطشانة|thirsty|durstig|assoiffé|assoiffée|assetato|assetata|渴|
متضايق|متضايقة|upset|verärgert|contrarié|contrariée|infastidito|infastidita|烦|n
زهقان|زهقانة|bored|gelangweilt|||||无聊|
متحمس|متحمسة|excited|aufgeregt|excité|excitée|emozionato|emozionata|兴奋|
مستغرب|مستغربة|surprised|überrascht|surpris|surprise|sorpreso|sorpresa|惊讶|
مكسوف|مكسوفة|shy|schüchtern|intimidé|intimidée|timido|timida|害羞|n
نعسان|نعسانة|sleepy|schläfrig|somnolent|somnolente|assonnato|assonnata|困|
غضبان|غضبانة|angry|wütend|fâché|fâchée|arrabbiato|arrabbiata|生气|n
مستعد|مستعدة|ready|bereit|prêt|prête|pronto|pronta|准备好了|
مشغول|مشغولة|busy|beschäftigt|occupé|occupée|occupato|occupata|忙|
عيان|عيانة|ill|krank|malade|malade|malato|malata|病了|
`, ['m', 'f', 'en', 'de', 'frm', 'frf', 'itm', 'itf', 'zh', 'neg']);

export const DAYS = rows(`
الأحد|Sunday|Sonntag|dimanche|domenica|星期天
الاتنين|Monday|Montag|lundi|lunedì|星期一
التلات|Tuesday|Dienstag|mardi|martedì|星期二
الأربع|Wednesday|Mittwoch|mercredi|mercoledì|星期三
الخميس|Thursday|Donnerstag|jeudi|giovedì|星期四
الجمعة|Friday|Freitag|vendredi|venerdì|星期五
السبت|Saturday|Samstag|samedi|sabato|星期六
`, ['ar', 'en', 'de', 'fr', 'it', 'zh']);

export const HOURS = rows(`
واحدة|one|ein|une heure|l'una|一
اتنين|two|zwei|deux heures|le due|两
تلاتة|three|drei|trois heures|le tre|三
أربعة|four|vier|quatre heures|le quattro|四
خمسة|five|fünf|cinq heures|le cinque|五
ستة|six|sechs|six heures|le sei|六
سبعة|seven|sieben|sept heures|le sette|七
تمانية|eight|acht|huit heures|le otto|八
تسعة|nine|neun|neuf heures|le nove|九
عشرة|ten|zehn|dix heures|le dieci|十
حداشر|eleven|elf|onze heures|le undici|十一
اتناشر|twelve|zwölf|douze heures|le dodici|十二
`, ['ar', 'en', 'de', 'fr', 'it', 'zh']);
