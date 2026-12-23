/* Documents TBI — lot 1 (13-12) : accès au dossier « Mes documents », mode Documents, rendu des pages en présentation.
   Format : un document = un dossier (document.json + medias\ + miniatures\). Repère des pages : 1920 × 1080.
   Classes CSS préfixées « ed- ». Utilise window.__tbi (exposé à la fin de tbi.js) et window.__tbiApp (app-pont.js). */
(function(){
const T=window.__tbi;if(!T)return;
const{toast,askYes,store,idb,esc}=T;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const APP=window.__tbiApp||null,FX=APP&&APP.fs;
const W=1920,H=1080,CORB='.corbeille',J30=30*864e5;
const MATIERES={francais:['Français','#A4C2F4'],maths:['Maths','#EA9999'],monde:['Questionner le monde','#B4A7D6'],histoire:['Histoire','#B4A7D6'],geographie:['Géographie','#B4A7D6'],sciences:['Sciences','#B4A7D6'],emc:['EMC','#B4A7D6'],arts:['Arts','#B6D7A8'],musique:['Musique','#B6D7A8'],anglais:['Anglais','#A2C4C9'],eps:['EPS','#D5A6BD']};
const nomPropre=s=>String(s||'').normalize('NFC').replace(/[^\p{L}\p{N} ._-]+/gu,' ').replace(/\s+/g,' ').replace(/^[ .]+|[ .]+$/g,'').slice(0,80);
const ici=()=>new Date().toISOString();
const uid=p=>p+Math.random().toString(36).slice(2,6)+Date.now().toString(36).slice(-3);

/* ================= fichiers (poignées compatibles File System Access) ================= */
let R=null;
async function racine(ask){
 if(R)return R;
 if(APP){R=await APP.dossier('documents');if(!R&&ask&&APP.choisir)R=await APP.choisir('documents',true);return R}
 if(!window.showDirectoryPicker)return null;
 let h=await idb('readonly',s=>s.get('docsDir'));
 if(h){let p='prompt';try{p=await h.queryPermission({mode:'readwrite'});if(p!='granted'&&ask)p=await h.requestPermission({mode:'readwrite'})}catch(e){}
  if(p=='granted'){R=h;return R}if(!ask)return null}
 if(!ask)return null;
 try{h=await showDirectoryPicker({id:'documents',mode:'readwrite'})}catch(e){return null}
 await idb('readwrite',s=>s.put(h,'docsDir'));R=h;return R}
const dirAt=async(parts,create)=>{let d=R;for(const n of parts)d=await d.getDirectoryHandle(n,{create:!!create});return d};
const existe=async(d,n)=>{try{await d.getDirectoryHandle(n);return'd'}catch(e){}try{await d.getFileHandle(n);return'f'}catch(e){}return null};
const lireTexte=async(d,n)=>{try{return await(await(await d.getFileHandle(n)).getFile()).text()}catch(e){return null}};
const ecrireF=async(d,n,data)=>{const w=await(await d.getFileHandle(n,{create:true})).createWritable();await w.write(data);await w.close()};
async function lister(d){const out=[];for await(const[n,h]of d.entries())out.push({n,h,d:h.kind=='directory'});return out}
async function copierRec(src,dstParent,nom){
 if(FX&&APP.chemin(src)){await FX.copier(src,dstParent,nom);return dstParent.getDirectoryHandle(nom)}
 const d=await dstParent.getDirectoryHandle(nom,{create:true});
 for(const e of await lister(src)){if(e.d)await copierRec(e.h,d,e.n);else await ecrireF(d,e.n,await e.h.getFile())}return d}
async function deplacer(parent,nom,dstParent,nom2){
 const src=await parent.getDirectoryHandle(nom);
 if(FX&&APP.chemin(src)){await FX.deplacer(src,dstParent,nom2);return}
 if(src.move){try{await src.move(dstParent,nom2);return}catch(e){}}
 await copierRec(src,dstParent,nom2);await parent.removeEntry(nom,{recursive:true})}
async function nomLibre(d,base){base=nomPropre(base)||'Sans titre';let n=base,i=2;while(await existe(d,n))n=base+' '+(i++);return n}

/* ================= arborescence ================= */
/* nœud : {n, parts:[…], doc:bool, kids:[…]} ; un dossier contenant document.json est un document */
async function arbre(){
 const top={n:R.name,parts:[],doc:false,kids:[]};
 if(FX&&APP.chemin(R)&&FX.arbre){const L=await FX.arbre(R,8);
  const bati=(list,node)=>{for(const e of list){if(!e.d||e.n.startsWith('.'))continue;const k={n:e.n,parts:[...node.parts,e.n],doc:!!(e.c||[]).some(x=>x.n=='document.json'&&!x.d),kids:[],mtime:e.mtime};
   if(!k.doc&&e.c)bati(e.c,k);node.kids.push(k)}};bati(L,top)}
 else{const f=async(d,node,prof)=>{for(const e of await lister(d)){if(!e.d||e.n.startsWith('.'))continue;const k={n:e.n,parts:[...node.parts,e.n],doc:!!await existe(e.h,'document.json'),kids:[]};
   if(!k.doc&&prof<8)await f(e.h,k,prof+1);node.kids.push(k)}};await f(R,top,0)}
 const tri=n=>{n.kids.sort((a,b)=>(a.doc-b.doc)||a.n.localeCompare(b.n,'fr',{numeric:true}));n.kids.forEach(tri)};tri(top);return top}

/* ================= document.json ================= */
const DOCS=new Map();/* chemin → {data, h} (cache de session) */
async function lireDoc(parts){const d=await dirAt(parts);const t=await lireTexte(d,'document.json');let data=null;try{data=JSON.parse(t)}catch(e){}
 if(!data||!Array.isArray(data.pages)){const b=await lireTexte(d,'document.bak.json');try{data=JSON.parse(b)}catch(e){}}
 if(!data||!Array.isArray(data.pages))throw new Error('document illisible');
 if(!data.pages.length)data.pages=[{id:uid('p'),fond:{type:'blanc'},objets:[]}];
 const o={data,h:d,parts};DOCS.set(parts.join('/'),o);return o}
async function ecrireDoc(d,data){data.modifie=ici();const ancien=await lireTexte(d,'document.json');if(ancien)await ecrireF(d,'document.bak.json',ancien);await ecrireF(d,'document.json',JSON.stringify(data,null,1))}
/* 13-12 : modèle par défaut = diapos actuelles (Index ressources diaporama, gen_diapo) : barre 0,35 po (50 px) collée en haut, 18 pt (36 px),
   diapo de titre 40 pt (80 px) centrée, police Lexia si elle est dans le dossier des polices (sinon Hyperlegible) */
const polDef=()=>{try{const L=(window._edit&&_edit.polices&&_edit.polices.liste())||[],n=L.find(x=>/^lexia/i.test(x));return n?'"'+n+'"':undefined}catch(e){return undefined}};
const BARRE={x:23,y:0,l:1877,h:50,taille:36},TITRE1={x:85,y:289,l:1746,h:504,taille:80};
const titreModele=(matiere,texte,grand,z)=>({id:uid('o'),type:'titre',matiere:matiere||'',texte:texte||'',...(grand?TITRE1:BARRE),...(grand?{align:'center'}:{}),police:polDef(),rot:0,z:z||1,verrou:false});
const nouveauDoc=titre=>({v:1,titre,cree:ici(),modifie:ici(),pages:[{id:uid('p'),fond:{type:'blanc'},objets:[titreModele('',titre,true)]}]});

/* ================= rendu d'une page ================= */
const URLS=new Map();
async function mediaUrl(doc,src){if(!src)return'';if(/^(https?:|data:|blob:)/.test(src))return src;
 const k=doc.parts.join('/')+'|'+src;if(URLS.has(k))return URLS.get(k);
 let u='';try{let d=doc.h;const a=src.split('/'),f=a.pop();for(const n of a)d=await d.getDirectoryHandle(n);const fh=await d.getFileHandle(f);
  u=FX&&APP.chemin(fh)?FX.url(fh):URL.createObjectURL(await fh.getFile())}catch(e){}
 URLS.set(k,u);return u}
async function mediaBlob(doc,src){if(!src)return'';const k='b|'+doc.parts.join('/')+'|'+src;if(URLS.has(k))return URLS.get(k);let u='';
 try{let d=doc.h;const a=src.split('/'),f=a.pop();for(const n of a)d=await d.getDirectoryHandle(n);u=URL.createObjectURL(await(await d.getFileHandle(f)).getFile())}catch(e){return mediaUrl(doc,src)}URLS.set(k,u);return u}
const IMGS=new Map();const chargerImg=u=>{if(IMGS.has(u))return IMGS.get(u);const p=new Promise(r=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});IMGS.set(u,p);return p};
const PDFS=new Map();
async function pdfDe(doc,src){const k=doc.parts.join('/')+'|'+src;if(!PDFS.has(k))PDFS.set(k,(async()=>{try{let d=doc.h;const a=src.split('/'),f=a.pop();for(const n of a)d=await d.getDirectoryHandle(n);
  const b=await(await(await d.getFileHandle(f)).getFile()).arrayBuffer();return await pdfjsLib.getDocument({data:b}).promise}catch(e){return null}})());return PDFS.get(k)}
/* 13-12 : objet image = page de PDF ; pdfRendu → canevas maître (page entière, largeur l px), en cache (30 derniers) */
const estPdf=src=>/\.pdf$/i.test(String(src||''));
const RENDUS=new Map();
async function pdfPages(doc,src){const p=await pdfDe(doc,src);return p?p.numPages:0}
function pdfRendu(doc,src,page,l){if(!window.pdfjsLib)return Promise.resolve(null);l=Math.max(64,Math.round(l/32)*32);
 const k=doc.parts.join('/')+'|'+src+'|'+(page||1)+'|'+l;if(RENDUS.has(k)){const v=RENDUS.get(k);RENDUS.delete(k);RENDUS.set(k,v);return v}
 const v=(async()=>{const p=await pdfDe(doc,src);if(!p)return null;try{const pg=await p.getPage(Math.max(1,Math.min(p.numPages,+page||1))),v0=pg.getViewport({scale:1}),vp=pg.getViewport({scale:l/v0.width}),c=document.createElement('canvas');
  c.width=Math.ceil(vp.width);c.height=Math.ceil(vp.height);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);await pg.render({canvasContext:g,viewport:vp}).promise;return c}catch(e){return null}})();
 RENDUS.set(k,v);while(RENDUS.size>30)RENDUS.delete(RENDUS.keys().next().value);return v}
