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
const POLICES=[['','Hyperlegible'],['Verdana','Verdana'],['Arial','Arial'],['Georgia','Georgia'],['Comic Sans MS','Comic Sans'],['Courier New','Courier']];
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
  <span class="ed-sep"></span>${b('texte','type','Texte','Ajouter une zone de texte')}${b('titre','heading','Titre','Ajouter une barre de titre')}${b('image','image-plus','Image','Insérer une image (fichier)')}${b('capture','camera','Capture','Insérer une capture')}${b('media','film','Média','Insérer une vidéo ou un son (fichier ou lien)')}${b('forme','shapes','Forme','Insérer une forme')}${b('cache','square-dashed','Cache','Insérer un cache à révéler (couvre l\'objet sélectionné)')}${b('outil','toolbox','Outil','Insérer un outil (bouton ou ancré)')}${b('fond','grid-3x3','Fond','Fond de la page')}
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
 E.addEventListener('pointerdown',e=>{if(POP&&!POP.contains(e.target)&&!e.target.closest('[data-a=fond],[data-a=capture],[data-a=media],[data-a=forme],[data-a=outil],[data-a=disposer]'))fermerPop()},true);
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
 if(o.type=='image'){const i=$('img',e),r=o.rognage||[0,0,1,1];if(i){i.style.left=-r[0]/r[2]*100+'%';i.style.top=-r[1]/r[3]*100+'%';i.style.width=100/r[2]+'%';i.style.height=100/r[3]+'%'}}}

