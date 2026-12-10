(()=>{
const ID='bookmode-ov';
const old=document.getElementById(ID);
if(old){old.remove();const p=document.getElementById('bookmode-print');if(p)p.remove();document.documentElement.style.overflow='';return;}
const txt=e=>(e&&e.textContent||'').trim();
const fail=()=>alert('Book mode: no lyrics found on this page. It works on LyricFind and Genius song pages.');

/* Each reader returns {title, artist, stanzas:[{label, lines}]} or null */
const fromLines=(lines,st)=>{let cur={label:'',lines:[]};const push=()=>{if(cur.lines.length)st.push(cur);cur={label:'',lines:[]};};
  for(const r of lines){const t=r.trim();const m=t.match(/^\[(.+)\]$/);
    if(!t){push();continue;}
    if(m){push();cur.label=m[1].replace(/:.*$/,'').trim();continue;}
    cur.lines.push(t);}
  push();};

const genius=()=>{
  const cs=[...document.querySelectorAll('[data-lyrics-container="true"]')];
  if(!cs.length)return null;
  const st=[];
  for(const c of cs){const cl=c.cloneNode(true);
    cl.querySelectorAll('[data-exclude-from-selection]').forEach(e=>e.remove());
    cl.querySelectorAll('br').forEach(b=>b.replaceWith('\n'));
    fromLines(cl.textContent.split('\n'),st);}
  const a=document.querySelector('a[href*="/artists/"]');
  return {title:txt(document.querySelector('h1')),artist:txt(a),stanzas:st};
};

const lyricfind=()=>{
  const lh=[...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].find(e=>txt(e).toLowerCase()==='lyrics');
  let box=null;
  if(lh){let p=lh.parentElement;for(let i=0;i<3&&p&&p.parentElement&&!box;i++){const c=[...p.parentElement.children].sort((a,b)=>b.children.length-a.children.length)[0];if(c&&c.children.length>6)box=c;p=p.parentElement;}}
  if(!box){let bn=0;for(const e of document.querySelectorAll('div,section')){const n=[...e.children].filter(k=>txt(k).length<120&&!k.querySelector('a,button,img')).length;if(n>bn){bn=n;box=e;}}}
  if(!box)return null;
  const lines=[];for(const k of box.children){const t=txt(k);if(!t){lines.push('');continue;}lines.push(...(k.innerText||t).split('\n'));}
  const st=[];fromLines(lines,st);
  return {title:txt(document.querySelector('h1'))||document.title,artist:txt(document.querySelector('a[href^="/artists/"]')),stanzas:st};
};

const song=/genius\.com$/.test(location.hostname)?genius():lyricfind();
if(!song||!song.stanzas.length){fail();return;}

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY='bookmode:'+location.pathname;
let saved={};try{saved=JSON.parse(localStorage.getItem(KEY))||{};}catch(e){}
let fs=saved.fs||21,notes=saved.notes||{},marks=saved.marks||{};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({fs,notes,marks}));}catch(e){}};
const MK=[['br','ʼ','Breath'],['up','↗','Rise'],['dn','↘','Fall'],['soft','soft','Softer'],['push','push','Push']];

/* flatten lines with stable keys */
const L=[];const seen={};
const stz=song.stanzas.map(s=>{const k=s.lines.join('\n').toLowerCase();const rep=!!seen[k];seen[k]=1;
  return {label:s.label||(rep?'again':''),rep,idx:s.lines.map(t=>{L.push(t);return L.length-1;})};});
const key=i=>i+'|'+L[i];
const mk=i=>marks[key(i)]||{m:[],s:[]};
const lineInner=i=>{const m=mk(i);let w=-1;
  const words=L[i].split(/(\s+)/).map(p=>{if(/^\s+$/.test(p)||!p)return p;w++;return `<span class="w${m.s.includes(w)?' s':''}" data-w="${w}">${esc(p)}</span>`;}).join('');
  const sym=MK.filter(x=>m.m.includes(x[0])).map(x=>x[1]).join(' ');
  return words+(sym?` <span class="mk">${esc(sym)}</span>`:'');};
const rowHTML=i=>`<div class="row" data-i="${i}"><span class="ln" tabindex="0">${lineInner(i)}</span>${notes[key(i)]?`<span class="no">${esc(notes[key(i)])}</span>`:''}</div>`;

