# خطة تطوير كل الألعاب — 2026-12-18

كل لعبة تتراجع على 6 محاور، بالترتيب:
1. **السرعة:** وقت التحميل، حجم game.js والصور والنماذج، عدد الطلبات، أول لعب بدون تهنيج.
2. **الأخطاء:** console نضيف، لا طلبات فاشلة، لا شاشة فاضية، الصوت يشتغل بعد أول لمسة.
3. **الواجهة:** زرار رجوع واضح، حجم لمس كبير، تخطيط الشاشة العرضي (844×390 و1024×768).
4. **العمق:** مستويات/عناصر/مكافآت جديدة من الكود نفسه (من غير نجوم تراكمية خارج قواعد المشروع).
5. **سهولة الأعمار:** عمر 3 وضع سهل، لا خسارة قاسية، لا دم.
6. **الاختبار:** `npm test` لكل لعبة يعدي + إعادة بناء `assets/games/<game>/game.js`.

## المجموعات (agent لكل مجموعة، ملفات منفصلة)
- A سباقات: air_race carnival_race coastal_drive course_race dune_titans fizz_runner highway_race moto_race rain_circuit splash_race summit_rush sky_ace
- B أكشن: lane_shooter barrel_knights zombie_rooftop samurai temple_army viking_sling hamster_warrior card_battle gummy_squad ice_dragon sky_jumper sky_capy
- C ألغاز: ball_scoop chomp_maze frost_coil gem_quarry gum_ball hop_world hungry_frog marble_dozer pin_puzzle tomb_puzzle trick_or_treat sweet_tray rhythm
- D إدارة ومزارع: creator_tycoon happy_farm honey_farm hot_spring mars_farm pearl_divers pumpkin_pie space_store winter_camp rug_cleaning castaway_raft ice_rink
- E مغامرات: cloud_dash deep_sea dino_grow fox_family golden_tail hero_tower jungle_adventure nutmeg_rush ocean_defense
- F بنات وتعليمي: girls_games fashion_queen learn_games

## قواعد
لا حذف، لا نشر، لا commit (المدير ينشر). لا تعديل لـ three_shared/cozy_kit إلا بإبلاغ. كل لعبة تتسجل في `docs/GAMES_DEV_LOG_<group>.md`.
