/* Fullback checkout: Paddle.js overlay. The token is Paddle's client-side token, made to be public in web pages. */
(function(){
var TOKEN="live_98987f4ca053ea8018888fad46c";
var PRICES={basicday1:"pri_01ma7eczqfp95s12h6ggpd5pga",basic:"pri_01m9rwjfz8rkk8wz4n4tazpvzf",premium:"pri_01m9rwjhea5qg3q2bnj9s078ed",own:"pri_01ma5s3emeb1wdc3acz1n5s7wy",basicyear:"pri_01m9rwjjg07rvd8yctrwzq8mr2",premiumyear:"pri_01m9rwjkgz7ccqs1qhedp2vqjg",fieldbasic:"pri_01ma5s7cr2195h5w0zk6h87y32",fieldpremium:"pri_01ma5s8srxcmhbwp96zhgx8jb7"};
/* monthly or yearly: the switch above the plans changes the price shown and the plan each button opens */
var YEAR=false;[].forEach.call(document.querySelectorAll("[data-period]"),function(r){r.onclick=function(){YEAR=r.dataset.period==="year";
[].forEach.call(document.querySelectorAll("[data-period]"),function(x){x.setAttribute("aria-pressed",x===r)});[].forEach.call(document.querySelectorAll("[data-m]"),function(x){x.innerHTML=YEAR?x.dataset.y:x.dataset.m});arm()}});
/* a buyer sent from his own plan page: ?buy=<plan>&door=<his signed page>. The sale is tied to him and he goes back there. */
var Q=new URLSearchParams(location.search),DOOR=(/^\d{1,9}-[0-9a-f]{20}$/.exec(Q.get("door")||"")||[""])[0];
/* Basic monthly is tested two ways (Daly 19 Dec 2026, ERP task 4596): arm a = 7 days free then the first charge, arm b = charged today.
   One visitor keeps one arm. ?arm=a|b forces it. A buyer sent from his own plan page always pays today. */
/* TRIAL_TEST false = everyone pays today (Daly 19 Dec 14:25 UTC: no free trials for now). true starts the 50/50 test. */
var TRIAL_TEST=false;
var ARM=(function(){if(!TRIAL_TEST)return "b";var f=Q.get("arm"),m=/(?:^|; )fb_arm=([ab])/.exec(document.cookie),v=f==="a"||f==="b"?f:m?m[1]:Math.random()<.5?"a":"b";
try{document.cookie="fb_arm="+v+";path=/;max-age=7776000;samesite=lax"}catch(e){}return DOOR?"b":v})();
function arm(){[].forEach.call(document.querySelectorAll("[data-trial]"),function(x){x.hidden=ARM!=="a"||YEAR})}arm();
function pick(b){var p=b.dataset.plan;return YEAR&&PRICES[p+"year"]?p+"year":p}
var btns=document.querySelectorAll("[data-plan]");(function(){var q=new URLSearchParams(location.search);["gclid","gbraid","wbraid","utm_source","utm_medium","utm_campaign","utm_content","utm_term"].forEach(function(k){var v=q.get(k);if(v)try{sessionStorage.setItem("fb_"+k,v)}catch(e){}})})();
function fallback(p){location.href="mailto:hello@fullbackapp.com?subject="+encodeURIComponent("Fullback "+p+" plan")}
[].forEach.call(btns,function(b){b.onclick=function(){fallback(b.dataset.plan)}});
var s=document.createElement("script");s.src="https://cdn.paddle.com/paddle/v2/paddle.js";s.onload=function(){
  var plan="";var LANG=(document.documentElement.lang||"en").slice(0,2);
  try{Paddle.Initialize({token:TOKEN,checkout:{settings:{displayMode:"overlay",theme:"light",locale:LANG==="ar"||LANG==="fr"?LANG:"en"}},eventCallback:function(ev){
    if(!ev||ev.name!=="checkout.completed")return;var d=ev.data||{},t=d.totals||{};
    var txn=d.transaction_id||"",email=(d.customer&&d.customer.email)||"";
    var next=function(){if(DOOR){location.href="https://talentalliancehub.com/app/paid/"+DOOR;return}location.href="https://fullbackapp.com/welcome.html?plan="+encodeURIComponent(plan.replace("year",""))+"&txn="+encodeURIComponent(txn)+"&lang="+LANG+(plan==="basic"&&ARM==="a"?"&trial=7":"")};
    /* the sale is counted in Google Ads before the page changes, never lost to the redirect */
    if(window.fbPurchase)window.fbPurchase({value:Number(t.total||0)||(plan==="basic"?54:0),currency:d.currency_code||"USD",txn:txn,email:email,plan:plan},next);else next();
  }})}catch(e){return}
  function open(p){var id=PRICES[p==="basic"&&ARM==="b"?"basicday1":p];if(!id)return fallback(p);plan=p;var cd={plan:p.replace("year",""),source:location.hostname+location.pathname};if(p==="basic")cd.arm=ARM==="a"?"trial7":"payday1";if(DOOR)cd.door=DOOR;["gclid","gbraid","wbraid","utm_source","utm_medium","utm_campaign","utm_content","utm_term"].forEach(function(k){var v=Q.get(k)||(function(){try{return sessionStorage.getItem("fb_"+k)||""}catch(e){return ""}})();if(v)cd[k]=v.slice(0,120)});Paddle.Checkout.open({items:[{priceId:id,quantity:1}],customData:cd})}
  [].forEach.call(btns,function(b){b.onclick=function(){open(pick(b))}});
  var want=Q.get("buy")||"";if(PRICES.hasOwnProperty(want))open(want);
};document.head.appendChild(s);
})();
