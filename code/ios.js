/* Test iOS (13-12) — surcharge des barres du Tableau TBI, sans toucher à code/tbi.js.
   Chargé après tbi.js : réorganise les boutons existants (gestionnaires conservés). */
/* filet : barres réaffichées même si la suite plante */setTimeout(()=>document.documentElement.classList.add('ios-ok'),2000);
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const mk=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const db=$('#drawbar'),rail=$('#rail'),nav=$('#rnav'),B=document.body;
const lay=()=>setTimeout(()=>{try{window._lay&&window._lay()}catch(e){}},60);

/* ---------- 1. Barre dessin : 11 tuiles ---------- */
if(db){
 const q=s=>$(s,db);
 const T={click:q('[data-mo=click]'),lasso:q('[data-mo=lasso]'),paste:q('[data-x=paste]'),
  plume:q('[data-mo=plume]'),hl:q('[data-mo=hl]'),txt:q('[data-x=txt]'),
  cur:q('.cur'),shb:q('.shb'),geb:q('.geb'),er:q('[data-mo=er]'),
  clr:q('[data-x=clr]'),line:q('[data-mo=line]'),undo:q('[data-x=undo]'),redo:q('[data-x=redo]'),
  dg3:q('.dg3'),pal:q('.pal'),shp:q('.shp:not(.gpp)')};
 const LB={click:'Clic',lasso:'Lasso',paste:'Coller',plume:'Stylo',hl:'Surligneur',txt:'Texte',cur:'Trait',shb:'Formes',geb:'Géométrie',er:'Gomme'};
 for(const k in LB)if(T[k]){T[k].dataset.lb=LB[k];T[k].classList.add('ios-t')}
 ['cur','shb','geb'].forEach(k=>T[k]&&T[k].classList.add('ios-m'));
 $$(':scope>i.sp',db).forEach(i=>i.remove());
 // ordre : Clic | Stylo Surligneur Texte | Trait Formes Géométrie | Gomme | Annuler/Rétablir
 const ur=mk('div','ios-ur');ur.append(T.undo,T.redo);
 const seq=[[T.click],[T.plume,T.hl,T.txt],[T.cur,T.shb,T.geb],[T.er,T.clr],[ur],[T.lasso,T.paste]];/* 18h30 : Lasso et Coller seuls à droite */
 const first=T.pal||null;
 seq.forEach((g,i)=>{if(i)db.insertBefore(mk('i','ios-sp'),first);g.forEach(b=>b&&db.insertBefore(b,first))});
 // Trait : couleur + épaisseur dans le même menu
 if(T.pal&&T.dg3){T.pal.append(mk('div','ios-h','Épaisseur'),T.dg3);T.pal.prepend(mk('div','ios-h','Couleur'))}
 // Formes : trait droit en tête
 if(T.shp&&T.line){delete T.line.dataset.lb;T.shp.prepend(T.line)}
 const fixShb=()=>{if(T.line&&T.shb&&T.line.classList.contains('sel')&&!T.shb.classList.contains('sel')){T.shb.classList.add('sel');T.shb.innerHTML='<span class=ic-slash></span>'}};
 if(T.line&&T.shb)new MutationObserver(fixShb).observe(T.line,{attributes:true,attributeFilter:['class']}),new MutationObserver(fixShb).observe(T.shb,{attributes:true,attributeFilter:['class']});
 // Tout effacer : tuile visible à côté de la gomme
 if(T.clr){T.clr.dataset.lb='Tout effacer';T.clr.classList.add('ios-t','ios-clr');T.er.after(T.clr)}
 if(T.undo){T.undo.dataset.lb='Annuler';T.undo.classList.add('ios-t')}
 if(T.redo){T.redo.dataset.lb='Rétablir';T.redo.classList.add('ios-t')}
}

