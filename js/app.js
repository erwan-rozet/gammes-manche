(function(){
"use strict";
/* ---------- Théorie ---------- */
const OPEN=[40,45,50,55,59,64]; // corde 6 (Mi grave) -> corde 1 (Mi aigu), en MIDI
const FRETS=24;
const SHARP=['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'];
const FLAT =['C','D♭','D','E♭','E','F','G♭','G','A♭','A','B♭','B'];
const SOL={C:'Do',D:'Ré',E:'Mi',F:'Fa',G:'Sol',A:'La',B:'Si'};
const SCALES={
  pmin:{name:'Pentatonique mineure', short:'penta mineure', iv:[0,3,5,7,10], lab:['1','♭3','4','5','♭7'], col:"Blues, rock, la base de l'impro. Aucune note ne frotte sur une grille mineure."},
  pmaj:{name:'Pentatonique majeure', short:'penta majeure', iv:[0,2,4,7,9], lab:['1','2','3','5','6'], col:'Country, pop, soul : lumineuse et sans risque sur une grille majeure.'},
  blues:{name:'Blues mineur', short:'blues mineur', iv:[0,3,5,6,7,10], lab:['1','♭3','4','♭5','5','♭7'], blue:['♭5'], col:"La penta mineure plus la blue note ♭5. Elle se joue en passage, glissée ou tirée vers le 5 ou le 4, rarement tenue."},
  bluesmaj:{name:'Blues majeur', short:'blues majeur', iv:[0,2,3,4,7,9], lab:['1','2','♭3','3','5','6'], blue:['♭3'], col:"La penta majeure plus la blue note ♭3, qu'on fait glisser ou qu'on tire vers le 3. Le son country blues, B.B. King."},
  maj:{name:'Majeure (ionien)', short:'majeure', iv:[0,2,4,5,7,9,11], lab:['1','2','3','4','5','6','7'], mode:{of:'maj',off:0,n:1}, col:'La référence : stable, résolue.'},
  dor:{name:'Dorien', short:'dorien', iv:[0,2,3,5,7,9,10], lab:['1','2','♭3','4','5','6','♭7'], mode:{of:'maj',off:2,n:2}, col:"Mineur avec une 6 majeure, plus ouvert que l'éolien. Funk, jazz, rock latino."},
  phr:{name:'Phrygien', short:'phrygien', iv:[0,1,3,5,7,8,10], lab:['1','♭2','♭3','4','5','♭6','♭7'], mode:{of:'maj',off:4,n:3}, col:'Mineur avec la ♭2 : sombre, couleur espagnole ou metal.'},
  lyd:{name:'Lydien', short:'lydien', iv:[0,2,4,6,7,9,11], lab:['1','2','3','♯4','5','6','7'], mode:{of:'maj',off:5,n:4}, col:'Majeur avec la ♯4 : flottant, musique de film.'},
  mix:{name:'Mixolydien', short:'mixolydien', iv:[0,2,4,5,7,9,10], lab:['1','2','3','4','5','6','♭7'], mode:{of:'maj',off:7,n:5}, col:'Majeur avec la ♭7 : rock, blues majeur, accords de septième.'},
  min:{name:'Mineure naturelle (éolien)', short:'mineure', iv:[0,2,3,5,7,8,10], lab:['1','2','♭3','4','5','♭6','♭7'], mode:{of:'maj',off:9,n:6}, col:'Le mineur classique, mélancolique.'},
  loc:{name:'Locrien', short:'locrien', iv:[0,1,3,5,6,8,10], lab:['1','♭2','♭3','4','♭5','♭6','♭7'], mode:{of:'maj',off:11,n:7}, col:"La ♭5 la rend instable : sur un accord m7♭5, rarement comme tonalité."},
  hm:{name:'Mineure harmonique', short:'mineure harmonique', iv:[0,2,3,5,7,8,11], lab:['1','2','♭3','4','5','♭6','7'], col:'La 7 majeure donne un vrai V7 en mineur. Néoclassique, oriental.'},
  mm:{name:'Mineure mélodique', short:'mineure mélodique', iv:[0,2,3,5,7,9,11], lab:['1','2','♭3','4','5','6','7'], col:'Mineur avec 6 et 7 majeures. Jazz, sur un accord m(maj7).'},
  phd:{name:'Phrygien dominant', short:'phrygien dominant', iv:[0,1,4,5,7,8,10], lab:['1','♭2','3','4','5','♭6','♭7'], mode:{of:'hm',off:7,n:5}, col:"Sur le V7 d'une tonalité mineure. Flamenco, oriental."},
  mixb6:{name:'Mixolydien ♭6', short:'mixolydien ♭6', iv:[0,2,4,5,7,8,10], lab:['1','2','3','4','5','♭6','♭7'], mode:{of:'mm',off:7,n:5}, col:"Un majeur qui s'assombrit : V7 qui va vers un accord mineur."},
  lyddom:{name:'Lydien dominant', short:'lydien dominant', iv:[0,2,4,6,7,9,10], lab:['1','2','3','♯4','5','6','♭7'], mode:{of:'mm',off:5,n:4}, col:'Accord de septième avec ♯11. Jazz, fusion.'},
  alt:{name:'Altérée', short:'altérée', iv:[0,1,3,4,6,8,10], lab:['1','♭2','♯2','3','♭5','♯5','♭7'], mode:{of:'mm',off:11,n:7}, col:"Toutes les tensions d'un V7 qui résout : ♭9, ♯9, ♭5, ♯5."},
  wt:{name:'Par tons', short:'par tons', iv:[0,2,4,6,8,10], lab:['1','2','3','♯4','♯5','♭7'], col:'Que des tons entiers : rêveur, flou. Sur un accord 7♯5.'},
  dhw:{name:'Diminuée (demi-ton, ton)', short:'diminuée demi-ton ton', iv:[0,1,3,4,6,7,9,10], lab:['1','♭2','♯2','3','♯4','5','6','♭7'], col:'Sur un accord 7♭9. Le dessin se répète toutes les 3 cases.'},
  dwh:{name:'Diminuée (ton, demi-ton)', short:'diminuée ton demi-ton', iv:[0,2,3,5,6,8,9,11], lab:['1','2','♭3','4','♭5','♭6','6','7'], col:'Sur un accord diminué. Le dessin se répète toutes les 3 cases.'}
};
const GROUPS=[['Pentatoniques et blues',['pmin','pmaj','blues','bluesmaj']],['Modes de la gamme majeure',['maj','dor','phr','lyd','mix','min','loc']],['Mineures et dominantes',['hm','mm','phd','mixb6','lyddom','alt']],['Symétriques',['wt','dhw','dwh']]];
const MODE_OF={maj:'majeure', hm:'mineure harmonique', mm:'mineure mélodique'};
Object.values(SCALES).forEach(sc=>{ sc.minor=sc.iv.includes(3)&&!sc.iv.includes(4); });
const MINP=[0,3,5,7,10];
const CHORDQ={
  M:{iv:[0,4,7], lab:['1','3','5'], suf:'', fr:'majeur'},
  m:{iv:[0,3,7], lab:['1','♭3','5'], suf:'m', fr:'mineur'},
  dim:{iv:[0,3,6], lab:['1','♭3','♭5'], suf:'°', fr:'diminué'},
  aug:{iv:[0,4,8], lab:['1','3','♯5'], suf:'+', fr:'augmenté'},
  sus4:{iv:[0,5,7], lab:['1','4','5'], suf:'sus4', fr:'sus4'},
  sus2:{iv:[0,2,7], lab:['1','2','5'], suf:'sus2', fr:'sus2'}
};
const HARMO={
  maj:{q:['M','m','m','M','M','m','dim'], rom:['I','ii','iii','IV','V','vi','vii°'], iv:SCALES.maj.iv},
  min:{q:['m','dim','M','m','m','M','M'], rom:['i','ii°','III','iv','v','VI','VII'], iv:SCALES.min.iv}
};
const PROGS={
  maj:[{n:'Pop',d:[0,4,5,3]},{n:'Années 50',d:[0,5,3,4]},{n:'Rock',d:[0,3,4,3]},{n:'ii V I',d:[1,4,0,0]}],
  min:[{n:'Épique',d:[0,5,2,6]},{n:'Descente',d:[0,6,5,4]},{n:'Classique',d:[0,3,4,0]},{n:'Balade',d:[0,3,6,2]}]
};
// Barrés : décalages de case par corde (6 -> 1), null = corde étouffée
const SHAPES={
  E:{M:{off:[0,2,2,1,0,0],deg:['1','5','1','3','5','1'],fing:[1,3,4,2,1,1]},
     m:{off:[0,2,2,0,0,0],deg:['1','5','1','♭3','5','1'],fing:[1,3,4,1,1,1]},
     rootString:0, name:'Forme de Mi', where:'corde 6'},
  A:{M:{off:[null,0,2,2,2,0],deg:[null,'1','5','1','3','5'],fing:[null,1,3,3,3,1]},
     m:{off:[null,0,2,2,1,0],deg:[null,'1','5','1','♭3','5'],fing:[null,1,3,4,2,1]},
     rootString:1, name:'Forme de La', where:'corde 5'}
};
const mod=(n,m)=>((n%m)+m)%m;
const FLAT_MAJ=new Set([5,10,3,8,1,6]);
function flatsFor(t,minor){ return FLAT_MAJ.has(minor?mod(t+3,12):t); }

/* ---------- État ---------- */
const S={tab:'gammes', t:9, scale:'pmin', view:'pos', pat:0, labels:'deg', sol:true, lowTop:false,
  showRest:true, markExtra:true, disp:'both', shapeF:'both', pairS:4, oneS:0, cq:'M', shape:'both', chordTones:true, refNames:false,
  cgQ:'M', cgShape:'all', cgScale:'penta', triQ:'M', strSet:5, inv:'all', triFaint:true, triView:'tri', triSrc:'chord', sixKey:'maj',
  keyMode:'min', prog:0, ci:0, base:'penta', box:0, showBarre:true, bpm:80, playing:false, beat:-1, guit:'electrique'};

function nm(pc, flats){ const raw=(flats?FLAT:SHARP)[mod(pc,12)]; if(!S.sol) return raw; return SOL[raw[0]]+raw.slice(1); }
// Nom d'une note d'après son degré (♭5 de La = Mi♭, pas Ré♯). Repli sur nm() si le degré est inconnu ou exigerait une double altération.
const SP_LET=['C','D','E','F','G','A','B'], SP_NAT={C:0,D:2,E:4,F:5,G:7,A:9,B:11}, DEG_ST={1:0,2:2,3:4,4:5,5:7,6:9,7:11,8:0,9:2,11:5,13:9};
function degSemis(lab){ const m=/^([♭♯]?)(\d+)$/.exec(lab||''); if(!m||DEG_ST[m[2]]===undefined) return null; return DEG_ST[m[2]]+(m[1]==='♭'?-1:m[1]==='♯'?1:0); }
function spell(rootPc, lab, flats){ const st=degSemis(lab); if(st===null) return nm(rootPc,flats);
  const n=+/\d+/.exec(lab)[0], target=mod(rootPc+st,12), rootRaw=(flats?FLAT:SHARP)[mod(rootPc,12)];
  const letter=SP_LET[(SP_LET.indexOf(rootRaw[0])+n-1)%7], d=mod(target-SP_NAT[letter]+6,12)-6;
  if(Math.abs(d)>1) return nm(target,flats);
  const raw=letter+(d===1?'♯':d===-1?'♭':''); return S.sol?SOL[raw[0]]+raw.slice(1):raw; }
function curMinor(){
  if(S.tab==='gammes') return SCALES[S.scale].minor;
  if(S.tab==='barres') return S.cq==='m';
  if(S.tab==='triades') return fromScale()?S.sixKey==='min':(S.triQ==='m'||S.triQ==='dim');
  if(S.tab==='caged') return S.cgQ==='m';
  if(S.tab==='paires') return laneMinor();
  if(S.tab==='apprendre') return learnMinor();
  return S.keyMode==='min';
}
function curFlats(){ return flatsFor(S.t, curMinor()); }

/* ---------- Dessins (positions et diagonales) ---------- */
function ascending(startMidi, pcs, count){ const out=[]; for(let m=startMidi; out.length<count && m<140; m++){ if(pcs.has(mod(m,12))) out.push(m);} return out; }
function pcsOf(t,iv){ return new Set(iv.map(i=>mod(t+i,12))); }
function assign(pitches, counts){ const notes=[]; let i=0; counts.forEach((c,s)=>{ for(let k=0;k<c;k++){ const p=pitches[i++]; notes.push({s, f:p-OPEN[s], m:p}); } }); return notes; }
function normalize(notes){
  let mn=Math.min(...notes.map(n=>n.f)), mx=Math.max(...notes.map(n=>n.f));
  if(mn<0) notes=notes.map(n=>({...n,f:n.f+12}));
  mn=Math.min(...notes.map(n=>n.f)); mx=Math.max(...notes.map(n=>n.f));
  if(mx>FRETS && mn-12>=0) notes=notes.map(n=>({...n,f:n.f-12}));
  return notes.filter(n=>n.f>=0&&n.f<=FRETS);
}
function withOctaves(notes){
  const mx=Math.max(...notes.map(n=>n.f)), mn=Math.min(...notes.map(n=>n.f));
  let out=notes.slice();
  if(mx+12<=FRETS) out=out.concat(notes.map(n=>({...n,f:n.f+12,copy:true})));
  if(mn-12>=0) out=out.concat(notes.map(n=>({...n,f:n.f-12,copy:true})));
  return out;
}
// Penta contenue dans la gamme (celle qui porte la tonique et sa quinte de préférence)
function pentaOf(t, iv){
  const sc=pcsOf(t,iv); let best=null, bs=-1;
  for(let r=0;r<12;r++){ const p=MINP.map(x=>mod(r+x,12)); if(!p.every(x=>sc.has(x))) continue;
    let sco=0; if(p.includes(mod(t,12))) sco+=4; if(r===mod(t,12)||r===mod(t+9,12)) sco+=3; if(p.includes(mod(t+7,12))) sco+=2;
    if(sco>bs){ bs=sco; best={pcs:new Set(p), r}; } }
  return best;
}
// Les 5 formes d'une penta à 2 notes par corde, la forme 1 partant de la tonique (ou juste au-dessus) en corde 6
function pentaBox(t, P, k){
  const tf=mod(t-4,12);
  const boxes=[...P].map(pc=>{ const f0=mod(pc-4,12); let b=assign(ascending(40+f0,P,12),[2,2,2,2,2,2]); if(b.some(n=>n.f<0)) b=b.map(n=>({...n,f:n.f+12,m:n.m+12})); return {rel:mod(f0-tf,12), b:b.map(n=>({...n,pen:true}))}; });
  boxes.sort((a,b)=>a.rel-b.rel); return boxes[k].b;
}
function boxNotes(t, scaleKey, k){
  const sc=SCALES[scaleKey]; const pen=pentaOf(t,sc.iv);
  if(!pen) return genericBox(t,sc,k);
  const base=pentaBox(t,pen.pcs,k);
  const allPcs=pcsOf(t,sc.iv);
  if(sc.iv.length===5) return base;
  const lo=Math.min(...base.map(n=>n.f)), hi=Math.max(...base.map(n=>n.f));
  const per=[0,1,2,3,4,5].map(s=>base.filter(n=>n.s===s).map(n=>n.m));
  const out=base.slice(); const dist=f=>f<lo?lo-f:(f>hi?f-hi:0);
  for(let m=per[0][0]-6; m<=per[5][1]+6; m++){
    const pc=mod(m,12); if(!allPcs.has(pc)||pen.pcs.has(pc)) continue;
    let placed=null;
    for(let s=0;s<6;s++){ if(m>per[s][0]&&m<per[s][1]) placed={s,f:m-OPEN[s]}; }
    if(!placed){ for(let s=0;s<5;s++){ if(m>per[s][1]&&m<per[s+1][0]){ const a={s,f:m-OPEN[s]}, b={s:s+1,f:m-OPEN[s+1]}; placed=dist(a.f)<dist(b.f)?a:b; if(placed===b&&b.f<0) placed={...a,hi:b}; } } } // hi : case d'avant le sillet, rejouable une octave plus haut
    if(!placed){ if(m<per[0][0]){ const f=m-OPEN[0]; if(f>=lo) placed={s:0,f}; } else if(m>per[5][1]){ const f=m-OPEN[5]; if(f<=hi) placed={s:5,f}; } }
    if(placed&&placed.f>=0) out.push({...placed,m,extra:true});
  }
  return out;
}
// Gammes sans penta (harmonique, symétriques) : mêmes zones que les formes de la penta de la tonique
function genericBox(t, sc, k){
  const ref=pentaBox(t, new Set(MINP.map(x=>mod(t+(sc.minor?0:9)+x,12))), k);
  const lo=Math.min(...ref.map(n=>n.f)), hi=Math.max(...ref.map(n=>n.f));
  const win=[0,1,2,3,4,5].map(s=>{ const fs=ref.filter(n=>n.s===s).map(n=>n.f); return [Math.min(...fs),Math.max(...fs)]; });
  const pcs=pcsOf(t,sc.iv); const out=[];
  const m0=Math.min(...ref.map(n=>n.m))-3, m1=Math.max(...ref.map(n=>n.m))+3;
  for(let m=m0;m<=m1;m++){ if(!pcs.has(mod(m,12))) continue; let best=null;
    const outside=m<m0+3||m>m1-3;
    for(let s=0;s<6;s++){ const f=m-OPEN[s]; if(f<0||f<lo-1||f>hi+1) continue; if(outside&&(f<lo||f>hi)) continue; const d=f<win[s][0]?win[s][0]-f:(f>win[s][1]?f-win[s][1]:0); if(!best||d<=best.d) best={s,f,d}; }
    if(best) out.push({s:best.s,f:best.f,m}); }
  return out;
}
function diagNotes(t, scaleKey, k){
  const sc=SCALES[scaleKey];
  const counts= sc.iv.length===5 ? [3,2,3,2,3,2] : [3,3,3,3,3,3];
  const total=counts.reduce((a,b)=>a+b,0);
  const start=40+mod(t+sc.iv[k]-4,12);
  return normalize(assign(ascending(start, pcsOf(t,sc.iv), total), counts));
}
// Rectangles (écart de 3 cases sur 2 cordes) et piles (écart de 2 cases sur 3 cordes) d'une forme de penta
function shapeSegs(notes){
  const pen=notes.filter(n=>n.pen); const by=[0,1,2,3,4,5].map(s=>pen.filter(n=>n.s===s).sort((a,b)=>a.f-b.f));
  if(by.some(a=>a.length!==2)) return {segs:[],T:null};
  const T=by.map(a=>a[1].f-a[0].f>=3?'R':'S'); const c=s=>s%5; const segs=[];
  for(let s=0;s<6;s++) segs.push({type:T[s],a:by[s][0],b:by[s][1]});
  for(let s=0;s<5;s++) if(T[c(s)]===T[c(s+1)]) for(let i=0;i<2;i++) segs.push({type:T[s],a:by[s][i],b:by[s+1][i]});
  if(T[4]===T[0]) by[0].forEach(n=>segs.push({type:T[0],a:n,b:{s:-0.55,f:n.f},stub:true}));
  if(T[0]===T[1]) by[5].forEach(n=>segs.push({type:T[5],a:n,b:{s:5.55,f:n.f},stub:true}));
  return {segs,T};
}
function octaveVariants(notes){
  const mx=Math.max(...notes.map(n=>n.f)), mn=Math.min(...notes.map(n=>n.f)); const out=[notes];
  if(mx+12<=FRETS) out.push(notes.map(n=>({...n,...(n.hi||{}),f:(n.hi||n).f+12,copy:true})));
  if(mn-12>=0) out.push(notes.map(n=>({...n,f:n.f-12,copy:true})));
  return out;
}
function patternCount(){ return S.view==='pos'?5:(S.view==='diag'?SCALES[S.scale].iv.length:0); }

/* ---------- Barrés ---------- */
function barreRoot(t, shapeKey){ const r=mod(t-OPEN[SHAPES[shapeKey].rootString],12); return r===0?12:r; }
function shapeNotes(t,q,shapeKey,r){
  const sh=SHAPES[shapeKey][q]; const out=[];
  sh.off.forEach((o,s)=>{ if(o===null){ out.push({s,muted:true,f:r}); return; } out.push({s,f:r+o,deg:sh.deg[s],finger:sh.fing[s]}); });
  return out;
}

/* ---------- Triades ---------- */
const INV_NAMES=['Fondamental','1er renversement','2e renversement'];
const INV_TAGS=['Fond.','1er R','2e R'];
function triadShapes(t,q,s0){
  const iv=CHORDQ[q].iv, lab=CHORDQ[q].lab, out=[];
  for(let inv=0;inv<3;inv++){
    for(let f=0; f<=FRETS; f++){
      const b=OPEN[s0]+f; if(mod(b-t,12)!==iv[inv]) continue;
      const notes=[{s:s0,f,m:b,deg:lab[inv]}]; let prev=b, ok=true;
      for(let k=1;k<3;k++){ const ci=(inv+k)%3; let m=prev+1; while(mod(m-t,12)!==iv[ci]) m++; const ff=m-OPEN[s0+k]; if(ff<0||ff>FRETS){ ok=false; break; } notes.push({s:s0+k,f:ff,m,deg:lab[ci]}); prev=m; }
      if(ok) out.push({inv,notes});
    }
  }
  return out.sort((a,b)=>Math.min(...a.notes.map(n=>n.f))-Math.min(...b.notes.map(n=>n.f)));
}

// Triades de la gamme harmonisée : sur chaque degré, l'accord formé des notes 1, 3 et 5 de ce degré, dans le renversement choisi
function scaleTriads(t,scKey,s0,inv){
  const sc=SCALES[scKey], h=HARMO[scKey], out=[];
  for(let d=0;d<7;d++){ const r=mod(t+sc.iv[d],12);
    triadShapes(r,h.q[d],s0).filter(sh=>sh.inv===inv).forEach(sh=>out.push({...sh,d,root:r,q:h.q[d],rom:h.rom[d]})); }
  return out.sort((a,b)=>a.notes[0].f-b.notes[0].f);
}

/* ---------- Sixtes ---------- */
// Une sixte = deux notes sur deux cordes séparées par une corde sautée (cordes s0 et s0+2).
const SIX_PAIRS={5:'1 et 3',4:'2 et 4',3:'3 et 5',2:'4 et 6'};
const SIX_NAME={8:'sixte mineure',9:'sixte majeure'};
function fromScale(){ return S.triSrc==='scale'; }
function sixScale(){ return S.triView==='six'&&fromScale(); }
// Triades de la gamme : un seul renversement à la fois (« Tous » serait illisible)
function triInv(){ const both=S.triView==='both';
  // Vue « Les deux » : pas de fondamental (ses notes extérieures font une quinte, pas une sixte)
  if(both&&(S.inv==='0'||(fromScale()&&S.inv==='all'))) return '1';
  return fromScale()&&S.triView!=='six'&&S.inv==='all'?'0':S.inv; }
function sixInv(){ return S.triView==='six'&&S.inv==='0'?'all':S.inv; }
// Sixtes de l'accord : 1er et 2e renversements de la triade sans la note du milieu
function chordSixths(t,q,s0){ return triadShapes(t,q,s0).filter(sh=>sh.inv>0).map(sh=>({inv:sh.inv,notes:[sh.notes[0],sh.notes[2]]})); }
// Sixtes de la gamme : chaque note sur la corde grave, la note de la gamme cinq degrés plus haut sur la corde aiguë
function scaleSixths(t,scKey,s0){
  const sc=SCALES[scKey], out=[];
  for(let f=0;f<=FRETS;f++){ const m=OPEN[s0]+f, i=sc.iv.indexOf(mod(m-t,12)); if(i<0) continue;
    const j=(i+5)%7, m2=m+mod(sc.iv[j]-sc.iv[i],12), f2=m2-OPEN[s0+2]; if(f2<0||f2>FRETS) continue;
    out.push({i,notes:[{s:s0,f,m,deg:sc.lab[i]},{s:s0+2,f:f2,m:m2,deg:sc.lab[j]}]}); }
  return out;
}
// Dessin d'une sixte sur une paire de cordes : décalage de la note aiguë par rapport à la grave
function sixShape(semis,s0){ const d=semis-(OPEN[s0+2]-OPEN[s0]); return d===0?'même case':(d<0?`${-d} case${d<-1?'s':''} en arrière`:`${d} case${d>1?'s':''} plus loin`); }

/* ---------- CAGED ---------- */
// décalages par corde (6 -> 1) par rapport au sillet de l'accord ouvert ; rs = corde de la tonique, ro = case de la tonique
const CAGED={
  C:{M:[null,3,2,0,1,0], m:[null,3,1,0,1,3], rs:1, ro:3},
  A:{M:[null,0,2,2,2,0], m:[null,0,2,2,1,0], rs:1, ro:0},
  G:{M:[3,2,0,0,0,3], m:[3,1,0,0,3,3], rs:0, ro:3},
  E:{M:[0,2,2,1,0,0], m:[0,2,2,0,0,0], rs:0, ro:0},
  D:{M:[null,null,0,2,3,2], m:[null,null,0,2,3,1], rs:2, ro:0}
};
const CAGED_ORDER=['C','A','G','E','D'];
function cagedShapes(t,q){
  const out=[];
  CAGED_ORDER.forEach(k=>{ const sh=CAGED[k]; const off=sh[q]; const b0=mod(t-OPEN[sh.rs]-sh.ro,12);
    [b0,b0+12].forEach(b=>{ const notes=[]; off.forEach((o,s)=>{ if(o!==null) notes.push({s,f:b+o,m:OPEN[s]+b+o}); });
      if(Math.max(...notes.map(n=>n.f))<=FRETS) out.push({k,b,notes}); }); });
  return out.sort((a,b)=>a.b-b.b);
}

/* ---------- Dessin du manche ---------- */
const svg=document.getElementById('board');
const NUT=58, GAP=31, TOP=22, W1=60, RATIO=0.963;
const FX=[NUT]; for(let i=1;i<=FRETS;i++) FX[i]=FX[i-1]+W1*Math.pow(RATIO,i-1);
const WIDTH=Math.ceil(FX[FRETS]+16), BH=5*GAP;
const dotX=f=>f===0?NUT-26:(FX[f-1]+FX[f])/2;
const strY=s=>TOP+(S.lowTop? s : 5-s)*GAP;
const ROLE_FILL={r1:'#e0393e', r3:'#eea21b', r5:'#14a38b', rx:'#efe8d8', rb:'#8b7bd8', blue:'#3d7bf2', r7:'#d0679e'};
const ROLE_TEXT={r1:'#fff', r3:'#1b1408', r5:'#fff', rx:'#1b1408', rb:'#fff', blue:'#fff', r7:'#fff'};
function role(lab){ if(lab==='1')return 'r1'; if(lab==='7'||lab==='♭7')return 'r7'; if(lab==='3'||lab==='♭3')return 'r3'; if(lab==='5')return 'r5'; if(lab==='♭5'||lab==='♯5')return 'rb'; return 'rx'; }
const NS='http://www.w3.org/2000/svg';
function el(tag,attrs,parent){ const e=document.createElementNS(NS,tag); for(const k in attrs) e.setAttribute(k,attrs[k]); if(parent) parent.appendChild(e); return e; }

// Palissandre procédural : veines longitudinales ondulées, nuances rouges, pores, éclairage doux
const woodCache={};
function woodTexture(W,H){
  const key=W+'x'+H; if(woodCache[key]) return woodCache[key];
  const c=document.createElement('canvas'); c.width=W; c.height=H; const ctx=c.getContext('2d');
  let seed=7; const rnd=()=>{ seed=(seed*16807)%2147483647; return seed/2147483647; };
  const N=1024, tab=new Float32Array(N); for(let i=0;i<N;i++) tab[i]=rnd();
  const n1=x=>{ const i=Math.floor(x), f=x-i, a=tab[((i%N)+N)%N], b=tab[(((i+1)%N)+N)%N], u=f*f*(3-2*f); return a+(b-a)*u; };
  const fbm=x=>(n1(x)*.5+n1(x*2.1+17)*.27+n1(x*4.3+41)*.15+n1(x*8.7+73)*.08);
  const img=ctx.createImageData(W,H), d=img.data;
  const dark=[34,19,10], mid=[70,42,24], light=[104,64,38], red=[112,52,30];
  for(let y=0;y<H;y++){
    const ph=Math.sin(y*.011)*2.2;
    for(let x=0;x<W;x++){
      const g=y+7*Math.sin(x*.0017+ph)+2.6*Math.sin(x*.0071+y*.043)+1.2*Math.sin(x*.023+y*.11);
      const v=fbm(g*.085), fine=n1(g*.7+x*.0004)*.22, slow=n1(x*.0021+y*.004+300)*.18;
      let t=Math.min(1,Math.max(0,(v-.25)*1.7+fine-.11+slow-.09));
      const base=t<.5?mix(dark,mid,t*2):mix(mid,light,(t-.5)*2);
      const r=Math.max(0,fbm(g*.018+90)-.55)*2.2;
      const k=(y*W+x)*4, col=mix(base,red,Math.min(.55,r));
      d[k]=col[0]; d[k+1]=col[1]; d[k+2]=col[2]; d[k+3]=255;
    }
  }
  function mix(a,b,t){ return [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t, a[2]+(b[2]-a[2])*t]; }
  ctx.putImageData(img,0,0);
  // pores et fines lignes de fibre
  for(let i=0;i<W*H/120;i++){ const x=rnd()*W, y=rnd()*H, l=2+rnd()*9, h=.5+rnd()*1.2; ctx.fillStyle=`rgba(12,6,2,${.25+rnd()*.35})`; ctx.beginPath(); ctx.ellipse(x,y,l,h,(rnd()-.5)*.06,0,Math.PI*2); ctx.fill(); }
  for(let i=0;i<W*H/2500;i++){ const x=rnd()*W, y=rnd()*H, l=30+rnd()*160; ctx.strokeStyle=`rgba(${rnd()<.5?'150,95,60':'20,10,4'},${.08+rnd()*.12})`; ctx.lineWidth=.6+rnd(); ctx.beginPath(); ctx.moveTo(x,y); ctx.quadraticCurveTo(x+l/2,y+(rnd()-.5)*3,x+l,y+(rnd()-.5)*2); ctx.stroke(); }
  // éclairage : bord haut plus clair, bord bas dans l'ombre, léger vernis
  let gr=ctx.createLinearGradient(0,0,0,H); gr.addColorStop(0,'rgba(255,225,190,.10)'); gr.addColorStop(.18,'rgba(255,225,190,.03)'); gr.addColorStop(.7,'rgba(0,0,0,0)'); gr.addColorStop(1,'rgba(0,0,0,.35)');
  ctx.fillStyle=gr; ctx.fillRect(0,0,W,H);
  gr=ctx.createLinearGradient(0,0,W,0); gr.addColorStop(0,'rgba(0,0,0,.18)'); gr.addColorStop(.08,'rgba(0,0,0,0)'); gr.addColorStop(.92,'rgba(0,0,0,0)'); gr.addColorStop(1,'rgba(0,0,0,.2)');
  ctx.fillStyle=gr; ctx.fillRect(0,0,W,H);
  return woodCache[key]=c.toDataURL('image/jpeg',.9);
}

let boardHas7=false;
function drawBoard(dots, bars, muted, refs, links, tags, segs, gb, bands){
  boardHas7=dots.some(d=>d.role==='r7');
  links=links||[]; tags=tags||[]; segs=segs||[];
  const HEIGHT=TOP+BH+(tags.length?(tags.some(t=>t.row)?76:62):44);
  svg.setAttribute('viewBox',`0 0 ${WIDTH} ${HEIGHT}`);
  svg.innerHTML='';
  const defs=el('defs',{},svg);
  const y0=TOP-12, y1=TOP+BH+12, bw=FX[FRETS]-NUT;
  defs.innerHTML=`
  <linearGradient id="fretG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4e4a44"/><stop offset=".18" stop-color="#9c978d"/><stop offset=".4" stop-color="#ece9e2"/><stop offset=".5" stop-color="#ffffff"/><stop offset=".62" stop-color="#cdc9c0"/><stop offset=".85" stop-color="#857f75"/><stop offset="1" stop-color="#46423c"/></linearGradient>
  <linearGradient id="fretTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".12" stop-color="#fff" stop-opacity="0"/><stop offset=".88" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>
  <linearGradient id="nutG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#bfb293"/><stop offset=".35" stop-color="#f6f0df"/><stop offset=".6" stop-color="#fffaf0"/><stop offset="1" stop-color="#cbbd9e"/></linearGradient>
  <linearGradient id="bind" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3ead4"/><stop offset=".6" stop-color="#ddd0b2"/><stop offset="1" stop-color="#b9aa88"/></linearGradient>
  <radialGradient id="pearl" cx=".38" cy=".34" r=".8"><stop offset="0" stop-color="#fffef8"/><stop offset=".35" stop-color="#efe7d8"/><stop offset=".6" stop-color="#d9e2e6"/><stop offset=".8" stop-color="#e8d6dc"/><stop offset="1" stop-color="#a69c8a"/></radialGradient>
  <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".6"/><stop offset=".22" stop-color="#000" stop-opacity=".05"/><stop offset=".34" stop-color="#fff" stop-opacity=".75"/><stop offset=".46" stop-color="#fff" stop-opacity=".1"/><stop offset=".75" stop-color="#000" stop-opacity=".2"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></linearGradient>
  <filter id="ds" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="1.6" stdDeviation="1.3" flood-color="#000" flood-opacity=".55"/></filter>
  <filter id="sblur" x="-5%" y="-200%" width="110%" height="500%"><feGaussianBlur stdDeviation="1.3"/></filter>`;
  const TH=[3.9,3.2,2.6,2.0,1.65,1.35];
  for(let s=0;s<3;s++){ const th=TH[s], w=Math.max(1.1,th*.5); defs.insertAdjacentHTML('beforeend',`<pattern id="wind${s}" width="${w}" height="${th}" patternUnits="userSpaceOnUse" patternTransform="translate(0 ${strY(s)-th/2}) skewX(-58)"><rect width="${w}" height="${th}" fill="#c9c2b2"/><rect width="${w*.32}" height="${th}" fill="#5a554c"/><rect x="${w*.45}" width="${w*.22}" height="${th}" fill="#f4f0e6"/></pattern>`); }
  // touche en palissandre (texture générée une fois)
  el('image',{href:woodTexture(Math.round(bw*2),Math.round((y1-y0)*2)),x:NUT,y:y0,width:bw,height:y1-y0,preserveAspectRatio:'none'},svg);
  // filets de bord
  el('rect',{x:NUT,y:y0-3,width:bw,height:3,fill:'url(#bind)'},svg); el('rect',{x:NUT,y:y1,width:bw,height:3,fill:'url(#bind)'},svg);
  el('rect',{x:NUT,y:y1+3,width:bw,height:1.5,fill:'#000',opacity:.5},svg);
  // voies : une teinte par paire de cordes, séparées par un filet, avec un repère vif contre le sillet
  if(bands) bands.forEach((c,l)=>{ const y=Math.min(strY(2*l),strY(2*l+1))-GAP/2, a=Math.max(y+1.5,y0), z=Math.min(y+2*GAP-1.5,y1);
    el('rect',{x:NUT,y:a,width:bw,height:z-a,fill:c,opacity:.74},svg);
    [a,z-1.5].forEach(v=>el('rect',{x:NUT,y:v,width:bw,height:1.5,fill:LANE_COL[l],opacity:.75},svg));
    el('rect',{x:NUT+3,y:a,width:7,height:z-a,fill:LANE_COL[l]},svg); });
  // repères de touche en nacre
  const inl=(cx,cy)=>{ el('circle',{cx,cy:cy+.8,r:7.4,fill:'#000',opacity:.35,filter:'url(#sblur)'},svg); el('circle',{cx,cy,r:7,fill:'url(#pearl)'},svg); el('circle',{cx,cy,r:7,fill:'none',stroke:'#1c1008','stroke-opacity':.6,'stroke-width':.7},svg); };
  [3,5,7,9,15,17,19,21].forEach(f=>inl(dotX(f),TOP+BH/2));
  [12,24].forEach(f=>{ inl(dotX(f),TOP+GAP*1.5); inl(dotX(f),TOP+GAP*3.5); });
  // frettes : ombre portée, fil de frette bombé, reflets haut et bas
  for(let i=1;i<=FRETS;i++){ const x=FX[i];
    el('rect',{x:x+1.2,y:y0,width:4.5,height:y1-y0,fill:'#000',opacity:.5,filter:'url(#sblur)'},svg);
    el('rect',{x:x-2.1,y:y0-2.5,width:4.2,height:y1-y0+5,rx:2,fill:'url(#fretG)'},svg);
    el('rect',{x:x-2.1,y:y0-2.5,width:4.2,height:y1-y0+5,rx:2,fill:'url(#fretTop)'},svg); }
  // sillet en os avec encoches
  el('rect',{x:NUT-2,y:y0-3,width:9,height:y1-y0+6,fill:'#000',opacity:.45,filter:'url(#sblur)'},svg);
  el('rect',{x:NUT-6,y:y0-4,width:9,height:y1-y0+8,rx:2,fill:'url(#nutG)'},svg);
  for(let s=0;s<6;s++) el('rect',{x:NUT-6,y:strY(s)-TH[s]/2-.6,width:9,height:TH[s]+1.2,fill:'#6b5f4a',opacity:.55},svg);
  // numéros de case
  for(let f=0;f<=FRETS;f++){ const t=el('text',{x:dotX(f),y:y1+21,'text-anchor':'middle','font-family':'Barlow Semi Condensed, sans-serif','font-size':11,fill:[3,5,7,9,12,15,17,19,21,24].includes(f)?'#f1e6cf':'#8f8172','font-weight':[12,24].includes(f)?700:500},svg); t.textContent=f; }
  // cordes : ombre sur la touche, acier, filage hélicoïdal (6, 5, 4), modelé cylindrique
  for(let s=0;s<6;s++){ const y=strY(s), th=TH[s], x0=NUT-44, w=FX[FRETS]+10-x0;
    el('rect',{x:x0,y:y+th*.6+1.6,width:w,height:th*.9,fill:'#000',opacity:.55,filter:'url(#sblur)'},svg);
    el('rect',{x:x0,y:y-th/2,width:w,height:th,fill:s<3?`url(#wind${s})`:'#d6d3cb'},svg);
    el('rect',{x:x0,y:y-th/2,width:w,height:th,fill:'url(#shade)'},svg);
    const lab=el('text',{x:8,y:y+4,'font-family':'Barlow Semi Condensed, sans-serif','font-size':10.5,fill:'#9d8f7c'},svg); lab.textContent=String(6-s); }
  // noms de repère cordes 6 et 5
  if(refs){ for(const s of [0,1]) for(let f=1;f<=FRETS;f++){ const pc=mod(OPEN[s]+f,12); const t=el('text',{x:dotX(f),y:strY(s)+(S.lowTop?-9:15),'text-anchor':'middle','font-family':'Barlow Semi Condensed, sans-serif','font-size':9,fill:'#c9b99f',opacity:.85},svg); t.textContent=nm(pc,curFlats()); } }
  // barres
  bars.forEach(b=>{ const ya=strY(b.s1), yb=strY(b.s2); const top=Math.min(ya,yb)-13, h=Math.abs(ya-yb)+26;
    el('rect',{x:dotX(b.f)-13,y:top,width:26,height:h,rx:13,fill:'#f3ead6',opacity:.18,stroke:'#f3ead6','stroke-opacity':.55,'stroke-width':1.5},svg); });
  if(gb) el('line',{x1:NUT,x2:FX[FRETS],y1:strY(3.5),y2:strY(3.5),stroke:'#ff5a46','stroke-width':2,'stroke-dasharray':'9 7',opacity:.9},svg);
  segs.forEach(g=>el('line',{x1:dotX(g.a.f),y1:strY(g.a.s),x2:dotX(g.b.f),y2:strY(g.b.s),stroke:g.type==='R'?'#e5683e':'#8197d6','stroke-width':7,'stroke-linecap':'round',opacity:g.copy?.6:.9},svg));
  links.forEach(L=>{ if(L.fill) el('polygon',{points:L.map(n=>dotX(n.f)+','+strY(n.s)).join(' '),fill:L.fill,'fill-opacity':.28,stroke:'none'},svg); el('polyline',{points:L.map(n=>dotX(n.f)+','+strY(n.s)).join(' '),fill:'none',stroke:L.color||'#f3ead6','stroke-opacity':L.opacity||.4,'stroke-width':L.width||6,'stroke-linecap':'round','stroke-linejoin':'round'},svg); });
  tags.forEach(t=>{ const tx=el('text',{x:t.x,y:y1+40+(t.row?14:0),'text-anchor':'middle','font-family':'Barlow Semi Condensed, sans-serif','font-size':10.5,'font-weight':600,fill:t.color||'#e9dcc4'},svg); tx.textContent=t.text; });
  muted.forEach(m=>{ const t=el('text',{x:NUT-26,y:strY(m.s)+5,'text-anchor':'middle','font-family':'Barlow Semi Condensed, sans-serif','font-size':15,'font-weight':600,fill:'#e0393e'},svg); t.textContent='×'; });
  // notes, faibles d'abord
  const order={faint:0, ring:1, strong:2};
  dots.sort((a,b)=>order[a.kind]-order[b.kind]);
  dots.forEach(d=>{
    const x=dotX(d.f), y=strY(d.s); const grp=el('g',{class:'dot',style:'cursor:pointer'},svg);
    grp.addEventListener('click',()=>pluck(OPEN[d.s]+d.f,0,.55,0,d.s));
    const fill=ROLE_FILL[d.role];
    if(d.kind==='faint'){ el('circle',{cx:x,cy:y,r:8,fill,opacity:.4},grp); }
    else if(d.kind==='ring'){ el('circle',{cx:x,cy:y,r:9.5,fill:'#1c140e','fill-opacity':.6,stroke:fill,'stroke-width':2.6},grp); }
    else {
      if(d.extra) el('circle',{cx:x,cy:y,r:16,fill:'none',stroke:'#f3ead6','stroke-width':1.6,'stroke-dasharray':'3 3'},grp);
      if(d.outline) el('circle',{cx:x,cy:y,r:16,fill:'none',stroke:'#fff7e6','stroke-width':2.4},grp);
      el('circle',{cx:x,cy:y,r:12.5,fill,stroke:'rgba(0,0,0,.45)','stroke-width':1.2,opacity:d.copy?.85:1,filter:'url(#ds)'},grp);
      el('circle',{cx:x-3,cy:y-4,r:5,fill:'#fff',opacity:.18},grp);
      if(d.text){ const t=el('text',{x,y:y+4,'text-anchor':'middle','font-family':d.mono?'Barlow Semi Condensed, sans-serif':'Barlow Semi Condensed, sans-serif','font-size':d.text.length>3?9.5:(d.text.length>2?10.5:11.5),'font-weight':600,fill:ROLE_TEXT[d.role]},grp); t.textContent=d.text; }
    }
    const title=el('title',{},grp); title.textContent=`${nm(mod(OPEN[d.s]+d.f,12),curFlats())}, corde ${6-d.s}, case ${d.f}`;
  });
  if(cellHook){ const hk=cellHook; for(let s=0;s<6;s++) for(let f=0;f<=FRETS;f++){ const x0=f===0?NUT-44:FX[f-1], x1=f===0?NUT-4:FX[f]; const r=el('rect',{x:x0,y:strY(s)-GAP/2,width:x1-x0,height:GAP,fill:'transparent',style:'cursor:pointer'},svg); r.addEventListener('click',()=>hk(s,f)); } }
}

/* ---------- Construction des points selon l'onglet ---------- */
function labelFor(pc, degLab, finger){
  if(S.labels==='none') return {text:'',mono:false};
  if(S.labels==='finger' && finger) return {text:String(finger),mono:true};
  if(S.labels==='note'){ const st=degSemis(degLab); return {text:st===null?nm(pc,curFlats()):spell(pc-st,degLab,curFlats()),mono:false}; }
  return {text:degLab||'',mono:true};
}
function mergeDots(list){ const map=new Map(); const rank={faint:0,ring:1,strong:2};
  list.forEach(d=>{ const k=d.s+'-'+d.f; const prev=map.get(k); if(!prev||rank[d.kind]>rank[prev.kind]) map.set(k,d); }); return [...map.values()]; }
function allPositions(pcSet){ const out=[]; for(let s=0;s<6;s++) for(let f=0;f<=FRETS;f++){ if(pcSet.has(mod(OPEN[s]+f,12))) out.push({s,f}); } return out; }

let lastPattern=[]; let segsShown=false;
function buildGammes(){
  const sc=SCALES[S.scale], t=S.t; const pcs=pcsOf(t,sc.iv);
  const degOf=pc=>sc.lab[sc.iv.indexOf(mod(pc-t,12))];
  const roleOf=lab=>(sc.blue&&sc.blue.includes(lab))?'blue':role(lab);
  const hasPenta=!!pentaOf(t,sc.iv);
  let pattern=[], segs=[], gb=false;
  if(S.view==='all') pattern=allPositions(pcs);
  else if(S.view==='pos'){ octaveVariants(boxNotes(t,S.scale,S.pat)).forEach(v=>{ pattern=pattern.concat(v); if(hasPenta&&S.disp!=='notes'){ shapeSegs(v).segs.forEach(g=>segs.push({...g,copy:v[0].copy})); } }); gb=hasPenta&&S.disp!=='notes'; }
  else if(S.view==='shape'){
    const seen=new Map();
    for(let k=0;k<5;k++) octaveVariants(boxNotes(t,S.scale,k)).forEach(v=>{ shapeSegs(v).segs.forEach(g=>{ if(S.shapeF!=='both'&&g.type!==S.shapeF) return; segs.push(g); [g.a,g.b].forEach(n=>{ if(Number.isInteger(n.s)) seen.set(n.s+'-'+n.f,{s:n.s,f:n.f}); }); }); });
    pattern=[...seen.values()]; gb=S.disp!=='notes'; if(S.disp==='notes') segs=[];
  }
  else if(S.view==='diag') pattern=withOctaves(diagNotes(t,S.scale,S.pat));
  else if(S.view==='pair') pattern=allPositions(pcs).filter(p=>p.s===S.pairS||p.s===S.pairS+1);
  else pattern=allPositions(pcs).filter(p=>p.s===S.oneS);
  segsShown=segs.length>0;
  lastPattern=pattern.filter(n=>!n.copy);
  const dots=[];
  if(segs.length&&S.disp==='shapes'){ const knobs=new Map(); segs.forEach(g=>[g.a,g.b].forEach(n=>{ if(Number.isInteger(n.s)) knobs.set(n.s+'-'+n.f,{s:n.s,f:n.f,type:g.type}); }));
    drawBoard([],[],[],false,[],[],segs,gb); knobs.forEach(k=>el('circle',{cx:dotX(k.f),cy:strY(k.s),r:5.5,fill:k.type==='R'?'#f08a5d':'#a3b4e6',stroke:'#1c140e','stroke-width':1.2},svg)); return; }
  if(S.view!=='all' && (S.showRest||S.view==='shape')){ allPositions(pcs).forEach(p=>{ const pc=mod(OPEN[p.s]+p.f,12); dots.push({...p,kind:'faint',role:roleOf(degOf(pc))}); }); }
  pattern.forEach(p=>{ const pc=mod(OPEN[p.s]+p.f,12); const dl=degOf(pc); const L=labelFor(pc,dl); dots.push({s:p.s,f:p.f,kind:'strong',role:roleOf(dl),text:L.text,mono:L.mono,extra:S.markExtra&&p.extra,copy:p.copy}); });
  drawBoard(mergeDots(dots),[],[],false,[],[],segs,gb);
  if(S.view==='one') stepPills(pattern);
}
// Vue Une corde : l'écart entre deux notes voisines, en cases (T = 2 cases, ½ = 1 case)
function stepPills(pattern){
  const ps=pattern.slice().sort((a,b)=>a.f-b.f);
  for(let k=1;k<ps.length;k++){ const a=ps[k-1], z=ps[k], d=z.f-a.f, s=a.s; const txt=STEP_SHORT[d]||String(d);
    const x=(dotX(a.f)+dotX(z.f))/2, y=strY(s)+(strY(s)===TOP?17:-17), w=txt.length>1?24:18;
    el('rect',{x:x-w/2,y:y-7,width:w,height:14,rx:7,fill:d===1?'#ffd35c':'#f3ead6',stroke:'#1c140e','stroke-width':1},svg);
    const t=el('text',{x,y:y+4,'text-anchor':'middle','font-family':'Barlow Semi Condensed, sans-serif','font-size':10.5,'font-weight':700,fill:'#1c140e'},svg); t.textContent=txt; }
}
function buildBarres(){
  const t=S.t, q=S.cq; const cq=CHORDQ[q]; const pcs=pcsOf(t,cq.iv);
  const degOf=pc=>cq.lab[cq.iv.indexOf(mod(pc-t,12))];
  const shapes=S.shape==='both'?['E','A']:[S.shape];
  const dots=[], bars=[], muted=[]; lastPattern=[];
  if(S.chordTones){ allPositions(pcs).forEach(p=>{ const pc=mod(OPEN[p.s]+p.f,12); dots.push({...p,kind:'faint',role:role(degOf(pc))}); }); }
  shapes.forEach(sk=>{
    const r=barreRoot(t,sk); const notes=shapeNotes(t,q,sk,r);
    const played=notes.filter(n=>!n.muted);
    bars.push({f:r, s1:played[0].s, s2:5});
    notes.forEach(n=>{ if(n.muted){ muted.push(n); return; } const pc=mod(OPEN[n.s]+n.f,12); const L=labelFor(pc,n.deg,n.finger); dots.push({s:n.s,f:n.f,kind:'strong',role:role(n.deg),text:L.text,mono:L.mono}); lastPattern.push(n); });
  });
  drawBoard(mergeDots(dots),bars,S.shape==='both'?muted.filter(m=>false):muted,S.refNames);
}
function currentChord(){
  const h=HARMO[S.keyMode]; const prog=PROGS[S.keyMode][S.prog]; const d=prog.d[S.ci];
  return {root:mod(S.t+h.iv[d],12), q:h.q[d], rom:h.rom[d], d};
}
function nearestBarre(ch, center){
  if(ch.q==='dim') return null; let best=null;
  ['E','A'].forEach(sk=>{ const r0=barreRoot(ch.root,sk); [r0-12,r0,r0+12].forEach(r=>{ if(r<1||r+2>FRETS) return; const c=r+1; const d=Math.abs(c-center); if(!best||d<best.d) best={sk,r,d}; }); });
  return best;
}
function buildTriades(){
  const t=S.t, s0=S.strSet-2, dots=[], links=[], tags=[]; lastPattern=[]; S._triSeq=false;
  if(sixScale()){
    const sc=SCALES[S.sixKey], pcs=pcsOf(t,sc.iv), degOf=pc=>sc.lab[sc.iv.indexOf(mod(pc-t,12))];
    if(S.triFaint) allPositions(pcs).forEach(p=>{ const pc=mod(OPEN[p.s]+p.f,12); dots.push({...p,kind:'faint',role:role(degOf(pc))}); });
    const pairs=scaleSixths(t,S.sixKey,s0);
    pairs.forEach(p=>{ links.push(p.notes); p.notes.forEach(n=>{ const L=labelFor(mod(n.m,12),n.deg); dots.push({s:n.s,f:n.f,kind:'strong',role:role(n.deg),text:L.text,mono:L.mono}); }); });
    const i0=Math.max(0,pairs.findIndex(p=>p.i===0)); S._tri=pairs.slice(i0,i0+8); S._triSeq=true;
    drawBoard(mergeDots(dots),[],[],false,links,tags); return;
  }
  if(fromScale()){
    const sc=SCALES[S.sixKey], pcs=pcsOf(t,sc.iv), both=S.triView==='both', inv=+triInv();
    // Fond neutre : les couleurs vives suivent les degrés de chaque accord, pas ceux de la gamme
    if(S.triFaint) allPositions(pcs).forEach(p=>dots.push({...p,kind:'faint',role:'rx'}));
    const shapes=scaleTriads(t,S.sixKey,s0,inv);
    shapes.forEach((sh,i)=>{ links.push(sh.notes); const fs=sh.notes.map(n=>n.f);
      const sixTag=both&&inv>0?' · '+(mod(sh.notes[2].m-sh.notes[0].m,12)===9?'6te M':'6te m'):'';
      tags.push({x:(dotX(Math.min(...fs))+dotX(Math.max(...fs)))/2,text:sh.rom+sixTag,row:i%2,color:sh.d===0?'#ffd27a':null});
      sh.notes.forEach((n,k)=>{ const L=labelFor(mod(n.m,12),n.deg); dots.push({s:n.s,f:n.f,kind:'strong',role:role(n.deg),text:L.text,mono:L.mono,outline:both&&inv>0&&k!==1}); }); });
    const i0=Math.max(0,shapes.findIndex(sh=>sh.d===0)); S._tri=shapes.slice(i0,i0+8); S._triSeq=true;
    drawBoard(mergeDots(dots),[],[],false,links,tags); return;
  }
  const q=S.triQ, cq=CHORDQ[q]; const pcs=pcsOf(t,cq.iv);
  const degOf=pc=>cq.lab[cq.iv.indexOf(mod(pc-t,12))];
  if(S.triFaint) allPositions(pcs).forEach(p=>{ const pc=mod(OPEN[p.s]+p.f,12); dots.push({...p,kind:'faint',role:role(degOf(pc))}); });
  const six=S.triView==='six', both=S.triView==='both', inv=six?sixInv():triInv();
  const shapes=(six?chordSixths(t,q,s0):triadShapes(t,q,s0)).filter(sh=>inv==='all'?!(both&&sh.inv===0):sh.inv===+inv);
  shapes.forEach(sh=>{ links.push(sh.notes); const fs=sh.notes.map(n=>n.f);
    const sixTag=sh.inv>0?(SIX_NAME[mod(sh.notes[sh.notes.length-1].m-sh.notes[0].m,12)]==='sixte majeure'?'6te M':'6te m'):'';
    tags.push({x:(dotX(Math.min(...fs))+dotX(Math.max(...fs)))/2,text:six?`${sh.notes[0].deg} et ${sh.notes[1].deg} · ${sixTag}`:INV_TAGS[sh.inv]+(both&&sh.inv>0?' · '+sixTag:'')});
    sh.notes.forEach((n,k)=>{ const pc=mod(n.m,12); const L=labelFor(pc,n.deg); dots.push({s:n.s,f:n.f,kind:'strong',role:role(n.deg),text:L.text,mono:L.mono,outline:both&&sh.inv>0&&k!==1}); }); });
  S._tri=shapes;
  drawBoard(mergeDots(dots),[],[],false,links,tags);
}
function buildCaged(){
  const t=S.t, q=S.cgQ, cq=CHORDQ[q==='m'?'m':'M']; const pcs=pcsOf(t,cq.iv);
  const degOf=pc=>cq.lab[cq.iv.indexOf(mod(pc-t,12))];
  const shapes=cagedShapes(t,q).filter(sh=>S.cgShape==='all'||sh.k===S.cgShape);
  const dots=[], links=[], tags=[]; lastPattern=[];
  allPositions(pcs).forEach(p=>{ const pc=mod(OPEN[p.s]+p.f,12); dots.push({...p,kind:'faint',role:role(degOf(pc))}); });
  if(S.cgShape!=='all' && S.cgScale!=='none' && shapes.length){
    const scKey=S.cgScale==='penta'?(q==='m'?'pmin':'pmaj'):(q==='m'?'min':'maj'); const sc=SCALES[scKey];
    const sh=shapes[0]; const lo=Math.min(...sh.notes.map(n=>n.f)), hi=Math.max(...sh.notes.map(n=>n.f));
    let best=null; for(let k=0;k<5;k++){ octaveVariants(boxNotes(t,scKey,k)).forEach(v=>{ const bl=Math.min(...v.map(n=>n.f)), bh=Math.max(...v.map(n=>n.f)); const ov=Math.min(hi,bh)-Math.max(lo,bl); const inside=sh.notes.filter(n=>v.some(x=>x.s===n.s&&x.f===n.f)).length; const sco=inside*10+ov; if(!best||sco>best.sco) best={sco,v,k}; }); }
    S._cgForm=best?best.k:null;
    best.v.forEach(n=>{ const pc=mod(OPEN[n.s]+n.f,12); const dl=sc.lab[sc.iv.indexOf(mod(pc-t,12))]; const L=labelFor(pc,dl); dots.push({s:n.s,f:n.f,kind:'strong',role:role(dl),text:L.text,mono:L.mono,extra:false}); });
  } else S._cgForm=null;
  shapes.forEach(sh=>{ links.push(sh.notes); const fs=sh.notes.map(n=>n.f); tags.push({x:(dotX(Math.min(...fs))+dotX(Math.max(...fs)))/2,text:'Forme '+sh.k,color:'#f3e3c3'});
    sh.notes.forEach(n=>{ const pc=mod(n.m,12); const dl=degOf(pc); const L=labelFor(pc,dl); dots.push({s:n.s,f:n.f,kind:'strong',role:role(dl),text:L.text,mono:L.mono,outline:S.cgShape!=='all'&&S.cgScale!=='none'}); lastPattern.push(n); }); });
  S._cg=shapes;
  // les accords ouverts : cordes non jouées
  const muted=[]; if(S.cgShape!=='all'&&shapes[0]&&shapes[0].b===0){ CAGED[shapes[0].k][q].forEach((o,s)=>{ if(o===null) muted.push({s}); }); }
  drawBoard(mergeDots(dots),[],muted,false,links,tags);
}
let gridInfo={};
function buildGrille(){
  const t=S.t; const scKey=S.base==='penta'?(S.keyMode==='min'?'pmin':'pmaj'):(S.keyMode==='min'?'min':'maj');
  const sc=SCALES[scKey]; const scPcs=pcsOf(t,sc.iv);
  const ch=currentChord(); const cq=CHORDQ[ch.q]; const chPcs=pcsOf(ch.root,cq.iv);
  const chDeg=pc=>cq.lab[cq.iv.indexOf(mod(pc-ch.root,12))];
  let box=boxNotes(t,scKey,S.box); const lo=Math.min(...box.map(n=>n.f)), hi=Math.max(...box.map(n=>n.f));
  // zone de la position avec notes d'accord dans la même fenêtre
  const inBox=new Set(box.map(n=>n.s+'-'+n.f));
  const dots=[]; const bars=[]; const muted=[];
  allPositions(scPcs).forEach(p=>{ const pc=mod(OPEN[p.s]+p.f,12); if(!chPcs.has(pc)) dots.push({...p,kind:'faint',role:'rx'}); });
  allPositions(chPcs).forEach(p=>{ const pc=mod(OPEN[p.s]+p.f,12); dots.push({...p,kind:'ring',role:role(chDeg(pc))}); });
  // notes d'accord hors gamme (ex. accord non diatonique) restent en anneau
  box.forEach(n=>{ const pc=mod(OPEN[n.s]+n.f,12); if(chPcs.has(pc)){ const dl=chDeg(pc); const L=labelFor(pc,dl); dots.push({s:n.s,f:n.f,kind:'strong',role:role(dl),text:L.text,mono:L.mono}); } else { const L=labelFor(pc, S.labels==='deg'?'':null); dots.push({s:n.s,f:n.f,kind:'strong',role:'rx',text:S.labels==='note'?L.text:'',mono:false,small:true}); } });
  // les notes d'accord situées dans la fenêtre de la position mais sur une autre case de la gamme
  for(let s=0;s<6;s++) for(let f=Math.max(0,lo);f<=hi;f++){ const pc=mod(OPEN[s]+f,12); if(chPcs.has(pc)&&!inBox.has(s+'-'+f)){ const dl=chDeg(pc); const L=labelFor(pc,dl); dots.push({s,f,kind:'strong',role:role(dl),text:L.text,mono:L.mono}); } }
  let nb=null;
  if(S.showBarre){ nb=nearestBarre(ch,(lo+hi)/2); if(nb){ const notes=shapeNotes(ch.root,ch.q,nb.sk,nb.r); const played=notes.filter(n=>!n.muted); bars.push({f:nb.r,s1:played[0].s,s2:5}); notes.forEach(n=>{ if(n.muted){muted.push(n);return;} const pc=mod(OPEN[n.s]+n.f,12); const L=labelFor(pc,n.deg,n.finger); dots.push({s:n.s,f:n.f,kind:'strong',role:role(n.deg),text:L.text,mono:L.mono}); }); } }
  lastPattern=box.slice();
  gridInfo={ch,cq,lo,hi,nb,scKey};
  drawBoard(mergeDots(dots),bars,muted,false);
}

/* ---------- Contrôles ---------- */
// Façade d'ampli : chaque réglage est dessiné en SVG, à taille fixe, et se comporte comme un vrai bouton.
// 2 ou 3 positions : interrupteur ; davantage : potard ; libellés longs, groupes ou précisions : potard numéroté et liste.
const AMP_TX='#ebe7da', AMP_ON='#ffb648', KNOB_R=34;
const narrow=()=>typeof window.innerWidth==='number'&&window.innerWidth<640;
// largeurs des caractères de la police (centièmes de cadratin, de l'espace à ~), pour placer les libellés sans attendre son chargement
const GLYPHS='2030326450806415303038462336244251314948524848444848302746464646795554535451495456245155496359545352545152565477545348374237444621485048504833494924234822754949505034453349466847454133183350';
const textW=(t,z)=>[...t.normalize('NFD')].reduce((w,c)=>{ const k=c.charCodeAt(0); return w+(k>=0x300&&k<0x370?0:k>31&&k<127?+GLYPHS.substr((k-32)*2,2)/100:.6); },0)*(z||15);
const polar=(x,y,r,a)=>[x+r*Math.sin(a*Math.PI/180),y-r*Math.cos(a*Math.PI/180)];
const ampUrl=n=>`url(#amp-${n})`;
const knobAng={}; // dernière position dessinée de chaque potard, pour le faire tourner jusqu'à la nouvelle
let FZ=1; // échelle des outils, calculée pour tenir dans l'écran
function face(label,w,h,cls){
  const wrap=document.createElement('div'); wrap.className='ctl amp-ctl'+(cls?' '+cls:''); wrap.setAttribute('role','group'); if(label) wrap.setAttribute('aria-label',label);
  const body=document.createElement('div'); body.className='ctl-body'; wrap.appendChild(body); wrap.body=body;
  wrap.svg=el('svg',{viewBox:`0 0 ${w} ${h}`,width:Math.round(w*FZ),height:Math.round(h*FZ)},body); return wrap;
}
function ink(g,x,y,txt,o){ o=o||{}; const t=el('text',{x,y,'text-anchor':o.a||'middle','font-size':o.z||15,'font-weight':o.b||o.on?600:500,fill:o.on?AMP_ON:AMP_TX},g); t.textContent=txt; return t; }
// Zone active : clic, Entrée ou Espace. Au clavier, on rend la main au même réglage après le redessin.
function hot(svg,key,box,on,state){
  const g=el('g',{class:'hot',role:'button',tabindex:0,...state},svg); g.dataset.k=key; el('rect',{...box,fill:'#000','fill-opacity':0,rx:4},g);
  g.addEventListener('click',on);
  g.addEventListener('keydown',e=>{ if(e.key!=='Enter'&&e.key!==' ') return; e.preventDefault(); e.stopPropagation(); on(e); const n=[...document.querySelectorAll('.hot')].find(x=>x.dataset.k===key); if(n) n.focus(); });
  return g;
}
// Pièces de la façade, rendues en 3D : [largeur, hauteur, axe de la pièce depuis le haut], en unités du dessin
const PARTS={potard:[124,124,60.9],pedale:[92,92,41],corde:[54,56,24],prise:[64,60,27],fiche:[64,190,28],'levier-haut':[60,84,36],'levier-milieu':[60,84,36],'levier-bas':[60,84,36]};
// gardées en mémoire pour que les redessins ne clignotent pas
const PRELOAD=typeof Image==='undefined'?[]:Object.keys(PARTS).map(n=>{ const im=new Image(); im.src=`img/${n}.webp`; if(im.decode) im.decode().catch(()=>{}); return im; });
function part(g,n,x,y,k){ const [w,h,c]=PARTS[n]; return el('image',{href:`img/${n}.webp`,x:x-w/2*k,y:y-c*k,width:w*k,height:h*k,decoding:'sync','pointer-events':'none'},g); }
// Potard : l'image reste fixe (sa lumière aussi), seul le repère blanc tourne
function knobSkin(g,x,y){
  el('circle',{cx:x,cy:y,r:KNOB_R,fill:'#000','fill-opacity':0},g); part(g,'potard',x,y,KNOB_R/46);
  return el('path',{d:`M${x} ${y-21.8}V${y-31.2}`,stroke:'#f4f1e8','stroke-width':2.9,'stroke-linecap':'butt'},g);
}
// Potard à capuchon doré. Clic : cran suivant (Maj : précédent). On peut aussi le tourner à la souris ou au doigt.
function knob(svg,key,x,y,angs,cur,pick){
  const g=el('g',{class:'knob','aria-hidden':'true'},svg); g.dataset.dup='1';
  const p=knobSkin(g,x,y), turn=a=>p.setAttribute('transform',`rotate(${a} ${x} ${y})`), end=angs[cur];
  const from=knobAng[key]; knobAng[key]=end; turn(end);
  if(from!==undefined&&from!==end&&typeof requestAnimationFrame==='function'&&!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)){
    const full=angs.length===12, d=full?mod(end-from+180,360)-180:end-from, t0=performance.now(); turn(from); const f=t=>{ const k=Math.min(1,Math.max(0,(t-t0)/170)); turn(from+d*(1-Math.pow(1-k,3))); if(k<1) requestAnimationFrame(f); }; requestAnimationFrame(f); }
  let drag=null;
  g.addEventListener('pointerdown',e=>{ drag={i:cur,moved:false}; if(g.setPointerCapture) g.setPointerCapture(e.pointerId); });
  g.addEventListener('pointermove',e=>{ if(!drag||drag.done) return; const b=svg.getBoundingClientRect(), k=b.width/svg.viewBox.baseVal.width, dx=(e.clientX-b.left)/k-x, dy=(e.clientY-b.top)/k-y; if(Math.hypot(dx,dy)<9) return;
    const a=Math.atan2(dx,-dy)*180/Math.PI, gap=v=>Math.abs(mod(v-a+180,360)-180), i=angs.reduce((m,v,q)=>gap(v)<gap(angs[m])?q:m,0); if(i!==drag.i){ drag.i=i; drag.moved=true; knobAng[key]=angs[i]; turn(angs[i]); } });
  g.addEventListener('pointercancel',()=>{ drag=null; turn(end); knobAng[key]=end; });
  g.addEventListener('pointerup',()=>{ const d=drag; if(!d||!d.moved) return; drag={done:true}; if(d.i!==cur) pick(d.i); });
  g.addEventListener('click',e=>{ const d=drag; drag=null; if(d&&(d.done||d.moved)) return; pick(mod(cur+(e.shiftKey?-1:1),angs.length)); });
}
const spreadAng=n=>n===12?i=>i*30:n>7?i=>-132+i*264/(n-1):i=>-135+i*270/(n-1);
function ticks(svg,x,y,angs){ angs.forEach(a=>{ const q=polar(x,y,KNOB_R+6,a), w=polar(x,y,KNOB_R+12,a); el('path',{d:`M${q[0]} ${q[1]}L${w[0]} ${w[1]}`,stroke:AMP_TX,'stroke-width':1.7},svg); }); }
// Potard dont les positions sont écrites tout autour
// alt : autres libellés possibles aux mêmes places, pour que la taille ne change pas avec eux
function dial(label,O,cur,pick,alt){
  const n=O.length, A=spreadAng(n), angs=O.map((_,i)=>A(i)), r=KNOB_R+18, side=a=>{ const v=Math.sin(a*Math.PI/180); return Math.abs(v)<.3?0:v>0?1:-1; };
  let L=KNOB_R+16, R=L; O.forEach(([,t],i)=>{ const v=Math.sin(angs[i]*Math.PI/180)*r, w=Math.max(textW(t),...(alt||[]).map(a=>textW(a[i]))), d=side(angs[i]); if(d<0) L=Math.max(L,w-v); else if(d>0) R=Math.max(R,w+v); });
  L=Math.max(Math.ceil(L)+4,textW(label,16)/2+4); R=Math.max(Math.ceil(R)+4,textW(label,16)/2+4);
  const y=KNOB_R+36, x=L, full=n===12, h=y+(full?KNOB_R+56:KNOB_R+34), f=face(label,Math.ceil(L+R),h,'dial'); ticks(f.svg,x,y,angs);
  O.forEach(([,t],i)=>{ const q=polar(x,y,r+(side(angs[i])?0:4),angs[i]), d=side(angs[i]), w=Math.max(textW(t),18), g=hot(f.svg,label+i,{x:q[0]-(d<0?w+3:d?3:w/2+3),y:q[1]-12,width:w+6,height:24},()=>pick(i),{'aria-pressed':String(i===cur)}); ink(g,q[0],q[1]+5,t,{a:d<0?'end':d?'start':'middle',on:i===cur}); });
  knob(f.svg,label,x,y,angs,Math.max(0,cur),pick); ink(f.svg,x,h-5,label,{b:1,z:16}); return f;
}
// Petit voyant de position, allumé ou éteint
function pilot(g,x,y,on){ el('circle',{cx:x,cy:y,r:3.4,fill:on?AMP_ON:'#39362f',stroke:on?'#ffdca3':'#6b675b','stroke-width':.8},g); }
// Potard numéroté (chapitres) ou à voyants, avec la liste des positions à côté (dessous sur téléphone)
function listDial(label,groups,cur,pick){
  const n=groups.reduce((a,g)=>a+g.items.length,0), A=spreadAng(n), angs=Array.from({length:n},(_,i)=>A(i)), small=narrow(), LH=small?32:24, r=KNOB_R+19;
  const numbered=/^\d+\. /.test(groups[0].items[0].t), cols=groups.map(g=>Math.max(g.cap?textW(g.cap):0,...g.items.map(o=>textW(o.t)+(numbered?4:18)+(o.sub?textW(o.sub,13)+10:0)))+18), cap=groups.some(g=>g.cap)?22:0;
  const rows=Math.max(...groups.map(g=>g.items.length)), x=Math.max(KNOB_R+27,textW(label,16)/2+4), y=KNOB_R+34, kh=y+KNOB_R+34, under=small&&2*x+8+Math.max(...cols)>322; let W,H; const pos=[];
  if(small&&!under){ const x0=2*x+8; let cx=x0, cy=0, mh=0; W=0; cols.forEach((w,i)=>{ const gh=cap+groups[i].items.length*LH; if(cx>x0&&cx+w>322){ cx=x0; cy+=mh+6; mh=0; } pos.push([cx,cy]); cx+=w; mh=Math.max(mh,gh); W=Math.max(W,cx); }); H=cy+mh+4; if(H<kh){ pos.forEach(q=>{ q[1]+=(kh-H)/2; }); H=kh; } }
  else if(small){ let cx=4, cy=kh+16, mh=0; W=2*x; cols.forEach((w,i)=>{ const gh=cap+groups[i].items.length*LH; if(cx>4&&cx+w>330){ cx=4; cy+=mh+10; mh=0; } pos.push([cx,cy]); cx+=w+6; mh=Math.max(mh,gh); W=Math.max(W,cx); }); H=cy+mh+4; }
  else { let cx=2*x+14; H=Math.max(kh,cap+rows*LH+10); const cy=Math.max(4,(H-cap-rows*LH)/2); cols.forEach(w=>{ pos.push([cx,cy]); cx+=w; }); W=cx; }
  const kx=under?Math.max(x,W/2):x, ky=under?y:Math.max(y,(H-kh)/2+y), f=face(label,Math.ceil(W),Math.ceil(H),'dial'); ticks(f.svg,kx,ky,angs);
  angs.forEach((a,i)=>{ const q=polar(kx,ky,r+3,a), g=el('g',{class:'hot','aria-hidden':'true'},f.svg); g.dataset.dup='1'; el('rect',{x:q[0]-11,y:q[1]-11,width:22,height:22,fill:'#000','fill-opacity':0},g); if(numbered) ink(g,q[0],q[1]+5,String(i+1),{z:14,on:i===cur}); else pilot(g,...polar(kx,ky,r-1,a),i===cur); g.addEventListener('click',()=>pick(i)); });
  let i=0; groups.forEach((gr,gi)=>{ const [gx,gy]=pos[gi]; if(gr.cap) ink(f.svg,gx,gy+14,gr.cap,{a:'start',b:1,z:14}).setAttribute('opacity','.72');
    gr.items.forEach((o,k)=>{ const id=i++, yy=gy+cap+k*LH, on=id===cur, g=hot(f.svg,label+id,{x:gx-5,y:yy,width:cols[gi]-8,height:LH},()=>pick(id),{'aria-pressed':String(on)});
      if(!numbered) pilot(g,gx+4,yy+LH/2,on);
      const tx=ink(g,gx+(numbered?0:16),yy+LH/2+5,o.t,{a:'start',on}); if(o.sub){ const m=el('tspan',{dx:8,'font-size':13,'font-weight':500,fill:'#b9b4a5'},tx); m.textContent=o.sub; } }); });
  knob(f.svg,label,kx,ky,angs,Math.max(0,cur),pick); ink(f.svg,kx,ky+KNOB_R+30,label,{b:1,z:16}); return f;
}
// Levier d'interrupteur : d vaut -1 (haut), 0 (milieu) ou 1 (bas)
function lever(g,x,y,d){ part(g,d<0?'levier-haut':d?'levier-bas':'levier-milieu',x,y,1.12); }
function toggle(label,O,cur,pick){
  const n=O.length, step=n===3?25:46, y0=n===3?41:42, y=n===3?y0+25:y0+23, x=22, w=Math.max(46+Math.max(...O.map(o=>textW(o[1])))+8,textW(label)+8), f=face(label,Math.ceil(w),y+34,'toggle');
  ink(f.svg,2,15,label,{a:'start',b:1});
  O.forEach(([,t],i)=>{ const yy=y0+i*step, g=hot(f.svg,label+i,{x:x+19,y:yy-12,width:textW(t)+10,height:24},()=>pick(i),{'aria-pressed':String(i===cur)}); ink(g,x+24,yy+5,t,{a:'start',on:i===cur}); });
  const k=el('g',{class:'hot','aria-hidden':'true'},f.svg); k.dataset.dup='1'; el('rect',{x:0,y:y-36,width:x+17,height:72,fill:'#000','fill-opacity':0},k); lever(k,x,y,n===3?cur-1:cur?1:-1); k.addEventListener('click',()=>pick(mod(cur+1,n))); return f;
}
// Trois prises jack : le câble est branché sur la guitare choisie
function jacks(label,O,cur,pick){
  const ws=O.map(o=>Math.max(50,textW(o[1])+16)), W=ws.reduce((a,b)=>a+b,0), f=face(label,W,104,'jacks'); ink(f.svg,W/2,15,label,{b:1}); let x=0, px=0;
  O.forEach(([,t],i)=>{ const c=x+ws[i]/2, g=hot(f.svg,label+i,{x:x+1,y:22,width:ws[i]-2,height:78},()=>pick(i),{'aria-pressed':String(i===cur)}); ink(g,c,40,t,{on:i===cur}); if(i===cur) px=c; else part(g,'prise',c,72,1.02); x+=ws[i]; });
  part(el('g',{class:'cable','aria-hidden':'true'},f.svg),'fiche',px,72,1.02); return f;
}
function seg(label, opts, val, on){
  // option [valeur, texte, précision] ; ['#', titre] ouvre un groupe nommé
  const groups=[], O=[]; opts.forEach(([v,t,sub])=>{ if(v==='#'){ groups.push({cap:t,items:[]}); return; } if(!groups.length) groups.push({cap:'',items:[]}); groups[groups.length-1].items.push({t,sub}); O.push([v,t,sub]); });
  const cur=O.findIndex(o=>o[0]===val), pick=i=>on(O[i][0]);
  if(label==='Guitare') return jacks(label,O,cur,pick);
  if(groups.length>1||O.some(o=>o[2])||(O.length>3&&O.some(o=>o[1].length>13))) return listDial(label,groups,cur,pick);
  return O.length<=3?toggle(label,O,cur,pick):dial(label,O,cur,pick);
}
function chk(label, val, on){
  const small=narrow(), words=label.split(' '), lines=['']; words.forEach(w=>{ const k=lines.length-1; if(lines[k]&&textW(lines[k]+' '+w)>(small?250:170)) lines.push(w); else lines[k]+=(lines[k]?' ':'')+w; });
  const w=Math.ceil(42+Math.max(...lines.map(l=>textW(l)))), H=50, f=face('',w,H,'switch'); f.setAttribute('role','presentation');
  const g=hot(f.svg,label,{x:0,y:0,width:w,height:H},()=>on(!val),{role:'switch','aria-checked':String(!!val),'aria-label':label}); lever(el('g',{transform:'translate(16 25) scale(.74)'},g),0,0,val?-1:1);
  lines.forEach((l,i)=>ink(g,36,30+(i-(lines.length-1)/2)*18,l,{a:'start',on:val})); return f;
}
function stack(parent,node){ let p=parent.children[parent.children.length-1]; if(!p||p.className!=='pile'||p.children.length>1){ p=document.createElement('div'); p.className='pile'; parent.appendChild(p); } p.appendChild(node); }
function btn(label, on, primary){ const b=document.createElement('button'); b.type='button'; b.className='btn'+(primary?' primary':''); b.textContent=label; b.addEventListener('click',on); return b; }
const set=(patch)=>{ Object.assign(S,patch); render(); };

function renderKeys(){
  const k=document.getElementById('keys'), minor=curMinor(); k.innerHTML='';
  k.appendChild(dial('Tonique',Array.from({length:12},(_,pc)=>[pc,nm(pc,flatsFor(pc,minor))]),S.t,pc=>{ stopPlay(); set({t:pc}); },[SHARP,FLAT].flatMap(N=>[N,N.map(x=>SOL[x[0]]+x.slice(1))])));
}
function renderCtx(){
  const c=document.getElementById('ctx'); c.innerHTML='';
  if(S.tab==='apprendre'){ renderLearnCtx(c); return; }
  if(S.tab==='gammes'){
    const w=document.createElement('div'); w.className='ctl amp-ctl window'; w.innerHTML='<label class="lab" for="scaleSel">Gamme</label>';
    const sel=document.createElement('select'); sel.id='scaleSel'; sel.className='sel';
    GROUPS.forEach(([g,keys])=>{ const og=document.createElement('optgroup'); og.label=g; keys.forEach(k=>{ const o=document.createElement('option'); o.value=k; o.textContent=SCALES[k].name; if(k===S.scale) o.selected=true; og.appendChild(o); }); sel.appendChild(og); });
    sel.addEventListener('change',()=>{ const v=sel.value; const np=!!pentaOf(S.t,SCALES[v].iv); const view=(S.view==='shape'&&!np)?'pos':S.view; const n=view==='diag'?SCALES[v].iv.length:5; set({scale:v,view,pat:Math.min(S.pat,n-1)}); });
    w.appendChild(sel); c.appendChild(w);
    const hasP=!!pentaOf(S.t,SCALES[S.scale].iv);
    const views=[['pos','Positions']]; if(hasP) views.push(['shape','Rectangles et piles']); views.push(['diag','Diagonales'],['pair','Deux cordes'],['one','Une corde'],['all','Manche entier']);
    c.appendChild(seg('Dessin',views,S.view,v=>set({view:v,pat:0})));
    const n=patternCount();
    if(S.view==='pos'){ const g=seg('Position',[0,1,2,3,4].map(i=>[i,String(i+1)]),S.pat,v=>set({pat:v})); const prev=btn('◀',()=>set({pat:mod(S.pat-1,5)})), next=btn('▶',()=>set({pat:mod(S.pat+1,5)})); prev.setAttribute('aria-label','Position précédente'); next.setAttribute('aria-label','Position suivante'); g.body.insertBefore(prev,g.body.children[0]); g.body.appendChild(next); c.appendChild(g); }
    else if(S.view==='diag'){ const opts=[]; for(let i=0;i<n;i++) opts.push([i,String(i+1)]); c.appendChild(seg('Diagonale',opts,S.pat,v=>set({pat:v}))); }
    else if(S.view==='shape') c.appendChild(seg('Afficher',[['both','Les deux'],['R','Rectangles'],['S','Piles']],S.shapeF,v=>set({shapeF:v})));
    else if(S.view==='pair') c.appendChild(seg('Cordes',[0,1,2,3,4].map(s=>[s,`${6-s} et ${5-s}`]),S.pairS,v=>set({pairS:v})));
    else if(S.view==='one') c.appendChild(seg('Corde',[0,1,2,3,4,5].map(s=>[s,String(6-s)]),S.oneS,v=>set({oneS:v})));
  } else if(S.tab==='barres'){
    c.appendChild(seg('Accord',[['M','Majeur'],['m','Mineur']],S.cq,v=>set({cq:v})));
    c.appendChild(seg('Forme',[['E','Forme de Mi (corde 6)'],['A','Forme de La (corde 5)'],['both','Les deux']],S.shape,v=>set({shape:v})));
  } else if(S.tab==='paires'){
    renderPairesCtx(c);
  } else if(S.tab==='caged'){
    c.appendChild(seg('Accord',[['M','Majeur'],['m','Mineur']],S.cgQ,v=>set({cgQ:v})));
    const order=cagedShapes(S.t,S.cgQ).filter((x,i,a)=>a.findIndex(y=>y.k===x.k)===i).map(x=>x.k);
    c.appendChild(seg('Forme',[['all','Les 5']].concat(order.map(k=>[k,k])),S.cgShape,v=>set({cgShape:v})));
    if(S.cgShape!=='all') c.appendChild(seg('Gamme autour',[['penta','Penta'],['scale','Gamme complète'],['none','Aucune']],S.cgScale,v=>set({cgScale:v})));
  } else if(S.tab==='triades'){
    const six=S.triView==='six';
    c.appendChild(seg('Voir',[['tri','Triades'],['six','Sixtes'],['both','Les deux']],S.triView,v=>set({triView:v})));
    c.appendChild(seg('Depuis',[['chord','Un accord'],['scale','Toute la gamme']],S.triSrc,v=>set({triSrc:v})));
    if(fromScale()) c.appendChild(seg('Gamme',[['maj','Majeure'],['min','Mineure']],S.sixKey,v=>set({sixKey:v})));
    else c.appendChild(seg('Accord',[['M','Majeur'],['m','Mineur'],['dim','Diminué'],['aug','Augmenté']],S.triQ,v=>set({triQ:v})));
    c.appendChild(seg('Cordes',six?[5,4,3,2].map(k=>[k,SIX_PAIRS[k]]):[[5,'1 2 3'],[4,'2 3 4'],[3,'3 4 5'],[2,'4 5 6']],S.strSet,v=>set({strSet:v})));
    if(six&&!sixScale()){ const lab=CHORDQ[S.triQ].lab; c.appendChild(seg('Sixte',[['all','Les deux'],['1',`${lab[1]} en bas`],['2',`${lab[2]} en bas`]],sixInv(),v=>set({inv:v}))); }
    else if(!six) c.appendChild(seg('Renversement',(fromScale()?[]:[['all','Tous']]).concat(S.triView==='both'?[]:[['0','Fondamental']],[['1','1er'],['2','2e']]),triInv(),v=>set({inv:v})));
  } else {
    c.appendChild(seg('Tonalité',[['maj','Majeure'],['min','Mineure']],S.keyMode,v=>{ stopPlay(); set({keyMode:v,prog:0,ci:0}); }));
    c.appendChild(seg('Grille',PROGS[S.keyMode].map((p,i)=>[i,p.n]),S.prog,v=>{ stopPlay(); set({prog:v,ci:0}); }));
    c.appendChild(seg('Base',[['penta','Penta'],['scale','Gamme complète']],S.base,v=>set({base:v})));
    c.appendChild(seg('Position',[0,1,2,3,4].map(i=>[i,String(i+1)]),S.box,v=>set({box:v})));
  }
}
function renderDisp(){
  const d=document.getElementById('disp'); d.innerHTML='';
  const opts=[['deg','Degrés'],['note','Notes']]; if(S.tab==='barres'||S.tab==='grille') opts.push(['finger','Doigts']); opts.push(['none','Rien']);
  if(S.labels==='finger'&&(S.tab==='gammes'||S.tab==='paires')) S.labels='deg';
  d.appendChild(seg('Sur les notes',opts,S.labels,v=>set({labels:v})));
  d.appendChild(seg('Noms',[[true,'Do Ré Mi'],[false,'C D E']],S.sol,v=>set({sol:v})));
  if(S.tab==='gammes'){
    const pen=pentaOf(S.t,SCALES[S.scale].iv);
    if((S.view==='pos'||S.view==='shape')&&pen) d.appendChild(seg('Affichage',[['both','Notes et formes'],['notes','Notes seules'],['shapes','Formes seules']],S.disp,v=>set({disp:v})));
    if(S.view!=='all'&&S.view!=='shape'&&!(pen&&S.disp==='shapes'&&S.view==='pos')) stack(d,chk('Reste de la gamme en fond',S.showRest,v=>set({showRest:v}),'c-rest'));
    if(pen && SCALES[S.scale].iv.length>5 && S.view==='pos') stack(d,chk('Cercler les notes ajoutées à la penta',S.markExtra,v=>set({markExtra:v}),'c-extra'));
  }
  if(S.tab==='barres'){
    stack(d,chk("Notes de l'accord sur tout le manche",S.chordTones,v=>set({chordTones:v}),'c-ct'));
    stack(d,chk('Noms des notes cordes 6 et 5',S.refNames,v=>set({refNames:v}),'c-ref'));
  }
  if(S.tab==='triades') stack(d,chk(fromScale()?'Notes de la gamme sur tout le manche':"Notes de l'accord sur tout le manche",S.triFaint,v=>set({triFaint:v}),'c-tf'));
  if(S.tab==='paires') stack(d,chk('Mêmes notes sur tout le manche',S.lnFaint,v=>set({lnFaint:v}),'c-lf'));
  if(S.tab==='grille') stack(d,chk('Barré le plus proche',S.showBarre,v=>set({showBarre:v}),'c-barre'));
  stack(d,chk('Corde grave en haut',S.lowTop,v=>set({lowTop:v}),'c-low'));
  if(!['grille','apprendre','paires'].includes(S.tab)) stack(d,btn(S.tab==='barres'||S.tab==='triades'||S.tab==='caged'?'▶ Gratter':'▶ Écouter',playPattern,true));
  d.appendChild(seg('Guitare',Object.keys(GUITARS).map(k=>[k,GUITARS[k].n]),S.guit,setGuitar));
}

/* ---------- Textes ---------- */
const FORMULA={
  pmin:'La gamme mineure sans le 2 ni le ♭6.',
  pmaj:'La gamme majeure sans le 4 ni le 7.',
  blues:'La penta mineure plus le ♭5.',
  bluesmaj:'La penta majeure plus le ♭3.'
};
/* ---------- Intervalles d'une gamme ---------- */
const STEP_SHORT={1:'½',2:'T',3:'1½',4:'2T'};
const ORD={1:'unisson',2:'seconde',3:'tierce',4:'quarte',5:'quinte',6:'sixte',7:'septième'};
function ivName(lab){ const m=/^([♭♯]?)(\d+)$/.exec(lab||''); if(!m) return ''; const n=+m[2], a=m[1]; if(n===1) return 'unisson';
  const q=[4,5].includes(n)?(a==='♯'?'augmentée':a==='♭'?'diminuée':'juste'):(a==='♯'?'augmentée':a==='♭'?'mineure':'majeure'); return ORD[n]+' '+q; }
function scaleSteps(iv){ return iv.map((x,i)=>(i<iv.length-1?iv[i+1]:12)-x); }
const rulerBase=t=>52+mod(t-4,12); // tonique entre Mi 3 et Ré♯ 4
// Règle chromatique : les 12 demi-tons d'une octave, comme les cases d'une corde. Écarts dessous, altérations par rapport à la majeure dessus.
function scaleRuler(t, sc, fl){
  const X=i=>26+i*42, Y=64, n=sc.iv.length, st=scaleSteps(sc.iv), b=rulerBase(t);
  let g=`<svg class="ruler" viewBox="0 0 556 132" role="img" aria-label="Écarts de la gamme sur une octave"><defs><marker id="rArrow" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 8 4 0 8z" class="r-arrowhead"/></marker></defs>`;
  g+=`<line x1="${X(0)}" x2="${X(12)}" y1="${Y}" y2="${Y}" class="r-line"/>`;
  const used=new Set(sc.iv);
  for(let i=1;i<12;i++) if(!used.has(i)) g+=`<circle cx="${X(i)}" cy="${Y}" r="2.6" class="r-slot"/>`;
  // degrés altérés : flèche depuis la place qu'ils ont dans la gamme majeure
  sc.lab.forEach((lab,k)=>{ const m=/^([♭♯])(\d+)$/.exec(lab); if(!m) return; const nat=DEG_ST[m[2]], act=sc.iv[k]; if(nat===undefined||nat===act) return;
    if(!used.has(nat)) g+=`<circle cx="${X(nat)}" cy="${Y}" r="10" class="r-ghost"/><text x="${X(nat)}" y="${Y+4}" class="r-ghost-t">${m[2]}</text>`;
    const x1=X(nat), x2=X(act); g+=`<path d="M${x1} ${Y-14} Q${(x1+x2)/2} ${Y-44} ${x2+(x2>x1?-4:4)} ${Y-16}" class="r-arrow" marker-end="url(#rArrow)"/>`; });
  sc.iv.concat([12]).forEach((i,k)=>{ const lab=k<n?sc.lab[k]:'1'; const r=(sc.blue&&sc.blue.includes(lab))?'blue':role(lab);
    g+=`<g class="r-note${k===n?' r-oct':''}" data-m="${b+i}" tabindex="0" role="button" aria-label="${spell(t,lab,fl)}, ${lab}"><circle cx="${X(i)}" cy="${Y}" r="13" fill="${ROLE_FILL[r]}" class="r-dot"/><text x="${X(i)}" y="${Y+4}" fill="${ROLE_TEXT[r]}" class="r-lab">${lab}</text></g><text x="${X(i)}" y="${Y+30}" class="r-name">${spell(t,lab,fl)}</text>`; });
  st.forEach((d,k)=>{ const a=X(sc.iv[k])+5, z=X(k<n-1?sc.iv[k+1]:12)-5, half=d===1;
    g+=`<path d="M${a} 102 V108 H${z} V102" class="r-step${half?' half':''}"/><text x="${(a+z)/2}" y="124" class="r-step-t${half?' half':''}">${STEP_SHORT[d]||d}</text>`; });
  return g+'</svg>';
}
function scaleTheory(t, sc){
  const st=scaleSteps(sc.iv), n=sc.iv.length, lab=sc.lab;
  const cnt=k=>st.filter(x=>x===k).length;
  const parts=[[2,'ton','tons'],[1,'demi-ton','demi-tons'],[3,'ton et demi','tons et demi']].filter(([k])=>cnt(k)).map(([k,s,p])=>`${cnt(k)} ${cnt(k)>1?p:s}`);
  const halves=st.map((d,k)=>d===1?`${lab[k]} et ${k<n-1?lab[k+1]:'1'}`:null).filter(Boolean);
  let h=`<p><b>Les écarts.</b> ${n} notes, donc ${n} écarts qui font le tour de l'octave (12 demi-tons) : ${parts.join(', ')}. Une colonne du schéma vaut une case sur une corde : clique une note pour l'entendre.</p>`;
  if(halves.length) h+=`<p><b>Les demi-tons font la couleur.</b> Ici ils tombent entre ${halves.join(', entre ')}. Ce sont les notes les plus proches, donc les plus attirées l'une par l'autre : déplace un seul demi-ton et tu changes de gamme.</p>`;
  else h+=`<p><b>Aucun demi-ton.</b> Aucune note n'est collée à une autre : rien ne frotte, mais rien n'attire non plus vers une note de repos.${n===5?" C'est pour ça qu'elle passe partout.":''}</p>`;
  const alts=lab.filter(l=>/^[♭♯]/.test(l)&&!(sc.blue||[]).includes(l));
  const nums=new Set(lab.map(l=>+l.replace(/[♭♯]/,'')));
  const missing=[2,3,4,5,6,7].filter(k=>!nums.has(k));
  if(!alts.length&&!missing.length) h+=`<p><b>La référence.</b> Tous les degrés sont naturels : T T ½ T T T ½. Toutes les autres gammes se décrivent par rapport à celle-ci, en disant quels degrés sont baissés (♭) ou haussés (♯).</p>`;
  else { const bits=[], le=a=>a.map(l=>'le '+l.slice(1)).join(', ').replace(/, ([^,]*)$/,' et $1');
    const fl_=alts.filter(l=>l[0]==='♭'), sh=alts.filter(l=>l[0]==='♯');
    if(fl_.length) bits.push(`elle baisse ${le(fl_)} d'un demi-ton (${fl_.join(', ')})`); if(sh.length) bits.push(`elle hausse ${le(sh)} d'un demi-ton (${sh.join(', ')})`);
    if(alts.length) bits[bits.length-1]+=', les flèches partent de leur place dans la majeure';
    if(missing.length) bits.push(`elle n'a pas de ${missing.join(' ni de ')}`); h+=`<p><b>Par rapport à la majeure,</b> ${bits.join(' et ')}.</p>`; }
  if(sc.mode&&sc.mode.n>1){ const mo=SCALES[sc.mode.of], ms=scaleSteps(mo.iv).map(d=>STEP_SHORT[d]); const k=sc.mode.n-1;
    h+=`<p><b>Un mode, c'est une rotation.</b> La gamme ${MODE_OF[sc.mode.of]} enchaîne <span class="formula">${ms.join(' ')}</span>. Commence la lecture à son ${sc.mode.n}e écart et tu obtiens <span class="formula">${ms.slice(k).concat(ms.slice(0,k)).join(' ')}</span> : les mêmes écarts, un autre point de départ, donc une autre couleur.</p>`; }
  for(let p=1;p<n;p++){ if(n%p) continue; if(st.every((d,i)=>d===st[i%p])){ if(p<n){ const span=st.slice(0,p).reduce((a,b)=>a+b,0); h+=`<p><b>Gamme symétrique.</b> Le motif <span class="formula">${st.slice(0,p).map(d=>STEP_SHORT[d]).join(' ')}</span> se répète ${n/p} fois. Décale-la de ${span} demi-tons et tu retombes sur les mêmes notes : elle n'a pas de vraie tonique, d'où son son flottant.</p>`; } break; } }
  return h;
}
function intervalTable(t, sc, fl){
  const rows=sc.iv.map((i,k)=>`<tr><td><b>${sc.lab[k]}</b></td><td>${spell(t,sc.lab[k],fl)}</td><td>${ivName(sc.lab[k])}</td><td>${i}</td></tr>`).join('');
  const tri=[]; sc.iv.forEach((a,x)=>sc.iv.forEach((b2,y)=>{ if(y>x&&b2-a===6) tri.push(`${sc.lab[x]} et ${sc.lab[y]} (${spell(t,sc.lab[x],fl)}, ${spell(t,sc.lab[y],fl)})`); }));
  return `<h3>Intervalles depuis la tonique</h3><table class="ref ivt"><tr><th>Degré</th><th>Note</th><th>Intervalle</th><th>½ tons</th></tr>${rows}</table><p class="hint">Mineure, majeure : pour les secondes, tierces, sixtes et septièmes. Juste : pour la quarte et la quinte, qui deviennent diminuée ou augmentée si on les bouge d'un demi-ton.</p>`
    +(tri.length?`<p><b>Triton :</b> ${tri.join(', ')}. Trois tons pile, l'intervalle le plus instable : il coupe l'octave en deux et veut se résoudre. C'est lui qui tire le V7 vers le I.</p>`:`<p><b>Pas de triton :</b> aucune paire de notes à trois tons d'écart, donc pas de tension interne forte.</p>`);
}
function wireRuler(){ document.querySelectorAll('.ruler .r-note').forEach(g=>{ const play=()=>pluck(+g.dataset.m,0,.55); g.addEventListener('click',play); g.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); play(); } }); }); }
function notesRow(t, iv, lab, flats, blue){ return '<div class="notes">'+iv.map((i,k)=>{ const r=(blue&&blue.includes(lab[k]))?'blue':role(lab[k]); const cls=r==='r1'?'d1':r==='r3'?'d3':r==='r5'?'d5':r==='r7'?'d7':r==='blue'?'dblue':''; return `<div class="note ${cls}"><b>${spell(t,lab[k],flats)}</b><span>${lab[k]}</span></div>`; }).join('')+'</div>'; }
const SNAME=s=>s===0?'6 (et 1)':String(6-s);
function groupText(T){
  const R=[0,1,2,3,4].filter(c=>T[c]==='R'), P=[0,1,2,3,4].filter(c=>T[c]==='S');
  const order=g=>{ if(g.includes(0)&&g.includes(4)){ const lo=g.filter(c=>c>=3), hi=g.filter(c=>c<3); return lo.concat(hi); } return g; };
  const nm2=g=>order(g).map(SNAME).join(', ');
  return `Rectangle sur les cordes ${nm2(R)}, pile sur les cordes ${nm2(P)}.`;
}
function explainGammes(){
  const sc=SCALES[S.scale], t=S.t, fl=curFlats(); const tn=nm(t,fl);
  const pen=pentaOf(t,sc.iv);
  let h=`<h2>${sc.name} en ${tn}</h2>`;
  h+=notesRow(t,sc.iv,sc.lab,fl,sc.blue);
  if(FORMULA[S.scale]) h+=`<p class="formula">${FORMULA[S.scale]}</p>`;
  h+=scaleRuler(t,sc,fl)+scaleTheory(t,sc);
  if(sc.blue) h+=`<p><b>La blue note</b> (en bleu) : ${spell(t,sc.blue[0],fl)}, le ${sc.blue[0]}. C'est une note de passage : glisse-la ou tire-la vers la note voisine, ne finis pas ta phrase dessus.</p>`;
  if(sc.mode && sc.mode.n>1){ const pt=mod(t-sc.mode.off,12); h+=`<p>${sc.mode.n}e mode de la gamme ${MODE_OF[sc.mode.of]} de ${nm(pt,flatsFor(pt,sc.mode.of!=='maj'))} : mêmes notes, mais ${tn} devient le centre.</p>`; }
  if(['pmin','pmaj','min','maj'].includes(S.scale)){ const minor=sc.minor; const relT=minor?mod(t+3,12):mod(t-3,12); const relName=nm(relT,flatsFor(relT,!minor)); const pent=sc.iv.length===5; const relScale=minor?(pent?'penta majeure':'majeure'):(pent?'penta mineure':'mineure'); h+=`<p>La ${sc.short} en ${tn} et la ${relScale} en ${relName} ont exactement les mêmes notes. Mêmes dessins sur le manche, seule la tonique change de place.</p>`; }
  if(S.view==='pos'){
    const box=boxNotes(t,S.scale,S.pat); const first=box.slice().sort((a,b)=>a.m-b.m)[0];
    h+=`<p><b>Position ${S.pat+1}.</b> Elle démarre sur le ${sc.lab[sc.iv.indexOf(mod(OPEN[first.s]+first.f-t,12))]||'?'} en corde ${6-first.s}, case ${first.f}. Les cinq positions s'emboîtent : le bord aigu de l'une est le bord grave de la suivante, et après la 5 on retrouve la 1 douze cases plus haut.</p>`;
    if(pen){
      const {T}=shapeSegs(box);
      if(T) h+=`<p>${groupText(T)} Une position de penta, c'est toujours un rectangle (deux cordes, notes à 3 cases d'écart) plus une pile (trois cordes, notes à 2 cases d'écart). La corde 1 répète la corde 6, donc le puzzle continue d'une octave à l'autre.</p>`;
      if(sc.iv.length>5){ const extra=sc.iv.map((i,k)=>pen.pcs.has(mod(t+i,12))?null:sc.lab[k]).filter(Boolean); const pname=pen.r===mod(t,12)?'la penta mineure':pen.r===mod(t+9,12)?'la penta majeure':`la penta mineure de ${nm(pen.r,fl)}`; h+=`<p>Les notes cerclées en pointillé sont ce que la gamme ajoute à ${pname} : ${extra.join(', ')}. Pose d'abord la penta, puis glisse ces notes dedans.</p>`; }
    } else h+=`<p>Cette gamme ne contient pas de pentatonique, donc pas de découpage en rectangles et piles. Les notes sont rangées dans la zone de la position ${S.pat+1} de la penta ${sc.minor?'mineure':'majeure'} de ${tn}, pour garder les mêmes repères.</p>`;
  } else if(S.view==='shape'){
    h+=`<p><b>Rectangle</b> (orange) : deux cordes voisines, deux notes par corde à 3 cases d'écart, aux mêmes cases. <b>Pile</b> (bleu) : trois cordes voisines, deux notes par corde à 2 cases d'écart, empilées. Ces deux dessins suffisent à couvrir toute la penta, partout sur le manche.</p>`;
    h+=`<p>La ligne en pointillé rouge marque le décalage entre les cordes de Sol et de Si : tout dessin qui la traverse avance d'une case. C'est la seule exception, partout ailleurs les cordes sont accordées en quartes et les dessins restent alignés.</p>`;
  } else if(S.view==='diag'){
    h+= sc.iv.length===5 ? `<p><b>Diagonale ${S.pat+1}, trois puis deux notes par corde.</b> Toutes les deux cordes, tu glisses vers la position suivante. Fais le trajet en montant puis en descendant : c'est comme ça qu'on passe d'une position à l'autre sans réfléchir.</p>`
      : `<p><b>Diagonale ${S.pat+1}, trois notes par corde.</b> Chaque corde te fait remonter le manche : en six cordes tu couvres plus de deux octaves. C'est le moyen le plus direct de relier deux positions et de jouer des phrases régulières.</p>`;
  } else if(S.view==='pair'){
    h+=`<p><b>Cordes ${6-S.pairS} et ${5-S.pairS}.</b> Sur deux cordes, la gamme s'étale en longueur : c'est la façon la plus simple de traverser le manche horizontalement. Suis les toniques rouges, elles reviennent toutes les 12 cases.</p>`;
  } else if(S.view==='one'){
    h+=`<p><b>Corde ${6-S.oneS}.</b> Sur une seule corde, les écarts se voient : 1 case = demi-ton, 2 cases = ton. Joue la gamme de la tonique jusqu'à la tonique 12 cases plus haut en disant les degrés.</p>`;
  } else {
    h+=`<p>Toutes les notes de la gamme sur le manche. Repère d'abord les toniques rouges, puis la tierce et la quinte autour de chacune : c'est l'accord de ${tn} caché dans la gamme.</p>`;
  }
  return h;
}
function sideGammes(){
  const sc=SCALES[S.scale];
  let h='<h3>Couleur</h3><p>'+sc.col+'</p>'+intervalTable(S.t,sc,curFlats())+'<h3>Comment travailler cet écran</h3>';
  if(S.view==='pos') h+="<p>Joue la position en montant puis en descendant, en nommant le degré à chaque tonique. Ensuite improvise uniquement dedans, en finissant chaque phrase sur une note rouge. Avance position par position avec ◀ ▶.</p>";
  else if(S.view==='shape') h+="<p>Choisis un rectangle, joue-le, puis enchaîne sur la pile voisine (au-dessus ou en dessous). Tu n'as plus cinq boîtes à retenir, seulement deux dessins qui se répètent.</p>";
  else if(S.view==='diag') h+="<p>Pars de la tonique en corde 6, monte la diagonale et regarde dans quelle position tu arrives (repasse en Positions pour vérifier). Le but : voir un seul manche, pas des boîtes séparées.</p>";
  else if(S.view==='pair') h+="<p>Improvise sans quitter ces deux cordes pendant toute une grille. Tu es forcé de bouger le long du manche et tu découvres des phrases que les positions ne donnent pas.</p>";
  else if(S.view==='one') h+="<p>Une corde, une gamme : le meilleur exercice pour comprendre les écarts et entendre chaque degré.</p>";
  else h+="<p>Choisis une corde et joue la gamme dessus de la case 0 à la 12, puis passe en Positions pour la retrouver en place.</p>";
  return h;
}
function explainBarres(){
  const t=S.t, q=S.cq, cq=CHORDQ[q], fl=curFlats(); const tn=nm(t,fl);
  const rE=barreRoot(t,'E'), rA=barreRoot(t,'A');
  let h=`<h2>${tn} ${cq.fr}</h2>`;
  h+=notesRow(t,cq.iv,cq.lab,fl);
  h+=`<p><b>Forme de Mi :</b> index barré case ${rE}, tonique en corde 6. <b>Forme de La :</b> index barré case ${rA}, tonique en corde 5${q==='M'?', corde 6 étouffée':', corde 6 étouffée'}.</p>`;
  h+=`<p>Un barré, c'est un accord ouvert de Mi ou de La que l'index transporte. Toutes les notes rouges sont la même note, la tonique : trouve-la sur la corde 6 ou 5, pose la forme, c'est joué.</p>`;
  h+= q==='M' ? `<p>Pour passer en mineur, seule la tierce (ambre) descend d'une case. Bascule sur Mineur et regarde ce qui bouge.</p>`
              : `<p>Par rapport au majeur, seule la tierce (ambre) a reculé d'une case : c'est elle qui rend l'accord triste.</p>`;
  return h;
}
function sideBarres(){
  return `<h3>Relier les deux formes</h3><p>Pour un même accord, la forme de La se trouve sept cases au-dessus de la forme de Mi (ou cinq en dessous). Avec les deux, tu joues n'importe quelle grille sans bouger de plus de deux ou trois cases.</p><p>Active « Notes de l'accord sur tout le manche » : les points pâles montrent que chaque barré n'est qu'un morceau d'un dessin qui couvre tout le manche. Les positions de gamme se construisent autour de ces mêmes toniques.</p>`;
}
function explainTriades(){
  const t=S.t, q=S.triQ, cq=CHORDQ[q], fl=curFlats(); const tn=nm(t,fl);
  const n=i=>spell(t,cq.lab[i],fl);
  const set=[[5,'1, 2 et 3'],[4,'2, 3 et 4'],[3,'3, 4 et 5'],[2,'4, 5 et 6']].find(x=>x[0]===S.strSet)[1];
  let h=`<h2>Triades de ${tn} ${cq.fr}</h2>`;
  h+=notesRow(t,cq.iv,cq.lab,fl);
  h+=`<p>Une triade, c'est l'accord réduit à ses trois notes, une par corde, ici sur les cordes ${set}. Les mêmes trois notes peuvent s'empiler dans trois ordres :</p>`;
  h+=`<p><b>Fondamental</b> : ${n(0)} en bas, puis ${n(1)}, puis ${n(2)}.<br><b>1er renversement</b> : ${n(1)} en bas, puis ${n(2)}, puis ${n(0)}.<br><b>2e renversement</b> : ${n(2)} en bas, puis ${n(0)}, puis ${n(1)}.</p>`;
  h+=`<p>Les trois formes se suivent en montant le manche et recommencent 12 cases plus haut. Avec ${'les'} trois, tu as toujours un ${tn}${cq.suf} à moins de deux cases de ta main.</p>`;
  if(q==='aug') h+=`<p>L'accord augmenté est symétrique (tierces majeures empilées) : ses trois renversements ont la même forme, décalée de 4 cases.</p>`;
  return h;
}
function bothNote(){ const cq=CHORDQ[S.triQ]; return `<p><b>Et les sixtes.</b> Dans le 1er et le 2e renversement, les deux notes extérieures (cerclées de blanc, cordes ${SIX_PAIRS[S.strSet]}) forment une sixte : ${cq.lab[1]} sous ${cq.lab[0]}, puis ${cq.lab[2]} sous ${cq.lab[1]}. Sans la note du milieu, la triade devient une sixte. Le fondamental n'en a pas : ses notes extérieures, ${cq.lab[0]} et ${cq.lab[2]}, forment une quinte. Sur 12 cases, tu as donc trois triades mais seulement deux sixtes.</p>`; }
function explainScaleTriades(){
  const t=S.t, fl=curFlats(), tn=nm(t,fl), sc=SCALES[S.sixKey], h=HARMO[S.sixKey], kn=S.sixKey==='maj'?'majeure':'mineure', inv=+triInv();
  const set=[[5,'1, 2 et 3'],[4,'2, 3 et 4'],[3,'3, 4 et 5'],[2,'4, 5 et 6']].find(x=>x[0]===S.strSet)[1];
  let x=`<h2>Triades de la gamme ${kn} de ${tn}</h2>`;
  x+=notesRow(t,sc.iv,sc.lab,fl);
  x+=`<p>Sur chaque note de la gamme, on empile une note sur deux : on obtient sept accords qui n'utilisent que les notes de la gamme. Ici, toutes en ${['position fondamentale','1er renversement','2e renversement'][inv]}, sur les cordes ${set}.</p>`;
  x+=`<p>${h.rom.map((r,d)=>`<b>${r}</b> ${spell(t,sc.lab[d],fl)}${CHORDQ[h.q[d]].suf}`).join(', ')}.</p>`;
  x+=`<p><b>Lire le dessin.</b> Sur chaque forme, les degrés sont comptés depuis la fondamentale de son accord : le 1 en rouge est la fondamentale de ${tn}${S.sixKey==='min'?'m':''}, puis celle de l'accord suivant, etc. Le chiffre romain sous le manche dit lequel ; le ${h.rom[0]} est en jaune. En gardant le même renversement, la forme ne change qu'entre majeur, mineur et diminué : tu montes la gamme accord par accord.</p>`;
  if(S.triView==='both') x+=inv?`<p><b>Et les sixtes.</b> Les deux notes extérieures (cerclées de blanc, cordes ${SIX_PAIRS[S.strSet]}) forment une sixte : enlève la note du milieu et tu obtiens les sixtes de la gamme.</p>`:`<p><b>Et les sixtes.</b> En position fondamentale, les notes extérieures forment une quinte, pas une sixte. Choisis le 1er ou le 2e renversement pour les voir.</p>`;
  return x;
}
function sideTriades(){
  return `<h3>À quoi ça sert</h3><p>Accompagner sans barré : sur les cordes aiguës, une triade sonne clair et laisse de la place au bassiste ou à une deuxième guitare.</p><p>Relier aux barrés : chaque triade est un morceau d'un barré. Les notes pâles montrent l'accord entier, tu vois de quelle forme la triade est extraite.</p><p>Exercice : sur une grille, garde les cordes 1 2 3 et choisis pour chaque accord la triade la plus proche de la précédente. Ta main bouge de deux cases au plus, et ça sonne comme un vrai guitariste rythmique.</p>`;
}
function explainSixtes(){
  const t=S.t, fl=curFlats(), tn=nm(t,fl), s0=S.strSet-2, pair=SIX_PAIRS[S.strSet], hi=6-(s0+2), lo=6-s0;
  if(sixScale()){
    const sc=SCALES[S.sixKey], kn=S.sixKey==='maj'?'majeure':'mineure';
    let h=`<h2>Sixtes de la gamme ${kn} de ${tn}</h2>`;
    h+=notesRow(t,sc.iv,sc.lab,fl);
    h+=`<p>Chaque note de la gamme, sur la corde ${lo}, jouée avec la note de la gamme une sixte au-dessus, sur la corde ${hi}. Tu montes la gamme par paires, une corde sautée entre les deux : c'est le son des guitares soul, R&B et country.</p>`;
    const q=sc.iv.map((x,i)=>mod(sc.iv[(i+5)%7]-x,12));
    h+=`<p><b>Deux dessins seulement.</b> Sixte majeure : note aiguë ${sixShape(9,s0)}. Sixte mineure : ${sixShape(8,s0)}. Dans la gamme ${kn}, en partant de ${tn} : ${sc.lab.map((l,i)=>`${l} ${q[i]===9?'M':'m'}`).join(', ')}.</p>`;
    h+=`<p>Les paires qui partent de ${sc.lab[2]} et de 5 contiennent deux notes de l'accord de ${tn} : ce sont les sixtes de l'accord, à viser pour finir une phrase.</p>`;
    return h;
  }
  const q=S.triQ, cq=CHORDQ[q]; const n=i=>spell(t,cq.lab[i],fl);
  const q1=SIX_NAME[mod(cq.iv[0]-cq.iv[1],12)], q2=SIX_NAME[mod(cq.iv[1]-cq.iv[2],12)];
  let h=`<h2>Sixtes de ${tn} ${cq.fr}</h2>`;
  h+=notesRow(t,cq.iv,cq.lab,fl);
  h+=`<p>Une sixte, ce sont deux notes sur deux cordes séparées par une corde sautée, ici les cordes ${pair}. Dans un accord, deux paires sonnent en sixte :</p>`;
  h+=`<p><b>${cq.lab[1]} en bas</b> : ${n(1)} sous ${n(0)}, ${q1} (note aiguë ${sixShape(mod(cq.iv[0]-cq.iv[1],12),s0)}).<br><b>${cq.lab[2]} en bas</b> : ${n(2)} sous ${n(1)}, ${q2} (note aiguë ${sixShape(mod(cq.iv[1]-cq.iv[2],12),s0)}).</p>`;
  h+=`<p><b>Le lien avec les triades.</b> Prends le 1er ou le 2e renversement sur les cordes ${({5:'1 2 3',4:'2 3 4',3:'3 4 5',2:'4 5 6'})[S.strSet]} et enlève la note du milieu : il reste une sixte. Le fondamental, lui, n'en donne pas : ses notes extérieures forment une quinte. Choisis « Les deux » pour le voir.</p>`;
  return h;
}
function sideSixtes(){
  return `<h3>À quoi ça sert</h3><p>Deux notes au lieu de trois : plus léger qu'une triade, plus plein qu'une note seule. Parfait pour remplir entre deux phrases de chant ou doubler une mélodie.</p><p>Le geste typique : glisser vers la sixte de l'accord depuis une case en dessous, ou passer d'une sixte de l'accord à l'autre en montant le manche.</p><p>Exercice : monte et descends la gamme en sixtes sur les cordes 1 et 3 (Sixtes, Toute la gamme). Puis, sur une grille, joue pour chaque accord la sixte la plus proche de la précédente, comme pour enchaîner les triades.</p>`;
}
function explainCaged(){
  const t=S.t, q=S.cgQ, cq=CHORDQ[q], fl=curFlats(); const tn=nm(t,fl);
  const seq=cagedShapes(t,q).filter((x,i,a)=>a.findIndex(y=>y.k===x.k)===i);
  let h=`<h2>CAGED en ${tn} ${cq.fr}</h2>`;
  h+=notesRow(t,cq.iv,cq.lab,fl);
  h+=`<p>Les cinq accords ouverts Do, La, Sol, Mi et Ré (C, A, G, E, D) sont cinq dessins du même accord. Déplacés le long du manche, ils s'enchaînent toujours dans l'ordre C, A, G, E, D, puis recommencent : chaque forme partage ses notes du bord aigu avec la suivante.</p>`;
  h+=`<p>En ${tn}${cq.suf}, en partant du grave : ${seq.map(x=>`<b>${x.k}</b> case ${x.b}`).join(', ')}.</p>`;
  if(S.cgShape!=='all'){ const sh=CAGED[S.cgShape]; const x=seq.find(y=>y.k===S.cgShape);
    h+=`<p><b>Forme ${S.cgShape}.</b> Tonique sur la corde ${6-sh.rs}${x?`, sillet virtuel case ${x.b}`:''}. ${S.cgScale!=='none'&&S._cgForm!=null?`La ${S.cgScale==='penta'?'penta':'gamme'} autour correspond à la position ${S._cgForm+1} de l'onglet Gammes : l'accord (notes cerclées de blanc) est le squelette, la gamme l'habille.`:''}</p>`; }
  return h;
}
function sideCaged(){
  return `<h3>À quoi ça sert</h3><p>Pour chaque accord, tu sais où il se trouve dans n'importe quelle zone du manche. Et comme chaque forme d'accord a sa forme de gamme autour, tu peux improviser dans une zone en visant l'accord qui sonne.</p><p>Les barrés de l'onglet Barrés sont les formes E et A. Les formes C, G et D se jouent souvent partiellement, sur trois ou quatre cordes : c'est là que les triades prennent le relais.</p><p>Exercice : joue un ${'accord'} dans les cinq formes, du grave à l'aigu et retour, sans t'arrêter. Puis fais pareil avec la penta autour de chaque forme.</p>`;
}
function explainGrille(){
  const {ch,cq,nb,scKey}=gridInfo; const fl=curFlats(); const h0=HARMO[S.keyMode]; const prog=PROGS[S.keyMode][S.prog];
  let h=`<h2>Grille en ${nm(S.t,fl)} ${S.keyMode==='min'?'mineur':'majeur'}</h2>`;
  h+='<div class="chords" id="chordBtns">'+prog.d.map((d,i)=>{ const r=mod(S.t+h0.iv[d],12); const q=h0.q[d]; return `<button type="button" class="chord" data-i="${i}" aria-pressed="${i===S.ci}"><b>${nm(r,fl)}${CHORDQ[q].suf}</b><span>${h0.rom[d]}</span></button>`; }).join('')+'</div>';
  h+=`<div class="row"><button type="button" class="btn primary" id="playBtn">${S.playing?'■ Arrêter':'▶ Faire défiler'}</button><label class="chk" for="bpm">Tempo <input type="number" id="bpm" min="40" max="200" step="2" value="${S.bpm}"></label><span class="beats" id="beats"><i></i><i></i><i></i><i></i></span><span class="hint">4 temps par accord</span></div>`;
  const third=spell(ch.root,cq.lab[1],fl);
  h+=`<p><b>Sur ${nm(ch.root,fl)}${cq.suf}</b> (${ch.rom}) : les grosses pastilles colorées dans ta position sont les notes de l'accord. Vise-les sur les temps forts, surtout la tierce ${third} (ambre) : c'est elle qui dit majeur ou mineur. Les pastilles claires sont les autres notes de la ${SCALES[scKey].short}, pour circuler entre deux notes cibles.</p>`;
  if(nb) h+=`<p>Le barré le plus proche : ${SHAPES[nb.sk].name.replace('Forme','forme')} case ${nb.r}. Les anneaux montrent les mêmes notes d'accord ailleurs sur le manche.</p>`;
  else if(S.showBarre && ch.q==='dim') h+=`<p>Accord diminué : pas de barré classique ici, les trois notes suffisent pour viser.</p>`;
  return h;
}
function sideGrille(){
  const h0=HARMO[S.keyMode]; const fl=curFlats();
  let h=`<h3>Les accords de la tonalité</h3><div class="harmo">`+h0.iv.map((i,k)=>`<span>${h0.rom[k]} ${nm(S.t+i,fl)}${CHORDQ[h0.q[k]].suf}</span>`).join('')+'</div>';
  h+=`<p>Tous ces accords sont construits avec les notes de la gamme. Tu peux donc rester dans la même position pendant toute la grille : la gamme ne change pas, seules les notes cibles se déplacent.</p>`;
  h+=`<p>Exercice : une seule note par accord, la tierce, puis la quinte, puis la tonique. Quand ça devient naturel, ajoute deux ou trois notes de passage.</p>`;
  return h;
}

/* ---------- Rendu ---------- */
function renderLegend(){
  const L=document.getElementById('legend');
  let h=`<span><i style="background:var(--r1)"></i>1, tonique</span><span><i style="background:var(--r3)"></i>3 ou ♭3, tierce</span><span><i style="background:var(--r5)"></i>5, quinte</span>`+(boardHas7?`<span><i style="background:var(--r7)"></i>7 ou ♭7, septième</span>`:'')+`<span><i style="background:var(--rx); border:1px solid var(--line)"></i>autres notes</span>`;
  if(S.tab==='gammes'&&SCALES[S.scale].blue) h+=`<span><i style="background:#3d7bf2"></i>blue note</span>`;
  if(S.tab==='gammes'&&['♭5','♯5'].some(x=>SCALES[S.scale].lab.includes(x)&&!(SCALES[S.scale].blue||[]).includes(x))) h+=`<span><i style="background:#8b7bd8"></i>♭5 ou ♯5</span>`;
  if(S.tab==='gammes'&&SCALES[S.scale].iv.length>5&&pentaOf(S.t,SCALES[S.scale].iv)&&S.view==='pos'&&S.markExtra) h+=`<span><i class="ring"></i>ajoutée à la penta</span>`;
  if(S.tab==='gammes'&&S.view==='one') h+=`<span><i class="pill">T</i>ton, 2 cases</span><span><i class="pill half">½</i>demi-ton, 1 case</span>`;
  if(S.tab==='gammes'&&segsShown) h+=`<span><i class="bar" style="background:#e5683e"></i>rectangle</span><span><i class="bar" style="background:#8197d6"></i>pile</span><span><i class="bar dash"></i>décalage entre Sol et Si</span>`;
  if(S.tab==='grille') h+=`<span><i style="background:none;border:2.5px solid var(--r1)"></i>note d'accord hors position</span>`;
  if(S.tab==='grille'&&gridInfo.ch&&gridInfo.ch.q==='dim') h+=`<span><i style="background:#8b7bd8"></i>♭5</span>`;
  if(S.tab==='triades'&&fromScale()&&S.triView!=='six') h+=`<span><i style="background:#8b7bd8"></i>♭5 de l'accord diminué</span>`;
  if(S.tab==='triades'&&!fromScale()&&(S.triQ==='dim'||S.triQ==='aug')) h+=`<span><i style="background:#8b7bd8"></i>${S.triQ==='dim'?'♭5':'♯5'}</span>`;
  if(S.tab==='apprendre') h+=(S.ch==='ore'&&SCALES[S.earScale].blue?`<span><i style="background:#3d7bf2"></i>blue note</span>`:'')+(['cou','ana','ent','ten','enc'].includes(S.ch)?`<span><i style="background:none;border:2.5px solid var(--r1)"></i>${S.ch==='ten'?'accord de résolution (I)':S.ch==='enc'?'accord précédent':'même note ailleurs'}</span>`:'')+(['cou','ana','ent'].includes(S.ch)?`<span><i style="background:none;border:2.4px solid var(--muted)"></i>barré</span>`:'')+(S.ch==='int'||S.ch==='oct'?`<span>Clique sur une case pour changer de note</span>`:'');
  if(S.tab==='caged'&&S.cgShape!=='all'&&S.cgScale!=='none') h+=`<span><i style="background:none;border:2.4px solid var(--muted)"></i>note de l'accord</span>`;
  if(S.tab==='triades'&&S.triView==='tri'&&!fromScale()) h+=`<span>Fond., 1er R, 2e R : renversement de chaque forme</span>`;
  if(S.tab==='triades'&&S.triView!=='six'&&fromScale()) h+=`<span>I, ii, iii… : degré de l'accord dans la gamme, degrés comptés depuis sa fondamentale</span>`;
  if(S.tab==='triades'&&S.triView==='both') h+=`<span><i class="six-ring"></i>les deux notes de la sixte</span><span>6te M, 6te m : sixte majeure, mineure</span>`;
  if(S.tab==='triades'&&S.triView==='six') h+=`<span>6te M, 6te m : sixte majeure, mineure</span>`;
  if(S.tab==='paires'){ if(S.lnMode==='arp'&&S.lnType==='m7b5') h+=`<span><i style="background:#8b7bd8"></i>♭5</span>`; if(S.lnMode==='rel') h+=`<span><i class="bar" style="background:#f3ead6;border:1px solid var(--line)"></i>${laneChord(laneInfo.groups[0],curFlats())}</span><span><i class="bar" style="background:#ffd35c"></i>${laneChord(laneInfo.groups[1],curFlats())}</span>`; h+=LANE_COL.map((c,l)=>`<span><i class="bar" style="background:${c};height:12px"></i>voie ${l+1}, cordes ${LANE_NAMES[l]}</span>`).join(''); }
  L.innerHTML=h;
}
function renderStatus(){
  const st=document.getElementById('status'); const fl=curFlats();
  if(S.tab==='gammes'){ const sc=SCALES[S.scale]; const v=({pos:`Position ${S.pat+1}`,diag:`Diagonale ${S.pat+1}`,shape:'Rectangles et piles',pair:`Cordes ${6-S.pairS} et ${5-S.pairS}`,one:`Corde ${6-S.oneS}`,all:'Manche entier'})[S.view]; st.innerHTML=`${sc.name} en ${nm(S.t,fl)}<small>${v}</small>`; }
  else if(S.tab==='apprendre'){ st.innerHTML=`${CHAPTERS.find(c=>c[0]===S.ch)[1].replace(/^\d+\. /,'')}<small>Apprendre, chapitre ${CHAPTERS.findIndex(c=>c[0]===S.ch)+1} sur ${CHAPTERS.length}</small>`; }
  else if(S.tab==='paires'){ const T=LANE_T[S.lnType]; st.innerHTML=S.lnMode==='arp'?`${nm(S.t,fl)} ${T.fr}<small>par paires de cordes, départ sur ${T.lab[S.lnK]}</small>`:`${laneInfo.groups.filter((g,i)=>S.lnMode==='chain'||i<2).map(g=>laneChord(g,fl)).join(S.lnMode==='chain'?', ':' et ')}<small>par paires de cordes, ${S.lnMode==='chain'?'un accord par voie':'deux relatives'}</small>`; }
  else if(S.tab==='caged'){ st.innerHTML=`${nm(S.t,fl)} ${CHORDQ[S.cgQ].fr}<small>CAGED, ${S.cgShape==='all'?'les 5 formes':'forme '+S.cgShape}</small>`; }
  else if(S.tab==='triades'&&sixScale()){ st.innerHTML=`Gamme ${S.sixKey==='maj'?'majeure':'mineure'} de ${nm(S.t,fl)}<small>sixtes, cordes ${SIX_PAIRS[S.strSet]}</small>`; }
  else if(S.tab==='triades'&&fromScale()){ st.innerHTML=`Gamme ${S.sixKey==='maj'?'majeure':'mineure'} de ${nm(S.t,fl)}<small>${S.triView==='both'?'triades et sixtes':'triades'}, cordes ${({5:'1 2 3',4:'2 3 4',3:'3 4 5',2:'4 5 6'})[S.strSet]}, ${INV_NAMES[+triInv()].toLowerCase()}</small>`; }
  else if(S.tab==='triades'&&S.triView==='six'){ const lab=CHORDQ[S.triQ].lab, iv=sixInv(); st.innerHTML=`${nm(S.t,fl)} ${CHORDQ[S.triQ].fr}<small>sixtes, cordes ${SIX_PAIRS[S.strSet]}${iv==='all'?'':`, ${lab[+iv]} en bas`}</small>`; }
  else if(S.tab==='triades'){ st.innerHTML=`${nm(S.t,fl)} ${CHORDQ[S.triQ].fr}<small>${S.triView==='both'?'triades et sixtes':'triades'}, cordes ${({5:'1 2 3',4:'2 3 4',3:'3 4 5',2:'4 5 6'})[S.strSet]}${triInv()==='all'?'':', '+INV_NAMES[+triInv()].toLowerCase()}</small>`; }
  else if(S.tab==='barres'){ st.innerHTML=`${nm(S.t,fl)} ${CHORDQ[S.cq].fr}<small>${S.shape==='both'?'formes de Mi et de La':SHAPES[S.shape].name}</small>`; }
  else { const {ch,cq}=gridInfo; st.innerHTML=`${nm(ch.root,fl)}${cq.suf}<small>${ch.rom} en ${nm(S.t,fl)} ${S.keyMode==='min'?'mineur':'majeur'}, position ${S.box+1}</small>`; }
}
function renderRef(){
  const tb=document.getElementById('refTable'); const fr=[3,5,7,8,10,12];
  let h='<tr><th>Case</th>'+fr.map(f=>`<th>${f}</th>`).join('')+'</tr>';
  h+='<tr><th>Corde 6</th>'+fr.map(f=>`<td>${nm(4+f,true)}</td>`).join('')+'</tr>';
  h+='<tr><th>Corde 5</th>'+fr.map(f=>`<td>${nm(9+f,true)}</td>`).join('')+'</tr>';
  tb.innerHTML=h;
}
function render(){
  document.querySelectorAll('.tab').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.tab===S.tab)));
  const root=document.documentElement; if(root) root.dataset.tab=S.tab;
  renderTools(); if(S.tab==='outils') return;
  if(S.tab==='apprendre') buildLearn(); else if(S.tab==='gammes') buildGammes(); else if(S.tab==='barres') buildBarres(); else if(S.tab==='triades') buildTriades(); else if(S.tab==='caged') buildCaged(); else if(S.tab==='paires') buildPaires(); else buildGrille();
  renderKeys(); renderCtx(); renderDisp(); renderStatus(); renderLegend(); renderRef();
  document.getElementById('keys').style.display=(S.tab==='apprendre'&&['ana','ent','enc'].includes(S.ch))?'none':'';
  const ex=document.getElementById('explain'), sd=document.getElementById('side');
  if(S.tab==='gammes'){ ex.innerHTML=explainGammes(); sd.innerHTML=sideGammes(); wireRuler(); }
  else if(S.tab==='barres'){ ex.innerHTML=explainBarres(); sd.innerHTML=sideBarres(); }
  else if(S.tab==='triades'){ ex.innerHTML=S.triView==='six'?explainSixtes():fromScale()?explainScaleTriades():S.triView==='both'?explainTriades()+bothNote():explainTriades(); sd.innerHTML=S.triView==='tri'?sideTriades():sideSixtes(); }
  else if(S.tab==='paires'){ ex.innerHTML=explainPaires(); sd.innerHTML=sidePaires(); wirePaires(); }
  else if(S.tab==='caged'){ ex.innerHTML=explainCaged(); sd.innerHTML=sideCaged(); }
  else if(S.tab==='apprendre'){ ex.innerHTML=explainLearn(); sd.innerHTML=sideLearn(); wireLearn(); }
  else { ex.innerHTML=explainGrille(); sd.innerHTML=sideGrille(); wireGrille(); }
  updateBeats();
}
function wireGrille(){
  document.querySelectorAll('#chordBtns .chord').forEach(b=>b.addEventListener('click',()=>{ set({ci:+b.dataset.i}); strumCurrent(); }));
  document.getElementById('playBtn').addEventListener('click',()=>{ S.playing?stopPlay():startPlay(); render(); });
  const bpm=document.getElementById('bpm'); bpm.addEventListener('change',()=>{ const v=Math.max(40,Math.min(200,+bpm.value||80)); S.bpm=v; bpm.value=v; });
}
function updateBeats(){ const b=document.querySelectorAll('#beats i'); b.forEach((x,i)=>x.classList.toggle('on',S.playing&&mod(S.beat,4)===i)); }

