document.querySelectorAll(".filter-buttons").forEach(group=>{
 const cards=group.parentElement.querySelectorAll(".product");
 group.addEventListener("click",e=>{
  const b=e.target.closest("button[data-filter]");if(!b)return;
  group.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));
  cards.forEach(card=>card.hidden=b.dataset.filter!=="all"&&card.dataset.colour!==b.dataset.filter);
 });
});