/* ---------- 2. Barre principale : icônes d'appli + sélecteur Tableau/Diapo ---------- */
const b2=$('#rail .rb2');
if(b2){
 const AP={cl:'orange',fr:'rouge',ma:'bleu',jx:'violet',ln:'vert',web:'indigo',fond:'cyan'};
 $$('button[data-m],button.rnavw',b2).forEach(b=>{const k=b.dataset.m||'web';if(k=='fond'&&!b.dataset.lb)b.dataset.lb='Fond';const ic=b.querySelector('span[class^=ic-]');if(!ic)return;const a=mk('b','ios-app '+(AP[k]||'gris'));b.insertBefore(a,ic);a.append(ic);b.classList.add('ios-a')});
 const rs=$('.rset',b2);if(rs){const ic=rs.querySelector('span[class^=ic-]');const a=mk('b','ios-app gris');rs.insertBefore(a,ic);a.append(ic);rs.classList.add('ios-a')}
 const rd=$('.rdia',b2),seg=mk('div','ios-seg','<button type="button" data-sg="0" title="Tableau"><span class=ic-pencil></span><small>Tableau</small></button><button type="button" data-sg="1" title="Diaporama (D)"><span class=ic-presentation></span><small>Diapo</small></button>');
 if(rd){rd.before(seg);rd.classList.add('ios-hide')}else b2.append(seg);
 const segUp=()=>{const d=B.classList.contains('diapo');$$('button',seg).forEach(x=>x.classList.toggle('on',(x.dataset.sg=='1')==d))};
 seg.addEventListener('click',e=>{const t=e.target.closest('[data-sg]');if(!t)return;e.stopPropagation();if((t.dataset.sg=='1')!=B.classList.contains('diapo'))$('#bDiapo').click();segUp()});
 new MutationObserver(segUp).observe(B,{attributes:true,attributeFilter:['class']});segUp();
}

/* ---------- 3. Navigation : capsules Diapo / Zoom / Vue ---------- */
if(nav){
 const rn=$('.rn',nav),zb=$('.zbx',nav),ib=$('.ibx',nav);
 [[rn,'Diapo'],[zb,'Zoom'],[ib,'Zoom du tableau']].forEach(([e,t])=>{if(e){e.classList.add('ios-cap');e.dataset.cap=t}});
 const vue=mk('span','ios-cap ios-vue');vue.dataset.cap='Vue';
 const L=$$(':scope>button',nav).filter(b=>!b.classList.contains('bmin'));
 if(L.length){L[0].before(vue);vue.append(...L)}
 const NL=[['[data-p=sPrev]','Préc.'],['[data-p=sNext]','Suiv.'],['[data-p=sRef]','Actualiser'],['[data-p=sBack]','Fermer'],
  ['[data-z="-1"]','Moins'],['[data-z="0"]','Taille'],['[data-z="1"]','Plus'],
  ['[data-i=h]','Main'],['[data-i="-"]','Moins'],['[data-i="0"]','Taille'],['[data-i="+"]','Plus'],['[data-i=c]','Centrer'],['[data-i=a]','Tout voir'],
  ['[data-kb]','Clavier'],['[data-cap]','Capturer'],['[data-p=bCap]','Galerie'],['[data-doc]','Documents'],['[data-edoc]','Modifier'],['[data-p=bFull]','Écran']];
 NL.forEach(([sel,t])=>$$(sel,nav).forEach(b=>{if(!b.dataset.lb)b.dataset.lb=t}));
 $$('.ios-cap button',nav).forEach(b=>{if(!b.dataset.lb)b.dataset.lb=(b.title||'').split(/[ (:]/)[0]});
}

/* ---------- orientation (horizontale / verticale) ---------- */
const ori=()=>{if(db&&rail){const r=rail.getBoundingClientRect();db.classList.toggle('iosv',r.height>r.width)}};
if(rail){new ResizeObserver(()=>{ori();}).observe(rail);ori()}
setTimeout(ori,400);lay();
/* 14-12 : barres cachées (ios.css) jusqu'à la fin de la réorganisation → plus d'anciennes barres visibles au chargement */
setTimeout(()=>requestAnimationFrame(()=>document.documentElement.classList.add('ios-ok')),450);
})();

/* ===================== Extension iOS (13-12, 18h) : menus, fenêtres, Réglages ===================== */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const AP={cl:'orange',fr:'rouge',ma:'bleu',jx:'violet',ln:'vert',web:'indigo',fond:'cyan'};
/* Menus : icône d'appli colorée selon le menu ouvert */
const menu=$('#menu');let col='bleu';
document.addEventListener('click',e=>{const b=e.target.closest('#rail [data-m]');if(b)col=AP[b.dataset.m]||'bleu'},true);
const mWrap=()=>{if(!menu)return;const t=$('.tabs [data-sm]',menu);const c=t?(AP[t.dataset.sm]||col):col;
 $$(':scope>button:not(.xcl)',menu).forEach(b=>{let i=b.querySelector(':scope>b');
  if(!i){const f=b.firstElementChild;if(!f||!/^(ic-|fsw-)/.test(f.className))return;i=document.createElement('b');b.insertBefore(i,f);i.append(f);while(i.nextSibling&&i.nextSibling.nodeType==3&&!i.nextSibling.textContent.trim())i.nextSibling.remove()}
  const sw=!!i.querySelector('[class^=fsw-]')||c=='cyan';i.className='ios-app '+(sw?'ios-sw':c)})};
