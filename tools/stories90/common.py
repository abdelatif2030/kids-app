# Shared pieces of the story scripts: voices, delivery styles, the master-list link and the short story builder S().
import csv, os

VOICE = {'N': 'Aoede (الراوي)', 'Z': 'Puck (زين)', 'L': 'Leda (ليان)'}
STYLE = {
    '2-4': 'حكّاءة دافئة وبطيئة جدًا، نبرة لعب ولطف، وقفة طويلة بين الجمل، تكرار بهيج، من غير تمثيل مبالغ فيه',
    '4-6': 'حكّاءة دافئة وبطيئة، وقفة خفيفة بين الجمل، تمثيل خفيف للشخصيات بدون صراخ',
    '6-8': 'حكّاءة دافئة، إيقاع هادئ متوسط، وقفة خفيفة بين الجمل',
}
STYLE_SONG = 'إيقاعي هادئ بقافية وتكرار، بدون لحن ولا موسيقى، تنغيم لطيف مناسب للصغار'
HERE = os.path.dirname(os.path.abspath(__file__))


def link_master(stories):
    by = {r['title']: r['id'] for r in csv.DictReader(open(os.path.join(HERE, '..', '..', 'docs', 'STORIES_90_MASTER.csv'), encoding='utf-8-sig'))}
    for s in stories:
        s['gid'] = by[s['mtitle']]


def S(code, mtitle, band, kind, src, note, art, pages):
    """pages: list of text (narrator) or (who, text) or (who, text, path-tag for the interactive stories)."""
    out = []
    for p in pages:
        tag = ''
        if isinstance(p, str): who, text = 'N', p
        elif len(p) == 3: who, text, tag = p
        else: who, text = p
        out.append((who, text, ('مسار: ' + tag) if tag else ''))
    return dict(code=code, mtitle=mtitle, band=band, kind=kind, src=src, note=note, art=art, pages=out)
