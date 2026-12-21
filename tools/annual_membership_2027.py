#!/usr/bin/env python3
"""Jan 1, 2027 switch-over for the 4DPA Annual Membership ($297/year after the first 12 months).
Approved by Odis (and his attorney) Dec 21, 2026. Run from the repo root. Idempotent:
each replacement is skipped if its old text is already gone.
1) Swaps the mentorship checkout links to the 2027 links (tuition + Annual Membership).
2) Replaces 'no end date' marketing copy with 'first year included, then $297/year'.
"""
import sys
LINKS = {
 '698119c83533383294c0cf03': '6b2953ff2904a980b888a4dd',  # RE Group
 '69811a6fc80eafe16897c482': '6b29542b2904a980b888a4de',  # RE One-on-One
 '69811fc36503cad9dc7f896c': '6b2954532904a980b888a4e0',  # Jumpstart
 '6b25e4292904a980b8889b7b': '6b29547aa17ab0498e0580be',  # BM Group
 '6b25e44ca17ab0498e057770': '6b29549f2904a980b888a4e4',  # BM One-on-One
}
COPY = {
 'mentorship/index.html': [
  ('Live classes, real deal support, no end date.', 'Live classes and real deal support, first year included.'),
  ('<p><b>No end date.</b> Once your tuition is paid in full, your access to classes, the library and support continues for as long as you\'re building, subject to our',
   '<p><b>First year included.</b> Your tuition includes 12 months of classes, the library and support. After that, the Annual Membership keeps it all going for $297/year, and you can cancel anytime before it renews. Students who enrolled before January 1, 2027 keep access with no end date. Access is subject to our'),
  (' <b>Enroll by December 31, 2026 to lock in access with no end date.</b> Starting January 1, 2027, tuition includes your first year, then the Annual Membership is $297/year.', ' Tuition includes your first year; after that, the Annual Membership is $297/year.'),
  ('<p class="fee"><b>No monthly fees.</b> No end date: support for as long as you need it.</p>', '<p class="fee"><b>First year included.</b> Then $297/year to keep classes and support going.</p>'),
  ('<p class="fee"><b>No monthly fees.</b> Includes a land trust package', '<p class="fee"><b>First year included,</b> then $297/year. Includes a land trust package'),
  ('<details><summary>What does "no end date" mean?</summary><p>If you enroll by December 31, 2026, once your tuition is paid in full your access and support continue for as long as you\'re building, with no monthly or yearly fees. Starting January 1, 2027, tuition includes your first 12 months; after that, the Annual Membership keeps your classes and support going for $297/year, and you can cancel anytime before it renews. Access is subject to our Terms of Service.</p></details>',
   '<details><summary>What happens after my first year?</summary><p>Your tuition includes your first 12 months. After that, the Annual Membership keeps your live classes, library, app tools and support going for $297/year. It renews automatically, we remind you before each renewal, and you can cancel anytime before it renews. If you cancel, you keep your field manuals and anything already delivered to you. Students who enrolled before January 1, 2027 keep access with no end date.</p></details>'),
 ],
 'business-mentorship/index.html': [
  (' <b>Enroll by December 31, 2026 and the classes and library stay open at no charge after your 12 months.</b> Starting January 1, 2027, the Annual Membership keeps them going after 12 months for $297/year.', ' After your first 12 months, the Annual Membership keeps the classes, library and community going for $297/year.'),
  ('<p class="fee"><b>No monthly fees.</b> 12 months of mentorship, then the classes and library stay open.</p>', '<p class="fee"><b>No monthly fees.</b> 12 months of mentorship included, then $297/year to keep the classes and library.</p>'),
  ('<p class="fee"><b>No monthly fees.</b> 12 months of one-on-one mentorship, then the classes and library stay open.</p>', '<p class="fee"><b>No monthly fees.</b> 12 months of one-on-one mentorship included, then $297/year to keep the classes and library.</p>'),
  ('If you enroll by December 31, 2026, after that you keep access to the weekly live classes, recordings, lesson library, workbooks and The Build Room with no end date, so you can always come back for help. Starting January 1, 2027, the Annual Membership keeps that access going after your first 12 months for $297/year, and you can cancel anytime before it renews.',
   'After that, the Annual Membership keeps your access to the weekly live classes, recordings, lesson library and The Build Room going for $297/year, so you can always come back for help. It renews automatically, we remind you before each renewal, and you can cancel anytime before it renews. Students who enrolled before January 1, 2027 keep free access after their 12 months.'),
 ],
 'index.html': [('Access with no end date</li>', 'First year included, then $297/year</li>')],
 'real-estate-investing/index.html': [
  ('go all in with mentorship that has no end date.', 'go all in with mentorship and real deal support.'),
  ('<div class="promise"><b>No end date</b><span>Your access doesn\'t expire, because your growth doesn\'t.</span></div>', '<div class="promise"><b>First year included</b><span>Then $297/year keeps your classes and support going.</span></div>'),
  ('<div class="promise"><b>Pay once</b><span>No monthly fees to keep getting help.</span></div>', '<div class="promise"><b>One-time tuition</b><span>No monthly fees.</span></div>'),
  ('real-world deal support, with no end date.</p>', 'real-world deal support, with your first year included.</p>'),
 ],
 'guides/thanks/index.html': [('with support that has no end date.', 'with real-world deal support.')],
 'lp/mentorship/index.html': [
  ('Real Estate Investing Mentorship with No End Date', 'Real Estate Investing Mentorship with Real Support'),
  ('Real estate mentorship<br><span class="gold">with no end date.</span>', 'Real estate mentorship<br><span class="gold">that sticks with you.</span>'),
  ('<td>No end date</td>', '<td>First year included, then $297/year</td>'),
  ('<tr><td>Monthly fees to keep your access</td><td>Pay once</td></tr>', '<tr><td>Monthly fees to keep your access</td><td>One-time tuition, no monthly fees</td></tr>'),
  ('Mentorship · No end date', 'Mentorship · Real support'),
  ('<div class="price">$5,999</div><p>No end date. Live classes', '<div class="price">$5,999</div><p>First year included. Live classes'),
 ],
 'about/index.html': [("It's also why the mentorship has no end date. Real estate doesn't stop at the end of a twelve-week program, so the support doesn't either.",
   "It's also why the mentorship isn't a twelve-week program. Real estate doesn't stop after twelve weeks, so the support doesn't either.")],
}
changed=0
import os
for root,_,files in os.walk('.'):
    if root.startswith('./.git') or root.startswith('./preview'): continue
    for fn in files:
        if not fn.endswith('.html'): continue
        p=os.path.join(root,fn); s=open(p).read(); o=s
        for a,b in LINKS.items(): s=s.replace('payment-link/'+a,'payment-link/'+b)
        rel=p[2:]
        for a,b in COPY.get(rel,[]):
            if a in s: s=s.replace(a,b)
            elif b not in s: print('WARN not found in',rel,':',a[:70],file=sys.stderr)
        if s!=o: open(p,'w').write(s); changed+=1; print('updated',rel)
print('files changed:',changed)
