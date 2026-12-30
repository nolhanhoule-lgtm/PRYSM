// PRYSM : récupération estimée, progression et statistiques
(()=>{
// Reconnaît les exercices avec ou sans accents
const norme=t=>String(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
Object.entries({pec:/developpe (couche|incline|decline)|pompe|ecarte|\bdips|\bpec/,abd:/crunch|gainage|releves? de jambes|abdo/,
 ep:/militaire|developpe (halteres|epaules)|laterale|oiseau|epaule/,bi:/^(?!leg).*(curl|marteau)/,tri:/triceps|dips|barre au front/,
 av:/poignet|avant-bras/,tra:/rowing|shrug|trap/,dor:/traction|tirage|rowing/,lom:/souleve|lombaire/,qua:/squat|presse|fentes?|leg extension/,
 isc:/leg curl|roumain|ischio/,mol:/mollet/,fes:/hip thrust|fessier|squat|fentes?/})
 .forEach(([k,re])=>MUS[k][1]={test:n=>re.test(norme(n))});
const css=document.createElement('style');
css.textContent='.body .m.r0{fill:#ff453a;opacity:1}.body .m.r1{fill:#ff9f0a;opacity:1}.body .m.r2{fill:#30d158;opacity:1}.leg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin:0 4px 0 10px}.bar{height:8px;border-radius:4px;background:var(--ac,#e8380d)}';
document.head.append(css);

// Dernière séance d’un muscle et temps de repos conseillé (indicatif)
const etat=k=>{
  const h=[...S.hist].reverse().find(h=>h.sets.some(x=>MUS[k][1].test(x.ex)));
  if(!h)return null;
  const n=h.sets.filter(x=>MUS[k][1].test(x.ex)).length, besoin=n>=8?72:48, age=(Date.now()-h.date)/36e5;
  return{classe:age<24?'r0':age<besoin?'r1':'r2',reste:Math.max(0,Math.ceil(besoin-age))};
};
const legende='<div class="mu leg"><i style="background:#888;opacity:.4"></i>Jamais travaillé<i style="background:#ff453a"></i>Sollicité (moins de 24 h)<i style="background:#ff9f0a"></i>Récupération en cours<i style="background:#30d158"></i>Récupération estimée suffisante</div>';

function colorer(){
  document.querySelectorAll('.body .m').forEach(p=>{
    const nom=p.querySelector('title')?.textContent, k=Object.keys(MUS).find(k=>MUS[k][0]===nom), e=k&&etat(k);
    p.classList.remove('t','r0','r1','r2'); if(e)p.classList.add(e.classe);
  });
}

const rank=views.rank;
views.rank=()=>{
  let h=rank()+card('<b>Récupération estimée</b>'+legende);
  if(selM){
    const e=etat(selM), exos=Object.values(LIB).flat().filter(n=>MUS[selM][1].test(n));
    h+=card('<b>'+MUS[selM][0]+'</b><div class="mu">'+(!e?'Pas encore travaillé':e.reste?'Encore environ '+e.reste+' h de repos conseillées':'Récupération estimée suffisante')+'</div><div class="mu">Exercices : '+(exos.map(esc).join(', ')||'aucun dans la bibliothèque')+'</div>');
  }
  return h;
};

// Meilleure série par séance, pour chaque exercice
function perfs(){
  const m={};
  S.hist.forEach(h=>{
    const best={};
    h.sets.forEach(x=>{const b=best[x.ex];if(!b||x.w>b.w||(x.w===b.w&&x.r>b.r))best[x.ex]=x});
    Object.entries(best).forEach(([n,x])=>(m[n]||=[]).push(x));
  });
  return m;
}
function conseils(){
  return Object.entries(perfs()).map(([n,l])=>{
    const a=l.at(-1), p=l.at(-2);
    const idee=p&&a.w>0&&a.w===p.w&&a.r>=p.r&&a.r>=8 ? (a.w+2.5)+' kg' : (a.r+1)+' répétitions'+(a.w?' à '+a.w+' kg':'');
    return '<div class="line"><span>'+esc(n)+'<div class="mu">Dernière : '+a.w+' kg × '+a.r+(p?', avant : '+p.w+' kg × '+p.r:'')+'</div></span><span>Essaie '+idee+'</span></div>';
  }).join('');
}
function stats(){
  const debut=monday(), sem=7*864e5;
  const entre=(a,z)=>S.hist.filter(h=>h.date>=a&&h.date<z);
  const total=l=>l.reduce((t,h)=>t+vol(h.sets),0);
  const cette=entre(debut,debut+sem), avant=entre(debut-sem,debut), mois=entre(Date.now()-30*864e5,Infinity);
  const groupes=Object.entries(MUS).map(([,[nom,re]])=>[nom,cette.reduce((t,h)=>t+h.sets.filter(x=>re.test(x.ex)).length,0)]).filter(g=>g[1]);
  const max=Math.max(1,...groupes.map(g=>g[1]));
  return card('<b>Cette semaine</b><div class="line"><span>Séances</span><span>'+cette.length+' (semaine passée : '+avant.length+')</span></div><div class="line"><span>Volume</span><span>'+total(cette)+' kg (semaine passée : '+total(avant)+')</span></div><div class="line"><span>30 derniers jours</span><span>'+mois.length+' séances, '+total(mois)+' kg</span></div>')
    +card('<b>Séries par muscle</b>'+(groupes.map(([n,v])=>'<div class="mu">'+n+' : '+v+'</div><div class="bar" style="width:'+v/max*100+'%"></div>').join('')||'<div class="mu">Aucune séance cette semaine.</div>'));
}

const courbes=views.prog;
views.prog=()=>courbes()+(S.hist.length?stats()+card('<b>Prochaine séance : suggestions</b><div class="mu">Facultatif, seulement si ta technique reste propre.</div>'+conseils()):'');

const afficher=render;
render=function(){if(S.musV!==2){delete S.mus;S.musV=2}afficher();colorer()};
render();
})();
