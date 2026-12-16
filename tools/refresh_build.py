#!/usr/bin/env python3
"""Dec 16, 2026 design refresh (claude/website-design-rules.md + audit). Writes noindex copies to /preview/refresh/.
  python3 tools/refresh_build.py          -> previews
  python3 tools/refresh_build.py live     -> rewrites the live pages (only after Odis says publish)"""
import os, re, sys
sys.argv, MODE = [sys.argv[0], 'live'], (sys.argv[1] if len(sys.argv) > 1 else 'preview')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import hq_build as hq
ROOT = hq.ROOT
rd = lambda p: open(os.path.join(ROOT, p), encoding='utf-8').read()

def sub1(s, a, b):
    assert s.count(a) == 1, (a[:70], s.count(a)); return s.replace(a, b)

def between(s, marker, new, tag='section'):
    i = s.index(marker); a = s.rindex('<' + tag, 0, i); b = s.index('</%s>' % tag, i) + len(tag) + 3
    return s[:a] + new + s[b:]

CALLS = 'Free program calls, paid consultations'
HOME_CSS = '''
/* ---------- Refresh, Dec 16 2026 ---------- */
.pwb{padding-bottom:0}
.dv{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:3px;margin-top:clamp(24px,2vw + 12px,44px)}
.dv a{position:relative;display:block;height:clamp(520px,50vw,820px);overflow:hidden;color:#fff;text-decoration:none;background:#17181B}
.dv img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 20%;transition:transform .8s var(--ease)}
.dv a:hover img{transform:scale(1.03)}
.dv a::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(16,17,18,0) 46%,rgba(16,17,18,.62) 68%,rgba(16,17,18,.95) 100%)}
.dv .t{position:absolute;z-index:1;left:0;right:0;bottom:0;padding:clamp(22px,2.6vw,44px)}
.dv h3{font:700 clamp(1.5rem,1rem + 1.35vw,2.3rem)/1.1 var(--hf);letter-spacing:-.03em;max-width:13ch}
.dv p{color:#DCDDDF;font-size:16px;line-height:1.5;margin-top:10px;max-width:34ch}
.dv .l{display:inline-block;margin-top:16px;font:600 15px/1.3 var(--hf);padding-bottom:4px;border-bottom:1px solid rgba(255,255,255,.55)}
.dv a:hover .l{border-color:#fff}
.dv a:focus-visible{outline-offset:-6px}
.dv-n{color:#96989E;font-size:13px;padding:12px 0 0}
@media (max-width:900px){.dv{grid-template-columns:1fr}.dv a{height:auto;aspect-ratio:1/1.05}.dv img{object-position:50% 12%}.dv p{font-size:15.5px}}
.ex h2{max-width:17ch}
.ex-g{display:grid;gap:clamp(56px,6vw,104px);margin-top:clamp(44px,4vw + 16px,80px)}
.ex-r{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:0 24px;align-items:center}
.ex-r figure{margin:0;grid-column:1/8;aspect-ratio:16/10;overflow:hidden;border-radius:4px;background:#101112}
.ex-r figure img{width:100%;height:100%;object-fit:cover;display:block}
.ex-r .t{grid-column:9/13}
.ex-r:nth-child(2) figure{grid-column:6/13;order:2}
.ex-r:nth-child(2) .t{grid-column:1/5;order:1}
.ex-r h3{font:700 clamp(1.7rem,1.1rem + 1.7vw,2.6rem)/1.08 var(--hf);letter-spacing:-.035em}
.ex-r p{margin-top:14px;font-size:18px;line-height:1.6;color:var(--ink2);max-width:34ch}
.ex-r .dm{font-size:13px;margin-top:10px}
.ex-c{margin-top:clamp(44px,4vw + 12px,72px)}
@media (max-width:900px){.ex-r figure,.ex-r .t,.ex-r:nth-child(2) figure,.ex-r:nth-child(2) .t{grid-column:1/-1;order:0}.ex-r .t{margin-top:22px}.ex-r p{font-size:17px}}
.st-g{grid-template-columns:.82fr .82fr 1.18fr 1.18fr}
.sc .im{aspect-ratio:auto;height:290px}
.sc .play{place-items:end start;padding:0 0 12px 12px;background:none}
.sc .play i{width:46px;height:46px}
@media (max-width:1080px){.st-g{grid-template-columns:repeat(2,minmax(0,1fr))}.sc .im{height:340px}}
@media (max-width:560px){.sc .im{height:320px}}
.ev{min-height:0;background:#17181B;border-radius:4px}
.ev img{position:static;height:auto;aspect-ratio:16/10}
.ev::before{display:none}
.pd-s{background:#141416}
.pd-ph{border-color:rgba(198,166,107,.35)}
.pd-ph figcaption{background:linear-gradient(transparent,rgba(16,17,18,.94) 38%);color:#DCDDDF}
@media (max-width:900px){.pd-ph{aspect-ratio:auto;overflow:visible;border:0;border-radius:0}.pd-ph img{aspect-ratio:1/1;height:auto;border-radius:4px;object-position:50% 20%}.pd-ph figcaption{position:static;background:none;padding:16px 0 0;font-size:15px}
.app-b .stores{grid-column:1/-1}}
.dv-n{padding-bottom:26px!important}
.fin-b{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin-top:30px}
.fin .fin-t{max-width:56ch;margin-inline:auto;line-height:1.6}
'''

