/* Fullback click film. One opening, then the visitor picks a part. window.FILM (film/film.js) holds times and words.
   A part may stop at one moment (hold) and wait for a tap on the app itself; it goes on alone after four seconds. */
(function(){
var F=window.FILM,box=document.querySelector("[data-clickfilm]");if(!F||!box)return;
var BASE=box.dataset.base||"film/",BUY=box.dataset.buy||"https://fullbackapp.com/?buy=basic";
/* phones get the light copies in s/: a quarter of the size, same look */
var VID=BASE+(matchMedia("(max-width:860px)").matches||navigator.connection&&navigator.connection.saveData?"s/":"");
var first=new Date();first.setDate(first.getDate()+7);var DAY=first.toLocaleDateString("en-GB",{day:"numeric",month:"long"}); /* the same sum the checkout page does */
var P={day:["See who needs you today","M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2"],msg:["Get a message written","M4 5h16v11H9l-5 4zM8 9h8M8 12h5"],cal:["Keep every appointment","M4 6h16v14H4zM4 10h16M9 3v4M15 3v4"],
more:["Get more customers","M4 19V9M10 19V5M16 19v-7M21 19H3"],expert:["Add an expert","M5 13v-1a7 7 0 0 1 14 0v1M5 13h3v5H5zM16 13h3v5h-3zM19 18c0 2-2 3-5 3"],price:["What it costs","M12 3v18M16 7.500C16 5.500 8 5 8 8.500S16 12 16 15.500 8 19 8 16.500"]};
var ORDER=["day","msg","cal","more","expert","price"],SPOT={day:"Tap Maria",msg:"Tap Ask"};
var IC={snd:"M4 9v6h4l5 4V5L8 9H4zM16.500 8.500a5 5 0 0 1 0 7M19 6a8.500 8.500 0 0 1 0 12",mute:"M4 9v6h4l5 4V5L8 9H4zM17 9.500l5 5m0-5l-5 5",play:"M8 5l11 7-11 7z",pause:"M8 5v14M16 5v14"};
function svg(d,f){return '<svg viewBox="0 0 24 24" aria-hidden="true"'+(f?' style="fill:currentColor"':"")+'><path d="'+d+'"/></svg>'}
function el(t,c,h,p){var e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;if(t==="button")e.type="button";if(p)p.appendChild(e);return e}
var fine=document.querySelector("[data-fine]");if(fine)fine.textContent="$0 today, then $54 a month from "+DAY+". Up to 3 people. Cancel before and pay nothing.";
var cf=el("div","cf","",box),st=el("div","cf-st","",cf),v=el("video","","",st),snap=el("canvas","","",st),cov=el("button","cf-cov","",st);
var cap=el("div","cf-cap","",cf),bar=el("div","cf-bar","",cf),bp=el("button","","",bar),pr=el("div","cf-pr","<i></i>",bar),all=el("button","al","All parts",bar),cc=el("button","","CC",bar),bs=el("button","","",bar);
v.playsInline=true;v.setAttribute("playsinline","");v.setAttribute("webkit-playsinline","");v.muted=true;v.preload="none";v.poster=BASE+"open.jpg";cc.setAttribute("aria-label","Captions");cc.setAttribute("aria-pressed","true");
var cur="",hub=null,spot=null,wait=0,held=false,heard=false,showCC=true,seen={},blob={},calm=matchMedia("(prefers-reduced-motion:reduce)").matches,user=false;
function log(n){try{window.fbTrack&&window.fbTrack("clickfilm",n)}catch(e){}}
/* words */
/* one sentence is cut in even pieces of about 36 letters, so no word is ever left alone */
var CH={};function cut(L,out){var n=L.map(function(w){return w[0]}).join(" ").length;if(n<=38||L.length<4){out.push(L);return}
 var b=1,best=1e9;for(var i=2;i<L.length-1;i++){var a=L.slice(0,i).map(function(w){return w[0]}).join(" ").length,s=Math.abs(a-n/2)-(/,$/.test(L[i-1][0])?9:0);if(s<best){best=s;b=i}}cut(L.slice(0,b),out);cut(L.slice(b),out)}
Object.keys(F).forEach(function(k){var out=[];F[k].words.forEach(function(L){var a=[];L.forEach(function(w,i){a.push(w);if(/[.?!]$/.test(w[0])||i===L.length-1){cut(a,out);a=[]}})});CH[k]=out});
var shown=null;
function words(t){var c=null,A=CH[cur]||[];for(var i=0;i<A.length;i++)if(t>=A[i][0][1]-.08)c=A[i];if(!showCC||hub)c=null;
 if(c!==shown){shown=c;cap.textContent="";var row=document.createElement("div");if(c)cap.appendChild(row);if(c)c.forEach(function(w,i){if(i)row.appendChild(document.createTextNode(" "));var s=document.createElement("span");s.textContent=w[0];row.appendChild(s)})}
 if(c)for(var j=0;j<c.length;j++)cap.firstChild.children[j].classList.toggle("d",t>=c[j][1]-.04)}
function icons(){bp.innerHTML=svg(v.paused&&!spot?IC.play:IC.pause,v.paused&&!spot);bp.setAttribute("aria-label",v.paused?"Play":"Pause");bs.innerHTML=svg(v.muted?IC.mute:IC.snd);bs.setAttribute("aria-label",v.muted?"Turn sound on":"Turn sound off");bs.classList.toggle("off",v.muted);
 var h="";if(!hub&&!spot){if(v.paused&&!v.ended)h='<span class="cf-big">'+svg(IC.play,1)+"</span>";else if(v.muted&&!heard)h='<span class="cf-pill">'+svg(IC.snd)+"Tap for sound</span>"}
 if(cov.innerHTML!==h||!h)cov.innerHTML=h;cov.setAttribute("aria-label",v.paused?"Play":v.muted&&!heard?"Play with sound":"Pause");cov.hidden=!!hub;all.hidden=!!hub||cur==="open"&&!Object.keys(seen).length&&false}
function freeze(){if(!v.videoWidth)return;snap.width=v.videoWidth/2;snap.height=v.videoHeight/2;try{snap.getContext("2d").drawImage(v,0,0,snap.width,snap.height);snap.classList.add("on")}catch(e){}}
function play(){var p=v.play();if(p&&p.catch)p.catch(function(e){if(e&&e.name==="AbortError")return;if(!v.muted){v.muted=true;heard=false;v.play().catch(function(){})}icons()})}
function unspot(){clearTimeout(wait);if(spot){spot.remove();spot=null}}
function open(k){log("play_"+k);unspot();if(hub){hub.remove();hub=null}freeze();cur=k;held=false;shown=null;cap.textContent="";v.src=blob[k]||VID+k+".mp4";v.load();v.currentTime=0;play();
 var done=function(){snap.classList.remove("on")};if(v.requestVideoFrameCallback)v.requestVideoFrameCallback(done);else v.addEventListener("playing",done,{once:true});icons()}
function hear(){heard=true;v.muted=false;v.volume=1}
/* the tap inside the film */
function stopHere(){held=true;v.pause();v.currentTime=F[cur].hold;var s=F[cur].spot,k=cur;spot=el("button","cf-spot"+(k==="msg"?" s":""),"<i></i><b>"+SPOT[k]+"</b>",st);spot.style.left=s[0]*100+"%";spot.style.top=s[1]*100+"%";spot.setAttribute("aria-label",SPOT[k]);
 var go=function(){clearTimeout(wait);if(!spot)return;var x=spot;spot=null;x.classList.add("hit");setTimeout(function(){x.remove()},300);play();icons()};spot.onclick=function(e){e.stopPropagation();log("tap_"+k);go()};wait=setTimeout(go,4000);icons()}
/* choices */
function tile(k,i,nx){return '<button type="button" class="cf-c'+(seen[k]?" ok":"")+(k===nx?" nx":"")+'" data-k="'+k+'" style="animation-delay:'+i*55+'ms">'+svg(P[k][1])+"<span>"+P[k][0]+"</span><small>"+(seen[k]?"Seen":Math.round(F[k].T)+" sec")+"</small></button>"}
function showHub(end){unspot();v.pause();if(hub)hub.remove();cap.textContent="";shown=null;var n=Object.keys(seen).length,nx=ORDER.filter(function(k){return!seen[k]})[0]||"price",h="";
 if(end==="price")h='<h2>Try it with your own customers.</h2><div class="sum"><div><span>Today</span><b class="g">$0</b></div><div><span>From '+DAY+'</span><b>$54 a month</b></div><div><span>Cancel before then</span><b class="g">$0</b></div></div><a class="btn" data-go="film_price" target="_blank" rel="noopener" href="'+BUY+'">Start 7 days free</a><p>You add a card to start. Payment by Paddle.</p><button type="button" class="ln" data-all>See another part</button>';
 else if(end==="expert")h='<h2>A real person, only if you need one.</h2><p>Priced separately from the app. Tell us what you need in a meeting.</p><a class="btn" data-go="film_meet" data-fb-meet href="#demo">Book a meeting</a><a class="btn w" data-go="film_expert_app" target="_blank" rel="noopener" href="'+BUY+'">Start with the app, 7 days free</a><button type="button" class="ln" data-all>See another part</button>';
 else h="<h2>"+(n===0?"What do you want to see first?":n>=3?"Ready to try it yourself?":"What next?")+'</h2><div class="cf-g">'+ORDER.map(function(k,i){return tile(k,i,nx)}).join("")+"</div>"+(n>=3?'<a class="btn" data-go="film_hub" target="_blank" rel="noopener" href="'+BUY+'">Start 7 days free</a>':"");
 hub=el("div","cf-hub",h,st);hub.addEventListener("click",function(e){var b=e.target.closest("[data-k]");if(b)return open(b.dataset.k);if(e.target.closest("[data-all]"))showHub()});icons();
 if(!(navigator.connection&&navigator.connection.saveData))ahead([nx])}
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-go]");if(!a)return;log("go_"+a.dataset.go);
 /* the website opens its own Book a meeting step from data-fb-meet (meet.js); where that step is missing, say what the button does */
 if(a.dataset.go==="film_meet"){if(document.getElementById("demo")){v.pause();try{window.fbYours.need("expert")}catch(x){}}else{e.preventDefault();var n=a.parentNode.querySelector("p");n.textContent="On fullbackapp.com this opens Book a meeting: your number, four quick questions, then you pick a time.";n.className="pv"}}});
