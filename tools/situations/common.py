# shared helpers for the situations generator
LANGS = ['en', 'de', 'fr', 'it']
def S(i, en, de, fr, it, item=None): return dict(id=i, voice='shop', t=dict(en=en, de=de, fr=fr, it=it), item=item)
def K(i, en, de, fr, it, item=None): return dict(id=i, voice='kid', t=dict(en=en, de=de, fr=fr, it=it), item=item)
# phrases that already exist in the market situation (same text, same voice, so the same recorded clip is reused)
COMMON = {
 'thank_you': K('thank_you', 'Thank you!', 'Danke!', 'Merci !', 'Grazie!'),
 'thanks': K('thanks', 'Thanks a lot!', 'Vielen Dank!', 'Merci beaucoup !', 'Grazie mille!'),
 'welcome': S('welcome', 'You are welcome.', 'Gern geschehen.', 'De rien.', 'Prego.'),
 'no_problem': S('no_problem', 'No problem!', 'Kein Problem!', 'Pas de problème !', 'Nessun problema!'),
 'here_you_are': S('here_you_are', 'Here you are.', 'Bitte schön.', 'Voilà.', 'Ecco a te.'),
 'here_it_is': S('here_it_is', 'Here it is.', 'Hier ist es.', 'Tiens, voilà.', 'Ecco qui.'),
 'goodbye': S('goodbye', 'Goodbye!', 'Auf Wiedersehen!', 'Au revoir !', 'Arrivederci!'),
 'bye': S('bye', 'See you soon!', 'Bis bald!', 'À bientôt !', 'A presto!'),
 'hello': S('hello', 'Hello!', 'Hallo!', 'Bonjour !', 'Salve!'),
 'hello_kid': K('hello_kid', 'Hi!', 'Guten Tag!', 'Salut !', 'Ciao!'),
 'good_morning': S('good_morning', 'Good morning!', 'Guten Morgen!', 'Bonne matinée !', 'Buongiorno!'),
 'nice_to_meet': S('nice_to_meet', 'Nice to meet you!', 'Freut mich!', 'Enchanté !', 'Piacere!'),
}
def C(*ids): return [COMMON[i] for i in ids]