/* ---- sélection : cadres et poignées (dans le repère 1920 × 1080, poignées à taille constante via --ik) ---- */
const HD={nw:[-1,-1],n:[0,-1],ne:[1,-1],e:[1,0],se:[1,1],s:[0,1],sw:[-1,1],w:[-1,0]};
function majSel(){const S=$('.ed-sels',E);if(!S)return;S.replaceChildren();
 for(const id of sel){const o=obj(id);if(!o)continue;const b=document.createElement('div');b.className='ed-sb'+(o.verrou?' ed-vr':'')+(id==edId?' ed-sbe':'');b.dataset.id=id;
  b.style.cssText=`left:${o.x}px;top:${o.y}px;width:${o.l}px;height:${o.h}px;${o.rot?`transform:rotate(${o.rot}deg)`:''}`;
  if(rogne&&o.type=='image'&&sel.length==1){const r=o.rognage||[0,0,1,1],Fw=o.l/r[2],Fh=o.h/r[3],i=document.createElement('img');i.className='ed-fant';i.src=($('img',ELS.get(id))||{}).src||'';
   i.style.cssText=`left:${-r[0]*Fw}px;top:${-r[1]*Fh}px;width:${Fw}px;height:${Fh}px`;b.appendChild(i);b.classList.add('ed-rg')}
  if(o.verrou)b.insertAdjacentHTML('beforeend','<span class="ed-cad"><span class=ic-lock></span></span>');
  else if(sel.length==1&&id!=edId){b.insertAdjacentHTML('beforeend',Object.keys(HD).map(h=>`<span class="ed-h ed-h-${h}" data-h="${h}"></span>`).join('')+(rogne?'':'<span class="ed-hr" data-h="rot"><span class=ic-rotate-cw></span></span>'));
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
 if(!FCSS.has('')){let x='';for(const sh of document.styleSheets){let rs;try{rs=sh.cssRules}catch(e){continue}for(const r of rs)if(r instanceof CSSFontFaceRule&&/Hyperlegible/.test(r.style.getPropertyValue('font-family')))x+=r.cssText}FCSS.set('',x)}
 t+=FCSS.get('');
 for(const f of new Set((p.objets||[]).map(o=>famille(o.police)).filter(f=>PFICH.has(f)))){
  if(!FCSS.has(f))FCSS.set(f,(async()=>{try{const fl=await PFICH.get(f).getFile(),x=fl.name.split('.').pop().toLowerCase();return`@font-face{font-family:"${f}";src:url(data:font/${x=='otf'?'otf':x=='ttf'?'ttf':x};base64,${b64(await fl.arrayBuffer())})}`}catch(e){return''}})());
  t+=await FCSS.get(f)}
 return t}
const IMC=new Map();const img=u=>{if(!u)return Promise.resolve(null);if(!IMC.has(u))IMC.set(u,new Promise(r=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u}));return IMC.get(u)};
/* opt.exp (export PDF) : sans les caches, outils ancrés dessinés comme des boutons, polices intégrées au SVG ; opt.noExt : sans vignette YouTube */
async function raster(d,p,w,opt){opt=opt||{};const h=Math.round(w*H/W),c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),s=w/W;
 await D.dessinerFond(g,p.fond,w,h,d);const fo=await foOk(),fc=opt.exp?await cssPolices(p):'';
 for(let o of(p.objets||[]).slice().sort((a,b)=>(a.z||0)-(b.z||0))){if(opt.exp&&o.type=='cache')continue;if(opt.exp&&o.type=='outil'&&o.mode=='ancre')o={...o,mode:'bouton'};g.save();g.translate((o.x+o.l/2)*s,(o.y+o.h/2)*s);if(o.rot)g.rotate(o.rot*Math.PI/180);g.translate(-o.l/2*s,-o.h/2*s);
  try{if(o.type=='image'){const i=await img(await D.mediaUrl(d,o.src||o.url));if(i){const r=o.rognage||[0,0,1,1],nw=i.naturalWidth,nh=i.naturalHeight;g.drawImage(i,r[0]*nw,r[1]*nh,r[2]*nw,r[3]*nh,0,0,o.l*s,o.h*s)}}
   else if(o.type=='cache'){g.fillStyle=o.couleur||'#8a94a6';g.fillRect(0,0,o.l*s,o.h*s)}
   else if(o.type=='video'){const L=o.l*s,Hh=o.h*s;g.fillStyle='#111';g.fillRect(0,0,L,Hh);const y=!opt.noExt&&D.ytId(o.url),i=y?await img('https://i.ytimg.com/vi/'+y+'/hqdefault.jpg'):null;
    if(i){const f=Math.max(L/i.naturalWidth,Hh/i.naturalHeight);g.drawImage(i,(L-i.naturalWidth*f)/2,(Hh-i.naturalHeight*f)/2,i.naturalWidth*f,i.naturalHeight*f)}
    const m=Math.min(L,Hh)*.16,cx=L/2,cy=Hh/2;g.fillStyle='rgba(0,0,0,.55)';g.beginPath();g.arc(cx,cy,m*1.25,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(cx-m*.4,cy-m*.6);g.lineTo(cx+m*.65,cy);g.lineTo(cx-m*.4,cy+m*.6);g.fill();
    if(opt.exp&&o.texte){const fs=Math.max(12,Math.min(Hh*.09,36*s));g.font=`700 ${fs}px Hyperlegible,Verdana,sans-serif`;g.textAlign='center';g.textBaseline='bottom';g.fillText(String(o.texte).slice(0,80),L/2,Hh-fs*.6,L*.92)}}
   else if(fo){const e=await D.objetEl(o,d,false);e.style.left=e.style.top='0';e.style.transform='none';
    /* m = débord (pointe des bulles hors du cadre) */const m=o.type=='forme'?D.formeGeo(o).deb:0,L2=o.l+2*m,H2=o.h+2*m;
    const x=`<svg xmlns="http://www.w3.org/2000/svg" width="${L2}" height="${H2}"><foreignObject width="${L2}" height="${H2}"><div xmlns="http://www.w3.org/1999/xhtml" style="position:absolute;left:${m}px;top:${m}px;width:${o.l}px;height:${o.h}px"><style>${fc}${cssObjets()}</style>${new XMLSerializer().serializeToString(e)}</div></foreignObject></svg>`;
    const i=await svgImg(x);if(i)g.drawImage(i,-m*s,-m*s,L2*s,H2*s)}}catch(e){}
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
function pageAjout(){finEdition();const f=page().fond||{},n={id:uid('p'),fond:/^(blanc|seyes|quadrillage|couleur)$/.test(f.type)?{...f}:{type:'blanc'},objets:[]};avant();doc.data.pages.splice(pi+1,0,n);pi++;sel=[];apres([n.id]);rendrePage();cdf()}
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
   op=h.dataset.h=='rot'?{t:'rot',o,s,id:e.pointerId}:h.dataset.h=='adj'?{t:'adj',o,s,id:e.pointerId}:{t:'red',o,s,hx:HD[h.dataset.h][0],hy:HD[h.dataset.h][1],p0:p,id:e.pointerId};return}
  const el=e.target.closest('.ed-objs .ed-o'),id=el&&el.dataset.id;
  if(id&&id==edId)return;/* sélection de texte dans la zone en cours d'écriture */
  if(!id){if(edId)finEdition();choisir([]);return}
  e.preventDefault();const dbl=der.id==id&&Date.now()-der.t<420;der={t:Date.now(),id};
  if(dbl){const o=obj(id);if(o.type=='texte')return commencerEdition(o);if(o.type=='titre')return editerTitre(o);if(o.type=='forme'&&!D.sansTexte(o.forme))return editerForme(o);if(o.type=='image'&&!o.verrou){rogne=!rogne;majSel();majFmt();return}}
  if(e.shiftKey||e.ctrlKey){choisir(sel.includes(id)?sel.filter(x=>x!=id):[...sel,id]);return}
  const re=sel.length==1&&sel[0]==id;if(!sel.includes(id))choisir([id]);
  const L=sel.map(obj).filter(o=>o&&!o.verrou);if(L.length)op={t:'dep',L,s:L.map(o=>[o.x,o.y]),p0:p,id:e.pointerId,on:false,re}});
 addEventListener('pointermove',e=>{if(!op||e.pointerId!=op.id)return;const p=pt(e);
  if(op.t=='dep'){const dx=p.x-op.p0.x,dy=p.y-op.p0.y;if(!op.on){if(Math.hypot(dx,dy)*k<4)return;op.on=true;avant()}
   op.L.forEach((o,i)=>{o.x=Math.round(op.s[i][0]+dx);o.y=Math.round(op.s[i][1]+dy);geo(o)});majSel();return}
  if(!op.on){op.on=true;avant()}
  if(op.t=='rot'){const o=op.o,cx=o.x+o.l/2,cy=o.y+o.h/2;let a=Math.atan2(p.y-cy,p.x-cx)*180/Math.PI+90;a=((a%360)+540)%360-180;
   if(e.shiftKey)a=Math.round(a/15)*15;else{a=Math.round(a);for(const m of[-180,-90,0,90,180])if(Math.abs(a-m)<4)a=m}o.rot=a==-180?180:a;geo(o);majSel();return}
  if(op.t=='red'){redim(op,p,e.shiftKey);geo(op.o);majSel()}
  if(op.t=='adj'){const o=op.o,g=D.formeGeo(o);if(!g.adj)return;const a=(o.rot||0)*Math.PI/180,dx=p.x-(o.x+o.l/2),dy=p.y-(o.y+o.h/2);
   o.adj={...(o.adj||{}),...g.adj.set(dx*Math.cos(a)+dy*Math.sin(a)+o.l/2,-dx*Math.sin(a)+dy*Math.cos(a)+o.h/2)};const el=ELS.get(o.id),sv=el&&el.querySelector('svg');if(sv)sv.outerHTML=D.formeSvg(o);majSel()}});
 const fin=e=>{if(!op||e.pointerId!=op.id)return;const x=op;op=null;if(!x.on){/* 2e clic sur l'objet sélectionné : écrire dedans */if(x.re&&x.t=='dep'&&x.L.length==1){const o=x.L[0];if(o.type=='titre')editerTitre(o);else if(o.type=='forme'&&!D.sansTexte(o.forme))editerForme(o);else if(o.type=='texte')commencerEdition(o)}return}const L=x.L||[x.o];apres();L.forEach(o=>{if(o.type=='forme'||x.t=='red')refaire(o)});majFmt()};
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
 rogne=false;edId=o.id;edSnap=instant();edNew=false;sel=[o.id];e.contentEditable='true';e.classList.add('ed-ed');e.focus();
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
function syncTexte(o,e){o.html=D.nettoyer(e.innerHTML);const hh=Math.ceil(e.scrollHeight);if(hh>o.h){o.h=hh;e.style.height=hh+'px';majSel()}}
function finEdition(){if(!edId||!doc)return;
 if(edF){edF=false;const id=edId,o=obj(id),e=ELS.get(id),sp=e&&e.querySelector('.ed-ftt');edId=null;getSelection().removeAllRanges();if(e)e.classList.remove('ed-ed');
  if(o&&sp){const h=D.nettoyer(sp.innerHTML);if(sp.textContent.trim())o.html=h;else delete o.html}if(o){if(instant()!=edSnap){avant(edSnap);apres()}refaire(o)}edSnap=null;majSel();majFmt();majBoutons();return}
 if(edT){edT=false;const id=edId,o=obj(id),e=ELS.get(id),s2=e&&e.querySelector('.ed-tte');edId=null;getSelection().removeAllRanges();if(e)e.classList.remove('ed-ed');
  if(o){if(s2)o.texte=s2.textContent.replace(/\s+/g,' ').trim().slice(0,120);if(instant()!=edSnap){avant(edSnap);apres()}refaire(o)}edSnap=null;majSel();majFmt();majBoutons();return}const o=obj(edId),e=ELS.get(edId);const id=edId;edId=null;if(e){e.contentEditable='false';e.classList.remove('ed-ed');e.oninput=null}
 getSelection().removeAllRanges();if(!o){majSel();return}if(e)syncTexte(o,e);
 const vide=!(e?e.textContent:o.html||'').trim()&&!/<li/i.test(o.html||'');
 if(vide){page().objets=page().objets.filter(x=>x.id!=id);e&&e.remove();ELS.delete(id);sel=sel.filter(x=>x!=id)}
 if(vide&&edNew){HIST.pop();apres()}else if(instant()!=edSnap){avant(edSnap);apres()}edSnap=null;edNew=false;majSel();majFmt();majBoutons()}
