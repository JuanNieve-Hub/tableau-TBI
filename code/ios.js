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
const rs=$('#rsetp'),RC={sDir:'bleu',sFile:'rouge',bClose:'gris',rExp:'indigo',rImp:'indigo',rExt:'indigo',rMex:'vert',rMas:'gris',clImp:'orange',anclr:'rouge'};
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
  const gene=R('.ios-tr,.ep').filter(z=>z.top<innerHeight/3&&x<z.right+6&&x+l>z.left-6&&y<z.bottom+6);if(!gene.length)return;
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

/* 15-12 lot C : thèmes « à la Windows » (toute l'appli : fenêtres, outils, quiz, menus, Réglages, barres, fond uni du tableau) + mode daltonien.
   Un thème = 4 couleurs de base {accent, fenetre, texte, tableau} (+ sombre) → variables --t-* (repli = couleurs d'origine dans les CSS : ac, ack, on, acl, sf, sf2, tx, mu, ln, fd).
   Thèmes intégrés : TH ci-dessous ; thèmes d'extension (type "theme", lot A) : window._thL, rafraîchis par window._thx(). Choix : tbi_theme (id, 'x:<id>' pour une extension).
   Mode daltonien : tbi_dalto = '' | 'd' (deutéranopie) | 'p' (protanopie) | 't' (tritanopie) → html.dalto ; les nuanciers sont recolorés (palette sûre) et chaque pastille porte un sigle + nom complet (infobulle, appui long). */
