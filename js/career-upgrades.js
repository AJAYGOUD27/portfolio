/* Progressive enhancement for the existing Isotope filter; original JS preserved. */
(function(){
  const input=document.querySelector('#project-search'), grid=document.querySelector('.portfolio-container'), count=document.querySelector('#project-count');
  if(!input||!grid)return;
  const cards=Array.from(grid.querySelectorAll('.portfolio-item'));
  const tabs=Array.from(document.querySelectorAll('#portfolio-filter li'));
  let category='*';
  function apply(){
    const q=input.value.toLowerCase().trim();
    function matches(el){return (category==='*'||el.matches(category))&&(!q||el.textContent.toLowerCase().includes(q));}
    const useIso=window.jQuery&&jQuery.fn.isotope;
    if(useIso){jQuery(grid).isotope({filter:function(){return matches(this);}});}
    else{cards.forEach(el=>el.hidden=!matches(el));}
    count.textContent=cards.filter(matches).length+' of '+cards.length+' projects';
    tabs.forEach(tab=>tab.setAttribute('aria-pressed',String(tab.dataset.filter===category)));
  }
  tabs.forEach(tab=>{tab.tabIndex=0;tab.setAttribute('role','button');
    tab.addEventListener('click',()=>{category=tab.dataset.filter||'*';tabs.forEach(x=>x.classList.toggle('filter-active',x===tab));setTimeout(apply,0);});
    tab.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tab.click();}});
  });
  input.addEventListener('input',apply);
  if(!window.jQuery){document.querySelectorAll('.wow').forEach(el=>el.style.visibility='visible');const heading=document.querySelector('.hero-text h2');if(heading&&!heading.textContent)heading.textContent='UI/UX Designer';}
  apply();
  window.addEventListener('load',()=>{if(window.jQuery&&jQuery.fn.isotope){jQuery(grid).isotope('layout');}});
})();
;(() => {
  // Each whole project card opens the canonical link, not an inert hover overlay.
  document.querySelectorAll('.portfolio-wrap').forEach(card=>{
    const link=card.querySelector('a.view-btn');
    if(!link)return;
    card.addEventListener('click',e=>{
      if(e.target.closest('a,button,input')||window.getSelection().toString())return;
      link.click();
    });
  });
  const query=document.querySelector('#archive-query'), output=document.querySelector('#archive-count');
  if(query&&output){
    const entries=[...document.querySelectorAll('[data-archive-entry]')];
    const groups=[...document.querySelectorAll('.archive-category')];
    function filter(){const text=query.value.trim().toLowerCase();let shown=0;entries.forEach(e=>{e.hidden=!e.textContent.toLowerCase().includes(text);if(!e.hidden)shown++;});groups.forEach(g=>g.hidden=!g.querySelector('li:not([hidden])'));output.textContent=shown+' of '+entries.length+' collection entries';}
    query.addEventListener('input',filter);filter();
  }
})();