function nouveauTexte(html,p){finEdition();const o={id:uid('o'),type:'texte',html:html||'',x:0,y:0,l:900,h:90,rot:0,z:zMax()+1,verrou:false,taille:48,couleur:'#1d2433',align:'left'};
 p=p||{x:W/2,y:H/2};o.x=Math.round(cl(p.x-o.l/2,0,W-o.l));o.y=Math.round(cl(p.y-o.h/2,0,H-o.h));avant();page().objets.push(o);apres();
 return D.objetEl(o,doc,false).then(e=>{$('.ed-objs',E).appendChild(e);ELS.set(o.id,e);sel=[o.id];if(!html){commencerEdition(o);edNew=true}else{const hh=e.scrollHeight;if(hh>o.h){o.h=hh;geo(o)}choisir([o.id])}})}
function nouveauTitre(){finEdition();const t=page().objets.find(o=>o.type=='titre');if(t){choisir([t.id]);toast('Cette page a déjà un titre');return}
 const prec=doc.data.pages.slice(0,pi).reverse().flatMap(p=>p.objets).find(o=>o.type=='titre');
 const o={id:uid('o'),type:'titre',matiere:prec?prec.matiere:'',texte:'',x:23,y:17,l:1874,h:91,rot:0,z:zMax()+1,verrou:false};avant();page().objets.push(o);apres();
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
 if(edId==o.id){const e=ELS.get(o.id);if(k2=='police')e.style.fontFamily=v||'';if(k2=='taille')e.style.fontSize=v+'px';if(k2=='couleur')e.style.color=v;if(k2=='align')e.style.textAlign=v;if(k2=='fondCouleur')e.style.background=v||'';syncTexte(o,e)}else refaire(o).then(majSel);majFmt()}

