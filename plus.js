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
 ar:{m:"في الشهر",y:"في السنة",o:"مرة وحدة",usd:"والدفع بالدولار الأمريكي",about:"تقريباً ",eq:"يعني {m} في الشهر، وتوفّر {s} في السنة.",
  setup:{basic:"مكالمة إعداد 5 دقائق مع فريقنا بعد الدفع",premium:"مكالمة إعداد مع دالي، المؤسس، بعد الدفع"}}}[L];
function usd(html){var m=/\$([\d,]+)/.exec(html||"");return m?+m[1].replace(/,/g,""):0}
function money(v){return "$"+num(Math.round(v),0)}
var yearly=function(){var b=document.querySelector('[data-period="year"]');return !!(b&&b.getAttribute("aria-pressed")==="true")};
[].forEach.call(document.querySelectorAll(".plan"),function(card){
  var price=card.querySelector(".price");if(!price)return;
  var m=usd(price.dataset.m),y=usd(price.dataset.y),once=!price.dataset.m?usd(price.innerHTML):0;
  var hint=document.createElement("p");hint.className="loc";price.insertAdjacentElement("afterend",hint);
  function draw(){var Y=yearly()&&y,parts=[];
    if(Y&&m)parts.push(W.eq.replace("{m}",money(y/12)).replace("{s}",money(m*12-y)));
    var base=once||(Y?y:m),per=once?W.o:Y?W.y:W.m;
    if(cur&&base)parts.push(W.about+local(base)+" "+per+(L==="ar"?"، ":", ")+W.usd+".");
    hint.textContent=parts.join(" ");hint.hidden=!parts.length}
  draw();[].forEach.call(document.querySelectorAll("[data-period]"),function(b){b.addEventListener("click",function(){setTimeout(draw,0)})});
  var btn=card.querySelector("[data-plan]"),p=btn&&btn.dataset.plan,ul=card.querySelector("ul");
  if(ul&&W.setup[p]){var li=document.createElement("li");li.className="setup";li.innerHTML="<span></span>";li.firstChild.textContent=W.setup[p];ul.appendChild(li)}
});

