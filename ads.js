/* Google Ads tag for fullbackapp.com (account 681-887-7394). Measures which ads lead to a paid plan.
   EEA, UK and Switzerland start with advertising storage denied (consent mode), elsewhere granted. */
(function(){
var AW="AW-18610026807";
window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
var EU=["AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IE","IT","LV","LT","LU","MT","NL","PL","PT","RO","SK","SI","ES","SE","IS","LI","NO","GB","CH"];
gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"denied",region:EU});
gtag("consent","default",{ad_storage:"granted",ad_user_data:"granted",ad_personalization:"granted",analytics_storage:"granted"});
gtag("js",new Date());gtag("config",AW);
if(/[?&]tah_qa=1/.test(location.search)){try{document.cookie="tah_qa=1;path=/;max-age=31536000"}catch(e){}}
var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+AW;document.head.appendChild(s);
window.fbPurchase=function(d,done){ /* d: {value, currency, txn, email, plan}; done runs once the hit has left (or at once) */
  var fired=false,go=function(){if(!fired){fired=true;if(done)done()}};
  if(/(^|; )tah_qa=1/.test(document.cookie))return go(); /* our own test traffic is never a sale */
  try{if(d.email)gtag("set","user_data",{email:d.email});
  gtag("event","conversion",{send_to:AW+"/2r0xCOPXzM8dELfy-alF",value:d.value||0,currency:d.currency||"USD",transaction_id:d.txn||"",event_callback:go,event_timeout:1500});}catch(e){go()}
  setTimeout(go,1800);
};
})();