/* ---------- Son (vraies guitares enregistrées note par note, dossier sons/) ---------- */
// frets : une prise par corde (de la grave à l'aiguë) et par case, jusqu'à la case indiquée ; keys : prises par hauteur (MIDI), deux par note (a, b)
const GUITARS={
  electrique:{n:'Électrique', keys:Array.from({length:47},(_,i)=>40+i)},
  classique:{n:'Classique', frets:[19,19,18,18,19,19]},
  acier:{n:'Acier', keys:[40,42,45,48,51,54,57,60,63,66,69,72,75,78,81,84]}
};
try{ const g=localStorage.getItem('guitare'); if(GUITARS[g]) S.guit=g; }catch(e){}
let AC=null, OUT=null;
function ac(){ if(!AC){ const C=window.AudioContext||window.webkitAudioContext; if(!C) return null; AC=new C({latencyHint:'interactive'}); OUT=guitarOut(AC); } if(AC.state==='suspended') AC.resume(); return AC; }
// Sortie commune : le son direct et une petite pièce (premiers échos sur les murs, puis une fin de réverbération qui s'assombrit)
function guitarOut(ctx){
  const bus=ctx.createGain(), rev=ctx.createConvolver(), wet=ctx.createGain(), sr=ctx.sampleRate, n=Math.floor(sr*.8), ir=ctx.createBuffer(2,n,sr);
  let seed=7; const rnd=()=>{ seed=(seed*16807)%2147483647; return seed/1073741823.5-1; };
  const walls=[[.0071,.62,.0083,.55],[.0127,.5,.0113,.54],[.0189,-.4,.0207,.42],[.0263,.34,.0241,-.36],[.0347,.27,.0371,.25],[.0452,-.2,.0431,.22]];
  for(let c=0;c<2;c++){
    const d=ir.getChannelData(c);
    walls.forEach(w=>{ const p=Math.floor(w[c*2]*sr), g=w[c*2+1]; for(let i=0;i<24;i++) d[p+i]+=g*.3*Math.exp(-i/4); });
    let lo=0, y=0; for(let i=Math.floor(.012*sr);i<n;i++){ const t=i/sr, k=.45*Math.exp(-t*5)+.05; y+=k*(rnd()-y); lo+=.012*(y-lo); d[i]+=(y-lo)*.16*Math.min(1,(t-.012)/.03)*Math.exp(-t*8.5); }
  }
  rev.normalize=false; rev.buffer=ir; wet.gain.value=.045; bus.gain.value=1;
  bus.connect(ctx.destination); bus.connect(rev); rev.connect(wet); wet.connect(ctx.destination); return bus;
}
function guitarFiles(id){ const g=GUITARS[id], L=[]; if(g.frets) g.frets.forEach((m,s)=>{ for(let f=0;f<=m;f++) L.push(s+'-'+f); }); else g.keys.forEach(k=>L.push(k+'a',k+'b')); return L; }
// Chargement et décodage avant le premier clic, sans attendre l'autorisation de jouer du son
function loadGuitar(id){
  const g=GUITARS[id]; if(g.loading) return g.loading;
  const O=window.OfflineAudioContext||window.webkitOfflineAudioContext, dec=new O(1,1,44100), bank=g.part=g.part||{}, todo=guitarFiles(id).filter(f=>!bank[f]);
  const one=f=>fetch(`sons/${id}/${f}.mp3`).then(r=>{ if(!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
    .then(a=>new Promise((ok,ko)=>dec.decodeAudioData(a,ok,ko))).then(buf=>{
      // le MP3 ajoute un court silence au début : on repère l'attaque pour jouer pile dans le temps
      const d=buf.getChannelData(0), n=Math.min(d.length,Math.floor(buf.sampleRate*.3)); let mx=0, on=0; for(let i=0;i<n;i++) mx=Math.max(mx,Math.abs(d[i])); while(on<n&&Math.abs(d[on])<mx*.12) on++;
      bank[f]={buf, on:on/buf.sampleRate}; });
  const worker=()=>todo.length?one(todo.shift()).then(worker):null;
  g.loading=Promise.all(Array.from({length:8},worker)).then(()=>{ g.bank=bank; }); g.loading.catch(()=>{ g.loading=null; }); // en cas d'échec, le prochain clic réessaie
  return g.loading;
}
function guitarReady(){ return !!GUITARS[S.guit].bank; }
// Prise à jouer et rapport de vitesse pour une corde et une case
function takeFor(s,midi){
  const g=GUITARS[S.guit]; if(g.frets){ const f=Math.max(0,Math.min(midi-OPEN[s],g.frets[s])); return {k:g.bank[s+'-'+f], r:Math.pow(2,(midi-OPEN[s]-f)/12)}; }
  const k=g.keys.reduce((a,b)=>Math.abs(b-midi)<Math.abs(a-midi)?b:a); g.turn=!g.turn; return {k:g.bank[k+(g.turn?'a':'b')], r:Math.pow(2,(midi-k)/12)};
}
// Corde la plus naturelle quand la position n'est pas donnée : la plus aiguë qui contient la note
function autoString(m){ for(let s=5;s>0;s--) if(OPEN[s]<=m) return s; return 0; }
// Répartit un accord sur des cordes différentes, en partant de l'aigu
function spread(ms){ let top=6; return ms.slice().sort((a,b)=>b-a).map(m=>{ let s=Math.min(top-1,autoString(m)); if(s<0) s=autoString(m); top=s; return {m,s}; }).reverse(); }
// Notes en cours ou prévues, corde par corde : une corde ne sonne qu'une fois à la fois
const ringing=[[],[],[],[],[],[]];
function damp(v,t,tau){ const g=v.g.gain; g.cancelScheduledValues(t); g.setTargetAtTime(0,t,tau); v.src.stop(t+tau*9); v.end=t+tau*9; }
function hush(){ if(!AC) return; const t=AC.currentTime; ringing.forEach(L=>{ L.forEach(v=>{ if(v.t>t){ try{ v.src.stop(0); }catch(e){} } else if(v.end>t) damp(v,t,.03); }); L.length=0; }); }
// hold : durée avant que le doigt relâche la corde ; sans elle, la note résonne jusqu'au bout. s : corde (0 = Mi grave)
function pluck(midi,when,gain,hold,s,tune){ try{ const ctx=ac(); if(!ctx) return;
    if(!guitarReady()){ const asked=Date.now(); loadGuitar(S.guit).then(()=>{ if(Date.now()-asked<6000) pluck(midi,when,gain,hold,s,tune); },()=>{}); return; }
    if(s===undefined||midi<OPEN[s]) s=autoString(midi);
    const take=takeFor(s,midi), k=take.k, r=take.r*(tune||1), t=ctx.currentTime+.015+(when||0), pre=Math.min(.012,k.on/r), src=ctx.createBufferSource(), g=ctx.createGain(), lp=ctx.createBiquadFilter();
    const force=.88+Math.random()*.2; // jamais deux coups identiques : un coup plus doux est aussi plus sombre
    src.buffer=k.buf; src.playbackRate.value=r; lp.type='lowpass'; lp.Q.value=.5; lp.frequency.value=4200+9000*Math.pow(force*Math.min(1,(gain||.5)/.5),2);
    g.gain.setValueAtTime((gain||.5)*1.5*force,t-pre); src.connect(lp); lp.connect(g); g.connect(OUT); src.start(t-pre,Math.max(0,k.on-pre*r));
    const L=ringing[s]=ringing[s].filter(v=>v.end>ctx.currentTime), v={src,g,t,end:t+k.buf.duration/r};
    L.forEach(o=>{ if(t-o.t>.1&&o.end>t) damp(o,t-.006,.006); }); // deux notes frappées ensemble ne se coupent pas
    if(hold){ g.gain.setTargetAtTime(0,t+hold,midi<52?.05:.035); src.stop(t+hold+.5); v.end=t+hold+.5; }
    L.push(v); }catch(e){} }
function setGuitar(id){ try{ localStorage.setItem('guitare',id); }catch(e){} stopPlay(); stopLearn(); hush(); set({guit:id}); [0,2,2,1,0,0].forEach((f,s)=>pluck(OPEN[s]+f,s*.16,.42,2.6-s*.16,s)); }
function tick(accent,when){ try{ const ctx=ac(); if(!ctx) return; const t=ctx.currentTime+.015+(when||0), o=ctx.createOscillator(), g=ctx.createGain(); o.frequency.value=accent?1600:1100; g.gain.setValueAtTime(accent?.16:.09,t); g.gain.exponentialRampToValueAtTime(.0001,t+.05); o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t+.06); }catch(e){} }
function playPattern(){
  hush();
  if(S.tab==='caged'){ (S._cg||[]).forEach((sh,gi)=>sh.notes.slice().sort((a,b)=>a.s-b.s).forEach((n,i)=>pluck(n.m,gi*1.3+i*.028,.4,1.24,n.s))); return; }
  if(S.tab==='triades'&&S._triSeq){ const p=S._tri||[]; p.concat(p.slice(0,-1).reverse()).forEach((sh,gi)=>sh.notes.forEach((n,i)=>pluck(n.m,gi*.55+i*.022,.42,.52,n.s))); return; }
  if(S.tab==='triades'){ (S._tri||[]).slice(0,9).forEach((sh,gi)=>sh.notes.forEach((n,i)=>pluck(n.m,gi*.85+i*.028,.42,.81,n.s))); return; }
  if(S.tab==='barres'){
    const groups=S.shape==='both'?['E','A']:[S.shape];
    groups.forEach((sk,gi)=>{ shapeNotes(S.t,S.cq,sk,barreRoot(S.t,sk)).filter(n=>!n.muted).forEach((n,i)=>pluck(OPEN[n.s]+n.f,gi*1.9+i*.03,.4,1.85,n.s)); });
    return;
  }
  let ns;
  if(S.view==='all'){ const sc=SCALES[S.scale]; const b=40+mod(S.t-4,12); ns=sc.iv.map(i=>b+i).concat([b+12]).map(m=>({m,s:autoString(m)})); }
  else { const by=new Map(); lastPattern.forEach(n=>{ const m=OPEN[n.s]+n.f; if(!by.has(m)||n.s<by.get(m).s) by.set(m,{m,s:n.s}); }); ns=[...by.values()].sort((a,b)=>a.m-b.m).slice(0,24); }
  playLine(ns.concat(ns.slice(0,-1).reverse()),.27);
}
// Une mélodie jouée par une seule main : le doigt tient jusqu'à la note suivante, coup appuyé sur le temps, léger flottement
function playLine(ns,step){ ns.forEach((n,i)=>pluck(n.m,i*step+(i?(Math.random()-.5)*.012:0),i%2?.43:.5,i===ns.length-1?1.6:ns[i+1].s===n.s?step+.1:step+.03,n.s)); }
function strumCurrent(when){
  const {ch,nb}=gridInfo; if(!ch) return;
  if(nb){ shapeNotes(ch.root,ch.q,nb.sk,nb.r).filter(n=>!n.muted).forEach((n,i)=>pluck(OPEN[n.s]+n.f,(when||0)+i*.028,.36,240/S.bpm*.95,n.s)); }
  else { const b=48+mod(ch.root,12); strum(CHORDQ[ch.q].iv.map(i=>b+i),when,.36,240/S.bpm*.95); }
}
let timer=null;
const AHEAD=.09; let stepNext=0;
function startPlay(){ ac(); S.playing=true; S.beat=-1; stepNext=performance.now(); step(); }
function stopPlay(){ stopLane(); S.playing=false; S.beat=-1; if(timer){clearTimeout(timer); timer=null;} }
function step(){
  if(!S.playing) return;
  S.beat++;
  if(S.beat>0 && S.beat%4===0){ S.ci=(S.ci+1)%PROGS[S.keyMode][S.prog].d.length; render(); }
  const when=Math.max(0,(stepNext-performance.now())/1000+AHEAD);
  if(S.beat%4===0) strumCurrent(when);
  tick(S.beat%4===0,when); updateBeats();
  stepNext=Math.max(stepNext+60000/S.bpm,performance.now()-200); timer=setTimeout(step,Math.max(0,stepNext-performance.now()));
}

/* ---------- Apprendre ---------- */
const CHAPTERS=[['int','1. Intervalles'],['oct','2. Octaves'],['acc','3. Construire les accords'],['cou','4. Accord, arpège, gamme'],['ten','5. Tension et résolution'],['ore',"6. À l'oreille"],['ana','7. Analyser une grille'],['ent',"8. S'entraîner"],['enc','9. Enchaîner les triades']];
const INT=['1','♭2','2','♭3','3','4','♭5','5','♭6','6','♭7','7'];
const INT_NAME=['unisson','seconde mineure','seconde majeure','tierce mineure','tierce majeure','quarte juste','triton','quinte juste','sixte mineure','sixte majeure','septième mineure','septième majeure'];
const INT_SHAPE=['la note elle-même','même corde, 1 case plus loin','même corde, 2 cases plus loin','corde suivante, 2 cases en arrière','corde suivante, 1 case en arrière','corde suivante, même case','corde suivante, 1 case plus loin','corde suivante, 2 cases plus loin','2 cordes plus loin, 2 cases en arrière','2 cordes plus loin, 1 case en arrière','2 cordes plus loin, même case','2 cordes plus loin, 1 case plus loin'];
const IFILT={all:{n:'Les 12',iv:null},M:{n:'Accord majeur',iv:[0,4,7]},m:{n:'Accord mineur',iv:[0,3,7]},'7':{n:'Accord 7',iv:[0,4,7,10]},pmin:{n:'Penta mineure',iv:[0,3,5,7,10]},maj:{n:'Gamme majeure',iv:[0,2,4,5,7,9,11]}};
const DEG_COLOR={'1':'Repos total : la maison, la note où l\'on finit.','♭2':'Sombre et exotique : la couleur phrygienne.','2':'Suspendue, elle veut aller vers 1 ou vers 3.','♭3':'Triste, sombre : c\'est elle qui fait le mineur.','3':'Lumineuse, joyeuse : c\'est elle qui fait le majeur.','4':'Tendue sur l\'accord de tonique, elle veut descendre vers 3.','♭5':'Grinçante : la blue note, à glisser.','♯4':'Flottante, rêveuse : la couleur lydienne.','5':'Stable, solide : elle renforce la tonique.','♭6':'Dramatique, mélancolique.','6':'Douce, nostalgique : la couleur du dorien.','♭7':'Détendue, bluesy, rock : la couleur mixolydienne.','7':'Très tendue, elle veut monter d\'un demi-ton vers 1 : la sensible.'};
const CTYPES={M:{iv:[0,4,7],tri:'M',suf:''},m:{iv:[0,3,7],tri:'m',suf:'m'},dim:{iv:[0,3,6],tri:'dim',suf:'°'},aug:{iv:[0,4,8],tri:'aug',suf:'+'},'7':{iv:[0,4,7,10],tri:'M',suf:'7'},maj7:{iv:[0,4,7,11],tri:'M',suf:'maj7'},m7:{iv:[0,3,7,10],tri:'m',suf:'m7'},m7b5:{iv:[0,3,6,10],tri:'dim',suf:'m7♭5'},dim7:{iv:[0,3,6,9],tri:'dim',suf:'°7'},mM7:{iv:[0,3,7,11],tri:'m',suf:'m(maj7)'},sus4:{iv:[0,5,7],tri:'sus',suf:'sus4'},sus2:{iv:[0,2,7],tri:'sus',suf:'sus2'},'6':{iv:[0,4,7,9],tri:'M',suf:'6'},m6:{iv:[0,3,7,9],tri:'m',suf:'m6'},'5':{iv:[0,7],tri:'5',suf:'5'}};
function ivLab(type,i){ if(type==='aug'&&i===8) return '♯5'; if(type==='dim7'&&i===9) return '𝄫7'; return INT[i]; }
function lrole(lab){ return role(lab); }
function typeFromIv(ivs){ const k=ivs.join(','); for(const t in CTYPES) if(CTYPES[t].iv.join(',')===k) return t; return null; }
const SEV={maj:['maj7','m7','m7','maj7','7','m7','m7b5'],min:['m7','m7b5','maj7','m7','m7','maj7','7']};
const FUNC={maj:['R','D','R','D','T','R','T'],min:['R','D','R','D','T','D','T']};
const FUNC_NAME={R:'Repos',D:'Départ',T:'Tension'};
const FUNC_COL={R:'#14a38b',D:'#eea21b',T:'#e0393e'};
const ROMAN=['I','II','III','IV','V','VI','VII'];
const ROMAN_ABS=['I','♭II','II','♭III','III','IV','♯IV','V','♭VI','VI','♭VII','VII'];

/* état propre au parcours */
Object.assign(S,{ch:'int', lRoot:{s:0,f:5}, iFilt:'all', iWin:true, hKey:'maj', hDeg:0, hN:3, lBase:'penta', layers:{scale:true,arp:true,barre:true}, cad:0, tenShow:'both', earScale:'maj', earPick:null, quiz:null, quizScore:[0,0], progText:'Am F C G', aSel:0, loop:false, loopBeat:-1, bars:1, vlSet:5, vlIdx:0, defi:0});
let cellHook=null;

function learnKey(){ if(['ana','ent','enc'].includes(S.ch)){ const A=analysis(); return A?A.key:{t:S.t,mode:'maj'}; } return {t:S.t,mode:S.hKey}; }
function learnMinor(){ if(S.ch==='int'||S.ch==='oct') return false; return learnKey().mode==='min'; }

/* ----- analyse de grille ----- */
const LETTERS={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const SOLF={'do':0,'ré':2,'re':2,'mi':4,'fa':5,'sol':7,'la':9,'si':11};
const QRX=[[/^(m7b5|m7♭5|ø7?|min7b5|-7b5)$/,'m7b5'],[/^(dim7|°7|o7)$/,'dim7'],[/^(dim|°|o)$/,'dim'],[/^(mmaj7|m\(maj7\)|mM7)$/,'mM7'],[/^(maj7|M7|Δ7?|7M|maj9)$/,'maj7'],[/^(m7|min7|-7|m9|m11)$/,'m7'],[/^(7|9|13|7sus4)$/,'7'],[/^(m6)$/,'m6'],[/^(6|69)$/,'6'],[/^(m|min|-)$/,'m'],[/^(aug|\+|\+5)$/,'aug'],[/^sus4?$/,'sus4'],[/^sus2$/,'sus2'],[/^5$/,'5'],[/^(M|maj|add9)?$/,'M']];
function parseChord(tok){
  let m=tok.match(/^(do|ré|re|mi|fa|sol|la|si)/i), root, rest;
  if(m){ root=SOLF[m[1].toLowerCase()]; rest=tok.slice(m[1].length); }
  else { m=tok.match(/^([A-Ga-g])/); if(!m) return null; root=LETTERS[m[1].toUpperCase()]; rest=tok.slice(1); }
  let acc=0; if(/^[#♯]/.test(rest)){ root++; acc=1; rest=rest.slice(1); } else if(/^[b♭]/.test(rest)){ root--; acc=-1; rest=rest.slice(1); }
  rest=rest.split('/')[0];
  for(const [rx,t] of QRX) if(rx.test(rest)) return {root:mod(root,12), type:t, tok, acc};
  return null;
}
let anaCache={text:null,res:null};
function analysis(){
  if(anaCache.text===S.progText) return anaCache.res;
  const toks=S.progText.split(/[\s,;|]+|\s-\s/).filter(Boolean);
  const chords=toks.map(parseChord); const bad=toks.filter((t,i)=>!chords[i]);
  const cs=chords.filter(Boolean); let res=null;
  if(cs.length){
    let best=null;
    for(let t=0;t<12;t++) for(const mode of ['maj','min']){ const h=HARMO[mode]; let sc=0;
      cs.forEach(c=>{ const d=h.iv.indexOf(mod(c.root-t,12)); const tri=CTYPES[c.type].tri; if(d<0) return;
        if(tri===h.q[d]||['5','sus'].includes(tri)) sc+= (CTYPES[c.type].iv.length===4 && c.type!==SEV[mode][d] && !['6','m6'].includes(c.type)) ? 1.2 : 2;
        else if(mode==='min'&&d===4&&tri==='M') sc+=1.4; else sc+=.5; });
      const q0=CTYPES[cs[0].type].tri, ql=CTYPES[cs[cs.length-1].type].tri; const want=mode==='maj'?'M':'m';
      if(cs[0].root===t&&(q0===want||q0==='5')) sc+=1.5; if(cs[cs.length-1].root===t&&ql===want) sc+=1;
      if(!best||sc>best.sc) best={sc,t,mode}; }
    const key={t:best.t,mode:best.mode};
    res={key, chords:cs.map(c=>annotate(c,key)), bad};
  } else res={key:{t:S.t,mode:'maj'},chords:[],bad};
  anaCache={text:S.progText,res}; return res;
}
function chordName(c,fl){ return nm(c.root,c.acc===-1?true:(c.acc===1?false:fl))+CTYPES[c.type].suf; }
function annotate(c,key){
  const h=HARMO[key.mode], rel=mod(c.root-key.t,12), d=h.iv.indexOf(rel), ct=CTYPES[c.type], tri=ct.tri;
  const fl=flatsFor(key.t,key.mode==='min');
  let num=d>=0?ROMAN[d]:ROMAN_ABS[rel]; if(tri==='m'||tri==='dim') num=num.toLowerCase();
  if(c.type==='m7b5') num+='ø7'; else if(tri==='dim') num+='°'; if(c.type==='dim7') num+='7';
  if(['7','maj7','m7','mM7'].includes(c.type)) num+=ct.suf.replace(/^m/,'');
  if(c.type==='6'||c.type==='m6') num+='6';
  let status='ok', note='', func=d>=0?FUNC[key.mode][d]:null, scale=key.mode==='min'?'min':'maj';
  const diat=d>=0&&(tri===h.q[d]||['5','sus'].includes(tri));
  if(diat && ct.iv.length===4 && !['6','m6'].includes(c.type) && c.type!==SEV[key.mode][d]){
    status='col'; note= c.type==='7' ? 'Septième de dominante sur un degré qui n\'en a pas : couleur blues. La penta mineure ou le mixolydien de cet accord collent dessus.' : 'Septième inhabituelle pour ce degré : vise ses notes le temps de l\'accord.'; scale=c.type==='7'?'mix':scale; }
  else if(!diat){
    const target=mod(c.root+5,12), td=h.iv.indexOf(mod(target-key.t,12));
    if(key.mode==='min'&&d===4&&tri==='M'){ status='harm'; func='T'; note='V majeur emprunté à la mineure harmonique : sa tierce est la sensible (7), à un demi-ton de la tonique. Joue la mineure harmonique dessus, ou vise sa tierce.'; scale='hm'; }
    else if(key.mode==='min'&&tri==='M'&&rel===5){ status='emp'; func='D'; note='IV majeur dans une tonalité mineure : couleur dorienne (6 majeure). Le dorien de la tonique colle sur toute la grille.'; scale='dor'; }
    else if(tri==='M'&&td>0){ status='sec'; func='T'; note=`Dominante secondaire : c'est le V de ${nm(target,fl)}. Elle crée une tension qui se résout sur ${nm(target,fl)}. Vise sa tierce, qui monte d'un demi-ton vers ${nm(target,fl)}.`; scale='mix'; }
    else if(key.mode==='maj'&&((tri==='M'&&[3,8,10].includes(rel))||(tri==='m'&&rel===5))){ status='emp'; func=rel===10||rel===5?'D':'R'; note='Emprunt au mineur parallèle : couleur plus sombre. La gamme mineure de la tonique colle sur cet accord.'; scale='minpar'; }
    else { status='hors'; note='Hors tonalité : le temps de cet accord, vise ses propres notes (1, 3, 5).'; scale='arp'; }
  }
  return {...c, num, d, status, note, func, scale};
}

/* ----- son ----- */
function strum(midis,when,gain,hold){ spread(midis).forEach((n,i)=>pluck(n.m,(when||0)+i*.028,gain||.34,hold,n.s)); }
function closeVoicing(root,ivs){ const b=48+mod(root-0,12); const base=b>55?b-12:b; return ivs.map(i=>base+i).concat([base+12]); }
let noiseBuf=null;
function noise(){ const ctx=ac(); if(!ctx) return null; if(noiseBuf) return noiseBuf; const b=ctx.createBuffer(1,ctx.sampleRate*.5,ctx.sampleRate), d=b.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1; return noiseBuf=b; }
function drum(kind){ try{ const ctx=ac(); if(!ctx) return; const t=ctx.currentTime;
  if(kind==='k'){ const o=ctx.createOscillator(), g=ctx.createGain(); o.frequency.setValueAtTime(130,t); o.frequency.exponentialRampToValueAtTime(42,t+.18); g.gain.setValueAtTime(.7,t); g.gain.exponentialRampToValueAtTime(.001,t+.3); o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t+.32); }
  else { const src=ctx.createBufferSource(); src.buffer=noise(); const f=ctx.createBiquadFilter(); f.type='highpass'; f.frequency.value=kind==='s'?1500:7000; const g=ctx.createGain(); const dur=kind==='s'?.16:.04; g.gain.setValueAtTime(kind==='s'?.35:.12,t); g.gain.exponentialRampToValueAtTime(.001,t+dur); src.connect(f); f.connect(g); g.connect(ctx.destination); src.start(t); src.stop(t+dur+.02); }
}catch(e){} }
let drone=null;
function startDrone(t){ stopDrone(); const ctx=ac(); if(!ctx) return; const g=ctx.createGain(); g.gain.value=0; g.gain.linearRampToValueAtTime(.09,ctx.currentTime+.4); const f=ctx.createBiquadFilter(); f.type='lowpass'; f.frequency.value=700; f.connect(g); g.connect(ctx.destination);
  const oscs=[0,7,12].map((iv,i)=>{ const o=ctx.createOscillator(); o.type=i===1?'triangle':'sawtooth'; o.frequency.value=440*Math.pow(2,(36+mod(t,12)+iv-69)/12); o.detune.value=(i-1)*4; o.connect(f); o.start(); return o; });
  drone={g,oscs}; }
function stopDrone(){ if(!drone) return; try{ const ctx=ac(); drone.g.gain.linearRampToValueAtTime(0,ctx.currentTime+.2); const o=drone.oscs; setTimeout(()=>o.forEach(x=>{try{x.stop()}catch(e){}}),300); }catch(e){} drone=null; }
let ltimer=null;
function stopLearn(){ if(ltimer){ clearTimeout(ltimer); ltimer=null; } S.loop=false; S.loopBeat=-1; stopDrone(); }

/* ----- calques accord / arpège / gamme ----- */
function layered(key, ch, opt){
  opt=opt||{}; const minor=key.mode==='min';
  const scKey=S.lBase==='penta'?(minor?'pmin':'pmaj'):(minor?'min':'maj'); const sc=SCALES[scKey];
  const ct=CTYPES[ch.type]; const chPcs=pcsOf(ch.root,ct.iv);
  const labOf=pc=>ivLab(ch.type,mod(pc-ch.root,12));
  const box=boxNotes(key.t,scKey,S.box); const lo=Math.min(...box.map(n=>n.f)), hi=Math.max(...box.map(n=>n.f));
  const L=opt.layers||S.layers; const dots=[], bars=[], muted=[];
  if(L.scale){ allPositions(pcsOf(key.t,sc.iv)).forEach(p=>{ if(!chPcs.has(mod(OPEN[p.s]+p.f,12))) dots.push({...p,kind:'faint',role:'rx'}); });
    box.forEach(n=>{ const pc=mod(OPEN[n.s]+n.f,12); if(!chPcs.has(pc)) dots.push({s:n.s,f:n.f,kind:'strong',role:'rx',text:S.labels==='note'?nm(pc,curFlats()):'',mono:false}); }); }
  if(L.arp){ allPositions(chPcs).forEach(p=>dots.push({...p,kind:'ring',role:lrole(labOf(mod(OPEN[p.s]+p.f,12)))})); }
  for(let s=0;s<6;s++) for(let f=Math.max(0,lo-(L.scale?0:1));f<=hi+(L.scale?0:1);f++){ const pc=mod(OPEN[s]+f,12); if(chPcs.has(pc)){ const lab=labOf(pc); const T=labelFor(pc,lab); dots.push({s,f,kind:'strong',role:lrole(lab),text:T.text,mono:T.mono}); } }
  let nb=null;
  if(L.barre&&(ct.tri==='M'||ct.tri==='m')){ nb=nearestBarre({root:ch.root,q:ct.tri},(lo+hi)/2); if(nb){ const notes=shapeNotes(ch.root,ct.tri,nb.sk,nb.r); bars.push({f:nb.r,s1:notes.filter(n=>!n.muted)[0].s,s2:5}); notes.forEach(n=>{ if(n.muted){ muted.push(n); return; } const lab=labOf(mod(OPEN[n.s]+n.f,12)); const T=labelFor(mod(OPEN[n.s]+n.f,12),lab,n.finger); dots.push({s:n.s,f:n.f,kind:'strong',role:lrole(lab),text:T.text,mono:T.mono,outline:true}); }); } }
  return {dots,bars,muted,lo,hi,nb,scKey};
}

/* ----- construction des points par chapitre ----- */
let learnInfo={};
function buildLearn(){
  cellHook=null; const fl=curFlats(); let dots=[], bars=[], muted=[], links=[], tags=[];
  const key=learnKey();
  if(S.ch==='int'||S.ch==='oct'){
    const r=S.lRoot, rm=OPEN[r.s]+r.f, rpc=mod(rm,12);
    cellHook=(s,f)=>{ S.lRoot={s,f}; S.t=mod(OPEN[s]+f,12); pluck(OPEN[s]+f,0,.5,0,s); render(); };
    if(S.ch==='int'){
      const filt=IFILT[S.iFilt].iv;
      for(let s=0;s<6;s++) for(let f=0;f<=FRETS;f++){ const i=mod(OPEN[s]+f-rpc,12); if(filt&&!filt.includes(i)) continue; const near=Math.abs(f-r.f)<=4;
        const lab=INT[i]; if(S.iWin&&!near){ if(i===0||filt) dots.push({s,f,kind:'faint',role:lrole(lab)}); continue; }
        const T=labelFor(OPEN[s]+f,lab); dots.push({s,f,kind:'strong',role:lrole(lab),text:T.text,mono:T.mono,outline:s===r.s&&f===r.f}); }
    } else {
      const pos=allPositions(new Set([rpc]));
      pos.forEach(p=>{ const T=labelFor(rpc,'1'); dots.push({...p,kind:'strong',role:'r1',text:S.labels==='note'?nm(rpc,fl):'8ve',mono:true,outline:p.s===r.s&&p.f===r.f});
        if(p.s<=3){ const s2=p.s+2, f2=p.f+2+((p.s===2||p.s===3)?1:0); if(f2<=FRETS) links.push([p,{s:s2,f:f2}]); }
        if(p.s<=2){ const s3=p.s+3, f3=p.f-3+((p.s>=1)?1:0); if(f3>=0&&f3<=FRETS) links.push([p,{s:s3,f:f3}]); } });
    }
  }
  else if(S.ch==='acc'||S.ch==='cou'){
    const h=HARMO[key.mode]; const sc=key.mode==='min'?SCALES.min:SCALES.maj; const d=S.hDeg;
    const n=S.ch==='acc'?S.hN:(S.h7?4:3); const ivs=[]; for(let k=0;k<n;k++) ivs.push(mod(sc.iv[(d+2*k)%7]-sc.iv[d],12));
    const root=mod(key.t+sc.iv[d],12); const type=n>=3?(typeFromIv(ivs)||'M'):null; const ch={root,type};
    learnInfo={ch,ivs,d,root,n};
    if(S.ch==='acc'){
      const scKey=key.mode==='min'?'min':'maj'; const box=boxNotes(key.t,scKey,S.box);
      allPositions(pcsOf(key.t,sc.iv)).forEach(p=>dots.push({...p,kind:'faint',role:ivs.includes(mod(OPEN[p.s]+p.f-root,12))?lrole(INT[mod(OPEN[p.s]+p.f-root,12)]):'rx'}));
      box.forEach(b=>{ const i=mod(OPEN[b.s]+b.f-root,12); if(ivs.includes(i)){ const T=labelFor(OPEN[b.s]+b.f,INT[i]); dots.push({s:b.s,f:b.f,kind:'strong',role:lrole(INT[i]),text:T.text,mono:T.mono}); } else dots.push({s:b.s,f:b.f,kind:'strong',role:'rx',text:'',mono:false}); });
    } else { const L=layered(key,ch); dots=L.dots; bars=L.bars; muted=L.muted; learnInfo.L=L; }
  }
  else if(S.ch==='ten'){
    const t=key.t, V=mod(t+7,12); const zoneBox=boxNotes(t,key.mode==='min'?'pmin':'pmaj',S.box); const lo=Math.min(...zoneBox.map(n=>n.f))-1, hi=Math.max(...zoneBox.map(n=>n.f))+1;
    const vPcs=pcsOf(V,[0,4,7,10]), iIv=key.mode==='min'?[0,3,7]:[0,4,7], iPcs=pcsOf(t,iIv);
    for(let s=0;s<6;s++) for(let f=Math.max(0,lo);f<=Math.min(FRETS,hi);f++){ const pc=mod(OPEN[s]+f,12);
      if(S.tenShow!=='I'&&vPcs.has(pc)){ const lab=INT[mod(pc-V,12)]; const T=labelFor(pc,lab); dots.push({s,f,kind:'strong',role:lrole(lab),text:T.text,mono:T.mono}); }
      else if(S.tenShow!=='V'&&iPcs.has(pc)){ const lab=INT[mod(pc-t,12)]; dots.push({s,f,kind:S.tenShow==='I'?'strong':'ring',role:lrole(lab),text:S.tenShow==='I'?labelFor(pc,lab).text:'',mono:true}); } }
    if(S.tenShow==='both'){ for(let s=0;s<6;s++) for(let f=Math.max(0,lo);f<=Math.min(FRETS,hi);f++){ const pc=mod(OPEN[s]+f,12);
      const out=g=>g<Math.max(0,lo)||g>Math.min(FRETS,hi);
      if(pc===mod(t-1,12)&&f+1<=FRETS){ links.push([{s,f},{s,f:f+1}]); if(out(f+1)) dots.push({s,f:f+1,kind:'ring',role:'r1',text:'',mono:true}); }
      const d=key.mode==='min'?2:1;
      if(pc===mod(t+5,12)&&f-d>=0){ links.push([{s,f},{s,f:f-d}]); if(out(f-d)) dots.push({s,f:f-d,kind:'ring',role:'r3',text:'',mono:true}); } } }
  }
  else if(S.ch==='ore'){
    const sc=SCALES[S.earScale]; const box=boxNotes(key.t,S.earScale,S.box);
    const eRole=lab=>(sc.blue&&sc.blue.includes(lab))?'blue':lrole(lab);
    allPositions(pcsOf(key.t,sc.iv)).forEach(p=>{ const lab=sc.lab[sc.iv.indexOf(mod(OPEN[p.s]+p.f-key.t,12))]; dots.push({...p,kind:'faint',role:eRole(lab)}); });
    box.forEach(n=>{ const i=mod(OPEN[n.s]+n.f-key.t,12); const lab=sc.lab[sc.iv.indexOf(i)]; const hit=S.earPick!=null&&i===S.earPick; const T=labelFor(OPEN[n.s]+n.f,lab); dots.push({s:n.s,f:n.f,kind:'strong',role:(S.earPick==null||hit)?eRole(lab):'rx',text:(S.earPick==null||hit)?T.text:'',mono:true,outline:hit}); });
  }
  else if(S.ch==='ana'||S.ch==='ent'){
    const A=analysis(); if(A.chords.length){ const i=Math.min(S.aSel,A.chords.length-1); const c=A.chords[i]; const L=layered(A.key,c); dots=L.dots; bars=L.bars; muted=L.muted; learnInfo={c,L}; }
  }
  else if(S.ch==='enc'){
    const A=analysis(); const vl=voiceLead(A); learnInfo={vl};
    if(vl.length){ const i=Math.min(S.vlIdx,vl.length-1), cur=vl[i], prev=vl[(i-1+vl.length)%vl.length];
      if(vl.length>1) prev.notes.forEach(n=>dots.push({s:n.s,f:n.f,kind:'ring',role:'rx'}));
      cur.notes.forEach(n=>{ const T=labelFor(mod(n.m,12),n.deg); dots.push({s:n.s,f:n.f,kind:'strong',role:lrole(n.deg),text:T.text,mono:T.mono}); });
      if(vl.length>1) cur.notes.forEach(n=>{ const p=prev.notes.find(x=>x.s===n.s); if(p&&p.f!==n.f) links.push([p,n]); });
      { const fs=cur.notes.map(n=>n.f); tags.push({x:(dotX(Math.min(...fs))+dotX(Math.max(...fs)))/2,text:chordName(cur.c,flatsFor(A.key.t,A.key.mode==='min')),color:'#ffd27a'}); }
    }
  }
  drawBoard(mergeDots(dots),bars,muted,false,links,tags);
}
function voiceLead(A){
  const s0=S.vlSet-2; const out=[]; let prev=null;
  A.chords.forEach(c=>{ const tri=CTYPES[c.type].tri;
    // sus : la 4 ou la 2 remplace la tierce ; power chord : tierce de la tonalité
    const q=tri==='sus'?c.type:tri==='5'?(HARMO[A.key.mode].iv.includes(mod(c.root+4-A.key.t,12))?'M':'m'):tri;
    const cands=triadShapes(c.root,q,s0); if(!cands.length) return;
    let best=null; cands.forEach(sh=>{ const cost=prev?sh.notes.reduce((a,n,k)=>a+Math.abs(n.f-prev.notes[k].f),0):Math.abs(Math.min(...sh.notes.map(n=>n.f))-5); if(!best||cost<best.cost) best={...sh,cost}; });
    out.push({c,notes:best.notes,inv:best.inv,cost:best.cost}); prev=best; });
  return out;
}

/* ----- contrôles ----- */
function renderLearnCtx(c){
  c.appendChild(seg('Chapitre',[['#','Comprendre'],...CHAPTERS.slice(0,5),['#','Pratiquer'],...CHAPTERS.slice(5)],S.ch,v=>{ stopLearn(); set({ch:v}); }));
  const keyCtl=()=>c.appendChild(seg('Tonalité',[['maj','Majeure'],['min','Mineure']],S.hKey,v=>set({hKey:v,hDeg:0})));
  const posCtl=()=>c.appendChild(seg('Position',[0,1,2,3,4].map(i=>[i,String(i+1)]),S.box,v=>set({box:v})));
  if(S.ch==='int'){ c.appendChild(seg('Montrer',Object.entries(IFILT).map(([k,v])=>[k,v.n]),S.iFilt,v=>set({iFilt:v}))); stack(c,chk('Zone autour de la note seulement',S.iWin,v=>set({iWin:v}),'c-iwin')); }
  else if(S.ch==='acc'){ keyCtl(); const h=HARMO[S.hKey]; c.appendChild(seg('Degré',h.rom.map((r,i)=>[i,r]),S.hDeg,v=>set({hDeg:v}))); c.appendChild(seg('Notes empilées',[[1,'1'],[2,'2'],[3,'3 (triade)'],[4,'4 (septième)']],S.hN,v=>set({hN:v}))); posCtl(); }
  else if(S.ch==='cou'){ keyCtl(); const h=HARMO[S.hKey]; c.appendChild(seg('Accord',h.rom.map((r,i)=>[i,r]),S.hDeg,v=>set({hDeg:v}))); c.appendChild(seg('Septième',[[false,'Non'],[true,'Oui']],!!S.h7,v=>set({h7:v}))); c.appendChild(seg('Gamme',[['penta','Penta'],['scale','Complète']],S.lBase,v=>set({lBase:v}))); posCtl();
    const L=S.layers; [['scale','Calque gamme'],['arp','Calque arpège'],['barre','Calque accord']].forEach(([k,n])=>stack(c,chk(n,L[k],v=>{ S.layers={...S.layers,[k]:v}; render(); },'c-l-'+k))); }
  else if(S.ch==='ten'){ keyCtl(); c.appendChild(seg('Afficher',[['both','V7 et I'],['V','V7'],['I','I']],S.tenShow,v=>set({tenShow:v}))); posCtl(); }
  else if(S.ch==='ore'){ c.appendChild(seg('Gamme',[['maj','Majeure'],['min','Mineure'],['dor','Dorien'],['mix','Mixolydien'],['lyd','Lydien'],['phr','Phrygien'],['blues','Blues']],S.earScale,v=>set({earScale:v,earPick:null,quiz:null}))); posCtl(); }
  else if(S.ch==='ana'||S.ch==='ent'){ c.appendChild(seg('Gamme',[['penta','Penta'],['scale','Complète']],S.lBase,v=>set({lBase:v}))); posCtl(); stack(c,chk('Barré le plus proche',S.layers.barre,v=>{ S.layers={...S.layers,barre:v}; render(); },'c-l-b2')); }
  else if(S.ch==='enc'){ c.appendChild(seg('Cordes',[[5,'1 2 3'],[4,'2 3 4'],[3,'3 4 5'],[2,'4 5 6']],S.vlSet,v=>set({vlSet:v}))); }
}

/* ----- textes et panneaux ----- */
const gotoBtn=(label,patch)=>`<button type="button" class="btn goto" data-goto='${JSON.stringify(patch)}'>${label}</button>`;
function progInput(){ const A=analysis(); return `<div class="row"><label class="lab" for="progIn">Ta grille</label><input type="text" id="progIn" class="txt" value="${S.progText.replace(/"/g,'&quot;')}" placeholder="Am F C G" spellcheck="false"><span class="hint">Accords séparés par des espaces : Am, F#m7, Bb, Sol7, Rém…</span></div>${A.bad.length?`<p class="hint">Pas compris : ${A.bad.join(', ')}</p>`:''}`; }
function chordChips(A,sel,fl){ return '<div class="chords" id="anaChips">'+A.chords.map((c,i)=>`<button type="button" class="chord" data-i="${i}" aria-pressed="${i===sel}"><b>${chordName(c,fl)}</b><span>${c.num}${c.func?` · <i style="color:${FUNC_COL[c.func]};font-style:normal">${FUNC_NAME[c.func]}</i>`:''}${c.status!=='ok'?' · ✱':''}</span></button>`).join('')+'</div>'; }
const SC_TXT={min:'la gamme mineure',maj:'la gamme majeure',hm:'la mineure harmonique',mix:'le mixolydien de l\'accord',minpar:'la gamme mineure de la tonique',dor:'le dorien de la tonique',arp:'l\'arpège de l\'accord'};

function explainLearn(){
  const fl=curFlats(); const key=learnKey(); const tn=nm(key.t,fl);
  if(S.ch==='int'){ const r=S.lRoot, rpc=mod(OPEN[r.s]+r.f,12);
    return `<h2>Tout est intervalle</h2><p><b>L'idée.</b> Une note n'a pas de rôle toute seule. Ce qui compte, c'est sa distance avec une note de référence : l'intervalle. Une gamme, un accord, une triade ne sont que des listes d'intervalles. Do majeur ou Fa majeur, c'est la même liste (1, 3, 5) posée sur une autre tonique.</p><p><b>Ce que tu vois.</b> Autour de ${nm(rpc,fl)} (case ${r.f}, corde ${6-r.s}), chaque note porte son intervalle. Clique sur n'importe quelle case pour déplacer la référence : le dessin bouge en bloc, il ne change pas. Seul le passage entre Sol et Si décale d'une case.</p><p><b>Le déclic.</b> Choisis « Accord majeur » puis « Penta mineure » dans Montrer : ce ne sont que des sélections dans ce même dessin. Apprendre le manche, c'est apprendre ce dessin une fois.</p><p><b>À toi de jouer.</b> Pose un doigt sur une note, trouve sans regarder sa quinte (corde suivante, 2 cases plus loin) puis sa tierce majeure (corde suivante, 1 case en arrière). Recommence sur une autre corde.</p>`; }
  if(S.ch==='oct'){ const rpc=mod(OPEN[S.lRoot.s]+S.lRoot.f,12);
    return `<h2>Les octaves, ta carte du manche</h2><p><b>L'idée.</b> Une même note revient partout sur le manche. Si tu sais retrouver ses octaves, tu sais où poser n'importe quelle gamme ou n'importe quel accord, sans compter les cases.</p><p><b>Ce que tu vois.</b> Tous les ${nm(rpc,fl)} du manche. Les traits relient les deux dessins d'octave à connaître :</p><p>• <b>2 cordes plus haut, 2 cases plus loin</b> (3 cases si tu passes la corde de Si).<br>• <b>3 cordes plus haut, 3 cases en arrière</b> (2 cases si tu passes la corde de Si).<br>• Les cordes 6 et 1 ont les mêmes notes aux mêmes cases, à deux octaves d'écart.</p><p><b>À toi de jouer.</b> Choisis une note, joue-la sur la corde 6 puis enchaîne toutes ses octaves jusqu'à la corde 1 en suivant les traits. Clique sur une case pour changer de note.</p>`; }
  if(S.ch==='acc'){ const {ch,ivs,d,root,n}=learnInfo; const sc=key.mode==='min'?SCALES.min:SCALES.maj; const h=HARMO[key.mode];
    const row=[]; for(let k=0;k<14;k++){ const idx=(d+k)%7; const on=k%2===0&&k/2<n; row.push(`<div class="note${on?' on':''}"><b>${spell(key.t,sc.lab[idx],fl)}</b><span>${on?INT[mod(sc.iv[idx]-sc.iv[d],12)]:''}</span></div>`); }
    let gaps=''; for(let k=1;k<n;k++){ const a=sc.iv[(d+2*(k-1))%7], b=sc.iv[(d+2*k)%7]; const st=mod(b-a,12); gaps+=`<li>${spell(key.t,sc.lab[(d+2*(k-1))%7],fl)} → ${spell(key.t,sc.lab[(d+2*k)%7],fl)} : ${st} demi-tons, ${st===4?'tierce majeure':st===3?'tierce mineure':'?'}</li>`; }
    const qual=n>=3?CTYPES[ch.type]:null;
    return `<h2>D'où viennent les accords</h2><p><b>L'idée.</b> Un accord, c'est une gamme dont on garde une note sur deux. Pars d'un degré, saute une note, prends la suivante, et ainsi de suite : on empile des tierces.</p><p><b>Ce que tu vois.</b> La gamme ${key.mode==='min'?'mineure':'majeure'} de ${tn} écrite deux fois à partir du degré ${h.rom[d]}. Les notes gardées sont surlignées.</p><div class="notes stack">${row.join('')}</div>${n>=2?`<ul class="gaps">${gaps}</ul>`:''}${qual?`<p><b>Résultat : ${nm(root,fl)}${qual.suf} (${h.rom[d]}).</b> ${ch.type==='M'||ch.type==='maj7'||ch.type==='7'?'Tierce majeure puis mineure : accord majeur.':ch.type==='m'||ch.type==='m7'?'Tierce mineure puis majeure : accord mineur.':ch.type==='dim'||ch.type==='m7b5'?'Deux tierces mineures : accord diminué, instable.':''} ${n===4?'La quatrième note est la septième : '+(ch.type==='maj7'?'7 majeure, son doux et jazzy.':ch.type==='7'?'♭7 sur un accord majeur, la septième de dominante, la plus tendue.':ch.type==='m7'?'♭7 sur un accord mineur, son détendu.':'♭7 sur un accord diminué : m7♭5, demi-diminué.'):''}</p>`:'<p>Monte à 3 notes empilées pour obtenir un accord.</p>'}<p><b>Le déclic.</b> Tu n'as rien à retenir : la gamme décide toute seule quels accords sont majeurs ou mineurs. Passe d'un degré à l'autre et regarde la qualité changer.</p>${gotoBtn('Voir ces accords dans Grille',{tab:'grille',keyMode:key.mode})}`; }
  if(S.ch==='cou'){ const {ch}=learnInfo; const h=HARMO[key.mode];
    return `<h2>Accord, arpège, gamme : trois calques</h2><p><b>L'idée.</b> Quand un accord sonne, trois choses se superposent sur le manche : le <b>barré</b> que joue la rythmique, l'<b>arpège</b> (les notes de l'accord partout sur le manche) et la <b>gamme</b> qui l'entoure. L'arpège est le squelette, la gamme est la chair.</p><p><b>Ce que tu vois.</b> ${nm(ch.root,fl)}${CTYPES[ch.type].suf} (${h.rom[S.hDeg]}) en ${tn} ${key.mode==='min'?'mineur':'majeur'}. Grosses pastilles colorées : les notes de l'accord dans ta position. Pastilles claires : le reste de la gamme. Anneaux : le même arpège ailleurs sur le manche. Cerclées de blanc : le barré.</p><p><b>Le déclic.</b> Toutes les notes de l'accord sont déjà dans la gamme. Jouer « juste » sur un accord, c'est atterrir sur ses pastilles colorées aux moments forts. Coupe les calques un par un pour voir ce qui reste.</p><p><b>À toi de jouer.</b> Garde la même position et change d'accord : la gamme ne bouge pas, seules les notes cibles se déplacent.</p>${gotoBtn('Voir dans CAGED',{tab:'caged',cgQ:CTYPES[ch.type].tri==='m'?'m':'M',t:ch.root,cgShape:'all'})}`; }
  if(S.ch==='ten'){ const V=mod(key.t+7,12);
    return `<h2>Tension et résolution</h2><p><b>L'idée.</b> Une grille raconte une histoire en trois fonctions : le <b>repos</b> (I, iii, vi), le <b>départ</b> (ii, IV) et la <b>tension</b> (V, vii°). La tension appelle le repos, c'est ce qui donne envie d'entendre l'accord suivant.</p><p><b>Ce que tu vois.</b> ${nm(V,fl)}7 (le V7, en pastilles) et ${tn}${key.mode==='min'?'m':''} (le I, en anneaux) dans la même zone. Les traits montrent les deux notes qui créent la tension :</p><p>• la <b>3 du V7</b> (${nm(key.t-1,fl)}) est la sensible : elle monte d'un demi-ton vers la tonique ${tn} ;<br>• la <b>♭7 du V7</b> (${nm(key.t+5,fl)}) descend vers la tierce de ${tn}.</p><p>Ces deux notes forment un triton, l'intervalle le plus instable : il a besoin de se résoudre.</p><p><b>À toi de jouer.</b> Écoute les cadences à droite. Puis joue sur un V7 en finissant ta phrase sur sa 3, et résous-la sur la tonique au changement d'accord.</p>`; }
  if(S.ch==='ore'){ const sc=SCALES[S.earScale];
    return `<h2>Entendre la couleur des degrés</h2><p><b>L'idée.</b> Chaque degré a une couleur qu'on entend dès qu'une tonique est installée. C'est pour ça qu'un mode sonne différemment d'un autre : il change une ou deux couleurs.</p><p><b>Ce que tu vois.</b> La ${sc.short} de ${tn} dans ta position. Lance le bourdon, puis clique sur les degrés à droite : écoute la note par-dessus la tonique et lis sa couleur.</p><p><b>Le déclic.</b> Compare Majeure et Dorien : seules la tierce et la septième changent, et tout l'éclairage bascule. Les notes caractéristiques des modes : 6 pour le dorien, ♭7 pour le mixolydien, ♯4 pour le lydien, ♭2 pour le phrygien.</p><p><b>À toi de jouer.</b> Le quiz joue une note de la gamme sur le bourdon : trouve son degré à l'oreille, sans regarder le manche.</p>`; }
  if(S.ch==='ana'){ const A=analysis(); const fl2=flatsFor(A.key.t,A.key.mode==='min');
    if(!A.chords.length) return `<h2>Analyser une grille</h2>${progInput()}<p>Tape les accords d'un morceau pour commencer.</p>`;
    const c=A.chords[Math.min(S.aSel,A.chords.length-1)];
    const special=A.chords.filter(x=>x.status!=='ok');
    return `<h2>Analyser une grille</h2>${progInput()}<p><b>Tonalité : ${nm(A.key.t,fl2)} ${A.key.mode==='min'?'mineur':'majeur'}.</b> Gamme de base sur toute la grille : penta ${A.key.mode==='min'?'mineure':'majeure'} de ${nm(A.key.t,fl2)}, puis la gamme ${A.key.mode==='min'?'mineure':'majeure'} complète.</p>${chordChips(A,S.aSel,fl2)}<p><b>${chordName(c,fl2)} (${c.num})</b>${c.func?`, fonction ${FUNC_NAME[c.func].toLowerCase()}`:''}. ${c.status==='ok'?'Accord de la tonalité : la gamme de base marche, vise ses notes colorées.':c.note} ${c.status!=='ok'?`Gamme conseillée sur cet accord : ${SC_TXT[c.scale]}.`:''}</p>${special.length?`<p class="hint">✱ ${special.length} accord${special.length>1?'s':''} hors du cadre de la tonalité : clique dessus pour l'explication.</p>`:''}<div class="row"><button type="button" class="btn" id="playProg">▶ Écouter la grille</button>${gotoBtn("S'entraîner dessus",{ch:'ent'})}${gotoBtn('Enchaîner en triades',{ch:'enc'})}</div>`; }
  if(S.ch==='ent'){ const A=analysis(); const fl2=flatsFor(A.key.t,A.key.mode==='min');
    return `<h2>S'entraîner en situation</h2>${progInput()}${A.chords.length?chordChips(A,S.aSel,fl2):''}<div class="row"><button type="button" class="btn primary" id="loopBtn">${S.loop?'■ Arrêter':'▶ Lancer la boucle'}</button><label class="chk" for="bpm2">Tempo <input type="number" id="bpm2" min="50" max="200" step="2" value="${S.bpm}"></label>${seg('Mesures par accord',[[1,'1'],[2,'2']],S.bars,()=>{}).outerHTML}<span class="beats" id="beats2"><i></i><i></i><i></i><i></i></span></div><p class="hint">Batterie, basse et accords en boucle. Le manche suit l'accord en cours dans ta position.</p>`; }
  if(S.ch==='enc'){ const A=analysis(); const fl2=flatsFor(A.key.t,A.key.mode==='min'); const vl=learnInfo.vl||[];
    return `<h2>Enchaîner les triades</h2>${progInput()}<p><b>L'idée.</b> Plutôt que de sauter d'un barré à l'autre, un bon guitariste rythmique choisit pour chaque accord la triade la plus proche de la précédente. Les doigts bougent d'une ou deux cases, les notes communes restent en place, et l'ensemble sonne lié.</p><p><b>Ce que tu vois.</b> Les triades de ta grille sur les cordes choisies, calculées pour bouger le moins possible. Pastilles : l'accord en cours. Anneaux : l'accord précédent. Traits : le chemin de chaque doigt.${vl.some(v=>v.c.type==='5')?' Un power chord (5) n\'a pas de tierce : il est complété ici avec celle de la tonalité.':''}</p><div class="row"><button type="button" class="btn" id="vlPrev" aria-label="Accord précédent">◀</button><b>${vl.length?chordName(vl[Math.min(S.vlIdx,vl.length-1)].c,fl2):''}</b><button type="button" class="btn" id="vlNext" aria-label="Accord suivant">▶</button><button type="button" class="btn" id="vlPlay">▶ Écouter l'enchaînement</button></div><p><b>À toi de jouer.</b> Joue l'enchaînement en boucle, puis refais-le sur un autre groupe de cordes. Tu as trois façons d'accompagner la même grille.</p>`; }
  return '';
}
function sideLearn(){
  const fl=curFlats(); const key=learnKey();
  if(S.ch==='int'){ const r=S.lRoot; return `<h3>Les intervalles depuis une corde grave</h3><table class="ref ivt"><tr><th>Int.</th><th>Nom</th><th>½ tons</th><th>Dessin</th></tr>${INT.map((x,i)=>`<tr><td><b>${x}</b></td><td>${INT_NAME[i]}</td><td>${i}</td><td>${INT_SHAPE[i]}</td></tr>`).join('')}</table><p class="hint">« Corde suivante » = vers l'aigu. Si le dessin traverse la corde de Si, ajoute une case.</p>`; }
  if(S.ch==='oct') return `<h3>Pourquoi c'est utile</h3><p>Les toniques rouges des onglets Gammes, Barrés et CAGED sont toutes posées sur ces dessins d'octave. Une fois que tu les vois, chaque position se raccroche à une tonique que tu sais trouver.</p><p>Exercice minute : un métronome lent, une note par temps, toutes les octaves de Do, puis de Fa, puis de Si♭.</p>`;
  if(S.ch==='acc'){ const h=HARMO[key.mode]; const sc=key.mode==='min'?SCALES.min:SCALES.maj; const sev=SEV[key.mode];
    return `<h3>Les accords de ${nm(key.t,fl)} ${key.mode==='min'?'mineur':'majeur'}</h3><table class="ref harmt"><tr><th>Degré</th><th>Triade</th><th>Septième</th><th>Fonction</th></tr>${h.iv.map((iv,d)=>`<tr${d===S.hDeg?' class="sel"':''}><td>${h.rom[d]}</td><td>${nm(key.t+iv,fl)}${CTYPES[h.q[d]].suf}</td><td>${nm(key.t+iv,fl)}${CTYPES[sev[d]].suf}</td><td style="color:${FUNC_COL[FUNC[key.mode][d]]}">${FUNC_NAME[FUNC[key.mode][d]]}</td></tr>`).join('')}</table><p class="hint">La recette est toujours la même : en majeur, majeur, mineur, mineur, majeur, majeur, mineur, diminué.</p><button type="button" class="btn" id="playStack">▶ Écouter l'accord</button>`; }
  if(S.ch==='cou') return `<h3>Comment t'en servir</h3><p>1. Joue le barré pour entendre l'accord.<br>2. Joue l'arpège dans ta position, de la note la plus grave à la plus aiguë.<br>3. Improvise avec la gamme en finissant chaque phrase sur une pastille colorée.</p><p>Quand tu changes d'accord dans une grille, refais l'étape 2 sur le nouvel accord sans changer de position : c'est l'exercice qui relie tout.</p>`;
  if(S.ch==='ten'){ const h=HARMO[key.mode]; const CAD=key.mode==='maj'?[['Parfaite',[0,3,4,0],'I IV V I : départ, tension, repos.'],['Jazz',[1,4,0],'ii V I : la cadence de base du jazz.'],['Plagale',[3,0],'IV I : la cadence « amen », repos sans tension.'],['Rompue',[4,5],'V vi : on attend le I, on tombe sur le vi. Surprise.'],['Demi-cadence',[0,4],'I V : on reste suspendu sur la tension.']]:[['Parfaite',[0,3,4,0],'i iv V i : avec un V majeur emprunté.'],['Andalouse',[0,6,5,4],'i VII VI V : la descente flamenca.'],['Épique',[0,5,6,0],'i VI VII i : le son des musiques de film.']];
    return `<h3>Écouter les cadences</h3><div class="cadences">${CAD.map((c,i)=>`<button type="button" class="btn cad" data-i="${i}"><b>${c[0]}</b> <span>${c[1].map(d=>{ const q=(key.mode==='min'&&d===4)?'M':h.q[d]; return nm(key.t+h.iv[d],fl)+CTYPES[q].suf; }).join(' → ')}</span></button><p class="hint">${c[2]}</p>`).join('')}</div>`; }
  if(S.ch==='ore'){ const sc=SCALES[S.earScale]; const q=S.quiz;
    return `<h3>Degrés</h3><div class="row"><button type="button" class="btn ${drone?'primary':''}" id="droneBtn">${drone?'■ Couper le bourdon':'▶ Bourdon sur '+nm(key.t,fl)}</button></div><div class="pads">${sc.iv.map((iv,k)=>`<button type="button" class="pad${S.earPick===iv?' on':''}" data-iv="${iv}"><b>${sc.lab[k]}</b><span>${nm(key.t+iv,fl)}</span></button>`).join('')}</div>${S.earPick!=null?`<p><b>${sc.lab[sc.iv.indexOf(S.earPick)]}</b> : ${DEG_COLOR[sc.lab[sc.iv.indexOf(S.earPick)]]||''}</p>`:'<p class="hint">Clique un degré pour l\'entendre.</p>'}<h3>Quiz</h3><div class="row"><button type="button" class="btn" id="quizBtn">${q&&!q.done?'↻ Réécouter':'Nouvelle note'}</button><span class="hint">Score : ${S.quizScore[0]} / ${S.quizScore[1]}</span></div>${q?`<p>${q.done?(q.ok?'Bien vu : ':'Raté, c\'était ')+'<b>'+sc.lab[sc.iv.indexOf(q.iv)]+'</b>.':'Quel degré ? Réponds avec les pastilles ci-dessus.'}</p>`:''}`; }
  if(S.ch==='ana'){ const A=analysis(); const fl2=flatsFor(A.key.t,A.key.mode==='min'); const h=HARMO[A.key.mode];
    return `<h3>Lire les chiffres romains</h3><p>Majuscule = accord majeur, minuscule = mineur, ° = diminué. Le chiffre donne le degré de la gamme sur lequel l'accord est construit : c'est ce qui permet de transposer une grille dans n'importe quelle tonalité.</p><div class="harmo">${h.iv.map((iv,d)=>`<span style="border-color:${FUNC_COL[FUNC[A.key.mode][d]]}">${h.rom[d]} ${nm(A.key.t+iv,fl2)}${CTYPES[h.q[d]].suf}</span>`).join('')}</div><p class="hint">Couleurs : <span style="color:${FUNC_COL.R}">repos</span>, <span style="color:${FUNC_COL.D}">départ</span>, <span style="color:${FUNC_COL.T}">tension</span>.</p>`; }
  if(S.ch==='ent'){ const D=DEFIS[S.defi%DEFIS.length]; return `<h3>Défi ${S.defi%DEFIS.length+1} / ${DEFIS.length}</h3><p><b>${D[0]}</b></p><p>${D[1]}</p><button type="button" class="btn" id="defiBtn">Défi suivant</button>`; }
  if(S.ch==='enc'){ const A=analysis(); const fl2=flatsFor(A.key.t,A.key.mode==='min'); const vl=learnInfo.vl||[]; const INV=['fondamental','1er renv.','2e renv.'];
    return `<h3>Ton enchaînement</h3><table class="ref vlt"><tr><th>Accord</th><th>Cases</th><th>Renversement</th><th>Mouvement</th></tr>${vl.map((v,i)=>`<tr${i===Math.min(S.vlIdx,vl.length-1)?' class="sel"':''}><td>${chordName(v.c,fl2)}</td><td>${v.notes.map(n=>n.f).join('-')}</td><td>${INV[v.inv]}</td><td>${i?v.cost+' case'+(v.cost>1?'s':''):'départ'}</td></tr>`).join('')}</table><p class="hint">Cases données de la corde grave à la corde aiguë du groupe.</p>`; }
  return '';
}
const DEFIS=[['Une seule note par accord','Joue uniquement la tierce de chaque accord, une fois par mesure. Tu entends la grille se dessiner avec trois fois rien.'],['Atterrir sur la tonique de l\'accord','Improvise librement, mais chaque phrase doit finir sur le 1 de l\'accord en cours.'],['Question et réponse','Deux temps de phrase, deux temps de silence. La deuxième phrase répond à la première en reprenant son rythme.'],['Deux cordes seulement','Reste sur les cordes 2 et 3 pendant toute la boucle. Tu es obligé de bouger le long du manche.'],['Trois notes','Choisis trois notes de la gamme et fais toute une improvisation avec. Joue sur le rythme, pas sur la quantité.'],['Anticiper le changement','Sur le dernier temps de chaque accord, joue une note qui est à un demi-ton ou un ton d\'une note du suivant, puis résous dessus.'],['Le silence','Joue une mesure, laisse passer une mesure. Le silence fait partie de la phrase.'],['Arpèges seulement','Uniquement les notes de l\'accord en cours, dans l\'ordre que tu veux. Puis réintroduis la gamme entre elles.']];

function wireLearn(){
  document.querySelectorAll('.goto').forEach(b=>b.addEventListener('click',()=>{ const p=JSON.parse(b.dataset.goto); stopLearn(); Object.assign(S,p); if(p.tab){ try{ history.replaceState(null,'','#'+p.tab); }catch(e){} } render(); window.scrollTo({top:0,behavior:'smooth'}); }));
  const pi=document.getElementById('progIn'); if(pi){ pi.addEventListener('change',()=>{ S.progText=pi.value; S.aSel=0; S.vlIdx=0; render(); }); pi.addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); pi.blur(); } }); }
  document.querySelectorAll('#anaChips .chord').forEach(b=>b.addEventListener('click',()=>{ S.aSel=+b.dataset.i; const A=analysis(); const c=A.chords[S.aSel]; strum(closeVoicing(c.root,CTYPES[c.type].iv)); render(); }));
  const pp=document.getElementById('playProg'); if(pp) pp.addEventListener('click',()=>{ const A=analysis(); A.chords.forEach((c,i)=>strum(closeVoicing(c.root,CTYPES[c.type].iv),i*1.2,.3,1.15)); });
  const ps=document.getElementById('playStack'); if(ps) ps.addEventListener('click',()=>{ const {root,ivs}=learnInfo; const b=48+mod(root,12); hush(); spread(ivs.map(iv=>b+iv)).forEach((n,i)=>pluck(n.m,i*.4,.46,.42,n.s)); strum(ivs.map(iv=>b+iv),ivs.length*.4+.15,.36); });
  document.querySelectorAll('.cad').forEach(b=>b.addEventListener('click',()=>{ const key=learnKey(); const h=HARMO[key.mode]; const CADS=key.mode==='maj'?[[0,3,4,0],[1,4,0],[3,0],[4,5],[0,4]]:[[0,3,4,0],[0,6,5,4],[0,5,6,0]]; CADS[+b.dataset.i].forEach((d,i)=>{ const q=(key.mode==='min'&&d===4)?'M':h.q[d]; const iv=CTYPES[q].iv.concat(d===4?[10]:[]); strum(closeVoicing(key.t+h.iv[d],iv),i*1.1,.3,1.05); }); }));
  const db=document.getElementById('droneBtn'); if(db) db.addEventListener('click',()=>{ if(drone) stopDrone(); else startDrone(learnKey().t); render(); });
  document.querySelectorAll('.pad').forEach(b=>b.addEventListener('click',()=>{ const iv=+b.dataset.iv; const key=learnKey(); pluck(60+mod(key.t,12)-(mod(key.t,12)>6?12:0)+iv,0,.55);
    if(S.quiz&&!S.quiz.done){ S.quiz.done=true; S.quiz.ok=iv===S.quiz.iv; S.quizScore=[S.quizScore[0]+(S.quiz.ok?1:0),S.quizScore[1]+1]; S.earPick=S.quiz.iv; } else S.earPick=iv; render(); }));
  const qb=document.getElementById('quizBtn'); if(qb) qb.addEventListener('click',()=>{ const key=learnKey(); const sc=SCALES[S.earScale]; if(!drone) startDrone(key.t); if(!S.quiz||S.quiz.done){ S.quiz={iv:sc.iv[1+Math.floor(Math.random()*(sc.iv.length-1))],done:false}; S.earPick=null; } pluck(60+mod(key.t,12)-(mod(key.t,12)>6?12:0)+S.quiz.iv,.15,.55); render(); });
  const lb=document.getElementById('loopBtn'); if(lb) lb.addEventListener('click',()=>{ if(S.loop) stopLearn(); else startLoop(); render(); });
  const b2=document.getElementById('bpm2'); if(b2) b2.addEventListener('change',()=>{ S.bpm=Math.max(50,Math.min(200,+b2.value||80)); b2.value=S.bpm; });
  document.querySelectorAll('#explain .seg[aria-label="Mesures par accord"] button').forEach((b,i)=>b.addEventListener('click',()=>set({bars:i+1})));
  const df=document.getElementById('defiBtn'); if(df) df.addEventListener('click',()=>set({defi:S.defi+1}));
  const vp=document.getElementById('vlPrev'), vn=document.getElementById('vlNext'), vpl=document.getElementById('vlPlay');
  const vl=learnInfo.vl||[];
  const playV=(v,w,h)=>strum(v.notes.map(n=>n.m),w,.36,h);
  if(vp) vp.addEventListener('click',()=>{ S.vlIdx=mod(S.vlIdx-1,vl.length||1); render(); if(vl.length) playV(vl[S.vlIdx],0); });
  if(vn) vn.addEventListener('click',()=>{ S.vlIdx=mod(S.vlIdx+1,vl.length||1); render(); if(vl.length) playV(vl[S.vlIdx],0); });
  if(vpl) vpl.addEventListener('click',()=>vl.forEach((v,i)=>playV(v,i*1.1,1.05)));
  updateBeats2();
}
function updateBeats2(){ document.querySelectorAll('#beats2 i').forEach((x,i)=>x.classList.toggle('on',S.loop&&mod(Math.floor(S.loopBeat/2),4)===i)); }
function startLoop(){ ac(); S.loop=true; S.loopBeat=-1; loopStep(); }
function loopStep(){
  if(!S.loop) return; const A=analysis(); if(!A.chords.length){ stopLearn(); return; }
  S.loopBeat++; const e=S.loopBeat, beat=Math.floor(e/2), per=4*S.bars;
  if(e%2===0){ const ci=Math.floor(beat/per)%A.chords.length; if(beat%per===0){ S.aSel=ci; render(); const c=A.chords[ci]; strum(closeVoicing(c.root,CTYPES[c.type].iv),0,.22,60/S.bpm*per*.95); }
    const c=A.chords[S.aSel]; if(beat%2===0) pluck(40+mod(c.root-4,12),0,.6,60/S.bpm*1.8);
    drum(beat%2===0?'k':'s'); }
  drum('h'); updateBeats2();
  ltimer=setTimeout(loopStep,30000/S.bpm);
}

/* ---------- Paires de cordes (trois voies) ---------- */
// Chaque paire (6-5, 4-3, 2-1) est accordée en quarte : un dessin tenu sur deux cordes se rejoue tel quel sur la paire suivante, une octave plus haut.
const LANE_NAMES=['6 et 5','4 et 3','2 et 1'];
const LANE_COL=['#62b5f5','#b79bff','#bcd655']; // traits, étiquettes, tablature
const LANE_BG=['#17456e','#4a2f86','#47601b']; // teinte de la touche, foncée pour que les pastilles ressortent
const LANE_SHIFT=[0,1,2].map(l=>12*l-(OPEN[2*l]-OPEN[0])); // cases à ajouter par rapport à la voie 1 : 0, 2, 5
const LANE_T={
  m:{n:'Mineur', suf:'m', fr:'mineur', iv:[0,3,7], lab:['1','♭3','5'], minor:true, div:3},
  M:{n:'Majeur', suf:'', fr:'majeur', iv:[0,4,7], lab:['1','3','5'], div:3},
  m7:{n:'m7', suf:'m7', fr:'mineur 7', iv:[0,3,7,10], lab:['1','♭3','5','♭7'], minor:true, div:4},
  maj7:{n:'maj7', suf:'maj7', fr:'majeur 7', iv:[0,4,7,11], lab:['1','3','5','7'], div:4},
  '7':{n:'7', suf:'7', fr:'septième (7)', iv:[0,4,7,10], lab:['1','3','5','♭7'], div:4},
  m7b5:{n:'m7♭5', suf:'m7♭5', fr:'m7♭5', iv:[0,3,6,10], lab:['1','♭3','♭5','♭7'], minor:true, div:4},
  pmin:{n:'Penta mineure', suf:' penta mineure', fr:'penta mineure', iv:SCALES.pmin.iv, lab:SCALES.pmin.lab, minor:true, div:2, scale:true},
  pmaj:{n:'Penta majeure', suf:' penta majeure', fr:'penta majeure', iv:SCALES.pmaj.iv, lab:SCALES.pmaj.lab, div:2, scale:true}
};
// Enchaînements : [demi-tons depuis la tonique, type]
const LANE_CHAIN={min:[[0,'m'],[3,'M'],[7,'m']], maj:[[0,'M'],[4,'m'],[9,'m']]};
const LANE_REL={min:[[0,'m'],[3,'M']], maj:[[0,'M'],[9,'m']]};
Object.assign(S,{lnMode:'arp', lnType:'m', lnKey:'min', lnK:0, lnFaint:true, lnBack:false, lnLoop:false, lnClick:true, lnPlay:false, lnOnly:null});

function laneMinor(){ return S.lnMode==='arp'?!!LANE_T[S.lnType].minor:S.lnKey==='min'; }
// Dessin sur la voie 1 en partant du degré k : la répartition sur les deux cordes qui demande le moins d'écart
function laneShape(root,type,k){
  const T=LANE_T[type], n=T.iv.length, m0=OPEN[0]+mod(root+T.iv[k]-OPEN[0],12);
  const ms=T.iv.map((_,j)=>({m:m0+mod(T.iv[(k+j)%n]-T.iv[k],12), deg:T.lab[(k+j)%n]}));
  let best=null;
  for(let c=1;c<n;c++){ if(c>3||n-c>3) continue;
    const notes=ms.map((x,i)=>{ const s=i<c?0:1; return {s,f:x.m-OPEN[s],m:x.m,deg:x.deg}; });
    const fs=notes.map(x=>x.f), span=Math.max(...fs)-Math.min(...fs);
    if(!best||span<=best.span) best={span,notes}; }
  return best.notes.some(x=>x.f<0)?laneUp(best.notes,12):best.notes;
}
function laneUp(notes,d){ return notes.map(x=>({...x,f:x.f+d,m:x.m+d})); }
function laneAt(notes,l){ return notes.map(x=>({...x,s:x.s+2*l,f:x.f+LANE_SHIFT[l],m:x.m+12*l})); }
const laneMean=notes=>notes.reduce((a,x)=>a+x.f,0)/notes.length;
const laneFits=notes=>notes.every(x=>x.f>=0&&x.f<=FRETS);
// Groupes de notes dans l'ordre où on les joue : {l: voie, root, type, notes}
function laneGroups(){
  const t=S.t;
  if(S.lnMode==='arp'){ const sh=laneShape(t,S.lnType,S.lnK); return [0,1,2].map(l=>({l,root:t,type:S.lnType,notes:laneAt(sh,l)})); }
  if(S.lnMode==='rel'){
    // les deux arpèges relatifs au même endroit ; degrés comptés depuis la tonique choisie
    const [A,B]=LANE_REL[S.lnKey], rb=mod(t+B[0],12); let best=null;
    [0,12].forEach(da=>[-12,0,12].forEach(db=>{ const a=laneUp(laneShape(t,A[1],0),da), b=laneUp(laneShape(rb,B[1],0),db);
      if(![0,1,2].every(l=>laneFits(laneAt(a,l))&&laneFits(laneAt(b,l)))) return; const d=Math.abs(laneMean(a)-laneMean(b))+da*.01; if(!best||d<best.d) best={d,a,b}; }));
    const lab=S.lnKey==='min'?{0:'1',3:'♭3',7:'5',10:'♭7'}:{0:'1',4:'3',7:'5',9:'6'};
    const rl=ns=>ns.map(x=>({...x,deg:lab[mod(x.m-t,12)]}));
    return [0,1,2].flatMap(l=>[{l,root:t,type:A[1],notes:rl(laneAt(best.a,l))},{l,root:rb,type:B[1],notes:rl(laneAt(best.b,l))}]);
  }
  // un accord par voie : le premier part de sa tonique, les suivants prennent le dessin le plus proche de la main
  const out=[]; let prev=null;
  LANE_CHAIN[S.lnKey].forEach(([i,type],l)=>{ const root=mod(t+i,12); let best=null;
    for(let k=0;k<(l?3:1);k++) for(const d of [-12,0,12]){ if(!l&&d) continue; const ns=laneAt(laneUp(laneShape(root,type,k),d),l); if(!laneFits(ns)) continue;
      const dist=prev===null?0:Math.abs(laneMean(ns)-prev); if(!best||dist<best.dist-1e-9) best={dist,ns}; }
    prev=laneMean(best.ns); out.push({l,root,type,notes:best.ns}); });
  return out;
}
function laneChord(g,fl){ return nm(g.root,fl)+LANE_T[g.type].suf; }
function laneDiv(){ return S.lnMode==='arp'?LANE_T[S.lnType].div:3; }
function laneNoteName(n,g,fl){ return S.lnMode==='rel'?spell(S.t,n.deg,fl):spell(g.root,n.deg,fl); }

let laneInfo={groups:[]};
function buildPaires(){
  const fl=curFlats(), groups=laneGroups(), dots=[], links=[], tags=[]; laneInfo={groups}; lastPattern=[];
  if(S.lnFaint){ const seen=new Map(); // le reste des notes, avec la même couleur de rôle quand il n'y a qu'une tonique
    groups.forEach(g=>g.notes.forEach(n=>{ const pc=mod(n.m,12); if(!seen.has(pc)) seen.set(pc,S.lnMode==='chain'?'rx':role(n.deg)); }));
    allPositions(new Set(seen.keys())).forEach(p=>dots.push({...p,kind:'faint',role:seen.get(mod(OPEN[p.s]+p.f,12))})); }
  groups.forEach((g,i)=>{ const second=S.lnMode==='rel'&&i%2===1;
    const tri=g.notes.length===3, col=second?'#ffd35c':S.lnMode==='rel'?'#f3ead6':LANE_COL[g.l]; // triade : dessin fermé en triangle
    links.push(Object.assign(tri?g.notes.concat(g.notes[0]):g.notes.slice(),{color:col,opacity:second?.9:.85,width:second?3:5,fill:tri?col:null}));
    g.notes.forEach(n=>{ const L=labelFor(mod(n.m,12),n.deg); const txt=S.labels==='note'?laneNoteName(n,g,fl):L.text; dots.push({s:n.s,f:n.f,kind:'strong',role:role(n.deg),text:txt,mono:L.mono}); }); });
  [0,1,2].forEach(l=>{ const gs=groups.filter(g=>g.l===l), fs=gs.flatMap(g=>g.notes.map(n=>n.f));
    const what=S.lnMode==='chain'?laneChord(gs[0],fl):(l?`+${LANE_SHIFT[l]-LANE_SHIFT[l-1]} cases`:'départ');
    tags.push({x:(dotX(Math.min(...fs))+dotX(Math.max(...fs)))/2,text:`Voie ${l+1} · ${what}`,row:l%2,color:LANE_COL[l]}); });
  // en enchaînement les trois dessins se superposent presque : une ligne ne suffirait pas à séparer les noms
  if(S.lnMode==='chain') { const mid=tags.reduce((a,t)=>a+t.x,0)/3; tags.forEach((t,l)=>{ t.x=Math.max(170,mid)+(l-1)*105; t.row=0; }); }
  drawBoard(mergeDots(dots),[],[],false,links,tags,[],false,LANE_BG);
  el('circle',{id:'laneCursor',r:17.5,cx:0,cy:0,fill:'none',stroke:'#ffd35c','stroke-width':3.4,visibility:'hidden','pointer-events':'none'},svg);
}

/* ----- tablature ----- */
function laneSeq(){ const a=[]; laneInfo.groups.forEach((g,gi)=>{ if(S.lnOnly!==null&&g.l!==S.lnOnly) return; g.notes.forEach(n=>a.push({...n,g,gi})); }); return a; }
function laneAll(){ return laneInfo.groups.flatMap((g,gi)=>g.notes.map(n=>({...n,g,gi}))); }
function laneTab(fl){
  const all=laneAll(), DX=34, X0=34, SY=15, Y0=26, W=X0+all.length*DX+12, y=s=>Y0+(5-s)*SY, yb=Y0+5*SY, div=laneDiv();
  let g=`<svg class="ltab" viewBox="0 0 ${W} ${yb+70}" style="max-width:${Math.round(W*1.25)}px" role="img" aria-label="Tablature : ${all.map(n=>`corde ${6-n.s} case ${n.f}`).join(', ')}">`;
  let i=0; laneInfo.groups.forEach(gr=>{ const x=X0+i*DX, w=gr.notes.length*DX; g+=`<rect x="${x}" y="${Y0-12}" width="${w}" height="${5*SY+24}" fill="${LANE_COL[gr.l]}" class="lt-band"/><text x="${x+w/2}" y="10" class="lt-g">${S.lnMode==='arp'?'Voie '+(gr.l+1):laneChord(gr,fl)}</text>`; i+=gr.notes.length; });
  for(let s=0;s<6;s++) g+=`<line x1="${X0-8}" x2="${W-4}" y1="${y(s)}" y2="${y(s)}" class="lt-s"/><text x="10" y="${y(s)+3.5}" class="lt-c">${6-s}</text>`;
  all.forEach((n,j)=>{ const x=X0+(j+.5)*DX; g+=`<g class="lt-n" data-gi="${n.gi}"><rect x="${x-11}" y="${y(n.s)-8.5}" width="22" height="17" rx="8.5"/><text x="${x}" y="${y(n.s)+4.5}">${n.f}</text></g><text x="${x}" y="${yb+52}" class="lt-name">${laneNoteName(n,n.g,fl)}</text><text x="${x}" y="${yb+65}" class="lt-deg">${n.deg}</text>`; });
  // un crochet par temps
  for(let j=0;j<all.length;j+=div){ const n=Math.min(div,all.length-j), a=X0+(j+.5)*DX, z=X0+(j+n-.5)*DX, yt=yb+14, y2=yb+28; let d=''; for(let k=0;k<n;k++) d+=`M${a+k*DX} ${yt}V${y2}`;
    g+=`<path d="${d}" class="lt-r"/>`+(n>1?`<path d="M${a-.7} ${y2}H${z+.7}" class="lt-beam"/>`:'')+(div===4&&n>1?`<path d="M${a-.7} ${y2-5}H${z+.7}" class="lt-beam"/>`:'')+(div===3?`<text x="${(a+z)/2}" y="${yb+40}" class="lt-deg">3</text>`:''); }
  return g+'</svg>';
}

/* ----- lecture ----- */
let laneTimer=null, laneNext=0, laneSlot=0, laneStepIdx=-1, laneRun=null;
function stopLane(){ if(laneTimer){ clearTimeout(laneTimer); laneTimer=null; } S.lnPlay=false; S.lnOnly=null; laneStepIdx=-1; laneShow(null); laneButtons(); }
function startLane(only){ stopLane(); ac(); S.lnOnly=only===undefined?null:only; S.lnPlay=true; laneButtons();
  const run={}; laneRun=run; const go=()=>{ if(!S.lnPlay||laneRun!==run) return; laneSlot=S.lnClick?-4*laneDiv():0; laneNext=performance.now(); laneTick(); };
  if(guitarReady()) go(); else loadGuitar(S.guit).then(go,go); }
function laneTick(){
  if(!S.lnPlay) return;
  const up=laneSeq(), seq=S.lnBack?up.concat(up.slice().reverse()):up, div=laneDiv();
  if(laneSlot>=seq.length&&!S.lnLoop){ stopLane(); return; }
  const beats=Math.ceil(seq.length/div), total=(beats<=2?2:Math.ceil(beats/4)*4)*div; // on complète la mesure par du silence
  const i=mod(laneSlot,total);
  const when=Math.max(0,(laneNext-performance.now())/1000+AHEAD), dt=60/S.bpm/div; // le minuteur peut arriver en retard : le son suit l'horloge audio
  if(S.lnClick&&laneSlot%div===0) tick(laneSlot<0?mod(laneSlot,4*div)===0:(i/div)%4===0,when);
  if(laneSlot>=0){ const n=seq[i]; if(n) pluck(n.m,when,i%div?.44:.52,!seq[i+1]?Math.max(1,dt):S.lnMode==='arp'?dt*1.7:dt*2.2,n.s); laneShow(n||null); }
  laneSlot++; laneNext+=60000/S.bpm/div;
  laneTimer=setTimeout(laneTick,Math.max(0,laneNext-performance.now()));
}
function laneShow(n){
  const c=document.getElementById('laneCursor'); if(c){ if(n){ c.setAttribute('cx',dotX(n.f)); c.setAttribute('cy',strY(n.s)); } c.setAttribute('visibility',n?'visible':'hidden'); }
  const j=n?laneAll().findIndex(x=>x.gi===n.gi&&x.s===n.s&&x.f===n.f):-1;
  document.querySelectorAll('.ltab .lt-n').forEach((g,k)=>{ g.classList.toggle('on',k===j); g.classList.toggle('grp',!!n&&+g.dataset.gi===n.gi); });
  const now=document.getElementById('laneNow'); if(now&&n){ const fl=curFlats(); now.innerHTML=`<b>${laneNoteName(n,n.g,fl)}</b> ${n.deg==='1'?'tonique':ivName(n.deg)}, ${laneChord(n.g,fl)} · voie ${n.g.l+1} · corde ${6-n.s}, case ${n.f}`; }
}
function laneButtons(){
  const p=document.getElementById('lanePlay'); if(p) p.textContent=S.lnPlay?'■ Arrêter':'▶ Jouer';
  document.querySelectorAll('.lane-one').forEach(b=>b.setAttribute('aria-pressed',String(S.lnPlay&&S.lnOnly===+b.dataset.l)));
}
// Avancer note par note
function laneMove(d){ const at=laneStepIdx; stopLane(); const all=laneAll(); laneStepIdx=at<0?(d>0?0:all.length-1):mod(at+d,all.length); const n=all[laneStepIdx]; pluck(n.m,0,.55,0,n.s); laneShow(n); }

/* ----- textes ----- */
const LANE_FING=['index','majeur','annulaire','auriculaire'];
function laneFingers(notes){ const lo=Math.min(...notes.map(n=>n.f)), hi=Math.max(...notes.map(n=>n.f)); return hi-lo>3?null:notes.map(n=>LANE_FING[n.f-lo]); }
function lanePlayer(fl){
  const box=(id,txt,on)=>`<label class="chk"><input type="checkbox" id="${id}"${on?' checked':''}>${txt}</label>`;
  return `<div class="lane-player" aria-live="off"><div class="row"><button type="button" class="btn primary" id="lanePlay">${S.lnPlay?'■ Arrêter':'▶ Jouer'}</button><span class="ctl"><button type="button" class="btn" id="lanePrev" aria-label="Note précédente">◀</button><button type="button" class="btn" id="laneNextBtn" aria-label="Note suivante">▶</button></span><label class="chk" for="laneBpm">Tempo <input type="range" id="laneBpm" min="40" max="200" step="2" value="${S.bpm}"><output id="laneBpmV">${S.bpm}</output></label>${box('laneLoop','Boucle',S.lnLoop)}${box('laneClick','Clic et décompte',S.lnClick)}${box('laneBack','Aller-retour',S.lnBack)}</div>`
    +`<div class="ltab-wrap">${laneTab(fl)}</div>`
    +`<div class="row">${[0,1,2].map(l=>{ const gs=laneInfo.groups.filter(g=>g.l===l); return `<button type="button" class="btn lane-one" data-l="${l}" aria-pressed="false" style="border-left:5px solid ${LANE_COL[l]}">▶ Voie ${l+1} · ${gs.map(g=>laneChord(g,fl)).join(' + ')}</button>`; }).join('')}</div>`
    +`<p class="hint" id="laneNow">${({2:'Croches, deux notes par temps.',3:'Triolets, trois notes par temps.',4:'Doubles croches, quatre notes par temps.'})[laneDiv()]} Au clavier : espace pour jouer ou arrêter, ← et → pour avancer note par note.</p></div>`;
}
function explainPaires(){
  const fl=curFlats(), tn=nm(S.t,fl), G=laneInfo.groups; let h='';
  const where=ns=>[0,1].map(k=>{ const a=ns.filter(n=>n.s%2===k); return a.length?`case${a.length>1?'s':''} ${a.map(n=>n.f).join(', ').replace(/, ([^,]*)$/,' et $1')} sur la corde ${6-a[0].s}`:''; }).filter(Boolean).join(', puis ');
  if(S.lnMode==='arp'){
    const T=LANE_T[S.lnType], n=T.iv.length, k=S.lnK, g=G[0], rs=6-g.notes.find(x=>x.deg==='1').s, fg=laneFingers(g.notes);
    h+=`<h2>${T.scale?tn+' '+T.fr:`Arpège de ${tn} ${T.fr}`}</h2>`+lanePlayer(fl);
    h+=`<p><b>Un dessin, trois fois.</b> Sur la voie 1 (cordes 6 et 5), joue ${g.notes.map(x=>laneNoteName(x,g,fl)).join(', ')} : ${where(g.notes)}. Monte de 2 cases, rejoue le même dessin sur les cordes 4 et 3. Monte encore de 3 cases, et c'est le même sur les cordes 2 et 1.</p>`;
    h+=`<p><b>Pourquoi ça marche.</b> Dans chaque paire, les deux cordes sont accordées à la quarte, donc le dessin ne change jamais. D'une paire à la suivante, tu joues les mêmes notes une octave plus haut. Le dernier saut fait 3 cases au lieu de 2 parce que la corde de Si est accordée un demi-ton plus bas que la règle.</p>`;
    h+=`<p><b>Où est la tonique.</b> Ici sur la corde ${rs} de la voie 1 (en rouge)${k?`, et tu pars du ${T.lab[k]}`:''}. Change le départ pour jouer les mêmes notes dans une autre zone du manche : ${n} départs, ${n} dessins, et tout le manche est couvert.</p>`;
    h+=fg?`<p><b>Doigté.</b> ${fg.map((f,i)=>`${laneNoteName(g.notes[i],g,fl)} ${f}`).join(', ')}. Le même dans les trois voies.</p>`:`<p><b>Doigté.</b> Ce dessin dépasse quatre cases : glisse la main au changement de corde, ou essaie un autre départ.</p>`;
    if(T.scale) h+=`<p>Avec cinq notes par octave, chaque voie en porte trois sur une corde et deux sur l'autre : tu retrouves une diagonale de l'onglet Gammes, vue par paires.</p>`;
  } else if(S.lnMode==='rel'){
    const [a,b]=G, A=laneChord(a,fl), B=laneChord(b,fl);
    h+=`<h2>${A} et ${B}, deux relatives</h2>`+lanePlayer(fl);
    h+=`<p><b>Deux arpèges au même endroit.</b> ${A} (trait clair) et ${B} (trait jaune) ont deux notes sur trois en commun. Sur chaque voie, tu joues le premier puis le second${Math.abs(laneMean(a.notes)-laneMean(b.notes))<4?' sans déplacer la main':''}.</p>`;
    h+=`<p><b>Ce que ça donne.</b> Les degrés sont comptés depuis ${tn}. ${S.lnKey==='min'?`Sur un accord de ${A}, l'arpège de ${B} joue ♭3, 5 et ♭7 : tu entends ${tn}m7 sans apprendre un nouveau dessin.`:`Sur un accord de ${A}, l'arpège de ${B} joue 6, 1 et 3 : tu entends ${tn}6, la couleur country et soul.`}</p>`;
  } else {
    const names=G.map(g=>laneChord(g,fl));
    h+=`<h2>${names.join(', ')}</h2>`+lanePlayer(fl);
    h+=`<p><b>Un accord par voie.</b> ${G.map(g=>`<b>${laneChord(g,fl)}</b> sur les cordes ${LANE_NAMES[g.l]}`).join(', ')}. Pour chaque accord, le site choisit le dessin le plus proche du précédent. Sur les notes, les degrés sont comptés depuis la tonique de l'accord joué.</p>`;
    h+=S.lnKey==='min'?`<p><b>À jouer sur ${names[0]}.</b> ${names[1]} apporte la ♭7, ${names[2]} ajoute la 9 : en trois arpèges simples tu montes jusqu'à ${tn}m9.</p>`
      :`<p><b>À jouer sur ${names[0]}.</b> ${names[1]} apporte la 7 majeure, ${names[2]} la 6 : trois arpèges simples, et l'accord de ${tn} s'enrichit.</p>`;
  }
  return h;
}
function sidePaires(){
  const fl=curFlats();
  let h=`<h3>Les trois voies</h3><table class="ref"><tr><th>Voie</th><th>Cordes</th><th>Cases</th><th>${S.lnMode==='chain'?'Accord':'Décalage'}</th></tr>`
    +[0,1,2].map(l=>{ const gs=laneInfo.groups.filter(g=>g.l===l), fs=gs.flatMap(g=>g.notes.map(n=>n.f)); return `<tr><td style="border-left:5px solid ${LANE_COL[l]}">${l+1}</td><td>${LANE_NAMES[l]}</td><td>${Math.min(...fs)} à ${Math.max(...fs)}</td><td>${S.lnMode==='chain'?laneChord(gs[0],fl):l?`+${LANE_SHIFT[l]-LANE_SHIFT[l-1]} cases`:'départ'}</td></tr>`; }).join('')+'</table>';
  h+=`<h3>Comment travailler</h3>`;
  if(S.lnMode==='arp') h+=`<p>1. Une seule voie en boucle, jusqu'à ne plus regarder.<br>2. Les trois voies à la suite, en disant « plus deux, plus trois » à chaque saut.<br>3. L'aller-retour, puis un autre départ.</p>`;
  else if(S.lnMode==='rel') h+=`<p>Joue la paire sur une seule voie, puis enchaîne les trois. Ensuite improvise en mélangeant les deux arpèges : tu ne penses plus qu'à une zone, pas à deux accords.</p>`;
  else h+=`<p>Apprends chaque arpège seul avec les boutons de voie, puis enchaîne lentement. Enregistre l'accord de départ en boucle et joue par-dessus pour entendre ce que chaque arpège ajoute.</p>`;
  const alt=S.lnMode==='arp'&&(S.lnType==='m'||S.lnType==='M');
  if(alt){ const mi=S.lnType==='m', rt=mod(S.t+(mi?3:9),12); h+=`<h3>Aller plus loin</h3><div class="row"><button type="button" class="btn lane-go" data-go='${JSON.stringify({lnMode:'rel',lnKey:mi?'min':'maj'})}'>Avec sa relative, ${nm(rt,flatsFor(rt,!mi))}${mi?'':'m'}</button><button type="button" class="btn lane-go" data-go='${JSON.stringify({lnMode:'chain',lnKey:mi?'min':'maj'})}'>Enchaîner trois accords</button></div>`; }
  return h;
}
function renderPairesCtx(c){
  const go=p=>{ stopLane(); set(p); };
  c.appendChild(seg('Travailler',[['arp','Un arpège'],['rel','Deux relatives'],['chain','Trois accords']],S.lnMode,v=>go({lnMode:v})));
  if(S.lnMode!=='arp'){ c.appendChild(seg('Accord de départ',[['min','Mineur'],['maj','Majeur']],S.lnKey,v=>go({lnKey:v}))); return; }
  c.appendChild(seg('Arpège',[['#','3 notes'],['m','Mineur'],['M','Majeur'],['#','4 notes'],['m7','m7'],['maj7','maj7'],['7','7'],['m7b5','m7♭5'],['#','Penta'],['pmin','Mineure'],['pmaj','Majeure']],S.lnType,v=>go({lnType:v,lnK:0})));
  const T=LANE_T[S.lnType];
  c.appendChild(seg('Première note',T.lab.map((lab,k)=>[k,lab,T.scale?'':`tonique corde ${6-laneShape(S.t,S.lnType,k).find(x=>x.deg==='1').s}`]),S.lnK,v=>go({lnK:v})));
}
function wirePaires(){
  const on=(id,ev,f)=>{ const e=document.getElementById(id); if(e) e.addEventListener(ev,()=>f(e)); };
  on('lanePlay','click',()=>{ S.lnPlay?stopLane():startLane(); });
  on('lanePrev','click',()=>laneMove(-1)); on('laneNextBtn','click',()=>laneMove(1));
  on('laneBpm','input',e=>{ S.bpm=+e.value; document.getElementById('laneBpmV').textContent=S.bpm; });
  on('laneLoop','change',e=>{ S.lnLoop=e.checked; }); on('laneClick','change',e=>{ S.lnClick=e.checked; });
  on('laneBack','change',e=>{ stopLane(); S.lnBack=e.checked; });
  document.querySelectorAll('.lane-one').forEach(b=>b.addEventListener('click',()=>{ const l=+b.dataset.l; S.lnPlay&&S.lnOnly===l?stopLane():startLane(l); }));
  document.querySelectorAll('.lane-go').forEach(b=>b.addEventListener('click',()=>{ stopLane(); set(JSON.parse(b.dataset.go)); }));
  laneButtons();
}
document.addEventListener('keydown',e=>{
  if(S.tab!=='paires'||e.repeat||e.ctrlKey||e.metaKey||e.altKey) return;
  const el0=e.target, tag=el0&&el0.tagName;
  if(/^(INPUT|SELECT|TEXTAREA)$/.test(tag||'')) return;
  if(e.key===' '){ if(/^(BUTTON|A)$/.test(tag||'')) return; e.preventDefault(); S.lnPlay?stopLane():startLane(); }
  else if(e.key==='ArrowRight'||e.key==='ArrowLeft'){ e.preventDefault(); laneMove(e.key==='ArrowRight'?1:-1); }
});

/* ---------- Onglets et adresse ---------- */
/* ---------- Métronome et accordeur ---------- */
// Mesures : [nom, voyants, voyants par battement compté, valeur battue, accents de départ]
const SIGS=[['2/4',2,1,'noire',[0]],['3/4',3,1,'noire',[0]],['4/4',4,1,'noire',[0]],['5/4',5,1,'noire',[0]],['6/8',6,3,'noire pointée',[0,3]],['7/8',7,1,'croche',[0,2,4]],['12/8',12,3,'noire pointée',[0,3,6,9]]];
const CLICKS=[['bois','Bois'],['claves','Claves'],['cloche','Cloche'],['charley','Charley'],['bip','Bip']], UPS=[0,1,2,5];
const accOf=i=>Array.from({length:SIGS[i][1]},(_,k)=>SIGS[i][4].includes(k)?2:1);
const M={bpm:80, sig:2, div:0, son:0, up:0, vol:70, acc:accOf(2), run:false, bar:0, beat:-1, sub:-1, ms:0, tun:0, la:440, chrom:false, mic:false};
const SAVED=['bpm','sig','div','son','up','vol','acc','tun','la','chrom'];
try{ const o=JSON.parse(localStorage.getItem('outils')||'{}'); if(SIGS[o.sig]&&CLICKS[o.son]&&Array.isArray(o.acc)&&o.acc.length===SIGS[o.sig][1]&&o.bpm>=30&&o.bpm<=260) SAVED.forEach(k=>{ if(typeof o[k]===typeof M[k]) M[k]=o[k]; }); }catch(e){}
const keepTools=()=>{ try{ localStorage.setItem('outils',JSON.stringify(Object.fromEntries(SAVED.map(k=>[k,M[k]])))); }catch(e){} };
const divsOf=()=>SIGS[M.sig][3]==='noire'?['Noires','Croches','Triolets','Doubles']:['Croches','Doubles'];
const divN=()=>Math.min(M.div,divsOf().length-1)+1;
const tempoName=b=>[[60,'Largo'],[66,'Larghetto'],[76,'Adagio'],[108,'Andante'],[120,'Moderato'],[168,'Allegro'],[176,'Vivace'],[200,'Presto']].find(x=>b<x[0])?.[1]||'Prestissimo';
const byIdM=id=>document.getElementById(id), calm=()=>!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);
const UI={}; // pièces mobiles de la façade, mises à jour sans tout redessiner