def home():
    s = rd('index.html')
    s = sub1(s, '/* Preview banner */', HOME_CSS + '\n/* Preview banner */')
    s = s.replace('A free 30-minute call', CALLS)
    # 1. Three divisions
    a = s.index('<nav class="pw" id="paths"'); b = s.index('</nav>', a) + 6
    d = ''
    for slug, href, ev, h, p, l in (
        ('real-estate', '/real-estate-investing/', 'path_real_estate', 'Real Estate Investing', 'Learn to run the numbers, buy the property and build the portfolio.', 'Explore Real Estate'),
        ('entrepreneurship', '/entrepreneurship/', 'path_entrepreneurship', 'Entrepreneurship', 'Plan the business, then get the systems built to run it.', 'Explore Entrepreneurship'),
        ('personal-development', '/personal-development/', 'path_personal_development', 'Personal Development &amp; Leadership', 'Change how you see yourself, and how you lead.', 'Explore Leadership')):
        d += ('<a href="%s" data-ev="%s"><picture><source srcset="/assets/home/divisions/%s.webp" type="image/webp"><img src="/assets/home/divisions/%s.jpg" alt="" width="1100" height="1470" loading="lazy"></picture>'
              '<div class="t"><h3>%s</h3><p>%s</p><span class="l">%s</span></div></a>\n' % (href, ev, slug, slug, h, p, l))
    s = s[:a] + '</div>\n<nav class="dv" id="paths" aria-labelledby="paths-h">\n' + d + '</nav>\n<div class="wrap"><p class="dv-n">Images are illustrative.</p>' + s[b:]
    s = sub1(s, ' There\'s no required order.</p></div>\n</div>\n<nav class="dv"', '</p></div>\n</div>\n<nav class="dv"')
    # 2. Knowing what to do
    s = between(s, 'id="ph-h"', '''<section class="s light ex" aria-labelledby="ph-h">
  <div class="wrap">
    <h2 class="h2" id="ph-h">Knowing what to do is half of it. We help you execute.</h2>
    <div class="ex-g">
      <div class="ex-r rv"><figure><img src="/assets/img/s15.jpg" alt="A 4DPA whiteboard lesson showing price, rehab, after-repair value and income" loading="lazy"></figure><div class="t"><h3>We teach you.</h3><p>Live classes Tuesday to Thursday, plus courses, books and the 4DPA app.</p></div></div>
      <div class="ex-r rv"><figure><img src="/assets/home/step-plan.jpg" alt="Attendees working through an exercise together at a 4DPA workshop in Atlanta" loading="lazy"></figure><div class="t"><h3>We plan it with you.</h3><p>We work through your deals and your business with you, so you know your next move.</p></div></div>
      <div class="ex-r rv"><figure><img src="/assets/home/step-build.jpg" alt="Empire demo: a customer journey connecting the website, CRM, messaging, calendar and payments" loading="lazy"></figure><div class="t"><h3>We help you get it done.</h3><p>Support while you work your deals, and done-for-you systems for your business.</p><p class="dm">Empire demo with sample data.</p></div></div>
    </div>
    <p class="ex-c"><a class="btn btn-ink" href="/mentorship/" data-ev="ex_mentorship">See the mentorship programs</a></p>
  </div>
</section>''')
    # 3. Events: no text over faces
    s = sub1(s, '<img src="/assets/atlanta/atl-3160.jpg" alt="Attendees working at tables during a 4DPA workshop in Atlanta" width="1400" height="1050" loading="lazy">',
             '<img src="/assets/events/v31/4DPA_Events_Website_Desktop_V3_poster.jpg" alt="Odis D. James III with attendees celebrating at a 4DPA workshop in Atlanta" width="1280" height="720" loading="lazy">')
    s = re.sub(r'<div class="chips">(?:<span>[^<]*</span>)+</div>(?=<span class="go">See)', '', s)
    # 4. Stories: full faces, play button off the face
    s = sub1(s, '<img src="/assets/img/t-johnny-jackson.jpg" alt="Johnny Jackson"', '<img src="/assets/img/t-johnny-jackson.jpg" style="object-position:50% 34%" alt="Johnny Jackson"')
    s = sub1(s, '<img src="/assets/img/t-brandon-hines.jpg" alt="Brandon Hines"', '<img src="/assets/img/t-brandon-hines.jpg" style="object-position:50% 52%" alt="Brandon Hines"')
    # 5. Closing: one clear action, matches the call rules
    s = between(s, 'id="fin-h"', '''<section class="s fin light" aria-labelledby="fin-h">
  <div class="wrap">
    <h2 class="h2 rv" id="fin-h" style="margin-inline:auto">Not sure where to start?</h2>
    <p class="fin-t rv">If you're serious about Mentorship, Empire or the VentureU retreat, answer a few questions and the call with Odis is free. Deal reviews and strategy sessions are paid consultations.</p>
    <div class="fin-b rv"><a class="btn btn-ink" href="/talk/" data-ev="fin_talk">Talk to Odis</a></div>
    <p class="fin-t rv">Or call or text <a href="tel:+17027108030">702-710-8030</a>.</p>
  </div>
</section>''')
    # 6. Fewer AI giveaways: section labels, numbers and arrows (hero keeps its own)
    i = s.index('id="paths-h"'); head, t = s[:i], s[i:]
    t = re.sub(r'<span class="(?:eyb|kick)(?: rv)?">[^<]*</span>', '', t)
    t = re.sub(r'\s*<span aria-hidden="true">&rarr;</span>', '', t).replace(' &rarr;</span>', '</span>')
    t = re.sub(r'\s*&rarr;(?=</(?:span|a|i|b|small|em)>)', '', t)
    t = t.replace('STRATEGY · WE PLAN IT WITH YOU', 'Strategy').replace('EXECUTION · WE BUILD IT FOR YOU', 'Execution')
    return head + t