async function pdfFormat(doc,src,page){const p=await pdfDe(doc,src);if(!p)return null;try{const v=(await p.getPage(Math.max(1,Math.min(p.numPages,+page||1)))).getViewport({scale:1});return{l:v.width,h:v.height,n:p.numPages}}catch(e){return null}}
/* fond : dessiné sur un canevas (qualité au zoom) ; carreau = taille du gros carreau (repère 1920) */
const carreau=f=>Math.max(16,Math.min(160,+(f&&f.carreau)||(f&&f.type=='seyes'?48:40)));
async function dessinerFond(g,fond,w,h,doc){fond=fond||{type:'blanc'};const k=w/W;
 g.save();g.setTransform(1,0,0,1,0,0);g.fillStyle=fond.type=='couleur'&&fond.valeur?fond.valeur:'#fff';g.fillRect(0,0,w,h);
 const ligne=(x1,y1,x2,y2,c,lw)=>{g.strokeStyle=c;g.lineWidth=Math.max(.5,lw*k);g.beginPath();g.moveTo(x1*k,y1*k);g.lineTo(x2*k,y2*k);g.stroke()};
 if(fond.type=='seyes'){const u=carreau(fond);for(let j=4;j*u/4<H;j++){const m=j%4==0;ligne(0,j*u/4,W,j*u/4,m?'#8fa9d8':'#c9d8f0',m?1.6:1)}for(let x=u*4;x<W;x+=u)ligne(x,0,x,H,'#c9b8e0',1.2);ligne(u*3,0,u*3,H,'#e57373',2)}
 else if(fond.type=='quadrillage'){const u=carreau(fond);for(let y=u;y<H;y+=u)ligne(0,y,W,y,'#c3cfdf',1.2);for(let x=u;x<W;x+=u)ligne(x,0,x,H,'#c3cfdf',1.2)}
 else if(fond.type=='image'&&fond.valeur){const i=await chargerImg(await mediaUrl(doc,fond.valeur));if(i){const s=Math.min(w/i.naturalWidth,h/i.naturalHeight),iw=i.naturalWidth*s,ih=i.naturalHeight*s;g.imageSmoothingQuality='high';g.drawImage(i,(w-iw)/2,(h-ih)/2,iw,ih)}}
 else if(fond.type=='pdf'&&fond.valeur&&window.pdfjsLib){const p=await pdfDe(doc,fond.valeur);if(p){try{const pg=await p.getPage(Math.max(1,Math.min(p.numPages,fond.page||1))),v0=pg.getViewport({scale:1}),s=Math.min(w/v0.width,h/v0.height),vw=v0.width*s,vh=v0.height*s;
   /* diaporamas exportés (Canva, PowerPoint) = grandes images : rendu 2× puis réduction lissée, sinon crénelage */
   let q=1;try{const O=pdfjsLib.OPS,ops=await pg.getOperatorList();if(ops.fnArray.some(f=>f==O.paintImageXObject||f==O.paintInlineImageXObject||f==O.paintImageXObjectRepeat))q=Math.max(1,Math.min(2,Math.sqrt(3.2e7/(vw*vh))))}catch(e){}
   const v=pg.getViewport({scale:s*q}),c=document.createElement('canvas');c.width=Math.ceil(v.width);c.height=Math.ceil(v.height);await pg.render({canvasContext:c.getContext('2d'),viewport:v}).promise;
   g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(c,(w-vw)/2,(h-vh)/2,vw,vh)}catch(e){}}}
 g.restore()}
/* texte : HTML restreint */
const OKT=new Set(['B','STRONG','I','EM','U','BR','UL','OL','LI','SPAN','DIV','P','SUP','SUB']);
function nettoyer(html){const d=new DOMParser().parseFromString('<div>'+String(html||'')+'</div>','text/html').body.firstChild;
 const f=n=>{for(const c of[...n.childNodes]){if(c.nodeType==3)continue;if(c.nodeType!=1||!OKT.has(c.tagName)){if(c.nodeType==1&&!/^(SCRIPT|STYLE|IFRAME|OBJECT)$/.test(c.tagName)){f(c);c.replaceWith(...c.childNodes)}else c.remove();continue}
  const st=c.style,col=st.color,fs=st.fontSize;for(const a of[...c.attributes])c.removeAttribute(a.name);if(c.tagName=='SPAN'){if(col)c.style.color=col;if(fs)c.style.fontSize=fs}f(c)}};f(d);return d.innerHTML}
/* 13-12 (points 7-8) : texte enrichi (interligne, espace entre paragraphes, marges, retrait des puces, alignement vertical)
   et ajustement automatique (réduction si le texte dépasse), calculés au rendu — rien n'est stocké d'autre que les réglages */
const VAL={milieu:.5,bas:1};
const margeT=o=>o.marge!=null&&o.marge!==''?+o.marge:8;
function styleTexte(e,o){const m=margeT(o);e.style.padding=`${m}px ${Math.round(m*1.5)}px`;e.style.lineHeight=o.interligne?String(+o.interligne):'';
 if(o.espace!=null&&+o.espace>0){e.classList.add('ed-espp');e.style.setProperty('--esp',(+o.espace)+'em')}else{e.classList.remove('ed-espp');e.style.removeProperty('--esp')}
 if(o.retrait!=null&&o.retrait!=='')e.style.setProperty('--ret',(+o.retrait)+'em');else e.style.removeProperty('--ret')}
/* lignes en ligne entre deux blocs → <div> (sinon pas d'espace entre la 1re ligne et la suivante) */
const BLOC=/^(DIV|P|UL|OL)$/;
function blocs(h){if(!/<(div|p|ul|ol)\b/i.test(h))return h;const d=new DOMParser().parseFromString('<div>'+h+'</div>','text/html').body.firstChild;let g=null;
 for(const n of[...d.childNodes]){if(n.nodeType==1&&BLOC.test(n.tagName)){g=null;continue}if(!g){if(n.nodeType==3&&!n.textContent.trim())continue;g=document.createElement('div');d.insertBefore(g,n)}g.appendChild(n)}
 d.querySelectorAll(':scope>div').forEach(x=>{const l=x.lastChild;if(l&&l.nodeName=='BR'&&x.childNodes.length>1)l.remove()});return d.innerHTML}
/* hauteur naturelle du contenu (px de mise en page, insensible au zoom) */
function hNat(e){const h0=e.style.height,ov=e.style.overflow;e.style.height='auto';e.style.overflow='hidden';const h=e.scrollHeight;e.style.height=h0;e.style.overflow=ov;return h}
/* 23-12 : réglage Lecture (police ou espacement changés) → le texte est réduit s'il déborde, sans rien enregistrer */
const lectDoc=o=>!!(window._lect&&window._lect.doc(o));
function ajusterTexte(e,o){if(!e||!o||o.type!='texte'||!e.isConnected)return;const va=VAL[o.valign]||0,ed0=e.isContentEditable,aj=!!o.ajuster||(!ed0&&lectDoc(o));
 const m=margeT(o),base=+o.taille||40,ed=e.isContentEditable;e.style.paddingTop=m+'px';
 e.querySelectorAll('span[data-fs]').forEach(x=>{x.style.fontSize=x.dataset.fs+'px';if(ed)delete x.dataset.fs});
 const sp=ed?[]:[...e.querySelectorAll('span')].filter(x=>/px$/.test(x.style.fontSize));sp.forEach(x=>{if(!x.dataset.fs)x.dataset.fs=parseFloat(x.style.fontSize)});
 const echelle=k=>{e.style.fontSize=(base*k)+'px';sp.forEach(x=>x.style.fontSize=(+x.dataset.fs*k)+'px')};echelle(1);
 if(!va&&!aj)return;let h=hNat(e);
 if(aj&&h>o.h+1){let a=.2,b=1;for(let i=0;i<8;i++){const k=(a+b)/2;echelle(k);if(hNat(e)<=o.h)a=k;else b=k}echelle(a);h=hNat(e)}
 if(va&&h<o.h)e.style.paddingTop=(m+Math.floor((o.h-h)*va))+'px'}
/* après insertion dans la page (et une fois les polices chargées) */
function ajusterPlus(e,o){if(!(o.valign||o.ajuster||lectDoc(o)))return;let n=0;const f=()=>{if(e.isConnected)ajusterTexte(e,o);else if(++n<20)requestAnimationFrame(f)};requestAnimationFrame(f);
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{if(e.isConnected&&!e.isContentEditable)ajusterTexte(e,o)})}
async function objetEl(o,doc,pres){
 const e=document.createElement('div');e.className='ed-o ed-'+o.type;e.dataset.id=o.id;
 e.style.cssText=`left:${+o.x||0}px;top:${+o.y||0}px;width:${+o.l||0}px;height:${+o.h||0}px;z-index:${(+o.z||0)+1};${o.rot?`transform:rotate(${+o.rot}deg);`:''}`;
 if(o.type=='texte'){const hx=nettoyer(o.html!=null?o.html:esc(o.texte||''));e.innerHTML=o.espace>0?blocs(hx):hx;styleTexte(e,o);ajusterPlus(e,o);e.style.fontFamily=o.police||'';e.style.fontSize=(+o.taille||40)+'px';{const es=window._lect&&window._lect.esp();if(es){e.style.letterSpacing=es[0]+'em';e.style.wordSpacing=es[1]+'em'}}if(o.couleur)e.style.color=o.couleur;e.style.textAlign=o.align||'left';if(o.fondCouleur)e.style.background=o.fondCouleur}
 else if(o.type=='titre'){const m=MATIERES[o.matiere];e.style.background=o.fondCouleur||(m?m[1]:'#dfe4ea');styleTitre(e,o);e.innerHTML=(m?`<u>${esc(o.libelle||m[0])}</u>`+(o.texte?'\u202f: ':''):'')+esc(o.texte||'')}
 else if(o.type=='image'&&estPdf(o.src)){const r=Array.isArray(o.rognage)?o.rognage:[0,0,1,1];
  /* page de PDF : rendu vectoriel pdf.js, 2× la taille affichée (net au zoom), plafonné à 24 Mpx */
  const Fw=o.l/r[2],Fh=o.h/r[3],q=Math.max(.5,Math.min(2,Math.sqrt(2.4e7/Math.max(1,Fw*Fh)))),m=await pdfRendu(doc,o.src,o.page,Fw*q);
  if(m){const c=document.createElement('canvas');c.width=m.width;c.height=m.height;c.getContext('2d').drawImage(m,0,0);c.style.cssText=`position:absolute;left:${-r[0]/r[2]*100}%;top:${-r[1]/r[3]*100}%;width:${100/r[2]}%;height:${100/r[3]}%`;e.appendChild(c)}
  else e.innerHTML='<span class="ed-manque"><span class=ic-file-text></span></span>';cadreImg(e,o)}
 else if(o.type=='image'){const u=await mediaUrl(doc,o.src||o.url);const r=Array.isArray(o.rognage)?o.rognage:[0,0,1,1];
  e.innerHTML=u?`<img src="${esc(u)}" alt="" draggable="false" style="left:${-r[0]/r[2]*100}%;top:${-r[1]/r[3]*100}%;width:${100/r[2]}%;height:${100/r[3]}%">`:'<span class="ed-manque"><span class=ic-image></span></span>';cadreImg(e,o)}
 else if(o.type=='forme')e.innerHTML=formeSvg(o)+formeTexte(o);
 else if(o.type=='tableau')e.innerHTML=tabHtml(o);
 else if(o.type=='cache'){e.style.background=o.couleur||'#8a94a6';if(o.texte)e.innerHTML=`<span class="ed-ctx">${esc(o.texte)}</span>`;
  if(pres){e.classList.add('ed-actif');e.onclick=ev=>{ev.stopPropagation();e.classList.add(o.effet=='glisser'?'ed-glisse':'ed-fondu')}}}
 else if(o.type=='outil'&&actDe(o.outil)){const A=actDe(o.outil);e.innerHTML=`<span class="ed-ob"><span class=ic-${A[1]}></span><b>${esc(o.texte||A[0])}</b></span>`;
   if(pres){e.classList.add('ed-actif');e.onclick=ev=>{ev.stopPropagation();if(A[2])T.page(A[2]);else dispatchEvent(new KeyboardEvent('keydown',{key:A[3]}))}}}
  else if(o.type=='outil'){const TT=outilsTBI()[o.outil],ic=o.icone||icDe(TT)||'wrench',nm=o.texte||(TT&&TT.t)||o.outil||'Outil';
  if(o.mode=='ancre'){if(!pres)e.innerHTML=`<div class="ed-anced"><span class=ic-${esc(ic)}></span><b>${esc(nm)}</b><small><span class=ic-anchor></span> Outil ancré : il s'affiche ici en présentation</small></div>`;else e.classList.add('ed-ancp')}
  else{e.innerHTML=`<span class="ed-ob"><span class=ic-${esc(ic)}></span><b>${esc(nm)}</b></span>`;if(pres){e.classList.add('ed-actif');e.onclick=ev=>{ev.stopPropagation();try{openTool(o.outil,o.params)}catch(x){toast('Outil introuvable')}}}}}
 else if(o.type=='video'||o.type=='son')await lecteur(e,o,doc,pres);
 return e}
