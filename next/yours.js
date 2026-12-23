/* "See it with your own business" (23 Dec 2026, Daly's walkthrough /v/24373): the visitor types the business name, picks the trade and
   what slips through, and a phone on the page turns into their own app at once, with sample customers of their trade. Nothing is sent
   from here: demo-form.js reads window.fbYours and puts the answers on the request. The same demo opens again from its link
   (/#yours?co=..&t=..&s=..&g=..); the part after # never leaves the browser. Put <div data-fb-yours></div> where it goes. */
(function(){
var L=(document.documentElement.lang||"en").slice(0,2).toLowerCase();if(!/^(en|fr|ar)$/.test(L))L="en";
var UI={
en:{co:"Your business name",coPh:"Type it and watch the phone",yours:"Your business",trade:"What do you do?",pick:"Choose one",other:"In a few words",otherPh:"For example: I sell boats",
 slip:"What slips through today?",goal:"What do you want most?",today:"Today",deals:"Deals",ask:"Ask",waiting:"Waiting on you",late:"2 days late",planned:"Planned for today",write:"Write it for me",
 asked:"Write a follow-up for {n}",can:"You read it, change it and send it yourself.",doit:"Do it: call {f} today",done:"Done. {f} is on your list for today.",back:"Back to Today",clear:"Nobody is waiting on you.",
 src:"Where your leads come from",note:"Sample customers. In your app these are your own.",start:"I like it. Start 7 days free",leave:"Not yet? Get my page on WhatsApp",tap:"Tap the phone. It works."},
fr:{co:"Le nom de votre entreprise",coPh:"Écrivez-le et regardez le téléphone",yours:"Votre entreprise",trade:"Que faites-vous ?",pick:"Choisissez",other:"En quelques mots",otherPh:"Par exemple : je vends des bateaux",
 slip:"Qu’est-ce qui vous échappe aujourd’hui ?",goal:"Que voulez-vous en priorité ?",today:"Aujourd’hui",deals:"Affaires",ask:"Assistant",waiting:"On vous attend",late:"2 jours de retard",planned:"Prévu aujourd’hui",write:"Rédige pour moi",
 asked:"Rédige une relance pour {n}",can:"Vous relisez, vous corrigez, et c’est vous qui envoyez.",doit:"Appeler {f} aujourd’hui",done:"C’est noté. {f} est dans votre liste du jour.",back:"Retour à la journée",clear:"Plus personne ne vous attend.",
 src:"D’où viennent vos prospects",note:"Clients d’exemple. Dans votre application, ce sont les vôtres.",start:"Ça me plaît. 7 jours gratuits",leave:"Pas encore ? Recevoir ma page sur WhatsApp",tap:"Touchez le téléphone, il répond."},
ar:{co:"اسم شركتك",coPh:"اكتبه وشوف الجوال",yours:"شركتك",trade:"وش مجال شغلك؟",pick:"اختر",other:"بكلمتين",otherPh:"مثلاً: أبيع قوارب",
 slip:"وش اللي يضيع منك اليوم؟",goal:"وش أهم شي تبيه؟",today:"اليوم",deals:"الصفقات",ask:"المساعد",waiting:"ينتظرون ردك",late:"متأخر يومين",planned:"مواعيد اليوم",write:"اكتبها لي",
 asked:"اكتب رسالة متابعة لـ {n}",can:"تقراها وتعدّل عليها وترسلها بنفسك.",doit:"اتصل بـ {f} اليوم",done:"تم. {f} في قائمتك اليوم.",back:"ارجع لشاشة اليوم",clear:"ما فيه أحد ينتظرك.",
 src:"من وين يجون عملاءك",note:"عملاء للتجربة. في تطبيقك تشوف عملاءك أنت.",start:"عجبني. ابدأ 7 أيام مجاناً",leave:"لسا؟ أرسلوا لي صفحتي على واتساب",tap:"اضغط على الجوال وجرّبه."}}[L];
/* what slips: [key, words, the screen that answers it, one line under the phone] */
var SLIP={
en:[["quotes","Quotes nobody follows up","today","The quote that went quiet is the first thing you see."],["words","I never know what to write","ask","The message is written. You only read it and send it."],["spread","Leads are all over the place","deals","Every customer on one board, for you and your team."],["ads","I can’t tell which ads work","src","Every lead keeps its source, so you see what pays."]],
fr:[["quotes","Des devis jamais relancés","today","Le devis resté sans réponse est la première chose que vous voyez."],["words","Je ne sais jamais quoi écrire","ask","Le message est rédigé. Il ne reste qu’à le relire et l’envoyer."],["spread","Des prospects un peu partout","deals","Tous vos clients sur un seul tableau, pour vous et votre équipe."],["ads","Je ne sais pas quelle pub marche","src","Chaque prospect garde son origine : vous voyez ce qui rapporte."]],
ar:[["quotes","عروض أسعار ما نتابعها","today","العرض اللي ما رد صاحبه هو أول شي تشوفه."],["words","ما أعرف وش أكتب","ask","الرسالة مكتوبة. عليك تقراها وترسلها."],["spread","العملاء في كل مكان","deals","كل عملاءك في لوحة وحدة، لك ولفريقك."],["ads","ما أدري أي إعلان ينفع","src","كل عميل محفوظ من وين جاء، فتعرف وش اللي يجيب لك."]]}[L];
var GOAL={en:[["more","More customers"],["fast","Answer faster"],["time","Time back"],["team","See what my team does"]],
fr:[["more","Plus de clients"],["fast","Répondre plus vite"],["time","Gagner du temps"],["team","Voir le travail de l’équipe"]],
ar:[["more","عملاء أكثر"],["fast","رد أسرع"],["time","أوفر وقتي"],["team","أتابع شغل فريقي"]]}[L];
/* trade: name, stages, four sample customers [name, what they want], the follow-up for the first one ({co} = their business) */
var T={
en:{home:["Plumbing, AC, electrical",["New","Quote sent","Booked"],[["Emma Clarke","Quote for a new AC unit"],["Oak Street Dental","Rewire two rooms"],["The Miller family","No hot water"],["Greenway Flats","Yearly maintenance"]],"Hi Emma, it’s {co}. Did the quote for the new AC unit look right to you? I have a slot this week if you want it done."],
clean:["Cleaning, pest control",["New","Quote sent","Booked"],[["Laura Hayes","Deep clean, 4 bedrooms"],["Harbor Offices","Weekly cleaning, 2 floors"],["Sunrise Cafe","Pest control visit"],["Pine Court","Monthly contract"]],"Hi Laura, it’s {co}. You asked about a deep clean for four bedrooms. Would this week or next week suit you better?"],
estate:["Real estate",["New","Viewing","Offer"],[["Sarah Mitchell","3 bedrooms, ready to buy"],["Daniel Reyes","Investor, 2 flats"],["James and Olivia Grant","Want a valuation"],["Priya Nair","Moving for work"]],"Hi Sarah, it’s {co}. Is the 3-bedroom still on your mind? I can show it to you on Saturday morning if you’re free."],
clinic:["Clinic, dentist",["New","Booked","Follow-up"],[["Emily Carter","Asked for the price of whitening"],["Robert King","New patient check-up"],["The Ahmed family","Three children, cleaning"],["Lucy Ward","Wants to move her visit"]],"Hi Emily, it’s {co}. You asked us about whitening. Would you like to come in this week so we can look and give you an exact price?"],
beauty:["Salon, spa, barber",["New","Booked","Came in"],[["Mia Johnson","Colour and cut"],["Ella Davis","Bridal party of 5"],["Zoe Wilson","Nails after work"],["Ruby Clark","Regular, every 6 weeks"]],"Hi Mia, it’s {co}. Still thinking about the colour and cut? I have Saturday at 10 free, shall I keep it for you?"],
auto:["Garage, car sales, rental",["New","Quote sent","Booked"],[["Jake Collins","Quote for brakes"],["Swift Couriers","6 vans, service contract"],["Maria Santos","Looking at an SUV"],["Liam O’Brien","Four tyres"]],"Hi Jake, it’s {co}. Did you have a look at the quote for the brakes? If it works for you, bring the car in on Thursday morning."],
pro:["Accounting, law, consulting",["New","Meeting","Proposal"],[["Reed Logistics","Monthly bookkeeping"],["Laura Stone","Contract review"],["Ethan Ross","Starting a company"],["Peak Fitness","Payroll for 12"]],"Hello, it’s {co}. You received our proposal for the monthly bookkeeping. Is there anything you’d like me to explain before you decide?"],
food:["Restaurant, catering",["New","Menu sent","Confirmed"],[["Hannah Brooks","Wedding, 120 guests"],["Atlas Law","Office lunch on Fridays"],["Sam Turner","Birthday, 25 people"],["Riverside School","End of year party"]],"Hi Hannah, it’s {co}. Did you get a chance to look at the menu for the wedding? Come and taste it this week if you like."],
other:["Something else",["New","Offer sent","Won"],[["Daniel Reed","Waiting for your price"],["Nora Blake","Asked for a call back"],["Harbor Group","Wants a meeting"],["Tom Fischer","Sent by a customer"]],"Hi Daniel, it’s {co}. I wanted to check in on the price we sent you. Is there a question I can answer today?"]},
fr:{home:["Plomberie, clim, électricité",["Nouveau","Devis envoyé","Planifié"],[["Claire Durand","Devis pour une clim"],["Cabinet Morel","Électricité, deux pièces"],["Famille Petit","Plus d’eau chaude"],["Résidence Les Tilleuls","Entretien annuel"]],"Bonjour Claire, ici {co}. Le devis pour la climatisation vous convient-il ? J’ai encore une place cette semaine si vous voulez avancer."],
clean:["Nettoyage, antinuisibles",["Nouveau","Devis envoyé","Planifié"],[["Laure Henry","Grand ménage, 4 chambres"],["Bureaux du Port","Ménage chaque semaine"],["Café Soleil","Traitement nuisibles"],["Résidence Les Pins","Contrat mensuel"]],"Bonjour Laure, ici {co}. Vous nous aviez demandé un grand ménage pour quatre chambres. Vous préférez cette semaine ou la semaine prochaine ?"],
estate:["Immobilier",["Nouveau","Visite","Offre"],[["Sophie Marchand","T4, prête à acheter"],["Karim Benali","Investisseur, 2 studios"],["Julien et Claire Faure","Veulent une estimation"],["Inès Moreau","Mutation professionnelle"]],"Bonjour Sophie, ici {co}. Le T4 vous intéresse toujours ? Je peux vous le faire visiter samedi matin si vous êtes disponible."],
clinic:["Cabinet médical, dentiste",["Nouveau","Rendez-vous","Suivi"],[["Camille Bernard","Demande le prix d’un blanchiment"],["Luc Martin","Nouveau patient, bilan"],["Famille Haddad","Trois enfants, détartrage"],["Julie Robert","Veut déplacer son rendez-vous"]],"Bonjour Camille, ici {co}. Vous nous aviez demandé le prix d’un blanchiment. Voulez-vous passer cette semaine, pour que nous vous donnions un prix exact ?"],
beauty:["Salon, spa, barbier",["Nouveau","Réservé","Venu"],[["Manon Petit","Couleur et coupe"],["Chloé Durand","Mariage, 5 personnes"],["Zoé Leroy","Ongles après le travail"],["Rose Girard","Fidèle, toutes les 6 semaines"]],"Bonjour Manon, ici {co}. Vous pensez toujours à la couleur et à la coupe ? Samedi à 10 h est libre, je vous le garde ?"],
auto:["Garage, vente, location auto",["Nouveau","Devis envoyé","Planifié"],[["Julien Collin","Devis pour les freins"],["Swift Coursiers","6 utilitaires, entretien"],["Maria Santos","Cherche un SUV"],["Lucas Brun","Quatre pneus"]],"Bonjour Julien, ici {co}. Avez-vous pu regarder le devis pour les freins ? S’il vous convient, déposez la voiture jeudi matin."],
pro:["Comptabilité, droit, conseil",["Nouveau","Rendez-vous","Proposition"],[["Transports Leroy","Comptabilité mensuelle"],["Claire Masson","Relecture de contrat"],["Étienne Roussel","Création de société"],["Peak Fitness","Paie de 12 salariés"]],"Bonjour, ici {co}. Vous avez reçu notre proposition pour la comptabilité mensuelle. Y a-t-il un point que vous aimeriez que je précise avant de décider ?"],
food:["Restaurant, traiteur",["Nouveau","Menu envoyé","Confirmé"],[["Hélène Garnier","Mariage, 120 invités"],["Cabinet Atlas","Déjeuner le vendredi"],["Samir Benali","Anniversaire, 25 personnes"],["École du Parc","Fête de fin d’année"]],"Bonjour Hélène, ici {co}. Avez-vous pu regarder le menu du mariage ? Venez le goûter cette semaine si vous le souhaitez."],
other:["Autre activité",["Nouveau","Offre envoyée","Gagné"],[["Daniel Renaud","Attend votre prix"],["Nora Blanc","Demande à être rappelée"],["Groupe du Port","Veut un rendez-vous"],["Thomas Girard","Envoyé par un client"]],"Bonjour Daniel, ici {co}. Je reviens vers vous au sujet du prix que nous vous avons envoyé. Puis-je répondre à une question aujourd’hui ?"]},
ar:{home:["سباكة، تكييف، كهرباء",["جديد","أرسلنا السعر","محجوز"],[["نورة العتيبي","عرض سعر لمكيف جديد"],["عيادة الواحة","كهرباء غرفتين"],["أم خالد","ما فيه ماء حار"],["مجمع النخيل","صيانة سنوية"]],"هلا نورة، معك {co}. كيف شفتي عرض سعر المكيف؟ عندنا موعد هالأسبوع إذا تبين نركبه."],
clean:["تنظيف، مكافحة حشرات",["جديد","أرسلنا السعر","محجوز"],[["سارة المنصوري","تنظيف عميق، 4 غرف"],["مكاتب الميناء","تنظيف أسبوعي"],["كافيه الشروق","مكافحة حشرات"],["مجمع الياسمين","عقد شهري"]],"هلا سارة، معك {co}. سألتينا عن تنظيف عميق لأربع غرف. يناسبك هالأسبوع ولا الأسبوع الجاي؟"],
estate:["عقارات",["جديد","معاينة","عرض"],[["فهد الشمري","3 غرف، جاهز يشتري"],["سالم الكعبي","مستثمر، شقتين"],["عائلة الهاشمي","يبون تقييم لبيتهم"],["ريم الدوسري","تنتقل عشان الشغل"]],"هلا فهد، معك {co}. لسا مهتم بالشقة الثلاث غرف؟ أقدر أوريك إياها السبت الصبح إذا فاضي."],
clinic:["عيادة، أسنان",["جديد","موعد","متابعة"],[["مريم الزعابي","تسأل عن سعر التبييض"],["خالد العنزي","مريض جديد، فحص"],["عائلة أحمد","ثلاثة أطفال، تنظيف"],["هند السالم","تبي تغير موعدها"]],"هلا مريم، معك {co}. سألتينا عن تبييض الأسنان. تبين تمرين علينا هالأسبوع ونعطيك السعر بالضبط؟"],
beauty:["صالون، سبا، حلاقة",["جديد","محجوز","حضر"],[["لطيفة الكندري","صبغة وقص"],["دانة الخليفة","تجهيز عروس، 5 أشخاص"],["شهد العلي","أظافر بعد الدوام"],["منى الراشد","زبونة دائمة"]],"هلا لطيفة، معك {co}. لسا تفكرين بالصبغة والقص؟ السبت الساعة 10 فاضي، أحجزه لك؟"],
auto:["كراج، بيع وتأجير سيارات",["جديد","أرسلنا السعر","محجوز"],[["ماجد الحربي","عرض سعر للفرامل"],["شركة توصيل","6 سيارات، عقد صيانة"],["ليلى حسن","تدور سيارة عائلية"],["عمر سعيد","أربع كفرات"]],"هلا ماجد، معك {co}. شفت عرض سعر الفرامل؟ إذا ناسبك جيب السيارة الخميس الصبح."],
pro:["محاسبة، محاماة، استشارات",["جديد","اجتماع","عرض"],[["شركة الريادة","محاسبة شهرية"],["عبير القحطاني","مراجعة عقد"],["يوسف الأنصاري","تأسيس شركة"],["نادي القمة","رواتب 12 موظف"]],"السلام عليكم، معك {co}. وصلكم عرضنا للمحاسبة الشهرية. فيه نقطة تحبون أوضحها قبل ما تقررون؟"],
food:["مطعم، تموين",["جديد","أرسلنا المنيو","مؤكد"],[["هيا السبيعي","زواج، 120 ضيف"],["مكتب أطلس","غداء كل خميس"],["سامي فاروق","عيد ميلاد، 25 شخص"],["مدرسة النهر","حفلة نهاية السنة"]],"هلا هيا، معك {co}. شفتي منيو الزواج؟ حياك تذوقينه عندنا هالأسبوع."],
other:["مجال ثاني",["جديد","أرسلنا العرض","تم"],[["بدر المطيري","ينتظر السعر"],["نوف الحمد","تبي نتصل فيها"],["مجموعة الميناء","يبون اجتماع"],["طارق عادل","جاء عن طريق عميل"]],"هلا بدر، معك {co}. حبيت أتابع معك السعر اللي أرسلناه. فيه سؤال أقدر أجاوبك عليه اليوم؟"]}}[L];
/* these exact words are read by YOURS_TRADE and YOURS_SLIP in lead-intake/first_touch.py: change both in the same run */
/* what they need: read by the private page and the request (first_touch.py reads "Needs:") */
var NEED={en:["What would help most?",[["customers","More customers"],["expert","An expert to do the work"],["both","Both"]]],
fr:["Qu’est-ce qui vous aiderait le plus ?",[["customers","Plus de clients"],["expert","Un expert qui fait le travail"],["both","Les deux"]]],
ar:["وش أكثر شي يفيدك؟",[["customers","عملاء أكثر"],["expert","خبير يشتغل معك"],["both","الاثنين"]]]}[L];
var X={en:{exp:"Your expert",on:"A real person on our team. A separate service.",give:"Give a task",tasks:["Call back {n}","Answer my new leads","Book my appointments"],given:"On your expert’s list.",result:"You see the result here.",grow:"Get new customers",soon:"Coming in the next app update",see:"See how",say:"You say what you want to sell more of. Three ads are written for you, and you choose one.",ads:["Google: people searching for it now","Instagram and Facebook: people near you","WhatsApp: customers you already had"],money:"You pay the ad platform directly.",wExp:"You give the task. A real person does it, and you see the result. The expert is a separate service, not part of Basic or Premium.",wGrow:"One sentence from you, three ads ready to choose from."},
fr:{exp:"Votre expert",on:"Une vraie personne de notre équipe. Un service à part.",give:"Confier une tâche",tasks:["Rappeler {n}","Répondre à mes nouveaux prospects","Prendre mes rendez-vous"],given:"C’est dans la liste de votre expert.",result:"Vous voyez le résultat ici.",grow:"Trouver de nouveaux clients",soon:"Dans la prochaine mise à jour",see:"Voir comment",say:"Vous dites ce que vous voulez vendre davantage. Trois publicités sont rédigées pour vous, et vous en choisissez une.",ads:["Google : ceux qui cherchent en ce moment","Instagram et Facebook : les gens près de chez vous","WhatsApp : vos anciens clients"],money:"Vous payez la plateforme publicitaire directement.",wExp:"Vous confiez la tâche. Une vraie personne la fait, et vous voyez le résultat. L’expert est un service à part, non compris dans Basic ou Premium.",wGrow:"Une phrase de vous, trois publicités prêtes à choisir."},
ar:{exp:"خبيرك",on:"شخص حقيقي من فريقنا. خدمة منفصلة.",give:"أعطه مهمة",tasks:["اتصل بـ {n}","رد على عملائي الجدد","رتب مواعيدي"],given:"صارت في قائمة خبيرك.",result:"تشوف النتيجة هنا.",grow:"عملاء جدد",soon:"في التحديث الجاي للتطبيق",see:"شوف كيف",say:"تقول وش تبي تبيع أكثر، ونكتب لك ثلاثة إعلانات وتختار واحد.",ads:["قوقل: ناس يبحثون الحين","انستقرام وفيسبوك: ناس قريبين منك","واتساب: عملاءك السابقين"],money:"تدفع للمنصة الإعلانية مباشرة.",wExp:"تعطي المهمة، شخص حقيقي ينفذها، وتشوف النتيجة. الخبير خدمة منفصلة، مو ضمن الباقة الأساسية أو المميزة.",wGrow:"جملة وحدة منك، وثلاثة إعلانات جاهزة تختار منها."}}[L];
var ENG={quotes:"quotes nobody follows up",words:"does not know what to write",spread:"leads spread everywhere",ads:"cannot tell which ads work",more:"more customers",fast:"answer faster",time:"time back",team:"see what the team does",
 home:"Plumbing, AC, electrical",clean:"Cleaning, pest control",estate:"Real estate",clinic:"Clinic, dentist",beauty:"Salon, spa, barber",auto:"Garage, car sales, rental",pro:"Accounting, law, consulting",food:"Restaurant, catering",other:"Something else"};
var given={},A={co:"",t:"",o:"",s:"",g:"",n:""},view="today",cleared=false,touched=false;
function tidy(s,n){return String(s||"").replace(/[\r\n<>|]+/g," ").replace(/\s+/g," ").trim().slice(0,n)}
function el(tag,at,kids){var e=document.createElement(tag);for(var k in at||{}){if(k==="on")e.addEventListener("click",at.on);else e.setAttribute(k,at[k])}
 [].concat(kids===undefined?[]:kids).forEach(function(c){e.appendChild(typeof c==="string"?document.createTextNode(c):c)});return e}
function visit(k,c){try{window.fbVisit.send(k,c)}catch(e){}}
function fill(s,p){return s.replace("{n}",p).replace("{f}",/^(أم|عيادة|The|M\.)$/.test(p.split(" ")[0])||A_firm(p)?p:p.split(" ")[0])}
function A_firm(p){return T[A.t||"other"][2][0][0]===p&&A.t==="pro"}
function link(){var q=["co","t","o","s","g","n"].filter(function(k){return A[k]}).map(function(k){return k+"="+encodeURIComponent(A[k])}).join("&");
 return location.origin+location.pathname.replace(/index\.html$/,"")+"#yours"+(q?"?"+q:"")}
window.fbYours={get:function(){return{co:A.co,touched:touched,trade:A.t?ENG[A.t]+(A.o?" ("+A.o+")":""):"",slip:A.s?ENG[A.s]:"",goal:A.g?ENG[A.g]:"",raw:{t:A.t,o:A.o,s:A.s,g:A.g},needs:A.n,link:link()}}};
function mount(host,only){
 var phone=el("div",{"class":"yp",role:"group","aria-label":UI.tap}),why=el("p",{"class":"yw","aria-live":"polite"});
 function co(){return A.co||UI.yours}
 function go(v,by){view=v;draw();if(by)visit("yours_tap",v)}
 function draw(){
  var d=T[A.t||"other"],P=d[2],first=P[0],body=[];
  if(view==="today"){
   if(A.n==="customers"||A.n==="both")body.push(el("div",{"class":"yc yx"},[el("b",{},X.grow),el("span",{},X.soon),el("button",{type:"button","class":"yb",on:function(){go("grow",1)}},X.see)]));
   if(A.n==="expert"||A.n==="both")body.push(el("div",{"class":"yc yx"},[el("b",{},X.exp),el("span",{},X.on),el("button",{type:"button","class":"yb",on:function(){go("expert",1)}},X.give)]));
   body.push(el("p",{"class":"ys r"},UI.waiting));
   body.push(cleared?el("div",{"class":"yc g"},el("b",{},UI.clear)):el("div",{"class":"yc r"},[el("b",{},first[0]),el("span",{},first[1]),el("em",{},UI.late),el("button",{type:"button","class":"yb",on:function(){go("ask",1)}},UI.write)]));
   body.push(el("p",{"class":"ys b"},UI.planned));
   P.slice(1,cleared?4:3).forEach(function(p){body.push(el("div",{"class":"yc b"},[el("b",{},p[0]),el("span",{},p[1])]))});
  }else if(view==="ask"){
   body.push(el("p",{"class":"yq"},fill(UI.asked,first[0])));
   body.push(el("div",{"class":"ya"},[el("p",{},d[3].replace("{co}",function(){return co()})),el("small",{},UI.can)]));
   body.push(cleared?el("div",{"class":"yok"},[el("p",{},fill(UI.done,first[0])),el("button",{type:"button","class":"yb",on:function(){go("today",1)}},UI.back)]):
    el("button",{type:"button","class":"yb",on:function(){cleared=true;go("ask",1);var b=phone.querySelector(".yok button");if(b)b.focus({preventScroll:true})}},fill(UI.doit,first[0])));
  }else if(view==="expert"){
   body.push(el("p",{"class":"ys b"},X.give));
   X.tasks.forEach(function(k,i){k=k.replace("{n}",first[0]);body.push(given[i]?el("div",{"class":"yc g",role:"status"},[el("b",{},k),el("span",{},X.given+" "+X.result)]):
    el("button",{type:"button","class":"yc yk",on:function(){given[i]=1;go("expert",1);var b=phone.querySelector(".yk")||phone.querySelector(".yt button");if(b)b.focus({preventScroll:true})}},el("b",{},k)))});
  }else if(view==="grow"){
   body.push(el("p",{"class":"ys y"},X.soon));body.push(el("div",{"class":"ya"},el("p",{},X.say)));
   X.ads.forEach(function(k){k=k.split(/\s?: /);body.push(el("div",{"class":"yc b"},[el("b",{},k[0]),el("span",{},k[1])]))});
   body.push(el("p",{"class":"ynote"},X.money));
  }else if(view==="deals"){
   d[1].forEach(function(s,i){var c=i===0?[P[1],P[3]]:i===1?[P[0]]:[P[2]];body.push(el("p",{"class":"ys "+["b","y","g"][i]},s));c.forEach(function(p){body.push(el("div",{"class":"yc"},[el("b",{},p[0]),el("span",{},p[1])]))})});
  }else{
   body.push(el("p",{"class":"ys b"},UI.src));
   [["Google",82],["WhatsApp",61],["Instagram",44],[{en:"Referrals",fr:"Recommandation",ar:"عن طريق عميل"}[L],35]].forEach(function(r){body.push(el("div",{"class":"yr"},[el("span",{},r[0]),el("i",{},el("b",{style:"width:"+r[1]+"%"}))]))});
  }
  var ini=(A.co.match(/[A-Za-zÀ-ÿ\u0600-\u06ff0-9]+/g)||["F"]).slice(0,2).map(function(w){return w.charAt(0)}).join(L==="ar"?"\u200c":"").toUpperCase();
  phone.textContent="";
  phone.appendChild(el("div",{"class":"yh"},[el("span",{"class":"yi"},ini),el("b",{dir:"auto"},co())]));
  phone.appendChild(el("div",{"class":"yy"},body));
  phone.appendChild(el("div",{"class":"yt"},[["today",UI.today],["deals",UI.deals],["ask",UI.ask]].map(function(t){return el("button",{type:"button","aria-pressed":String(view===t[0]),on:function(){go(t[0],1)}},t[1])})));
  var s=SLIP.filter(function(x){return x[0]===A.s})[0];why.textContent=view==="expert"?X.wExp:view==="grow"?X.wGrow:s?s[3]:UI.tap;
 }
 function use(k){if(!touched){touched=true;visit("yours_start",k)}else if(k!=="co")visit("yours_pick",k+":"+A[k])}
 function chips(key,title,rows,then){
  var f=el("fieldset",{"class":"yf"},el("legend",{},title)),w=el("div",{"class":"ych"});
  rows.forEach(function(r){var i=el("input",{type:"radio",name:"yours-"+key,value:r[0]});if(A[key]===r[0])i.checked=true;
   i.addEventListener("change",function(){A[key]=r[0];use(key);if(then)then(r)});w.appendChild(el("label",{},[i,el("span",{},r[1])]))});
  f.appendChild(w);return f}
 var name=el("input",{id:"yours-co",type:"text",maxlength:"40",autocomplete:"organization",placeholder:UI.coPh,dir:"auto"});name.value=A.co;
 name.addEventListener("input",function(){A.co=tidy(name.value,40);use("co");draw()});
 var sel=el("select",{id:"yours-t"},[el("option",{value:""},UI.pick)].concat(Object.keys(T).map(function(k){return el("option",{value:k},T[k][0])})));sel.value=A.t;
 var oth=el("input",{id:"yours-o",type:"text",maxlength:"60",placeholder:UI.otherPh,dir:"auto"}),ow=el("label",{"class":"fbd-f","for":"yours-o"},[el("span",{},UI.other),oth]);oth.value=A.o;ow.hidden=A.t!=="other";
 oth.addEventListener("input",function(){A.o=tidy(oth.value,60)});
 sel.addEventListener("change",function(){A.t=sel.value;ow.hidden=A.t!=="other";if(ow.hidden)A.o=oth.value="";cleared=false;use("t");draw()});
 host.textContent="";
 if(only){host.appendChild(el("div",{"class":"yv"},[phone,why,el("p",{"class":"yn"},UI.note)]));return draw()}
 host.appendChild(el("div",{"class":"yl"},[el("label",{"class":"fbd-f","for":"yours-co"},[el("span",{},UI.co),name]),el("label",{"class":"fbd-f","for":"yours-t"},[el("span",{},UI.trade),sel]),ow,
  chips("s",UI.slip,SLIP,function(r){cleared=false;go(r[2])}),chips("n",NEED[0],NEED[1],function(r){go(r[0]==="both"?"today":r[0]==="customers"?"grow":"expert")})]));
 host.appendChild(el("div",{"class":"yv"},[phone,why,el("p",{"class":"yn"},UI.note),el("a",{"class":"btn","href":"#pricing","data-cta":"yours_plans"},UI.start),el("a",{"class":"yz","href":"#demo","data-cta":"yours_link"},UI.leave)]));
 draw();
}
/* the private page (my.js): the phone alone, filled from what they already told us */
window.fbYours.show=function(host,d){["co","t","o","s","g"].forEach(function(k){A[k]=tidy(d[k],60)});if(!T[A.t])A.t="";A.n=NEED[1].some(function(x){return x[0]===d.needs})?d.needs:"";
 var s=SLIP.filter(function(x){return x[0]===A.s})[0];view=A.n?"today":s?s[2]:"today";mount(host,true)};
function boot(){
 var h=document.querySelector("[data-fb-yours]");if(!h)return;
 var m=/^#yours\?(.*)$/.exec(location.hash);
 if(m){var q=new URLSearchParams(m[1]);A.co=tidy(q.get("co"),40);if(T[q.get("t")])A.t=q.get("t");if(A.t==="other")A.o=tidy(q.get("o"),60);
  var s=SLIP.filter(function(x){return x[0]===q.get("s")})[0];if(s){A.s=s[0];view=s[2]}
  if(GOAL.some(function(x){return x[0]===q.get("g")}))A.g=q.get("g");if(NEED[1].some(function(x){return x[0]===q.get("n")}))A.n=q.get("n");touched=!!(A.co||A.t)}
 mount(h);if(m){var y=document.getElementById("yours");if(y)y.scrollIntoView()}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();
