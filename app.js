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
  const SK={
    daily:`<rect x="4" y="4" width="39" height="25" rx="2"/><rect x="47" y="4" width="39" height="25" rx="2"/><rect x="4" y="33" width="39" height="25" rx="2"/><rect x="47" y="33" width="39" height="25" rx="2"/><path d="M8 24 L16 18 L24 21 L32 11 L39 14"/><path d="M52 25 V18 M58 25 V13 M64 25 V16 M70 25 V9 M76 25 V14 M82 25 V11"/><path d="M9 53 C14 40 22 38 28 46 C32 52 36 48 39 44"/><rect x="51" y="38" width="12" height="7" rx="1" class="hl"/><path d="M51 51 H82 M67 41 H82"/>`,
    vax:`<rect x="6" y="8" width="22" height="14" rx="2"/><rect x="34" y="8" width="22" height="14" rx="2"/><path d="M62 22 L80 6 M76 4 L84 12 M66 18 L70 22 M70 14 L74 18"/><rect x="6" y="34" width="78" height="9" rx="4.5"/><rect x="6" y="34" width="52" height="9" rx="4.5" class="hl"/><path d="M6 54 H60"/>`,
    weekly:`<rect x="6" y="6" width="78" height="52" rx="3"/><path d="M6 18 H84 M6 31 H84 M6 44 H84 M17 6 V58 M28 6 V58 M39 6 V58 M50 6 V58 M61 6 V58 M72 6 V58"/><rect x="62" y="19" width="10" height="11" class="hl"/><rect x="62" y="32" width="10" height="11" class="hl"/><rect x="62" y="45" width="10" height="12" class="hl"/>`,
    biweekly:`<rect x="6" y="6" width="78" height="52" rx="3"/><path d="M6 18 H84 M6 31 H84 M6 44 H84 M17 6 V58 M28 6 V58 M39 6 V58 M50 6 V58 M61 6 V58 M72 6 V58"/><rect x="62" y="19" width="10" height="11" class="hl"/><rect x="62" y="45" width="10" height="12" class="hl"/>`,
    resp:`<path d="M8 50 C20 46 28 20 40 24 C52 28 60 44 84 40"/><path d="M8 54 C24 52 34 36 46 38 C58 40 66 52 84 50" stroke-dasharray="3 3"/><path d="M8 44 C18 42 26 34 36 36 C50 38 62 30 84 28" stroke-dasharray="1 4"/><path d="M6 58 H86"/><text x="46" y="14">covid · flu · rsv</text>`
  };
  const tl=t=>`<div class="tl"><div class="tl-row">${t.steps.map(([k,ttl,when,note])=>`<div class="tl-s"><svg viewBox="0 0 90 62" aria-hidden="true">${SK[k]}</svg><b>${esc(ttl)}</b>${when?`<span class="tl-when">${esc(when)}</span>`:""}<p>${esc(note)}</p></div>`).join("")}</div>${t.added?`<div class="tl-add"><span class="hand">${esc(t.added[0])}</span>${t.added[1].map(x=>`<span class="tl-tag">${esc(x)}</span>`).join("")}</div>`:""}<div class="tl-feed"><span class="hand">${esc(t.feed[0])}</span><i></i><span>${esc(t.feed[1])}</span></div>${t.cap?`<p class="tl-cap">${esc(t.cap)}</p>`:""}</div>`;
  const flow=f=>`<div class="flow">${f.cols.map(([h,items],i)=>`${i?`<svg class="flow-ar" viewBox="0 0 40 20" aria-hidden="true"><path d="M3 10 H34 M27 4 L35 10 L27 16"/></svg>`:""}<div class="flow-c${i===1?" mid":""}"><h5>${esc(h)}</h5>${items.map(x=>`<div>${esc(x)}</div>`).join("")}</div>`).join("")}</div>${f.note?`<p class="flow-note hand">${esc(f.note)}</p>`:""}`;
  const pcon=s=>`<svg class="pcon" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"><path d="${s<0?"M100 1.2 L80 1.6 L58 0.8 Q50 0.8 50 6 L50.6 16 L50 27":"M0 1.2 L22 0.7 L42 1.5 Q50 1.4 50 6 L49.5 17 L50 27"}"/></svg><svg class="parr" viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1 L6 7 L11 1"/></svg>`;
  const ptree=t=>`<div class="ptree">
    <div class="pq">${esc(t.q1)}</div>
    <div class="pbr">
      <div class="pcol l">${pcon(-1)}<span class="pyn hand">yes</span><div class="pres"><b>${esc(t.yes[0])}</b><span>${esc(t.yes[1])}</span></div></div>
      <div class="pcol r">${pcon(1)}<span class="pyn hand">no</span><div class="pq sm">${esc(t.q2)}</div>
        <div class="pbr">
          <div class="pcol l">${pcon(-1)}<span class="pyn hand">yes</span><div class="pres"><b>${esc(t.yes2[0])}</b><span>${esc(t.yes2[1])}</span></div></div>
          <div class="pcol r">${pcon(1)}<span class="pyn hand">no</span><div class="pres"><b>${esc(t.no2[0])}</b><span>${esc(t.no2[1])}</span></div></div>
        </div></div>
    </div></div>`;
  const pex=e=>`<div class="pex"><div class="pex-h"><span class="hand">${esc(e.title)}</span></div><table><tbody>${e.rows.map(([s,p,n,c])=>`<tr class="${c||""}"><td>${esc(s)}</td><td>${esc(p)}</td><td>${esc(n)}</td></tr>`).join("")}</tbody></table><div class="pex-r">→ <b>${esc(e.result)}</b></div></div>`;
  const asks=a=>`<div class="asks">${a.map(([t,q,n])=>`<div class="ask"><span class="ask-t">${esc(t)}</span><p class="ask-q"><span class="hand">asked:</span> ${esc(q)}</p><p class="ask-n"><span class="hand">actually needed:</span> ${esc(n)}</p></div>`).join("")}</div>`;
  const bars=b=>{const max=Math.max(...b.items.map(i=>i[1]),b.ref?b.ref[0]:0)*1.1;return `<div class="bars"><p class="bars-t hand">${esc(b.title)}</p>${b.items.map(([l,v,h])=>`<div class="bar${h?" hl":""}"><span class="bar-l">${esc(l)}</span><span class="bar-track"><i style="width:${v/max*100}%"></i>${b.ref?`<em style="left:${b.ref[0]/max*100}%"></em>`:""}</span><span class="bar-v">${esc(b.fmt?b.fmt.replace("#",v):String(v))}</span></div>`).join("")}${b.ref?`<p class="bars-ref"><em></em>${esc(b.ref[1])}</p>`:""}</div>`};
  const cpath=c=>`<div class="cpath"><div class="cp-before"><p class="hand">${esc(c.before[0])}</p><div class="cp-themes">${c.before[1].map(([t,k])=>`<span>${[...(k||"")].map(d=>`<i class="cd-${d}"></i>`).join("")}${esc(t)}</span>`).join("")}</div>${c.before[2]?`<p class="cp-note">${esc(c.before[2])}</p>`:""}</div><svg class="cp-ar" viewBox="0 0 40 20" aria-hidden="true"><path d="M3 10 H34 M27 4 L35 10 L27 16"/></svg><div class="cp-after"><p class="hand">${esc(c.after[0])}</p><ol>${c.after[1].map(([t,d,k],i)=>`<li style="--i:${i}">${k?`<i class="cd-${k}"></i>`:""}<b>${esc(t)}</b><span>${esc(d)}</span></li>`).join("")}</ol></div></div>`;
  const pts=p=>`<div class="pts">${p.badges?`<div class="pts-b">${p.badges.map(([n,col,cnt,d,f,bs])=>`<div class="pb-row" style="--c:${col}"><div class="pb-t"><b>${esc(n)}</b><span>${esc(cnt)}</span><em>${esc(d)}</em></div><div class="pb-i">${bs.map(([bn,rule],i)=>`<span class="pb-b" title="${esc(bn)}: ${esc(rule)}"><img src="images/scratch/b/${f}${i}.png" alt="" loading="lazy"><small>${esc(bn)}</small></span>`).join("")}</div></div>`).join("")}</div>`:""}<div class="pts-flow"><div><p class="hand">${esc(p.earn[0])}</p><ul>${p.earn[1].map(([a,b])=>`<li><span>${esc(a)}</span><b>${esc(b)}</b></li>`).join("")}</ul></div><svg class="cp-ar" viewBox="0 0 40 20" aria-hidden="true"><path d="M3 10 H34 M27 4 L35 10 L27 16"/></svg><div><p class="hand">${esc(p.spend[0])}</p><ul>${p.spend[1].map(([a,b])=>`<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join("")}</ul></div></div></div>`;
  const shots=s=>`<div class="shots">${s.map(([u,k,t,d,col],i)=>`<figure style="--c:${col}"><figcaption><span class="sh-n">${i+1}</span><b>${esc(t)}</b><span class="sh-d">${esc(d)}</span></figcaption><a href="${u}" target="_blank" rel="noopener" title="Open full size"><img src="${u}" alt="${esc(t)}: ${esc(d)}" loading="lazy"></a></figure>`).join("")}</div>`;
  const cal=k=>{const D=s=>new Date(s+"T00:00:00Z"),day=864e5,s0=D(k.start),e0=D(k.end),n=Math.round((e0-s0)/day)+1,W=Math.ceil(n/7),m=new Map(k.eps.map(e=>[e[0],e])),M=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];let cells="",mon="";for(let w=0;w<W;w++){const f=new Date(+s0+w*7*day);if(f.getUTCDate()<=7||w===0)mon+=`<span style="grid-column:${w+1}">${M[f.getUTCMonth()]}${f.getUTCMonth()===0?" ’"+String(f.getUTCFullYear()).slice(2):""}</span>`;for(let d=0;d<7;d++){const t=new Date(+s0+(w*7+d)*day),iso=t.toISOString().slice(0,10),e=m.get(iso);cells+=e?`<i class="on${e[2]?" iv":""}" style="grid-column:${w+1};grid-row:${d+1}" title="EP${e[1]} · ${iso}${e[2]?" · interview":""}"></i>`:`<i style="grid-column:${w+1};grid-row:${d+1}"></i>`}}return `<div class="cal"><p class="hand cal-t">${esc(k.title)}</p><div class="cal-scroll"><div class="cal-m" style="--w:${W}">${mon}</div><div class="cal-g" style="--w:${W}">${cells}</div></div><p class="cal-l"><i class="on"></i>${esc(k.legend[0])}<i class="on iv"></i>${esc(k.legend[1])}<span>${esc(k.note)}</span></p></div>`};
  const blocks=arr=>{let h="",ul=[];const flush=()=>{if(ul.length){h+=`<ul>${ul.map(i=>`<li>${esc(i)}</li>`).join("")}</ul>`;ul=[]}};arr.forEach(x=>{if(typeof x==="object"){flush();h+=x.moscow?moscow(x.moscow):x.lights?lights(x.lights):x.tl?tl(x.tl):x.flow?flow(x.flow):x.ptree?ptree(x.ptree):x.pex?pex(x.pex):x.asks?asks(x.asks):x.bars?bars(x.bars):x.cpath?cpath(x.cpath):x.pts?pts(x.pts):x.shots?shots(x.shots):x.cal?cal(x.cal):road(x.road);return}if(x.startsWith("- "))ul.push(x.slice(2));else{flush();h+=block(x)}});flush();return h};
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