/* ---- 13-12 (point 10) : bordure, ombre, coins arrondis d'une image (o.bordure couleur, o.bordEp px, o.ombre, o.arrondi px) ---- */
function cadreImg(e,o){const R=+o.arrondi||0;if(R)e.style.borderRadius=R+'px';if(o.ombre)e.style.boxShadow='0 10px 28px rgba(0,0,0,.35)';
 if(o.bordure){const i=document.createElement('i');i.className='ed-ibord';i.style.cssText=`position:absolute;inset:0;border:${+o.bordEp||6}px solid ${o.bordure};border-radius:${R}px;pointer-events:none;box-sizing:border-box`;e.appendChild(i)}}
/* ---- 13-12 (point 9) : objet tableau ----
   o.lignes = [[{t, cs (colspan), fond, gras}]], o.entete = nb de lignes d'en-tête (en gras, gardées par « Vider »),
   o.seps = colonnes (grille) suivies d'un trait épais, o.trait, o.epaisseur, o.taille, o.police, o.couleur */
const TC=(t,x)=>Object.assign({t},x||{}),TV=n=>Array.from({length:n},()=>TC(''));
const TABMOD={
 num:['Nombres entiers',()=>{const k=[['Classe des millions','#ffe0b2'],['Classe des mille','#c8e6c9'],['Classe des unités simples','#bbdefb']];
  return{entete:2,seps:[2,5],taille:36,l:1720,lignes:[k.map(([t,f])=>TC(t,{cs:3,fond:f})),k.flatMap(([t,f])=>['c','d','u'].map(x=>TC(x,{fond:f}))),TV(9),TV(9)]}}],
 dec:['Nombres décimaux',()=>({entete:2,seps:[2],taille:34,l:1640,lignes:[[TC('Partie entière',{cs:3,fond:'#bbdefb'}),TC('Partie décimale',{cs:3,fond:'#ffcdd2'})],
  ['centaines','dizaines','unités','dixièmes','centièmes','millièmes'].map((x,i)=>TC(x,{fond:i<3?'#bbdefb':'#ffcdd2'})),TV(6),TV(6)]})],
 lon:['Longueurs',()=>({entete:1,taille:40,l:1600,lignes:[['km','hm','dam','m','dm','cm','mm'].map(x=>TC(x,{fond:x=='m'?'#fff59d':'#eceff1'})),TV(7),TV(7)]})],
 mas:['Masses',()=>({entete:1,taille:40,l:1600,lignes:[['kg','hg','dag','g','dg','cg','mg'].map(x=>TC(x,{fond:x=='g'?'#fff59d':'#eceff1'})),TV(7),TV(7)]})],
 con:['Contenances',()=>({entete:1,taille:40,l:1440,lignes:[['hL','daL','L','dL','cL','mL'].map(x=>TC(x,{fond:x=='L'?'#fff59d':'#eceff1'})),TV(6),TV(6)]})],
 vide:['Tableau simple',()=>({entete:1,taille:40,l:1200,lignes:[TV(3).map(c=>({...c,fond:'#eceff1'})),TV(3),TV(3)]})]};
function tabModele(k){const m=(TABMOD[k]||TABMOD.vide)[1]();return{modele:k,...m,h:m.lignes.length*(m.taille>=40?100:96)}}
function tabCols(o){return Math.max(1,...tabGrille(o).flat().map(([a,n])=>a+n))}
/* 13-12 : largeurs des colonnes (o.largeurs) et hauteurs des lignes (o.hauteurs) en fractions ; absentes ou de mauvaise longueur = égales */
function tabFr(o){const N=tabCols(o),n=(o.lignes||[]).length||1,f=(a,k)=>{if(!Array.isArray(a)||a.length!=k||a.some(x=>!(x>0)))return Array(k).fill(1/k);const t=a.reduce((x,y)=>x+y,0);return a.map(x=>x/t)};return{c:f(o.largeurs,N),r:f(o.hauteurs,n)}}
/* 13-12 : bordures par case (c.bord = {h,b,g,d} : {s:'plein'|'tirets'|'points'|'double'|'aucun', c, e}).
   Chaque trait intérieur est dessiné par la case de gauche (côté d) ou du dessus (côté b) ; l'éditeur écrit les deux côtés voisins. */
const BST={plein:'solid',tirets:'dashed',points:'dotted',double:'double'};
/* grille : [colonne de départ, colspan, rowspan] de chaque case ; une case fusionnée vers le bas (rs) occupe les lignes suivantes, absentes de leurs tableaux */
function tabGrille(o){const occ=[];return(o.lignes||[]).map((r,i)=>{occ[i]=occ[i]||new Set();let g=0;return r.map(c=>{while(occ[i].has(g))g++;const a=g,cs=+c.cs||1,rs=+c.rs||1;
 for(let y=i;y<i+rs;y++){occ[y]=occ[y]||new Set();for(let x=a;x<a+cs;x++)occ[y].add(x)}g+=cs;return[a,cs,rs]})})}
/* matrice pleine : M[ligne][colonne] = {r, j} = case d'origine (ligne, index dans la ligne) */
function tabMatrice(o){const G=tabGrille(o),R=(o.lignes||[]).length,N=Math.max(1,...G.flat().map(([a,n])=>a+n)),M=Array.from({length:R},()=>Array(N).fill(null));
 G.forEach((row,i)=>row.forEach(([a,cs,rs],j)=>{for(let y=i;y<Math.min(R,i+rs);y++)for(let x=a;x<a+cs;x++)M[y][x]={r:i,j}}));return{M,R,N}}
function tabHtml(o,ed){const L=o.lignes||[],N=tabCols(o),ep=+o.epaisseur||3,tc=o.trait||'#1d2433',ne=+o.entete||0,S=new Set(o.seps||[]),F=tabFr(o),G=tabGrille(o);
 const tr=(b,def)=>{if(!b)return def;if(b.s=='aucun')return'0 none transparent';const e=+b.e||ep;return`${b.s=='double'?Math.max(6,e):e}px ${BST[b.s]||'solid'} ${b.c||tc}`};
 return`<table class="ed-tab" style="width:100%;height:100%;border-collapse:separate;border-spacing:0;table-layout:fixed;box-sizing:border-box;font-size:${+o.taille||36}px;${o.police?`font-family:${esc(o.police)};`:''}color:${o.couleur||'#1d2433'}"><colgroup>${F.c.map(x=>`<col style="width:${(x*100).toFixed(3)}%">`).join('')}</colgroup>${L.map((r,i)=>
  `<tr style="height:${(F.r[i]*100).toFixed(3)}%">${r.map((c,j)=>{const[g0,cs,rs]=G[i][j],g=g0+cs,sp=S.has(g-1)&&g<N,B=c.bord||{},d=`${ep}px solid ${tc}`;
   return`<td data-r="${i}" data-c="${j}"${cs>1?` colspan="${cs}"`:''}${rs>1?` rowspan="${rs}"`:''}${ed?' contenteditable="true" spellcheck="false"':''} style="border-right:${tr(B.d,sp?`${ep*2.5}px solid ${tc}`:d)};border-bottom:${tr(B.b,d)};${i==0?`border-top:${tr(B.h,d)};`:''}${g0==0?`border-left:${tr(B.g,d)};`:''}${c.fond?`background:${c.fond};`:''}text-align:center;vertical-align:middle;padding:2px 6px;overflow:hidden;line-height:1.1;overflow-wrap:anywhere;${i<ne||c.gras?'font-weight:700;':''}">${esc(c.t||'')}</td>`}).join('')}</tr>`).join('')}</table>`}
/* ---- titre : police, taille, couleur, gras/italique/souligné, alignement (la couleur de fond par défaut reste celle de la matière) ---- */
function styleTitre(e,o){const st=e.style;if(o.police)st.fontFamily=o.police;if(+o.taille)st.fontSize=+o.taille+'px';if(o.couleur)st.color=o.couleur;
 if(o.gras===false)st.fontWeight='400';if(o.italique)st.fontStyle='italic';if(o.souligne)st.textDecoration='underline';if(o.align=='center'){st.justifyContent='center';st.textAlign='center'}}
/* ---- formes : géométrie partagée (rendu, miniatures, export, poignées d'ajustement jaunes) ----
   o.adj = réglages de la forme (fractions ou px), o.tiret = plein|points|tirets, o.bouts = 'deux' (flèche double) */
const FORMES_D=[['rect','Rectangle'],['cercle','Cercle / ellipse'],['triangle','Triangle'],['losange','Losange'],['pentagone','Pentagone'],['hexagone','Hexagone'],
 ['etoile','Étoile'],['coeur','Cœur'],['nuage','Nuage'],['flechebloc','Flèche épaisse'],['bulle','Bulle'],['bulleovale','Bulle ovale'],['pensee','Bulle de pensée'],
 ['accolade','Accolade'],['ligne','Trait'],['fleche','Flèche']];
