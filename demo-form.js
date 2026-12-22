/* Fullback demo request (22 Dec 2026). One file for every page: put <div data-fb-demo></div> where the form goes
   and <script src="/demo-form.js?v=1" defer></script> once. The language comes from <html lang> (fr, ar, else en).
   The request becomes a lead in the TAH CRM through the public website form; the ad click (gclid, gbraid, wbraid)
   and the five utm values travel in the text the CRM reads into its ad fields. Our own test traffic (tah_qa=1)
   is named ZZTEST, so the CRM archives it and Google never counts it. */
(function(){
var CRM = "https://talentalliancehub.com/website/form/crm.lead";
var T = {
 en:{title:"Ask for a demo of the app", line:"Leave your number and we will message you on WhatsApp to set a time that suits you.",
     name:"Your name", company:"Company name", phone:"Mobile (WhatsApp)", ph:"+1 555 123 4567", send:"Send the request",
     sending:"Sending…", done:"Got it. We will message you on WhatsApp to set the time.",
     e_name:"Please add your name.", e_phone:"Please add your mobile with the country code, for example +44 or +971.",
     e_net:"That did not go through. Please try again.", lang:"English"},
 fr:{title:"Demandez une démo de l’application", line:"Laissez-nous votre numéro : nous vous écrirons sur WhatsApp pour trouver un moment qui vous convient.",
     name:"Votre nom", company:"Nom de l’entreprise", phone:"Mobile (WhatsApp)", ph:"+33 6 12 34 56 78", send:"Envoyer la demande",
     sending:"Envoi…", done:"Bien reçu. Nous vous écrirons sur WhatsApp pour fixer le rendez-vous.",
     e_name:"Indiquez votre nom.", e_phone:"Indiquez votre mobile avec l’indicatif du pays, par exemple +33 ou +32.",
     e_net:"L’envoi n’a pas abouti. Réessayez.", lang:"French"},
 ar:{title:"اطلب عرض للتطبيق", line:"اكتب رقمك ونرسل لك على الواتساب موعد يناسبك.",
     name:"اسمك", company:"اسم الشركة", phone:"رقم الجوال (واتساب)", ph:"+971 50 123 4567", send:"أرسل الطلب",
     sending:"جاري الإرسال…", done:"وصلنا طلبك. نراسلك على الواتساب ونرتّب الموعد.",
     e_name:"اكتب اسمك.", e_phone:"اكتب رقم الجوال مع رمز الدولة، مثل ‎+971‎ أو ‎+966‎.",
     e_net:"ما وصل الطلب. حاول مرة ثانية.", lang:"Arabic"}
};
var L = ((document.documentElement.lang || "en").slice(0, 2).toLowerCase());
if (!T[L]) L = "en";
var S = T[L];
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
  var l = document.createElement("link"); l.id = "fb-demo-css"; l.rel = "stylesheet"; l.href = "/demo-form.css?v=1";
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
  box.appendChild(el("h2", {}, S.title));
  box.appendChild(el("p", {"class": "lead"}, S.line));
  var f = el("form", {"class": "fbd-form", novalidate: "novalidate"});
  f.appendChild(field("fbd-name-" + n, S.name, "text", {autocomplete: "name", maxlength: "80", required: "required"}));
  f.appendChild(field("fbd-co-" + n, S.company, "text", {autocomplete: "organization", maxlength: "100"}));
  f.appendChild(field("fbd-ph-" + n, S.phone, "tel", {autocomplete: "tel", inputmode: "tel", maxlength: "30", placeholder: S.ph, dir: "ltr", required: "required"}));
  var err = el("p", {"class": "fbd-err", role: "alert", hidden: "hidden"});
  var btn = el("button", {"class": "btn", type: "submit"}, S.send);
  f.appendChild(err); f.appendChild(btn);
  box.appendChild(f);
  var ok = el("p", {"class": "fbd-done", role: "status", hidden: "hidden"}, S.done);
  box.appendChild(ok);
  host.innerHTML = ""; host.appendChild(box);
  f.addEventListener("submit", function(ev){
    ev.preventDefault();
    var name = f.querySelector("#fbd-name-" + n).value.trim(), co = f.querySelector("#fbd-co-" + n).value.trim();
    var ph = f.querySelector("#fbd-ph-" + n).value.trim();
    if (ph.indexOf("00") === 0) ph = "+" + ph.slice(2);
    function bad(t){ err.textContent = t; err.hidden = false; }
    if (!name) return bad(S.e_name);
    if (ph.charAt(0) !== "+" || digits(ph).length < 8 || digits(ph).length > 15) return bad(S.e_phone);
    err.hidden = true; btn.disabled = true; btn.textContent = S.sending;
    var who = (QA ? "ZZTEST " : "") + name;
    var lines = ["Fullback demo request (" + location.host + location.pathname + ", form of 22 Dec 2026). Site language: " + S.lang + ".",
                 "Company: " + (co || "not given") + ". WhatsApp: " + ph + ".",
                 "Asked for: a demo of the Fullback app, a WhatsApp message to set the time."];
    var click = TR.gclid ? "gclid:" + TR.gclid : TR.gbraid ? "gbraid:" + TR.gbraid : TR.wbraid ? "wbraid:" + TR.wbraid : "";
    if (click) lines.push("Ad click: " + click);
    if (TR.utm_source || TR.utm_campaign || click)
      lines.push("UTM (source|medium|campaign|content|term): " + ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]
        .map(function(k){ return (TR[k] || "").replace(/[|\n<]/g, " "); }).join("|"));
    var fd = new FormData();
    fd.append("name", "Fullback demo - " + who + (co ? " (" + co + ")" : ""));
    fd.append("contact_name", who);
    if (co) fd.append("partner_name", co);
    fd.append("phone", ph);
    fd.append("user_id", "2");
    fd.append("description", lines.join("\n"));
    /* the CRM answers without cross-site headers, so the reply is not readable here: a request that left is a request sent */
    fetch(CRM, {method: "POST", body: fd, mode: "no-cors", keepalive: true}).then(function(){
      f.hidden = true; ok.hidden = false;
      if (!QA && window.gtag) try { gtag("event", "generate_lead", {form: "fullback_demo", lang: L}); } catch(e){}
    }).catch(function(){ btn.disabled = false; btn.textContent = S.send; bad(S.e_net); });
  });
}
function go(){ Array.prototype.forEach.call(document.querySelectorAll("[data-fb-demo]"), mount); }
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
})();
