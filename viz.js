/* Homepage card covers: one image at the top of each card. */
(function(){
const IMG={covid:"images/covid/cover.jpg",nta:"images/nta/cover.jpg",mrt:"images/mrt/cover.jpg",superhost:"images/superhost/cover.jpg",price:"images/price/cover.jpg",covidp:"images/covid/cover-product.jpg",peeko:"images/peeko/cover.jpg",pod:"images/pod/cover.jpg",scratch:"images/scratch/cover.jpg"};

document.querySelectorAll(".card").forEach(c=>{const id=c.dataset.id;if(c.querySelector(".cviz"))return;
  if(IMG[id])c.insertAdjacentHTML("afterbegin",`<div class="cviz" aria-hidden="true"><img src="${IMG[id]}" alt="" loading="lazy"></div>`)});
})();
