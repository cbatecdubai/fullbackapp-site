/* Films on fullbackapp.com: they play silently with captions on their own; one tap anywhere on the film starts it
   again from the first second with sound, then the usual controls show. The choice is kept for the visit. */
(function(){
var L=(document.documentElement.lang||"en").slice(0,2);
var T={en:["Tap to hear","Pause","Play","Sound off","Sound on","Watch again","Where you are in the film"],
fr:["Touchez pour écouter","Pause","Lecture","Couper le son","Remettre le son","Revoir","Position dans le film"],
ar:["اضغط للاستماع","إيقاف مؤقت","تشغيل","كتم الصوت","تشغيل الصوت","شاهد مرة ثانية","موضعك في الفيديو"]}[L];
var I={snd:'<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',mute:'<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 9.5l5 5m0-5l-5 5"/>',play:'<path d="M8 5l11 7-11 7z" fill="currentColor"/>',pause:'<path d="M8 5v14M16 5v14"/>',again:'<path d="M5 12a7 7 0 1 1 2.2 5M5 12V7m0 5h5"/>'};
function svg(k){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+I[k]+"</svg>"}
var mem={get:function(){try{return sessionStorage.getItem("fbHear")==="1"}catch(e){return false}},set:function(v){try{sessionStorage.setItem("fbHear",v?"1":"0")}catch(e){}}};
var calm=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches,all=[];
function setup(box){
  var v=box.querySelector("video");if(!v)return;var heard=false,seen=false,held=false;
  v.muted=true;v.loop=true;v.setAttribute("playsinline","");v.setAttribute("webkit-playsinline","");v.controls=false;
  var tap=document.createElement("button");tap.type="button";tap.className="hear";tap.innerHTML="<span>"+svg("snd")+"<b>"+T[0]+"</b></span>";
  var bar=document.createElement("div");bar.className="fctl";bar.hidden=true;bar.dir="ltr";
  bar.innerHTML='<button type="button" class="pp"></button><input type="range" min="0" max="1000" value="0" step="1" aria-label="'+T[6]+'"><button type="button" class="mu"></button>';
  box.appendChild(tap);box.appendChild(bar);
  var pp=bar.querySelector(".pp"),mu=bar.querySelector(".mu"),r=bar.querySelector("input"),drag=false;
  function icons(){pp.innerHTML=svg(v.paused?"play":"pause");pp.setAttribute("aria-label",v.paused?T[2]:T[1]);mu.innerHTML=svg(v.muted?"mute":"snd");mu.setAttribute("aria-label",v.muted?T[4]:T[3])}
  function quiet(){heard=false;v.muted=true;v.loop=true;bar.hidden=true;box.classList.remove("on");tap.querySelector("span").innerHTML=svg("snd")+"<b>"+T[0]+"</b>";tap.setAttribute("aria-label",T[0])}
  function hear(auto){
    all.forEach(function(o){if(o.box!==box)o.quiet()});
    v.muted=false;v.volume=1;v.loop=false;held=false;try{v.currentTime=0}catch(e){}
    var p=v.play();heard=true;bar.hidden=false;box.classList.add("on");tap.setAttribute("aria-label",T[1]);icons();
    if(p&&p.catch)p.catch(function(){quiet();v.play().catch(function(){})});
    if(!auto){mem.set(true);if(window.fbTrack)fbTrack("film_sound",v.currentSrc.split("/").pop())}
  }
  tap.setAttribute("aria-label",T[0]);
  tap.onclick=function(){if(!heard||v.ended)return hear(false);if(v.paused){held=false;v.play()}else{held=true;v.pause()}};
  pp.onclick=function(){if(v.ended)return hear(false);if(v.paused){held=false;v.play()}else{held=true;v.pause()}};
  mu.onclick=function(){v.muted=!v.muted;mem.set(!v.muted);icons()};
  r.oninput=function(){drag=true;if(v.duration)v.currentTime=r.value/1000*v.duration};r.onchange=function(){drag=false;if(v.ended||v.paused&&!held)v.play()};
  v.addEventListener("timeupdate",function(){if(!drag&&v.duration){r.value=v.currentTime/v.duration*1000;r.style.setProperty("--p",v.currentTime/v.duration*100+"%")}});
  ["play","pause","volumechange"].forEach(function(e){v.addEventListener(e,icons)});
  v.addEventListener("ended",function(){box.classList.remove("on");tap.querySelector("span").innerHTML=svg("again")+"<b>"+T[5]+"</b>";tap.setAttribute("aria-label",T[5]);icons()});
  var o={box:box,quiet:function(){if(heard)quiet();}};all.push(o);icons();
  function start(){if(calm&&!heard)return;if(v.paused&&!v.ended&&!held){var p=v.play();if(p&&p.catch)p.catch(function(){})}}
  if("IntersectionObserver" in window)new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){
      if(!seen){seen=true;if(mem.get()&&!calm){v.muted=false;var p=v.play();if(p&&p.then)p.then(function(){hear(true)}).catch(function(){v.muted=true;start()});return}}
      start()}else if(!v.paused)v.pause()})},{threshold:.25}).observe(box);else start();
}
[].forEach.call(document.querySelectorAll(".film"),setup);
/* which button people press, sent to the ads tag that is already on the site, never for our own visits */
window.fbTrack=function(n,w){if(/(^|; )tah_qa=1/.test(document.cookie))return;try{gtag("event",n,{item:w,page:location.pathname})}catch(e){}};
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-cta],[data-plan]");if(a)fbTrack("cta_click",a.dataset.cta||a.dataset.plan)});
})();