(()=>{const H=document.documentElement,rs=document.querySelector('#rsetp'),LS=k=>{try{return JSON.parse(localStorage.getItem('tbi_'+k))}catch(e){return null}},SS=(k,v)=>localStorage.setItem('tbi_'+k,JSON.stringify(v));
 const TH=[{id:'',nom:'Couleurs'},{id:'sobre',nom:'Sobre'},
  {id:'ocean',nom:'Océan',c:{accent:'#0b5cad',fenetre:'#ffffff',texte:'#10243a',tableau:'#f3f8fc'}},
  {id:'foret',nom:'Forêt',c:{accent:'#1e7a46',fenetre:'#ffffff',texte:'#14261b',tableau:'#f4f8f1'}},
  {id:'lavande',nom:'Lavande',c:{accent:'#6b3fb5',fenetre:'#ffffff',texte:'#221a33',tableau:'#f8f5fc'}},
  {id:'sable',nom:'Sable',c:{accent:'#b0441b',fenetre:'#fffdf8',texte:'#2e1d12',tableau:'#fbf6ee'}},
  {id:'nuit',nom:'Nuit',sombre:1,c:{accent:'#5aa9ff',fenetre:'#1e222a',texte:'#f2f4f7',tableau:'#f4f5f7'}},
  {id:'contraste',nom:'Contraste élevé',sombre:1,c:{accent:'#ffd60a',fenetre:'#000000',texte:'#ffffff',tableau:'#ffffff'}}];
 /* couleurs */
 const rgb=h=>{h=String(h).replace('#','');if(h.length==3)h=h.replace(/./g,'$&$&');return[0,2,4].map(i=>parseInt(h.slice(i,i+2),16))},hex=a=>'#'+a.map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join('');
 const mix=(a,b,t)=>{const A=rgb(a),B=rgb(b);return hex(A.map((v,i)=>v+(B[i]-v)*t))};
 const lum=h=>{const c=rgb(h).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*c[0]+.7152*c[1]+.0722*c[2]};
 const ctr=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
 const vers=(c,cible,fond,min)=>{let t=0,r=c;while(ctr(r,fond)<min&&t<1){t+=.05;r=mix(c,cible,t)}return r};
 const rgba=(h,a)=>'rgba('+rgb(h).join(',')+','+a+')';
 window._thCtr=ctr;
 function vars(c,sombre){const{accent:ac,fenetre:sf,texte:tx,tableau:fd}=c,on=ctr(ac,'#ffffff')>=4.5?'#ffffff':ctr(ac,'#000000')>=ctr(ac,tx)?'#000000':tx;
  const sf2=mix(sf,tx,sombre?.1:.055),mu=vers(mix(tx,sf,.4),tx,sf,4.6),V={ac,on,ack:vers(ac,tx,sf,4.6),acl:mix(sf,ac,sombre?.28:.14),sf,sf2,tx,mu,ln:mix(sf,tx,sombre?.32:.2),fd};
  const o={};for(const k in V)o['--t-'+k]=V[k];
  Object.assign(o,{'--blue':ac,'--acc':ac,'--lg':rgba(sf,.84),'--glass':rgba(sf2,.92),'--fill':rgba(tx,.1),'--t-gl':rgba(sf2,.96),'--t-bt':rgba(tx,sombre?.14:.08)});return o}
 const tous=()=>TH.concat((window._thL||[]).map(x=>({id:'x:'+x.id,nom:x.nom,sombre:x.sombre?1:0,c:x.couleurs,x:1})));
 const st=document.createElement('style');st.id='th-vars';document.head.appendChild(st);
 const get=()=>{const t=LS('theme')||'';return tous().some(x=>x.id===t)?t:(String(t).startsWith('x:')&&!window._thR?t:'')};
 function applique(){const id=get(),t=tous().find(x=>x.id===id)||TH[0];
  H.classList.toggle('sobre',id==='sobre');H.classList.toggle('thv',!!t.c);H.classList.toggle('thd',!!(t.c&&t.sombre));
  st.textContent=t.c?'#ios#ios#ios#ios#ios#ios.thv{'+Object.entries(vars(t.c,t.sombre)).map(([k,v])=>k+':'+v).join(';')+'}':'';
  if(G)[...G.children].forEach(b=>b.classList.toggle('on',b.dataset.th===id))}
 /* Réglages : grille de thèmes + mode daltonien */
 let G=null;const d=document.createDocumentFragment(),l=document.createElement('div');l.className='rlab';l.textContent='Thème';G=document.createElement('div');G.className='th-gr';
 const tuile=t=>{const c=t.c||(t.id==='sobre'?{accent:'#1c1c1e',fenetre:'#ffffff',texte:'#1c1c1e',tableau:'#ffffff'}:{accent:'#0a84ff',fenetre:'#ffffff',texte:'#1c1c1e',tableau:'#ffffff'});
  return`<button type="button" data-th="${t.id.replace(/"/g,'')}" title="Thème ${t.nom.replace(/"/g,'')}"><i style="background:${c.tableau}"><b style="background:${c.fenetre};color:${c.texte}">Aa<u style="background:${c.accent}"></u></b></i><span></span></button>`};
 const grille=()=>{G.innerHTML=tous().map(tuile).join('');[...G.children].forEach((b,i)=>b.lastChild.textContent=tous()[i].nom);applique()};
 G.addEventListener('click',e=>{const b=e.target.closest('[data-th]');if(!b)return;SS('theme',b.dataset.th);applique()});
 const l2=document.createElement('div');l2.className='rlab';l2.textContent='Mode daltonien';const D=document.createElement('div');D.className='th-dl';
 D.innerHTML=[['','Désactivé'],['d','Deutéranopie'],['p','Protanopie'],['t','Tritanopie']].map(([k,n])=>`<button type="button" data-dl="${k}">${n}</button>`).join('');
 const l3=document.createElement('div');l3.className='th-in';l3.textContent='Couleurs des stylos, surligneurs, formes, cartes mentales et étiquettes adaptées, avec un sigle sur chaque pastille (nom complet au survol ou par appui long).';
 d.append(l,G,l2,D,l3);
 if(rs){const ref=[...rs.querySelectorAll(':scope>.rlab')].find(x=>x.textContent.startsWith('Réglages'));rs.insertBefore(d,ref||null)}
 window._thx=()=>{window._thR=1;grille()};grille();

 /* ===== mode daltonien ===== */
 const NOMS={N:'Noir',Bl:'Blanc',G:'Gris',R:'Rouge',O:'Orange',J:'Jaune',V:'Vert',T:'Turquoise',B:'Bleu',Vi:'Violet',Ro:'Rose',M:'Marron'};
 const PAL={d:{N:'#000000',G:'#8d8d8d',R:'#c9231f',O:'#ea7913',J:'#eec60b',V:'#1caa5f',T:'#6adbe6',B:'#3781ef',Vi:'#4c16a6',Ro:'#eb40cc',M:'#6d3919',Bl:'#ffffff'},
  p:{N:'#000000',G:'#919191',R:'#f14f49',O:'#efa347',J:'#f4dd39',V:'#40e1b8',T:'#42b2ff',B:'#2d77f9',Vi:'#9311c8',Ro:'#ff1993',M:'#4f3120',Bl:'#ffffff'},
  t:{N:'#000000',G:'#969696',R:'#e71f16',O:'#f0964d',J:'#ecda59',V:'#29a862',T:'#37d0fe',B:'#385ff4',Vi:'#8000e7',Ro:'#c727a2',M:'#75462d',Bl:'#ffffff'}};
 const parse=v=>{v=String(v||'').trim();let m=v.match(/^rgba?\(([^)]+)\)$/i);if(m){const p=m[1].split(',').map(x=>parseFloat(x));return{h:hex(p.slice(0,3)),a:p.length>3?p[3]:1}}
  if(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v))return{h:hex(rgb(v)),a:1};return null};
 const famille=h=>{const[r,g,b]=rgb(h).map(v=>v/255),mx=Math.max(r,g,b),mn=Math.min(r,g,b),L=(mx+mn)/2,S=mx==mn?0:(mx-mn)/(1-Math.abs(2*L-1));let u=0;
  if(mx!=mn){u=mx==r?((g-b)/(mx-mn))%6:mx==g?(b-r)/(mx-mn)+2:(r-g)/(mx-mn)+4;u*=60;if(u<0)u+=360}
  if(L>.95)return['Bl',''];if(L<.18&&S<.6||L<.1)return['N',''];if(S<.2)return['G',L>.8?'c':L<.35?'f':''];
  let f=u<12||u>=345?'R':u<45?(L<.42&&S<.75?'M':'O'):u<68?'J':u<165?'V':u<195?'T':u<255?'B':u<290?'Vi':'Ro';
  return[f,L>.8?'c':L<.24?'f':'']};
 const ATTR=['data-c','data-h','data-v','data-fc'],SEL='#drawbar .pal .sw,.mmc [data-c],.txc[data-c],.ftc[data-c],.ed-sw[data-v],[data-fc]';
 const mode=()=>{const m=LS('dalto')||'';return PAL[m]?m:''};
 function deco(el,m){const at=ATTR.find(a=>el.hasAttribute(a));if(!at)return;
  if(!m){if(el.dataset.dc0!=null){el.setAttribute(at,el.dataset.dc0);fixe(el,el.dataset.dc0);delete el.dataset.dc0;el.title=el.dataset.dt0||'';delete el.dataset.dt0}el.querySelector(':scope>.dl-s')?.remove();return}
  const o=el.dataset.dc0!=null?el.dataset.dc0:el.getAttribute(at),p=parse(o);if(!p)return;
  const[f,q]=famille(p.h),nom=NOMS[f]+(q=='c'?' clair':q=='f'?' foncé':''),sig=f+(q=='c'?'c':q=='f'?'f':'');
  let n=PAL[m][f];if(q=='c')n=mix(n,'#ffffff',f=='G'?.5:.68);else if(q=='f'&&f!='N')n=mix(n,'#000000',.35);
  const v=p.a<1?rgba(n,p.a):n;
  if(el.dataset.dc0==null){el.dataset.dc0=o;el.dataset.dt0=el.title||''}
  if(el.getAttribute(at)!==v){el.setAttribute(at,v);fixe(el,v)}
  const t=(el.dataset.dt0&&!/^(Couleur|Stylo|Surligneur|#)/.test(el.dataset.dt0)?el.dataset.dt0+' : ':at=='data-h'?'Surligneur ':'')+nom;if(el.title!==t)el.title=t;el.dataset.dn=nom;
  let s=el.querySelector(':scope>.dl-s');if(!s){s=document.createElement('span');s.className='dl-s';el.appendChild(s)}
  if(s.textContent!==sig)s.textContent=sig;const cl=lum(n)>.36?'#000':'#fff';if(s.style.color!==cl)s.style.color=cl}
 function fixe(el,v){const p=parse(v),aff=p&&p.a<1?rgba(p.h,Math.min(1,.85)):v;
  if(el.style.getPropertyValue('--c'))el.style.setProperty('--c',aff);if(el.style.background||el.style.backgroundColor)el.style.background=aff}
 let raf=0;const passe=()=>{raf=0;const m=mode();document.querySelectorAll(SEL).forEach(el=>deco(el,m))};
 new MutationObserver(()=>{if(!raf)raf=requestAnimationFrame(passe)}).observe(document.body,{childList:true,subtree:true});
 /* infobulle à l'appui long (le survol utilise le title) */
 const tip=document.createElement('div');tip.id='dl-tip';document.body.appendChild(tip);let tt=0;
 const cache=()=>{clearTimeout(tt);tip.classList.remove('on')};
 document.addEventListener('pointerdown',e=>{cache();if(!H.classList.contains('dalto'))return;const el=e.target.closest&&e.target.closest(SEL);if(!el||!el.dataset.dn)return;
  tt=setTimeout(()=>{const r=el.getBoundingClientRect();tip.textContent=el.dataset.dn;tip.classList.add('on');const w=tip.offsetWidth,h=tip.offsetHeight;
   tip.style.left=Math.max(6,Math.min(innerWidth-w-6,r.left+r.width/2-w/2))+'px';tip.style.top=(r.top-h-8<6?r.bottom+8:r.top-h-8)+'px';setTimeout(cache,1800)},450)},true);
 ['pointerup','pointercancel'].forEach(t=>document.addEventListener(t,()=>{clearTimeout(tt)},true));
 const upD=()=>{const m=mode();H.classList.toggle('dalto',!!m);H.dataset.dalto=m;[...D.children].forEach(b=>b.classList.toggle('on',b.dataset.dl===m));passe()};
 D.addEventListener('click',e=>{const b=e.target.closest('[data-dl]');if(!b)return;SS('dalto',b.dataset.dl);upD()});
 /* vue(c) : {c:couleur affichée, s:sigle, n:nom, t:couleur du sigle} si le mode est actif (roue clic droit) */
 const vue=c=>{const m=mode(),p=parse(c);if(!m||!p)return null;const[f,q]=famille(p.h);let n=PAL[m][f];if(q=='c')n=mix(n,'#ffffff',f=='G'?.5:.68);else if(q=='f'&&f!='N')n=mix(n,'#000000',.35);
  return{c:p.a<1?rgba(n,p.a):n,s:f+(q||''),n:NOMS[f]+(q=='c'?' clair':q=='f'?' foncé':''),t:lum(n)>.36?'#000':'#fff'}};
 window._dalto={famille,PAL,passe,vue};upD();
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
 const NO=['.geb','[data-mo=er]','[data-x=clr]','.cur','[data-x=txt]','[data-mo=click]','[data-mo=plume]'];
 if(db)NO.forEach(s=>{const b=$(s,db);if(b)b.classList.add('ios-nolb')});
 const geb=db&&$('.geb',db);if(geb)geb.dataset.lb='Géom.';
 const nolbN=()=>{if(nav)$$('button[data-kb],button[data-cap],button[data-p=bCap],button[data-edoc]',nav).forEach(b=>b.classList.add('ios-nolb'))};
 const grp=()=>{if(!nav)return;const c=$('button[data-cap]',nav),g=$('[data-p=bCap]',nav);if(!c||!g||c.parentNode.classList.contains('ios-pair'))return;
  const w=document.createElement('span');w.className='ios-pair';c.before(w);w.append(c,g)};
 nolbN();grp();if(nav)new MutationObserver(()=>{nolbN()}).observe(nav,{childList:true,subtree:true});
 setTimeout(()=>window._lay&&window._lay(),300);
})();

