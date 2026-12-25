/* What real visitors do on this site (22 Dec 2026), so the pages can be improved from facts. No cookie, nothing stored on the
   device, no name or number (only the work email or website a visitor types to book a meeting, meet.js): one random id that lives only while the page is open. A visit is sent only after a real touch,
   scroll or key, so robots and previews do not count. Our own test visits (tah_qa=1) are never sent, except ?visit_test=1,
   which is marked qa. */
(function(){
var URL_="https://talentalliancehub.com/website/form/x_tah_film_ev",q=new URLSearchParams(location.search);
var qa=/(^|; )tah_qa=1/.test(document.cookie)||q.get("tah_qa")==="1",test=qa&&q.get("visit_test")==="1";
var ids=new Uint32Array(2);try{crypto.getRandomValues(ids)}catch(e){ids[0]=Math.random()*4e9;ids[1]=Math.random()*4e9}
var sid=ids[0].toString(36)+ids[1].toString(36),t0=Date.now(),real=false,queue=[],deep="top",left=false;
var off=(qa&&!test)||(navigator.webdriver&&!test)||/bot|crawl|spider|headless|preview|lighthouse/i.test(navigator.userAgent);
var tz="";try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(e){}
var ref="";try{ref=document.referrer?new URL(document.referrer).hostname:""}catch(e){}
var utm=["utm_source","utm_medium","utm_campaign"].map(function(k){return(q.get(k)||"").slice(0,60)}).join("|").replace(/^\|+$/,"");
function post(e){
  var f=new FormData();
  f.append("x_channel",test?"qa":"fullback-site");f.append("x_page",(location.host+location.pathname).slice(0,120));f.append("x_sid",sid);
  f.append("x_kind",e[0]);f.append("x_choice",(e[1]||"").slice(0,80));f.append("x_step",String(e[2]));
  f.append("x_text",tz+"; "+(innerWidth<700?"phone":"computer")+(e[3]?"; "+e[3]:""));f.append("x_lang",document.documentElement.lang||"en");
  if(ref)f.append("x_ref",ref);if(utm)f.append("x_utm",utm);if(q.get("gclid"))f.append("x_click","gclid");
  try{fetch(URL_,{method:"POST",body:f,mode:"no-cors",keepalive:true}).catch(function(){})}catch(x){}
}
function send(kind,choice,text){if(off)return;var e=[kind,choice,Math.round((Date.now()-t0)/1000),text];if(real)post(e);else queue.push(e)}
window.fbVisit={id:sid,send:send};
function wake(e){if(real||!e.isTrusted)return;real=true;var w=queue;queue=[];w.forEach(post)}
["pointerdown","touchstart","wheel","keydown"].forEach(function(n){addEventListener(n,wake,{passive:true,capture:true})});
send("view","");
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-cta],[data-plan],a.btn,summary");if(!a)return;
  send(a.dataset.plan?"plan":a.tagName==="SUMMARY"?"question":"cta",a.dataset.cta||a.dataset.plan||a.textContent.trim())});
function go(){
  if("IntersectionObserver" in window){var seen={},o=new IntersectionObserver(function(es){es.forEach(function(x){var k=x.target.dataset.vs;
    if(x.isIntersecting&&!seen[k]){seen[k]=1;deep=k;if(k==="pricing"||k==="demo")send("saw",k)}})},{threshold:0,rootMargin:"0px 0px -35% 0px"});
    [].forEach.call(document.querySelectorAll("main section, main .film"),function(s,i){s.dataset.vs=s.id||(s.classList.contains("film")?"film":"part"+i);o.observe(s)})}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
document.addEventListener("visibilitychange",function(){if(document.visibilityState==="hidden"&&!left&&real){left=true;send("leave",deep)}});
})();
