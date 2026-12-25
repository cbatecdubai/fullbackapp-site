/* fullbackapp.com helpers (20 Dec 2026 audit).
   1. Gulf visitors see each price in their own currency next to the dollar price (pegged rates, charged in USD).
   2. Yearly prices also show what they come to per month and what is saved.
   3. Each subscription card says the setup call that comes with it (Daly 19 Dec: Basic gets the team's 5 minute call,
      Premium the founder's call).
   4. "Questions?" helper: set answers taken from this site, labelled as automatic. Which question people open is
      counted (never for our own visits), so the objections buyers really have show up in the numbers. */
(function(){
var L=(document.documentElement.lang||"en").slice(0,2);if(L!=="fr"&&L!=="ar")L="en";
var TZ="";try{TZ=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(e){}
/* currencies pegged to the US dollar, so the figure does not drift */
var CUR={"Asia/Dubai":["AED",3.6725,0],"Asia/Riyadh":["SAR",3.75,0],"Asia/Qatar":["QAR",3.64,0],"Asia/Bahrain":["BHD",0.376,1],"Asia/Muscat":["OMR",0.3845,1]};
var cur=CUR[TZ]||(L==="ar"?CUR["Asia/Dubai"]:null);
var AR_NAME={AED:"درهم",SAR:"ريال",QAR:"ريال قطري",BHD:"دينار بحريني",OMR:"ريال عماني"};
function num(x,d){return x.toLocaleString(L==="ar"?"en-US":L==="fr"?"fr-FR":"en-US",{minimumFractionDigits:d,maximumFractionDigits:d})}
function local(usd){if(!cur)return "";var v=usd*cur[1],d=cur[2];v=d?Math.round(v*10)/10:Math.round(v);return L==="ar"?num(v,d)+" "+AR_NAME[cur[0]]:cur[0]+" "+num(v,d)}
var W={en:{m:"a month",y:"a year",o:"once",usd:"charged in US dollars",about:"About ",eq:"Works out to {m} a month. You save {s} a year.",
  setup:{basic:"A 5 minute setup call with our team after you pay",premium:"A setup call with Daly, the founder, after you pay"}},
 fr:{m:"par mois",y:"par an",o:"une fois",usd:"facturé en dollars US",about:"Environ ",eq:"Soit {m} par mois. Vous économisez {s} par an.",
  setup:{basic:"Un appel de 5 minutes avec notre équipe pour tout mettre en place",premium:"Un appel de mise en place avec Daly, le fondateur"}},
 ar:{m:"بالشهر",y:"بالسنة",o:"مرة وحدة",usd:"والدفع بالدولار الأمريكي",about:"تقريباً ",eq:"يعني {m} بالشهر، وتوفّر {s} بالسنة.",
  setup:{basic:"مكالمة إعداد 5 دقائق مع فريقنا بعد الدفع",premium:"مكالمة إعداد مع دالي، المؤسس، بعد الدفع"}}}[L];
function usd(html){var t=(html||"").replace(/<[^>]+>/g," "),m=/\d[\d,.\s\u00a0\u202f]*/.exec(t);return m?+m[0].replace(/[^\d]/g,""):0}
function money(v){return L==="fr"?num(Math.round(v),0)+"\u00a0$":"$"+num(Math.round(v),0)}
var yearly=function(){var b=document.querySelector('[data-period="year"]');return !!(b&&b.getAttribute("aria-pressed")==="true")};
[].forEach.call(document.querySelectorAll(".plan"),function(card){
  var price=card.querySelector(".price");if(!price)return;
  var m=usd(price.dataset.m),y=usd(price.dataset.y),once=!price.dataset.m?usd(price.innerHTML):0;
  var hint=document.createElement("p");hint.className="loc";var tri=card.querySelector(".tri");(tri||price).insertAdjacentElement("afterend",hint);
  function draw(){var Y=yearly()&&y,parts=[];
    if(Y&&m)parts.push(W.eq.replace("{m}",money(y/12)).replace("{s}",money(m*12-y)));
    var base=once||(Y?y:m),per=once?W.o:Y?W.y:W.m;
    if(cur&&base)parts.push(W.about+local(base)+" "+per+(L==="ar"?"، ":", ")+W.usd+".");
    hint.textContent=parts.join(" ");hint.hidden=!parts.length}
  draw();[].forEach.call(document.querySelectorAll("[data-period]"),function(b){b.addEventListener("click",function(){setTimeout(draw,0)})});
  var btn=card.querySelector("[data-plan]"),p=btn&&btn.dataset.plan,ul=card.querySelector("ul");
  if(ul&&W.setup[p]){var li=document.createElement("li");li.className="setup";li.innerHTML="<span></span>";li.firstChild.textContent=W.setup[p];ul.appendChild(li)}
});

/* the Questions helper: every answer is read from this page (plan cards, setup steps, FAQ), so it never says
   something the page does not. Only the question labels and the local-currency sentence are written here. */
var Q={en:{open:"Questions?",title:"Quick answers",note:"Automatic helper with set answers, not a person. A person answers at",close:"Close",back:"Other questions",
  plans:"See plans",price:"What does it cost?",which:"Basic or Premium?",start:"How fast can I start?",about:"That is about "},
 fr:{open:"Des questions ?",title:"Réponses rapides",note:"Aide automatique aux réponses fixes, pas une personne. Une personne répond à",close:"Fermer",back:"Autres questions",
  plans:"Voir les offres",price:"Combien ça coûte ?",which:"Basic ou Premium ?",start:"En combien de temps je démarre ?",about:"Soit environ "},
 ar:{open:"عندك سؤال؟",title:"أجوبة سريعة",note:"مساعد تلقائي بأجوبة جاهزة، مو شخص. يرد عليك شخص على",close:"إغلاق",back:"أسئلة ثانية",
  plans:"شوف الباقات",price:"كم السعر؟",which:"الأساسية ولا المميزة؟",start:"متى أقدر أبدأ؟",about:"يعني تقريباً "}}[L];
function tx(e){return e?e.textContent.replace(/\s+/g," ").trim():""}
function end(t){return /[.!?؟。]$/.test(t)?t:t+"."}
var cards=[].slice.call(document.querySelectorAll(".plan"));
function cardName(c){var h=c.querySelector("h3");return h?tx(h.firstChild):""}
var faq=[].slice.call(document.querySelectorAll("#faq details")).filter(function(d){return !d.querySelector('a[href*="talentalliancehub"]')});
function payText(){var d=faq.filter(function(d){return /pay|paiement|أدفع|الدفع/i.test(tx(d.querySelector("summary")))})[0];return d?" "+tx(d.querySelector("p")):""}
Q.items=[];
if(cards.length)Q.items.push(["price",Q.price,function(){
  var p=cards.map(function(c){return cardName(c)+": "+tx(c.querySelector(".price"))}).join(", ")+".";
  var loc=cur?" "+Q.about+cards.map(function(c){var pr=c.querySelector(".price");var v=usd(pr.dataset.m||pr.innerHTML);return v?local(v):""}).filter(Boolean).join(", ")+".":"";
  return p+loc+payText()}]);
/* only what differs: Basic's line and its first point, then what Premium adds */
if(cards.length>1)Q.items.push(["which",Q.which,function(){var b=cards[0],p=cards[1];
  var bl=[].slice.call(b.querySelectorAll("li:not(.setup)")).map(tx).slice(0,1),pl=[].slice.call(p.querySelectorAll("li:not(.setup)")).map(tx).slice(1);
  return cardName(b)+": "+end(tx(b.querySelector(".sub")))+" "+bl.map(end).join(" ")+"\n\n"+cardName(p)+": "+end(tx(p.querySelector(".sub")))+" "+pl.map(end).join(" ")}]);
var steps=document.querySelector(".three");
if(steps)Q.items.push(["start",Q.start,function(){return [].slice.call(steps.children).map(function(d){return end(tx(d.querySelector("h3")))+" "+tx(d.querySelector("p"))}).join("\n")}]);
faq.forEach(function(d,i){Q.items.push(["faq"+i,tx(d.querySelector("summary")),tx(d.querySelector("p"))])});
var track=function(n,w){if(window.fbTrack)fbTrack(n,w)};
var box=document.createElement("div");box.className="askq";box.dir=L==="ar"?"rtl":"ltr";
box.innerHTML='<button type="button" class="askq-b" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg><span></span></button><div class="askq-p" role="dialog" hidden><div class="askq-h"><b></b><button type="button" class="askq-x"></button></div><div class="askq-c"></div><p class="askq-n"></p></div>';
document.body.appendChild(box);
var b=box.querySelector(".askq-b"),pnl=box.querySelector(".askq-p"),c=box.querySelector(".askq-c"),x=box.querySelector(".askq-x");
b.querySelector("span").textContent=Q.open;box.querySelector(".askq-h b").textContent=Q.title;x.textContent="×";x.setAttribute("aria-label",Q.close);pnl.setAttribute("aria-label",Q.title);
var hd=document.querySelector('a[data-cta="hero_demo"]')||document.querySelector('a[data-cta="end_demo"]')||document.querySelector('a[href="#demo"]');
if(hd&&document.getElementById("demo")){var dl=document.createElement("a");dl.className="btn alt askq-d";dl.href="#demo";dl.dataset.cta="ask_app_link";dl.textContent=hd.textContent;dl.onclick=function(){shut()};pnl.insertBefore(dl,box.querySelector(".askq-n"))}
var n=box.querySelector(".askq-n");n.textContent=Q.note+" ";var ml=document.createElement("a");ml.href="mailto:hello@fullbackapp.com";ml.innerHTML="<bdi>hello@fullbackapp.com</bdi>";n.appendChild(ml);
function list(){c.innerHTML="";Q.items.forEach(function(it){var q=document.createElement("button");q.type="button";q.className="askq-q";q.textContent=it[1];q.onclick=function(){answer(it)};c.appendChild(q)})}
function answer(it){track("ask_q",it[0]);c.innerHTML="";
  var h=document.createElement("p");h.className="askq-qa";h.textContent=it[1];var a=document.createElement("p");a.textContent=typeof it[2]==="function"?it[2]():it[2];a.style.whiteSpace="pre-line";
  var row=document.createElement("div");row.className="askq-r";
  var go=document.createElement("a");go.className="btn";
  var hp=document.querySelector('a[data-cta="end_plans"]')||document.querySelector('a[data-cta="hero_plans"]');go.href="#pricing";go.textContent=hp?hp.textContent:Q.plans;go.dataset.cta="ask_plans";go.onclick=function(){shut()};
  var bk=document.createElement("button");bk.type="button";bk.className="btn alt";bk.textContent=Q.back;bk.onclick=list;
  row.appendChild(go);row.appendChild(bk);c.appendChild(h);c.appendChild(a);c.appendChild(row)}
function openP(){list();pnl.hidden=false;b.setAttribute("aria-expanded","true");box.classList.add("on");track("ask_open",L)}
function shut(){pnl.hidden=true;b.setAttribute("aria-expanded","false");box.classList.remove("on")}
b.onclick=function(){pnl.hidden?openP():shut()};x.onclick=shut;
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!pnl.hidden)shut()});
/* out of the way at the top of the page, there once the visitor starts reading */
function seen(){box.classList.toggle("up",window.scrollY>window.innerHeight*.6)}
window.addEventListener("scroll",seen,{passive:true});seen();
})();