if(menu)new MutationObserver(mWrap).observe(menu,{childList:true});
/* Fenêtres : « ▁ » → icône moins */
const wins=$('#wins');
const wFix=()=>$$('.win .wh button[data-a=n]',wins).forEach(b=>{if(!b.querySelector('span'))b.innerHTML='<span class=ic-minus></span>'});
if(wins){new MutationObserver(wFix).observe(wins,{childList:true});wFix()}
/* Réglages : pastilles d'icônes colorées */
const rs=$('#rsetp'),RC={sDir:'bleu',sFile:'rouge',bClose:'gris',rExp:'indigo',rImp:'indigo',rExt:'vert',clImp:'orange',anclr:'rouge'};
const rWrap=()=>{if(!rs)return;$$(':scope>button:not(.xcl)>span[class^=ic-]',rs).forEach(s=>{const b=s.parentNode,k=b.dataset.p||b.id;const i=document.createElement('b');i.className='ios-ico '+(RC[k]||'gris');b.insertBefore(i,s);i.append(s)})};
if(rs){new MutationObserver(rWrap).observe(rs,{childList:true,subtree:true});rWrap()}
})();

/* ===== 13-12, 18h15 : barres flottantes. lay() (tbi.js) réécrit le style en ligne : inset collé au bord (0px), margin:0 et coins
   arrondis seulement côté écran, en !important. On corrige ce style en ligne juste après : bord → 8 px, coins rendus au CSS (capsule). ===== */
(()=>{const M='8px',els=()=>[document.querySelector('#rail'),document.querySelector('#rail .rb2'),document.querySelector('#rnav')].filter(Boolean);let q=0;
 const fix=()=>{q=0;els().forEach(el=>{const s=el.style;if(s.getPropertyValue('border-radius'))s.removeProperty('border-radius');
  const r=el.getBoundingClientRect(),vt=r.height>r.width;
  ['top','bottom'].concat(vt?['left','right']:[]).forEach(k=>{if(s.getPropertyValue(k)==='0px')s.setProperty(k,M,'important')})})};
 const go=()=>{if(!q)q=requestAnimationFrame(fix)};
 const mo=new MutationObserver(go);els().forEach(e=>mo.observe(e,{attributes:true,attributeFilter:['style']}));
 addEventListener('resize',go);setTimeout(go,300)})();

/* ===== 13-12, 18h20 : plein écran / fenêtre / éteindre en haut à droite, curseurs des Réglages remplis ===== */
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
 const tr=document.createElement('div');tr.className='ios-tr';document.body.appendChild(tr);
 const nav=$('#rnav');
 if(nav){$$('.bwin',nav).forEach(b=>{b.title=b.title||'Fenêtre';tr.appendChild(b)});
  const f=$('[data-p=bFull]',nav);if(f){const p=document.createElement('button');p.type='button';p.className='ios-trb';p.title=f.title;p.innerHTML=f.innerHTML;f.classList.add('ios-hide');tr.appendChild(p);
   p.addEventListener('click',e=>{e.stopPropagation();$('#bFull').click();requestAnimationFrame(()=>{const a=$('#ask');if(a){const r=p.getBoundingClientRect();a.style.left=Math.max(6,r.right-a.offsetWidth)+'px';a.style.top=(r.bottom+8)+'px'}})});
   if(!window.tbiApp){const up=()=>{const i=p.querySelector('[class^=ic-]');if(i)i.className=document.fullscreenElement?'ic-minimize':'ic-maximize';p.title=document.fullscreenElement?'Quitter le plein écran':'Plein écran'};document.addEventListener('fullscreenchange',up);up()}}}
 try{window._lay&&setTimeout(window._lay,80)}catch(e){}
 /* curseurs : partie remplie = valeur (variable --p) */
 const rs=$('#rsetp'),R=()=>$$('#rsetp input[type=range],#menu input[type=range]').forEach(i=>{const p=(i.value-i.min)/((i.max-i.min)||1);i.style.setProperty('--p',`calc(14px + (100% - 28px) * ${p})`)});document.addEventListener('input',e=>{if(e.target.type=='range')R()},true);const mn=$('#menu');if(mn)new MutationObserver(R).observe(mn,{childList:true});
 if(rs){rs.addEventListener('input',R);new MutationObserver(R).observe(rs,{attributes:true,attributeFilter:['class']});R();setInterval(()=>{if(rs.classList.contains('open'))R()},700)}
})();

