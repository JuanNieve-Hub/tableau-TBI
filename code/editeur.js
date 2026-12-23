/* Documents TBI — lots 2 et 3 (13-12) : éditeur de pages (Édition ; la Présentation reste celle de documents.js).
   Chemin de fer, fonds, objets (sélection, déplacement, poignées, rotation, verrou, dupliquer, copier/coller),
   texte et titre, images (fichier, glisser-déposer, presse-papiers, captures, rognage), annuler/rétablir,
   enregistrement automatique 2 s après chaque modification + miniatures\p<id>.jpg. Classes préfixées ed-. */
(function(){
const T=window.__tbi,D=window._docs;if(!T||!D)return;
const{toast,askYes,store,idb,esc}=T;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const W=D.W,H=D.H;
const uid=p=>p+Math.random().toString(36).slice(2,6)+Date.now().toString(36).slice(-3);
const ici=()=>new Date().toISOString();
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const POLICES=[['','Par défaut'],['Verdana','Verdana'],['Arial','Arial'],['Georgia','Georgia'],['Comic Sans MS','Comic Sans'],['Courier New','Courier']];
const TAILLES=[20,24,28,32,36,40,48,56,64,72,80,96,120,144,180];
const COUL=['#1d2433','#c62828','#1565c0','#2e7d32','#ef6c00','#6a1b9a','#8a94a6','#ffffff'];
const FONDT=['','#fff59d','#bbdefb','#c8e6c9','#ffcdd2','#ffe0b2','#eceff1','#ffffff'];
const FONDP=['#ffffff','#fdf6e3','#fff8d6','#e3f2fd','#e8f5e9','#fce4ec','#263238','#24503b'];

let E=null,doc=null,pi=0,sel=[],edId=null,edSnap=null,edNew=false,rogne=false,k=1;
let HIST=[],REDO=[],CLIP=null;
const ELS=new Map();/* id → élément */
const page=()=>doc.data.pages[pi];
const obj=id=>page().objets.find(o=>o.id==id);
const un=()=>sel.length==1?obj(sel[0]):null;
const zMax=()=>Math.max(0,...page().objets.map(o=>+o.z||0));
const ouvert=()=>!!(E&&E.classList.contains('ed-on'));

/* ================= interface ================= */
function construire(){
 E=document.createElement('div');E.id='ed-edit';
 const b=(a,ic,t,tt,c)=>`<button data-a="${a}"${c?` class="${c}"`:''} title="${tt}"><span class=ic-${ic}></span><i>${t}</i></button>`;
 E.innerHTML=`<div class="ed-bar">
  ${b('retour','arrow-left','Documents','Retour à Mes documents')}
  <b class="ed-tit"><span class=ic-file-pen-line></span> <span class="ed-dn"></span></b>
  <span class="ed-sep"></span>${b('annuler','undo-2','Annuler','Annuler (Ctrl+Z)')}${b('retablir','redo-2','Rétablir','Rétablir (Ctrl+Y)')}
  <span class="ed-sep"></span>${b('texte','type','Texte','Ajouter une zone de texte')}${b('titre','heading','Titre','Ajouter une barre de titre')}${b('image','image-plus','Image','Insérer une image (fichier)')}${b('capture','camera','Capture','Insérer une capture')}${b('media','film','Média','Insérer une vidéo ou un son (fichier ou lien)')}${b('forme','shapes','Forme','Insérer une forme')}${b('tableau','table','Tableau','Insérer un tableau (numération, conversions…)')}${b('cache','square-dashed','Cache','Insérer un cache à révéler (couvre l\'objet sélectionné)')}${b('outil','toolbox','Outil','Insérer un outil (bouton ou ancré)')}${b('fond','grid-3x3','Fond','Fond de la page')}
  <span class="ed-sep"></span>${b('copier','clipboard-copy','Copier','Copier (Ctrl+C)','ed-s')}${b('coller','clipboard-paste','Coller','Coller (Ctrl+V)')}${b('dupl','copy-plus','Dupliquer','Dupliquer (Ctrl+D)','ed-s')}${b('disposer','layers','Disposer','Ordre (premier plan, arrière-plan) et alignement','ed-s')}${b('verrou','lock','Verrouiller','Verrouiller / déverrouiller','ed-s')}${b('suppr','trash-2','Supprimer','Supprimer (Suppr)','ed-s')}
  <span class="ed-sep"></span>${b('clavier','keyboard','Clavier','Clavier virtuel')}
  <span class="ed-esp"></span><span class="ed-etat"></span>
  ${b('presenter','presentation','Présenter','Enregistrer et présenter le document')}</div>
 <div class="ed-fmt"></div>
 <div class="ed-corps"><div class="ed-cdf"><div class="ed-cdfl"></div><button class="ed-plus" data-a="page+" title="Ajouter une page après la page affichée"><span class=ic-plus></span> Page</button></div>
  <div class="ed-scene"><div class="ed-feuille"><canvas></canvas><div class="ed-objs"></div><div class="ed-sels"></div></div></div></div>
 <input type="file" class="ed-fi" hidden multiple>`;
 document.body.appendChild(E);
 $('.ed-bar',E).onclick=e=>{const x=e.target.closest('button');if(x&&!x.disabled)action(x.dataset.a,x)};
 $('.ed-plus',E).onclick=()=>pageAjout();
 new ResizeObserver(()=>{if(ouvert())taille()}).observe($('.ed-scene',E));
 scene();cdfEvts();fmtEvts();
 E.addEventListener('pointerdown',e=>{if(POP&&!POP.contains(e.target)&&!e.target.closest('[data-a=fond],[data-a=capture],[data-a=media],[data-a=forme],[data-a=outil],[data-a=disposer],[data-a=tableau]'))fermerPop()},true);
 const S=$('.ed-scene',E);
 S.addEventListener('dragover',e=>{e.preventDefault()});
 S.addEventListener('drop',async e=>{e.preventDefault();const fs=[...e.dataTransfer.files].filter(f=>/^image\//.test(f.type)||typeMedia(f));if(!fs.length){toast('Glisser des images, vidéos ou sons ici');return}
  let p=pt(e);for(const f of fs){await(typeMedia(f)?insererMedia(f,p):insererImage(f,p));p={x:p.x+40,y:p.y+40}}})}
function taille(){const S=$('.ed-scene',E),r=S.getBoundingClientRect();k=Math.max(.1,Math.min((r.width-48)/W,(r.height-48)/H));
 const F=$('.ed-feuille',E);F.style.width=W*k+'px';F.style.height=H*k+'px';F.style.setProperty('--ik',1/k);
 $('.ed-objs',E).style.transform=$('.ed-sels',E).style.transform=`scale(${k})`;fondPage()}
const pt=e=>{const r=$('.ed-feuille',E).getBoundingClientRect();return{x:(e.clientX-r.left)/k,y:(e.clientY-r.top)/k}};
function majBoutons(){if(!E)return;const n=sel.length,o=un();
 $$('.ed-bar .ed-s',E).forEach(x=>x.disabled=!n);$('[data-a=annuler]',E).disabled=!HIST.length;$('[data-a=retablir]',E).disabled=!REDO.length;
 const v=$('[data-a=verrou]',E),lk=n&&sel.every(id=>(obj(id)||{}).verrou);v.innerHTML=`<span class=ic-${lk?'lock-open':'lock'}></span><i>${lk?'Déverrouiller':'Verrouiller'}</i>`}
function etat(s){if(!E)return;$('.ed-etat',E).innerHTML={ok:'<span class=ic-cloud-check></span> Enregistré',mod:'<span class=ic-cloud></span> Modifié',enc:'<span class=ic-loader-circle></span> Enregistrement…',err:'<span class=ic-triangle-alert></span> Non enregistré'}[s]||'';$('.ed-etat',E).dataset.s=s}

/* ================= ouvrir / fermer ================= */
async function ouvrir(parts,n){let d;try{if(!await D.racine(false))throw 0;d=await D.lireDoc(parts)}catch(e){toast('<span class=ic-triangle-alert></span> Document illisible');return}
 if(!E)construire();D.fermer();
 doc=d;pi=cl((n||1)-1,0,d.data.pages.length-1);HIST=[];REDO=[];sel=[];edId=null;rogne=false;sale.clear();dirty=false;VIG.clear();
 E.classList.add('ed-on');document.body.classList.add('ed-edit-on');$('.ed-dn',E).textContent=d.data.titre||parts.at(-1);
 taille();await rendrePage();cdf();etat('ok');majBoutons()}
async function fermer(puis){finEdition();fermerPop();await sauver();E.classList.remove('ed-on');document.body.classList.remove('ed-edit-on');
 const d=doc,n=pi+1;doc=null;ELS.clear();$('.ed-objs',E).replaceChildren();$('.ed-sels',E).replaceChildren();
 if(puis=='pres')D.ouvrir(d.parts,n);else D.afficher()}

/* ================= rendu de la page ================= */
let jt=0;
async function fondPage(){if(!doc)return;const c=$('.ed-feuille canvas',E),r=Math.min(2,devicePixelRatio||1);c.width=Math.round(W*k*r);c.height=Math.round(H*k*r);const t=++fondPage.t;
 const o=document.createElement('canvas');o.width=c.width;o.height=c.height;await D.dessinerFond(o.getContext('2d'),page().fond,o.width,o.height,doc);if(t!=fondPage.t)return;c.getContext('2d').drawImage(o,0,0)}
fondPage.t=0;
async function rendrePage(){const t=++jt,L=$('.ed-objs',E);fondPage();
 const P=page().objets.slice().sort((a,b)=>(a.z||0)-(b.z||0)),els=await Promise.all(P.map(o=>D.objetEl(o,doc,false)));if(t!=jt)return;
 ELS.clear();L.replaceChildren(...els);P.forEach((o,i)=>ELS.set(o.id,els[i]));sel=sel.filter(id=>obj(id));majSel();majFmt();majBoutons()}
async function refaire(o){if(o.id==edId)return;const e=await D.objetEl(o,doc,false),a=ELS.get(o.id);if(a&&a.parentNode)a.replaceWith(e);else $('.ed-objs',E).appendChild(e);ELS.set(o.id,e);ordre()}
function ordre(){const L=$('.ed-objs',E);page().objets.slice().sort((a,b)=>(a.z||0)-(b.z||0)).forEach(o=>{const e=ELS.get(o.id);if(e)L.appendChild(e)})}
function geo(o,e){e=e||ELS.get(o.id);if(!e)return;e.style.left=o.x+'px';e.style.top=o.y+'px';e.style.width=o.l+'px';e.style.height=o.h+'px';e.style.transform=o.rot?`rotate(${o.rot}deg)`:'';
 if(o.type=='texte'&&(o.valign||o.ajuster||D.lectDoc(o)))D.ajusterTexte(e,o);
 if(o.type=='image'){const i=$('img,canvas',e),r=o.rognage||[0,0,1,1];if(i){i.style.left=-r[0]/r[2]*100+'%';i.style.top=-r[1]/r[3]*100+'%';i.style.width=100/r[2]+'%';i.style.height=100/r[3]+'%'}}}

/* fantôme du rognage : copie de l'image ou du canevas (page de PDF), réduite à ≤ 2 Mpx */
function fantome(e){const c=e&&$('canvas',e);if(!c){const i=document.createElement('img');i.src=((e&&$('img',e))||{}).src||'';return i}
 if(!e._fant){const k=Math.min(1,Math.sqrt(2e6/(c.width*c.height))),f=document.createElement('canvas');f.width=Math.round(c.width*k);f.height=Math.round(c.height*k);f.getContext('2d').drawImage(c,0,0,f.width,f.height);e._fant=f}
 const f=document.createElement('canvas');f.width=e._fant.width;f.height=e._fant.height;f.getContext('2d').drawImage(e._fant,0,0);return f}
/* ---- sélection : cadres et poignées (dans le repère 1920 × 1080, poignées à taille constante via --ik) ---- */
const HD={nw:[-1,-1],n:[0,-1],ne:[1,-1],e:[1,0],se:[1,1],s:[0,1],sw:[-1,1],w:[-1,0]};
function majSel(){const S=$('.ed-sels',E);if(!S)return;S.replaceChildren();
 for(const id of sel){const o=obj(id);if(!o)continue;const b=document.createElement('div');b.className='ed-sb'+(o.verrou?' ed-vr':'')+(id==edId?' ed-sbe':'');b.dataset.id=id;
  b.style.cssText=`left:${o.x}px;top:${o.y}px;width:${o.l}px;height:${o.h}px;${o.rot?`transform:rotate(${o.rot}deg)`:''}`;
  if(rogne&&o.type=='image'&&sel.length==1){const r=o.rognage||[0,0,1,1],Fw=o.l/r[2],Fh=o.h/r[3],i=fantome(ELS.get(id));i.className='ed-fant';
   i.style.cssText=`left:${-r[0]*Fw}px;top:${-r[1]*Fh}px;width:${Fw}px;height:${Fh}px`;b.appendChild(i);b.classList.add('ed-rg')}
  if(o.verrou)b.insertAdjacentHTML('beforeend','<span class="ed-cad"><span class=ic-lock></span></span>');
  else if(sel.length==1&&id!=edId){b.insertAdjacentHTML('beforeend',Object.keys(HD).map(h=>`<span class="ed-h ed-h-${h}" data-h="${h}"></span>`).join('')+(rogne?'':'<span class="ed-hr" data-h="rot"><span class=ic-rotate-cw></span></span>'));
   if(o.type=='tableau')b.insertAdjacentHTML('beforeend',tabPoignees(o));
   const g=o.type=='forme'&&D.formeGeo(o);if(g&&g.adj)b.insertAdjacentHTML('beforeend',`<span class="ed-ha" data-h="adj" title="Ajuster la forme" style="left:${g.adj.x}px;top:${g.adj.y}px"></span>`)}
  S.appendChild(b)}}
function choisir(ids){if(edId&&!ids.includes(edId))finEdition();if(rogne&&!(ids.length==1&&ids[0]==sel[0]))rogne=false;sel=ids;majSel();majFmt();majBoutons()}

/* ================= historique + enregistrement ================= */
const instant=()=>JSON.stringify({p:doc.data.pages,i:pi});
function avant(s){HIST.push(s||instant());if(HIST.length>80)HIST.shift();REDO=[]}
const sale=new Set();let dirty=false,saveT=null,enreg=null,encore=false;
function apres(ids){(ids||[page().id]).forEach(id=>{sale.add(id);const p=doc.data.pages.find(x=>x.id==id);if(p)p.mod=ici()});dirty=true;etat('mod');clearTimeout(saveT);saveT=setTimeout(sauver,2000);majBoutons();vigPlus(ids||[page().id])}
function restaurer(s){const j=JSON.parse(s);doc.data.pages=j.p;pi=cl(j.i,0,j.p.length-1);sel=sel.filter(id=>obj(id));rogne=false;doc.data.pages.forEach(p=>{sale.add(p.id);p.mod=ici()});
 dirty=true;etat('mod');clearTimeout(saveT);saveT=setTimeout(sauver,2000);rendrePage();cdf()}
function annuler(){finEdition();if(!HIST.length)return;REDO.push(instant());restaurer(HIST.pop());majBoutons()}
function retablir(){finEdition();if(!REDO.length)return;HIST.push(instant());restaurer(REDO.pop());majBoutons()}
async function sauver(){clearTimeout(saveT);if(enreg){encore=true;return enreg}if(!dirty||!doc)return;
 dirty=false;etat('enc');const d=doc,ids=[...sale];sale.clear();
 enreg=(async()=>{try{await D.ecrireDoc(d.h,d.data);if(doc==d)etat(dirty?'mod':'ok');await miniatures(d,ids)}catch(e){console.error(e);dirty=true;ids.forEach(i=>sale.add(i));if(doc==d)etat('err');toast('<span class=ic-triangle-alert></span> Enregistrement impossible')}})();
 await enreg;enreg=null;if(encore){encore=false;if(dirty)return sauver()}}
async function miniatures(d,ids){let m;try{m=await d.h.getDirectoryHandle('miniatures',{create:true})}catch(e){return}
 for(const id of ids){const p=d.data.pages.find(x=>x.id==id);if(!p)continue;try{const c=await raster(d,p,320),b=await new Promise(r=>c.toBlob(r,'image/jpeg',.82));if(b){const w=await(await m.getFileHandle('p'+id+'.jpg',{create:true})).createWritable();await w.write(b);await w.close()}}catch(e){}}
 try{const ok=new Set(d.data.pages.map(p=>'p'+p.id+'.jpg'));for await(const[n]of m.entries())if(!ok.has(n))try{await m.removeEntry(n)}catch(e){}}catch(e){}}
addEventListener('pagehide',()=>{if(doc&&dirty)sauver()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&doc&&dirty)sauver()});

/* ================= rendu sur canevas (miniatures, chemin de fer) ================= */
let FO=null,CSSO=null;
const svgImg=s=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s)});
async function foOk(){if(FO!=null)return FO;try{const c=document.createElement('canvas');c.width=c.height=4;const i=await svgImg('<svg xmlns="http://www.w3.org/2000/svg" width="4" height="4"><foreignObject width="4" height="4"><div xmlns="http://www.w3.org/1999/xhtml">a</div></foreignObject></svg>');if(!i)throw 0;c.getContext('2d').drawImage(i,0,0);c.toDataURL();FO=true}catch(e){FO=false}return FO}
function cssObjets(){if(CSSO!=null)return CSSO;let t='';for(const sh of document.styleSheets){let rs;try{rs=sh.cssRules}catch(e){continue}
 for(const r of rs){const s=r.selectorText||'';if(s&&!s.includes('#')&&/^\.ed-(o|texte|titre|ob|manque|forme|outil|video|son|vext|lect|vti|vim|prog|lbt|lti|ltm|ctx|anced)\b/.test(s.trim()))t+=r.cssText}}
 return CSSO=t+'[class^=ic-]{display:none}'}
