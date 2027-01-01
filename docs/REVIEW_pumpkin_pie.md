# Review: «مخبز اليقطين» (pumpkin_pie), 2027-01-01

Before: one bakery, one product, 10 pads. Now: 12 shops, each with its own place, products, guests and one idea.

## Ideas taken from videos (ideas only: no art, names, characters or downloads)
- Puffin Bakehouse (LKjILcPTknc): named themed shops up to a space one, build circles, hired helpers, star progress.
- Idle Bakery Tycoon shorts (tJLhRr77gA4, gzIpXAXP4ys): table service, waiters, speed boosts.
- Circle-closes bakery short (WqACwFF4v1s): filling circles, celebration with coins and medals.
- Snowy Paris bakery (VZK0hZa6YX8): snow, warm windows, street lamps.
- Ice-cream truck and bikes (q89AkG8LSz8): delivery van orders.
- Also watched: Sugar Pop Bakery (K2cs9zMP96A), Purrfect Bakery (w_kEcOCr8OA), an AI-built cozy bakery (nOV9c0G0Fhw).

## The shops (robot play time: a child will usually take longer)
| # | Shop | Makes | New idea | Robot time |
|---|---|---|---|---|
| 1 | مزرعة القرع / Pumpkin Farm | pumpkin pie | chute | ~4 min |
| 2 | حديقة الفراولة / Strawberry Garden | shake (berry + milk) | two ingredients, sprinkler | ~4-6 min |
| 3 | طاحونة القمح / Wheat Windmill | flour, then bread | two steps, conveyor | ~4 min |
| 4 | شاطئ العصير / Juice Beach | juice, iced melon | delivery van, speed lane | ~4-5 min |
| 5 | قرية التلج / Snow Village | cocoa | 1 log + 3 milk = 3 cups | ~4-5 min |
| 6 | كافيه الجنينة / Garden Café | strawberry cake | table service | ~4-5 min |
| 7 | سوق الفوانيس / Lantern Night Market | maamoul | night, mill, van | ~4 min |
| 8 | غابة العسل / Honey Forest | honey bun | water flowers so bees work faster | ~5-6 min |
| 9 | بيتزا المطر / Rainy Day Pizza | pizza | rain, belt to counter, scooter | ~5 min |
| 10 | مصنع الحلوى / Candy Factory | lolly, jelly | speed lanes, belt | ~4-5 min |
| 11 | جزيرة السحاب / Cloud Island | candy floss, rainbow cake | wind warp, balloon | ~4-5 min |
| 12 | مخبز الفضا / Space Bakery | donut, shake | teleporter, rocket, belt | ~6-7 min |

## Other changes
New rules engine and level data, all models and themes, level map with stars and locks, shop door card, goal bar,
order and recipe bubbles, item pictures rendered from the models, glow pass, soft shadows, new sound effects,
confetti. Old one-shop saves still load (a finished old bakery counts as shop 1 done).

## Checks
`npm test`: 21 pass (every shop finished by a robot, each over 3 minutes). In headless Chrome at 390x844 and
844x390: all 12 shops played to the finish screen with no page errors; finger drag moves the chef.

## Not done or not verified
- Not tried on a real phone or tablet; frame rate there is unknown. Sound was not listened to.
- Robot times are not child times; balance with real children is untested.
- Music is the same `music.mp3` in every shop. Voice lines are the old go/pickup/win recordings only.
- `card.webp`, `poster.webp` and `hero.webp` still show the old look.
- Menus, pause and win screens show the shared painted backgrounds, not the 3D shop.
- `docs/PUMPKIN_PIE.md` still describes the old single shop.
