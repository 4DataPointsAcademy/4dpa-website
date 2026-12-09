#!/usr/bin/env python3
"""Build the shared 4DPA header/footer from assets/hq/nav.json and apply it to pages.

  python3 tools/hq_build.py preview   -> writes reviewed copies under /preview/v2/ (noindex)
  python3 tools/hq_build.py live      -> rewrites the live pages in place (only after owner approval)

Pages built on the old template (assets/site.css) get the master-brand reskin (assets/hq/legacy.css),
the shared header and the shared footer. The homepage keeps its own transparent header but its menu
items are regenerated from the same registry, so every page shows the same navigation.
"""
import json, os, re, sys, html
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NAV = json.load(open(os.path.join(ROOT, 'assets/hq/nav.json')))
MODE = sys.argv[1] if len(sys.argv) > 1 else 'preview'
H = lambda it: it.get('preview_href', it['href']) if MODE == 'preview' else it['href']
V = '20261208'
E = lambda s: html.escape(s, quote=True)
CHEV = '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'

# Old-template pages that get the shared shell. Landing pages under /lp/ keep their campaign layout.
LEGACY = ['real-estate-investing', 'multifamily', 'events', 'about', 'contact', 'talk', 'partner', 'partner/student',
          'financing', 'financing/intake', 'financing/lenders', 'empire/assessment', 'empire/checklist',
          '44-places', '44-places/thanks', 'beyond-rental-income', 'beyond-rental-income/thanks',
          'blueprint', 'blueprint/thanks', 'guides/thanks', 'thank-you', 'account-deletion', 'account-deletion/confirm',
          'privacy-policy', 'terms-of-service', 'sms-terms', 'refund-policy']

# Verified content corrections (see the remediation report). Each entry: page -> [(old, new)].
FIXES = {
    'real-estate-investing': [('downtown Atlanta', 'Midtown Atlanta')],
    'events': [('downtown Atlanta', 'Midtown Atlanta')],
}


def menu_items():
    out = []
    for m in NAV['menus']:
        links = ''.join('<a%s href="%s"><b>%s</b><small>%s</small></a>' % (' class="ov"' if it.get('ov') else '', E(H(it)), E(it['label']), E(it['sub'])) for it in m['items'])
        out.append('<li><button class="hn-t" aria-expanded="false" aria-controls="dd-%s">%s %s</button>\n        <div class="hn-dd" id="dd-%s">%s</div></li>' % (m['id'], E(m['label']), CHEV, m['id'], links))
    return '<ul class="hn-menu">\n      ' + '\n      '.join(out) + '\n    </ul>'


def mobile_items(btn_class):
    out = []
    for m in NAV['menus']:
        links = ''.join('<a href="%s">%s</a>' % (E(H(it)), E(it.get('mob', it['label']))) for it in m['items'])
        out.append('<details><summary>%s</summary><div>%s</div></details>' % (E(m['label']), links))
    out.append('<a class="%s" href="%s">%s</a>' % (btn_class, E(NAV['cta']['href']), E(NAV['cta']['label'])))
    return '\n    '.join(out)


def header():
    return ('<!--HQ:HEADER (generated from assets/hq/nav.json, do not edit by hand)-->\n'
            '<header class="hn" id="hn"><div class="wrap">\n'
            '  <a class="logo" href="/" aria-label="4 Data Points Academy home"><img src="/assets/img/logo.png" alt="4 Data Points Academy" width="83" height="54"></a>\n'
            '  <nav aria-label="Main">\n    ' + menu_items() + '\n  </nav>\n'
            '  <div class="hn-r"><a class="hq-btn" href="%s">%s</a><button class="hn-mb" id="hn-mb" aria-expanded="false" aria-controls="hn-mob">Menu</button></div>\n'
            '  <div class="hn-mob" id="hn-mob">\n    %s\n  </div>\n</div></header>\n<!--/HQ:HEADER-->') % (E(NAV['cta']['href']), E(NAV['cta']['label']), mobile_items('hq-btn'))


def footer():
    c = NAV['company']
    cols = ''.join('<div><h4>%s</h4><ul>%s</ul></div>' % (E(col['h']), ''.join('<li><a href="%s">%s</a></li>' % (E(h), E(t)) for t, h in col['links'])) for col in NAV['footer'])
    return ('<!--HQ:FOOTER (generated from assets/hq/nav.json)-->\n<footer class="hf"><div class="wrap">\n  <div class="hf-g">\n'
            '    <div><a href="/" aria-label="4 Data Points Academy home"><img class="hf-logo" src="/assets/img/logo.png" alt="4 Data Points Academy" width="83" height="54" loading="lazy"></a>\n'
            '      <p class="ad">%s</p>\n      <p class="ad">%s<br>%s<br><a href="tel:%s">%s</a> · <a href="mailto:%s">%s</a></p></div>\n    %s\n  </div>\n'
            '  <p class="hf-disc">4 Data Points Academy provides education. Nothing on this site is investment, legal, tax or financial advice. Real estate investing and starting a business involve risk, including loss of money. Student results and examples shown are not typical and are not a promise or guarantee of income or results; your results depend on your effort, experience, market and decisions. Odis D. James III is a licensed real estate broker in California and Georgia; 4DPA programs are educational and do not create a broker-client relationship. Land trust and trustee LLC services are document preparation, not legal advice.<br><br>'
            '© 2026 4 Data Points Academy, Inc. · <a href="/privacy-policy/">Privacy Policy</a> · <a href="/terms-of-service/">Terms of Service</a> · <a href="/sms-terms/">Text Messaging Terms</a> · <a href="/refund-policy/">Refund Policy</a></p>\n'
            '</div></footer>\n<!--/HQ:FOOTER-->') % (E(c['about']), E(c['name']), '<br>'.join(E(a) for a in c['address']), c['tel'], E(c['phone']), E(c['email']), E(c['email']), cols)