/* @font-face en data: pour le rendu SVG (export) : Hyperlegible (polices.css) + polices perso utilisées par la page */
const FCSS=new Map();
const b64=b=>{const u=new Uint8Array(b);let t='';for(let i=0;i<u.length;i+=32768)t+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(t)};
const famille=p=>String(p||'').split(',')[0].replace(/["']/g,'').trim();
async function cssPolices(p){let t='';
 if(!FCSS.has('')){let x='';for(const sh of document.styleSheets){if(sh.disabled)continue;let rs;try{rs=sh.cssRules}catch(e){continue}for(const r of rs)if(r instanceof CSSFontFaceRule&&/Hyperlegible/.test(r.style.getPropertyValue('font-family')))x+=r.cssText}FCSS.set('',x)}
 t+=FCSS.get('');
 for(const f of new Set((p.objets||[]).map(o=>famille(o.police)).filter(f=>PFICH.has(f)))){
  if(!FCSS.has(f))FCSS.set(f,(async()=>{try{const fl=await PFICH.get(f).getFile(),x=fl.name.split('.').pop().toLowerCase();return`@font-face{font-family:"${f}";src:url(data:font/${x=='otf'?'otf':x=='ttf'?'ttf':x};base64,${b64(await fl.arrayBuffer())})}`}catch(e){return''}})());
  t+=await FCSS.get(f)}
 return t}
const IMC=new Map();const img=u=>{if(!u)return Promise.resolve(null);if(!IMC.has(u))IMC.set(u,new Promise(r=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u}));return IMC.get(u)};
/* opt.exp (export PDF) : sans les caches, outils ancrés dessinés comme des boutons, polices intégrées au SVG ; opt.noExt : sans vignette YouTube */
/* 13-12 : conteneur hors écran pour mesurer un texte (ajustement, alignement vertical) avant le rendu SVG */
let HOTE=null;const hote=()=>{if(!HOTE||!HOTE.isConnected){HOTE=document.createElement('div');HOTE.style.cssText='position:fixed;left:-30000px;top:0;width:1920px;height:1080px;visibility:hidden;pointer-events:none';document.body.appendChild(HOTE)}return HOTE};
/* 13-12 (point 10) : cadre des images dans les miniatures et l'export (même rendu que cadreImg) */
function rrect(g,x,y,w,h,r){g.beginPath();if(r>0&&g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h)}
function imgAvant(g,o,s){const L=o.l*s,Hh=o.h*s,R=(+o.arrondi||0)*s;
 if(o.ombre){g.save();g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=28*s;g.shadowOffsetX=1e4;g.shadowOffsetY=10*s;g.fillStyle='#000';
  /* forme dessinée hors du canevas, seule l'ombre (décalage en px écran, non tourné) revient à sa place */const m=g.getTransform(),dt=m.a*m.d-m.b*m.c||1;g.translate(-m.d*1e4/dt,m.b*1e4/dt);rrect(g,0,0,L,Hh,R);g.fill();g.restore()}
 g.save();if(R){rrect(g,0,0,L,Hh,R);g.clip()}}
function imgApres(g,o,s){g.restore();if(!o.bordure)return;const L=o.l*s,Hh=o.h*s,R=(+o.arrondi||0)*s,b=(+o.bordEp||6)*s;
 g.lineWidth=b;g.strokeStyle=o.bordure;rrect(g,b/2,b/2,L-b,Hh-b,Math.max(0,R-b/2));g.stroke()}
async function raster(d,p,w,opt){opt=opt||{};const h=Math.round(w*H/W),c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),s=w/W;
 await D.dessinerFond(g,p.fond,w,h,d);const fo=await foOk(),fc=opt.exp?await cssPolices(p):'';
 for(let o of(p.objets||[]).slice().sort((a,b)=>(a.z||0)-(b.z||0))){if(opt.exp&&o.type=='cache')continue;if(opt.exp&&o.type=='outil'&&o.mode=='ancre')o={...o,mode:'bouton'};g.save();g.translate((o.x+o.l/2)*s,(o.y+o.h/2)*s);if(o.rot)g.rotate(o.rot*Math.PI/180);g.translate(-o.l/2*s,-o.h/2*s);
  try{if(o.type=='image')imgAvant(g,o,s);if(o.type=='image'&&D.estPdf(o.src)){const r=o.rognage||[0,0,1,1],c=await D.pdfRendu(d,o.src,o.page,Math.min(8000,o.l/r[2]*s*1.5));if(c){g.imageSmoothingQuality='high';g.drawImage(c,r[0]*c.width,r[1]*c.height,r[2]*c.width,r[3]*c.height,0,0,o.l*s,o.h*s)}}
   else if(o.type=='image'){const i=await img(await D.mediaUrl(d,o.src||o.url));if(i){const r=o.rognage||[0,0,1,1],nw=i.naturalWidth,nh=i.naturalHeight;g.drawImage(i,r[0]*nw,r[1]*nh,r[2]*nw,r[3]*nh,0,0,o.l*s,o.h*s)}}
   else if(o.type=='cache'){g.fillStyle=o.couleur||'#8a94a6';g.fillRect(0,0,o.l*s,o.h*s)}
   else if(o.type=='video'){const L=o.l*s,Hh=o.h*s;g.fillStyle='#111';g.fillRect(0,0,L,Hh);const y=!opt.noExt&&D.ytId(o.url),i=y?await img('https://i.ytimg.com/vi/'+y+'/hqdefault.jpg'):null;
    if(i){const f=Math.max(L/i.naturalWidth,Hh/i.naturalHeight);g.drawImage(i,(L-i.naturalWidth*f)/2,(Hh-i.naturalHeight*f)/2,i.naturalWidth*f,i.naturalHeight*f)}
    const m=Math.min(L,Hh)*.16,cx=L/2,cy=Hh/2;g.fillStyle='rgba(0,0,0,.55)';g.beginPath();g.arc(cx,cy,m*1.25,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(cx-m*.4,cy-m*.6);g.lineTo(cx+m*.65,cy);g.lineTo(cx-m*.4,cy+m*.6);g.fill();
    if(opt.exp&&o.texte){const fs=Math.max(12,Math.min(Hh*.09,36*s));g.font=`700 ${fs}px Hyperlegible,Verdana,sans-serif`;g.textAlign='center';g.textBaseline='bottom';g.fillText(String(o.texte).slice(0,80),L/2,Hh-fs*.6,L*.92)}}
   else if(fo){const e=await D.objetEl(o,d,false);e.style.left=e.style.top='0';e.style.transform='none';
    if(o.type=='texte'&&(o.valign||o.ajuster||D.lectDoc(o))){hote().appendChild(e);D.ajusterTexte(e,o);e.remove()}
    /* m = débord (pointe des bulles hors du cadre) */const m=o.type=='forme'?D.formeGeo(o).deb:0,L2=o.l+2*m,H2=o.h+2*m;
    const x=`<svg xmlns="http://www.w3.org/2000/svg" width="${L2}" height="${H2}"><foreignObject width="${L2}" height="${H2}"><div xmlns="http://www.w3.org/1999/xhtml" style="position:absolute;left:${m}px;top:${m}px;width:${o.l}px;height:${o.h}px"><style>${fc}${cssObjets()}</style>${new XMLSerializer().serializeToString(e)}</div></foreignObject></svg>`;
    const i=await svgImg(x);if(i)g.drawImage(i,-m*s,-m*s,L2*s,H2*s)}if(o.type=='image')imgApres(g,o,s)}catch(e){}
  g.restore()}
 return c}

/* ================= chemin de fer ================= */
const VIG=new Map();/* id page → canevas */
function cdf(){const L=$('.ed-cdfl',E);const P=doc.data.pages;
 L.innerHTML=P.map((p,i)=>`<div class="ed-pg${i==pi?' ed-cur':''}" data-i="${i}"><b>${i+1}</b><div class="ed-pv"></div>${i==pi?`<span class="ed-pa"><button data-pa="dupl" title="Dupliquer la page"><span class=ic-copy-plus></span></button><button data-pa="suppr" title="Supprimer la page"><span class=ic-trash-2></span></button></span>`:''}</div>`).join('');
 P.forEach((p,i)=>{const v=VIG.get(p.id);if(v)$(`.ed-pg[data-i="${i}"] .ed-pv`,L).appendChild(v)});
 vigPlus(P.filter(p=>!VIG.has(p.id)).map(p=>p.id),true);const c=$('.ed-pg.ed-cur',L);c&&c.scrollIntoView({block:'nearest'})}
let vq=new Set(),vT=null,vRun=false;
function vigPlus(ids,vite){ids.forEach(i=>vq.add(i));clearTimeout(vT);vT=setTimeout(vigTour,vite?30:700)}
async function vigTour(){if(vRun){vT=setTimeout(vigTour,300);return}vRun=true;try{while(vq.size&&doc){const id=[...vq][0];vq.delete(id);const p=doc.data.pages.find(x=>x.id==id);if(!p)continue;
 const c=await raster(doc,p,Math.round(200*Math.min(2,devicePixelRatio||1)));if(!doc)break;VIG.set(id,c);const i=doc.data.pages.indexOf(p),b=$(`.ed-pg[data-i="${i}"] .ed-pv`,E);if(b)b.replaceChildren(c)}}finally{vRun=false}}
function allerPage(i){if(!doc)return;i=cl(i,0,doc.data.pages.length-1);if(i==pi)return;finEdition();fermerPop();pi=i;sel=[];rogne=false;rendrePage();cdf()}
function pageAjout(){finEdition();const f=page().fond||{},n={id:uid('p'),fond:/^(blanc|seyes|quadrillage|couleur)$/.test(f.type)?{...f}:{type:'blanc'},objets:[]};const t0=page().objets.find(o=>o.type=='titre');if(t0){const t=D.titreModele(t0.matiere,'',false,1);if(t0.libelle)t.libelle=t0.libelle;if(t0.police)t.police=t0.police;n.objets.push(t)}avant();doc.data.pages.splice(pi+1,0,n);pi++;sel=[];apres([n.id]);rendrePage();cdf()}
function pageDupl(){finEdition();const c=JSON.parse(JSON.stringify(page()));c.id=uid('p');c.objets.forEach(o=>o.id=uid('o'));avant();doc.data.pages.splice(pi+1,0,c);pi++;sel=[];apres([c.id]);rendrePage();cdf()}
function pageSuppr(btn){if(doc.data.pages.length<2){toast('Un document garde au moins une page');return}
 askYes(btn,`Supprimer la page ${pi+1} ?`,()=>{finEdition();avant();doc.data.pages.splice(pi,1);pi=Math.min(pi,doc.data.pages.length-1);sel=[];apres([]);rendrePage();cdf()})}
function cdfEvts(){const L=$('.ed-cdfl',E);let g=null;
 L.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-pa]');if(b){e.stopPropagation();b.dataset.pa=='dupl'?pageDupl():pageSuppr(b);return}
  const it=e.target.closest('.ed-pg');if(!it||e.button>0)return;g={it,i:+it.dataset.i,y:e.clientY,on:false,id:e.pointerId}});
 addEventListener('pointermove',e=>{if(!g||e.pointerId!=g.id)return;if(!g.on){if(Math.abs(e.clientY-g.y)<10)return;g.on=true;g.it.classList.add('ed-drag');g.ln=document.createElement('div');g.ln.className='ed-ins';L.appendChild(g.ln)}
  const its=$$('.ed-pg',L);let j=its.length;for(const x of its){const r=x.getBoundingClientRect();if(e.clientY<r.top+r.height/2){j=+x.dataset.i;break}}g.to=j;
  const ref=its[j],lr=L.getBoundingClientRect();g.ln.style.top=(ref?ref.offsetTop-5:its.at(-1).offsetTop+its.at(-1).offsetHeight+3)+'px';
  if(e.clientY<lr.top+30)L.scrollTop-=12;if(e.clientY>lr.bottom-30)L.scrollTop+=12});
 const fin=e=>{if(!g||e.pointerId!=g.id)return;const x=g;g=null;if(!x.on){allerPage(x.i);return}x.it.classList.remove('ed-drag');x.ln.remove();
  let to=x.to;if(to==null||to==x.i||to==x.i+1)return;finEdition();avant();const P=doc.data.pages,[p]=P.splice(x.i,1);if(to>x.i)to--;P.splice(to,0,p);pi=to;apres([]);cdf()};
 addEventListener('pointerup',fin);addEventListener('pointercancel',fin)}

/* ================= souris / doigt sur la page ================= */
let op=null,der={t:0,id:null};
function scene(){const S=$('.ed-scene',E);
 S.addEventListener('pointerdown',e=>{if(e.button>0||!doc)return;fermerPop();const p=pt(e),h=e.target.closest('[data-h]');
  if(h){const o=un();if(!o||o.verrou)return;e.preventDefault();const s=JSON.parse(JSON.stringify(o));
   if(/^t[cr]:/.test(h.dataset.h)){const k=h.dataset.h[1],F=D.tabFr(o);op={t:'tg',o,k,i:+h.dataset.h.slice(3),f:k=='c'?F.c:F.r,p0:p,id:e.pointerId};return}
   op=h.dataset.h=='rot'?{t:'rot',o,s,id:e.pointerId}:h.dataset.h=='adj'?{t:'adj',o,s,id:e.pointerId}:{t:'red',o,s,hx:HD[h.dataset.h][0],hy:HD[h.dataset.h][1],p0:p,id:e.pointerId};return}
  const el=e.target.closest('.ed-objs .ed-o'),id=el&&el.dataset.id;
  if(id&&id==edId)return;/* sélection de texte dans la zone en cours d'écriture */
  if(!id){if(edId)finEdition();choisir([]);return}
  e.preventDefault();const dbl=der.id==id&&Date.now()-der.t<420;der={t:Date.now(),id};
  if(dbl){const o=obj(id);if(o.type=='texte')return commencerEdition(o);if(o.type=='titre')return editerTitre(o);if(o.type=='forme'&&!D.sansTexte(o.forme))return editerForme(o);if(o.type=='tableau')return editerTableau(o,e.target);if(o.type=='image'&&!o.verrou){rogne=!rogne;majSel();majFmt();return}}
  if(e.shiftKey||e.ctrlKey){choisir(sel.includes(id)?sel.filter(x=>x!=id):[...sel,id]);return}
  const re=sel.length==1&&sel[0]==id;if(!sel.includes(id))choisir([id]);
  const L=sel.map(obj).filter(o=>o&&!o.verrou);if(L.length)op={t:'dep',L,s:L.map(o=>[o.x,o.y]),p0:p,id:e.pointerId,on:false,re,cible:e.target}});
 addEventListener('pointermove',e=>{if(!op||e.pointerId!=op.id)return;const p=pt(e);
  if(op.t=='dep'){const dx=p.x-op.p0.x,dy=p.y-op.p0.y;if(!op.on){if(Math.hypot(dx,dy)*k<4)return;op.on=true;avant()}
   op.L.forEach((o,i)=>{o.x=Math.round(op.s[i][0]+dx);o.y=Math.round(op.s[i][1]+dy);geo(o)});majSel();return}
  if(!op.on){op.on=true;avant()}
  if(op.t=='rot'){const o=op.o,cx=o.x+o.l/2,cy=o.y+o.h/2;let a=Math.atan2(p.y-cy,p.x-cx)*180/Math.PI+90;a=((a%360)+540)%360-180;
   if(e.shiftKey)a=Math.round(a/15)*15;else{a=Math.round(a);for(const m of[-180,-90,0,90,180])if(Math.abs(a-m)<4)a=m}o.rot=a==-180?180:a;geo(o);majSel();return}
  if(op.t=='red'){redim(op,p,e.shiftKey);geo(op.o);majSel()}
  if(op.t=='tg'){const o=op.o,a=(o.rot||0)*Math.PI/180,dx=p.x-op.p0.x,dy=p.y-op.p0.y,d=op.k=='c'?(dx*Math.cos(a)+dy*Math.sin(a))/o.l:(-dx*Math.sin(a)+dy*Math.cos(a))/o.h;
   const f=op.f.slice(),i=op.i,m=.03,t=f[i]+f[i+1],v=Math.min(t-m,Math.max(m,f[i]+d));f[i]=v;f[i+1]=t-v;o[op.k=='c'?'largeurs':'hauteurs']=f.map(x=>Math.round(x*1e5)/1e5);
   const el=ELS.get(o.id);if(el)el.innerHTML=D.tabHtml(o);majSel()}
  if(op.t=='adj'){const o=op.o,g=D.formeGeo(o);if(!g.adj)return;const a=(o.rot||0)*Math.PI/180,dx=p.x-(o.x+o.l/2),dy=p.y-(o.y+o.h/2);
   o.adj={...(o.adj||{}),...g.adj.set(dx*Math.cos(a)+dy*Math.sin(a)+o.l/2,-dx*Math.sin(a)+dy*Math.cos(a)+o.h/2)};const el=ELS.get(o.id),sv=el&&el.querySelector('svg');if(sv)sv.outerHTML=D.formeSvg(o);majSel()}});
 const fin=e=>{if(!op||e.pointerId!=op.id)return;const x=op;op=null;if(!x.on){/* 2e clic sur l'objet sélectionné : écrire dedans */if(x.re&&x.t=='dep'&&x.L.length==1){const o=x.L[0];if(o.type=='titre')editerTitre(o);else if(o.type=='forme'&&!D.sansTexte(o.forme))editerForme(o);else if(o.type=='texte')commencerEdition(o);else if(o.type=='tableau')editerTableau(o,x.cible)}return}const L=x.L||[x.o];apres();L.forEach(o=>{if(o.type=='forme'||x.t=='red')refaire(o)});majFmt()};
 addEventListener('pointerup',fin);addEventListener('pointercancel',fin)}
