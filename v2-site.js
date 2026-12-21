const button=document.querySelector('.menu'), nav=document.querySelector('#nav');
if(button&&nav){document.body.classList.add('js-menu');const set=v=>{button.setAttribute('aria-expanded',String(v));nav.classList.toggle('open',v)};button.addEventListener('click',()=>set(button.getAttribute('aria-expanded')!=='true'));nav.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){set(false);button.focus()}})}
const filters=document.querySelectorAll('[data-filter]'),cards=document.querySelectorAll('.filter-grid .product');
filters.forEach(b=>b.addEventListener('click',()=>{filters.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));cards.forEach((card,i)=>card.hidden=!(b.dataset.filter==='all'||(b.dataset.filter==='free'&&i===0)||(b.dataset.filter==='paid'&&i===1)))}));

// Keep previously shared homepage section URLs working.
if (location.pathname==='/'||location.pathname.endsWith('/index.html')) { const targets={ '#diagnosis':'/consulting', '#process':'/consulting#process', '#products':'/products', '#work':'/work', '#about':'/about', '#faq':'/consulting#faq' }; const target=Object.hasOwn(targets,location.hash)?targets[location.hash]:null; if(target){const url=new URL(target,location.origin);url.search=location.search;location.replace(url.href);} }

// Fallback for static hosts that serve a legacy filename directly.
const legacyPaths={'/index.html':'/','/about.html':'/about','/consulting.html':'/consulting','/products.html':'/products','/work.html':'/work','/resources.html':'/resources','/contact.html':'/contact','/business-info.html':'/business-info','/terms.html':'/terms','/refund-policy.html':'/refund-policy'};
if(Object.hasOwn(legacyPaths,location.pathname)){const cleanUrl=new URL(legacyPaths[location.pathname],location.origin);cleanUrl.search=location.search;cleanUrl.hash=location.hash;history.replaceState(history.state,'',cleanUrl.href);}

// Legacy resources URLs lead to the consolidated catalogue when host redirects are unavailable.
if(location.pathname==='/resources'||location.pathname==='/resources.html'){location.replace('/products'+location.search);}
