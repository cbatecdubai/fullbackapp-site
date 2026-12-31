/* Fullback checkout: Paddle.js overlay. The token is Paddle's client-side token, made to be public in web pages. */
(function(){
var TOKEN="live_98987f4ca053ea8018888fad46c";
var PRICES={basic:"pri_01ma7eczqfp95s12h6ggpd5pga",basictrial:"pri_01m9rwjfz8rkk8wz4n4tazpvzf",premiumtrial:"pri_01mag70sca4y4qd5rsmc1skjck",premium:"pri_01m9rwjhea5qg3q2bnj9s078ed",own:"pri_01ma5s3emeb1wdc3acz1n5s7wy",basicyear:"pri_01m9rwjjg07rvd8yctrwzq8mr2",premiumyear:"pri_01m9rwjkgz7ccqs1qhedp2vqjg",fieldbasic:"pri_01ma5s7cr2195h5w0zk6h87y32",fieldpremium:"pri_01ma5s8srxcmhbwp96zhgx8jb7",/* Fullback add-ons, monthly (Daly 31 Dec 2026) */addon_invoicing:"pri_01mb6cm3kxh7s5tn9skqn7ctew",addon_stock:"pri_01mb6cn36527ccpga9jqhjhe4e",addon_team:"pri_01mb6cnvgdwwenxhqpnd4kps6s",addon_pos:"pri_01mb6cpk2j506w1swxrf8yeasy",addon_store:"pri_01mb6cqb4wkt92ycv0b2ymy890",addon_projects:"pri_01mb6cr38bznvjfz6wg4qq6d6m",addon_helpdesk:"pri_01mb6crzvn4jtxh9zt3txa4h44"};
/* monthly or yearly: the switch above the plans changes the price shown and the plan each button opens */
var YEAR=false;[].forEach.call(document.querySelectorAll("[data-period]"),function(r){r.onclick=function(){YEAR=r.dataset.period==="year";
[].forEach.call(document.querySelectorAll("[data-period]"),function(x){x.setAttribute("aria-pressed",x===r)});[].forEach.call(document.querySelectorAll("[data-m]"),function(x){x.innerHTML=YEAR?x.dataset.y:x.dataset.m});arm()}});
/* a buyer sent from his own plan page: ?buy=<plan>&door=<his signed page>. The sale is tied to him and he goes back there. */
var Q=new URLSearchParams(location.search),DOOR=(/^\d{1,9}-[0-9a-f]{20}$/.exec(Q.get("door")||"")||[""])[0];
/* CARD FIRST, 7 DAYS FREE (Daly 22 Dec 2026, ERP task 4596; replaces the 19 Dec test): monthly Basic and Premium start with
   7 free days on a Paddle price that carries the trial, and the first charge is on day 8. Yearly, Own and Field App are charged today.
   A buyer sent from his own plan page gets the free days only when that page says so (free=7): one trial per client.
   FREE_DAYS=0 charges everyone today. It is switched together with the ERP setting tah_app_door.trial_days. */
var FREE_DAYS=7;
var FREE=FREE_DAYS>0&&(!DOOR||Q.get("free")===String(FREE_DAYS));
var USD={basic:54,premium:211};
var FIRST=new Date();FIRST.setDate(FIRST.getDate()+FREE_DAYS);
var DAY=(function(){var l=(document.documentElement.lang||"en").slice(0,2);return FIRST.toLocaleDateString(l==="ar"?"ar-AE":l==="fr"?"fr-FR":"en-GB",{day:"numeric",month:"long"})})();
[].forEach.call(document.querySelectorAll("[data-free]"),function(b){b.dataset.paid=b.textContent});
function arm(){var on=FREE&&!YEAR;[].forEach.call(document.querySelectorAll("[data-trial]"),function(x){x.textContent=x.dataset.trial.replace("{d}",DAY);x.hidden=!on});
[].forEach.call(document.querySelectorAll("[data-free]"),function(b){b.textContent=on?b.dataset.free:b.dataset.paid})}arm();
function trial(p){return FREE&&USD.hasOwnProperty(p)}
function pick(b){var p=b.dataset.plan;return YEAR&&PRICES[p+"year"]?p+"year":p}
var btns=document.querySelectorAll("[data-plan]");(function(){var q=new URLSearchParams(location.search);["gclid","gbraid","wbraid","utm_source","utm_medium","utm_campaign","utm_content","utm_term"].forEach(function(k){var v=q.get(k);if(v)try{sessionStorage.setItem("fb_"+k,v)}catch(e){}})})();
function fallback(p){location.href="mailto:hello@fullbackapp.com?subject="+encodeURIComponent("Fullback "+p+" plan")}
[].forEach.call(btns,function(b){b.onclick=function(){fallback(b.dataset.plan)}});
var s=document.createElement("script");s.src="https://cdn.paddle.com/paddle/v2/paddle.js";s.onload=function(){
  var plan="";var LANG=(document.documentElement.lang||"en").slice(0,2);
  try{Paddle.Initialize({token:TOKEN,checkout:{settings:{displayMode:"overlay",theme:"light",locale:LANG==="ar"||LANG==="fr"?LANG:"en"}},eventCallback:function(ev){
    if(!ev||ev.name!=="checkout.completed")return;var d=ev.data||{},t=d.totals||{};
    var txn=d.transaction_id||"",email=(d.customer&&d.customer.email)||"";
    var next=function(){if(DOOR){location.href="https://talentalliancehub.com/app/paid/"+DOOR;return}location.href="https://fullbackapp.com/welcome.html?plan="+encodeURIComponent(plan.replace("year",""))+"&txn="+encodeURIComponent(txn)+"&lang="+LANG+(trial(plan)?"&trial="+FREE_DAYS:"")};
    /* the sale is counted in Google Ads before the page changes, never lost to the redirect */
    if(window.fbPurchase)window.fbPurchase({value:Number(t.total||0)||(USD[plan]||0),currency:d.currency_code||"USD",txn:txn,email:email,plan:plan},next);else next();
  }})}catch(e){return}
  function open(p){var id=PRICES[trial(p)?p+"trial":p];if(!id)return fallback(p);plan=p;var cd={plan:p.replace("year",""),source:location.hostname+location.pathname};if(USD.hasOwnProperty(p))cd.arm=trial(p)?"trial7":"payday1";if(DOOR)cd.door=DOOR;if(/^[A-Za-z0-9]{32}$/.test(window.FB_PAGE||""))cd.page=window.FB_PAGE;/* his private page (my.html): the sale is tied to him */if(window.fbCheckoutOpen)try{window.fbCheckoutOpen(p)}catch(e){}["gclid","gbraid","wbraid","utm_source","utm_medium","utm_campaign","utm_content","utm_term"].forEach(function(k){var v=Q.get(k)||(function(){try{return sessionStorage.getItem("fb_"+k)||""}catch(e){return ""}})();if(v)cd[k]=v.slice(0,120)});Paddle.Checkout.open({items:[{priceId:id,quantity:1}],customData:cd})}
  [].forEach.call(btns,function(b){b.onclick=function(){open(pick(b))}});
  var want=Q.get("buy")||"";if(PRICES.hasOwnProperty(want)&&want.slice(-5)!=="trial")open(want);
};document.head.appendChild(s);
})();
