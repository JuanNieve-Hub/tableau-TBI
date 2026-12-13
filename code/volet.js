/* 13-12 : volet des diapositives (comme PowerPoint) — petite flèche discrète à gauche en mode diaporama ;
   clic = déploie la colonne des miniatures (PDF ou document), clic sur une miniature = aller à la page.
   Utilise window.__tbi (etat, page) et enveloppe window._srcShow. Classes préfixées « vl- ». */
(function(){
const T=window.__tbi;if(!T)return;
const st=document.createElement('style');st.textContent=`
#vl-fl{position:fixed;left:0;z-index:9;width:16px;height:56px;margin-top:-28px;display:none;place-items:center;border:0;padding:0;border-radius:0 9px 9px 0;background:rgba(30,33,38,.3);color:rgba(255,255,255,.8);cursor:pointer;transition:background .15s,color .15s,left .2s}
#vl-fl:hover{background:rgba(30,33,38,.7);color:#fff}#vl-fl [class^=ic-]{font-size:14px;transition:transform .2s}
#vl-fl.on [class^=ic-]{transform:rotate(180deg)}
body.diapo.vl-ok #vl-fl{display:grid}
#vl{position:fixed;left:0;z-index:9;width:212px;display:none;flex-direction:column;gap:10px;overflow-y:auto;padding:12px 12px 12px 14px;background:rgba(22,24,28,.88);backdrop-filter:blur(8px);box-shadow:4px 0 18px rgba(0,0,0,.35);scrollbar-width:thin;scrollbar-color:#555 transparent}
body.diapo.vl-ok #vl.on{display:flex}
#vl .vl-p{position:relative;flex:none;display:flex;gap:6px;align-items:flex-start;cursor:pointer;color:#aab1bd;font:600 12px Hyperlegible,system-ui}
#vl .vl-p i{font-style:normal;flex:none;width:18px;text-align:right;padding-top:2px;font-variant-numeric:tabular-nums;white-space:nowrap}#vl .vl-p canvas,#vl .vl-p img{flex:none}
#vl .vl-p canvas,#vl .vl-p img{width:162px;height:91px;object-fit:contain;background:#2a2e35;border-radius:4px;outline:2px solid transparent;outline-offset:1px}
#vl .vl-p:hover canvas,#vl .vl-p:hover img{outline-color:rgba(255,255,255,.35)}
#vl .vl-p.cur{color:#fff}#vl .vl-p.cur canvas,#vl .vl-p.cur img{outline:3px solid #b88518}`;
document.head.appendChild(st);
const fl=document.createElement('button');fl.id='vl-fl';fl.title='Afficher les diapositives';fl.innerHTML='<span class=ic-chevron-right></span>';
const V=document.createElement('div');V.id='vl';
document.body.append(V,fl);
let src=null,cle=null,gen=0,ouvert=false;try{ouvert=localStorage.getItem('tbi_volet')=='1'}catch(e){}
const MW=162,MH=91;
/* place la flèche et le volet sur la zone de la diapo */
function placer(){const s=document.getElementById('slides');if(!s)return;const r=s.getBoundingClientRect();if(!r.height)return;
 V.style.top=r.top+'px';V.style.height=r.height+'px';V.style.left=r.left+'px';
 fl.style.top=(r.top+r.height/2)+'px';fl.style.left=(r.left+(ouvert?V.offsetWidth||212:0))+'px'}
function basculer(on){ouvert=on==null?!ouvert:on;try{localStorage.setItem('tbi_volet',ouvert?'1':'0')}catch(e){}
 V.classList.toggle('on',ouvert);fl.classList.toggle('on',ouvert);fl.title=ouvert?'Masquer les diapositives':'Afficher les diapositives';
 if(ouvert&&src&&!V.childElementCount)construire();placer();if(ouvert)montrerCur(true)}
fl.onclick=e=>{e.stopPropagation();basculer()};
['pointerdown','pointerup','click','wheel'].forEach(t=>V.addEventListener(t,e=>e.stopPropagation()));
fl.addEventListener('pointerdown',e=>e.stopPropagation());
/* miniature d'une page */
async function miniature(p,n,c,g){
 if(p._doc){const doc=p._doc,page=doc.data.pages[n-1];if(!page)return;
  try{const m=await doc.h.getDirectoryHandle('miniatures'),f=await(await m.getFileHandle('p'+page.id+'.jpg')).getFile();
   if(f.lastModified>=Date.parse(page.mod||doc.data.modifie||0)-5000){const i=new Image();i.src=URL.createObjectURL(f);await i.decode();if(g!=gen)return;
    const x=c.getContext('2d'),s=Math.min(c.width/i.naturalWidth,c.height/i.naturalHeight);x.drawImage(i,(c.width-i.naturalWidth*s)/2,(c.height-i.naturalHeight*s)/2,i.naturalWidth*s,i.naturalHeight*s);URL.revokeObjectURL(i.src);return}}catch(e){}
  try{const D=window._docs;if(D&&D.dessinerFond){const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);await D.dessinerFond(x,page.fond,c.width,c.height,doc);
   const t=(page.objets||[]).find(o=>o.type=='titre'||o.type=='texte');if(t){const tx=(t.texte||String(t.html||'').replace(/<[^>]+>/g,' ')).trim();if(tx){x.fillStyle='#1d2433';x.font='bold 13px Hyperlegible,system-ui';x.fillText(tx.slice(0,30),8,18)}}}}catch(e){}
  return}
 const pg=await p.getPage(n);if(g!=gen)return;const v0=pg.getViewport({scale:1}),s=Math.min(c.width/v0.width,c.height/v0.height),vp=pg.getViewport({scale:s});
 const t=document.createElement('canvas');t.width=Math.ceil(vp.width);t.height=Math.ceil(vp.height);const tx=t.getContext('2d');tx.fillStyle='#fff';tx.fillRect(0,0,t.width,t.height);
 await pg.render({canvasContext:tx,viewport:vp}).promise;if(g!=gen)return;c.getContext('2d').drawImage(t,(c.width-t.width)/2,(c.height-t.height)/2)}
function construire(){const g=++gen,p=src;V.innerHTML='';if(!p)return;const r=devicePixelRatio||1,L=[];
 for(let n=1;n<=p.numPages;n++){const d=document.createElement('div');d.className='vl-p';d.dataset.n=n;const c=document.createElement('canvas');c.width=Math.round(MW*r);c.height=Math.round(MH*r);
  d.innerHTML=`<i>${n}</i>`;d.appendChild(c);d.onclick=()=>T.page(n);V.appendChild(d);L.push([n,c])}
 /* rendu progressif, dans l'ordre, les miniatures visibles d'abord */
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);file.push(+e.target.dataset.n);tourner()}}),{root:V,rootMargin:'300px'});
 let file=[],enCours=false;const tourner=async()=>{if(enCours)return;enCours=true;while(file.length&&g==gen){const n=file.shift();try{await miniature(p,n,L[n-1][1],g)}catch(e){}}enCours=false};
 V.querySelectorAll('.vl-p').forEach(d=>io.observe(d));montrerCur(true)}
