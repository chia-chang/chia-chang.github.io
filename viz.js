/* ============================================================
   CARD SKETCHES: one small drawing at the top of each homepage card.
   Data cards: before → after doodles. Product cards: product sketch or real image.
   Colours come from CSS (--vz-*, --cap) so dark mode works.
   ============================================================ */
(function(){
const INK="var(--vz-ink)",MU="var(--vz-mu)",GR="var(--vz-g)",BG="var(--card)",AC="var(--cap)",HL="var(--vz-hl)";
const R=(x,y,w,h,o={})=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r??5}" fill="${o.f||"none"}" stroke="${o.st||INK}" stroke-width="${o.sw||1.6}"${o.tr?` transform="${o.tr}"`:""}/>`;
const L=(d,o={})=>`<path d="${d}" fill="${o.f||"none"}" stroke="${o.st||INK}" stroke-width="${o.sw||1.6}" stroke-linecap="round" stroke-linejoin="round"${o.d?` stroke-dasharray="${o.d}"`:""}/>`;
const T=(x,y,t,o={})=>`<text x="${x}" y="${y}" font-family="Nanum Pen Script,cursive" font-size="${o.s||19}" fill="${o.f||INK}" text-anchor="${o.a||"start"}">${t}</text>`;
const C=(x,y,r,o={})=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${o.f||BG}" stroke="${o.st||INK}" stroke-width="${o.sw||1.6}"/>`;
const AR=(x1,y1,x2,y2,bend=12)=>{const mx=(x1+x2)/2,my=(y1+y2)/2-bend,a=Math.atan2(y2-my,x2-mx),h=9;
  return L(`M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`)+L(`M${x2-h*Math.cos(a-.5)} ${y2-h*Math.sin(a-.5)} L${x2} ${y2} L${x2-h*Math.cos(a+.5)} ${y2-h*Math.sin(a+.5)}`)};
const HLR=(x,y,w,h=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${HL}" transform="skewX(-8)"/>`;
const lines=(x,y,n,w,gap=9)=>Array.from({length:n},(_,i)=>L(`M${x} ${y+i*gap} h${w*(0.55+((i*37)%45)/100)}`,{st:MU,sw:1.4})).join("");
const tag=(x,y,s,o={})=>`<g transform="translate(${x} ${y}) rotate(${o.rot||0}) scale(${s})">${L("M0 18 L16 0 H70 V36 H16 Z",{f:BG,st:o.st||INK})}${C(15,18,3.5,{st:o.st||INK,sw:1.5})}${o.inner||""}</g>`;
const before=(x,t)=>T(x,140,t,{a:"middle",f:GR}),after=(x,t)=>T(x,140,t,{a:"middle"});

const SVG={
covid:`${R(40,40,86,64,{st:MU,tr:"rotate(-6 83 72)"})}${R(52,30,86,64,{st:MU,f:BG,tr:"rotate(4 95 62)"})}${lines(64,44,5,64)}
  ${R(70,48,86,64,{st:MU,f:BG,tr:"rotate(-2 113 80)"})}${lines(80,62,5,62)}${C(150,38,15)}${L("M150 29 v9 l7 5")}
  ${AR(190,76,300,76)}
  ${R(330,26,150,96,{f:BG})}${HLR(344,36,60,12)}${L("M346 106 L376 80 L404 90 L432 58 L466 66",{sw:2.4,st:AC})}${C(478,28,13)}${L("M478 20 v8")}
  ${before(100,"3–4 hrs by hand")}${after(405,"15 min, automated")}`,
nta:`${Array.from({length:7},(_,i)=>L(`M50 ${30+i*14} h${[96,70,88,60,92,78,84][i]}`,{st:MU,sw:5})).join("")}
  ${AR(190,76,300,76)}
  ${HLR(330,34,150,22)}${[0,1,2,3].map(i=>L(`M336 ${45+i*24} h${[130,92,60,34][i]}`,{st:i?GR:AC,sw:8})).join("")}
  ${before(100,"weekly list nobody read")}${after(405,"ranked by € at risk")}`,
superhost:`${L("M60 122 H470",{st:MU})}${L("M60 122 V24",{st:MU})}
  <path d="M60 92 C130 88 190 80 260 72 L260 104 C190 104 130 106 60 106 Z" fill="${HL}"/>
  ${L("M60 92 C130 88 190 80 260 72 S380 50 470 34",{sw:2.6,st:AC})}${L("M60 106 C150 104 220 104 260 104 S400 96 470 88",{st:GR,sw:2.6})}
  ${L("M260 20 V124",{d:"5 5"})}<text x="260" y="16" font-size="18" text-anchor="middle" fill="${INK}">★</text>
  ${C(470,34,4,{f:AC,st:AC})}${C(470,88,4,{f:GR,st:GR})}
  ${T(462,28,"Superhosts",{a:"end",s:18})}${T(462,80,"others",{a:"end",s:18,f:GR})}${T(272,18,"got the badge",{s:17})}
  ${T(70,140,"already ahead before the badge",{s:18})}${L("M140 126 Q150 112 160 100",{st:MU})}`,
price:`${tag(40,14,.85,{rot:-12,st:MU})}${tag(56,38,.85,{rot:6,st:MU})}${tag(36,62,.85,{rot:-4,st:MU})}${tag(60,84,.85,{rot:10,st:MU})}
  ${L("M175 30 L245 30 L222 72 V110 L198 98 V72 Z",{f:BG})}${L("M188 44 h44 M196 58 h28",{st:MU})}
  ${AR(258,76,320,76,6)}
  ${tag(345,40,1.6,{inner:`<rect x="24" y="9" width="40" height="18" fill="${HL}" transform="skewX(-8)"/>${L("M30 19 l6 6 l12 -13",{sw:2,st:AC})}`})}
  ${T(80,142,"4 offer prices",{a:"middle",s:18,f:GR})}${T(222,140,"priority rules",{a:"middle",s:18,f:GR})}${after(415,"1 price per SKU")}`,
covidp:`${["Outbreaks","Resources","Policy"].map((t,i)=>`${R(40+i*150,22,135,96,{f:BG})}${T(52+i*150,42,t,{s:18})}${L(`M${52+i*150} 50 h110`,{st:MU})}
  ${i==0?L("M52 106 l20 -14 l20 6 l20 -26 l20 10 l20 -8",{st:AC,sw:2.2}):i==1?[0,1,2].map(k=>L(`M${202+k*30} 108 v-${[30,44,22][k]}`,{st:HL,sw:14})).join(""):L("M352 68 h100 M352 82 h70 M352 96 h90",{st:MU})}`).join("")}
  ${T(260,142,"3 tiers, built around what each org decides",{a:"middle",s:18})}`,
pod:`${R(120,12,280,96,{f:BG,r:14})}
  <svg x="134" y="24" width="72" height="72" viewBox="130 35 350 350"><image href="images/pod/ig-ep40.jpg" width="1400" height="420"/><rect x="228" y="106" width="154" height="48" fill="#fff"/></svg>${R(134,24,72,72,{r:6,st:MU,sw:1})}
  ${T(222,46,"資安解壓縮",{s:20})}${T(222,66,"瀏覽器擴充套件",{s:15,f:GR})}
  ${L("M222 80 h150",{st:MU,sw:3})}${L("M222 80 h70",{st:AC,sw:3})}${L("M386 74 l9 6 l-9 6 Z",{f:INK})}
  ${T(260,136,"Top 1.5% globally · 54 episodes",{a:"middle"})}`,
scratch:`${Array.from({length:14},(_,i)=>{const x=36+(i%5)*30+((i*13)%9),y=34+Math.floor(i/5)*30+((i*7)%8);return R(x,y,22,20,{st:MU,r:3,f:BG,tr:`rotate(${(i*23)%30-15} ${x+11} ${y+10})`})}).join("")}
  ${AR(205,76,290,76)}
  ${[0,1,2,3,4].map(i=>L(`M${312+i*34} ${118-i*18} h28 v-18`,{sw:2})).join("")}
  ${[0,1,2,3,4].map(i=>C(326+i*34,96-i*18,8,{f:i<2?HL:BG,sw:1.4})).join("")}
  ${before(110,"14 loose lessons")}${after(400,"5 concept steps + badges")}`
};
const IMG={peeko:"images/peeko/cover.jpg",mrt:"images/mrt/cover.jpg"};

/* SVG attributes can't hold var(); move colours into inline style */
const fix=svg=>svg.querySelectorAll("[fill],[stroke]").forEach(el=>{["fill","stroke"].forEach(a=>{const v=el.getAttribute(a);if(v&&v.includes("var(")){el.style[a]=v;el.removeAttribute(a)}})});

document.querySelectorAll(".card").forEach(c=>{const id=c.dataset.id;if(c.querySelector(".cviz"))return;
  if(IMG[id])c.insertAdjacentHTML("afterbegin",`<div class="cviz" aria-hidden="true"><img src="${IMG[id]}" alt="" loading="lazy"></div>`);
  else if(SVG[id]){c.insertAdjacentHTML("afterbegin",`<div class="cviz" aria-hidden="true"><svg viewBox="0 0 520 150">${SVG[id]}</svg></div>`);fix(c.querySelector(".cviz svg"))}});
})();
