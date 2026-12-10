/* Scroll animations (12-10). Each plays once, the first time it scrolls into view, and tells that project's point:
   1. No Traffic Alert: a small table re-sorts itself from A → Z to € at risk (rows copied from the synthetic dashboard).
   2. Pricing: the worked example picks its winner step by step.
   3. Homepage COVID card: "15 min" counts down from 210.
   4. Polaroid musicals plot: axes draw, dots land one by one, then Hamilton gets circled and labelled.
   People who ask for reduced motion see the finished state straight away. */
(function(){
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const once=(el,fn,th)=>{if(!("IntersectionObserver" in window))return fn();const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect();fn()}},{threshold:th});io.observe(el)};
const doc=document.getElementById("doc");

/* 1. NTA re-sort */
const NTA=[["Client B2","KAM 08",135038],["Client D1","KAM 04",231322],["Client F5","KAM 02",400195],["Client J4","KAM 14",626155],["Client P5","KAM 12",224565],["Client Q3","KAM 01",153496],["Client S4","KAM 09",103532]];
const RH=36;
function ntaSort(){
  if(!/^#\/nta$/.test(location.hash))return;
  const kv=doc.querySelector(".kv");if(!kv||doc.querySelector(".srt"))return;
  const w=document.createElement("div");w.className="srt";
  w.innerHTML=`<div class="srt-h hand"><span>sorted by:</span><s>A → Z</s><b>€ at risk this week</b></div><div class="srt-t" style="height:${NTA.length*RH}px">${NTA.map(([c,k,v],i)=>`<div class="srt-r" style="transform:translateY(${i*RH}px)"><span>${c}</span><span>${k}</span><span>€${v.toLocaleString("en")}</span></div>`).join("")}</div>`;
  kv.after(w);
  const rows=[...w.querySelectorAll(".srt-r")],order=NTA.map((r,i)=>i).sort((a,b)=>NTA[b][2]-NTA[a][2]);
  const sort=()=>{w.classList.add("go");order.forEach((ri,pos)=>{rows[ri].style.transitionDelay=pos*60+"ms";rows[ri].style.transform=`translateY(${pos*RH}px)`});setTimeout(()=>rows[order[0]].classList.add("top"),reduce?0:1300)};
  if(reduce){w.classList.add("now");sort();return}
  once(w,async()=>{await wait(700);sort()},.6);
}

/* 2. Pricing worked example */
function pricePick(){
  const pex=doc.querySelector(".pex");if(!pex||pex.classList.contains("pk")||reduce)return;
  const [list,non,camp,spec]=[...pex.querySelectorAll("tr")];if(!spec)return;
  pex.classList.add("pk");
  const n=t=>t.children[2].classList.add("sh");
  once(pex,async()=>{await wait(600);
    n(list);list.classList.add("dim");await wait(800);
    n(non);non.classList.add("dim","x");await wait(900);
    n(camp);n(spec);await wait(800);
    spec.classList.add("dim");await wait(500);
    camp.classList.add("hl");await wait(700);
    pex.querySelector(".pex-r").classList.add("sh");
  },.6);
}

new MutationObserver(()=>{ntaSort();pricePick()}).observe(doc,{childList:true});
ntaSort();pricePick();

/* 3. COVID card countdown */
const imp=document.querySelector('.card[data-id="covid"] .impact');
if(imp&&!reduce&&imp.innerHTML.includes("15 min")){
  imp.innerHTML=imp.innerHTML.replace("15 min",'<span class="cnt">210</span> min');
  const c=imp.querySelector(".cnt");
  once(imp,async()=>{await wait(500);const t0=performance.now(),D=1600;const step=t=>{const k=Math.min(1,(t-t0)/D),e=1-Math.pow(1-k,3);c.textContent=Math.round(210-195*e);if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)},.8);
}

/* 4. musicals plot: axes draw, the data dots land one by one, and only then is Hamilton circled and labelled */
const pol=document.querySelector(".pb-pol");
if(pol&&!reduce)new MutationObserver(()=>{
  const s=pol.querySelector(".pb-back svg");if(!s||!pol.classList.contains("pb-flip"))return;
  if(!/stripplot/.test(pol.querySelector(".pb-back").textContent))return;
  s.classList.remove("pl-in");
  const ps=[...s.querySelectorAll("path")];ps.forEach(p=>p.setAttribute("pathLength","1"));
  ps.forEach((p,i)=>p.classList.add(i<2?"pl-ax":"pl-ann"));
  let n=0;s.querySelectorAll("circle").forEach(c=>{const f=c.getAttribute("fill");if(f==="#eef27a")c.classList.add("pl-halo");else{c.classList.add("pl-dot");c.style.setProperty("--di",n++)}});
  [...s.querySelectorAll("text")].forEach(t=>t.classList.add(/Hamilton|outlier/.test(t.textContent)?"pl-lab":"pl-axt"));
  s.classList.add("pl");void s.getBBox();requestAnimationFrame(()=>s.classList.add("pl-in"));
}).observe(pol,{attributes:true,attributeFilter:["class"]});
})();