const dark=matchMedia('(prefers-color-scheme: dark)').matches;
const ov=document.createElement('div');ov.id=ID;
const root=ov.attachShadow({mode:'open'});
root.innerHTML=`<style>
@import url('https://fonts.googleapis.com/css2?family=Cormorant:wght@600&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,600;1,6..72,400&display=swap');
:host{all:initial}
.pg{--bg:${dark?'#17120f':'#ffffff'};--ink:${dark?'#efe6dc':'#2a1630'};--soft:${dark?'#a89a8e':'#7d6a80'};--rule:${dark?'#2d241f':'#ece4ec'};--rose:${dark?'#f08aa6':'#c2456b'};--field:${dark?'#1f1915':'#faf6fa'};position:fixed;inset:0;z-index:2147483647;overflow-y:auto;-webkit-overflow-scrolling:touch;background:var(--bg);color:var(--ink);font:17px/1.6 Newsreader,Georgia,serif;-webkit-font-smoothing:antialiased}
.pg.dk{--bg:#17120f;--ink:#efe6dc;--soft:#a89a8e;--rule:#2d241f;--rose:#f08aa6;--field:#1f1915}
.pg.lt{--bg:#ffffff;--ink:#2a1630;--soft:#7d6a80;--rule:#ece4ec;--rose:#c2456b;--field:#faf6fa}
*{box-sizing:border-box}
.bk{max-width:820px;margin:0 auto;padding:clamp(36px,8vw,100px) max(5vw,18px) 120px}
header{display:flex;flex-wrap:wrap;gap:16px;align-items:flex-end;justify-content:space-between;padding-bottom:26px;border-bottom:1px solid var(--rule);margin-bottom:clamp(32px,6vw,64px)}
h1{font:600 clamp(48px,9vw,84px)/1 Cormorant,Georgia,serif;letter-spacing:-.02em;margin:0;color:var(--ink)}
.by{font:italic 20px/1.3 Newsreader,Georgia,serif;color:var(--soft);margin:10px 0 0}
.tl{display:flex;flex-wrap:wrap;gap:4px}
button{font:15px/1 Newsreader,Georgia,serif;color:var(--ink);background:transparent;border:1px solid var(--rule);border-radius:22px;min-height:44px;min-width:44px;padding:0 14px;cursor:pointer}
button:hover{border-color:var(--soft)}
button[aria-pressed=true]{background:var(--rose);border-color:var(--rose);color:var(--bg)}
button:focus-visible,.ln:focus-visible,input:focus-visible{outline:2px solid var(--rose);outline-offset:2px}
.po{font-size:${fs}px;line-height:1.62}
.st{display:grid;grid-template-columns:120px minmax(0,1fr);gap:28px;margin:0 0 1.5em}
.mg{font:italic 15px/1.9 Newsreader,Georgia,serif;color:var(--soft);text-align:right;padding-top:.15em}
.row{display:block}
.ln{display:block;cursor:text;border-radius:3px;padding:0 4px;margin:0 -4px}
.ln:hover{background:var(--field)}
.rf .ln{font-style:italic}
.rf .rows{padding-left:1.4em}
.w.s{font-weight:600;text-decoration:underline;text-decoration-thickness:1.5px;text-underline-offset:4px;text-decoration-color:var(--rose)}
.mk{font:italic .78em Newsreader,Georgia,serif;color:var(--rose);white-space:nowrap;margin-left:.3em}
.on .ln{background:var(--field)}
.on .w{cursor:pointer;border-radius:3px}
.on .w:hover{box-shadow:inset 0 -2px 0 var(--rose)}
.no{display:block;font:italic 15px/1.5 Newsreader,Georgia,serif;color:var(--rose);margin:2px 0 8px;padding-left:12px;border-left:1px solid var(--rose)}
.ed{display:block;font-size:16px;font-style:normal;margin:8px 0 14px;padding:12px;border:1px solid var(--rule);border-radius:10px;background:var(--bg)}
.ed .mks{display:flex;flex-wrap:wrap;gap:4px}
.ed .mks button{padding:0 12px}
.ed .hint{display:block;font:italic 14px/1.4 Newsreader,Georgia,serif;color:var(--soft);margin:8px 0}
.ed .nr{display:flex;gap:6px}
.ed input{flex:1;min-width:0;font:italic 16px/1.4 Newsreader,Georgia,serif;color:var(--ink);background:var(--field);border:1px solid var(--rule);border-radius:6px;padding:8px 10px;min-height:44px}
.fin{text-align:center;color:var(--soft);font:600 24px Cormorant,Georgia,serif;margin-top:60px}
.fin small{display:block;font:15px Newsreader,Georgia,serif;margin-top:16px}
@media(max-width:640px){.st{grid-template-columns:minmax(0,1fr);gap:0}.mg{text-align:left}.mg:empty{display:none}.rf .rows{padding-left:1em}}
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
.ln:hover,.on .ln{background:none}
.w.s{text-decoration-color:#111}
.mk{color:#666}
.no{font-size:10pt;border-left-color:#999}
.fin{margin-top:8mm;font-size:16pt}
}
</style>
<div class="pg" role="dialog" aria-label="Book mode"><div class="bk">
<header><div><h1>${esc(song.title)}</h1>${song.artist?`<p class="by">${esc(song.artist)}</p>`:''}</div>
<div class="tl"><button id="sm" aria-label="Smaller text">A&minus;</button><button id="bg" aria-label="Larger text">A+</button><button id="th" aria-label="Switch light or dark">&#9680;</button><button id="pr" aria-label="Print this song">Print</button><button id="x" aria-label="Close book mode">Close</button></div></header>
<article class="po">${stz.map(s=>`<section class="st${s.rep?' rf':''}"><div class="mg">${esc(s.label)}</div><div class="rows">${s.idx.map(rowHTML).join('')}</div></section>`).join('')}</article>
<div class="fin">&#10087;<small>Tap a line to mark it or write in the margin. Esc or Close returns to the page.</small></div>
</div></div>`;

