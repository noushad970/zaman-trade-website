(function(){
var P=window.ZT.products,C=window.ZT.cats,CL=window.ZT.clients;
var IMG="https://zamantrade.net/common/images/products/",LOGO="https://zamantrade.net/frontend_assets/common/local_clients/";
var WA="8801714688549",MAIL="zamantrade1988@gmail.com";
var cat=function(k){return C.filter(function(c){return c.k===k})[0]};
function Q(){try{return JSON.parse(localStorage.getItem("zt_quote")||"[]")}catch(e){return[]}}
function SQ(q){try{localStorage.setItem("zt_quote",JSON.stringify(q))}catch(e){}badge()}
function badge(){var n=Q().reduce(function(a,b){return a+b.n},0);document.querySelectorAll(".qcount").forEach(function(e){e.textContent=n})}
function add(id,n){var q=Q(),f=q.filter(function(x){return x.id===id})[0];if(f)f.n+=n||1;else q.push({id:id,n:n||1});SQ(q)}
window.ztAdd=function(id,btn){add(id,1);if(btn){var t=btn.textContent;btn.textContent="✓ Added";setTimeout(function(){btn.textContent=t},1200)}};
function fbImg(src,alt,box){return '<img src="'+src+'" alt="'+alt.replace(/"/g,"&quot;")+'" loading="lazy" onerror="this.parentNode.classList.add(\'fb\')">'}
function card(p){var c=cat(p.c);
return '<article class="card"><a class="im" data-fb="'+c.i+'" href="product.html?id='+p.id+'">'+fbImg(IMG+p.f,p.n)+'</a><div class="bd"><span class="ct">'+c.t+'</span><h3><a href="product.html?id='+p.id+'">'+p.n+'</a></h3><span class="pr">Price on request</span></div><div class="row"><a class="btn btn-o" href="product.html?id='+p.id+'">Details</a><button class="btn btn-p" onclick="ztAdd('+p.id+',this)">Add to quote</button></div></article>'}
window.ztCard=card;
// home featured
var hf=document.getElementById("featured");
if(hf){var ids=[10,22,27,30,34,24,53,38];hf.innerHTML=ids.map(function(i){return card(P.filter(function(p){return p.id===i})[0])}).join("")}
var hc=document.getElementById("cats");
if(hc){hc.innerHTML=C.map(function(c){return '<a class="cat" href="products.html?cat='+c.k+'"><div class="ico">'+c.i+'</div><b>'+c.t+'</b><span>'+c.d+'</span></a>'}).join("")}
// products page
var pg=document.getElementById("plist");
if(pg){var st={cat:new URLSearchParams(location.search).get("cat")||"all",q:"",s:"def"};
var side=document.getElementById("side"),qi=document.getElementById("q"),so=document.getElementById("sort"),cnt=document.getElementById("cnt");
function draw(){var l=P.filter(function(p){return(st.cat==="all"||p.c===st.cat)&&p.n.toLowerCase().indexOf(st.q)>-1});
if(st.s==="az")l=l.slice().sort(function(a,b){return a.n.localeCompare(b.n)});
cnt.textContent=l.length+" product"+(l.length===1?"":"s");
pg.innerHTML=l.length?l.map(card).join(""):'<div class="empty" style="grid-column:1/-1">No products match your search. <a href="contact.html" style="color:var(--g);font-weight:700">Ask us</a> — we can source more equipment on request.</div>';
side.innerHTML='<h4>Categories</h4><button class="'+(st.cat==="all"?"on":"")+'" data-k="all">All products <i>'+P.length+'</i></button>'+C.map(function(c){return '<button class="'+(st.cat===c.k?"on":"")+'" data-k="'+c.k+'">'+c.t+' <i>'+P.filter(function(p){return p.c===c.k}).length+'</i></button>'}).join("")}
side.addEventListener("click",function(e){var b=e.target.closest("button");if(b){st.cat=b.dataset.k;draw()}});
qi.addEventListener("input",function(){st.q=qi.value.toLowerCase().trim();draw()});so.addEventListener("change",function(){st.s=so.value;draw()});draw()}
// product detail
var pd=document.getElementById("pd");
if(pd){var id=+new URLSearchParams(location.search).get("id"),p=P.filter(function(x){return x.id===id})[0];
if(!p){pd.innerHTML='<div class="empty" style="grid-column:1/-1">Product not found. <a href="products.html" style="color:var(--g);font-weight:700">Browse all products</a></div>'}
else{var c=cat(p.c);document.title=p.n+" — Zaman Trade International";document.getElementById("crumbn").textContent=p.n;
var rel=P.filter(function(x){return x.c===p.c&&x.id!==p.id}).slice(0,4);
pd.innerHTML='<div class="big" id="bigim" data-fb="'+c.i+'">'+fbImg(IMG+p.f,p.n)+'</div><div><span class="pill">'+c.t+'</span><h1>'+p.n+'</h1><p style="color:var(--mut)">Supplied and supported by Zaman Trade International, Dhaka. Full technical specification, availability and pricing are shared on request.</p><ul class="facts"><li><span>Category</span><b>'+c.t+'</b></li><li><span>Price</span><b>On request</b></li><li><span>Delivery</span><b>Nationwide, Bangladesh</b></li><li><span>After-sales</span><b>Installation &amp; support</b></li></ul><div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center"><div class="qty"><button id="m">−</button><input id="n" value="1" inputmode="numeric"><button id="pl">+</button></div><button class="btn btn-p" id="addb">Add to quote</button><a class="btn btn-m" target="_blank" rel="noopener" href="https://wa.me/'+WA+'?text='+encodeURIComponent("Hello Zaman Trade, I would like a quote for: "+p.n)+'">WhatsApp us</a></div><p class="note">Add several items, then send one combined quote request from the <a href="quote.html" style="color:var(--g);font-weight:700">quote list</a>.</p></div>';
document.getElementById("bigim").addEventListener("error",function(){},true);
var n=document.getElementById("n");document.getElementById("m").onclick=function(){n.value=Math.max(1,+n.value-1)};document.getElementById("pl").onclick=function(){n.value=(+n.value||1)+1};
document.getElementById("addb").onclick=function(){add(p.id,Math.max(1,+n.value||1));this.textContent="✓ Added to quote";var b=this;setTimeout(function(){b.textContent="Add to quote"},1400)};
var r=document.getElementById("rel");if(r)r.innerHTML=rel.map(card).join("")}}
// clients
var cl=document.getElementById("clients");
if(cl){cl.innerHTML=CL.map(function(n,i){var last=(i===23);return '<div class="logo'+(last?'':'')+'" title="'+n+'">'+(last?n:'<img src="'+LOGO+(i+1)+'.png" alt="'+n+'" loading="lazy" onerror="this.parentNode.classList.add(\'fb\');this.parentNode.insertAdjacentText(\'beforeend\',this.alt)">')+'</div>'}).join("")}
var hl=document.getElementById("hlogos");
if(hl){hl.innerHTML=[0,2,3,11,26,28,9,10,8,25,20,13].map(function(i){var n=CL[i];return '<div class="logo" title="'+n+'"><img src="'+LOGO+(i+1)+'.png" alt="'+n+'" loading="lazy" onerror="this.parentNode.classList.add(\'fb\');this.parentNode.insertAdjacentText(\'beforeend\',this.alt)"></div>'}).join("")}
// quote page
var ql=document.getElementById("qlist");
if(ql){function rq(){var q=Q();ql.innerHTML=q.length?q.map(function(x){var p=P.filter(function(y){return y.id===x.id})[0];if(!p)return"";return '<div class="qi"><div class="th" data-fb="">'+fbImg(IMG+p.f,p.n)+'</div><div><b>'+p.n+'</b><small>'+cat(p.c).t+'</small></div><div style="text-align:right"><div class="qty"><button data-d="-1" data-id="'+p.id+'">−</button><input value="'+x.n+'" readonly><button data-d="1" data-id="'+p.id+'">+</button></div><br><button class="x" data-rm="'+p.id+'">Remove</button></div></div>'}).join(""):'<div class="empty">Your quote list is empty.<br><br><a class="btn btn-p" href="products.html">Browse products</a></div>';badge()}
ql.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var q=Q();if(b.dataset.rm){q=q.filter(function(x){return x.id!==+b.dataset.rm})}else if(b.dataset.d){q.forEach(function(x){if(x.id===+b.dataset.id)x.n=Math.max(1,x.n+ +b.dataset.d)})}SQ(q);rq()});rq();
function body(){var f=document.getElementById("qf"),g=function(k){return f.elements[k].value.trim()};
var L=Q().map(function(x,i){var p=P.filter(function(y){return y.id===x.id})[0];return (i+1)+". "+p.n+" × "+x.n}).join("\n");
return "Quote request — Zaman Trade International\n\nName: "+g("name")+"\nCompany: "+g("company")+"\nPhone: "+g("phone")+"\nEmail: "+g("email")+"\n\nItems:\n"+(L||"(no items selected)")+"\n\nMessage: "+g("msg")}
var qf=document.getElementById("qf");
function ok(){if(!qf.reportValidity())return false;if(!Q().length){alert("Please add at least one product to your quote list first.");return false}return true}
document.getElementById("sendwa").onclick=function(){if(ok()){window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(body()),"_blank");done()}};
document.getElementById("sendml").onclick=function(){if(ok()){location.href="mailto:"+MAIL+"?subject="+encodeURIComponent("Quote request")+"&body="+encodeURIComponent(body());done()}};
function done(){var o=document.getElementById("okm");o.style.display="block"}}
// contact form (demo)
var cf=document.getElementById("cf");
if(cf){cf.addEventListener("submit",function(e){e.preventDefault();var g=function(k){return cf.elements[k].value.trim()};
location.href="mailto:"+MAIL+"?subject="+encodeURIComponent(g("subject")||"Website enquiry")+"&body="+encodeURIComponent("Name: "+g("name")+"\nPhone: "+g("phone")+"\nEmail: "+g("email")+"\n\n"+g("msg"));document.getElementById("okm").style.display="block"})}
// mobile menu
var bg=document.querySelector(".burger");if(bg)bg.onclick=function(){document.querySelector(".menu").classList.toggle("open")};
badge();
})();
(function(){var h=document.head,l=document.createElement("link");l.rel="stylesheet";l.href="assets/fx.css";h.appendChild(l);var s=document.createElement("script");s.src="assets/fx.js";document.body.appendChild(s)})();
(function(){var s=document.createElement("script");s.src="assets/fx2.js";document.body.appendChild(s)})();
(function(){var s=document.createElement("script");s.src="assets/notice.js";document.body.appendChild(s)})();
(function(){var s=document.createElement("script");s.src="assets/fx3d.js";document.body.appendChild(s)})();
