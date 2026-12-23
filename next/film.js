/* The one film player of fullbackapp.com (23 Dec 2026). One box: segments on top, tap to play or pause.
   chips: every part is one tap away under the film (the visitor's own page).
   choices: at the end of the first film he chooses what to see next, and each choice ends on its own next step (the home page). */
window.fbFilm=function(o){
var W=o.w,seq=o.seq,main=o.seq,at=0,cur=null,wide=o.wide||[];
function el(t,a,k){var e=document.createElement(t);for(var x in a||{}){if(x==="on")e.addEventListener("click",a.on);else e.setAttribute(x,a[x])}
 [].concat(k===undefined?[]:k).forEach(function(c){if(c)e.appendChild(typeof c==="string"?document.createTextNode(c):c)});return e}
var v=el("video",{playsinline:"","webkit-playsinline":"",preload:"none"}),bar=el("div",{"class":"pbar","aria-hidden":"true"}),PL=o.sound||o.choices?W.play:W.resume,lab=el("span",{},PL),
 cov=el("button",{type:"button","class":"pcov"},lab),end=el("div",{"class":"pend",hidden:"",tabindex:"-1"}),b=el("div",{"class":"pfilm",dir:"ltr"},[v,bar,cov,end]),chips=el("div",{"class":"pparts",role:"group"}),
 skip=el("button",{type:"button","class":"btn alt",on:function(){set(at+1,true)}}),row=el("div",{"class":"pgo"},[skip].concat(o.beside||[])),out=[b];
if(!o.sound){v.muted=true;v.setAttribute("muted","")}
function segs(){bar.textContent="";seq.forEach(function(){bar.appendChild(el("i",{},el("b",{})))})}
function set(i,play){at=i;var w=wide.indexOf(seq[i])>=0&&matchMedia("(min-width:900px)").matches,u=o.base+"film/"+seq[i]+"-"+o.lang+(w?"-wide":"");
 b.classList.toggle("wide",w);v.poster=u+".jpg";v.src=u+".mp4";v.setAttribute("aria-label",W.parts[seq[i]]);end.hidden=true;cov.hidden=false;
 [].forEach.call(bar.children,function(s,j){s.firstChild.style.width=j<i?"100%":"0"});
 if(!o.choices){[].forEach.call(chips.children,function(c,j){c.setAttribute("aria-pressed",j===i);if(j===i)chips.scrollLeft+=c.getBoundingClientRect().left+c.offsetWidth/2-chips.getBoundingClientRect().left-chips.clientWidth/2});
  skip.hidden=i===seq.length-1;if(!skip.hidden)skip.textContent=W.next.replace("{p}",W.parts[seq[i+1]])}
 state();if(play){b.classList.add("load");v.play().catch(state)}}
function state(){var run=!v.paused&&!v.ended;cov.classList.toggle("run",run);lab.textContent=v.currentTime>0||at||cur?W.resume:PL;cov.setAttribute("aria-label",run?W.pause:lab.textContent)}
function open(c){cur=c;seq=c.seq;segs();if(o.on)o.on(c.k);set(0,true);
 var r=b.getBoundingClientRect();if(r.top<60||r.bottom>innerHeight)b.scrollIntoView({block:"center",behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})}
function pick(but){return el("div",{"class":"ppick"},o.choices.filter(function(c){return c!==but}).map(function(c){return el("button",{type:"button","data-film":c.k,on:function(){open(c)}},[el("b",{},c.label),el("span",{},c.time||"")])}))}
function over(){end.textContent="";end.setAttribute("dir",document.documentElement.dir||"ltr");cov.hidden=true;
 [].concat(o.end(cur,pick)).forEach(function(n){if(n)end.appendChild(n)});
 end.appendChild(el("button",{type:"button","class":"tx pagain",on:function(){if(o.choices&&cur&&o.choices.length){cur=null;seq=main;segs();set(seq.length-1,false);[].forEach.call(bar.children,function(s){s.firstChild.style.width="100%"});over()}else set(0,true)}},o.choices&&cur&&o.choices.length?W.others:W.again));end.hidden=false;end.focus({preventScroll:true})}
cov.addEventListener("click",function(){v.paused?v.play().catch(state):v.pause()});
["play","pause"].forEach(function(e){v.addEventListener(e,state)});
v.addEventListener("timeupdate",function(){if(v.duration)bar.children[at].firstChild.style.width=v.currentTime/v.duration*100+"%"});
v.addEventListener("ended",function(){at<seq.length-1?set(at+1,true):over()});
segs();
if(!o.choices){seq.forEach(function(p,i){chips.appendChild(el("button",{type:"button","aria-pressed":"false",on:function(){set(i,true)}},W.parts[p]))});out.push(o.note?el("p",{"class":"pai"},o.note):"",row,chips)}
else if(o.note)out.push(el("p",{"class":"pai"},o.note));
set(0,false);
/* Half the film on screen: fetch it, so the tap plays at once. Never on a data saver. */
var net=navigator.connection||{};if(window.IntersectionObserver&&!net.saveData&&!/2g/.test(net.effectiveType||"")){var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){io.disconnect();if(v.preload==="none"){v.preload="auto";if(v.paused&&!v.currentTime&&!v.readyState)v.load()}}},{threshold:.5});io.observe(b)}
["waiting","playing","pause","ended","emptied"].forEach(function(e){v.addEventListener(e,function(){b.classList.toggle("load",e==="waiting"&&!v.paused)})});
return{nodes:out,box:b,open:function(k){o.choices.forEach(function(c){if(c.k===k)open(c)})}}};