/* ===== 13-12, 18h25 : barres plus compactes (place rendue aux tuiles) ===== */
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];const nav=$('#rnav'),b2=$('#rail .rb2');
 /* sans libellé : précédent / suivant, moins / taille / plus (zoom diapo et tableau) */
 if(nav)$$('[data-p=sPrev],[data-p=sNext],[data-z],[data-i="-"],[data-i="0"],[data-i="+"]',nav).forEach(b=>b.classList.add('ios-nl'));
 /* Mes documents : dans la barre principale, avant Réglages (bouton relais : le clic reste géré par documents.js dans #rnav) */
 const go=()=>{const d=nav&&$('[data-doc]',nav),rs=b2&&$('.rset',b2);if(!d||!rs)return setTimeout(go,300);if($('.ios-doc',b2))return;
  const p=document.createElement('button');p.type='button';p.className='ios-a ios-doc';p.dataset.lb='Documents';p.title='Mes documents';
  p.innerHTML='<b class="ios-app brun"><span class=ic-library-big></span></b>';d.classList.add('ios-hide');rs.before(p);
  p.addEventListener('click',e=>{e.stopPropagation();d.click()});try{window._lay&&setTimeout(window._lay,60)}catch(e){}};go();
})();

/* 13-12, 18h35 : une fenêtre en plein cadre laisse la place à la capsule du coin haut-droit (--trw = sa largeur) */
(()=>{const tr=document.querySelector('.ios-tr');if(!tr)return;const up=()=>document.documentElement.style.setProperty('--trw',(tr.offsetWidth||0)+'px');new ResizeObserver(up).observe(tr);up()})();

/* 13-12 soir : une fenêtre d'outil ne s'ouvre (ou ne se restaure) jamais sous l'horloge ni sous la capsule du coin haut-droit */
(()=>{const wins=document.querySelector('#wins');if(!wins)return;
 const R=s=>[...document.querySelectorAll(s)].map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.height);
 const place=w=>{if(!w.isConnected||w.classList.contains('max')||w.classList.contains('mn'))return;
  const x=w.offsetLeft,y=w.offsetTop,l=w.offsetWidth;
  const gene=R('.ios-tr,#clkb').filter(z=>z.top<innerHeight/3&&x<z.right+6&&x+l>z.left-6&&y<z.bottom+6);if(!gene.length)return;
  const top=Math.round(Math.max(...gene.map(z=>z.bottom))+8);
  /* bas disponible : au-dessus des barres horizontales du bas */
  const bas=Math.min(innerHeight-8,...R('#rail,#rail .rb2,#rnav .ios-cap').filter(r=>r.width>r.height&&r.top>innerHeight/2).map(r=>r.top-8));
  w.style.top=top+'px';if(top+w.offsetHeight>bas)w.style.height=Math.max(140,bas-top)+'px'};
 const suivre=w=>{let max=w.classList.contains('max');
  new MutationObserver(()=>{const m=w.classList.contains('max');if(max&&!m)requestAnimationFrame(()=>place(w));max=m}).observe(w,{attributes:true,attributeFilter:['class']});
  requestAnimationFrame(()=>place(w))};
 new MutationObserver(L=>L.forEach(m=>m.addedNodes.forEach(n=>n.classList&&n.classList.contains('win')&&suivre(n)))).observe(wins,{childList:true});
 [...wins.children].forEach(suivre);
})();