const FALIAS={circ:'cercle',ellipse:'cercle',line:'ligne',tri:'triangle'};
const r2=v=>Math.round(v*100)/100,bornes=(v,a,b)=>Math.max(a,Math.min(b,v));
function formeGeo(o){const s=+(o.epaisseur||o.ep||6),l=+o.l||1,h=+o.h||1,fm=FALIAS[o.forme]||o.forme||'rect',A=o.adj||{},i=s/2,x0=i,y0=i,x1=l-i,y1=h-i,
 w=Math.max(1,x1-x0),hh=Math.max(1,y1-y0),cx=l/2,cy=h/2,mn=Math.min(w,hh);
 const P=(pts,ferme=true)=>'M'+pts.map(p=>r2(p[0])+' '+r2(p[1])).join('L')+(ferme?'Z':''),pth=d=>`<path d="${d}"/>`;
 const STAR=[-.9511,-1,.9511,.809],mapS=([u,v])=>[x0+(u+.9511)/1.9022*w,y0+(v+1)/1.809*hh];
 const U=([u,v])=>[x0+u*w,y0+v*hh],C=(...a)=>a.map(p=>U(p).map(r2).join(' ')).join(' ');
 const queue=(d)=>{const p=A.p||d;return[x0+p[0]*w,y0+p[1]*hh]},setQ=(px,py)=>({p:[r2((px-x0)/w),r2((py-y0)/hh)].map(v=>bornes(v,-1.5,2.5))});
 let sh='',deco='',adj=null,plein=true,ext=[];
 switch(fm){
 case'cercle':sh=`<ellipse cx="${r2(cx)}" cy="${r2(cy)}" rx="${r2(Math.max(1,w/2))}" ry="${r2(Math.max(1,hh/2))}"/>`;break;
 case'triangle':{const a=A.a!=null?A.a:.5;sh=pth(P([[x0+a*w,y0],[x1,y1],[x0,y1]]));adj={x:x0+a*w,y:y0,set:(px)=>({a:r2(bornes((px-x0)/w,0,1))})};break}
 case'losange':sh=pth(P([[cx,y0],[x1,cy],[cx,y1],[x0,cy]]));break;
 case'pentagone':sh=pth(P([0,1,2,3,4].map(k=>mapS([Math.cos((k*72-90)*Math.PI/180),Math.sin((k*72-90)*Math.PI/180)]))));break;
 case'hexagone':{const c=(A.c!=null?A.c:.25)*w;sh=pth(P([[x0+c,y0],[x1-c,y0],[x1,cy],[x1-c,y1],[x0+c,y1],[x0,cy]]));adj={x:x0+c,y:y0,set:px=>({c:r2(bornes((px-x0)/w,0,.5))})};break}
 case'etoile':{const r=A.r!=null?A.r:.45,pts=[];for(let k=0;k<10;k++){const t=(k*36-90)*Math.PI/180,q=k%2?r:1;pts.push(mapS([q*Math.cos(t),q*Math.sin(t)]))}
  sh=pth(P(pts));const b=mapS([0,r]);adj={x:b[0],y:b[1],set:(px,py)=>({r:r2(bornes((py-y0)/hh*1.809-1,.12,.8))})};break}
 case'coeur':sh=pth(`M${C([.5,.24])}C${C([.5,.1],[.36,0],[.25,0])}C${C([.1,0],[0,.12],[0,.3])}C${C([0,.55],[.3,.74],[.5,1])}C${C([.7,.74],[1,.55],[1,.3])}C${C([1,.12],[.9,0],[.75,0])}C${C([.64,0],[.5,.1],[.5,.24])}Z`);break;
 case'nuage':sh=pth(nuage(cx,cy,w/2,hh/2));break;
 case'flechebloc':{const t=(A.t!=null?A.t:.4)*w,e=(A.e!=null?A.e:.5)*hh;sh=pth(P([[x0,cy-e/2],[x1-t,cy-e/2],[x1-t,y0],[x1,cy],[x1-t,y1],[x1-t,cy+e/2],[x0,cy+e/2]]));
  adj={x:x1-t,y:cy-e/2,set:(px,py)=>({t:r2(bornes((x1-px)/w,.05,1)),e:r2(bornes((cy-py)*2/hh,.05,1))})};break}
 case'accolade':{plein=false;/* 13-12 : horizontale (pointe en bas) si le cadre est plus large que haut ; courbes proportionnées à la profondeur */
  const hz=w>hh,Dp=hz?hh:w,Lg=hz?w:hh,c=Math.min(Dp*.6,Lg*.15),c2=c*.87,m=Lg/2,
   T=(d,t)=>hz?[x0+t,y1-d]:[x0+d,y0+t],Q=(...a)=>a.map(([d,t])=>T(d,t).map(r2).join(' ')).join(' ');
  sh=pth(`M${Q([Dp,0])}C${Q([Dp*.55,0],[Dp*.5,c*.27],[Dp*.5,c])}L${Q([Dp*.5,m-c2])}C${Q([Dp*.5,m-c2*.3],[Dp*.42,m],[0,m])}C${Q([Dp*.42,m],[Dp*.5,m+c2*.3],[Dp*.5,m+c2])}L${Q([Dp*.5,Lg-c])}C${Q([Dp*.5,Lg-c*.27],[Dp*.55,Lg],[Dp,Lg])}`);break}
 case'bulle':{const[tx,ty]=queue([.2,1.35]),r=mn*.16;sh=pth(bulleRect(x0,y0,x1,y1,r,tx,ty,mn*.22));ext=[[tx,ty]];adj={x:tx,y:ty,set:setQ};break}
 case'bulleovale':{const[tx,ty]=queue([.2,1.3]),rx=w/2,ry=hh/2,dx=(tx-cx)/rx,dy=(ty-cy)/ry;
  if(dx*dx+dy*dy<=1)sh=`<ellipse cx="${r2(cx)}" cy="${r2(cy)}" rx="${r2(rx)}" ry="${r2(ry)}"/>`;
  else{const th=Math.atan2(dy,dx),dl=.2,pt=a=>[cx+rx*Math.cos(a),cy+ry*Math.sin(a)].map(r2),b1=pt(th-dl),b2=pt(th+dl);sh=pth(`M${b1.join(' ')}L${r2(tx)} ${r2(ty)}L${b2.join(' ')}A${r2(rx)} ${r2(ry)} 0 1 1 ${b1.join(' ')}Z`)}
  ext=[[tx,ty]];adj={x:tx,y:ty,set:setQ};break}
 case'pensee':{const[tx,ty]=queue([.15,1.4]),ax=w/2,ay=hh/2;sh=pth(nuage(cx,cy,ax,ay));
  /* 13-12 : 3 bulles alignées du bord du nuage vers la poignée, toujours à l'extérieur, de la plus grosse à la plus petite */
  const th=Math.atan2((ty-cy)/ay,(tx-cx)/ax),ex=cx+ax*Math.cos(th),ey=cy+ay*Math.sin(th);let ux=tx-ex,uy=ty-ey,D=Math.hypot(ux,uy);
  const nx=ex-cx,ny=ey-cy,nl=Math.hypot(nx,ny)||1;if(D<1||(ux*nx+uy*ny)<0){ux=nx/nl;uy=ny/nl;D=0}else{ux/=D;uy/=D}
  const R=[.09,.065,.045].map(k=>Math.max(3,mn*k)),g=mn*.03,need=2*(R[0]+R[1]+R[2])+3*g,sp=Math.max(D,need)/need;let pos=g*sp;
  R.forEach(rr=>{pos+=rr*sp;const qx=ex+ux*pos,qy=ey+uy*pos;pos+=rr*sp+g*sp;sh+=`<ellipse cx="${r2(qx)}" cy="${r2(qy)}" rx="${r2(rr)}" ry="${r2(rr)}"/>`;ext.push([qx-rr,qy-rr],[qx+rr,qy+rr])});
  adj={x:tx,y:ty,set:setQ};break}
 case'ligne':plein=false;sh=`<line x1="${r2(i)}" y1="${r2(cy)}" x2="${r2(l-i)}" y2="${r2(cy)}"/>`;break;
 case'fleche':{plein=false;const dbl=o.bouts=='deux',a=bornes(A.pa!=null?+A.pa:Math.min(l*.45,Math.max(s*4,22)),s*1.5,l*(dbl?.48:.95)),b=bornes(A.pb!=null?+A.pb:Math.min(h/2,Math.max(s*2.2,a*.5)),s*.8,h/2);
  sh=`<line x1="${r2(dbl?a*.6:i)}" y1="${r2(cy)}" x2="${r2(l-a*.6)}" y2="${r2(cy)}"/>`;
  deco=`<polygon points="${r2(l-a)},${r2(cy-b)} ${r2(l-i)},${r2(cy)} ${r2(l-a)},${r2(cy+b)}"/>`+(dbl?`<polygon points="${r2(a)},${r2(cy-b)} ${r2(i)},${r2(cy)} ${r2(a)},${r2(cy+b)}"/>`:'');
  adj={x:l-a,y:cy-b,set:(px,py)=>({pa:Math.round(bornes(l-px,s*1.5,l*(dbl?.48:.95))),pb:Math.round(bornes(cy-py,s*.8,h/2))})};break}
 default:{const r=typeof A.r=='number'?A.r*mn:o.arrondi?Math.min(l,h)/8:4;sh=`<rect x="${r2(x0)}" y="${r2(y0)}" width="${r2(w)}" height="${r2(hh)}" rx="${r2(r)}"/>`;
  adj={x:x0+Math.max(r,mn*.06),y:y0,set:px=>({r:r2(bornes((px-x0)/mn,0,.5))})}}}
 let deb=0;for(const[x,y]of ext)deb=Math.max(deb,-x,-y,x-l,y-h);deb=deb>0?Math.ceil(deb+s):0;
 return{sh,deco,adj,plein,deb,fm,s}}
/* texte dans la forme : zone intérieure (fractions gauche, haut, droite, bas), styles en ligne (rendu raster identique) */
const ZT={cercle:[.15,.15,.15,.15],bulleovale:[.15,.15,.15,.15],pensee:[.18,.2,.18,.2],nuage:[.2,.22,.2,.22],triangle:[.25,.42,.25,.06],losange:[.24,.24,.24,.24],
 pentagone:[.18,.26,.18,.1],etoile:[.3,.32,.3,.22],coeur:[.18,.14,.18,.3],flechebloc:[.04,.27,.22,.27],hexagone:[.12,.08,.12,.08]};
const sansTexte=fm=>/^(ligne|line|fleche|accolade)$/.test(FALIAS[fm]||fm||'rect');
function formeTexte(o,edit){if(sansTexte(o.forme)||(!o.html&&!edit))return'';const z=ZT[FALIAS[o.forme]||o.forme]||[.06,.06,.06,.06];
 return`<div class="ed-ftx" style="position:absolute;left:${z[0]*100}%;top:${z[1]*100}%;right:${z[2]*100}%;bottom:${z[3]*100}%;display:flex;flex-direction:column;justify-content:center;text-align:center;overflow:hidden;font-family:${esc(o.police||'Hyperlegible,Verdana,sans-serif')};font-size:${+o.taille||40}px;line-height:1.15;color:${esc(o.couleur||'#1d2433')};overflow-wrap:break-word"><div class="ed-ftt"${edit?' contenteditable="true" spellcheck="false" style="outline:none;min-height:1.15em"':''}>${nettoyer(o.html||'')}</div></div>`}
