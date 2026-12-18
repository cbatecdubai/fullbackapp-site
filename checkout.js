/* Fullback checkout. Paddle.js overlay checkout.
   At deploy, set TOKEN to the live client-side token from Paddle > Developer tools > Authentication,
   and set the two live price ids. Until then the buttons open an email to us. */
(function(){
var TOKEN="";                 /* live client-side token, set at deploy */
var PRICES={basic:"",premium:""}; /* live price ids (pri_...), set at deploy */
var btns=document.querySelectorAll("[data-plan]");
function fallback(p){location.href="mailto:hello@fullbackapp.com?subject="+encodeURIComponent("Fullback "+p+" plan")}
if(!TOKEN){[].forEach.call(btns,function(b){b.onclick=function(){fallback(b.dataset.plan)}});return}
var s=document.createElement("script");s.src="https://cdn.paddle.com/paddle/v2/paddle.js";s.onload=function(){
  Paddle.Initialize({token:TOKEN});
  [].forEach.call(btns,function(b){b.onclick=function(){var id=PRICES[b.dataset.plan];if(!id)return fallback(b.dataset.plan);Paddle.Checkout.open({items:[{priceId:id,quantity:1}]})}});
};document.head.appendChild(s);
})();