SANS = '"Manrope", system-ui, -apple-system, "Segoe UI", sans-serif'
DS_CSS = '''<style>
/* Refresh, Dec 16 2026: same type and menu as the rest of 4datapoints.com */
html:root{--font-heading:%s;--font-display:%s}
html body.hq-shell{padding-top:0}
html body.hq-shell h1,html body.hq-shell h2,html body.hq-shell h3{letter-spacing:-.025em}
html body.hq-shell h1{font-weight:800}html body.hq-shell h2{font-weight:700}
html body.hq-shell .chapter h2{font-weight:600;letter-spacing:-.01em}
@media (min-width:1000px){html body.hq-shell .copy h1{font-size:clamp(38px,3.7vw,64px);line-height:1.05;letter-spacing:-.04em}}
html body.hq-shell dialog.bio:not([open]){display:none}
html body.hq-shell dialog.bio[open]{display:block;position:fixed;inset:0;margin:auto;grid-template-columns:none;gap:0}
html body.hq-shell .intro .pt{border-left:0;padding-left:0}
</style>''' % (SANS, SANS)

def trim(s, keep_steps=True):
    """Keep the page's first small label (the hero); drop the rest, and drop 01/02/03 where the order means nothing."""
    n = [0]
    def f(m):
        n[0] += 1; return m.group(0) if n[0] == 1 else ''
    s = re.sub(r'<span class="(?:eyebrow|kick)">[^<]*</span>', f, s)
    return re.sub(r'<article class="card"><span class="n">0\d</span>', '<article class="card">', s)