/* nuage : 8 bosses en arcs autour d'une ellipse (rx, ry) */
function nuage(cx,cy,rx,ry){/* 13-12 : bosses régulières (longueur d'arc égale) qui tiennent dans l'ellipse extérieure (rx, ry) quelle que soit la proportion */
 rx=Math.max(4,rx);ry=Math.max(4,ry);let b=Math.min(rx,ry)*.22,n=8,ix,iy;
 for(let it=0;it<4;it++){ix=Math.max(2,rx-b);iy=Math.max(2,ry-b);const Pe=Math.PI*(3*(ix+iy)-Math.sqrt((3*ix+iy)*(ix+3*iy)));n=Math.max(7,Math.min(18,Math.round(Pe/(Math.min(ix,iy)*.8))));b=Math.min(Math.min(rx,ry)*.45,.37*Pe/n)}
 const S=360,cum=[0];let pv=[cx,cy-iy];for(let k=1;k<=S;k++){const t=-Math.PI/2+k*2*Math.PI/S,p=[cx+ix*Math.cos(t),cy+iy*Math.sin(t)];cum.push(cum[k-1]+Math.hypot(p[0]-pv[0],p[1]-pv[1]));pv=p}
 const tot=cum[S],J=[0,.12,-.08,.1,-.12,.07,-.05,.11,-.09],at=L=>{L=((L%tot)+tot)%tot;let k=1;while(k<S&&cum[k]<L)k++;const f=(L-cum[k-1])/((cum[k]-cum[k-1])||1),t=-Math.PI/2+(k-1+f)*2*Math.PI/S;return[cx+ix*Math.cos(t),cy+iy*Math.sin(t)]};
 const pts=[];for(let k=0;k<n;k++)pts.push(at((k+J[k%J.length])*tot/n));
 let d='M'+pts[0].map(r2).join(' ');for(let k=1;k<=n;k++){const a=pts[k-1],q=pts[k%n],c=Math.hypot(q[0]-a[0],q[1]-a[1])*.52;d+=`A${r2(c)} ${r2(c)} 0 0 1 ${r2(q[0])} ${r2(q[1])}`}return d+'Z'}
/* bulle rectangulaire arrondie avec une pointe vers (tx, ty), insérée dans le côté le plus proche */
function bulleRect(x0,y0,x1,y1,r,tx,ty,bw){const w=x1-x0,h=y1-y0,dx=tx<x0?x0-tx:tx>x1?tx-x1:0,dy=ty<y0?y0-ty:ty>y1?ty-y1:0;
 const cote=!dx&&!dy?'':dy/h>=dx/w?(ty>y0+h/2?'b':'t'):(tx>x0+w/2?'r':'l');
 const n=(c,a,b)=>{const L=(c=='t'||c=='b'?w:h)-2*r,bb=Math.min(bw,L*.8),m=bornes(c=='t'||c=='b'?tx:ty,(c=='t'||c=='b'?x0:y0)+r+bb/2,(c=='t'||c=='b'?x1:y1)-r-bb/2);return cote==c?[m-bb/2,m+bb/2]:null};
 const T=r2,pt=(x,y)=>`L${T(x)} ${T(y)}`,arc=(x,y)=>`A${T(r)} ${T(r)} 0 0 1 ${T(x)} ${T(y)}`,q=`L${T(tx)} ${T(ty)}`;let d=`M${T(x0+r)} ${T(y0)}`,z;
 if(z=n('t'))d+=pt(z[0],y0)+q+pt(z[1],y0);d+=pt(x1-r,y0)+arc(x1,y0+r);
 if(z=n('r'))d+=pt(x1,z[0])+q+pt(x1,z[1]);d+=pt(x1,y1-r)+arc(x1-r,y1);
 if(z=n('b'))d+=pt(z[1],y1)+q+pt(z[0],y1);d+=pt(x0+r,y1)+arc(x0,y1-r);
 if(z=n('l'))d+=pt(x0,z[1])+q+pt(x0,z[0]);d+=pt(x0,y0+r)+arc(x0+r,y0);return d+'Z'}
/* SVG complet ; vignette = viewBox élargi au débord (pointe des bulles) */
function formeSvg(o,vignette){const g=formeGeo(o),s=g.s,c=o.trait||'#1d2433',f=g.plein?(o.remplissage||'none'):'none',l=+o.l||1,h=+o.h||1,t=o.tiret;
 const cap=t=='points'||(t!='tirets'&&(g.fm=='ligne'||g.fm=='fleche'))?'round':'butt',da=t=='points'?` stroke-dasharray="0 ${r2(s*2)}"`:t=='tirets'?` stroke-dasharray="${r2(s*3)} ${r2(s*2)}"`:'';
 const vb=vignette&&g.deb?`${-g.deb} ${-g.deb} ${l+2*g.deb} ${h+2*g.deb}`:`0 0 ${l} ${h}`;
 return`<svg width="100%" height="100%" viewBox="${vb}" preserveAspectRatio="${vignette?'xMidYMid meet':'none'}" fill="${esc(f)}" stroke="${esc(c)}" stroke-width="${s}" stroke-linejoin="round"><g stroke-linecap="${cap}"${da}>${g.sh}</g>${g.deco?`<g fill="${esc(c)}">${g.deco}</g>`:''}</svg>`}

