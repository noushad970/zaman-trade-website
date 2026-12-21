(function(){
var d=document,RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,fine=window.matchMedia&&matchMedia("(hover:hover) and (pointer:fine)").matches;
var hd=d.querySelector("header.site");
function sc(){if(hd)hd.classList.toggle("fx-sc",scrollY>8)}addEventListener("scroll",sc,{passive:true});sc();
if(RM||!("IntersectionObserver" in window))return;
// scroll progress bar
var bar=d.createElement("div");bar.id="fx-bar";d.body.appendChild(bar);
function pg(){var m=d.documentElement.scrollHeight-innerHeight;bar.style.transform="scaleX("+(m>0?Math.min(1,scrollY/m):0)+")"}
addEventListener("scroll",pg,{passive:true});addEventListener("resize",pg);pg();
// reveal on scroll
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("fx-in");io.unobserve(e.target)}})},{threshold:.1,rootMargin:"0px 0px -30px 0px"});
var SEL=".sh,.cat,.card,.svc .box,.loc .box,.sis .box,.logo,.tile,.banner,.cta2,.about>*,.stats div,.panel,.qi,.trust .wrap>div,.pd>*,.shop .side";
function rv(){d.querySelectorAll(SEL).forEach(function(el){if(el.dataset.fx)return;el.dataset.fx=1;var sib=Array.prototype.indexOf.call(el.parentNode.children,el);el.style.setProperty("--d",Math.min(sib%6,5)*70+"ms");el.classList.add("fx-rv");io.observe(el)})}
rv();var t;var mo=new MutationObserver(function(){clearTimeout(t);t=setTimeout(rv,40)});var mn=d.querySelector("main");if(mn)mo.observe(mn,{childList:true,subtree:true});
// animated counters
var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;cio.unobserve(e.target);var el=e.target,n=parseInt(el.textContent,10);if(!n)return;var from=n>1000?n-45:0,t0=performance.now();(function f(t){var p=Math.min(1,(t-t0)/1400),v=Math.round(from+(n-from)*(1-Math.pow(1-p,3)));el.textContent=v;if(p<1)requestAnimationFrame(f)})(t0)})},{threshold:.6});
d.querySelectorAll(".stats b").forEach(function(b){cio.observe(b)});
// 3D tilt + glare (mouse devices)
if(fine){var TS=".card,.cat,.tile,.panel.tl",cur=null;
d.addEventListener("mousemove",function(e){var el=e.target.closest&&e.target.closest(TS);if(cur&&cur!==el)rs(cur);if(!el)return;cur=el;el.classList.add("fx-tilt","fx-on");var b=el.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height,m=el.classList.contains("tile")?7:9;
el.style.transform="perspective(800px) rotateX("+((.5-y)*m).toFixed(2)+"deg) rotateY("+((x-.5)*m).toFixed(2)+"deg) translateY(-4px)";el.style.setProperty("--gx",x*100+"%");el.style.setProperty("--gy",y*100+"%")},{passive:true});
function rs(el){el.style.transform="";el.classList.remove("fx-on");if(cur===el)cur=null}
d.addEventListener("mouseleave",function(){if(cur)rs(cur)});d.addEventListener("scroll",function(){if(cur)rs(cur)},{passive:true})}
// 3D hero: floating seeds (three.js, loaded on demand)
var h=d.querySelector(".hero");
if(h){var s=d.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";s.onload=function(){try{seeds(h)}catch(e){}};d.head.appendChild(s)}
function seeds(h){var T=window.THREE;if(!T)return;var cv=d.createElement("canvas");cv.className="fx-cv";h.insertBefore(cv,h.firstChild);
var r=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true});r.setPixelRatio(Math.min(devicePixelRatio||1,2));
var sc=new T.Scene(),cam=new T.PerspectiveCamera(45,1,.1,100);cam.position.z=14;
sc.add(new T.AmbientLight(0xffffff,.75));var dl=new T.DirectionalLight(0xffffff,.9);dl.position.set(4,6,8);sc.add(dl);
var N=innerWidth<760?26:60,g=new T.SphereGeometry(.34,24,18);g.scale(1,1.9,.8);(function(p){for(var i=0;i<p.count;i++){var y=p.getY(i),k=y>0?1-.6*Math.min(1,y/.65):1;p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k)}g.computeVertexNormals()})(g.attributes.position);
var m=new T.InstancedMesh(g,new T.MeshStandardMaterial({color:0xffffff,roughness:.45,metalness:.1}),N),C=[0xe9d79a,0xb8e0a0,0xa8e6b9,0xf3e7b0],S=[],o=new T.Object3D(),R=Math.random;
for(var i=0;i<N;i++){m.setColorAt(i,new T.Color(C[i%4]));S.push({x:1+R()*13,y:(R()-.5)*14,z:-6+R()*10,rx:R()*6,ry:R()*6,vx:(R()-.5)*.012,vy:(R()-.5)*.012,ph:R()*6,k:.38+R()*.55})}
m.instanceColor.needsUpdate=true;sc.add(m);
var mx=0,my=0,on=true,t=0;
h.addEventListener("mousemove",function(e){var b=h.getBoundingClientRect();mx=(e.clientX-b.left)/b.width-.5;my=(e.clientY-b.top)/b.height-.5},{passive:true});
function rz(){var w=h.clientWidth,hh=h.clientHeight;r.setSize(w,hh,false);cam.aspect=w/hh;cam.updateProjectionMatrix()}rz();addEventListener("resize",rz);
new IntersectionObserver(function(es){on=es[0].isIntersecting}).observe(h);
(function f(){requestAnimationFrame(f);if(!on||d.hidden)return;t+=.016;
for(var i=0;i<N;i++){var p=S[i];p.rx+=p.vx;p.ry+=p.vy;o.position.set(p.x,p.y+Math.sin(t+p.ph)*.5,p.z);o.rotation.set(p.rx*6,p.ry*6,p.ph);o.scale.setScalar(p.k);o.updateMatrix();m.setMatrixAt(i,o.matrix)}
m.instanceMatrix.needsUpdate=true;cam.position.x+=(mx*2.2-cam.position.x)*.05;cam.position.y+=(-my*1.4-cam.position.y)*.05;cam.lookAt(0,0,0);m.rotation.y=Math.sin(t*.15)*.12;r.render(sc,cam)})()}
})();
