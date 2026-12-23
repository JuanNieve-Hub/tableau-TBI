/* 16-12 lot F : visite guidée.
   ETAPES = liste de données (à compléter quand un outil est ajouté) :
   {p: partie ('barre'|'outils'|'quiz'|'documents'|'reglages'), c: sélecteur(s) de la cible (absent = bulle centrée),
    t: titre, x: texte, o: id d'outil (étape sautée si l'outil est masqué), av: action avant, ap: action après}.
   Une étape dont la cible est absente ou invisible est sautée. Les extensions actives ajoutent leurs étapes (champ « visite »). */
(()=>{
const store={get(k,d){try{const v=localStorage.getItem('tbi_'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('tbi_'+k,JSON.stringify(v))}catch(e){}}};
const PARTS={barre:'Barre',outils:'Outils',quiz:'Quiz',documents:'Documents',reglages:'Réglages',extensions:'Extensions'};
const vis=id=>!window._mvis||window._mvis(id);
const ouvrir=id=>{if(!vis(id)||typeof openTool!='function')return;openTool(id);const w=[...document.querySelectorAll('#wins .win')].pop();if(w)w.dataset.vg=1};
const fermer=()=>document.querySelectorAll('#wins .win[data-vg]').forEach(w=>{const b=w.querySelector('[data-a=c]');b?b.click():w.remove()});
const esc=()=>dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
const menuOuvert=()=>{const m=document.getElementById('menu');return m&&m.classList.contains('open')};
const menu=k=>()=>{if(menuOuvert())esc();const b=document.querySelector(`.rb2 [data-m=${k}]`);if(b)b.click()};
const regl=()=>{const p=document.getElementById('rsetp');if(p&&!p.classList.contains('open')){const b=document.querySelector('.rb2 .rset');if(b)b.click()}};
const reglF=()=>{const p=document.getElementById('rsetp');if(p)p.classList.remove('open')};

const ETAPES=[
 {p:'barre',t:'Bienvenue dans le Tableau TBI',x:'Cette visite présente chaque bouton. Suivant / Précédent pour avancer (ou les flèches du clavier), Passer pour arrêter. Vous pourrez la rejouer en entier ou par partie depuis Réglages › Visite guidée.'},
 {p:'barre',c:'.ibx',t:'Déplacer et zoomer',x:'En mode Clic, faire glisser le tableau pour le déplacer ; − et + pour zoomer, 100 % pour revenir à la taille normale, Centrer pour revenir au départ, Tout voir pour afficher tout ce qui a été écrit.'},
 {p:'barre',c:['.ios-vue [data-kb]','[data-kb]'],t:'Clavier virtuel',x:'Un clavier à l\'écran pour écrire dans les outils sans revenir à l\'ordinateur.'},
 {p:'barre',c:'.ios-pair',t:'Capture et galerie',x:'L\'appareil photo enregistre ce qui est affiché (fenêtres comprises) ; la galerie retrouve les captures pour les rouvrir ou les annoter.'},
 {p:'barre',c:'#drawbar button[title^="Mode clic"]',t:'Mode clic',x:'Pour utiliser les outils et les fenêtres sans écrire. Ouvrir un outil ou un menu y revient tout seul.'},
 {p:'barre',c:'#drawbar button[title^="Stylo"]',t:'Stylo',x:'Écrire et dessiner sur le tableau ou sur la diapo. Les annotations sont enregistrées automatiquement.'},
 {p:'barre',c:'#drawbar button[title^="Texte"]',t:'Zone de texte',x:'Taper un texte dans une zone que l\'on peut déplacer.'},
 {p:'barre',c:'#drawbar .cur',t:'Couleur et épaisseur',x:'Choisir la couleur, l\'épaisseur, le surligneur et les formes (trait, cercle, rectangle…).'},
 {p:'barre',c:'#drawbar .geb',t:'Géométrie',x:'Règle, équerre, compas et calque, à manipuler directement au tableau.'},
 {p:'barre',c:'#drawbar button[title="Gomme"]',t:'Gomme',x:'Effacer une partie des annotations.'},
 {p:'barre',c:'#drawbar .ios-clr',t:'Tout effacer',x:'Efface toutes les annotations de la page affichée (une confirmation est demandée).'},
 {p:'barre',c:'.ios-ur',t:'Annuler / Rétablir',x:'Revenir en arrière ou refaire (aussi Ctrl+Z et Ctrl+Y).'},
 {p:'barre',c:'#drawbar button[title^="Lasso"]',t:'Lasso et Coller',x:'Entourer une partie du dessin pour la déplacer ou la copier, puis la coller ailleurs.'},
 {p:'barre',c:'.ios-seg',t:'Tableau / Diapo',x:'Passer du tableau blanc au diaporama du jour (touche D). Le document du jour s\'ouvre tout seul.'},
 {p:'barre',c:'#bhid',t:'Masquer la barre',x:'Cache la barre pour libérer tout l\'écran ; la petite flèche reste visible pour la faire revenir.'},
 /* appli Windows : .bwin = plein écran / fenêtre, .ios-trb = Éteindre ; navigateur : .ios-trb = plein écran */
 {p:'barre',c:window.tbiApp?'.ios-tr .bwin':'.ios-trb',t:'Plein écran',x:'Passer en plein écran ou en revenir (aussi F11).'},
 ...(window.tbiApp?[{p:'barre',c:'.ios-trb',t:'Éteindre',x:'Ferme l\'application (une confirmation est demandée).'}]:[]),
 {p:'outils',c:'.rb2 [data-m=cl]',t:'Outils de classe',x:'Minuteur, chrono, tirage au sort, groupes, bruit, carte mentale… ainsi que les outils de français, de maths et « Monde et arts », rangés en onglets.'},
 {p:'outils',c:'#menu',av:menu('cl'),ap:esc,t:'Choisir un outil',x:'Un toucher ouvre l\'outil dans une fenêtre. Les onglets en haut changent de catégorie.'},
 {p:'outils',c:'#wins .win[data-vg] .wh',o:'minuteur',av:()=>ouvrir('minuteur'),ap:fermer,t:'Les fenêtres',x:'Faire glisser la barre de titre pour déplacer la fenêtre. À droite : taille du texte, réduire, plein cadre, fermer. Le bord bas-droit agrandit la fenêtre.'},
 {p:'outils',c:'#wins .win[data-vg] [data-a=e]',o:'minuteur',av:()=>ouvrir('minuteur'),ap:fermer,t:'Épingler un outil',x:'La punaise garde l\'heure, le tirage, le minuteur ou le score dans un petit encadré, même par-dessus les diapos. Glisser l\'encadré pour le déplacer ; le toucher pour l\'ouvrir en grand, le masquer ou le dépingler.'},
 {p:'outils',c:'.rb2 [data-m=jx]',t:'Jeux',x:'Sudoku, labyrinthe, mots croisés, morpion, puissance 4 et le quiz par équipes.'},
 {p:'outils',c:'.rb2 [data-m=ln]',t:'Liens',x:'Vos raccourcis vers des sites ou des fichiers, ouverts dans le tableau. « Ajouter / gérer » pour les modifier.'},
 {p:'outils',c:'.rb2 .rnavw',t:'Web',x:'Un navigateur protégé pour montrer une page sans quitter l\'outil.'},
 {p:'outils',c:'.rb2 [data-m=fond]',t:'Fond',x:'Blanc, Seyes, quadrillage, tableau vert, coloriages, paysages, mots mêlés, et l\'option tableau infini.'},
 {p:'quiz',c:'.rb2 [data-m=jx]',o:'quiz',t:'Le quiz par équipes',x:'Il se trouve dans le menu Jeux.'},
 {p:'quiz',c:'#wins .win[data-vg]',o:'quiz',av:()=>ouvrir('quiz'),t:'Préparer une partie',x:'Former les équipes en glissant les prénoms, choisir le jeu, les thèmes et les niveaux, puis lancer. Le meneur touche la réponse donnée : correction et score sont automatiques.'},
 {p:'quiz',c:'#wins .win[data-vg]',o:'quiz',ap:fermer,t:'Vos questions',x:'L\'éditeur permet d\'ajouter, modifier ou supprimer des questions (avec une image). Les thèmes inutiles se masquent dans Réglages › Outils › Masquer des outils.'},
 {p:'documents',c:'.rb2 .ios-doc',t:'Mes documents',x:'Créer ses propres diapos (texte, images, vidéos, formes), rangées en dossiers par période et par semaine.'},
 {p:'documents',c:'.ios-seg',t:'Le document du jour',x:'Un document nommé avec la date du jour (ex. « Lundi 4 janvier 2027 ») s\'ouvre quand on passe en Diapo. Les PDF du dossier des diaporamas fonctionnent aussi.'},
 {p:'reglages',c:'.rb2 .rset',t:'Réglages',x:'Sept rubriques à gauche : Diaporama, Tableau, Apparence, Outils, Extensions, Classe, Sauvegarde et aide.'},
 {p:'reglages',c:'#rEnf',av:regl,t:'Mode enfant',x:'Quand un élève vient au tableau : les boutons du haut des fenêtres et des jeux passent en bas, à sa portée.'},
{p:'reglages',c:'#rzon',av:regl,t:'Zone de vacances',x:'Choisir sa zone (A, B ou C) : le tirage au sort et les métiers suivent alors les bonnes périodes et sautent les vacances.'},
 {p:'reglages',c:'#rsetp .th-gr',av:regl,t:'Thème',x:'Change les couleurs de toute l\'appli : fenêtres, menus, quiz, barres.'},
 {p:'reglages',c:'#rsetp .th-dl',av:regl,t:'Mode daltonien',x:'Couleurs sûres pour chaque type de daltonisme, avec un sigle sur chaque pastille de couleur.'},
 {p:'reglages',c:'#rMas',av:regl,t:'Masquer des outils',x:'Retirer des menus les outils, jeux et thèmes de quiz dont vous ne vous servez pas.'},
 {p:'reglages',c:'#rExt',av:regl,t:'Créer une extension avec l\'IA',x:'Il manque un outil ou un jeu ? Décrivez-le avec vos mots : une IA le fabrique, et l\'application vous guide pas à pas.'},
 {p:'reglages',c:'#rVis',av:regl,ap:reglF,t:'Rejouer la visite',x:'Rejouer toute la visite ou une seule partie. Bonne utilisation !'}
];
window._visiteEtapes=ETAPES;

/* étapes des extensions actives */
const extEtapes=()=>{const E=window._ext&&window._ext.liste?window._ext.liste():[],off=store.get('extoff',[])||[];
 return E.filter(x=>!off.includes(x.id)&&Array.isArray(x.visite)&&x.visite.length&&((x.type!='outil'&&x.type!='jeu')||vis('x-'+x.id)))
  .flatMap(x=>x.visite.map(e=>({p:'extensions',c:x.type=='outil'||x.type=='jeu'?'.rb2 [data-m='+(x.menu=='jx'?'jx':'cl')+']':null,t:e.titre,x:e.texte,src:x.nom})))};

/* style (jetons de thème, tailles relatives) */
const st=document.createElement('style');st.textContent=`
#vg{position:fixed;inset:0;z-index:2147483000;pointer-events:auto;font-family:inherit}
#vg .vg-hl{position:fixed;border-radius:14px;box-shadow:0 0 0 3px var(--t-ac,#0a84ff),0 0 0 6px #fff,0 0 0 200vmax rgba(10,14,22,.5);transition:all .25s ease;pointer-events:none}
#vg.vg-c .vg-hl{left:50%!important;top:50%!important;width:0!important;height:0!important;box-shadow:0 0 0 200vmax rgba(10,14,22,.5)}
#vg .vg-b{position:fixed;width:min(26em,92vw);box-sizing:border-box;padding:1em 1.1em .9em;border-radius:16px;background:var(--t-sf,#fff);color:var(--t-tx,#1d2433);border:1px solid var(--t-ln,#d8dde6);box-shadow:0 12px 40px rgba(0,0,0,.35);font-size:clamp(14px,1.75vh,19px);line-height:1.4;transition:left .25s ease,top .25s ease}
#vg .vg-b::after{content:"";position:absolute;width:14px;height:14px;background:inherit;border:inherit;transform:rotate(45deg);left:var(--ax,50%);margin-left:-7px}
#vg .vg-b.vg-up::after{bottom:-8px;border-top:0;border-left:0}
#vg .vg-b.vg-dn::after{top:-8px;border-bottom:0;border-right:0}
#vg .vg-b:not(.vg-up):not(.vg-dn)::after{display:none}
#vg .vg-k{font-size:.78em;color:var(--t-mu,#5b6475);display:flex;justify-content:space-between;gap:.5em;margin-bottom:.35em}
#vg .vg-t{font-weight:700;font-size:1.12em;margin:0 0 .3em}
#vg .vg-x{margin:0 0 .8em;overflow-wrap:anywhere}
#vg .vg-p{height:.3em;border-radius:1em;background:var(--t-sf2,#e9edf3);overflow:hidden;margin-bottom:.8em}
#vg .vg-p i{display:block;height:100%;background:var(--t-ac,#0a84ff);border-radius:1em;transition:width .25s}
#vg .vg-a{display:flex;gap:.5em;align-items:center;flex-wrap:wrap}
#vg button{font:inherit;font-size:.92em;min-height:2.4em;padding:0 1em;border-radius:10px;border:1px solid var(--t-ln,#d8dde6);background:var(--t-sf2,#f1f3f7);color:var(--t-tx,#1d2433);cursor:pointer}
#vg button.vg-n{background:var(--t-ac,#0a84ff);border-color:var(--t-ac,#0a84ff);color:var(--t-on,#fff);font-weight:700}
#vg button.vg-s{margin-right:auto;background:none;border-color:transparent;color:var(--t-mu,#5b6475);text-decoration:underline}
#vg button:disabled{opacity:.4;cursor:default}
#vg .vg-ch{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.5em;margin:.3em 0 .8em}
#vg .vg-ch button{min-height:2.8em}
#vg .vg-ch button.vg-all{grid-column:1/-1;background:var(--t-ac,#0a84ff);border-color:var(--t-ac,#0a84ff);color:var(--t-on,#fff);font-weight:700}
`;document.head.appendChild(st);

let L=[],i=0,R=null,cur=null;
const cible=e=>{if(!e.c)return null;for(const s of[].concat(e.c)){for(const el of document.querySelectorAll(s)){const r=el.getBoundingClientRect(),cs=getComputedStyle(el);
  if(r.width>2&&r.height>2&&cs.visibility!='hidden'&&(el.closest('#rsetp,#menu')||(r.right>0&&r.bottom>0&&r.left<innerWidth&&r.top<innerHeight)))return el}}return null};
const ok=e=>!e.o||vis(e.o);
function place(){if(!R||!cur)return;const b=R.querySelector('.vg-b'),h=R.querySelector('.vg-hl'),el=cible(cur);
 b.classList.remove('vg-up','vg-dn');const W=innerWidth,H=innerHeight,bw=b.offsetWidth,bh=b.offsetHeight,m=12;
 if(!el){R.classList.add('vg-c');b.style.left=Math.max(m,(W-bw)/2)+'px';b.style.top=Math.max(m,(H-bh)/2)+'px';return}
 R.classList.remove('vg-c');const r=el.getBoundingClientRect(),p=6,x=Math.max(2,r.left-p),y=Math.max(2,r.top-p),w=Math.min(W-2,r.right+p)-x,hh=Math.min(H-2,r.bottom+p)-y;
 Object.assign(h.style,{left:x+'px',top:y+'px',width:w+'px',height:hh+'px'});
 const cx=x+w/2,left=Math.min(W-bw-m,Math.max(m,cx-bw/2));let top;
 if(y-bh-16>=m){top=y-bh-16;b.classList.add('vg-up')}else if(y+hh+16+bh<=H-m){top=y+hh+16;b.classList.add('vg-dn')}
 else top=Math.max(m,Math.min(H-bh-m,y+hh/2-bh/2));
 b.style.left=left+'px';b.style.top=top+'px';b.style.setProperty('--ax',Math.min(bw-20,Math.max(20,cx-left))+'px')}
async function aller(n,dir){const c=cur;cur=null;if(c&&c.ap){try{c.ap()}catch(e){}}
 while(n>=0&&n<L.length){const e=L[n];if(ok(e)){if(e.av){try{e.av()}catch(_){}await new Promise(r=>setTimeout(r,350))}if(e.c&&window._reglVoir)window._reglVoir(e.c);if(!e.c||cible(e))break;if(e.ap){try{e.ap()}catch(_){}}}n+=dir}
 if(!R)return;if(n<0||n>=L.length)return fin();i=n;cur=L[n];const el=cible(cur);if(el&&el.closest('#rsetp,#menu,#wins')){el.scrollIntoView({block:'nearest',inline:'nearest'});await new Promise(r=>setTimeout(r,120))}dessine()}
function dessine(){const b=R.querySelector('.vg-b'),e=cur,der=!L.slice(i+1).some(ok);
 b.innerHTML=`<div class="vg-k"><span>${PARTS[e.p]||''}${e.src?' · '+escH(e.src):''}</span><span>Étape ${i+1} sur ${L.length}</span></div><div class="vg-p"><i style="width:${Math.round((i+1)/L.length*100)}%"></i></div><p class="vg-t">${escH(e.t)}</p><p class="vg-x">${escH(e.x)}</p><div class="vg-a"><button class="vg-s">Passer</button><button class="vg-pr"${i==0?' disabled':''}>Précédent</button><button class="vg-n">${der?'Terminer':'Suivant'}</button></div>`;
 b.querySelector('.vg-s').onclick=fin;b.querySelector('.vg-pr').onclick=()=>aller(i-1,-1);b.querySelector('.vg-n').onclick=()=>der?fin():aller(i+1,1);
 place();setTimeout(place,300);b.querySelector('.vg-n').focus({preventScroll:true})}
const escH=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function cadre(){if(R)R.remove();R=document.createElement('div');R.id='vg';R.innerHTML='<div class="vg-hl"></div><div class="vg-b" role="dialog" aria-live="polite"></div>';
 R.addEventListener('pointerdown',e=>{if(!e.target.closest('.vg-b'))e.stopPropagation()},true);document.body.appendChild(R);document.body.classList.remove('bhide');return R}
function fin(){const c=cur;cur=null;if(c&&c.ap){try{c.ap()}catch(e){}}if(R){R.remove();R=null}store.set('visite',1)}
function lancer(parts){if(menuOuvert())esc();reglF();L=ETAPES.concat(extEtapes()).filter(e=>!parts||parts.includes(e.p)).filter(ok);if(!L.length)return;cur=null;cadre();aller(0,1)}
/* choix de la partie à rejouer */
function choix(){reglF();cadre();cur={p:'',t:''};R.classList.add('vg-c');const b=R.querySelector('.vg-b'),ex=extEtapes().length;
 b.innerHTML=`<p class="vg-t">Visite guidée</p><p class="vg-x">Rejouer toute la visite ou une seule partie :</p><div class="vg-ch"><button class="vg-all" data-p="">Toute la visite</button>${Object.keys(PARTS).filter(k=>k!='extensions'||ex).filter(k=>k!='quiz'||vis('quiz')).map(k=>`<button data-p="${k}">${PARTS[k]}</button>`).join('')}</div><div class="vg-a"><button class="vg-s">Fermer</button></div>`;
 b.querySelector('.vg-s').onclick=fin;b.querySelectorAll('.vg-ch button').forEach(x=>x.onclick=()=>{cur=null;lancer(x.dataset.p?[x.dataset.p]:null)});place()}
window._visite={lancer,choix,fin};
addEventListener('keydown',e=>{if(!R||!e.isTrusted)return;if(e.key=='Escape'){fin();e.stopImmediatePropagation();e.preventDefault()}
 else if(cur&&L.length&&cur.t&&(e.key=='ArrowRight'||e.key=='ArrowLeft')){e.stopImmediatePropagation();e.preventDefault();const n=R.querySelector(e.key=='ArrowRight'?'.vg-n':'.vg-pr');if(n&&!n.disabled)n.click()}},true);
addEventListener('resize',()=>{if(R)place()});
/* bouton dans Réglages */
const go=()=>{const x=document.getElementById('rExt');if(!x)return setTimeout(go,300);if(document.getElementById('rVis'))return;
 const b=document.createElement('button');b.id='rVis';b.title='Rejouer la visite guidée (en entier ou par partie)';b.innerHTML='<b class="ios-ico bleu"><span class=ic-map></span></b> Visite guidée';b.onclick=choix;x.after(b)};go();
/* première ouverture */
const auto=()=>{if(R||store.get('visite',0))return;if(document.getElementById('resw'))return setTimeout(auto,2000);lancer(null)};
if(!store.get('visite',0))setTimeout(auto,2500);
})();
