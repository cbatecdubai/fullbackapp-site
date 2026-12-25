/* Home page film (23 Dec 2026): one short film, then the visitor picks which of the three parts to see, and each part ends on its own next step. */
(function(){
var d=document,L=d.documentElement.lang.slice(0,2),MEET="https://calendly.com/cbatec/meeting";
var T={en:{play:"Watch, 32 seconds",resume:"Play",pause:"Pause",again:"Watch again",others:"See another part",ask:"What do you want to see?",
 parts:{main:"Fullback in 32 seconds",app:"Stay on top of everything",more:"Get more customers",xpert:"Add an expert"},
 time:{app:"25 sec",more:"26 sec",xpert:"20 sec"},free:"Start 7 days free",exp:"Ask for an expert",meet:"Book a meeting",
 say:{app:"See who to call, and what to say.",more:"Call back the people who asked you first.",xpert:"A real person. Only if you need one."},px:"Watch, 20 seconds",note:"Real screens from the app, with sample customers."},
fr:{play:"Regarder, 30 secondes",resume:"Lecture",pause:"Pause",again:"Revoir",others:"Voir une autre partie",ask:"Que voulez-vous voir ?",
 parts:{main:"Fullback en 30 secondes",app:"Gardez la main sur tout",more:"Gagnez plus de clients",xpert:"Ajoutez un expert"},
 time:{app:"21 s",more:"24 s",xpert:"19 s"},free:"Essayer 7 jours gratuits",exp:"Demander un expert",meet:"Prendre rendez-vous",
 say:{app:"Voyez qui appeler, et quoi dire.",more:"Chaque matin, voyez qui attend.",xpert:"Une vraie personne. Seulement si vous en avez besoin."},px:"Regarder, 19 secondes",note:"Vrais écrans de l’application, avec des clients fictifs."},
ar:{play:"شاهد، 15 ثانية",resume:"تشغيل",pause:"إيقاف مؤقت",again:"شاهده مرة أخرى",others:"شاهد جزءاً آخر",ask:"وش تحب تشوف؟",
 parts:{open:"تعرّف على Fullback",main:"تعرّف على Fullback",deals:"كل شغلك تحت يدك",calendar:"كل شغلك تحت يدك",leads:"عملاء أكثر",ask:"عملاء أكثر",app:"كل شغلك تحت يدك",more:"عملاء أكثر",xpert:"أضف خبيراً",expert:"أضف خبيراً"},
 time:{app:"18 ثانية",more:"20 ثانية",xpert:"25 ثانية"},free:"ابدأ 7 أيام مجاناً",exp:"اطلب خبيراً",meet:"احجز اجتماعاً",
 say:{app:"تعرف بمن تتصل، ووش تقول له.",more:"كل صباح تعرف من ينتظرك.",xpert:"شخص حقيقي، وفقط إذا احتجته."},px:"شاهد، 25 ثانية",note:"شاشات حقيقية من التطبيق، وأسماء العملاء للتجربة."}}[L];
function need(){try{window.fbYours.need("expert")}catch(e){}}
[].forEach.call(d.querySelectorAll("[data-need-expert]"),function(a){a.addEventListener("click",need)});
/* on a phone the long list folds, so the prices are nearer */
var m=d.querySelector(".mored");if(m&&matchMedia("(max-width:860px)").matches)m.open=false;
/* everything above works without the films */
if(!T||!window.fbFilm)return;
var SEQ=L==="ar"?{main:["open"],app:["deals","calendar"],more:["leads","ask"],xpert:["expert"]}:{main:["main"],app:["app"],more:["more"],xpert:["xpert"]};
function el(t,a,x,f){var e=d.createElement(t);for(var k in a)e.setAttribute(k,a[k]);if(x)e.textContent=x;if(f)e.addEventListener("click",f);return e}
function log(c){try{window.fbVisit.send("film",c)}catch(e){}}
function next(k){var x=k==="xpert";return[el("p",{},T.say[k]),x?el("a",{"class":"btn",href:"#demo","data-cta":"film_expert"},T.exp,need):el("a",{"class":"btn",href:"#pricing","data-cta":"film_"+k},T.free),
 el("a",{"class":"tx pbook",href:MEET,target:"_blank",rel:"noopener","data-cta":"film_meet_"+k},T.meet)]}
function mount(box,o){if(!box)return;var w=Object.assign({},T,o.play?{play:o.play}:{});var f=fbFilm({w:w,seq:o.seq,sound:L!=="ar",lang:L,base:"/next/",choices:o.choices,note:o.note,on:log,end:o.end});
 box.textContent="";f.nodes.forEach(function(n){if(n)box.appendChild(n)});return f}
/* the first film ("main") names the expert and the part on more customers, which are not on this page now: "app" plays alone */
mount(d.querySelector("[data-fb-film]"),{seq:SEQ.app,play:T.px.replace(/\d+/,parseInt(T.time.app,10)),note:T.note,choices:[],end:function(){return next("app")}});
mount(d.querySelector("[data-fb-film-x]"),{seq:SEQ.xpert,play:T.px,choices:[],end:function(){return next("xpert")}});
})();