/* 16-12 : mode adulte / mode enfant (Réglages, en haut). Mode enfant = html.enf :
   barre de titre des fenêtres (fermer, réduire, plein cadre) en bas, rangée de commandes du haut des jeux/outils en bas,
   barre de la boîte à mots et « Retour » de la Roue à histoires en bas. Clé tbi_enf. */
(()=>{const K='tbi_enf',rs=document.getElementById('rsetp');
 const get=()=>{try{return JSON.parse(localStorage.getItem(K))?1:0}catch(e){return 0}};
 const ap=()=>{const on=get();document.documentElement.classList.toggle('enf',!!on);setTimeout(()=>bas&&bas(),0);if(S)[...S.children].forEach(b=>b.classList.toggle('on',+b.dataset.enf===on));
  [...document.querySelectorAll('#wins .win')].forEach(w=>{try{window._fitWin&&window._fitWin(w)}catch(e){}})};
 let S=null;
 if(rs){const l=document.createElement('div');l.className='rlab';l.textContent='Mode';S=document.createElement('div');S.className='enf-sg';S.id='rEnf';
  S.innerHTML='<button type="button" data-enf="0"><span class=ic-user></span> Adulte</button><button type="button" data-enf="1"><span class=ic-smile></span> Enfant</button>';
  const i=document.createElement('div');i.className='th-in';i.textContent='Mode enfant : les boutons du haut des fenêtres et des jeux passent en bas, à la portée des élèves.';
  S.addEventListener('click',e=>{const b=e.target.closest('[data-enf]');if(!b)return;try{localStorage.setItem(K,JSON.stringify(+b.dataset.enf))}catch(x){}ap();dispatchEvent(new Event('resize'))});
  const g=rs.querySelector(':scope>.th-gr'),lt=g&&g.previousElementSibling&&g.previousElementSibling.classList.contains('rlab')?g.previousElementSibling:g,x=rs.querySelector(':scope>.xcl');rs.insertBefore(i,lt||(x?x.nextSibling:rs.firstChild));rs.insertBefore(S,i);rs.insertBefore(l,S)}
 /* hauteur occupée par les barres collées en bas → les fenêtres plein cadre s'arrêtent au-dessus */
 const bas=()=>{if(!document.documentElement.classList.contains('enf'))return;let t=innerHeight;['#rnav','.grp.rb2','#rail','#ios-one'].forEach(q=>document.querySelectorAll(q).forEach(e=>{if(!e.offsetParent&&getComputedStyle(e).position!=='fixed')return;const r=e.getBoundingClientRect();if(r.height&&r.width&&r.top>innerHeight*.6&&r.top<t)t=r.top}));document.documentElement.style.setProperty('--enfb',Math.max(0,Math.round(innerHeight-t+6))+'px')};
 addEventListener('resize',()=>setTimeout(bas,350));setInterval(bas,2000);
 window._enf=v=>{if(v!=null){try{localStorage.setItem(K,JSON.stringify(v?1:0))}catch(x){}}ap();return get()};
 ap()})();