/* ---- outils de tbi.js ---- */
const outilsTBI=()=>{try{return T.outils().TOOLS}catch(e){return{}}};
const icDe=TT=>{const m=TT&&String(TT.i||'').match(/ic-([a-z0-9-]+)/);return m&&m[1]};
/* ---- vidéo / son : lecteur sobre, lecture au clic ---- */
const ytId=u=>{const m=String(u||'').match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{6,})/);return m&&m[1]};
const fichierMedia=u=>/\.(mp4|webm|ogv|mov|m4v|mp3|ogg|oga|m4a|wav|aac|opus)(\?|#|$)/i.test(u||'');
function urlLecteur(u){const y=ytId(u);if(y)return'https://juannieve-hub.github.io/tableau-TBI/yt.html?v='+y;/* 13-12 : relais https (erreur YouTube 152-4) */const v=String(u||'').match(/vimeo\.com\/(?:video\/)?(\d+)/);if(v)return'https://player.vimeo.com/video/'+v[1]+'?autoplay=1';return u}
const temps=s=>{s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
/* 17-12 : boutons d'action (objet outil avec outil = @suivant, @prec ou @page:N) -> [libellé, icône, page, touche] */
function actDe(k){if(k=='@suivant')return['Diapo suivante','arrow-right',0,'ArrowRight'];if(k=='@prec')return['Diapo précédente','arrow-left',0,'ArrowLeft'];
 const m=/^@page:(\d+)$/.exec(k||'');return m&&+m[1]?['Diapo '+m[1],'arrow-right',+m[1]]:null}
async function lecteur(e,o,doc,pres){const son=o.type=='son',u=o.url||'',ext=u&&!fichierMedia(u),tt=esc(o.texte||(son?'Son':'Vidéo'));
 if(ext){/* YouTube, Digiview, Vimeo… : vignette puis lecteur intégré au clic */
  const y=ytId(u);e.classList.add('ed-vext');e.innerHTML=`${y?`<img class="ed-vim" src="https://i.ytimg.com/vi/${y}/hqdefault.jpg" alt="" draggable="false">`:''}<span class="ed-lect"><span class=ic-play></span></span><span class="ed-vti">${tt}</span>`;
  if(pres){e.classList.add('ed-actif');e.onclick=ev=>{ev.stopPropagation();if(e.querySelector('iframe'))return;e.innerHTML=`<iframe src="${esc(urlLecteur(u))}" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowfullscreen></iframe>`}}
  return}
 /* appli : vidéo/son locaux lus en blob (le protocole tbi:// ne gère pas les plages → impossible d'avancer) */
 const src=u||(pres&&FX?await mediaBlob(doc,o.src):await mediaUrl(doc,o.src));
 if(son)e.innerHTML=`<span class="ed-lbt"><span class=ic-play></span></span><span class="ed-lti">${tt}</span><span class="ed-ltm"></span><span class="ed-prog"><i></i></span>${src?`<audio preload="metadata" src="${esc(src)}"></audio>`:''}`;
 else e.innerHTML=src?`<video preload="metadata" playsinline src="${esc(src)}${pres?'':'#t=0.5'}"${pres?'':' muted'}></video><span class="ed-lect"><span class=ic-play></span></span><span class="ed-prog"><i></i></span>`:'<span class="ed-manque"><span class=ic-film></span></span>';
 if(!src||!pres)return;
 const m=e.querySelector('audio,video'),bar=e.querySelector('.ed-prog'),tm=e.querySelector('.ed-ltm');e.classList.add('ed-actif');
 const maj=()=>{const d=m.duration||0;bar.firstChild.style.width=(d?m.currentTime/d*100:0)+'%';if(tm)tm.textContent=d?temps(m.currentTime)+' / '+temps(d):''};
 m.addEventListener('timeupdate',maj);m.addEventListener('loadedmetadata',maj);
 const ib=e.querySelector('.ed-lbt'),ico=j=>{e.classList.toggle('ed-joue',j);if(ib)ib.innerHTML=`<span class=ic-${j?'pause':'play'}></span>`};m.addEventListener('play',()=>ico(true));m.addEventListener('pause',()=>ico(false));m.addEventListener('ended',()=>{ico(false);m.currentTime=0;maj()});
 m.addEventListener('error',()=>{e.classList.add('ed-err');toast('<span class=ic-triangle-alert></span> Média illisible')});
 e.onclick=ev=>{ev.stopPropagation();if(ev.target.closest('.ed-prog')){const r=bar.getBoundingClientRect();if(m.duration)m.currentTime=Math.max(0,Math.min(1,(ev.clientX-r.left)/r.width))*m.duration;return}
  if(m.paused){$$('#ed-calque audio,#ed-calque video').forEach(x=>{if(x!=m)x.pause()});m.play().catch(()=>toast('Lecture impossible'))}else m.pause()}}
/* page complète (objets en DOM, fond sur canevas) dans un conteneur 16:9 de largeur w */
async function pageEl(doc,page,w,pres){
 const box=document.createElement('div');box.className='ed-page';box.style.width=w+'px';box.style.height=w*H/W+'px';
 const c=document.createElement('canvas'),r=Math.min(2,devicePixelRatio||1);c.width=Math.round(w*r);c.height=Math.round(w*H/W*r);box.appendChild(c);
 const L=document.createElement('div');L.className='ed-objs';L.style.transform=`scale(${w/W})`;box.appendChild(L);
 await Promise.all([dessinerFond(c.getContext('2d'),page.fond,c.width,c.height,doc),
  ...(page.objets||[]).slice().sort((a,b)=>(a.z||0)-(b.z||0)).map(async o=>L.appendChild(await objetEl(o,doc,pres)))]);
 return box}

/* ================= présentation : le document remplace le diaporama PDF ================= */
let calque=null;
function prepCalque(){if(calque&&document.contains(calque))return calque;const sc=$('#sc');calque=document.createElement('div');calque.id='ed-calque';sc.parentNode.appendChild(calque);
 new ResizeObserver(()=>taille()).observe(sc);return calque}
function taille(){if(!calque)return;const sc=$('#sc'),w=parseFloat(sc.style.width)||sc.clientWidth,h=parseFloat(sc.style.height)||sc.clientHeight;calque.style.width=w+'px';calque.style.height=h+'px';const L=calque.firstChild;if(L)L.style.transform=`scale(${w/W})`}
let jeton=0;
const stopMedias=()=>{if(calque)calque.querySelectorAll('audio,video').forEach(m=>{try{m.pause()}catch(e){}})};
async function calquePage(doc,page){const L0=prepCalque(),t=++jeton,L=document.createElement('div');L.className='ed-objs';
 const els=await Promise.all((page.objets||[]).slice().sort((a,b)=>(a.z||0)-(b.z||0)).map(o=>objetEl(o,doc,true)));if(t!=jeton)return;
 els.forEach(e=>L.appendChild(e));stopMedias();L0.replaceChildren(L);L0._pg=doc.parts.join('/')+'|'+page.id;L0.style.display='';taille();ancrer(doc,page,L)}
const cacherCalque=()=>{jeton++;stopMedias();if(calque){calque.style.display='none';calque.replaceChildren();calque._pg=null}ancTout()};

/* ---- outils ancrés : fenêtre sans barre calée sur le rectangle de l'objet, ouverte à l'arrivée sur la page,
   cachée en la quittant (état gardé pendant la séance), au-dessus de l'encre comme les autres fenêtres ---- */
const ANC=new Map();let ancRaf=0;
function ancrer(doc,page,L){const ch=doc.parts.join('/'),vus=new Set(),TO=outilsTBI();
 for(const o of page.objets||[]){if(o.type!='outil'||o.mode!='ancre'||!TO[o.outil])continue;const k=ch+'|'+page.id+'|'+o.id+'|'+o.outil;vus.add(k);
  let x=ANC.get(k);if(!x||!x.w.isConnected){let w;try{w=(T.ouvrirOutil||openTool)(o.outil,o.params||undefined)}catch(er){toast('Outil introuvable : '+esc(o.outil));continue}if(!w)continue;w._arg=true;w.classList.add('ed-anc');x={w};ANC.set(k,x)}
  x.el=L.querySelector(`[data-id="${CSS.escape(o.id)}"]`);x.r=null;x.w.classList.remove('max','mn','ed-anc-off')}
 for(const[k,x]of ANC)if(!vus.has(k))cacherAnc(x);
 suivre()}
function cacherAnc(x){const w=x.w;if(w.classList.contains('ed-anc-off'))return;w.classList.add('ed-anc-off');x.r=null;
 try{if(w.classList.contains('wnav')&&w._mini&&w._mini.on())w._mini.tog()}catch(e){}w.querySelectorAll('audio,video').forEach(m=>{try{m.pause()}catch(e){}})}
function ancTout(){cancelAnimationFrame(ancRaf);for(const x of ANC.values())cacherAnc(x)}
function suivre(){cancelAnimationFrame(ancRaf);let n=0;
 for(const x of ANC.values()){const w=x.w;if(!w.isConnected||w.classList.contains('ed-anc-off'))continue;if(!x.el||!x.el.isConnected){cacherAnc(x);continue}n++;
  const r=x.el.getBoundingClientRect(),s=[r.left,r.top,r.width,r.height].map(Math.round).join();if(s!=x.r){x.r=s;placer(w,r)}}
 if(n)ancRaf=requestAnimationFrame(suivre)}
function placer(w,r){const st=w.style,TT=outilsTBI()[w._id]||{},imp=(k,v)=>st.setProperty(k,v,'important');
 imp('left',r.left+'px');imp('top',r.top+'px');imp('width',r.width+'px');imp('height',r.height+'px');st.visibility=r.width<8||r.height<8?'hidden':'';
 const z=Math.max(.35,Math.min(3,Math.min(r.width/(TT.w||560),r.height/(TT.h||460))));w._uf=z;st.setProperty('--z',(w._fa||1)*z)}
window._srcShow=(p)=>{const B=document.body.classList,v=!!(p&&p._doc);if(B.contains('ed-docpres')!=v)B.toggle('ed-docpres',v);if(!p||!p._doc)cacherCalque()};
new MutationObserver(()=>{const B=document.body.classList;if(!B.contains('xpdf')){cacherCalque();if(B.contains('ed-docpres'))B.remove('ed-docpres')}}).observe(document.body,{attributes:true,attributeFilter:['class']});
function source(doc){const P=doc.data.pages,ch=doc.parts.join('/');
 return{_doc:doc,numPages:P.length,_ik:n=>'doc:'+ch+':'+(P[n-1]||P[0]).id,destroy(){},
  getPage:async n=>{const page=P[n-1]||P[0];return{
   getViewport:({scale})=>({width:W*scale,height:H*scale,convertToViewportRectangle:r=>r}),
   getOperatorList:async()=>({fnArray:[]}),getAnnotations:async()=>[],
   render:({canvasContext:g,viewport:v})=>({promise:Promise.all([dessinerFond(g,page.fond,v.width,v.height,doc),calquePage(doc,page)])})}}}}
async function ouvrir(parts,n){let doc;try{doc=await lireDoc(parts)}catch(e){toast('<span class=ic-triangle-alert></span> Document illisible');return}
 fermer();T.ouvrirSrc(source(doc),'documents/'+parts.join('/'));if(n)T.page(n);setTimeout(()=>manquantes(doc),3000)}
/* 13-12 : miniatures manquantes ou périmées recréées (file d'attente, une page à la fois, sans bloquer l'affichage) */
const MQ=[],MQV=new Set();let mqRun=false;
function miniFond(doc,pages){for(const p of pages){const k=doc.parts.join('/')+'|'+p.id;if(MQV.has(k))continue;MQV.add(k);MQ.push([doc,p,k])}if(!mqRun)miniTourne()}
async function miniTourne(){mqRun=true;try{while(MQ.length){const[d,p,k]=MQ.shift();const E=window._edit;if(!E||!E.raster)break;
 try{const m=await d.h.getDirectoryHandle('miniatures',{create:true}),c=await E.raster(d,p,320),b=await new Promise(r=>c.toBlob(r,'image/jpeg',.82));if(b)await ecrireF(m,'p'+p.id+'.jpg',b)}catch(e){MQV.delete(k)}
 await new Promise(r=>setTimeout(r,60))}}finally{mqRun=false}}
async function manquantes(doc){let m=null;try{m=await doc.h.getDirectoryHandle('miniatures')}catch(e){}const L=[];
 for(const p of doc.data.pages){let ok=false;if(m)try{const f=await(await m.getFileHandle('p'+p.id+'.jpg')).getFile();ok=f.lastModified>=Date.parse(p.mod||doc.data.modifie||0)-5000}catch(e){}if(!ok)L.push(p)}
 if(L.length)miniFond(doc,L)}
/* 13-12 : document du jour = document dont le nom contient la date (ex. « Lundi 14 décembre 2026 »), le plus court si plusieurs */
async function duJour(t){if(!await racine(false))return null;let top;try{top=await arbre()}catch(e){return null}
 t=String(t).normalize('NFC').toLowerCase();const L=[];const f=n=>{for(const k of n.kids){if(k.doc){if(k.n.normalize('NFC').toLowerCase().includes(t))L.push(k)}else f(k)}};f(top);
 L.sort((a,b)=>a.n.length-b.n.length);return L.length?L[0].parts:null}

/* ================= mode Documents ================= */
let P=null,ARB=null,sel=null/* {parts,doc} */,vue=null/* parts du dossier ou du document affiché */,enCorb=false;
const taillePx=()=>Math.max(140,Math.min(460,+store.get('docsz',240)));
function construire(){
 P=document.createElement('div');P.id='ed-docs';
 P.innerHTML=`<div class="ed-bar"><b class="ed-tit"><span class=ic-library-big></span> Mes documents</b>
  <button data-a="dossier" title="Nouveau dossier"><span class=ic-folder-plus></span><i>Dossier</i></button>
  <button data-a="doc" title="Nouveau document"><span class=ic-file-plus></span><i>Document</i></button>
  <span class="ed-sep"></span>
  <button data-a="ouvrir" class="ed-s" title="Ouvrir le document"><span class=ic-presentation></span><i>Ouvrir</i></button>
  <button data-a="modifier" class="ed-s" title="Modifier le document"><span class=ic-file-pen-line></span><i>Modifier</i></button>
  <button data-a="renommer" class="ed-s" title="Renommer (ou double-clic sur le nom)"><span class=ic-square-pen></span><i>Renommer</i></button>
  <button data-a="dupliquer" class="ed-s" title="Dupliquer"><span class=ic-copy></span><i>Dupliquer</i></button>
  <button data-a="suppr" class="ed-s" title="Mettre à la corbeille"><span class=ic-trash-2></span><i>Supprimer</i></button>
  <span class="ed-sep"></span>
  <button data-a="importer" title="Importer un document (.zip), un PDF ou des images"><span class=ic-import></span><i>Importer</i></button>
  <button data-a="exporter" class="ed-s ed-sx" title="Exporter en PDF ou en .zip (pour un collègue)"><span class=ic-file-down></span><i>Exporter</i></button>
  <span class="ed-sep"></span>
  <button data-a="clavier" title="Clavier virtuel"><span class=ic-keyboard></span><i>Clavier</i></button>
  <label class="ed-zoom" title="Taille des miniatures"><span class=ic-image></span><input type="range" min="140" max="460" step="20"></label>
  <span class="ed-esp"></span>
  <button data-a="actu" title="Actualiser (fichiers modifiés ailleurs)"><span class=ic-refresh-cw></span><i>Actualiser</i></button>
  <button data-a="racine" title="Changer de dossier « Mes documents »"><span class=ic-folder-open></span><i>Emplacement</i></button>
  <button data-a="fermer" class="ed-x" title="Fermer"><span class=ic-x></span></button></div>
 <div class="ed-corps"><div class="ed-arbre"></div><div class="ed-droite"><div class="ed-fil"></div><div class="ed-grille"></div></div></div>`;
 document.body.appendChild(P);
 const z=$('.ed-zoom input',P);z.value=taillePx();z.oninput=()=>{store.set('docsz',+z.value);P.style.setProperty('--ed-v',z.value+'px')};P.style.setProperty('--ed-v',taillePx()+'px');
 $('.ed-bar',P).onclick=e=>{const b=e.target.closest('button');if(b)action(b.dataset.a,b)};
 P.addEventListener('keydown',e=>{if(e.key=='Escape'&&!e.target.matches('input')){e.stopPropagation();fermer()}
  if(e.key=='F2'&&sel){e.preventDefault();action('renommer')}if(e.key=='Delete'&&sel&&!e.target.matches('input')){action('suppr',$('[data-a=suppr]',P))}});
 glisser()}
async function afficher(){
 if(!P)construire();P.classList.add('ed-on');document.body.classList.add('ed-docs-on');
 if(!await racine(false)){$('.ed-arbre',P).innerHTML='';$('.ed-fil',P).innerHTML='';
  $('.ed-grille',P).innerHTML=!APP&&!window.showDirectoryPicker?`<div class="ed-vide"><span class=ic-monitor-play></span> Le mode Documents fonctionne dans l'application « Tableau TBI » (ou dans Chrome / Edge).</div>`
   :`<div class="ed-vide"><p>Choisis une fois le dossier où ranger tes documents.<br><small>Conseil : un dossier « Mes documents » dans un espace sauvegardé (cloud, clé USB…).</small></p><button class="ed-gros" data-a="racine"><span class=ic-folder-open></span> Choisir le dossier</button></div>`;
  $('.ed-grille [data-a]',P).onclick=()=>action('racine');return}
 corbeillePurge();await rafraichir()}
function fermer(){if(P){P.classList.remove('ed-on');document.body.classList.remove('ed-docs-on')}}
async function rafraichir(){try{ARB=await arbre()}catch(e){toast('Dossier inaccessible');R=null;return afficher()}
 if(vue&&!trouve(vue))vue=null;if(sel&&!trouve(sel.parts))sel=null;dessinerArbre();await dessinerDroite()}
const trouve=parts=>{let n=ARB;for(const p of parts){n=n&&n.kids.find(k=>k.n==p);if(!n)return null}return n};
const memeParts=(a,b)=>a&&b&&a.length==b.length&&a.every((x,i)=>x==b[i]);
function dessinerArbre(){const A=$('.ed-arbre',P),ouv=new Set(store.get('docsouv',[]));
 const li=(n,prof)=>{const k=n.parts.join('/'),o=ouv.has(k)||(vue&&vue.join('/').startsWith(k+'/'));
  return`<div class="ed-n${n.doc?' ed-nd':''}${vue&&memeParts(vue,n.parts)&&!enCorb?' ed-cur':''}${sel&&memeParts(sel.parts,n.parts)?' ed-sel':''}" data-p="${esc(k)}" style="--p:${prof}">
   ${!n.doc&&n.kids.length?`<button class="ed-tg" data-t="${esc(k)}"><span class=ic-chevron-${o?'down':'right'}></span></button>`:'<span class="ed-tg"></span>'}<span class=ic-${n.doc?'presentation':o?'folder-open':'folder'}></span><span class="ed-nm">${esc(n.n)}</span></div>`+(o&&!n.doc?n.kids.map(c=>li(c,prof+1)).join(''):'')};
 A.innerHTML=`<div class="ed-n ed-rac${!vue&&!enCorb?' ed-cur':''}" data-p="" style="--p:0"><span class="ed-tg"></span><span class=ic-library-big></span><span class="ed-nm">${esc(R.name)}</span></div>`+ARB.kids.map(n=>li(n,1)).join('')+
  `<div class="ed-n ed-corb${enCorb?' ed-cur':''}" data-c="1" style="--p:0"><span class="ed-tg"></span><span class=ic-trash-2></span><span class="ed-nm">Corbeille</span></div>`;
 A.onclick=e=>{const t=e.target.closest('[data-t]');if(t){e.stopPropagation();const s=new Set(store.get('docsouv',[]));s.has(t.dataset.t)?s.delete(t.dataset.t):s.add(t.dataset.t);store.set('docsouv',[...s]);dessinerArbre();return}
  const n=e.target.closest('.ed-n');if(!n)return;if(n.dataset.c){enCorb=true;sel=null;dessinerArbre();dessinerDroite();return}
  enCorb=false;const parts=n.dataset.p?n.dataset.p.split('/'):[],x=trouve(parts);vue=parts.length?parts:null;sel=parts.length&&x?{parts,doc:x.doc}:null;dessinerArbre();dessinerDroite()};
 A.ondblclick=e=>{const n=e.target.closest('.ed-n');if(!n||!n.dataset.p)return;if(e.target.closest('.ed-nm'))renommer(n.dataset.p.split('/'),$('.ed-nm',n))}}
function majBoutons(){$$('.ed-s',P).forEach(b=>b.disabled=!sel||enCorb||(/^(ouvrir|modifier)$/.test(b.dataset.a)&&!sel.doc));const im=$('[data-a=importer]',P);if(im)im.disabled=enCorb}
async function dessinerDroite(){majBoutons();const G=$('.ed-grille',P),F=$('.ed-fil',P),t=++dessinerDroite.t;
 if(enCorb)return dessinerCorbeille();
 const v=vue||[],n=trouve(v)||ARB;
 F.innerHTML=[`<button data-f="">${esc(R.name)}</button>`,...v.map((x,i)=>`<span class=ic-chevron-right></span><button data-f="${esc(v.slice(0,i+1).join('/'))}">${esc(x)}</button>`)].join('');
 F.onclick=e=>{const b=e.target.closest('[data-f]');if(!b)return;vue=b.dataset.f?b.dataset.f.split('/'):null;sel=vue?{parts:vue,doc:!!(trouve(vue)||{}).doc}:null;dessinerArbre();dessinerDroite()};
 if(n.doc){/* pages du document */let doc;try{doc=await lireDoc(v)}catch(e){G.innerHTML='<div class="ed-vide">Document illisible.</div>';return}if(t!=dessinerDroite.t)return;
  G.innerHTML='';G.className='ed-grille ed-pages';doc.data.pages.forEach((pg,i)=>{const c=document.createElement('div');c.className='ed-carte';c.dataset.i=i+1;c.title='Ouvrir à cette page (double-clic)';
   c.innerHTML=`<div class="ed-vig"></div><div class="ed-lg">Page ${i+1}</div>`;G.appendChild(c);vignette(doc,pg,$('.ed-vig',c))});
  G.onclick=e=>{const c=e.target.closest('.ed-carte');$$('.ed-carte',G).forEach(x=>x.classList.toggle('ed-sel',x==c))};
  G.ondblclick=e=>{const c=e.target.closest('.ed-carte');if(c)ouvrir(v,+c.dataset.i)};return}
 G.className='ed-grille';
 if(!n.kids.length){G.innerHTML=`<div class="ed-vide"><span class=ic-folder-open></span> Dossier vide.<br><small>Crée un document ou un dossier avec les boutons du haut.</small></div>`;return}
 G.innerHTML='';for(const k of n.kids){const c=document.createElement('div');c.className='ed-carte'+(k.doc?'':' ed-cd')+(sel&&memeParts(sel.parts,k.parts)?' ed-sel':'');c.dataset.p=k.parts.join('/');
  c.innerHTML=`<div class="ed-vig">${k.doc?'':'<span class=ic-folder></span>'}</div><div class="ed-lg"><span class="ed-nm">${esc(k.n)}</span>${k.doc?'<small class="ed-np"></small>':`<small>${k.kids.length} élément${k.kids.length>1?'s':''}</small>`}</div>`;G.appendChild(c);
  if(k.doc)lireDoc(k.parts).then(d=>{if(t!=dessinerDroite.t)return;$('.ed-np',c).textContent=d.data.pages.length+' page'+(d.data.pages.length>1?'s':'');vignette(d,d.data.pages[0],$('.ed-vig',c))}).catch(()=>{$('.ed-np',c).textContent='illisible'})}
 G.onclick=e=>{const c=e.target.closest('.ed-carte');if(!c)return;const parts=c.dataset.p.split('/');sel={parts,doc:!c.classList.contains('ed-cd')};$$('.ed-carte',G).forEach(x=>x.classList.toggle('ed-sel',x==c));dessinerArbre();majBoutons()};
 G.ondblclick=e=>{const c=e.target.closest('.ed-carte');if(!c)return;const parts=c.dataset.p.split('/');
  if(e.target.closest('.ed-nm')){renommer(parts,$('.ed-nm',c));return}
  if(c.classList.contains('ed-cd')){vue=parts;sel=null;const s=new Set(store.get('docsouv',[]));parts.forEach((x,i)=>s.add(parts.slice(0,i+1).join('/')));store.set('docsouv',[...s]);dessinerArbre();dessinerDroite()}else ouvrir(parts)}}
dessinerDroite.t=0;
async function vignette(doc,page,box){if(!page)return;const w=Math.max(140,box.clientWidth||taillePx());
 try{const m=await doc.h.getDirectoryHandle('miniatures');const fh=await m.getFileHandle('p'+page.id+'.jpg'),f=await fh.getFile();if(f.lastModified>=Date.parse(page.mod||doc.data.modifie||0)-5000){const i=new Image();i.src=FX&&APP.chemin(fh)?FX.url(fh):URL.createObjectURL(f);i.alt='';box.replaceChildren(i);return}}catch(e){}
 miniFond(doc,[page]);
 const el=await pageEl(doc,page,w,false);el.style.width='100%';el.style.height='100%';$('.ed-objs',el).style.transform=`scale(${w/W})`;box.replaceChildren(el);
 new ResizeObserver(()=>{const x=box.clientWidth;if(x)$('.ed-objs',el).style.transform=`scale(${x/W})`}).observe(box)}

/* ---- actions ---- */
const dossierCourant=async()=>{let v=vue||[];if(trouve(v)&&trouve(v).doc)v=v.slice(0,-1);return{parts:v,h:await dirAt(v)}};
async function action(a,btn){
 if(a=='fermer')return fermer();
 if(a=='clavier')return window._vkb&&window._vkb();
 if(a=='actu'){DOCS.clear();URLS.clear();IMGS.clear();PDFS.clear();return rafraichir()}
 if(a=='racine'){const anc=R;R=null;let h=null;
  if(APP&&APP.choisir)h=await APP.choisir('documents',true);else if(window.showDirectoryPicker){try{h=await showDirectoryPicker({id:'documents',mode:'readwrite'});await idb('readwrite',s=>s.put(h,'docsDir'))}catch(e){}}
  R=h||anc;vue=null;sel=null;DOCS.clear();return afficher()}
 if(!R)return;
 try{
 if(a=='dossier'){const c=await dossierCourant(),n=await nomLibre(c.h,'Nouveau dossier');await c.h.getDirectoryHandle(n,{create:true});sel={parts:[...c.parts,n],doc:false};vue=c.parts.length?c.parts:null;
  const s=new Set(store.get('docsouv',[]));if(c.parts.length)s.add(c.parts.join('/'));store.set('docsouv',[...s]);await rafraichir();renommerSel();return}
 if(a=='doc'){const c=await dossierCourant(),n=await nomLibre(c.h,'Nouveau document'),d=await c.h.getDirectoryHandle(n,{create:true});await ecrireDoc(d,nouveauDoc(n));
  sel={parts:[...c.parts,n],doc:true};vue=c.parts.length?c.parts:null;await rafraichir();renommerSel();return}
 if(a=='importer')return window._ech?window._ech.choisirImport(btn):toast('Import indisponible');
 if(!sel)return;
 if(a=='exporter')return window._ech?window._ech.menuExporter(btn,sel):toast('Export indisponible');
 if(a=='ouvrir'&&sel.doc)return ouvrir(sel.parts);
 if(a=='modifier'&&sel.doc){const c=$('.ed-pages .ed-carte.ed-sel',P);return window._edit?window._edit.ouvrir(sel.parts,c?+c.dataset.i:1):toast('Éditeur absent')}
 if(a=='renommer')return renommerSel();
 if(a=='dupliquer'){const par=await dirAt(sel.parts.slice(0,-1)),src=await par.getDirectoryHandle(sel.parts.at(-1)),n=await nomLibre(par,sel.parts.at(-1)+' - copie');
  toast('<span class=ic-copy></span> Copie en cours…');const d=await copierRec(src,par,n);
  if(sel.doc){const t=await lireTexte(d,'document.json');try{const j=JSON.parse(t);j.titre=n;j.cree=ici();await ecrireDoc(d,j)}catch(e){}}
  sel={parts:[...sel.parts.slice(0,-1),n],doc:sel.doc};await rafraichir();toast('<span class=ic-copy></span> Copie créée : '+esc(n));return}
 if(a=='suppr'){const x=sel;askYes(btn||$('[data-a=suppr]',P),`Mettre « ${esc(x.parts.at(-1))} » à la corbeille ?`,async()=>{await aLaCorbeille(x.parts);if(vue&&vue.join('/').startsWith(x.parts.join('/')))vue=x.parts.length>1?x.parts.slice(0,-1):null;sel=null;await rafraichir();toast('<span class=ic-trash-2></span> Mis à la corbeille')});return}
 }catch(e){console.error(e);toast('<span class=ic-triangle-alert></span> Opération impossible : '+esc(e.message||e))}}
function renommerSel(){if(!sel)return;const k=sel.parts.join('/');const el=$(`.ed-grille .ed-carte[data-p="${CSS.escape(k)}"] .ed-nm`,P)||$(`.ed-arbre .ed-n[data-p="${CSS.escape(k)}"] .ed-nm`,P);if(el)renommer(sel.parts,el)}
function renommer(parts,el){if(!el||el.querySelector('input'))return;const anc=parts.at(-1),i=document.createElement('input');i.className='ed-in';i.value=anc;i.maxLength=80;el.replaceChildren(i);i.focus();i.select();
 let fini=false;const fin=async ok=>{if(fini)return;fini=true;const n=nomPropre(i.value);if(!ok||!n||n==anc){el.textContent=anc;return}
  try{const par=await dirAt(parts.slice(0,-1));if(await existe(par,n)){toast('Ce nom existe déjà');el.textContent=anc;return}
   await deplacer(par,anc,par,n);const np=[...parts.slice(0,-1),n],nd=await par.getDirectoryHandle(n);
   if(await existe(nd,'document.json')){const t=await lireTexte(nd,'document.json');try{const j=JSON.parse(t);j.titre=n;(j.pages||[]).forEach(p=>(p.objets||[]).forEach(o=>{if(o.type=='titre'&&o.texte==anc)o.texte=n}));await ecrireDoc(nd,j)}catch(e){}}
   const ren=p=>p&&p.join('/').startsWith(parts.join('/'))&&(p.length==parts.length||p[parts.length-1]==anc)?[...np,...p.slice(parts.length)]:p;
   vue=ren(vue);if(sel)sel.parts=ren(sel.parts);DOCS.clear();await rafraichir()}catch(e){toast('<span class=ic-triangle-alert></span> Renommage impossible');el.textContent=anc}};
 i.onkeydown=e=>{e.stopPropagation();if(e.key=='Enter')fin(true);if(e.key=='Escape')fin(false)};i.onblur=()=>setTimeout(()=>{if(!document.activeElement||!$('#vkb')||!$('#vkb').contains(document.activeElement))fin(true)},150);
 i.onpointerdown=e=>e.stopPropagation();i.ondblclick=e=>e.stopPropagation()}

/* ---- déplacer en glissant (souris ou doigt) : carte ou élément de l'arbre → dossier ---- */
function glisser(){let g=null;
 P.addEventListener('pointerdown',e=>{if(e.button>0||enCorb)return;const c=e.target.closest('.ed-grille:not(.ed-pages) .ed-carte,.ed-arbre .ed-n[data-p]:not(.ed-rac)');if(!c||e.target.closest('input,.ed-tg'))return;
  g={c,x:e.clientX,y:e.clientY,parts:(c.dataset.p||'').split('/'),on:false,id:e.pointerId}});
 addEventListener('pointermove',e=>{if(!g||e.pointerId!=g.id)return;if(!g.on){if(Math.hypot(e.clientX-g.x,e.clientY-g.y)<12)return;g.on=true;g.gh=document.createElement('div');g.gh.className='ed-fantome';g.gh.innerHTML=`<span class=ic-${trouve(g.parts)&&trouve(g.parts).doc?'presentation':'folder'}></span> ${esc(g.parts.at(-1))}`;document.body.appendChild(g.gh)}
  g.gh.style.left=e.clientX+12+'px';g.gh.style.top=e.clientY+12+'px';$$('.ed-cible',P).forEach(x=>x.classList.remove('ed-cible'));const t=cible(e);if(t)t.el.classList.add('ed-cible')});
 const fin=async e=>{if(!g||e.pointerId!=g.id)return;const x=g;g=null;if(!x.on)return;x.gh.remove();$$('.ed-cible',P).forEach(y=>y.classList.remove('ed-cible'));const t=cible(e);if(!t)return;
  const src=x.parts,dst=t.parts;if(memeParts(src.slice(0,-1),dst)||dst.join('/').startsWith(src.join('/')))return;
  try{const par=await dirAt(src.slice(0,-1)),dd=await dirAt(dst);let n=src.at(-1);if(await existe(dd,n))n=await nomLibre(dd,n);await deplacer(par,src.at(-1),dd,n);sel={parts:[...dst,n],doc:!!(trouve(src)||{}).doc};DOCS.clear();await rafraichir();toast('<span class=ic-folder-input></span> Déplacé dans « '+esc(dst.at(-1)||R.name)+' »')}
  catch(er){toast('<span class=ic-triangle-alert></span> Déplacement impossible')}};
 addEventListener('pointerup',fin);addEventListener('pointercancel',e=>{if(g&&g.gh)g.gh.remove();$$('.ed-cible',P).forEach(y=>y.classList.remove('ed-cible'));g=null});
 const cible=e=>{const el=document.elementFromPoint(e.clientX,e.clientY);if(!el||!P.contains(el))return null;const n=el.closest('.ed-arbre .ed-n[data-p]:not(.ed-nd),.ed-grille:not(.ed-pages) .ed-carte.ed-cd,.ed-fil [data-f]');if(!n)return null;
  const s=n.dataset.p!=null?n.dataset.p:n.dataset.f;return{el:n,parts:s?s.split('/'):[]}}}

/* ---- corbeille : .corbeille\<date> <nom> + index.json {dossier:{orig,t}} ; vidage > 30 jours ---- */
async function corbIndex(){const c=await R.getDirectoryHandle(CORB,{create:true});let ix={};try{ix=JSON.parse(await lireTexte(c,'index.json')||'{}')}catch(e){}return{c,ix}}
async function aLaCorbeille(parts){const{c,ix}=await corbIndex(),par=await dirAt(parts.slice(0,-1)),d=new Date(),st=d.toISOString().slice(0,19).replace(/[-:]/g,'').replace('T','-');
 const n=await nomLibre(c,st+' '+parts.at(-1));await deplacer(par,parts.at(-1),c,n);ix[n]={orig:parts.join('/'),t:Date.now(),doc:!!await existe(await c.getDirectoryHandle(n),'document.json')};await ecrireF(c,'index.json',JSON.stringify(ix,null,1))}
async function corbeillePurge(){try{const{c,ix}=await corbIndex();let ch=false;for(const n in ix)if(Date.now()-ix[n].t>J30){try{await c.removeEntry(n,{recursive:true})}catch(e){}delete ix[n];ch=true}if(ch)await ecrireF(c,'index.json',JSON.stringify(ix,null,1))}catch(e){}}
async function dessinerCorbeille(){const G=$('.ed-grille',P),F=$('.ed-fil',P);G.className='ed-grille ed-liste';
 F.innerHTML=`<b><span class=ic-trash-2></span> Corbeille</b><small>Les éléments sont supprimés définitivement après 30 jours.</small><span class="ed-esp"></span><button data-v="1" class="ed-rouge"><span class=ic-trash-2></span> Vider</button>`;
 const{c,ix}=await corbIndex(),L=[];for(const e of await lister(c))if(e.d)L.push({n:e.n,...(ix[e.n]||{orig:e.n.replace(/^\d{8}-\d{6} /,''),t:0})});L.sort((a,b)=>b.t-a.t);
 G.innerHTML=L.length?L.map(x=>`<div class="ed-ligne" data-n="${esc(x.n)}"><span class=ic-${x.doc?'presentation':'folder'}></span><span class="ed-nm">${esc(x.orig.split('/').pop())}</span><small>${esc(x.orig.split('/').slice(0,-1).join(' › ')||R.name)}${x.t?' — '+new Date(x.t).toLocaleDateString('fr-FR'):''}</small><span class="ed-esp"></span><button data-r="1"><span class=ic-rotate-ccw></span> Restaurer</button></div>`).join(''):'<div class="ed-vide"><span class=ic-trash-2></span> La corbeille est vide.</div>';
 G.onclick=async e=>{const b=e.target.closest('[data-r]');if(!b)return;const n=b.closest('[data-n]').dataset.n,x=L.find(y=>y.n==n);
  try{const parts=x.orig.split('/'),par=await dirAt(parts.slice(0,-1),true);const nom=await existe(par,parts.at(-1))?await nomLibre(par,parts.at(-1)):parts.at(-1);await deplacer(c,n,par,nom);delete ix[n];await ecrireF(c,'index.json',JSON.stringify(ix,null,1));
   toast('<span class=ic-rotate-ccw></span> Restauré : '+esc(nom));const q=await rafraichirArbre();dessinerCorbeille()}catch(er){toast('<span class=ic-triangle-alert></span> Restauration impossible')}};
 F.onclick=e=>{const b=e.target.closest('[data-v]');if(!b||!L.length)return;askYes(b,'Supprimer définitivement tout le contenu de la corbeille ?',async()=>{for(const x of L){try{await c.removeEntry(x.n,{recursive:true})}catch(er){}}await ecrireF(c,'index.json','{}');dessinerCorbeille()})}}
async function rafraichirArbre(){ARB=await arbre();dessinerArbre()}

/* ---- bouton dans la barre de navigation + raccourci ---- */
{const N=$('#rnav');if(N&&!$('[data-doc]',N)){const b=document.createElement('button');b.dataset.doc='1';b.title='Mes documents';b.innerHTML='<span class=ic-library-big></span>';const ref=$('[data-p=bCap]',N);ref?ref.after(b):N.appendChild(b);
  const m=document.createElement('button');m.dataset.edoc='1';m.className='ed-modp';m.title='Modifier ce document';m.innerHTML='<span class=ic-file-pen-line></span>';b.after(m)}
 N&&N.addEventListener('click',e=>{if(e.target.closest('[data-doc]')){e.stopPropagation();afficher()}
  if(e.target.closest('[data-edoc]')){e.stopPropagation();const x=T.etat();if(x.cur&&x.cur.startsWith('documents/')&&window._edit)window._edit.ouvrir(x.cur.slice(10).split('/'),x.pg)}},true)}
addEventListener('keydown',e=>{if(e.key=='Escape'&&P&&P.classList.contains('ed-on')&&!e.target.matches('input')){e.stopImmediatePropagation();fermer()}},true);
/* ---- accès internes pour echanges.js (lot 4) ---- */
const INT={dirAt,existe,lister,lireTexte,ecrireF,nomLibre,uid,dossierCourant,
 rafraichirVue:async()=>{if(P&&P.classList.contains('ed-on')){DOCS.clear();await rafraichir()}},
 voir:async(parts,x)=>{enCorb=false;vue=parts.length?parts:null;if(x)sel={parts:[...parts,x.n],doc:!!x.doc};const s=new Set(store.get('docsouv',[]));parts.forEach((p,i)=>s.add(parts.slice(0,i+1).join('/')));store.set('docsouv',[...s]);DOCS.clear();await rafraichir()}};
window._docs={lectDoc,cadreImg,TABMOD,tabModele,tabCols,tabFr,tabGrille,tabMatrice,tabHtml,styleTexte,ajusterTexte,blocs,estPdf,pdfRendu,pdfPages,pdfFormat,titreModele,polDef,BARRE,duJour,manquantes,formeTexte,sansTexte,formeGeo,formeSvg,FORMES_D,carreau,styleTitre,int:INT,outilsTBI,icDe,ytId,fichierMedia,afficher,fermer,ouvrir,racine,lireDoc,ecrireDoc,pageEl,dessinerFond,objetEl,nettoyer,mediaUrl,nomPropre,MATIERES,W,H};
})();
