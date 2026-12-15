/* Shared showcase behaviour: chapter rail, Carolina OS (command palette), reveals. */
{
document.documentElement.classList.add('js');
const root=document.body.dataset.root||'',ch=+(document.body.dataset.ch||0);
const chapters=[
  ['Prologue','index.html'],['Profile','about.html'],['Method','method.html'],
  ['Work','work/index.html'],['Lab','lab.html'],['Next','contact.html']
];

/* ---- rail: one segment per chapter, current one fills with scroll ---- */
const rail=document.getElementById('rail');
if(rail){
  rail.innerHTML=chapters.map((c,i)=>`<a href="${root+c[1]}" class="${i===ch?'cur':''}" ${i===ch?'aria-current="page"':''}><i><b style="--p:${i<ch?100:0}%"></b></i><span>${i}. ${c[0]}</span></a>`).join('');
  rail.setAttribute('aria-label','Chapters');
  const bar=rail.querySelector('.cur b');
  let ticking=false;
  const upd=()=>{const h=document.documentElement,max=h.scrollHeight-h.clientHeight;bar.style.setProperty('--p',(max>0?Math.min(100,h.scrollTop/max*100):100)+'%');ticking=false};
  addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(upd)}},{passive:true});
  upd();
}

/* ---- reveals ---- */
const revealIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');revealIO.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('[data-reveal]').forEach(el=>revealIO.observe(el));

/* ---- Carolina OS ---- */
const items=[
  ['Prologue','Ambiguity in, products out','index.html','Chapter 0'],
  ['Profile','Engineer, UX lead, product manager','about.html','Chapter 1'],
  ['Skills','Product, UX/UI, design systems, software, data UX','about.html#skills','Profile'],
  ['Beyond the job','Learning loops and side initiatives','about.html#beyond','Profile'],
  ['Method','I build product brains','method.html','Chapter 2'],
  ['Product brain layers','User, decision and system layers','method.html#brain','Method'],
  ['Principles','How I approach product work','method.html#principles','Method'],
  ['Work','Anonymised cases with working prototypes','work/index.html','Chapter 3'],
  ['Alarm center','Case: where should a transit supervisor look first?','work/alarm-center.html','Case'],
  ['Try the alarm center prototype','Sort lines, open alerts, review or dismiss','work/alarm-center.html#prototype','Prototype'],
  ['Mobility platform','Case: five data products, one way of deciding','work/mobility-platform.html','Case'],
  ['Ecosystem map','Explore five products around one shared layer','work/mobility-platform.html#ecosystem','Prototype'],
  ['Q4 2026 in numbers','€2M in product and €1M in projects','work/mobility-platform.html#q4','Impact'],
  ['Prototype shelf','Real screens from eight anonymised projects','work/prototypes.html','More work'],
  ['Bus electrification planner','Battery, season and load against a service day','work/prototypes.html#ev-live','Prototype'],
  ['Lab','Things I build to think','lab.html','Chapter 4'],
  ['Scope slicer','What fits in this release?','lab.html#slicer','Prototype'],
  ['Guided demo','A six-step tour of a product workspace','lab.html#demo','Prototype'],
  ['Next','What I’m looking for and how to reach me','contact.html','Chapter 5'],
  ['Email Carolina','cavacaaz@gmail.com','mailto:cavacaaz@gmail.com','Contact'],
  ['LinkedIn','/in/carolinavasconceloscastro','https://www.linkedin.com/in/carolinavasconceloscastro/','Contact']
];
document.body.insertAdjacentHTML('beforeend',`<div class="pal" id="pal" role="dialog" aria-modal="true" aria-label="Search Carolina OS"><div class="pal-box"><div class="pal-in"><i aria-hidden="true"></i><input id="palIn" type="text" placeholder="Search Carolina OS: work, skills, prototypes…" autocomplete="off" aria-controls="palList"><kbd>Esc</kbd></div><ul id="palList" role="listbox"></ul><div class="pal-foot">Use ↑ ↓ to move and Enter to open.</div></div></div>`);
const pal=document.getElementById('pal'),inp=document.getElementById('palIn'),list=document.getElementById('palList');
let sel=0,shown=[],last=null;
const href=h=>/^(https?:|mailto:)/.test(h)?h:root+h;
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function render(){
  const q=inp.value.trim().toLowerCase();
  shown=items.filter(it=>!q||(it[0]+' '+it[1]+' '+it[3]).toLowerCase().includes(q));
  sel=Math.min(sel,Math.max(0,shown.length-1));
  list.innerHTML=shown.length?shown.map((it,i)=>`<li><a href="${href(it[2])}" role="option" aria-selected="${i===sel}"><b>${it[0]}</b><small>${it[1]}</small><em>${it[3]}</em></a></li>`).join(''):`<li class="none">Nothing called “${esc(inp.value)}” yet. Try work, skills or prototype.</li>`;
}
function open(){last=document.activeElement;pal.classList.add('open');inp.value='';sel=0;render();inp.focus()}
function close(){pal.classList.remove('open');last&&last.focus&&last.focus()}
document.querySelectorAll('[data-os]').forEach(b=>b.addEventListener('click',open));
pal.addEventListener('click',e=>{if(e.target===pal)close()});
list.addEventListener('click',e=>{if(e.target.closest('a'))close()});
inp.addEventListener('input',()=>{sel=0;render()});
inp.addEventListener('keydown',e=>{
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();sel=(sel+(e.key==='ArrowDown'?1:-1)+shown.length)%Math.max(1,shown.length);render();list.querySelector('[aria-selected=true]')?.scrollIntoView({block:'nearest'})}
  if(e.key==='Enter'){const a=list.querySelector('[aria-selected=true]');if(a){close();a.click()}}
});
addEventListener('keydown',e=>{
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();pal.classList.contains('open')?close():open()}
  else if(e.key==='Escape'&&pal.classList.contains('open'))close();
  else if(e.key==='/'&&!pal.classList.contains('open')&&!/input|textarea|select/i.test(document.activeElement.tagName)){e.preventDefault();open()}
});
}
