/* Peeko photo booth: strips sit in a small arc; click one to bring it to the front,
   click the front one to open it big, then click again to flip it over (date + who, handwritten).
   Phone: plain one-at-a-time swipe, tap to open. */
(()=>{
const mq=matchMedia("(max-width:600px)");
const lay=b=>{
  const cards=[...b.querySelectorAll(".bt-card")],n=cards.length,cur=+(b.dataset.cur||0);
  if(mq.matches){cards.forEach(c=>{c.style.transform="";c.style.zIndex="";c.style.opacity="";c.style.pointerEvents="";c.classList.remove("front")});return}
  const w=cards.map(c=>c.querySelector("img").offsetWidth||140);
  cards.forEach((c,i)=>{
    let d=((i-cur)%n+n)%n;if(d>n/2)d-=n;
    /* tidy arc: at most 2 on each side (balanced), gentle shrink and tilt so faces stay readable;
       anything further away waits hidden behind the front strip */
    const SC=[1,.88,.77],a=Math.abs(d),far=a>2,s=SC[Math.min(a,2)],sign=Math.sign(d);
    let x=0;for(let k=1;k<=Math.min(a,2);k++){const j=(cur+sign*k+n)%n,p=(cur+sign*(k-1)+n)%n;x+=(w[p]*SC[k-1]+w[j]*SC[k])/2+26}
    c.style.transform=far?`translateX(-50%) scale(.7)`:`translateX(-50%) translateX(${sign*x}px) translateY(${a*12}px) rotateY(${-sign*a*12}deg) scale(${s})`;
    c.style.opacity=far?0:1;c.style.pointerEvents=far?"none":"";
    c.style.zIndex=far?0:10-a;c.classList.toggle("front",!a);c.setAttribute("aria-label",a?"Bring this strip to the front":"Open this strip");
  });
};
const init=b=>{if(b.dataset.ready)return;b.dataset.ready=1;b.dataset.cur=0;
  b.querySelectorAll("img").forEach(im=>{im.loading="eager";im.addEventListener("load",()=>lay(b))});lay(b)};
new MutationObserver(()=>document.querySelectorAll(".booth").forEach(init)).observe(document.body,{childList:true,subtree:true});
mq.addEventListener("change",()=>document.querySelectorAll(".booth").forEach(lay));
addEventListener("resize",()=>document.querySelectorAll(".booth").forEach(lay));

/* lightbox; no "tap to flip" text on purpose: the back is a small surprise (card just leans a little on hover) */
const G={
/* loose ballpoint doodles: lines overshoot, don't close, get gone over twice */
star:'<path d="M23 9.5c1.2 3.6 2.3 7.4 3.4 10.9 3.6.1 7.4-.3 10.8.2-2.9 2.3-6 4.3-8.8 6.8 1 3.4 2.4 7 3.1 10.4-3-2-5.8-4.4-8.9-6.3-3 2.1-6 4.3-9.2 6.1.9-3.6 2.4-7.1 3.2-10.6-2.8-2.4-6-4.4-8.6-7 3.6-.3 7.3-.1 10.9-.6 1.3-3.3 2.6-6.9 4.4-10.2.4.2.9 1.3 1 1.9"/><path d="M38.5 7.5l1.2 3.6M42.5 13l-3 .9M8 9.2l2.4 2.6"/>',
heart:'<path d="M24.5 40.5c-5.8-4.4-12.6-9-15.4-15.3-2.4-5.4.2-11.9 6.1-12.5 4.3-.4 7.6 2.6 9 6.3 1.3-4.4 5.2-7.8 9.8-7 5.8 1 7.3 7.4 4.6 12.4-3 5.4-8.6 10.3-13.2 15.6l-1.7-1.2"/><path d="M13.6 21.5l4.2-4.4M13.7 26.4l8.3-8.6M16.6 29.4l10.6-11M20.4 32.6l11.4-12M24.6 34.6l9.3-9.8"/>',
burst:'<path d="M24 22.5V8.6M24 22.5l9.6-9.8M24 22.5h13.6M24 22.5l9.4 9.6M24 22.5v13.2M24 22.5l-9.8 9.4M24 22.5H10.6M24 22.5l-9.4-9.8"/><path d="M24 5.2v.4M35.8 10.6l.3.3M40.6 22.6h.4M35.6 34.4l.3.3M24 39.2v.4M12 34.6l-.3.3M7.4 22.4H7M12.2 10.4l-.3-.3"/>',
sparkle:'<path d="M22.5 5.5c.8 6.4 2.6 11.4 8.4 13.6-5.6 1.8-7.6 6.8-8.6 13.4-1-6.4-3.4-11.6-9.2-13.4 5.8-1.6 8.4-6.6 9.2-13.2.2.6.3 1.4.3 2"/><path d="M36.5 26.5c.3 2.6 1.2 4.4 3.6 5.2-2.4.8-3.2 2.8-3.6 5.4-.4-2.6-1.4-4.6-3.8-5.4 2.4-.8 3.4-2.8 3.8-5.2"/>',
smile:'<path d="M27.5 7.8c-7.6-2.4-17 1.6-18.6 9.8-1.6 8.2 3.6 16.6 11.9 17.8 8.1 1.2 15.6-4.4 16-12.2.3-6.3-3.2-12-9.6-14.2l-2.6-.6"/><path d="M18.6 17.4v2.6M27.2 16.6v2.8"/><path d="M16.4 24.6c2.2 4.2 8.8 4.6 12.4.2"/><path d="M39.5 6.5l1.4 3.4M43.2 11.6l-3.2.6"/>',
tree:'<path d="M24.5 8.5c-2.6 3.8-5.3 7.6-8 11.3l4.5-.2c-3.3 4.3-6.7 8.5-9.7 12.8 7.9.3 16 .2 24-.4-3.3-4-6.8-8.2-9.6-12.3l4.6.2c-2-3.9-3.9-7.8-5.8-11.6"/><path d="M22.5 32.8l.2 5.3M26.2 32.6l-.2 5.5"/><path d="M24.4 2.6l.6 3.4M21.6 4.9l5.6-.3"/><circle cx="21.5" cy="18.5" r=".9"/><circle cx="27.8" cy="25.6" r=".9"/><circle cx="18.6" cy="28.4" r=".9"/>'};


const lb=document.createElement("div");lb.className="bt-lb";lb.setAttribute("role","dialog");lb.setAttribute("aria-modal","true");
lb.innerHTML=`<div class="bt-flip" tabindex="0" aria-label="Flip the strip"><div class="bt-in"><img class="bt-f" alt=""><div class="bt-b"><svg class="bt-g" viewBox="0 0 48 44" aria-hidden="true"></svg><p class="bt-d"></p><p class="bt-w"></p></div></div></div>`;
document.body.append(lb);
const f=lb.querySelector(".bt-f"),inn=lb.querySelector(".bt-in");
const size=()=>{const r=f.naturalWidth/f.naturalHeight||.4;let h=Math.min(innerHeight*.74,640);if(h*r>innerWidth*.86)h=innerWidth*.86/r;inn.style.height=h+"px";inn.style.width=h*r+"px";fit()};
/* back text never pokes out: shrink a line only if it is wider than the card */
const fit=()=>{const bk=lb.querySelector(".bt-b"),cs=getComputedStyle(bk),max=bk.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);bk.querySelectorAll("p").forEach(p=>{p.style.fontSize="";let s=parseFloat(getComputedStyle(p).fontSize);while(p.scrollWidth>max&&s>12){s-=.5;p.style.fontSize=s+"px"}})};
const openLb=c=>{const im=c.querySelector("img");f.src=im.src;f.alt=im.alt;lb.querySelector(".bt-d").textContent=c.dataset.d;lb.querySelector(".bt-w").textContent=c.dataset.w.split(";").join("\n");
  lb.querySelector(".bt-g").innerHTML=G[c.dataset.g]||"";lb.classList.remove("flipped");
  f.complete?size():f.onload=size;lb.classList.add("on");lb.querySelector(".bt-flip").focus({preventScroll:true})};
const closeLb=()=>lb.classList.remove("on");
const flip=()=>lb.classList.toggle("flipped");
lb.addEventListener("click",e=>{if(e.target.closest(".bt-flip"))flip();else closeLb()});
addEventListener("keydown",e=>{if(!lb.classList.contains("on"))return;if(e.key==="Escape")closeLb();if((e.key==="Enter"||e.key===" ")&&document.activeElement.closest(".bt-flip")){e.preventDefault();flip()}});
addEventListener("resize",()=>lb.classList.contains("on")&&size());

document.addEventListener("click",e=>{
  const b=e.target.closest(".booth");if(!b)return;
  const n=b.querySelectorAll(".bt-card").length;
  if(e.target.closest(".bt-prev")){b.dataset.cur=(+b.dataset.cur-1+n)%n;lay(b);return}
  if(e.target.closest(".bt-next")){b.dataset.cur=(+b.dataset.cur+1)%n;lay(b);return}
  const c=e.target.closest(".bt-card");if(!c)return;
  if(mq.matches||c.classList.contains("front"))openLb(c);else{b.dataset.cur=c.dataset.i;lay(b)}
});
})();