def ds(page, cta):
    s = rd(page + '/index.html')
    s = re.sub(r'<header class="ds-header">.*?</header>', lambda m: hq.header(), s, count=1, flags=re.S)
    s = hq.apply_shell(s, legacy=False)
    s = s.replace('A free 30-minute call', CALLS)
    s = sub1(s, '<div class="hn-r"><a class="hq-btn" href="/talk/">Talk to Odis</a>', '<div class="hn-r"><a class="hq-btn" href="%s">%s</a>' % cta)
    s = re.sub(r"(var b=document\.getElementById\('burger'\),n=document\.getElementById\('dsnav'\);)", r'\1if(!b||!n)return;', s)
    s = s.replace('family=Cinzel:wght@500;600;700&', '')
    return trim(s).replace('</head>', DS_CSS + '\n</head>', 1)

def talk():
    s = hq.apply_shell(rd('talk/index.html')).replace('A free 30-minute call', CALLS)
    s = re.sub(r'<link rel="stylesheet" href="https://fonts\.googleapis\.com/css2\?family=Cinzel[^>]*>\n?', '', s)
    return re.sub(r'Cinzel, Georgia, serif', 'Manrope, system-ui, sans-serif', s)

def events():
    s, v = rd('events/index.html').replace('A free 30-minute call', CALLS), rd('preview/events-v31/index.html')
    hero = v[v.index('<div class="evhero"'):v.index('</script>', v.index('<div class="evhero"')) + 9]
    css = '\n'.join(re.findall(r'<style>(?:(?!</style>).)*evhero(?:(?!</style>).)*</style>', v[:v.index('<main')], flags=re.S))
    assert css
    css += '''<style>/* headline sits above the film, never over a face */
@media (prefers-reduced-motion:no-preference){.evhero{min-height:0;background-image:none!important;display:flex;flex-direction:column}.evhero::before{display:none}.evhero .wrap{order:-1;padding-top:clamp(32px,5vw,64px);padding-bottom:clamp(20px,2.6vw,36px);width:100%}.evhero video{position:static;height:auto;aspect-ratio:16/9;max-height:86vh}
@media (max-width:760px),(max-aspect-ratio:4/5){.evhero video{aspect-ratio:9/16;max-height:none}}}
.thumb::after{left:34px!important;top:auto!important;bottom:10px!important;right:auto!important}
</style>'''
    s = re.sub(r'<div class="sub-hero lite">.*?</div></div>', lambda m: hero, s, count=1, flags=re.S)
    return trim(s).replace('</head>', css + '\n</head>', 1)

def pdev():
    s = trim(hq.apply_shell(rd('tools/pages/personal-development.html'), legacy=False).replace('A free 30-minute call', CALLS))
    s = re.sub(r'\s*<span class="ar"[^>]*>(?:→|&rarr;)</span>', '', s)
    # she stands clear of the headline, and on phones the text starts below her face
    s = sub1(s, '.ph-hero img.bg{', '.ph-hero img.bg{transform:scaleX(-1);')
    return s.replace('</head>', '<style>@media (max-width:640px){.ph-hero .kick{display:none}.ph-hero .wrap{padding-top:240px}.ph-hero img.bg{height:78%;object-position:24% 0}.ph-hero::after{background:linear-gradient(180deg,rgba(16,17,18,.1) 0%,rgba(16,17,18,.2) 20%,rgba(16,17,18,.9) 46%,#101112 78%)}}</style>\n</head>', 1)

