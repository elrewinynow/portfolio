const button=document.querySelector('.menu'), nav=document.querySelector('#nav');
if(button&&nav){document.body.classList.add('js-menu');const set=v=>{button.setAttribute('aria-expanded',String(v));nav.classList.toggle('open',v)};button.addEventListener('click',()=>set(button.getAttribute('aria-expanded')!=='true'));nav.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){set(false);button.focus()}})}
const filters=document.querySelectorAll('[data-filter]'),cards=document.querySelectorAll('.filter-grid .product');
filters.forEach(b=>b.addEventListener('click',()=>{filters.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));cards.forEach((card,i)=>card.hidden=!(b.dataset.filter==='all'||(b.dataset.filter==='free'&&i===0)||(b.dataset.filter==='paid'&&i===1)))}));

// Keep previously shared homepage section URLs working.
if (location.pathname==='/'||location.pathname.endsWith('/index.html')) { const target={ '#diagnosis':'consulting.html', '#process':'consulting.html#process', '#products':'products.html', '#work':'work.html', '#about':'about.html', '#faq':'consulting.html#faq' }[location.hash]; if (typeof target==='string') location.replace(target); }
