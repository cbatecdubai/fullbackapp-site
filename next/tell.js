/* Tell us your way (23 Dec 2026, Daly): type, talk, share the screen or drop files, all optional, then the visitor gets a private
   page made for his business. Loaded before demo-form.js, which calls fbTell.mount(form) and fbTell.send(). Files go to our own server only
   (tah_fb_page: private, type and size checked there again). FB_TRY = the try copy: everything stays in this browser. */
(function(){
var L=(document.documentElement.lang||"en").slice(0,2).toLowerCase();if(!/^(en|fr|ar)$/.test(L))L="en";
var API="https://talentalliancehub.com/fbpage/",MB=1048576,TRY=!!window.FB_TRY;
var CAP={voice:[2,8*MB],screen:[1,60*MB],photo:[6,8*MB],doc:[3,20*MB]};
var W={
en:{title:"Get your own page",line:"Leave your WhatsApp and we open a private page for your business: your app, the part that fits your need, and your plan. We use your number to send it and to answer you.",send:"Open my page",company:"Business name (optional)",
 head:"Want to tell us more? Do it your way.",opt:"Optional. Skip it if you are in a hurry.",type:"Type",talk:"Talk",screen:"Share my screen",file:"Add files",drop:"or drop files here",ph:"What does a normal day look like, and where do customers slip away?",note:"Your message",
 rec:"Recording",stop:"Stop",cancel:"Cancel",remove:"Remove",voice:"Voice note",scr:"Screen recording",max:"up to {n} minutes",phone:"On a phone, record your screen first, then add the video here.",
 safe:"Only our team sees this. We use it to prepare your app, and delete it when you ask.",priv:"Privacy",
 e_mic:"The microphone is blocked. Allow it in your browser, or type instead.",e_screen:"Screen sharing did not start. You can add files instead.",e_type:"{f}: we can take photos, videos, PDF, Word, Excel and text files.",e_size:"{f} is too big. The limit is {n} MB.",e_count:"That is the most we can take of this kind.",e_rec:"Stop your recording first, then send.",e_many:"We already have your request. Look at your WhatsApp.",
 sending:"Sending {i} of {n}",ready:"Your page is ready, {f}.",wa:"We also send it to your WhatsApp.",open:"Open my page",lost:"These did not go through: {f}. Your page is ready anyway.",again:"Try them again",left:"Our team prepares a few workspaces by hand each day. {n} left today.",left1:"Our team prepares a few workspaces by hand each day. 1 left today.",none:"Today’s hand-made set-ups are taken. Your page opens now, and our team prepares yours next."},
fr:{title:"Recevez votre propre page",line:"Laissez votre WhatsApp et nous ouvrons une page privée pour votre entreprise : votre application, ce qui répond à votre besoin et votre formule. Votre numéro sert à vous l’envoyer et à vous répondre.",send:"Ouvrir ma page",company:"Nom de l’entreprise (facultatif)",
 head:"Vous voulez en dire plus ? À votre façon.",opt:"Facultatif. Passez si vous êtes pressé.",type:"Écrire",talk:"Parler",screen:"Montrer mon écran",file:"Ajouter des fichiers",drop:"ou déposez vos fichiers ici",ph:"À quoi ressemble une journée normale, et où perdez-vous des clients ?",note:"Votre message",
 rec:"Enregistrement",stop:"Arrêter",cancel:"Annuler",remove:"Retirer",voice:"Message vocal",scr:"Enregistrement d’écran",max:"{n} minutes maximum",phone:"Sur téléphone, enregistrez d’abord votre écran, puis ajoutez la vidéo ici.",
 safe:"Seule notre équipe y a accès. Cela sert à préparer votre application, et nous le supprimons sur demande.",priv:"Confidentialité",
 e_mic:"Le micro est bloqué. Autorisez-le dans votre navigateur, ou écrivez.",e_screen:"Le partage d’écran n’a pas démarré. Vous pouvez ajouter des fichiers.",e_type:"{f} : nous acceptons les photos, vidéos, PDF, Word, Excel et fichiers texte.",e_size:"{f} est trop lourd. La limite est de {n} Mo.",e_count:"C’est le maximum pour ce type de fichier.",e_rec:"Arrêtez d’abord l’enregistrement, puis envoyez.",e_many:"Nous avons déjà votre demande. Regardez votre WhatsApp.",
 sending:"Envoi {i} sur {n}",ready:"Votre page est prête, {f}.",wa:"Nous vous l’envoyons aussi sur WhatsApp.",open:"Ouvrir ma page",lost:"Ceci n’est pas passé : {f}. Votre page est prête quand même.",again:"Réessayer",left:"Notre équipe prépare chaque jour quelques espaces à la main. Il en reste {n} aujourd’hui.",left1:"Notre équipe prépare chaque jour quelques espaces à la main. Il en reste 1 aujourd’hui.",none:"Les préparations à la main du jour sont prises. Votre page s’ouvre maintenant, et la vôtre est la prochaine."},
ar:{title:"صفحتك الخاصة",line:"اكتب رقم واتساب ونفتح لك صفحة خاصة بشركتك: تطبيقك، والجزء اللي يناسب احتياجك، وباقتك. نستخدم رقمك لإرسالها والرد عليك.",send:"افتح صفحتي",company:"اسم الشركة (اختياري)",
 head:"تريد تخبرنا أكثر؟ بالطريقة اللي تناسبك.",opt:"اختياري. تجاوزه إذا كنت مستعجلاً.",type:"اكتب",talk:"تكلم",screen:"شارك شاشتي",file:"أضف ملفات",drop:"أو اسحب الملفات هنا",ph:"كيف يكون يومك العادي، ووين يضيع منك العملاء؟",note:"رسالتك",
 rec:"جاري التسجيل",stop:"إيقاف",cancel:"إلغاء",remove:"حذف",voice:"رسالة صوتية",scr:"تسجيل شاشة",max:"حتى {n} دقائق",phone:"من الجوال: سجّل شاشتك أولاً، ثم أضف الفيديو هنا.",
 safe:"يشوفها فريقنا فقط. نستخدمها لتجهيز تطبيقك، ونحذفها متى طلبت.",priv:"الخصوصية",
 e_mic:"الميكروفون مقفل. اسمح به من المتصفح، أو اكتب.",e_screen:"لم تبدأ مشاركة الشاشة. تقدر تضيف ملفات بدلاً منها.",e_type:"{f}: نستقبل الصور والفيديو وPDF وWord وExcel والملفات النصية.",e_size:"{f} حجمه كبير. الحد {n} ميجا.",e_count:"وصلت للحد من هذا النوع.",e_rec:"أوقف التسجيل أولاً، ثم أرسل.",e_many:"وصلنا طلبك. راجع واتساب.",
 sending:"إرسال {i} من {n}",ready:"صفحتك جاهزة يا {f}.",wa:"ونرسلها لك أيضاً على واتساب.",open:"افتح صفحتي",lost:"هذه الملفات لم تصل: {f}. وصفحتك جاهزة.",again:"حاول مرة أخرى",left:"فريقنا يجهّز عدداً محدوداً بنفسه كل يوم. المتبقي اليوم: {n}.",left1:"فريقنا يجهّز عدداً محدوداً بنفسه كل يوم. المتبقي اليوم: 1.",none:"اكتمل عدد اليوم. صفحتك تفتح الآن، وأنت التالي عند فريقنا."}}[L];
function el(t,a,k){var e=document.createElement(t);for(var x in a||{}){if(x==="on")e.addEventListener("click",a.on);else e.setAttribute(x,a[x])}
 [].concat(k===undefined?[]:k).forEach(function(c){e.appendChild(typeof c==="string"?document.createTextNode(c):c)});return e}
function visit(k,c){try{window.fbVisit.send(k,c)}catch(e){}}
function kindOf(f){var n=(f.name||"").toLowerCase(),t=f.type||"";
 if(/^image\/(jpeg|png|webp|heic|heif)$/.test(t)||/\.(jpe?g|png|webp|heic)$/.test(n))return"photo";
 if(/^video\/(mp4|webm|quicktime)$/.test(t)||/\.(mp4|mov|webm)$/.test(n))return"screen";
 if(/^audio\//.test(t)&&/\.(m4a|ogg|weba|webm|mp4|opus)$/.test(n))return"voice";
 if(/\.(pdf|docx|xlsx|txt|csv)$/.test(n))return"doc";return""}
function mb(n){return n<MB?Math.max(1,Math.round(n/1024))+" KB":(n/MB).toFixed(1)+" MB"}
function clock(s){return Math.floor(s/60)+":"+("0"+s%60).slice(-2)}

function mount(form,box){
 var items=[],rec=null,note=el("textarea",{id:"tell-note",maxlength:"2000",rows:"4",placeholder:W.ph,dir:"auto"}),
  nw=el("label",{"class":"fbd-f","for":"tell-note"},[el("span",{},W.note),note]),list=el("ul",{"class":"tl"}),msg=el("p",{"class":"fbd-err",role:"alert"}),live=el("div",{"class":"trec",role:"status"}),
  pick=el("input",{type:"file",id:"tell-file",multiple:"",accept:"image/jpeg,image/png,image/webp,image/heic,video/mp4,video/webm,video/quicktime,audio/mp4,audio/ogg,.m4a,.pdf,.docx,.xlsx,.txt,.csv",tabindex:"-1","aria-hidden":"true"});
 nw.hidden=live.hidden=msg.hidden=true;
 function say(t){msg.textContent=t||"";msg.hidden=!t}
 function draw(){list.textContent="";items.forEach(function(it){
  var li=el("li",{},[el("span",{"class":"tn",dir:"auto"},it.label),el("small",{},mb(it.file.size))]);
  if(it.kind==="voice"){var a=el("audio",{controls:"",src:it.url=it.url||URL.createObjectURL(it.file),"aria-label":it.label});li.appendChild(a)}
  li.appendChild(el("button",{type:"button","aria-label":W.remove+" "+it.label,on:function(){items.splice(items.indexOf(it),1);if(it.url)URL.revokeObjectURL(it.url);say("");draw()}},"×"));list.appendChild(li)})}
 function add(file,kind,label){var c=CAP[kind];
  if(!kind)return say(W.e_type.replace("{f}",file.name));
  if(items.filter(function(i){return i.kind===kind}).length>=c[0])return say(W.e_count);
  if(file.size>c[1])return say(W.e_size.replace("{f}",label||file.name).replace("{n}",c[1]/MB));
  if(!file.size)return;
  items.push({file:file,kind:kind,label:label||file.name});visit("tell_add",kind);draw()}
 function take(files){say("");[].forEach.call(files,function(f){add(f,kindOf(f))})}
 pick.addEventListener("change",function(){take(pick.files);pick.value=""});
 function record(kind,stream,mins,extra){
  var video=kind==="screen",types=video?["video/webm;codecs=vp9,opus","video/webm","video/mp4"]:["audio/webm;codecs=opus","audio/mp4","audio/ogg"],
   type=types.filter(function(t){return MediaRecorder.isTypeSupported(t)})[0]||"",parts=[],keep=true,secs=0,
   mr=new MediaRecorder(stream,Object.assign(type?{mimeType:type}:{},{audioBitsPerSecond:48000},video?{videoBitsPerSecond:1600000}:{})),t=el("b",{},"0:00");
  function off(){[stream].concat(extra||[]).forEach(function(s){s.getTracks().forEach(function(k){k.stop()})})}
  function stop(){if(mr.state!=="inactive")mr.stop()}
  var tick=setInterval(function(){secs++;t.textContent=clock(secs);if(secs>=mins*60)stop()},1000);
  mr.ondataavailable=function(e){if(e.data&&e.data.size)parts.push(e.data)};
  mr.onstop=function(){clearInterval(tick);off();rec=null;live.hidden=true;live.textContent="";form.classList.remove("rec");
   if(keep&&parts.length){var b=new Blob(parts,{type:(mr.mimeType||type).split(";")[0]});add(b,kind,(video?W.scr:W.voice)+" "+clock(secs))}};
  rec={stop:stop};live.textContent="";
  [el("i",{}),el("span",{},W.rec),t,el("small",{},W.max.replace("{n}",mins)),el("button",{type:"button","class":"btn",on:stop},W.stop),el("button",{type:"button","class":"tx",on:function(){keep=false;stop()}},W.cancel)].forEach(function(x){live.appendChild(x)});
  live.hidden=false;form.classList.add("rec");mr.start(1000);live.querySelector(".btn").focus({preventScroll:true});
  if(video)stream.getVideoTracks()[0].addEventListener("ended",stop)}
 function talk(){if(rec)return;say("");
  if(!(navigator.mediaDevices&&window.MediaRecorder))return say(W.e_mic);
  navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}}).then(function(s){record("voice",s,3)}).catch(function(){say(W.e_mic)})}
 function screen(){if(rec)return;say("");
  navigator.mediaDevices.getDisplayMedia({video:{frameRate:12,width:{max:1600}},audio:false}).then(function(v){
   /* his voice over the screen when he allows the microphone; without it the recording is silent, never lost */
   return navigator.mediaDevices.getUserMedia({audio:true}).then(function(a){record("screen",new MediaStream(v.getVideoTracks().concat(a.getAudioTracks())),4,[v,a])},function(){record("screen",v,4)})
  }).catch(function(){say(W.e_screen)})}
 var canScreen=!!(navigator.mediaDevices&&navigator.mediaDevices.getDisplayMedia&&window.MediaRecorder)&&!/Android|iPhone|iPad/.test(navigator.userAgent);
 function b(t,icon,on){return el("button",{type:"button","class":"tb",on:on},[ico(icon),el("span",{},t)])}
 var tw=el("fieldset",{"class":"tell"},[el("legend",{},W.head),el("p",{"class":"small"},W.opt),
  el("div",{"class":"tbs"},[b(W.type,"M4 20h4L19 9l-4-4L4 16z",function(){nw.hidden=!nw.hidden&&!note.value?true:false;if(!nw.hidden)note.focus()}),
   b(W.talk,"M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3",talk)]
   .concat(canScreen?[b(W.screen,"M3 5h18v11H3zM8 20h8M12 16v4",screen)]:[],[b(W.file,"M12 16V5M7 10l5-5 5 5M4 19h16",function(){pick.click()})])),
  canScreen?el("p",{"class":"small td"},W.drop):el("p",{"class":"small"},W.phone),live,nw,list,msg,pick,
  el("p",{"class":"small ts"},[W.safe+" ",el("a",{href:"/privacy.html",target:"_blank",rel:"noopener"},W.priv)])]);
 var deep=0;["dragenter","dragover","dragleave","drop"].forEach(function(k){tw.addEventListener(k,function(e){
  if(!e.dataTransfer||[].indexOf.call(e.dataTransfer.types||[],"Files")<0)return;e.preventDefault();
  deep=k==="dragenter"?deep+1:k==="dragleave"?deep-1:k==="drop"?0:deep;tw.classList.toggle("over",deep>0);if(k==="drop")take(e.dataTransfer.files)})});
 form.appendChild(tw);form.classList.add("wide");
 var left=el("p",{"class":"tleft",hidden:""});box.insertBefore(left,form.parentNode===box?form:null);
 leftToday(function(n){if(typeof n!=="number")return;left.textContent=n>1?W.left.replace("{n}",n):n===1?W.left1:W.none;left.hidden=false});

 function send(d,done,fail){
  d.note=note.value.trim();
  post("new",d).then(function(r){
   if(!r||!r.ok){if(r&&r.error==="many")return fail(W.e_many);return done(false)}
   done(true);
   var url=TRY?r.page:"/my?k="+r.k,wrap=el("div",{"class":"fbd-done",role:"status"}),h=el("strong",{}),p=el("p",{}),go=el("a",{"class":"btn",href:url,"data-cta":"page_open"},W.open);
   wrap.appendChild(h);wrap.appendChild(p);wrap.appendChild(go);box.appendChild(wrap);
   function end(lost){h.textContent=W.ready.replace("{f}",d.who.split(" ")[0]);p.textContent=lost.length?W.lost.replace("{f}",lost.map(function(i){return i.label}).join(", ")):W.wa;go.hidden=false;
    var old=wrap.querySelector(".tx");if(old)old.remove();
    if(lost.length)wrap.appendChild(el("button",{type:"button","class":"tx",on:function(){up(lost)}},W.again));else go.focus({preventScroll:true})}
   function up(todo){var lost=[],i=0;go.hidden=true;p.textContent="";
    (function next(){if(i>=todo.length)return end(lost);var it=todo[i++];h.textContent=W.sending.replace("{i}",i).replace("{n}",todo.length);
     post("file",{up:r.up,kind:it.kind,file:it.file}).then(function(x){if(!x||!x.ok)lost.push(it);next()},function(){lost.push(it);next()})})()}
   up(items.slice());wrap.scrollIntoView({block:"center",behavior:"smooth"});
  },function(){done(false)})}
 return{send:send,busy:function(){return rec?W.e_rec:""}}}

