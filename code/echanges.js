/* Documents TBI — lot 4 (13-12) : échanges et finitions.
   - Export PDF d'un document (sans les caches) → « <titre>.pdf » à côté du document.
   - Export .zip d'un document ou d'un dossier (+ polices perso utilisées, dossier polices\ du zip) → « <nom>.zip » à côté.
   - Import : .zip (document ou dossier exporté), PDF ou images → nouveau document (une page par page/image, en fond).
   Utilise window._docs (documents.js) et window._edit (editeur.js). Classes CSS préfixées « ed-x ». */
(function(){
const T=window.__tbi,D=window._docs,E=()=>window._edit;if(!T||!D||!D.int)return;
const{toast,esc}=T,I=D.int;
const $=(s,r=document)=>r.querySelector(s);
const W=D.W,H=D.H;
const enc=new TextEncoder();

/* ================= ZIP (écriture : deflate pour le texte, stocké pour les médias ; lecture : stocké + deflate) ================= */
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
const crc32=u=>{let c=0xFFFFFFFF;for(let i=0;i<u.length;i++)c=CRC[(c^u[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0};
const flux=async(u,cls,fmt)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new cls(fmt))).arrayBuffer());
const dosDate=d=>{d=d||new Date();return{t:(d.getHours()<<11)|(d.getMinutes()<<5)|(d.getSeconds()>>1),d:((d.getFullYear()-1980)<<9)|((d.getMonth()+1)<<5)|d.getDate()}};
const TEXTE=/\.(json|txt|svg|html|css)$/i;
async function zipper(fichiers){/* [{p:'a/b.json', u:Uint8Array, t:Date}] → Blob */
 const morceaux=[],central=[];let pos=0;
 for(const f of fichiers){const nom=enc.encode(f.p),crc=crc32(f.u);let data=f.u,meth=0;
  if(TEXTE.test(f.p)&&window.CompressionStream&&f.u.length>200){try{const z=await flux(f.u,CompressionStream,'deflate-raw');if(z.length<f.u.length){data=z;meth=8}}catch(e){}}
  const dt=dosDate(f.t),L=new DataView(new ArrayBuffer(30));
  L.setUint32(0,0x04034b50,true);L.setUint16(4,20,true);L.setUint16(6,0x0800,true);L.setUint16(8,meth,true);L.setUint16(10,dt.t,true);L.setUint16(12,dt.d,true);
  L.setUint32(14,crc,true);L.setUint32(18,data.length,true);L.setUint32(22,f.u.length,true);L.setUint16(26,nom.length,true);L.setUint16(28,0,true);
  morceaux.push(L.buffer,nom,data);
  const C=new DataView(new ArrayBuffer(46));C.setUint32(0,0x02014b50,true);C.setUint16(4,20,true);C.setUint16(6,20,true);C.setUint16(8,0x0800,true);C.setUint16(10,meth,true);
  C.setUint16(12,dt.t,true);C.setUint16(14,dt.d,true);C.setUint32(16,crc,true);C.setUint32(20,data.length,true);C.setUint32(24,f.u.length,true);C.setUint16(28,nom.length,true);C.setUint32(42,pos,true);
  central.push(C.buffer,nom);pos+=30+nom.length+data.length;
  if(pos>4e9)throw new Error('archive trop grosse (4 Go)')}
 const tc=central.reduce((s,x)=>s+(x.byteLength),0),F=new DataView(new ArrayBuffer(22));
 F.setUint32(0,0x06054b50,true);F.setUint16(8,fichiers.length,true);F.setUint16(10,fichiers.length,true);F.setUint32(12,tc,true);F.setUint32(16,pos,true);
 return new Blob([...morceaux,...central,F.buffer],{type:'application/zip'})}
async function dezipper(buf){/* ArrayBuffer → [{p, lire:()=>Promise<Uint8Array>}] */
 const v=new DataView(buf),u=new Uint8Array(buf);let e=-1;
 for(let i=u.length-22;i>=Math.max(0,u.length-65557);i--)if(v.getUint32(i,true)==0x06054b50){e=i;break}
 if(e<0)throw new Error('fichier .zip illisible');
 const n=v.getUint16(e+10,true);let o=v.getUint32(e+16,true);const out=[],dec=new TextDecoder('utf-8');
 for(let k=0;k<n;k++){if(v.getUint32(o,true)!=0x02014b50)throw new Error('fichier .zip abîmé');
  const meth=v.getUint16(o+10,true),cs=v.getUint32(o+20,true),ln=v.getUint16(o+28,true),lx=v.getUint16(o+30,true),lc=v.getUint16(o+32,true),off=v.getUint32(o+42,true);
  const p=dec.decode(u.subarray(o+46,o+46+ln)).replace(/\\/g,'/');o+=46+ln+lx+lc;if(p.endsWith('/'))continue;
  out.push({p,meth,lire:async()=>{const d0=off+30+v.getUint16(off+26,true)+v.getUint16(off+28,true),d=u.subarray(d0,d0+cs);
   if(meth==0)return d;if(meth==8)return flux(d,DecompressionStream,'deflate-raw');throw new Error('compression non prise en charge')}})}
 return out}

/* ================= utilitaires ================= */
const sansExt=n=>String(n||'').replace(/\.[^.]+$/,'');
async function nomFichierLibre(d,base,ext){base=D.nomPropre(base)||'Sans titre';let n=base+ext,i=2;while(await I.existe(d,n))n=base+' '+(i++)+ext;return n}
async function lireArbre(h,pre,out,filtre){for(const e of await I.lister(h)){if(e.n.startsWith('.'))continue;const p=pre?pre+'/'+e.n:e.n;
 if(e.d)await lireArbre(e.h,p,out,filtre);else if(!filtre||filtre(e.n,p)){const f=await e.h.getFile();out.push({p,f})}}return out}
const prog=(t,i,n)=>toast(`<span class=ic-loader-circle></span> ${t} ${n>1?i+' / '+n:''}`);

/* ================= export PDF ================= */
async function versJpeg(doc,page){const ed=E();let c=await ed.raster(doc,page,W,{exp:true});
 const jp=c=>new Promise((ok,ko)=>{try{c.toBlob(b=>b?ok(b):ko(new Error('canevas')),'image/jpeg',.9)}catch(e){ko(e)}});
 try{return await jp(c)}catch(e){c=await ed.raster(doc,page,W,{exp:true,noExt:true});return jp(c)}}
function pdfDepuisJpegs(jpgs,titre){/* page 16:9 à la largeur d'une feuille A4 paysage (842 × 473,6 pt) */
 const PW=842,PH=+(842*H/W).toFixed(2),parts=[],xref=[];let pos=0;
 const ajout=x=>{const b=typeof x=='string'?enc.encode(x):x;parts.push(b);pos+=b.length};
 const obj=(n,corps,flux)=>{xref[n]=pos;ajout(`${n} 0 obj\n${corps}\n`);if(flux){ajout('stream\n');ajout(flux);ajout('\nendstream\n')}ajout('endobj\n')};
 ajout('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
 const N=jpgs.length,kids=[];for(let i=0;i<N;i++)kids.push(`${4+i*3} 0 R`);
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,`<< /Type /Pages /Count ${N} /Kids [${kids.join(' ')}] >>`);
 obj(3,`<< /Producer (Tableau TBI) /Title <${[...'\uFEFF'+String(titre||'')].map(c=>{const k=c.codePointAt(0);return k>0xffff?'':k.toString(16).padStart(4,'0')}).join('')}> >>`);
 jpgs.forEach((j,i)=>{const p=4+i*3,cs=`q ${PW} 0 0 ${PH} 0 0 cm /Im0 Do Q`;
  obj(p,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] /Resources << /XObject << /Im0 ${p+2} 0 R >> >> /Contents ${p+1} 0 R >>`);
  obj(p+1,`<< /Length ${cs.length} >>`,enc.encode(cs));
  obj(p+2,`<< /Type /XObject /Subtype /Image /Width ${j.w} /Height ${j.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${j.u.length} >>`,j.u)});
 const nb=3+N*3+1,x0=pos;let x=`xref\n0 ${nb}\n0000000000 65535 f \n`;for(let i=1;i<nb;i++)x+=String(xref[i]).padStart(10,'0')+' 00000 n \n';
 ajout(x+`trailer\n<< /Size ${nb} /Root 1 0 R /Info 3 0 R >>\nstartxref\n${x0}\n%%EOF\n`);
 return new Blob(parts,{type:'application/pdf'})}
async function exporterPdf(parts){const ed=E();if(!ed||!ed.raster){toast('Éditeur absent');return}
 if(ed.etat&&ed.etat()&&ed.etat().dirty)await ed.sauver();
 const doc=await D.lireDoc(parts),P=doc.data.pages,jpgs=[];
 for(let i=0;i<P.length;i++){prog('Export PDF : page',i+1,P.length);const b=await versJpeg(doc,P[i]);jpgs.push({u:new Uint8Array(await b.arrayBuffer()),w:W,h:H})}
 const par=await I.dirAt(parts.slice(0,-1)),n=await nomFichierLibre(par,doc.data.titre||parts.at(-1),'.pdf');
 await I.ecrireF(par,n,pdfDepuisJpegs(jpgs,doc.data.titre||parts.at(-1)));
 toast(`<span class=ic-file-down></span> PDF enregistré à côté du document : ${esc(n)}`,5000);return n}

/* ================= export .zip ================= */
async function exporterZip(parts,estDoc){const par=await I.dirAt(parts.slice(0,-1)),src=await par.getDirectoryHandle(parts.at(-1)),nom=parts.at(-1);
 const ed=E();if(ed&&ed.etat&&ed.etat()&&ed.etat().dirty)await ed.sauver();
 prog('Préparation du .zip…',0,0);
 const L=await lireArbre(src,'',[],n=>!/^document\.bak\.json$/i.test(n));
 /* polices perso utilisées par les documents du lot */
 const fams=new Set();for(const x of L)if(/(^|\/)document\.json$/.test(x.p)){try{JSON.parse(await x.f.text()).pages.forEach(p=>(p.objets||[]).forEach(o=>{if(o.police)fams.add(ed?ed.famille(o.police):o.police)}))}catch(e){}}
 const pol=[],absentes=[];for(const f of fams){const h=ed&&ed.polices.fichier(f);if(h){try{const fl=await h.getFile();pol.push({p:'polices/'+fl.name,f:fl,fam:f})}catch(e){absentes.push(f)}}else if(!/^(Verdana|Arial|Georgia|Comic Sans MS|Courier New|Hyperlegible)$/i.test(f))absentes.push(f)}
 const fichiers=[{p:'tableau-tbi.json',u:enc.encode(JSON.stringify({format:'tableau-tbi',v:1,type:estDoc?'document':'dossier',nom,exporte:new Date().toISOString(),polices:pol.map(x=>x.fam)},null,1)),t:new Date()}];
 let i=0;for(const x of[...L.map(y=>({...y,p:nom+'/'+y.p})),...pol]){i++;if(i%20==0)prog('Préparation du .zip :',i,L.length+pol.length);fichiers.push({p:x.p,u:new Uint8Array(await x.f.arrayBuffer()),t:new Date(x.f.lastModified||Date.now())})}
 const z=await zipper(fichiers),n=await nomFichierLibre(par,nom,'.zip');await I.ecrireF(par,n,z);
 const mo=z.size/1e6;
 toast(`<span class=ic-file-archive></span> ${esc(n)} enregistré à côté (${mo<1?'< 1':Math.round(mo)} Mo)${pol.length?' — avec '+pol.length+' police'+(pol.length>1?'s':''):''}${absentes.length?'<br><small>Polices non trouvées : '+esc(absentes.join(', '))+'</small>':''}`,6000);return n}

/* ================= import ================= */
const IMGX=/\.(png|jpe?g|gif|webp|bmp|svg)$/i;
async function importerFichiers(fs){fs=[...fs||[]];if(!fs.length)return;const ed=E();if(!ed||!ed.importer){toast('Éditeur absent');return}
 const R=await D.racine(true);if(!R)return;const c=await I.dossierCourant();let crees=[];
 try{
  for(const f of fs.filter(f=>/\.zip$/i.test(f.name)||/zip/.test(f.type)))crees.push(...await importerZip(f,c));
  for(const f of fs.filter(f=>/\.pdf$/i.test(f.name)||f.type=='application/pdf'))crees.push(await importerPdf(f,c));
  const im=fs.filter(f=>IMGX.test(f.name)||/^image\//.test(f.type)).sort((a,b)=>a.name.localeCompare(b.name,'fr',{numeric:true}));if(im.length)crees.push(await importerImages(im,c));
 }catch(e){console.error(e);toast('<span class=ic-triangle-alert></span> Import impossible : '+esc(e.message||e));}
 crees=crees.filter(Boolean);if(!crees.length){if(!fs.some(f=>/\.(zip|pdf)$/i.test(f.name)||IMGX.test(f.name)))toast('Choisis un .zip exporté, un PDF ou des images');return}
 await I.voir(c.parts,crees.at(-1));toast(`<span class=ic-import></span> Importé : ${esc(crees.map(x=>x.n).join(', '))}`,4000)}
async function nouveauDocVide(c,base){const n=await I.nomLibre(c.h,base),d=await c.h.getDirectoryHandle(n,{create:true});return{n,d,doc:{h:d,parts:[...c.parts,n]}}}
async function finirDoc(x,pages){const data={v:1,titre:x.n,cree:new Date().toISOString(),modifie:'',pages};await D.ecrireDoc(x.d,data);
 /* miniatures en arrière-plan */
 setTimeout(async()=>{try{const ed=E(),doc={h:x.d,parts:x.doc.parts,data},m=await x.d.getDirectoryHandle('miniatures',{create:true});
  for(const p of pages){const cv=await ed.raster(doc,p,320),b=await new Promise(r=>cv.toBlob(r,'image/jpeg',.82));if(b)await I.ecrireF(m,'p'+p.id+'.jpg',b)}I.rafraichirVue()}catch(e){}},50);
 return{n:x.n,doc:true}}
async function importerPdf(f,c){if(!window.pdfjsLib)throw new Error('lecteur PDF absent');
 prog('Import du PDF…',0,0);const x=await nouveauDocVide(c,sansExt(f.name)),src=await E().importer(f,x.doc);
 let n=1;try{const p=await pdfjsLib.getDocument({data:await f.arrayBuffer()}).promise;n=p.numPages;p.destroy()}catch(e){}
 const pages=[];for(let i=1;i<=n;i++)pages.push({id:I.uid('p'),mod:new Date().toISOString(),fond:{type:'pdf',valeur:src,page:i},objets:[]});return finirDoc(x,pages)}
async function importerImages(L,c){const x=await nouveauDocVide(c,L.length==1?sansExt(L[0].name):'Images importées'),pages=[];
 for(let i=0;i<L.length;i++){prog('Import des images :',i+1,L.length);const src=await E().importer(L[i],x.doc);pages.push({id:I.uid('p'),mod:new Date().toISOString(),fond:{type:'image',valeur:src},objets:[]})}
 return finirDoc(x,pages)}
async function importerZip(f,c){prog('Lecture du .zip…',0,0);const L=await dezipper(await f.arrayBuffer());
 const man=L.find(x=>x.p=='tableau-tbi.json');let info=null;if(man){try{info=JSON.parse(new TextDecoder().decode(await man.lire()))}catch(e){}}
 const pol=info?L.filter(x=>/^polices\/[^/]+\.(ttf|otf|woff2?)$/i.test(x.p)):[];
 let F=L.filter(x=>x!=man&&!pol.includes(x)&&!/(^|\/)(__MACOSX|\.DS_Store|Thumbs\.db|desktop\.ini)(\/|$)/i.test(x.p)&&!/(^|\/)document\.bak\.json$/i.test(x.p));
 if(!F.some(x=>/(^|\/)document\.json$/.test(x.p)))throw new Error(`« ${f.name} » ne contient pas de document Tableau TBI`);
 /* chemins sûrs ; un document à la racine du zip (document.json sans dossier) → dossier au nom du zip */
 const seg=p=>p.split('/').map(s=>s=='..'||s=='.'?'':D.nomPropre(s)).filter(Boolean);
 if(F.some(x=>x.p=='document.json')){const b=D.nomPropre(sansExt(f.name))||'Document importé';F=F.map(x=>({...x,p:b+'/'+x.p}))}
 const tops=new Map(),crees=[];let i=0;
 for(const x of F){const s=seg(x.p);if(s.length<2)continue;
  if(!tops.has(s[0])){const n=await I.nomLibre(c.h,s[0]);tops.set(s[0],n);crees.push({n,doc:F.some(y=>seg(y.p).join('/')==s[0]+'/document.json')})}
  s[0]=tops.get(s[0]);let d=c.h;for(const n of s.slice(0,-1))d=await d.getDirectoryHandle(n,{create:true});
  if(++i%10==0)prog('Import :',i,F.length);await I.ecrireF(d,s.at(-1),await x.lire())}
 /* titre du document = nom du dossier s'il a été renommé (conflit) */
 for(const[a,b]of tops)if(a!=b){try{const d=await c.h.getDirectoryHandle(b),t=await I.lireTexte(d,'document.json');if(t){const j=JSON.parse(t);j.titre=b;await D.ecrireDoc(d,j)}}catch(e){}}
 if(pol.length)await installerPolices(pol);
 return crees}
async function installerPolices(pol){const ed=E();if(!ed)return;let d=await ed.polices.dossier(false);
 if(!d){toast('<span class=ic-type></span> Ce document utilise des polices personnelles : choisis ton dossier de polices pour les installer',5000);d=await ed.polices.dossier(true)}
 if(!d){toast('Polices non installées : le texte s\'affichera avec la police par défaut',5000);return}
 try{if(d.requestPermission&&await d.requestPermission({mode:'readwrite'})!='granted')throw 0}catch(e){toast('Le dossier de polices est en lecture seule : polices non installées',5000);return}
 let n=0;for(const x of pol){const nm=D.nomPropre(x.p.split('/').pop());if(!nm||await I.existe(d,nm))continue;try{await I.ecrireF(d,nm,await x.lire());n++}catch(e){}}
 if(n){await ed.polices.recharger(false);toast(`<span class=ic-type></span> ${n} police${n>1?'s':''} installée${n>1?'s':''}`,4000)}}

/* ================= interface (boutons Importer / Exporter de « Mes documents ») ================= */
let POP=null;const fermerPop=()=>{if(POP){POP.remove();POP=null}};
addEventListener('pointerdown',e=>{if(POP&&!POP.contains(e.target)&&!e.target.closest('[data-a=exporter],[data-a=importer]'))fermerPop()},true);
function bulle(btn,html){fermerPop();const P=$('#ed-docs');POP=document.createElement('div');POP.className='ed-xpop';POP.innerHTML=html;P.appendChild(POP);
 const r=btn.getBoundingClientRect();POP.style.top=r.bottom+6+'px';POP.style.left=Math.max(8,Math.min(innerWidth-POP.offsetWidth-8,r.left))+'px';return POP}
const occupe={v:false};
async function tache(f){if(occupe.v){toast('Une opération est déjà en cours…');return}occupe.v=true;try{return await f()}catch(e){console.error(e);toast('<span class=ic-triangle-alert></span> Opération impossible : '+esc(e.message||e))}finally{occupe.v=false}}
function menuExporter(btn,sel){if(!sel)return;const nm=esc(sel.parts.at(-1));
 const p=bulle(btn,`<div class="ed-xt">Exporter « ${nm} »</div>
  ${sel.doc?`<button data-x="pdf"><span class=ic-file-down></span><span><b>PDF</b><small>Pour imprimer ou archiver (sans les caches ; vidéos et outils en vignette).</small></span></button>`:''}
  <button data-x="zip"><span class=ic-file-archive></span><span><b>Fichier .zip</b><small>Pour un collègue : ${sel.doc?'le document':'le dossier et ses documents'} avec images, vidéos, sons et polices perso. Il l'ouvre avec Importer.</small></span></button>
  <small class="ed-xn">Le fichier est enregistré à côté, dans le même dossier.</small>`);
 p.onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;fermerPop();const s={...sel};tache(async()=>{if(b.dataset.x=='pdf')await exporterPdf(s.parts);else await exporterZip(s.parts,s.doc);await I.rafraichirVue()})}}
let inp=null;
function choisirImport(btn){const p=bulle(btn,`<div class="ed-xt">Importer dans ce dossier</div>
  <button data-i=".zip,application/zip"><span class=ic-file-archive></span><span><b>Document .zip</b><small>Reçu d'un collègue (exporté depuis Mes documents).</small></span></button>
  <button data-i=".pdf,application/pdf"><span class=ic-file-up></span><span><b>PDF</b><small>Un nouveau document : une page par page du PDF, en fond.</small></span></button>
  <button data-i="image/*" data-m="1"><span class=ic-image-plus></span><span><b>Images</b><small>Un nouveau document : une page par image, en fond (ordre des noms).</small></span></button>
  <small class="ed-xn">Glisser des fichiers sur cette fenêtre marche aussi.</small>`);
 p.onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;fermerPop();if(!inp){inp=document.createElement('input');inp.type='file';inp.style.display='none';document.body.appendChild(inp)}
  inp.accept=b.dataset.i;inp.multiple=true;inp.value='';inp.onchange=()=>{const L=[...inp.files];tache(()=>importerFichiers(L))};inp.click()}}
/* glisser-déposer de fichiers du système sur « Mes documents » */
document.addEventListener('dragover',e=>{const P=$('#ed-docs.ed-on');if(P&&e.dataTransfer&&[...e.dataTransfer.types].includes('Files')){e.preventDefault();P.classList.add('ed-xdrop')}});
document.addEventListener('dragleave',e=>{if(!e.relatedTarget){const P=$('#ed-docs');P&&P.classList.remove('ed-xdrop')}});
document.addEventListener('drop',e=>{const P=$('#ed-docs.ed-on');if(!P||!e.dataTransfer||!e.dataTransfer.files.length)return;e.preventDefault();P.classList.remove('ed-xdrop');const L=[...e.dataTransfer.files];tache(()=>importerFichiers(L))});

/* 13-12 : document de démo importé au 1er lancement (collègues) — version.json {demo:{v,f}} ; absent (mode Théo, Drive) → rien.
   store 'demo1' = {v, mod} : v importée/vue, mod = « modifie » du document importé (mise à jour seulement s'il n'a pas été modifié). */
(function(){const st=T.store,K='demo1',DN='Démo',NOM='Découvrir le Tableau TBI';let info=null,fin=false;
 async function essai(){if(fin||occupe.v)return;
  if(!info){for(const u of window.__tbiApp?['version.json','../version.json']:['version.json']){try{const r=await fetch(u,{cache:'no-store'});const j=r.ok?await r.json():null;info=j&&j.demo;}catch(e){}if(info)break}if(!info){fin=true;return}}  /* appli collègue : version.json est un niveau au-dessus de l'outil */
  const s=st.get(K,null);if(s&&s.v>=info.v){fin=true;return}
  const R=await D.racine(false);if(!R)return;
  const lireMod=async()=>{try{const d=await(await R.getDirectoryHandle(DN)).getDirectoryHandle(NOM);const t=await I.lireTexte(d,'document.json');return t?JSON.parse(t).modifie||'':null}catch(e){return null}};
  const m=await lireMod();
  if(m!==null&&!(s&&m===s.mod)){st.set(K,{v:info.v,mod:s?s.mod:m});fin=true;return}  /* déjà là (chez Théo) ou modifié : on n'y touche pas */
  if(m===null&&s){st.set(K,{v:info.v,mod:s.mod});fin=true;return}                     /* supprimée : elle ne revient pas */
  occupe.v=true;try{
   const r=await fetch(info.f.split('/').map(encodeURIComponent).join('/'),{cache:'no-store'});if(!r.ok)throw new Error(r.status);
   const f=new File([await r.blob()],NOM+'.zip',{type:'application/zip'});
   const dd=await R.getDirectoryHandle(DN,{create:true});
   if(m!==null)await dd.removeEntry(NOM,{recursive:true});
   await importerZip(f,{h:dd,parts:[DN]});
   st.set(K,{v:info.v,mod:await lireMod()});fin=true;
   try{I.rafraichirVue()}catch(e){}
   toast(`<span class=ic-library-big></span> Document de démo ${m!==null?'mis à jour':'ajouté'} dans Mes documents`,4000);
  }catch(e){console.warn('démo',e)}finally{occupe.v=false}}
 const go=()=>{if(fin)return;essai().catch(e=>console.warn('démo',e)).finally(()=>{if(!fin)setTimeout(go,10000)})};
 setTimeout(go,4000);
 window._demo={essai};})();
window._ech={menuExporter,choisirImport,exporterPdf,exporterZip,importerFichiers,zipper,dezipper,pdfDepuisJpegs};
})();
