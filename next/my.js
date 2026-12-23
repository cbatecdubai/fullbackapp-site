/* The visitor's own page (23 Dec 2026, Daly): fullbackapp.com/my?k=<code>. The answer from our server holds his first name, business and
   choices only: never a phone, a file or a recording. The page is written first in his language, then checkout.js and yours.js load on it.
   Film parts: film/parts.json names what is ready, so a missing part never leaves an empty box. The plans are read from the site's own
   pricing section, so a price has one home. */
(function(){
var Q=new URLSearchParams(location.search),K=/^[A-Za-z0-9]{32}$/.test(Q.get("k")||"")?Q.get("k"):"",API="https://talentalliancehub.com/fbpage/",
 TRY=!!window.FB_TRY,BASE=TRY?"/next/":"/",root=document.getElementById("my"),L="en",W,D;
var STORE={iphone:"https://apps.apple.com/app/id6834166178",android:"https://talentalliancehub.com/"};
var T={
en:{hi:"{f}, this is yours.",hico:"{f}, this is {co} on Fullback.",lead:{customers:"You asked for more customers. Here is how that works, and your own app to try.",expert:"You asked for an expert to do the work. Here is how that works, and your own app to try.",both:"You asked for more customers and an expert. Here is how both work, and your own app to try.","":"Here is how it works on your phone and your computer, and your own app to try."},
 cta:"Start my 7 free days",see:"Try my app",play:"Play with sound",pause:"Pause",resume:"Play",next:"Next: {p}",again:"Watch again",done:"That is Fullback for your business.",
 parts:{open:"Your whole business",leads:"Who to call",deals:"Your deals",calendar:"Your calendar",ask:"Follow-ups",customers:"New customers",expert:"An expert",calls:"Expert calls",chat:"Expert chat",end:"Start"},ai:"Presenter made with AI.",draft:"Test film, without a presenter.",
 app:"Your app, filled in for you.",appl:"Tap it, it works. It is an example with sample customers.",
 exp:"Your expert, a separate service",expl:"An expert is not part of Basic or Premium. They handle your clients, appointments, deals, customer service and the tasks you hand over, so you can focus on what you do best. We write to you on WhatsApp within one working day with the plan and the price for your volume. You can start with the app now, and add your expert when you agree the price.",
 cus:"New customers",cusl:"It arrives in the next app update and it is part of Premium. You pay the ad platform directly.",
 plan:"Start today.",planl:"Monthly plans start with 7 free days. Nothing is charged before {d}, and you can cancel before then.",held:"Your set-up is held for today. Start now and our team prepares your workspace by hand the same day.",
 store:"Get the app for {p}",paid:"You are in. Open the app and sign in with the email you paid with.",gone:"This page is not open any more.",gonel:"Make a new one in a minute, it is free.",goneb:"Make my page",net:"Your page did not load. Check your connection.",retry:"Try again",plans:"See the plans",getapp:"Get the app",meet:"Not ready yet?",meetl:"Pick a time and we go through it with you.",meetb:"Book a meeting"},
fr:{hi:"{f}, cette page est à vous.",hico:"{f}, voici {co} sur Fullback.",lead:{customers:"Vous voulez plus de clients. Voici comment cela marche, et votre application à essayer.",expert:"Vous voulez un expert qui fait le travail. Voici comment cela marche, et votre application à essayer.",both:"Vous voulez plus de clients et un expert. Voici comment les deux marchent, et votre application à essayer.","":"Voici comment cela marche sur votre téléphone et votre ordinateur, et votre application à essayer."},
 cta:"Commencer mes 7 jours gratuits",see:"Essayer mon application",play:"Lire avec le son",pause:"Pause",resume:"Lecture",next:"Suite : {p}",again:"Revoir",done:"Voilà Fullback pour votre entreprise.",
 parts:{open:"Toute votre entreprise",leads:"Qui appeler",deals:"Vos affaires",calendar:"Votre agenda",ask:"Vos relances",customers:"Nouveaux clients",expert:"Un expert",calls:"Ses appels",chat:"Lui écrire",end:"Commencer"},ai:"Présentateur créé par IA.",draft:"Film de test, sans présentateur.",
 app:"Votre application, déjà remplie.",appl:"Touchez-la, elle marche. C’est un exemple avec des clients fictifs.",
 exp:"Votre expert, un service à part",expl:"L’expert n’est pas compris dans Basic ou Premium. Il s’occupe de vos clients, rendez-vous, ventes, service client et des tâches que vous lui confiez, et vous vous concentrez sur ce que vous faites le mieux. Nous vous écrivons sur WhatsApp sous un jour ouvré avec la formule et le prix selon votre volume. Vous pouvez commencer avec l’application dès maintenant, et ajouter votre expert une fois le prix convenu.",
 cus:"Nouveaux clients",cusl:"Cela arrive dans la prochaine mise à jour et fait partie de Premium. Vous payez la plateforme publicitaire directement.",
 plan:"Commencez aujourd’hui.",planl:"Les formules mensuelles commencent par 7 jours gratuits. Rien n’est débité avant le {d}, et vous pouvez annuler avant.",held:"Votre préparation est réservée pour aujourd’hui. Commencez maintenant et notre équipe prépare votre espace à la main le jour même.",
 store:"Installer sur {p}",paid:"C’est fait. Ouvrez l’application et connectez-vous avec l’e-mail du paiement.",gone:"Cette page n’est plus ouverte.",gonel:"Refaites-en une en une minute, c’est gratuit.",goneb:"Créer ma page",net:"Votre page n’a pas chargé. Vérifiez votre connexion.",retry:"Réessayer",plans:"Voir les formules",getapp:"Installer l’application",meet:"Pas encore décidé ?",meetl:"Choisissez une heure et nous regardons cela avec vous.",meetb:"Réserver un rendez-vous"},
ar:{hi:"يا {f}، هذه صفحتك.",hico:"يا {f}، هذا تطبيق {co}.",lead:{customers:"طلبت عملاء أكثر. شوف هنا كيف يتم ذلك، وجرّب تطبيقك.",expert:"طلبت خبيراً يشتغل معك. شوف هنا كيف يتم ذلك، وجرّب تطبيقك.",both:"طلبت عملاء أكثر وخبيراً يشتغل معك. شوف هنا كيف يتم ذلك، وجرّب تطبيقك.","":"شوف هنا كيف يشتغل على جوالك وكمبيوترك، وجرّب تطبيقك."},
 cta:"ابدأ 7 أيام مجاناً",see:"جرّب تطبيقي",play:"شغّل مع الصوت",pause:"إيقاف مؤقت",resume:"تشغيل",next:"التالي: {p}",again:"شاهده مرة أخرى",done:"هذا Fullback لشركتك.",
 parts:{open:"شركتك كلها",leads:"بمن تتصل",deals:"صفقاتك",calendar:"مواعيدك",ask:"متابعاتك",customers:"عملاء جدد",expert:"الخبير",calls:"مكالمات الخبير",chat:"راسل الخبير",end:"ابدأ"},ai:"المقدّم مصنوع بالذكاء الاصطناعي.",draft:"فيديو تجريبي، بدون مقدّم.",
 app:"تطبيقك، باسم شركتك.",appl:"اضغط عليه وجرّبه. العملاء هنا للتجربة فقط.",
 exp:"خبيرك، خدمة منفصلة",expl:"الخبير خدمة منفصلة عن الباقة الأساسية والمميزة. يتابع عملاءك ومواعيدك وصفقاتك وخدمة العملاء والمهام اللي تسلّمها له، وأنت تركّز على شغلك. نكتب لك على واتساب خلال يوم عمل واحد بالباقة والسعر حسب حجم شغلك. تقدر تبدأ بالتطبيق الآن، وتضيف خبيرك بعد ما نتفق على السعر.",
 cus:"عملاء جدد",cusl:"تصل في التحديث القادم ضمن الباقة المميزة. وتدفع لمنصة الإعلانات مباشرة.",
 plan:"ابدأ اليوم.",planl:"الباقات الشهرية تبدأ بـ 7 أيام مجاناً. لا يُخصم شيء قبل {d}، وتقدر تلغي قبلها.",held:"موعد تجهيزك محجوز اليوم. ابدأ الآن، وفريقنا يجهّز حسابك بنفسه في نفس اليوم.",
 store:"حمّل التطبيق على {p}",paid:"تم. افتح التطبيق وسجّل دخولك بالإيميل اللي دفعت فيه.",gone:"هذه الصفحة لم تعد متاحة.",gonel:"افتح صفحة جديدة في دقيقة، مجاناً.",goneb:"افتح صفحتي",net:"لم تفتح صفحتك. تأكد من اتصال الإنترنت.",retry:"حاول مرة أخرى",plans:"الباقات والأسعار",getapp:"حمّل التطبيق",meet:"لم تقرر بعد؟",meetl:"اختر وقتاً يناسبك، ونشرحه لك.",meetb:"احجز موعداً"}};
var APP=["open","leads","deals","calendar","ask"],SETS={customers:APP.concat("customers","end"),expert:APP.concat("expert","calls","chat","end"),both:APP.concat("customers","expert","calls","chat","end"),"":APP.concat("end")};
function el(t,a,k){var e=document.createElement(t);for(var x in a||{}){if(x==="on")e.addEventListener("click",a.on);else e.setAttribute(x,a[x])}
 [].concat(k===undefined?[]:k).forEach(function(c){if(c)e.appendChild(typeof c==="string"?document.createTextNode(c):c)});return e}
function load(src,cb){var s=document.createElement("script");s.src=src;s.onload=s.onerror=function(){cb&&cb()};document.body.appendChild(s)}
function lang(l){L=T[l]?l:"en";W=T[L];document.documentElement.lang=L;document.documentElement.dir=L==="ar"?"rtl":"ltr"}
function home(h){return BASE+(L==="en"?"":L+".html")+h}
var QA=/(^|; )tah_qa=1/.test(document.cookie)||Q.get("tah_qa")==="1"||navigator.webdriver;
function tell(what){if(TRY||QA||!K)return;var f=new FormData();f.append("k",K);f.append("what",what);fetch(API+"event",{method:"POST",body:f,keepalive:true}).catch(function(){})}
function stop(h,p,b,on){root.textContent="";root.appendChild(el("section",{"class":"band"},el("div",{"class":"in"},[el("h1",{},h),p?el("p",{"class":"lead"},p):"",el("div",{"class":"ctas"},on?el("button",{"class":"btn",type:"button",on:on},b):el("a",{"class":"btn",href:home("#demo")},b))])))}
function start(){
 lang(Q.get("lang")||(navigator.language||"en").slice(0,2));
 if(TRY){var t=null;try{t=JSON.parse(sessionStorage.getItem("fb_try"))}catch(e){}return go(t||{first:"Sam",co:"Harbour Dental",t:"clinic",needs:Q.get("needs")||"both",lang:L,held:true})}
 if(!K)return stop(W.gone,W.gonel,W.goneb);
 fetch(API+"data?k="+K).then(function(r){if(r.status===404)return null;if(!r.ok)throw 0;return r.json()}).then(function(d){if(!d||!d.ok)return stop(W.gone,W.gonel,W.goneb);window.FB_PAGE=K;go(d)})
 .catch(function(){stop(W.net,"",W.retry,function(){location.reload()})})}
function go(d){D=d;D.needs=SETS[d.needs]?d.needs:"";lang(d.lang||L);
 var tb=document.querySelector(".trybar");if(TRY&&tb&&FB_TRY.bar)tb.textContent=FB_TRY.bar[L];
 document.title=(d.co||d.first||"")+" | Fullback";
 fetch(BASE+"film/parts.json").then(function(r){return r.ok?r.json():{}}).catch(function(){return{}}).then(function(f){
  fetch(L==="en"?"/":"/"+L+".html").then(function(r){return r.text()}).catch(function(){return""}).then(function(h){draw(f,h)})})}
function draw(film,html){
 var have=(film.parts&&film.parts[L])||[],seq=SETS[D.needs].filter(function(p){return have.indexOf(p)>=0}),
  box,first=new Date();first.setDate(first.getDate()+7);
 var day=first.toLocaleDateString(L==="ar"?"ar-AE":L==="fr"?"fr-FR":"en-GB",{day:"numeric",month:"long"}),phone=el("div",{});
 var plans=el("div",{}),src=html&&new DOMParser().parseFromString(html,"text/html").querySelector("#pricing .in");
 if(src){[].forEach.call(src.querySelectorAll("a[href]"),function(a){var u=a.getAttribute("href");if(!/^(https?:|\/|#|mailto:)/.test(u))a.setAttribute("href","/"+u)});
  [].forEach.call(src.children,function(c){if(!/^(H2)$/.test(c.tagName)&&!c.matches(".lead"))plans.appendChild(document.importNode(c,true))})}
 else plans.appendChild(el("a",{"class":"btn",href:home("#pricing")},W.plans));
 var last=[].filter.call(plans.children,function(c){return c.querySelector("[data-plan]")}).pop();plans.insertBefore(meet(),last?last.nextSibling:null);
 if(!D.device)D.device=/iPhone|iPad/.test(navigator.userAgent)?"iphone":/Android/.test(navigator.userAgent)?"android":"";
 var app=D.device&&STORE[D.device]?D.device==="iphone"?STORE.iphone:STORE.android+(L==="en"?"":L+"/")+"fullback/play":"";
 box=seq.length?player(seq,film,app):null;
 root.textContent="";
 root.appendChild(el("section",{"class":"band"},el("div",{"class":"in pg1"},[el("div",{},[
   el("h1",{},(D.co?W.hico:W.hi).replace("{f}",D.first||"").replace("{co}",D.co||"")),el("p",{"class":"lead"},W.lead[D.needs]),
   D.paid?el("p",{"class":"pheld"},W.paid):"",
   el("div",{"class":"ctas"},[D.paid?"":el("a",{"class":"btn",href:"#start"},W.cta),el("a",{"class":"btn alt",href:"#app"},W.see)])]),box?el("div",{},box):""])));
 root.appendChild(el("section",{"class":"band soft",id:"app"},el("div",{"class":"in"},[el("h2",{},W.app),el("p",{"class":"lead"},W.appl),phone,
   app?el("div",{"class":"ctas",style:"justify-content:center"},el("a",{"class":"btn alt",href:app,rel:"noopener"},W.store.replace("{p}",D.device==="iphone"?"iPhone":"Android"))):""])));
 var x=[];if(D.needs==="customers"||D.needs==="both")x.push(["cus","cusl"]);if(D.needs==="expert"||D.needs==="both")x.push(["exp","expl"]);
 if(x.length||!D.paid)root.appendChild(el("section",{"class":"band",id:"start"},el("div",{"class":"in"},[D.paid?"":el("h2",{},W.plan),D.paid?"":el("p",{"class":"lead"},W.planl.replace("{d}",day)),D.held&&!D.paid?el("p",{"class":"pheld"},W.held):""]
   .concat(x.map(function(k){return el("div",{"class":"pnext"},[el("h3",{},W[k[0]]),el("p",{},W[k[1]])])}),D.paid?[]:[plans]))));
 window.fbCheckoutOpen=function(){tell("checkout")};
 load(BASE+"yours.js?v=3",function(){if(window.fbYours&&fbYours.show)fbYours.show(phone,D)});
 load(BASE+"checkout.js?v=14");
 var once=function(){["pointerdown","scroll","keydown"].forEach(function(e){removeEventListener(e,once)});tell("opened")};
 ["pointerdown","scroll","keydown"].forEach(function(e){addEventListener(e,once,{passive:true})})}
/* second way out for someone not ready to buy: smaller, after the plans, our one booking link; no name in the address, the booking page asks for it */
function meet(){return el("div",{"class":"pmeet"},[el("p",{},[el("b",{},W.meet)," "+W.meetl]),el("a",{"class":"tx","data-cta":"page_meeting",target:"_blank",rel:"noopener",
 href:"https://calendly.com/cbatec/meeting?utm_source=fullback_page&utm_content="+(D.needs||"none")},W.meetb)])}
/* one film box: segments on top, tap to play or pause, and buttons between the parts */
function player(seq,film,app){var at=0,wide=film.wide||[],v=el("video",{playsinline:"","webkit-playsinline":"",preload:"metadata"}),bar=el("div",{"class":"pbar","aria-hidden":"true"}),PL=film.sound?W.play:W.resume,lab=el("span",{},PL),
  cov=el("button",{type:"button","class":"pcov"},lab),end=el("div",{"class":"pend",hidden:""}),b=el("div",{"class":"pfilm",dir:"ltr"},[v,bar,cov,end]),chips=el("div",{"class":"pparts",role:"group"}),
  skip=el("button",{type:"button","class":"btn alt",on:function(){set(at+1,true)}}),row=el("div",{"class":"pgo"},[skip,D.paid?"":el("a",{"class":"btn",href:"#start"},W.plans)]);
 seq.forEach(function(p,i){bar.appendChild(el("i",{},el("b",{})));chips.appendChild(el("button",{type:"button","aria-pressed":"false",on:function(){set(i,true)}},W.parts[p]))});
 function set(i,play){at=i;var w=wide.indexOf(seq[i])>=0&&matchMedia("(min-width:900px)").matches,u=BASE+"film/"+seq[i]+"-"+L+(w?"-wide":"");
  b.classList.toggle("wide",w);v.poster=u+".jpg";v.src=u+".mp4";v.setAttribute("aria-label",W.parts[seq[i]]);end.hidden=true;cov.hidden=false;
  [].forEach.call(bar.children,function(s,j){s.firstChild.style.width=j<i?"100%":"0"});[].forEach.call(chips.children,function(c,j){c.setAttribute("aria-pressed",j===i);if(j===i)chips.scrollLeft+=c.getBoundingClientRect().left+c.offsetWidth/2-chips.getBoundingClientRect().left-chips.clientWidth/2});
  skip.hidden=i===seq.length-1;if(!skip.hidden)skip.textContent=W.next.replace("{p}",W.parts[seq[i+1]]);state();if(play)v.play().catch(state)}
 function state(){var run=!v.paused&&!v.ended;cov.classList.toggle("run",run);lab.textContent=v.currentTime>0?W.resume:PL;cov.setAttribute("aria-label",run?W.pause:lab.textContent)}
 cov.addEventListener("click",function(){v.paused?v.play().catch(state):v.pause()});
 ["play","pause"].forEach(function(e){v.addEventListener(e,state)});
 v.addEventListener("timeupdate",function(){if(v.duration)bar.children[at].firstChild.style.width=v.currentTime/v.duration*100+"%"});
 v.addEventListener("ended",function(){if(at<seq.length-1)return set(at+1,true);var c;end.textContent="";end.setAttribute("dir",document.documentElement.dir);cov.hidden=true;
  end.appendChild(el("p",{},W.done));
  if(!D.paid)end.appendChild(c=el("a",{"class":"btn",href:"#start"},W.cta));
  if(app)end.appendChild(el("a",{"class":"btn alt",href:app,rel:"noopener"},W.getapp));
  end.appendChild(el("button",{type:"button","class":"tx",style:"color:#fff",on:function(){set(0,true)}},W.again));end.hidden=false;if(c)c.focus({preventScroll:true})});
 set(0,false);return[b,film.ai||film.draft?el("p",{"class":"pai"},film.draft?W.draft:W.ai):"",row,chips]}
start();
})();