function post(path,d){
 if(TRY)return tryPost(path,d);
 var fd=new FormData();for(var k in d)if(d[k])k==="file"?fd.append(k,d[k],"file"):fd.append(k,d[k]);
 return fetch(API+path,{method:"POST",body:fd}).then(function(r){return r.json()})}
function leftToday(cb){if(TRY)return cb(window.FB_TRY.left);fetch(API+"left").then(function(r){return r.json()}).then(function(j){cb(j.left)}).catch(function(){})}
/* the try copy: nothing leaves the browser */
function tryPost(path,d){return new Promise(function(ok){setTimeout(function(){
 if(path==="new")try{sessionStorage.setItem("fb_try",JSON.stringify({ok:true,first:d.who.split(" ")[0],co:d.co,t:d.t,o:d.o,s:d.s,g:d.g,needs:d.needs,lang:d.lang,device:d.device,held:true}))}catch(e){}
 ok({ok:true,k:"",page:"/next/my.html?try=1&lang="+L,up:"try"})},350)})}
function ico(d){var s=document.createElementNS("http://www.w3.org/2000/svg","svg"),p=document.createElementNS("http://www.w3.org/2000/svg","path");s.setAttribute("viewBox","0 0 24 24");s.setAttribute("aria-hidden","true");p.setAttribute("d",d);s.appendChild(p);return s}
window.fbTell={mount:mount,words:{title:W.title,line:W.line,send:W.send,company:W.company}};
})();