const pg=root.querySelector('.pg'),po=root.querySelector('.po');
const row=i=>root.querySelector(`.row[data-i="${i}"]`);
let ed=null;
const refresh=i=>{const r=row(i);r.querySelector('.ln').innerHTML=lineInner(i);const n=r.querySelector('.no');const v=notes[key(i)];
  if(v&&!r.classList.contains('on')){if(n)n.textContent=v;else{const d=document.createElement('span');d.className='no';d.textContent=v;r.querySelector('.ln').after(d);}}else if(n)n.remove();};
const setMarks=(i,m)=>{if(m.m.length||m.s.length)marks[key(i)]=m;else delete marks[key(i)];save();};
const close1=()=>{if(ed===null)return;const r=row(ed);const v=r.querySelector('.ed input').value.trim();
  if(v)notes[key(ed)]=v;else delete notes[key(ed)];save();r.querySelector('.ed').remove();r.classList.remove('on');const i=ed;ed=null;refresh(i);};
const open1=i=>{close1();ed=i;const r=row(i);r.classList.add('on');const n=r.querySelector('.no');if(n)n.remove();
  const m=mk(i);const d=document.createElement('span');d.className='ed';
  d.innerHTML=`<span class="mks">${MK.map(x=>`<button type="button" data-m="${x[0]}" aria-pressed="${m.m.includes(x[0])}" title="${x[2]}">${x[1]==='soft'||x[1]==='push'?x[1]:x[1]+' '+x[2].toLowerCase()}</button>`).join('')}</span><span class="hint">Tap a word in the line to stress it.</span><span class="nr"><input placeholder="A thought in the margin"><button type="button" class="keep">Keep</button></span>`;
  d.querySelector('input').value=notes[key(i)]||'';r.appendChild(d);d.querySelector('input').focus({preventScroll:true});};
po.addEventListener('click',e=>{
  const b=e.target.closest('button');const r=e.target.closest('.row');
  if(b&&b.classList.contains('keep')){close1();return;}
  if(b&&b.dataset.m&&r){const i=+r.dataset.i;const m=mk(i);const k=b.dataset.m;m.m=m.m.includes(k)?m.m.filter(x=>x!==k):[...m.m,k];setMarks(i,m);b.setAttribute('aria-pressed',m.m.includes(k));refresh(i);return;}
  if(e.target.closest('.ed'))return;
  if(r&&r.classList.contains('on')){const w=e.target.closest('.w');if(w){const i=+r.dataset.i;const m=mk(i);const n=+w.dataset.w;m.s=m.s.includes(n)?m.s.filter(x=>x!==n):[...m.s,n];setMarks(i,m);refresh(i);}return;}
  if(r)open1(+r.dataset.i);
});
po.addEventListener('keydown',e=>{e.stopPropagation();
  if(e.target.tagName==='INPUT'){if(e.key==='Enter')close1();if(e.key==='Escape')close1();return;}
  if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('ln')){e.preventDefault();open1(+e.target.closest('.row').dataset.i);}});
const size=d=>{fs=Math.max(16,Math.min(30,fs+d));po.style.fontSize=fs+'px';save();};
root.getElementById('sm').onclick=()=>size(-1);
root.getElementById('bg').onclick=()=>size(1);
let dk=dark;root.getElementById('th').onclick=()=>{dk=!dk;pg.classList.toggle('dk',dk);pg.classList.toggle('lt',!dk);};
const ps=document.createElement('style');ps.id='bookmode-print';
ps.textContent='@media print{@page{margin:18mm 16mm}html,body{overflow:visible!important;height:auto!important;background:#fff!important}body>*:not(#'+ID+'){display:none!important}}';
document.head.appendChild(ps);
root.getElementById('pr').onclick=()=>{close1();window.print();};
const close=()=>{ov.remove();ps.remove();document.documentElement.style.overflow='';document.removeEventListener('keydown',esck,true);};
const esck=e=>{if(e.key==='Escape'&&ed===null)close();};
root.getElementById('x').onclick=close;
document.addEventListener('keydown',esck,true);
document.documentElement.style.overflow='hidden';
document.body.appendChild(ov);
})();