def head_links(s):
    s = re.sub(r'\s*<link[^>]+assets/hq/(shell|legacy)\.css[^>]*>', '', s)
    s = re.sub(r'\s*<link rel="preload" href="/assets/mentorship/fonts/manrope\.woff2"[^>]*>', '', s)
    add = '\n<link rel="preload" href="/assets/mentorship/fonts/manrope.woff2" as="font" type="font/woff2" crossorigin>\n<link rel="stylesheet" href="/assets/hq/shell.css?v=%s">' % V
    return add, s


def apply_shell(s, legacy=True):
    add, s = head_links(s)
    if legacy:
        add += '\n<link rel="stylesheet" href="/assets/hq/legacy.css?v=%s">' % V
        s = re.sub(r'<link rel="stylesheet" href="https://fonts\.googleapis\.com/css2\?family=Poppins[^>]*>\n?', '', s)
    s = s.replace('</head>', add + '\n</head>', 1)
    s = re.sub(r'<div class="topbar">.*?</div></div>\s*', '', s, count=1, flags=re.S)
    if '<!--HQ:HEADER' in s:
        s = re.sub(r'<!--HQ:HEADER.*?<!--/HQ:HEADER-->', lambda m: header(), s, flags=re.S)
    else:
        s, n = re.subn(r'<header class="nav">.*?</header>', lambda m: header(), s, count=1, flags=re.S)
        if not n:
            s = re.sub(r'(<body[^>]*>)', lambda m: m.group(1) + '\n' + header(), s, count=1)
    if '<!--HQ:FOOTER' in s:
        s = re.sub(r'<!--HQ:FOOTER.*?<!--/HQ:FOOTER-->', lambda m: footer(), s, flags=re.S)
    else:
        s, n = re.subn(r'<footer[^>]*>.*?</footer>', lambda m: footer(), s, count=1, flags=re.S)
        if not n:
            s = s.replace('</body>', footer() + '\n</body>', 1)
    def _body(m):
        a = m.group(1)
        if 'class=' in a:
            return '<body%s>' % re.sub(r'class="([^"]*)"', lambda c: 'class="%s"' % ' '.join([x for x in c.group(1).split() if x != 'hq-shell'] + ['hq-shell']), a)
        return '<body%s class="hq-shell">' % a
    s = re.sub(r'<body([^>]*)>', _body, s, count=1)
    s = re.sub(r'\s*<script src="/assets/hq/shell\.js[^"]*" defer></script>', '', s)
    s = s.replace('</body>', '<script src="/assets/hq/shell.js?v=%s" defer></script>\n</body>' % V, 1)
    return s


def apply_home(s):
    """Homepage: keep its own transparent header and CTA styling, regenerate the menu items."""
    s = re.sub(r'<ul class="hn-menu">.*?</ul>\s*</nav>', lambda m: menu_items() + '\n  </nav>', s, count=1, flags=re.S)
    i = s.find('<div class="hn-mob" id="hn-mob">'); j = s.find('</div>\n</div></header>', i)
    s = s[:i] + '<div class="hn-mob" id="hn-mob">\n    ' + mobile_items('btn btn-ch') + '\n  ' + s[j:]
    s = re.sub(r'<footer class="hf">.*?</footer>', lambda m: footer().split('\n', 1)[1].rsplit('\n', 1)[0], s, count=1, flags=re.S)
    return s


def preview_rewrite(s, pages):
    """Point links between converted pages at their preview copies and keep previews out of search."""
    for p in sorted(pages, key=len, reverse=True):
        s = re.sub(r'href="/%s/(#[^"]*)?"' % re.escape(p), lambda m: 'href="/preview/v2/%s/%s"' % (p, m.group(1) or ''), s)
    s = s.replace('href="/"', 'href="/preview/v2/"')
    s = re.sub(r'<meta name="robots"[^>]*>\n?', '', s)
    return s.replace('</head>', '<meta name="robots" content="noindex, nofollow">\n</head>', 1)


def fix(page, s):
    for a, b in FIXES.get(page, []):
        s = s.replace(a, b)
    return s


def main(mode):
    built = {}
    for p in LEGACY:
        built[p] = fix(p, apply_shell(open(os.path.join(ROOT, p, 'index.html')).read()))
    built[''] = apply_home(open(os.path.join(ROOT, 'index.html')).read())
    ent = os.path.join(ROOT, 'tools/pages/entrepreneurship.html')
    built['entrepreneurship'] = apply_shell(open(ent).read(), legacy=False)
    if mode == 'preview':
        built['personal-development'] = apply_shell(open(os.path.join(ROOT, 'tools/pages/personal-development.html')).read(), legacy=False)
    for p, s in built.items():
        if mode == 'preview':
            out = os.path.join(ROOT, 'preview/v2', p, 'index.html')
            s = preview_rewrite(s, [k for k in built if k])
        else:
            out = os.path.join(ROOT, p, 'index.html')
        os.makedirs(os.path.dirname(out), exist_ok=True)
        open(out, 'w').write(s)
        print('wrote', os.path.relpath(out, ROOT))


if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else 'preview')