var busy=false;function ahead(L){if(busy)return;var k=L.filter(function(x){return!blob[x]})[0];if(!k)return;busy=true;fetch(VID+k+".mp4").then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){blob[k]=URL.createObjectURL(b);busy=false;ahead(L)}).catch(function(){busy=false})}
/* controls */
cov.onclick=function(){if(v.paused)return play();if(!heard){hear();if(cur==="open"&&v.currentTime>1)v.currentTime=0;play();return icons()}v.pause()};
bp.onclick=function(){if(hub)return open(cur||"open");if(spot)return spot.click();v.paused?play():v.pause()};
bs.onclick=function(){if(v.muted)hear();else{v.muted=true;heard=true}icons()};
cc.onclick=function(){showCC=!showCC;cc.setAttribute("aria-pressed",showCC);cc.classList.toggle("off",!showCC);shown=null;cap.textContent=""};
all.onclick=function(){showHub()};
["play","pause","volumechange"].forEach(function(e){v.addEventListener(e,icons)});
/* a film that can't play from memory is played from its file */
v.addEventListener("error",function(){if(blob[cur]){blob={};busy=true;v.src=VID+cur+".mp4";v.load();play()}});
v.addEventListener("ended",function(){if(cur!=="open")seen[cur]=1;showHub(cur)});
(function tick(){var t=v.currentTime,f=F[cur];if(f&&!hub){if(f.hold&&!held&&!v.paused&&t>=f.hold-.03&&t<f.hold+.5)stopHere();words(t);pr.firstChild.style.width=Math.min(100,t/f.T*100)+"%"}requestAnimationFrame(tick)})();
cur="open";v.src=VID+"open.mp4";icons();
if(!calm){if("IntersectionObserver"in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){if(!user&&!hub&&!spot&&v.paused&&cur==="open"&&!v.ended)play()}else if(!v.paused)v.pause()})},{threshold:.3});io.observe(st)}else play()}
v.addEventListener("pause",function(){if(!v.ended&&document.visibilityState==="visible")user=cur==="open"&&heard});
window.__cf={v:v,open:open,hub:showHub};
})();