/* 23-12 : Réglages rangés par rubriques. Les éléments déjà créés (index.html, tbi.js, ios.js, visite.js) sont déplacés tels quels, écouteurs compris.
   Nouveau réglage : l'ajouter à #rsetp comme avant, puis citer son sélecteur dans RUB (oublié → il tombe dans « Sauvegarde et aide »).
   RUB : [clé, nom, icône, couleur, sections] ; section = {t: titre ou sélecteur du .rlab existant, l: boutons en liste, e: autres éléments, n: phrase d'aide, d: deux colonnes}. Rubrique ouverte : tbi_rgcat. */
document.addEventListener('DOMContentLoaded',()=>{const rs=document.getElementById('rsetp');if(!rs||rs.querySelector('.rg-nav'))return;
 const q=s=>rs.querySelector(s),mk=(t,c)=>{const e=document.createElement(t);if(c)e.className=c;return e},K='tbi_rgcat';
 const lab=s=>{const b=q(s);return b&&b.closest('.rlab')},apres=(s,c)=>{const e=q(s),n=e&&e.nextElementSibling;return n&&n.matches(c)?n:null};
 const RUB=[
  ['dia','Diaporama','presentation','bleu',[{t:'Diaporama du jour',e:['#rList','.rnone']},{t:'Fichiers',l:['[data-p=sDir]','[data-p=sFile]','[data-p=sRef]']}]],
  ['tab','Tableau','pencil','orange',[{t:'Qui est au tableau ?',e:['#rEnf',()=>apres('#rEnf','.th-in')]},{t:'Annotations',l:['[data-o=asav]','#anclr']},{t:'Fenêtres',l:['[data-p=bClose]']}]],
  ['app','Apparence','palette','indigo',[{t:'Thème',e:['.th-gr']},{t:'Police des textes',e:['#lecP']},{t:'Espacement des textes à lire',e:['#lecE'],n:'Pour faciliter la lecture (dyslexie, malvoyance…). Les menus ne changent pas. Dans Mes documents, un texte qui a sa propre police la garde.'},{t:'Mode daltonien',e:['.th-dl',()=>apres('.th-dl','.th-in')]},{d:1,s:[{t:()=>lab('#rbhv'),e:['#rbh']},{t:()=>lab('#rbopv'),e:['#rbop']}]}]],
  ['out','Outils','wrench','vert',[{t:'Épinglés sur le tableau',l:['[data-o^="ep:"]']},{t:()=>lab('#rclkopv'),e:['#rclkop']},{t:'Menu des outils',l:['#rMas']}]],
  ['ext','Extensions','puzzle','cyan',[{t:'Fabriquer un outil sur mesure',l:['#rExt'],n:'Une extension est un outil, un jeu, des questions de quiz ou un thème de couleurs que vous ajoutez à l’application. Décrivez votre idée avec vos mots : une IA (Claude ou ChatGPT, un compte gratuit suffit) la fabrique, et l’application vous guide pas à pas.'},{t:'Extensions installées',l:['#rMex'],n:'Pour les importer, les activer, les ranger dans un menu ou les supprimer.'}]],
  ['cla','Classe','users','rouge',[{t:()=>lab('#clnb'),l:['#clImp']},{t:'Zone de vacances',e:['#rzon','.rzt']}]],
  ['aid','Sauvegarde et aide','circle-help','gris',[{t:'Sauvegarde des réglages',l:['#rExp','#rImp']},{t:'Aide',l:['#rVis']}]]];
 const x=q('.xcl'),nav=mk('div','rg-nav'),C=mk('div','rg-c');nav.setAttribute('role','tablist');
 const pris=new Set(),els=a=>(a||[]).flatMap(s=>typeof s=='function'?[s()]:[...rs.querySelectorAll(s)]).filter(e=>e&&!pris.has(e)&&pris.add(e));
 const sect=(o,P)=>{if(o.d){const g=mk('div','rg-2');o.s.forEach(z=>{const c=mk('div');sect(z,c);if(c.childNodes.length)g.append(c)});P.append(g);return}
  const l=els(o.l),e=els(o.e);if(!l.length&&!e.length)return;let t=typeof o.t=='function'?o.t():null;if(t)pris.add(t);else{t=mk('div','rlab');t.textContent=typeof o.t=='string'?o.t:''}
  P.append(t,...e);if(l.length){const b=mk('div','rg-l');b.append(...l);P.append(b)}if(o.n){const i=mk('div','th-in');i.textContent=o.n;P.append(i)}};
 const voir=k=>{if(!RUB.some(r=>r[0]==k))k='dia';[...nav.children].forEach(b=>{const on=b.dataset.rg==k;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});
  [...C.children].forEach(p=>p.classList.toggle('on',p.dataset.rg==k));C.scrollTop=0;return k};
 const init=[...rs.children].filter(e=>e!=x);
 RUB.forEach(([k,n,ic,co,S])=>{const b=mk('button');b.type='button';b.dataset.rg=k;b.setAttribute('role','tab');b.innerHTML='<b class="ios-ico '+co+'"><span class=ic-'+ic+'></span></b>'+n;nav.append(b);
  const p=mk('div','rg-p');p.dataset.rg=k;p.setAttribute('role','tabpanel');const h=mk('div','rg-t');h.textContent=n;p.append(h);S.forEach(o=>sect(o,p));C.append(p)});
 /* restes : anciens titres retirés, réglage non classé gardé dans la dernière rubrique */
 const der=C.lastElementChild,R=init.filter(e=>e.parentNode==rs&&!e.matches('.rlab,.th-in'));if(R.length){const l=mk('div','rg-l');l.append(...R);der.append(l)}
 init.forEach(e=>{if(e.parentNode==rs)e.remove()});
 rs.append(nav,C);
 nav.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('[data-rg]');if(!b)return;voir(b.dataset.rg);try{localStorage.setItem(K,JSON.stringify(b.dataset.rg))}catch(z){}});
 let k0='dia';try{k0=JSON.parse(localStorage.getItem(K))||'dia'}catch(z){}voir(k0);
 /* visite guidée : ouvre la rubrique qui contient la cible */
 window._reglVoir=s=>{for(const c of [].concat(s||[])){let e=null;try{e=document.querySelector(c)}catch(z){}const p=e&&e.closest('#rsetp .rg-p');if(p){voir(p.dataset.rg);return}}}});
