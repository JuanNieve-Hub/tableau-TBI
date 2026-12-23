/* 23-12 : réglage « Lecture » (Réglages › Apparence) : police des contenus et espacement, propres à chaque poste.
   store 'lect' = {p:'' | 'od' | 'perso', n:nom de la police perso, e:0 normal | 1 aéré | 2 très aéré}.
   Tous les contenus demandent la police « Hyperlegible » : on remplace ce que ce nom désigne (tableau, outils, quiz, dessins sur canvas).
   Police perso : copie gardée dans IndexedDB ('lectPol'), donc disponible au démarrage sans relire le dossier.
   Espacement : html[data-esp], règles dans lecture.css (contenus à lire seulement, jamais les menus ni les barres d'outils).
   En maths (.c-ma), la police change mais pas l'espacement : il écarterait les tranches de chiffres et les colonnes.
   Événement 'tbi-lect' après chaque changement. window._lect : doc(o) = ce texte de document doit-il être réduit s'il déborde ?, esp() = [lettres, mots] en em. */
(()=>{const{store,idb,toast}=window.__tbi,rs=document.getElementById('rsetp'),H=document.documentElement;
/* OpenDyslexic est déjà très large : espacement ajouté réduit */
const ESP={'':[null,[.05,.16],[.11,.32]],od:[null,[.02,.05],[.06,.15]]},esp=()=>(ESP[C.p]||ESP[''])[C.e];
let C=Object.assign({p:'',n:'',e:0},store.get('lect',{}));
const base=[...document.querySelectorAll('link[rel=stylesheet]')].find(l=>/polices\.css/.test(l.href));
let lien=null,st=null;
const b64=b=>{const u=new Uint8Array(b);let t='';for(let i=0;i<u.length;i+=32768)t+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(t)};
/* même hauteur d'x que la police d'origine (0,496 em) : les textes gardent à peu près leur taille */
async function regle(nom){try{await document.fonts.load('100px "'+nom+'"','x');const g=document.createElement('canvas').getContext('2d');g.font='100px "'+nom+'"';const x=g.measureText('x').actualBoundingBoxAscent/100;return x>.1?Math.max(.8,Math.min(1.2,.496/x)):1}catch(e){return 1}}
async function persoCss(nom){const h=window._edit&&window._edit.polices.fichier(nom);if(!h)return null;
 const f=await h.getFile(),x=f.name.split('.').pop().toLowerCase(),k=await regle(nom);
 return`@font-face{font-family:Hyperlegible;font-display:block;size-adjust:${(k*100).toFixed(1)}%;src:url(data:font/${x};base64,${b64(await f.arrayBuffer())})}`}
const fini=()=>{document.dispatchEvent(new Event('tbi-lect'));dispatchEvent(new Event('resize'))};
let tour=0;
async function applique(){const t=++tour;
 const es=()=>{const v=esp();if(v){H.dataset.esp=C.e;H.style.setProperty('--ls',v[0]+'em');H.style.setProperty('--ws',v[1]+'em')}else{delete H.dataset.esp;H.style.removeProperty('--ls');H.style.removeProperty('--ws')}};es();
 let css='';if(C.p=='perso'){const s=await idb('readonly',q=>q.get('lectPol'));if(t!=tour)return;if(s&&s.nom==C.n)css=s.css;else{C.p='';C.n=''}}
 if(C.p=='od'){if(!lien){lien=document.createElement('link');lien.rel='stylesheet';lien.href='code/opendyslexic.css';const l=lien;await new Promise(r=>{l.onload=r;l.onerror=()=>{l.remove();if(lien==l)lien=null;C.p='';toast('Police introuvable : code/opendyslexic.css');r()};base.after(l)})}}
 else if(lien){lien.remove();lien=null}
 if(t!=tour)return;
 if(css){if(!st){st=document.createElement('style');base.after(st)}st.textContent=css}else if(st){st.remove();st=null}
 base.disabled=!!css;if(C.p)H.dataset.lp=C.p;else delete H.dataset.lp;es();peint();
 try{await Promise.all(['400','700'].map(w=>document.fonts.load(w+' 20px Hyperlegible','aé')))}catch(e){}
 if(t==tour)fini()}
const garde=()=>{store.set('lect',C);applique()};

/* ----- réglages ----- */
const mk=(id,h)=>{const e=document.createElement('div');e.id=id;e.innerHTML=h;return e};
const P=mk('lecP',`<div class="lec-sg" role="group" aria-label="Police des textes"><button type="button" data-lp="">Hyperlegible</button><button type="button" data-lp="od">OpenDyslexic</button><select aria-label="Police personnelle" title="Une police de votre dossier de polices"></select></div>`),
 E=mk('lecE',`<div class="lec-sg" role="group" aria-label="Espacement"><button type="button" data-le="0">Normal</button><button type="button" data-le="1">Aéré</button><button type="button" data-le="2">Très aéré</button></div><div class="lec-ap" aria-hidden="true">Le petit chat dort au bord de la rivière.</div>`),S=P.querySelector('select');
function peint(){P.querySelectorAll('[data-lp]').forEach(b=>{const on=b.dataset.lp==C.p;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
 E.querySelectorAll('[data-le]').forEach(b=>{const on=+b.dataset.le==C.e;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
 const L=[...(window._edit?window._edit.polices.liste():[])];if(C.p=='perso'&&!L.includes(C.n))L.unshift(C.n);
 S.replaceChildren(new Option('Autre police…',''),...L.map(n=>new Option(n,'p:'+n)),new Option(L.length?'Changer de dossier…':'Choisir un dossier de polices…','dossier'));
 S.value=C.p=='perso'?'p:'+C.n:'';S.classList.toggle('on',C.p=='perso')}
if(rs){rs.append(P,E);
 P.addEventListener('click',e=>{const b=e.target.closest('[data-lp]');if(!b)return;C.p=b.dataset.lp;C.n='';garde()});
 E.addEventListener('click',e=>{const b=e.target.closest('[data-le]');if(!b)return;C.e=+b.dataset.le;garde()});
 S.addEventListener('change',async()=>{const v=S.value;
  if(v=='dossier'){await window._edit.polices.choisir();return peint()}
  if(!v)return peint();const n=v.slice(2);if(C.p=='perso'&&C.n==n)return;
  let css=null;try{css=await persoCss(n)}catch(e){}
  if(!css){toast('Impossible de lire cette police');return peint()}
  await idb('readwrite',q=>q.put({nom:n,css},'lectPol'));C.p='perso';C.n=n;garde()});
 /* la liste des polices perso arrive après le démarrage : relue à l'ouverture des Réglages */
 let ouv=false;new MutationObserver(()=>{const o=rs.classList.contains('open');if(o&&!ouv)peint();ouv=o}).observe(rs,{attributes:true,attributeFilter:['class']})}
window._lect={esp,doc:o=>!!(C.e||(C.p&&!o.police)),etat:()=>({...C})};
peint();if(C.p||C.e)applique()})();
