(()=>{
const ID='bookmode-ov';
const old=document.getElementById(ID);
if(old){old.remove();document.documentElement.style.overflow='';return;}
const txt=e=>(e&&e.textContent||'').trim();
const heads=[...document.querySelectorAll('h1,h2,h3,h4,h5,h6')];
const lh=heads.find(e=>txt(e).toLowerCase()==='lyrics');
let box=null;
if(lh){let p=lh.parentElement;for(let i=0;i<3&&p&&!box;i++){const c=[...p.parentElement.children].sort((a,b)=>b.children.length-a.children.length)[0];if(c&&c.children.length>6)box=c;p=p.parentElement;}}
if(!box){let bn=0;for(const e of document.querySelectorAll('div,section')){const n=[...e.children].filter(k=>{const t=txt(k);return t.length<120&&!k.querySelector('a,button,img')}).length;if(n>bn){bn=n;box=e;}}}
if(!box){alert('Book mode: no lyrics found on this page.');return;}
const st=[];let cur=[];
const push=()=>{if(cur.length)st.push(cur);cur=[];};
for(const k of box.children){
  const t=txt(k);
  if(!t){push();continue;}
  for(const l of (k.innerText||t).split('\n')){const s=l.trim();if(s)cur.push(s);else push();}
}
push();
if(!st.length){alert('Book mode: no lyrics found on this page.');return;}
const title=txt(document.querySelector('h1'))||document.title;
const artist=txt(document.querySelector('a[href^="/artists/"]'));
const seen={};
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY='bookmode:'+location.pathname;
let saved={};try{saved=JSON.parse(localStorage.getItem(KEY))||{};}catch(e){}
let fs=saved.fs||21,notes=saved.notes||{};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({fs,notes}));}catch(e){}};
const dark=matchMedia('(prefers-color-scheme: dark)').matches;
const ov=document.createElement('div');ov.id=ID;
const root=ov.attachShadow({mode:'open'});
let n=0;
const body=st.map((s,si)=>{const k=s.join('\n').toLowerCase();const r=!!seen[k];seen[k]=1;return `<section class="st${r?' rf':''}"><div class="mg">${r?'again':''}</div><p>${s.map(l=>{const i=n++;return `<span class="ln" data-i="${i}" data-t="${esc(l)}" tabindex="0">${esc(l)}</span>`}).join('')}</p></section>`}).join('');
root.innerHTML=`<style>
@import url('https://fonts.googleapis.com/css2?family=Cormorant:wght@600&family=Newsreader:ital,opsz,wght@0,6..72,400;1,6..72,400&display=swap');
:host{all:initial}
.pg{--bg:${dark?'#17120f':'#ffffff'};--ink:${dark?'#efe6dc':'#2a1630'};--soft:${dark?'#a89a8e':'#7d6a80'};--rule:${dark?'#2d241f':'#ece4ec'};--rose:${dark?'#f08aa6':'#c2456b'};--field:${dark?'#1f1915':'#faf6fa'};position:fixed;inset:0;z-index:2147483647;overflow-y:auto;-webkit-overflow-scrolling:touch;background:var(--bg);color:var(--ink);font:17px/1.6 Newsreader,Georgia,serif;-webkit-font-smoothing:antialiased}
.pg.dk{--bg:#17120f;--ink:#efe6dc;--soft:#a89a8e;--rule:#2d241f;--rose:#f08aa6;--field:#1f1915}
.pg.lt{--bg:#ffffff;--ink:#2a1630;--soft:#7d6a80;--rule:#ece4ec;--rose:#c2456b;--field:#faf6fa}
*{box-sizing:border-box}
.bk{max-width:820px;margin:0 auto;padding:clamp(36px,8vw,100px) max(5vw,18px) 120px}
header{display:flex;flex-wrap:wrap;gap:16px;align-items:flex-end;justify-content:space-between;padding-bottom:26px;border-bottom:1px solid var(--rule);margin-bottom:clamp(32px,6vw,64px)}
h1{font:600 clamp(48px,9vw,84px)/1 Cormorant,Georgia,serif;letter-spacing:-.02em;margin:0;color:var(--ink)}
.by{font:italic 20px/1.3 Newsreader,Georgia,serif;color:var(--soft);margin:10px 0 0}
.tl{display:flex;gap:4px}
button{font:15px/1 Newsreader,Georgia,serif;color:var(--ink);background:transparent;border:1px solid var(--rule);border-radius:22px;min-height:44px;min-width:44px;padding:0 14px;cursor:pointer}
button:hover{border-color:var(--soft)}
button:focus-visible,.ln:focus-visible,input:focus-visible{outline:2px solid var(--rose);outline-offset:2px}
.po{font-size:${fs}px;line-height:1.62}
.st{display:grid;grid-template-columns:120px minmax(0,1fr);gap:28px;margin:0 0 1.5em}
.mg{font:italic 15px/1.9 Newsreader,Georgia,serif;color:var(--soft);text-align:right;padding-top:.15em}
p{margin:0}
.ln{display:block;cursor:text;border-radius:3px;padding:0 4px;margin:0 -4px}
.ln:hover{background:var(--field)}
.ln.nt{background:linear-gradient(transparent 62%,color-mix(in srgb,var(--rose) 20%,transparent) 62%)}
.rf p{font-style:italic;padding-left:1.4em}
.no{display:block;font:italic 15px/1.5 Newsreader,Georgia,serif;color:var(--rose);margin:2px 0 8px;padding-left:12px;border-left:1px solid var(--rose)}
.ed{display:flex;gap:6px;margin:6px 0 10px}
.ed input{flex:1;font:italic 16px/1.4 Newsreader,Georgia,serif;color:var(--ink);background:var(--field);border:1px solid var(--rule);border-radius:6px;padding:8px 10px;min-height:44px}
.fin{text-align:center;color:var(--soft);font:600 24px Cormorant,Georgia,serif;margin-top:60px}
.fin small{display:block;font:15px Newsreader,Georgia,serif;margin-top:16px}
@media(max-width:640px){.st{grid-template-columns:minmax(0,1fr);gap:0}.mg{text-align:left}.mg:empty{display:none}.rf p{padding-left:1em}}
@media print{
.pg,.pg.dk,.pg.lt{--bg:#fff;--ink:#111;--soft:#555;--rule:#bbb;--rose:#444;position:static;overflow:visible;background:#fff;color:#111}
.bk{max-width:none;padding:0}
.tl,.fin small,.ed{display:none}
header{display:block;margin-bottom:10mm;padding-bottom:5mm}
h1{font-size:40pt}
.by{font-size:13pt;margin-top:2mm}
.po{font-size:13pt!important;line-height:1.75;max-width:64%}
.st{grid-template-columns:20mm minmax(0,1fr);gap:6mm;margin-bottom:1.3em;break-inside:avoid}
.mg{font-size:9pt;text-align:right}
.ln:hover{background:none}
.ln.nt{background:none;text-decoration:underline;text-decoration-color:#999;text-underline-offset:3px}
.no{font-size:10pt;border-left-color:#999}
.fin{margin-top:8mm;font-size:16pt}
}
</style>
<div class="pg" role="dialog" aria-label="Book mode"><div class="bk">
<header><div><h1>${esc(title)}</h1>${artist?`<p class="by">${esc(artist)}</p>`:''}</div>
<div class="tl"><button id="sm" aria-label="Smaller text">A&minus;</button><button id="bg" aria-label="Larger text">A+</button><button id="th" aria-label="Switch light or dark">&#9680;</button><button id="pr" aria-label="Print this song">Print</button><button id="x" aria-label="Close book mode">Close</button></div></header>
<article class="po">${body}</article>
<div class="fin">&#10087;<small>Tap a line to write in the margin. Esc or Close returns to the page.</small></div>
</div></div>`;
const pg=root.querySelector('.pg'),po=root.querySelector('.po');
const key=s=>s.dataset.i+'|'+s.dataset.t;
const paint=()=>{for(const s of root.querySelectorAll('.ln')){const nx=s.nextElementSibling;if(nx&&(nx.classList.contains('no')||nx.classList.contains('ed')))nx.remove();const v=notes[key(s)];s.classList.toggle('nt',!!v);if(v){const d=document.createElement('span');d.className='no';d.textContent=v;s.after(d);}}};
const commit=()=>{const ed=root.querySelector('.ed');if(!ed)return;const s=ed.previousElementSibling;const v=ed.querySelector('input').value.trim();if(v)notes[key(s)]=v;else delete notes[key(s)];save();paint();};
const open=s=>{commit();const nx=s.nextElementSibling;if(nx&&nx.classList.contains('no'))nx.remove();const ed=document.createElement('span');ed.className='ed';ed.innerHTML='<input placeholder="A thought in the margin"><button>Keep</button>';ed.querySelector('input').value=notes[key(s)]||'';s.after(ed);ed.querySelector('input').focus();};
po.addEventListener('click',e=>{const s=e.target.closest('.ln');if(e.target.tagName==='BUTTON'){commit();return;}if(s)open(s);});
po.addEventListener('keydown',e=>{e.stopPropagation();if(e.target.tagName==='INPUT'){if(e.key==='Enter')commit();if(e.key==='Escape')paint();return;}if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('ln')){e.preventDefault();open(e.target);}});
const size=d=>{fs=Math.max(16,Math.min(30,fs+d));po.style.fontSize=fs+'px';save();};
root.getElementById('sm').onclick=()=>size(-1);
root.getElementById('bg').onclick=()=>size(1);
let dk=dark;root.getElementById('th').onclick=()=>{dk=!dk;pg.classList.toggle('dk',dk);pg.classList.toggle('lt',!dk);};
const ps=document.createElement('style');ps.id='bookmode-print';
ps.textContent='@media print{@page{margin:18mm 16mm}html,body{overflow:visible!important;height:auto!important;background:#fff!important}body>*:not(#'+ID+'){display:none!important}}';
document.head.appendChild(ps);
root.getElementById('pr').onclick=()=>{commit();window.print();};
const close=()=>{ov.remove();ps.remove();document.documentElement.style.overflow='';document.removeEventListener('keydown',esck,true);};
const esck=e=>{if(e.key==='Escape'&&!root.querySelector('.ed'))close();};
root.getElementById('x').onclick=close;
document.addEventListener('keydown',esck,true);
document.documentElement.style.overflow='hidden';
document.body.appendChild(ov);
paint();
})();
