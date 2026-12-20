/* Zaman Trade — homepage notice slider.
   Edit the NOTICES list below to change what visitors see. */
(function(){
var NOTICES=[
 {tag:"Welcome",text:"Zaman Trade International — agro machinery, seed testing instruments and seed solutions for Bangladesh since 2008."},
 {tag:"Quote",text:"Build your quote list online — our team replies by WhatsApp or email.",link:"products.html",cta:"Browse products"},
 {tag:"Visit",text:"Our offices and factories are in Dhaka, Savar, Narsingdi and Bhairab. Get in touch to arrange a visit.",link:"contact.html",cta:"Contact us"},
 {tag:"Notice",text:"Looking for a machine or instrument that is not listed? We source and supply seed-industry equipment on request.",link:"quote.html",cta:"Request a quote"}
];
var d=document,hero=d.querySelector(".hero");if(!hero||!NOTICES.length)return;
var RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
var css=".nt{background:#fff;border-bottom:1px solid #e3e8e4;border-radius:0 0 18px 18px;position:relative;z-index:2}"+
".nt .in{max-width:1200px;margin:0 auto;padding:10px 20px;display:flex;align-items:center;gap:14px}"+
".nt-l{flex:none;display:flex;align-items:center;gap:8px;background:#0b4f24;color:#fff;font-weight:700;font-size:12px;letter-spacing:.08em;text-transform:uppercase;padding:7px 12px;border-radius:999px}"+
".nt-l i{width:8px;height:8px;border-radius:50%;background:#f0b429;display:inline-block"+(RM?"":";animation:ntp 1.6s ease-out infinite")+"}"+
"@keyframes ntp{0%{box-shadow:0 0 0 0 rgba(240,180,41,.7)}100%{box-shadow:0 0 0 9px rgba(240,180,41,0)}}"+
".nt-v{flex:1;min-width:0;position:relative;height:24px;overflow:hidden}"+
".nt-i{position:absolute;inset:0;display:flex;align-items:center;gap:10px;white-space:nowrap;opacity:0;transform:translateX(100%);"+(RM?"":"transition:opacity .6s,transform .6s cubic-bezier(.22,.8,.3,1);")+"font-size:14.5px;color:#1c2b21}"+
".nt-i.on{opacity:1;transform:none}.nt-i.out{opacity:0;transform:translateX(-100%)}.nt.rev .nt-i{transform:translateX(-100%)}.nt.rev .nt-i.on{transform:none}.nt.rev .nt-i.out{transform:translateX(100%)}"+
".nt-i b{flex:none;color:#0b4f24;font-weight:700}.nt-i span{overflow:hidden;text-overflow:ellipsis}"+
".nt-i a{flex:none;color:#0b4f24;font-weight:700;text-decoration:underline;text-underline-offset:3px}"+
".nt-c{flex:none;display:flex;align-items:center;gap:6px}"+
".nt-c button{width:28px;height:28px;border-radius:50%;border:1px solid #d5ddd7;background:#fff;color:#0b4f24;cursor:pointer;font-size:15px;line-height:1;padding:0}"+
".nt-c button:hover{background:#e8f4ec}"+
".nt-n{font-size:12px;color:#5b6b60;min-width:34px;text-align:center}"+
"@media(max-width:700px){.nt .in{padding:8px 12px;gap:8px}.nt-l span{display:none}.nt-v{height:34px}.nt-i{white-space:normal;font-size:12.5px;line-height:1.25;align-items:center}.nt-i b{display:none}.nt-i span{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}.nt-i a{display:none}.nt-n{display:none}}";
var st=d.createElement("style");st.textContent=css;d.head.appendChild(st);
var bar=d.createElement("div");bar.className="nt";bar.setAttribute("role","region");bar.setAttribute("aria-label","Notices");
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
bar.innerHTML='<div class="in"><div class="nt-l"><i></i><span>Notice</span></div><div class="nt-v" aria-live="polite">'+
NOTICES.map(function(n){return'<div class="nt-i"><b>'+esc(n.tag||"Notice")+'</b><span>'+esc(n.text)+"</span>"+(n.link?'<a href="'+esc(n.link)+'">'+esc(n.cta||"Learn more")+" →</a>":"")+"</div>"}).join("")+
'</div><div class="nt-c"><button type="button" aria-label="Previous notice">‹</button><span class="nt-n"></span><button type="button" aria-label="Next notice">›</button></div></div>';
var header=d.querySelector("header.site");(header&&header.parentNode?header.parentNode:d.body).insertBefore(bar,header?header.nextSibling:d.body.firstChild);
var it=[].slice.call(bar.querySelectorAll(".nt-i")),n=it.length,i=0,t,paused=false,num=bar.querySelector(".nt-n");
function show(k){var p=it[i];i=(k+n)%n;if(p!==it[i]){p.classList.remove("on");p.classList.add("out");setTimeout(function(){p.classList.remove("out")},620)}it[i].classList.add("on");num.textContent=(i+1)+" / "+n}
function go(){clearInterval(t);if(n>1&&!RM)t=setInterval(function(){if(!paused&&!d.hidden){bar.classList.remove("rev");show(i+1)}},5500)}
var bs=bar.querySelectorAll(".nt-c button");bs[0].onclick=function(){bar.classList.add("rev");show(i-1);go()};bs[1].onclick=function(){bar.classList.remove("rev");show(i+1);go()};
bar.addEventListener("mouseenter",function(){paused=true});bar.addEventListener("mouseleave",function(){paused=false});
bar.addEventListener("focusin",function(){paused=true});bar.addEventListener("focusout",function(){paused=false});
if(n<2)bar.querySelector(".nt-c").style.display="none";
it[0].classList.add("on");num.textContent="1 / "+n;go();
})();
