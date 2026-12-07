{
const ICON={
 bell:'<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
 pulse:'<path d="M2.5 12h4.5l2-5 4 10 2.2-5h6.3"/>',
 basket:'<path d="M4 9h16l-1.6 10.5H5.6z"/><path d="M8 9l3-5M16 9l-3-5M9.5 13v3.5M14.5 13v3.5"/>',
 cart:'<circle cx="9.5" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/><path d="M2.5 4h2.2l2.4 11.5h11.2l2-8H6"/>',
 headset:'<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4.2" height="6" rx="1.6"/><rect x="16.8" y="14" width="4.2" height="6" rx="1.6"/>',
 branch:'<circle cx="6.5" cy="5.5" r="2"/><circle cx="6.5" cy="18.5" r="2"/><circle cx="17.5" cy="7.5" r="2"/><path d="M6.5 7.5v9M17.5 9.5v1a4 4 0 0 1-4 4h-7"/>',
 puzzle:'<path d="M5 8h3.5a2 2 0 1 1 4 0H16v3.5a2 2 0 1 1 0 4V19H5v-3.5a2 2 0 1 0 0-4z"/>',
 camera:'<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M8.5 7l1.8-3h3.4l1.8 3"/><circle cx="12" cy="13.5" r="3.5"/>'};
const svg=(k,cls)=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const tg=([n,c])=>`<span class="tag ${c}">${esc(n)}</span>`;

$("#jump").innerHTML=GROUPS.map(([k,n])=>`<a href="#g-${k}" data-k="${k}">${n} ↓</a>`).join("");
$("#groups").innerHTML=GROUPS.map(([k,n,sub])=>{const items=P.filter(p=>p.g===k);return `<div class="group" id="g-${k}"><div class="ghead"><h3>${n}</h3></div><p class="gsub">${sub}</p><div class="grid${items.length===1?" solo":""}">${items.map(p=>`<button class="card" data-id="${p.id}" data-g="${p.g}"><div class="body"><span class="ico">${svg(p.ic,"")}</span><h3><span>${esc(p.t)}</span></h3><div class="impact">${esc(p.imp)}</div><p>${esc(p.sum)}</p><div class="tags">${p.hi.slice(0,3).map(tg).join("")}</div><span class="more">Open →</span></div></button>`).join("")}</div></div>`}).join("");

/* small jump buttons scroll to each group (keeps the URL clean for the #/id router) */
document.querySelectorAll("#jump a").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();$("#g-"+a.dataset.k).scrollIntoView({behavior:"smooth"})}));

