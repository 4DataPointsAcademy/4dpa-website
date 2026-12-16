(function(){
var HERO="https://4datapoints.com/assets/atlanta/checkout-banner.jpg";
var css="<link href=\"https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&display=swap\" rel=\"stylesheet\">"+
"<style>.atlc *{box-sizing:border-box;margin:0;padding:0}"+
".atlc{font-family:Poppins,system-ui,sans-serif;color:#141414;background:#0E0E0E;padding:28px 18px;border-radius:16px}"+
".atlc img.hero{width:100%;border-radius:12px;display:block;margin-bottom:18px}"+
".atlc .eyebrow{color:#D6AD48;font-weight:700;font-size:12px;letter-spacing:2px;text-transform:uppercase}"+
".atlc h1{color:#fff;font-size:28px;line-height:1.2;font-weight:800;margin:6px 0 4px}"+
".atlc .price{color:#D6AD48;font-size:34px;font-weight:800}"+
".atlc .price s{color:#888;font-size:18px;margin-left:8px}"+
".atlc ul{list-style:none;margin:14px 0 6px}"+
".atlc li{color:#e6e6e6;font-size:15px;padding:5px 0 5px 26px;position:relative}"+
".atlc li:before{content:\"\\2713\";color:#D6AD48;font-weight:800;position:absolute;left:0}"+
".atlc .meta{color:#bdbdbd;font-size:13.5px;margin-top:10px;line-height:1.6}"+
".atlc .promise{margin-top:14px;background:#16130b;border-left:4px solid #D6AD48;padding:12px 14px;border-radius:8px;color:#e8e2cf;font-size:13.5px}"+
".atlc .switch{margin-top:12px;font-size:13.5px;color:#bdbdbd;line-height:1.7}.atlc .switch a{color:#D6AD48;font-weight:700}"+
"</style>";
var META="<div class=\"meta\">Fri–Sun, February 19–21, 2027 · Atlanta<br>Sat 10:00–4:00 (registration 9:00) · Sun 10:00–3:30<br>Renaissance Atlanta Midtown Hotel, 866 West Peachtree St NW</div>";
var DAY="https://go.4datapoints.com/atlanta-preregister", WKND="https://go.4datapoints.com/atlanta-weekend", VIP="https://go.4datapoints.com/atlanta-vip";
function card(eyebrow,title,price,was,items,promise,sw){
 return "<div class=\"atlc\"><img class=\"hero\" src=\""+HERO+"\" alt=\"Midtown Atlanta at night\">"+
 "<div class=\"eyebrow\">"+eyebrow+"</div><h1>"+title+"</h1><div class=\"price\">$"+price+"<s>$"+was+"</s></div>"+
 "<ul><li>"+items.join("</li><li>")+"</li></ul>"+META+
 "<div class=\"promise\"><b style=\"color:#D6AD48\">Our promise:</b> "+promise+"</div>"+
 "<div class=\"switch\">"+sw+"</div></div>";
}
var v={
 day:card("Pre-Registration · Day Pass","Atlanta Real Estate &amp; Entrepreneur Weekend – Day Pass","99","149",
  ["Your choice of day (pick below): Saturday, Day 1: Real Estate, or Sunday, Day 2: Entrepreneurship","Friday night Investor Meet &amp; Greet","Workshop materials for your day"],
  "Tickets are non-refundable. If you can't make it, your $99 becomes a credit toward a future 4DPA event.",
  "Want both days? <a href=\""+WKND+"\">Weekend Pass – $149 →</a><br>Want the full experience? <a href=\""+VIP+"\">VIP – $249 →</a>"),
 weekend:card("Pre-Registration · Weekend Pass","Atlanta Real Estate &amp; Entrepreneur Weekend – Weekend Pass","149","249",
  ["Saturday, Day 1: Real Estate (10:00–4:00)","Sunday, Day 2: Entrepreneurship – the 8 Areas from <i>No Guardrails</i> (10:00–3:30)","Friday night Investor Meet &amp; Greet","Workshop materials for both days"],
  "Tickets are non-refundable. If you can't make it, your $149 becomes a credit toward a future 4DPA event.",
  "Only need one day? <a href=\""+DAY+"\">Day Pass – $99 →</a><br>Want the full experience? <a href=\""+VIP+"\">VIP – $249 →</a>"),
 vip:card("Pre-Registration · VIP","Atlanta Real Estate &amp; Entrepreneur Weekend – VIP","249","399",
  ["Both days, front-row seats, plus the Friday night Investor Meet &amp; Greet","Hard copies of <i>The Real Estate Investor's Field Manual</i> and <i>No Guardrails</i>","Private VIP Networking Reception Saturday night in Odis's Presidential Suite","30-minute group deal review on Google Meet the week after","Multifamily Workshop On Demand + 3 months of Investor Plus","$249 credit toward Mentorship or Empire if you enroll within 30 days"],
  "Tickets are non-refundable. If you can't make it, your payment becomes a credit toward a future 4DPA event.",
  "Just want both days? <a href=\""+WKND+"\">Weekend Pass – $149 →</a><br>Only need one day? <a href=\""+DAY+"\">Day Pass – $99 →</a>")
};
var p=location.pathname, k=/vip/i.test(p)?"vip":(/weekend/i.test(p)?"weekend":"day");
var cur=document.currentScript, host=document.createElement('div');
host.innerHTML=css+v[k];
if(cur&&cur.parentNode){cur.parentNode.insertBefore(host,cur);}else{document.body.prepend(host);}
})();

/* One public number everywhere: swap the office line for 702-710-8030 on the GoHighLevel checkout page */
(function(){
 function swap(root){
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n;
  while((n=w.nextNode())){ if(/833[\s.\-)]*367[\s.\-]*6347/.test(n.nodeValue)) n.nodeValue=n.nodeValue.replace(/\(?833\)?[\s.\-]*367[\s.\-]*6347/g,'702-710-8030'); }
  document.querySelectorAll('a[href^="tel:"],a[href^="sms:"]').forEach(function(a){ if(/8333676347|833-367-6347/.test(a.getAttribute('href'))) a.setAttribute('href',a.getAttribute('href').replace(/\+?1?8333676347|833-367-6347/,'+17027108030')); });
 }
 function run(){ swap(document.body); }
 if(document.readyState!=='loading') run(); else document.addEventListener('DOMContentLoaded',run);
 try{ new MutationObserver(function(){ run(); }).observe(document.documentElement,{childList:true,subtree:true}); }catch(e){}
})();

/* Agreement wording (Odis, Dec 3 2026): no refunds, credit toward a future event. Replaces the older promise stored on the GoHighLevel page. */
(function(){
 var NEW="Tickets are non-refundable. If you can't make it, your payment becomes a credit toward a future 4 Data Points Academy event.";
 function fix(){
  var p=document.querySelectorAll('#dp-tc p');
  for(var i=0;i<p.length;i++){ if(/refunded on request/.test(p[i].textContent)) p[i].innerHTML='<b>Ticket policy:</b> '+NEW; }
 }
 if(document.readyState!=='loading') fix(); else document.addEventListener('DOMContentLoaded',fix);
 try{ new MutationObserver(fix).observe(document.documentElement,{childList:true,subtree:true}); }catch(e){}
})();
