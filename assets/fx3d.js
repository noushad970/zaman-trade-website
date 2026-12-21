/* Zaman Trade — extra Three.js scenes: 3D wheat-ear viewer (home) and wave-field headers (inner pages). */
(function(){
var d=document,RM=matchMedia("(prefers-reduced-motion:reduce)").matches,mob=innerWidth<700;
function T(cb){
 function go(){try{cb(window.THREE)}catch(e){}}
 if(window.THREE)return go();
 var s=d.querySelector('script[src*="three"]');
 if(!s){s=d.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";d.head.appendChild(s)}
 s.addEventListener("load",go);
}
var css=".t3{padding:70px 0}.t3w{max-width:1200px;margin:0 auto;padding:0 20px}"+
".t3b{display:grid;grid-template-columns:1.05fr 1fr;gap:30px;align-items:center;background:linear-gradient(135deg,#0a3d1d,#0b4f24 55%,#146a33);color:#fff;border-radius:26px;padding:34px 40px;overflow:hidden;position:relative}"+
".t3k{display:inline-block;font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#f0b429}"+
".t3t h2{font-size:clamp(26px,3.4vw,38px);line-height:1.15;letter-spacing:-.02em;margin:10px 0 14px;color:#fff}"+
".t3t p{color:#d6efdd;max-width:520px;line-height:1.6}"+
".t3t ul{list-style:none;padding:0;margin:18px 0 24px;display:grid;gap:10px}"+
".t3t li{padding-left:28px;position:relative;color:#eaf7ee}"+
".t3t li:before{content:'';position:absolute;left:0;top:.35em;width:16px;height:10px;border-radius:70% 30% 70% 30%/60% 40% 60% 40%;background:#f0b429;transform:rotate(-30deg)}"+
".t3v{position:relative;height:420px;min-width:0;cursor:grab}.t3v:active{cursor:grabbing}"+
".t3v canvas{width:100%;height:100%;display:block;touch-action:pan-y}"+
".t3h{position:absolute;left:50%;bottom:6px;transform:translateX(-50%);font-size:12px;color:#b9e3c6;background:rgba(255,255,255,.1);padding:4px 12px;border-radius:999px;pointer-events:none}"+
".t3c{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0}"+
".page-h>.wrap{position:relative;z-index:1}"+
"@media(max-width:820px){.t3{padding:40px 0}.t3b{grid-template-columns:1fr;padding:26px 20px}.t3v{height:320px}}";
var st=d.createElement("style");st.textContent=css;d.head.appendChild(st);

function vis(el,o){new IntersectionObserver(function(e){o.on=e[0].isIntersecting}).observe(el)}

/* ---------- grain geometry: pointed oval seed, tip along +x ---------- */
function grainGeo(THREE){
 var g=new THREE.SphereGeometry(1,22,16),p=g.attributes.position;
 for(var i=0;i<p.count;i++){var x=p.getX(i),y=p.getY(i),z=p.getZ(i),t=(x+1)/2,k=1-.6*t*t;p.setXYZ(i,x*1.6,y*.55*k,z*.48*k)}
 g.computeVertexNormals();return g}

/* ---------- 3D wheat ear viewer (home) ---------- */
function viewer(THREE,box,canvas){
 var W=box.clientWidth,H=box.clientHeight;
 var r=new THREE.WebGLRenderer({canvas:canvas,alpha:true,antialias:true});
 r.setPixelRatio(Math.min(devicePixelRatio||1,1.6));r.setSize(W,H,false);
 var sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(35,W/H,.1,100);cam.position.set(0,.1,9.2);
 sc.add(new THREE.HemisphereLight(0xfff4d6,0x0b4f24,.95));
 var dl=new THREE.DirectionalLight(0xffffff,1.15);dl.position.set(4,6,5);sc.add(dl);
 var pl=new THREE.PointLight(0x7bd88f,1.3,40);pl.position.set(-5,-2,-3);sc.add(pl);
 var geo=grainGeo(THREE);
 var m1=new THREE.MeshStandardMaterial({color:0xe3b84f,roughness:.45,metalness:.05,emissive:0x3a2a05,emissiveIntensity:.25});
 var m2=new THREE.MeshStandardMaterial({color:0xd9a93e,roughness:.5,metalness:.05,emissive:0x3a2a05,emissiveIntensity:.25});
 var awnM=new THREE.MeshStandardMaterial({color:0xd8c27a,roughness:.8});
 var rootG=new THREE.Group(),ear=new THREE.Group();rootG.add(ear);sc.add(rootG);
 var rach=new THREE.Mesh(new THREE.CylinderGeometry(.045,.06,5.4,8),new THREE.MeshStandardMaterial({color:0xb7a14e,roughness:.7}));ear.add(rach);
 var n=15;
 for(var i=0;i<n;i++){
  var y=-2.15+i*.29,a=i*Math.PI,w=new THREE.Group();w.position.y=y;w.rotation.y=-a;ear.add(w);
  var s=1-.3*(i/n);
  for(var j=-1;j<=1;j+=2){
   var gm=new THREE.Mesh(geo,(i+j)%2?m1:m2);gm.position.set(.3*s,0,j*.14*s);gm.rotation.z=Math.PI/2-.28;gm.scale.setScalar(.27*s);
   var awn=new THREE.Mesh(new THREE.ConeGeometry(.04,3.4,4),awnM);awn.rotation.z=-Math.PI/2;awn.position.x=1.6+1.7;gm.add(awn);
   w.add(gm)}}
 var top=new THREE.Mesh(geo,m1);top.position.y=2.35;top.rotation.z=Math.PI/2;top.scale.setScalar(.22);
 var ta=new THREE.Mesh(new THREE.ConeGeometry(.04,3.4,4),awnM);ta.rotation.z=-Math.PI/2;ta.position.x=3.3;top.add(ta);ear.add(top);
 ear.scale.setScalar(.82);ear.position.y=-.1;ear.rotation.z=.16;
 /* loose floating grains */
 var fl=[];for(var k=0;k<(mob?8:14);k++){var f=new THREE.Mesh(geo,k%2?m1:m2);f.scale.setScalar(.16+Math.random()*.1);
  var o={m:f,r:3.1+Math.random()*1.6,a:Math.random()*6.28,y:(Math.random()-.5)*5,sp:.002+Math.random()*.004,ph:Math.random()*6.28,rx:Math.random()*.03,rz:Math.random()*.03};
  fl.push(o);sc.add(f)}
 var drag=false,lx=0,ly=0,vel=.007,tx=0,t=0,o={on:true};vis(box,o);
 function render(){r.render(sc,cam)}
 function frame(){
  t+=.016;
  if(!drag){rootG.rotation.y+=vel;vel+=(.007-vel)*.03;tx*=.94;}
  rootG.rotation.x+=(tx-rootG.rotation.x)*.1;
  fl.forEach(function(q){q.a+=q.sp;q.m.position.set(Math.cos(q.a)*q.r,q.y+Math.sin(t+q.ph)*.25,Math.sin(q.a)*q.r*.6);q.m.rotation.x+=q.rx;q.m.rotation.z+=q.rz});
  render()}
 canvas.addEventListener("pointerdown",function(e){drag=true;lx=e.clientX;ly=e.clientY;try{canvas.setPointerCapture(e.pointerId)}catch(_){}});
 canvas.addEventListener("pointermove",function(e){if(!drag)return;var dx=e.clientX-lx,dy=e.clientY-ly;lx=e.clientX;ly=e.clientY;rootG.rotation.y+=dx*.012;vel=dx*.012;tx=Math.max(-.5,Math.min(.5,tx+dy*.004));if(RM)render()});
 function up(){drag=false}canvas.addEventListener("pointerup",up);canvas.addEventListener("pointercancel",up);
 function rz(){var w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();if(RM)render()}
 addEventListener("resize",rz);
 if(RM){render();return}
 (function loop(){requestAnimationFrame(loop);if(o.on&&!d.hidden)frame()})()
}

/* ---------- 3D wave-field behind inner page headers ---------- */
function wave(THREE,el){
 var c=d.createElement("canvas");c.className="t3c";el.insertBefore(c,el.firstChild);
 if(getComputedStyle(el).position==="static")el.style.position="relative";
 var W=el.clientWidth,H=el.clientHeight;
 var r=new THREE.WebGLRenderer({canvas:c,alpha:true,antialias:true});r.setPixelRatio(Math.min(devicePixelRatio||1,1.5));r.setSize(W,H,false);
 var sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(52,W/H,.1,100);cam.position.set(0,2.3,7);cam.lookAt(0,-.3,-4);
 var cols=mob?48:96,rows=mob?16:30,X=30,Z=22,pos=new Float32Array(cols*rows*3),b=new Float32Array(cols*rows*2),q=0;
 for(var i=0;i<cols;i++)for(var j=0;j<rows;j++){var x=(i/(cols-1)-.5)*X,z=-(j/(rows-1))*Z+2;pos[q*3]=x;pos[q*3+1]=0;pos[q*3+2]=z;b[q*2]=x;b[q*2+1]=z;q++}
 var g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.BufferAttribute(pos,3));
 var pts=new THREE.Points(g,new THREE.PointsMaterial({color:0xb8e0a0,size:.085,transparent:true,opacity:.75,depthWrite:false}));sc.add(pts);
 var o={on:true},mx=0,t=0;vis(el,o);
 addEventListener("pointermove",function(e){mx=e.clientX/innerWidth-.5},{passive:true});
 function upd(){var p=g.attributes.position.array;for(var k=0;k<cols*rows;k++){var x=b[k*2],z=b[k*2+1];p[k*3+1]=Math.sin(x*.45+t)*.4+Math.cos(z*.55+t*.8)*.35+Math.sin((x+z)*.3+t*.5)*.2-2.0}g.attributes.position.needsUpdate=true}
 function render(){upd();cam.position.x+=(mx*2.2-cam.position.x)*.05;cam.lookAt(0,-.3,-4);r.render(sc,cam)}
 function rz(){var w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();if(RM)render()}
 addEventListener("resize",rz);
 if(RM){render();return}
 (function loop(){requestAnimationFrame(loop);if(!o.on||d.hidden)return;t+=.016;render()})()
}

/* ---------- mount ---------- */
var hero=d.querySelector(".hero"),ph=d.querySelector(".page-h");
if(hero){
 var sec=d.createElement("section");sec.className="t3";
 sec.innerHTML='<div class="t3w"><div class="t3b"><div class="t3t"><span class="t3k">Quality from the seed up</span><h2>Seed solutions, tested and packed with care</h2><p>From moisture meters and seed counters to grading and packing machinery, Zaman Trade supplies the equipment that takes seed from field to pack.</p><ul><li>Seed testing instruments</li><li>Cleaning, grading and packing machinery</li><li>Hybrid seed and warehouse facilities</li></ul><a class="btn btn-p" href="products.html">Browse products</a></div><div class="t3v"><canvas aria-label="Rotating 3D wheat ear. Drag to rotate."></canvas><span class="t3h">Drag to rotate</span></div></div></div>';
 var after=d.querySelector(".trust")||hero;after.parentNode.insertBefore(sec,after.nextSibling);
 T(function(THREE){var box=sec.querySelector(".t3v");viewer(THREE,box,box.querySelector("canvas"))});
}
if(ph){T(function(THREE){wave(THREE,ph)})}
})();
