/* Book a meeting with Daly (25 Dec 2026). A visitor who wants to talk first leaves a number, answers four questions, and only
   then sees the calendar. Daly's rule: the calendar opens for a real need, an owner or a team of 2 or more, a business email or
   website, and a yes to paying. Everyone else keeps the app link and the 7 free days, and is never told "no".
   English, French and Arabic. Works with demo-form-8.js: it says "fb:sent" when the number is in, and listens to "fb:meet".
   The answers travel as visit events (visit.js) under the same visit id that is written on the lead. */
(function(){
var d=document,L=(d.documentElement.lang||"en").slice(0,2).toLowerCase(),MEET="https://calendly.com/cbatec/meeting";
var T={en:{form:{title:"Talk to Daly before you start",line:"Leave your number and answer four quick questions. If Fullback suits your business, you pick a time right here. We also send your app link on WhatsApp and answer you there.",send:"Continue"},
  book:"Would you rather see it with someone first?",bookl:"Daly runs Fullback. Answer four quick questions, and if it suits your business you pick a time.",go:"Book a meeting",skip:"No thanks",
  s:"Question ",of:" of 4",
  need:["What do you need Fullback for?",["followups","Follow up my customers"],["team","See what my team does"],["both","Both"],["look","I am only looking"]],
  who:["Which one is you?",["owner","I run the company"],["team","We are 2 or more"],["other","Something else"]],
  web:["Your work email or your website?","you@company.com or company.com","Continue","I have neither","Please add a work email or a website, for example company.com."],
  pay:["Fullback starts at $54 a month. If it fits your business, are you ready to start?",["yes","Yes"],["no","Not now"]],
  ok:"Pick a time with Daly",okl:"You go through Fullback together, on your own business.",okb:"See the times",
  start:"You can start right now",startl:"The monthly plans begin with 7 free days. Cancel before day 8 and you pay nothing.",startb:"See the plans",
  no:"Thank you, noted.",nol:"Your app link comes on WhatsApp, and you can ask your questions there."},
fr:{form:{title:"Parlez à Daly avant de commencer",line:"Laissez votre numéro, puis répondez à quatre petites questions. Si Fullback convient à votre entreprise, vous choisissez un créneau ici même. Nous vous envoyons aussi le lien de l’application sur WhatsApp et nous vous y répondons.",send:"Continuer"},
  book:"Vous préférez en parler d’abord ?",bookl:"Daly dirige Fullback. Répondez à quatre petites questions et, si Fullback vous convient, choisissez un créneau.",go:"Prendre rendez-vous",skip:"Non merci",
  s:"Question ",of:" sur 4",
  need:["Fullback, ce serait pour quoi ?",["followups","Relancer mes clients"],["team","Voir ce que fait mon équipe"],["both","Les deux"],["look","Je regarde seulement"]],
  who:["Quelle est votre situation ?",["owner","Je dirige l’entreprise"],["team","Nous sommes 2 ou plus"],["other","Autre"]],
  web:["Votre e-mail professionnel ou votre site ?","contact@entreprise.fr ou entreprise.fr","Continuer","Je n’ai ni l’un ni l’autre","Indiquez un e-mail professionnel ou un site, par exemple entreprise.fr."],
  pay:["Fullback est à partir de 54 $ par mois. S’il convient à votre entreprise, êtes-vous prêt à démarrer ?",["yes","Oui"],["no","Pas maintenant"]],
  ok:"Choisissez un créneau avec Daly",okl:"Vous parcourez Fullback ensemble, avec votre entreprise comme exemple.",okb:"Voir les créneaux",
  start:"Vous pouvez commencer maintenant",startl:"Les formules mensuelles commencent par 7 jours gratuits. Annulez avant le 8e jour et vous ne payez rien.",startb:"Voir les tarifs",
  no:"Merci, c’est noté.",nol:"Le lien de l’application arrive sur WhatsApp, et vous pouvez y poser vos questions."},
ar:{form:{title:"تكلّم مع Daly قبل ما تبدأ",line:"اكتب رقمك وجاوب على أربعة أسئلة سريعة. وإذا كان Fullback يناسب شركتك، تختار الموعد من هنا. ونرسل لك أيضاً رابط التطبيق على واتساب، ونرد على أسئلتك هناك.",send:"التالي"},
  book:"تفضّل نشرح لك التطبيق أولاً؟",bookl:"تجتمع مع Daly من إدارة Fullback. جاوب على أربعة أسئلة سريعة، وإذا كان يناسب شركتك تختار الموعد.",go:"احجز اجتماعاً",skip:"لا، شكراً",
  s:"سؤال ",of:" من 4",
  need:["كيف تبي Fullback يساعدك؟",["followups","متابعة عملائي"],["team","متابعة شغل فريقي"],["both","الاثنين معاً"],["look","أتصفّح فقط"]],
  who:["أي وصف ينطبق عليك؟",["owner","أنا صاحب الشركة أو مديرها"],["team","نحن فريق من شخصين أو أكثر"],["other","غير ذلك"]],
  web:["ما إيميل شركتك أو موقعها؟","name@company.com","التالي","ما عندي إيميل ولا موقع للشركة","اكتب إيميل الشركة أو موقعها، مثل company.com."],
  pay:["سعر Fullback يبدأ من 54 دولار شهرياً. إذا ناسب شركتك، هل أنت جاهز تبدأ؟",["yes","نعم"],["no","ليس الآن"]],
  ok:"اختر موعدك مع Daly",okl:"تتعرّفون على Fullback معاً، والمثال شركتك أنت.",okb:"شوف المواعيد المتاحة",
  start:"تقدر تبدأ الآن",startl:"الباقات الشهرية تبدأ بـ 7 أيام مجاناً. ألغِ قبل اليوم الثامن وما تدفع شيئاً.",startb:"شوف الباقات",
  no:"شكراً لك، وصلتنا إجاباتك.",nol:"رابط التطبيق يصلك على واتساب، وتقدر تسألنا هناك عن أي شيء."}}[L];
if(!T)return;
var FREE=/^(gmail|googlemail|yahoo|ymail|hotmail|outlook|live|msn|icloud|me|mac|aol|gmx|proton|protonmail|orange|wanadoo|free|sfr|neuf|laposte|bbox|numericable|skynet|bluewin|videotron)\./;
var asked=false;
function log(kind,choice,text){try{window.fbVisit.send(kind,choice,text)}catch(e){}}
function el(t,c,x){var e=d.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
/* "Book a meeting" on the page: the same form, with words that say what happens next */
d.addEventListener("click",function(e){
  var a=e.target.closest&&e.target.closest("[data-fb-meet]");if(!a)return;
  asked=true;d.dispatchEvent(new CustomEvent("fb:meet",{detail:T.form}));
});
function gate(host){
  var g=el("div","fbm"),A={};g.setAttribute("role","group");host.insertBefore(g,asked?host.querySelector(".fbd-done"):null);
  function screen(h,l){
    g.textContent="";if(l)g.appendChild(el("p","fbm-l",l));
    var t=el("h3","",h);t.tabIndex=-1;g.appendChild(t);var o=el("div","fbm-o");g.appendChild(o);t.focus({preventScroll:true});
    /* a shorter screen can leave the next question above the view, under the page header */
    if(L==="ar")setTimeout(function(){var y=t.getBoundingClientRect();if(y.top<90||y.bottom>innerHeight)g.scrollIntoView({block:"center"})},0);return o;
  }
  function button(o,x,main,f){var b=el("button","fbm-b"+(main?" fbm-m":""),x);b.type="button";b.addEventListener("click",f);o.appendChild(b);return b}
  function link(o,x,href){var a=el("a","fbm-b fbm-m",x);a.href=href;o.appendChild(a);return a}
  function ask(n,key,next){
    var q=T[key],o=screen(q[0],T.s+n+T.of);
    q.slice(1).forEach(function(c){button(o,c[1],false,function(){A[key]=c[0];log("gate",key+"="+c[0]);next()})});
  }
  function web(){
    var q=T.web,o=screen(q[0],T.s+3+T.of),i=el("input"),e=el("p","fbd-err");
    i.type="text";i.maxLength=120;i.placeholder=q[1];i.setAttribute("aria-label",q[0]);i.autocapitalize="none";i.spellcheck=false;i.inputMode="email";if(L==="ar")i.dir="ltr";
    e.setAttribute("role","alert");e.hidden=true;o.appendChild(i);
    function go(){
      var v=i.value.trim().toLowerCase(),m=/^[^@\s]+@([^@\s]+\.[a-z]{2,})$/.exec(v),site=/^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/\S*)?$/.test(v);
      if(m?FREE.test(m[1]):!site){e.textContent=q[4];e.hidden=false;i.focus();return}
      A.web=v;log("gate","web=yes");ask(4,"pay",end);
    }
    button(o,q[2],true,go);button(o,q[3],false,function(){A.web="";log("gate","web=no");ask(4,"pay",end)});g.appendChild(e);
    i.addEventListener("keydown",function(k){if(k.key==="Enter"){k.preventDefault();go()}});
  }
  function end(){
    var ok=A.need!=="look"&&A.who!=="other"&&!!A.web&&A.pay==="yes",o,a;
    log(ok?"gate_pass":"gate_no","need="+A.need+" who="+A.who+" web="+(A.web?"yes":"no")+" pay="+A.pay,A.web?"Email or website: "+A.web:"");
    if(ok){
      o=screen(T.ok);g.insertBefore(el("p","",T.okl),o);
      /* the visit id ties the booking to the lead, no name or number in the address */
      a=link(o,T.okb,MEET+"?utm_source=fullbackapp"+(window.fbVisit?"&utm_content="+encodeURIComponent(fbVisit.id):""));
      a.target="_blank";a.rel="noopener";a.addEventListener("click",function(){log("calendly","gate")});
    }else if(A.pay==="yes"){
      o=screen(T.start);g.insertBefore(el("p","",T.startl),o);link(o,T.startb,"#pricing").setAttribute("data-cta","meet_plans");
    }else{screen(T.no);g.appendChild(el("p","",T.nol))}
  }
  function start(){log("gate_open",asked?"asked":"after_form");ask(1,"need",function(){ask(2,"who",web)});g.scrollIntoView({block:"center"})}
  if(asked)start();
  else{var o=screen(T.book);g.insertBefore(el("p","",T.bookl),o);button(o,T.go,true,start);button(o,T.skip,false,function(){log("gate","skip");g.remove()});host.querySelector(".fbd-done").scrollIntoView({block:"center"})}
}
d.addEventListener("fb:sent",function(e){if(e.target.querySelector&&!e.target.querySelector(".fbm"))gate(e.target)});
})();
