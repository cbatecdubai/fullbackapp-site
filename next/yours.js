/* "See it with your own business" (new look, 23 Dec 2026): one question at a time with big choices, and a phone that turns into the
   visitor's own app with sample customers of their trade. Nothing is sent from here: demo-form.js reads window.fbYours and puts the
   answers on the request. The same demo opens again from its link (/#yours?co=..&t=..&s=..); the part after # never leaves the browser.
   Put <div data-fb-yours></div> where it goes. */
(function(){
var L=(document.documentElement.lang||"en").slice(0,2).toLowerCase();if(!/^(en|fr|ar)$/.test(L))L="en";
var UI={
en:{q:["What kind of business do you run?","What slips through most often?","What is your business called?"],sub:["Pick the closest one. The phone changes as you go.","Pick the one that costs you the most.","It goes on your app, with your initials as the logo."],step:"Step {a} of {b}",back:"Back",next:"Show me my app",skip:"Skip the name",
 coPh:"Your business name",yours:"Your business",other:"What do you do, in a few words?",otherPh:"For example: I sell boats",
 end:"This is {co} on Fullback.",endNo:"This is your app.",endTap:"Every button on the phone works. Try one.",start:"Start my 7 days free",free:"$0 today. You add a card, it is charged only after 7 days, and you can cancel before that.",leave:"Get my page on WhatsApp",again:"Change my answers",
 today:"Today",deals:"Deals",ask:"Ask",hello:"Your day",count:["Nobody left to call","1 customer to call","2 customers to call","{n} customers to call"],waiting:"Waiting on you",late:"2 days late",planned:"Planned for today",write:"Write it for me",
 asked:"Write a follow-up for {n}",can:"You read it, change it and send it yourself.",doit:"Call {f} today",done:"Done. {f} is on your list for today.",back2:"Back to Today",clear:"Nobody is waiting on you.",
 src:"Where your leads come from",last:"Newest leads",ref:"Referrals",note:"Sample customers. In your app these are your own.",tap:"Watch it change as you answer."},
fr:{q:["Quelle est votre activité ?","Qu’est-ce qui vous échappe le plus souvent ?","Comment s’appelle votre entreprise ?"],sub:["Choisissez la plus proche. Le téléphone change avec vous.","Choisissez ce qui vous coûte le plus.","Le nom s’affiche sur votre application, avec vos initiales en logo."],step:"Étape {a} sur {b}",back:"Retour",next:"Voir mon application",skip:"Continuer sans nom",
 coPh:"Le nom de votre entreprise",yours:"Votre entreprise",other:"Votre activité, en quelques mots",otherPh:"Par exemple : je vends des bateaux",
 end:"Voici {co} sur Fullback.",endNo:"Voici votre application.",endTap:"Tous les boutons du téléphone marchent. Essayez-en un.",start:"Commencer mes 7 jours gratuits",free:"0 $ aujourd’hui. Vous ajoutez une carte, débitée seulement après 7 jours, et vous pouvez annuler avant.",leave:"Recevoir ma page sur WhatsApp",again:"Modifier mes réponses",
 today:"Aujourd’hui",deals:"Affaires",ask:"Assistant",hello:"Votre journée",count:["Plus personne à appeler","1 client à appeler","2 clients à appeler","{n} clients à appeler"],waiting:"On vous attend",late:"2 jours de retard",planned:"Prévu aujourd’hui",write:"Rédige pour moi",
 asked:"Rédige une relance pour {n}",can:"Vous relisez, vous corrigez, et c’est vous qui envoyez.",doit:"Appeler {f} aujourd’hui",done:"C’est noté. {f} est dans votre liste du jour.",back2:"Retour à la journée",clear:"Plus personne ne vous attend.",
 src:"D’où viennent vos prospects",last:"Derniers prospects",ref:"Recommandation",note:"Clients d’exemple. Dans votre application, ce sont les vôtres.",tap:"Regardez-la changer à chaque réponse."},
ar:{q:["ما نوع شركتك؟","وش أكثر شيء يضيع منك؟","ما اسم شركتك؟"],sub:["اختر الأقرب لك، والجوال يتغير معك.","اختر أكثر شيء يكلّفك.","يظهر الاسم في تطبيقك، وأول حرف منه هو الشعار."],step:"الخطوة {a} من {b}",back:"رجوع",next:"اعرض تطبيقي",skip:"المتابعة بدون اسم",
 coPh:"اسم شركتك",yours:"شركتك",other:"مجال شركتك باختصار",otherPh:"مثلاً: أبيع قوارب",
 end:"هذا تطبيق {co}.",endNo:"هذا تطبيق شركتك.",endTap:"كل الأزرار في الجوال تعمل. جرّبها.",start:"ابدأ 7 أيام مجاناً",free:"تدفع اليوم 0 دولار. تضيف بطاقتك، ولا يُخصم منها شيء إلا بعد 7 أيام، وتقدر تلغي قبلها.",leave:"أرسلوا لي صفحتي على واتساب",again:"تعديل إجاباتي",
 today:"اليوم",deals:"الصفقات",ask:"المساعد",hello:"يومك",count:["لا يوجد أحد تتصل به","عميل واحد تتصل به","عميلان تتصل بهما","{n} عملاء تتصل بهم"],waiting:"ينتظرون ردك",late:"متأخر يومين",planned:"متابعات اليوم",write:"اكتبها لي",
 asked:"اكتب رسالة متابعة لـ {n}",can:"تراجعها وتعدّل عليها وترسلها بنفسك.",doit:"اتصل بـ {f} اليوم",done:"تم. {f} في قائمتك اليوم.",back2:"الرجوع إلى اليوم",clear:"لا يوجد أحد ينتظر ردك.",
 src:"من وين يجيك العملاء",last:"أحدث العملاء",ref:"توصية",note:"عملاء للتجربة. في تطبيقك تشوف عملاءك أنت.",tap:"شوف كيف يتغير مع كل إجابة."}}[L];
/* what slips: [key, words, the screen that answers it, one line under the phone] */
var SLIP={
en:[["quotes","Quotes nobody follows up","today","The quote that went quiet is the first thing you see."],["words","I never know what to write","ask","The message is written. You only read it and send it."],["spread","Leads are all over the place","deals","Every customer on one board, for you and your team."],["ads","I can’t tell which ads work","src","Every lead keeps its source, so you see what pays."]],
fr:[["quotes","Des devis jamais relancés","today","Le devis resté sans réponse est la première chose que vous voyez."],["words","Je ne sais jamais quoi écrire","ask","Le message est rédigé. Il ne reste qu’à le relire et l’envoyer."],["spread","Des prospects un peu partout","deals","Tous vos clients sur un seul tableau, pour vous et votre équipe."],["ads","Je ne sais pas quelle pub marche","src","Chaque prospect garde son origine : vous voyez ce qui rapporte."]],
ar:[["quotes","عروض أسعار بدون متابعة","today","أول ما تشوفه هو العرض اللي ما وصلك رد عليه."],["words","ما أعرف وش أكتب للعميل","ask","الرسالة مكتوبة. راجعها وأرسلها."],["spread","العملاء موزعون في كل مكان","deals","كل عملائك في لوحة واحدة، لك ولفريقك."],["ads","ما أعرف أي إعلان ينفع","src","مصدر كل عميل محفوظ، فتعرف أي إعلان يجيب لك العملاء."]]}[L];
/* the short words on the tiles; the full trade stays in T and ENG */
var TILE={en:{home:"Plumbing, AC",clean:"Cleaning",estate:"Real estate",clinic:"Clinic, dentist",beauty:"Salon, spa",auto:"Garage, cars",pro:"Accounting, law",food:"Restaurant",other:"Something else"},
fr:{home:"Plomberie, clim",clean:"Nettoyage",estate:"Immobilier",clinic:"Médical, dentaire",beauty:"Salon, spa",auto:"Garage, auto",pro:"Compta, droit",food:"Restaurant",other:"Autre activité"},
ar:{home:"سباكة وتكييف",clean:"تنظيف",estate:"عقارات",clinic:"عيادة وأسنان",beauty:"صالون وسبا",auto:"كراج وسيارات",pro:"محاسبة ومحاماة",food:"مطعم",other:"مجال آخر"}}[L];
var IC={home:"M14.7 6.3a4 4 0 0 0-5.4 5.2L3.5 17.3a2.1 2.1 0 0 0 3 3l5.8-5.8a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.4-.4-.4-2.4z",clean:"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16v4M17 18h4M5 4v3M3.500 5.500h3",estate:"M4 11l8-7 8 7M6 9.500V20h12V9.500M10 20v-5h4v5",
clinic:"M12 5.500c-1.500-1.500-3-2-4.500-2C5 3.500 4 5.500 4 8c0 3 1.500 4 2 7s1 5.500 2.500 5.500S10 15 12 15s2 5.500 3.500 5.500S17.500 18 18 15s2-4 2-7c0-2.500-1-4.500-3.500-4.500-1.500 0-3 .5-4.500 2z",beauty:"M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.500 7.500L20 18M8.500 16.500L20 6",
auto:"M4 16v-4l2-5.500h12l2 5.500v4M4 12h16M3.500 16h17v3h-3v-3M6.500 16v3h-3v-3M7.500 14h.01M16.500 14h.01",pro:"M4 8h16v11H4zM9 8V5h6v3M4 13h16M12 12v2",food:"M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21v-7M17 14c-2 0-3-2-3-5.500S15.500 3 17 3z",other:"M6 12h.01M12 12h.01M18 12h.01",
quotes:"M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5",words:"M4 20l1-4L16 5l3 3L8 19zM14 7l3 3",spread:"M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM16.500 14v5M14 16.500h5",ads:"M4 10v4h3l7 4V6l-7 4zM17.500 9.500a4 4 0 0 1 0 5",
customers:"M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM3 20c0-3.500 2.500-6 6-6s6 2.500 6 6M18 8v6M15 11h6",expert:"M5 13v-1a7 7 0 0 1 14 0v1M5 13h3v5H5zM16 13h3v5h-3zM19 18c0 2-2 3-5 3",both:"M4 12l5 5L20 6",
today:"M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",deals:"M4 5h4v14H4zM10 5h4v9h-4zM16 5h4v6h-4z",ask:"M4 5h16v11H10l-4 4v-4H4z",back:"M15 5l-7 7 7 7",go:"M9 5l7 7-7 7"};
function ico(k){var s=document.createElementNS("http://www.w3.org/2000/svg","svg"),p=document.createElementNS("http://www.w3.org/2000/svg","path");s.setAttribute("viewBox","0 0 24 24");s.setAttribute("aria-hidden","true");s.setAttribute("class","yic"+(k==="back"||k==="go"?" flip":""));p.setAttribute("d",IC[k]);s.appendChild(p);return s}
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
ar:{home:["سباكة، تكييف، كهرباء",["جديد","أرسلنا السعر","محجوز"],[["نورة العتيبي","عرض سعر لمكيف جديد"],["عيادة الواحة","كهرباء غرفتين"],["أم خالد","لا يوجد ماء ساخن"],["مجمع النخيل","صيانة سنوية"]],"مرحباً نورة، معك {co}. هل ناسبك عرض سعر المكيف الجديد؟ عندنا موعد متاح هذا الأسبوع إذا أردتِ التركيب."],
clean:["تنظيف، مكافحة حشرات",["جديد","أرسلنا السعر","محجوز"],[["سارة المنصوري","تنظيف عميق، 4 غرف"],["مكاتب الميناء","تنظيف أسبوعي، طابقان"],["كافيه الشروق","مكافحة حشرات"],["مجمع الياسمين","عقد شهري"]],"مرحباً سارة، معك {co}. طلبتِ تنظيفاً عميقاً لأربع غرف. هل يناسبك هذا الأسبوع أو الأسبوع القادم؟"],
estate:["عقارات",["جديد","معاينة","عرض"],[["فهد الشمري","شقة 3 غرف، جاهز للشراء"],["سالم الكعبي","مستثمر، شقتان"],["عائلة الهاشمي","تقييم منزلهم"],["ريم الدوسري","تنتقل بسبب العمل"]],"مرحباً فهد، معك {co}. هل ما زلت مهتماً بالشقة ذات الثلاث غرف؟ أقدر أرتّب لك معاينة صباح السبت إذا كان الوقت مناسباً."],
clinic:["عيادة، أسنان",["جديد","موعد","متابعة"],[["مريم الزعابي","تسأل عن سعر التبييض"],["خالد العنزي","مريض جديد، فحص"],["عائلة أحمد","ثلاثة أطفال، تنظيف أسنان"],["هند السالم","تطلب تغيير موعدها"]],"مرحباً مريم، معك {co}. سألتِ عن تبييض الأسنان. هل يناسبك موعد هذا الأسبوع للفحص ونعطيك السعر بالضبط؟"],
beauty:["صالون، سبا، حلاقة",["جديد","محجوز","حضر"],[["لطيفة الكندري","صبغة وقص"],["دانة الخليفة","تجهيز عروس، 5 أشخاص"],["شهد العلي","أظافر بعد الدوام"],["منى الراشد","عميلة دائمة، كل 6 أسابيع"]],"مرحباً لطيفة، معك {co}. سألتِ عن الصبغة والقص. عندنا موعد متاح يوم السبت الساعة 10، هل أحجزه لك؟"],
auto:["كراج، بيع وتأجير سيارات",["جديد","أرسلنا السعر","محجوز"],[["ماجد الحربي","عرض سعر للفرامل"],["شركة توصيل","6 سيارات، عقد صيانة"],["ليلى حسن","تبحث عن سيارة عائلية"],["عمر سعيد","أربعة إطارات"]],"مرحباً ماجد، معك {co}. هل اطلعت على عرض سعر الفرامل؟ إذا كان مناسباً، نستقبل سيارتك صباح الخميس."],
pro:["محاسبة، محاماة، استشارات",["جديد","اجتماع","عرض"],[["شركة الريادة","محاسبة شهرية"],["عبير القحطاني","مراجعة عقد"],["يوسف الأنصاري","تأسيس شركة"],["نادي القمة","رواتب 12 موظفاً"]],"السلام عليكم، معك {co}. وصلكم عرضنا للمحاسبة الشهرية. هل هناك نقطة تحبون أن أوضحها قبل القرار؟"],
food:["مطعم، تموين",["جديد","أرسلنا القائمة","مؤكد"],[["هيا السبيعي","زواج، 120 ضيفاً"],["مكتب أطلس","غداء كل خميس"],["سامي فاروق","حفلة عائلية، 25 شخصاً"],["مدرسة النهر","حفل نهاية السنة"]],"مرحباً هيا، معك {co}. هل اطلعتِ على قائمة الطعام للزواج؟ حياك الله لتذوقها عندنا هذا الأسبوع."],
other:["مجال آخر",["جديد","أرسلنا العرض","تم البيع"],[["بدر المطيري","ينتظر السعر"],["نوف الحمد","تطلب اتصالاً"],["مجموعة الميناء","يطلبون اجتماعاً"],["طارق عادل","جاء عن طريق عميل"]],"مرحباً بدر، معك {co}. أتابع معك بخصوص السعر اللي أرسلناه. هل عندك سؤال أقدر أجاوب عليه اليوم؟"]}}[L];
/* these exact words are read by YOURS_TRADE and YOURS_SLIP in lead-intake/first_touch.py: change both in the same run */
var ENG={quotes:"quotes nobody follows up",words:"does not know what to write",spread:"leads spread everywhere",ads:"cannot tell which ads work",more:"more customers",fast:"answer faster",time:"time back",team:"see what the team does",
 home:"Plumbing, AC, electrical",clean:"Cleaning, pest control",estate:"Real estate",clinic:"Clinic, dentist",beauty:"Salon, spa, barber",auto:"Garage, car sales, rental",pro:"Accounting, law, consulting",food:"Restaurant, catering",other:"Something else"};

/* what they need: read by the private page and the request (first_touch.py reads "Needs:") */
var NEED={en:["What would help you most?","You can have both.",[["customers","More customers"],["expert","An expert to do the work"],["both","Both"]]],
fr:["Qu’est-ce qui vous aiderait le plus ?","Vous pouvez choisir les deux.",[["customers","Plus de clients"],["expert","Un expert qui fait le travail"],["both","Les deux"]]],
ar:["وش أكثر شيء يفيدك؟","تقدر تختار الاثنين.",[["customers","عملاء أكثر"],["expert","خبير يشتغل معك"],["both","الاثنان معاً"]]]}[L];
var X={en:{exp:"Your expert",on:"A real person on our team. A separate service.",give:"Give a task",tasks:["Call back {n}","Answer my new leads","Book my appointments"],given:"On your expert’s list.",result:"You see the result here.",grow:"Get new customers",soon:"Coming in the next app update",see:"See how",say:"You say what you want to sell more of. Three ads are written for you, and you choose one.",ads:["Google: people searching for it now","Instagram and Facebook: people near you","WhatsApp: customers you already had"],money:"You pay the ad platform directly.",wExp:"You give the task. A real person does it, and you see the result. The expert is a separate service, not part of Basic or Premium.",wGrow:"One sentence from you, three ads ready to choose from."},
fr:{exp:"Votre expert",on:"Une vraie personne de notre équipe. Un service à part.",give:"Confier une tâche",tasks:["Rappeler {n}","Répondre à mes nouveaux prospects","Prendre mes rendez-vous"],given:"C’est dans la liste de votre expert.",result:"Vous voyez le résultat ici.",grow:"Trouver de nouveaux clients",soon:"Dans la prochaine mise à jour",see:"Voir comment",say:"Vous dites ce que vous voulez vendre davantage. Trois publicités sont rédigées pour vous, et vous en choisissez une.",ads:["Google : ceux qui cherchent en ce moment","Instagram et Facebook : les gens près de chez vous","WhatsApp : vos anciens clients"],money:"Vous payez la plateforme publicitaire directement.",wExp:"Vous confiez la tâche. Une vraie personne la fait, et vous voyez le résultat. L’expert est un service à part, non compris dans Basic ou Premium.",wGrow:"Une phrase de vous, trois publicités prêtes à choisir."},
ar:{exp:"خبيرك",on:"شخص حقيقي من فريقنا. خدمة منفصلة.",give:"أعطه مهمة",tasks:["اتصل بـ {n}","رد على عملائي الجدد","رتّب مواعيدي"],given:"أُضيفت إلى قائمة خبيرك.",result:"تشوف النتيجة هنا.",grow:"عملاء جدد",soon:"في التحديث القادم للتطبيق",see:"شوف كيف",say:"اكتب وش تريد تبيع أكثر، ونكتب لك ثلاثة إعلانات تختار منها واحداً.",ads:["جوجل: ناس يبحثون عن خدمتك الآن","إنستغرام وفيسبوك: ناس قريبون منك","واتساب: عملاؤك السابقون"],money:"تدفع لمنصة الإعلانات مباشرة.",wExp:"تعطيه المهمة، وينفذها شخص حقيقي، وتشوف النتيجة. الخبير خدمة منفصلة عن الباقة الأساسية والمميزة.",wGrow:"جملة واحدة منك، وثلاثة إعلانات جاهزة تختار منها."}}[L];

var given={},A={co:"",t:"",o:"",s:"",g:"",n:""},view="today",cleared=false,touched=false;
function tidy(s,n){return String(s||"").replace(/[\r\n<>|]+/g," ").replace(/\s+/g," ").trim().slice(0,n)}
function el(tag,at,kids){var e=document.createElement(tag);for(var k in at||{}){if(k==="on")e.addEventListener("click",at.on);else if(at[k]!==null)e.setAttribute(k,at[k])}
 [].concat(kids===undefined?[]:kids).forEach(function(c){if(c)e.appendChild(typeof c==="string"?document.createTextNode(c):c)});return e}
function visit(k,c){try{window.fbVisit.send(k,c)}catch(e){}}
function whole(p){var P=T[A.t||"other"][2];return/^(أم|عيادة|عائلة|مكاتب|مجمع|كافيه|شركة|نادي|مكتب|مدرسة|مجموعة|The|M\.)$/.test(p.split(" ")[0])||(A.t==="pro"&&P[0][0]===p)}
function fill(s,p){return s.replace("{n}",p).replace("{f}",whole(p)?p:p.split(" ")[0])}
function initials(s,d){var w=s.match(/[A-Za-zÀ-ÿ\u0600-\u06ff0-9]+/g)||[d];
 /* Arabic: one letter, because two join into a word; skip "company", "clinic" and the like */
 if(/[\u0600-\u06ff]/.test(w[0])){var g=w.filter(function(x){return!/^(ال)?(مؤسسة|شركة|مجموعة|مكتب|مطعم|عيادة|مركز|محل|صالون|مجمع|أم|أبو)$/.test(x)})[0]||w[0];return(/^ال./.test(g)?g.slice(2):g).charAt(0)}
 return w.slice(0,2).map(function(x){return x.charAt(0)}).join("").toUpperCase()}
function link(){var q=["co","t","o","s","g","n"].filter(function(k){return A[k]}).map(function(k){return k+"="+encodeURIComponent(A[k])}).join("&");
 return location.origin+location.pathname.replace(/index\.html$/,"")+"#yours"+(q?"?"+q:"")}
window.fbYours={get:function(){return{co:A.co,touched:touched,trade:A.t?ENG[A.t]+(A.o?" ("+A.o+")":""):"",slip:A.s?ENG[A.s]:"",goal:A.g?ENG[A.g]:"",raw:{t:A.t,o:A.o,s:A.s,g:A.g},needs:A.n,link:link()}}};
function mount(host,only,at){
 var head=el("div",{"class":"yh"}),bodyBox=el("div",{"class":"yy"}),tabs=el("div",{"class":"yt"}),
  phone=el("div",{"class":"yp",role:"group","aria-label":UI.endTap},[head,bodyBox,tabs]),why=el("p",{"class":"yw","aria-live":"polite"}),step=at||0,cards=[],end;
 function co(){return A.co||UI.yours}
 function go(v,by){view=v;draw(by);if(by)visit("yours_tap",v)}
 function who(p,sub,cls,extra){return el("div",{"class":"yc yrow "+(cls||"")},[el("i",{"class":"yav"},initials(p[0],"")),el("div",{},[el("b",{},p[0]),el("span",{},sub||p[1])]),extra])}
 function draw(){
  var d=T[A.t||"other"],P=d[2],first=P[0],body=[];
  if(view==="today"){
   var n=4;
   body.push(el("div",{"class":"yday"},[el("span",{},UI.hello),el("b",{},UI.count[3].replace("{n}",n))]));
   body.push(el("p",{"class":"ys r"},UI.waiting));
   body.push(cleared?el("div",{"class":"yc g"},el("b",{},UI.clear)):el("div",{"class":"yc r"},[el("div",{"class":"yrow"},[el("i",{"class":"yav"},initials(first[0],"")),el("div",{},[el("b",{},first[0]),el("span",{},first[1])]),el("em",{},UI.late)]),el("button",{type:"button","class":"yb",on:function(){go("ask",1)}},UI.write)]));
   if(A.n==="customers"||A.n==="both")body.push(el("div",{"class":"yc yx"},[el("b",{},X.grow),el("span",{},X.soon),el("button",{type:"button","class":"yb",on:function(){go("grow",1)}},X.see)]));
   if(A.n==="expert"||A.n==="both")body.push(el("div",{"class":"yc yx"},[el("b",{},X.exp),el("span",{},X.on),el("button",{type:"button","class":"yb",on:function(){go("expert",1)}},X.give)]));
   body.push(el("p",{"class":"ys b"},UI.planned));
   (cleared?[first]:[]).concat(P.slice(1)).forEach(function(p,i){body.push(who(p,"","",el("time",{},["10:00","11:30","14:00","16:30"][i])))});
  }else if(view==="ask"){
   body.push(el("p",{"class":"yq"},fill(UI.asked,first[0])));
   body.push(el("div",{"class":"ya"},[el("p",{},d[3].replace("{co}",function(){return co()})),el("small",{},UI.can)]));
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
  }else if(view==="deals"){
   d[1].forEach(function(s,i){var c=i===0?[P[1],P[3]]:i===1?[P[0]]:[P[2]];body.push(el("p",{"class":"ys "+["b","y","g"][i]},[s,el("u",{},String(c.length))]));c.forEach(function(p){body.push(who(p))})});
  }else{
   var S=L==="ar"?["جوجل","واتساب","إنستغرام"]:["Google","WhatsApp","Instagram"];S.push(UI.ref);
   body.push(el("p",{"class":"ys b"},UI.src));
   body.push(el("div",{"class":"yc ybars"},[12,9,6,5].map(function(n,i){return el("div",{"class":"yr"},[el("span",{},[S[i],el("b",{},String(n))]),el("i",{},el("b",{style:"width:"+Math.round(n/12*100)+"%"}))])})));
   body.push(el("p",{"class":"ys y"},UI.last));P.slice(0,3).forEach(function(p,i){body.push(who(p,S[i]))});
  }
  head.textContent="";head.appendChild(el("span",{"class":"yi"},A.co?initials(A.co,"F"):A.t?ico(A.t):"F"));head.appendChild(el("b",{dir:"auto"},co()));
  bodyBox.textContent="";body.forEach(function(b){bodyBox.appendChild(b)});bodyBox.scrollTop=0;
  bodyBox.classList.remove("in");void bodyBox.offsetWidth;bodyBox.classList.add("in");
  tabs.textContent="";[["today",UI.today],["deals",UI.deals],["ask",UI.ask]].forEach(function(t){tabs.appendChild(el("button",{type:"button","aria-pressed":String(view===t[0]),on:function(){go(t[0],1)}},[ico(t[0]),t[1]]))});
  var s=SLIP.filter(function(x){return x[0]===A.s})[0];why.textContent=view==="expert"?X.wExp:view==="grow"?X.wGrow:s?s[3]:UI.tap;
 }
 function use(k){if(!touched){touched=true;visit("yours_start",k)}if(k!=="co"&&k!=="o")visit("yours_pick",k+":"+A[k])}
 if(only){host.textContent="";host.classList.add("only");host.appendChild(el("div",{"class":"ystage"},[phone,why,el("p",{"class":"yn"},UI.note)]));return draw()}

 var name=el("input",{id:"yours-co",type:"text",maxlength:"60",autocomplete:"organization",placeholder:UI.coPh,dir:"auto","aria-label":UI.q[2],enterkeyhint:"done"}),
  oth=el("input",{id:"yours-o",type:"text",maxlength:"60",placeholder:UI.otherPh,dir:"auto","aria-label":UI.other,enterkeyhint:"next"}),timer=0,
  bar=el("div",{"class":"ybar"}),num=el("span",{"class":"ynum",role:"status"}),prev=el("button",{type:"button","class":"yback",on:function(){show(step-1,1)}},[ico("back"),UI.back]);
 name.value=A.co;oth.value=A.o;function fit(){var n=name.value.length;name.style.fontSize=n>30?"16px":n>20?"18px":""}fit();name.addEventListener("blur",function(){name.scrollLeft=0});
 name.addEventListener("input",function(){A.co=tidy(name.value,60);fit();use("co");head.replaceChildren(el("span",{"class":"yi"},A.co?initials(A.co,"F"):A.t?ico(A.t):"F"),el("b",{dir:"auto"},co()));if(view==="ask")draw()});
 oth.addEventListener("input",function(){A.o=tidy(oth.value,60)});
 function tiles(key,rows,cls,then){var w=el("div",{"class":cls,role:"group"});
  rows.forEach(function(r){w.appendChild(el("button",{type:"button","data-k":r[0],"aria-pressed":String(A[key]===r[0]),on:function(){
   A[key]=r[0];use(key);Array.prototype.forEach.call(w.children,function(b){b.setAttribute("aria-pressed",String(b.getAttribute("data-k")===r[0]))});then(r)}},[ico(r[0]),el("span",{},r[1])]))});return w}
 function soon(){clearTimeout(timer);timer=setTimeout(function(){show(step+1,1)},matchMedia("(prefers-reduced-motion:reduce)").matches?0:420)}
 function card(q,sub,kids){var c=el("div",{"class":"yq1"},[el("h3",{tabindex:"-1"},q),el("p",{"class":"ysub"},sub)].concat(kids));cards.push(c);return c}
 var ow=el("form",{"class":"yother"},[el("label",{"for":"yours-o"},UI.other),el("div",{},[oth,el("button",{type:"submit","class":"btn","aria-label":UI.next},ico("go"))])]);ow.hidden=A.t!=="other";
 ow.addEventListener("submit",function(e){e.preventDefault();show(step+1,1)});
 card(UI.q[0],UI.sub[0],[tiles("t",Object.keys(T).map(function(k){return[k,TILE[k]]}),"ytiles",function(r){cleared=false;view="today";ow.hidden=r[0]!=="other";if(r[0]!=="other"){A.o=oth.value="";soon()}else{clearTimeout(timer);oth.focus({preventScroll:true})}draw()}),ow]);
 card(UI.q[1],UI.sub[1],[tiles("s",SLIP,"yrows",function(r){cleared=false;go(r[2]);soon()})]);
 card(NEED[0],NEED[1],[tiles("n",NEED[2],"yrows",function(r){go(r[0]==="both"?"today":r[0]==="customers"?"grow":"expert");soon()})]);
 var nf=el("form",{"class":"yname"},[name,el("button",{type:"submit","class":"btn"},UI.next),el("button",{type:"button","class":"yz",on:function(){name.value=A.co="";fit();draw();show(cards.length,1)}},UI.skip)]);
 nf.addEventListener("submit",function(e){e.preventDefault();name.blur();show(cards.length,1)});
 card(UI.q[2],UI.sub[2],[nf]);
 var et=el("h3",{tabindex:"-1"}),ew=el("p",{"class":"ysub"});
 end=el("div",{"class":"yq1 yend"},[el("span",{"class":"yi ybig"}),et,ew,el("a",{"class":"btn",href:"#pricing","data-cta":"yours_plans"},UI.start),el("p",{"class":"yfree"},UI.free),el("a",{"class":"yz",href:"#demo","data-cta":"yours_link"},UI.leave),el("button",{type:"button","class":"yz yagain",on:function(){show(0,1)}},UI.again)]);
 function show(i,by){
  clearTimeout(timer);step=Math.max(0,Math.min(cards.length,i));var last=step===cards.length;
  cards.concat(end).forEach(function(c,k){c.hidden=k!==step});host.classList.toggle("done",last);
  bar.textContent="";cards.forEach(function(c,k){bar.appendChild(el("i",{"class":k<step?"on":k===step?"now":""}))});
  num.textContent=last?"":UI.step.replace("{a}",step+1).replace("{b}",cards.length);prev.hidden=last;prev.style.visibility=step?"visible":"hidden";
  if(last){var s=SLIP.filter(function(x){return x[0]===A.s})[0];et.textContent="";var p=UI.end.split("{co}");if(!A.co)et.textContent=UI.endNo;else{et.appendChild(document.createTextNode(p[0]));et.appendChild(el("bdi",{},co()));et.appendChild(document.createTextNode(p[1]))}
   ew.textContent=(s?s[3]+" ":"")+UI.endTap;var b=end.firstChild;b.textContent="";b.appendChild(A.co?document.createTextNode(initials(A.co,"F")):ico(A.t||"other"));view=s?s[2]:"today";draw();if(by)visit("yours_pick","done:1")}
  if(by){var c=last?end:cards[step],h=c.querySelector("h3");if(c===cards[cards.length-1]&&matchMedia("(pointer:fine)").matches)name.focus({preventScroll:true});else h.focus({preventScroll:true});
   var r=host.getBoundingClientRect();if(r.top<60||r.top>innerHeight*.6)host.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})}
 }
 host.textContent="";
 var top=el("div",{"class":"ytop"},[prev,bar,num]),q=el("div",{"class":"ycard"},[top].concat(cards,end)),stage=el("div",{"class":"ystage"},[phone,why,el("p",{"class":"yn"},UI.note)]);
 host.appendChild(q);host.appendChild(stage);
 draw();show(step);
}
/* the private page (my.js): the phone alone, filled from what they already told us */
window.fbYours.show=function(host,d){["co","t","o","s","g"].forEach(function(k){A[k]=tidy(d[k],60)});if(!T[A.t])A.t="";A.n=NEED[2].some(function(x){return x[0]===d.needs})?d.needs:"";
 var s=SLIP.filter(function(x){return x[0]===A.s})[0];view=A.n?"today":s?s[2]:"today";mount(host,true)};
