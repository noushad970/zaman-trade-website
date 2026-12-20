(function(){
var d=document,RM=matchMedia("(prefers-reduced-motion:reduce)").matches;if(RM)return;
var css="@keyframes z2g{0%{background-position:0 50%}50%{background-position:100% 50%}100%{background-position:0 50%}}"+
"@keyframes z2in{from{opacity:0}to{opacity:1}}"+
"@keyframes z2w{from{opacity:0;transform:translateY(.55em) rotate(2deg)}to{opacity:1;transform:none}}"+
"@keyframes z2b{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}"+
"@keyframes z2u{from{transform:scaleX(0)}to{transform:scaleX(1)}}"+
"body{animation:z2in .5s ease both}"+
".page-h{background-size:220% 220%!important;animation:z2g 14s ease-in-out infinite;position:relative;overflow:hidden}"+
".page-h>.wrap,footer>.wrap{position:relative;z-index:1}.cta2>*:not(.z2c),.banner>*:not(.z2c){position:relative;z-index:1}"+
".z2w{display:inline-block;opacity:0;animation:z2w .6s cubic-bezier(.2,.8,.2,1) forwards}"+
".z2c{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0}"+
".ico{animation:z2b 4.5s ease-in-out infinite}"+
".box:nth-child(2n) .ico,.cat:nth-child(2n) .ico{animation-delay:-1.6s}.box:nth-child(3n) .ico{animation-delay:-3s}"+
".sh h2{position:relative;display:inline-block}"+
".sh h2:after{content:'';position:absolute;left:0;bottom:-6px;height:3px;width:56px;border-radius:3px;background:linear-gradient(90deg,#f0b429,#7bd88f);transform-origin:left;transform:scaleX(0)}"+
".sh.fx-in h2:after{animation:z2u .8s .25s ease forwards}"+
".box,.card,.cat,.logo,.tile{transition:box-shadow .3s,border-color .3s}"+
".box:hover,.logo:hover{box-shadow:0 14px 30px rgba(20,80,40,.16)}"+
".qi,.panel,.stats div{transition:transform .3s}.stats div:hover{transform:translateY(-4px)}"+
".hero,.page-h{border-radius:0 0 22px 22px}section.s.alt{border-radius:22px}.trust{border-radius:0 0 18px 18px}footer.site{border-radius:22px 22px 0 0;overflow:hidden}.cta2,.banner{border-radius:18px;overflow:hidden}"+
"@media(max-width:700px){.z2c{opacity:.55}}";
var st=d.createElement("style");st.textContent=css;d.head.appendChild(st);
// split page title into words
var h1=d.querySelector(".page-h h1");
if(h1&&!h1.children.length){h1.innerHTML=h1.textContent.trim().split(/\s+/).map(function(w,i){return'<span class="z2w" style="animation-delay:'+(.12+i*.07)+'s">'+w+"</span>"}).join(" ")}
// ambient seed canvases
var targets=[].slice.call(d.querySelectorAll(".page-h,.cta2,.banner,footer"));
var items=[];
function seed(x,p){var r=p.r;x.save();x.translate(p.x,p.y);x.rotate(p.a);
 x.beginPath();x.moveTo(-r,0);x.bezierCurveTo(-r*.7,-r*.85,r*.6,-r*.75,r*1.7,0);x.bezierCurveTo(r*.6,r*.75,-r*.7,r*.85,-r,0);x.closePath();
 x.fillStyle="rgba("+p.c+","+p.al+")";x.fill();
 x.strokeStyle="rgba(10,60,30,"+p.al*.55+")";x.lineWidth=1;x.beginPath();x.moveTo(-r*.65,0);x.quadraticCurveTo(0,-r*.12,r*1.15,0);x.stroke();x.restore()}
function mk(el){
 if(getComputedStyle(el).position==="static")el.style.position="relative";
 var c=d.createElement("canvas");c.className="z2c";el.insertBefore(c,el.firstChild);
 var o={el:el,c:c,x:c.getContext("2d"),p:[],on:false,w:0,h:0};
 function rz(){var r=el.getBoundingClientRect(),k=Math.min(devicePixelRatio||1,1.5);o.w=r.width;o.h=r.height;c.width=o.w*k;c.height=o.h*k;o.x.setTransform(k,0,0,k,0,0);
  var n=Math.max(10,Math.min(34,Math.round(o.w*o.h/14000)));o.p=[];
  for(var i=0;i<n;i++)o.p.push({x:Math.random()*o.w,y:Math.random()*o.h,r:3.5+Math.random()*5,s:.15+Math.random()*.4,a:Math.random()*6.28,v:.002+Math.random()*.004,c:["233,215,154","184,224,160","168,230,185","255,255,255"][i%4],al:.3+Math.random()*.4})}
 rz();addEventListener("resize",rz);
 new IntersectionObserver(function(e){o.on=e[0].isIntersecting}).observe(el);
 items.push(o)}
targets.forEach(mk);
if(items.length){
 var mx=.5,my=.5;addEventListener("pointermove",function(e){mx=e.clientX/innerWidth;my=e.clientY/innerHeight},{passive:true});
 (function f(){requestAnimationFrame(f);if(d.hidden)return;
  items.forEach(function(o){if(!o.on)return;var x=o.x;x.clearRect(0,0,o.w,o.h);
   o.p.forEach(function(p){p.a+=p.v;p.y-=p.s;p.x+=Math.sin(p.a)*.5+(mx-.5)*.4;
    if(p.y<-10){p.y=o.h+10;p.x=Math.random()*o.w}if(p.x<-10)p.x=o.w+10;if(p.x>o.w+10)p.x=-10;
    seed(x,p)});
   for(var i=0;i<o.p.length;i++)for(var j=i+1;j<o.p.length;j++){var a=o.p[i],b=o.p[j],dx=a.x-b.x,dy=a.y-b.y,q=dx*dx+dy*dy;if(q<6400){x.strokeStyle="rgba(255,255,255,"+(.12*(1-q/6400))+")";x.lineWidth=1;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}
  })})()}
})();
