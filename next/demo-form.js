/* Fullback app link form (22 Dec 2026): the visitor leaves a number and gets the app link on WhatsApp. The first message is
   sent by first_touch.py from the "Phone type" line below, so keep that line and the words "Fullback demo request". One file for every page: put <div data-fb-demo></div> where the form goes
   and <script src="/demo-form.js?v=1" defer></script> once. The language comes from <html lang> (fr, ar, else en).
   The request becomes a lead in the TAH CRM through the public website form; the ad click (gclid, gbraid, wbraid)
   and the five utm values travel in the text the CRM reads into its ad fields. Our own test traffic (tah_qa=1)
   is named ZZTEST, so the CRM archives it and Google never counts it. */
(function(){
var CRM = "https://talentalliancehub.com/website/form/crm.lead";
var T = {
 en:{title:"Get your app link on WhatsApp", line:"Tell us where to send it. We use your number to send your link and to answer your questions there.",
     name:"Your name", company:"Company (optional)", phone:"Your WhatsApp number", ph:"+1 555 123 4567", which:"Which phone do you have?", send:"Send me the app link",
     sending:"Sending…", done:"Your link is on its way to WhatsApp.", now:"Want it right now? Open it here, then tap Try the demo.",
     ios:"Open in the App Store", android:"Open the Android steps", e_which:"Choose iPhone or Android so we send the right link.",
     e_name:"Please add your name.", e_phone:"Please check the number, with the country code, for example +44 or +971.",
     e_net:"That did not go through. Please try again.", lang:"English"},
 fr:{title:"Recevez le lien de l’application sur WhatsApp", line:"Dites-nous où l’envoyer. Votre numéro sert à vous envoyer le lien et à répondre à vos questions.",
     name:"Votre nom", company:"Entreprise (facultatif)", phone:"Votre numéro WhatsApp", ph:"+33 6 12 34 56 78", which:"Quel téléphone avez-vous ?", send:"Envoyez-moi le lien",
     sending:"Envoi…", done:"Votre lien arrive sur WhatsApp.", now:"Vous le voulez tout de suite ? Ouvrez-le ici, puis touchez « Essayer la démo ».",
     ios:"Ouvrir dans l’App Store", android:"Voir les étapes Android", e_which:"Choisissez iPhone ou Android pour recevoir le bon lien.",
     e_name:"Indiquez votre nom.", e_phone:"Vérifiez le numéro, avec l’indicatif du pays, par exemple +33 ou +32.",
     e_net:"L’envoi n’a pas abouti. Réessayez.", lang:"French"},
 ar:{title:"استلم رابط التطبيق على واتساب", line:"اكتب رقمك ونرسل لك الرابط عليه. نستخدم رقمك لإرسال الرابط والرد على أسئلتك.",
     name:"اسمك", company:"اسم الشركة (اختياري)", phone:"رقم واتساب", ph:"+971 50 123 4567", which:"ما نوع جوالك؟", send:"أرسلوا لي الرابط",
     sending:"جاري الإرسال…", done:"الرابط في طريقه إليك على واتساب.", now:"تريده الآن؟ افتحه من هنا، ثم اضغط «جرّب النسخة التجريبية».",
     ios:"افتح في App Store", android:"خطوات الأندرويد", e_which:"اختر آيفون أو أندرويد حتى نرسل لك الرابط الصحيح.",
     e_name:"اكتب اسمك.", e_phone:"تأكد من الرقم مع رمز الدولة، مثل ‎+971‎ أو ‎+966‎.",
     e_net:"لم يصلنا طلبك. حاول مرة أخرى.", lang:"Arabic"}
};
var L = ((document.documentElement.lang || "en").slice(0, 2).toLowerCase());
if (!T[L]) L = "en";
var S = T[L]; if (window.fbTell) Object.assign(S, fbTell.words);
var STORE = {iphone: "https://apps.apple.com/app/id6834166178", android: "https://talentalliancehub.com/" + (L === "en" ? "" : L + "/") + "fullback/play"};
/* the phone this page is open on: iphone, android, or "" on a computer, where the visitor picks */
function device(){
  var u = navigator.userAgent;
  return /iPhone|iPad|iPod/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1) ? "iphone" : /Android/.test(u) ? "android" : "";
}
/* the country code is filled in from the visitor's time zone, so most people type only the number they know */
var DIAL = {"Europe/London":44,"Europe/Dublin":353,"Europe/Paris":33,"Europe/Brussels":32,"Europe/Zurich":41,"Europe/Luxembourg":352,"Europe/Berlin":49,"Europe/Madrid":34,"Europe/Rome":39,"Europe/Amsterdam":31,"Europe/Lisbon":351,"Europe/Vienna":43,"Europe/Warsaw":48,"Europe/Stockholm":46,"Europe/Oslo":47,"Europe/Copenhagen":45,"Europe/Istanbul":90,"Asia/Dubai":971,"Asia/Riyadh":966,"Asia/Qatar":974,"Asia/Bahrain":973,"Asia/Kuwait":965,"Asia/Muscat":968,"Asia/Baku":994,"Asia/Karachi":92,"Asia/Kolkata":91,"Asia/Calcutta":91,"Asia/Singapore":65,"Africa/Cairo":20,"Africa/Casablanca":212,"Africa/Algiers":213,"Africa/Tunis":216,"Africa/Lagos":234,"Africa/Johannesburg":27,"Africa/Nairobi":254,"America/New_York":1,"America/Chicago":1,"America/Denver":1,"America/Phoenix":1,"America/Los_Angeles":1,"America/Detroit":1,"America/Toronto":1,"America/Montreal":1,"America/Vancouver":1,"America/Edmonton":1,"America/Winnipeg":1,"America/Halifax":1,"Australia/Sydney":61,"Australia/Melbourne":61,"Australia/Brisbane":61,"Australia/Perth":61,"Pacific/Auckland":64};
var CODE = ""; try { CODE = String(DIAL[Intl.DateTimeFormat().resolvedOptions().timeZone] || ""); } catch(e){}
function intl(p){
  p = p.replace(/[^\d+]/g, "");
  /* the box starts with a country code: a full number typed or pasted after it ("+216 +44 7...", "+216 0044 7...") wins */
  if (p.lastIndexOf("+") > 0) p = p.slice(p.lastIndexOf("+"));
  var own = "+" + CODE;
  if (CODE && p.indexOf(own + "00") === 0) p = p.slice(own.length);
  if (p.indexOf("00") === 0) p = "+" + p.slice(2);
  if (!CODE) return p;
  var rest = p.charAt(0) !== "+" ? p : p.indexOf(own) === 0 ? p.slice(own.length) : null;
  if (rest === null) return p;                                             /* another country's number, already whole */
  if (rest.indexOf(CODE) === 0 && rest.length > (/^(65|45|47)$/.test(CODE) ? 9 : 10)) rest = rest.slice(CODE.length);   /* the code typed twice */
  return own + (CODE === "39" ? rest : rest.replace(/^0/, ""));
}
function visit(kind, choice){ try { window.fbVisit.send(kind, choice); } catch(e){} }
var KEYS = ["gclid", "gbraid", "wbraid", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
/* the first ad touch is kept 90 days, so a visitor who reads the page and comes back still carries the click */
function trail(){
  var out = {}, now = Date.now(), saved = {};
  try { saved = JSON.parse(localStorage.getItem("fb_trail") || "{}"); } catch(e){}
  if (saved.t && now - saved.t < 7776e6) out = saved.v || {};
  var q = new URLSearchParams(location.search), fresh = {};
  KEYS.forEach(function(k){ var v = q.get(k); if (v) fresh[k] = v.slice(0, 200); });
  if (fresh.gclid || fresh.gbraid || fresh.wbraid || fresh.utm_source) out = fresh;
  if (!out.gclid && !out.gbraid && !out.wbraid) {
    var m = /(?:^|; )_gcl_aw=GCL\.\d+\.([^;]+)/.exec(document.cookie); if (m) out.gclid = m[1];
  }
  try { if (Object.keys(out).length) localStorage.setItem("fb_trail", JSON.stringify({t: saved.t && out === saved.v ? saved.t : now, v: out})); } catch(e){}
  return out;
}
var TR = trail();
var QA = /(^|; )tah_qa=1/.test(document.cookie) || /[?&]tah_qa=1/.test(location.search);
function css(){
  if (document.getElementById("fb-demo-css")) return;
  var l = document.createElement("link"); l.id = "fb-demo-css"; l.rel = "stylesheet"; l.href = "/demo-form.css?v=3";
  document.head.appendChild(l);
}
function el(tag, attrs, text){
  var e = document.createElement(tag);
  for (var k in attrs) e.setAttribute(k, attrs[k]);
  if (text) e.textContent = text;
  return e;
}
function field(id, label, type, extra){
  var w = el("label", {"class": "fbd-f", "for": id}); w.appendChild(el("span", {}, label));
  var i = el("input", Object.assign({id: id, name: id, type: type}, extra || {})); w.appendChild(i);
  return w;
}
function digits(s){ return (s || "").replace(/\D/g, ""); }
function mount(host){
  css();
  var n = Math.random().toString(36).slice(2, 7);
  var box = el("div", {"class": "fbd", dir: L === "ar" ? "rtl" : "ltr", lang: L});
  var head = el("h2", {}, S.title), line = el("p", {"class": "lead"}, S.line), meet = false;
  box.appendChild(head); box.appendChild(line);
  var f = el("form", {"class": "fbd-form", novalidate: "novalidate"});
  /* tell.js: the optional voice note, screen recording and files, and the visitor's own page as the answer */
  var tell = window.fbTell && fbTell.mount(f, box);
  f.appendChild(field("fbd-name-" + n, S.name, "text", {autocomplete: "name", maxlength: "80", required: "required"}));
  f.appendChild(field("fbd-co-" + n, S.company, "text", {autocomplete: "organization", maxlength: "100"}));
  f.appendChild(field("fbd-ph-" + n, S.phone, "tel", {autocomplete: "tel", inputmode: "tel", maxlength: "30", placeholder: S.ph, dir: "ltr", required: "required"}));
  var phone = device(), pick = null;
  var tel = f.querySelector("#fbd-ph-" + n);
  if (CODE) {
    tel.value = "+" + CODE + " ";
    /* the finger can land before the code: while only the code is there, typing always goes after it */
    var end = function(){ if (tel.value === "+" + CODE + " ") tel.setSelectionRange(tel.value.length, tel.value.length); };
    tel.addEventListener("focus", function(){ end(); setTimeout(end, 0); }); tel.addEventListener("click", end);
  }
  if (!phone) {
    pick = el("fieldset", {"class": "fbd-pick"}); pick.appendChild(el("legend", {}, S.which));
    [["iphone", "iPhone"], ["android", "Android"]].forEach(function(o){
      var w = el("label", {}), r = el("input", {type: "radio", name: "fbd-which-" + n, value: o[0]});
      r.addEventListener("change", function(){ phone = o[0]; }); w.appendChild(r); w.appendChild(el("span", {}, o[1])); pick.appendChild(w);
    });
    f.appendChild(pick);
  }
  /* the business name typed on the demo phone is not asked twice */
  /* listened for on the whole page: that box can be built after this form */
  var coBox = f.querySelector("#fbd-co-" + n), typed = false; coBox.addEventListener("input", function(){ typed = true; });
  var same = function(){ var y = document.getElementById("yours-co"); if (y && !typed) coBox.value = y.value; };
  document.addEventListener("input", function(e){ if (e.target && e.target.id === "yours-co") same(); }); same();
  var started = false; f.addEventListener("input", function(){ if (!started) { started = true; visit("form_start", ""); } });
  var err = el("p", {"class": "fbd-err", role: "alert", hidden: "hidden"});
  var btn = el("button", {"class": "btn", type: "submit"}, S.send);
  f.appendChild(err); f.appendChild(btn);
  box.appendChild(f);
  /* meet.js: "Book a meeting" was pressed, so the same form says what happens next */
  document.addEventListener("fb:meet", function(e){
    if (f.hidden) return;
    meet = true; S = Object.assign({}, S, e.detail);
    head.textContent = S.title; line.textContent = S.line; if (!btn.disabled) btn.textContent = S.send;
  });
  function sent(){ box.dispatchEvent(new CustomEvent("fb:sent", {bubbles: true})); }
  var ok = el("div", {"class": "fbd-done", role: "status", hidden: "hidden"});
  ok.appendChild(el("strong", {}, S.done)); ok.appendChild(el("p", {}, S.now));
  var open = el("a", {"class": "btn", "data-cta": "form_store"}); ok.appendChild(open);
  box.appendChild(ok);
  host.innerHTML = ""; host.appendChild(box);
  f.addEventListener("submit", function(ev){
    ev.preventDefault();
    var name = f.querySelector("#fbd-name-" + n).value.trim(), co = f.querySelector("#fbd-co-" + n).value.trim();
    var ph = f.querySelector("#fbd-ph-" + n).value.trim();
    ph = intl(ph);
    function bad(t, why, at){ err.textContent = t; err.hidden = false; visit("form_error", why); if (at) at.focus(); }
    if (!name) return bad(S.e_name, "name", f.querySelector("#fbd-name-" + n));
    if (ph.charAt(0) !== "+" || digits(ph).length < 8 || digits(ph).length > 15) return bad(S.e_phone, "phone", f.querySelector("#fbd-ph-" + n));
    if (!phone) return bad(S.e_which, "which", pick.querySelector("input"));
    if (tell && tell.busy()) return bad(tell.busy(), "recording");
    err.hidden = true; btn.disabled = true; btn.textContent = S.sending;
    var who = (QA ? "ZZTEST " : "") + name;
    var lines = ["Fullback demo request (" + location.host + location.pathname + ", form of 22 Dec 2026). Site language: " + S.lang + ".",
                 "Company: " + (co || "not given") + ". WhatsApp: " + ph + ".",
                 "Phone type: " + (phone === "iphone" ? "iPhone" : "Android") + ".",
                 "Asked for: the Fullback app link on WhatsApp." + (window.fbVisit ? " Visit " + fbVisit.id + "." : "")];
    if (meet) lines.push("Also asked for: a meeting.");
    var click = TR.gclid ? "gclid:" + TR.gclid : TR.gbraid ? "gbraid:" + TR.gbraid : TR.wbraid ? "wbraid:" + TR.wbraid : "";
    if (click) lines.push("Ad click: " + click);
    if (TR.utm_source || TR.utm_campaign || click)
      lines.push("UTM (source|medium|campaign|content|term): " + ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]
        .map(function(k){ return (TR[k] || "").replace(/[|\n<]/g, " "); }).join("|"));
    var mine = window.fbYours && fbYours.get();
    if (mine && mine.touched) {                        /* what they told the phone on the page (yours.js) */
      if (mine.trade) lines.push("Business: " + mine.trade + ".");
      if (mine.slip) lines.push("What slips through: " + mine.slip + ".");
      if (mine.goal) lines.push("Wants most: " + mine.goal + ".");
      lines.push("Their own demo: " + mine.link);
    }
    function fail(){ btn.disabled = false; btn.textContent = S.send; bad(S.e_net, "network"); }
    function classic(){
    var fd = new FormData();
    fd.append("name", "Fullback demo - " + who + (co ? " (" + co + ")" : ""));
    fd.append("contact_name", who);
    if (co) fd.append("partner_name", co);
    fd.append("phone", ph);
    fd.append("user_id", "2");
    fd.append("description", lines.join("\n"));
    /* the CRM answers without cross-site headers, so the reply is not readable here: a request that left is a request sent */
    fetch(CRM, {method: "POST", body: fd, mode: "no-cors", keepalive: true}).then(function(){
      open.href = STORE[phone]; open.textContent = phone === "iphone" ? S.ios : S.android;
      f.hidden = true; ok.hidden = false; visit("form_sent", phone); sent();
      if (!QA && window.gtag) try { { gtag("event", "generate_lead", {form: "fullback_demo", lang: L}); gtag("event", "conversion", {send_to: "AW-18610026807/69x8CJ_aytIdELfy-alF"}); } } catch(e){}
    }).catch(function(){ btn.disabled = false; btn.textContent = S.send; bad(S.e_net, "network"); });
    }
    if (!tell) return window.FB_TRY ? fail() : classic();   /* the test copy never reaches the real list */
    var m = mine || {}, raw = m.raw || {};
    tell.send({who: name, co: co, phone: ph, lang: L, t: raw.t, o: raw.o, s: raw.s, g: raw.g, needs: m.needs, trade: m.touched ? m.trade : "", slip: m.touched ? m.slip : "",
      goal: m.touched ? m.goal : "", demo: m.touched ? m.link : "", device: phone, path: location.pathname, visit: window.fbVisit ? fbVisit.id : "", click: click,
      utm: (/^UTM[^:]*: (.*)$/m.exec(lines.join("\n")) || [])[1], tah_qa: QA ? "1" : ""}, function(ok){
        if (!ok) return window.FB_TRY ? fail() : classic();             /* our page server did not answer: the request still reaches us the old way */
        f.hidden = true; visit("form_sent", phone); sent();
        if (!QA && !window.FB_TRY && window.gtag) try { gtag("event", "generate_lead", {form: "fullback_demo", lang: L}); gtag("event", "conversion", {send_to: "AW-18610026807/69x8CJ_aytIdELfy-alF"}); } catch(e){}
      }, function(why){ btn.disabled = false; btn.textContent = S.send; bad(why || S.e_net, "network"); });
  });
}
function go(){ Array.prototype.forEach.call(document.querySelectorAll("[data-fb-demo]"), mount); }
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
})();
