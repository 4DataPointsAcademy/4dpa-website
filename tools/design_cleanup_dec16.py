"""Dec 16 design cleanup: labels, hero images, cropped photo, free-workshop wording. Run once."""
import re
def ed(f,pairs):
    s=open(f,encoding='utf-8').read()
    for a,b,n in pairs:
        c=s.count(a); assert c==n,(f,a[:60],c)
        s=s.replace(a,b)
    open(f,'w',encoding='utf-8').write(s)
# --- mentorship
f='mentorship/index.html'; s=open(f,encoding='utf-8').read()
for a,b in [("Students get student pricing on in-person workshops and events; VentureU international retreats are separate programs.","Students can attend our in-person workshops free, as long as student spots are available. Free spots are limited. VentureU international retreats are separate programs."),
 ("<li>Group projects, plus student pricing on in-person workshops and events</li>","<li>Group projects</li><li>Free in-person workshops while student spots are available (limited; retreats not included)</li>"),
 ("Group projects &amp; student event pricing","Group projects &amp; free in-person workshops, while student spots are available"),
 ('<span class="kick">The method behind the name</span>',''),('<span class="kick">Meet your mentor</span>',''),('<span class="kick">Mentorship students</span>',''),
 ('<span class="kick">Choose your level of support</span>',''),('<span class="kick">Questions people ask</span>',''),('<span class="kick">From opportunity to ownership</span>',''),
 ('<small>01 · Learn</small>','<small>Learn</small>'),('<small>02 · Execute</small>','<small>Execute</small>'),('<small>03 · Build</small>','<small>Build</small>')]:
    assert s.count(a)==1,a; s=s.replace(a,b)
def cat(m):
    t=m.group(1).replace('&amp;','&').capitalize().replace('&','&amp;'); return '<span class="no">'+t+'</span>'
s,n=re.subn(r'<span class="no">0\d · ([^<]+)</span>',cat,s); assert n==6
open(f,'w',encoding='utf-8').write(s)
# --- empire
f='empire/index.html'; s=open(f,encoding='utf-8').read()
for t in ['The problem <i>/</i> 01','Blueprint. Build. Launch. Scale.','Industries <i>/</i> 03','Who builds Empire <i>/</i> 04','Our systems <i>/</i> 05','After you enroll <i>/</i> 07','Questions <i>/</i> 08','Built for entrepreneurs. By entrepreneurs.']:
    a=f'<span class="tag">{t}</span>'; assert s.count(a)==1,a; s=s.replace(a,'')
for a,b in [('How Empire works <i>/</i> 02','How Empire works'),('Packages <i>/</i> 06','Packages')]:
    assert s.count(a)==1; s=s.replace(a,b)
open(f,'w',encoding='utf-8').write(s)
# --- entrepreneurship
for f in ('entrepreneurship/index.html','tools/pages/entrepreneurship.html'):
    ed(f,[('<img src="/assets/img/team.jpg" alt="Odis D. James III in conversation with business owners" width="1400" height="872" loading="lazy">','<img src="/assets/home/step-plan.jpg" alt="Business owners and investors planning together around a table at a 4 Data Points Academy workshop in Atlanta" width="1000" height="625" loading="lazy">',1)])
# --- real estate: one headline
f='real-estate-investing/index.html'; s=open(f,encoding='utf-8').read()
s=s.replace('<h2 class="re3d-h">Every property has a story. The numbers tell you whether it\'s a deal.</h2>','<h1 class="re3d-h">Every property has a story. The numbers tell you whether it\'s a deal.</h1>')
i=s.index('  <div class="sub-hero img"'); j=s.index('  <div class="dark"><div class="wrap promises">')
s=s[:i]+'''  <section class="band white re-intro"><div class="wrap split">
    <div class="text"><h2>Learn it, then do it, with someone in your corner.</h2>
    <p class="lead">Residential and multifamily investing, creative financing, land and asset protection. Start with a course or go all in with mentorship that has no end date.</p>
    <div class="btn-row"><a class="btn btn-gold" href="/mentorship/">See Mentorship</a><a class="btn btn-line" href="/talk/">Talk to Odis First</a></div></div>
    <div class="ph-r"><img src="/assets/img/s40.jpg" alt="Odis walking a property with a student" width="900" height="506" loading="lazy"></div>
  </div></section>
'''+s[j:]
open(f,'w',encoding='utf-8').write(s)
# --- multifamily and contact heroes
ed('multifamily/index.html',[('<div class="sub-hero lite"><div class="wrap">\n','<div class="sub-hero lite hero-ph"><div class="wrap">\n   <div class="hp-t">\n',1),
 ('Get Instant Access · $59</a></div>\n  </div></div>','Get Instant Access · $59</a></div>\n   </div>\n   <div class="hp-i"><img src="/assets/mentorship/cur-mf.jpg" alt="Apartment buildings at dusk" width="1080" height="608" fetchpriority="high"></div>\n  </div></div>',1)])
ed('contact/index.html',[('<div class="sub-hero lite"><div class="wrap"><span class="eyebrow">Contact</span><h1>Talk to <span class="gold">our team.</span></h1></div></div>','<div class="sub-hero lite hero-ph"><div class="wrap"><div class="hp-t"><h1>Talk to <span class="gold">our team.</span></h1><p class="lead">Questions about mentorship, Empire, events or your account? Send a message, call or text. A real person answers on weekdays.</p></div><div class="hp-i hp-p"><img src="/assets/img/odis-talk.jpg" alt="Odis D. James III" width="800" height="1000" fetchpriority="high"></div></div></div>',1)])
ed('about/index.html',[('<figure class="about-quote"><img src="/assets/img/t-brandon-hines.jpg" alt="Brandon Hines, mentorship student" loading="lazy">','<figure class="about-quote aq-p"><img src="/assets/img/t-brandon-hines.jpg" alt="Brandon Hines, mentorship student" width="270" height="480" loading="lazy">',1)])
open('assets/site.css','a',encoding='utf-8').write('''
/* Dec 16 design cleanup */
.sub-hero.hero-ph .wrap{grid-template-columns:1.1fr .9fr;gap:clamp(28px,5vw,72px);align-items:center}
.hero-ph .hp-t{display:grid;gap:18px;justify-items:start;min-width:0}
.hero-ph .hp-i img{display:block;width:100%;height:auto;border-radius:16px}
.hero-ph .hp-p{justify-self:end;width:min(100%,360px)}
.ph-r img{display:block;width:100%;height:auto;border-radius:16px}
.about-quote.aq-p{grid-template-columns:200px 1fr;gap:28px;align-items:center}
.about-quote.aq-p img{aspect-ratio:3/4;object-position:50% 62%}
@media (max-width:860px){.sub-hero.hero-ph .wrap{grid-template-columns:1fr}.hero-ph .hp-p{justify-self:start;width:min(100%,300px)}}
@media (max-width:480px){.about-quote.aq-p{grid-template-columns:1fr}.about-quote.aq-p img{width:200px}}
''')
open('assets/mentorship/v3.css','a',encoding='utf-8').write('\n/* Dec 16 label cleanup */\n.ct .no{font:600 14px/1.3 var(--hf);letter-spacing:0}\n')
c=open('assets/empire2/empire.css',encoding='utf-8').read()
c=re.sub(r'(font:(?:500|400|600) )(?:9\.5|10|10\.5|11|11\.5)px',r'\g<1>12px',c)
c+='\n/* Dec 16 label cleanup: node codes were decoration */\n.cc-map .nd .k{display:none}\n'
open('assets/empire2/empire.css','w',encoding='utf-8').write(c)
