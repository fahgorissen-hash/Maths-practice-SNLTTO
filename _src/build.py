#!/usr/bin/env python3
"""Assemble chapter pages from the shared page template and a content file.

  python3 _src/build.py 2ht-chapter-4      build one page
  python3 _src/build.py --nav 2ht          rewrite the chapter menu on every page of a class

A page = shared head/styles + core engine + chapter content (_src/<slug>.js) + shared interface.
The shared parts are taken from TEMPLATE (a page that already uses the newer engine).
The content file is the BODY of a function (NX, P): it defines generators G / XG and ends with
    return { key, SECTIONS, LESSONS: [], G, XG, defaultMode: 'para', GOALS };
P.cls is the class ('2HT', '2VT', ...). A content file may consist of the single line
    //#include 2ht-chapter-6.js
to reuse another class's content; that file can then add extras with  if (P.cls === '2VT') ...
"""
import json, os, re, sys, glob

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEMPLATE = os.path.join(ROOT, '2ht-chapter-2', 'index.html')
LESSONS = 'https://fahgorissen-hash.github.io/Lessons/'
PAGES = json.load(open(os.path.join(ROOT, '_src', 'pages.json'), encoding='utf-8'))


def split_template(html):
    scripts = [m for m in re.finditer(r'<script>.*?</script>', html, re.S)]
    assert len(scripts) == 3, 'template must have 3 inline scripts'
    return html[:scripts[0].start()], scripts[0].group(0), scripts[2].group(0), html[scripts[2].end():]


def nav_html(cls, current_n):
    chapters = sorted(int(re.search(r'chapter-(\d+)$', p).group(1)) for p in PAGES if PAGES[p]['cls'] == cls)
    c = {'2VT': '2VTb'}.get(cls.upper(), cls)   # class code on the Lessons site
    a = ['<a class="nb" href="%s#%s">Lessons</a><a class="nb" href="%sstudyguides/%s.html">Study guides</a>' % (LESSONS, c, LESSONS, c),
         '<a class="nb" href="../">Practice</a><a class="nb kw" href="../knowledge-web/">★ Knowledge web</a>',
         '<a class="nb" href="../entry-check/#%s-chapter-%d">✓ Entry check</a>' % (cls.lower(), current_n),
         '<a class="nb" href="../words/#%s-%d">Words</a>' % (cls.lower(), current_n)]
    for n in chapters:
        if n == current_n:
            a.append('<a class="nb cur" href="../%s-chapter-%d/" aria-current="page">Chapter %d</a>' % (cls.lower(), n, n))
        else:
            a.append('<a class="nb" href="../%s-chapter-%d/">Chapter %d</a>' % (cls.lower(), n, n))
    return '<div class="topnav" role="navigation" aria-label="Site navigation">' + ''.join(a) + '</div>'


def set_nav(html, cls, n):
    return re.sub(r'<div class="topnav".*?</div>', lambda m: nav_html(cls, n), html, count=1, flags=re.S)


def book_refs(slug):
    """generator name -> matching book exercises (from _src/bookrefs.json); 2VT pages also get the 2HT entries (same book)."""
    path = os.path.join(ROOT, '_src', 'bookrefs.json')
    if not os.path.exists(path):
        return {}
    allr = json.load(open(path, encoding='utf-8'))
    r = {}
    if slug.startswith('2vt-'):
        r.update(allr.get(slug.replace('2vt-', '2ht-'), {}))
    r.update(allr.get(slug, {}))
    return {k: v for k, v in r.items() if v}


def book_js(slug):
    r = book_refs(slug)
    return ('window.__BOOK = %s;\n' % json.dumps(r, ensure_ascii=False, sort_keys=True)) if r else ''


def build(slug):
    meta = PAGES[slug]
    head, s1, s3, tail = split_template(open(TEMPLATE, encoding='utf-8').read())
    n = int(re.search(r'chapter-(\d+)$', slug).group(1))
    content = open(os.path.join(ROOT, '_src', slug + '.js'), encoding='utf-8').read()
    # a line //#include <file>.js pulls in another content file (used by 2VT pages that share the 2HT content; P.cls tells them apart)
    content = re.sub(r'^//#include (\S+)\s*$', lambda m: open(os.path.join(ROOT, '_src', m.group(1)), encoding='utf-8').read(), content, flags=re.M)
    head = re.sub(r'<title>.*?</title>', '<title>%s Chapter %d %s - practice</title>' % (meta['cls'], n, meta['title']), head, count=1)
    head = re.sub(r'<h1>.*?</h1>', '<h1>%s · Chapter %d · %s</h1>' % (meta['cls'], n, meta['title']), head, count=1)
    head = set_nav(head, meta['cls'], n)
    s2 = ('<script>\n' + book_js(slug) + '/* %s Chapter %d: %s. %s */\n'
          'const __def = (function (NX, P) {\n%s\n})(NX, %s);\n'
          'window.Ch3 = NX.engine(__def); window.Ch3.GOALS = __def.GOALS;\n</script>\n'
          % (meta['cls'], n, meta['title'].lower(), meta.get('note', ''), content, json.dumps({'cls': meta['cls']})))
    out = head + s1 + '\n' + s2 + s3 + tail
    os.makedirs(os.path.join(ROOT, slug), exist_ok=True)
    open(os.path.join(ROOT, slug, 'index.html'), 'w', encoding='utf-8').write(out)
    print('built', slug, len(out) // 1024, 'KB')


def refresh_standalone(slug):
    """pages without a _src content file (chapters 1-2 and the template itself): give them the template's
    current styles + engine + interface, and the book exercise references; their own content script is kept."""
    p = os.path.join(ROOT, slug, 'index.html')
    tpl = open(TEMPLATE, encoding='utf-8').read()
    html = open(p, encoding='utf-8').read()
    scr = list(re.finditer(r'<script>.*?</script>', html, re.S))
    assert len(scr) == 3, slug
    s2 = re.sub(r'^<script>\n?(window\.__BOOK = .*?;\n)?', '', scr[1].group(0), count=1)
    s2 = '<script>\n' + book_js(slug) + s2
    if slug == '2ht-chapter-2':
        out = html[:scr[1].start()] + s2 + html[scr[1].end():]
    else:
        _, s1, s3, tail = split_template(tpl)
        head = html[:scr[0].start()]
        head = re.sub(r'<style>.*?</style>', lambda m: re.search(r'<style>.*?</style>', tpl, re.S).group(0), head, count=1, flags=re.S)
        out = head + s1 + html[scr[0].end():scr[1].start()] + s2 + html[scr[1].end():scr[2].start()] + s3 + tail
    open(p, 'w', encoding='utf-8').write(out)
    print('standalone refreshed', slug, len(out) // 1024, 'KB')


def refresh_nav(cls):
    for slug, meta in PAGES.items():
        if meta['cls'] != cls.upper():
            continue
        p = os.path.join(ROOT, slug, 'index.html')
        if not os.path.exists(p):
            continue
        n = int(re.search(r'chapter-(\d+)$', slug).group(1))
        s = open(p, encoding='utf-8').read()
        t = set_nav(s, meta['cls'], n)
        if t != s:
            open(p, 'w', encoding='utf-8').write(t); print('nav updated', slug)


if __name__ == '__main__':
    if len(sys.argv) >= 3 and sys.argv[1] == '--standalone':
        for sl in sys.argv[2:]:
            refresh_standalone(sl)
    elif len(sys.argv) >= 3 and sys.argv[1] == '--nav':
        refresh_nav(sys.argv[2])
    else:
        for s in sys.argv[1:]:
            build(s)