/* ---- barre de mise en forme ---- */
const sw=(f,c,on)=>`<button data-f="${f}" data-v="${c}" class="ed-sw${on?' ed-act':''}" title="${c||'Aucun'}" style="--c:${c||'transparent'}">${c?'':'<span class=ic-x></span>'}</button>`;
function majFmt(){if(!E)return;const F=$('.ed-fmt',E),o=un();
 const cbt=`<label class="ed-cb" title="Afficher la barre de titre (matière) sur cette page"><input type="checkbox" data-f="pgtitre"${doc&&page().objets.some(x=>x.type=='titre')?' checked':''}> Barre de titre</label><span class="ed-sep"></span>`;
 if(!o){F.innerHTML=cbt+`<span class="ed-aide">Page ${pi+1} / ${doc?doc.data.pages.length:1} — touche un objet pour le sélectionner, double-touche un texte pour l'écrire, glisse une image ici pour l'insérer.</span>`;return}
 const fb=(f,ic,t,on)=>`<button data-f="${f}"${on?' class="ed-act"':''} title="${t}"><span class=ic-${ic}></span></button>`,sep='<span class="ed-sep"></span>';
 if(o.type=='texte'){const t=+o.taille||48;
  const PP=[...POLICES,...PERSO.map(n=>['"'+n+'"',n])];if(o.police&&!PP.some(x=>x[0]==o.police))PP.push([o.police,o.police.replace(/"/g,'')+' (absente)']);
  F.innerHTML=`<select data-f="police" title="Police">${PP.map(([v,n],i)=>(i==POLICES.length?'<optgroup label="Mes polices">':'')+`<option value="${esc(v)}"${(o.police||'')==v?' selected':''} style="font-family:${esc(v||'Hyperlegible')}">${esc(n)}</option>`).join('')}${PERSO.length?'</optgroup>':''}<option value="__perso">${PERSO.length?'Changer le dossier des polices…':'Police personnalisée…'}</option></select>
   <span class="ed-grp">${fb('t-','minus','Plus petit')}<select data-f="taille" title="Taille">${[...new Set([...TAILLES,t])].sort((a,b)=>a-b).map(v=>`<option${v==t?' selected':''}>${v}</option>`).join('')}</select>${fb('t+','plus','Plus grand')}</span>${sep}
   ${fb('bold','bold','Gras')}${fb('italic','italic','Italique')}${fb('underline','underline','Souligné')}${sep}
   ${['left','center','right'].map(a=>fb('al:'+a,'align-'+a,{left:'À gauche',center:'Centré',right:'À droite'}[a],(o.align||'left')==a)).join('')}${fb('insertUnorderedList','list','Liste à puces')}${fb('insertOrderedList','list-ordered','Liste numérotée')}${sep}
   <span class="ed-lbl">Couleur</span>${COUL.map(c=>sw('col',c,(o.couleur||'#1d2433')==c)).join('')}<label class="ed-sw ed-plusc" title="Autre couleur"><span class=ic-palette></span><input type="color" data-f="colx" value="${o.couleur||'#1d2433'}"></label>${sep}
   <span class="ed-lbl">Fond</span>${FONDT.map(c=>sw('fdt',c,(o.fondCouleur||'')==c)).join('')}`}
 else if(o.type=='titre'){F.innerHTML=cbt+`<span class="ed-lbl">Matière</span><select data-f="mat"><option value="">(aucune)</option>${Object.entries(D.MATIERES).map(([k2,[n]])=>`<option value="${k2}"${o.matiere==k2?' selected':''}>${n}</option>`).join('')}</select>
   <span class="ed-lbl">Titre</span><input data-f="ttx" class="ed-ttx" value="${esc(o.texte||'')}" placeholder="Texte du titre" maxlength="120">${sep}${fmtTitre(o,fb,sep)}`}
 else if(o.type=='image'){const r=o.rognage||[0,0,1,1],rg=r.some((v,i)=>v!=(i<2?0:1));
  F.innerHTML=`${fb('rogner','crop','Rogner (ou double-touche l\'image)',rogne)}<span class="ed-lbl">${rogne?'Tire les poignées pour rogner, puis touche ailleurs.':'Rogner'}</span>${rg?`<button data-f="rraz" class="ed-txt" title="Rétablir l'image entière">Image entière</button>`:''}${sep}<span class="ed-lbl">${o.l} × ${o.h}</span>`}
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
  F.innerHTML=`<span class="ed-lbl">Outil</span><select data-f="otl">${Object.entries(M).map(([c,ids])=>`<optgroup label="${CATS[c]||c}">${ids.filter(id=>TO[id]).map(id=>`<option value="${id}"${o.outil==id?' selected':''}>${esc(TO[id].t)}</option>`).join('')}</optgroup>`).join('')}${TO[o.outil]?'':`<option selected>${esc(o.outil||'?')} (absent)</option>`}</select>${sep}
   <span class="ed-lbl">Mode</span><button data-f="om:bouton" class="ed-txt${anc?'':' ed-act'}" title="Une vignette qui ouvre la fenêtre de l'outil"><span class=ic-mouse-pointer-click></span> Bouton</button><button data-f="om:ancre" class="ed-txt${anc?' ed-act':''}" title="L'outil s'affiche dans ce rectangle dès l'arrivée sur la page"><span class=ic-anchor></span> Ancré</button>${sep}
   ${anc?`<span class="ed-aide">${GRAND.includes(o.outil)?'<span class=ic-triangle-alert></span> Outil prévu pour le plein écran : garde un grand rectangle.':'S\'ouvre à l\'arrivée sur la page, dans ce rectangle ; il reprend où il en était.'}</span>`
    :`<span class="ed-lbl">Libellé</span><input data-f="otx" class="ed-ttx ed-court" value="${esc(o.texte||'')}" placeholder="${esc(TO[o.outil]?TO[o.outil].t:'')}" maxlength="60">`}`}
 else F.innerHTML=`<span class="ed-aide">Objet</span>`}
/* titre : police, taille, gras/italique/souligné, alignement, couleur du texte, couleur de la barre (défaut = matière) */
function fmtTitre(o,fb,sep){const t=+o.taille||44,PP=[...POLICES,...PERSO.map(n=>['"'+n+'"',n])];if(o.police&&!PP.some(x=>x[0]==o.police))PP.push([o.police,o.police.replace(/"/g,'')+' (absente)']);
 const m=D.MATIERES[o.matiere],mc=m?m[1]:'#dfe4ea';
 return`<select data-f="police" title="Police du titre">${PP.map(([v,n])=>`<option value="${esc(v)}"${(o.police||'')==v?' selected':''} style="font-family:${esc(v||'Hyperlegible')}">${esc(n)}</option>`).join('')}<option value="__perso">${PERSO.length?'Changer le dossier des polices…':'Police personnalisée…'}</option></select>
  <span class="ed-grp">${fb('t-','minus','Plus petit')}<select data-f="taille" title="Taille">${[...new Set([...TAILLES,t])].sort((a,b)=>a-b).map(v=>`<option${v==t?' selected':''}>${v}</option>`).join('')}</select>${fb('t+','plus','Plus grand')}</span>${sep}
  ${fb('tb:gras','bold','Gras',o.gras!==false)}${fb('tb:italique','italic','Italique',!!o.italique)}${fb('tb:souligne','underline','Souligné',!!o.souligne)}${fb('tal:left','align-left','À gauche',o.align!='center')}${fb('tal:center','align-center','Centré',o.align=='center')}${sep}
  <span class="ed-lbl">Texte</span>${COUL.map(c=>sw('tco',c,(o.couleur||'#1d2433')==c)).join('')}<label class="ed-sw ed-plusc" title="Autre couleur"><span class=ic-palette></span><input type="color" data-f="tcx" value="${o.couleur||'#1d2433'}"></label>${sep}
  <span class="ed-lbl">Barre</span><button data-f="tfd" data-v="" class="ed-sw${o.fondCouleur?'':' ed-act'}" title="Couleur de la matière" style="--c:${mc}"><span class=ic-rotate-ccw></span></button>${FONDT.filter(Boolean).map(c=>sw('tfd',c,o.fondCouleur==c)).join('')}<label class="ed-sw ed-plusc" title="Autre couleur"><span class=ic-palette></span><input type="color" data-f="tfx" value="${o.fondCouleur||mc}"></label>`}
function fmtEvts(){const F=$('.ed-fmt',E);
 F.addEventListener('pointerdown',e=>{const s=getSelection();if(edId&&s.rangeCount&&ELS.get(edId)&&ELS.get(edId).contains(s.anchorNode))rng=s.getRangeAt(0).cloneRange();if(e.target.closest('button'))e.preventDefault()});
 F.addEventListener('click',e=>{const b=e.target.closest('button[data-f]');const o=un();if(!b||!o)return;const f=b.dataset.f,v=b.dataset.v;
  if(f=='t-'||f=='t+'){const t=+o.taille||(o.type=='titre'?44:o.type=='forme'?40:48),L=[...new Set([...TAILLES,t])].sort((a,c)=>a-c),i=L.indexOf(t);prop(o,'taille',L[cl(i+(f=='t+'?1:-1),0,L.length-1)]);return}
  if(/^(bold|italic|underline|insertUnorderedList|insertOrderedList)$/.test(f)){cmd(o,f);return}
  if(f.startsWith('al:')){prop(o,'align',f.slice(3));return}
  if(f=='col'){const s=getSelection();if(edId==o.id&&rng&&!rng.collapsed)cmd(o,'foreColor',v);else prop(o,'couleur',v);return}
  if(f=='fdt'){prop(o,'fondCouleur',v);return}
  if(f=='rogner'){rogne=!rogne;majSel();majFmt();return}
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
  if(f=='police'){if(t.value=='__perso'){t.value=o.police||'';choisirPolices().then(majFmt);return}prop(o,'police',t.value)}if(f=='taille')prop(o,'taille',+t.value);if(f=='mat')prop(o,'matiere',t.value);
  if(f=='colx'){if(edId==o.id&&rng&&!rng.collapsed)cmd(o,'foreColor',t.value);else prop(o,'couleur',t.value)}
  if(f=='ttx')prop(o,'texte',t.value.trim());if(f=='tcx')prop(o,'couleur',t.value);if(f=='tfx')prop(o,'fondCouleur',t.value);
  if(f=='ftrx')prop(o,'trait',t.value);if(f=='frmx')prop(o,'remplissage',t.value);if(f=='fep')prop(o,'epaisseur',+t.value);if(f=='ccox')prop(o,'couleur',t.value);
  if(f=='ctx'||f=='mtx'||f=='otx')prop(o,'texte',t.value.trim());if(f=='otl'&&outils().TOOLS[t.value]){const s0=instant();o.outil=t.value;delete o.icone;avant(s0);apres();refaire(o).then(()=>{majSel();majFmt()})}});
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
 const i=await img(await D.mediaUrl(doc,src));let w=i?i.naturalWidth:800,h=i?i.naturalHeight:600;const s=Math.min(1400/w,800/h,w<240?2:1);w=Math.round(w*s);h=Math.round(h*s);
 p=p||{x:W/2,y:H/2};const o={id:uid('o'),type:'image',src,x:Math.round(cl(p.x-w/2,0,Math.max(0,W-w))),y:Math.round(cl(p.y-h/2,0,Math.max(0,H-h))),l:w,h,rot:0,z:zMax()+1,verrou:false,rognage:[0,0,1,1]};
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
function copier(couper){if(!sel.length)return;finEdition();CLIP={objs:JSON.parse(JSON.stringify(sel.map(obj).filter(Boolean))),d:doc,page:page().id,n:0};toast(`<span class=ic-clipboard-copy></span> ${CLIP.objs.length>1?CLIP.objs.length+' objets copiés':'Objet copié'}`);if(couper)supprimer()}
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
  case'image':{const fs=await choisirFichier('image/*',true);let p={x:W/2,y:H/2};for(const f of fs){await insererImage(f,p);p={x:p.x+40,y:p.y+40}}return}
  case'capture':return POP&&POP.classList.contains('ed-cpc')?fermerPop():popCaptures(btn);
  case'fond':return POP&&POP.classList.contains('ed-popf')?fermerPop():popFond(btn);
  case'media':return POP&&POP.classList.contains('ed-popm')?fermerPop():popMedia(btn);
  case'forme':return POP&&POP.classList.contains('ed-popfo')?fermerPop():popForme(btn);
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
 if(e.key=='Enter'){const o=un();if(o&&o.type=='texte'){e.preventDefault();commencerEdition(o,true)}if(o&&o.type=='forme'&&!D.sansTexte(o.forme)){e.preventDefault();editerForme(o)}return}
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
   o&&o.type=='texte'?b('ecrire','text-cursor-input','Modifier le texte','Entrée'):'',o&&o.type=='titre'?b('ecrire','text-cursor-input','Modifier le titre','Entrée'):'',o&&o.type=='forme'&&!D.sansTexte(o.forme)?b('ecrire','text-cursor-input','Écrire dans la forme','Entrée'):'',
   o&&o.type=='image'?b('rogner','crop','Rogner'):'',
   b('couper','scissors','Couper','Ctrl+X'),b('copier','clipboard-copy','Copier','Ctrl+C'),b('coller','clipboard-paste','Coller','Ctrl+V'),b('dupl','copy-plus','Dupliquer','Ctrl+D'),
   '<hr>',b('premier','bring-to-front','Premier plan'),b('arriere','send-to-back','Arrière-plan'),b('verrou',v?'lock-open':'lock',v?'Déverrouiller':'Verrouiller'),
   '<hr>',b('suppr','trash-2','Supprimer','Suppr')].join('')
  :[b('coller','clipboard-paste','Coller','Ctrl+V'),b('texte','type','Texte ici'),b('tout','square-pen','Tout sélectionner','Ctrl+A'),'<hr>',b('fond','paint-bucket','Fond de la page…')].join('');
 /* garder la bulle dans l'écran */
 P.style.top=ev.clientY+2+'px';P.style.left=ev.clientX+2+'px';const r=P.getBoundingClientRect();if(r.bottom>innerHeight-8)P.style.top=Math.max(8,ev.clientY-r.height-2)+'px';if(r.right>innerWidth-8)P.style.left=Math.max(8,ev.clientX-r.width-2)+'px';
 P.onclick=async e=>{const x=e.target.closest('[data-cx]');if(!x)return;const a=x.dataset.cx;fermerPop();const o2=un();
  switch(a){case'ecrire':return o2&&(o2.type=='titre'?editerTitre(o2):o2.type=='forme'?editerForme(o2):commencerEdition(o2));case'rogner':if(o2&&!o2.verrou){rogne=true;majSel();majFmt()}return;
   case'couper':return copier(true);case'copier':return copier();case'coller':return coller();case'dupl':return dupliquer();
   case'premier':case'arriere':return ordreZ(a);case'verrou':return verrou();case'suppr':return supprimer();
   case'texte':return nouveauTexte('',p0);case'tout':return choisir(page().objets.map(y=>y.id));case'fond':return popFond($('[data-a=fond]',E)||x)}}}
document.addEventListener('contextmenu',e=>{if(ouvert()&&e.target.closest&&e.target.closest('.ed-scene')&&!e.target.closest('[contenteditable="true"],input,textarea'))menuContexte(e)});


/* 13-12 : bulles de couleur de la barre des formes */
document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('.ed-cpb');const ins=e.target.closest&&e.target.closest('.ed-cpc');
 document.querySelectorAll('.ed-kpop.open').forEach(p=>{if(!(b&&p.contains(b))&&!(ins&&p.contains(ins)))p.classList.remove('open')});
 if(b){e.preventDefault();b.parentNode.classList.toggle('open')}},true);
/* ================= accès ================= */
window._edit={raster,importer,famille,polices:{dossier:dossierPolices,recharger:chargerPolices,fichier:f=>PFICH.get(f),liste:()=>PERSO},ouvrir,fermer,sauver,etat:()=>doc&&{parts:doc.parts,page:pi+1,sel:[...sel],dirty}};
})();