function redim(op,p,shift){const o=op.o,s=op.s,hx=op.hx,hy=op.hy,a=(s.rot||0)*Math.PI/180,ca=Math.cos(a),sa=Math.sin(a);
 const dx=p.x-op.p0.x,dy=p.y-op.p0.y,lx=dx*ca+dy*sa,ly=-dx*sa+dy*ca;
 let nl=hx?s.l+hx*lx:s.l,nh=hy?s.h+hy*ly:s.h;const crop=rogne&&o.type=='image';
 const garde=!crop&&hx&&hy&&((o.type=='image'||o.type=='video')!=!!shift);
 if(garde){const f=Math.max(nl/s.l,nh/s.h);nl=s.l*f;nh=s.h*f}
 if(shift&&o.type=='forme'&&!/^(ligne|fleche|line)$/.test(o.forme)){const m=hx&&hy?Math.max(nl,nh):hx?nl:nh;nl=nh=m}
 nl=Math.max(20,nl);nh=Math.max(20,nh);if(garde){const f=Math.max(nl/s.l,nh/s.h);nl=s.l*f;nh=s.h*f}
 if(crop){const r=s.rognage||[0,0,1,1],Fw=s.l/r[2],Fh=s.h/r[3];
  if(hx<0)nl=Math.min(nl,s.l+r[0]*Fw);if(hx>0)nl=Math.min(nl,Fw-r[0]*Fw);if(hy<0)nh=Math.min(nh,s.h+r[1]*Fh);if(hy>0)nh=Math.min(nh,Fh-r[1]*Fh);
  const gx=hx<0?s.l-nl:0,gy=hy<0?s.h-nh:0;o.rognage=[(r[0]*Fw+gx)/Fw,(r[1]*Fh+gy)/Fh,nl/Fw,nh/Fh].map(v=>Math.round(v*1e4)/1e4)}
 const dcx=hx*(nl-s.l)/2,dcy=hy*(nh-s.h)/2,cx=s.x+s.l/2+dcx*ca-dcy*sa,cy=s.y+s.h/2+dcx*sa+dcy*ca;
 o.l=Math.round(nl);o.h=Math.round(nh);o.x=Math.round(cx-nl/2);o.y=Math.round(cy-nh/2)}

/* ================= texte ================= */
function commencerEdition(o,tout){if(o.verrou){toast('<span class=ic-lock></span> Objet verrouillé');return}if(edId)finEdition();const e=ELS.get(o.id);if(!e)return;
 rogne=false;edId=o.id;edSnap=instant();edNew=false;sel=[o.id];e.contentEditable='true';e.classList.add('ed-ed');D.ajusterTexte(e,o);e.focus();
 const r=document.createRange();r.selectNodeContents(e);if(!tout)r.collapse(false);const s=getSelection();s.removeAllRanges();s.addRange(r);
 e.oninput=()=>{syncTexte(o,e);dirty=true;etat('mod');clearTimeout(saveT);saveT=setTimeout(sauver,2000)};majSel();majFmt();majBoutons()}
/* titre : écrire directement dans la barre (2e clic ou double-clic) ; la matière reste fixe */
let edT=false;
function editerTitre(o){if(o.verrou){toast('<span class=ic-lock></span> Objet verrouillé');return}if(edId)finEdition();const e=ELS.get(o.id);if(!e)return;
 const m=D.MATIERES[o.matiere];rogne=false;edId=o.id;edT=true;edSnap=instant();sel=[o.id];
 e.innerHTML=(m?`<u>${esc(o.libelle||m[0])}</u>\u202f:\u00a0`:'')+`<span class="ed-tte" contenteditable="true" spellcheck="false" data-ph="Écris le titre">${esc(o.texte||'')}</span>`;
 e.classList.add('ed-ed');const sp=$('.ed-tte',e);sp.focus();const r=document.createRange();r.selectNodeContents(sp);r.collapse(false);const g=getSelection();g.removeAllRanges();g.addRange(r);
 sp.oninput=()=>{o.texte=sp.textContent.replace(/\s+/g,' ').slice(0,120);const i=$('[data-f=ttx]',E);if(i)i.value=o.texte;dirty=true;etat('mod');clearTimeout(saveT);saveT=setTimeout(sauver,2000)};
 sp.onpaste=ev=>{ev.preventDefault();document.execCommand('insertText',false,(ev.clipboardData.getData('text/plain')||'').replace(/\s+/g,' '))};
 majSel();majFmt();majBoutons()}
/* forme : écrire au centre (Ctrl+B, I, U possibles) ; texte vide = forme sans texte */
let edF=false;
function editerForme(o){if(o.verrou){toast('<span class=ic-lock></span> Objet verrouillé');return}if(edId)finEdition();const e=ELS.get(o.id);if(!e)return;
 rogne=false;edId=o.id;edF=true;edSnap=instant();sel=[o.id];const a=$('.ed-ftx',e);if(a)a.remove();e.insertAdjacentHTML('beforeend',D.formeTexte(o,true));e.classList.add('ed-ed');
 const sp=$('.ed-ftt',e);sp.focus();const r=document.createRange();r.selectNodeContents(sp);r.collapse(false);const g=getSelection();g.removeAllRanges();g.addRange(r);
 sp.oninput=()=>{dirty=true;etat('mod')};majSel();majFmt();majBoutons()}
/* ---- 13-12 (point 9) : tableau — écrire dans les cases (Tab / Entrée pour avancer) ---- */
let edTb=false,tabCel=null,tabSel=[],tabAnc=null,tabGl=false;
/* plusieurs cases : glisser, Maj+clic (rectangle depuis la case de départ), Ctrl+clic (ajouter/retirer) */
const tabK=td=>[+td.dataset.r,+td.dataset.c],tabEq=(a,b)=>a[0]==b[0]&&a[1]==b[1];
function tabRect(e,a,b){const A=e.querySelector(`td[data-r="${a[0]}"][data-c="${a[1]}"]`),B=e.querySelector(`td[data-r="${b[0]}"][data-c="${b[1]}"]`);if(!A||!B)return[b];
 const r1=A.getBoundingClientRect(),r2=B.getBoundingClientRect(),x1=Math.min(r1.left,r2.left)+1,x2=Math.max(r1.right,r2.right)-1,y1=Math.min(r1.top,r2.top)+1,y2=Math.max(r1.bottom,r2.bottom)-1;
 return[...e.querySelectorAll('td[data-r]')].filter(t=>{const r=t.getBoundingClientRect();return r.left<x2&&r.right>x1&&r.top<y2&&r.bottom>y1}).map(tabK)}
function tabMarque(e){e.querySelectorAll('td[data-r]').forEach(t=>t.classList.toggle('ed-tsel',tabSel.length>1&&tabSel.some(k=>tabEq(k,tabK(t)))))}
addEventListener('pointerup',()=>{tabGl=false});
function tabSync(o){const e=ELS.get(o.id);if(!e)return;e.querySelectorAll('td[data-r]').forEach(td=>{const c=((o.lignes||[])[+td.dataset.r]||[])[+td.dataset.c];if(c){const v=td.textContent.replace(/\s+/g,' ').trim().slice(0,60);if(v)c.t=v;else delete c.t}})}
function tabRendre(o,foc){const e=ELS.get(o.id);if(!e)return;e.innerHTML=D.tabHtml(o,edTb&&edId==o.id);
 if(edTb&&edId==o.id){e.querySelectorAll('td').forEach(td=>{td.onfocus=()=>{tabCel=tabK(td);if(!tabSel.some(k=>tabEq(k,tabCel))&&!tabGl){tabSel=[tabCel];tabMarque(e)}majFmt()};
   td.onpointerdown=ev=>{const k=tabK(td);if(ev.shiftKey&&tabAnc){ev.preventDefault();tabSel=tabRect(e,tabAnc,k)}else if(ev.ctrlKey||ev.metaKey){ev.preventDefault();tabSel=tabSel.some(x=>tabEq(x,k))?tabSel.filter(x=>!tabEq(x,k)):[...tabSel,k];if(!tabSel.length)tabSel=[k]}else{tabAnc=k;tabSel=[k];tabGl=true}tabMarque(e);majFmt()};
   td.onpointerenter=()=>{if(!tabGl||!tabAnc)return;tabSel=tabRect(e,tabAnc,tabK(td));if(tabSel.length>1)getSelection().removeAllRanges();tabMarque(e);majFmt()};td.oninput=()=>{dirty=true;etat('mod')};
   td.onpaste=ev=>{ev.preventDefault();document.execCommand('insertText',false,(ev.clipboardData.getData('text/plain')||'').replace(/\s+/g,' '))}});
  tabSel=tabSel.filter(k=>e.querySelector(`td[data-r="${k[0]}"][data-c="${k[1]}"]`));tabMarque(e);
  const td=foc&&e.querySelector(`td[data-r="${foc[0]}"][data-c="${foc[1]}"]`);if(td){td.focus();const r=document.createRange();r.selectNodeContents(td);r.collapse(false);const g=getSelection();g.removeAllRanges();g.addRange(r)}}}
function editerTableau(o,cible){if(o.verrou){toast('<span class=ic-lock></span> Objet verrouillé');return}if(edId)finEdition();const e=ELS.get(o.id);if(!e)return;
 rogne=false;edId=o.id;edTb=true;edSnap=instant();sel=[o.id];e.classList.add('ed-ed');
 const td0=cible&&cible.closest&&cible.closest('td[data-r]');let f=td0?[+td0.dataset.r,+td0.dataset.c]:null;
 if(!f){const ne=+o.entete||0;(o.lignes||[]).some((r,i)=>i>=ne&&r.some((c,j)=>!c.t&&(f=[i,j])));f=f||[0,0]}
 tabSel=[f];tabAnc=f;tabRendre(o,f);tabCel=f;majSel();majFmt();majBoutons()}
function tabNav(td,d){const e=td.closest('.ed-o'),L=[...e.querySelectorAll('td[data-r]')],i=L.indexOf(td);let n=null;
 if(d=='suiv')n=L[i+1];else if(d=='prec')n=L[i-1];else{const r=+td.dataset.r+1,x=td.getBoundingClientRect().left;n=L.filter(t=>+t.dataset.r==r).sort((a,b)=>Math.abs(a.getBoundingClientRect().left-x)-Math.abs(b.getBoundingClientRect().left-x))[0]}
 if(!n)return;n.focus();const r=document.createRange();r.selectNodeContents(n);const g=getSelection();g.removeAllRanges();g.addRange(r)}
/* modification de structure (lignes, colonnes, fond de case…) avec annulation, en gardant l'écriture en cours */
function tabMaj(o,fn){if(edTb&&edId==o.id)tabSync(o);const s0=edTb&&edId==o.id?edSnap:instant();fn(o);const foc=tabCel;
 if(edTb&&edId==o.id){edSnap=instant();avant(s0);apres();tabRendre(o,foc&&o.lignes[foc[0]]&&o.lignes[foc[0]][foc[1]]?foc:null)}else{avant(s0);apres();refaire(o).then(majSel)}majFmt()}
/* ajout = taille moyenne ; l'objet grandit ou rétrécit d'autant, les autres lignes/colonnes gardent leur taille */
function tabPx(o,k,ajout){const c=k=='c',F=D.tabFr(o),px=(c?F.c:F.r).map(x=>x*(c?o.l:o.h));if(ajout)px.push(px.reduce((a,b)=>a+b,0)/px.length);else px.pop();
 const T=px.reduce((a,b)=>a+b,0);if(c)o.l=Math.round(T);else o.h=Math.round(T);const eg=px.every(x=>Math.abs(x-px[0])<.5);
 if(eg)delete o[c?'largeurs':'hauteurs'];else o[c?'largeurs':'hauteurs']=px.map(x=>Math.round(x/T*1e5)/1e5)}
/* 13-12 : la structure se modifie sur une matrice pleine (Mc[ligne][colonne] = objet case, partagé par les positions d'une case fusionnée), puis se reconstruit (cs / rs) */
function tabVersMat(o){const{M,R,N}=D.tabMatrice(o);return M.map(row=>row.map(p=>p?o.lignes[p.r][p.j]:{t:''}))}
function tabDeMat(o,Mc){const B=new Map();Mc.forEach((row,y)=>row.forEach((c,x)=>{const b=B.get(c);if(!b)B.set(c,[y,x,y,x]);else{b[2]=Math.max(b[2],y);b[3]=Math.max(b[3],x)}}));
 const L=Mc.map(()=>[]);[...B.entries()].sort((a,b)=>a[1][0]-b[1][0]||a[1][1]-b[1][1]).forEach(([c,[y1,x1,y2,x2]])=>{const cs=x2-x1+1,rs=y2-y1+1;if(cs>1)c.cs=cs;else delete c.cs;if(rs>1)c.rs=rs;else delete c.rs;L[y1].push(c)});o.lignes=L}
function tabLigne(o,k){const Mc=tabVersMat(o),N=Mc[0].length;if(k>0){tabPx(o,'r',true);Mc.push(Array.from({length:N},()=>({t:''})))}
 else if(Mc.length>Math.max(1,(+o.entete||0)+1)){tabPx(o,'r',false);Mc.pop()}else return;tabDeMat(o,Mc);geo(o);majSel()}
function tabCol(o,k){const Mc=tabVersMat(o),N=Mc[0].length;if(k>0){tabPx(o,'c',true);Mc.forEach(r=>r.push({t:''}))}
 else if(N>1){tabPx(o,'c',false);Mc.forEach(r=>r.pop());if(o.seps)o.seps=o.seps.filter(x=>x<N-2)}else return;tabDeMat(o,Mc);geo(o);majSel()}
/* fusionner : rectangle englobant les cases choisies (agrandi aux cases déjà fusionnées qui le dépassent) ; textes réunis */
function tabFusion(o){const{M}=D.tabMatrice(o),K=new Set(tabSel.map(k=>k[0]+','+k[1]));let y1=1e9,x1=1e9,y2=-1,x2=-1;
 M.forEach((row,y)=>row.forEach((p,x)=>{if(p&&K.has(p.r+','+p.j)){y1=Math.min(y1,y);x1=Math.min(x1,x);y2=Math.max(y2,y);x2=Math.max(x2,x)}}));if(y2<0)return false;
 for(let ch=true;ch;){ch=false;for(let y=y1;y<=y2;y++)for(let x=x1;x<=x2;x++){const p=M[y][x];if(!p)continue;M.forEach((row,yy)=>row.forEach((q,xx)=>{if(q&&q.r==p.r&&q.j==p.j){if(yy<y1){y1=yy;ch=true}if(yy>y2){y2=yy;ch=true}if(xx<x1){x1=xx;ch=true}if(xx>x2){x2=xx;ch=true}}}))}}
 if(y1==y2&&x1==x2)return false;
 tabMaj(o,x=>{const Mc=tabVersMat(x),c0=Mc[y1][x1],vu=new Set(),T=[];for(let y=y1;y<=y2;y++)for(let xx=x1;xx<=x2;xx++){const c=Mc[y][xx];if(!vu.has(c)){vu.add(c);if(c.t)T.push(c.t)}Mc[y][xx]=c0}
  if(T.length)c0.t=T.join(' ').slice(0,60);else delete c0.t;tabDeMat(x,Mc);const L=x.lignes[y1];tabSel=[[y1,L.indexOf(c0)]];tabCel=tabSel[0]});return true}
/* scinder : chaque case fusionnée choisie redevient des cases simples (le texte reste dans la 1re) */
function tabScinde(o){const K=tabSel.map(k=>(o.lignes[k[0]]||[])[k[1]]).filter(c=>c&&((+c.cs||1)>1||(+c.rs||1)>1));if(!K.length)return false;
 tabMaj(o,x=>{const Mc=tabVersMat(x),vu=new Set();Mc.forEach((row,y)=>row.forEach((c,xx)=>{if(!K.includes(c))return;if(!vu.has(c)){vu.add(c);return}row[xx]={t:'',...(c.fond?{fond:c.fond}:{})}}));tabDeMat(x,Mc);
  const L=x.lignes;tabSel=K.map(c=>{const r=L.findIndex(l=>l.includes(c));return[r,L[r].indexOf(c)]});tabCel=tabSel[0]});return true}
