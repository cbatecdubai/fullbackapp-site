/* "See it with your own business" (new look, 23 Dec 2026): one question at a time with big choices, and a phone that turns into the
   visitor's own app with sample customers of their trade. Nothing is sent from here: demo-form.js reads window.fbYours and puts the
   answers on the request. The same demo opens again from its link (/#yours?co=..&t=..&s=..); the part after # never leaves the browser.
   Put <div data-fb-yours></div> where it goes. */
(function(){
var L=(document.documentElement.lang||"en").slice(0,2).toLowerCase();if(!/^(en|fr|ar)$/.test(L))L="en";
var UI={
en:{q:["What kind of business do you run?","Which one hurts your business most?","What is your business called?"],find:"Dentist, roofing, café",wipe:"Clear",all:"All {n} trades",own:"Use “{q}”",ownSub:"Your own words are fine. The app follows them.",about:"Asks about: {o}",call:"{n} {w} to call",cal:"Calendar",week:"4 bookings in 7 days",three:"Three things it does for you. Tap one to see it.",
 sub:["Type it or tap it, and see the app for your kind of business.","We show you the screen that helps.","It goes on your app, with your initials as the logo."],step:"Step {a} of {b}",back:"Back",next:"Show me my app",skip:"Skip the name",
 coPh:"Your business name",yours:"Your business",other:"What do you do, in a few words?",otherPh:"For example: I sell boats",
 end:"This is {co} on Fullback.",endNo:"This is your app.",endTap:"Every button on the phone works. Try one.",start:"Start my 7 days free",free:"Then $54 a month for up to 3 people. You add a card to start. It is charged on day 8, and you can cancel before that.",safe:"Your customers’ details stay yours. Ask us for a full copy any time.",leave:"Send me this on WhatsApp",again:"Change my answers",
 today:"Today",deals:"Deals",ask:"Ask",hello:"Your day",count:["Nobody left to call","1 customer to call","2 customers to call","{n} customers to call"],waiting:"Waiting on you",late:"2 days late",planned:"Planned for today",write:"Write it for me",
 asked:"Write a follow-up for {n}",can:"You read it, change it and send it yourself.",doit:"Call {f} today",done:"Done. {f} is on your list for today.",back2:"Back to Today",clear:"Nobody is waiting on you.",
 src:"Where your leads come from",last:"Newest leads",ref:"Referrals",note:"Sample {w}. In your app you see your own.",tap:"Watch it change as you answer."},
fr:{q:["Quelle est votre activité ?","Qu’est-ce qui vous pose le plus problème ?","Comment s’appelle votre entreprise ?"],find:"Dentiste, toiture, café",wipe:"Effacer",all:"Voir les {n} métiers",own:"Utiliser « {q} »",ownSub:"Vos mots suffisent. L’aperçu s’adapte.",about:"Demande : {o}",call:"{n} {w} à appeler",cal:"Agenda",week:"4 rendez-vous sur 7 jours",three:"Trois choses que l’appli fait pour vous. Touchez pour voir.",
 sub:["Tapez votre métier ou choisissez-le, et voyez votre appli.","On vous montre l’écran qui vous aide.","Le nom s’affiche sur votre application, avec vos initiales en logo."],step:"Étape {a} sur {b}",back:"Retour",next:"Voir mon application",skip:"Continuer sans nom",
 coPh:"Le nom de votre entreprise",yours:"Votre entreprise",other:"Votre activité, en quelques mots",otherPh:"Par exemple : je vends des bateaux",
 end:"Voici {co} sur Fullback.",endNo:"Voici votre application.",endTap:"Tous les boutons du téléphone marchent. Essayez-en un.",start:"Commencer mes 7 jours gratuits",free:"Ensuite 54 $ par mois, jusqu’à 3 personnes. Vous ajoutez une carte pour commencer. Le premier paiement a lieu le 8e jour, et vous pouvez annuler avant.",safe:"Les données de vos clients restent à vous. Demandez-nous une copie complète quand vous voulez.",leave:"Recevoir mon aperçu sur WhatsApp",again:"Modifier mes réponses",
 today:"Aujourd’hui",deals:"Affaires",ask:"Assistant",hello:"Votre journée",count:["Plus personne à appeler","1 client à appeler","2 clients à appeler","{n} clients à appeler"],waiting:"En attente de votre réponse",late:"2 jours de retard",planned:"Prévu aujourd’hui",write:"Préparer le message",
 asked:"Rédige une relance pour {n}",can:"Vous relisez, vous corrigez, et c’est vous qui envoyez.",doit:"Appeler {f} aujourd’hui",done:"C’est noté. {f} est dans votre liste du jour.",back2:"Retour à la journée",clear:"Plus personne ne vous attend.",
 src:"D’où viennent vos prospects",last:"Derniers prospects",ref:"Recommandation",note:"Exemples de {w}. Dans votre application, vous voyez les vôtres.",tap:"Regardez-la changer à chaque réponse."},
ar:{q:["وش نشاطك؟","وش أكثر شيء يكلّفك؟","ما اسم شركتك؟"],find:"أسنان، تكييف، مخبز",wipe:"مسح",all:"كل المجالات ({n})",own:"استخدم «{q}»",ownSub:"اكتبها بكلماتك، والتطبيق يتغير معها.",about:"يسأل عن: {o}",call:"كلّم {n} {w} اليوم",cal:"التقويم",week:"4 مواعيد خلال 7 أيام",three:"ثلاثة أشياء يسويها لك. اضغط على أي واحد وشوفه.",
 sub:["اكتب نشاطك أو اختره، وشوف التطبيق لنشاطك.","ونوريك كيف يساعدك التطبيق.","يظهر الاسم في تطبيقك، وأول حرف منه هو الشعار."],step:"الخطوة {a} من {b}",back:"رجوع",next:"اعرض تطبيقي",skip:"المتابعة بدون اسم",
 coPh:"اسم شركتك",yours:"شركتك",other:"مجال شركتك باختصار",otherPh:"مثلاً: أبيع قوارب",
 end:"هذا تطبيق {co}.",endNo:"هذا تطبيق شركتك.",endTap:"كل الأزرار في الجوال تعمل. جرّبها.",start:"ابدأ 7 أيام مجاناً",free:"بعدها 54 دولار شهرياً لثلاثة أشخاص. تضيف بطاقتك عشان تبدأ، والخصم في اليوم الثامن، وتقدر تلغي قبله.",safe:"بيانات عملائك تبقى لك، وتقدر تطلب نسخة كاملة منها في أي وقت.",leave:"أرسلوا لي هذا على واتساب",again:"تعديل إجاباتي",
 today:"اليوم",deals:"الصفقات",ask:"المساعد",hello:"يومك",count:["لا يوجد أحد تتصل به","عميل واحد تتصل به","عميلان تتصل بهما","{n} عملاء تتصل بهم"],waiting:"ينتظرون ردك",late:"متأخر يومين",planned:"متابعات اليوم",write:"جهّز لي الرسالة",
 asked:"اكتب رسالة متابعة لـ {n}",can:"تراجعها وتعدّل عليها وترسلها بنفسك.",doit:"اتصل بـ {f} اليوم",done:"تم. {f} في قائمتك اليوم.",back2:"الرجوع إلى اليوم",clear:"لا يوجد أحد ينتظر ردك.",
 src:"من وين يجيك العملاء",last:"أحدث العملاء",ref:"توصية",note:"{w} للتجربة فقط. في تطبيقك تشوف بياناتك أنت.",tap:"شوف كيف يتغير مع كل إجابة."}}[L];
var IC={find:"M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l5 5",x:"M6 6l12 12M18 6L6 18",more:"M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z",cal:"M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M8 14h3M13 14h3",src:"M5 20V10M12 20V4M19 20v-7",
plumb:"M14.7 6.3a4 4 0 0 0-5.4 5.2L3.5 17.3a2.1 2.1 0 0 0 3 3l5.8-5.8a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.4-.4-.4-2.4z",hvac:"M12 3v18M4.2 7.500l15.600 9M19.800 7.500l-15.600 9M9.500 4.500L12 7l2.500-2.500M9.500 19.500L12 17l2.500 2.500",elec:"M13 3L5 13.500h6L10 21l9-11h-6.500z",pest:"M12 8a4 4 0 0 1 4 4v4a4 4 0 0 1-8 0v-4a4 4 0 0 1 4-4zM9.500 8.500a2.500 2.500 0 0 1 5 0M12 8v12M8 12H4M8 16l-3.500 2M16 12h4M16 16l3.500 2M9 5L7.500 3M15 5l1.500-2",roof:"M3 12l9-8 9 8M6 10v10h12V10M9 20v-6h6v6",garden:"M12 21v-9M12 12C12 7 8 5 4 5c0 5 3 7 8 7zM12 15c0-4 3-6 8-6 0 4-3 6-8 6z",solar:"M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2",build:"M4 17h16v3H4zM6 17a6 6 0 0 1 12 0M10 11V7h4v4",
vet:"M12 20c-3 0-5-1.500-5-3.500S9.500 12 12 12s5 2.500 5 4.500S15 20 12 20zM5.500 11.500h.01M9 7h.01M15 7h.01M18.500 11.500h.01",barber:"M8 4h8v16H8zM8 9l8-4M8 14l8-4M8 19l8-4M6 4h12M6 20h12",gym:"M3 10v4M6 7v10M6 12h12M18 7v10M21 10v4",garage:"M4 16v-4l2-5.500h12l2 5.500v4M4 12h16M3.500 16h17v3h-3v-3M6.500 16v3h-3v-3M7.500 14h.01M16.500 14h.01",cars:"M8 14a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM11 13l8 8M16 18l2-2M8 10h.01",cater:"M3 18h18M5 18a7 7 0 0 1 14 0M12 11V8M10 8h4",event:"M4 8h4l2-3h4l2 3h4v11H4zM12 17a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7z",
account:"M6 3h12v18H6zM9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01",law:"M12 4v16M7 20h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z",insure:"M12 3l8 3v6c0 4.500-3.500 7.500-8 9-4.500-1.500-8-4.500-8-9V6zM9 12l2 2 4-4",agency:"M4 10v4h3l7 4V6l-7 4zM17.500 9.500a4 4 0 0 1 0 5",it:"M4 5h16v11H4zM9 20h6M12 16v4",consult:"M4 8h16v11H4zM9 8V5h6v3M4 13h16M12 12v2",staff:"M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM3 20c0-3.500 2.500-6 6-6s6 2.500 6 6M16 5a3 3 0 0 1 0 6M18 14c2 1 3 3 3 6",shop:"M5 8h14l1 12H4zM9 8V6a3 3 0 0 1 6 0v2",whole:"M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8",school:"M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5",travel:"M3 13l18-8-5 16-4-7z",move:"M3 6h11v10H3zM14 10h4l3 3v3h-7M7 19a1.500 1.500 0 1 0 0-3 1.500 1.500 0 0 0 0 3zM17 19a1.500 1.500 0 1 0 0-3 1.500 1.500 0 0 0 0 3z",home:"M14.7 6.3a4 4 0 0 0-5.4 5.2L3.5 17.3a2.1 2.1 0 0 0 3 3l5.8-5.8a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.4-.4-.4-2.4z",clean:"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16v4M17 18h4M5 4v3M3.500 5.500h3",estate:"M4 11l8-7 8 7M6 9.500V20h12V9.500M10 20v-5h4v5",
clinic:"M9 4h6v5h5v6h-5v5H9v-5H4V9h5z",dent:"M12 5.500c-1.500-1.500-3-2-4.500-2C5 3.500 4 5.500 4 8c0 3 1.500 4 2 7s1 5.500 2.500 5.500S10 15 12 15s2 5.500 3.500 5.500S17.500 18 18 15s2-4 2-7c0-2.500-1-4.500-3.500-4.500-1.500 0-3 .5-4.500 2z",beauty:"M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.500 7.500L20 18M8.500 16.500L20 6",
auto:"M4 16v-4l2-5.500h12l2 5.500v4M4 12h16M3.500 16h17v3h-3v-3M6.500 16v3h-3v-3M7.500 14h.01M16.500 14h.01",pro:"M4 8h16v11H4zM9 8V5h6v3M4 13h16M12 12v2",food:"M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21v-7M17 14c-2 0-3-2-3-5.500S15.500 3 17 3z",other:"M6 12h.01M12 12h.01M18 12h.01",
quotes:"M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5",words:"M4 20l1-4L16 5l3 3L8 19zM14 7l3 3",spread:"M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM16.500 14v5M14 16.500h5",ads:"M4 10v4h3l7 4V6l-7 4zM17.500 9.500a4 4 0 0 1 0 5",
customers:"M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM3 20c0-3.500 2.500-6 6-6s6 2.500 6 6M18 8v6M15 11h6",expert:"M5 13v-1a7 7 0 0 1 14 0v1M5 13h3v5H5zM16 13h3v5h-3zM19 18c0 2-2 3-5 3",both:"M4 12l5 5L20 6",
today:"M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",deals:"M4 5h4v14H4zM10 5h4v9h-4zM16 5h4v6h-4z",ask:"M4 5h16v11H10l-4 4v-4H4z",back:"M15 5l-7 7 7 7",go:"M9 5l7 7-7 7"};
function ico(k){var s=document.createElementNS("http://www.w3.org/2000/svg","svg"),p=document.createElementNS("http://www.w3.org/2000/svg","path");s.setAttribute("viewBox","0 0 24 24");s.setAttribute("aria-hidden","true");s.setAttribute("class","yic"+(k==="back"||k==="go"?" flip":""));p.setAttribute("d",IC[k]);s.appendChild(p);return s}
/* the trades live in trades-<lang>.js, made by build_finder.py: D[key]={n name, w what they call customers, f old family, c colour, s search words, st stages, p customers [name, want, amount, visit], m follow-up, k three [screen, problem, answer]} */
var D=null,OLD={home:"plumb",auto:"garage",pro:"account"},TOP=["clean","plumb","estate","dent","beauty","garage","food","account"],SLIPOF={today:"quotes",ask:"words",deals:"spread",src:"ads",cal:"cal"};
/* these exact words are read by YOURS_TRADE and YOURS_SLIP in lead-intake/first_touch.py: change both in the same run */
var ENG={quotes:"quotes nobody follows up",words:"does not know what to write",spread:"leads spread everywhere",ads:"cannot tell which ads work",cal:"visits and appointments get mixed up",more:"more customers",fast:"answer faster",time:"time back",team:"see what the team does",
 home:"Plumbing, AC, electrical",clean:"Cleaning, pest control",estate:"Real estate",clinic:"Clinic, dentist",beauty:"Salon, spa, barber",auto:"Garage, car sales, rental",pro:"Accounting, law, consulting",food:"Restaurant, catering",other:"Something else"};
/* what they need: read by the private page and the request (first_touch.py reads "Needs:") */
var NEED={en:["What would help you most?","You can have both.",[["customers","More customers"],["expert","An expert to do the work"],["both","Both"]]],
fr:["Qu’est-ce qui vous aiderait le plus ?","Vous pouvez choisir les deux.",[["customers","Plus de clients"],["expert","Un expert qui fait le travail"],["both","Les deux"]]],
ar:["وش أكثر شيء يفيدك؟","تقدر تختار الاثنين.",[["customers","عملاء أكثر"],["expert","خبير يشتغل معك"],["both","الاثنان معاً"]]]}[L];
var X={en:{exp:"Your expert",on:"A real person on our team. A separate service.",give:"Give a task",tasks:["Call back {n}","Answer my new leads","Book my appointments"],given:"On your expert’s list.",result:"You see the result here.",grow:"Get new customers",soon:"Coming in the next app update",see:"See how",say:"You say what you want to sell more of. Three ads are written for you, and you choose one.",ads:["Google: people searching for it now","Instagram and Facebook: people near you","WhatsApp: customers you already had"],money:"You pay the ad platform directly.",wExp:"You give the task. A real person does it, and you see the result. The expert is a separate service, not part of Basic or Premium.",wGrow:"One sentence from you, three ads ready to choose from."},
fr:{exp:"Votre expert",on:"Une vraie personne de notre équipe. Un service à part.",give:"Confier une tâche",tasks:["Rappeler {n}","Répondre à mes nouveaux prospects","Prendre mes rendez-vous"],given:"C’est dans la liste de votre expert.",result:"Vous voyez le résultat ici.",grow:"Trouver de nouveaux clients",soon:"Dans la prochaine mise à jour",see:"Voir comment",say:"Vous dites ce que vous voulez vendre davantage. Trois publicités sont rédigées pour vous, et vous en choisissez une.",ads:["Google : ceux qui cherchent en ce moment","Instagram et Facebook : les gens près de chez vous","WhatsApp : vos anciens clients"],money:"Vous payez la plateforme publicitaire directement.",wExp:"Vous confiez la tâche. Une vraie personne la fait, et vous voyez le résultat. L’expert est un service à part, non compris dans Basic ou Premium.",wGrow:"Une phrase de vous, trois publicités prêtes à choisir."},
ar:{exp:"خبيرك",on:"شخص حقيقي من فريقنا. خدمة منفصلة.",give:"أعطه مهمة",tasks:["اتصل بـ {n}","رد على عملائي الجدد","رتّب مواعيدي"],given:"أُضيفت إلى قائمة خبيرك.",result:"تشوف النتيجة هنا.",grow:"عملاء جدد",soon:"في التحديث القادم للتطبيق",see:"شوف كيف",say:"اكتب وش تريد تبيع أكثر، ونكتب لك ثلاثة إعلانات تختار منها واحداً.",ads:["جوجل: ناس يبحثون عن خدمتك الآن","إنستغرام وفيسبوك: ناس قريبون منك","واتساب: عملاؤك السابقون"],money:"تدفع لمنصة الإعلانات مباشرة.",wExp:"تعطيه المهمة، وينفذها شخص حقيقي، وتشوف النتيجة. الخبير خدمة منفصلة عن الباقة الأساسية والمميزة.",wGrow:"جملة واحدة منك، وثلاثة إعلانات جاهزة تختار منها."}}[L];

var given={},A={co:"",t:"",o:"",s:"",g:"",n:""},view="today",cleared=false,touched=false;
function tidy(s,n){return String(s||"").replace(/[\r\n<>|]+/g," ").replace(/\s+/g," ").trim().slice(0,n)}
function el(tag,at,kids){var e=document.createElement(tag);for(var k in at||{}){if(k==="on")e.addEventListener("click",at.on);else if(at[k]!==null)e.setAttribute(k,at[k])}
 [].concat(kids===undefined?[]:kids).forEach(function(c){if(c)e.appendChild(typeof c==="string"?document.createTextNode(c):c)});return e}
function visit(k,c){try{window.fbVisit.send(k,c)}catch(e){}}
function calm(){return matchMedia("(prefers-reduced-motion:reduce)").matches}
function trade(){return D[A.t]||D.other}
/* the three that help this trade most, and the one they picked */
function kOf(s){return trade().k.filter(function(x){return SLIPOF[x[0]]===s})[0]}
function viewOf(s){for(var v in SLIPOF)if(SLIPOF[v]===s)return v;return""}
/* a person is called by first name, a company by its whole name: the follow-up already says which one it is */
function short(p){var f=p.split(" ")[0];return trade().m.indexOf(f)>-1&&trade().m.indexOf(p)<0&&f!=="The"?f:p}
function fill(s,p){return s.replace("{n}",p).replace("{f}",short(p))}
function initials(s,d){var w=s.match(/[A-Za-zÀ-ÿ\u0600-\u06ff0-9]+/g)||[d];
 /* Arabic: one letter, because two join into a word; skip "company", "clinic" and the like */
 if(/[\u0600-\u06ff]/.test(w[0])){var g=w.filter(function(x){return!/^(ال)?(مؤسسة|شركة|مجموعة|مكتب|مطعم|عيادة|عائلة|مركز|محل|صالون|مجمع|أم|أبو)$/.test(x)})[0]||w[0];return(/^ال./.test(g)?g.slice(2):g).charAt(0)}
 return w.filter(function(x,i){return!i||!/^(and|et|the)$/i.test(x)}).slice(0,2).map(function(x){return x.charAt(0)}).join("").toUpperCase()}
function link(){var q=["co","t","o","s","g","n"].filter(function(k){return A[k]}).map(function(k){return k+"="+encodeURIComponent(A[k])}).join("&");
 return location.origin+location.pathname.replace(/index\.html$/,"")+"#yours"+(q?"?"+q:"")}
/* "Get more customers" is in the app from version 1.4.29: live.py writes false here until the App Store has it */
var GROW=false;
window.fbYours={get:function(){var d=D&&D[A.t];return{co:A.co,touched:touched,trade:d?ENG[d.f]+(A.o?" ("+A.o+")":A.t!=="other"&&D[A.t].en?" ("+D[A.t].en+")":""):"",slip:A.s?ENG[A.s]:"",goal:A.g?ENG[A.g]:"",raw:{t:A.t,o:A.o,s:A.s,g:A.g},needs:A.n,link:link()}},
 need:function(n){A.n=A.n&&A.n!==n?"both":n}};
/* the visitor's own money, from the clock of their device: sample prices only, never our plans */
var MONEY=(function(){var z="";try{z=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(e){}
 var m={"Asia/Dubai":["AED",3.67],"Asia/Muscat":["OMR",.385],"Asia/Riyadh":["SAR",3.75],"Asia/Qatar":["QAR",3.64],"Asia/Kuwait":["KWD",.307],"Asia/Bahrain":["BHD",.376],"Asia/Amman":["JOD",.71],"Africa/Cairo":["EGP",48],"Africa/Casablanca":["MAD",10],"Africa/Algiers":["DZD",130],
  "Europe/London":["GBP",.8],"Europe/Zurich":["CHF",.9],"Europe/Stockholm":["SEK",10],"Europe/Oslo":["NOK",10],"Europe/Copenhagen":["DKK",7],"Europe/Warsaw":["PLN",4],"Europe/Prague":["CZK",22],"Europe/Budapest":["HUF",350],"Europe/Bucharest":["RON",4.5],"Europe/Istanbul":["USD",1],"Europe/Moscow":["USD",1],"Europe/Kiev":["USD",1],"Europe/Kyiv":["USD",1],
  "America/Toronto":["CAD",1.4],"America/Montreal":["CAD",1.4],"America/Vancouver":["CAD",1.4],"America/Edmonton":["CAD",1.4],"America/Winnipeg":["CAD",1.4],"America/Halifax":["CAD",1.4],"Asia/Kolkata":["INR",80],"Asia/Singapore":["SGD",1.3]}[z];
 if(!m)m=L==="ar"&&!/^(Europe|America|Australia)\//.test(z)?["AED",3.67]:L==="fr"&&!/^(America|Australia)\//.test(z)?["EUR",.9]:/^Australia\//.test(z)?["AUD",1.5]:/^Europe\//.test(z)?["EUR",.9]:["USD",1];
 var f;try{f=new Intl.NumberFormat(L==="ar"?"ar-u-nu-latn":L==="fr"?"fr-FR":m[0]==="GBP"?"en-GB":"en-US",{style:"currency",currency:m[0],currencyDisplay:"narrowSymbol",minimumFractionDigits:0,maximumFractionDigits:0})}catch(e){}
 /* a total is the sum of the amounts shown, so it always adds up */
 return function(){var t=0;Array.prototype.forEach.call(arguments,function(n){n*=m[1];if(m[1]!==1){var p=Math.pow(10,Math.max(0,Math.floor(Math.log(n)/Math.LN10)-1));n=Math.round(n/p)*p}t+=n});return f?f.format(t):"$"+Math.round(t)}})();
Array.prototype.forEach.call(document.querySelectorAll("[data-usd]"),function(e){e.textContent=MONEY.apply(null,e.getAttribute("data-usd").split(","))});
/* find a trade from whatever they type: any of the three languages, half a word, or a slip of the finger */
function plain(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[’'`.\-_/&,]+/g," ").replace(/(^|\s)ال(?=\S{3})/g,"$1").replace(/\s+/g," ").trim()}
function off(a,b){/* letters to change, two swapped letters count as one */
 var p=[],q=[],r,i,j;for(j=0;j<=b.length;j++)p[j]=j;for(i=1;i<=a.length;i++){r=[i];for(j=1;j<=b.length;j++){r[j]=Math.min(p[j]+1,r[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])r[j]=Math.min(r[j],q[j-2]+1)}q=p;p=r}return p[b.length]}
var EMPTY=/^(i|we|my|a|an|the|and|of|in|for|run|have|own|do|am|are|sell|company|business|service|services|je|nous|un|une|des|de|du|la|le|les|et|mon|ma|suis|fais|entreprise|societe|عندي|انا|نحن|شركه|محل|مكتب|موسسه|في|من)$/;
var INDEX=null;
/* where the French words start in each list: a word is shown only to people who read that language, everyone else sees the trade itself */
var FROM={"plumb":"plombier","hvac":"climatisation","elec":"électricien","clean":"nettoyage","pest":"antinuisibles","roof":"toiture","garden":"paysagiste","solar":"panneaux solaires","build":"bâtiment","estate":"agent immobilier","dent":"dentiste","clinic":"clinique","vet":"vétérinaire","beauty":"coiffeur","barber":"barbier","gym":"salle de sport","garage":"garagiste","cars":"vente de voitures","food":"boulangerie","cater":"traiteur","event":"événementiel","account":"comptable","law":"avocat","insure":"assurance","agency":"agence marketing","it":"informatique","consult":"conseil","staff":"recrutement","shop":"boutique en ligne","whole":"grossiste","school":"école","travel":"agence de voyage","move":"déménagement"};
function mine(k,w){var S=D[k].s,i=S.indexOf(w);return i<0||(/[\u0600-\u06ff]/.test(w)?"ar":i>=S.indexOf(FROM[k])?"fr":"en")===L}
function index(){INDEX=[];Object.keys(D).forEach(function(k,i){if(k==="other")return;[D[k].n].concat(D[k].s).forEach(function(w,n){var p=plain(w);INDEX.push({k:k,w:w,p:p,v:p.split(" "),n:n,i:i})})})}
function near(a,w){/* one typed word against one known word: 0 is best, 9 is no */
 if(w===a)return 0;if(w.indexOf(a)===0)return 1;if(a.length>3&&a.indexOf(w)===0&&w.length>3)return 1.5;
 if(a.length<4)return 9;var m=a.length>8?3:a.length>6?2:1,d=Math.min(off(a,w),w.length>a.length?off(a,w.slice(0,a.length)):9);
 if(d<=m&&(a[0]===w[0]||d===1))return 2+d*.5;if(a.length>4&&w.indexOf(a)>0)return 3;return 9}
function find(text){var q=plain(text),best={};if(!q)return[];if(!INDEX)index();
 var words=q.split(" ").filter(function(x){return!EMPTY.test(x)});if(!words.length)words=[q];
 INDEX.forEach(function(e){var s;
  if(e.p===q)s=0;else if(e.p.indexOf(q)===0)s=.5;
  else{var hit=0,sum=0;words.forEach(function(a){var b=9;e.v.forEach(function(w){if(EMPTY.test(w))return;b=Math.min(b,near(a,w))});if(b<9){hit++;sum+=b}});
   if(!hit)return;s=1+sum/hit+(words.length-hit)*2+(e.v.length>hit?.3*(e.v.length-hit):0)}
  s+=e.n?.05:0;if(!(e.k in best)||s<best[e.k].s)best[e.k]={k:e.k,w:e.w,s:s,i:e.i}});
 if(/^(i|we) sell |^(je|nous) vend|(^|\s)(ا|ن)?بيع\s/.test(q))delete best.travel;/* selling boats is not running boat trips */
 var r=Object.keys(best).map(function(k){return best[k]}).sort(function(a,b){return a.s-b.s||a.i-b.i});
 return r.filter(function(x){return r[0].s>1.2||x.s<3}).slice(0,4)}/* a clear answer is not mixed with guesses */
/* "I sell boats" -> "boats": what their customers ask for when the trade is not on our list */
function topic(s){return s.replace(/^(i|we)(\s*['’]?(re|m|am|are))?\s+(also\s+)?((sell|do|make|run|own|have|offer|provide|build|repair|rent|teach|fix|import|clean)\s+)?((a|an|the|some|my|our)\s+)?/i,"").replace(/^(je|j['’]|nous)\s*(vends|vendons|fais|faisons|suis|sommes|loue|louons|répare|réparons|fabrique|fabriquons|propose|proposons|ai|avons)\s+((des|du|de la|de l['’]|les|le|la|un|une)\s+)?/i,"").replace(/^(أنا |نحن |إحنا )?(أبيع|نبيع|أسوي|نسوي|أقدم|نقدم|عندي|عندنا|أأجر|نأجر|أصنع|نصنع)\s+/,"").trim()||s}
function people(){var P=trade().p;if(A.t!=="other"||!A.o)return P;var o=topic(A.o);
 return P.map(function(p,i){return i?p:[p[0],UI.about.replace("{o}",function(){return o}),p[2],p[3]]})}
function mount(host,only,at){
 var head=el("div",{"class":"yh"}),bodyBox=el("div",{"class":"yy"}),tabs=el("div",{"class":"yt"}),
  phone=el("div",{"class":"yp",role:"group","aria-label":UI.endTap},[head,bodyBox,tabs]),why=el("p",{"class":"yw","aria-live":"polite"}),note=el("p",{"class":"yn"}),step=at||0,cards=[],end;
 function co(){return A.co||UI.yours}
 function go(v,by){view=v;draw(by);if(by)visit("yours_tap",v)}
 function who(p,sub,cls,extra){return el("div",{"class":"yc yrow "+(cls||"")},[el("i",{"class":"yav"},initials(p[0],"")),el("div",{},[el("b",{},p[0]),el("span",{},sub||p[1])]),extra])}
 function top(){head.replaceChildren(el("span",{"class":"yi"},A.co?initials(A.co,"F"):A.t?ico(A.t):"F"),el("div",{},[el("b",{dir:"auto"},co()),A.t?el("small",{dir:"auto"},A.t==="other"?topic(A.o)||"":trade().n):null]))}
 function draw(){
  note.textContent=UI.note.replace("{w}",trade().w);
  var d=trade(),P=people(),first=P[0],body=[];host.style.setProperty("--tc",d.c);
  if(view==="today"){
   body.push(el("div",{"class":"yday"},[el("span",{},UI.hello),el("b",{},UI.call.replace("{n}",cleared?3:4).replace("{w}",d.w))]));
   body.push(el("p",{"class":"ys r"},UI.waiting));
   body.push(cleared?el("div",{"class":"yc g"},el("b",{},UI.clear)):el("div",{"class":"yc r"},[el("div",{"class":"yrow"},[el("i",{"class":"yav"},initials(first[0],"")),el("div",{},[el("b",{},first[0]),el("span",{},first[1])]),el("em",{},UI.late)]),el("button",{type:"button","class":"yb",on:function(){go("ask",1)}},UI.write)]));
   if(GROW&&(A.n==="customers"||A.n==="both"))body.push(el("div",{"class":"yc yx"},[el("b",{},X.grow),el("span",{},X.soon),el("button",{type:"button","class":"yb",on:function(){go("grow",1)}},X.see)]));
   if(A.n==="expert"||A.n==="both")body.push(el("div",{"class":"yc yx"},[el("b",{},X.exp),el("span",{},X.on),el("button",{type:"button","class":"yb",on:function(){go("expert",1)}},X.give)]));
   body.push(el("p",{"class":"ys b"},UI.planned));
   (cleared?[first]:[]).concat(P.slice(1)).forEach(function(p,i){body.push(who(p,"","",el("strong",{},MONEY(p[2]))))});
  }else if(view==="ask"){
   body.push(el("p",{"class":"yq"},fill(UI.asked,first[0])));
   body.push(el("div",{"class":"ya"},[el("p",{},d.m.replace("{co}",function(){return A.co||"["+UI.coPh.toLowerCase()+"]"})),el("small",{},UI.can)]));
   body.push(cleared?el("div",{"class":"yok"},[el("p",{},fill(UI.done,first[0])),el("button",{type:"button","class":"yb",on:function(){go("today",1)}},UI.back2)]):
    el("button",{type:"button","class":"yb",on:function(){cleared=true;go("ask",1);var b=phone.querySelector(".yok button");if(b)b.focus({preventScroll:true})}},fill(UI.doit,first[0])));
  }else if(view==="expert"){
   body.push(el("p",{"class":"ys b"},X.give));
   X.tasks.forEach(function(k,i){k=k.replace("{n}",first[0]);body.push(given[i]?el("div",{"class":"yc g",role:"status"},[el("b",{},k),el("span",{},X.given+" "+X.result)]):
    el("button",{type:"button","class":"yc yk",on:function(){given[i]=1;go("expert",1);var b=phone.querySelector(".yk")||phone.querySelector(".yt button");if(b)b.focus({preventScroll:true})}},el("b",{},k)))});
  }else if(view==="grow"){
   body.push(el("p",{"class":"ys y"},X.soon));body.push(el("div",{"class":"ya"},el("p",{},X.say)));
   X.ads.forEach(function(k){k=k.split(/\s?: /);body.push(el("div",{"class":"yc b"},[el("b",{},k[0]),el("span",{},k[1])]))});
   body.push(el("p",{"class":"ynote"},X.money));
  }else if(view==="cal"){
   /* the next four working days on their own clock */
   var t=new Date(),f=new Intl.DateTimeFormat(L==="ar"?"ar-u-nu-latn-ca-gregory":L,{weekday:"long",day:"numeric",month:"short"}),n=0,free=[0,5,6];/* a day off somewhere among our visitors is never shown as a visit */
   body.push(el("div",{"class":"yday"},[el("span",{},UI.cal),el("b",{},UI.week)]));
   while(n<4){t.setDate(t.getDate()+1);if(free.indexOf(t.getDay())>-1||/^(11-(24|25|26|31)|0-1)$/.test(t.getMonth()+"-"+t.getDate()))continue;var p=P[n];
    body.push(el("p",{"class":"ys "+["b","y","g","b"][n]},f.format(t)));
    body.push(el("div",{"class":"yc yrow ycal"},[el("time",{},["10:00","09:00","15:30","11:00"][n]),el("div",{},[el("b",{},p[3]),el("span",{},p[0])])]));n++}
  }else if(view==="deals"){
   d.st.forEach(function(s,i){var c=i===0?[P[1],P[3]]:i===1?[P[0]]:[P[2]];body.push(el("p",{"class":"ys "+["b","y","g"][i]},[s,el("u",{},MONEY.apply(null,c.map(function(p){return p[2]})))]));c.forEach(function(p){body.push(who(p,"","",el("strong",{},MONEY(p[2]))))})});
  }else{
   var S=L==="ar"?["جوجل","واتساب","إنستغرام"]:["Google","WhatsApp","Instagram"];S.push(UI.ref);
   body.push(el("p",{"class":"ys b"},UI.src));
   body.push(el("div",{"class":"yc ybars"},[12,9,6,5].map(function(n,i){return el("div",{"class":"yr"},[el("span",{},[S[i],el("b",{},String(n))]),el("i",{},el("b",{style:"width:"+Math.round(n/12*100)+"%"}))])})));
   body.push(el("p",{"class":"ys y"},UI.last));P.slice(0,3).forEach(function(p,i){body.push(who(p,S[i]))});
  }
  top();bodyBox.textContent="";body.forEach(function(b){bodyBox.appendChild(b)});bodyBox.scrollTop=0;
  bodyBox.classList.remove("in");void bodyBox.offsetWidth;bodyBox.classList.add("in");
  tabs.textContent="";[["today",UI.today],["deals",UI.deals],["cal",UI.cal],["ask",UI.ask]].forEach(function(t){tabs.appendChild(el("button",{type:"button","aria-pressed":String(view===t[0]),on:function(){go(t[0],1)}},[ico(t[0]),t[1]]))});
  var s=d.k.filter(function(x){return x[0]===view})[0];why.textContent=view==="expert"?X.wExp:view==="grow"?X.wGrow:s&&A.t?s[2]+".":UI.tap;
 }
 function use(k){if(!touched){touched=true;visit("yours_start",k)}if(k!=="co"&&k!=="o")visit("yours_pick",k+":"+A[k])}
 if(only){host.textContent="";host.classList.add("only");host.appendChild(el("div",{"class":"ystage"},[phone,why,note]));return draw()}

 var name=el("input",{id:"yours-co",type:"text",maxlength:"60",autocomplete:"organization",placeholder:UI.coPh,dir:"auto","aria-label":UI.q[2],enterkeyhint:"done"}),timer=0,
  bar=el("div",{"class":"ybar"}),num=el("span",{"class":"ynum",role:"status"}),prev=el("button",{type:"button","class":"yback",on:function(){show(step-1,1)}},[ico("back"),UI.back]);
 name.value=A.co;function fit(){var n=name.value.length;name.style.fontSize=n>30?"16px":n>20?"18px":""}fit();name.addEventListener("blur",function(){name.scrollLeft=0});
 name.addEventListener("input",function(){A.co=tidy(name.value,60);fit();use("co");top();if(view==="ask")draw()});
 function soon(){clearTimeout(timer);timer=setTimeout(function(){show(step+1,1)},calm()?0:420)}
 function card(q,sub,kids){var c=el("div",{"class":"yq1"},[el("h3",{tabindex:"-1"},q),el("p",{"class":"ysub"},sub)].concat(kids));cards.push(c);return c}
 function group(key,rows,cls,then){var w=el("div",{"class":cls,role:"group"});
  rows.forEach(function(r){w.appendChild(el("button",{type:"button","data-k":r[0],"aria-pressed":String(A[key]===r[0]),on:function(){
   A[key]=r[0];use(key);Array.prototype.forEach.call(w.children,function(b){b.setAttribute("aria-pressed",String(b.getAttribute("data-k")===r[0]))});then(r)}},[ico(r[2]||r[0]),el("span",{},r[1])]))});return w}

 /* 1. their business: type it or tap it */
 var box=el("input",{id:"yours-t",type:"text",role:"combobox","aria-expanded":"false","aria-controls":"yours-l","aria-autocomplete":"list",maxlength:"60",autocomplete:"off",autocapitalize:"off",spellcheck:"false",placeholder:UI.find,dir:"auto","aria-label":UI.q[0],enterkeyhint:"go"}),
  list=el("div",{id:"yours-l","class":"yfound",role:"listbox","aria-label":UI.q[0]}),wipe=el("button",{type:"button","class":"ywipe","aria-label":UI.wipe,on:function(){box.value="";seek();box.focus()}},ico("x")),tilesBox=el("div",{}),all=false,on=0,rows=[];
 list.hidden=wipe.hidden=true;
 function pick(k,own){A.t=k;A.o=k==="other"?tidy(own,60):"";A.s="";cleared=false;given={};view="today";use("t");draw();problems();
  box.value=k==="other"?A.o:D[k].n;close();tiles();soon()}
 function close(){list.hidden=true;box.setAttribute("aria-expanded","false");box.removeAttribute("aria-activedescendant");tilesBox.hidden=false;wipe.hidden=!box.value}
 function bold(w){/* the part they have not typed yet is the part to read */
  var q=box.value.trim(),i=w.toLowerCase().indexOf(q.toLowerCase());return i!==0||!q?el("b",{},w):el("b",{},[el("u",{},w.slice(0,q.length)),w.slice(q.length)])}
 function mark(){Array.prototype.forEach.call(list.children,function(b,i){b.setAttribute("aria-selected",String(i===on))});box.setAttribute("aria-activedescendant","yours-l"+on)}
 function seek(){var q=box.value.trim();if(!q){rows=[];list.textContent="";return close()}
  rows=find(q).map(function(r){return{k:r.k,w:r.w,s:r.s}});on=0;list.textContent="";
  var sure=rows.length&&rows[0].s<4.6,own={k:"other",own:q};rows=sure?rows.concat(own):[own].concat(rows.slice(0,3));
  rows.forEach(function(r,i){var same=r.k!=="other"&&(!mine(r.k,r.w)||plain(r.w)===plain(D[r.k].n));
   list.appendChild(el("button",{type:"button",id:"yours-l"+i,role:"option",tabindex:"-1",on:function(){pick(r.k,r.own)}},[ico(r.k),
    el("span",{},r.own?[el("b",{dir:"auto"},UI.own.replace("{q}",function(){return q})),el("small",{},UI.ownSub)]:[bold(same?D[r.k].n:r.w.charAt(0).toUpperCase()+r.w.slice(1)),same?null:el("small",{},D[r.k].n)])]))});
  list.hidden=false;tilesBox.hidden=true;wipe.hidden=false;box.setAttribute("aria-expanded","true");mark()}
 box.addEventListener("input",function(){if(A.t){A.t="";A.o="";draw()}clearTimeout(timer);seek()});
 box.addEventListener("focus",function(){if(A.t)box.select()});
 box.addEventListener("keydown",function(e){if(list.hidden){if(e.key==="Enter"&&A.t){e.preventDefault();show(step+1,1)}return}
  if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();on=(on+(e.key==="ArrowDown"?1:rows.length-1))%rows.length;mark()}
  else if(e.key==="Enter"){e.preventDefault();pick(rows[on].k,rows[on].own)}else if(e.key==="Escape"){box.value="";seek()}});
 function tiles(){var keys=all?Object.keys(D).filter(function(k){return k!=="other"}).sort(function(a,b){return D[a].n.localeCompare(D[b].n,L)}):A.t&&A.t!=="other"&&TOP.indexOf(A.t)<0?[A.t].concat(TOP.slice(0,7)):TOP;
  var g=el("div",{"class":"ytiles",role:"group","aria-label":UI.q[0]},keys.map(function(k){return el("button",{type:"button","data-k":k,"aria-pressed":String(A.t===k),on:function(){pick(k)}},[ico(k),el("span",{},D[k].n)])}));
  if(!all)g.appendChild(el("button",{type:"button","class":"ymore",on:function(){all=true;tiles();var b=tilesBox.querySelector("button");if(b)b.focus({preventScroll:true})}},[ico("more"),el("span",{},UI.all.replace("{n}",Object.keys(D).length-1))]));
  tilesBox.replaceChildren(g)}
 box.value=A.t==="other"?A.o:A.t?D[A.t].n:"";tiles();
 card(UI.q[0],UI.sub[0],[el("div",{"class":"yfind"},[ico("find"),box,wipe]),list,tilesBox]);

 /* 2. the three problems of that trade; the phone opens the screen that answers it */
 var q2=el("div",{});
 function problems(){q2.replaceChildren(group("s",trade().k.map(function(x){return[SLIPOF[x[0]],x[1],x[0]]}),"yrows",function(r){cleared=false;go(r[2]);soon()}))}
 problems();card(UI.q[1],UI.sub[1],[q2]);
 if(GROW)card(NEED[0],NEED[1],[group("n",NEED[2],"yrows",function(r){go(r[0]==="both"?"today":r[0]==="customers"?"grow":"expert");soon()})]);
 var nf=el("form",{"class":"yname"},[name,el("button",{type:"submit","class":"btn"},UI.next),el("button",{type:"button","class":"yz",on:function(){name.value=A.co="";fit();draw();show(cards.length,1)}},UI.skip)]);
 nf.addEventListener("submit",function(e){e.preventDefault();name.blur();show(cards.length,1)});
 card(UI.q[2],UI.sub[2],[nf]);
 var et=el("h3",{tabindex:"-1"}),ew=el("p",{"class":"ysub"}),feat=el("div",{"class":"yfeat",role:"group"});
 end=el("div",{"class":"yq1 yend"},[el("span",{"class":"yi ybig"}),et,ew,feat,el("a",{"class":"btn",href:"#pricing","data-cta":"yours_plans"},UI.start),el("p",{"class":"yfree"},UI.free),el("p",{"class":"yfree ysafe"},UI.safe),el("a",{"class":"yz",href:"#demo","data-cta":"yours_link"},UI.leave),el("button",{type:"button","class":"yz yagain",on:function(){show(0,1)}},UI.again)]);
 function features(){feat.replaceChildren.apply(feat,trade().k.map(function(x){return el("button",{type:"button","aria-pressed":String(view===x[0]),on:function(){cleared=false;go(x[0],1);
   Array.prototype.forEach.call(feat.children,function(b,i){b.setAttribute("aria-pressed",String(trade().k[i][0]===x[0]))});
   var r=phone.getBoundingClientRect();if(r.top<-r.height*.3||r.bottom>innerHeight+r.height*.3)phone.scrollIntoView({block:"center",behavior:calm()?"auto":"smooth"})}},[ico(x[0]),el("span",{},[el("small",{},x[1]),el("b",{},x[2])])])}))}
 function show(i,by){
  clearTimeout(timer);step=Math.max(0,Math.min(cards.length,i));var last=step===cards.length;
  cards.concat(end).forEach(function(c,k){c.hidden=k!==step});host.classList.toggle("done",last);host.classList.toggle("first",!step&&!last);
  bar.textContent="";cards.forEach(function(c,k){bar.appendChild(el("i",{"class":k<step?"on":k===step?"now":""}))});
  num.textContent=last?"":UI.step.replace("{a}",step+1).replace("{b}",cards.length);prev.hidden=last;prev.style.visibility=step?"visible":"hidden";
  if(last){et.textContent="";var p=UI.end.split("{co}");if(!A.co)et.textContent=UI.endNo;else{et.appendChild(document.createTextNode(p[0]));et.appendChild(el("bdi",{},co()));et.appendChild(document.createTextNode(p[1]))}
   ew.textContent=UI.three;var b=end.firstChild;b.textContent="";b.appendChild(A.co?document.createTextNode(initials(A.co,"F")):ico(A.t||"other"));view=viewOf(A.s)||"today";draw();features();if(by)visit("yours_pick","done:1")}
  if(by){var c=last?end:cards[step],h=c.querySelector("h3");if(c===cards[cards.length-1]&&matchMedia("(pointer:fine)").matches)name.focus({preventScroll:true});else h.focus({preventScroll:true});
   var r=host.getBoundingClientRect();if(r.top<60||r.top>innerHeight*.6)host.scrollIntoView({block:"start",behavior:calm()?"auto":"smooth"})}
 }
 host.textContent="";
 var topline=el("div",{"class":"ytop"},[prev,bar,num]),q=el("div",{"class":"ycard"},[topline].concat(cards,end)),stage=el("div",{"class":"ystage"},[phone,why,note]);
 host.appendChild(q);host.appendChild(stage);
 draw();show(step);
}
/* the trades arrive in their own small file, one language only */
var waits=[],here=(document.currentScript||{}).src||"";
function ready(f){if(D)f();else waits.push(f)}
window.fbTrades=function(d){D=d;waits.splice(0).forEach(function(f){f()})};
(function(){var s=document.createElement("script");s.src=here.replace(/yours[\w-]*\.js/,"trades-"+L+".js");s.onerror=function(){var h=document.querySelector("[data-fb-yours]"),b=h&&h.closest("section");if(b)b.hidden=true};document.head.appendChild(s)})();
function known(t){return OLD[t]||(D[t]?t:"")}
/* the private page (my.js): the phone alone, filled from what they already told us */
window.fbYours.show=function(host,d){ready(function(){["co","t","o","s","g"].forEach(function(k){A[k]=tidy(d[k],60)});A.t=known(A.t);A.n=NEED[2].some(function(x){return x[0]===d.needs})?d.needs:"";if(!GROW)A.n=/^(expert|both)$/.test(A.n)?"expert":"";
 view=A.n?"today":viewOf(A.s)||"today";mount(host,true)})};
function boot(){
 var h=document.querySelector("[data-fb-yours]");if(!h)return;
 var m=/^#yours\?(.*)$/.exec(location.hash);
 if(m){var q=new URLSearchParams(m[1]);A.co=tidy(q.get("co"),60);A.t=known(q.get("t"));if(A.t==="other")A.o=tidy(q.get("o"),60);
  if(viewOf(q.get("s"))){A.s=q.get("s");view=viewOf(A.s)}
  if(/^(more|fast|time|team)$/.test(q.get("g")))A.g=q.get("g");if(NEED[2].some(function(x){return x[0]===q.get("n")}))A.n=q.get("n");if(!GROW)A.n=/^(expert|both)$/.test(A.n)?"expert":"";touched=!!(A.co||A.t)}
 mount(h,false,touched?9:0);if(m){var y=document.getElementById("yours");if(y)y.scrollIntoView()}
}
ready(function(){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot()});
/* A tap while the page is still gliding can lose the jump on iPhone: if the page has not moved a moment later, go there. */
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a||a.hash.length<2)return;
 setTimeout(function(){if(e.defaultPrevented)return;var t=document.getElementById(a.hash.slice(1)),y=scrollY;if(!t)return;
  setTimeout(function(){if(Math.abs(scrollY-y)<4&&Math.abs(t.getBoundingClientRect().top)>innerHeight*.5)t.scrollIntoView()},160)},260)});
})();