/* Sons du clic : vraies percussions, en WAV pour que l'attaque tombe pile */
const clicks={}; let clicksLoading=null;
function loadClicks(){
  if(clicksLoading) return clicksLoading;
  const O=window.OfflineAudioContext||window.webkitOfflineAudioContext, dec=new O(1,1,44100);
  clicksLoading=Promise.all(CLICKS.slice(0,4).flatMap(([k])=>['fort','doux'].map(v=>fetch(`sons/clic/${k}-${v}.wav`).then(r=>{ if(!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then(a=>new Promise((ok,ko)=>dec.decodeAudioData(a,ok,ko))).then(b=>{ clicks[k+v]=b; }))));
  clicksLoading.catch(()=>{ clicksLoading=null; }); return clicksLoading;
}
let clickOut=null, clickLive=[];
// Volume du clic, puis écrêtage doux : droit jusqu'à .7, arrondi ensuite sans jamais dépasser 1 (entrée divisée par 4, la courbe la rétablit)
const clickGain=()=>Math.pow(M.vol/100,1.6)*3.2/4;
const softClip=x=>{ const a=Math.abs(x); return a<=.7?x:Math.sign(x)*(.7+.3*Math.tanh((a-.7)/.3)); };
function clickBus(){
  const g=AC.createGain(), ws=AC.createWaveShaper(), n=4097, c=new Float32Array(n);
  for(let i=0;i<n;i++) c[i]=softClip((i/(n-1)*2-1)*4);
  ws.curve=c; g.connect(ws); ws.connect(AC.destination); return g;
}
// force : 2 accent, 1 temps normal, 0 subdivision
function clickAt(t,force){
  if(!clickOut) clickOut=clickBus(); clickOut.gain.value=clickGain();
  const k=CLICKS[M.son][0], b=clicks[k+(force===2?'fort':'doux')], g=AC.createGain(), lvl=[.32,.68,1][force]; g.connect(clickOut); let src;
  if(b){ src=AC.createBufferSource(); src.buffer=b; src.playbackRate.value=force===2?1.12:force?1:.94; g.gain.value=lvl; src.connect(g); src.start(t); }
  else { src=AC.createOscillator(); src.frequency.value=[900,1100,1650][force]; g.gain.setValueAtTime(lvl*.35,t); g.gain.exponentialRampToValueAtTime(.0001,t+.05); src.connect(g); src.start(t); src.stop(t+.06); }
  clickLive=clickLive.filter(x=>x.t>t-1); clickLive.push({src,t});
}
let metT=null, metQ=[], metNext=0, metPos={bar:1,beat:0,sub:0}, metFrom=0, metLast=null, metLoop=0, upBar=0;
const metStep=()=>60/M.bpm/SIGS[M.sig][2]/divN();
function metPump(){
  if(!M.run) return; const now=AC.currentTime, lim=now+(document.hidden?1.9:.14); // onglet caché : le navigateur ralentit les minuteurs, on prévoit plus loin
  if(metNext<now-.02) metNext=now+.05; // retour de veille
  while(metNext<lim){
    const p=metPos; if(p.beat>=M.acc.length){ p.beat=0; p.sub=0; }
    if(!p.beat&&!p.sub&&UPS[M.up]&&p.bar>1&&(p.bar-1)%4===0&&p.bar!==upBar){ upBar=p.bar; M.bpm=Math.min(260,M.bpm+UPS[M.up]); }
    const a=M.acc[p.beat]; if(a) clickAt(metNext,p.sub?0:a);
    const step=metStep(); metQ.push({t:metNext,bar:p.bar,beat:p.beat,sub:p.sub,len:step*divN(),bpm:M.bpm}); metNext+=step;
    if(++p.sub>=divN()){ p.sub=0; if(++p.beat>=M.acc.length){ p.beat=0; p.bar++; } }
  }
  metT=setTimeout(metPump,25);
}
function metPlay(){
  if(M.run) return; if(!ac()) return; M.run=true; toolsSync(); const go=()=>{ if(!M.run||metT) return; metQ=[]; metNext=AC.currentTime+.09; metFrom=metNext; metPos={bar:M.bar+1,beat:0,sub:0}; metPump(); const id=++metLoop; requestAnimationFrame(()=>metDraw(id)); };
  M.son===4?go():loadClicks().then(go,go);
}
function metHalt(){ clearTimeout(metT); metT=null; if(AC) clickLive.forEach(x=>{ if(x.t>AC.currentTime){ try{ x.src.stop(0); }catch(e){} } }); clickLive=[]; metQ=[]; }
function metPause(){ if(!M.run) return; if(metT) M.ms+=Math.max(0,AC.currentTime-metFrom)*1000; M.run=false; metHalt(); M.beat=M.sub=-1; metLast=null; keepTools(); toolsSync(); }
function metStop(){ const r=M.run; M.run=false; if(r) metHalt(); M.bar=0; M.ms=0; upBar=0; M.beat=M.sub=-1; metLast=null; toolsSync(); }
const metToggle=()=>M.run?metPause():metPlay();
function setBpm(v){ v=Math.max(30,Math.min(260,Math.round(v))); if(v===M.bpm) return; M.bpm=v; keepTools(); toolsSync(); }
// Battre le tempo : moyenne des derniers coups, on repart de zéro après deux secondes sans coup
let taps=[];
function tap(){ const t=performance.now(); if(taps.length&&t-taps[taps.length-1]>2100) taps=[]; taps.push(t); taps=taps.slice(-6); if(taps.length>1) setBpm(60000/((t-taps[0])/(taps.length-1))); if(UI.tapLed){ UI.tapLed.setAttribute('fill',AMP_ON); setTimeout(()=>UI.tapLed&&UI.tapLed.setAttribute('fill','#39362f'),110); } }
function metDraw(id){
  if(!M.run||id!==metLoop) return; const now=AC.currentTime-(AC.outputLatency||0); let ch=null;
  while(metQ.length&&metQ[0].t<=now) ch=metQ.shift();
  if(ch){ M.bar=ch.bar; M.beat=ch.beat; M.sub=ch.sub; if(!ch.sub) metLast=ch; toolsSync(); }
  if(UI.clock) UI.clock(M.ms+Math.max(0,now-metFrom)*1000);
  if(UI.swing&&metLast&&!calm()) UI.swing(Math.min(1,(now-metLast.t)/metLast.len),(metLast.bar*M.acc.length+metLast.beat)%2);
  requestAnimationFrame(()=>metDraw(id));
}

/* Afficheur à segments */
const SEG7={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abcdfg',' ':''};
function digits(g,x,y,h,n){
  const w=h*.54, t=h*.12, gap=h*.3, L=[];
  for(let i=0;i<n;i++){ const X=x+i*(w+gap), q=t/2, e=h*.018, H=(xx,yy)=>`M${xx+q+e} ${yy}l${q} ${-q}H${xx+w-t-e}l${q} ${q}l${-q} ${q}H${xx+t+e}Z`, V=(xx,yy)=>`M${xx} ${yy+q+e}l${q} ${q}V${yy+h/2-t-e}l${-q} ${q}l${-q} ${-q}V${yy+t+e}Z`;
    const d={a:H(X,y),g:H(X,y+h/2),d:H(X,y+h),f:V(X,y),b:V(X+w,y),e:V(X,y+h/2),c:V(X+w,y+h/2)}, s={}; Object.keys(d).forEach(k=>{ s[k]=el('path',{d:d[k],class:'seg7'},g); }); L.push(s); }
  return v=>{ const str=String(v).padStart(n,' ').slice(-n); L.forEach((s,i)=>Object.keys(s).forEach(k=>s[k].setAttribute('class',(SEG7[str[i]]||'').includes(k)?'seg7 on':'seg7'))); };
}
function screen(svg,x,y,w,h){ el('rect',{x,y,width:w,height:h,rx:7,fill:'#050403',stroke:ampUrl('ecrou'),'stroke-width':3.5},svg); el('rect',{x:x+3,y:y+3,width:w-6,height:h-6,rx:5,fill:ampUrl('ecran')},svg); }
const glare=(svg,x,y,w,h)=>el('path',{d:`M${x+5} ${y+5}H${x+w*.62}L${x+w*.4} ${y+h*.42}Q${x+w*.2} ${y+h*.3} ${x+5} ${y+h*.36}Z`,fill:'#fff',opacity:.045,'pointer-events':'none'},svg);
const amber=(g,x,y,t,z,a,o)=>{ const e=el('text',{x,y,'font-size':z,'text-anchor':a||'middle','font-weight':600,fill:AMP_ON,opacity:o||1},g); e.textContent=t; return e; };
// Voyant à facettes : r rouge, a ambre, v vert
function jewel(g,x,y,r,col,on){
  if(on) el('circle',{cx:x,cy:y,r:r*2.1,fill:ampUrl('halo-'+col),'pointer-events':'none'},g);
  el('circle',{cx:x+1,cy:y+3,r:r*1.28,fill:'#000',opacity:.55,filter:ampUrl('ombre')},g); el('circle',{cx:x,cy:y,r:r*1.28,fill:ampUrl('chrome'),stroke:'#2c2c2c','stroke-width':.8},g);
  el('circle',{cx:x,cy:y,r,fill:ampUrl(`joyau-${col}${on?'':'0'}`)},g); el('path',{d:`M${x} ${y-r}L${x+r*.62} ${y}L${x} ${y+r}L${x-r*.62} ${y}ZM${x-r} ${y}H${x+r}`,fill:'none',stroke:'#fff','stroke-width':.9,opacity:on?.55:.2},g);
}
// Potard continu : on le tourne à la souris, au doigt, à la molette ou aux flèches
function contDial(label,key,k,min,max,get,put,o){
  o=o||{}; const R=KNOB_R*k, W=Math.ceil(2*R+44), x=W/2, y=R+26, f=face('',W,Math.ceil(y+R+36),'dial'), a=v=>-135+270*(v-min)/(max-min); f.setAttribute('role','presentation');
  for(let i=0;i<=20;i++){ const q=polar(x,y,R+7,-135+i*13.5), w=polar(x,y,R+(i%5?12:16),-135+i*13.5); el('path',{d:`M${q[0]} ${q[1]}L${w[0]} ${w[1]}`,stroke:AMP_TX,'stroke-width':i%5?1.1:2,opacity:i%5?.7:1},f.svg); }
  [[min,-135],[max,135]].forEach(([v,b])=>{ const q=polar(x,y,R+17,b); ink(f.svg,q[0],q[1]+13,String(v),{z:13}); });
  const g=el('g',{class:'knob hot',role:'slider',tabindex:0,'aria-label':o.aria||label,'aria-valuemin':min,'aria-valuemax':max},f.svg), sk=el('g',{transform:`translate(${x} ${y}) scale(${k})`},g), p=knobSkin(sk,0,0); g.dataset.k=key;
  const show=()=>{ p.setAttribute('transform',`rotate(${a(get())})`); g.setAttribute('aria-valuenow',get()); if(o.fmt&&f.lab) f.lab.textContent=o.fmt(get()); };
  const step=d=>{ put(Math.max(min,Math.min(max,get()+d))); show(); };
  let drag=null; const at=e=>{ const b=f.svg.getBoundingClientRect(), z=b.width/f.svg.viewBox.baseVal.width; return Math.atan2((e.clientX-b.left)/z-x,-((e.clientY-b.top)/z-y))*180/Math.PI; };
  g.addEventListener('pointerdown',e=>{ drag={a:at(e),v:get()}; if(g.setPointerCapture) g.setPointerCapture(e.pointerId); });
  g.addEventListener('pointermove',e=>{ if(!drag) return; const n=at(e); drag.v=Math.max(min,Math.min(max,drag.v+(mod(n-drag.a+180,360)-180)/270*(max-min))); drag.a=n; put(Math.round(drag.v)); show(); });
  ['pointerup','pointercancel'].forEach(v=>g.addEventListener(v,()=>{ drag=null; }));
  g.addEventListener('wheel',e=>{ e.preventDefault(); step(e.deltaY<0?1:-1); },{passive:false});
  g.addEventListener('keydown',e=>{ const d={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1,PageUp:10,PageDown:-10}[e.key]; if(!d) return; e.preventDefault(); e.stopPropagation(); step(d); });
  f.lab=ink(f.svg,x,y+R+31,label,{b:1,z:16}); show(); f.show=show; return f;
}
// Pédale à capuchon doré
function stomp(svg,key,x,y,k,label,on,aria){
  const g=hot(svg,key,{x:x-40*k,y:y-42*k,width:80*k,height:84*k+26},on,{'aria-label':aria||label}), b=el('g',{transform:`translate(${x} ${y}) scale(${k})`},g);
  part(b,'pedale',0,0,1.14);
  const t=ink(g,x,y+42*k+18,label,{b:1,z:16}); return {g,t};
}
function metPanel(box){
  // afficheur
  const small=narrow(), W=small?350:664, e1=small?44:84, e2=small?298:W-88, h1=small?26:40, h2=small?66:92, d=face('',W,176,'display'); d.setAttribute('role','presentation'); const s=d.svg; screen(s,3,3,W-6,170);
  amber(s,e1,34,'Mesure',15,'middle',.8); amber(s,e2,34,'Temps',15,'middle',.8);
  const G=el('g',{transform:'translate(9 0) skewX(-5)'},s), bx=small?86:227, by=small?41:24, mx=small?246:W-158, sx=small?292:W-82, bar=digits(G,small?14:37,48,h1,3), bpm=digits(G,bx,by,h2,3), mm=digits(G,mx,48,h1,2), ss=digits(G,sx,48,h1,2);
  [.3,.7].forEach(k=>el('circle',{cx:(mx+h1*1.38+sx)/2,cy:48+h1*k,r:small?1.9:2.8,fill:AMP_ON},G));
  const name=amber(s,W/2,143,'',17), up=amber(s,small?W/2:84,small?26:118,'',14,'middle',.8), N=small?17:27, leds=Array.from({length:N},(_,i)=>el('rect',{x:W/2-N*9+i*18+3,y:156,width:12,height:6,rx:2,fill:'#2b1c08'},s)), hint=amber(s,W/2,164,small?'Touche le chiffre pour écrire un tempo.':'Clique le chiffre pour écrire un tempo, un voyant pour changer son accent.',13.5,'middle',.75); glare(s,3,3,W-6,170);
  // un clic sur le grand chiffre ouvre la saisie : Entrée valide, Échap annule
  const field=document.createElement('input'); field.type='number'; field.min=30; field.max=260; field.step=1; field.inputMode='numeric'; field.className='bpm-in'; field.hidden=true; field.setAttribute('aria-label','Tempo, de 30 à 260'); d.body.appendChild(field);
  const num=hot(s,'saisie',{x:bx-9,y:by-12,width:h2*2.2+26,height:h2+20},()=>{ const k=s.getBoundingClientRect().width/W||1; Object.assign(field.style,{fontSize:Math.round(h2*k)+'px',left:(bx-9)/W*100+'%',width:(h2*2.2+26)/W*100+'%',top:(by-12)/176*100+'%',height:(h2+20)/176*100+'%'}); field.value=M.bpm; field.hidden=false; UI.edit=true; G.setAttribute('opacity','.12'); field.focus(); field.select(); },{});
  const close=ok=>{ if(!UI.edit) return; UI.edit=false; const v=parseFloat(field.value); field.hidden=true; G.setAttribute('opacity','1'); if(ok&&v>0) setBpm(v); };
  field.addEventListener('blur',()=>close(true)); field.addEventListener('keydown',e=>{ e.stopPropagation(); if(e.key==='Enter'||e.key==='Escape'){ e.preventDefault(); close(e.key==='Enter'); if(num.focus) num.focus(); } });
  UI.clock=ms=>{ const t=Math.floor(ms/1000), m=Math.floor(t/60)%100; if(t===UI._t) return; UI._t=t; mm(m); ss(String(t%60).padStart(2,'0')); }; UI._t=-1;
  UI.swing=(f,odd)=>{ const e=.5-Math.cos(f*Math.PI)/2, c=Math.round((odd?1-e:e)*(N-1)); if(c===UI._c) return; UI._c=c; leds.forEach((r,i)=>r.setAttribute('fill',i===c?'#ffd28a':Math.abs(i-c)===1?'#a8691a':'#2b1c08')); };
  UI.screen=()=>{ const idle=!M.run&&!M.bar; bar(M.bar||(M.run?1:0)); bpm(M.bpm); num.setAttribute('aria-label',`Tempo ${M.bpm}, cliquer pour saisir une valeur`); name.textContent=!M.run&&M.bar?`En pause, reprise à la mesure ${M.bar+1}`:`${tempoName(M.bpm)}, à la ${SIGS[M.sig][3]}`; up.textContent=UPS[M.up]?`+${UPS[M.up]} / 4 mesures`:''; hint.setAttribute('opacity',idle?.75:0); leds.forEach(r=>r.setAttribute('opacity',idle?0:1)); if(!M.run){ UI._c=null; leds.forEach(r=>r.setAttribute('fill','#2b1c08')); UI.clock(M.ms); } };
  // un voyant par temps ; un clic change sa force
  const n=M.acc.length, per=small&&n>6?6:n, rows=Math.ceil(n/per), LW=small?340:W, sp=Math.min(96,LW/per), L=face('Temps de la mesure',LW,rows*84,'beats');
  const cells=M.acc.map((_,i)=>{ const x=LW/2+((i%per)-(Math.min(per,n-Math.floor(i/per)*per)-1)/2)*sp, y=29+Math.floor(i/per)*84, g=hot(L.svg,'temps'+i,{x:x-sp/2+1,y:y-29,width:sp-2,height:83},()=>{ M.acc[i]=mod(M.acc[i]-1,3); if(!M.acc.some(a=>a)) M.acc[i]=2; keepTools(); toolsSync(); },{}); return {g,x,y,i,sig:''}; });
  UI.beats=()=>cells.forEach(c=>{ const a=M.acc[c.i], on=M.run&&M.beat===c.i, k=[a,on,on?M.sub:-1].join(); if(k===c.sig) return; c.sig=k; while(c.g.children.length>1) c.g.removeChild(c.g.children[1]);
    const lit=on&&a>0, r=Math.min(a===2?20:14.5,sp*.3*(a===2?1:.74)); jewel(c.g,c.x,c.y,r,a===2?'r':a?'a':'n',lit); ink(c.g,c.x,c.y+43,String(c.i+1),{z:15,on:lit,b:a===2?1:0}).setAttribute('opacity',a?1:.45);
    const dn=divN(); if(dn>1) for(let q=0;q<dn;q++) el('circle',{cx:c.x+(q-(dn-1)/2)*9,cy:c.y+51,r:2.6,fill:on&&M.sub===q?AMP_ON:a?'#6b5a36':'#33312b'},c.g);
    c.g.setAttribute('aria-label',`Temps ${c.i+1} : ${['muet','normal','accentué'][a]}`); });
  // pédales
  const F=face('Commandes',300,122,'pedals'), tp=stomp(F.svg,'tap',48,56,.82,'Taper',e=>{ if(!e||e.type==='keydown'||e.detail===0) tap(); },'Taper le tempo'), pl=stomp(F.svg,'jouer',150,55,1.04,'',metToggle), st=stomp(F.svg,'arret',252,56,.82,'Arrêt',metStop,'Arrêt et remise à zéro');
  tp.g.addEventListener('pointerdown',tap); UI.tapLed=el('circle',{cx:48,cy:13,r:4,fill:'#39362f',stroke:'#8b8b87'},F.svg); const led=el('circle',{cx:150,cy:7,r:5,fill:'#39362f',stroke:'#8b8b87'},F.svg);
  UI.play=()=>{ pl.t.textContent=M.run?'Pause':'Jouer'; pl.g.setAttribute('aria-label',M.run?'Pause':'Jouer'); led.setAttribute('fill',M.run?(M.beat===0?'#ff5a30':'#b32a10'):'#39362f'); };
  const knobT=contDial('Tempo','tempo',1.3,30,260,()=>M.bpm,setBpm), minus=btn('−',()=>setBpm(M.bpm-1)), plus=btn('+',()=>setBpm(M.bpm+1)); minus.setAttribute('aria-label','Tempo moins 1'); plus.setAttribute('aria-label','Tempo plus 1'); knobT.body.insertBefore(minus,knobT.body.children[0]); knobT.body.appendChild(plus); UI.tempo=knobT.show;
  if(small){ const j=btn('Aller à l\'accordeur',()=>byIdM('tuner').scrollIntoView({behavior:calm()?'auto':'smooth'})); j.className+=' tool-jump'; box.appendChild(j); }
  const vol=contDial('Volume','volume',1,0,100,()=>M.vol,v=>{ M.vol=v; if(clickOut) clickOut.gain.value=clickGain(); keepTools(); });
  box.appendChild(d); box.appendChild(L); const mid=document.createElement('div'); mid.className='tool-row'; [knobT,F,vol].forEach(x=>mid.appendChild(x)); box.appendChild(mid);
  const re=p=>{ Object.assign(M,p); keepTools(); renderTools(); }, low=document.createElement('div'); low.className='tool-row tool-low';
  low.appendChild(seg('Mesure',SIGS.map((x,i)=>[i,x[0]]),M.sig,i=>re({sig:i,acc:accOf(i)})));
  low.appendChild(seg('Rythme',divsOf().map((x,i)=>[i,x]),divN()-1,i=>re({div:i})));
  low.appendChild(seg('Son',CLICKS.map((x,i)=>[i,x[1]]),M.son,i=>{ re({son:i}); if(!M.run&&ac()) (i===4?Promise.resolve():loadClicks()).then(()=>{ const t=AC.currentTime+.03; clickAt(t,2); clickAt(t+.22,1); },()=>{}); }));
  low.appendChild(seg('Accélérer',UPS.map((x,i)=>[i,x?'+'+x:'Non']),M.up,i=>re({up:i})));
  box.appendChild(low);
}

/* Accordeur */
const TUNINGS=[['Standard',[40,45,50,55,59,64]],['Mi grave en Ré',[38,45,50,55,59,64]],['Un demi-ton plus bas',[39,44,49,54,58,63]],['Un ton plus bas',[38,43,48,53,57,62]],['Ré La Ré Sol La Ré',[38,45,50,55,57,62]],['Accord de Sol ouvert',[38,43,50,55,59,62]],['Accord de Ré ouvert',[38,45,50,54,57,62]]];
const midiOf=f=>69+12*Math.log2(f/M.la), octave=m=>Math.floor(m/12)-2; // octaves à la française : Mi grave = Mi 1, La du diapason = La 3
const fr1=x=>x.toFixed(1).replace('.',',');
// Hauteur d'un signal par autocorrélation normalisée : premier pic presque aussi haut que le meilleur, affiné par une parabole
function pitchOf(b,sr){
  let e=0; for(let i=0;i<b.length;i++) e+=b[i]*b[i]; const rms=Math.sqrt(e/b.length); if(rms<.0035) return null;
  const lo=Math.floor(sr/1450), hi=Math.min(Math.floor(sr/55),b.length>>1), W=b.length-hi, n=new Float32Array(hi+1); let m0=0; for(let i=0;i<W;i++) m0+=b[i]*b[i]; let mt=m0;
  for(let t=1;t<=hi;t++){ mt+=b[t+W-1]*b[t+W-1]-b[t-1]*b[t-1]; if(t<lo-1) continue; let r=0; for(let i=0;i<W;i++) r+=b[i]*b[i+t]; n[t]=2*r/(m0+mt); }
  let best=0; const P=[]; for(let t=lo;t<hi;t++) if(n[t]>n[t-1]&&n[t]>=n[t+1]&&n[t]>.5){ P.push(t); if(n[t]>best) best=n[t]; }
  if(best<.86) return null; const t=P.find(q=>n[q]>best*.965), y0=n[t-1], y1=n[t], y2=n[t+1], d=(y0-y2)/(2*(y0-2*y1+y2)); return {f:sr/(t+d),clarity:y1,rms};
}
const T={last:0, seen:0, hist:[], needle:-50, vel:0, read:null, str:-1, src:null, stream:null, an:null, buf:null, err:'', ok:0};
// Corde visée (ou demi-ton le plus proche en mode chromatique) et écart en cents
function aim(f){ const m=midiOf(f); if(M.chrom){ const k=Math.round(m); return {midi:k,cents:(m-k)*100,str:-1}; } const tu=TUNINGS[M.tun][1], s=tu.reduce((a,x,i)=>Math.abs(x-m)<Math.abs(tu[a]-m)?i:a,0); return {midi:tu[s],cents:(m-tu[s])*100,str:s}; }
function micOff(){ M.mic=false; if(T.stream) T.stream.getTracks().forEach(t=>t.stop()); if(T.src) T.src.disconnect(); T.stream=T.src=T.an=null; T.read=null; T.hist=[]; T.ok=0; }
function micOn(){
  const md=typeof navigator!=='undefined'&&navigator.mediaDevices; T.err=''; if(!md||!md.getUserMedia){ T.err="Ce navigateur ne donne pas accès au micro ici."; renderTools(); return; }
  M.mic=true; renderTools(); const ctx=ac();
  md.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}}).then(st=>{ if(!M.mic||S.tab!=='outils'){ st.getTracks().forEach(t=>t.stop()); return; }
    T.stream=st; T.src=ctx.createMediaStreamSource(st); T.an=ctx.createAnalyser(); T.an.fftSize=ctx.sampleRate>50000?8192:4096; T.buf=new Float32Array(T.an.fftSize); T.src.connect(T.an); const an=T.an; requestAnimationFrame(n=>tuneLoop(n,an));
  }).catch(e=>{ micOff(); T.err=e&&e.name==='NotAllowedError'?"Micro refusé : autorise-le dans la barre d'adresse.":"Aucun micro trouvé."; renderTools(); });
}
function tuneLoop(now,an){
  if(!T.an||T.an!==an) return;
  if(now-T.last>45){ T.last=now; T.an.getFloatTimeDomainData(T.buf); const p=pitchOf(T.buf,AC.sampleRate);
    if(p){ if(T.hist.length&&Math.abs(Math.log2(p.f/T.hist[T.hist.length-1]))>.04) T.hist=[]; T.hist.push(p.f); T.hist=T.hist.slice(-7); if(T.hist.length>2){ const f=T.hist.slice().sort((a,b)=>a-b)[T.hist.length>>1]; T.seen=now; T.read={f,...aim(f)}; T.ok=Math.abs(T.read.cents)<=4?T.ok+1:0; } }
    else if(now-T.seen>1600){ T.read=null; T.hist=[]; T.ok=0; }
    if(UI.tuner) UI.tuner(); }
  // aiguille amortie, comme un vrai cadran
  const goal=T.read?Math.max(-54,Math.min(54,T.read.cents)):-54; T.vel=T.vel*.72+(goal-T.needle)*.085; T.needle+=T.vel; if(UI.needle) UI.needle(T.needle); requestAnimationFrame(n=>tuneLoop(n,an));
}
function tunePanel(box){
  const small=narrow(), W=470,H=250,B=188,cx=W/2,cy=262,R=200, f=face('',W,H,'meter'), s=f.svg, ang=c=>c*.92; f.setAttribute('role','presentation');
  el('rect',{x:3,y:3,width:W-6,height:H-6,rx:12,fill:'#0b0b0b',stroke:ampUrl('ecrou'),'stroke-width':5},s); el('rect',{x:14,y:14,width:W-28,height:B-10,rx:6,fill:M.mic?ampUrl('cadran'):ampUrl('cadran0')},s);
  const arc=(r,a,b)=>{ const p=polar(cx,cy,r,ang(a)), q=polar(cx,cy,r,ang(b)); return `M${p[0]} ${p[1]}A${r} ${r} 0 0 1 ${q[0]} ${q[1]}`; }, K='#1d1509';
  el('path',{d:arc(R,-50,50),fill:'none',stroke:K,'stroke-width':2.4},s); el('path',{d:arc(R+9,-5,5),fill:'none',stroke:'#1f7a3a','stroke-width':13},s); el('path',{d:arc(R+4,-50,-30),fill:'none',stroke:'#b3261b','stroke-width':4},s); el('path',{d:arc(R+4,30,50),fill:'none',stroke:'#b3261b','stroke-width':4},s);
  const tx=(x,y,t,z,o)=>{ const e=el('text',{x,y,'font-size':z,'text-anchor':'middle','font-weight':600,fill:K,...o},s); e.textContent=t; return e; };
  for(let c=-50;c<=50;c+=5){ const big=c%25===0, mid=c%10===0, p=polar(cx,cy,R,ang(c)), q=polar(cx,cy,R+(big?20:mid?13:8),ang(c)); el('path',{d:`M${p[0]} ${p[1]}L${q[0]} ${q[1]}`,stroke:K,'stroke-width':big?2.6:1.3},s); if(big){ const z=polar(cx,cy,R+33,ang(c)); tx(z[0],z[1]+5,c>0?'+'+c:String(c).replace('-','−'),16); } }
  tx(cx,132,'cents',15,{opacity:.7});
  const nd=el('g',{},s); el('path',{d:`M${cx+4} ${cy-66}L${cx+3} ${cy-R-10}`,stroke:'#000','stroke-width':4,opacity:.2},nd); el('path',{d:`M${cx-2.4} ${cy-66}L${cx-.6} ${cy-R-12}H${cx+.6}L${cx+2.4} ${cy-66}Z`,fill:'#8e1a10'},nd);
  // bandeau noir du bas : il cache l'axe de l'aiguille et porte les trois voyants
  el('path',{d:`M14 ${B}Q${cx} ${B-12} ${W-14} ${B}V${H-14}H14Z`,fill:'#131313',stroke:'#000'},s); el('path',{d:`M14 ${B}Q${cx} ${B-12} ${W-14} ${B}`,fill:'none',stroke:'#77777a','stroke-width':1.2,opacity:.7},s); const V=el('g',{},s); let vs='';
  el('path',{d:`M14 14H${W*.6}L${W*.4} ${H-110}Q${W*.18} ${H-140} 14 ${H-132}Z`,fill:'#fff',opacity:M.mic?.13:.05,'pointer-events':'none'},s);
  UI.needle=c=>nd.setAttribute('transform',`rotate(${ang(c)} ${cx} ${cy})`); UI.needle(M.mic?T.needle:-54);
  // fenêtre de lecture, voyants
  const DW=small?350:470, D=face('',DW,100,'display'), d=D.svg; D.setAttribute('role','presentation'); screen(d,3,3,DW-6,94); const note=amber(d,24,62,'',58,'start'), oct=amber(d,0,62,'',24,'start',.85), l1=amber(d,DW-24,34,'',18,'end'), l2=amber(d,DW-24,58,'',18,'end',.8), l3=amber(d,24,86,'',15,'start',.85); glare(d,3,3,DW-6,94);
  const TU=TUNINGS[M.tun][1], fl=M.tun===2, C=face('Cordes à jouer',348,102,'strings'), pads=TU.map((m,i)=>{ const x=29+i*58, g=hot(C.svg,'corde'+i,{x:x-28,y:0,width:56,height:102},()=>{ T.play=i; pluck(m,0,.55,3.2,i,M.la/440); UI.tuner(); setTimeout(()=>{ if(T.play===i){ T.play=-1; if(UI.tuner) UI.tuner(); } },1500); },{'aria-label':`Écouter la corde ${6-i}, ${nm(m,fl)}`}); part(g,'corde',x,37,1.24); const led=el('circle',{cx:x,cy:8,r:4,fill:'#39362f',stroke:'#8b8b87'},g); const t=ink(g,x,80,nm(m,fl),{b:1,z:18}); ink(g,x,98,'corde '+(6-i),{z:13}).setAttribute('opacity','.75'); return {led,t}; });
  UI.tuner=()=>{ const r=T.read, far=r&&Math.abs(r.cents)>50, good=r&&T.ok>=4;
    note.textContent=r?nm(r.midi,fl):'–'; oct.textContent=r?octave(r.midi):''; oct.setAttribute('x',24+textW(note.textContent,58)*1.04+8); l1.textContent=r?fr1(r.f)+' Hz':''; l2.textContent=r?(r.cents<0?'−':'+')+Math.abs(Math.round(r.cents))+' cents':'';
    l3.textContent=T.err||(!M.mic?'Micro coupé. Tu peux accorder à l\'oreille.':!r?'Joue une corde à vide, une seule à la fois.':good?'Juste.':r.cents<0?(far?'Beaucoup trop bas, tends la corde.':'Trop bas, tends un peu la corde.'):r.cents>0?(far?'Beaucoup trop haut, détends la corde.':'Trop haut, détends un peu la corde.'):'');
    const k=[r&&!good&&r.cents<0,!!good,r&&!good&&r.cents>0].map(Boolean); if(k.join()!==vs){ vs=k.join(); V.innerHTML=''; [['Trop bas','r'],['Juste','v'],['Trop haut','r']].forEach(([t,c],i)=>{ const x=[52,208,340][i]; jewel(V,x,212,i===1?14:11.5,c,k[i]); ink(V,x+(i===1?32:24),217,t,{a:'start',on:k[i]}); }); }
    pads.forEach((p,i)=>{ const on=T.play===i||(r&&r.str===i); p.led.setAttribute('fill',on?(good&&r&&r.str===i?'#5dff8a':AMP_ON):'#39362f'); p.t.setAttribute('fill',on?AMP_ON:AMP_TX); }); }; UI.tuner();
  const re=p=>{ Object.assign(M,p); T.read=null; keepTools(); renderTools(); }, row=document.createElement('div'), low=document.createElement('div'); row.className='tool-row'; low.className='tool-row tool-low';
  row.appendChild(C); row.appendChild(contDial('Diapason','diapason',1,430,450,()=>M.la,v=>{ if(v===M.la) return; M.la=v; T.read=null; keepTools(); UI.tuner(); },{fmt:v=>`La ${v} Hz`})); [f,D,row].forEach(x=>box.appendChild(x));
  low.appendChild(seg('Micro',[[true,'Marche'],[false,'Coupé']],M.mic,v=>{ if(v) micOn(); else { micOff(); T.needle=-54; renderTools(); } }));
  const w=document.createElement('div'), sel=document.createElement('select'); w.className='ctl amp-ctl window'; w.innerHTML='<label class="lab" for="tuneSel">Accordage</label>'; sel.id='tuneSel'; sel.className='sel'; TUNINGS.forEach((x,i)=>{ const o=document.createElement('option'); o.value=i; o.textContent=x[0]; if(i===M.tun) o.selected=true; sel.appendChild(o); }); sel.addEventListener('change',()=>re({tun:+sel.value})); w.appendChild(sel); low.appendChild(w);
  low.appendChild(seg('Repérer',[[false,'Les 6 cordes'],[true,'Toutes les notes']],M.chrom,v=>re({chrom:v}))); box.appendChild(low);
}
// Échelle des deux outils : côte à côte sur ordinateur, agrandis ou réduits pour tenir dans la hauteur de l'écran
function toolScale(){
  const vw=window.innerWidth||1360, vh=window.innerHeight||900, t=byIdM('tools'), b=t&&t.getBoundingClientRect?t.getBoundingClientRect():{}, w=b.width||Math.min(vw,1360)-76, top=b.width?b.top+(window.scrollY||0):104;
  if(vw<640) return 1; if(vw<1000) return Math.min(1,(w-90)/600);
  return Math.max(.7,Math.min(1.25,(w-126)/1100,(vh-top-22-58)/580));
}
function toolsSync(){ if(S.tab==='outils'&&UI.screen){ UI.screen(); UI.beats(); UI.play(); UI.tempo(); } metMini(); }
// Rappel du métronome dans les autres onglets : il continue pendant qu'on lit le manche
function metMini(){ const b=byIdM('metMini'); if(!b) return; const show=M.run&&S.tab!=='outils'; b.hidden=!show; if(!show) return; const t=`■ Métronome, ${M.bpm}`; if(b.textContent!==t) b.textContent=t; b.classList.toggle('beat',M.beat===0); b.classList.toggle('off',M.beat%2===1); }
function renderTools(){
  const a=byIdM('met'), b=byIdM('tuner'); a.innerHTML=''; b.innerHTML=''; Object.keys(UI).forEach(k=>delete UI[k]); if(S.tab!=='outils'){ UI.z=0; if(M.mic) micOff(); metMini(); return; }
  const z=FZ=toolScale(); try{ metPanel(a); tunePanel(b); }finally{ FZ=1; } UI.z=z; toolsSync();
}
if(byIdM('metMini')) byIdM('metMini').addEventListener('click',metPause);
document.addEventListener('visibilitychange',()=>{ if(M.run&&metT){ clearTimeout(metT); metPump(); } });
document.addEventListener('keydown',e=>{
  if(S.tab!=='outils'||e.ctrlKey||e.metaKey||e.altKey) return; const tag=(e.target&&e.target.tagName)||''; if(/^(INPUT|SELECT|TEXTAREA)$/.test(tag)) return;
  if(e.key===' '&&!/^(BUTTON|A)$/.test(tag)){ e.preventDefault(); if(!e.repeat) metToggle(); }
  else if(e.key==='ArrowUp'||e.key==='ArrowDown'){ e.preventDefault(); setBpm(M.bpm+(e.key==='ArrowUp'?1:-1)); }
  else if((e.key==='t'||e.key==='T')&&!e.repeat) tap();
});

document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>{ stopPlay(); stopLearn(); S.tab=b.dataset.tab; try{ history.replaceState(null,'','#'+S.tab); }catch(e){ location.hash=S.tab; } render(); }));
function fromHash(){ const h=(location.hash||'').slice(1); if(h==='sixtes'){ S.tab='triades'; S.triView='six'; return; } if(['apprendre','gammes','barres','triades','paires','caged','grille','outils'].includes(h)) S.tab=h; }
window.addEventListener('hashchange',()=>{ fromHash(); stopPlay(); stopLearn(); render(); });
fromHash(); render();
window.addEventListener('load',()=>{ (window.requestIdleCallback||setTimeout)(()=>loadGuitar(S.guit).catch(()=>{})); });
let wasNarrow=narrow(); window.addEventListener('resize',()=>{ if(narrow()!==wasNarrow){ wasNarrow=!wasNarrow; render(); } else if(S.tab==='outils'&&!UI.edit&&Math.abs(toolScale()-UI.z)>.01) renderTools(); }); // les listes passent sous leur potard sur téléphone
})();