function boot(){
 var h=document.querySelector("[data-fb-yours]");if(!h)return;
 var m=/^#yours\?(.*)$/.exec(location.hash);
 if(m){var q=new URLSearchParams(m[1]);A.co=tidy(q.get("co"),60);if(T[q.get("t")])A.t=q.get("t");if(A.t==="other")A.o=tidy(q.get("o"),60);
  var s=SLIP.filter(function(x){return x[0]===q.get("s")})[0];if(s){A.s=s[0];view=s[2]}
  if(/^(more|fast|time|team)$/.test(q.get("g")))A.g=q.get("g");if(NEED[2].some(function(x){return x[0]===q.get("n")}))A.n=q.get("n");touched=!!(A.co||A.t)}
 mount(h,false,touched?9:0);if(m){var y=document.getElementById("yours");if(y)y.scrollIntoView()}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
/* A tap while the page is still gliding can lose the jump on iPhone: if the page has not moved a moment later, go there. */
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a||a.hash.length<2)return;
 setTimeout(function(){if(e.defaultPrevented)return;var t=document.getElementById(a.hash.slice(1)),y=scrollY;if(!t)return;
  setTimeout(function(){if(Math.abs(scrollY-y)<4&&Math.abs(t.getBoundingClientRect().top)>innerHeight*.5)t.scrollIntoView()},160)},260)});
})();
