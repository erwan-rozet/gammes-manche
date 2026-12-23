/* Thème clair ou sombre : suit le système, sauf choix enregistré. Chargé dans <head> pour éviter un flash. */
(function(){
  "use strict";
  const KEY='theme', root=document.documentElement;
  const mq=window.matchMedia?window.matchMedia('(prefers-color-scheme: dark)'):null;
  let saved=null; try{ saved=localStorage.getItem(KEY); }catch(e){}
  if(saved==='light'||saved==='dark') root.dataset.theme=saved;
  const current=()=>root.dataset.theme||(mq&&mq.matches?'dark':'light');
  function paint(b){
    const dark=current()==='dark';
    b.textContent=dark?'Thème sombre':'Thème clair'; b.classList.toggle('lit',!dark); // le voyant s'allume en clair
    b.setAttribute('aria-label',dark?'Passer en thème clair':'Passer en thème sombre');
  }
  document.addEventListener('DOMContentLoaded',()=>{
    const b=document.getElementById('themeBtn'); if(!b) return;
    paint(b);
    b.addEventListener('click',()=>{
      const next=current()==='dark'?'light':'dark';
      root.dataset.theme=next; try{ localStorage.setItem(KEY,next); }catch(e){}
      paint(b);
    });
    if(mq&&mq.addEventListener) mq.addEventListener('change',()=>paint(b));
  });
})();
