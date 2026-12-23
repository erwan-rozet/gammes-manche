// Génère l'image d'aperçu de partage (1200 x 630) depuis le site lui-même.
// Prérequis : Node et Playwright (npm i -D playwright, puis npx playwright install chromium).
// Usage : lancer « python3 -m http.server 8000 » à la racine, puis « node outils/og_image.js ».
// Scène : Apprendre, chapitre 6, blues mineur de La, position 1, cases 0 à 12, thème sombre.
const {chromium}=require('playwright');
const path=require('path');
const url=process.argv[2]||'http://localhost:8000/', scheme='dark', out=path.join(__dirname,'..','og.jpg');
(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:1600,height:1000},colorScheme:scheme,deviceScaleFactor:1});
await p.goto(url,{waitUntil:'networkidle'});
await p.click('[data-tab=apprendre]');
await p.locator('#ctx button',{hasText:"6. À l'oreille"}).first().click();
await p.locator('#ctx button',{hasText:/^Blues$/}).first().click();
await p.waitForTimeout(400);
await p.evaluate(()=>{
  const wrap=document.querySelector('#boardWrap').cloneNode(true);
  const svg=wrap.querySelector('svg');
  const vb=(svg.getAttribute('viewBox')||'').split(/\s+/).map(Number);
  const t13=[...svg.querySelectorAll('text')].find(t=>t.textContent.trim()==='13');
  const t12=[...svg.querySelectorAll('text')].find(t=>t.textContent.trim()==='12');
  const cut=(t12&&t13)? ((+t12.getAttribute('x'))+(+t13.getAttribute('x')))/2 + 3 : vb[2]*0.56;
  svg.setAttribute('viewBox',`${vb[0]} ${vb[1]} ${cut-vb[0]} ${vb[3]}`);
  svg.removeAttribute('width'); svg.removeAttribute('height');
  const H=310; svg.style.height=H+'px'; svg.style.width=(H*(cut-vb[0])/vb[3])+'px'; svg.style.display='block'; svg.style.overflow='hidden'; svg.style.minWidth='0';
  document.body.innerHTML='';
  const w=document.createElement('div');w.id='og';
  const chip=(c,t)=>`<span><i style="background:${c}"></i>${t}</span>`;
  w.innerHTML=`<div class="og-top"><div class="og-title">Comprendre le manche de la guitare</div><div class="og-sub">Gammes, barrés, triades, sixtes et CAGED sur un manche interactif et sonore</div></div>`;
  const row=document.createElement('div');row.className='og-row';row.appendChild(wrap);w.appendChild(row);
  const lg=document.createElement('div');lg.className='og-leg';
  lg.innerHTML=chip('#e0393e','tonique')+chip('#eea21b','tierce')+chip('#14a38b','quinte')+chip('#d0679e','septième')+chip('#3d7bf2','blue note');
  row.appendChild(lg);
  document.body.appendChild(w);
  const st=document.createElement('style');st.textContent=`
  html,body{margin:0;background:var(--bg)}
  #og{width:1200px;height:630px;box-sizing:border-box;padding:68px 60px 0;display:flex;flex-direction:column;overflow:hidden}
  .og-title{font-family:'Barlow Semi Condensed';font-weight:600;font-size:66px;line-height:1;letter-spacing:-.02em;color:var(--ink)}
  .og-sub{font-family:'Barlow';font-size:25px;line-height:1.35;color:var(--muted);margin-top:16px;white-space:nowrap}
  .og-row{display:flex;align-items:center;gap:32px;margin-top:40px}
  #og .board-wrap{margin:0;overflow:hidden;flex:none;padding:12px 10px 4px;box-sizing:border-box}
  .og-leg{display:flex;flex-direction:column;gap:18px;font-family:'Barlow Semi Condensed';font-weight:500;font-size:22px;color:var(--ink)}
  .og-leg span{white-space:nowrap;display:flex;align-items:center;gap:10px}
  .og-leg i{width:20px;height:20px;border-radius:50%;display:inline-block}
  `;document.head.appendChild(st);
});
await p.waitForTimeout(300);
const m=await p.evaluate(()=>{const o=document.querySelector('#og'),l=document.querySelector('.og-leg').getBoundingClientRect(),o2=o.getBoundingClientRect();return {sw:o.scrollWidth,sh:o.scrollHeight,legBottom:Math.round(l.bottom-o2.top)}});
if(m.sw>1200||m.sh>630) console.warn('Attention : contenu qui déborde du cadre 1200 x 630',m);
await p.locator('#og').screenshot({path:out,type:'jpeg',quality:88});
await b.close();
console.log('Image écrite :',out);})();
