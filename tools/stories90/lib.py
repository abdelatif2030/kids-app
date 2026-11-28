# Shared helpers for the batch files A2..A9 (short story builder).
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from batch_a1 import link_master, VOICE, STYLE, STYLE_SONG


def S(code, mtitle, band, kind, src, note, art, pages):
    """pages: list of text (narrator) or (who, text). art: one line for the illustrator. Returns the story dict."""
    out = []
    for p in pages:
        tag = ''
        if isinstance(p, str): who, text = 'N', p
        elif len(p) == 3: who, text, tag = p  # the third item is the path tag of an interactive story («مشترك» / «اختيار» / «مسار أ» / «مسار ب»)
        else: who, text = p
        out.append((who, text, ('مسار: ' + tag) if tag else ''))
    return dict(code=code, mtitle=mtitle, band=band, kind=kind, src=src, note=note, art=art, pages=out)