ATL_CSS = '''<style>
/* Refresh, Dec 16 2026: website design rules */
.vid .pl{left:14px;top:auto;bottom:14px;width:46px;height:46px;margin:0}
.vid .pl:after{border-width:8px 0 8px 13px;margin-left:4px}
@media (min-width:701px){.hero::after{background:linear-gradient(90deg,rgba(16,17,18,.9) 0%,rgba(16,17,18,.66) 42%,rgba(16,17,18,.1) 74%),linear-gradient(180deg,rgba(16,17,18,.4) 0%,rgba(16,17,18,0) 30%,var(--ob) 100%)}}
@media (max-width:700px){.hero::after{background:linear-gradient(180deg,rgba(16,17,18,.5) 0%,rgba(16,17,18,.3) 16%,rgba(16,17,18,.86) 34%,rgba(16,17,18,.93) 80%,var(--ob) 100%)}}
</style>'''
def atlanta():
    s = rd('preview/atlanta/index.html')
    s = re.sub(r'<meta name="robots"[^>]*>\n?', '', s)
    s = re.sub(r'\s*<span class="kick">[^<]*</span>', '', s)
    s = re.sub(r'(<article class="rv">)<span>0\d</span>', r'\1', s)
    s = s.replace('Reserve Your Seat — From $99', 'Reserve Your Seat from $99').replace('Reserve — From $99', 'Reserve from $99')
    s = sub1(s, 'Real attendees, real deals on the table, and a room full of people building something.', 'A room full of people working through deals and building something.')
    return s.replace('</head>', ATL_CSS + '\n</head>', 1)

PAGES = {'': home, 'ascendu': lambda: ds('ascendu', ('#programs', 'See Programs')), 'land-trust': lambda: ds('land-trust', LT),
         'ventureu': lambda: ds('ventureu', VU), 'talk': talk, 'events': events, 'personal-development': pdev, 'atlanta': atlanta}
def cta(page):
    h = rd(page + '/index.html'); h = h[h.index('id="dsnav"'):]; h = h[:h.index('</nav>')]
    m = re.findall(r'<a class="btn[^"]*"[^>]*?href="([^"]+)"[^>]*>(.*?)</a>', h, flags=re.S)[-1]
    return m[0], re.sub(r'<[^>]+>', '', m[1]).strip()
LT, VU = cta('land-trust'), cta('ventureu')

if __name__ == '__main__':
    for p, f in PAGES.items():
        s = f()
        if MODE != 'live':
            s = re.sub(r'<meta name="robots"[^>]*>\n?', '', s)
            s = re.sub(r'<script[^>]+src="/assets/track\.js[^"]*"[^>]*></script>', '', s)
            if p:  # page-local media keep working from the preview address
                for f in os.listdir(os.path.join(ROOT, p)) if os.path.isdir(os.path.join(ROOT, p)) else []:
                    if not f.endswith('.html'): s = re.sub(r'''(["'(])%s''' % re.escape(f), lambda m: m.group(1) + '/%s/%s' % (p, f), s)
            for q in PAGES:
                if q: s = re.sub(r'href="/%s/(#[^"]*)?"' % q, lambda m: 'href="/preview/refresh/%s/%s"' % (q, m.group(1) or ''), s)
            s = s.replace('href="/"', 'href="/preview/refresh/"').replace('</head>', '<meta name="robots" content="noindex, nofollow">\n</head>', 1)
        out = os.path.join(ROOT, p if MODE == 'live' else os.path.join('preview/refresh', p), 'index.html')
        os.makedirs(os.path.dirname(out), exist_ok=True); open(out, 'w', encoding='utf-8').write(s); print('wrote', os.path.relpath(out, ROOT))
