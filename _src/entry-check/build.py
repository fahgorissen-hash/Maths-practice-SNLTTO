#!/usr/bin/env python3
"""Builds entry-check/ (one check per chapter on what the chapter builds on).   python3 _src/entry-check/build.py

Reads chapters.txt (which skills per chapter) and the knowledge web in knowledge-web/ (skills, connections, questions).
Writes entry-check/data.js and entry-check/ui.js. The page itself (entry-check/index.html, check.js, results.js) is edited by hand.
Run it again after the knowledge web or the shared page template has changed. See README.md here."""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE)); OUT = os.path.join(ROOT, 'entry-check')
read = lambda *p: open(os.path.join(ROOT, *p), encoding='utf-8').read()
K = json.loads(read('knowledge-web', 'skills.js').strip()[len('window.KWS='):].rstrip(';'))
PAGES = json.loads(read('_src', 'pages.json'))
ROUTE = {'1HVT': ['1HVT'], '2HT': ['1HVT', '2HT'], '2VT': ['1HVT', '2VT'], '3HT': ['1HVT', '2HT', '3HT'], '3VT': ['1HVT', '2VT', '3VT']}
split = lambda slug: (slug.split('-')[0].upper(), int(slug[-1]))
year1 = set(json.loads(read('_src', 'entry-check', 'primary.json')))   # primary school skills: year 1 only repeats them


def when(cls, slug):
    """place of a chapter on the route of a class, or None when the class never has it"""
    c, n = split(slug)
    return (ROUTE[cls].index(c), n) if c in ROUTE[cls] else None


def question_set(i, slug):
    """the newest questions on this skill from before the chapter: (class, [[chapter file, [question types]]])"""
    cls, now = split(slug)[0], when(split(slug)[0], slug)
    if i in year1:   # the web's own questions come first: the ones in year 1 are a repeat, often with negative numbers
        own = [p for p in K[i]['p'] if p['c'] == 'own'] or K[i]['p'][:1]
        return own[0]['c'], own[0]['g']
    best = None
    for p in K[i]['p']:
        g = [x for x in p['g'] if x[0] != 'own' and when(cls, x[0]) and when(cls, x[0]) < now]
        if g: best = (p['c'], [max(g, key=lambda x: when(cls, x[0]))])
    if not best:
        own = [p for p in K[i]['p'] if p['c'] == 'own']
        if own: best = ('own', own[0]['g'])
    return best


def before(ids):
    out, todo = set(), list(ids)
    while todo:
        for a, _ in K[todo.pop()]['n']:
            if a not in out: out.add(a); todo.append(a)
    return out


# how deep a skill lies in the web: basics are repaired first
depth = {}
def deep(i):
    if i not in depth: depth[i] = 1 + max([deep(a) for a, _ in K[i]['n']] or [-1])
    return depth[i]


DATA, bad = {}, []
for line in open(os.path.join(HERE, 'chapters.txt'), encoding='utf-8'):
    if not line.strip() or line[0] == '#': continue
    slug, rest = line.strip().split(':', 1)
    here = [i for i in K if any(x[0] == slug for p in K[i]['p'] for x in p['g']) and i not in year1]
    under, items = before(here) | set(here), []
    for i, times, why in re.findall(r'(\w+)(?:\*(\d))?(?:"([^"]*)")?', rest):
        if i not in K: bad.append((slug, i, 'unknown skill')); continue
        qs = question_set(i, slug)
        if not qs: bad.append((slug, i, 'no questions from before this chapter')); continue
        if i not in under and not why: bad.append((slug, i, 'the chapter does not build on it')); continue
        direct = [(K[k]['t'], w.replace('KERN ', 'The book ')) for k in here for a, w in K[k]['n'] if a == i]   # needed for, reason
        leads = [k for k in here if i in before([k])]
        near = [k for k in leads if any(a == i for a, _ in K[k]['n'])] or sorted(leads, key=deep)
        items.append(dict(id=i, n=int(times or 1), c=qs[0], g=qs[1], why=why or (direct[0][1] if direct else ''), to=[] if why else [direct[0][0]] if direct else [K[k]['t'] for k in near[:2]], deep=deep(i)))
    n = sum(x['n'] for x in items)
    if not 9 <= n <= 11 or len({x['id'] for x in items}) != len(items): bad.append((slug, n, 'questions'))
    DATA[slug] = dict(cls=split(slug)[0], n=split(slug)[1], t=PAGES[slug]['title'], q=items)
bad += [(s, '', 'no entry check') for s in PAGES if s not in DATA]
if bad: sys.exit('\n'.join(map(str, bad)))
open(os.path.join(OUT, 'data.js'), 'w', encoding='utf-8').write('/* made by _src/entry-check/build.py */\nwindow.ECD=' + json.dumps(DATA, ensure_ascii=False, separators=(',', ':')) + ';\n')

# ---- the shared screen: its test preparation shows the questions, check.js decides what to ask and what the result means ----
ui = re.findall(r'<script>(.*?)</script>', read('2ht-chapter-2', 'index.html'), re.S)[2]
def swap(a, b):
    global ui
    assert ui.count(a) == 1, 'the shared screen has changed: ' + a
    ui = ui.replace(a, b)
swap('const save=()=>{try{', 'const save=()=>{return;try{')                                              # nothing of this counts as practice
swap('function record(q,w){', 'function record(q,w){return EC.answer(q,w);')
swap("$('#nxt').style.display='';$('#nxt').focus();\n}\nfunction testNext(){", "$('#nxt').style.display='';$('#nxt').focus();EC.after();\n}\nfunction testNext(){")
swap("test.i++;if(test.i<test.qs.length)return testShow();", "test.i++;if(test.i<test.qs.length)return testShow();return EC.finish();")
swap('<span class="badge l1">Test preparation</span><span class="streak">Question \'+(test.i+1)+\' of \'+test.qs.length+\'</span>', "'+EC.label(test.i)+'")
swap("  const f=$('#sub0')||$('#in0');if(f)f.focus();\n}\nfunction testCheck", "  const f=$('#sub0')||$('#in0');if(f)f.focus();EC.shown();\n}\nfunction testCheck")
swap('window.__next=()=>next(false);renderNav();next(true);', 'EC.unknown=()=>testCheck(cur,null);startTest();')
open(os.path.join(OUT, 'ui.js'), 'w', encoding='utf-8').write('/* made by _src/entry-check/build.py from the shared page template */' + ui)
print(len(DATA), 'entry checks,', sum(len(d['q']) for d in DATA.values()), 'skills asked')