/* 14-12 : thème au choix dans les Réglages (Couleurs / Sobre), mémorisé dans tbi_theme */
(()=>{const H=document.documentElement,rs=document.querySelector('#rsetp');
 const get=()=>{try{return JSON.parse(localStorage.getItem('tbi_theme'))||''}catch(e){return''}};
 const d=document.createDocumentFragment(),l=document.createElement('div'),g=document.createElement('div');
 l.className='rlab';l.textContent='Thème';g.className='ios-th';
 g.innerHTML='<button type="button" data-th="">Couleurs</button><button type="button" data-th="sobre">Sobre</button>';d.append(l,g);
 const up=()=>{const t=get();H.classList.toggle('sobre',t==='sobre');g.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.th===t))};
 g.addEventListener('click',e=>{const b=e.target.closest('[data-th]');if(!b)return;localStorage.setItem('tbi_theme',JSON.stringify(b.dataset.th));up()});
 if(rs){const ref=[...rs.querySelectorAll(':scope>.rlab')].find(x=>x.textContent.startsWith('Réglages'));rs.insertBefore(d,ref||null)}
 up();
})();

/* 14-12 soir : surligneur via la couleur du trait, formes dans Géométrie, Actualiser déplacé dans les Réglages */
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
 const db=$('#drawbar'),hl=$('[data-mo=hl]',db),cur=$('.cur',db),pal=$('.pal',db),shb=$('.shb',db),geb=$('.geb',db),gpp=$('.gpp',db),shp=$('.shp:not(.gpp)',db);
 const H=t=>{const d=document.createElement('div');d.className='ios-h';d.textContent=t;return d};
 hl.classList.add('ios-hide');const first=$('[data-h]',pal);if(first)first.before(H('Surligneur'));
 const upHl=()=>{const on=hl.classList.contains('sel');cur.classList.toggle('sel',on);cur.dataset.lb=on?'Surligneur':'Trait'};
 new MutationObserver(upHl).observe(hl,{attributes:true,attributeFilter:['class']});upHl();
 shb.classList.add('ios-hide');geb.classList.add('ios-geo');
 const icG=geb.innerHTML;
 const upG=()=>{const on=shb.classList.contains('sel');geb.classList.toggle('sel',on);const h=on?shb.innerHTML:icG;if(geb.innerHTML!==h)geb.innerHTML=h};
 new MutationObserver(upG).observe(shb,{attributes:true,childList:true,attributeFilter:['class']});
 const ins=[H('Instruments'),...$$(':scope>[data-g]',gpp)];gpp.prepend(H('Formes'));
 const move=()=>{$$(':scope>[data-mo]',shp).forEach(b=>gpp.insertBefore(b,ins[0].parentNode===gpp?ins[0]:null));if(!ins[0].parentNode)gpp.append(...ins)};
 move();new MutationObserver(move).observe(shp,{childList:true});
 gpp.addEventListener('click',e=>{if(e.target.closest('[data-mo]'))gpp.classList.remove('open')});
 const rs=$('#rsetp'),ref=$('[data-p=sFile]',rs);if(ref){const b=document.createElement('button');b.dataset.p='sRef';b.innerHTML='<b class="ios-ico bleu"><span class=ic-refresh-cw></span></b> Actualiser le diaporama';ref.after(b)}
 setTimeout(()=>window._lay&&window._lay(),500);
})();

/* 14-12 soir (2) : libellés retirés des outils évidents, Géom., Capturer+Galerie regroupés, Actualiser seulement dans les Réglages */
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
 const db=$('#drawbar'),nav=$('#rnav');
 const NO=['[data-mo=er]','[data-x=clr]','.cur','[data-x=txt]','[data-mo=click]','[data-mo=plume]'];
 if(db)NO.forEach(s=>{const b=$(s,db);if(b)b.classList.add('ios-nolb')});
 const geb=db&&$('.geb',db);if(geb)geb.dataset.lb='Géom.';
 const nolbN=()=>{if(nav)$$('button[data-kb],button[data-cap],button[data-p=bCap],button[data-edoc]',nav).forEach(b=>b.classList.add('ios-nolb'))};
 const grp=()=>{if(!nav)return;const c=$('button[data-cap]',nav),g=$('[data-p=bCap]',nav);if(!c||!g||c.parentNode.classList.contains('ios-pair'))return;
  const w=document.createElement('span');w.className='ios-pair';c.before(w);w.append(c,g)};
 nolbN();grp();if(nav)new MutationObserver(()=>{nolbN()}).observe(nav,{childList:true,subtree:true});
 setTimeout(()=>window._lay&&window._lay(),300);
})();