let last=null;
function pageHTML(p){
  const gname=GROUPS.find(g=>g[0]===p.g)[1];
  const prop=(k,v)=>v?`<div class="prop"><span>${k}</span><div>${v}</div></div>`:"";
  const pair=p.pair?P.find(x=>x.id===p.pair):null;
  const B=BODY[p.id];
  const block=x=>x.startsWith("img-w:")?(([u,c])=>`<figure class="fig wide"><a href="${u}" target="_blank" rel="noopener" title="Open full size"><img src="${u}" alt="${esc(c||"")}" loading="lazy"></a><figcaption>${esc(c||"")}</figcaption></figure>`)(x.slice(6).split("|")):x.startsWith("img-s:")?(([u,c])=>`<figure class="fig sm"><a href="${u}" target="_blank" rel="noopener" title="Open full size"><img src="${u}" alt="${esc(c||"")}" loading="lazy"></a><figcaption>${esc(c||"")}</figcaption></figure>`)(x.slice(6).split("|")):x.startsWith("yt:")?(([id,c])=>`<figure class="yt"><button class="yt-play" data-yt="${id}" style="background-image:url(https://i.ytimg.com/vi/${id}/hqdefault.jpg)" aria-label="Play video: ${esc(c||"demo")}"><span class="yt-btn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg></span></button>${c?`<figcaption>${esc(c)}</figcaption>`:""}</figure>`)(x.slice(3).split("|")):x.startsWith("strip:")?(([u,c])=>`<figure class="strip-wrap"><div class="strip">${u.split(",").map((s,i)=>`<a href="${s}" target="_blank" rel="noopener" title="Open full size"><img src="${s}" alt="${esc(c||"")} ${i+1}" loading="lazy"></a>`).join("")}</div>${c?`<figcaption>${esc(c)}</figcaption>`:""}</figure>`)(x.slice(6).split("|")):x.startsWith("a:")?(([u,c])=>`<p><a class="btn" href="${u}" target="_blank" rel="noopener">${esc(c)}</a></p>`)(x.slice(2).split("|")):x.startsWith("img:")?(([u,c])=>`<figure class="fig"><a href="${u}" target="_blank" rel="noopener" title="Open full size"><img src="${u}" alt="${esc(c||"")}" loading="lazy"></a>${c?`<figcaption>${esc(c)}</figcaption>`:""}</figure>`)(x.slice(4).split("|")):x.startsWith("## ")?`<h5>${esc(x.slice(3))}</h5>`:x.startsWith("!")?`<p class="ph">${esc(x.slice(1))}</p>`:`<p>${esc(x)}</p>`;
  const moscow=m=>`<div class="mosc">${[["must","Must have",`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>`],["should","Should have",`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/></svg>`],["could","Could have",`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11v9H4v-9zM7 11l4-7c1.5 0 2.5 1 2.2 2.6L12.6 10H18a2 2 0 0 1 2 2.3l-1.2 6A2 2 0 0 1 16.8 20H7"/></svg>`],["wont","Won't have",`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 13V4H4v9zM7 13l4 7c1.5 0 2.5-1 2.2-2.6L12.6 14H18a2 2 0 0 0 2-2.3l-1.2-6A2 2 0 0 0 16.8 4H7"/></svg>`]].map(([k,l,i])=>`<div class="mq ${k}"><b><span>${i}</span>${l}</b><ul>${m[k].map(t=>`<li>${esc(t)}</li>`).join("")}</ul></div>`).join("")}</div>`;
  const road=r=>`<ol class="road">${r.map(([t,d],i)=>`<li><span class="n">${i+1}</span><div><b>${esc(t)}</b><p>${esc(d)}</p></div></li>`).join("")}</ol>`;
  const mark=k=>k[0]==="d"?`<span class="lv">${[1,2,3].map(i=>`<i class="${k!=="d0"&&i<=+k[1]?"on":""}"></i>`).join("")}</span>`:`<span class="ld ${k}"></span>`;
  const lights=L=>`<div class="lights"><p class="lintro">${esc(L.intro)}</p>${L.groups.map(([h,sub,rows])=>`<div class="lg"><b>${esc(h)}</b><small>${esc(sub)}</small>${rows.map(([k,t,d])=>`<div class="lr">${mark(k)}<div><strong>${esc(t)}</strong><span>${esc(d)}</span></div></div>`).join("")}</div>`).join("")}</div>`;
  const blocks=arr=>{let h="",ul=[];const flush=()=>{if(ul.length){h+=`<ul>${ul.map(i=>`<li>${esc(i)}</li>`).join("")}</ul>`;ul=[]}};arr.forEach(x=>{if(typeof x==="object"){flush();h+=x.moscow?moscow(x.moscow):x.lights?lights(x.lights):road(x.road);return}if(x.startsWith("- "))ul.push(x.slice(2));else{flush();h+=block(x)}});flush();return h};
  const links=[p.gh?`<a class="btn main" href="${p.gh}" target="_blank" rel="noopener">GitHub <svg class="ar" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11L11 5M6 5h5v5"/></svg></a>`:"",p.web?`<a class="btn main" href="${p.web}" target="_blank" rel="noopener">Website <svg class="ar" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11L11 5M6 5h5v5"/></svg></a>`:""].join("");
  const next=pair?`<div class="nexthint" aria-hidden="true"><svg viewBox="0 0 44 34"><path d="M40 6 C22 4 10 12 8 28"/><path d="M2 21 L8 29 L15 22"/></svg><span class="hand">the other perspective</span></div><button class="nextcard" data-go="${pair.id}"><b><em>Read the ${pair.g==="data"?"technical":"product"} side</em> <svg class="ar" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg></b><span>Same project: ${pair.g==="data"?"the pipeline, metric choices and implementation":"how I scoped, prioritized and shipped it"}.</span></button>`:"";
  const content=B?`${B.lead?`<p class="lead">${esc(B.lead)}</p>`:""}${B.kv?`<div class="kv">${B.kv.map(([k,v])=>`<div><span>${esc(k)}</span>${esc(v)}</div>`).join("")}</div>`:""}${B.secs.map(([h,arr])=>`<div class="callout">${h?`<h4>${esc(h)}</h4>`:""}${blocks(arr)}</div>`).join("")}`:`<p class="ph">${p.id==="photo"?"Add this project's description and links.":"This page has only properties in Notion so far. The write-up (problem, what you did, result) would go here."}</p>`;
  return `<span class="picon" data-g="${p.g}">${svg(p.ic,"")}</span>
  <h3 class="t" id="pt">${esc(p.t)}</h3>
  ${pair?`<div class="lensseg"><span class="hand">same project, two perspectives:</span><div class="segs">${[["data","Data perspective"],["product","Product perspective"]].map(([g,l])=>g===p.g?`<span class="seg on" aria-current="page">${l}</span>`:`<button class="seg" data-go="${pair.id}">${l}</button>`).join("")}</div></div>`:""}
  <p class="sub">${esc(p.sum)}</p>
  <div class="tags hl">${p.hi.map(tg).join("")}</div>
  <div class="meta">
    ${p.type.length?`<div><span>Type</span>${p.type.map(esc).join(" · ")}</div>`:""}
    ${p.lang.length?`<div><span>Tools</span>${p.lang.map(esc).join(" · ")}</div>`:""}
    ${p.gh||p.web?`<div><span>Links</span>${[p.gh?`<a href="${p.gh}">GitHub ↗</a>`:"",p.web?`<a href="${p.web}">Website ↗</a>`:""].filter(Boolean).join(" · ")}</div>`:""}
  </div>
  ${content}
  ${next}<div class="ctas">${links}<button class="btn" data-back><svg class="ar" viewBox="0 0 16 16" aria-hidden="true"><path d="M13 8H3M7 4L3 8l4 4"/></svg> All projects</button></div>`;
}
let homeY=0;history.scrollRestoration="manual";
function render(id){const p=P.find(x=>x.id===id);if(!p)return false;if(!document.body.classList.contains("open"))homeY=scrollY;$("#doc").innerHTML=pageHTML(p);$("#crumb").textContent=GROUPS.find(g=>g[0]===p.g)[1];document.body.classList.add("open");scrollTo({top:0,behavior:"instant"});document.title=p.t+" · Chia Chang";return true}
function unrender(){if(!document.body.classList.contains("open"))return;document.body.classList.remove("open");document.title="Chia Chang";requestAnimationFrame(()=>scrollTo({top:homeY,behavior:"instant"}))}
function route(){const m=location.hash.match(/^#\/(.+)/);if(!(m&&render(m[1])))unrender()}
function open(id){location.hash="#/"+id}
function close(){if(history.state&&history.state.fromHome)history.back();else{history.replaceState(null,"",location.pathname+location.search);unrender()}}
addEventListener("hashchange",route);
$("#groups").addEventListener("click",e=>{const c=e.target.closest(".card");if(c){history.replaceState({},"" );location.hash="#/"+c.dataset.id;history.replaceState({fromHome:true},"")}});
$("#doc").addEventListener("click",e=>{const y=e.target.closest(".yt-play");if(y){y.outerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${y.dataset.yt}?autoplay=1&rel=0" title="Demo video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;return}const b=e.target.closest("[data-go]");if(b){open(b.dataset.go);return}if(e.target.closest("[data-back]"))close()});
$("#back").addEventListener("click",close);
route();

/* typewriter name */
const h=$("#name"),name="Hi, I'm Chia.";
if(matchMedia("(prefers-reduced-motion: reduce)").matches){h.textContent=name}
else{let j=0;const t=setInterval(()=>{j++;h.innerHTML=esc(name.slice(0,j))+'<span class="caret"></span>';if(j>=name.length)clearInterval(t)},110)}
}