function tabPoignees(o){const F=D.tabFr(o);let x=0,y=0,h='';
 F.c.slice(0,-1).forEach((f,i)=>{x+=f*o.l;h+=`<span class="ed-tbg ed-tbc" data-h="tc:${i}" title="Glisse pour régler la largeur des colonnes" style="left:${x}px"></span>`});
 F.r.slice(0,-1).forEach((f,i)=>{y+=f*o.h;h+=`<span class="ed-tbg ed-tbr" data-h="tr:${i}" title="Glisse pour régler la hauteur des lignes" style="top:${y}px"></span>`});return h}
function tabCol(o,k){const N=D.tabCols(o);if(k>0){tabPx(o,'c',true);o.lignes.forEach(r=>r.push({t:''}))}
 else if(N>1){tabPx(o,'c',false);o.lignes.forEach(r=>{const c=r[r.length-1];if((+c.cs||1)>1){c.cs--;if(c.cs==1)delete c.cs}else r.pop()});if(o.seps)o.seps=o.seps.filter(x=>x<N-2)}geo(o);majSel()}
/* 13-12 : bordures des cases choisies, comme Word / Slides — crayon (style, couleur, épaisseur) + où l'appliquer */
let tbPen={s:'plein',c:'',e:0};
const BMODES=[['toutes','Toutes'],['ext','Extérieures'],['int','Intérieures'],['aucune','Aucune'],['ih','Int. horizontales'],['iv','Int. verticales'],['h','En haut'],['b','En bas'],['g','À gauche'],['d','À droite'],['defaut','Comme le tableau']];
function vigBord(m){const L=(x1,y1,x2,y2,on)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${on?'#1d2433':'#aab2bf'}" stroke-width="${on?2.6:1.2}"${on?' stroke-linecap="square"':' stroke-dasharray="2 1.6"'}/>`,
 D2=m=='defaut',E={h:m=='toutes'||m=='ext'||m=='h',b:m=='toutes'||m=='ext'||m=='b',g:m=='toutes'||m=='ext'||m=='g',d:m=='toutes'||m=='ext'||m=='d',ih:/^(toutes|int|ih)$/.test(m),iv:/^(toutes|int|iv)$/.test(m)};
 if(D2)E.h=E.b=E.g=E.d=E.ih=E.iv=true;const s0=`<svg viewBox="0 0 20 20" width="24" height="24">${L(2,2,18,2,E.h)}${L(2,18,18,18,E.b)}${L(2,2,2,18,E.g)}${L(18,2,18,18,E.d)}${L(2,10,18,10,E.ih)}${L(10,2,10,18,E.iv)}</svg>`;return D2?s0.replace(/#1d2433/g,'#2f6fd0').replace(/stroke-width="2.6"/g,'stroke-width="1.6"'):s0}
function vigStyle(st){return`<svg viewBox="0 0 40 12" width="40" height="12">${st=='double'?'<line x1="2" y1="4" x2="38" y2="4" stroke="#1d2433" stroke-width="1.6"/><line x1="2" y1="8.5" x2="38" y2="8.5" stroke="#1d2433" stroke-width="1.6"/>':`<line x1="2" y1="6" x2="38" y2="6" stroke="#1d2433" stroke-width="3"${st=='tirets'?' stroke-dasharray="7 4"':st=='points'?' stroke-dasharray="0.1 5" stroke-linecap="round"':''}/>`}</svg>`}
function tabBord(o,m){const K=tabSel.slice();if(!K.length)return;
 tabMaj(o,x=>{const L=x.lignes,G=D.tabGrille(x),sel=new Set(K.map(k=>k[0]+','+k[1]));
  const{M}=D.tabMatrice(x),at=(r,gc)=>{const p=M[r]&&M[r][gc];return p?[p.r,p.j]:null};
  const voisins=(r,j,c)=>{const[a,n,rs]=G[r][j],u=new Map();const add=k=>{if(k)u.set(k[0]+','+k[1],k)};
   if(c=='h'||c=='b')for(let gc=a;gc<a+n;gc++)add(at(c=='h'?r-1:r+rs,gc));else for(let y=r;y<r+rs;y++)add(at(y,c=='g'?a-1:a+n));return[...u.values()]};
  const OPP={h:'b',b:'h',g:'d',d:'g'},v=m=='aucune'?{s:'aucun'}:m=='defaut'?null:{s:tbPen.s,...(tbPen.c?{c:tbPen.c}:{}),...(tbPen.e?{e:tbPen.e}:{})};
  const pose=(k,c,val)=>{const cel=L[k[0]][k[1]];cel.bord=cel.bord||{};if(val)cel.bord[c]={...val};else delete cel.bord[c];if(!Object.keys(cel.bord).length)delete cel.bord};
  K.forEach(([r,j])=>{if(!L[r]||!L[r][j])return;['h','b','g','d'].forEach(c=>{const V=voisins(r,j,c),inn=V.length&&V.some(k=>sel.has(k[0]+','+k[1]));
   const ok=m=='toutes'||m=='aucune'||m=='defaut'||(m=='ext'&&!inn)||(m=='int'&&inn)||(m=='ih'&&inn&&(c=='h'||c=='b'))||(m=='iv'&&inn&&(c=='g'||c=='d'))||(m==c&&!inn);
   if(!ok)return;pose([r,j],c,v);V.forEach(k=>pose(k,OPP[c],v))})})})}
function tabFond(o,v,gras){const K=tabSel.slice(),g=gras&&!K.every(k=>(o.lignes[k[0]]||[])[k[1]]&&o.lignes[k[0]][k[1]].gras);
 tabMaj(o,x=>K.forEach(k=>{const c=(x.lignes[k[0]]||[])[k[1]];if(!c)return;if(gras){if(g)c.gras=true;else delete c.gras}else if(v)c.fond=v;else delete c.fond}))}
function popTableau(btn){const p=pop(btn,'ed-poptb');
 p.innerHTML=`<div class="ed-pt">Tableau</div><div class="ed-tbl">${Object.entries(D.TABMOD).map(([k,[n]])=>`<button data-tb="${k}"><span class=ic-table></span><span>${n}</span></button>`).join('')}</div>
  <small class="ed-note">Double-touche le tableau pour écrire dans les cases (Tab ou Entrée : case suivante).</small>`;
 p.onclick=e=>{const b=e.target.closest('[data-tb]');if(!b)return;fermerPop();const m=D.tabModele(b.dataset.tb),o=un();
  if(o&&o.type=='tableau'){tabMaj(o,x=>{const cx=x.x+x.l/2,cy=x.y+x.h/2;delete x.seps;delete x.largeurs;delete x.hauteurs;Object.assign(x,m);x.x=Math.round(cx-x.l/2);x.y=Math.round(cy-x.h/2)});geo(o);majSel();return}
  poser({type:'tableau',...m,police:D.polDef(),trait:'#1d2433',epaisseur:3})}}
function syncTexte(o,e){o.html=D.nettoyer(e.innerHTML);D.ajusterTexte(e,o);if(o.ajuster)return;const hh=Math.ceil(e.scrollHeight);if(hh>o.h){o.h=hh;e.style.height=hh+'px';majSel()}}
function finEdition(){if(!edId||!doc)return;
 if(edTb){edTb=false;const id=edId,o=obj(id);if(o)tabSync(o);edId=null;tabCel=null;tabSel=[];tabAnc=null;getSelection().removeAllRanges();const e=ELS.get(id);if(e)e.classList.remove('ed-ed');
  if(o){if(instant()!=edSnap){avant(edSnap);apres()}refaire(o)}edSnap=null;majSel();majFmt();majBoutons();return}
 if(edF){edF=false;const id=edId,o=obj(id),e=ELS.get(id),sp=e&&e.querySelector('.ed-ftt');edId=null;getSelection().removeAllRanges();if(e)e.classList.remove('ed-ed');
  if(o&&sp){const h=D.nettoyer(sp.innerHTML);if(sp.textContent.trim())o.html=h;else delete o.html}if(o){if(instant()!=edSnap){avant(edSnap);apres()}refaire(o)}edSnap=null;majSel();majFmt();majBoutons();return}
 if(edT){edT=false;const id=edId,o=obj(id),e=ELS.get(id),s2=e&&e.querySelector('.ed-tte');edId=null;getSelection().removeAllRanges();if(e)e.classList.remove('ed-ed');
  if(o){if(s2)o.texte=s2.textContent.replace(/\s+/g,' ').trim().slice(0,120);if(instant()!=edSnap){avant(edSnap);apres()}refaire(o)}edSnap=null;majSel();majFmt();majBoutons();return}const o=obj(edId),e=ELS.get(edId);const id=edId;edId=null;if(e){e.contentEditable='false';e.classList.remove('ed-ed');e.oninput=null}
 getSelection().removeAllRanges();if(!o){majSel();return}if(e)syncTexte(o,e);
 const vide=!(e?e.textContent:o.html||'').trim()&&!/<li/i.test(o.html||'');
 if(vide){page().objets=page().objets.filter(x=>x.id!=id);e&&e.remove();ELS.delete(id);sel=sel.filter(x=>x!=id)}
 if(vide&&edNew){HIST.pop();apres()}else if(instant()!=edSnap){avant(edSnap);apres()}edSnap=null;edNew=false;majSel();majFmt();majBoutons()}
function nouveauTexte(html,p){finEdition();const o={id:uid('o'),type:'texte',html:html||'',x:0,y:0,l:900,h:90,rot:0,z:zMax()+1,verrou:false,taille:48,couleur:'#1d2433',align:'left',police:D.polDef()};
 p=p||{x:W/2,y:H/2};o.x=Math.round(cl(p.x-o.l/2,0,W-o.l));o.y=Math.round(cl(p.y-o.h/2,0,H-o.h));avant();page().objets.push(o);apres();
 return D.objetEl(o,doc,false).then(e=>{$('.ed-objs',E).appendChild(e);ELS.set(o.id,e);sel=[o.id];if(!html){commencerEdition(o);edNew=true}else{const hh=e.scrollHeight;if(hh>o.h){o.h=hh;geo(o)}choisir([o.id])}})}
function nouveauTitre(){finEdition();const t=page().objets.find(o=>o.type=='titre');if(t){choisir([t.id]);toast('Cette page a déjà un titre');return}
 const prec=doc.data.pages.slice(0,pi).reverse().flatMap(p=>p.objets).find(o=>o.type=='titre');
 const o=D.titreModele(prec?prec.matiere:'','',false,zMax()+1);if(prec&&prec.libelle)o.libelle=prec.libelle;if(prec&&prec.police)o.police=prec.police;avant();page().objets.push(o);apres();
 refaire(o).then(()=>{choisir([o.id]);const i=$('[data-f=ttx]',E);i&&i.focus()})}
/* commande de mise en forme : dans la sélection si on écrit, sinon sur toute la zone */
let rng=null;
function cmd(o,c,v){const e=ELS.get(o.id);if(!e)return;
 if(edId==o.id&&rng&&!rng.collapsed){e.focus();const s=getSelection();s.removeAllRanges();s.addRange(rng);document.execCommand('styleWithCSS',false,c=='foreColor');document.execCommand(c,false,v);syncTexte(o,e);dirty=true;etat('mod');clearTimeout(saveT);saveT=setTimeout(sauver,2000);return}
 if(edId==o.id){e.focus();const r=document.createRange();r.selectNodeContents(e);const s=getSelection();s.removeAllRanges();s.addRange(r);document.execCommand('styleWithCSS',false,c=='foreColor');document.execCommand(c,false,v);r.selectNodeContents(e);r.collapse(false);s.removeAllRanges();s.addRange(r);syncTexte(o,e);dirty=true;etat('mod');clearTimeout(saveT);saveT=setTimeout(sauver,2000);return}
 const s0=instant();e.contentEditable='true';e.focus();const r=document.createRange();r.selectNodeContents(e);const s=getSelection();s.removeAllRanges();s.addRange(r);
 document.execCommand('styleWithCSS',false,c=='foreColor');document.execCommand(c,false,v);o.html=D.nettoyer(e.innerHTML);e.contentEditable='false';s.removeAllRanges();
 if(instant()!=s0){avant(s0);apres();refaire(o)}}
function prop(o,k2,v){if(o[k2]===v)return;if((edT||edF)&&edId==o.id&&k2!='texte')finEdition();const s0=instant();if(v===''||v==null)delete o[k2];else o[k2]=v;avant(s0);apres();
 if(edId==o.id){const e=ELS.get(o.id);if(k2=='police')e.style.fontFamily=v||'';if(k2=='taille')e.style.fontSize=v+'px';if(k2=='couleur')e.style.color=v;if(k2=='align')e.style.textAlign=v;if(k2=='fondCouleur')e.style.background=v||'';if(/^(interligne|espace|marge|retrait|valign|ajuster)$/.test(k2))D.styleTexte(e,o);syncTexte(o,e)}else refaire(o).then(majSel);majFmt()}

/* ---- barre de mise en forme ---- */
const sw=(f,c,on)=>`<button data-f="${f}" data-v="${c}" class="ed-sw${on?' ed-act':''}" title="${c||'Aucun'}" style="--c:${c||'transparent'}">${c?'':'<span class=ic-x></span>'}</button>`;
function majFmt(){if(!E)return;const F=$('.ed-fmt',E),k=[...F.querySelectorAll('.ed-kpop.open[data-k]')].map(x=>x.dataset.k);majFmt0();k.forEach(n=>{const x=F.querySelector(`.ed-kpop[data-k="${n}"]`);x&&x.classList.add('open')})}
function majFmt0(){const F=$('.ed-fmt',E),o=un();
 const cbt=`<label class="ed-cb" title="Afficher la barre de titre (matière) sur cette page"><input type="checkbox" data-f="pgtitre"${doc&&page().objets.some(x=>x.type=='titre')?' checked':''}> Barre de titre</label><span class="ed-sep"></span>`;
 if(!o){F.innerHTML=cbt+`<span class="ed-aide">Page ${pi+1} / ${doc?doc.data.pages.length:1} — touche un objet pour le sélectionner, double-touche un texte pour l'écrire, glisse une image ici pour l'insérer.</span>`;return}
 const fb=(f,ic,t,on)=>`<button data-f="${f}"${on?' class="ed-act"':''} title="${t}"><span class=ic-${ic}></span></button>`,sep='<span class="ed-sep"></span>';
 if(o.type=='texte'){const t=+o.taille||48;
  const PP=[...POLICES,...PERSO.map(n=>['"'+n+'"',n])];if(o.police&&!PP.some(x=>x[0]==o.police))PP.push([o.police,o.police.replace(/"/g,'')+' (absente)']);
  F.innerHTML=`<select data-f="police" title="Police">${PP.map(([v,n],i)=>(i==POLICES.length?'<optgroup label="Mes polices">':'')+`<option value="${esc(v)}"${(o.police||'')==v?' selected':''} style="font-family:${esc(v||'Hyperlegible')}">${esc(n)}</option>`).join('')}${PERSO.length?'</optgroup>':''}<option value="__perso">${PERSO.length?'Changer le dossier des polices…':'Police personnalisée…'}</option></select>
   <span class="ed-grp">${fb('t-','minus','Plus petit')}<select data-f="taille" title="Taille">${[...new Set([...TAILLES,t])].sort((a,b)=>a-b).map(v=>`<option${v==t?' selected':''}>${v}</option>`).join('')}</select>${fb('t+','plus','Plus grand')}</span>${sep}
   ${fb('bold','bold','Gras')}${fb('italic','italic','Italique')}${fb('underline','underline','Souligné')}${fb('superscript','superscript','Exposant')}${fb('subscript','subscript','Indice')}${sep}
   ${['left','center','right'].map(a=>fb('al:'+a,'align-'+a,{left:'À gauche',center:'Centré',right:'À droite'}[a],(o.align||'left')==a)).join('')}${fb('insertUnorderedList','list','Liste à puces')}${fb('insertOrderedList','list-ordered','Liste numérotée')}${parTexte(o,fb)}${sep}
   <span class="ed-lbl">Couleur</span>${COUL.map(c=>sw('col',c,(o.couleur||'#1d2433')==c)).join('')}<label class="ed-sw ed-plusc" title="Autre couleur"><span class=ic-palette></span><input type="color" data-f="colx" value="${o.couleur||'#1d2433'}"></label>${sep}
   <span class="ed-lbl">Fond</span>${FONDT.map(c=>sw('fdt',c,(o.fondCouleur||'')==c)).join('')}`}
 else if(o.type=='titre'){F.innerHTML=cbt+`<span class="ed-lbl">Matière</span><select data-f="mat"><option value="">(aucune)</option>${Object.entries(D.MATIERES).map(([k2,[n]])=>`<option value="${k2}"${o.matiere==k2?' selected':''}>${n}</option>`).join('')}</select>
   <span class="ed-lbl">Titre</span><input data-f="ttx" class="ed-ttx" value="${esc(o.texte||'')}" placeholder="Texte du titre" maxlength="120">${sep}${fmtTitre(o,fb,sep)}`}
 else if(o.type=='tableau'){const pop=(cur,inner,tit,lab)=>`<span class="ed-kpop"><button class="ed-cpb" title="${tit}"><i style="--c:${cur||'transparent'}"${cur?'':' class="ed-none"'}></i>${lab||''}<span class=ic-chevron-down></span></button><span class="ed-cpc">${inner}</span></span>`,
   t=+o.taille||36,tc=o.trait||'#1d2433',ed=edTb&&edId==o.id,CS=ed?tabSel.map(k=>(o.lignes[k[0]]||[])[k[1]]).filter(Boolean):[],c=CS[0],N=D.tabCols(o),cf=c&&CS.every(x=>(x.fond||'')==(c.fond||''))?c.fond||'':null,cg=CS.length&&CS.every(x=>x.gras);
  F.innerHTML=`<span class="ed-card"><button data-f="tbmod" class="ed-txt" title="Changer de modèle (le contenu est remplacé)"><span class=ic-table></span> ${esc((D.TABMOD[o.modele]||['Tableau'])[0])}<span class=ic-chevron-down></span></button>
    ${edTb&&edId==o.id?'':`<button data-f="tbecr" class="ed-txt" title="Écrire dans les cases (ou double-touche le tableau)"><span class=ic-text-cursor-input></span> Remplir</button>`}</span>
   <span class="ed-card"><span class="ed-lbl">Lignes</span><span class="ed-grp">${fb('tl-','minus','Enlever la dernière ligne')}<b class="ed-lbl">${o.lignes.length}</b>${fb('tl+','plus','Ajouter une ligne')}</span>
    <span class="ed-lbl">Colonnes</span><span class="ed-grp">${fb('tk-','minus','Enlever la dernière colonne')}<b class="ed-lbl">${N}</b>${fb('tk+','plus','Ajouter une colonne')}</span>${o.largeurs||o.hauteurs?`<button data-f="tbeg" class="ed-txt" title="Remettre toutes les colonnes et toutes les lignes à la même taille"><span class=ic-rotate-ccw></span> Égaliser</button>`:''}</span>
   <span class="ed-card"><span class="ed-grp">${fb('t-','minus','Texte plus petit')}<select data-f="taille" title="Taille du texte">${[...new Set([...TAILLES,t])].sort((a,b)=>a-b).map(v=>`<option${v==t?' selected':''}>${v}</option>`).join('')}</select>${fb('t+','plus','Texte plus grand')}</span></span>
   <span class="ed-card"><span class="ed-lbl">Traits</span>${pop(tc,COUL.map(x=>sw('tbtr',x,tc==x)).join(''),'Couleur des traits')}<select data-f="tbep" title="Épaisseur des traits">${[1,2,3,4,6,8].map(v=>`<option value="${v}"${(+o.epaisseur||3)==v?' selected':''}>${v} px</option>`).join('')}</select></span>
   ${c?`<span class="ed-card"><span class="ed-lbl">Bordures</span><span class="ed-kpop" data-k="tbb"><button class="ed-cpb" title="Bordures des cases choisies : style, couleur, épaisseur, côtés">${vigBord('toutes')}<span class=ic-chevron-down></span></button><span class="ed-cpc ed-tbb">
     <span class="ed-tbbl">Style</span><span class="ed-bst">${['plein','tirets','points','double'].map(x=>`<button data-f="bst:${x}" class="${tbPen.s==x?'ed-act':''}" title="${{plein:'Trait plein',tirets:'Tirets',points:'Pointillés',double:'Double'}[x]}">${vigStyle(x)}</button>`).join('')}</span>
     <span class="ed-tbbl">Couleur</span><span class="ed-bcl">${sw('bco','',!tbPen.c).replace('title="Aucun"','title="Couleur des traits du tableau"')}${COUL.map(x=>sw('bco',x,tbPen.c==x)).join('')}<label class="ed-sw ed-plusc" title="Autre couleur"><span class=ic-palette></span><input type="color" data-f="bcox" value="${tbPen.c||tc}"></label></span>
     <span class="ed-tbbl">Épaisseur</span><select data-f="bep"><option value="0"${!tbPen.e?' selected':''}>comme le tableau</option>${[1,2,3,4,6,8,12].map(v=>`<option value="${v}"${tbPen.e==v?' selected':''}>${v} px</option>`).join('')}</select>
     <span class="ed-tbbl">Appliquer</span><span class="ed-tbm">${BMODES.map(([k,n])=>`<button data-f="bm:${k}" title="${n}">${vigBord(k)}<span>${n}</span></button>`).join('')}</span></span></span></span>`:''}
   <span class="ed-card"><span class="ed-lbl">${CS.length>1?CS.length+' cases':'Case'}</span>${c?pop(cf||'',sw('tbcf','',cf==='')+FONDT.filter(x=>x).map(x=>sw('tbcf',x,cf==x)).join('')+`<label class="ed-sw ed-plusc" title="Autre couleur"><span class=ic-palette></span><input type="color" data-f="tbcfx" value="${cf||'#ffffff'}"></label>`,'Fond des cases choisies')+fb('tbgr','bold','Gras',cg)+`${CS.length>1?`<button data-f="tbfus" class="ed-txt" title="Fusionner les cases choisies en une seule"><span class=ic-table-cells-merge></span> Fusionner</button>`:''}${CS.some(x=>(+x.cs||1)>1||(+x.rs||1)>1)?`<button data-f="tbsci" class="ed-txt" title="Scinder la case fusionnée en cases simples"><span class=ic-table-cells-split></span> Scinder</button>`:''}<button data-f="tbtout" class="ed-txt" title="Choisir toutes les cases"><span class=ic-table></span> Toutes</button>`:'<span class="ed-aide">en écrivant : glisse, Maj+clic ou Ctrl+clic pour choisir plusieurs cases</span>'}
    <button data-f="tbvid" class="ed-txt" title="Effacer toutes les cases sauf l'en-tête"><span class=ic-eraser></span> Vider</button></span>`}
 else if(o.type=='image'){const r=o.rognage||[0,0,1,1],rg=r.some((v,i)=>v!=(i<2?0:1));
  F.innerHTML=`${fb('rogner','crop','Rogner (ou double-touche l\'image)',rogne)}<span class="ed-lbl">${rogne?'Tire les poignées pour rogner, puis touche ailleurs.':'Rogner'}</span>${rg?`<button data-f="rraz" class="ed-txt" title="Rétablir l'image entière">Image entière</button>`:''}${D.estPdf(o.src)?`${sep}<span class="ed-lbl">Page</span><button data-f="pg-" title="Page précédente du PDF"><span class=ic-minus></span></button><b class="ed-lbl ed-pgn">${+o.page||1}</b><button data-f="pg+" title="Page suivante du PDF"><span class=ic-plus></span></button>`:''}${sep}${cadreBarre(o,fb)}${sep}<span class="ed-lbl">${o.l} × ${o.h}</span>`;
  if(D.estPdf(o.src))D.pdfPages(doc,o.src).then(n=>{const b=$('.ed-pgn',F);if(b&&n)b.textContent=(+o.page||1)+' / '+n})}
 else if(o.type=='forme'){const li=o.forme=='ligne'||o.forme=='fleche',rp=o.remplissage&&o.remplissage!='none'?o.remplissage:'';
  const g=D.formeGeo(o),nf=(FORMES.find(x=>x[0]==(o.forme||'rect'))||['',"Forme"])[1],tc=o.trait||'#1d2433',fc=o.couleur||'#1d2433';
  /* 13-12 : barre regroupée en cartes ; les couleurs s'ouvrent dans une bulle (.ed-pop) au lieu d'occuper toute la ligne */
  const pop=(lab,cur,inner,tit)=>`<span class="ed-kpop"><button class="ed-cpb" title="${tit}"><i style="--c:${cur||'transparent'}"${cur?'':' class="ed-none"'}></i>${lab}<span class=ic-chevron-down></span></button><span class="ed-cpc">${inner}</span></span>`;
  const plus=(f,v)=>`<label class="ed-sw ed-plusc" title="Autre couleur"><span class=ic-palette></span><input type="color" data-f="${f}" value="${v}"></label>`;
  const PP=[...POLICES,...PERSO.map(n=>['"'+n+'"',n])];if(o.police&&!PP.some(x=>x[0]==o.police))PP.push([o.police,o.police.replace(/"/g,'')+' (absente)']);
  const polSel=`<select data-f="police" title="Police du texte" class="ed-pol">${PP.map(([v,n],k)=>(k==POLICES.length?'<optgroup label="Mes polices">':'')+`<option value="${esc(v)}"${(o.police||'')==v?' selected':''} style="font-family:${esc(v||'Hyperlegible')}">${esc(n)}</option>`).join('')}${PERSO.length?'</optgroup>':''}<option value="__perso">${PERSO.length?'Changer le dossier des polices…':'Police personnalisée…'}</option></select>`;
  F.innerHTML=`<span class="ed-card"><button data-f="formes" class="ed-txt ed-fsel" title="Changer la forme">${vigForme(o.forme||'rect',o)}<span>${nf}</span><span class=ic-chevron-down></span></button>${o.adj?`<button data-f="adjraz" class="ed-ico" title="Remettre la forme d'origine (poignée jaune)"><span class=ic-rotate-ccw></span></button>`:''}</span>
   <span class="ed-card"><span class="ed-lbl">Contour</span>${pop('',tc,COUL.map(c=>sw('ftr',c,tc==c)).join('')+plus('ftrx',tc),'Couleur du contour')}
    <select data-f="fep" title="Épaisseur du trait">${[2,4,6,8,12,16,24,32].map(v=>`<option value="${v}"${(+o.epaisseur||6)==v?' selected':''}>${v} px</option>`).join('')}</select>
    <span class="ed-grp ed-seg">${TIRETS.map(([t,n])=>`<button data-f="tir:${t}" class="ed-tir${(o.tiret||'plein')==t?' ed-act':''}" title="${n}">${vigTiret(t)}</button>`).join('')}</span>
    ${o.forme=='fleche'?`<button data-f="bouts" class="ed-txt${o.bouts=='deux'?' ed-act':''}" title="Pointe aux deux bouts"><span class=ic-move-horizontal></span> Deux pointes</button>`:''}</span>
   ${!g.plein?'':`<span class="ed-card"><span class="ed-lbl">Fond</span>${pop('',rp,sw('frm','',!rp)+REMP.filter(c=>c).map(c=>sw('frm',c,rp==c)).join('')+plus('frmx',rp||'#ffffff'),'Couleur de remplissage')}</span>`}
   ${D.sansTexte(o.forme)?'':`<span class="ed-card">${o.html||edId==o.id?`<span class="ed-lbl"><span class=ic-type></span></span>${polSel}<span class="ed-grp">${fb('t-','minus','Texte plus petit')}<select data-f="taille" title="Taille du texte">${[...new Set([...TAILLES,+o.taille||40])].sort((a,b)=>a-b).map(x=>`<option${x==(+o.taille||40)?' selected':''}>${x}</option>`).join('')}</select>${fb('t+','plus','Texte plus grand')}</span>${pop('',fc,COUL.map(c=>sw('fco',c,fc==c)).join(''),'Couleur du texte')}`:`<button data-f="fecr" class="ed-txt" title="Écrire dans la forme (ou double-touche la forme)"><span class=ic-type></span> Ajouter du texte</button>`}</span>`}`}
 else if(o.type=='cache'){F.innerHTML=`<span class="ed-lbl">Couleur</span>${CACHEC.map(c=>sw('cco',c,(o.couleur||'#8a94a6')==c)).join('')}<label class="ed-sw ed-plusc" title="Autre couleur"><span class=ic-palette></span><input type="color" data-f="ccox" value="${o.couleur||'#8a94a6'}"></label>${sep}
   <span class="ed-lbl">Au clic</span><button data-f="eff:fondu" class="ed-txt${o.effet!='glisser'?' ed-act':''}">Disparaît</button><button data-f="eff:glisser" class="ed-txt${o.effet=='glisser'?' ed-act':''}">Glisse</button>${sep}
   <span class="ed-lbl">Texte</span><input data-f="ctx" class="ed-ttx ed-court" value="${esc(o.texte||'')}" placeholder="ex. ?" maxlength="40">`}
 else if(o.type=='video'||o.type=='son'){const u=o.url||'';F.innerHTML=`<span class="ed-lbl">Titre</span><input data-f="mtx" class="ed-ttx" value="${esc(o.texte||'')}" maxlength="120">${sep}<span class="ed-aide"><span class=ic-${u?'link-2':'film'}></span> ${esc(u?u.replace(/^https?:\/\//,'').slice(0,48)+(u.length>56?'…':''):'Fichier copié dans le document')} — lecture au clic en présentation</span>`}
 else if(o.type=='outil'){const{TOOLS:TO,MENU:M}=outils(),anc=o.mode=='ancre';
  F.innerHTML=`<span class="ed-lbl">Outil</span><select data-f="otl"><optgroup label="Actions">${[['@suivant','Diapo suivante'],['@prec','Diapo précédente'],...Array.from({length:40},(_,i)=>['@page:'+(i+1),'Aller à la diapo '+(i+1)])].map(([v,n])=>`<option value="${v}"${o.outil==v?' selected':''}>${n}</option>`).join('')}</optgroup>${Object.entries(M).map(([c,ids])=>`<optgroup label="${CATS[c]||c}">${ids.filter(id=>TO[id]).map(id=>`<option value="${id}"${o.outil==id?' selected':''}>${esc(TO[id].t)}</option>`).join('')}</optgroup>`).join('')}${TO[o.outil]||/^@/.test(o.outil||'')?'':`<option selected>${esc(o.outil||'?')} (absent)</option>`}</select>${sep}
   <span class="ed-lbl">Mode</span><button data-f="om:bouton" class="ed-txt${anc?'':' ed-act'}" title="Une vignette qui ouvre la fenêtre de l'outil"><span class=ic-mouse-pointer-click></span> Bouton</button><button data-f="om:ancre" class="ed-txt${anc?' ed-act':''}" title="L'outil s'affiche dans ce rectangle dès l'arrivée sur la page"><span class=ic-anchor></span> Ancré</button>${sep}
   ${anc?`<span class="ed-aide">${GRAND.includes(o.outil)?'<span class=ic-triangle-alert></span> Outil prévu pour le plein écran : garde un grand rectangle.':'S\'ouvre à l\'arrivée sur la page, dans ce rectangle ; il reprend où il en était.'}</span>`
    :`<span class="ed-lbl">Libellé</span><input data-f="otx" class="ed-ttx ed-court" value="${esc(o.texte||'')}" placeholder="${esc(TO[o.outil]?TO[o.outil].t:'')}" maxlength="60">`}`}
 else F.innerHTML=`<span class="ed-aide">Objet</span>`}
/* 13-12 (point 8) : bulle Paragraphe du texte — interligne, espace entre paragraphes, marges intérieures, retrait des puces, alignement vertical, réduction auto (point 7) */
function parTexte(o,fb){const opt=(L,cur)=>L.map(([v,n])=>`<option value="${v}"${String(cur)==String(v)?' selected':''}>${n}</option>`).join('');
 const ret=o.retrait!=null&&o.retrait!==''?+o.retrait:1.4,va=o.valign||'haut';
 return`<span class="ed-kpop" data-k="par"><button class="ed-cpb ed-cpt" title="Paragraphe : interligne, espacement, marges, alignement vertical"><span class=ic-pilcrow></span><span class=ic-chevron-down></span></button><span class="ed-cpc ed-cpar">
  <label class="ed-cprow"><span>Interligne</span><select data-f="tinter">${opt([['','Normal'],[1,'Serré (1)'],[1.15,'1,15'],[1.5,'1,5'],[2,'Double']],o.interligne||'')}</select></label>
  <label class="ed-cprow"><span>Espace entre paragraphes</span><select data-f="tesp">${opt([[0,'Aucun'],[.25,'Petit'],[.5,'Moyen'],[1,'Grand']],o.espace||0)}</select></label>
  <label class="ed-cprow"><span>Marges intérieures</span><select data-f="tmarge">${opt([[0,'Aucune'],[4,'Fines'],['','Normales'],[16,'Larges'],[32,'Très larges']],o.marge!=null&&o.marge!==''?o.marge:'')}</select></label>
  <span class="ed-cprow"><span>Retrait des puces</span><span class="ed-grp">${fb('ret-','minus','Moins de retrait')}<b class="ed-lbl">${String(ret).replace('.',',')}</b>${fb('ret+','plus','Plus de retrait')}</span></span>
  <span class="ed-cprow"><span>Position verticale</span><span class="ed-grp">${fb('va:haut','align-start-horizontal','En haut',va=='haut')}${fb('va:milieu','align-center-horizontal','Au milieu',va=='milieu')}${fb('va:bas','align-end-horizontal','En bas',va=='bas')}</span></span>
  <label class="ed-cprow ed-cpchk"><input type="checkbox" data-f="tajust"${o.ajuster?' checked':''}> Réduire le texte s'il dépasse le cadre</label></span></span>`}
/* titre : police, taille, gras/italique/souligné, alignement, couleur du texte, couleur de la barre (défaut = matière) */
/* 13-12 (point 10) : bordure, ombre, coins arrondis de l'image */
function cadreBarre(o,fb){const bc=o.bordure||'';return`<span class="ed-lbl">Bordure</span><span class="ed-kpop"><button class="ed-cpb" title="Couleur de la bordure"><i style="--c:${bc||'transparent'}"${bc?'':' class="ed-none"'}></i><span class=ic-chevron-down></span></button><span class="ed-cpc">${sw('ibd','',!bc)+COUL.map(c=>sw('ibd',c,bc==c)).join('')}<label class="ed-sw ed-plusc" title="Autre couleur"><span class=ic-palette></span><input type="color" data-f="ibdx" value="${bc||'#1d2433'}"></label></span></span>
 ${bc?`<select data-f="ibe" title="Épaisseur de la bordure">${[2,4,6,8,12,16,24].map(v=>`<option value="${v}"${(+o.bordEp||6)==v?' selected':''}>${v} px</option>`).join('')}</select>`:''}
 <button data-f="iom" class="ed-txt${o.ombre?' ed-act':''}" title="Ombre portée"><span class=ic-copy></span> Ombre</button><button data-f="iar" class="ed-txt${o.arrondi?' ed-act':''}" title="Coins arrondis"><span class=ic-square></span> Arrondi</button>`}
function fmtTitre(o,fb,sep){const t=+o.taille||36,PP=[...POLICES,...PERSO.map(n=>['"'+n+'"',n])];if(o.police&&!PP.some(x=>x[0]==o.police))PP.push([o.police,o.police.replace(/"/g,'')+' (absente)']);
 const m=D.MATIERES[o.matiere],mc=m?m[1]:'#dfe4ea';
 return`<select data-f="police" title="Police du titre">${PP.map(([v,n])=>`<option value="${esc(v)}"${(o.police||'')==v?' selected':''} style="font-family:${esc(v||'Hyperlegible')}">${esc(n)}</option>`).join('')}<option value="__perso">${PERSO.length?'Changer le dossier des polices…':'Police personnalisée…'}</option></select>
  <span class="ed-grp">${fb('t-','minus','Plus petit')}<select data-f="taille" title="Taille">${[...new Set([...TAILLES,t])].sort((a,b)=>a-b).map(v=>`<option${v==t?' selected':''}>${v}</option>`).join('')}</select>${fb('t+','plus','Plus grand')}</span>${sep}
  ${fb('tb:gras','bold','Gras',o.gras!==false)}${fb('tb:italique','italic','Italique',!!o.italique)}${fb('tb:souligne','underline','Souligné',!!o.souligne)}${fb('tal:left','align-left','À gauche',o.align!='center')}${fb('tal:center','align-center','Centré',o.align=='center')}${sep}
  <span class="ed-lbl">Texte</span>${COUL.map(c=>sw('tco',c,(o.couleur||'#1d2433')==c)).join('')}<label class="ed-sw ed-plusc" title="Autre couleur"><span class=ic-palette></span><input type="color" data-f="tcx" value="${o.couleur||'#1d2433'}"></label>${sep}
  <span class="ed-lbl">Barre</span><button data-f="tfd" data-v="" class="ed-sw${o.fondCouleur?'':' ed-act'}" title="Couleur de la matière" style="--c:${mc}"><span class=ic-rotate-ccw></span></button>${FONDT.filter(Boolean).map(c=>sw('tfd',c,o.fondCouleur==c)).join('')}<label class="ed-sw ed-plusc" title="Autre couleur"><span class=ic-palette></span><input type="color" data-f="tfx" value="${o.fondCouleur||mc}"></label>`}
function fmtEvts(){const F=$('.ed-fmt',E);
 F.addEventListener('pointerdown',e=>{const s=getSelection();if(edId&&s.rangeCount&&ELS.get(edId)&&ELS.get(edId).contains(s.anchorNode))rng=s.getRangeAt(0).cloneRange();if(e.target.closest('button'))e.preventDefault()});
 F.addEventListener('click',e=>{const b=e.target.closest('button[data-f]');const o=un();if(!b||!o)return;const f=b.dataset.f,v=b.dataset.v;
  if(f=='ibd'){prop(o,'bordure',v);return}if(f=='iom'){prop(o,'ombre',o.ombre?'':true);return}if(f=='iar'){prop(o,'arrondi',o.arrondi?'':24);return}
  if(o.type=='tableau'){if(f=='tbmod'){popTableau(b);return}if(f=='tbecr'){editerTableau(o);return}
   if(f=='tl-'||f=='tl+'){tabMaj(o,x=>tabLigne(x,f=='tl+'?1:-1));return}if(f=='tk-'||f=='tk+'){tabMaj(o,x=>tabCol(x,f=='tk+'?1:-1));return}
   if(f=='tbtr'){tabMaj(o,x=>{x.trait=v});return}if(f=='tbeg'){tabMaj(o,x=>{delete x.largeurs;delete x.hauteurs});majSel();return}
   if(f.startsWith('bst:')){tbPen.s=f.slice(4);majFmt();return}if(f=='bco'){tbPen.c=v||'';majFmt();return}if(f.startsWith('bm:')){const kp=b.closest('.ed-kpop');if(kp)kp.classList.remove('open');tabBord(o,f.slice(3));return}
   if(f=='tbfus'){if(!tabFusion(o))toast('Choisis au moins deux cases');return}if(f=='tbsci'){tabScinde(o);return}
   if(f=='tbtout'){const e2=ELS.get(o.id);tabSel=[...e2.querySelectorAll('td[data-r]')].map(tabK);tabMarque(e2);majFmt();return}
   if((f=='tbcf'||f=='tbgr')&&tabSel.length){tabFond(o,f=='tbgr'?null:v||'',f=='tbgr');return}
   if(f=='tbvid'){tabMaj(o,x=>x.lignes.forEach((r,i)=>{if(i>=(+x.entete||0))r.forEach(c=>delete c.t)}));return}
   if(f=='t-'||f=='t+'){const t=+o.taille||36,L=[...new Set([...TAILLES,t])].sort((a,c)=>a-c),i=L.indexOf(t),n=L[cl(i+(f=='t+'?1:-1),0,L.length-1)];tabMaj(o,x=>{x.taille=n});return}}
  if(f=='t-'||f=='t+'){const t=+o.taille||(o.type=='titre'?36:o.type=='forme'?40:48),L=[...new Set([...TAILLES,t])].sort((a,c)=>a-c),i=L.indexOf(t);prop(o,'taille',L[cl(i+(f=='t+'?1:-1),0,L.length-1)]);return}
  if(/^(bold|italic|underline|superscript|subscript|insertUnorderedList|insertOrderedList)$/.test(f)){cmd(o,f);return}
  if(f.startsWith('va:')){prop(o,'valign',f.slice(3)=='haut'?'':f.slice(3));return}
  if(f=='ret-'||f=='ret+'){const c=o.retrait!=null&&o.retrait!==''?+o.retrait:1.4,n=Math.round(cl(c+(f=='ret+'?.4:-.4),.6,4)*10)/10;prop(o,'retrait',n==1.4?'':n);return}
  if(f.startsWith('al:')){prop(o,'align',f.slice(3));return}
  if(f=='col'){const s=getSelection();if(edId==o.id&&rng&&!rng.collapsed)cmd(o,'foreColor',v);else prop(o,'couleur',v);return}
  if(f=='fdt'){prop(o,'fondCouleur',v);return}
  if(f=='rogner'){rogne=!rogne;majSel();majFmt();return}
  if((f=='pg-'||f=='pg+')&&o&&D.estPdf(o.src)){D.pdfPages(doc,o.src).then(n=>{const v=cl((+o.page||1)+(f=='pg+'?1:-1),1,Math.max(1,n));if(v!=(+o.page||1))prop(o,'page',v)});return}
  if(f=='formes'){popForme(b,o);return}if(f=='fecr'){editerForme(o);return}if(f=='fco'){prop(o,'couleur',v);return}if(f.startsWith('tir:')){prop(o,'tiret',f.slice(4)=='plein'?'':f.slice(4));return}
  if(f=='bouts'){prop(o,'bouts',o.bouts=='deux'?'':'deux');return}if(f=='adjraz'){prop(o,'adj','');majSel();return}
  if(f.startsWith('tb:')){const k2=f.slice(3);prop(o,k2,k2=='gras'?(o.gras===false?'':false):(o[k2]?'':true));return}
  if(f.startsWith('tal:')){prop(o,'align',f.slice(4)=='center'?'center':'');return}
  if(f=='tco'){prop(o,'couleur',v);return}if(f=='tfd'){prop(o,'fondCouleur',v);return}if(f=='ftr'){prop(o,'trait',v);return}if(f=='frm'){prop(o,'remplissage',v);return}
  if(f=='cco'){prop(o,'couleur',v);return}if(f.startsWith('eff:')){prop(o,'effet',f.slice(4));return}
  if(f.startsWith('om:')){modeOutil(o,f.slice(3));return}
  if(f=='rraz'){const s0=instant(),r=o.rognage||[0,0,1,1],Fw=o.l/r[2],Fh=o.h/r[3];o.x=Math.round(o.x-r[0]*Fw);o.y=Math.round(o.y-r[1]*Fh);o.l=Math.round(Fw);o.h=Math.round(Fh);o.rognage=[0,0,1,1];avant(s0);apres();rogne=false;refaire(o).then(()=>{majSel();majFmt()})}});
 F.addEventListener('change',e=>{const t=e.target,o=un(),f=t.dataset.f;
  if(f=='pgtitre'){const tt=page().objets.filter(x=>x.type=='titre');if(t.checked&&!tt.length)nouveauTitre();else if(!t.checked&&tt.length){finEdition();avant();page().objets=page().objets.filter(x=>x.type!='titre');tt.forEach(x=>{const e2=ELS.get(x.id);e2&&e2.remove();ELS.delete(x.id)});apres();choisir(sel.filter(id=>obj(id)))}return}
  if(!o)return;
  if(f=='tinter'){prop(o,'interligne',t.value?+t.value:'');return}if(f=='tesp'){prop(o,'espace',+t.value?+t.value:'');return}if(f=='tmarge'){prop(o,'marge',t.value==''?'':+t.value);return}
  if(f=='tajust'){prop(o,'ajuster',t.checked?true:'');if(!t.checked){const e2=ELS.get(o.id);if(e2&&e2.scrollHeight>o.h){const s0=instant();o.h=Math.ceil(e2.scrollHeight);avant(s0);apres();geo(o);majSel()}}return}
  if(f=='ibdx'){prop(o,'bordure',t.value);return}if(f=='ibe'){prop(o,'bordEp',+t.value);return}
  if(o.type=='tableau'&&f=='bcox'){tbPen.c=t.value;majFmt();return}if(o.type=='tableau'&&f=='bep'){tbPen.e=+t.value;return}
  if(o.type=='tableau'&&f=='tbcfx'&&tabSel.length){tabFond(o,t.value,false);return}
  if(o.type=='tableau'&&(f=='taille'||f=='tbep')){const n=+t.value;tabMaj(o,x=>{x[f=='taille'?'taille':'epaisseur']=n});return}
  if(f=='police'){if(t.value=='__perso'){t.value=o.police||'';choisirPolices().then(majFmt);return}prop(o,'police',t.value)}if(f=='taille')prop(o,'taille',+t.value);if(f=='mat')prop(o,'matiere',t.value);
  if(f=='colx'){if(edId==o.id&&rng&&!rng.collapsed)cmd(o,'foreColor',t.value);else prop(o,'couleur',t.value)}
  if(f=='ttx')prop(o,'texte',t.value.trim());if(f=='tcx')prop(o,'couleur',t.value);if(f=='tfx')prop(o,'fondCouleur',t.value);
  if(f=='ftrx')prop(o,'trait',t.value);if(f=='frmx')prop(o,'remplissage',t.value);if(f=='fep')prop(o,'epaisseur',+t.value);if(f=='ccox')prop(o,'couleur',t.value);
  if(f=='ctx'||f=='mtx'||f=='otx')prop(o,'texte',t.value.trim());if(f=='otl'&&(outils().TOOLS[t.value]||/^@/.test(t.value))){const s0=instant();o.outil=t.value;if(/^@/.test(t.value))o.mode='bouton';delete o.icone;avant(s0);apres();refaire(o).then(()=>{majSel();majFmt()})}});
 F.addEventListener('input',e=>{const t=e.target,o=un();if(t.dataset.f=='ttx'&&o){const e2=ELS.get(o.id),m=D.MATIERES[o.matiere];if(e2)e2.innerHTML=(m?`<u>${esc(o.libelle||m[0])}</u>`+(t.value?' : ':''):'')+esc(t.value)}});
 F.addEventListener('keydown',e=>{if(e.target.dataset.f=='ttx'&&e.key=='Enter'){e.target.blur()}})}

/* ================= images ================= */
async function empreinte(b){try{return[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].slice(0,6).map(x=>x.toString(16).padStart(2,'0')).join('')}
 catch(e){const u=new Uint8Array(b);let h1=0x811c9dc5,h2=0x01000193^u.length;for(let i=0;i<u.length;i++){h1=Math.imul(h1^u[i],16777619);h2=Math.imul(h2^u[i],2246822519)}return((h1>>>0).toString(16).padStart(8,'0')+(h2>>>0).toString(16).padStart(8,'0')).slice(0,12)}}
const EXT={'video/mp4':'mp4','video/webm':'webm','video/ogg':'ogv','audio/mpeg':'mp3','audio/mp3':'mp3','audio/ogg':'ogg','audio/wav':'wav','audio/x-wav':'wav','audio/mp4':'m4a','audio/x-m4a':'m4a','image/png':'png','image/jpeg':'jpg','image/gif':'gif','image/webp':'webp','image/svg+xml':'svg','image/bmp':'bmp','application/pdf':'pdf'};
async function importer(f,d){d=d||doc;if(f.size>100e6)toast('<span class=ic-triangle-alert></span> Fichier lourd ('+Math.round(f.size/1e6)+' Mo) : la synchronisation risque d\'être lente');
 const b=await f.arrayBuffer(),h=await empreinte(b);let x=String(f.name||'').includes('.')?String(f.name).split('.').pop().toLowerCase():'';if(!/^[a-z0-9]{2,5}$/.test(x))x=EXT[f.type]||'bin';
 const n=h+'.'+x,m=await d.h.getDirectoryHandle('medias',{create:true});try{await m.getFileHandle(n)}catch(e){const w=await(await m.getFileHandle(n,{create:true})).createWritable();await w.write(b);await w.close()}return'medias/'+n}
async function insererImage(f,p){if(!doc)return;finEdition();let src;try{src=await importer(f)}catch(e){toast('<span class=ic-triangle-alert></span> Image non copiée');return}
 const pdf=D.estPdf(src),fm=pdf?await D.pdfFormat(doc,src,1):null;if(pdf&&!fm){toast('<span class=ic-triangle-alert></span> PDF illisible');return}
 const i=pdf?null:await img(await D.mediaUrl(doc,src));let w=pdf?fm.l*2:i?i.naturalWidth:800,h=pdf?fm.h*2:i?i.naturalHeight:600;const s=Math.min(1400/w,800/h,w<240?2:1);w=Math.round(w*s);h=Math.round(h*s);
 p=p||{x:W/2,y:H/2};const o={id:uid('o'),type:'image',src,x:Math.round(cl(p.x-w/2,0,Math.max(0,W-w))),y:Math.round(cl(p.y-h/2,0,Math.max(0,H-h))),l:w,h,rot:0,z:zMax()+1,verrou:false,rognage:[0,0,1,1],...(pdf?{page:1,texte:String(f.name||'').replace(/\.pdf$/i,'').slice(0,60)}:{})};
 avant();page().objets.push(o);apres();await refaire(o);choisir([o.id])}
function choisirFichier(accept,multi){return new Promise(r=>{const i=$('.ed-fi',E);i.accept=accept;i.multiple=!!multi;i.value='';i.onchange=()=>r([...i.files]);i.click()})}
async function popCaptures(btn){const L=(await idb('readonly',s=>s.get('capidx')))||[];const p=pop(btn,'ed-cpc');
 p.innerHTML=L.length?`<div class="ed-pt">Captures</div><div class="ed-capl">${L.slice(0,60).map(m=>`<button data-c="${m.id}" title="${esc(m.name||'')}"><img src="${m.thumb||''}" alt=""><small>${esc(m.date||'')}</small></button>`).join('')}</div>`:'<div class="ed-pt">Aucune capture</div><small>Les captures se font avec le bouton Capture de la barre.</small>';
 p.onclick=async e=>{const b=e.target.closest('[data-c]');if(!b)return;fermerPop();const x=await idb('readonly',s=>s.get('cap:'+b.dataset.c));if(!x||!x.full){toast('Capture introuvable sur cet ordinateur');return}
  await insererImage(new File([x.full],'capture.png',{type:'image/png'}))}}

/* ================= fond de page ================= */
let POP=null;
function pop(btn,c){fermerPop();POP=document.createElement('div');POP.className='ed-pop '+(c||'');E.appendChild(POP);const r=btn.getBoundingClientRect();POP.style.top=r.bottom+6+'px';POP.style.left=Math.max(8,Math.min(innerWidth-POP.offsetWidth-8,r.left))+'px';
 requestAnimationFrame(()=>{if(POP)POP.style.left=Math.max(8,Math.min(innerWidth-POP.offsetWidth-8,r.left))+'px'});return POP}
function fermerPop(){if(POP){POP.remove();POP=null}}
async function popFond(btn){const f=page().fond||{type:'blanc'},p=pop(btn,'ed-popf');
 const it=(t,ic,n)=>`<button data-fd="${t}" class="${f.type==t?'ed-act':''}"><span class=ic-${ic}></span> ${n}</button>`;
 let np=0;if(f.type=='pdf'&&f.valeur&&window.pdfjsLib){try{const fh=await fichierDoc(f.valeur);np=(await pdfjsLib.getDocument({data:await(await fh.getFile()).arrayBuffer()}).promise).numPages}catch(e){}}
 p.innerHTML=`<div class="ed-pt">Fond de la page ${pi+1}</div><div class="ed-fdl">${it('blanc','square','Blanc')}${it('seyes','notebook','Seyès')}${it('quadrillage','grid-3x3','Quadrillage')}${it('image','image','Image…')}${it('pdf','file-text','Page de PDF…')}</div>
  <div class="ed-pt">Couleur</div><div class="ed-fdc">${FONDP.map(c=>`<button data-fc="${c}" class="ed-sw${f.type=='couleur'&&f.valeur==c?' ed-act':''}" style="--c:${c}"></button>`).join('')}<label class="ed-sw ed-plusc" title="Autre couleur"><span class=ic-palette></span><input type="color" value="${f.type=='couleur'?f.valeur:'#ffffff'}"></label></div>
  ${f.type=='seyes'||f.type=='quadrillage'?`<div class="ed-pt">Taille des carreaux</div><div class="ed-fdn"><button data-cr="-1" title="Plus petits"><span class=ic-minus></span></button><b>${Math.round(D.carreau(f)/(f.type=='seyes'?48:40)*100)} %</b><button data-cr="1" title="Plus grands"><span class=ic-plus></span></button></div>`:''}
  ${f.type=='pdf'?`<div class="ed-pt">Page du PDF</div><div class="ed-fdn"><button data-pn="-1"><span class=ic-minus></span></button><b>${f.page||1}${np?' / '+np:''}</b><button data-pn="1"><span class=ic-plus></span></button></div>`:''}
  <button class="ed-txt ed-tout" data-tout="1"><span class=ic-layers></span> Appliquer à toutes les pages</button>`;
 const poser=async fd=>{avant();page().fond=fd;apres();await fondPage();popFond(btn)};
 p.onclick=async e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.fd){const t=b.dataset.fd;if(t=='image'||t=='pdf'){fermerPop();const[fi]=await choisirFichier(t=='pdf'?'application/pdf,.pdf':'image/*');if(!fi)return;let src;try{src=await importer(fi)}catch(er){toast('Fichier non copié');return}avant();page().fond={type:t,valeur:src,...(t=='pdf'?{page:1}:{})};apres();await fondPage();popFond(btn);return}poser({type:t});return}
  if(b.dataset.fc)return poser({type:'couleur',valeur:b.dataset.fc});
  if(b.dataset.cr){const L=f.type=='seyes'?[24,32,36,40,48,56,64,72,96]:[20,24,30,32,40,48,60,64,80,100],c0=D.carreau(f),i=L.findIndex(v=>v>=c0),j=cl((i<0?L.length-1:i)+ +b.dataset.cr,0,L.length-1);if(L[j]!=c0)poser({...f,carreau:L[j]});return}
  if(b.dataset.pn){const n=cl((f.page||1)+ +b.dataset.pn,1,np||9999);if(n!=(f.page||1))poser({...f,page:n});return}
  if(b.dataset.tout){avant();const fd=JSON.stringify(page().fond||{type:'blanc'});doc.data.pages.forEach(x=>x.fond=JSON.parse(fd));apres(doc.data.pages.map(x=>x.id));fermerPop();toast('<span class=ic-layers></span> Fond appliqué à toutes les pages')}};
 $('input[type=color]',p).onchange=e=>poser({type:'couleur',valeur:e.target.value})}
async function fichierDoc(src,d){d=d||doc;let h=d.h;const a=src.split('/'),f=a.pop();for(const n of a)h=await h.getDirectoryHandle(n);return h.getFileHandle(f)}

/* ================= actions sur les objets ================= */
function supprimer(){if(!sel.length)return;finEdition();const ids=new Set(sel.filter(id=>!(obj(id)||{}).verrou));if(!ids.size){toast('<span class=ic-lock></span> Objet verrouillé');return}
 avant();page().objets=page().objets.filter(o=>!ids.has(o.id));ids.forEach(id=>{const e=ELS.get(id);e&&e.remove();ELS.delete(id)});apres();choisir(sel.filter(id=>!ids.has(id)))}
function copier(couper){if(!sel.length)return;finEdition();CLIP={objs:JSON.parse(JSON.stringify(sel.map(obj).filter(Boolean))),d:doc,page:page().id,n:0};toast(`<span class=ic-clipboard-copy></span> ${CLIP.objs.length>1?CLIP.objs.length+' objets copiés':'Objet copié'}`);pressePapier();if(couper)supprimer()}
/* 14-12 : image sélectionnée (rognage compris) aussi copiée dans le presse-papiers du système → collable dans le tableau ou une autre application */
function pressePapier(){try{if(sel.length!=1||!navigator.clipboard||!window.ClipboardItem)return;const o=obj(sel[0]);if(!o||o.type!='image')return;const e=ELS.get(o.id),m=e&&$('img,canvas',e);if(!m)return;
 const W=m.naturalWidth||m.width,H=m.naturalHeight||m.height;if(!W||!H)return;const r=Array.isArray(o.rognage)?o.rognage:[0,0,1,1],sw=r[2]*W,sh=r[3]*H,k=Math.min(1,4000/Math.max(sw,sh)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(sw*k));c.height=Math.max(1,Math.round(sh*k));
 c.getContext('2d').drawImage(m,r[0]*W,r[1]*H,sw,sh,0,0,c.width,c.height);navigator.clipboard.write([new ClipboardItem({'image/png':new Promise(ok=>c.toBlob(ok,'image/png'))})]).catch(()=>{})}catch(e){}}
async function coller(){if(!doc)return;finEdition();
 if(!CLIP){try{for(const it of await navigator.clipboard.read()){const t=it.types.find(x=>/^image\//.test(x));if(t){await insererImage(new File([await it.getType(t)],'image.'+(EXT[t]||'png'),{type:t}));return}}}catch(e){}toast('Rien à coller');return}
 const dec=CLIP.page==page().id?30*++CLIP.n:0,z=zMax(),L=JSON.parse(JSON.stringify(CLIP.objs));
 if(CLIP.d!==doc&&CLIP.d.parts.join('/')!=doc.parts.join('/')){for(const o of L)if(o.src&&o.src.startsWith('medias/')){try{const fh=await fichierDoc(o.src,CLIP.d);o.src=await importer(await fh.getFile())}catch(e){}}}
 avant();L.forEach((o,i)=>{o.id=uid('o');o.x+=dec;o.y+=dec;o.z=z+1+i;page().objets.push(o)});apres();for(const o of L)await refaire(o);choisir(L.map(o=>o.id))}
function dupliquer(){if(!sel.length)return;finEdition();const z=zMax(),L=JSON.parse(JSON.stringify(sel.map(obj).filter(Boolean)));avant();L.forEach((o,i)=>{o.id=uid('o');o.x+=30;o.y+=30;o.z=z+1+i;o.verrou=false;page().objets.push(o)});apres();Promise.all(L.map(refaire)).then(()=>choisir(L.map(o=>o.id)))}
function verrou(){if(!sel.length)return;finEdition();const L=sel.map(obj).filter(Boolean),v=!L.every(o=>o.verrou);avant();L.forEach(o=>o.verrou=v);apres();rogne=false;majSel();majBoutons();toast(`<span class=ic-${v?'lock':'lock-open'}></span> ${v?'Verrouillé':'Déverrouillé'}`)}
let nudT=null;
function pousser(dx,dy){const L=sel.map(obj).filter(o=>o&&!o.verrou);if(!L.length)return;if(!nudT)avant();clearTimeout(nudT);nudT=setTimeout(()=>{nudT=null},800);L.forEach(o=>{o.x+=dx;o.y+=dy;geo(o)});majSel();apres()}

async function action(a,btn){if(!doc)return;
 if(a!='fond'&&a!='capture')fermerPop();
 switch(a){
  case'retour':return fermer('docs');
  case'presenter':return fermer('pres');
  case'annuler':return annuler();case'retablir':return retablir();
  case'texte':return nouveauTexte();
  case'titre':return nouveauTitre();
  case'image':{const fs=await choisirFichier('image/*,application/pdf,.pdf',true);let p={x:W/2,y:H/2};for(const f of fs){await insererImage(f,p);p={x:p.x+40,y:p.y+40}}return}
  case'capture':return POP&&POP.classList.contains('ed-cpc')?fermerPop():popCaptures(btn);
  case'fond':return POP&&POP.classList.contains('ed-popf')?fermerPop():popFond(btn);
  case'media':return POP&&POP.classList.contains('ed-popm')?fermerPop():popMedia(btn);
  case'forme':return POP&&POP.classList.contains('ed-popfo')?fermerPop():popForme(btn);
  case'tableau':return POP&&POP.classList.contains('ed-poptb')?fermerPop():popTableau(btn);
  case'outil':return POP&&POP.classList.contains('ed-popo')?fermerPop():popOutil(btn);
  case'disposer':return POP&&POP.classList.contains('ed-popd')?fermerPop():popDisposer(btn);
  case'cache':return nouveauCache();
  case'copier':return copier();case'coller':return coller();case'dupl':return dupliquer();case'verrou':return verrou();case'suppr':return supprimer();
  case'clavier':return window._vkb&&window._vkb();
 }}

/* ================= clavier, presse-papiers ================= */
addEventListener('keydown',e=>{if(!ouvert())return;const t=e.target,saisie=t.isContentEditable||/INPUT|TEXTAREA|SELECT/.test(t.tagName),c=e.ctrlKey||e.metaKey,kk=e.key.toLowerCase();
 if(e.key=='F5'||e.key=='F11'||e.key=='F12')return;
 e.stopImmediatePropagation();
 if(c&&kk=='s'){e.preventDefault();sauver();return}
 if(saisie){if(e.key=='Enter'&&t.dataset&&t.dataset.f=='url'){e.preventDefault();const v=t.value;fermerPop();insererLien(v);return}
  if(e.key=='Enter'&&t.closest&&t.closest('.ed-fmt')&&t.tagName=='INPUT'){e.preventDefault();t.blur();return}
  if(edTb&&t.tagName=='TD'&&(e.key=='Tab'||e.key=='Enter')){e.preventDefault();tabNav(t,e.key=='Enter'?'bas':e.shiftKey?'prec':'suiv');return}
  if(e.key=='Enter'&&edT){e.preventDefault();finEdition();return}if(e.key=='Escape'){e.preventDefault();if(edId)finEdition();else t.blur()}return}
 if(c&&kk=='z'){e.preventDefault();e.shiftKey?retablir():annuler();return}
 if(c&&kk=='y'){e.preventDefault();retablir();return}
 if(c&&kk=='c'){e.preventDefault();copier();return}
 if(c&&kk=='x'){e.preventDefault();copier(true);return}
 if(c&&kk=='d'){e.preventDefault();dupliquer();return}
 if(c&&kk=='a'){e.preventDefault();choisir(page().objets.map(o=>o.id));return}
 if(c&&kk=='v')return;/* évènement paste */
 if(e.key=='Delete'||e.key=='Backspace'){e.preventDefault();supprimer();return}
 if(e.key=='Escape'){e.preventDefault();if(POP)fermerPop();else if(rogne){rogne=false;majSel();majFmt()}else if(sel.length)choisir([]);else fermer('docs');return}
 if(e.key=='Enter'){const o=un();if(o&&o.type=='texte'){e.preventDefault();commencerEdition(o,true)}if(o&&o.type=='forme'&&!D.sansTexte(o.forme)){e.preventDefault();editerForme(o)}if(o&&o.type=='tableau'){e.preventDefault();editerTableau(o)}return}
 if(e.key=='PageDown'){e.preventDefault();allerPage(pi+1);return}if(e.key=='PageUp'){e.preventDefault();allerPage(pi-1);return}
 const ar={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
 if(ar){e.preventDefault();const m=e.shiftKey?10:1;if(sel.length)pousser(ar[0]*m,ar[1]*m);else if(ar[1]==0)allerPage(pi+ar[0])}},true);
document.addEventListener('paste',async e=>{if(!ouvert())return;const t=e.target,cd=e.clipboardData;if(!cd)return;
 const fs=[...cd.files].filter(f=>/^image\//.test(f.type));
 if(edId&&t.isContentEditable){e.preventDefault();if(fs.length){for(const f of fs)await insererImage(f)}else document.execCommand('insertText',false,cd.getData('text/plain'));return}
 if(t.matches&&t.matches('input,textarea,select'))return;
 e.preventDefault();if(fs.length){let p={x:W/2,y:H/2};for(const f of fs){await insererImage(f,p);p={x:p.x+40,y:p.y+40}}return}
 if(CLIP)return coller();const tx=cd.getData('text/plain');if(tx.trim())nouveauTexte(esc(tx.trim()).replace(/\r?\n/g,'<br>'))},true);

/* ================= polices personnelles (dossier choisi une fois, mémorisé) ================= */
let PERSO=[];const PFICH=new Map();/* famille → poignée du fichier */const FX=window.__tbiApp&&window.__tbiApp.fs,APP=window.__tbiApp;
async function dossierPolices(ask){
 if(APP){let h=await APP.dossier('polices');if(!h&&ask)h=await APP.choisir('polices',true);return h}
 if(!window.showDirectoryPicker)return null;let h=await idb('readonly',s=>s.get('policesDir'));
 if(h){let p='prompt';try{p=await h.queryPermission({mode:'read'});if(p!='granted'&&ask)p=await h.requestPermission({mode:'read'})}catch(e){}if(p=='granted')return h;if(!ask)return null}
 if(!ask)return null;try{h=await showDirectoryPicker({id:'polices',mode:'read'})}catch(e){return null}await idb('readwrite',s=>s.put(h,'policesDir'));return h}
async function chargerPolices(ask){const d=await dossierPolices(ask);if(!d)return 0;const L=[];
 const f=async(h,prof)=>{for await(const[n,x]of h.entries()){if(L.length>=300)return;if(x.kind=='directory'){if(prof<2)await f(x,prof+1)}else if(/\.(ttf|otf|woff2?)$/i.test(n))L.push([n,x])}};
 try{await f(d,0)}catch(e){}const noms=new Set();
 for(const[n,h]of L){const fam=n.replace(/\.[^.]+$/,'').replace(/[_]+/g,' ').replace(/["\\]/g,'').trim();if(!fam||noms.has(fam))continue;
  try{const u=FX&&APP.chemin(h)?FX.url(h):URL.createObjectURL(await h.getFile());const ff=new FontFace(fam,`url("${u}")`);document.fonts.add(ff);noms.add(fam);PFICH.set(fam,h)}catch(e){}}
 PERSO=[...noms].sort((a,b)=>a.localeCompare(b,'fr'));if(T.redessiner&&document.body.classList.contains('ed-docpres'))T.redessiner();return PERSO.length}
async function choisirPolices(){let h=null;if(APP)h=await APP.choisir('polices',true);else if(window.showDirectoryPicker){try{h=await showDirectoryPicker({id:'polices',mode:'read'});await idb('readwrite',s=>s.put(h,'policesDir'))}catch(e){}}
 if(!h)return;const n=await chargerPolices(false);toast(n?`<span class=ic-type></span> ${n} police${n>1?'s':''} ajoutée${n>1?'s':''}`:'Aucune police (.ttf, .otf, .woff) dans ce dossier')}
chargerPolices(false).catch(()=>{});
document.addEventListener('tbi-lect',()=>{FCSS.delete('');if(T.redessiner&&document.body.classList.contains('ed-docpres'))T.redessiner()});/* 23-12 : réglage Lecture */

/* ================= lot 3 : vidéo, son, formes, cache, outils, ordre, alignement ================= */
const FORMES=D.FORMES_D,LIGNES=/^(ligne|fleche|line)$/;
const vigForme=(f,o)=>{const li=LIGNES.test(f);return D.formeSvg({forme:f,l:li?44:40,h:li?14:30,epaisseur:2.5,trait:'currentColor',remplissage:'none',tiret:o&&o.tiret,bouts:o&&o.bouts},true)};
const TIRETS=[['plein','Trait plein'],['tirets','Tirets'],['points','Pointillés']];
const vigTiret=t=>`<svg width="34" height="12" viewBox="0 0 34 12"><line x1="3" y1="6" x2="31" y2="6" stroke="currentColor" stroke-width="3" stroke-linecap="${t=='points'?'round':'butt'}"${t=='points'?' stroke-dasharray="0 6"':t=='tirets'?' stroke-dasharray="8 5"':''}/></svg>`;
const REMP=['','#ffffff','#fff59d','#bbdefb','#c8e6c9','#ffcdd2','#ffe0b2','#1d2433','#c62828','#1565c0','#2e7d32','#ef6c00','#6a1b9a'];
const CACHEC=['#8a94a6','#455a64','#1d2433','#1565c0','#2e7d32','#c62828','#ef6c00','#6a1b9a','#f9a825'];
const CATS={cl:'Vie de classe',fr:'Français',ma:'Maths',ge:'Géométrie',jx:'Jeux'};
const GRAND=['quiz','roue','avent','musee','nav','web','numeration','fdec','ndj','sudoku','morpion','p4','p4x'];
const outils=()=>{try{return T.outils()}catch(e){return{TOOLS:{},MENU:{}}}};
const VIDX=/\.(mp4|webm|ogv|mov|m4v)$/i,AUDX=/\.(mp3|ogg|oga|m4a|wav|aac|opus)$/i;
const typeMedia=f=>/^video\//.test(f.type)||VIDX.test(f.name||'')?'video':/^audio\//.test(f.type)||AUDX.test(f.name||'')?'son':null;
async function poser(o,p){p=p||{x:W/2,y:H/2};finEdition();o.id=uid('o');o.x=Math.round(cl(p.x-o.l/2,0,Math.max(0,W-o.l)));o.y=Math.round(cl(p.y-o.h/2,0,Math.max(0,H-o.h)));o.rot=0;o.z=zMax()+1;o.verrou=false;
 avant();page().objets.push(o);apres();await refaire(o);choisir([o.id]);return o}
const dimsVideo=u=>new Promise(r=>{const v=document.createElement('video');let fini=false;const f=x=>{if(!fini){fini=true;r(x);v.removeAttribute('src');v.load()}};v.preload='metadata';v.muted=true;
 v.onloadedmetadata=()=>f(v.videoWidth&&v.videoHeight?[v.videoWidth,v.videoHeight]:null);v.onerror=()=>f(null);setTimeout(()=>f(null),4000);v.src=u});
async function insererMedia(f,p){if(!doc)return;const t=typeMedia(f);if(!t)return;let src;try{src=await importer(f)}catch(e){toast('<span class=ic-triangle-alert></span> Fichier non copié');return}
 const nom=String(f.name||'').replace(/\.[^.]+$/,'').replace(/[_]+/g,' ').trim().slice(0,80);
 if(t=='son')return poser({type:'son',src,texte:nom||'Son',l:720,h:130},p);
 let l=960,h=540;const d=await dimsVideo(await D.mediaUrl(doc,src));if(d){const s=Math.min(1280/d[0],720/d[1]);l=Math.round(d[0]*s);h=Math.round(d[1]*s)}
 return poser({type:'video',src,texte:nom||'Vidéo',l,h},p)}
function insererLien(u){u=String(u||'').trim();if(!/^https?:\/\/\S+$/i.test(u)){toast('Colle un lien qui commence par https://');return}
 if(AUDX.test(u.split(/[?#]/)[0]))return poser({type:'son',url:u,texte:'Son',l:720,h:130});
 return poser({type:'video',url:u,texte:D.ytId(u)?'Vidéo YouTube':/digiview/i.test(u)?'Vidéo Digiview':/vimeo/i.test(u)?'Vidéo Vimeo':'Vidéo',l:960,h:540})}
function popMedia(btn){const p=pop(btn,'ed-popm');
 p.innerHTML=`<div class="ed-pt">Vidéo ou son de l'ordinateur</div><button class="ed-txt ed-tout" data-m="f"><span class=ic-film></span> Choisir un fichier (mp4, webm, mp3, m4a…)</button>
  <div class="ed-pt" style="margin-top:14px">Ou un lien : YouTube, Digiview, Vimeo, fichier en ligne</div><div class="ed-lien"><input data-f="url" class="ed-ttx" placeholder="https://…" spellcheck="false" autocomplete="off"><button class="ed-txt" data-m="u"><span class=ic-link-2></span> Insérer</button></div>
  <small class="ed-note">Le fichier est copié dans le document (au-delà de 100 Mo, le Drive peut ralentir). Glisser un fichier sur la page marche aussi.</small>`;
 setTimeout(()=>{const i=$('input',p);i&&i.focus()},60);
 p.onclick=async e=>{const b=e.target.closest('[data-m]');if(!b)return;if(b.dataset.m=='u'){const v=$('input',p).value;fermerPop();insererLien(v);return}
  fermerPop();const fs=await choisirFichier('video/*,audio/*,.mp4,.webm,.mov,.m4v,.mp3,.m4a,.ogg,.wav',true);let q={x:W/2,y:H/2};for(const f of fs){await insererMedia(f,q);q={x:q.x+40,y:q.y+40}}}}
/* o fourni = changer la forme de l'objet sélectionné */
function popForme(btn,o){const p=pop(btn,'ed-popfo'),cur=o&&(o.forme||'rect');
 p.innerHTML=`<div class="ed-pt">${o?'Changer la forme':'Forme'}</div><div class="ed-fgr">${FORMES.map(([f,n])=>`<button data-fo="${f}" title="${n}"${cur==f?' class="ed-act"':''}>${vigForme(f)}<small>${n}</small></button>`).join('')}</div>
  <small class="ed-note">Maj en tirant un coin : proportions égales (cercle parfait, carré). Le losange jaune ajuste la forme.</small>`;
 p.onclick=e=>{const b=e.target.closest('[data-fo]');if(!b)return;fermerPop();const f=b.dataset.fo,li=LIGNES.test(f);
  if(o){if(f==cur)return;const s0=instant(),av=LIGNES.test(cur);o.forme=f;delete o.adj;if(f!='fleche')delete o.bouts;
   if(li!=av){const cx=o.x+o.l/2,cy=o.y+o.h/2;o.l=li?Math.max(o.l,320):Math.max(200,o.l);o.h=li?60:300;o.x=Math.round(cx-o.l/2);o.y=Math.round(cy-o.h/2);if(li)o.epaisseur=+o.epaisseur||8}
   avant(s0);apres();refaire(o).then(()=>{majSel();majFmt()});return}
  const ca=/^(cercle|etoile|coeur|pentagone|hexagone|losange)$/.test(f),bu=/^bulle|pensee/.test(f);
  poser({type:'forme',forme:f,trait:'#1d2433',epaisseur:li?8:6,remplissage:bu?'#ffffff':'none',l:li?520:ca?360:f=='accolade'?140:440,h:li?60:ca?360:f=='accolade'?400:bu?260:300})}}
function nouveauCache(){const o=un();let p,l=600,h=260;
 if(o&&o.type!='titre'&&o.type!='cache'){p={x:o.x+o.l/2,y:o.y+o.h/2};l=Math.max(60,o.l+24);h=Math.max(40,o.h+24)}
 poser({type:'cache',couleur:'#8a94a6',effet:'fondu',l,h},p).then(()=>toast('<span class=ic-square-dashed></span> Cache : il se retire au clic pendant la présentation'))}
function popOutil(btn){const{TOOLS:TO,MENU:M}=outils(),p=pop(btn,'ed-popo');
 p.innerHTML=Object.entries(M).map(([c,ids])=>`<div class="ed-pt">${CATS[c]||c}</div><div class="ed-otl">${ids.filter(id=>TO[id]).map(id=>`<button data-ou="${id}">${TO[id].i}<span>${esc(TO[id].t)}</span></button>`).join('')}</div>`).join('')||'<div class="ed-pt">Aucun outil</div>';
 p.onclick=e=>{const b=e.target.closest('[data-ou]');if(!b)return;fermerPop();/* 13-12 : un outil posé est ouvert (ancré) par défaut ; « Bouton » reste possible dans la barre */const TT=outils().TOOLS[b.dataset.ou]||{},w=TT.w||560,h=TT.h||460,f=Math.min(1.2,1800/w,940/h);poser({type:'outil',outil:b.dataset.ou,mode:'ancre',l:Math.round(w*f),h:Math.round(h*f)})}}
function modeOutil(o,m){if((o.mode||'bouton')==m)return;const s0=instant(),cx=o.x+o.l/2,cy=o.y+o.h/2;o.mode=m;
 if(m=='ancre'){const TT=outils().TOOLS[o.outil]||{},w=TT.w||560,h=TT.h||460,f=Math.min(1.2,1800/w,940/h);o.l=Math.round(w*f);o.h=Math.round(h*f)}else{o.l=560;o.h=150}
 o.x=Math.round(cl(cx-o.l/2,0,Math.max(0,W-o.l)));o.y=Math.round(cl(cy-o.h/2,0,Math.max(0,H-o.h)));avant(s0);apres();refaire(o).then(()=>{majSel();majFmt()})}
function popDisposer(btn){if(!sel.length)return;const p=pop(btn,'ed-popd'),n=sel.length,b=(a,ic,t)=>`<button data-dz="${a}" title="${t}"><span class=ic-${ic}></span> ${t}</button>`;
 p.innerHTML=`<div class="ed-pt">Ordre</div><div class="ed-fdl">${b('premier','bring-to-front','Premier plan')}${b('arriere','send-to-back','Arrière-plan')}${b('avancer','arrow-up','Avancer')}${b('reculer','arrow-down','Reculer')}</div>
  <div class="ed-pt">Aligner ${n>1?'les objets sélectionnés':'sur la page'}</div><div class="ed-fdl ed-al3">${b('g','align-start-vertical','Gauche')}${b('cx','align-center-vertical','Centre')}${b('d','align-end-vertical','Droite')}${b('h','align-start-horizontal','Haut')}${b('cy','align-center-horizontal','Milieu')}${b('b','align-end-horizontal','Bas')}</div>`;
 p.onclick=e=>{const x=e.target.closest('[data-dz]');if(!x)return;const a=x.dataset.dz;/^(premier|arriere|avancer|reculer)$/.test(a)?ordreZ(a):aligner(a)}}
function ordreZ(a){finEdition();const S=new Set(sel);if(!S.size)return;const L=page().objets.slice().sort((x,y)=>(x.z||0)-(y.z||0));let R=L.slice();
 if(a=='premier')R=[...L.filter(o=>!S.has(o.id)),...L.filter(o=>S.has(o.id))];
 else if(a=='arriere')R=[...L.filter(o=>S.has(o.id)),...L.filter(o=>!S.has(o.id))];
 else if(a=='avancer'){for(let i=R.length-2;i>=0;i--)if(S.has(R[i].id)&&!S.has(R[i+1].id))[R[i],R[i+1]]=[R[i+1],R[i]]}
 else for(let i=1;i<R.length;i++)if(S.has(R[i].id)&&!S.has(R[i-1].id))[R[i],R[i-1]]=[R[i-1],R[i]];
 if(R.every((o,i)=>o===L[i]&&(o.z||0)==i+1))return;const s0=instant();R.forEach((o,i)=>o.z=i+1);avant(s0);apres();
 R.forEach(o=>{const e=ELS.get(o.id);if(e)e.style.zIndex=o.z+1});ordre()}
function aligner(a){finEdition();const L=sel.map(obj).filter(o=>o&&!o.verrou);if(!L.length){toast('<span class=ic-lock></span> Objet verrouillé');return}
 const bb=o=>{const r=(o.rot||0)*Math.PI/180,c=Math.abs(Math.cos(r)),s2=Math.abs(Math.sin(r)),w=o.l*c+o.h*s2,h=o.l*s2+o.h*c,cx=o.x+o.l/2,cy=o.y+o.h/2;return{x1:cx-w/2,y1:cy-h/2,x2:cx+w/2,y2:cy+h/2}};
 const B=sel.length>1?sel.map(obj).filter(Boolean).map(bb).reduce((A,q)=>({x1:Math.min(A.x1,q.x1),y1:Math.min(A.y1,q.y1),x2:Math.max(A.x2,q.x2),y2:Math.max(A.y2,q.y2)})):{x1:0,y1:0,x2:W,y2:H};
 const s0=instant();L.forEach(o=>{const q=bb(o);let dx=0,dy=0;if(a=='g')dx=B.x1-q.x1;if(a=='d')dx=B.x2-q.x2;if(a=='cx')dx=(B.x1+B.x2-q.x1-q.x2)/2;if(a=='h')dy=B.y1-q.y1;if(a=='b')dy=B.y2-q.y2;if(a=='cy')dy=(B.y1+B.y2-q.y1-q.y2)/2;
  o.x=Math.round(o.x+dx);o.y=Math.round(o.y+dy);geo(o)});if(instant()!=s0){avant(s0);apres();majSel()}}

/* ================= menu du clic droit (remplace la roue de l'outil dans l'éditeur) ================= */
function menuContexte(ev){ev.preventDefault();if(!doc)return;fermerPop();
 const p0=pt(ev),el=ev.target.closest('.ed-objs .ed-o'),id=el&&el.dataset.id;
 if(id&&id!=edId){if(edId)finEdition();if(!sel.includes(id))choisir([id])}else if(!id){if(edId)finEdition();if(sel.length)choisir([])}
 const n=sel.length,o=un(),v=n&&sel.map(obj).filter(Boolean).every(x=>x.verrou),b=(a,ic,t,k)=>`<button data-cx="${a}"><span class=ic-${ic}></span><span>${t}</span>${k?`<small>${k}</small>`:''}</button>`;
 const P=pop({getBoundingClientRect:()=>({bottom:ev.clientY-6,left:ev.clientX})},'ed-popx');
 P.innerHTML=n?[
   o&&o.type=='texte'?b('ecrire','text-cursor-input','Modifier le texte','Entrée'):'',o&&o.type=='titre'?b('ecrire','text-cursor-input','Modifier le titre','Entrée'):'',o&&o.type=='forme'&&!D.sansTexte(o.forme)?b('ecrire','text-cursor-input','Écrire dans la forme','Entrée'):'',o&&o.type=='tableau'?b('ecrire','text-cursor-input','Remplir le tableau','Entrée'):'',
   o&&o.type=='image'?b('rogner','crop','Rogner'):'',
   b('couper','scissors','Couper','Ctrl+X'),b('copier','clipboard-copy','Copier','Ctrl+C'),b('coller','clipboard-paste','Coller','Ctrl+V'),b('dupl','copy-plus','Dupliquer','Ctrl+D'),
   '<hr>',b('premier','bring-to-front','Premier plan'),b('arriere','send-to-back','Arrière-plan'),b('verrou',v?'lock-open':'lock',v?'Déverrouiller':'Verrouiller'),
   '<hr>',b('suppr','trash-2','Supprimer','Suppr')].join('')
  :[b('coller','clipboard-paste','Coller','Ctrl+V'),b('texte','type','Texte ici'),b('tout','square-pen','Tout sélectionner','Ctrl+A'),'<hr>',b('fond','paint-bucket','Fond de la page…')].join('');
 /* garder la bulle dans l'écran */
 P.style.top=ev.clientY+2+'px';P.style.left=ev.clientX+2+'px';const r=P.getBoundingClientRect();if(r.bottom>innerHeight-8)P.style.top=Math.max(8,ev.clientY-r.height-2)+'px';if(r.right>innerWidth-8)P.style.left=Math.max(8,ev.clientX-r.width-2)+'px';
 P.onclick=async e=>{const x=e.target.closest('[data-cx]');if(!x)return;const a=x.dataset.cx;fermerPop();const o2=un();
  switch(a){case'ecrire':return o2&&(o2.type=='titre'?editerTitre(o2):o2.type=='forme'?editerForme(o2):o2.type=='tableau'?editerTableau(o2):commencerEdition(o2));case'rogner':if(o2&&!o2.verrou){rogne=true;majSel();majFmt()}return;
   case'couper':return copier(true);case'copier':return copier();case'coller':return coller();case'dupl':return dupliquer();
   case'premier':case'arriere':return ordreZ(a);case'verrou':return verrou();case'suppr':return supprimer();
   case'texte':return nouveauTexte('',p0);case'tout':return choisir(page().objets.map(y=>y.id));case'fond':return popFond($('[data-a=fond]',E)||x)}}}
document.addEventListener('contextmenu',e=>{if(ouvert()&&e.target.closest&&e.target.closest('.ed-scene')&&!e.target.closest('[contenteditable="true"],input,textarea'))menuContexte(e)});


/* 13-12 : bulles de couleur de la barre des formes */
document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('.ed-cpb');const ins=e.target.closest&&e.target.closest('.ed-cpc');
 document.querySelectorAll('.ed-kpop.open').forEach(p=>{if(!(b&&p.contains(b))&&!(ins&&p.contains(ins)))p.classList.remove('open')});
 if(b){e.preventDefault();b.parentNode.classList.toggle('open')}},true);
/* ================= accès ================= */
window._edit={raster,importer,famille,polices:{dossier:dossierPolices,recharger:chargerPolices,fichier:f=>PFICH.get(f),liste:()=>PERSO,choisir:choisirPolices},ouvrir,fermer,sauver,etat:()=>doc&&{parts:doc.parts,page:pi+1,sel:[...sel],dirty}};
})();