/* the Questions helper */
var faqLink=function(){var a=document.querySelector('a[data-cta="mid_demo"]');return a?a.href:"https://calendly.com/cbatec/meeting"}();
var Q={en:{open:"Questions?",title:"Quick answers",note:"Automatic helper with set answers, not a person. A person answers at",close:"Close",back:"Other questions",
  demo:"Book a live demo",plans:"See plans",items:[
  ["price","What does it cost?",function(){return "Basic is $54 a month, Premium $211 a month, and Own is $995 once."+(cur?" That is about "+local(54)+", "+local(211)+" and "+local(995)+".":"")+" Yearly plans give you 2 months free. Prices include tax where it applies, and you pay by card or the methods shown at checkout."}],
  ["which","Basic or Premium?","With Basic the assistant writes your follow-ups and you send them. With Premium you say yes and the assistant does it: it moves the deal and creates the task. Premium also has our stronger assistant model, priority support and a monthly check-in on your setup."],
  ["start","How fast can I start?","The same day. Pick your plan, tell us your business in one short form, and your workspace is built for it. Your sign-in link arrives by email, and a setup call with us follows."],
  ["lang","Does it work in Arabic?","Yes. Your workspace opens in English first, and we switch on Arabic when we set it up with you. A few words still show in English."],
  ["send","Does it send messages by itself?","No. It writes and suggests. You read the message and send it yourself."],
  ["cancel","Can I cancel?","Yes, any time, from your account or by email. Your plan runs to the end of the month or year you already paid for, and you are not charged again."],
  ["data","Is my data mine?","Yes. Your contacts and deals belong to you, and you can ask us for a full export at any time."],
  ["see","Can I see it on my business first?","Yes. Book a live demo and we show you Fullback on the way your company works. You leave with a written action plan, whether you subscribe or not.","demo"]]},
 fr:{open:"Des questions ?",title:"Réponses rapides",note:"Aide automatique aux réponses fixes, pas une personne. Une personne répond à",close:"Fermer",back:"Autres questions",
  demo:"Réserver une démo",plans:"Voir les offres",items:[
  ["price","Combien ça coûte ?",function(){return "Basic coûte 54 $ par mois, Premium 211 $ par mois, et Own 995 $ une seule fois."+(cur?" Soit environ "+local(54)+", "+local(211)+" et "+local(995)+".":"")+" À l’année, 2 mois sont offerts. Les prix incluent les taxes là où elles s’appliquent, et vous payez par carte ou avec les moyens affichés au paiement."}],
  ["which","Basic ou Premium ?","Avec Basic, l’assistant rédige vos relances et vous les envoyez. Avec Premium, vous dites oui et l’assistant le fait : il déplace l’affaire et crée la tâche. Premium a aussi notre modèle d’assistant le plus fort, une assistance prioritaire et un point mensuel sur vos réglages."],
  ["start","En combien de temps je démarre ?","Le jour même. Choisissez votre offre, présentez votre activité dans un court formulaire, et votre espace est préparé pour elle. Votre lien de connexion arrive par e-mail, puis un appel de mise en place avec nous."],
  ["lang","L’application est-elle en français ?","Oui. Quelques libellés s’affichent encore en anglais."],
  ["send","L’assistant envoie-t-il des messages tout seul ?","Non. Il rédige et propose. Vous relisez le message et vous l’envoyez vous-même."],
  ["cancel","Puis-je arrêter ?","Oui, quand vous voulez, depuis votre compte ou par e-mail. Votre offre reste active jusqu’à la fin du mois ou de l’année déjà payés, et rien n’est prélevé ensuite."],
  ["data","Mes données sont-elles à moi ?","Oui. Vos contacts et vos affaires vous appartiennent, et vous pouvez nous demander un export complet à tout moment."],
  ["see","Puis-je le voir sur mon entreprise d’abord ?","Oui. Réservez une démo en direct : nous vous montrons Fullback sur votre façon de travailler, et vous repartez avec un plan d’action écrit, que vous vous abonniez ou non.","demo"]]},
 ar:{open:"عندك سؤال؟",title:"أجوبة سريعة",note:"مساعد تلقائي بأجوبة جاهزة، مو شخص. يرد عليك شخص على",close:"إغلاق",back:"أسئلة ثانية",
  demo:"احجز عرض مباشر",plans:"شوف الباقات",items:[
  ["price","كم السعر؟",function(){return "الأساسية 54 دولار في الشهر، والمميزة 211 دولار في الشهر، وملكك 995 دولار مرة وحدة."+(cur?" يعني تقريباً "+local(54)+" و"+local(211)+" و"+local(995)+".":"")+" والاشتراك السنوي فيه شهرين مجاناً. الأسعار تشمل الضريبة وين ما تنطبق، وتدفع بالبطاقة أو بالطرق اللي تظهر لك عند الدفع."}],
  ["which","الأساسية ولا المميزة؟","في الأساسية المساعد يكتب لك المتابعة وأنت ترسلها. في المميزة تقول نعم والمساعد ينفّذ: ينقل الصفقة ويضيف المهمة. والمميزة فيها أقوى نموذج مساعد عندنا، وأولوية في الدعم، ومراجعة شهرية لإعداداتك."],
  ["start","متى أقدر أبدأ؟","في نفس اليوم. اختر باقتك، وعرّفنا على شركتك في نموذج قصير، ونجهّز مساحتك على مقاس شغلك. يوصلك رابط الدخول بالبريد، وبعدها مكالمة إعداد معنا."],
  ["lang","التطبيق بالعربي؟","نعم. تفتح مساحتك بالإنجليزي أول، ونشغّل لك العربي وقت التجهيز، وفيه كلمات قليلة باقي تظهر بالإنجليزي."],
  ["send","هل المساعد يرسل رسائل من نفسه؟","لا. يكتب ويقترح، وأنت تقرا الرسالة وترسلها بنفسك."],
  ["cancel","أقدر أوقف الاشتراك؟","نعم، في أي وقت، من حسابك أو بالإيميل. وتبقى باقتك شغالة لين نهاية الشهر أو السنة اللي دفعتها، وما ينخصم منك شي بعدها."],
  ["data","بياناتي لمن؟","لك أنت. عملاؤك وصفقاتك ملكك، وتقدر تطلب منا نسخة كاملة في أي وقت."],
  ["see","أقدر أشوفه على شغلي أول؟","نعم. احجز عرض مباشر ونوريك Fullback على طريقة شغل شركتك، وتطلع بخطة عمل مكتوبة، اشتركت أو ما اشتركت.","demo"]]}}[L];
var track=function(n,w){if(window.fbTrack)fbTrack(n,w)};
var box=document.createElement("div");box.className="askq";box.dir=L==="ar"?"rtl":"ltr";
box.innerHTML='<button type="button" class="askq-b" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg><span></span></button><div class="askq-p" role="dialog" hidden><div class="askq-h"><b></b><button type="button" class="askq-x"></button></div><div class="askq-c"></div><p class="askq-n"></p></div>';
document.body.appendChild(box);
var b=box.querySelector(".askq-b"),pnl=box.querySelector(".askq-p"),c=box.querySelector(".askq-c"),x=box.querySelector(".askq-x");
b.querySelector("span").textContent=Q.open;box.querySelector(".askq-h b").textContent=Q.title;x.textContent="×";x.setAttribute("aria-label",Q.close);pnl.setAttribute("aria-label",Q.title);
var n=box.querySelector(".askq-n");n.textContent=Q.note+" ";var ml=document.createElement("a");ml.href="mailto:hello@fullbackapp.com";ml.innerHTML="<bdi>hello@fullbackapp.com</bdi>";n.appendChild(ml);
function list(){c.innerHTML="";Q.items.forEach(function(it){var q=document.createElement("button");q.type="button";q.className="askq-q";q.textContent=it[1];q.onclick=function(){answer(it)};c.appendChild(q)})}
function answer(it){track("ask_q",it[0]);c.innerHTML="";
  var h=document.createElement("p");h.className="askq-qa";h.textContent=it[1];var a=document.createElement("p");a.textContent=typeof it[2]==="function"?it[2]():it[2];
  var row=document.createElement("div");row.className="askq-r";
  var go=document.createElement("a");go.className="btn";
  if(it[3]==="demo"){go.href=faqLink;go.textContent=Q.demo;go.dataset.cta="ask_demo"}else{go.href="#pricing";go.textContent=Q.plans;go.dataset.cta="ask_plans";go.onclick=function(){shut()}}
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
