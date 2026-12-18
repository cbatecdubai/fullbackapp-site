/* Fullback checkout: Paddle.js overlay. The token is Paddle's client-side token, made to be public in web pages. */
(function(){
var TOKEN="live_98987f4ca053ea8018888fad46c";
var PRICES={basic:"pri_01m9rwjfz8rkk8wz4n4tazpvzf",premium:"pri_01m9rwjhea5qg3q2bnj9s078ed",own:"pri_01ma5s3emeb1wdc3acz1n5s7wy",fieldbasic:"pri_01ma5s7cr2195h5w0zk6h87y32",fieldpremium:"pri_01ma5s8srxcmhbwp96zhgx8jb7"};
var btns=document.querySelectorAll("[data-plan]");
function fallback(p){location.href="mailto:hello@fullbackapp.com?subject="+encodeURIComponent("Fullback "+p+" plan")}
[].forEach.call(btns,function(b){b.onclick=function(){fallback(b.dataset.plan)}});
var s=document.createElement("script");s.src="https://cdn.paddle.com/paddle/v2/paddle.js";s.onload=function(){
  try{Paddle.Initialize({token:TOKEN,checkout:{settings:{displayMode:"overlay",theme:"light",locale:"en",successUrl:"https://fullbackapp.com/welcome.html"}}})}catch(e){return}
  [].forEach.call(btns,function(b){b.onclick=function(){var id=PRICES[b.dataset.plan];if(!id)return fallback(b.dataset.plan);Paddle.Checkout.open({items:[{priceId:id,quantity:1}],customData:{plan:b.dataset.plan,source:location.hostname+location.pathname},settings:{successUrl:"https://fullbackapp.com/welcome.html?plan="+b.dataset.plan}})}});
};document.head.appendChild(s);
})();
