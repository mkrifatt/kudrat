'use strict';
const filters=[...document.querySelectorAll('[data-filter]')];
const cards=[...document.querySelectorAll('[data-category]')];
const status=document.getElementById('filter-status');
for(const button of filters)button.addEventListener('click',()=>{
  const category=button.dataset.filter;
  let shown=0;
  for(const card of cards){
    const match=category==='all'||card.dataset.category.split(' ').includes(category);
    card.hidden=!match;if(match)shown++;
  }
  for(const b of filters)b.setAttribute('aria-pressed',String(b===button));
  status.textContent=shown+' '+(shown===1?'project':'projects');
});
const motion=document.getElementById('motion');
const prefers=window.matchMedia('(prefers-reduced-motion: reduce)');
let paused=false;
try{paused=localStorage.getItem('portfolio-motion')==='paused'}catch{}
function renderMotion(){
  const stopped=paused||prefers.matches;
  document.documentElement.classList.toggle('reduce-motion',stopped);
  motion.setAttribute('aria-pressed',String(stopped));
  motion.textContent=prefers.matches?'Motion off (system)':(paused?'Resume motion':'Pause motion');
  motion.disabled=prefers.matches;
}
motion.hidden=false;renderMotion();
motion.addEventListener('click',()=>{
  paused=!paused;
  try{localStorage.setItem('portfolio-motion',paused?'paused':'running')}catch{}
  renderMotion();
});
prefers.addEventListener?.('change',renderMotion);
document.getElementById('year').textContent=String(new Date().getFullYear());