function montrerCur(centrer){const e=T.etat?T.etat():null,n=e&&e.pg;V.querySelectorAll('.vl-p.cur').forEach(d=>d.classList.remove('cur'));
 const d=V.querySelector(`.vl-p[data-n="${n}"]`);if(!d)return;d.classList.add('cur');
 const a=d.offsetTop,b=a+d.offsetHeight;if(centrer||a<V.scrollTop||b>V.scrollTop+V.clientHeight)V.scrollTop=a-(V.clientHeight-d.offsetHeight)/2}
const prec=window._srcShow;
window._srcShow=function(p,pg,cur){try{prec&&prec.apply(this,arguments)}catch(e){}
 try{document.body.classList.toggle('vl-ok',!!(p&&p.numPages>1));
  if(p!==src||cur!==cle){src=p;cle=cur;gen++;V.innerHTML='';if(ouvert)construire()}else if(ouvert)montrerCur(false);
  placer()}catch(e){}};
/* éditeur de documents : les miniatures changent → reconstruire à la prochaine ouverture */
new MutationObserver(()=>{if(!document.body.classList.contains('diapo')&&V.childElementCount&&src&&src._doc){gen++;V.innerHTML=''}placer()}).observe(document.body,{attributes:true,attributeFilter:['class']});
addEventListener('resize',()=>setTimeout(placer,60));setInterval(()=>{if(document.body.classList.contains('diapo'))placer()},1500);
addEventListener('keydown',e=>{if(e.key=='Escape'&&ouvert&&document.body.classList.contains('diapo')&&!document.querySelector('#ed-edit:not([hidden])'))basculer(false)});
if(ouvert){V.classList.add('on');fl.classList.add('on')}
window._volet={basculer,construire,placer};
})();
