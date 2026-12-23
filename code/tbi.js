{
/* ---------- utilitaires ---------- */
const EM2IC={'✔':'check','🎲':'dices','▶':'play','🔗':'link','🔄':'refresh-cw','🔀':'shuffle','✕':'x','⚙':'settings','📷':'camera','🗑':'trash-2','📄':'file-text','✏':'pencil','⏸':'pause','↺':'rotate-ccw','➕':'plus','👁':'eye','📐':'triangle-right','📂':'folder-open','🔢':'calculator','🎞':'monitor-play','📏':'ruler','🗺':'map','🎨':'palette','☁':'cloud','⚠':'triangle-alert','⭕':'circle','↩':'undo-2','⛶':'maximize','🎯':'target','✎':'pencil','🧩':'puzzle','📚':'library','↻':'rotate-cw','✖':'x','🎄':'tree-pine','📋':'clipboard-paste','🧹':'brush-cleaning','🖼':'image','⏳':'hourglass','👥':'users','🤫':'volume-x','🎤':'mic','😊':'smile','📅':'calendar-days','🏆':'trophy','📝':'notebook-pen','🔍':'search','🧮':'table','⭐':'star','🔷':'pentagon','🧊':'box','🎵':'music','🎬':'clapperboard','🔤':'whole-word','🌍':'earth','🚀':'rocket','❓':'circle-help','⬜':'square','🔓':'lock-open','📓':'notebook','🖍':'brush','🧽':'eraser','🎉':'party-popper','➰':'lasso','🧰':'presentation','☰':'menu','🗂':'images','📌':'pin','⏰':'alarm-clock','⏱':'timer','🏁':'flag','🚦':'traffic-cone','🤏':'volume-1','🙋':'hand','👂':'ear','👤':'user','🔊':'volume-2','😱':'frown','😐':'meh','✍':'pen-line','🧠':'brain','⏭':'skip-forward','➖':'minus','⏹':'square','▲':'chevron-up','🛠':'wrench','📖':'book-open','🎮':'gamepad-2','✂':'scissors','⬇':'download','🙈':'eye-off','🟩':'square','⬛':'square','🌄':'image','▦':'grid-3x3','⁘':'grip','🌸':'flower','🏠':'house','📸':'camera','🏔':'mountain-snow','🌾':'wheat','🏖':'tree-palm','❄':'snowflake','⛄':'snowflake','⛰':'mountain','🌡':'thermometer','⟳':'rotate-cw','↶':'undo-2','↷':'redo-2','↗':'external-link','🌀':'route','🔴':'circle-dot','🌐':'globe','🎧':'headphones','📺':'tv','🗣':'speech','➗':'divide','📊':'chart-column','🏛':'landmark','🔬':'microscope','🧪':'flask-conical','🌱':'sprout','🐾':'paw-print','💻':'laptop','⌨':'keyboard','⚽':'volleyball','❤':'heart','💡':'lightbulb','🇬🇧':'languages','🧘':'person-standing','📰':'newspaper','📁':'folder','✅':'circle-check'};
const icoN=x=>{x=String(x||'').replace(/\ufe0f/g,'').trim();return /^[a-z0-9-]+$/.test(x)?x:(EM2IC[x]||'link')};
const icoH=x=>'<span class=ic-'+icoN(x)+'></span>';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const rnd=(a,b)=>Math.floor(Math.random()*(b-a+1))+a, pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const store={get(k,d){try{const v=localStorage.getItem('tbi_'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('tbi_'+k,JSON.stringify(v))}catch(e){}}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R6=n=>+(+n).toFixed(6);
const ndec=n=>{const s=String(R6(n));return s.includes('.')?s.split('.')[1].length:0};
function fmt(n,dec){n=R6(n);if(dec==null)dec=ndec(n);let[i,d]=Math.abs(n).toFixed(dec).split('.');i=i.replace(/\B(?=(\d{3})+(?!\d))/g,' ');return(n<0?'−':'')+i+(d?','+d:'')}
const parseN=s=>parseFloat(String(s).replace(/[\s ]/g,'').replace(',','.'));
function timeUp(nom){/* 23-12 lot 3 : plusieurs minuteurs, les noms des minuteurs terminés s'ajoutent */const av=document.querySelector('.tmo'),N=(av&&av._n||[]).concat(nom?[nom]:[]);av?.remove();const o=document.createElement('div');o.className='tmo';o._n=N;o.innerHTML='<div><span class=ic-alarm-clock></span><br>'+(N.length?'<b class="tmo-n">'+N.map(esc).join(' · ')+'</b><br>':'')+'Temps écoulé !</div><small>Touchez l\'écran pour fermer</small>';o.onclick=()=>o.remove();document.body.appendChild(o);
 try{const c=new(window.AudioContext||window.webkitAudioContext)();for(let k=0;k<3;k++)[[988,0],[784,.22],[988,.44],[1319,.66]].forEach(([f,t])=>{const T0=c.currentTime+k*1.3+t,os=c.createOscillator(),g=c.createGain();os.type='triangle';os.frequency.value=f;os.connect(g);g.connect(c.destination);g.gain.setValueAtTime(.0001,T0);g.gain.exponentialRampToValueAtTime(.7,T0+.02);g.gain.exponentialRampToValueAtTime(.001,T0+.21);os.start(T0);os.stop(T0+.22)})}catch(e){}}
function beep(){try{const c=new(window.AudioContext||window.webkitAudioContext)();[0,.35,.7].forEach(t=>{const o=c.createOscillator(),g=c.createGain();o.frequency.value=880;o.connect(g);g.connect(c.destination);g.gain.setValueAtTime(.3,c.currentTime+t);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+t+.3);o.start(c.currentTime+t);o.stop(c.currentTime+t+.3)})}catch(e){}}

/* nombres en lettres (rectifications 1990) */
const U=['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze','treize','quatorze','quinze','seize'];
function l99(n){if(n<17)return U[n];if(n<20)return'dix-'+U[n-10];const t=Math.floor(n/10),u=n%10,T=['','','vingt','trente','quarante','cinquante','soixante'];
 if(t<7)return T[t]+(u==0?'':u==1?'-et-un':'-'+U[u]);if(t==7)return'soixante-'+(u==1?'et-onze':l99(10+u));if(t==8)return'quatre-vingt'+(u==0?'s':'-'+U[u]);return'quatre-vingt-'+l99(10+u)}
function l999(n,fin){const c=Math.floor(n/100),r=n%100;let s='';if(c)s=(c>1?U[c]+'-':'')+'cent'+(c>1&&r==0&&fin?'s':'');if(r){let x=l99(r);if(r==80&&!fin)x='quatre-vingt';s+=(s?'-':'')+x}return s}
function lInt(n){if(n===0)return'zéro';const out=[];for(const[v,w]of[[1e9,'milliard'],[1e6,'million']]){const k=Math.floor(n/v);if(k){out.push(l999(k,true)+' '+w+(k>1?'s':''));n%=v}}
 const k=Math.floor(n/1000);let t='';if(k){t=(k>1?l999(k,false)+'-':'')+'mille';n%=1000}if(n)t+=(t?'-':'')+l999(n,true);if(t)out.push(t);return out.join(' ')}
function lettres(x){const s=String(R6(x));const[i,d]=s.split('.');let r=lInt(+i);if(d){const z=d.match(/^0*/)[0].length;r+=' virgule '+'zéro '.repeat(z)+lInt(+d)}return r}
function lettresU(x){const s=String(R6(x));const[i,d]=s.split('.');if(!d)return null;const N=['dixième','centième','millième'][d.length-1]||'';return lInt(+i)+' unité'+(+i>1?'s':'')+' et '+lInt(+d)+' '+N+(+d>1?'s':'')}
const RANGS=['millièmes','centièmes','dixièmes','unités','dizaines','centaines','unités de mille','dizaines de mille','centaines de mille','millions','dizaines de millions','centaines de millions'];
function decompo(x){const s=String(R6(x));const[i,d='']=s.split('.');const a=[],b=[];
 [...i].forEach((c,k)=>{const p=i.length-1-k;if(c!='0'){a.push(c+(p?' × '+fmt(10**p):''));b.push(fmt(+c*10**p))}});
 [...d].forEach((c,k)=>{if(c!='0'){const v='0,'+'0'.repeat(k)+'1';a.push(c+' × '+v);b.push('0,'+'0'.repeat(k)+c)}});
 return[a.join(' + ')||'0',b.join(' + ')||'0']}

/* ---------- fenêtres ---------- */
const TOOLS={};let zTop=20,nOpen=0;
/* 23-12 lot 1 : outils épinglables (petit encadré sur le tableau, bloc « outils épinglés » plus bas) : id → [icône, libellé] */
const EPN={date:['clock','Horloge'],tirage:['target','Tirage'],minuteur:['hourglass','Minuteur'],score:['trophy','Score']};
const epOn=id=>!!(store.get('ep',{})[id]||{}).on;
/* écoute un événement tant que la fenêtre existe */
const tantQue=(el,ev,f)=>{const h=()=>{if(!el.isConnected)return document.removeEventListener(ev,h);f()};document.addEventListener(ev,h)};
/* 15-12 lot H : zone libre de l'écran (hors barres collées aux bords) */
function freeR(){const f={l:0,t:0,r:innerWidth,b:innerHeight};document.querySelectorAll('#rail,#rnav,#rail .grp.rb2,#ios-one').forEach(e=>{if(!e.offsetWidth)return;const q=e.getBoundingClientRect();if(q.width>=q.height){if(q.top>innerHeight/2)f.b=Math.min(f.b,q.top-4);else f.t=Math.max(f.t,q.bottom+4)}else{if(q.left>innerWidth/2)f.r=Math.min(f.r,q.left-4);else f.l=Math.max(f.l,q.right+4)}});return f}
window._freeR=freeR;
/* 16-12 : une fenêtre agrandie occupe l'espace libre réel (jamais sous une barre) */
(()=>{let k='';const up=()=>{try{const f=freeR(),r=document.documentElement.style,v=[f.l,f.t,Math.max(200,f.r-f.l),Math.max(150,f.b-f.t)].map(n=>Math.round(n)+'px'),j=v.join();if(j==k)return;k=j;['--frl','--frt','--frw','--frh'].forEach((n,i)=>r.setProperty(n,v[i]))}catch(e){}};setInterval(up,600);addEventListener('resize',()=>setTimeout(up,60));setTimeout(up,300)})();
const FIT_NO=new Set(['quiz','cartes','musee','nav','web','webcam','liens','avent','captures','dico','texte','classe','roue','places']);
function openTool(id,arg){if(typeof cv!='undefined'&&cv.classList.contains('on'))toggleDraw(false);const T=TOOLS[id];const w=document.createElement('div');w.className='win c-'+T.c+(id=='web'||id=='nav'||id=='liens'||id=='webcam'?' wnav':'');w._id=id;w._arg=!!arg;
 const FR=freeR(),S=store.get('win_'+id,{}),W=Math.min(S.w||T.w||560,FR.r-FR.l-12),H=Math.min(S.h||T.h||460,FR.b-FR.t-12),off=(nOpen++%6)*32;
 const L0=S.l!=null?Math.max(0,Math.min(innerWidth-160,S.l)):Math.max(6,(innerWidth-W)/2-80+off),T0=S.t!=null?Math.max(0,Math.min(innerHeight-80,S.t)):Math.max(6,(innerHeight-70-H)/2-40+off);
 w.style.cssText=`left:${Math.max(FR.l,Math.min(L0,FR.r-W-6))}px;top:${Math.max(FR.t,Math.min(T0,FR.b-H-6))}px;width:${W}px;height:${H}px;z-index:${++zTop}`;
 w.innerHTML=`<div class="wh"><span class="wt">${T.i} ${arg&&arg.t?esc(arg.t):T.t}</span><button data-a="m" title="Réduire le texte"><span class=ic-a-arrow-down></span></button><button data-a="p" title="Agrandir le texte"><span class=ic-a-arrow-up></span></button>${EPN[id]?`<button data-a="e" title="Épingler sur le tableau (petit encadré)"><span class=ic-pin></span></button>`:''}<button data-a="n" title="Réduire (la fenêtre reste ouverte)">▁</button><button data-a="x" title="Plein cadre"><span class=ic-maximize></span></button><button data-a="c" title="Fermer"><span class=ic-x></span></button></div><div class="wb"></div><div class="rz"></div>`;
 $('#wins').appendChild(w);let z=S.uf||1;w._uf=z;const az=()=>w.style.setProperty('--z',(w._fa||1)*z);if(z!=1)az();
 const sv=()=>{if(!w.isConnected||!w.offsetWidth)return;const o=store.get('win_'+id,{});if(w.classList.contains('max'))store.set('win_'+id,{...o,uf:z,mx:1});else store.set('win_'+id,{l:w.offsetLeft,t:w.offsetTop,w:w.offsetWidth,h:w.offsetHeight,uf:z,mx:0})};
 w.addEventListener('pointerdown',()=>w.style.zIndex=++zTop);
 $('.wh',w).addEventListener('click',e=>{const a=e.target.dataset.a;if(!a)return;
  if(a=='c'){w._clean&&w._clean();w.remove()}
  if(a=='e'){window._ep.epingle(id,w);return}
  if(a=='p'||a=='m'){z=Math.max(.5,Math.min(4,z*(a=='p'?1.2:1/1.2)));w._uf=z;az();sv()}
  if(a=='n'){w.classList.add('mn');const c=document.createElement('div'),m=w._mini;c.className='mchip c-'+T.c;
   c.innerHTML=`<button class="mlab" title="Rouvrir"></button>${m?'<button class="mpp"></button>':''}`;$('.mlab',c).innerHTML=$('.wt',w).innerHTML;
   if(m&&m.txt)$('.mlab',c).insertAdjacentHTML('beforeend','<span class="mt"></span>');
   c._up=()=>{if(!m)return;if(m.txt)$('.mt',c).textContent=m.txt();const on=m.on();$('.mpp',c).innerHTML=m.ic?m.ic(on):(on?'<span class=ic-pause></span>':'<span class=ic-play></span>');$('.mpp',c).title=on?'Pause':'Lecture';c.classList.toggle('alarm',w.classList.contains('alarm'))};
   $('.mlab',c).onclick=()=>{if(c._mv)return;c.remove();w.classList.remove('mn');w.style.zIndex=++zTop};if(m)$('.mpp',c).onclick=()=>{if(c._mv)return;m.tog();c._up()};
   c._up();w._chip=c;const put=(x,y)=>{x=Math.max(0,Math.min(innerWidth-c.offsetWidth,x));y=Math.max(0,Math.min(innerHeight-c.offsetHeight,y));c.style.left=x+'px';c.style.top=y+'px';w._cpos=[x,y]};
   if(w._cpos){c.classList.add('fx');document.body.appendChild(c);put(...w._cpos)}else $('#mtray').appendChild(c);
   c.addEventListener('pointerdown',e=>{const r0=c.getBoundingClientRect(),x0=e.clientX,y0=e.clientY;c._mv=false;
    const mv=ev=>{const dx=ev.clientX-x0,dy=ev.clientY-y0;if(!c._mv&&Math.hypot(dx,dy)<8)return;if(!c._mv){c._mv=true;c.classList.add('fx');document.body.appendChild(c)}put(r0.left+dx,r0.top+dy)};
    const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);setTimeout(()=>c._mv=false,0)};
    addEventListener('pointermove',mv);addEventListener('pointerup',up)});
   if(!window._mtv)window._mtv=setInterval(()=>{const L=$$('.mchip');L.forEach(x=>x._up());if(!L.length){clearInterval(window._mtv);window._mtv=0}},250)}
  if(a=='x'){w.classList.toggle('max');sv()}});
 drag($('.wh',w),(dx,dy,s)=>{w.style.left=s.l+dx+'px';w.style.top=Math.max(0,s.t+dy)+'px'},()=>({l:w.offsetLeft,t:w.offsetTop}));
 drag($('.rz',w),(dx,dy,s)=>{w.style.width=Math.max(220,s.w+dx)+'px';w.style.height=Math.max(140,s.h+dy)+'px'},()=>({w:w.offsetWidth,h:w.offsetHeight}));
 $('.wh',w).addEventListener('pointerup',()=>setTimeout(sv,0));$('.rz',w).addEventListener('pointerup',()=>setTimeout(sv,0));
 try{T.init($('.wb',w),w,arg)}catch(e){$('.wb',w).textContent='Erreur : '+e.message}
 if(S.mx&&!w.classList.contains('max'))w.classList.add('max');
 /* 15-12 lot H : tout outil sans fit se réduit (jamais s'agrandit) si son contenu déborde */
 if(!T.fit&&!FIT_NO.has(id)){T.fit=1;T._fitAuto=1}if(T._fitAuto)w._fitMax=1;
 if(T.fit){const b=$('.wb',w);let ft;const rf=()=>{clearTimeout(ft);ft=setTimeout(()=>fitWin(w),120)};new ResizeObserver(rf).observe(b,{box:'border-box'});new MutationObserver(rf).observe(b,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});rf();document.addEventListener('tbi-lect',function g(){w.isConnected?rf():document.removeEventListener('tbi-lect',g)})}
 return w}
function drag(hd,move,start){hd.addEventListener('pointerdown',e=>{if(e.target.tagName=='BUTTON')return;e.preventDefault();const s=start(),x=e.clientX,y=e.clientY;hd.setPointerCapture(e.pointerId);
 const mv=ev=>move(ev.clientX-x,ev.clientY-y,s),up=()=>{hd.removeEventListener('pointermove',mv);hd.removeEventListener('pointerup',up)};hd.addEventListener('pointermove',mv);hd.addEventListener('pointerup',up)})}
const T=(id,o)=>TOOLS[id]=o;
/* ajustement automatique du contenu à la taille de la fenêtre (outils de manipulation) */
function fitWin(w){const b=$('.wb',w);if(!b||!w.isConnected||!b.clientWidth||w.classList.contains('mn'))return;let lo=.45,hi=w._fitMax||2.4;
 for(let i=0;i<9;i++){const m=(lo+hi)/2;w.style.setProperty('--z',m);(b.scrollHeight<=b.clientHeight+1&&b.scrollWidth<=b.clientWidth+1)?lo=m:hi=m}
 w._fa=w._fitMax==1?Math.min(1,lo):lo;w.style.setProperty('--z',w._fa*(w._uf||1))}
const chk=(k,l,on)=>`<label><input type="checkbox" data-k="${k}" ${on?'checked':''}> ${l}</label>`;
const getChk=(b,keys)=>keys.filter(k=>$(`[data-k="${k}"]`,b)?.checked);

/* ================= CLASSE ================= */
/* 23-12 lot 3 : premier « Minuteur N » libre, fenêtres et encadrés confondus */
function minNom(){const P=store.get('ep',{}),K=Object.keys(P).filter(k=>k.split('~')[0]=='minuteur'&&P[k].on),L=$$('#wins .win').filter(x=>x._id=='minuteur'&&x._etat).map(x=>x._etat().nom).concat(K.map(k=>(store.get('epmin'+k.slice(8),null)||{}).nom));for(let i=2;;i++)if(!L.includes('Minuteur '+i))return'Minuteur '+i}
T('minuteur',{t:'Minuteur',i:'<span class=ic-hourglass></span>',c:'cl',w:430,h:560,init(b,w,arg){
 b.innerHTML=`<div class="col"><svg viewBox="0 0 100 100" style="width:9em"><circle cx="50" cy="50" r="48" fill="#f3f3f3" stroke="#bbb"/><path class="sec" fill="#e53935"/><circle cx="50" cy="50" r="4" fill="#333"/></svg><div class="huge disp" style="font-size:3.2em">05:00</div>
 <div class="row center">${[1,2,3,5,10,15,20].map(m=>`<button data-s="${m*60}">${m} min</button>`).join('')}</div>
 <div class="row center"><button data-d="-60">−1 min</button><button data-d="60">+1 min</button><button data-d="-10">−10 s</button><button data-d="10">+10 s</button></div>
 <div class="row center"><button class="pri go"><span class=ic-play></span> Démarrer</button><button class="rs"><span class=ic-rotate-ccw></span> Remettre</button></div>
 <div class="row center mnr"><input class="mnom" maxlength="24" placeholder="Nom (facultatif)" aria-label="Nom du minuteur" autocomplete="off" spellcheck="false"><button class="mplus" title="Ouvrir un autre minuteur à côté"><span class=ic-plus></span> Autre minuteur</button></div></div>`;
 /* 23-12 lot 3 : plusieurs minuteurs, chacun sa fenêtre et son nom ; un nouveau se place à côté des autres */
 const ni=$('.mnom',b),nom=()=>ni.value.trim(),ti=arg&&arg.t||'Minuteur',titre=()=>$('.wt',w).innerHTML='<span class=ic-hourglass></span> '+esc(nom()||ti);ni.oninput=titre;
 const frr=$$('#wins .win').filter(x=>x!=w&&x._id=='minuteur'&&!x.classList.contains('ed-anc'));
 if(frr.length||arg&&arg.n){if(!(arg&&(arg.t||arg.ep)))ni.value=minNom();const V=frr.filter(x=>!x.classList.contains('mn')&&x.offsetWidth).map(x=>x.getBoundingClientRect());
  if(V.length){const F=freeR(),W=w.offsetWidth,H=w.offsetHeight,x0=w.offsetLeft,y=Math.max(F.t,Math.min(V[0].top,F.b-H-6)),ok=x=>V.every(q=>x>=q.right+6||x+W<=q.left-6||y>=q.bottom+6||y+H<=q.top-6),C=[x0,F.l+6,F.r-W-6,...V.flatMap(q=>[q.right+8,q.left-W-8])].filter(x=>x>=F.l&&x+W<=F.r&&ok(x)).sort((p,q)=>Math.abs(p-x0)-Math.abs(q-x0));
   if(C.length){w.style.left=C[0]+'px';w.style.top=y+'px'}else{const d=36*V.length;w.style.left=Math.max(F.l,Math.min(F.r-W,x0+d))+'px';w.style.top=Math.max(F.t,Math.min(F.b-H,y+d))+'px'}}}
 $('.mplus',b).onclick=()=>{w.classList.remove('max');const n=openTool('minuteur',{n:1});n.classList.remove('max')};
 let total=300,left=300,end=0,iv=null;const disp=$('.disp',b),sec=$('.sec',b),go=$('.go',b);
 const draw=()=>{const c=Math.ceil(left);disp.textContent=String(Math.floor(c/60)).padStart(2,'0')+':'+String(c%60).padStart(2,'0');
  const f=total?left/total:0,a=f*2*Math.PI;sec.setAttribute('d',f>.9999?'M50,2 A48,48 0 1,1 49.99,2 Z':`M50,50 L50,2 A48,48 0 ${a>Math.PI?1:0},1 ${50+48*Math.sin(a)},${50-48*Math.cos(a)} Z`);w.classList.toggle('alarm',left<=0&&total>0)};
 const stop=()=>{clearInterval(iv);iv=null;go.innerHTML='<span class=ic-play></span> Démarrer'};
 const set=s=>{stop();total=left=Math.max(0,s);draw()};
 b.addEventListener('click',e=>{const d=e.target.dataset;if(d.s)set(+d.s);if(d.d){const n=Math.max(0,left+ +d.d);if(iv){end+= +d.d*1000;total=Math.max(total,n)}else{total=left=n}draw()}});
 go.onclick=()=>{if(iv){stop();return}if(left<=0)return;end=Date.now()+left*1000;go.innerHTML='<span class=ic-pause></span> Pause';iv=setInterval(()=>{left=Math.max(0,(end-Date.now())/1000);draw();if(left<=0){stop();timeUp(nom())}},100)};
 $('.rs',b).onclick=()=>set(total);w._clean=stop;w._mini={txt:()=>disp.textContent,on:()=>!!iv,tog:()=>go.click()};draw();if(arg&&arg.p)set(+arg.p)/* 14-12 : préréglé sans démarrer (outil ancré) */;if(arg&&arg.s){w._go=x=>{set(x);go.click()};w._go(arg.s)}
 /* 23-12 lot 1 : état repris de / rendu à l'encadré épinglé */
 w._etat=()=>({nom:nom(),tot:total,left:iv?Math.max(0,(end-Date.now())/1000):left,end:iv?end:0});
 if(arg&&arg.ep){ni.value=arg.ep.nom||'';total=arg.ep.tot;left=arg.ep.end?Math.max(0,(arg.ep.end-Date.now())/1000):arg.ep.left;draw();if(arg.ep.end&&left>0)go.click()}titre()}});

T('chrono',{t:'Chronomètre',i:'<span class=ic-timer></span>',c:'cl',w:460,h:330,init(b,w){
 b.innerHTML=`<div class="huge disp">00:00,0</div><div class="row center"><button class="pri go"><span class=ic-play></span> Démarrer</button><button class="tour"><span class=ic-flag></span> Temps</button><button class="rs"><span class=ic-rotate-ccw></span></button></div><div class="tours list" style="font-size:.9em"></div>`;
 let acc=0,t0=0,iv=null;const disp=$('.disp',b),go=$('.go',b),now=()=>acc+(iv?Date.now()-t0:0);
 const f=ms=>{const s=ms/1000;return String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0')+','+Math.floor(ms/100)%10};
 go.onclick=()=>{if(iv){acc+=Date.now()-t0;clearInterval(iv);iv=null;go.innerHTML='<span class=ic-play></span> Reprendre'}else{t0=Date.now();iv=setInterval(()=>disp.textContent=f(now()),50);go.innerHTML='<span class=ic-pause></span> Pause'}};
 $('.tour',b).onclick=()=>{$('.tours',b).insertAdjacentHTML('beforeend',`<div>${$('.tours',b).children.length+1}. ${f(now())}</div>`)};
 $('.rs',b).onclick=()=>{clearInterval(iv);iv=null;acc=0;disp.textContent=f(0);go.innerHTML='<span class=ic-play></span> Démarrer';$('.tours',b).innerHTML=''};w._clean=()=>clearInterval(iv);w._mini={txt:()=>f(now()),on:()=>!!iv,tog:()=>go.click()}}});

const DEF_ELEVES=[].join('\n');
const elTxt=()=>{const v=store.get('eleves','');return!v||/^Élève 1\n/.test(v)?([].concat((store.get('perso',null)||{}).eleves||[]).join('\n')||DEF_ELEVES):v};
const eleves=()=>elTxt().split('\n').map(s=>s.trim()).filter(Boolean);
const today=()=>new Date().toLocaleDateString('sv');
const absToday=()=>{const a=store.get('abs',null);return a&&a.d==today()?a.l:[]};
const presents=()=>{const A=absToday();return eleves().filter(n=>!A.includes(n))};
const EL_FILE='Élèves.json';
/* 07-12 : lecture d'une liste collée depuis un tableur (CLASSE, ONDE, Pronote…) */
function elParse(t){t=String(t||'').replace(/\r/g,'');let L=t.split('\n').filter(l=>l.trim());
 if(L.length==1&&/[,;]/.test(L[0]))L=L[0].split(/[,;]/);
 const nz=c=>c.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9#°]/g,'');
 const HD=/^(nom|noms|eleve|eleves|prenom|prenoms|n|no|n°|numero|num|#|classe|niveau|sexe|genre|ne|datedenaissance|naissance|groupe|ulis|absent|absents)$/;
 let ip=-1,inn=-1;const out=[];
 for(const l of L){const r=l.split(/\t|;/).map(c=>c.trim()),lo=r.map(nz);
  const p=lo.findIndex(c=>/^prenoms?$/.test(c)||/^prenomdel/.test(c));
  if(p>=0){ip=p;inn=lo.findIndex(c=>/^noms?$/.test(c)||/^nomdel/.test(c)||c=='nomdefamille');continue}
  if(lo.every(c=>!c||HD.test(c)))continue;
  const n=ip>=0?r[ip]:r.find(c=>c&&!/^[\d\s./-]+$/.test(c));
  if(n)out.push({p:n.replace(/\s+/g,' '),nm:inn>=0?(r[inn]||'').trim():''})}
 const k={};out.forEach(o=>k[o.p]=(k[o.p]||0)+1);
 return[...new Set(out.map(o=>k[o.p]>1&&o.nm?o.p+' '+o.nm[0].toUpperCase()+'.':o.p))]}
async function elSync(write){if(write)document.dispatchEvent(new Event('tbi-cl'));try{const h=await avDir(false);if(!h)return false;let r=null;try{const f=await(await h.getFileHandle(EL_FILE)).getFile();r=JSON.parse(await f.text())}catch(e){}const lt=store.get('elt',0);
 if(!write&&r&&(r.t||0)>lt){if(r.eleves)store.set('eleves',r.eleves.join('\n'));if(r.abs)store.set('abs',r.abs);store.set('elt',r.t);return true}
 if(write||!r||lt>(r.t||0)){const t=write?Date.now():(lt||Date.now());store.set('elt',t);const wr=await(await h.getFileHandle(EL_FILE,{create:true})).createWritable();await wr.write(JSON.stringify({eleves:eleves(),abs:store.get('abs',null),t}));await wr.close()}}catch(e){}return false}
const listeEd=`<div class="opts ed"><div style="font-size:.7em">Un prénom par ligne (partagé avec le calendrier de l'Avent, enregistré dans le dossier de données) :</div><textarea rows="8" class="ta"></textarea><button class="sv">Enregistrer</button><div style="font-size:.7em;margin-top:.5em">Absents aujourd'hui (exclus du tirage et des groupes) :</div><div class="abs"></div></div>`;
function bindListe(b,after){const ta=$('.ta',b),ab=$('.abs',b);
 const dr=()=>{ta.value=elTxt();const A=absToday();ab.innerHTML=eleves().map(n=>`<label class="abc"><input type="checkbox" value="${esc(n)}" ${A.includes(n)?'checked':''}> ${esc(n)}</label>`).join('')};dr();
 ab.onchange=()=>{store.set('abs',{d:today(),l:$$('input:checked',ab).map(i=>i.value)});elSync(true);after&&after()};
 $('.edb',b).onclick=()=>{dr();$('.ed',b).classList.toggle('open')};$('.sv',b).onclick=()=>{store.set('eleves',elParse(ta.value).join('\n'));elSync(true);dr();$('.ed',b).classList.remove('open');after&&after()};
 elSync(false).then(c=>{if(c){dr();after&&after()}})}

/* 23-12 lot 1 : tirage qui se souvient. Journal des tirages de la période (store 'tir') :
   {k: période, h:[{n: prénom, d: date, x:[absents], q: début du tour avant ce tirage}], e:{prénom: rang du 1er tirage où il était dans la liste}, r: début du tour}.
   Tout se recalcule depuis le journal : annuler = retirer la dernière ligne. Remise à zéro à chaque période (la précédente reste lisible, store 'tirp'). */
/* 23-12 : calendrier par zone (Réglages › Zone de vacances). Une ligne = rentrée puis reprises de Toussaint, Noël, hiver, printemps ; ajouter une ligne par zone et par an. X = Corse, outre-mer : pas de calendrier. */
const TIR=(()=>{const PER={
  A:['2026-09-01','2026-11-02','2027-01-04','2027-03-01','2027-04-26','2027-09-02','2027-11-08','2028-01-03','2028-03-06','2028-05-09'],
  B:['2026-09-01','2026-11-02','2027-01-04','2027-03-08','2027-05-03','2027-09-02','2027-11-08','2028-01-03','2028-02-21','2028-04-24'],
  C:['2026-09-01','2026-11-02','2027-01-04','2027-02-22','2027-04-19','2027-09-02','2027-11-08','2028-01-03','2028-02-28','2028-05-02'],X:[]};
 const choisie=()=>!!PER[store.get('zone',null)],zone=()=>choisie()?store.get('zone','C'):'C';
 const per=()=>{const d=today(),y=+d.slice(0,4)-(d.slice(5)<'08-25'?1:0),L=PER[zone()].filter(x=>x>=y+'-08-25'&&x<(y+1)+'-08-25');return!L.length||d>(y+1)+'-07-10'?null:y+'-P'+Math.max(1,L.filter(x=>x<=d).length)};
 const neuf=()=>({k:per(),h:[],e:{},r:0});
 const sauve=t=>{store.set('tir',t);document.dispatchEvent(new Event('tbi-tir'))};
 const lit=()=>{let t=store.get('tir',null);if(!t||!Array.isArray(t.h))return neuf();if(!t.h.length)return{...t,k:per()};
  const k=per(),dern=t.h[t.h.length-1].d;
  /* hors calendrier connu : nouvelle période après 14 jours sans tirage */
  if(k?t.k!=k:(new Date(today())-new Date(dern))/864e5>=14){store.set('tirp',t);t=neuf();store.set('tir',t)}return t};
 /* c = fois tiré, o = tirages où l'élève était présent, a = tirages d'attente (les absences ne comptent pas) */
 const bilan=(t,L)=>L.map(n=>{let c=0,o=0,a=0;const e=t.e[n];if(e!=null)for(let i=e;i<t.h.length;i++){const z=t.h[i];if(z.x&&z.x.includes(n))continue;o++;if(z.n==n){c++;a=0}else a++}return{n,c,o,a}});
 const unTour=()=>store.get('tirsr',false);
 const urne=t=>{const P=presents();if(!unTour()){const d=t.h.length?t.h[t.h.length-1].n:null;return P.length>1?P.filter(n=>n!=d):P}
  const v=t.h.slice(t.r).map(z=>z.n);return P.filter(n=>!v.includes(n))};
 const choix=(t,U)=>{const B=bilan(t,U),W=B.map(x=>(x.a+1)**2);let s=Math.random()*W.reduce((a,b)=>a+b,0);for(let i=0;i<U.length;i++){s-=W[i];if(s<0)return U[i]}return U[U.length-1]};
 let occ=false;
 /* anime(prénom, fini) est appelé pendant le défilement puis une dernière fois avec l'élève tiré */
 const tire=anime=>{if(occ)return;const t0=lit();if(!presents().length){if(!eleves().length)openTool('classe');else toast('Tout le monde est absent');return}
  occ=true;const D=presents();let k=0;const iv=setInterval(()=>{if(++k<=14)return anime(pick(D),false);clearInterval(iv);occ=false;
   const t=lit(),q=t.r;let U=urne(t);if(!U.length){t.r=t.h.length;U=urne(t)}if(!U.length)return;const n=choix(t,U);
   eleves().forEach(x=>{if(t.e[x]==null)t.e[x]=t.h.length});t.h.push({n,d:today(),x:absToday().filter(x=>x!=n),q});sauve(t);anime(n,true)},70)};
 /* 23-12 lot 3 : semaine de vacances ? (lundi 'AAAA-MM-JJ' ; semaines entières avant chaque reprise de PER, et l'été) */
 const vac=l=>{const m=l.slice(5);if(m>='07-04'&&m<='08-28')return true;const J=(s,n)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+n);return d.toLocaleDateString('sv')};return PER[zone()].some(s=>s.slice(5,7)!='09'&&l>=J(s,-16)&&J(l,4)<s)};
 const dernier=()=>{const h=lit().h,z=h[h.length-1];return z&&z.d==today()?z.n:null};
 const annule=()=>{if(occ||!dernier())return null;const t=lit(),z=t.h.pop();t.r=Math.min(z.q||0,t.h.length);for(const n in t.e)if(t.e[n]>t.h.length)t.e[n]=t.h.length;sauve(t);return z.n};
 const renomme=(o,v)=>['tir','tirp'].forEach(c=>{const t=store.get(c,null);if(!t||!t.h)return;t.h.forEach(z=>{if(z.n==o)z.n=v;if(z.x)z.x=z.x.map(n=>n==o?v:n)});if(t.e&&t.e[o]!=null){t.e[v]=t.e[o];delete t.e[o]}store.set(c,t)});
 return{vac,choisie,lit,bilan,tire,annule,dernier,renomme,urne,unTour,zone,
  setTour:v=>{store.set('tirsr',!!v);const t=lit();t.r=t.h.length;sauve(t)},setZone:z=>{const t=lit();store.set('zone',z);t.k=per();sauve(t)},zero:()=>sauve(neuf()),nouveauTour:()=>{const t=lit();t.r=t.h.length;sauve(t)}}})();
/* zone pas encore choisie : la question s'affiche dans les outils qui en dépendent, puis disparaît */
const ZON={A:'Besançon, Bordeaux, Clermont-Ferrand, Dijon, Grenoble, Limoges, Lyon, Poitiers',B:'Aix-Marseille, Amiens, Lille, Nancy-Metz, Nantes, Nice, Normandie, Orléans-Tours, Reims, Rennes, Strasbourg',C:'Créteil, Montpellier, Paris, Toulouse, Versailles',X:'Corse et outre-mer : les vacances ne sont pas prises en compte'};
const zonB=()=>Object.keys(ZON).map(z=>`<button type="button" data-zone="${z}" title="${ZON[z]}" class="${TIR.choisie()&&z==TIR.zone()?'on':''}">${z=='X'?'Autre':z}</button>`).join('');
const zonQ=()=>TIR.choisie()?'':`<div class="zonq">Votre zone de vacances ? ${zonB()}</div>`;
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-zone]');if(t)TIR.setZone(t.dataset.zone)});
T('tirage',{t:'Tirage',i:'<span class=ic-target></span>',c:'cl',w:640,h:460,init(b,w){
 b.innerHTML=`<div class="row center"><button class="pri go"><span class=ic-target></span> Tirer au sort</button><button class="tan" title="Le dernier tirage du jour ne compte plus"><span class=ic-undo-2></span> Annuler ce tirage</button><button class="tpb"><span class=ic-chart-column></span> Participation</button><button class="edb"><span class=ic-pencil></span> Liste</button></div><div class="row center tsr">${chk('sr','chacun passe une fois avant de recommencer',TIR.unTour())}<button class="reset"><span class=ic-rotate-ccw></span> Nouveau tour</button></div>${listeEd}<div class="huge nm" style="margin:.3em 0;font-size:3.5em">?</div><div class="center rest" style="font-size:.7em;color:var(--t-mu,#666)"></div><div class="center deja" style="font-size:.75em;color:var(--t-mu,#666)"></div><div class="tpa" hidden></div><div class="zoni"></div>`;
 const nm=$('.nm',b),pa=$('.tpa',b);let anc=false;
 const panneau=()=>{if(pa.hidden)return;const old=store.get('tirp',null),t=anc&&old?old:TIR.lit(),B=TIR.bilan(t,eleves()).sort((x,y)=>y.a-x.a||x.n.localeCompare(y.n,'fr')),N=t.h.length;
  pa.innerHTML=`<div class="tph"><b>${anc&&old?'Période précédente':'Depuis le début de la période'} : ${N} tirage${N>1?'s':''}</b>${old&&old.h.length?`<button class="tpo">${anc?'Période en cours':'Période précédente'}</button>`:''}${anc&&old?'':`<button class="tp0"><span class=ic-rotate-ccw></span> Remettre à zéro</button>`}</div><div class="tpl">${B.map(x=>`<div><b>${esc(x.n)}</b><span>${x.c} fois</span><span>${x.o?Math.round(100*x.c/x.o)+' %':'–'}</span><i style="--v:${x.o?Math.round(100*x.c/x.o):0}%"></i></div>`).join('')}</div><div class="tpn">En tête : ceux qui attendent depuis le plus longtemps. % = part des tirages où l'élève est sorti quand il était présent.</div>`};
 const upd=()=>{$('.zoni',b).innerHTML=zonQ();const t=TIR.lit(),j=today(),J=t.h.filter(z=>z.d==j).map(z=>z.n),na=absToday().length,T1=TIR.unTour();
  $('.rest',b).textContent=[T1?`${TIR.urne(t).length} restant(s) dans ce tour`:'Plus un élève attend, plus il a de chances',na?`${na} absent${na>1?'s':''}`:''].filter(Boolean).join(' · ');
  $('.deja',b).textContent=J.length?'Aujourd\'hui : '+J.join(' · ')+'.':'';$('.tan',b).disabled=!J.length;$('.reset',b).style.display=T1?'':'none';panneau()};
 $('.go',b).onclick=()=>TIR.tire(n=>nm.textContent=n);
 $('.tan',b).onclick=()=>{const n=TIR.annule();if(n){nm.textContent='?';toast('Tirage annulé : '+esc(n))}};
 $('.tpb',b).onclick=()=>{pa.hidden=!pa.hidden;$('.tpb',b).classList.toggle('on',!pa.hidden);panneau()};
 $('[data-k=sr]',b).onchange=e=>TIR.setTour(e.target.checked);$('.reset',b).onclick=()=>TIR.nouveauTour();
 pa.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;if(t.classList.contains('tpo')){anc=!anc;panneau()}if(t.classList.contains('tp0'))askYes(t,'Effacer les tirages de la période ?',()=>{TIR.zero();nm.textContent='?'})});
 tantQue(w,'tbi-tir',upd);bindListe(b,()=>document.dispatchEvent(new Event('tbi-tir')));upd()}});

/* 23-12 lot 3 : métiers de la classe. store 'met' = {L:[{id,n: nom,k: nombre d'élèves}], mode:'rot'|'tir', auto, vue:'el'|'met',
   w: lundi du dernier calcul, ro:{id métier:[élèves]} et E: liste d'élèves connue (rotation, placement libre, trous possibles), al:{id métier:[élèves]} et alw: lundi du tirage, c:{élève: fois servi avant ce tirage}, p:{élève: métier précédent}}.
   Rotation : liste d'élèves fixe, les étiquettes descendent d'un cran par semaine de classe (lundi, vacances sautées par TIR.vac). */
const MET=(()=>{const iso=d=>d.toLocaleDateString('sv'),plus=(l,n)=>{const d=new Date(l+'T12:00');d.setDate(d.getDate()+n);return iso(d)};
 const lundi=()=>{const d=new Date();d.setHours(12);d.setDate(d.getDate()-(d.getDay()+6)%7);return iso(d)};
 const DEF=[['Distribution',2],['Tableau',1],['Date',1],['Chef de rang',2],['Lumières et portes',1],['Bibliothèque',1],['Balayage',2],['Messager',1]];
 const sauve=m=>{store.set('met',m);document.dispatchEvent(new Event('tbi-met'))};
 /* rotation : complète ou corrige les places. Élève parti → le suivant de l'ancienne liste ; métier ou place en plus → premier élève sans métier */
 const cale=m=>{const E=eleves();if(!E.length)return;const V=m.E||E,suit=n=>{const k=V.indexOf(n);for(let i=1;k>=0&&i<=V.length;i++){const x=V[(k+i)%V.length];if(E.includes(x))return x}return null};
  /* ancien format (métiers à la suite) : on repart de l'élève qui avait le 1er métier */
  let d=0;if(!m.ro){m.ro={};d=Math.max(0,E.indexOf(m.a))}delete m.a;delete m.i;const R={};m.L.forEach(x=>R[x.id]=(m.ro[x.id]||[]).slice(0,x.k).map(n=>E.includes(n)?n:suit(n)).filter(Boolean));
  m.L.forEach(x=>{while(R[x.id].length<x.k){const pris=Object.values(R).flat(),c=R[x.id],k0=c.length?E.indexOf(c[c.length-1])+1:d,O=E.map((_,i)=>E[(k0+i)%E.length]);c.push(O.find(n=>!pris.includes(n))||O[0])}});m.ro=R;m.E=E};
 const decale=(m,n)=>{const E=eleves(),N=E.length;if(!N)return;cale(m);for(const id in m.ro)m.ro[id]=m.ro[id].map(e=>E[((E.indexOf(e)+n)%N+N)%N])};
 const lit=()=>{let m=store.get('met',null);const l=lundi();if(!m||!Array.isArray(m.L)){m={L:DEF.map(([n,k],i)=>({id:i+1,n,k})),mode:'rot',auto:true,vue:'el',w:l,al:{},alw:null,c:{},p:{}};cale(m);store.set('met',m);return m}
  if(m.w<l){let n=0;for(let x=plus(m.w,7);x<=l;x=plus(x,7))if(!TIR.vac(x))n++;m.w=l;if(m.auto&&m.mode=='rot'&&n)decale(m,n);store.set('met',m)}
  cale(m);return m};
 const prochain=()=>{let x=plus(lundi(),7);for(let i=0;i<12&&TIR.vac(x);i++)x=plus(x,7);return x};
 /* une place par élève demandé : [{m: métier, e: élève ou null}] */
 const places=m=>{const E=eleves();cale(m);return m.L.flatMap(x=>Array.from({length:x.k},(_,q)=>{const e=((m.mode=='rot'?m.ro||{}:m.al)[x.id]||[])[q];return{m:x,q,e:e&&E.includes(e)?e:null}}))};
 /* tirage : d'abord ceux qui ont eu le moins de métiers, en évitant de redonner le même. Retirer dans la même semaine remplace le tirage. */
 const tire=()=>{const m=lit(),E=eleves(),l=lundi();if(!E.length)return;if(m.alw&&m.alw!=l){m.p={};for(const id in m.al)m.al[id].forEach(n=>{m.c[n]=(m.c[n]||0)+1;m.p[n]=+id})}
  const S=m.L.flatMap(x=>Array(x.k).fill(x.id)),O=shuffle(E).sort((a,b)=>(m.c[a]||0)-(m.c[b]||0));let best=null;const Q=S.map((_,j)=>O[j%O.length]);
  for(let t=0;t<60;t++){const R=shuffle(Q),r=R.filter((n,j)=>m.p[n]==S[j]).length;if(!best||r<best.r)best={r,R};if(!r)break}
  m.al={};S.forEach((id,j)=>(m.al[id]=m.al[id]||[]).push(best.R[j]));m.alw=l;sauve(m)};
 const renomme=(o,v)=>{const m=store.get('met',null);if(!m)return;if(m.a==o)m.a=v;if(m.E)m.E=m.E.map(n=>n==o?v:n);[m.al,m.ro||{}].forEach(z=>{for(const id in z)z[id]=z[id].map(n=>n==o?v:n)});['c','p'].forEach(k=>{if(m[k]&&m[k][o]!=null){m[k][v]=m[k][o];delete m[k][o]}});store.set('met',m)};
 return{lit,sauve,decale,places,tire,renomme,lundi,prochain}})();
T('metiers',{t:'Métiers',i:'<span class=ic-briefcase></span>',c:'cl',w:820,h:640,init(b,w){b.classList.add('me');let cfg=false,pl=false,sel='',anim='';
 const jour=l=>new Date(l+'T12:00').toLocaleDateString('fr-FR',{day:'numeric',month:'long'}).replace(/^1 /,'1er ');
 const seg=(k,v,L)=>`<span class="me-s">${L.map(([x,t])=>`<button data-${k}="${x}" class="${x==v?'on':''}">${t}</button>`).join('')}</span>`;
 const r=()=>{const m=MET.lit(),E=eleves(),A=absToday(),l=MET.lundi(),V=TIR.vac(l),rot=m.mode=='rot';
  if(!E.length){b.innerHTML='<div class="center" style="margin:auto"><p>Il faut d\'abord la liste des élèves.</p><button class="pri" data-x="classe"><span class=ic-users></span> Ma classe</button></div>';return}
  const nom=n=>`<b class="${A.includes(n)?'abs':''}" ${A.includes(n)?'title="Absent aujourd\'hui"':''}>${esc(n)}</b>`;
  if(cfg){b.innerHTML=`<div class="row center">${seg('mode',m.mode,[['rot','Rotation'],['tir','Tirage au sort']])}<button class="pri" data-x="cfg"><span class=ic-check></span> Terminé</button></div>
   ${rot?`<div class="row center me-o">${chk('auto','avancer d\'un cran chaque lundi de classe',m.auto)}<button data-x="pl"><span class=ic-hand></span> Placer les métiers</button></div>`:''}
   <div class="me-l">${m.L.map((x,i)=>`<div data-i="${i}"><button data-x="up" title="Monter" ${i?'':'disabled'}><span class=ic-chevron-up></span></button><input class="me-n" value="${esc(x.n)}" maxlength="30" aria-label="Métier" autocomplete="off"><button data-x="moins" title="Un élève de moins" ${x.k<2?'disabled':''}><span class=ic-minus></span></button><span class="me-k">${x.k} élève${x.k>1?'s':''}</span><button data-x="plus" title="Un élève de plus" ${x.k>9?'disabled':''}><span class=ic-plus></span></button><button data-x="sup" title="Supprimer"><span class=ic-trash-2></span></button></div>`).join('')}</div>
   <div class="row center"><button data-x="add"><span class=ic-plus></span> Ajouter un métier</button></div>`;return}
  b.classList.toggle('me-pl',pl&&rot);if(pl&&rot){const P=MET.places(m);b.innerHTML=`<div class="row center"><button class="pri" data-x="pl"><span class=ic-check></span> Terminé</button></div><div class="center me-i">Glisser un métier jusqu'à un élève, ou toucher le métier puis l'élève.${V&&m.auto?` Les placer comme avant les vacances : tout descendra d'un cran le lundi ${jour(MET.prochain())}.`:''}</div><div class="me-e" style="--n:${Math.ceil(E.length/(E.length>12?2:1))}">${E.map(n=>`<div data-e="${esc(n)}"><b>${esc(n)}</b><span>${P.filter(p=>p.e==n).map(p=>`<i data-p="${p.m.id}:${p.q}" class="${sel==p.m.id+':'+p.q?'sel':''}">${esc(p.m.n)}</i>`).join('')}</span></div>`).join('')}</div>`;return}
  const P=MET.places(m),vide=!rot&&!P.some(p=>p.e),nv=!rot&&!vide&&!V&&m.alw!=l;
  const info=rot?(m.auto?(V?'Vacances · ':'')+'Prochain changement : lundi '+jour(MET.prochain()):'Changement à la main'):vide?'Aucun tirage pour l\'instant':nv?'Nouvelle semaine : tirage à refaire':'Tirage de la semaine du '+jour(m.alw);
  let H;if(m.vue=='met')H=`<div class="me-c">${m.L.map(x=>`<div><span>${esc(x.n)}</span>${P.filter(p=>p.m==x).map(p=>p.e?nom(p.e):'<b>…</b>').join('')}</div>`).join('')}</div>`;
  else H=`<div class="me-e" style="--n:${Math.ceil(E.length/(E.length>12?2:1))}">${E.map(n=>`<div>${nom(n)}<span>${P.filter(p=>p.e==n).map(p=>`<i>${esc(p.m.n)}</i>`).join('')}</span></div>`).join('')}</div>`;
  b.innerHTML=`<div class="row center">${rot?'<button data-x="rec" title="Remonter les métiers d\'un cran"><span class=ic-chevron-up></span> Reculer</button><button data-x="av" title="Descendre les métiers d\'un cran"><span class=ic-chevron-down></span> Avancer</button>':'<button class="pri" data-x="tire"><span class=ic-dices></span> Tirer au sort</button>'}${seg('vue',m.vue,[['el','Par élève'],['met','Par métier']])}<button data-x="cfg"><span class=ic-settings></span> Régler</button></div><div class="center me-i${nv?' nv':''}">${info}</div>${zonQ()}<div class="${anim}">${H}</div>`;anim=''};
 b.addEventListener('click',e=>{const t=e.target.closest('button');if(!t||t.disabled)return;const m=MET.lit(),x=t.dataset.x,d=t.closest('[data-i]'),i=d?+d.dataset.i:-1;
  if(t.dataset.mode){m.mode=t.dataset.mode;return MET.sauve(m)}if(t.dataset.vue){m.vue=t.dataset.vue;return MET.sauve(m)}
  if(x=='classe')return openTool('classe');if(x=='cfg'){cfg=!cfg;return r()}if(x=='pl'){pl=!pl;cfg=false;sel='';return r()}
  if(x=='av'||x=='rec'){MET.decale(m,x=='av'?1:-1);anim='me-'+x;return MET.sauve(m)}
  if(x=='tire'){const go=()=>{anim='me-t';MET.tire()};return m.alw==MET.lundi()&&MET.places(m).some(p=>p.e)?askYes(t,'Refaire le tirage de cette semaine ?',go):go()}
  if(x=='plus')m.L[i].k++;else if(x=='moins')m.L[i].k--;else if(x=='up')m.L.splice(i-1,0,m.L.splice(i,1)[0]);
  else if(x=='sup')return askYes(t,'Supprimer « '+esc(m.L[i].n)+' » ?',()=>{const z=MET.lit(),id=m.L[i].id;z.L=z.L.filter(q=>q.id!=id);delete z.al[id];MET.sauve(z)});
  else if(x=='add'){m.L.push({id:Math.max(0,...m.L.map(q=>q.id))+1,n:'Nouveau métier',k:1});MET.sauve(m);const n=$$('.me-n',b).pop();if(n){n.focus();n.select()}return}
  else return;MET.sauve(m)});
 b.addEventListener('change',e=>{const m=MET.lit(),t=e.target;if(t.dataset.k=='auto')m.auto=t.checked;
  else if(t.classList.contains('me-n')){const x=m.L[+t.closest('[data-i]').dataset.i],v=t.value.trim();if(!v){t.value=x.n;return}x.n=v;store.set('met',m);return}else return;MET.sauve(m)});
 /* 23-12 : placement libre des métiers (rotation) : glisser, ou toucher le métier puis l'élève */
 const pose=(k,e)=>{const m=MET.lit(),[id,q]=k.split(':');if(m.ro[id]&&m.ro[id][q]!=null)m.ro[id][q]=e;sel='';MET.sauve(m);r()};
 b.addEventListener('pointerdown',ev=>{if(!pl)return;const i=ev.target.closest('[data-p]'),l0=ev.target.closest('[data-e]');if(!l0)return;ev.preventDefault();const k=i&&i.dataset.p,x0=ev.clientX,y0=ev.clientY;let g=null,cib=null;
  const sous=e=>{const z=document.elementFromPoint(e.clientX,e.clientY),l=z&&z.closest('[data-e]');return l&&b.contains(l)?l:null};
  const mv=e=>{if(!i||!g&&Math.hypot(e.clientX-x0,e.clientY-y0)<8)return;if(!g){g=document.createElement('div');g.className='me-g';g.textContent=i.textContent;g.style.fontSize=getComputedStyle(i).fontSize;document.body.appendChild(g);i.classList.add('pris')}
   g.style.left=e.clientX+'px';g.style.top=e.clientY+'px';const l=sous(e);if(l!=cib){cib&&cib.classList.remove('cib');cib=l;l&&l.classList.add('cib')}};
  const fin=e=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',fin);removeEventListener('pointercancel',fin);if(g){g.remove();return e.type=='pointerup'&&cib?pose(k,cib.dataset.e):r()}
   if(e.type!='pointerup')return;if(k){sel=sel==k?'':k;r()}else if(sel)pose(sel,l0.dataset.e)};
  addEventListener('pointermove',mv);addEventListener('pointerup',fin);addEventListener('pointercancel',fin)});
 tantQue(w,'tbi-met',r);tantQue(w,'tbi-tir',r);tantQue(w,'visibilitychange',()=>{if(!cfg)r()});r()}});

T('groupes',{t:'Groupes',i:'<span class=ic-users></span>',c:'cl',w:720,h:520,init(b,w,arg){
 b.innerHTML=`<div class="row"><select class="md"><option value="t">Groupes de</option><option value="n">Nombre de groupes :</option></select><input type="number" class="k" value="4" min="1" max="12"><button class="pri go"><span class=ic-shuffle></span> Former</button><button class="ilp" title="Groupes d'après les tables du plan de classe"><span class=ic-layout-grid></span> Îlots du plan</button><button class="edb"><span class=ic-pencil></span> Liste</button></div>${listeEd}<div class="grpcards out"></div>`;
 const go=()=>{if(!eleves().length)return openTool('classe');const L=shuffle(presents()),k=Math.max(1,+$('.k',b).value),n=$('.md',b).value=='t'?Math.max(1,Math.round(L.length/k)):k,G=Array.from({length:n},()=>[]);L.forEach((e,i)=>G[i%n].push(e));mt(G)},mt=G=>{
  $('.out',b).innerHTML=G.map((g,i)=>`<div><b>Groupe ${i+1}</b><br>${g.map(esc).join('<br>')}<span class="gsc"><button data-g="-" title="Retirer un point"><span class=ic-minus></span></button><b>0</b><button data-g="+" title="Ajouter un point"><span class=ic-plus></span></button></span></div>`).join('')};
 $('.out',b).addEventListener('click',e=>{const t=e.target.closest('[data-g]');if(!t)return;const v=$('b',t.parentNode),n=Math.max(0,+v.textContent+(t.dataset.g=='+'?1:-1));v.textContent=n;
  const S=$$('.gsc b',b).map(x=>+x.textContent),M=Math.max(...S);$$('.gsc',b).forEach((x,i)=>x.classList.toggle('top',M>0&&S[i]==M))});
 $('.go',b).onclick=go;bindListe(b,go);$('.ilp',b).onclick=()=>{const G=plcGroupes(presents());G&&mt(G)};arg&&arg.G?mt(arg.G):go()}});

/* 23-12 lot 4 (pour les collègues) : ateliers, appel, sac. Outils partagés : segments, impression (cadre caché, boîte d'impression du système → papier ou PDF). */
const l4seg=(k,v,L)=>`<span class="l4-s">${L.map(([x,t])=>`<button data-${k}="${x}" class="${x==v?'on':''}">${t}</button>`).join('')}</span>`;
const l4sans='<div class="center l4-v"><p>Il faut d\'abord la liste des élèves.</p><button class="pri" data-x="classe"><span class=ic-users></span> Ma classe</button></div>';
function imprime(titre,html,paysage){$('#l4imp')?.remove();const f=document.createElement('iframe');f.id='l4imp';f.style.cssText='position:fixed;left:-9999px;top:0;width:1100px;height:800px;border:0';
 f.srcdoc=`<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>${esc(titre)}</title><style>@page{size:A4 ${paysage?'landscape':'portrait'};margin:12mm}body{font:11pt Arial,sans-serif;color:#000;margin:0}h1{font-size:15pt;margin:0 0 4mm}table{border-collapse:collapse;width:100%}th,td{border:1px solid #000;padding:1.5mm 2mm;text-align:center}th:first-child,td:first-child{text-align:left}tr{break-inside:avoid}thead{display:table-header-group}.pt{font-size:9pt}.pt th,.pt td{padding:.8mm}p{margin:4mm 0 0}</style></head><body><h1>${esc(titre)}</h1>${html}</body></html>`;
 f.onload=()=>{f.contentWindow.focus();f.contentWindow.print()};document.body.appendChild(f)}

/* Ateliers : store 'atl' = {A:[{id,n: nom,c: consigne}], N: nombre de groupes, G:[[prénoms]], t: tour en cours, vue:'tour'|'plan'}.
   Tour t : le groupe g est à l'atelier (g+t) modulo K, K = le plus grand des deux nombres → jamais deux groupes au même atelier, et chacun passe partout en K tours. */
const ATL=(()=>{const DEF=[['Avec l\'enseignant',''],['Autonomie',''],['Lecture',''],['Jeu','']];
 const lit=()=>{let m=store.get('atl',null);if(!m||!Array.isArray(m.A))m={A:DEF.map(([n,c],i)=>({id:i+1,n,c})),N:4,G:[],t:0,vue:'tour'};m.G=Array.from({length:m.N},(_,i)=>m.G[i]||[]);m.t=Math.min(m.t,tours(m)-1);return m};
 const tours=m=>Math.max(m.N,m.A.length,1);
 const sauve=m=>{store.set('atl',m);document.dispatchEvent(new Event('tbi-atl'))};
 const forme=m=>{m.G=Array.from({length:m.N},()=>[]);shuffle(presents()).forEach((n,i)=>m.G[i%m.N].push(n));m.t=0};
 const renomme=(o,v)=>{const m=store.get('atl',null);if(m&&m.G){m.G=m.G.map(g=>g.map(n=>n==o?v:n));store.set('atl',m)}};
 return{lit,sauve,tours,forme,renomme,at:(m,g,t)=>m.A[(g+t)%tours(m)]||null}})();
T('ateliers',{t:'Ateliers',i:'<span class=ic-repeat></span>',c:'cl',w:900,h:640,init(b,w){b.classList.add('l4','atl');let cfg='',sel=null;
 const r=()=>{const m=ATL.lit(),E=eleves(),A=absToday(),K=ATL.tours(m),nom=n=>`<span class="${A.includes(n)?'abs':''}" ${A.includes(n)?'title="Absent aujourd\'hui"':''}>${esc(n)}</span>`,gr=g=>m.G[g].filter(n=>E.includes(n));
  if(cfg){const sg=E.filter(n=>!m.G.some(g=>g.includes(n))),et=n=>`<button class="atl-e${n==sel?' on':''}${A.includes(n)?' abs':''}" data-n="${esc(n)}">${esc(n)}</button>`;
   b.innerHTML=`<div class="row center">${l4seg('cfg',cfg,[['at','Ateliers'],['gr','Groupes']])}<button class="pri" data-x="fin"><span class=ic-check></span> Terminé</button></div>`+(cfg=='at'
    ?`<div class="l4-l">${m.A.map((x,i)=>`<div data-i="${i}"><button data-x="up" title="Monter" ${i?'':'disabled'}><span class=ic-chevron-up></span></button><input data-f="n" value="${esc(x.n)}" maxlength="40" aria-label="Atelier" autocomplete="off"><input data-f="c" class="lg" value="${esc(x.c)}" maxlength="160" placeholder="Consigne (facultatif)" aria-label="Consigne" autocomplete="off"><button data-x="sup" title="Supprimer" ${m.A.length<2?'disabled':''}><span class=ic-trash-2></span></button></div>`).join('')}</div><div class="row center"><button data-x="add" ${m.A.length>9?'disabled':''}><span class=ic-plus></span> Ajouter un atelier</button></div>`
    :`<div class="row center"><button data-x="gm" title="Un groupe de moins" ${m.N<2?'disabled':''}><span class=ic-minus></span></button><b class="l4-k">${m.N} groupe${m.N>1?'s':''}</b><button data-x="gp" title="Un groupe de plus" ${m.N>9?'disabled':''}><span class=ic-plus></span></button><button data-x="forme"><span class=ic-shuffle></span> Former au hasard</button><button data-x="ilp" title="Groupes d'après les tables du plan de classe"><span class=ic-layout-grid></span> Îlots du plan</button></div>
     ${E.length?`<div class="center l4-i">${sel?'Touchez le groupe où placer '+esc(sel):'Pour déplacer un élève, touchez son prénom puis un groupe'}</div><div class="atl-g">${m.G.map((_,g)=>`<div data-g="${g}"><b>Groupe ${g+1}</b><div>${gr(g).map(et).join('')}</div></div>`).join('')}${sg.length||sel?`<div data-g="-1" class="sg"><b>Sans groupe</b><div>${sg.map(et).join('')}</div></div>`:''}</div>`:'<div class="center l4-i">Sans liste d\'élèves, le planning affiche seulement les numéros de groupes.</div><div class="center"><button data-x="classe"><span class=ic-users></span> Ma classe</button></div>'}`);return}
  const H=m.vue=='plan'?`<table class="l4-t"><tr><th></th>${Array.from({length:K},(_,t)=>`<th class="${t==m.t?'ici':''}">Tour ${t+1}</th>`).join('')}</tr>${m.G.map((_,g)=>`<tr><th>Groupe ${g+1}</th>${Array.from({length:K},(_,t)=>{const x=ATL.at(m,g,t);return`<td class="${t==m.t?'ici':''}">${x?esc(x.n):'–'}</td>`}).join('')}</tr>`).join('')}</table>`
   :`<div class="atl-c">${m.G.map((_,g)=>{const x=ATL.at(m,g,m.t);return`<div><i>Groupe ${g+1}</i><b>${x?esc(x.n):'Pas d\'atelier'}</b>${x&&x.c?`<em>${esc(x.c)}</em>`:''}${gr(g).length?`<p>${gr(g).map(nom).join(', ')}</p>`:''}</div>`}).join('')}</div>`;
  b.innerHTML=`<div class="row center"><button data-x="pr" title="Tour précédent" ${m.t?'':'disabled'}><span class=ic-chevron-left></span></button><b class="l4-k">Tour ${m.t+1} sur ${K}</b><button class="pri" data-x="sv" ${m.t<K-1?'':'disabled'}>Tour suivant <span class=ic-chevron-right></span></button>${m.t?'<button data-x="t0" title="Revenir au premier tour"><span class=ic-rotate-ccw></span></button>':''}${l4seg('vue',m.vue,[['tour','Tour en cours'],['plan','Planning']])}<button data-x="imp"><span class=ic-printer></span> Imprimer</button><button data-x="cfg"><span class=ic-settings></span> Régler</button></div>${H}`};
 b.addEventListener('click',e=>{const t=e.target.closest('button'),m=ATL.lit();
  if(!t||t.dataset.n!=null){const g=e.target.closest('[data-g]');if(!cfg||(!t&&!g))return;
   if(sel&&g&&(!t||t.dataset.n!=sel)){const k=+g.dataset.g,s=sel;sel=null;m.G=m.G.map(L=>L.filter(n=>n!=s));if(k>=0)m.G[k].push(s);return ATL.sauve(m)}
   if(t){sel=sel==t.dataset.n?null:t.dataset.n;r()}return}
  if(t.disabled)return;const x=t.dataset.x,d=t.closest('[data-i]'),i=d?+d.dataset.i:-1;
  if(t.dataset.cfg){cfg=t.dataset.cfg;sel=null;return r()}if(t.dataset.vue){m.vue=t.dataset.vue;return ATL.sauve(m)}
  if(x=='classe')return openTool('classe');if(x=='cfg'){cfg='at';return r()}if(x=='fin'){cfg='';sel=null;return r()}
  if(x=='pr')m.t--;else if(x=='sv')m.t++;else if(x=='t0')m.t=0;
  else if(x=='gp')m.N++;else if(x=='gm')m.N--;
  else if(x=='forme'){if(!presents().length)return toast(eleves().length?'Tout le monde est absent':'Aucun élève dans la liste');const go=()=>{const z=ATL.lit();ATL.forme(z);sel=null;ATL.sauve(z)};return m.G.some(g=>g.length)?askYes(t,'Refaire tous les groupes ?',go):go()}
  else if(x=='ilp'){const go=()=>{sel=null;plcAteliers()};return m.G.some(g=>g.length)?askYes(t,'Remplacer les groupes ?',go):go()}
  else if(x=='up')m.A.splice(i-1,0,m.A.splice(i,1)[0]);
  else if(x=='sup')return askYes(t,'Supprimer « '+esc(m.A[i].n)+' » ?',()=>{const z=ATL.lit();z.A=z.A.filter(q=>q.id!=m.A[i].id);ATL.sauve(z)});
  else if(x=='add'){m.A.push({id:Math.max(0,...m.A.map(q=>q.id))+1,n:'Nouvel atelier',c:''});ATL.sauve(m);const n=$$('[data-f=n]',b).pop();if(n){n.focus();n.select()}return}
  else if(x=='imp'){const K=ATL.tours(m),E=eleves();return imprime('Planning des ateliers',`<table><thead><tr><th></th>${Array.from({length:K},(_,t)=>`<th>Tour ${t+1}</th>`).join('')}</tr></thead>${m.G.map((L,g)=>`<tr><td><b>Groupe ${g+1}</b>${L.some(n=>E.includes(n))?'<br>'+L.filter(n=>E.includes(n)).map(esc).join(', '):''}</td>${Array.from({length:K},(_,t)=>{const a=ATL.at(m,g,t);return`<td>${a?esc(a.n):'–'}</td>`}).join('')}</tr>`).join('')}</table>${m.A.filter(a=>a.c).map(a=>`<p><b>${esc(a.n)}</b> : ${esc(a.c)}</p>`).join('')}`,true)}
  else return;ATL.sauve(m)});
 b.addEventListener('change',e=>{const t=e.target,d=t.closest('[data-i]');if(!t.dataset.f||!d)return;const m=ATL.lit(),x=m.A[+d.dataset.i],v=t.value.trim();if(t.dataset.f=='n'&&!v){t.value=x.n;return}x[t.dataset.f]=v;store.set('atl',m)});
 tantQue(w,'tbi-atl',r);tantQue(w,'tbi-cl',()=>{sel=null;r()});r()}});

/* 23-12 lot 5 : plan de classe. store 'plc' = {c: n° du plan ouvert, P:[plan], sep:[[a,b]] paires à séparer (jamais affichées sur le plan)}.
   plan = {id, n: nom, W, H: taille de la salle (unités libres), f: 1 = vu du bureau (demi-tour), M:[meubles], S:{'<id meuble>.<n° de place>': prénom}, L:[prénoms qui gardent leur place]}
   meuble = {i: id, k: type (PLC.K), x, y: CENTRE, w, h, r: degrés, n: nom, c: couleur, p: nombre de places, g: n° d'îlot, v: 1 = verrouillé}
   Ajouter un type de meuble = une ligne dans K : [libellé, largeur, hauteur, places, couleur, plan de dessin (0 = au sol, 1 = meuble, 2 = table)]. */
const PLC=(()=>{const K={t1:['Table',90,60,1,'bois',2],t2:['Table double',180,60,2,'bois',2],tr:['Table ronde',170,150,4,'bois',2],
  tab:['Tableau',360,20,0,'blanc',1],bur:['Bureau',160,70,0,'bleu',1],arm:['Armoire',120,50,0,'gris',1],bib:['Bibliothèque',180,40,0,'vert',1],meu:['Meuble bas',150,40,0,'gris',1],ord:['Ordinateur',80,60,0,'bleu',1],evi:['Évier',90,50,0,'bleu',1],
  coin:['Coin',240,180,0,'jaune',0],porte:['Porte',90,90,0,'blanc',1],fen:['Fenêtre',160,16,0,'bleu',1],aut:['Autre',100,60,0,'rose',1]};
 const C={bois:'#ecdcc0',blanc:'#ffffff',gris:'#dde1e7',bleu:'#cde0f7',vert:'#cbe7d1',jaune:'#f8eab0',rose:'#f6d3da'};
 const F={l:[1200,800,'Large'],c:[1000,1000,'Carrée'],h:[800,1100,'Profonde']};
 const rot=(x,y,a)=>{a*=Math.PI/180;return[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)]},r2=n=>Math.round(n*100)/100;
 const boite=(x,y,w,h,r)=>{const a=r*Math.PI/180,c=Math.abs(Math.cos(a)),s=Math.abs(Math.sin(a)),u=(w*c+h*s)/2,v=(w*s+h*c)/2;return[x-u,y-v,x+u,y+v]};
 const bm=m=>boite(m.x,m.y,m.w,m.h,m.r),union=L=>L.reduce((a,b)=>[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[2],b[2]),Math.max(a[3],b[3])]);
 const touche=(a,b,e=0)=>a[0]<b[2]+e-.5&&b[0]<a[2]+e-.5&&a[1]<b[3]+e-.5&&b[1]<a[3]+e-.5;
 const places=m=>{if(!m.p)return[];const R=m.p>3||(m.k=='tr'&&m.p>2)?2:1,N=Math.ceil(m.p/R),w=m.w/N,h=m.h/R;return Array.from({length:m.p},(_,s)=>{const l=Math.floor(s/N),nb=l==R-1?m.p-N*(R-1):N,cx=(s%N-(nb-1)/2)*w,[dx,dy]=rot(cx,(l-(R-1)/2)*h,m.r);return{k:m.i+'.'+s,m,x:m.x+dx,y:m.y+dy,w,h,r:m.r}})};
 const sieges=p=>p.M.flatMap(places),nid=p=>Math.max(0,...p.M.map(m=>m.i))+1,ngr=p=>Math.max(0,...p.M.map(m=>m.g||0))+1;
 const meuble=(p,k,x,y,o)=>{const d=K[k],m={i:nid(p),k,x,y,w:d[1],h:d[2],r:0,n:d[3]?'':d[0],c:d[4],p:d[3],...o};p.M.push(m);return m};
 const borne=(p,L)=>{if(!L.length)return;const b=union(L.map(bm)),dx=b[2]-b[0]>p.W?p.W/2-(b[0]+b[2])/2:b[0]<0?-b[0]:b[2]>p.W?p.W-b[2]:0,dy=b[3]-b[1]>p.H?p.H/2-(b[1]+b[3])/2:b[1]<0?-b[1]:b[3]>p.H?p.H-b[3]:0;L.forEach(m=>{m.x=r2(m.x+dx);m.y=r2(m.y+dy)})};
 const net=p=>{const ok=new Set(sieges(p).map(s=>s.k));for(const k in p.S)if(!ok.has(k))delete p.S[k];const N=Object.values(p.S);p.L=p.L.filter(n=>N.includes(n));return p};
 /* dispositions de départ : remplacent les tables, gardent les autres meubles */
 const D={rang:'Rangées',i4:'Îlots de 4',i6:'Îlots de 6',u:'En U'};
 const dispo=(p,t,n)=>{p.M=p.M.filter(m=>!m.p);p.S={};p.L=[];n=Math.max(1,n);const T0=150,av=p.H-T0-30;
  if(t=='rang'){const B=Math.max(1,Math.min(Math.ceil(n/4),n>30?4:3,Math.floor((p.W-20)/240))),gx=Math.min(90,(p.W-40-B*180)/Math.max(1,B-1)),R=Math.ceil(n/(2*B)),py=Math.min(130,(av-60)/Math.max(1,R-1)),x0=p.W/2-(B*180+(B-1)*gx)/2;
   for(let i=0;i<n;i++){const l=Math.floor(i/(2*B)),c=i%(2*B);meuble(p,'t1',r2(x0+45+c*90+Math.floor(c/2)*gx),r2(T0+30+l*py))}}
  else if(t=='u'){let q=n;for(let l=0;q>0&&l<4;l++){const bm=Math.max(1,Math.floor((p.W-120)/90)-3*l),Y=p.H-70-l*130,sm=Math.max(0,Math.floor((Y-30-T0)/90)),X=bm*45;let b=l?Math.min(q,bm):Math.min(bm,Math.max(1,q-2*Math.min(sm,Math.round(q/4)))),c=Math.min(q-b,2*sm);
    for(let i=0;i<b;i++)meuble(p,'t1',p.W/2+(i-(b-1)/2)*90,Y);const Xb=l?X:b*45;for(let i=0;i<c;i++)meuble(p,'t1',p.W/2+(i%2?1:-1)*(Xb-30),Y-75-Math.floor(i/2)*90,{r:90});q-=b+c}}
  else{const s=t=='i6'?6:4,co=s/2,k=Math.ceil(n/s),iw=co*90,cx=Math.max(1,Math.min(k,Math.ceil(Math.sqrt(k*1.4)),Math.floor((p.W-20)/(iw+30)))),L=Math.ceil(k/cx),px=Math.min(iw+140,(p.W-40-iw)/Math.max(1,cx-1)),py=Math.min(280,(av-120)/Math.max(1,L-1));let r=n;
   for(let i=0;i<k;i++){const z=Math.ceil(r/(k-i));r-=z;const l=Math.floor(i/cx),nb=l==L-1?k-cx*(L-1):cx,X=p.W/2+(i%cx-(nb-1)/2)*px,Y=T0+60+l*py,g=ngr(p);for(let j=0;j<z;j++)meuble(p,'t1',r2(X+(j%co-(co-1)/2)*90),r2(Y-30+Math.floor(j/co)*60),{g})}}
  p.M.forEach(m=>borne(p,[m]))};
 const neuf=(m,n)=>{const p={id:Math.max(0,...m.P.map(q=>q.id))+1,n,W:1200,H:800,f:0,M:[],S:{},L:[]};meuble(p,'tab',600,20);meuble(p,'bur',120,80);meuble(p,'porte',1145,55);dispo(p,'rang',eleves().length||24);return p};
 const lit=()=>{let m=store.get('plc',null);if(!m||!Array.isArray(m.P)||!m.P.length){m={c:0,P:[],sep:[]};m.P.push(neuf(m,'Plan 1'))}m.sep=m.sep||[];m.c=Math.max(0,Math.min(m.c||0,m.P.length-1));return m};
 const sauve=m=>{store.set('plc',m);document.dispatchEvent(new Event('tbi-plc'))};
 const renomme=(o,v)=>{const m=store.get('plc',null);if(!m||!m.P)return;const f=n=>n==o?v:n;m.P.forEach(p=>{for(const k in p.S)p.S[k]=f(p.S[k]);p.L=p.L.map(f)});m.sep=(m.sep||[]).map(c=>c.map(f));sauve(m)};
 /* voisins : même îlot, ou tables à moins de 30 unités (côte à côte ; pas d'un rang à l'autre) */
 const voisins=p=>{const L=sieges(p),B=L.map(s=>boite(s.x,s.y,s.w,s.h,s.r)),V={};L.forEach(s=>V[s.k]=[]);for(let i=0;i<L.length;i++)for(let j=0;j<i;j++)if((L[i].m.g&&L[i].m.g==L[j].m.g)||L[i].m==L[j].m||touche(B[i],B[j],30)){V[L[i].k].push(L[j].k);V[L[j].k].push(L[i].k)}return V};
 /* groupes d'après les tables : même îlot ou tables collées, de haut en bas puis de gauche à droite */
 const ilots=(p,N)=>{const T=p.M.filter(m=>m.p),B=T.map(bm),G=T.map((_,i)=>i),z=i=>G[i]==i?i:G[i]=z(G[i]);for(let i=0;i<T.length;i++)for(let j=0;j<i;j++)if((T[i].g&&T[i].g==T[j].g)||touche(B[i],B[j],8))G[z(i)]=z(j);
  const R={};T.forEach((m,i)=>{const g=R[z(i)]=R[z(i)]||{b:B[i],e:[]};g.b=union([g.b,B[i]]);places(m).forEach(s=>{const n=p.S[s.k];if(n&&N.includes(n))g.e.push(n)})});
  return Object.values(R).filter(g=>g.e.length).sort((a,b)=>Math.abs(a.b[1]-b.b[1])>40?a.b[1]-b.b[1]:a.b[0]-b.b[0]).map(g=>g.e)};
 /* placement au hasard : places gardées intactes, puis échanges tant qu'une paire à séparer est voisine. Renvoie [élèves sans place, paires encore voisines] */
 const hasard=(m,p)=>{const E=eleves(),V=voisins(p),K0=Object.keys(V),S={};for(const k in p.S)if(p.L.includes(p.S[k])&&E.includes(p.S[k]))S[k]=p.S[k];const G=Object.values(S),lib=shuffle(K0.filter(k=>!S[k])),r=shuffle(E.filter(n=>!G.includes(n)));
  const cp={};m.sep.forEach(([a,b])=>{(cp[a]=cp[a]||[]).push(b);(cp[b]=cp[b]||[]).push(a)});const A={...S};lib.forEach((k,i)=>{if(r[i])A[k]=r[i]});
  const nb=k=>A[k]&&cp[A[k]]?V[k].filter(v=>cp[A[k]].includes(A[v])).length:0,tot=()=>K0.reduce((s,k)=>s+nb(k),0)/2;let t=tot();
  for(let i=0;t&&i<6000&&lib.length>1;i++){const bad=lib.filter(nb),a=bad.length?pick(bad):pick(lib),b=pick(lib);if(a==b)continue;[A[a],A[b]]=[A[b],A[a]];const u=tot();if(u<=t||Math.random()<.01)t=u;else[A[a],A[b]]=[A[b],A[a]]}
  p.S={};for(const k in A)if(A[k])p.S[k]=A[k];return[Math.max(0,r.length-lib.length),t]};
 /* dessin : attributs dans le SVG (pas de CSS) pour que l'impression soit identique */
 const taille=(t,L,mx)=>Math.max(9,Math.min(mx,L/(Math.max(3,t.length)*.58)));
 const dessin=(p,o={})=>{const E=eleves(),dem=p.f?180:0,sel=o.sel||[],txt=(x,y,a,t,fs,c)=>`<text transform="translate(${r2(x)} ${r2(y)}) rotate(${r2(a+dem)})" text-anchor="middle" dominant-baseline="central" font-family="Hyperlegible,Arial,sans-serif" font-weight="700" font-size="${r2(fs)}" fill="${c||'#1d2433'}" pointer-events="none">${esc(t)}</text>`;
  const un=m=>{const x=-m.w/2,y=-m.h/2,on=sel.includes(m.i),st=on?'stroke="#007aff" stroke-width="4"':'stroke="#4a5260" stroke-width="1.6"',f=C[m.c]||C.gris;let s;
   if(m.k=='porte')s=`<rect x="${x}" y="${y}" width="${m.w}" height="${m.h}" fill="#fff" fill-opacity="0" ${on?st:'stroke="none"'}/><path d="M${x} ${y}V${-y}A${m.w} ${m.h} 0 0 0 ${-x} ${y}Z" fill="#f4f6f9" stroke="#4a5260" stroke-width="1.6"/><path d="M${x} ${y}V${-y}" stroke="#4a5260" stroke-width="5"/>`;
   else if(m.k=='tr')s=`<ellipse rx="${m.w/2}" ry="${m.h/2}" fill="${f}" ${st}/>`;
   else s=`<rect x="${x}" y="${y}" width="${m.w}" height="${m.h}" rx="${m.k=='coin'?14:m.p?7:4}" fill="${f}" ${m.k=='coin'?'fill-opacity=".6" '+(on?st:'stroke="#4a5260" stroke-width="1.6" stroke-dasharray="8 6"'):st}/>`;
   if(m.k!='tr'&&m.p>1){const R=m.p>3?2:1,N=Math.ceil(m.p/R);for(let i=1;i<N;i++)s+=`<path d="M${r2(x+i*m.w/N)} ${y}V${-y}" stroke="#4a5260" stroke-opacity=".35" stroke-width="1.4"/>`;if(R>1)s+=`<path d="M${x} 0H${-x}" stroke="#4a5260" stroke-opacity=".35" stroke-width="1.4"/>`}
   if(m.v&&o.salle)s+=`<g transform="translate(${-x-11} ${y+11})"><circle r="9" fill="#4a5260"/><path d="M-4 0h8v5h-8zM-2.5 0v-2.5a2.5 2.5 0 0 1 5 0V0" fill="none" stroke="#fff" stroke-width="1.5"/></g>`;
   s=`<g data-m="${m.i}" transform="translate(${m.x} ${m.y}) rotate(${m.r})">${s}</g>`;
   if(m.n&&!m.p){let a=((m.r+(m.h>m.w*1.15?90:0))%180+180)%180;if(a>90)a-=180;const L=Math.max(m.w,m.h)-12,l=Math.min(m.w,m.h),fs=taille(m.n,L,Math.min(22,Math.max(11,l*.8)));
    s+=txt(m.x,m.y,a,m.n,fs)}
   places(m).forEach(q=>{const n=p.S[q.k],ok=n&&E.includes(n),a=q.r*Math.PI/180,c=Math.abs(Math.cos(a)),d=Math.abs(Math.sin(a)),L=Math.min(c>.02?q.w/c:1e4,d>.02?q.h/d:1e4)-(m.k=='tr'?22:8),el=o.eleves;
    if(el)s+=`<rect data-s="${q.k}" x="${-q.w/2+2}" y="${-q.h/2+2}" width="${q.w-4}" height="${q.h-4}" rx="6" transform="translate(${r2(q.x)} ${r2(q.y)}) rotate(${q.r})" fill="${ok&&n==o.pe?'#007aff':'#fff'}" fill-opacity="${ok&&n==o.pe?1:0}" ${o.pe&&!(ok&&n==o.pe)?'stroke="#007aff" stroke-width="2" stroke-dasharray="6 5"':''} style="cursor:${ok?'grab':'pointer'}"/>`;
    if(ok)s+=txt(q.x,q.y,0,n,taille(n,L,22),n==o.pe?'#fff':'');
    if(ok&&el&&p.L.includes(n)){const[u,v]=rot(q.w/2-10,-q.h/2+10,q.r);s+=`<g transform="translate(${r2(q.x+u)} ${r2(q.y+v)}) rotate(${dem})" pointer-events="none"><circle r="8" fill="#4a5260"/><path d="M-3.5 0h7v4h-7zM-2 0v-2a2 2 0 0 1 4 0V0" fill="none" stroke="#fff" stroke-width="1.4"/></g>`}});return s};
  let g='';if(o.salle)g=`<path d="${Array.from({length:Math.floor(p.W/50)},(_,i)=>`M${i*50+50} 0V${p.H}`).join('')}${Array.from({length:Math.floor(p.H/50)},(_,i)=>`M0 ${i*50+50}H${p.W}`).join('')}" stroke="#e6eaf0" stroke-width="1"/>`;
  g+=[0,1,2].map(z=>p.M.filter(m=>K[m.k][5]==z).map(un).join('')).join('');
  if(o.salle&&sel.length){const L=p.M.filter(m=>sel.includes(m.i)),b=union(L.map(bm)),v=L.some(m=>m.v);if(L.length>1)g+=`<rect x="${b[0]-8}" y="${b[1]-8}" width="${b[2]-b[0]+16}" height="${b[3]-b[1]+16}" rx="8" fill="none" stroke="#007aff" stroke-width="2" stroke-dasharray="8 6"/>`;
   if(!v){const bas=b[1]<70,ry=bas?b[3]+38:b[1]-38,rx=(b[0]+b[2])/2;g+=`<path d="M${rx} ${bas?b[3]:b[1]}V${ry}" stroke="#007aff" stroke-width="2"/><g data-h="rot" style="cursor:grab"><circle cx="${rx}" cy="${ry}" r="24" fill="#007aff" fill-opacity="0"/><circle cx="${rx}" cy="${ry}" r="16" fill="#007aff"/><path transform="translate(${rx-9} ${ry-9}) scale(.75)" d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8M21 3v5h-5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    if(L.length==1){const m=L[0],[u,w]=rot(m.w/2,m.h/2,m.r);g+=`<g data-h="tai" style="cursor:nwse-resize"><circle cx="${m.x+u}" cy="${m.y+w}" r="22" fill="#007aff" fill-opacity="0"/><circle cx="${m.x+u}" cy="${m.y+w}" r="10" fill="#fff" stroke="#007aff" stroke-width="4"/></g>`}}}
  (o.gd||[]).forEach(([d,v])=>g+=d=='x'?`<path d="M${v} 0V${p.H}" stroke="#ff3b30" stroke-width="1.5"/>`:`<path d="M0 ${v}H${p.W}" stroke="#ff3b30" stroke-width="1.5"/>`);
  if(o.cad)g+=`<rect x="${Math.min(o.cad[0],o.cad[2])}" y="${Math.min(o.cad[1],o.cad[3])}" width="${Math.abs(o.cad[2]-o.cad[0])}" height="${Math.abs(o.cad[3]-o.cad[1])}" fill="#007aff" fill-opacity=".12" stroke="#007aff" stroke-width="1.5"/>`;
  return`<rect data-sol="1" x="2" y="2" width="${p.W-4}" height="${p.H-4}" rx="10" fill="#fff" stroke="#4a5260" stroke-width="4"/><g ${p.f?`transform="rotate(180 ${p.W/2} ${p.H/2})"`:''}>${g}</g>`};
 const svg=(p,o,att='')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${p.W} ${p.H}" ${att}>${dessin(p,o)}</svg>`;
 return{K,C,F,D,rot,r2,bm,union,touche,places,sieges,nid,ngr,meuble,borne,net,dispo,neuf,lit,sauve,renomme,ilots,hasard,dessin,svg,clip:null}})();
/* groupes tirés du plan ouvert, pour Groupes et Ateliers (null + message si rien d'utilisable) */
const plcGroupes=N=>{const m=store.get('plc',null),G=m&&m.P&&m.P[m.c||0]?PLC.ilots(m.P[m.c||0],N):[];if(!G.length){toast('Placez d\'abord les élèves dans « Plan de classe »');return null}return G};
const plcAteliers=()=>{const G=plcGroupes(eleves());if(!G)return false;if(G.length>10){toast('Plus de 10 îlots : trop pour les ateliers',3000);return false}const a=ATL.lit();a.N=G.length;a.G=G;a.t=0;ATL.sauve(a);return true};
T('places',{t:'Plan de classe',i:'<span class=ic-layout-grid></span>',c:'cl',w:1240,h:820,init(b,w){b.classList.add('l4','plc');
 let D=PLC.lit(),md=store.get('plcmd','el'),sel=[],pe=null,multi=false,pan='',vue=false,gd=[],cad=null,H=[],R=[],dg=null;const P=()=>D.P[D.c],ins=()=>JSON.stringify([D.P,D.c]);
 const S=()=>P().M.filter(m=>sel.includes(m.i)),av=L=>{const G=new Set(L.map(m=>m.g).filter(Boolean));return P().M.filter(m=>L.includes(m)||(m.g&&G.has(m.g)))};
 let moi=false;const garde=()=>{moi=true;PLC.sauve(D);moi=false};
 const fait=(f,q)=>{const a=ins();f(P());PLC.net(P());if(ins()!=a){H.push(a);if(H.length>80)H.shift();R=[]}garde();q||r()};
 const temps=(A,B)=>{if(!A.length)return;B.push(ins());[D.P,D.c]=JSON.parse(A.pop());sel=[];pe=null;garde();r()};
 const bt=(x,ic,t,o='')=>`<button data-x="${x}" ${o}><span class=ic-${ic}></span> ${t}</button>`;
 const etiq=n=>`<button class="atl-e${n==pe?' on':''}" data-n="${esc(n)}">${esc(n)}</button>`;
 const attente=()=>{const N=Object.values(P().S);return eleves().filter(n=>!N.includes(n))};
 const d=()=>{const s=$('.plc-s>svg',b);if(s)s.innerHTML=PLC.dessin(P(),{salle:!vue&&md=='sa',eleves:!vue&&md=='el',sel,pe,gd,cad})};
 const cote=()=>{const p=P();if(md=='el'){const A=attente(),E=eleves();
   if(pan=='sep'){const op='<option value="">Choisir…</option>'+E.map(n=>`<option>${esc(n)}</option>`).join('');return`<b>Paires à séparer</b><small>Jamais affichées sur le plan. À régler hors de la vue des élèves.</small><select class="sa" aria-label="Premier élève">${op}</select><select class="sb" aria-label="Deuxième élève">${op}</select>${bt('sadd','plus','Ajouter')}${D.sep.map(([x,y],i)=>`<div class="plc-p"><span>${esc(x)} / ${esc(y)}</span><button data-x="sdel" data-i="${i}" title="Retirer"><span class=ic-x></span></button></div>`).join('')}${bt('sfin','check','Terminé','class="pri"')}`}
   if(!E.length)return`<b>Élèves</b><small>Il faut d'abord la liste des élèves.</small>${bt('classe','users','Ma classe','class="pri"')}`;
   return`<b>${A.length?'À placer ('+A.length+')':'Tous placés'}</b><small>${pe?'Touchez une table pour '+esc(pe)+'.':'Glissez un prénom sur une table. Sur une table occupée : échange.'}</small><div class="plc-n">${A.map(etiq).join('')}</div>`}
  const L=S();if(L.length){const m=L.length==1?L[0]:null,ta=L.filter(x=>x.p);return`<b>${m?esc(PLC.K[m.k][0]):L.length+' éléments'}</b>${m&&!m.p?`<input data-f="n" value="${esc(m.n)}" maxlength="30" placeholder="Nom" aria-label="Nom" autocomplete="off">`:''}${m&&m.p?`<div class="plc-p"><button data-x="pm" title="Une place de moins" ${m.p<2?'disabled':''}><span class=ic-minus></span></button><span>${m.p} place${m.p>1?'s':''}</span><button data-x="pp" title="Une place de plus" ${m.p>7?'disabled':''}><span class=ic-plus></span></button></div>`:''}
   <div class="plc-c">${Object.keys(PLC.C).map(c=>`<button data-c="${c}" title="Couleur" class="${L.every(x=>x.c==c)?'on':''}" style="--c:${PLC.C[c]}"></button>`).join('')}</div>${bt('fin','check','Terminé','class="pri"')}`}
  const T=z=>Object.entries(PLC.K).filter(([,v])=>!!v[3]==z).map(([k,v])=>`<button data-k="${k}">${v[0]}</button>`).join('');
  return`<small>Touchez ou glissez un élément dans la salle.</small><b>Tables</b><div class="plc-m">${T(true)}<button data-k="i4">Îlot de 4</button><button data-k="i6">Îlot de 6</button></div><b>Meubles</b><div class="plc-m">${T(false)}</div><b>Disposition toute faite</b><div class="plc-m">${Object.entries(PLC.D).map(([k,v])=>`<button data-d="${k}">${v}</button>`).join('')}</div><b>Forme de la salle</b><div class="plc-m">${Object.entries(PLC.F).map(([k,v])=>`<button data-sf="${k}" class="${p.W==v[0]&&p.H==v[1]?'on':''}">${v[2]}</button>`).join('')}</div>`};
 const r=()=>{const p=P(),L=S(),z=L.length?'':'disabled',y=pe&&Object.values(p.S).includes(pe);sel=L.map(m=>m.i);const as=$('.plc-a',b),st=as?as.scrollTop:0;
  b.classList.toggle('vue',vue);
  b.innerHTML=(vue?'':`<div class="row center">${l4seg('md',md,[['el','Élèves'],['sa','Salle']])}<select class="pl" aria-label="Plan">${D.P.map((q,i)=>`<option value="${i}" ${i==D.c?'selected':''}>${esc(q.n)}</option>`).join('')}</select>${bt('plans','settings','Plans',pan=='plans'?'class="on"':'')}${bt('flip','flip-vertical-2','Retourner','title="Demi-tour : vu des élèves / vu du bureau"')}${bt('imp','printer','Imprimer')}${bt('vue','eye','Afficher','title="Le plan seul, en grand"')}</div>
   ${pan=='plans'?`<div class="row center"><input data-f="plan" value="${esc(p.n)}" maxlength="40" aria-label="Nom du plan" autocomplete="off">${bt('pn','plus','Nouveau')}${bt('pd','copy','Dupliquer')}${bt('ps','trash-2','Supprimer',D.P.length<2?'disabled':'')}</div>`:''}
   <div class="row center">${bt('undo','undo-2','Annuler',H.length?'':'disabled')}${bt('redo','redo-2','Rétablir',R.length?'':'disabled')}${md=='sa'
    ?bt('multi','square-dashed','Sélection multiple',multi?'class="on"':'')+bt('tour','rotate-cw','Tourner',z)+bt('dup','copy-plus','Dupliquer',z)+bt('cop','copy','Copier',z)+bt('col','clipboard-paste','Coller',PLC.clip?'':'disabled')+(L.length>1&&L.every(m=>m.g&&m.g==L[0].g)?bt('degr','ungroup','Dissocier'):bt('gr','group','Grouper',L.length>1?'':'disabled'))+bt('ver',L.length&&L.every(m=>m.v)?'lock-open':'lock',L.length&&L.every(m=>m.v)?'Déverrouiller':'Verrouiller',z)+bt('del','trash-2','Supprimer',z)
    :bt('has','shuffle','Placer au hasard','class="pri"')+bt('gar',pe&&p.L.includes(pe)?'lock-open':'lock',pe&&p.L.includes(pe)?'Libérer la place':'Garder la place',y?'':'disabled')+bt('ret','x','Retirer',y?'':'disabled')+bt('vid','brush-cleaning','Tout retirer')+bt('sep','split','À séparer',pan=='sep'?'class="on"':'')+bt('vg','users','Vers Groupes')+bt('va','repeat','Vers Ateliers')}</div>`)
   +`<div class="plc-z">${vue?'':`<div class="plc-a">${cote()}</div>`}<div class="plc-s">${PLC.svg(p,{},'')}</div>${vue?`<button class="plc-v" data-x="vue"><span class=ic-pencil></span> Modifier</button>`:''}</div>`;
  const a2=$('.plc-a',b);if(a2)a2.scrollTop=st;d()};
 /* coordonnées dans la salle (demi-tour compris) */
 const pt=e=>{const s=$('.plc-s>svg',b),q=new DOMPoint(e.clientX,e.clientY).matrixTransform(s.getScreenCTM().inverse()),p=P();return p.f?[p.W-q.x,p.H-q.y]:[q.x,q.y]};
 const dans=e=>{const s=$('.plc-s>svg',b).getScreenCTM(),q=$('.plc-s [data-sol]',b).getBoundingClientRect();return s&&e.clientX>=q.left&&e.clientX<=q.right&&e.clientY>=q.top&&e.clientY<=q.bottom};
 /* place libre la plus proche d'un point */
 const libre=(p,L,x,y)=>{const O=p.M.filter(m=>!L.includes(m)&&m.k!='coin').map(PLC.bm),b0=PLC.union(L.map(PLC.bm)),w0=b0[2]-b0[0],h0=b0[3]-b0[1],cx=(b0[0]+b0[2])/2,cy=(b0[1]+b0[3])/2;let bo=null;
  for(let X=Math.ceil(w0/20)*10+10;X<=p.W-w0/2-10;X+=10)for(let Y=Math.ceil(h0/20)*10+10;Y<=p.H-h0/2-10;Y+=10){const q=Math.hypot(X-x,Y-y);if(bo&&q>=bo[0])continue;const c=[X-w0/2,Y-h0/2,X+w0/2,Y+h0/2];if(!O.some(o=>PLC.touche(o,c)))bo=[q,X,Y]}
  if(!bo)bo=[0,x,y];L.forEach(m=>{m.x=PLC.r2(m.x+bo[1]-cx);m.y=PLC.r2(m.y+bo[2]-cy)});PLC.borne(p,L)};
 const ajoute=(k,at)=>fait(p=>{let L;if(k=='i4'||k=='i6'){const c=k=='i4'?2:3,g=PLC.ngr(p);L=Array.from({length:c*2},(_,j)=>PLC.meuble(p,'t1',(j%c)*90,Math.floor(j/c)*60,{g}))}else L=[PLC.meuble(p,k,0,0)];
  if(at){const u=PLC.union(L.map(PLC.bm)),dx=Math.round((at[0]-(u[0]+u[2])/2)/10)*10,dy=Math.round((at[1]-(u[1]+u[3])/2)/10)*10;L.forEach(m=>{m.x+=dx;m.y+=dy});PLC.borne(p,L)}else libre(p,L,p.W/2,p.H/2);sel=L.map(m=>m.i)});
 const colle=(src,prox)=>fait(p=>{const G={},L=src.map(s=>{const m={...s,i:PLC.nid(p)};delete m.v;if(m.g)m.g=G[m.g]=G[m.g]||PLC.ngr(p);p.M.push(m);return m}),u=PLC.union(L.map(PLC.bm));libre(p,L,prox?(u[0]+u[2])/2:p.W/2,prox?(u[1]+u[3])/2:p.H/2);sel=L.map(m=>m.i)});
 const tourne=(L0,a)=>{const u=PLC.union(L0.map(PLC.bm)),cx=(u[0]+u[2])/2,cy=(u[1]+u[3])/2;return L0.map(m=>{const[x,y]=PLC.rot(m.x-cx,m.y-cy,a);return{...m,x:PLC.r2(cx+x),y:PLC.r2(cy+y),r:((Math.round(m.r+a)%360)+360)%360}})};
 const libres=()=>{const L=S().filter(m=>!m.v);if(!L.length&&sel.length)toast('Élément verrouillé');return L};
 const pose=(n,k)=>{const p=P(),o=p.S[k];if(o==n)return r();if(o&&eleves().includes(o)&&p.L.includes(o)){toast('La place de '+o+' est gardée');return r()}fait(p=>{const a=Object.keys(p.S).find(x=>p.S[x]==n);if(a){if(o)p.S[a]=o;else delete p.S[a]}p.S[k]=n})};
 const retire=n=>fait(p=>{for(const k in p.S)if(p.S[k]==n)delete p.S[k]});
 const act=(x,t)=>{const p=P();
  if(x=='undo')return temps(H,R);if(x=='redo')return temps(R,H);
  if(x=='classe')return openTool('classe');if(x=='vue'){vue=!vue;sel=[];pe=null;pan='';return r()}
  if(x=='flip')return fait(p=>{p.f=p.f?0:1});
  if(x=='imp')return imprime(p.n,PLC.svg(p,{},`style="display:block;margin:0 auto;max-width:100%;height:${p.W>p.H?165:235}mm"`),p.W>p.H);
  if(x=='plans'){pan=pan=='plans'?'':'plans';return r()}
  if(x=='pn'||x=='pd'){fait(()=>{const q=x=='pn'?PLC.neuf(D,'Plan '+(D.P.length+1)):{...JSON.parse(JSON.stringify(p)),id:Math.max(...D.P.map(z=>z.id))+1,n:(p.n+' (copie)').slice(0,40)};D.P.push(q);D.c=D.P.length-1},1);sel=[];pe=null;r();const n=$('[data-f=plan]',b);if(n){n.focus();n.select()}return}
  if(x=='ps')return askYes(t,'Supprimer « '+esc(p.n)+' » ?',()=>{sel=[];pe=null;const i=D.P.findIndex(q=>q.id==p.id);if(i<0||D.P.length<2)return;fait(()=>{D.P.splice(i,1);D.c=Math.max(0,i-1)})});
  if(x=='multi'){multi=!multi;return r()}if(x=='fin'){sel=[];return r()}
  if(x=='tour'){const L=libres();if(!L.length)return;return fait(p=>{tourne(L,L.length==1||L.every(m=>m.g)?45:90).forEach(m=>Object.assign(p.M.find(q=>q.i==m.i),m));PLC.borne(p,p.M.filter(m=>L.some(q=>q.i==m.i)))})}
  if(x=='cop'){if(!sel.length)return;PLC.clip=JSON.parse(JSON.stringify(S()));toast('Copié');return r()}
  if(x=='col')return PLC.clip&&colle(PLC.clip,true);if(x=='dup')return sel.length&&colle(JSON.parse(JSON.stringify(S())),true);
  if(x=='del'){const L=libres();if(!L.length)return;return fait(p=>{p.M=p.M.filter(m=>!L.includes(m));sel=[]})}
  if(x=='gr')return fait(p=>{const g=PLC.ngr(p);S().forEach(m=>m.g=g)});if(x=='degr')return fait(()=>S().forEach(m=>delete m.g));
  if(x=='ver')return fait(()=>{const L=S(),v=!L.every(m=>m.v);L.forEach(m=>{if(v)m.v=1;else delete m.v})});
  if(x=='pp'||x=='pm')return fait(()=>{const m=S()[0],R0=q=>q>3||(m.k=='tr'&&q>2)?2:1,c0=Math.ceil(m.p/R0(m.p)),l0=R0(m.p);m.p+=x=='pp'?1:-1;if(m.k!='tr'){m.w=Math.max(60,Math.round(m.w/c0*Math.ceil(m.p/R0(m.p))/10)*10);m.h=Math.max(40,Math.round(m.h/l0*R0(m.p)/10)*10)}PLC.borne(P(),[m])});
  if(x=='has'){if(!eleves().length)return openTool('classe');const go=()=>{let z;pe=null;fait(p=>{z=PLC.hasard(D,p)});if(z[0])toast('Il manque '+z[0]+' place'+(z[0]>1?'s':'')+' : ajoutez des tables dans « Salle »',3500);else if(z[1])toast('Consignes de placement pas toutes respectées : réessayez ou espacez les tables',3500)};return Object.values(p.S).some(n=>eleves().includes(n)&&!p.L.includes(n))?askYes(t,'Refaire le placement ?',go):go()}
  if(x=='vid')return askYes(t,'Retirer les élèves du plan ? Les places gardées restent.',()=>{pe=null;fait(p=>{for(const k in p.S)if(!p.L.includes(p.S[k]))delete p.S[k]})});
  if(x=='gar')return fait(p=>{p.L=p.L.includes(pe)?p.L.filter(n=>n!=pe):p.L.concat(pe)});if(x=='ret'){const n=pe;pe=null;return retire(n)}
  if(x=='sep'){pan=pan=='sep'?'':'sep';return r()}if(x=='sfin'){pan='';return r()}
  if(x=='sadd'){const u=$('.sa',b).value,v=$('.sb',b).value;if(!u||!v||u==v)return toast('Choisissez deux élèves différents');if(!D.sep.some(c=>c.includes(u)&&c.includes(v)))D.sep.push([u,v]);garde();return r()}
  if(x=='sdel'){D.sep.splice(+t.dataset.i,1);garde();return r()}
  if(x=='vg'){garde();const G=plcGroupes(presents());if(G)openTool('groupes',{t:'Groupes',G});return}
  if(x=='va'){garde();const go=()=>{if(plcAteliers()){const o=$$('#wins .win').find(q=>q._id=='ateliers');if(o)o.style.zIndex=++zTop;else openTool('ateliers')}};return ATL.lit().G.some(g=>g.length)?askYes(t,'Remplacer les groupes des ateliers ?',go):go()}};
 b.addEventListener('click',e=>{const t=e.target.closest('button');if(!t||t.disabled||t.dataset.n!=null||t.dataset.k)return;const q=t.dataset;
  if(q.x)return act(q.x,t);if(q.md){md=q.md;store.set('plcmd',md);sel=[];pe=null;if(pan=='sep')pan='';return r()}
  if(q.c)return fait(()=>S().forEach(m=>m.c=q.c));
  if(q.sf)return fait(p=>{const o=[p.W,p.H],f=PLC.F[q.sf];p.W=f[0];p.H=f[1];p.M.forEach(m=>{m.x=PLC.r2(m.x*p.W/o[0]);m.y=PLC.r2(m.y*p.H/o[1]);PLC.borne(p,[m])})});
  if(q.d){const go=()=>{pe=null;sel=[];fait(p=>{PLC.dispo(p,q.d,eleves().length||24)})};return P().M.some(m=>m.p)?askYes(t,'Remplacer toutes les tables ? Les élèves seront à replacer.',go):go()}});
 b.addEventListener('change',e=>{const t=e.target,v=t.value.trim();if(t.classList.contains('pl')){D.c=+t.value;sel=[];pe=null;garde();return r()}
  if(t.dataset.f=='plan'){if(v)fait(p=>{p.n=v});else t.value=P().n}if(t.dataset.f=='n')fait(()=>{const m=S()[0];if(m)m.n=v})});
 b.addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.dataset.f){e.preventDefault();e.target.blur()}});
 /* étiquette qui suit le doigt (prénom ou meuble de la palette) */
 const suit=(e,txt,lache,tape)=>{const x0=e.clientX,y0=e.clientY,id=e.pointerId;let g=null;const mv=v=>{if(v.pointerId!=id)return;if(!g){if(Math.hypot(v.clientX-x0,v.clientY-y0)<8)return;g=document.createElement('div');g.className='plc-g';g.textContent=txt;document.body.appendChild(g)}g.style.left=v.clientX+'px';g.style.top=v.clientY+'px'},
  fin=v=>{if(v.pointerId!=id)return;removeEventListener('pointermove',mv);removeEventListener('pointerup',fin);removeEventListener('pointercancel',fin);const m=!!g;g&&g.remove();if(!w.isConnected||v.type=='pointercancel')return;m?lache(v):tape()};
  addEventListener('pointermove',mv);addEventListener('pointerup',fin);addEventListener('pointercancel',fin)};
 const surPlace=(n,v)=>{const el=document.elementFromPoint(v.clientX,v.clientY),s=el&&el.closest&&b.contains(el)&&el.closest('[data-s]');pe=null;if(s)return pose(n,s.dataset.s);if(!dans(v)&&Object.values(P().S).includes(n))return retire(n);r()};
 b.addEventListener('pointerdown',e=>{if(e.button||vue||dg)return;const t=e.target,n=t.closest('[data-n]'),k=t.closest('[data-k]');
  if(k){e.preventDefault();return suit(e,k.textContent,v=>{if(dans(v))ajoute(k.dataset.k,pt(v))},()=>ajoute(k.dataset.k))}
  if(n){const N=n.dataset.n;return suit(e,N,v=>surPlace(N,v),()=>{pe=pe==N?null:N;r()})}
  if(!t.closest('.plc-s>svg'))return;e.preventDefault();if(document.activeElement&&b.contains(document.activeElement))document.activeElement.blur();
  if(md=='el'){const s=t.closest('[data-s]');if(!s){if(pe){pe=null;r()}return}const q=s.dataset.s,o=P().S[q],N=o&&eleves().includes(o)?o:null;const tape=()=>{if(pe&&pe!=N){const z=pe;pe=null;return pose(z,q)}pe=pe==N?null:N;r()};return N?suit(e,N,v=>surPlace(N,v),tape):tape()}
  salle(e)});
 const salle=e=>{const p=P(),h=e.target.closest('[data-h]'),g=e.target.closest('[data-m]'),s=$('.plc-s>svg',b),[x0,y0]=pt(e),av0=ins();try{s.setPointerCapture(e.pointerId)}catch(_){}
  const add=multi||e.shiftKey||e.ctrlKey;let mode,L0,B0,bouge=false,ote=null,avant=sel.slice();
  if(h){mode=h.dataset.h;L0=S().map(m=>({...m}))}
  else if(g){const m=p.M.find(q=>q.i==+g.dataset.m),G=av([m]).map(q=>q.i);if(add){if(sel.includes(m.i))ote=G;else sel=[...new Set(sel.concat(G))]}else if(!sel.includes(m.i))sel=G;mode='dep';L0=S().map(q=>({...q}));if(L0.some(q=>q.v))mode='fixe'}
  else{mode='cad';if(!add)sel=[]}
  if(L0&&L0.length)B0=PLC.union(L0.map(PLC.bm));dg=1;d();const id=e.pointerId;
  const remet=N=>N.forEach(m=>Object.assign(p.M.find(q=>q.i==m.i),m));
  const mv=v=>{if(v.pointerId!=id)return;const[x,y]=pt(v);let dx=x-x0,dy=y-y0;if(!bouge){if(Math.hypot(v.clientX-e.clientX,v.clientY-e.clientY)<6)return;bouge=true}
   if(mode=='cad'){cad=[x0,y0,x,y];return d()}if(mode=='fixe')return;gd=[];
   if(mode=='rot'){const cx=(B0[0]+B0[2])/2,cy=(B0[1]+B0[3])/2,a=(Math.atan2(y-cy,x-cx)-Math.atan2(y0-cy,x0-cx))*180/Math.PI,b0=L0[0].r;remet(tourne(L0,Math.round((b0+a)/15)*15-b0));return d()}
   if(mode=='tai'){const m=L0[0],[ux,uy]=PLC.rot(-m.w/2,-m.h/2,m.r),fx=m.x+ux,fy=m.y+uy,[a,c]=PLC.rot(x-fx,y-fy,-m.r),W=Math.min(p.W,Math.max(m.p?40:20,Math.round(a/10)*10)),H1=Math.min(p.H,Math.max(m.p?40:10,Math.round(c/10)*10)),[mx,my]=PLC.rot(W/2,H1/2,m.r);remet([{...m,w:W,h:H1,x:PLC.r2(fx+mx),y:PLC.r2(fy+my)}]);return d()}
   /* déplacement : aimanté aux bords et aux milieux des autres meubles, sinon à la grille de 10 */
   const O=p.M.filter(m=>!sel.includes(m.i)).map(PLC.bm),aim=(a,c,del,i)=>{let bo=null;const A=[a+del,(a+c)/2+del,c+del];O.forEach(o=>[o[i],(o[i]+o[i+2])/2,o[i+2]].forEach((t,j)=>A.forEach((q,z)=>{if((j==1)!=(z==1))return;const f=t-q;if(Math.abs(f)<=7&&(!bo||Math.abs(f)<Math.abs(bo[0])))bo=[f,t]})));if(bo){gd.push([i?'y':'x',bo[1]]);return del+bo[0]}return Math.round((a+del)/10)*10-a};
   dx=Math.max(-B0[0],Math.min(p.W-B0[2],dx));dy=Math.max(-B0[1],Math.min(p.H-B0[3],dy));dx=aim(B0[0],B0[2],dx,0);dy=aim(B0[1],B0[3],dy,1);
   remet(L0.map(m=>({...m,x:PLC.r2(m.x+dx),y:PLC.r2(m.y+dy)})));d()};
  const fin=v=>{if(v.pointerId!=id)return;s.removeEventListener('pointermove',mv);s.removeEventListener('pointerup',fin);s.removeEventListener('pointercancel',fin);dg=null;gd=[];
   if(mode=='cad'&&cad){const c=[Math.min(cad[0],cad[2]),Math.min(cad[1],cad[3]),Math.max(cad[0],cad[2]),Math.max(cad[1],cad[3])];sel=[...new Set((add?avant:[]).concat(av(p.M.filter(m=>{const q=PLC.bm(m);return m.k=='coin'?q[0]>=c[0]&&q[1]>=c[1]&&q[2]<=c[2]&&q[3]<=c[3]:PLC.touche(q,c)})).map(m=>m.i)))]}
   cad=null;if(ote&&!bouge)sel=sel.filter(i=>!ote.includes(i));if(mode=='fixe'&&bouge)toast('Élément verrouillé');
   if(L0&&bouge&&mode!='fixe'){PLC.borne(p,S());PLC.net(p);if(ins()!=av0){H.push(av0);if(H.length>80)H.shift();R=[];garde()}}r()};
  s.addEventListener('pointermove',mv);s.addEventListener('pointerup',fin);s.addEventListener('pointercancel',fin)};
 /* clavier : seulement si le dernier appui était dans cette fenêtre, et avant les raccourcis généraux */
 let actif=true;const ou=e=>{if(!w.isConnected)return removeEventListener('pointerdown',ou,true);actif=w.contains(e.target)};addEventListener('pointerdown',ou,true);
 const kd=e=>{if(!w.isConnected)return removeEventListener('keydown',kd,true);if(!actif||vue||dg||w.classList.contains('mn')||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.target.isContentEditable)return;const c=e.ctrlKey||e.metaKey,k=e.key.toLowerCase(),A={arrowleft:[-1,0],arrowright:[1,0],arrowup:[0,-1],arrowdown:[0,1]}[k];let f=null;
  if(c&&k=='z')f=()=>act(e.shiftKey?'redo':'undo');else if(c&&k=='y')f=()=>act('redo');else if(md=='sa'){if(c&&k=='c'&&sel.length)f=()=>act('cop');else if(c&&k=='v'&&PLC.clip)f=()=>act('col');else if(c&&k=='d')f=()=>act('dup');else if(c&&k=='a')f=()=>{sel=P().M.map(m=>m.i);r()};else if((k=='delete'||k=='backspace')&&sel.length)f=()=>act('del');else if(k=='escape'&&sel.length)f=()=>act('fin');
   else if(A&&sel.length)f=()=>{const L=libres(),s=(P().f?-1:1)*(e.shiftKey?50:10);if(L.length)fait(p=>{L.forEach(m=>{m.x+=A[0]*s;m.y+=A[1]*s});PLC.borne(p,L)})}}
  else if((k=='delete'||k=='backspace')&&pe&&Object.values(P().S).includes(pe))f=()=>act('ret');else if(k=='escape'&&pe)f=()=>{pe=null;r()};
  if(f){e.preventDefault();e.stopImmediatePropagation();f()}};addEventListener('keydown',kd,true);
 w._clean=()=>{removeEventListener('keydown',kd,true);removeEventListener('pointerdown',ou,true)};
 tantQue(w,'tbi-plc',()=>{if(moi||dg)return;D=PLC.lit();H=[];R=[];sel=[];pe=null;r()});tantQue(w,'tbi-cl',()=>{D=PLC.lit();pe=null;r()});r()}});

/* Appel : store 'appel' = {S:[{id,n}] services, J:{'AAAA-MM-JJ':{m|a:{f: terminé,p:[présents],x:[absents]}, s:{id service:[prénoms]}}}}, gardé 400 jours.
   Appel terminé aujourd'hui → store 'abs' (absents exclus du tirage, des groupes…) d'après la dernière demi-journée terminée. */
const APP=(()=>{const lit=()=>{const a=store.get('appel',null);return a&&a.J&&Array.isArray(a.S)?a:{S:[{id:1,n:'Cantine'},{id:2,n:'Étude'},{id:3,n:'Garderie'}],J:{}}};
 const sauve=a=>{const l=new Date(Date.now()-400*864e5).toLocaleDateString('sv');for(const d in a.J)if(d<l)delete a.J[d];store.set('appel',a);document.dispatchEvent(new Event('tbi-app'))};
 const jour=(a,d)=>a.J[d]=a.J[d]||{s:{}},demi=(j,h)=>j[h]=j[h]||{f:0,p:[],x:[]};
 const absents=(a,d)=>{if(d!=today())return;const j=a.J[d]||{},z=j.a&&j.a.f?j.a:j.m&&j.m.f?j.m:null;store.set('abs',{d,l:z?z.x:[]});elSync(true);document.dispatchEvent(new Event('tbi-tir'))};
 const renomme=(o,v)=>{const a=store.get('appel',null);if(!a||!a.J)return;const f=L=>L.map(n=>n==o?v:n);for(const d in a.J){const j=a.J[d];['m','a'].forEach(h=>{if(j[h]){j[h].p=f(j[h].p);j[h].x=f(j[h].x)}});for(const s in j.s)j.s[s]=f(j.s[s])}store.set('appel',a)};
 return{lit,sauve,jour,demi,absents,renomme}})();
T('appel',{t:'Appel',i:'<span class=ic-clipboard-check></span>',c:'cl',w:900,h:640,init(b,w){b.classList.add('l4','app');
 let vue='jour',d=today(),h=new Date().getHours()<13?'m':'a',o='p',mois=today().slice(0,7),reg='p';
 const J=(s,op)=>new Date(s+'T12:00').toLocaleDateString('fr-FR',op),plus=(s,n)=>{const x=new Date(s+'T12:00');do x.setDate(x.getDate()+n);while(x.getDay()%6==0);return x.toLocaleDateString('sv')};
 const registre=()=>{const a=APP.lit(),D=Object.keys(a.J).filter(x=>x.startsWith(mois)).sort().filter(x=>{const j=a.J[x];return reg=='p'?j.m&&j.m.f||j.a&&j.a.f:(j.s[reg]||[]).length}),E=eleves(),plusLa=[...new Set(D.flatMap(x=>{const j=a.J[x];return reg=='p'?['m','a'].flatMap(q=>j[q]&&j[q].f?[...j[q].p,...j[q].x]:[]):j.s[reg]}))].filter(n=>!E.includes(n)),L=E.concat(plusLa);
  if(!D.length)return'';const mk=(j,q,n)=>{const z=j[q];return!z||!z.f?'':z.x.includes(n)?'A':z.p.includes(n)?'·':''};
  const lig=L.map(n=>{let c=0;const T=D.map(x=>{const j=a.J[x];if(reg!='p'){const y=j.s[reg].includes(n);c+=y;return`<td>${y?'X':''}</td>`}return['m','a'].map(q=>{const v=mk(j,q,n);c+=v=='A';return`<td class="${v=='A'?'aa':''}">${v}</td>`}).join('')}).join('');return`<tr><td>${esc(n)}</td>${T}<td><b>${c}</b></td></tr>`}).join('');
  const jr=x=>J(x,{weekday:'short'}).slice(0,2)+' '+(+x.slice(8));
  return reg=='p'?`<table class="l4-t pt"><thead><tr><th rowspan="2"></th>${D.map(x=>`<th colspan="2">${jr(x)}</th>`).join('')}<th rowspan="2">Absences</th></tr><tr>${D.map(()=>'<th>M</th><th>AM</th>').join('')}</tr></thead>${lig}<tr><td><b>Présents</b></td>${D.map(x=>['m','a'].map(q=>{const z=a.J[x][q];return`<td><b>${z&&z.f?z.p.length:''}</b></td>`}).join('')).join('')}<td></td></tr></table><p class="l4-i">· présent, A absent, case vide : appel non fait. Absences comptées en demi-journées.</p>`
   :`<table class="l4-t pt"><thead><tr><th></th>${D.map(x=>`<th>${jr(x)}</th>`).join('')}<th>Total</th></tr></thead>${lig}<tr><td><b>Total</b></td>${D.map(x=>`<td><b>${a.J[x].s[reg].length}</b></td>`).join('')}<td><b>${D.reduce((c,x)=>c+a.J[x].s[reg].length,0)}</b></td></tr></table>`};
 const nomMois=()=>J(mois+'-01',{month:'long',year:'numeric'});
 const r=()=>{const a=APP.lit(),E=eleves();if(!E.length&&vue!='reg'){b.innerHTML=l4sans;return}
  if(o!='p'&&!a.S.some(s=>s.id==o))o='p';if(reg!='p'&&!a.S.some(s=>s.id==reg))reg='p';
  if(vue=='cfg'){b.innerHTML=`<div class="row center"><b>Services proposés après l'appel</b><button class="pri" data-x="jour"><span class=ic-check></span> Terminé</button></div><div class="l4-l">${a.S.map((s,i)=>`<div data-i="${i}"><input data-f="n" value="${esc(s.n)}" maxlength="24" aria-label="Service" autocomplete="off"><button data-x="sup" title="Supprimer"><span class=ic-trash-2></span></button></div>`).join('')}</div><div class="row center"><button data-x="add" ${a.S.length>5?'disabled':''}><span class=ic-plus></span> Ajouter un service</button></div>`;return}
  if(vue=='reg'){const T=registre();b.innerHTML=`<div class="row center"><button data-x="mm" title="Mois précédent"><span class=ic-chevron-left></span></button><b class="l4-k">${nomMois()}</b><button data-x="mp" title="Mois suivant" ${mois>=today().slice(0,7)?'disabled':''}><span class=ic-chevron-right></span></button>${l4seg('reg',reg,[['p','Présences'],...a.S.map(s=>[s.id,esc(s.n)])])}<button data-x="imp" ${T?'':'disabled'}><span class=ic-printer></span> Imprimer</button><button class="pri" data-x="jour">Retour à l'appel</button></div>${T||'<div class="center l4-v">Rien d\'enregistré ce mois-ci.</div>'}`;return}
  const j=a.J[d]||{s:{}},z=j[h]||{f:0,p:[],x:[]},P=E.filter(n=>z.p.includes(n)),sv=o=='p'?null:(j.s[o]||[]),faits=['m','a'].filter(q=>j[q]&&j[q].f),parti=n=>faits.length>0&&faits.every(q=>j[q].x.includes(n));
  b.innerHTML=`<div class="row center"><button data-x="jm" title="Jour précédent"><span class=ic-chevron-left></span></button><b class="l4-k">${J(d,{weekday:'long',day:'numeric',month:'long'})}</b><button data-x="jp" title="Jour suivant" ${plus(d,1)>today()?'disabled':''}><span class=ic-chevron-right></span></button>${l4seg('h',h,[['m','Matin'],['a','Après-midi']])}<button data-x="reg"><span class=ic-table></span> Registre</button><button data-x="cfg" title="Régler les services"><span class=ic-settings></span></button></div>
   <div class="row center">${l4seg('o',o,[['p','Présents · '+P.length],...a.S.map(s=>[s.id,esc(s.n)+' · '+(j.s[s.id]||[]).filter(n=>E.includes(n)).length])])}</div>
   <div class="app-g">${E.map(n=>{const on=sv?sv.includes(n):P.includes(n),no=sv&&parti(n)&&!on,ab=!sv&&z.f&&!on;return`<button data-n="${esc(n)}" class="${on?'on':ab?'ab':''}" ${no?'disabled title="Absent"':''}>${on?'<span class=ic-check></span> ':''}${esc(n)}${ab?'<small>absent</small>':''}</button>`}).join('')}</div>
   <div class="row center">${sv?`<span class="l4-i">Touchez son prénom pour s'inscrire : ${esc(a.S.find(s=>s.id==o).n)}</span>`:z.f?`<span class="l4-i">Appel terminé : ${P.length} présent${P.length>1?'s':''}, ${E.length-P.length} absent${E.length-P.length>1?'s':''}</span><button data-x="re"><span class=ic-rotate-ccw></span> Refaire l'appel</button>`:'<span class="l4-i">Chaque élève touche son prénom en arrivant</span><button data-x="tous">Tous présents</button><button class="pri" data-x="fini"><span class=ic-check></span> Terminer l\'appel</button>'}</div>`};
 b.addEventListener('click',e=>{const t=e.target.closest('button');if(!t||t.disabled)return;const x=t.dataset.x,a=APP.lit(),D=t.dataset;
  if(D.h){h=D.h;return r()}if(D.o){o=D.o=='p'?'p':+D.o;return r()}if(D.reg){reg=D.reg=='p'?'p':+D.reg;return r()}
  if(x=='classe')return openTool('classe');if(x=='cfg'||x=='reg'||x=='jour'){vue=x;if(x=='reg')mois=d.slice(0,7);return r()}
  if(x=='jm'||x=='jp'){d=plus(d,x=='jm'?-1:1);return r()}
  if(x=='mm'||x=='mp'){const q=new Date(mois+'-01T12:00');q.setMonth(q.getMonth()+(x=='mm'?-1:1));mois=q.toLocaleDateString('sv').slice(0,7);return r()}
  if(x=='imp')return imprime((reg=='p'?'Registre des présences':a.S.find(s=>s.id==reg).n)+' - '+nomMois(),registre(),true);
  if(x=='add'){a.S.push({id:Math.max(0,...a.S.map(s=>s.id),...Object.values(a.J).flatMap(j=>Object.keys(j.s).map(Number)))+1,n:'Nouveau service'});APP.sauve(a);const n=$$('[data-f=n]',b).pop();if(n){n.focus();n.select()}return}
  if(x=='sup'){const s=a.S[+t.closest('[data-i]').dataset.i];return askYes(t,'Supprimer « '+esc(s.n)+' » et ses inscriptions enregistrées ?',()=>{const z=APP.lit();z.S=z.S.filter(q=>q.id!=s.id);for(const k in z.J)delete z.J[k].s[s.id];APP.sauve(z)})}
  const E=eleves(),maj=f=>{const q=APP.lit(),j=APP.jour(q,d),z=APP.demi(j,h);f(z,j);if(z.f)z.x=E.filter(n=>!z.p.includes(n));APP.sauve(q);return q};
  if(D.n!=null){const n=D.n,tg=L=>L.includes(n)?L.filter(y=>y!=n):L.concat(n);if(o!='p')return void maj((z,j)=>{j.s[o]=tg(j.s[o]||[])});const q=maj(z=>{z.p=tg(z.p)});if(q.J[d][h].f)APP.absents(q,d);return}
  if(x=='tous')return void maj(z=>{z.p=E.slice()});
  if(x=='fini'){if(!E.some(n=>((a.J[d]||{})[h]||{p:[]}).p.includes(n)))return toast('Aucun présent pour l\'instant');APP.absents(maj(z=>{z.f=1}),d);return}
  if(x=='re')return askYes(t,'Effacer cet appel et recommencer ?',()=>APP.absents(maj(z=>{z.f=0;z.p=[];z.x=[]}),d))});
 b.addEventListener('change',e=>{const t=e.target,i=t.closest('[data-i]');if(!t.dataset.f||!i)return;const a=APP.lit(),s=a.S[+i.dataset.i],v=t.value.trim();if(!v){t.value=s.n;return}s.n=v;store.set('appel',a)});
 tantQue(w,'tbi-app',r);tantQue(w,'tbi-cl',r);let vu=today();tantQue(w,'visibilitychange',()=>{if(vu!=today()){vu=d=today();h='m';o='p';if(vue=='jour')r()}});r()}});

/* Sac : store 'sac' = {O:[{id,n,c: rang de couleur}], J:{1 à 5 (lundi à vendredi):[id]}}. Le contenu d'un jour reste d'une semaine à l'autre. Toucher ou glisser. */
const SAC_C=['#d93a36','#e8710a','#f2b600','#2e9e4f','#0a8f9c','#1f6fd6','#7a4fd0','#d1478f','#7b5a45','#5b6472'];
T('sac',{t:'Mon sac',i:'<span class=ic-backpack></span>',c:'cl',w:900,h:620,init(b,w){b.classList.add('l4','sac');let cfg=false,j=new Date().getDay(),mv=false;if(j%6==0)j=1;
 const lit=()=>{const s=store.get('sac',null);return s&&Array.isArray(s.O)?s:{O:[['Cahier de liaison',0],['Agenda',5],['Leçons de français',3],['Leçons de maths',1],['Livre de lecture',6],['Trousse',9]].map(([n,c],i)=>({id:i+1,n,c})),J:{}}};
 const sauve=s=>{store.set('sac',s);document.dispatchEvent(new Event('tbi-sac'))},met=(id,on)=>{const s=lit(),L=(s.J[j]||[]).filter(q=>q!=id);if(on)L.push(id);s.J[j]=L;sauve(s)};
 const r=()=>{const s=lit(),L=s.J[j]||[],it=x=>`<button class="sac-i" data-id="${x.id}" style="--c:${SAC_C[x.c]}"><span>${esc(x.n)}</span></button>`,ds=L.map(id=>s.O.find(x=>x.id==id)).filter(Boolean),rs=s.O.filter(x=>!L.includes(x.id));
  if(cfg){b.innerHTML=`<div class="row center"><b>Cahiers et matériel</b><button class="pri" data-x="cfg"><span class=ic-check></span> Terminé</button></div><div class="l4-l">${s.O.map((x,i)=>`<div data-i="${i}"><button class="sac-c" data-x="coul" title="Changer la couleur" style="--c:${SAC_C[x.c]}"></button><input data-f="n" value="${esc(x.n)}" maxlength="30" aria-label="Objet" autocomplete="off"><button data-x="sup" title="Supprimer"><span class=ic-trash-2></span></button></div>`).join('')}</div><div class="row center"><button data-x="add" ${s.O.length>15?'disabled':''}><span class=ic-plus></span> Ajouter</button></div>`;return}
  b.innerHTML=`<div class="row center">${l4seg('j',j,[[1,'Lundi'],[2,'Mardi'],[3,'Mercredi'],[4,'Jeudi'],[5,'Vendredi']])}<button data-x="vide" ${ds.length?'':'disabled'}><span class=ic-rotate-ccw></span> Vider le sac</button><button data-x="cfg"><span class=ic-settings></span> Régler</button></div>
   <div class="sac-z"><div class="sac-r" data-z="0"><b>Reste en classe</b><div>${rs.map(it).join('')}</div></div><div class="sac-s" data-z="1"><i></i><b>Dans mon sac</b><div>${ds.map(it).join('')||'<em>Touchez ou glissez ce qu\'il faut emporter</em>'}</div></div></div>`};
 b.addEventListener('pointerdown',e=>{const t=e.target.closest('.sac-i');if(!t||e.button)return;const x0=e.clientX,y0=e.clientY,q=t.getBoundingClientRect();let g=null;mv=false;
  const zone=ev=>{const z=document.elementFromPoint(ev.clientX,ev.clientY)?.closest('[data-z]');return z&&b.contains(z)?z:null};
  const m=ev=>{if(ev.pointerId!=e.pointerId)return;if(!g){if(Math.hypot(ev.clientX-x0,ev.clientY-y0)<8)return;mv=true;g=t.cloneNode(true);g.className='sac-i sac-g';g.style.cssText+=`;width:${q.width}px;height:${q.height}px;font-size:${getComputedStyle(t).fontSize}`;document.body.appendChild(g);t.style.opacity=.3}g.style.left=q.left+ev.clientX-x0+'px';g.style.top=q.top+ev.clientY-y0+'px'};
  const fin=ev=>{if(ev.pointerId!=e.pointerId)return;removeEventListener('pointermove',m);removeEventListener('pointerup',fin);removeEventListener('pointercancel',fin);if(!g)return;g.remove();t.style.opacity='';const z=ev.type=='pointerup'&&zone(ev);if(z)met(+t.dataset.id,z.dataset.z=='1');setTimeout(()=>mv=false,0)};
  addEventListener('pointermove',m);addEventListener('pointerup',fin);addEventListener('pointercancel',fin)});
 b.addEventListener('click',e=>{const t=e.target.closest('button');if(!t||t.disabled||mv)return;const s=lit(),x=t.dataset.x,d=t.closest('[data-i]'),i=d?+d.dataset.i:-1;
  if(t.dataset.id){const id=+t.dataset.id;return met(id,!(s.J[j]||[]).includes(id))}if(t.dataset.j){j=+t.dataset.j;return r()}
  if(x=='cfg'){cfg=!cfg;return r()}if(x=='vide')s.J[j]=[];else if(x=='coul')s.O[i].c=(s.O[i].c+1)%SAC_C.length;
  else if(x=='sup')return askYes(t,'Supprimer « '+esc(s.O[i].n)+' » ?',()=>{const z=lit(),id=s.O[i].id;z.O=z.O.filter(q=>q.id!=id);for(const k in z.J)z.J[k]=z.J[k].filter(q=>q!=id);sauve(z)});
  else if(x=='add'){s.O.push({id:Math.max(0,...s.O.map(q=>q.id))+1,n:'Nouveau cahier',c:s.O.length%SAC_C.length});sauve(s);const n=$$('[data-f=n]',b).pop();if(n){n.focus();n.select()}return}else return;sauve(s)});
 b.addEventListener('change',e=>{const t=e.target,d=t.closest('[data-i]');if(!t.dataset.f||!d)return;const s=lit(),x=s.O[+d.dataset.i],v=t.value.trim();if(!v){t.value=x.n;return}x.n=v;store.set('sac',s)});
 tantQue(w,'tbi-sac',r);r()}});

T('travail',{t:'Mode de travail',i:'<span class=ic-traffic-cone></span>',c:'cl',w:620,h:460,init(b){
 const M=[['<span class=ic-volume-x></span>','Silence'],['<span class=ic-volume-1></span>','Chuchoter'],['<span class=ic-hand></span>','Lever la main'],['<span class=ic-ear></span>','J\'écoute'],['<span class=ic-user></span>','Seul'],['<span class=ic-users></span>','En binôme'],['<span class=ic-users-round></span>','En groupe'],['<span class=ic-puzzle></span>','Autonomie']];
 b.innerHTML=`<div style="display:flex;gap:1em;align-items:center"><div class="col" style="background:#222;padding:.4em;border-radius:1em">${['#e53935','#fb8c00','#43a047'].map((c,i)=>`<div class="light" data-l="${i}" style="background:${c};color:${c}"></div>`).join('')}</div>
 <div style="flex:1"><div class="face cur center" style="text-align:center"><span class=ic-volume-x></span></div><div class="big lab" style="font-size:2.2em">Silence</div></div></div><div class="row center">${M.map((m,i)=>`<button data-m="${i}">${m[0]} ${m[1]}</button>`).join('')}</div>`;
 b.addEventListener('click',e=>{const t=e.target;if(t.dataset.l){$$('.light',b).forEach(l=>l.classList.toggle('on',l==t))}if(t.dataset.m){const m=M[t.dataset.m];$('.cur',b).innerHTML=m[0];$('.lab',b).textContent=m[1]}});$$('.light',b)[0].classList.add('on')}});

T('bruit',{t:'Bruitomètre',i:'<span class=ic-volume-2></span>',c:'cl',w:460,h:470,init(b,w){
 b.innerHTML=`<div class="row center"><button class="pri go"><span class=ic-mic></span> Activer le micro</button></div><div style="display:flex;gap:1em;justify-content:center;align-items:center"><div class="gauge"><i></i><b></b></div><div class="col"><div class="face fc"><span class=ic-smile></span></div><div class="al" style="font-size:.8em">Alertes : 0</div></div></div>
 <div class="row center"><label>Seuil <input type="range" class="th" min="10" max="95" value="60"></label><label>Sensibilité <input type="range" class="se" min="1" max="10" value="5"></label></div><div class="msg center" style="font-size:.65em;color:#888">Le navigateur demandera l'autorisation d'utiliser le micro.</div>`;
 let st=null,ctx=null,raf=0,lv=0,al=0,over=false;const g=$('.gauge i',b),th=$('.th',b),mark=$('.gauge b',b);
 const pos=()=>mark.style.bottom=th.value+'%';th.oninput=pos;pos();
 $('.go',b).onclick=async()=>{try{st=await navigator.mediaDevices.getUserMedia({audio:true});ctx=new(window.AudioContext||window.webkitAudioContext)();const an=ctx.createAnalyser();an.fftSize=1024;ctx.createMediaStreamSource(st).connect(an);const d=new Uint8Array(1024);$('.msg',b).textContent='';
  const loop=()=>{an.getByteTimeDomainData(d);let s=0;for(const v of d)s+=((v-128)/128)**2;const r=Math.sqrt(s/d.length)*$('.se',b).value*60;lv=lv*.85+Math.min(100,r)*.15;
   g.style.height=lv+'%';const t=+th.value;g.style.background=lv>t?'#e53935':lv>t*.7?'#fb8c00':'#43a047';$('.fc',b).innerHTML=lv>t?'<span class=ic-frown></span>':lv>t*.7?'<span class=ic-meh></span>':'<span class=ic-smile></span>';
   if(lv>t&&!over){al++;$('.al',b).textContent='Alertes : '+al}over=lv>t;raf=requestAnimationFrame(loop)};loop()}catch(e){$('.msg',b).textContent='Micro indisponible ici. Ouvre le fichier HTML enregistré sur l\'ordinateur de la classe.'}};
 w._clean=()=>{cancelAnimationFrame(raf);st&&st.getTracks().forEach(t=>t.stop());ctx&&ctx.close()}}});

T('des',{t:'Dés',i:'<span class=ic-dices></span>',c:'cl',w:520,h:380,init(b){
 b.innerHTML=`<div class="row center"><label>Dés <input type="number" class="n" value="2" min="1" max="6"></label><label>Faces <select class="f"><option>6</option><option>10</option><option>12</option><option>20</option><option>100</option></select></label><button class="pri go"><span class=ic-dices></span> Lancer</button></div><div class="dice out" style="margin:.6em 0"></div><div class="center tot" style="font-size:1.2em"></div>`;
 const P={1:[5],2:[1,9],3:[1,5,9],4:[1,3,7,9],5:[1,3,5,7,9],6:[1,3,4,6,7,9]};
 const face=(v,f)=>f==6?`<svg viewBox="0 0 30 30" style="width:2.2em">${P[v].map(p=>`<circle cx="${6+((p-1)%3)*9}" cy="${6+Math.floor((p-1)/3)*9}" r="3"/>`).join('')}</svg>`:v;
 $('.go',b).onclick=()=>{const n=+$('.n',b).value,f=+$('.f',b).value;let k=0;const iv=setInterval(()=>{const v=Array.from({length:n},()=>rnd(1,f));$('.out',b).innerHTML=v.map(x=>`<div class="die">${face(x,f)}</div>`).join('');if(++k>8){clearInterval(iv);$('.tot',b).textContent=n>1?'Total : '+v.reduce((a,c)=>a+c,0):''}},80)};$('.go',b).click()}});

T('date',{t:'Date et heure',i:'<span class=ic-calendar-days></span>',c:'cl',w:760,h:300,init(b,w){
 b.innerHTML=`<div class="big d" style="font-size:2.2em"></div><div class="huge h" style="font-size:3em;margin-top:.3em"></div><div class="row center">${chk('hh','heure',true)}${chk('ss','secondes',false)}</div>`;
 const J=['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'],Mo=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
 const up=()=>{const d=new Date();$('.d',b).textContent=`${J[d.getDay()][0].toUpperCase()+J[d.getDay()].slice(1)} ${d.getDate()==1?'1er':d.getDate()} ${Mo[d.getMonth()]} ${d.getFullYear()}`;const p=n=>String(n).padStart(2,'0');
  $('.h',b).textContent=$('[data-k=hh]',b).checked?d.getHours()+' h '+p(d.getMinutes())+($('[data-k=ss]',b).checked?' : '+p(d.getSeconds()):''):''};const iv=setInterval(up,1000);up();w._clean=()=>clearInterval(iv)}});

T('score',{t:'Score',i:'<span class=ic-trophy></span>',c:'cl',w:640,h:340,init(b,w){
 const E=store.get('equipes',['Équipe 1','Équipe 2','Équipe 3','Équipe 4']);/* 23-12 lot 1 : points partagés avec l'encadré tant que le score est épinglé */const lus=()=>E.map((_,i)=>+(store.get('scores',[])[i])||0);let S=epOn('score')?lus():E.map(()=>0);const maj=()=>{if(epOn('score')){store.set('scores',S);document.dispatchEvent(new Event('tbi-score'))}};
 const r=()=>{b.innerHTML=`<div style="display:grid;grid-template-columns:repeat(${E.length},1fr);gap:.5em">${E.map((e,i)=>`<div class="card col"><div contenteditable="true" data-e="${i}" style="font-weight:700">${esc(e)}</div><div class="huge" style="font-size:3em">${S[i]}</div><div class="row center"><button data-i="${i}" data-v="-1">−1</button><button class="pri" data-i="${i}" data-v="1">+1</button></div></div>`).join('')}</div><div class="row center"><button class="add">+ équipe</button><button class="del">− équipe</button><button class="z"><span class=ic-rotate-ccw></span> Remettre à 0</button></div>`};
 b.addEventListener('click',e=>{const d=e.target.dataset;if(d.v){S[d.i]+= +d.v;maj();r()}if(e.target.classList.contains('z')){S=S.map(()=>0);maj();r()}if(e.target.classList.contains('add')&&E.length<6){E.push('Équipe '+(E.length+1));S.push(0);store.set('equipes',E);maj();r()}if(e.target.classList.contains('del')&&E.length>2){E.pop();S.pop();store.set('equipes',E);maj();r()}});
 w._etat=()=>S;tantQue(w,'tbi-score',()=>{const n=lus();if(n.join()!=S.join()){S=n;r()}});
 b.addEventListener('input',e=>{if(e.target.dataset.e){E[e.target.dataset.e]=e.target.textContent;store.set('equipes',E);maj()}});r()}});

/* ----- Carte mentale (14-12) : arbre rangé automatiquement, branches à droite et à gauche, cartes mémorisées (tbi_mental) ----- */
T('mental',{t:'Carte mentale',i:'<span class=ic-network></span>',c:'cl',w:1100,h:660,init(b,w){
 const CO=['#1565c0','#c62828','#2e7d32','#ef6c00','#8e24aa','#00838f','#6d4c41','#455a64'];
 let D=store.get('mental',null),M,sel=null,selB=null,H=[],V={s:1,x:0,y:0},G={};const PF='mmb'+Math.random().toString(36).slice(2,7)+'-';
 /* mode d'écriture = celui de la barre du bas (clic, stylo, surligneur, formes, gomme, couleur, épaisseur) */
 const encre=()=>cv.classList.contains('on')&&pen.m!='lasso';
 const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
 const neuve=()=>{const id=uid();D.maps[id]={root:{id:uid(),x:'',k:[]}};D.cur=id};
 if(!D||!D.maps||!D.maps[D.cur]){D={maps:{}};neuve()}
 const save=()=>store.set('mental',D);
 const snap=()=>{H.push(JSON.stringify(M));if(H.length>60)H.shift()};
 const find=(id,n=M.root,p=null)=>{if(n.id==id)return{n,p};for(const c of n.k){const r=find(id,c,n);if(r)return r}return null};
 b.classList.add('mmw');$$('[data-a=m],[data-a=p]',w).forEach(x=>x.remove());
 const bt=(a,i,l)=>`<button type="button" data-a="${a}"><span class=ic-${i}></span> ${l}</button>`;
 b.innerHTML=`<div class="mmh"><div class="row mmt">${bt('kid','plus','Branche')}${bt('sib','plus','Même niveau')}${bt('del','trash-2','Supprimer')}${bt('undo','undo-2','Annuler')}<span class="mmc">${CO.map(c=>`<button type="button" data-c="${c}" style="background:${c}" title="Couleur de la branche"></button>`).join('')}</span>${bt('tidy','rotate-ccw','Ranger')}<select class="mml" title="Mes cartes"></select>${bt('new','plus','Nouvelle carte')}${bt('drop','trash-2','Effacer')}${bt('libre','pencil','Annotation libre')}${bt('save','download','Sauvegarder')}${bt('wipe','eraser','Effacer les traits')}</div></div><div class="mms"><div class="mmz"><svg></svg></div><div class="mmzo"><button type="button" data-zo="-" title="Dézoomer">−</button><span></span><button type="button" data-zo="+" title="Zoomer">+</button><button type="button" data-zo="0">Tout voir</button></div></div>`;
 const st=$('.mms',b),zz=$('.mmz',b),svg=$('svg',zz),ml=$('.mml',b);
 const titre=m=>m.root.x.trim()||'Carte sans titre';
 const liste=()=>ml.innerHTML=Object.entries(D.maps).map(([id,m])=>`<option value="${id}"${id==D.cur?' selected':''}>${esc(titre(m))}</option>`).join('');
 const trait=k=>`<path d="M${k.p.map(q=>q.join(' ')).join('L')}${k.p.length<2?'h.1':''}" stroke="${k.c}" stroke-width="${k.w||3.5}"/>`;
 /* 15-12 lot D : branches interactives (style, flèches, texte qui suit la courbe, écriture à main levée, insertion d'une case) */
 const bz=q=>`M${q[0]} ${q[1]}C${q.slice(2).join(' ')}`;
 const bp=(q,t)=>{const u=1-t,a=u*u*u,b=3*u*u*t,c=3*u*t*t,d=t*t*t;return[a*q[0]+b*q[2]+c*q[4]+d*q[6],a*q[1]+b*q[3]+c*q[5]+d*q[7]]};
 /* repère au milieu de la branche : origine = milieu, axe = tangente (toujours lisible de gauche à droite) */
 const rep=q=>{const m=bp(q,.5),dx=q[6]+q[4]-q[2]-q[0],dy=q[7]+q[5]-q[3]-q[1];let a=Math.atan2(dy,dx);if(dx<-1e-6)a+=Math.PI;return{x:m[0],y:m[1],a}};
 const fleche=(q,fin,sw)=>{const T=fin?[q[6],q[7]]:[q[0],q[1]];let B=fin?[q[4],q[5]]:[q[2],q[3]];if(Math.hypot(T[0]-B[0],T[1]-B[1])<1)B=fin?[q[0],q[1]]:[q[6],q[7]];
  const l=Math.hypot(T[0]-B[0],T[1]-B[1])||1,ux=(T[0]-B[0])/l,uy=(T[1]-B[1])/l,L=sw*2.6+9,W=sw*1.7+6;return[T,[T[0]-ux*L-uy*W,T[1]-uy*L+ux*W],[T[0]-ux*L+uy*W,T[1]-uy*L-ux*W]]};
 const lien=(c,o,q)=>{const bs=c.bs||{},sw=bs.e||Math.max(2.5,7-o.d*1.5),fl=[];if(bs.a&1)fl.push(fleche(q,0,sw));if(bs.a&2)fl.push(fleche(q,1,sw));
  return{q,c,col:bs.c||o.col,sw,da:bs.t=='t'?[sw*3,sw*2]:bs.t=='d'?[.01,sw*2.2]:null,fl,f:rep(q),rq:q[6]<q[0]-1e-6?[q[6],q[7],q[4],q[5],q[2],q[3],q[0],q[1]]:q}};
 /* une branche annotée s'allonge pour que le texte ou l'écriture y tienne */
 const mes=document.createElement('canvas').getContext('2d');
 const ecart=c=>{let g=56;if(c.bt){mes.font=`700 18px ${getComputedStyle(svg).fontFamily}`;g=Math.max(g,mes.measureText(c.bt).width+56)}
  if(c.bi?.length){const x=c.bi.flatMap(t=>t.p.map(q=>Math.abs(q[0])));g=Math.max(g,2*Math.max(...x)+40)}const a=c.bs?.a||0;if(a&&(c.bt||c.bi?.length)){const w=c.bs.e||5;g+=((a&1)+(a>>1&1))*(w*2.6+9)}return Math.min(g,700)};
 /* disposition : chaque sous-arbre occupe sa propre bande verticale, aucune boîte ne se chevauche */
 function lay(){const els={};
  const walk=(n,col,d)=>{let e=document.createElement('div');e.className='mmn'+(d==0?' r':d==1?' a':'')+(n.id==sel?' sel':'');e.dataset.id=n.id;e.style.setProperty('--c',col);
   if(!n.x)e.classList.add('vide');
   if(M.libre){e.classList.add('libre');e.style.width=(n.w||(d?230:300))+'px';e.style.height=(n.h||(d?150:180))+'px';
    e.innerHTML=`<div class="mmtx">${esc(n.x)}</div><svg class="mmk">${(n.ink||[]).map(trait).join('')}</svg>`}
   else e.textContent=n.x;
   zz.appendChild(e);els[n.id]={e,col,d,n};n.k.forEach(c=>walk(c,d?col:c.c,d+1))};
  $$('.mmn,.mmp,.mmg',zz).forEach(e=>e.remove());walk(M.root,'#1d2433',0);
  for(const o of Object.values(els)){o.w=o.e.offsetWidth;o.h=o.e.offsetHeight}
  const GX=56,GY=14,ht=n=>{const o=els[n.id];o.bh=Math.max(o.h+(n.bt?34:0),n.k.reduce((s,c,i)=>s+ht(c)+(i?GY:0),0));return o.bh};
  ht(M.root);const R=els[M.root.id];R.x=-R.w/2;R.y=-R.h/2;R.dir=1;
  const put=(L,p,dir)=>{let y=p.y+p.h/2-L.reduce((s,c,i)=>s+els[c.id].bh+(i?GY:0),0)/2;
   for(const c of L){const o=els[c.id],gx=ecart(c);o.dir=dir;o.x=dir>0?p.x+p.w+gx:p.x-gx-o.w;o.y=y+(o.bh-o.h)/2;y+=o.bh+GY;put(c.k,o,dir)}};
  put(M.root.k.filter(c=>c.s>0),R,1);put(M.root.k.filter(c=>c.s<0),R,-1);
  /* décalages faits à la main (glisser) : hérités par les sous-branches */
  const move=(n,dx,dy)=>{const o=els[n.id];dx+=n.dx||0;dy+=n.dy||0;o.x+=dx;o.y+=dy;n.k.forEach(c=>move(c,dx,dy))};move(M.root,0,0);
  let P='',HB='',TX='',DF='';G={};const link=n=>{const p=els[n.id];for(const c of n.k){const o=els[c.id],px=p.x+p.w/2,py=p.y+p.h/2,ox=o.x+o.w/2,oy=o.y+o.h/2;let q;
    if(Math.max(o.x-p.x-p.w,p.x-o.x-o.w)>=8){const r=ox>px,x1=r?p.x+p.w:p.x,x2=r?o.x:o.x+o.w,mx=(x1+x2)/2;q=[x1,py,mx,py,mx,oy,x2,oy]}
    else{const bas=oy>py,y1=bas?p.y+p.h:p.y,y2=bas?o.y:o.y+o.h,my=(y1+y2)/2;q=[px,y1,px,my,ox,my,ox,y2]}
    const L=lien(c,o,q),t=bz(q);G[c.id]=L;
    P+=`<path d="${t}" stroke="${L.col}" stroke-width="${L.sw}"${L.da?` stroke-dasharray="${L.da.join(' ')}"`:''}/>`;
    for(const f of L.fl)P+=`<path d="M${f.map(z=>z.join(' ')).join('L')}Z" fill="${L.col}" stroke="${L.col}" stroke-width="${L.sw}" stroke-linejoin="round"/>`;
    HB+=`<path class="mmhb${c.id==selB?' on':''}" data-b="${c.id}" d="${t}"/>`;
    if(c.bt){DF+=`<path id="${PF}${c.id}" d="${bz(L.rq)}"/>`;TX+=`<text class="mmbt" fill="${L.col}" dy="${-(L.sw/2+7)}"><textPath href="#${PF}${c.id}" startOffset="50%" text-anchor="middle">${esc(c.bt)}</textPath></text>`}
    if(c.bi?.length)TX+=`<g class="mmbi" data-bi="${c.id}" transform="translate(${L.f.x} ${L.f.y}) rotate(${L.f.a*180/Math.PI})">${c.bi.map(trait).join('')}</g>`;
    link(c)}};link(M.root);svg.innerHTML=`<defs>${DF}</defs>${P}${TX}${HB}`;
  for(const o of Object.values(els)){o.e.style.left=o.x+'px';o.e.style.top=o.y+'px'}
  /* 15-12 soir : poignée hors de la case, coin haut gauche, pour déplacer en restant en stylo */
  if(M.libre&&encre())for(const o of Object.values(els)){const g=document.createElement('div');g.className='mmg';g.dataset.id=o.n.id;g.title='Glisser pour déplacer la case';g.innerHTML='<span class=ic-grip-vertical></span>';g.style.setProperty('--c',o.d?o.col:'#1d2433');g.style.left=(o.x+10)+'px';g.style.top=(o.y-22)+'px';zz.appendChild(g)}
  const s=els[sel];if(s&&M.libre&&!encre()){const r=document.createElement('span');r.className='mmr'+(s.dir<0&&s.d?' g':'');s.e.appendChild(r)}
  if(s&&!(M.libre&&encre())){const p=document.createElement('button');p.type='button';p.className='mmp';p.title='Ajouter une branche';p.innerHTML='<span class=ic-plus></span>';
   p.style.left=(s.dir<0?s.x-42:s.x+s.w+8)+'px';p.style.top=(s.y+s.h/2-17)+'px';zz.appendChild(p)}
  return els}
 let E={},manuel=false;
 const pose=()=>{zz.style.transform=`translate(${V.x}px,${V.y}px) scale(${V.s})`;$('.mmzo span',b).textContent=Math.round(V.s*100)+' %';placeB()};
 function zoom(f,cx=st.clientWidth/2,cy=st.clientHeight/2){const n=Math.max(.1,Math.min(4,V.s*f)),r=n/V.s;V={s:n,x:cx-(cx-V.x)*r,y:cy-(cy-V.y)*r};manuel=true;clos();pose()}
 function fit(){const L=Object.values(E);if(!L.length||!st.clientWidth)return;if(manuel){pose();return}
  const x0=Math.min(...L.map(o=>o.x))-55,x1=Math.max(...L.map(o=>o.x+o.w))+55,y0=Math.min(...L.map(o=>o.y))-20,y1=Math.max(...L.map(o=>o.y+o.h))+20;
  const s=Math.min(1.5,st.clientWidth/(x1-x0),st.clientHeight/(y1-y0));V={s,x:st.clientWidth/2-s*(x0+x1)/2,y:st.clientHeight/2-s*(y0+y1)/2};
  pose()}
 /* carte zoomée : la case ajoutée est ramenée à l'écran */
 function montre(id){const o=E[id];if(!o||!manuel)return;const m=60,dx=(a,z,L)=>a<m?m-a:z>L-m?L-m-z:0;
  V.x+=dx(V.x+o.x*V.s,V.x+(o.x+o.w)*V.s,st.clientWidth);V.y+=dx(V.y+o.y*V.s,V.y+(o.y+o.h)*V.s,st.clientHeight);pose()}
 function draw(keep){M=D.maps[D.cur];E=lay();if(!keep)fit();
  const o=sel&&find(sel);$('[data-a=sib]',b).disabled=!o||!o.p;$('[data-a=del]',b).disabled=!o||!o.p;$('.mmt:not(.mmd) .mmc',b).classList.toggle('off',!o||!o.p);
  $('[data-a=libre]',b).classList.toggle('on',!!M.libre);const w_=$('[data-a=wipe]',b);w_.style.display=M.libre?'':'none';w_.disabled=!o||!o.n.ink?.length;barre()}
 /* barre de la branche choisie (au-dessus de son milieu, à l'échelle de l'écran) */
 const sv=d=>`<svg class=mmsv viewBox="0 0 28 10"><path d="M2 5H26" stroke="currentColor" stroke-width="3" stroke-linecap="round"${d?` stroke-dasharray="${d}"`:''}/></svg>`;
 function barre(){$('.mmbb',st)?.remove();const L=selB&&G[selB];if(!L||encre()||$('.mmi',zz))return;const bs=L.c.bs||{},on=(k,v)=>(bs[k]||(k=='t'?'p':0))==v?' on':'';
  const B=(d,l,h,ti)=>`<button type="button" ${d}${ti?` title="${ti}"`:''}>${h}${l?' '+l:''}</button>`;
  const e=document.createElement('div');e.className='mmbb';
  e.innerHTML=`<div class=mmbr><span class=mmbl>Trait</span>${B(`data-bt=p class="${on('t','p')}"`,'',sv(''),'Trait plein')}${B(`data-bt=t class="${on('t','t')}"`,'',sv('7 5'),'Tirets')}${B(`data-bt=d class="${on('t','d')}"`,'',sv('0.01 6'),'Pointillés')}<span class=mmbl>Flèche</span>${B(`data-ba=0 class="${on('a',0)}"`,'','<span class=ic-minus></span>','Sans flèche')}${B(`data-ba=1 class="${on('a',1)}"`,'','<span class=ic-arrow-left></span>','Flèche au début')}${B(`data-ba=2 class="${on('a',2)}"`,'','<span class=ic-arrow-right></span>','Flèche à la fin')}${B(`data-ba=3 class="${on('a',3)}"`,'','<span class=ic-move-horizontal></span>','Flèches aux deux bouts')}<span class=mmbl>Épaisseur</span>${B('data-be=-1','','−','Plus fin')}<span class=mmbv>${Math.round(L.sw)}</span>${B('data-be=1','','+','Plus épais')}</div>`+
   `<div class=mmbr><span class=mmc>${CO.map(c=>`<button type="button" data-c="${c}" style="background:${c}" title="Couleur de ce trait"${bs.c==c?' class=on':''}></button>`).join('')}</span>${B(`data-bc=1 class="${bs.c?'':'on'}"`,'Auto','','Couleur de la branche principale')}${B('data-bk=txt','Texte','<span class=ic-type></span>','Écrire sur la branche au clavier')}${B('data-bk=pen','Main levée','<span class=ic-pencil></span>','Écrire sur la branche au stylo')}${B('data-bk=ins','Case','<span class=ic-plus></span>','Insérer une case sur la branche')}${(L.c.bt||L.c.bi?.length)?B('data-bk=clr','','<span class=ic-eraser></span>','Effacer l\'annotation'):''}${B('data-bk=x','','<span class=ic-x></span>','Fermer')}</div>`;
  st.appendChild(e);placeB()}
 function placeB(){const e=$('.mmbb',st),L=selB&&G[selB];if(!e||!L)return;const m=bp(L.q,.5),W=e.offsetWidth,Hh=e.offsetHeight,cw=st.clientWidth,ch=st.clientHeight;
  let x=V.x+m[0]*V.s-W/2,y=V.y+m[1]*V.s-Hh-22;if(y<8)y=V.y+m[1]*V.s+22;e.style.left=Math.max(8,Math.min(cw-W-8,x))+'px';e.style.top=Math.max(8,Math.min(ch-Hh-8,y))+'px'}
 function editB(id){const L=G[id];if(!L)return;const n=L.c,i=document.createElement('input');i.className='mmi mmib';i.value=n.bt||'';i.maxLength=60;i.placeholder='Texte sur la branche';
  i.style.cssText=`left:${L.f.x}px;top:${L.f.y}px;width:260px;--c:${L.col}`;$('.mmbb',st)?.remove();zz.appendChild(i);let done=false,avant=JSON.stringify(M);
  const fin=()=>{if(done||!i.isConnected)return;done=true;const v=i.value.trim();if(v!=(n.bt||'')){H.push(avant);if(v)n.bt=v;else delete n.bt;save()}i.remove();draw(true)};
  i.addEventListener('keydown',e=>{e.stopPropagation();if(e.key=='Enter')fin();if(e.key=='Escape'){i.value=n.bt||'';fin()}});
  i.addEventListener('blur',()=>setTimeout(()=>{if(document.activeElement!==i&&!document.activeElement?.closest?.('#vkb'))fin()},150));i._fin=fin;i.focus();i.select()}
 /* insérer une case au milieu d'une branche : parent → nouvelle case → enfant */
 function inserer(id){const o=find(id);if(!o||!o.p)return;snap();const n={id:uid(),x:'',k:[o.n]};if(o.p===M.root){n.s=o.n.s;n.c=o.n.c}
  o.p.k[o.p.k.indexOf(o.n)]=n;sel=n.id;selB=null;save();draw();montre(n.id);if(!M.libre)edit(n.id)}
 function edit(id){const o=E[id];if(!o)return;const n=o.n,i=document.createElement('input');i.className='mmi';i.value=n.x;i.maxLength=80;
  i.style.cssText=`left:${o.x+o.w/2}px;top:${M.libre?o.y+28:o.y+o.h/2}px;width:${Math.max(240,o.w)}px;--c:${o.col}`;o.e.classList.add('edit');$('.mmp',zz)?.remove();zz.appendChild(i);let done=false,avant=JSON.stringify(M);
  const fin=()=>{if(done||!i.isConnected)return;done=true;const v=i.value.trim();if(v!=n.x){if(n.x||n===M.root)H.push(avant);n.x=v;save();liste()}i.remove();draw()};
  i.addEventListener('keydown',e=>{e.stopPropagation();if(e.key=='Enter')fin();if(e.key=='Escape'){i.value=n.x;fin()}
   if(e.key=='Tab'){e.preventDefault();sel=id;fin();add(id)}});
  i.addEventListener('blur',()=>setTimeout(()=>{if(document.activeElement!==i&&!document.activeElement?.closest?.('#vkb'))fin()},150));i._fin=fin;
  i.focus();i.select()}
 const clos=()=>{const i=$('.mmi',zz);i&&i._fin()};
 function add(pid){const o=find(pid);if(!o)return;snap();const n={id:uid(),x:'',k:[]};
  if(!o.p){const d=M.root.k.filter(c=>c.s>0).length,g=M.root.k.length-d;n.s=d<=g?1:-1;n.c=CO[M.root.k.length%CO.length]}
  o.n.k.push(n);sel=n.id;save();draw();montre(n.id);if(!M.libre)edit(n.id)}
 $('.mmh',b).addEventListener('pointerdown',e=>{if(e.target.closest('button'))e.preventDefault()});
 $('.mmh',b).addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;clos();const a=t.dataset.a,o=sel&&find(sel);
  if(a=='libre'){M.libre=!M.libre;save();draw()}
  if(a=='save')sauver();
  if(a=='wipe'&&o&&o.n.ink){snap();delete o.n.ink;save();draw(true)}
  if(t.dataset.c){if(!o||!o.p)return;snap();let n=o.n;while(find(n.id).p!==M.root)n=find(n.id).p;n.c=t.dataset.c;save();draw(true)}
  if(a=='kid')add(sel&&o?sel:M.root.id);
  if(a=='sib'&&o&&o.p)add(o.p.id);
  if(a=='del'&&o&&o.p){snap();o.p.k.splice(o.p.k.indexOf(o.n),1);sel=o.p.id;save();draw()}
  if(a=='undo'&&H.length){D.maps[D.cur]=JSON.parse(H.pop());sel=null;save();liste();draw()}
  if(a=='tidy'){snap();const r=n=>{delete n.dx;delete n.dy;n.k.forEach(r)};r(M.root);save();draw()}
  if(a=='new'){const l=M.libre;neuve();D.maps[D.cur].libre=l;manuel=false;sel=null;H=[];save();liste();draw();sel=M.root.id;draw();if(!l)edit(sel)}
  if(a=='drop')askYes(t,'Effacer « '+esc(titre(M))+' » ?',()=>{delete D.maps[D.cur];manuel=false;const k=Object.keys(D.maps);k.length?D.cur=k[k.length-1]:neuve();sel=null;H=[];save();liste();draw()})});
 ml.addEventListener('change',()=>{D.cur=ml.value;manuel=false;sel=null;H=[];save();draw()});
 $('.mmzo',b).addEventListener('click',e=>{const z=e.target.closest('[data-zo]')?.dataset.zo;if(!z)return;if(z=='0'){clos();manuel=false;fit()}else zoom(z=='+'?1.25:.8)});
 st.addEventListener('wheel',e=>{e.preventDefault();const r=st.getBoundingClientRect(),k=r.width/st.offsetWidth||1;zoom(e.deltaY<0?1.12:1/1.12,(e.clientX-r.left)/k,(e.clientY-r.top)/k)},{passive:false});
 /* la carte entière, quel que soit le zoom, ajoutée à la galerie des captures */
 /* traits, flèches, textes et écritures des branches pour l'image enregistrée */
 function liens(g,tr){const L=Object.values(G),q0=getComputedStyle(svg),ff=q0.fontFamily;
  for(const l of L){g.setLineDash(l.da||[]);tr(bz(l.q),l.col,l.sw);g.setLineDash([]);for(const f of l.fl){g.beginPath();f.forEach((z,i)=>i?g.lineTo(...z):g.moveTo(...z));g.closePath();g.fillStyle=l.col;g.fill();g.strokeStyle=l.col;g.lineWidth=l.sw;g.stroke()}}
  for(const l of L){const n=l.c;
   if(n.bt){g.save();g.font=`700 18px ${ff}`;const S=[];let tot=0,pr=bp(l.rq,0);for(let i=0;i<=200;i++){const p=bp(l.rq,i/200);tot+=Math.hypot(p[0]-pr[0],p[1]-pr[1]);S.push([tot,p]);pr=p}
    const at=s=>{let i=S.findIndex(z=>z[0]>=s);if(i<1)i=s<=0?1:S.length-1;const A=S[i-1],B=S[i],u=(s-A[0])/((B[0]-A[0])||1);return[A[1][0]+u*(B[1][0]-A[1][0]),A[1][1]+u*(B[1][1]-A[1][1]),Math.atan2(B[1][1]-A[1][1],B[1][0]-A[1][0])]};
    let s=tot/2-g.measureText(n.bt).width/2;g.textAlign='center';g.textBaseline='alphabetic';g.lineJoin='round';
    for(const ch of n.bt){const w=g.measureText(ch).width,[x,y,a]=at(s+w/2);g.save();g.translate(x,y);g.rotate(a);g.translate(0,-(l.sw/2+7));g.strokeStyle='#fff';g.lineWidth=5;g.strokeText(ch,0,0);g.fillStyle=l.col;g.fillText(ch,0,0);g.restore();s+=w}g.restore()}
   if(n.bi?.length){g.save();g.translate(l.f.x,l.f.y);g.rotate(l.f.a);for(const t of n.bi)tr(`M${t.p.map(z=>z.join(' ')).join('L')}${t.p.length<2?'h.1':''}`,t.c,t.w||3.5);g.restore()}}}
 async function sauver(){clos();const L=Object.values(E),x0=Math.min(...L.map(o=>o.x))-40,x1=Math.max(...L.map(o=>o.x+o.w))+40,y0=Math.min(...L.map(o=>o.y))-40,y1=Math.max(...L.map(o=>o.y+o.h))+40,
   W=x1-x0,H=y1-y0,k=Math.min(2,4096/W,4096/H),c=document.createElement('canvas');c.width=Math.round(W*k);c.height=Math.round(H*k);const g=c.getContext('2d');
  g.scale(k,k);g.fillStyle='#fff';g.fillRect(0,0,W,H);g.translate(-x0,-y0);g.lineCap=g.lineJoin='round';
  const tr=(d,col,l)=>{g.strokeStyle=col;g.lineWidth=l;g.stroke(new Path2D(d))};
  liens(g,tr);
  for(const o of L){const q=getComputedStyle(o.e),bw=parseFloat(q.borderTopWidth),ra=Math.max(0,Math.min(parseFloat(q.borderTopLeftRadius)||0,o.h/2,o.w/2)-bw/2);
   g.beginPath();g.roundRect(o.x+bw/2,o.y+bw/2,o.w-bw,o.h-bw,ra);g.fillStyle=q.backgroundColor;g.fill();g.strokeStyle=q.borderTopColor;g.lineWidth=bw;g.stroke();
   g.save();g.clip();
   if(o.n.x){g.font=`${q.fontWeight} ${q.fontSize} ${q.fontFamily}`;g.fillStyle=q.color;g.textAlign='center';g.textBaseline='middle';
    const lh=parseFloat(q.fontSize)*1.25,max=o.w-2*bw-parseFloat(q.paddingLeft)-parseFloat(q.paddingRight)+2,lignes=[''];
    for(const m of o.n.x.split(/\s+/)){const i=lignes.length-1,t=lignes[i]?lignes[i]+' '+m:m;if(lignes[i]&&g.measureText(t).width>max)lignes.push(m);else lignes[i]=t}
    const top=M.libre?o.y+bw+parseFloat(q.paddingTop):o.y+(o.h-lignes.length*lh)/2;lignes.forEach((t,i)=>g.fillText(t,o.x+o.w/2,top+lh*(i+.5),o.w-2*bw))}
   if(M.libre){g.translate(o.x+o.w/2,o.y+bw);for(const t of o.n.ink||[])tr(`M${t.p.map(z=>z.join(' ')).join('L')}${t.p.length<2?'h.1':''}`,t.c,t.w||3.5)}
   g.restore()}
  const vide=document.createElement('canvas');vide.width=vide.height=2;const th=document.createElement('canvas');th.width=360;th.height=Math.max(1,Math.round(360*H/W));th.getContext('2d').drawImage(c,0,0,th.width,th.height);
  const blob=cn=>new Promise(res=>cn.toBlob(res,'image/png')),id=Date.now(),d=new Date(),nom='Carte mentale - '+titre(M);
  const meta={id,img:1,date:d.toLocaleDateString('fr-FR')+' '+d.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}),name:nom,pdf:null,page:1,f:(d.toISOString().slice(0,10)+' '+d.toLocaleTimeString('fr-FR').replace(':','h')+' '+nom).replace(/[\\/:*?"<>|]/g,'-'),thumb:th.toDataURL('image/jpeg',.8)};
  const full=await blob(c),ink=await blob(vide);await idb('readwrite',s=>s.put({full,ink},'cap:'+id));const l=(await idb('readonly',s=>s.get(CAPI)))||[];l.unshift(meta);await idb('readwrite',s=>s.put(l,CAPI));
  let drv=false;try{drv=!!(await capSync())}catch(e){}
  toast('<span class=ic-camera></span> Carte enregistrée dans la galerie'+(drv?' (dossier de données)':''));$$('.win').find(x=>x._gal)?._gal()}
 /* toucher : choisir ; toucher de nouveau : écrire ; glisser : déplacer la branche (ou la vue) */
 st.addEventListener('pointerdown',e=>{if(e.target.closest('.mmi,.mmzo,.mmbb'))return;e.preventDefault();clos();
  if(e.target.closest('.mmp')){setTimeout(()=>add(sel),0);return}
  const gg=e.target.closest('.mmg'),el=gg?zz.querySelector(`.mmn[data-id="${gg.dataset.id}"]`):e.target.closest('.mmn'),id=el&&el.dataset.id;
  if(el&&e.target.closest('.mmr')){taille(e,el,id);return}
  const gr=!!e.target.closest('.mmg');/* 15-12 soir : poignée = déplacer la case sans quitter le stylo */
  if(el&&M.libre&&encre()&&!gr){ecrire(e,el,id);return}
  if(!el&&encre()){const c=cible(e);if(c){ecrireB(e,c);return}}
  const hb=!el&&e.target.closest('[data-b]')?.dataset.b;
  const x=e.clientX,y=e.clientY,v={...V},n=id&&find(id).n,d0=n&&{x:n.dx||0,y:n.dy||0},avant=JSON.stringify(M);
  const k=st.getBoundingClientRect().width/st.offsetWidth||1;let mv=false;st.setPointerCapture(e.pointerId);
  const move=ev=>{const dx=(ev.clientX-x)/k,dy=(ev.clientY-y)/k;if(!mv&&Math.hypot(dx,dy)<8)return;mv=true;
   if(n&&id!=M.root.id){n.dx=d0.x+dx/V.s;n.dy=d0.y+dy/V.s;draw(true)}else{V.x=v.x+dx;V.y=v.y+dy;manuel=true;pose()}};
  const up=()=>{st.removeEventListener('pointermove',move);st.removeEventListener('pointerup',up);st.removeEventListener('pointercancel',up);
   if(mv){if(n&&id!=M.root.id){H.push(avant);save()}return}
   if(gr)return;
   if(hb){if(selB==hb)setTimeout(()=>editB(hb),0);else{selB=hb;sel=null;draw(true)}return}
   selB=null;if(!id){sel=null;draw(true)}else if(sel==id&&(!M.libre||(y-el.getBoundingClientRect().top)<60*V.s))setTimeout(()=>edit(id),0);else{sel=id;draw(true)}};
  st.addEventListener('pointermove',move);st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up)});
 function suivi(e,move,up){st.setPointerCapture(e.pointerId);const fin=()=>{st.removeEventListener('pointermove',move);st.removeEventListener('pointerup',fin);st.removeEventListener('pointercancel',fin);up()};
  st.addEventListener('pointermove',move);st.addEventListener('pointerup',fin);st.addEventListener('pointercancel',fin)}
 /* redimensionner une case : la poignée suit le stylet */
 function taille(e,el,id){const n=find(id).n,o=E[id],w0=o.w,h0=o.h,x=e.clientX,y=e.clientY,avant=JSON.stringify(M),k=(st.getBoundingClientRect().width/st.offsetWidth||1)*V.s,sx=!o.d?2:o.dir<0?-1:1;let mv=false;
  suivi(e,ev=>{mv=true;n.w=Math.round(Math.max(120,Math.min(900,w0+sx*(ev.clientX-x)/k)));n.h=Math.round(Math.max(70,Math.min(700,h0+(o.d?1:2)*(ev.clientY-y)/k)));draw(true)},()=>{if(mv){H.push(avant);save();draw()}})}
 /* stylet / gomme dans une case : traits repérés par rapport au milieu haut de la case (ils la suivent) */
 function ecrire(e,el,id){const n=find(id).n,r=el.getBoundingClientRect(),k=r.width/el.offsetWidth||1,g=$('.mmk',el),avant=JSON.stringify(M);sel=id;$$('.mmn',zz).forEach(x=>x.classList.toggle('sel',x===el));
  const pt=ev=>[Math.round((ev.clientX-r.left)/k-el.offsetWidth/2),Math.round((ev.clientY-r.top)/k-3)];
  const m=pen.m,er=m=='er',hl=m=='hl',forme=['line','rect','circ','tri'].includes(m),a=pt(e);let t=null,change=false;
  const gomme=q=>{const L=n.ink||[],R=L.filter(s=>!s.p.some((p,i)=>{const z=s.p[i+1]||p,vx=z[0]-p[0],vy=z[1]-p[1],u=Math.max(0,Math.min(1,((q[0]-p[0])*vx+(q[1]-p[1])*vy)/(vx*vx+vy*vy||1)));return Math.hypot(p[0]+u*vx-q[0],p[1]+u*vy-q[1])<Math.max(10,pen.w*3/k)}));if(R.length!=L.length){n.ink=R;change=true;g.innerHTML=R.map(trait).join('')}};
  const pts=q=>m=='line'?[a,q]:m=='rect'?[a,[q[0],a[1]],q,[a[0],q[1]],a]:m=='tri'?[[(a[0]+q[0])/2,a[1]],q,[a[0],q[1]],[(a[0]+q[0])/2,a[1]]]:Array.from({length:41},(_,i)=>{const R=Math.hypot(q[0]-a[0],q[1]-a[1]),f=i*Math.PI/20;return[Math.round(a[0]+R*Math.cos(f)),Math.round(a[1]+R*Math.sin(f))]});
  if(er)gomme(a);else{t={c:hl?pen.h||HL[0]:pen.c,w:+((hl?pen.w*4:pen.w)/k).toFixed(1),p:[a]};(n.ink=n.ink||[]).push(t);change=true;g.insertAdjacentHTML('beforeend',trait(t))}
  suivi(e,ev=>{const q=pt(ev);if(er){gomme(q);return}if(forme)t.p=pts(q);else{const d=t.p[t.p.length-1];if(Math.hypot(q[0]-d[0],q[1]-d[1])<2)return;t.p.push(q)}g.lastElementChild.setAttribute('d','M'+t.p.map(z=>z.join(' ')).join('L'))},()=>{if(change){H.push(avant);save();draw(true)}})}
 /* stylet près d'une branche : l'écriture est rangée dans le repère du milieu de la branche (elle la suit) */
 const carte=e=>{const r=st.getBoundingClientRect(),k=r.width/st.offsetWidth||1;return[((e.clientX-r.left)/k-V.x)/V.s,((e.clientY-r.top)/k-V.y)/V.s]};
 const loc=(f,P)=>{const dx=P[0]-f.x,dy=P[1]-f.y,c=Math.cos(f.a),s=Math.sin(f.a);return[Math.round(dx*c+dy*s),Math.round(-dx*s+dy*c)]};
 function cible(e){const P=carte(e),z=(L,p)=>{const B=(L.c.bi||[]).flatMap(t=>t.p);if(!B.length)return false;const x=B.map(q=>q[0]),y=B.map(q=>q[1]);return p[0]>Math.min(...x)-30&&p[0]<Math.max(...x)+30&&p[1]>Math.min(...y)-30&&p[1]<Math.max(...y)+30};
  if(selB&&G[selB]){const L=G[selB];if(Math.hypot(P[0]-L.f.x,P[1]-L.f.y)<170||z(L,loc(L.f,P)))return selB}
  let best=null,dm=45/V.s;for(const [id,L] of Object.entries(G)){if(z(L,loc(L.f,P)))return id;for(let i=0;i<=24;i++){const q=bp(L.q,i/24),d=Math.hypot(q[0]-P[0],q[1]-P[1]);if(d<dm){dm=d;best=id}}}return best}
 function ecrireB(e,id){const L=G[id],n=L.c,f=L.f,avant=JSON.stringify(M),r=st.getBoundingClientRect(),k=(r.width/st.offsetWidth||1)*V.s;
  if(selB!=id){selB=id;sel=null}const m=pen.m,er=m=='er',hl=m=='hl',forme=['line','rect','circ','tri'].includes(m),pt=ev=>loc((G[id]||L).f,carte(ev));let a=pt(e),t=null,change=false;/* 15-12 soir : repère relu à chaque point (le 1er trait peut déplacer la branche) */
  const grp=()=>$(`g[data-bi="${id}"]`,svg);
  const gomme=q=>{const T=n.bi||[],R=T.filter(s=>!s.p.some((p,i)=>{const z=s.p[i+1]||p,vx=z[0]-p[0],vy=z[1]-p[1],u=Math.max(0,Math.min(1,((q[0]-p[0])*vx+(q[1]-p[1])*vy)/(vx*vx+vy*vy||1)));return Math.hypot(p[0]+u*vx-q[0],p[1]+u*vy-q[1])<Math.max(10,pen.w*3/k)}));if(R.length!=T.length){n.bi=R;if(!R.length)delete n.bi;change=true;draw(true)}};
  const pts=q=>m=='line'?[a,q]:m=='rect'?[a,[q[0],a[1]],q,[a[0],q[1]],a]:m=='tri'?[[(a[0]+q[0])/2,a[1]],q,[a[0],q[1]],[(a[0]+q[0])/2,a[1]]]:Array.from({length:41},(_,i)=>{const R=Math.hypot(q[0]-a[0],q[1]-a[1]),g=i*Math.PI/20;return[Math.round(a[0]+R*Math.cos(g)),Math.round(a[1]+R*Math.sin(g))]});
  if(er)gomme(a);else{t={c:hl?pen.h||HL[0]:pen.c,w:+((hl?pen.w*4:pen.w)/k).toFixed(1),p:[a]};(n.bi=n.bi||[]).push(t);change=true;draw(true);a=pt(e);t.p[0]=a;grp()?.lastElementChild?.setAttribute('d','M'+a.join(' '))}
  suivi(e,ev=>{const q=pt(ev);if(er){gomme(q);return}if(forme)t.p=pts(q);else{const d=t.p[t.p.length-1];if(Math.hypot(q[0]-d[0],q[1]-d[1])<2)return;t.p.push(q)}grp()?.lastElementChild?.setAttribute('d','M'+t.p.map(z=>z.join(' ')).join('L'))},()=>{if(change){H.push(avant);
   /* 15-12 soir : la branche s'allonge pour loger le trait → le trait reste sous le stylo (quelques passes jusqu'à stabilité) */
   if(t)for(let i=0;i<12;i++){const f0=G[id].f,c=Math.cos(f0.a),sn=Math.sin(f0.a),W=t.p.map(([u,v])=>[f0.x+u*c-v*sn,f0.y+u*sn+v*c]);draw(true);const f1=G[id].f;if(Math.hypot(f1.x-f0.x,f1.y-f0.y)<1&&Math.abs(f1.a-f0.a)<.002)break;t.p=W.map(w=>loc(f1,w))}
   save();draw(true)}})}
 /* clics dans la barre de la branche */
 st.addEventListener('click',e=>{const t=e.target.closest('.mmbb button');if(!t||!selB)return;const o=find(selB);if(!o)return;const n=o.n,bs=n.bs||{},L=G[selB],k=t.dataset.bk;
  const mod=f=>{snap();f();n.bs=bs;if(!bs.t&&!bs.a&&!bs.c&&!bs.e)delete n.bs;save();draw(true)};
  if(t.dataset.bt)mod(()=>{if(t.dataset.bt=='p')delete bs.t;else bs.t=t.dataset.bt});
  if(t.dataset.ba)mod(()=>{const a=+t.dataset.ba;if(a)bs.a=a;else delete bs.a});
  if(t.dataset.be)mod(()=>{bs.e=Math.max(1.5,Math.min(16,Math.round((L?L.sw:4)+ +t.dataset.be)))});
  if(t.dataset.c)mod(()=>{bs.c=t.dataset.c});
  if(t.dataset.bc)mod(()=>{delete bs.c});
  if(k=='txt')editB(selB);
  if(k=='pen'){if(!encre()){if(pen.m=='lasso'||pen.m=='er')$('#drawbar [data-mo=pen]')?.click();$('#bDraw').click()}toast('<span class=ic-pencil></span> Écrivez près de la branche');}
  if(k=='ins')inserer(selB);
  if(k=='clr'){snap();delete n.bt;delete n.bi;save();draw(true)}
  if(k=='x'){selB=null;draw(true)}});
 $('.mmh',b).addEventListener('click',()=>{if(selB){selB=null;draw(true)}},true);
 const ro=new ResizeObserver(()=>{if(!$('.mmi',zz))fit()});ro.observe(st);
 let etat=encre();const mo=new MutationObserver(()=>{if(encre()!=etat){etat=encre();clos();draw(true)}});mo.observe(cv,{attributes:true,attributeFilter:['class']});
 w._clean=()=>{clos();ro.disconnect();mo.disconnect()};
 liste();M=D.maps[D.cur];sel=M.root.id;draw()}});

T('texte',{t:'Texte',i:'<span class=ic-type></span>',c:'cl',w:980,h:540,init(b){
 b.style.cssText='display:flex;flex-direction:column';
 const CO=['#1d2433','#1565c0','#c62828','#2e7d32','#ef6c00','#8e24aa','#6d4c41'],SZ=[['Très petit',.6],['Petit',.8],['Normal',1],['Grand',1.4],['Très grand',2],['Énorme',2.8],['Géant',4]];
 const B=(x,i,t)=>`<button type="button" data-x="${x}" title="${t}"><span class=ic-${i}></span></button>`;
 b.innerHTML=`<div class="row txb"><button type="button" data-z="-1" title="Plus petit">A−</button><select class="tsz" title="Taille du texte">${SZ.map(([l,v],k)=>`<option value="${k}"${k==2?' selected':''}>${l}</option>`).join('')}</select><button type="button" data-z="1" title="Plus grand">A+</button><span class="txsep"></span>
 ${CO.map(c=>`<button type="button" class="txc" data-c="${c}" style="--c:${c}" title="Couleur"></button>`).join('')}<label class="txpk" title="Autre couleur"><input type="color" class="tcol" value="#1d2433"></label><span class="txsep"></span>
 ${B('bold','bold','Gras')}${B('italic','italic','Italique')}${B('underline','underline','Souligné')}${B('strikeThrough','strikethrough','Barré')}<span class="txsep"></span>
 ${B('insertUnorderedList','list','Liste à puces')}${B('insertOrderedList','list-ordered','Liste numérotée')}<span class="txsep"></span>
 ${B('justifyLeft','align-left','Aligner à gauche')}${B('justifyCenter','align-center','Centrer')}${B('justifyRight','align-right','Aligner à droite')}${B('justifyFull','align-justify','Justifier')}<span class="txsep"></span>
 ${B('removeFormat','remove-formatting','Effacer la mise en forme')}${B('undo','undo-2','Annuler')}${B('redo','redo-2','Rétablir')}<button type="button" class="txclr" title="Tout effacer"><span class=ic-eraser></span></button></div>
 <div class="tx" contenteditable="true" spellcheck="false"></div>`;
 const tx=$('.tx',b);tx.innerHTML=store.get('texte','');let rg=null,svT=0;
 const inTx=()=>{const s2=getSelection();return s2.rangeCount&&tx.contains(s2.getRangeAt(0).commonAncestorContainer)};
 const rest=()=>{tx.focus();if(rg&&!inTx()){const s2=getSelection();s2.removeAllRanges();s2.addRange(rg)}};
 const save=()=>{clearTimeout(svT);svT=setTimeout(()=>store.set('texte',tx.innerHTML.replace(/^<br>$/,'')),400)};
 const base=()=>parseFloat(getComputedStyle(tx).fontSize);
 const setB=()=>tx.style.setProperty('--txb',base()+'px');setB();new ResizeObserver(setB).observe(b);
 const tnodes=r=>{const a=[],ca=r.commonAncestorContainer;if(ca.nodeType==3)return[ca];const w=document.createTreeWalker(ca,4);let n;while(n=w.nextNode())if(r.intersectsNode(n)&&n.data.length)a.push(n);return a};
 const curK=()=>{const s2=getSelection();let n=null;if(s2.rangeCount&&inTx()){const r=s2.getRangeAt(0);n=s2.isCollapsed?r.startContainer:tnodes(r).find(t=>t.data.trim())||r.startContainer}if(!n)n=tx;if(n.nodeType==3)n=n.parentNode;if(!tx.contains(n))n=tx;
  const f=parseFloat(getComputedStyle(n).fontSize)/base();let k=0,d=99;SZ.forEach(([,v],i)=>{if(Math.abs(v-f)<d){d=Math.abs(v-f);k=i}});return k};
 const upd=()=>{if(!inTx())return;rg=getSelection().getRangeAt(0).cloneRange();$('.tsz',b).value=curK();
  $$('[data-x]',b).forEach(x=>{const c=x.dataset.x;if(/^(undo|redo|removeFormat)$/.test(c))return;let on=false;try{on=document.queryCommandState(c)}catch(e){}x.classList.toggle('on',on)})};
 const size=k=>{k=Math.max(0,Math.min(SZ.length-1,k));rest();setB();const s2=getSelection();let r;
  if(!s2.rangeCount||s2.isCollapsed||!inTx()){r=document.createRange();r.selectNodeContents(tx)}else r=s2.getRangeAt(0);
  let L=tnodes(r);if(!L.length)return;const a=L[0],z=L[L.length-1];
  if(a==z){let t=a;if(r.endContainer==t&&r.endOffset<t.length)t.splitText(r.endOffset);if(r.startContainer==t&&r.startOffset>0){t=t.splitText(r.startOffset)}L=[t]}
  else{if(r.endContainer==z&&r.endOffset<z.length)z.splitText(r.endOffset);if(r.startContainer==a&&r.startOffset>0)L[0]=a.splitText(r.startOffset)}
  const out=[];L.forEach(t=>{if(!t.data.length)return;let sp=t.parentNode;if(!(sp.dataset&&sp.dataset.tz!=null&&sp.childNodes.length==1)){sp=document.createElement('span');sp.dataset.tz='';t.replaceWith(sp);sp.appendChild(t)}sp.style.fontSize=`calc(var(--txb) * ${SZ[k][1]})`;out.push(sp)});
  if(out.length){const r2=document.createRange();r2.setStartBefore(out[0]);r2.setEndAfter(out[out.length-1]);s2.removeAllRanges();s2.addRange(r2);rg=r2.cloneRange()}
  $('.tsz',b).value=k;save()};
 const color=c=>{rest();document.execCommand('styleWithCSS',false,true);document.execCommand('foreColor',false,c);save()};
 b.addEventListener('mousedown',e=>{const t=e.target.closest('button');if(t&&!t.closest('#ask'))e.preventDefault()});
 b.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;
  if(d.c)color(d.c);else if(d.z)size(curK()+ +d.z);
  else if(d.x){rest();document.execCommand('styleWithCSS',false,false);document.execCommand(d.x);save();upd()}
  else if(t.classList.contains('txclr'))askYes(t,'Effacer tout le texte ?',()=>{tx.innerHTML='';store.set('texte','');tx.focus()})});
 $('.tsz',b).onchange=e=>size(+e.target.value);$('.tcol',b).onchange=e=>color(e.target.value);
 tx.addEventListener('input',save);tx.addEventListener('keyup',upd);tx.addEventListener('mouseup',upd);
 const sc=()=>{if(!document.body.contains(b))return removeEventListener('selectionchange',sc);upd()};document.addEventListener('selectionchange',sc);
 tx.focus()}});

/* ================= FRANÇAIS ================= */
const NAT={d:'déterminant',n:'nom commun',p:'préposition',a:'adverbe',j:'adjectif',c:'conjonction de coordination'};
const parseT=s=>s.split(' ').map(x=>{const[w,c]=x.split('|');const[k,sub]=c.split(':');return{w:w.replace(/_/g,' '),n:NAT[k],s:sub?sub.replace(/_/g,' '):''}});
const adj=s=>s.split(',').map(x=>x.split('|'));
const G={
 anim:[['garçon','m'],['fille','f'],['chat','m'],['chatte','f'],['renard','m'],['chien','m'],['voisine','f'],['voisin','m'],['maîtresse','f'],['boulanger','m'],['pirate','m'],['princesse','f'],['lapin','m'],['jardinier','m'],['cuisinière','f'],['cheval','m','chevaux'],['grand-mère','f','grands-mères'],['policier','m'],['danseuse','f']],
 obj:[['ballon','m'],['lettre','f'],['gâteau','m','gâteaux'],['livre','m'],['fleur','f'],['cabane','f'],['bateau','m','bateaux'],['carte','f'],['panier','m'],['pomme','f'],['vélo','m'],['maison','f'],['dessin','m'],['tableau','m','tableaux'],['robe','f'],['valise','f'],['cadeau','m','cadeaux'],['boîte','f'],['jouet','m'],['château','m','châteaux']],
 adjA:adj('petit|petite|petits|petites|a,grand|grande|grands|grandes|a,jeune|jeune|jeunes|jeunes|a,gentil|gentille|gentils|gentilles|a,curieux|curieuse|curieux|curieuses|p,courageux|courageuse|courageux|courageuses|p,malin|maligne|malins|malignes|p'),
 adjO:adj('petit|petite|petits|petites|a,grand|grande|grands|grandes|a,joli|jolie|jolis|jolies|a,gros|grosse|gros|grosses|a,vieux|vieille|vieux|vieilles|a,rouge|rouge|rouges|rouges|p,bleu|bleue|bleus|bleues|p,vert|verte|verts|vertes|p,lourd|lourde|lourds|lourdes|p,magnifique|magnifique|magnifiques|magnifiques|p'),
 attr:adj('content|contente|contents|contentes,fatigué|fatiguée|fatigués|fatiguées,joyeux|joyeuse|joyeux|joyeuses,sage|sage|sages|sages,prudent|prudente|prudents|prudentes,heureux|heureuse|heureux|heureuses,triste|triste|tristes|tristes,pressé|pressée|pressés|pressées'),
 det:{m:[['le','article défini'],['un','article indéfini'],['mon','déterminant possessif'],['ce','déterminant démonstratif'],['son','déterminant possessif']],f:[['la','article défini'],['une','article indéfini'],['ma','déterminant possessif'],['cette','déterminant démonstratif'],['sa','déterminant possessif']],p:[['les','article défini'],['des','article indéfini'],['mes','déterminant possessif'],['ces','déterminant démonstratif'],['ses','déterminant possessif']]}};
const NP=[['Léa','f'],['Tom','m'],['Inès','f'],['Noah','m'],['Jules','m'],['Zoé','f'],['Hugo','m'],['Lina','f'],['Sacha','m'],['Nina','f']];
const V={t:['regarder','dessiner','porter','chercher','préparer','réparer','ramasser','décorer','laver','cacher','apporter','transporter','montrer','ranger','lancer','attraper','choisir','prendre','voir'],c:['parler','répondre','obéir','sourire','téléphoner','ressembler'],i:['marcher','jouer','travailler','chanter','danser','sauter','crier','rêver','discuter','dormir','courir','grandir']};
const CC={lieu:['dans|p le|d:article_défini jardin|n','sur|p la|d:article_défini plage|n','dans|p la|d:article_défini cour|n','près_de|p la|d:article_défini rivière|n','sous|p un|d:article_indéfini arbre|n','dans|p la|d:article_défini forêt|n','à|p la|d:article_défini bibliothèque|n','derrière|p la|d:article_défini maison|n','chez|p sa|d:déterminant_possessif tante|n','dehors|a'].map(s=>({s})),
 temps:[['hier|a','A'],['demain|a','F'],["aujourd'hui|a",'PAF'],['ce|d:déterminant_démonstratif matin|n','PAF'],['chaque|d:déterminant_indéfini|n soir|n','PA'],['pendant|p les|d:article_défini vacances|n','PAF'],['souvent|a','PA'],['la|d:article_défini semaine|n prochaine|j','F'],['lundi|n','PAF'],['autrefois|a','A']].map(([s,t])=>({s:s.replace('|d:déterminant_indéfini|n','|d:déterminant_indéfini'),t})),
 manière:['lentement|a','avec|p soin|n','en|p silence|n','joyeusement|a','rapidement|a','avec|p patience|n','calmement|a'].map(s=>({s}))};
const FC={'sujet':'#1e66d0','verbe':'#d32f2f','COD':'#2e7d32','COI':'#00838f','CC de lieu':'#ef6c00','CC de temps':'#8e24aa','CC de manière':'#6d4c41','attribut du sujet':'#c2185b'};

/* conjugaison */
const IRR={être:[['suis','es','est','sommes','êtes','sont'],'ét','ser','été',['fut','furent']],avoir:[['ai','as','a','avons','avez','ont'],'av','aur','eu',['eut','eurent']],
 aller:[['vais','vas','va','allons','allez','vont'],'all','ir','allé',['alla','allèrent']],faire:[['fais','fais','fait','faisons','faites','font'],'fais','fer','fait',['fit','firent']],
 dire:[['dis','dis','dit','disons','dites','disent'],'dis','dir','dit',['dit','dirent']],venir:[['viens','viens','vient','venons','venez','viennent'],'ven','viendr','venu',['vint','vinrent']],
 prendre:[['prends','prends','prend','prenons','prenez','prennent'],'pren','prendr','pris',['prit','prirent']],pouvoir:[['peux','peux','peut','pouvons','pouvez','peuvent'],'pouv','pourr','pu',['put','purent']],
 vouloir:[['veux','veux','veut','voulons','voulez','veulent'],'voul','voudr','voulu',['voulut','voulurent']],voir:[['vois','vois','voit','voyons','voyez','voient'],'voy','verr','vu',['vit','virent']],
 partir:[['pars','pars','part','partons','partez','partent'],'part','partir','parti',['partit','partirent']],répondre:[['réponds','réponds','répond','répondons','répondez','répondent'],'répond','répondr','répondu',['répondit','répondirent']],
 sourire:[['souris','souris','sourit','sourions','souriez','sourient'],'souri','sourir','souri',['sourit','sourirent']],dormir:[['dors','dors','dort','dormons','dormez','dorment'],'dorm','dormir','dormi',['dormit','dormirent']],
 courir:[['cours','cours','court','courons','courez','courent'],'cour','courr','couru',['courut','coururent']]};
const ETRE=new Set(['aller','venir','partir','arriver','tomber','rester','entrer']);
const G2=['finir','choisir','grandir','réussir','obéir','remplir','rougir','salir'];
const G1=['chanter','jouer','manger','parler','regarder','aimer','commencer','nager','danser','marcher','travailler','ranger','écouter','arriver','tomber','rester','entrer','lancer','oublier','crier','dessiner','porter'];
const G3=['être','avoir','aller','faire','dire','venir','prendre','pouvoir','vouloir','voir','partir'];
const IE=['ais','ais','ait','ions','iez','aient'],FE=['ai','as','a','ons','ez','ont'];
const TN={pr:'présent',im:'imparfait',fu:'futur',pc:'passé composé',pqp:'plus-que-parfait',ps:'passé simple',co:'conditionnel présent'};
function forms(inf){if(IRR[inf]){const[pr,im,fu,pp,ps]=IRR[inf];return{pr,imf:e=>im+e,fu,pp,ps}}const st=inf.slice(0,-2);
 if(G2.includes(inf))return{pr:[st+'is',st+'is',st+'it',st+'issons',st+'issez',st+'issent'],imf:e=>st+'iss'+e,fu:inf,pp:st+'i',ps:[st+'it',st+'irent']};
 const fx=e=>(/^[aoâ]/.test(e)?(inf.endsWith('ger')?st+'e':inf.endsWith('cer')?st.slice(0,-1)+'ç':st):st)+e;
 return{pr:['e','es','e','ons','ez','ent'].map(fx),imf:fx,fu:inf,pp:st+'é',ps:[fx('a'),st+'èrent']}}
const agr=(p,g)=>p==2?(g=='f'?'e':''):p==5?(g=='f'?'es':'s'):p<2?(g=='f'?'e':g=='m'?'':'(e)'):(g=='f'?'es':g=='m'?'s':'(e)s');
function conj(inf,t,p,g){const F=forms(inf);switch(t){case'pr':return F.pr[p];case'im':return F.imf(IE[p]);case'fu':return F.fu+FE[p];case'co':return F.fu+IE[p];case'ps':return F.ps[p<3?0:1];
 default:{const et=ETRE.has(inf);return conj(et?'être':'avoir',t=='pc'?'pr':'im',p)+' '+F.pp+(et?agr(p,g):'')}}}
const PRON=[['je'],['tu'],['il','elle'],['nous'],['vous'],['ils','elles']];
const withPron=(pr,f)=>pr=='je'&&/^[aeiouéèêh]/i.test(f)?"j'"+f:pr+' '+f;

function gn(kind,num,o,noLe){const[nm,g,pl]=pick(G[kind]);const n=num=='p'?(pl||nm+'s'):nm;let dets=G.det[num=='p'?'p':g];if(noLe)dets=dets.filter(d=>d[0]!='le'&&d[0]!='les');
 const a=o.adj&&Math.random()<.55?pick(kind=='anim'?G.adjA:G.adjO):null;if(a&&a[4]=='a'&&num=='p')dets=dets.filter(d=>d[0]!='des');const d=pick(dets);
 const toks=[{w:d[0],n:'déterminant',s:d[1]}],aw=a?{w:a[(g=='f'?1:0)+(num=='p'?2:0)],n:'adjectif',s:'épithète'}:null;
 if(aw&&a[4]=='a')toks.push(aw);toks.push({w:n,n:'nom commun',s:(g=='m'?'masc.':'fém.')+' '+(num=='p'?'pluriel':'singulier')});if(aw&&a[4]=='p')toks.push(aw);return{toks,g,num}}
function genPhrase(o){const ty=['gn','gn'];if(o.pron)ty.push('pr');if(o.np)ty.push('np','np2');const st=pick(ty);let S;
 if(st=='gn')S=gn('anim',Math.random()<.4?'p':'s',o);
 else if(st=='pr'){const k=rnd(0,3);S={toks:[{w:['il','elle','ils','elles'][k],n:'pronom personnel',s:'3e pers. du '+(k<2?'singulier':'pluriel')}],g:k%2?'f':'m',num:k<2?'s':'p'}}
 else if(st=='np'){const[n,g]=pick(NP);S={toks:[{w:n,n:'nom propre'}],g,num:'s'}}
 else{const a=shuffle(NP);S={toks:[{w:a[0][0],n:'nom propre'},{w:'et',n:'conjonction de coordination'},{w:a[1][0],n:'nom propre'}],g:a[0][1]=='f'&&a[1][1]=='f'?'f':'m',num:'p'}}
 const sts=['i'];if(o.cod)sts.push('t','t','t');if(o.coi)sts.push('c');if(o.attr)sts.push('a');const s=pick(sts),t=pick(o.tenses.length?o.tenses:['pr']),p=S.num=='p'?5:2,after=[];let inf;
 if(s=='a'){inf='être';const a=pick(G.attr);after.push({f:'attribut du sujet',toks:[{w:a[(S.g=='f'?1:0)+(S.num=='p'?2:0)],n:'adjectif'}]})}
 else if(s=='t'){inf=pick(V.t);after.push({f:'COD',toks:gn('obj',Math.random()<.35?'p':'s',o).toks})}
 else if(s=='c'){inf=pick(V.c);after.push({f:'COI',toks:[{w:'à',n:'préposition'},...gn('anim',Math.random()<.3?'p':'s',o,true).toks]})}
 else inf=pick(V.i);
 const gr=[{f:'sujet',toks:S.toks},{f:'verbe',toks:[{w:conj(inf,t,p,S.g),n:'verbe',s:inf+' · '+TN[t]}]},...after];
 if(o.cc){const TC={pr:'P',im:'A',pc:'A',ps:'A',pqp:'A',fu:'F'}[t];let kinds=shuffle(s=='a'?['lieu','temps']:['lieu','temps','manière']).slice(0,s=='a'?rnd(0,1):rnd(1,2));
  const ccs=kinds.map(k=>{let L=CC[k];if(k=='temps')L=L.filter(c=>c.t.includes(TC));return{f:'CC de '+k,toks:parseT(pick(L).s)}});
  if(ccs.length&&Math.random()<.35){gr.unshift(ccs.shift(),{punct:','})}gr.push(...ccs)}
 gr.push({punct:'.'});return gr}
function renderPhrase(box,gr){box.innerHTML='';let first=true;gr.forEach(gp=>{if(gp.punct){box.insertAdjacentHTML('beforeend',`<span class="pp">${gp.punct}</span>`);return}
 const g=document.createElement('span');g.className='grp';g.style.setProperty('--c',FC[gp.f]);const ws=document.createElement('span');ws.className='ws';
 gp.toks.forEach(t=>{let w=t.w;if(first){w=w[0].toUpperCase()+w.slice(1);first=false}const e=document.createElement('span');e.className='wd'+(w.endsWith("'")?' apo':'');
  e.innerHTML=`<span>${esc(w)}</span><span class="nat">${esc(t.n)}${t.s?`<small>${esc(t.s)}</small>`:''}</span>`;e.onclick=ev=>{ev.stopPropagation();e.classList.toggle('show')};ws.appendChild(e)});
 g.appendChild(ws);const bar=document.createElement('span');bar.className='bar';bar.innerHTML=`<span>${gp.f}</span>`;bar.onclick=()=>g.classList.toggle('show');g.appendChild(bar);box.appendChild(g)})}

T('phrase',{t:'Phrases',i:'<span class=ic-text-search></span>',c:'fr',w:1060,h:560,init(b){
 b.innerHTML=`<div class="row"><button class="pri go"><span class=ic-refresh-cw></span> Nouvelle phrase</button><button data-t="natAll">Natures</button><button data-t="grpAll">Groupes</button><button data-t="fnAll">Fonctions</button><button class="cl">Tout masquer</button><button class="ob"><span class=ic-settings></span></button></div>
 <div class="opts">${chk('adj','adjectifs',1)}${chk('pron','pronoms sujets',1)}${chk('np','noms propres',1)}${chk('cod','COD',1)}${chk('coi','COI',1)}${chk('attr','attribut du sujet',1)}${chk('cc','compléments circonstanciels',1)}<br>Temps : ${['pr','im','fu','pc','ps'].map(t=>chk('t_'+t,TN[t],t!='ps')).join(' ')}</div>
 <div class="ph2-bar">Je cherche : <button type="button" class="ph2-m" data-m="n">la nature des mots</button><button type="button" class="ph2-m" data-m="f">la fonction des groupes</button><span class="ph2-sc"></span></div>
 <div class="phrase"></div><div style="font-size:.6em;color:#888">Touche un mot, puis touche la bonne réponse. Les boutons Natures / Groupes / Fonctions affichent tout.</div>`;
 b.style.position='relative';const ph=$('.phrase',b);let md=store.get('phm','n'),O={},pop=null,tg=null;
 const NATL=[['nom commun','nom commun'],['nom propre','nom propre'],['déterminant','déterminant'],['adjectif','adjectif'],['verbe','verbe'],['pronom personnel','pronom'],['préposition','préposition'],['adverbe','adverbe'],['conjonction de coordination','conjonction']];
 const shut=()=>{pop?.remove();pop=null;tg?.classList.remove('ph2-sel');tg=null};
 const score=()=>{const L=md=='n'?$$('.wd',ph):$$('.grp',ph),k=L.filter(x=>x.classList.contains('ph2-ok')).length;$('.ph2-sc',b).innerHTML=k==L.length&&k?`<span class=ic-circle-check></span> Tout est trouvé !`:`${k} / ${L.length} trouvé${k>1?'s':''}`;$$('.ph2-m',b).forEach(x=>x.classList.toggle('on',x.dataset.m==md))};
 const ask=w=>{shut();const t=md=='n'?w:w.closest('.grp');if(t.classList.contains('ph2-ok')){t.classList.toggle('show');return}tg=t;t.classList.add('ph2-sel');
  const opts=md=='n'?NATL.filter(([v])=>v!='pronom personnel'||O.pron).filter(([v])=>v!='nom propre'||O.np):[['sujet'],['verbe'],...(O.cod?[['COD']]:[]),...(O.coi?[['COI']]:[]),...(O.attr?[['attribut du sujet']]:[]),...(O.cc?[['CC de lieu'],['CC de temps'],['CC de manière']]:[])].map(([v])=>[v,v]);
  pop=document.createElement('div');pop.className='ph2-pop';pop.innerHTML=`<div class="ph2-t">${md=='n'?'Quelle est la nature de « '+esc($('span',w).textContent)+' » ?':'Quelle est la fonction de ce groupe ?'}</div>${opts.map(([v,l])=>`<button type="button" data-v="${esc(v)}" style="${md=='f'?'--c:'+FC[v]:''}">${esc(l)}</button>`).join('')}<button type="button" class="ph2-x" title="Fermer"><span class=ic-x></span></button>`;
  b.appendChild(pop);const r=t.getBoundingClientRect(),R=b.getBoundingClientRect(),pw=pop.offsetWidth,phh=pop.offsetHeight;let x=r.left+r.width/2-R.left-pw/2+b.scrollLeft,y=r.bottom-R.top+8+b.scrollTop;
  x=Math.max(4,Math.min(x,b.clientWidth-pw-4));if(y+phh>b.scrollTop+b.clientHeight)y=Math.max(4,r.top-R.top-phh-8+b.scrollTop);pop.style.left=x+'px';pop.style.top=y+'px';
  pop.onclick=e=>{e.stopPropagation();if(e.target.closest('.ph2-x'))return shut();const bt=e.target.closest('[data-v]');if(!bt||bt.classList.contains('ko'))return;const v=bt.dataset.v,ok=md=='n'?v==w._n:v==t._f;
   if(ok){t.classList.add('ph2-ok','show');shut();score()}else{bt.classList.add('ko');t.classList.remove('ph2-shk');void t.offsetWidth;t.classList.add('ph2-shk')}}};
 const arm=gr=>{const gs=$$('.grp',ph),G=gr.filter(g=>!g.punct);gs.forEach((g,gi)=>{g._f=G[gi].f;$$('.wd',g).forEach((w,k)=>{w._n=G[gi].toks[k].n;w.onclick=ev=>{ev.stopPropagation();ask(w)}});$('.bar',g).onclick=ev=>{ev.stopPropagation();if(md=='f')ask($('.wd',g))}});score()};
 const go=()=>{shut();const o={};['adj','pron','np','cod','coi','attr','cc'].forEach(k=>o[k]=$(`[data-k=${k}]`,b).checked);O=o;o.tenses=['pr','im','fu','pc','ps'].filter(t=>$(`[data-k=t_${t}]`,b).checked);ph.className='phrase';const gr=genPhrase(o);renderPhrase(ph,gr);arm(gr)};
 $$('.ph2-m',b).forEach(x=>x.onclick=()=>{md=x.dataset.m;store.set('phm',md);shut();score()});
 b.addEventListener('click',e=>{if(pop&&!e.target.closest('.ph2-pop'))shut();const t=e.target.dataset.t;if(t)ph.classList.toggle(t)});$('.cl',b).onclick=()=>{shut();ph.className='phrase';$$('.show,.ph2-ok',ph).forEach(x=>x.classList.remove('show','ph2-ok'));score()};
 $('.ob',b).onclick=()=>$('.opts',b).classList.toggle('open');$('.go',b).onclick=go;go()}});

T('conj',{t:'Conjugaison',i:'<span class=ic-pen-line></span>',c:'fr',w:760,h:520,init(b){
 b.innerHTML=`<div class="row"><button class="pri go"><span class=ic-refresh-cw></span> Nouveau</button><button class="all">Afficher tout</button><label>Nombre <input type="number" class="n" value="5" min="1" max="10"></label><input class="vb" placeholder="verbe imposé (option)" style="width:9em"><button class="ob"><span class=ic-settings></span></button></div>
 <div class="opts">${Object.keys(TN).map(t=>chk('t_'+t,TN[t],['pr','im','fu','pc'].includes(t))).join(' ')}<br>${chk('g1','1er groupe',1)}${chk('g2','2e groupe',1)}${chk('g3','3e groupe (fréquents)',1)}</div><div class="list out"></div>`;
 const go=()=>{const ts=Object.keys(TN).filter(t=>$(`[data-k=t_${t}]`,b).checked);if(!ts.length)return;let vs=[...($('[data-k=g1]',b).checked?G1:[]),...($('[data-k=g2]',b).checked?G2:[]),...($('[data-k=g3]',b).checked?G3:[])];
  const im=$('.vb',b).value.trim().toLowerCase();if(im)vs=[im];if(!vs.length)return;
  $('.out',b).innerHTML=Array.from({length:+$('.n',b).value},()=>{const v=pick(vs),t=pick(ts),p=t=='ps'?pick([2,5]):rnd(0,5),pr=pick(PRON[p]),g=/elle/.test(pr)?'f':(p==2||p==5)?'m':null;let r;try{r=withPron(pr,conj(v,t,p,g))}catch(e){r='?'}
   return`<div class="card" style="margin:.25em 0"><b>${pr}</b> · ${esc(v)} · <i>${TN[t]}</i> → <span class="hid ans">${esc(r)}</span></div>`}).join('');
  $$('.card',b).forEach(c=>c.onclick=()=>$('.hid',c).classList.toggle('show'))};
 $('.all',b).onclick=()=>$$('.hid',b).forEach(h=>h.classList.add('show'));$('.ob',b).onclick=()=>$('.opts',b).classList.toggle('open');$('.go',b).onclick=go;go()}});

const DICO=`abeille/f abri/m accident/m acheter/v adresse/f agile/a aiguille/f aimable/a album/m aliment/m allumette/f ambulance/f ancre/f animal/m antenne/f appareil/m araignée/f arbre/m arrosoir/m atelier/m aventure/f avion/m bagage/m baignoire/f balance/f baleine/f ballon/m bambou/m banane/f banc/m barque/f bateau/m bavarder/v bibliothèque/f bijou/m biscuit/m blanchir/v bocal/m boisson/f boîte/f bonheur/m bougie/f boussole/f brosse/f brouillard/m bruit/m cabane/f cacao/m cadeau/m cahier/m caillou/m calcul/m calme/a camion/m campagne/f canard/m canapé/m capitaine/m caravane/f carotte/f cartable/m casserole/f castor/m cerise/f chaise/f chameau/m champion/m chanson/f chapeau/m charbon/m château/m chaussure/f chemin/m cheval/m chocolat/m ciel/m cinéma/m citron/m clavier/m colline/f colère/f comète/f concert/m copain/m coquillage/m courage/m crayon/m crocodile/m cuisine/f dauphin/m découvrir/v désert/m dessin/m diamant/m dictionnaire/m dinosaure/m docteur/m domino/m doux/a dragon/m école/f écureuil/m éléphant/m énorme/a enveloppe/f épée/f équipe/f escalier/m étoile/f explorer/v facile/a falaise/f famille/f farine/f fenêtre/f fermier/m festival/m feuille/f flamme/f fleuve/m forêt/f fourmi/f fragile/a fromage/m fusée/f galaxie/f garage/m gâteau/m géant/m girafe/f glace/f gomme/f gorille/m goûter/m grenier/m grenouille/f guitare/f habiter/v hamster/m haricot/m hélicoptère/m herbe/f hibou/m histoire/f hiver/m horloge/f hôpital/m igloo/m île/f image/f immense/a insecte/m inventer/v jardin/m jaune/a jeudi/m jongler/v journal/m jungle/f jupe/f kangourou/m kiwi/m koala/m laboratoire/m lac/m lampe/f lapin/m lavabo/m légume/m lettre/f lézard/m licorne/f lion/m livre/m loup/m lumière/f lune/f machine/f magicien/m magasin/m maison/f malle/f manteau/m marché/m marmotte/f marteau/m matin/m médecin/m mer/f merveilleux/a météo/f minuit/m miroir/m montagne/f moto/f mouton/m musique/f nager/v navire/m neige/f nuage/m nuit/f océan/m oiseau/m ombre/f orange/f ordinateur/m oreille/f ours/m pain/m palais/m panier/m papillon/m parapluie/m parc/m pirate/m planète/f plume/f poisson/m pomme/f pont/m porte/f poussin/m prairie/f prince/m promenade/f puzzle/m question/f quartier/m queue/f racine/f radio/f raisin/m rapide/a recette/f renard/m requin/m rivière/f robot/m rocher/m route/f ruche/f sable/m sac/m salade/f sapin/m sauter/v savon/m serpent/m silence/m soleil/m sorcière/f soupe/f souris/f stylo/m table/f tambour/m tapis/m tempête/f terrain/m tigre/m tomate/f tortue/f train/m trampoline/m trésor/m triangle/m trompette/f tulipe/f univers/m usine/f utile/a vache/f vague/f valise/f vélo/m vent/m village/m violon/m volcan/m voyage/m wagon/m yaourt/m zèbre/m zoo/m`.split(' ').map(x=>x.split('/'));
const NATD={m:'nom masculin (n. m.)',f:'nom féminin (n. f.)',v:'verbe (v.)',a:'adjectif (adj.)'};
const cmp=(a,b)=>a.localeCompare(b,'fr',{sensitivity:'base'});
const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();

T('dico',{t:'Dictionnaire',i:'<span class=ic-book-a></span>',c:'fr',w:820,h:500,init(b,w){
 b.innerHTML=`<div class="row"><select class="md"><option value="m">Mots à chercher</option><option value="o">Ordre alphabétique</option><option value="r">Mots-repères</option></select><label>Nombre <input type="number" class="n" value="5" min="1" max="8"></label><select class="lv"><option value="1">1re lettre différente</option><option value="2">même 1re lettre</option><option value="3">mêmes 2 premières lettres</option></select><label class="chl"><input type="checkbox" class="ch"> Chrono</label><button class="pri go"><span class=ic-refresh-cw></span> Générer</button><span class="cd" style="font-weight:700;font-variant-numeric:tabular-nums;min-width:3.2em"></span><button class="rv"><span class=ic-check></span> Correction</button><button class="edb"><span class=ic-pencil></span> Mes mots</button></div>
 <div class="opts ed"><div style="font-size:.7em">Ta liste (un mot par ligne, optionnel : mot/m, mot/f, mot/v, mot/a). Si elle n'est pas vide, elle remplace la banque de mots.</div><textarea rows="5" class="ta"></textarea><button class="sv">Enregistrer</button></div><div class="out" style="margin-top:.4em"></div>`;
 const ta=$('.ta',b);ta.value=store.get('mesmots','');$('.edb',b).onclick=()=>$('.ed',b).classList.toggle('open');$('.sv',b).onclick=()=>{store.set('mesmots',ta.value);$('.ed',b).classList.remove('open');blank()||go()};
 const bank=()=>{const m=ta.value.split('\n').map(s=>s.trim()).filter(Boolean).map(x=>x.split('/'));return m.length>=3?m:DICO};
 let mode,sol=[],civ=null;const cd=$('.cd',b),stopCd=()=>{clearInterval(civ);civ=null;cd.textContent=''};w._clean=stopCd;
 const startCd=s=>{stopCd();const end=Date.now()+s*1000,up=()=>{const l=Math.max(0,Math.ceil((end-Date.now())/1000));cd.textContent='⏱ '+Math.floor(l/60)+':'+String(l%60).padStart(2,'0');if(l<=0){clearInterval(civ);civ=null;timeUp()}};civ=setInterval(up,250);up()};
 const ui=()=>{mode=$('.md',b).value;$('.lv',b).style.display=mode=='o'?'':'none';$('.chl',b).style.display=mode=='m'?'':'none'};
 const blank=()=>{ui();stopCd();if(mode=='m'){$('.out',b).innerHTML='<div style="font-size:.7em;color:#888">Appuyez sur « Générer » pour afficher les mots.</div>';return true}};
 const go=()=>{ui();stopCd();const B=bank(),n=+$('.n',b).value,out=$('.out',b);
  if(mode=='m'){const L=shuffle(B).slice(0,n);out.innerHTML=L.map(([w,k])=>`<div class="card" style="margin:.3em 0;font-size:1.5em">${esc(w)} <span class="hid" style="font-size:.5em;color:#666">${k?NATD[k]||'':''}</span></div>`).join('');$$('.card',out).forEach(c=>c.onclick=()=>$('.hid',c).classList.toggle('show'));if($('.ch',b).checked)startCd(L.length*60)}
  if(mode=='o'){const lv=+$('.lv',b).value;let L;const by=len=>{const g={};B.forEach(x=>{const k=norm(x[0]).slice(0,len);(g[k]=g[k]||[]).push(x)});return Object.values(g).filter(a=>a.length>=n)};
   if(lv==1){const seen=new Set();L=shuffle(B).filter(x=>{const k=norm(x[0])[0];if(seen.has(k))return false;seen.add(k);return true}).slice(0,n)}
   else{let gs=by(lv);if(!gs.length)gs=by(1);L=gs.length?shuffle(pick(gs)).slice(0,n):shuffle(B).slice(0,n)}
   sol=[...L].map(x=>x[0]).sort(cmp);let seq=[];out.innerHTML=`<div style="font-size:.65em;color:#666">Touchez les mots dans l'ordre alphabétique.</div><div class="center">${L.map(x=>`<span class="chip">${esc(x[0])}</span>`).join('')}</div>`;
   $$('.chip',out).forEach(c=>c.onclick=()=>{const w=c.firstChild.textContent;if(seq.includes(w))seq=seq.filter(x=>x!=w);else seq.push(w);$$('.chip',out).forEach(h=>{const w2=h.firstChild.textContent,i=seq.indexOf(w2);h.querySelector('.num')?.remove();h.className='chip';if(i>=0)h.insertAdjacentHTML('beforeend',`<span class="num">${i+1}</span>`)})})}
  if(mode=='r'){const S=[...B].sort((x,y)=>cmp(x[0],y[0]));const i=rnd(0,Math.max(0,S.length-14)),j=i+rnd(6,12),inside=S.slice(i+1,j),outside=S.filter((x,k)=>k<i||k>j);
   const L=shuffle([...shuffle(inside).slice(0,2),...shuffle(outside).slice(0,2)]);sol=inside.map(x=>x[0]);
   out.innerHTML=`<div style="display:flex;justify-content:space-between;border-bottom:3px solid #333;font-size:1.3em;font-weight:700;padding:.2em .4em;background:#f4f6f9"><span>${esc(S[i][0])}</span><span style="font-size:.6em;color:#888">mots-repères de la page</span><span>${esc(S[j][0])}</span></div><div style="font-size:.65em;color:#666;margin:.3em 0">Ces mots sont-ils sur cette page ?</div><div class="center">${L.map(x=>`<span class="chip">${esc(x[0])}</span>`).join('')}</div>`}};
 $('.rv',b).onclick=()=>{const out=$('.out',b);if(mode=='m')$$('.hid',out).forEach(h=>h.classList.add('show'));
  if(mode=='o')$$('.chip',out).forEach(h=>{const w=h.firstChild.textContent,i=sol.indexOf(w),n=h.querySelector('.num');h.classList.add(n&&+n.textContent==i+1?'ok':n?'ko':'x');if(!n||+n.textContent!=i+1){n&&n.remove();h.insertAdjacentHTML('beforeend',`<span class="num" style="background:#2e7d32">${i+1}</span>`)}});
  if(mode=='r')$$('.chip',out).forEach(h=>h.classList.add(sol.includes(h.textContent)?'ok':'ko'))};
 $('.md',b).onchange=()=>blank()||go();$('.lv',b).onchange=go;$('.ch',b).onchange=e=>{if(!e.target.checked)stopCd()};$('.go',b).onclick=go;blank()||go()}});

/* 23-12 lot 2 : français sur ardoise. Un seul moteur (ARD) pour quatre outils ; banque : donnees/ardoise-data.js.
   Item = {id, h (html, trous .ar-g), g:[{r réponse, a affiché, i aide}], c:[choix], q consigne}. Les phrases déjà vues sont gardées d'un jour à l'autre. */
const ARD=(()=>{const D=()=>window.ARD_D||{hom:{},tps:[],nat:[],pon:[]};
 const TPS={...TN,ip:'impératif présent'};
 const NATU={n:['nom commun','il nomme un être, une chose ou une idée'],p:['nom propre','il commence toujours par une majuscule'],d:['déterminant','il est devant le nom'],a:['adjectif','il précise le nom et s\'accorde avec lui'],v:['verbe','on peut le conjuguer'],o:['pronom','il remplace un nom ou désigne une personne'],b:['adverbe','mot invariable : il précise un verbe, un adjectif ou une phrase'],r:['préposition','mot invariable : il introduit un complément'],c:['conjonction de coordination','mais, ou, et, donc, or, ni, car']};
 const PON={fin:['point  .   ?   !',['.','?','!']],vir:['virgule  ,',[',']],dp:['deux-points  :',[':']],sus:['points de suspension  …',['…']],gui:['guillemets  «  »',['«','»']]};
 const PNM={'.':'point','?':'point d\'interrogation','!':'point d\'exclamation',',':'virgule',':':'deux-points','…':'points de suspension','«':'guillemet ouvrant','»':'guillemet fermant'};
 /* découpe une phrase : chaque [trou] reste collé à ce qui l'entoure */
 const coupe=(p,f)=>{const g=[];const h=p.replace(/\[([^\]]+)\]/g,m=>m.replace(/ /g,'\u0001')).split(' ').map(x=>{let r='',l=0,n=0;x.replace(/\[([^\]]+)\]/g,(m,c,i)=>{r+=esc(x.slice(l,i))+f(c.replace(/\u0001/g,' '),g);l=i+m.length;n=1});r+=esc(x.slice(l));return n?`<span class="ar-n">${r}</span>`:r}).join(' ');return{h,g}};
 const trou=(g,r,a,i)=>{g.push({r,a,i});return`<button type="button" class="ar-g" data-g="${g.length-1}"></button>`};
 const O={
  hom:{def:['a','et','son'],ti:'Homophones à travailler',ck:()=>Object.entries(D().hom).map(([k,v])=>[k,v.l]),
   items:ks=>ks.flatMap(k=>{const H=D().hom[k];if(!H)return[];return H.p.map(p=>({id:p,mk(){const x=coupe(p,(c,g)=>trou(g,c.toLowerCase(),c,H.c[c.toLowerCase()]));return{...x,q:'Écris le bon mot.',c:Object.keys(H.c).map(r=>[r,(H.suf?'-':'')+r])}}}))}),
  },
  tps:{def:['pr','im','fu'],ti:'Temps à travailler',ck:()=>Object.entries(TPS),md:[['e','Écrire le verbe'],['t','Trouver le temps']],
   items:(ks,md)=>D().tps.map(p=>[p,/\|(\w+)\]/.exec(p)[1]]).filter(x=>ks.includes(x[1])).map(([p,t])=>({id:p,mk(){
    if(md=='t'){const g=[];const h=esc(p).replace(/\[([^|]+)\|([^|]+)\|\w+\]/,(m,f,i)=>{g.push({r:t,a:TPS[t],i:'verbe '+i});return`<u class="ar-u">${f}</u>`});return{h,g,sep:1,q:'À quel temps est le verbe souligné ?',c:(ks.length>1?ks:Object.keys(TPS)).map(k=>[k,TPS[k]])}}
    let inf;const x=coupe(p,(c,g)=>{const[f,i]=c.split('|');inf=i;return trou(g,f,f,'')});return{...x,q:`Conjugue : <b>${esc(inf)}</b> · ${TPS[t]}`,c:null}}}))},
  nat:{def:['n','d','a','v'],ti:'Natures à travailler',ck:()=>Object.entries(NATU).map(([k,v])=>[k,v[0]]),
   items:ks=>D().nat.flatMap(p=>ks.filter(k=>p.includes('_'+k)).map(k=>({id:k+p,mk(){const L=[...p.matchAll(/([^\s~_]+)_([a-z])/g)].filter(m=>m[2]==k),i=pick(L).index;
    const h=p.replace(/([^\s~_]+)_([a-z])/g,(m,w,c,j)=>j==i?`<u class="ar-u">${esc(w)}</u>`:esc(w)).replace(/~/g,'');
    return{h,g:[{r:k,a:NATU[k][0],i:NATU[k][1]}],sep:1,q:'Quelle est la nature du mot souligné ?',c:(ks.length>1?Object.keys(NATU).filter(x=>ks.includes(x)):Object.keys(NATU)).map(x=>[x,NATU[x][0]])}}})))},
  pon:{def:['fin','vir'],ti:'Signes à travailler',ck:()=>Object.entries(PON).map(([k,v])=>[k,v[0]]),
   items:ks=>{const S=ks.flatMap(k=>PON[k]?PON[k][1]:[]),A=Object.values(PON).flatMap(v=>v[1]),C=S.length>2?S:A;return D().pon.filter(p=>[...p.matchAll(/\[(.)\]/g)].every(m=>S.includes(m[1]))).map(p=>({id:p,mk(){const x=coupe(p,(c,g)=>trou(g,c,c=='«'?'«\u00a0':/[?!:»]/.test(c)?'\u00a0'+c:c,PNM[c]));return{...x,pt:1,q:x.g.length>1?'Écris les signes qui manquent.':'Écris le signe qui manque.',c:C.map(r=>[r,r])}}}))}}
 };
 return(k,b)=>{const T=O[k],K='ard_'+k,S=Object.assign({ch:0,md:'e'},store.get(K,{}));const CK=T.ck(),ok=S.ks&&S.ks.some(x=>CK.some(c=>c[0]==x));let ks=ok?S.ks.filter(x=>CK.some(c=>c[0]==x)):T.def.slice();
  let H=[],pos=-1,it=null;const keep=()=>store.set(K,{...S,ks});
  b.classList.add('ar');
  b.innerHTML=`<div class="row"><button class="ob"><span class=ic-list-checks></span> Choisir</button>${T.md?T.md.map(([v,l])=>`<button type="button" class="ar-md" data-v="${v}">${l}</button>`).join(''):''}<button class="ar-cx"><span class=ic-pointer></span> Propositions</button></div>
  <div class="ar-cfg"><div class="ar-ti">${T.ti}</div><div class="ar-ck">${CK.map(([v,l])=>`<button type="button" data-c="${v}" aria-pressed="false"><span class=ic-check></span>${esc(l)}</button>`).join('')}</div><div class="ar-ft"><button class="ar-al">Tout cocher</button><button class="pri ar-ok"><span class=ic-play></span> Commencer</button></div></div>
  <div class="ar-j"><div class="ar-q"></div><div class="ar-p"></div><div class="ar-r"></div><div class="ar-c"></div><div class="ar-ft"><button class="ar-pv"><span class=ic-chevron-left></span> Précédente</button><button class="ar-vo"></button><button class="pri ar-nx">Suivante <span class=ic-chevron-right></span></button></div></div>`;
  const cfgU=()=>{$$('.ar-ck button',b).forEach(x=>{const o=ks.includes(x.dataset.c);x.classList.toggle('on',o);x.setAttribute('aria-pressed',o)});$('.ar-al',b).textContent=ks.length==CK.length?'Tout décocher':'Tout cocher';$('.ar-ok',b).disabled=!ks.length};
  const cfg=o=>{b.classList.toggle('cfg',o);$('.ob',b).classList.toggle('on',o);if(o)cfgU()};
  /* tirage : jamais deux fois la même phrase tant que toutes les phrases cochées ne sont pas passées */
  const tire=()=>{const A=T.items(ks,S.md);if(!A.length)return null;let vu=store.get(K+'_v',[]),L=A.filter(x=>!vu.includes(x.id));if(!L.length){const s=new Set(A.map(x=>x.id));vu=vu.filter(x=>!s.has(x));L=A.filter(x=>A.length<2||!H.length||x.id!=H[H.length-1].id)}
   const x=pick(L);vu.push(x.id);store.set(K+'_v',vu);const m=x.mk();m.id=x.id;m.f=m.g.map(()=>0);return m};
  const fini=()=>it.f.every(Boolean),cour=()=>it.f.indexOf(0);
  const vue=()=>{$$('.ar-md',b).forEach(x=>x.classList.toggle('on',x.dataset.v==S.md));const P=$('.ar-p',b),R=$('.ar-r',b),C=$('.ar-c',b);
   if(!it){$('.ar-q',b).textContent='Aucune phrase pour ce choix : coche un autre élément.';P.innerHTML=R.innerHTML=C.innerHTML='';return}
   const F=fini(),n=cour();$('.ar-q',b).innerHTML=it.q;if(P._it!=it){P.innerHTML=it.h;P._it=it}P.classList.toggle('pt',!!it.pt);
   $$('.ar-g',P).forEach((e,i)=>{const o=it.f[i];e.textContent=o?it.g[i].a:'\u00a0';e.classList.toggle('ok',!!o);e.classList.toggle('cur',!o&&i==n&&it.g.length>1);e.setAttribute('aria-label',o?it.g[i].a:'trou')});
   const vus={};R.innerHTML=it.g.filter((g,i)=>it.f[i]&&(it.sep||g.i)&&!vus[g.r]&&(vus[g.r]=1)).map(g=>it.sep?`<div><b>${esc(g.a)}</b> <small>${esc(g.i)}</small></div>`:`<div><b>${esc(((it.c||[]).find(c=>c[0]==g.r)||[0,g.a])[1])}</b> <small>${esc(g.i)}</small></div>`).join('');
   const sc=S.ch&&it.c;$('.ar-cx',b).classList.toggle('on',!!S.ch);$('.ar-cx',b).style.display=it.c?'':'none';C.style.display=sc?'':'none';
   if(C._it!=it||C._n!=n){C._it=it;C._n=n;C.innerHTML=(it.c||[]).map(([v,l])=>`<button type="button" data-r="${esc(v)}">${esc(l)}</button>`).join('')}
   $$('button',C).forEach(x=>{x.disabled=F;x.classList.toggle('ok',F&&it.g.some(g=>g.r==x.dataset.r))});
   $('.ar-vo',b).innerHTML=F?'<span class=ic-eye-off></span> Cacher':'<span class=ic-eye></span> Réponse';$('.ar-pv',b).disabled=pos<1};
  const va=d=>{if(d<0){if(pos<1)return;pos--}else{if(pos==H.length-1){const m=tire();if(!m){it=null;return vue()}H.push(m);if(H.length>60)H.shift();pos=H.length-1}else pos++}it=H[pos];vue()};
  const neuf=()=>{H=[];pos=-1;it=null;va(1)};
  b.addEventListener('click',e=>{const t=e.target.closest('button');if(!t||!b.contains(t)||t.disabled)return;const c=t.classList;
   if(c.contains('ob')){if(!b.classList.contains('cfg'))cfg(true);else if(ks.length){keep();cfg(false);neuf()}}
   else if(t.dataset.c){ks=ks.includes(t.dataset.c)?ks.filter(x=>x!=t.dataset.c):CK.map(x=>x[0]).filter(x=>x==t.dataset.c||ks.includes(x));cfgU()}
   else if(c.contains('ar-al')){ks=ks.length==CK.length?[]:CK.map(x=>x[0]);cfgU()}
   else if(c.contains('ar-ok')){keep();cfg(false);neuf()}
   else if(c.contains('ar-md')){if(S.md!=t.dataset.v){S.md=t.dataset.v;keep()}if(b.classList.contains('cfg')){if(ks.length)cfg(false);else return vue()}neuf()}
   else if(c.contains('ar-cx')){S.ch=S.ch?0:1;keep();vue()}
   else if(c.contains('ar-pv'))va(-1);else if(c.contains('ar-nx'))va(1);
   else if(it&&c.contains('ar-vo')){const z=fini()?0:1;it.f=it.f.map(()=>z);vue()}
   else if(it&&c.contains('ar-g')){const i=+t.dataset.g;it.f[i]=it.f[i]?0:1;vue()}
   else if(it&&t.dataset.r!=null){const n=cour();if(n<0)return;if(it.g[n].r==t.dataset.r){it.f[n]=1;vue()}else{c.add('ko');c.remove('ar-sh');void t.offsetWidth;c.add('ar-sh')}}});
  if(ok)neuf();else cfg(true);vueM()
  function vueM(){$$('.ar-md',b).forEach(x=>x.classList.toggle('on',x.dataset.v==S.md));$('.ar-cx',b).classList.toggle('on',!!S.ch)}}})();
T('homo',{t:'Homophones',i:'<span class=ic-ear></span>',c:'fr',w:1060,h:600,init(b){ARD('hom',b)}});
T('temps',{t:'Temps du verbe',i:'<span class=ic-clock></span>',c:'fr',w:1060,h:600,init(b){ARD('tps',b)}});
T('natures',{t:'Natures',i:'<span class=ic-shapes></span>',c:'fr',w:1060,h:600,init(b){ARD('nat',b)}});
T('ponct',{t:'Ponctuation',i:'<span class=ic-text-cursor-input></span>',c:'fr',w:1060,h:600,init(b){ARD('pon',b)}});

/* ================= MATHS ================= */
function rN(nd,dec){let i=rnd(nd>1?10**(nd-1):1,10**nd-1);if(!dec)return i;let d=rnd(1,10**dec-1);if(d%10==0)d+=1;return R6(i+d/10**dec)}
function poseRows(rows,alignDec){ // rows:[{s:'opérateur',n:number,line:bool,hid:bool,shift:int}]
 const parts=rows.map(r=>{const s=String(R6(r.n));const[i,d='']=s.split('.');return{...r,i,d}});const md=alignDec?Math.max(...parts.map(p=>p.d.length)):0;
 const cells=parts.map(p=>{let c=[...p.i].map((x,k)=>({x,cm:k==p.i.length-1&&p.d.length>0})).concat([...p.d].map(x=>({x})));if(alignDec)c=c.concat(Array(md-p.d.length).fill({x:''}));if(p.shift)c=c.concat(Array(p.shift).fill({x:''}));return c});
 const W=Math.max(...cells.map(c=>c.length))+1;
 return`<div class="pose">${parts.map((p,k)=>{const c=cells[k],pad=W-1-c.length;return`<div class="r${p.line?' line':''}${p.hid?' hid':''}"><span class="c" style="color:#c62828;font-weight:700">${p.s||''}</span>${'<span class="c"></span>'.repeat(pad)}${c.map(x=>`<span class="c${x.cm?' cm':''}">${x.x}</span>`).join('')}</div>`}).join('')}</div>`}
T('ops',{t:'Opérations',i:'<span class=ic-square-plus></span>',c:'ma',w:960,h:700,init(b){
 b.innerHTML=`<div class="row"><select class="op"><option value="+">Addition</option><option value="-">Soustraction</option><option value="x">Multiplication</option><option value="d">Division</option><option value="?">Mélange</option></select>
 <label>1er nombre <input type="number" class="a" value="4" min="1" max="8"> ch.</label><label>2e <input type="number" class="bb" value="3" min="1" max="6"> ch.</label><label>Décimales <select class="dc"><option>0</option><option>1</option><option>2</option><option value="m">mixte</option></select></label>
 <label>Nombre <input type="number" class="n" value="3" min="1" max="6"></label><select class="aff"><option value="p">posée</option><option value="l">en ligne</option></select><select class="dv"><option value="r">÷ avec reste</option><option value="e">÷ exacte</option></select><button class="pri go"><span class=ic-refresh-cw></span> Générer</button><button class="rv"><span class=ic-check></span> Résultats</button></div>
 <div class="opgrid out" style="margin-top:.5em"></div><div class="vrw"></div><div style="font-size:.6em;color:#888">Division : diviseur à 1 ou 2 chiffres (2e nombre), dividende entier. Touche une opération pour répondre ; double-clic : voir son résultat.</div>`;
 let cs=null;const vr=vrf({extra:['reste'],check:v=>{if(!cs)return'Touche d\'abord une opération.';if(!String(v).trim())return;const A=cs._a,t=String(v).replace(/reste|r/gi,' r ');
  if(A.r!=null){const m=t.match(/^\s*([\d\s,.]+?)\s*(?:r\s*([\d\s]+))?\s*$/);if(!m)return'Écris le quotient puis « reste » et le reste.';const q=numV(m[1]),r=m[2]?numV(m[2]):0;if(A.r&&!m[2])return{ok:false,msg:'N\'oublie pas le reste.'};return eqV(q,A.q)&&eqV(r,A.r)}
  const x=numV(v);return isNaN(x)?'Nombre non reconnu.':eqV(x,A.q)},after:ok=>{cs.classList.toggle('vok',ok);cs.classList.toggle('vko',!ok);if(ok){cs.classList.add('rev');const nx=$$('.out .card',b).find(c=>!c.classList.contains('vok'));if(nx)setTimeout(()=>{if(cs.classList.contains('vok'))sel(nx)},1200)}}});
 $('.vrw',b).appendChild(vr);
 const sel=c=>{cs=c;$$('.out .card',b).forEach(x=>x.classList.toggle('vsel',x==c));vr.reset();vr.lab('Opération '+(c._k+1)+' :')};
 const go=()=>{const n=+$('.n',b).value,na=+$('.a',b).value,nb=+$('.bb',b).value,dc=$('.dc',b).value,aff=$('.aff',b).value,out=$('.out',b);out.innerHTML='';
  for(let k=0;k<n;k++){let op=$('.op',b).value;if(op=='?')op=pick(['+','-','x','d']);const D=()=>dc=='m'?rnd(0,2):+dc;let a=rN(na,D()),c=rN(op=='x'?Math.min(nb,3):nb,op=='x'&&dc=='m'?rnd(0,1):D()),h='';
   if(op=='-'&&c>a)[a,c]=[c,a];if(op=='-'&&a==c)a=R6(a+1);
   if(op=='d'){const dv=rnd(nb>1?11:2,nb>1?99:9);let q,r;if($('.dv',b).value=='e'){q=rnd(10**(na-2)||2,Math.max(3,Math.floor((10**na-1)/dv)));r=0}else{const A=rN(na,0);q=Math.floor(A/dv);r=A%dv}const A=q*dv+r;var ANS={q,r};
    h=aff=='l'?`<div class="inl">${fmt(A)} : ${dv} = <span class="hid ans">${fmt(q)}${r?` reste ${r}`:''}</span></div>`:`<div class="div"><div>${fmt(A).replace(/ /g,'')}</div><div class="ds">${dv}</div><div class="hid ans" style="font-size:.7em">reste ${r}</div><div class="hid ans">${q}</div></div>`}
   else{const S={'+':'+','-':'−','x':'×'}[op],res=R6(op=='+'?a+c:op=='-'?a-c:a*c);var ANS={q:res,r:null};
    if(aff=='l')h=`<div class="inl">${fmt(a)} ${S} ${fmt(c)} = <span class="hid ans">${fmt(res)}</span></div>`;
    else{const rows=[{n:a},{s:S,n:c,line:true}];if(op=='x'){const ci=String(c).replace('.',''),ai=+String(a).replace('.','');if(ci.length>1){[...ci].reverse().forEach((d,i)=>rows.push({n:ai*+d,shift:i,hid:true,line:i==ci.length-1}));}rows.push({n:res,hid:true})}else rows.push({n:res,hid:true});h=poseRows(rows,op!='x')}}
   const box=document.createElement('div');box.className='card';box.innerHTML=h;box._a=ANS;box._k=k;box.onclick=()=>sel(box);box.ondblclick=()=>box.classList.toggle('rev');out.appendChild(box)}const f=$('.out .card',b);f?sel(f):(cs=null)};
 $('.rv',b).onclick=()=>$$('.out .card',b).forEach(c=>c.classList.add('rev'));$('.go',b).onclick=go;go()}});

const CM={tab:['Tables ×',()=>{const a=rnd(2,10),c=rnd(2,10);return[`${a} × ${c}`,a*c]}],div:['Divisions (tables)',()=>{const a=rnd(2,10),c=rnd(2,10);return[`${a*c} : ${a}`,c]}],
 dbl:['Doubles',()=>{const n=pick([rnd(13,49),rnd(1,9)*100+rnd(1,4)*10,R6(rnd(11,49)/10),rnd(120,450)]);return['double de '+fmt(n),R6(n*2)]}],
 moi:['Moitiés',()=>{const n=pick([rnd(7,49)*2,rnd(1,9)*200+rnd(0,4)*20,rnd(3,19),rnd(11,49)*20]);return['moitié de '+fmt(n),R6(n/2)]}],
 x10:['× et : 10, 100, 1 000',()=>{const p=pick([10,100,1000]),n=pick([rnd(3,99),R6(rnd(11,999)/100),R6(rnd(11,99)/10)]);return Math.random()<.5?[`${fmt(n)} × ${fmt(p)}`,R6(n*p)]:[`${fmt(n)} : ${fmt(p)}`,R6(n/p)]}],
 cpl:['Compléments',()=>{const t=pick([100,1000,1]);if(t==100){const n=rnd(11,89);return[`${n} + ? = 100`,100-n]}if(t==1000){const n=rnd(11,99)*10;return[`${fmt(n)} + ? = 1 000`,1000-n]}const n=R6(rnd(1,99)/100);return[`${fmt(n)} + ? = 1`,R6(1-n)]}],
 dec:['+ − décimaux',()=>{const a=R6(rnd(11,89)/10),c=R6(rnd(11,49)/10);return Math.random()<.5?[`${fmt(a)} + ${fmt(c)}`,R6(a+c)]:[`${fmt(Math.max(a,c))} − ${fmt(Math.min(a,c))}`,R6(Math.abs(a-c))]}],
 ajs:['+ 9, + 99, − 99…',()=>{const n=rnd(120,890),k=pick([9,19,99,11,101,98]);return Math.random()<.5?[`${n} + ${k}`,n+k]:[`${n} − ${k}`,n-k]}],
 frq:['Fraction d\'une quantité',()=>{const d=pick([2,3,4,5,10]),nn=rnd(1,d-1),q=d*rnd(2,12);return[`${nn}/${d} de ${q}`,nn*q/d]}],
 x5:['× 5, × 25, × 50',()=>{const k=pick([5,25,50]),n=k==5?rnd(12,48):rnd(2,16)*2;return[`${n} × ${k}`,n*k]}]};
T('cm',{t:'Calcul mental',i:'<span class=ic-brain></span>',c:'ma',w:880,h:680,init(b,w){
 b.innerHTML=`<div class="row"><button class="pri go"><span class=ic-play></span> Lancer</button><button class="nx"><span class=ic-skip-forward></span> Suivant</button><button class="cr"><span class=ic-check></span> Correction</button><label>Questions <input type="number" class="n" value="10" min="1" max="30"></label><label>Secondes <input type="number" class="s" value="10" min="0" max="60"></label><button class="ob"><span class=ic-settings></span> Types</button></div>
 <div class="opts open">${Object.entries(CM).map(([k,v],i)=>chk(k,v[0],i<2)).join(' ')}<div style="font-size:.6em;color:#888">0 seconde = passage manuel avec « Suivant ».</div></div><div class="col" style="margin-top:.4em"><div class="qn" style="font-size:.8em;color:#666"></div><div class="huge q" style="font-size:3.6em"></div><div style="width:80%;background:#e8ecf2;border-radius:.3em"><div class="cmbar" style="width:0"></div></div></div><div class="vrw"></div><div class="list corr" style="columns:2;font-size:1em"></div>`;
 let Q=[],i=-1,tm=null;const vr=vrf({extra:['/'],check:v=>{if(i<0||i>=Q.length)return'Lance d\'abord le calcul mental.';if(!String(v).trim())return;const x=numV(v);return isNaN(x)?'Nombre non reconnu.':eqV(x,Q[i][1])}});$('.vrw',b).appendChild(vr);
 const show=()=>{clearInterval(tm);vr.reset();if(i>=Q.length){$('.q',b).textContent='Terminé !';$('.qn',b).textContent='';$('.cmbar',b).style.width='0';return}
  $('.qn',b).textContent=`Question ${i+1} / ${Q.length}`;$('.q',b).textContent=Q[i][0];const s=+$('.s',b).value;if(s>0){const t0=Date.now();tm=setInterval(()=>{const f=1-(Date.now()-t0)/(s*1000);$('.cmbar',b).style.width=Math.max(0,f*100)+'%';if(f<=0){i++;show()}},100)}};
 $('.go',b).onclick=()=>{const ks=Object.keys(CM).filter(k=>$(`[data-k=${k}]`,b).checked);if(!ks.length)return;Q=Array.from({length:+$('.n',b).value},()=>CM[pick(ks)][1]());i=0;$('.corr',b).innerHTML='';$('.opts',b).classList.remove('open');show()};
 $('.nx',b).onclick=()=>{if(i>=0&&i<Q.length){i++;show()}};$('.cr',b).onclick=()=>{clearInterval(tm);$('.corr',b).innerHTML=Q.map((q,k)=>`<div>${k+1}. ${q[0]} → <b class="ans">${fmt(q[1])}</b></div>`).join('')};
 $('.ob',b).onclick=()=>$('.opts',b).classList.toggle('open');w._clean=()=>clearInterval(tm)}});

T('glisse',{t:'Glisse-nombre',i:'<span class=ic-move-horizontal></span>',c:'ma',w:1000,h:620,init(b){
 const RK=[5,4,3,2,1,0,-1,-2,-3],LB=['c','d','u','c','d','u','dixièmes','centièmes','millièmes'],CLs=['k2','k2','k2','k3','k3','k3','k4','k4','k4'];
 b.innerHTML=`<div class="row"><input class="v" style="width:7em" value="35,4"><button class="ok">Placer</button><button class="pri go"><span class=ic-dices></span></button><span style="width:.5em"></span>${[1,2,3].map(k=>`<button data-s="${k}">× ${fmt(10**k)}</button>`).join('')}${[1,2,3].map(k=>`<button data-s="-${k}">: ${fmt(10**k)}</button>`).join('')}<button class="rzb" title="Revenir au nombre de départ"><span class=ic-rotate-ccw></span></button>${chk('z','zéros',1)}<button class="df"><span class=ic-target></span> Défi</button></div>
 <div class="big eq" style="font-size:1.7em;min-height:1.3em"></div>
 <div class="gn"><div class="gh">${['classe des mille','classe des unités simples','partie décimale'].map((t,i)=>`<div class="${['k2','k3','k4'][i]}" style="grid-column:span 3">${t}</div>`).join('')}${LB.map((l,i)=>`<div class="${CLs[i]}">${l}</div>`).join('')}</div><div class="gb">${RK.map(r=>`<div data-r="${r}"></div>`).join('')}<div class="strip"></div><div class="comma"></div></div></div>
 <div class="vrw"></div><div style="font-size:.6em;color:#888;text-align:center">Fais glisser la bande jaune avec le doigt ou utilise les boutons : les chiffres glissent, la virgule ne bouge pas.</div>`;
 let ds='',top=0,base=0,sh=0,chal=null;const gb=$('.gb',b),st=$('.strip',b);
 const set=v=>{if(!(v>0)||v>=1e6||ndec(v)>3)return;const s=String(R6(v)),[i,d='']=s.split('.'),f=i+d,a=f.search(/[1-9]/),z=f.length-1-[...f].reverse().join('').search(/[1-9]/);ds=f.slice(a,z+1);top=i.length-1-a;base=v;sh=0;chal=null;typeof vr!='undefined'&&(vr.reset(),vr.lab(''));draw()};
 const val=()=>R6(base*10**sh);
 const draw=()=>{const t=top+sh,lo=t-ds.length+1;st.innerHTML=[...ds].map(c=>`<div>${c}</div>`).join('');st.style.left=`calc(var(--cw) * ${5-t})`;
  const zr=new Set();for(let r=Math.max(t,0);r>=Math.min(lo,0);r--)if(r>t||r<lo)zr.add(r);const zo=$('[data-k=z]',b).checked;
  $$('[data-r]',gb).forEach(c=>c.textContent=zo&&zr.has(+c.dataset.r)?'0':'');
  $('.eq',b).innerHTML=chal!=null&&!sh?`${fmt(base)} ${chal>0?'×':':'} ${fmt(10**Math.abs(chal))} = <span class="ans">?</span>`:fmt(base)+(sh?` ${sh>0?'×':':'} ${fmt(10**Math.abs(sh))} = <span class="ans">${fmt(val())}</span>`:'')};
 const vr=vrf({check:v=>{if(chal==null)return'Touche « Défi » pour avoir un calcul à trouver.';if(!String(v).trim())return;const x=numV(v);return isNaN(x)?'Nombre non reconnu.':eqV(x,R6(base*10**chal))},after:ok=>{if(ok){const k=chal;chal=null;sh=0;move(k)}}});$('.vrw',b).appendChild(vr);
 const move=k=>{const t=top+sh+k,lo=t-ds.length+1;if(t>5||lo<-3){toast('Le nombre sortirait du tableau');return}if(chal!=null){chal=null;vr.reset();vr.lab('')}sh+=k;draw()};
 $('.df',b).onclick=()=>{for(let n=0;n<60;n++){const v=pick([rN(rnd(1,3),rnd(0,2)),rN(1,rnd(1,2)),R6(rnd(1,99)/100)]),k=pick([1,2,3,-1,-2,-3]);set(v);const t=top+k,lo=t-ds.length+1;if(t<=5&&lo>=-3){$('.v',b).value=fmt(v);chal=k;vr.reset();vr.lab('Résultat :');draw();return}}};
 b.addEventListener('click',e=>{const s=e.target.dataset.s;if(s)move(+s)});
 $('.rzb',b).onclick=()=>{sh=0;draw()};$('[data-k=z]',b).onchange=draw;
 $('.ok',b).onclick=()=>set(parseN($('.v',b).value));$('.v',b).onkeydown=e=>{if(e.key=='Enter')$('.ok',b).click()};
 $('.go',b).onclick=()=>{const v=pick([rN(rnd(1,3),rnd(0,2)),rN(1,rnd(1,2)),R6(rnd(1,99)/1000)]);$('.v',b).value=fmt(v).replace(/ /g,' ');set(v)};
 let dr=null;st.addEventListener('pointerdown',e=>{e.preventDefault();st.setPointerCapture(e.pointerId);dr={x:e.clientX,l:st.offsetLeft};st.style.transition='none'});
 st.addEventListener('pointermove',e=>{if(dr)st.style.left=dr.l+e.clientX-dr.x+'px'});
 st.addEventListener('pointerup',e=>{if(!dr)return;const cw=gb.firstElementChild.getBoundingClientRect().width,k=Math.round(-(e.clientX-dr.x)/cw);dr=null;st.style.transition='';const t=top+sh+k,lo=t-ds.length+1;if(k&&t<=5&&lo>=-3)sh+=k;draw()});
 set(35.4)}});
T('droite',{t:'Droite graduée',i:'<span class=ic-ruler></span>',c:'ma',w:1000,h:580,init(b){
 const TY=[['Entiers (pas 1)',1],['Entiers (pas 10)',10],['Entiers (pas 100)',100],['Grands nombres (pas 1 000)',1000],['Décimaux (pas 0,1)',.1],['Décimaux (pas 0,01)',.01],['Fractions (demis)','f2'],['Fractions (tiers)','f3'],['Fractions (quarts)','f4'],['Fractions (cinquièmes)','f5'],['Fractions (dixièmes)','f10']];
 b.innerHTML=`<div class="row"><select class="ty">${TY.map((t,i)=>`<option value="${i}">${t[0]}</option>`).join('')}</select><label>Points <input type="number" class="n" value="3" min="1" max="5"></label><label>Repères <select class="rp"><option value="2">2 repères</option><option value="3">3 repères</option></select></label><button class="pri go"><span class=ic-dices></span> Générer</button><button class="rv"><span class=ic-check></span> Valeurs</button></div><div class="svgw"></div><div class="vrw"></div>`;
 let PTS=[],cp=0;
 const vr=vrf({extra:['/'],ph:'valeur',check:()=>{const E=PTS.filter(p=>!p.ok&&String(p.a||'').trim());if(!E.length)return PTS.every(p=>p.ok)&&PTS.length?'Tout est déjà juste !':'Touche une lettre sur la droite et écris sa valeur.';
   let bad=0;E.forEach(p=>{const x=numV(p.a);if(eqV(x,p.v))p.ok=1;else{p.ko=1;bad++}});pnt();const ok=PTS.filter(p=>p.ok).length,n=PTS.length;
   if(bad)return{ok:false,msg:`${ok} juste${ok>1?'s':''} sur ${n} : corrige les lettres en rouge.`};const nx=PTS.findIndex(q=>!q.ok);if(nx>=0){cp=nx;vr.inp.value='';pnt()}
   return{ok:true,msg:ok==n?'Bravo, tout est juste !':`Juste ! Il reste ${n-ok} lettre${n-ok>1?'s':''}.`}}});
 const pnt=()=>{vr.lab(PTS.length?`Valeur de <b style="color:#c62828">${'ABCDE'[cp]}</b> :`:'');PTS.forEach((p,k)=>{const g=$(`.dpt[data-pk="${k}"]`,b);if(!g)return;
   const c=$('circle',g);c.setAttribute('fill',p.ok?'#e9f7ee':p.ko?'#fdecea':k==cp?'#fff3c4':'#ffffff00');c.setAttribute('stroke',p.ok?'#28a745':p.ko?'#e0453a':k==cp?'#ffb300':'#ffffff00');
   $('.pa',g).textContent=p.ok?'':p.a||'';$('.pa',g).setAttribute('fill',p.ko?'#e0453a':'#6b7380');if(p.ok)$$('.svgw .hid',b)[k]?.classList.add('show')})};
 const pick2=k=>{cp=k;vr.reset();vr.inp.value=PTS[k].ok?'':PTS[k].a||'';pnt()};
 vr.inp.addEventListener('input',()=>{const p=PTS[cp];if(!p||p.ok)return;p.a=vr.inp.value;p.ko=0;pnt()});
 $('.svgw',b).addEventListener('click',e=>{const g=e.target.closest('.dpt');if(g)pick2(+g.dataset.pk)});$('.vrw',b).appendChild(vr);
 const go=()=>{const st=TY[$('.ty',b).value][1],fr=typeof st=='string',den=fr?+st.slice(1):1,N=fr?Math.min(20,den*(den<=4?3:2)):12;
  let s0,val,lab;if(fr){s0=rnd(0,2);val=i=>s0*den+i;lab=i=>{const v=val(i);return v%den==0?String(v/den):v+'/'+den}}else{const step=st;s0=step<1?R6(rnd(0,30)*step*(step==.1?10:10)):rnd(0,step==1?40:step==10?60:step==100?80:300)*step;val=i=>R6(s0+i*step);lab=i=>fmt(val(i))}
  const known=fr?[0,den]:(+$('.rp',b).value==3?[0,rnd(2,4),rnd(6,10)]:[0,pick([1,2,5,10])]);const free=shuffle([...Array(N+1).keys()].filter(i=>!known.includes(i))).slice(0,+$('.n',b).value);
  const X=i=>40+i*(920/N);let svg=`<svg viewBox="0 0 1000 220" font-family="Hyperlegible,Verdana,sans-serif"><line x1="20" y1="120" x2="980" y2="120" stroke="#1d2433" stroke-width="3"/><path d="M980,112 L996,120 L980,128" fill="#1d2433"/>`;
  for(let i=0;i<=N;i++)svg+=`<line x1="${X(i)}" y1="${fr&&i%den==0?104:110}" x2="${X(i)}" y2="${fr&&i%den==0?136:130}" stroke="#1d2433" stroke-width="${fr&&i%den==0?3:2}"/>`;
  known.forEach(i=>svg+=`<text x="${X(i)}" y="174" text-anchor="middle" font-size="${N>14?28:36}" font-weight="700">${lab(i)}</text>`);
  free.forEach((i,k)=>svg+=`<g class="dpt" data-pk="${k}" style="cursor:pointer"><rect x="${X(i)-34}" y="0" width="68" height="104" fill="transparent"/><circle cx="${X(i)}" cy="78" r="27" stroke-width="4"/><text x="${X(i)}" y="92" text-anchor="middle" font-size="42" font-weight="700" fill="#c62828" pointer-events="none">${'ABCDE'[k]}</text><text class="pa" x="${X(i)}" y="40" text-anchor="middle" font-size="${N>14?26:32}" font-weight="700" font-style="italic" pointer-events="none"></text></g><text class="hid" pointer-events="none" x="${X(i)}" y="44" text-anchor="middle" font-size="${N>14?28:36}" fill="#1565c0" font-weight="700">${lab(i)}</text>`);
  $('.svgw',b).innerHTML=svg+'</svg>';PTS=free.map(i=>({v:R6(fr?val(i)/den:val(i)),ok:0,ko:0,a:''}));pick2(0)};
 $('.rv',b).onclick=()=>$$('.svgw .hid',b).forEach(h=>h.classList.toggle('show'));$('.go',b).onclick=go;$('.ty',b).onchange=go;go()}});

/* 09-12 : zone réponse + bouton Vérifier (outils de maths) */
function numV(t){t=String(t).trim().replace(/[\s\u202f\u00a0]/g,'').replace(/,/g,'.').replace(/[×x]/gi,'*').replace(/[:÷]/g,'/').replace(/−/g,'-');
 if(!t||!/^[\d.+\-*/()]+$/.test(t)||/\.\d*\./.test(t))return NaN;try{const v=Function('return('+t+')')();return typeof v=='number'&&isFinite(v)?R6(v):NaN}catch(e){return NaN}}
const eqV=(a,b)=>!isNaN(a)&&Math.abs(a-b)<1e-7;
const nrmL=t=>qNormA(t).replace(/[-‐]/g,' ').replace(/\s+/g,' ').trim();
function vrf(o={}){const el=document.createElement('div');el.className='vrf'+(store.get('vrfpad',1)?'':' nopad');
 el.innerHTML=`<div class="vrf-r"><span class="vrf-l"></span><span class="vrf-cs"></span><input class="vrf-in" autocomplete="off" spellcheck="false"><button type="button" class="vrf-kb" title="Clavier"><span class=ic-keyboard></span></button><button type="button" class="vrf-go"><span class=ic-check></span> Vérifier</button><span class="vrf-fb"></span></div><div class="vrf-pad"></div>`;
 const inp=$('.vrf-in',el),fb=$('.vrf-fb',el),pad=$('.vrf-pad',el),kb=$('.vrf-kb',el);let ch=null;
 kb.classList.toggle('on',!!store.get('vrfpad',1));
 el.keys=(k,ex)=>{pad.innerHTML=k=='txt'?vpadH('txt'):`<div class="vrf-np">${['0','1','2','3','4','5','6','7','8','9',',',...(ex||[]),'⌫'].map(x=>`<button type="button" data-vk="${esc(x)}">${esc(x)}</button>`).join('')}</div>`};
 el.lab=h=>{$('.vrf-l',el).innerHTML=h||''};
 el.reset=()=>{inp.value='';fb.innerHTML='';fb.className='vrf-fb';el.classList.remove('ok','ko');$$('.vrf-ch',el).forEach(x=>x.classList.remove('on','ko'));ch=null};
 el.choices=a=>{ch=null;el.classList.toggle('noin',!!a);$('.vrf-cs',el).innerHTML=a?a.map(x=>`<button type="button" class="vrf-ch" data-ch="${esc(x)}">${esc(x)}</button>`).join(''):''};
 el.noin=v=>el.classList.toggle('noin',!!v);
 el.go=()=>{const v=ch??inp.value;const r=o.check?o.check(v,el):undefined;el.classList.remove('ok','ko');void el.offsetWidth;fb.className='vrf-fb';
  if(r===undefined||r===null||typeof r=='string'){fb.classList.add('nt');fb.textContent=typeof r=='string'?r:(ch===null&&!$('.vrf-cs',el).innerHTML?'Écris ta réponse.':'Choisis une réponse.');return}
  const ok=r===true||r.ok,m=r.msg;el.classList.add(ok?'ok':'ko');fb.innerHTML=ok?`<span class=ic-circle-check></span> ${m||'Bravo !'}`:`<span class=ic-circle-x></span> ${m||'Pas encore… Essaie encore.'}`;o.after&&o.after(ok,v)};
 pad.addEventListener('mousedown',e=>e.preventDefault());
 pad.addEventListener('click',e=>{const k=e.target.closest('[data-vk]')?.dataset.vk;if(!k)return;if(k.length>1&&k!='⌫'&&k!='␣')inp.value=inp.value.replace(/\s*$/,'')+' '+k+' ';else vpadK(inp,k);el.classList.remove('ok','ko');fb.innerHTML=''});
 inp.addEventListener('input',()=>{el.classList.remove('ok','ko');fb.innerHTML=''});
 inp.addEventListener('keydown',e=>{if(e.key=='Enter'){e.preventDefault();el.go()}e.stopPropagation()});
 $('.vrf-cs',el).addEventListener('click',e=>{const x=e.target.closest('.vrf-ch');if(!x)return;$$('.vrf-ch',el).forEach(y=>y.classList.toggle('on',y==x));ch=x.dataset.ch;el.classList.remove('ok','ko');fb.innerHTML=''});
 kb.onclick=()=>{const on=!store.get('vrfpad',1);store.set('vrfpad',on?1:0);$$('.vrf').forEach(v=>{v.classList.toggle('nopad',!on);$('.vrf-kb',v)?.classList.toggle('on',on)})};
 $('.vrf-go',el).onclick=el.go;el.inp=inp;el.keys(o.keys||'num',o.extra);el.lab(o.lab);if(o.ph)inp.placeholder=o.ph;if(o.w)inp.style.width=o.w;return el}
function lettresOk(v,t){const a=nrmL(t);return[lettres(v),typeof lettresU=='function'?lettresU(v):''].filter(Boolean).some(x=>nrmL(x)==a)}

/* pavé numérique partagé */
function keypad(onKey,ex){const k=document.createElement('div');k.className='kp';k.innerHTML=[...'0123456789'].map(d=>`<button data-kd="${d}">${d}</button>`).join('')+(ex?'<button data-kd=",">,</button>':'')+'<button data-kd="del">⌫ effacer</button>'+(ex?`<button data-kd="ok" class="pri">${ex}</button>`:'');k.onclick=e=>{const d=e.target.dataset.kd;if(d)onKey(d)};return k}
function kpTo(f,k,ok){if(k=='ok'){ok();return}if(k=='del')f.value=f.value.slice(0,-1);else if(k==','){if(!f.value.includes(','))f.value+=f.value?',':'0,'}else f.value+=k}
function placeDigits(v,unitCol,n){const D={},s=String(R6(v)),[i,d='']=s.split('.');let ok=true;[...i].forEach((c,k)=>{const col=unitCol-(i.length-1-k);if(col<0)ok=false;else D[col]=c});[...d].forEach((c,k)=>{const col=unitCol+1+k;if(col>=n)ok=false;else D[col]=c});return{D,ok}}

T('numeration',{t:'Numération',i:'<span class=ic-table></span>',c:'ma',w:1200,h:800,init(b,w){
 b.innerHTML=`<div class="row"><select class="vu"><option value="c">Tableau complet</option><option value="e">Entiers (jusqu'aux millions)</option><option value="d">Numération décimale</option></select><input class="v" style="width:8em" placeholder="ex. 3 045,27"><button class="pl">Placer</button><select class="ty"><option value="6">entier ≤ 999 999</option><option value="9">entier ≤ 999 999 999</option><option value="d">décimal</option></select><button class="pri go"><span class=ic-dices></span> Générer</button><button class="vide">Vider</button><button class="addr" title="Ajouter une ligne"><span class=ic-plus></span> Ligne</button><button class="delr" title="Retirer la dernière ligne"><span class=ic-minus></span> Ligne</button></div>
 <div class="row"><button data-s="1">× 10</button><button data-s="2">× 100</button><button data-s="3">× 1 000</button><button data-s="-1">: 10</button><button data-s="-2">: 100</button><button data-s="-3">: 1 000</button><span style="width:.8em"></span><button data-r="tab"><span class=ic-check></span> Remplir</button><button data-r="lire"><span class=ic-eye></span> Lire le tableau</button><button data-r="let">Lettres</button><button data-r="elet">Écrire en lettres</button><button data-r="dec">Décomposition</button><button data-r="q">Question</button><button class="vrf-go nvf"><span class=ic-check></span> Vérifier le tableau</button></div>
 <div class="big nb" style="font-size:2.2em;min-height:1.2em"></div><div class="tw"></div><div class="kpw"></div><div class="info" style="font-size:.95em;line-height:1.6"></div>`;
 const VU={c:[8,-3],e:[8,0],d:[3,-3]},CLN=['classe des unités simples','classe des mille','classe des millions'],CLK=['k3','k2','k1'],DN=['dixièmes','centièmes','millièmes'];
 let x=null,Ds=[{}],cr=0,D=Ds[0],sel=null,mv=new Set();
 const ranks=()=>{const[a,z]=VU[$('.vu',b).value];const r=[];for(let k=a;k>=z;k--)r.push(k);return r};
 const draw=()=>{$('.v',b).classList.toggle('kpf',sel==null);const R=ranks();let h1='<th rowspan="2" class="rn"></th>',h2='',g=null,span=0;const flush=()=>{if(g!=null)h1+=g<0?`<th colspan="${span}" class="k4">partie décimale</th>`:`<th colspan="${span}" class="${CLK[g]}">${CLN[g]}</th>`};
  R.forEach(r=>{const gg=r<0?-1:Math.floor(r/3);if(gg!==g){flush();g=gg;span=0}span++;h2+=r<0?`<th class="k4">${DN[-r-1]}<br>1/${10**-r}</th>`:`<th class="${CLK[gg]}">${['u','d','c'][r%3]}</th>`;
});flush();
  const rows=Ds.map((Dx,i)=>`<tr data-row="${i}"><td class="rn${i==cr?' cur':''}">${i+1}</td>${R.map(r=>`<td data-r="${r}" class="${r==-1?'vg':''}${i==cr&&sel===r?' sel':''}${i==cr&&mv.has(r)?' mv':''}">${Dx[r]??''}</td>`).join('')}</tr>`).join('');
  $('.tw',b).innerHTML=`<table class="num bigt"><tr>${h1}</tr><tr>${h2}</tr>${rows}</table>`};
 const val=()=>{const ks=Object.keys(D).filter(k=>D[k]!=='');if(!ks.length)return null;return R6(ks.reduce((s,k)=>s+ +D[k]*10**k,0))};
 const place=v=>{D=Ds[cr]={};const s=String(R6(v)),[i,d='']=s.split('.');[...i].forEach((c,k)=>D[i.length-1-k]=c);[...d].forEach((c,k)=>D[-(k+1)]=c)};
 const setX=v=>{x=v;$('.nb',b).textContent=v==null?'':fmt(v);$('.info',b).innerHTML=''};
 const fits=v=>{const[a,z]=VU[$('.vu',b).value];return v<10**(a+1)&&ndec(v)<=-z};
 $('.tw',b).onclick=e=>{const td=e.target.closest('td');if(!td||td.dataset.r==null)return;cr=+td.parentElement.dataset.row;D=Ds[cr];sel=+td.dataset.r;mv.clear();draw()};
 $('.addr',b).onclick=()=>{if(Ds.length>=6)return;Ds.push({});cr=Ds.length-1;D=Ds[cr];sel=null;mv.clear();draw()};
 $('.delr',b).onclick=()=>{if(Ds.length<2)return;Ds.pop();cr=Math.min(cr,Ds.length-1);D=Ds[cr];sel=null;draw()};
 $('.kpw',b).appendChild(keypad(k=>{if(sel==null){kpTo($('.v',b),k,()=>$('.pl',b).click());return}if(k==','||k=='ok')return;if(k=='del')delete D[sel];else{D[sel]=k;const R=ranks(),i=R.indexOf(sel);if(i<R.length-1)sel=R[i+1]}mv.clear();draw()},'Placer'));
 $('.v',b).setAttribute('inputmode','none');$('.v',b).addEventListener('pointerdown',()=>{sel=null;draw()});
 const kd=e=>{if(!document.body.contains(b)||sel==null||/INPUT|TEXTAREA/.test(e.target.tagName))return;if(/^\d$/.test(e.key)){$(`[data-kd="${e.key}"]`,b).click()}if(e.key=='Backspace')$('[data-kd=del]',b).click()};addEventListener('keydown',kd);w._clean=()=>removeEventListener('keydown',kd);
 $('.vu',b).onchange=draw;
 $('.pl',b).onclick=()=>{const v=parseN($('.v',b).value);if(!isNaN(v)&&v>=0&&v<1e9){setX(v);D=Ds[cr]={};draw()}};
 $('.go',b).onclick=()=>{const t=$('.ty',b).value;if(t=='d'&&$('.vu',b).value=='e')$('.vu',b).value='c';if(t=='9'&&$('.vu',b).value=='d')$('.vu',b).value='c';setX(t=='d'?rN(rnd(1,$('.vu',b).value=='d'?4:5),rnd(1,3)):rN(rnd(4,+t),0));D=Ds[cr]={};sel=null;mv.clear();draw()};
 $('.vide',b).onclick=()=>{setX(null);Ds=Ds.map(()=>({}));D=Ds[cr];sel=null;mv.clear();draw()};
 b.addEventListener('click',e=>{const s=e.target.dataset.s,r=e.target.dataset.r;const inf=$('.info',b);
  if(s){const v=val()??x;if(v==null)return;const n=R6(v*10**+s);if(!fits(n)||ndec(n)>3){inf.textContent='Le résultat ne tient pas dans ce tableau.';return}const old=new Set(Object.keys(D).map(Number));place(n);mv=new Set(Object.keys(D).map(Number));setX(n);
   inf.innerHTML=`<b>${fmt(v)} ${+s>0?'×':':'} ${fmt(10**Math.abs(s))} = ${fmt(n)}</b><br>Chaque chiffre glisse de ${Math.abs(s)} rang${Math.abs(s)>1?'s':''} vers la ${+s>0?'gauche':'droite'}.`;draw();return}
  if(!r||e.target.tagName=='TD')return;const v=r=='lire'?val():x??val();if(v==null)return;
  if(r=='tab'){if(x==null)return;if(!fits(x))$('.vu',b).value='c';place(x);mv.clear();draw()}
  if(r=='lire')inf.innerHTML=`<div><b>Le tableau indique :</b> ${fmt(v)}${x!=null&&cr==0?(v===x?' <span class=ic-ok></span>':' <span class=ic-ko></span>'):''}</div>`;
  if(r=='elet'){inf.innerHTML='';const vv=vrf({keys:'txt',w:'22em',lab:'Écris '+fmt(v)+' en lettres :',check:t=>String(t).trim()?lettresOk(v,t):undefined});inf.appendChild(vv);return}
  if(r=='let'){const u=lettresU(v);inf.innerHTML=`<div><b>En lettres :</b> ${lettres(v)}${u?`<br><b>ou :</b> ${u}`:''}</div>`}
  if(r=='dec'){const[a,c]=decompo(v);inf.innerHTML=`<div><b>Décomposition :</b> ${a}<br>${c}</div>`}
  if(r=='q'){const s2=String(R6(v)),[i,d='']=s2.split('.');const rk=[];[...i].forEach((c,k)=>rk.push([i.length-1-k+3,c]));[...d].forEach((c,k)=>k<3&&rk.push([2-k,c]));const[q0,dg]=pick(rk);let q,a;
   if(q0>=4&&Math.random()<.5){q=`Quel est le nombre de ${RANGS[q0]} dans ${fmt(v)} ?`;a=fmt(Math.floor(v/10**(q0-3)))}else{q=`Quel est le chiffre des ${RANGS[q0]} dans ${fmt(v)} ?`;a=dg}
   inf.innerHTML=`<div class="card">${q} <span class="hid ans">${a}</span></div>`;$('.card',inf).onclick=function(){$('.hid',this).classList.toggle('show')};
   const vq=vrf({check:t=>{if(!String(t).trim())return;const y=numV(t);return isNaN(y)?'Nombre non reconnu.':eqV(y,numV(a))},after:ok=>{if(ok)$('.card .hid',inf)?.classList.add('show')}});inf.appendChild(vq)}});
 $('.nvf',b).onclick=()=>{const inf=$('.info',b);if(x==null){inf.innerHTML='<div>Génère ou place d\'abord un nombre.</div>';return}const v=val();
  inf.innerHTML=v==null?'<div>Le tableau est vide : remplis-le avec le pavé.</div>':`<div style="font-size:1.2em;font-weight:700;color:${v===x?'#28a745':'#e0453a'}">${v===x?'<span class=ic-circle-check></span> Bravo, le tableau est juste !':'<span class=ic-circle-x></span> Pas encore : le tableau indique '+fmt(v)+'.'}</div>`};
 $('.go',b).click()}});

const GR={L:['Longueurs',['km','hm','dam','m','dm','cm','mm']],M:['Masses',['t','q','·','kg','hg','dag','g','dg','cg','mg']],C:['Contenances',['hL','daL','L','dL','cL','mL']]};
T('conversion',{t:'Conversion',i:'<span class=ic-scale></span>',c:'ma',w:1000,h:700,init(b,w){
 b.innerHTML=`<div class="row"><select class="gr">${Object.entries(GR).map(([k,g])=>`<option value="${k}">${g[0]}</option>`).join('')}</select><button class="pri go"><span class=ic-dices></span> Conversion</button><input class="v" style="width:5em" placeholder="3,45"><select class="u1"></select> en <select class="u2"></select><button class="pl">Placer</button><button class="rv"><span class=ic-check></span> Correction</button><button class="vide">Vider</button></div>
 <div class="big eq" style="font-size:2.2em;min-height:1.2em;margin:.3em 0"></div><div class="tw"></div><div class="kpw"></div><div class="vrw"></div><div style="font-size:.6em;color:#888">Trait rouge : la virgule dans l'unité de départ. Trait bleu : la virgule dans l'unité demandée.</div>`;
 let U=[],D={},sel=null,v=null,ui=0,ti=0,shown=false;
 const vr=vrf({check:t=>{if(v==null)return'Lance d\'abord une conversion.';const a=R6(v*10**(ti-ui));let y;if(String(t).trim()){y=numV(t);if(isNaN(y))return'Nombre non reconnu.'}
  else{const ks=Object.keys(D).filter(k=>D[k]!=='');if(!ks.length)return;y=R6(ks.reduce((s2,k)=>s2+ +D[k]*10**(ti-k),0))}return eqV(y,a)},after:ok=>{if(ok)$$('.eq .hid',b).forEach(h=>h.classList.add('show'))}});$('.vrw',b).appendChild(vr);
 const draw=()=>{$('.v',b).classList.toggle('kpf',sel==null);$('.tw',b).innerHTML=`<table class="num"><tr>${U.map(u=>`<th class="k3" style="font-size:.8em;min-width:2.4em">${u=='·'?'':u}</th>`).join('')}</tr><tr>${U.map((u,i)=>`<td data-i="${i}" class="${v!=null&&i==ui?'cmR':''}${shown&&i==ti?' cmB':''}${sel===i?' sel':''}">${D[i]??''}</td>`).join('')}</tr></table>`};
 const setGr=()=>{U=GR[$('.gr',b).value][1];const o=U.map((u,i)=>u=='·'?'':`<option value="${i}">${u}</option>`).join('');$('.u1',b).innerHTML=o;$('.u2',b).innerHTML=o;D={};v=null;shown=false;sel=null;$('.eq',b).innerHTML='';draw()};
 const pose=()=>{const a=R6(v*10**(ti-ui));$('.eq',b).innerHTML=`${fmt(v)} ${U[ui]} = <span class="hid ans">${fmt(a)}</span> ${U[ti]}`;shown=false;D={};sel=null;vr.reset();vr.lab('Résultat en '+U[ti]+' :');draw()};
 $('.gr',b).onchange=setGr;
 $('.go',b).onclick=()=>{for(let t=0;t<80;t++){const idx=U.map((u,i)=>i).filter(i=>U[i]!='·');ui=pick(idx);ti=pick(idx.filter(i=>i!=ui));const dc=rnd(0,2);v=rN(rnd(1,3),dc);if(v<1&&dc==0)continue;const a=R6(v*10**(ti-ui));
  if(Math.abs(ti-ui)<=3&&ndec(a)<=3&&placeDigits(v,ui,U.length).ok&&placeDigits(a,ti,U.length).ok){pose();return}}};
 $('.pl',b).onclick=()=>{const x=parseN($('.v',b).value);if(isNaN(x)||x<0)return;v=x;ui=+$('.u1',b).value;ti=+$('.u2',b).value;pose();const p=placeDigits(v,ui,U.length);D=p.D;draw()};
 $('.rv',b).onclick=()=>{if(v==null)return;const a=R6(v*10**(ti-ui)),p=placeDigits(a,ti,U.length);D=p.D;shown=true;$$('.eq .hid',b).forEach(h=>h.classList.add('show'));draw()};
 $('.vide',b).onclick=()=>{D={};shown=false;draw()};
 $('.tw',b).onclick=e=>{const td=e.target.closest('td');if(!td)return;sel=+td.dataset.i;draw()};
 $('.kpw',b).appendChild(keypad(k=>{if(sel==null){kpTo($('.v',b),k,()=>$('.pl',b).click());return}if(k==','||k=='ok')return;if(k=='del')delete D[sel];else{D[sel]=k;if(sel<U.length-1)sel++}draw()},'Placer'));
 $('.v',b).setAttribute('inputmode','none');$('.v',b).addEventListener('pointerdown',()=>{sel=null;draw()});
 setGr();$('.go',b).click()}});

T('fdec',{t:'Fractions décimales',i:'<span class=ic-grid-3x3></span>',c:'ma',w:1000,h:780,init(b){
 b.innerHTML=`<div class="row"><select class="md"><option value="100">plaques de 100</option><option value="10">bandes de 10</option></select><label>Unités <input type="number" class="u" value="1" min="1" max="3"></label><button class="ap">Afficher</button><button class="pri q1"><span class=ic-dices></span> Quel nombre ?</button><button class="q2"><span class=ic-target></span> Colorie…</button><button class="rv"><span class=ic-check></span> Écritures</button><button class="vd">Vider</button></div>
 <div class="big cons" style="font-size:1.8em;min-height:1.2em"></div><div class="grids center"></div><div class="hid res" style="font-size:1.4em;text-align:center;line-height:1.6"></div><div class="vrw"></div><div class="hint" style="font-size:.6em;color:#888"></div>`;
 let B=100,K=1,on=[],paint=null,target=null,qn=null;
 const vr=vrf({extra:['/','+'],ph:'ex. 35/100',check:v=>{const n=on.filter(Boolean).length;
  if(target!=null)return n?{ok:R6(n/B)==target,msg:R6(n/B)==target?'Bravo, c\'est bien colorié !':'Ce n\'est pas la bonne quantité.'}:'Colorie d\'abord la grille.';
  if(!String(v).trim())return;const x=numV(v);if(isNaN(x))return'Écriture non reconnue (ex. 35/100 ; 3/10 + 5/100 ; 0,35).';
  return eqV(x,qn!=null?qn:R6(n/B))},after:ok=>{if(ok)$('.res',b).classList.add('show')}});
 $('.vrw',b).appendChild(vr);
 const draw=()=>{let h='';for(let u=0;u<K;u++){h+=B==100?`<div class="fgrid g100" style="grid-template-rows:repeat(10,1.4em);grid-auto-columns:1.4em;grid-auto-flow:column">`:`<div class="fgrid" style="grid-template-columns:repeat(10,2.2em);grid-template-rows:3.5em">`;for(let i=0;i<B;i++)h+=`<div data-i="${u*B+i}" class="${on[u*B+i]?'on':''}"></div>`;h+='</div>'}$('.grids',b).innerHTML=h;res()};
 const res=()=>{const n=on.filter(Boolean).length,x=n/B,u=Math.floor(n/B),d=B==100?Math.floor(n%100/10):n%10,c=n%10,parts=[];if(u)parts.push(u);if(d)parts.push(`${d}/10`);if(B==100&&c)parts.push(`${c}/100`);
  $('.res',b).innerHTML=`${n}/${B}`+(parts.length>1||u?` = ${parts.join(' + ')}`:'')+` = <b>${fmt(x)}</b>`+(target!=null&&n?(R6(x)==target?' <span class=ic-ok></span>':' <span class=ic-ko></span>'):'');$('.hint',b).textContent=B==100?'Glisse le doigt pour colorier. Une colonne de 10 carreaux = 1 dixième ; un carreau = 1 centième ; une plaque = 1 unité.':'Glisse le doigt pour colorier. Une case = 1 dixième ; une bande entière = 1 unité.'};
 const set=()=>{B=+$('.md',b).value;K=Math.max(1,Math.min(3,+$('.u',b).value));on=Array(B*K).fill(false);target=null;qn=null;vr.reset();vr.noin(0);vr.lab('');$('.cons',b).textContent='';$('.res',b).classList.remove('show');draw()};
 const cell=e=>{const el=document.elementFromPoint(e.clientX,e.clientY);return el&&el.dataset&&el.dataset.i!=null&&b.contains(el)?el:null};
 $('.grids',b).addEventListener('pointerdown',e=>{const c=cell(e);if(!c)return;e.preventDefault();paint=!on[c.dataset.i];on[c.dataset.i]=paint;c.classList.toggle('on',paint);res()});
 $('.grids',b).addEventListener('pointermove',e=>{if(paint==null)return;const c=cell(e);if(c&&on[c.dataset.i]!==paint){on[c.dataset.i]=paint;c.classList.toggle('on',paint);res()}});
 addEventListener('pointerup',()=>paint=null);
 $('.ap',b).onclick=set;$('.md',b).onchange=set;$('.vd',b).onclick=()=>{on.fill(false);draw()};
 $('.q1',b).onclick=()=>{set();const n=rnd(1,B*K-1);for(let i=0;i<n;i++)on[i]=true;target=null;qn=R6(n/B);vr.lab('Nombre représenté :');$('.cons',b).textContent='Quel nombre est représenté ? Écris-le avec une ou des fractions décimales.';draw()};
 $('.q2',b).onclick=()=>{set();const n=rnd(1,B*K-1);target=R6(n/B);vr.noin(1);vr.lab('Quand tu as fini de colorier :');$('.cons',b).innerHTML='Colorie '+(Math.random()<.5?fmt(target):`<sup>${n}</sup>⁄<sub>${B}</sub>`);draw()};
 $('.rv',b).onclick=()=>$('.res',b).classList.toggle('show');set()}});

/* ===== Fractions (refonte 05-12) : Manipuler, Fractions égales, Écrire la fraction, Toutes les écritures ===== */
const fqG=(a,b)=>b?fqG(b,a%b):a;
const fqF=(n,d,c='')=>`<span class="fq-f ${c}"><span>${n}</span><span>${d}</span></span>`;
function fqDen(d,pl){if(d==2)return pl?'demis':'demi';if(d==3)return'tiers';if(d==4)return pl?'quarts':'quart';
 const w=lettres(d).replace(/(vingt|cent)s$/,'$1').replace(/q$/,'qu').replace(/f$/,'v').replace(/e$/,'')+'ième';return pl?w+'s':w}
const fqTxt=(n,d)=>d==1?lettres(n):lettres(n)+' '+fqDen(d,n>1);
function fqDec(n,d){const r=d/fqG(n,d);let k=0,p=1;while(p%r&&k<6){k++;p*=10}return p%r?null:{k,p,m:n*p/d}}
function fqOn(n,d,mix){const k=Math.max(1,Math.ceil(n/d)),a=Array.from({length:k*d},(_,i)=>i<n);
 if(mix&&n<=d)for(let i=d-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function fqGrid(d){let r=Math.floor(Math.sqrt(d));while(r>1&&d%r)r--;return[r,d/r]}
const FQC='#ffb300',FQS='#1d2433';
/* t : b barres, c disques, r rectangles, j jetons, l droite graduée ; on : parts coloriées (k unités × d) */
function fqRep(t,d,on,o={}){const k=Math.max(1,Math.ceil(on.length/d)),n=on.filter(Boolean).length,f=i=>on[i]?FQC:'#fff',sw=d>40?1.5:d>16?2:3,ck=o.click?' style="cursor:pointer"':'';
 if(t=='r'&&fqGrid(d)[0]==1)t='b';
 if(t=='l'){const U=k,W=660,x0=30,st=(W-2*x0-20)/(U*d);let p=`<line x1="${x0-12}" y1="60" x2="${W-x0+6}" y2="60" stroke="${FQS}" stroke-width="3"/><path d="M${W-x0+6},52 l14,8 l-14,8z" fill="${FQS}"/>`;
  for(let j=0;j<=U*d;j++){const x=x0+j*st,big=j%d==0;p+=`<line x1="${x}" y1="${big?40:49}" x2="${x}" y2="${big?80:71}" stroke="${FQS}" stroke-width="${big?3:d>40?1:2}"/>`;
   if(big)p+=`<text x="${x}" y="108" font-size="26" text-anchor="middle" fill="${FQS}" font-weight="700">${j/d}</text>`;
   if(o.click)p+=`<rect data-t="${j}" x="${x-st/2}" y="18" width="${st}" height="72" fill="transparent"${ck}/>`}
  if(o.pt!==false)p+=`<circle cx="${x0+n*st}" cy="60" r="9" fill="#d32f2f" pointer-events="none"/>`;
  return`<svg viewBox="0 0 ${W} 118" style="width:${o.wl||26}em;flex-shrink:0">${p}</svg>`}
 let h='';for(let u=0;u<k;u++){let p='';
  if(t=='c'){for(let j=0;j<d;j++){const i=u*d+j;if(d==1){p+=`<circle data-i="${i}" cx="100" cy="100" r="92" fill="${f(i)}" stroke="${FQS}" stroke-width="3"${ck}/>`;continue}
    const a0=j/d*2*Math.PI,a1=(j+1)/d*2*Math.PI,P=a=>`${(100+92*Math.sin(a)).toFixed(2)},${(100-92*Math.cos(a)).toFixed(2)}`;p+=`<path data-i="${i}" d="M100,100 L${P(a0)} A92,92 0 0,1 ${P(a1)} Z" fill="${f(i)}" stroke="${FQS}" stroke-width="${sw}"${ck}/>`}
   h+=`<svg viewBox="0 0 200 200" style="width:${o.wc||7}em">${p}</svg>`}
  else if(t=='r'){const[r,c]=fqGrid(d),cs=Math.min(392/c,232/r);for(let j=0;j<d;j++){const i=u*d+j;p+=`<rect data-i="${i}" x="${4+(j%c)*cs}" y="${4+Math.floor(j/c)*cs}" width="${cs}" height="${cs}" fill="${f(i)}" stroke="${FQS}" stroke-width="${sw}"${ck}/>`}
   h+=`<svg viewBox="0 0 ${c*cs+8} ${r*cs+8}" style="height:${(o.hr||7)*r*cs/232}em">${p}</svg>`}
  else if(t=='j'){const c=d<=10?d:Math.ceil(d/Math.ceil(d/10)),r=Math.ceil(d/c);for(let j=0;j<d;j++){const i=u*d+j;p+=`<circle data-i="${i}" cx="${27+(j%c)*46}" cy="${27+Math.floor(j/c)*46}" r="19" fill="${on[i]?'#e65100':'#fff'}" stroke="${FQS}" stroke-width="3"${ck}/>`}
   h+=`<svg viewBox="0 0 ${c*46+8} ${r*46+8}" style="width:${(c*46+8)/46*1.6}em">${p}</svg>`}
  else{for(let j=0;j<d;j++){const i=u*d+j;p+=`<rect data-i="${i}" x="${4+j*392/d}" y="4" width="${392/d}" height="72" fill="${f(i)}" stroke="${FQS}" stroke-width="${sw}"${ck}/>`}
   h+=`<svg viewBox="0 0 400 80" style="width:${o.wb||16}em">${p}</svg>`}}
 return h}

T('fractions',{t:'Fractions',i:'<span class=ic-chart-pie></span>',c:'ma',w:1060,h:680,init(b){
 const M=[['m','hand','Manipuler'],['e','copy','Fractions égales'],['w','pencil','Écrire la fraction'],['a','scan-eye','Toutes les écritures']];
 b.innerHTML=`<div class="row fq-tb">${M.map(([k,i,l])=>`<button data-m="${k}"><span class=ic-${i}></span> ${l}</button>`).join('')}<select class="sh" style="margin-left:auto"><option value="x">au hasard</option><option value="b">barres</option><option value="c">disques</option><option value="r">rectangles</option><option value="j">jetons</option><option value="l">droite graduée</option></select></div><div class="fq-bd"></div>`;
 const bd=$('.fq-bd',b),sh=$('.sh',b);let redraw=()=>{};
 const SH=()=>sh.value=='x'?'b':sh.value;
 const parse=v=>{v=String(v).trim();return/^\d+$/.test(v)?+v:NaN};
 /* ligne coloriable générique */
 function fqRow(host,d,n,o={}){const r=document.createElement('div');r.className='fq-row';r.innerHTML=(o.l||'')+'<div class="fq-rep"></div>'+(o.r||'');host.appendChild(r);
  const R={el:r,d,on:fqOn(n,d),n:()=>R.on.filter(Boolean).length};
  R.draw=()=>{$('.fq-rep',r).innerHTML=fqRep(SH(),R.d,R.on,{click:!o.lock,wb:o.wb,wc:o.wc,wl:o.wl});o.upd&&o.upd(R)};
  R.set=(n,d)=>{if(d)R.d=d;R.on=fqOn(Math.max(0,n),R.d);R.draw()};
  $('.fq-rep',r).onclick=e=>{if(o.lock)return;const t=e.target.dataset||{};if(t.i!=null){R.on[t.i]=!R.on[t.i];R.draw()}else if(t.t!=null)R.set(+t.t)};
  R.draw();return R}
 /* 1. Manipuler */
 function mManip(){bd.innerHTML=`<div class="row"><button class="pri add"><span class=ic-plus></span> Fraction</button><button class="go"><span class=ic-dices></span> Au hasard</button><button class="rv"><span class=ic-eye></span> Écritures</button><button class="cl"><span class=ic-trash-2></span> Vider</button></div><div class="rows"></div><div class="fq-note">Touchez une part pour la colorier. Toutes les barres ont la même longueur : on compare directement.</div>`;
  const rows=$('.rows',bd),L=[];redraw=()=>L.forEach(R=>R.draw());
  const add=(d,n)=>{if(L.length>=4){L.shift().el.remove()}
   const sp=(k,lab)=>`<div class="fq-sp"><button data-s="${k}-">−</button><input class="${k}" inputmode="numeric"><button data-s="${k}+">+</button><small>${lab}</small></div>`;
   const R=fqRow(rows,d,n,{l:`<div class="fq-in fq-mi">${sp('n','coloriées')}<i></i>${sp('d','parts')}</div>`,r:`<div class="hid fq-x"></div><button class="x"><span class=ic-x></span></button>`,upd:R=>{const n=R.n(),d=R.d,r=R.el,dc=fqDec(n,d);$('input.n',r).value=n;$('input.d',r).value=d;
     $('.fq-x',r).innerHTML=fqF(n,d)+(n%d==0?` = ${n/d}`:'')+(n>d&&n%d?` = ${Math.floor(n/d)} + ${fqF(n%d,d)}`:'')+(dc&&dc.k&&dc.k<=3?` = ${fmt(dc.m/dc.p)}`:'')}});
   const r=R.el,D=()=>Math.max(1,Math.min(24,parse($('input.d',r).value)||1));
   const setN=n=>{n=Math.max(0,Math.min(R.d*4,n));const c=R.n();if(n==c)return;if(n<c){for(let i=R.on.length-1,k=c-n;i>=0&&k;i--)if(R.on[i]){R.on[i]=false;k--}while(R.on.length>R.d&&R.on.slice(-R.d).every(x=>!x))R.on.length-=R.d}
     else{for(let k=n-c;k;k--){let i=R.on.indexOf(false);if(i<0){R.on.push(...Array(R.d).fill(false));i=R.on.indexOf(false)}R.on[i]=true}}R.draw()};
   r.addEventListener('click',e=>{const s=e.target.closest('[data-s]')?.dataset.s;if(!s)return;if(s=='n+')setN(R.n()+1);if(s=='n-')setN(R.n()-1);if(s=='d+'||s=='d-'){const d=Math.max(1,Math.min(24,R.d+(s=='d+'?1:-1)));R.set(Math.min(R.n(),d*4),d)}});
   $('input.n',r).onchange=()=>{const v=parse($('input.n',r).value);isNaN(v)?R.draw():setN(v)};$('input.d',r).onchange=()=>R.set(Math.min(R.n(),D()*4),D());
   $('.x',r).onclick=()=>{L.splice(L.indexOf(R),1);r.remove()};L.push(R)};
  $('.add',bd).onclick=()=>add(4,0);$('.cl',bd).onclick=()=>{L.length=0;rows.innerHTML=''};
  $('.go',bd).onclick=()=>{const d=pick([2,3,4,5,6,8,10,12]);add(d,rnd(1,Math.random()<.25?d*2:d-1))};
  $('.rv',bd).onclick=()=>$$('.fq-x',bd).forEach(f=>f.classList.toggle('show'));add(4,3)}
 /* 2. Fractions égales */
 function mEq(md){bd.innerHTML=`<div class="row"><button class="pri ok"><span class=ic-check></span> Vérifier</button><button class="sol"><span class=ic-eye></span> Solution</button><button class="go"><span class=ic-dices></span> Nouveau modèle</button><span style="margin-left:auto;font-size:.8em">Modèle choisi :</span><input class="mf" style="width:4.5em" placeholder="ex. 2/3"><button class="mok">OK</button></div><div class="fq-mod"></div><div class="fq-note">Colorie chaque bande pour obtenir une fraction égale au modèle.</div><div class="rows"></div>`;
  let d,n;if(md){[n,d]=md}else{d=pick([2,3,4,5,6]);n=rnd(1,d-1)}
  const ms=[2,3,4,5,6,8,10].filter(m=>d*m<=24),mm=shuffle(ms).slice(0,3).sort((a,b)=>a-b);
  const Mo=fqRow($('.fq-mod',bd),d,n,{lock:1,l:`<div class="fq-lab">${fqF(n,d,'fq-big')}</div>`,r:'<b class="fq-ml">modèle</b>'});
  const L=mm.map(m=>fqRow($('.rows',bd),d*m,0,{l:'<div class="fq-lab"></div>',r:'<span class="fq-st"></span>',upd:R=>{$('.fq-lab',R.el).innerHTML=`<span class="fq-eq">=</span>`+fqF(R.n(),R.d);$('.fq-st',R.el).innerHTML='';R.el.classList.remove('fq-good','fq-bad')}}));
  redraw=()=>[Mo,...L].forEach(R=>R.draw());
  $('.ok',bd).onclick=()=>L.forEach(R=>{const g=R.n()*d==n*R.d;R.el.classList.toggle('fq-good',g);R.el.classList.toggle('fq-bad',!g);$('.fq-st',R.el).innerHTML=g?'<span class=ic-ok></span>':'<span class=ic-ko></span>'});
  $('.sol',bd).onclick=()=>{L.forEach(R=>R.set(n*R.d/d));$('.ok',bd).click()};$('.go',bd).onclick=()=>mEq();
  $('.mok',bd).onclick=()=>{const m=$('.mf',bd).value.match(/(\d+)\s*\/\s*(\d+)/);if(m&&+m[2]>=2&&+m[2]<=12&&+m[1]<=+m[2])mEq([+m[1],+m[2]]);else toast('Modèle : une fraction inférieure ou égale à 1, dénominateur de 2 à 12')}}
 /* 3. Écrire la fraction */
 let sc=[0,0];
 function mWrite(){bd.innerHTML=`<div class="row"><select class="lv"><option value="1">fractions inférieures à 1</option><option value="2">jusqu'à 3 unités</option><option value="3">dixièmes et centièmes</option></select><button class="pri go"><span class=ic-dices></span> Nouvelle</button><span class="fq-sc"></span></div>
  <div class="fq-qt"></div><div class="fq-q"><div class="fq-rp"></div><div class="fq-in fq-big2"><input class="a" inputmode="numeric" autocomplete="off"><i></i><input class="c" inputmode="numeric" autocomplete="off"></div><div class="kpw"></div></div>
  <div class="row center"><button class="pri ok"><span class=ic-check></span> Vérifier</button><button class="sol"><span class=ic-eye></span> Solution</button></div><div class="fq-msg"></div>`;
  $('.lv',bd).value=store.get('frlv','1');let Q=null,sel=$('input.a',bd),done=false;
  const sco=()=>$('.fq-sc',bd).textContent=sc[1]?`Réussies : ${sc[0]} / ${sc[1]}`:'';
  const selI=i=>{sel=i;$$('.fq-big2 input',bd).forEach(x=>x.classList.toggle('sel',x==i))};
  $$('.fq-big2 input',bd).forEach(i=>i.onfocus=()=>selI(i));
  $('.kpw',bd).appendChild(keypad(k=>{if(k=='del')sel.value=sel.value.slice(0,-1);else if(sel.value.length<3)sel.value+=k;if(sel.classList.contains('a')&&sel.value.length>=String(Q.d).length&&k!='del'&&!$('input.c',bd).value)selI($('input.c',bd))}));
  const go=()=>{const lv=$('.lv',bd).value;store.set('frlv',lv);let d,n,t=sh.value;
   if(lv=='3'){d=pick([10,10,100]);n=rnd(1,d-1);const ok=d==10?['b','c','r','l','j']:['r'];if(!ok.includes(t))t=pick(ok)}
   else{d=pick(lv=='1'?[2,3,4,5,6,8,10]:[2,3,4,5,6,8]);n=lv=='1'?rnd(1,d-1):rnd(d+1,3*d-1);if(n%d==0)n++;if(t=='x')t=pick(lv=='1'?['b','c','r','j','l']:['b','c','r','l']);if(t=='j'&&n>d)t='b'}
   Q={n,d,t};done=false;$('.fq-qt',bd).textContent=t=='l'?'Quelle fraction repère le point rouge ?':t=='j'?'Quelle fraction des jetons est coloriée ?':n>d?'Quelle fraction est coloriée ? (chaque figure est une unité)':'Quelle fraction de la figure est coloriée ?';
   $('.fq-rp',bd).innerHTML=fqRep(t,d,fqOn(n,d,true),{wb:n>d?12:18,wc:n>d?6:9,hr:d==100?11:8,wl:30});$$('.fq-big2 input',bd).forEach(i=>{i.value='';i.classList.remove('ok','bad')});$('.fq-msg',bd).innerHTML='';selI($('input.a',bd))};
  $('.ok',bd).onclick=()=>{if(!Q)return;const a=parse($('input.a',bd).value),c=parse($('input.c',bd).value),m=$('.fq-msg',bd);if(isNaN(a)||isNaN(c)||!c){m.innerHTML='<span class="fq-ko">Écris le numérateur et le dénominateur.</span>';return}
   const ex=a==Q.n&&c==Q.d,eq=!ex&&a*Q.d==Q.n*c,g=ex||eq;if(!done){sc[1]++;if(g)sc[0]++;done=true;sco()}
   $$('.fq-big2 input',bd).forEach(i=>{i.classList.toggle('ok',g);i.classList.toggle('bad',!g)});
   m.innerHTML=ex?`<span class="fq-ok"><span class=ic-ok></span> Bravo !</span> ${fqTxt(Q.n,Q.d)}`:eq?`<span class="fq-ok"><span class=ic-ok></span> Juste :</span> ${fqF(a,c)} = ${fqF(Q.n,Q.d)}`:`<span class="fq-ko"><span class=ic-ko></span> Pas encore.</span> ${Q.t=='l'?'Compte en combien de parts chaque unité est partagée.':'Compte les parts en tout, puis les parts coloriées.'}`};
  $('.sol',bd).onclick=()=>{if(!Q)return;$('input.a',bd).value=Q.n;$('input.c',bd).value=Q.d;$('.fq-msg',bd).innerHTML=`${fqF(Q.n,Q.d)} : ${fqTxt(Q.n,Q.d)}`};
  $('.go',bd).onclick=go;redraw=go;sco();go()}
 /* 4. Toutes les écritures */
 function mAll(){bd.innerHTML=`<div class="row center"><div class="fq-in fq-big2 fq-mid"><input class="a" inputmode="numeric" value="${store.get('frall',[3,4])[0]}"><i></i><input class="c" inputmode="numeric" value="${store.get('frall',[3,4])[1]}"></div><button class="go"><span class=ic-dices></span> Au hasard</button><button class="hd"><span class=ic-eye-off></span> Tout masquer</button></div><div class="row center"><span class="fq-note">Touchez les parts pour colorier, une graduation pour placer le point.</span><button class="pri vf"><span class=ic-check></span> Vérifier</button><button class="so"><span class=ic-eye></span> Solution</button><button class="ef"><span class=ic-eraser></span> Effacer</button></div><div class="fq-reps"></div><div class="fq-cards"></div>`;
  let hidden=false,F=[],N=-1,D=0,K=1,tm;const reps=$('.fq-reps',bd);
  const rend=f=>{f.el.classList.remove('fq-good','fq-bad');$('div',f.el).innerHTML=fqRep(f.t,D,f.on,{...f.o,click:1,pt:f.t!='l'||f.p})};
  const clr=()=>F.forEach(f=>{f.on=Array(K*D).fill(false);f.p=false;rend(f)});
  reps.onclick=e=>{const fe=e.target.closest('[data-f]');if(!fe)return;const f=F[fe.dataset.f],ds=e.target.dataset||{};if(ds.i!=null)f.on[ds.i]=!f.on[ds.i];else if(ds.t!=null){f.on=Array.from({length:K*D},(_,i)=>i<+ds.t);f.p=true}else return;rend(f)};
  $('.vf',bd).onclick=()=>F.forEach(f=>{const g=f.on.filter(Boolean).length==N&&(f.t!='l'||f.p);f.el.classList.toggle('fq-good',g);f.el.classList.toggle('fq-bad',!g)});
  $('.so',bd).onclick=()=>F.forEach(f=>{f.on=Array.from({length:K*D},(_,i)=>i<N);f.p=true;rend(f)});$('.ef',bd).onclick=clr;
  const show=quiet=>{const n=parse($('input.a',bd).value),d=parse($('input.c',bd).value);if(isNaN(n)||isNaN(d)||d<1||d>1000||n>9999){if(!quiet)toast('Numérateur jusqu\'à 9 999, dénominateur de 1 à 1 000');return}
   if(n==N&&d==D)return;store.set('frall',[n,d]);const k=Math.max(1,Math.ceil(n/d)),q=Math.floor(n/d),r=n%d,g=fqG(n,d)||1,dc=fqDec(n,d),T2=[];N=n;D=d;K=k;
   if(k<=4&&d<=100){const wb=k>2?6.5:k>1?8.5:12;
    if(d<=24)T2.push(['b','barres',{wb}],['c','disques',{wc:k>2?3.2:k>1?4:5}]);
    if(fqGrid(d)[0]>1)T2.push(['r','rectangles',{hr:d==100?6:4}]);
    if(n<=d&&d<=24)T2.push(['j','jetons',{}]);
    T2.push(['l','droite graduée',{wl:k>1?22:18}])}
   else if(n/d<=10&&d<=20)T2.push(['l','droite graduée',{wl:30}]);
   F=T2.map(([t,l,o])=>({t,l,o}));reps.innerHTML=F.map((f,i)=>`<figure data-f="${i}"><div></div><figcaption>${f.l}</figcaption></figure>`).join('')||'<div class="fq-note">Pas de représentation lisible pour cette fraction.</div>';
   F.forEach((f,i)=>f.el=reps.children[i]);clr();
   const C=[['En lettres',fqTxt(n,d)]];
   const dOK=[2,4,5,10,100,1000].includes(d);
   if(dc&&dc.k&&dOK){const isP=dc.p==d;C.push(['Fraction décimale',isP?`${fqF(n,d)} est déjà une fraction décimale`:`${fqF(n,d)} = ${fqF(dc.m,dc.p)}<br><small>${fqTxt(dc.m,dc.p)}</small>`]);
    const x=dc.m/dc.p;C.push(['Nombre décimal',`${fqF(n,d)} = <b>${fmt(x)}</b><br><small>${lettres(x)}</small>`]);
    if(dc.k<=3){const ds=String(dc.m%dc.p).padStart(dc.k,'0'),Q=Math.floor(x),P=[];if(Q)P.push(fmt(Q));[...ds].forEach((c,j)=>{if(+c)P.push(fqF(c,10**(j+1)))});if(P.length>1)C.push(['Décomposition décimale',`${fmt(x)} = ${P.join(' + ')}`])}}
   else if(dc&&!dc.k)C.push(['Nombre entier',`${fqF(n,d)} = <b>${fmt(n/d)}</b>`]);
   if(n>d&&r)C.push(['Entier + fraction',`${fqF(n,d)} = ${q} + ${fqF(r,d)}<br><small>${fqF(n,d)} = ${fqF(q*d,d)} + ${fqF(r,d)}</small>`]);
   C.push(['Comparaison à 1',n<d?`${fqF(n,d)} &lt; 1 : il manque ${fqF(d-n,d)} pour faire 1`:n==d?`${fqF(n,d)} = 1`:`${fqF(n,d)} &gt; 1`]);
   if(r&&d>1)C.push(['Encadrement entre deux entiers',`${q} &lt; ${fqF(n,d)} &lt; ${q+1}`]);
   if(n>=1&&d>1)C.push(['Avec des fractions unitaires',n<=8?Array(n).fill(fqF(1,d)).join(' + '):`${n} × ${fqF(1,d)}`]);
   const E=[];if(g>1)E.push(fqF(n/g,d/g));const ms=[2,3,4,5,10].filter(m=>d*m<=60).slice(0,g>1?3:4);if(dOK&&100%d==0&&d<100)ms.push(100/d);if(d==10||d==100)ms.push(1000/d);[...new Set(ms)].sort((a,b)=>a-b).forEach(m=>E.push(fqF(n*m,d*m)));if(d>1)C.push(['Fractions égales',`${fqF(n,d)} = ${E.join(' = ')}`+(g>1?`<br><small>la plus simple : ${fqF(n/g,d/g)}</small>`:'')]);
   $('.fq-cards',bd).innerHTML=C.map(([l,a])=>`<div class="card"><b>${l}</b><div class="hid ans${hidden?'':' show'}">${a}</div></div>`).join('');$$('.fq-cards .card',bd).forEach(c=>c.onclick=()=>$('.hid',c).classList.toggle('show'))};
  $$('.fq-big2 input',bd).forEach(i=>{i.onchange=()=>show();i.oninput=()=>{clearTimeout(tm);tm=setTimeout(()=>show(1),500)}});
  $('.go',bd).onclick=()=>{const d=pick([2,3,4,5,6,8,10,12,100]),n=rnd(1,Math.random()<.3?d*3:d-1);$('input.a',bd).value=n;$('input.c',bd).value=d;show()};
  $('.hd',bd).onclick=e=>{hidden=!hidden;e.currentTarget.innerHTML=hidden?'<span class=ic-eye></span> Tout montrer':'<span class=ic-eye-off></span> Tout masquer';$$('.fq-cards .hid',bd).forEach(h=>h.classList.toggle('show',!hidden))};
  redraw=()=>{};show()}
 const setM=m=>{store.set('frmode',m);sh.options[0].hidden=m!='w';if(m!='w'&&sh.value=='x')sh.value='b';$$('.fq-tb [data-m]',b).forEach(x=>x.classList.toggle('on',x.dataset.m==m));sh.style.visibility=m=='a'?'hidden':'';({m:mManip,e:mEq,w:mWrite,a:mAll})[m]()};
 $('.fq-tb',b).onclick=e=>{const x=e.target.closest('[data-m]');if(x)setM(x.dataset.m)};
 sh.value=store.get('frsh','b');sh.onchange=()=>{store.set('frsh',sh.value);redraw()};setM(store.get('frmode','m'))}});

T('ndj',{t:'Nombre du jour',i:'<span class=ic-star></span>',c:'ma',w:1040,h:720,init(b){
 b.innerHTML=`<div class="row"><select class="ty"><option value="3">entier (3 chiffres)</option><option value="5" selected>entier (4 à 6 chiffres)</option><option value="d">décimal</option></select><button class="pri go"><span class=ic-dices></span> Nouveau</button><input class="v" style="width:8em" placeholder="mon nombre"><button class="ok">OK</button><button class="all">Tout afficher</button></div><div class="huge nb" style="font-size:4em;margin:.2em 0"></div><div class="vrw"></div><div class="grpcards out" style="grid-template-columns:repeat(auto-fill,minmax(13em,1fr))"></div>`;
 let NX=0,cs=null;const ns=t=>String(t).split(/<|;|\bet\b|—|–|-/).map(numV).filter(y=>!isNaN(y));
 const vr=vrf({extra:['+','×','<'],check:t=>{if(!cs)return'Touche d\'abord une carte.';if(!String(t).trim())return;const k=cs._t,x=NX,I=Math.floor(x);
  if(k=='lt')return lettresOk(x,t);if(k=='pi')return nrmL(t)==(x%2?'impair':'pair');
  if(k=='dec'){const y=numV(t);return isNaN(y)?'Écris une somme (ex. 3 × 1 000 + 4 × 100 + 5).':{ok:eqV(y,x)&&/[+]/.test(t),msg:eqV(y,x)&&!/[+]/.test(t)?'Décompose avec des +.':''}}
  if(k=='enc'||k=='ecc'){const a=ns(t).filter(y=>!eqV(y,x));const lo=k=='enc'?I:Math.floor(x/100)*100,hi=k=='enc'?I+1:lo+100;return a.length==2&&eqV(Math.min(...a),lo)&&eqV(Math.max(...a),hi)}
  if(k=='sp'){const a=ns(t);return a.length==2&&a.some(y=>eqV(y,x-1))&&a.some(y=>eqV(y,x+1))}
  const y=numV(t);return isNaN(y)?'Nombre non reconnu.':eqV(y,cs._v)},after:ok=>{cs.classList.toggle('vok',ok);cs.classList.toggle('vko',!ok);if(ok)$('.hid',cs).classList.add('show')}});
 $('.vrw',b).appendChild(vr);
 const sel=c=>{cs=c;$$('.out .card',b).forEach(y=>y.classList.toggle('vsel',y==c));vr.reset();vr.lab(c._l+' :');const tx=c._t=='lt'||c._t=='pi';vr.keys(tx?'txt':'num',tx?null:['+','×','<']);vr.inp.style.width=tx||c._t=='dec'||c._t=='enc'||c._t=='ecc'||c._t=='sp'?'16em':'';vr.inp.placeholder={enc:'ex. 3 < 3,5 < 4',ecc:'ex. 400 < 456 < 500',sp:'ex. 99 < 101',dec:'ex. 4 × 100 + 5 × 10 + 6'}[c._t]||''};
 const set=x=>{$('.nb',b).textContent=fmt(x);const dc=ndec(x),[d1,d2]=decompo(x),I=Math.floor(x);const it=[['En lettres',lettres(x)],['Décomposition',d1+'<br>'+d2],['Double',fmt(R6(x*2))],['Moitié',fmt(R6(x/2))],['× 10',fmt(R6(x*10))],['× 100',fmt(R6(x*100))],[': 10',fmt(R6(x/10))]];
  if(dc){it.push(['Partie entière',fmt(I)],['Arrondi à l\'unité',fmt(Math.round(x))],['Encadrement entre deux entiers',`${fmt(I)} &lt; ${fmt(x)} &lt; ${fmt(I+1)}`])}
  else{it.push(['Pair ou impair ?',x%2?'impair':'pair'],['Nombre de dizaines',fmt(Math.floor(x/10))],['Nombre de centaines',fmt(Math.floor(x/100))],['Encadrement à la centaine',`${fmt(Math.floor(x/100)*100)} &lt; ${fmt(x)} &lt; ${fmt(Math.floor(x/100)*100+100)}`],['Successeur / prédécesseur',`${fmt(x-1)} — ${fmt(x+1)}`])}
  NX=x;const TY={'En lettres':'lt','Décomposition':'dec','Pair ou impair ?':'pi','Encadrement entre deux entiers':'enc','Encadrement à la centaine':'ecc','Successeur / prédécesseur':'sp'},VA={'Double':x*2,'Moitié':x/2,'× 10':x*10,'× 100':x*100,': 10':x/10,'Partie entière':I,'Arrondi à l\'unité':Math.round(x),'Nombre de dizaines':Math.floor(x/10),'Nombre de centaines':Math.floor(x/100)};
  $('.out',b).innerHTML=it.map(([l,a])=>`<div class="card"><b>${l}</b><div class="hid ans">${a}</div></div>`).join('');$$('.out .card',b).forEach((c,k)=>{const l=it[k][0];c._l=l;c._t=TY[l]||'n';c._v=R6(VA[l]??NaN);c.onclick=()=>sel(c);c.ondblclick=()=>$('.hid',c).classList.toggle('show')});sel($('.out .card',b))};
 $('.go',b).onclick=()=>{const t=$('.ty',b).value;set(t=='d'?rN(rnd(1,3),rnd(1,2)):rN(t=='3'?3:rnd(4,6),0))};$('.ok',b).onclick=()=>{const v=parseN($('.v',b).value);if(!isNaN(v)&&v>=0&&v<1e9)set(v)};
 $('.all',b).onclick=()=>$$('.out .hid',b).forEach(h=>h.classList.add('show'));$('.go',b).click()}});

/* ================= GÉOMÉTRIE ================= */
const SVGNS='http://www.w3.org/2000/svg';
function dragSvg(svg,g,st){const P=e=>{const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(svg.getScreenCTM().inverse())};
 const ap=()=>g.setAttribute('transform',`translate(${st.x} ${st.y}) rotate(${st.r})${st.s?` scale(${st.s})`:''}`);ap();
 g.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();g.setPointerCapture(e.pointerId);const p0=P(e),rot=e.target.classList.contains('rot'),x0=st.x,y0=st.y,r0=st.r,a0=Math.atan2(p0.y-st.y,p0.x-st.x)*180/Math.PI;
  const mv=ev=>{const p=P(ev);if(rot)st.r=r0+Math.atan2(p.y-st.y,p.x-st.x)*180/Math.PI-a0;else{st.x=x0+p.x-p0.x;st.y=y0+p.y-p0.y}ap()};
  const up=()=>{g.removeEventListener('pointermove',mv);g.removeEventListener('pointerup',up)};g.addEventListener('pointermove',mv);g.addEventListener('pointerup',up)})}
const LET=['ABCDEFGH','EFGHIJKL','MNOPQRST','RSTUVWXY','IJKLMNOP'];
const D2R=Math.PI/180,dir=(t,L=1)=>[L*Math.cos(t),-L*Math.sin(t)],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],len=a=>Math.hypot(a[0],a[1]),unit=a=>{const l=len(a)||1;return[a[0]/l,a[1]/l]},mul=(a,k)=>[a[0]*k,a[1]*k];
const angAt=(P,A,B)=>{const u=unit(sub(A,P)),v=unit(sub(B,P));return Math.acos(Math.max(-1,Math.min(1,u[0]*v[0]+u[1]*v[1])))/D2R};
function conv(n,irr){for(let k=0;k<60;k++){const a=[];for(let i=0;i<n;i++)a.push(i/n*2*Math.PI+(irr?(Math.random()-.5)*(2*Math.PI/n)*.7:0));const p=a.map(t=>{const r=irr?.65+Math.random()*.55:1;return[r*Math.cos(t),r*Math.sin(t)]});
 if(!irr||p.every((q,i)=>{const a2=p[(i+1)%n],b2=p[(i+2)%n];return(a2[0]-q[0])*(b2[1]-a2[1])-(a2[1]-q[1])*(b2[0]-a2[0])>0}))return p}return conv(n,false)}
const sides=p=>p.map((q,i)=>len(sub(p[(i+1)%p.length],q)));
const noSpecial=p=>{const s=sides(p);for(let i=0;i<s.length;i++)for(let j=i+1;j<s.length;j++)if(Math.abs(s[i]-s[j])/Math.max(s[i],s[j])<.08)return false;return p.every((q,i)=>Math.abs(angAt(q,p[(i+p.length-1)%p.length],p[(i+1)%p.length])-90)>8)};
const until=(f,ok)=>{for(let k=0;k<80;k++){const p=f();if(ok(p))return p}return f()};
const PT={
 'triangle quelconque':[()=>until(()=>conv(3,1),noSpecial),'3 côtés de longueurs différentes, pas d\'angle droit'],
 'triangle rectangle':[()=>{const a=rnd(3,7),c=rnd(2,6);return[[0,0],[a,0],[0,c]]},'1 angle droit'],
 'triangle isocèle':[()=>{const a=rnd(2,4),h=pick([rnd(2,3),rnd(5,8)]);return[[-a,0],[a,0],[0,h]]},'2 côtés de même longueur'],
 'triangle équilatéral':[()=>conv(3,0),'3 côtés de même longueur'],
 'carré':[()=>conv(4,0),'4 côtés de même longueur et 4 angles droits'],
 'rectangle':[()=>{const w=rnd(5,8),h=rnd(2,4);return[[0,0],[w,0],[w,h],[0,h]]},'côtés opposés de même longueur et 4 angles droits'],
 'losange':[()=>{const a=rnd(3,5),b=rnd(1,2)+.5;return[[-a,0],[0,-b],[a,0],[0,b]]},'4 côtés de même longueur'],
 'parallélogramme':[()=>{const w=rnd(4,7),h=rnd(2,3),s=rnd(1,3);return[[0,0],[w,0],[w+s,h],[s,h]]},'côtés opposés parallèles et de même longueur'],
 'quadrilatère quelconque':[()=>until(()=>conv(4,1),noSpecial),'4 côtés, sans propriété particulière'],
 'pentagone régulier':[()=>conv(5,0),'5 côtés de même longueur'],'hexagone régulier':[()=>conv(6,0),'6 côtés de même longueur'],'octogone régulier':[()=>conv(8,0),'8 côtés de même longueur'],
 'pentagone':[()=>conv(5,1),'5 côtés'],'hexagone':[()=>conv(6,1),'6 côtés']};
function fitPts(p,rot,W,H,m){const t=rot*D2R,q=p.map(([x,y])=>[x*Math.cos(t)-y*Math.sin(t),-(x*Math.sin(t)+y*Math.cos(t))]);const xs=q.map(a=>a[0]),ys=q.map(a=>a[1]),x0=Math.min(...xs),y0=Math.min(...ys),w=Math.max(...xs)-x0||1,h=Math.max(...ys)-y0||1,s=Math.min((W-2*m)/w,(H-2*m)/h);
 return q.map(([x,y])=>[(W-w*s)/2+(x-x0)*s,(H-h*s)/2+(y-y0)*s])}
function codage(p){let h='';const n=p.length,s=sides(p),grp=[];s.forEach((l,i)=>{if(grp.some(g=>g.includes(i)))return;const g=[i];s.forEach((m,j)=>{if(j>i&&Math.abs(l-m)/l<.02)g.push(j)});if(g.length>1)grp.push(g)});
 if(grp.length==1&&grp[0].length==n&&n>4)return h;
 grp.forEach((g,k)=>g.forEach(i=>{const A=p[i],B=p[(i+1)%n],M=mul(add(A,B),.5),d=unit(sub(B,A)),nn=[-d[1],d[0]];for(let t=0;t<=k;t++){const o=(t-k/2)*7,C=add(M,mul(d,o));h+=`<line x1="${C[0]+nn[0]*9}" y1="${C[1]+nn[1]*9}" x2="${C[0]-nn[0]*9}" y2="${C[1]-nn[1]*9}" stroke="#c62828" stroke-width="3"/>`}}));
 p.forEach((P,i)=>{const A=p[(i+n-1)%n],B=p[(i+1)%n];if(Math.abs(angAt(P,A,B)-90)<1.5){const u=mul(unit(sub(A,P)),16),v=mul(unit(sub(B,P)),16);h+=`<path d="M${add(P,u)} L${add(add(P,u),v)} L${add(P,v)}" fill="none" stroke="#1565c0" stroke-width="2.5"/>`}});return h}
function labels(p,L){const c=mul(p.reduce((a,b)=>add(a,b),[0,0]),1/p.length);return p.map((P,i)=>{const o=add(P,mul(unit(sub(P,c)),24));return`<text x="${o[0]}" y="${o[1]+9}" text-anchor="middle" font-size="26" font-weight="700">${L[i]}</text>`}).join('')}
const GRID=`<defs><pattern id="gq" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#cfd8e3"/></pattern></defs>`;

T('polygones',{t:'Polygones',i:'<span class=ic-pentagon></span>',c:'ge',w:900,h:620,init(b){b.style.cssText='display:flex;flex-direction:column';
 b.innerHTML=`<div class="row"><select class="ty"><option value="">au hasard</option>${Object.keys(PT).map(k=>`<option>${k}</option>`).join('')}</select><button class="pri go"><span class=ic-dices></span> Générer</button><button class="rv"><span class=ic-check></span> Nom</button>${chk('nm','sommets nommés',1)}${chk('cd','codage',1)}${chk('dg','diagonales',0)}${chk('qd','quadrillage',0)}${chk('rt','orientation libre',1)}</div>
 <div style="flex:1;min-height:0"><svg viewBox="0 0 700 420" class="sv" style="width:100%;height:100%" font-family="Hyperlegible,Verdana,sans-serif"></svg></div><div class="vrw"></div><div class="big hid nm2" style="font-size:1.6em"></div><div class="hid pr center" style="font-size:1em"></div>`;
 let cur=null;const vr=vrf({check:c=>c==null?undefined:c==cur.k,after:(ok,c)=>{if(ok)$$('.hid',b).forEach(x=>x.classList.add('show'));else $$('.vrf-ch',vr).forEach(x=>{if(x.dataset.ch==c)x.classList.add('ko')})}});vr.lab('C\'est un…');$('.vrw',b).appendChild(vr);const draw=()=>{if(!cur)return;const o=k=>$(`[data-k=${k}]`,b).checked,p=cur.p,n=p.length;let h=GRID+(o('qd')?'<rect width="700" height="420" fill="url(#gq)"/>':'');
  if(o('dg')&&n>3)for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)if(!(i==0&&j==n-1))h+=`<line x1="${p[i][0]}" y1="${p[i][1]}" x2="${p[j][0]}" y2="${p[j][1]}" stroke="#8e24aa" stroke-width="2" stroke-dasharray="8 6"/>`;
  h+=`<polygon points="${p.map(q=>q.join(',')).join(' ')}" fill="rgba(255,193,7,.25)" stroke="#1d2433" stroke-width="4" stroke-linejoin="round"/>`;if(o('cd'))h+=codage(p);if(o('nm'))h+=labels(p,cur.L);
  $('.sv',b).innerHTML=h};
 const go=()=>{const k=$('.ty',b).value||pick(Object.keys(PT)),[f,pr]=PT[k];const raw=f();cur={k,pr,L:pick(LET),p:fitPts(raw,$('[data-k=rt]',b).checked?rnd(0,359):0,700,420,50)};
  $('.nm2',b).textContent=k[0].toUpperCase()+k.slice(1);$('.pr',b).textContent=pr;$$('.hid',b).forEach(x=>x.classList.remove('show'));
  vr.choices(shuffle([k,...shuffle(Object.keys(PT).filter(x=>x!=k)).slice(0,3)]));vr.reset();draw()};
 b.addEventListener('change',e=>{if(e.target.dataset.k)draw()});$('.go',b).onclick=go;$('.rv',b).onclick=()=>$$('.hid',b).forEach(x=>x.classList.toggle('show'));go()}});

T('angles',{t:'Angles',i:'<span class=ic-triangle-right></span>',c:'ge',w:960,h:640,init(b){b.style.cssText='display:flex;flex-direction:column';
 b.innerHTML=`<div class="row"><select class="md"><option value="nat">Aigu, droit ou obtus ?</option><option value="nom">Nommer un angle</option><option value="cmp">Comparer des angles</option><option value="fig">Angles d'un polygone</option></select><button class="pri go"><span class=ic-dices></span> Nouveau</button><button class="rv"><span class=ic-check></span> Correction</button><button class="eq"><span class=ic-triangle-right></span> Équerre</button><button class="gbt"><span class=ic-pentagon></span> Gabarit</button></div>
 <div class="big q" style="font-size:1.3em"></div><div style="flex:1;min-height:0"><svg viewBox="0 0 900 460" class="sv" font-family="Hyperlegible,Verdana,sans-serif" style="touch-action:none;width:100%;height:100%"><g class="fg"></g><g class="tl"></g></svg></div><div class="big hid ans r" style="font-size:1.5em"></div>`;
 const svg=$('.sv',b),fg=$('.fg',b),tl=$('.tl',b);let A0=null;
 const NAT=a=>Math.abs(a-90)<1.5?'droit':a<90?'aigu':'obtus';
 const hat=s=>`<span class="hat">${s}</span>`;
 const arc=(V,t0,a,r,col)=>{const P1=add(V,dir(t0,r)),P2=add(V,dir(t0+a,r));return`<path d="M${P1} A${r} ${r} 0 0 0 ${P2}" fill="none" stroke="${col}" stroke-width="3"/>`};
 const sq=(V,t0,col)=>{const u=dir(t0,18),v=dir(t0+Math.PI/2,18);return`<path d="M${add(V,u)} L${add(add(V,u),v)} L${add(V,v)}" fill="none" stroke="${col}" stroke-width="3"/>`};
 const pt=(P,nm,c)=>{const o=add(P,mul(unit(sub(P,c)),26));return`<path d="M${P[0]-6},${P[1]-6}L${P[0]+6},${P[1]+6}M${P[0]-6},${P[1]+6}L${P[0]+6},${P[1]-6}" stroke="#1d2433" stroke-width="2.5"/><text x="${o[0]}" y="${o[1]+9}" text-anchor="middle" font-size="28" font-weight="700">${nm}</text>`};
 const ray=(V,P)=>`<line x1="${V[0]}" y1="${V[1]}" x2="${P[0]}" y2="${P[1]}" stroke="#1d2433" stroke-width="4" stroke-linecap="round"/>`;
 function one(V,t0,a,L1,L2,nm,showSq){const A=add(V,dir(t0,L1)),C=add(V,dir(t0+a,L2)),c=add(V,dir(t0+a/2,-40));let h=ray(V,A)+ray(V,C)+arc(V,t0,a,38,'#ef6c00');if(nm)h+=pt(A,nm[0],V)+pt(C,nm[2],V)+pt(V,nm[1],add(V,dir(t0+a/2,30)));if(showSq)h+=`<g class="hid">${sq(V,t0,'#1565c0')}</g>`;return h}
 const go=()=>{const m=$('.md',b).value;tl.innerHTML='';$('.r',b).classList.remove('show');let q='',r='',h='';
  if(m=='nat'){const a=pick([rnd(20,75),90,rnd(105,160)]),t0=rnd(0,359)*D2R,L=pick(LET),nm=[L[0],L[1],L[2]];A0=a;h=one([450,250],t0,a*D2R,rnd(150,210),rnd(150,210),nm,a==90);q=`L'angle ${hat(nm.join(''))} est-il aigu, droit ou obtus ?`;r=`angle ${NAT(a)}`}
  if(m=='nom'){const p=fitPts(until(()=>conv(3,1),noSpecial),rnd(0,359),900,460,70),L=pick(LET),i=rnd(0,2),P=p[i],A=p[(i+2)%3],B=p[(i+1)%3];
   const t1=Math.atan2(-(A[1]-P[1]),A[0]-P[0]),t2=Math.atan2(-(B[1]-P[1]),B[0]-P[0]);let a=t2-t1;while(a<0)a+=2*Math.PI;const[ts,aa]=a<Math.PI?[t1,a]:[t2,2*Math.PI-a];
   h=`<polygon points="${p.map(x=>x.join(',')).join(' ')}" fill="none" stroke="#1d2433" stroke-width="4"/>`+arc(P,ts,aa,40,'#ef6c00')+labels(p,L);A0=angAt(P,A,B);
   const n1=L[(i+2)%3]+L[i]+L[(i+1)%3];q='Comment nomme-t-on l\'angle marqué en orange ?';r=`${hat(n1)} ou ${hat([...n1].reverse().join(''))} — sommet ${L[i]}`}
  if(m=='cmp'){let as;do{as=[rnd(25,160),rnd(25,160),rnd(25,160)].sort((x,y)=>x-y)}while(as[1]-as[0]<15||as[2]-as[1]<15);const sh=shuffle([0,1,2]),Ls=[[95,170],[150,200],[200,240]];
   sh.forEach((k,i)=>{const a=as[k],t0=rnd(0,40)*D2R,Lr=Ls[2-k][Math.random()<.5?0:1];h+=one([90+i*290,330],t0,a*D2R,Lr*.9,Lr,null,false)+`<text x="${80+i*290}" y="400" font-size="34" font-weight="700" fill="#6a4c93">${'①②③'[i]}</text>`});
   A0=as[sh[0]];const ord=[0,1,2].sort((x,y)=>as[sh[x]]-as[sh[y]]).map(i=>'①②③'[i]);q='Range ces angles du plus petit au plus grand.';r=ord.join(' &lt; ')+' <span style="font-size:.6em">(la longueur des côtés ne compte pas)</span>'}
  if(m=='fig'){const w=rnd(5,8),hh=rnd(3,4),k=rnd(1,3);const raw=pick([[[0,0],[w,0],[w-k,hh],[0,hh]],until(()=>conv(4,1),noSpecial),[[0,0],[w,0],[w,hh],[0,hh]]]);const p=fitPts(raw,rnd(0,359),900,460,70),L=pick(LET),n=p.length;
   h=`<polygon points="${p.map(x=>x.join(',')).join(' ')}" fill="rgba(255,193,7,.15)" stroke="#1d2433" stroke-width="4"/>`+labels(p,L);const res=[];
   p.forEach((P,i)=>{const A=p[(i+n-1)%n],B=p[(i+1)%n],t1=Math.atan2(-(A[1]-P[1]),A[0]-P[0]),t2=Math.atan2(-(B[1]-P[1]),B[0]-P[0]);let a=t2-t1;while(a<0)a+=2*Math.PI;const[ts,aa]=a<Math.PI?[t1,a]:[t2,2*Math.PI-a];const deg=angAt(P,A,B);
    h+=arc(P,ts,aa,30,['#ef6c00','#2e7d32','#1565c0','#c62828'][i]);if(Math.abs(deg-90)<1.5)h+=`<g class="hid">${sq(P,ts,'#1565c0')}</g>`;res.push(`${hat(L[(i+n-1)%n]+L[i]+L[(i+1)%n])} ${NAT(deg)}`)});A0=angAt(p[0],p[n-1],p[1]);
   q='Quelle est la nature de chaque angle de ce quadrilatère ?';r=res.join(' · ')}
  fg.innerHTML=h;$('.q',b).innerHTML=q;$('.r',b).innerHTML=r;crop()};
 const crop=()=>{let bb;try{bb=fg.getBBox()}catch(e){return}if(!bb||!bb.width)return;const p=55,rr=svg.clientWidth&&svg.clientHeight?svg.clientWidth/svg.clientHeight:900/460;let x=bb.x-p,y=bb.y-p,W=Math.max(bb.width+2*p,420),H=Math.max(bb.height+2*p,240);x=bb.x+bb.width/2-W/2;y=bb.y+bb.height/2-H/2;
  if(W/H<rr){const n=H*rr;x-=(n-W)/2;W=n}else{const n=W/rr;y-=(n-H)/2;H=n}svg.setAttribute('viewBox',`${x} ${y} ${W} ${H}`)};
 const vb=()=>svg.viewBox.baseVal;new ResizeObserver(()=>crop()).observe(svg);
 $('.rv',b).onclick=()=>{$('.r',b).classList.toggle('show');$$('.fg .hid',b).forEach(x=>x.classList.toggle('show'))};
 $('.eq',b).onclick=()=>{const old=$('.eqr',tl);if(old){old.remove();return}const g=document.createElementNS(SVGNS,'g');g.classList.add('eqr');g.style.cursor='move';
  g.innerHTML=`<path d="M0,0 L230,0 L0,-150 Z" fill="rgba(255,193,7,.45)" stroke="#9a6b00" stroke-width="3"/><path d="M28,-28 L140,-28 L28,-101 Z" fill="#fff" fill-opacity=".6" stroke="#9a6b00" stroke-width="2"/><path d="M0,-16 L16,-16 L16,0" fill="none" stroke="#9a6b00" stroke-width="2"/><circle class="rot" cx="200" cy="-8" r="16" fill="#9a6b00"/><text x="200" y="-2" text-anchor="middle" fill="#fff" font-size="18" pointer-events="none"><span class=ic-rotate-cw></span></text>`;
  tl.appendChild(g);{const v=vb();dragSvg(svg,g,{x:v.x+v.width*.15,y:v.y+v.height*.9,r:0,s:v.width/900})}};
 $('.gbt',b).onclick=()=>{if(A0==null)return;const a=A0*D2R,g=document.createElementNS(SVGNS,'g');g.style.cursor='move';const P1=dir(0,150),P2=dir(a,150),H=dir(a/2,110);
  g.innerHTML=`<path d="M0,0 L${P1} A150 150 0 0 0 ${P2} Z" fill="rgba(30,102,208,.28)" stroke="#1e66d0" stroke-width="3"/><circle class="rot" cx="${H[0]}" cy="${H[1]}" r="16" fill="#1e66d0"/><text x="${H[0]}" y="${H[1]+6}" text-anchor="middle" fill="#fff" font-size="18" pointer-events="none"><span class=ic-rotate-cw></span></text><circle cx="0" cy="0" r="5" fill="#1e66d0"/>`;
  tl.appendChild(g);{const v=vb();dragSvg(svg,g,{x:v.x+v.width*.82,y:v.y+v.height*.3,r:0,s:v.width/900})}};
 $('.md',b).onchange=go;$('.go',b).onclick=go;go()}});

/* solides 3D */
function box3(a,c,e){const V=[];for(const x of[-a,a])for(const y of[-c,c])for(const z of[-e,e])V.push([x,y,z]);return{V,F:[[0,1,3,2],[4,5,7,6],[0,1,5,4],[2,3,7,6],[0,2,6,4],[1,3,7,5]]}}
function prism3(n,r,h){const V=[];for(let k=0;k<2;k++)for(let i=0;i<n;i++){const t=i/n*2*Math.PI+Math.PI/2;V.push([r*Math.cos(t),k?h/2:-h/2,r*Math.sin(t)])}const I=[...Array(n).keys()],F=[I,I.map(i=>i+n)];for(let i=0;i<n;i++)F.push([i,(i+1)%n,(i+1)%n+n,i+n]);return{V,F}}
function pyr3(n,r,h){const V=[];for(let i=0;i<n;i++){const t=i/n*2*Math.PI+Math.PI/4;V.push([r*Math.cos(t),-h/2,r*Math.sin(t)])}V.push([0,h/2,0]);const F=[[...Array(n).keys()]];for(let i=0;i<n;i++)F.push([i,(i+1)%n,n]);return{V,F}}
function cyl3(n,r,h,cone){const V=[],E=[];for(let i=0;i<n;i++){const t=i/n*2*Math.PI;V.push([r*Math.cos(t),-h/2,r*Math.sin(t)]);E.push([i,(i+1)%n])}const I=[...Array(n).keys()];
 if(cone){V.push([0,h/2,0]);const F=[I];for(let i=0;i<n;i++)F.push([i,(i+1)%n,n]);return{V,F,E,curved:new Set(F.map((_,k)=>k).filter(k=>k>0)),dots:[n]}}
 for(let i=0;i<n;i++){const t=i/n*2*Math.PI;V.push([r*Math.cos(t),h/2,r*Math.sin(t)]);E.push([i+n,(i+1)%n+n])}const F=[I,I.map(i=>i+n)];for(let i=0;i<n;i++)F.push([i,(i+1)%n,(i+1)%n+n,i+n]);return{V,F,E,curved:new Set(F.map((_,k)=>k).filter(k=>k>1)),dots:[]}}
function sph3(la,lo,r){const V=[],F=[];for(let i=0;i<=la;i++)for(let j=0;j<lo;j++){const p=i/la*Math.PI,t=j/lo*2*Math.PI;V.push([r*Math.sin(p)*Math.cos(t),r*Math.cos(p),r*Math.sin(p)*Math.sin(t)])}
 for(let i=0;i<la;i++)for(let j=0;j<lo;j++){const a=i*lo+j,b2=i*lo+(j+1)%lo,c=(i+1)*lo+(j+1)%lo,d=(i+1)*lo+j;F.push(i==0?[a,c,d]:i==la-1?[a,b2,c]:[a,b2,c,d])}return{V,F,E:[],curved:new Set(F.map((_,k)=>k)),dots:[]}}
const SOL={cube:['Cube',()=>box3(1,1,1),'6 faces (carrés), 12 arêtes, 8 sommets','#ffb74d'],pave:['Pavé droit',()=>box3(1.6,.9,.7),'6 faces (rectangles), 12 arêtes, 8 sommets','#81c784'],
 prt:['Prisme à base triangulaire',()=>prism3(3,1.1,1.8),'5 faces (2 triangles + 3 rectangles), 9 arêtes, 6 sommets','#64b5f6'],prh:['Prisme à base hexagonale',()=>prism3(6,1,1.6),'8 faces (2 hexagones + 6 rectangles), 18 arêtes, 12 sommets','#4dd0e1'],
 pyc:['Pyramide à base carrée',()=>pyr3(4,1.3,1.8),'5 faces (1 carré + 4 triangles), 8 arêtes, 5 sommets','#e57373'],pyt:['Pyramide à base triangulaire',()=>pyr3(3,1.3,1.8),'4 faces (triangles), 6 arêtes, 4 sommets','#ba68c8'],
 cyl:['Cylindre',()=>cyl3(40,1,2,false),'3 faces (2 disques + 1 face courbe), 2 arêtes courbes, 0 sommet','#90a4ae'],cone:['Cône',()=>cyl3(40,1.1,2,true),'2 faces (1 disque + 1 face courbe), 1 arête courbe, 1 sommet','#ffd54f'],
 boule:['Boule',()=>sph3(16,28,1.3),'1 face courbe, aucune arête, aucun sommet','#f06292']};
const R=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
const NETS={cube:()=>[[1,0],[0,1],[1,1],[2,1],[3,1],[1,2]].map(([x,y])=>R(x,y,1,1)),pave:()=>{const l=2,w=1,h=1.4;return[R(w,0,l,w),R(w,w,l,h),R(w,w+h,l,w),R(w,2*w+h,l,h),R(0,w,w,h),R(w+l,w,w,h)]},
 prt:()=>{const s=1.2,h=1.8,t=s*Math.sqrt(3)/2;return[R(0,t,s,h),R(s,t,s,h),R(2*s,t,s,h),[[s,t],[2*s,t],[1.5*s,0]],[[s,t+h],[2*s,t+h],[1.5*s,2*t+h]]]},
 pyc:()=>{const s=1.4,t=1.5;return[R(t,t,s,s),[[t,t],[t+s,t],[t+s/2,0]],[[t+s,t],[t+s,t+s],[2*t+s,t+s/2]],[[t,t+s],[t+s,t+s],[t+s/2,2*t+s]],[[t,t],[t,t+s],[0,t+s/2]]]},
 pyt:()=>{const s=1.4,h=s*Math.sqrt(3);const A=[0,h],B=[2*s,h],C=[s,0],M=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2],ab=M(A,B),bc=M(B,C),ca=M(C,A);return[[A,ab,ca],[ab,B,bc],[ca,bc,C],[ab,bc,ca]]}};
function netSvg(k,col){const W=700,H=420;if(k=='cyl'||k=='cone'){const s=70;let h='';if(k=='cyl'){const r=.6*s,L=2*Math.PI*r,hh=1.5*s,x=(W-L)/2,y=(H-hh-4*r)/2+2*r;h=`<rect x="${x}" y="${y}" width="${L}" height="${hh}"/><circle cx="${W/2}" cy="${y-r}" r="${r}"/><circle cx="${W/2}" cy="${y+hh+r}" r="${r}"/>`}
  else{const g=2.4*s,r=.8*s,a=2*Math.PI*r/g,cx=W/2,cy=30,P1=[cx+g*Math.sin(-a/2),cy+g*Math.cos(a/2)],P2=[cx+g*Math.sin(a/2),cy+g*Math.cos(a/2)];h=`<path d="M${cx},${cy} L${P1} A${g} ${g} 0 ${a>Math.PI?1:0} 0 ${P2} Z"/><circle cx="${cx}" cy="${cy+g+r}" r="${r}"/>`}
  return`<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:100%"><g fill="${col}" fill-opacity=".55" stroke="#1d2433" stroke-width="3">${h}</g></svg>`}
 if(!NETS[k])return'<div class="center" style="padding:2em">Pas de patron prévu pour ce solide.</div>';const P=NETS[k](),xs=P.flat().map(p=>p[0]),ys=P.flat().map(p=>p[1]),x0=Math.min(...xs),y0=Math.min(...ys),s=Math.min((W-60)/(Math.max(...xs)-x0),(H-60)/(Math.max(...ys)-y0)),ox=(W-(Math.max(...xs)-x0)*s)/2,oy=(H-(Math.max(...ys)-y0)*s)/2;
 return`<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:100%"><g fill="${col}" fill-opacity=".55" stroke="#1d2433" stroke-width="3" stroke-linejoin="round">${P.map(f=>`<polygon points="${f.map(([x,y])=>[ox+(x-x0)*s,oy+(y-y0)*s].join(',')).join(' ')}"/>`).join('')}</g></svg>`}
T('solides',{t:'Solides 3D',i:'<span class=ic-box></span>',c:'ge',w:900,h:640,init(b,w){b.style.cssText='display:flex;flex-direction:column';
 b.innerHTML=`<div class="row"><select class="so">${Object.entries(SOL).map(([k,s])=>`<option value="${k}">${s[0]}</option>`).join('')}</select><button class="pri au"><span class=ic-rotate-cw></span> Tourner</button>${chk('tr','transparent',0)}${chk('hd','arêtes cachées',1)}${chk('sm','sommets',1)}<button class="pt"><span class=ic-map></span> Patron</button><button class="rv"><span class=ic-check></span> Caractéristiques</button></div>
 <div class="fig" style="position:relative;flex:1;min-height:200px"><canvas style="position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab"></canvas><div class="net" style="position:absolute;inset:0;background:#fff;display:none"></div></div><div class="hid ans car center" style="font-size:1em;min-height:1.4em"></div>`;
 const cv2=$('canvas',b),c2=cv2.getContext('2d');let S,key,yaw=.6,pitch=.35,zoom=1,auto=false,raf=0,adj;
 const load=()=>{key=$('.so',b).value;S=SOL[key][1]();if(!S.E){const m={};S.F.forEach(f=>f.forEach((v,i)=>{const a=v,c=f[(i+1)%f.length],k=a<c?a+'-'+c:c+'-'+a;m[k]=1}));S.E=Object.keys(m).map(k=>k.split('-').map(Number));S.dots=S.V.map((_,i)=>i)}
  adj={};S.F.forEach((f,fi)=>f.forEach((v,i)=>{const a=v,c=f[(i+1)%f.length],k=a<c?a+'-'+c:c+'-'+a;(adj[k]=adj[k]||[]).push(fi)}));$('.car',b).textContent=SOL[key][0]+' : '+SOL[key][2];$('.car',b).classList.remove('show');$('.net',b).innerHTML=netSvg(key,SOL[key][3]);draw()};
 function draw(){const W=cv2.clientWidth,H=cv2.clientHeight,dp=devicePixelRatio||1;if(!W)return;cv2.width=W*dp;cv2.height=H*dp;c2.setTransform(dp,0,0,dp,0,0);c2.clearRect(0,0,W,H);
  const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch),Rt=([x,y,z])=>{const x1=x*cy+z*sy,z1=-x*sy+z*cy;return[x1,y*cp-z1*sp,y*sp+z1*cp]};
  const RV=S.V.map(Rt),sc=Math.min(W,H)/3.6*zoom,d=8,Pj=v=>{const k=d/(d-v[2]);return[W/2+v[0]*sc*k,H/2-v[1]*sc*k]},PV=RV.map(Pj),C=RV.reduce((a,v)=>[a[0]+v[0],a[1]+v[1],a[2]+v[2]],[0,0,0]).map(x=>x/RV.length);
  const tr=$('[data-k=tr]',b).checked,hd=$('[data-k=hd]',b).checked,col=SOL[key][3],L=[.35,.55,.76];
  const FI=S.F.map((f,fi)=>{let n=[0,0,0];f.forEach((i,k)=>{const a=RV[i],c=RV[f[(k+1)%f.length]];n[0]+=(a[1]-c[1])*(a[2]+c[2]);n[1]+=(a[2]-c[2])*(a[0]+c[0]);n[2]+=(a[0]-c[0])*(a[1]+c[1])});const nl=Math.hypot(...n)||1;n=n.map(x=>x/nl);
   const fc=f.reduce((a,i)=>[a[0]+RV[i][0],a[1]+RV[i][1],a[2]+RV[i][2]],[0,0,0]).map(x=>x/f.length);if((fc[0]-C[0])*n[0]+(fc[1]-C[1])*n[1]+(fc[2]-C[2])*n[2]<0)n=n.map(x=>-x);
   return{f,fi,n,z:fc[2],vis:n[0]*-fc[0]+n[1]*-fc[1]+n[2]*(d-fc[2])>0}});
  const rgb=[1,3,5].map(i=>parseInt(col.slice(i,i+2),16));
  [...FI].sort((a,c)=>a.z-c.z).forEach(F=>{if(!tr&&!F.vis)return;const l=.5+.5*Math.max(0,F.n[0]*L[0]+F.n[1]*L[1]+F.n[2]*L[2]),cc=`rgba(${rgb.map(x=>Math.round(x*l)).join(',')},${tr?.28:1})`;
   c2.beginPath();F.f.forEach((i,k)=>c2[k?'lineTo':'moveTo'](...PV[i]));c2.closePath();c2.fillStyle=cc;c2.fill();if(S.curved&&S.curved.has(F.fi)&&!tr){c2.strokeStyle=cc;c2.lineWidth=1;c2.stroke()}});
  const vis=e=>{const k=e[0]<e[1]?e[0]+'-'+e[1]:e[1]+'-'+e[0];return(adj[k]||[]).some(fi=>FI[fi].vis)};c2.lineCap='round';
  S.E.forEach(e=>{const v=vis(e);if(!v&&!hd)return;c2.setLineDash(v?[]:[8,7]);c2.strokeStyle=v?'#1d2433':'#555';c2.lineWidth=v?3.5:2.5;c2.beginPath();c2.moveTo(...PV[e[0]]);c2.lineTo(...PV[e[1]]);c2.stroke()});c2.setLineDash([]);
  if($('[data-k=sm]',b).checked)(S.dots||[]).forEach(i=>{const v=S.F.some((f,fi)=>f.includes(i)&&FI[fi].vis);if(!v&&!hd)return;c2.beginPath();c2.arc(...PV[i],7,0,7);c2.fillStyle=v?'#c62828':'#fff';c2.fill();c2.strokeStyle='#c62828';c2.lineWidth=2.5;c2.stroke()})}
 let dr=null;cv2.addEventListener('pointerdown',e=>{dr=[e.clientX,e.clientY];cv2.setPointerCapture(e.pointerId)});cv2.addEventListener('pointermove',e=>{if(!dr)return;yaw+=(e.clientX-dr[0])*.01;pitch=Math.max(-1.5,Math.min(1.5,pitch+(e.clientY-dr[1])*.01));dr=[e.clientX,e.clientY];draw()});cv2.addEventListener('pointerup',()=>dr=null);
 cv2.addEventListener('wheel',e=>{e.preventDefault();zoom=Math.max(.4,Math.min(2.5,zoom*(e.deltaY<0?1.1:.9)));draw()},{passive:false});
 const spin=()=>{yaw+=.012;draw();raf=requestAnimationFrame(spin)};$('.au',b).onclick=()=>{auto=!auto;cancelAnimationFrame(raf);if(auto)spin();$('.au',b).innerHTML=auto?'<span class=ic-pause></span> Arrêter':'<span class=ic-rotate-cw></span> Tourner'};
 $('.pt',b).onclick=()=>{const n=$('.net',b);n.style.display=n.style.display=='none'?'block':'none';$('.pt',b).innerHTML=n.style.display=='none'?'<span class=ic-map></span> Patron':'<span class=ic-box></span> Solide'};
 $('.rv',b).onclick=()=>$('.car',b).classList.toggle('show');b.addEventListener('change',e=>{if(e.target.dataset.k)draw()});$('.so',b).onchange=load;
 const ro=new ResizeObserver(draw);w._clean=()=>{cancelAnimationFrame(raf);ro.disconnect()};load();ro.observe(cv2)}});


/* ---------- raccourcis web ---------- */
const DEF_LIENS=[{t:'Dictées HDA Autour du monde',i:'palette',u:'https://view.genially.com/64df6bfc9408f4001996683f'},{t:'Rituel musique P2 (écoute)',i:'music',u:'https://view.genially.com/6a3e3e2ec8330cdbdeef8926'}];
{const L=store.get('liens',null);if(L&&!store.get('lienDev',false)&&!L.some(l=>/devoirs-cm2-jaures/.test(l.u))){L.push(DEF_LIENS[2]);store.set('liens',L)}store.set('lienDev',true)}
const liens=()=>store.get('liens',(store.get('perso',null)||{}).liens||DEF_LIENS);
const embed=u=>{const sp=u.match(/open\.spotify\.com\/(?:intl-[\w-]+\/)?(?:embed\/)?(track|album|playlist|episode)\/([A-Za-z0-9]+)/);if(sp)return 'https://open.spotify.com/embed/'+sp[1]+'/'+sp[2]+'?utm_source=generator&theme=0';const y=u.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]{6,})/);if(y)return 'https://juannieve-hub.github.io/tableau-TBI/yt.html?v='+y[1]+'&autoplay=0';const v=u.match(/^https?:\/\/(?:www\.)?vimeo\.com\/(\d+)/);return v?'https://player.vimeo.com/video/'+v[1]:u};
T('web',{t:'Page web',i:'<span class=ic-globe></span>',c:'cl',w:1200,h:720,init(b,w,l){l=l||liens()[0];b.style.cssText='display:flex;flex-direction:column;padding:0';
 b.innerHTML=`<div class="row" style="padding:.2em .5em;font-size:.7em;margin:0"><a target="_blank" rel="noopener"><span class=ic-external-link></span> Ouvrir dans un onglet si la page reste blanche</a></div><iframe style="flex:1;border:0;width:100%" allow="autoplay; fullscreen; clipboard-write" allowfullscreen></iframe>`;
 const mic=l.mic||/shysafari/i.test(l.u);if(mic)$('iframe',b).setAttribute('allow','autoplay; fullscreen; clipboard-write; microphone');$('a',b).href=l.u;if(l.img){$('iframe',b).outerHTML=`<div class=izv><img src="${l.u}" draggable=false></div>`;$('a',b).innerHTML='<span class=ic-external-link></span> Ouvrir l\'image dans un onglet';$('.row',b).insertAdjacentHTML('beforeend','<span class=izt><button data-iz="-1" title="Dézoomer"><span class=ic-zoom-out></span></button><b data-iz="0" title="Taille d\'origine">100 %</b><button data-iz="1" title="Zoomer"><span class=ic-zoom-in></span></button></span>');izInit(b)}else if(/youtu/i.test(l.u)&&location.protocol==='file:'){const yu=l.u.replace(/youtube\.com\/embed\/([\w-]+).*/,'youtube.com/watch?v=$1');$('iframe',b).outerHTML=`<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.6em;background:#111;color:#fff"><div style="font-size:1.1em">YouTube ne s'affiche pas dans une page ouverte depuis un fichier.</div><a href="${yu}" target="_blank" rel="noopener" style="background:#e62117;color:#fff;font-size:1.4em;padding:.6em 1.2em;border-radius:.5em;text-decoration:none;font-weight:bold"><span class=ic-play></span> Lancer la vidéo (nouvel onglet)</a><div style="font-size:.8em;opacity:.7">Reviens ensuite sur l'onglet du Tableau TBI.</div></div>`;$('a',b).innerHTML='<span class=ic-external-link></span> Ouvrir dans un onglet'}else if(l.media||/\.(mp4|webm|ogv|mp3|ogg|m4a|wav)(\?|#|$)/i.test(l.u)){$('iframe',b).outerHTML=`<video src="${l.u}" controls autoplay style="flex:1;min-height:0;width:100%;background:#111"></video>`}else $('iframe',b).src=location.protocol==='file:'&&/devoirs-cm2-jaures/.test(l.u)?'../Appli%20devoirs/index.html':embed(l.u);w.classList.add('max');
 const vd=$('video',b);if(vd){w._clean=()=>vd.pause();w._mini={on:()=>!vd.paused,tog:()=>{vd.paused?vd.play().catch(()=>{}):vd.pause()}}}
 const fr=$('iframe',b);if(fr){let on=true,keep='';const yt=()=>/youtube\.com\/embed|\/yt\.html\?/.test(fr.src),vm=()=>/player\.vimeo\.com/.test(fr.src);
  w._mini={on:()=>on,ic:o=>yt()||vm()||!o?(o?'<span class=ic-pause></span>':'<span class=ic-play></span>'):'<span class=ic-square></span>',tog:()=>{if(yt()){fr.contentWindow.postMessage(JSON.stringify({event:'command',func:on?'pauseVideo':'playVideo',args:[]}),'*');on=!on}
   else if(vm()){fr.contentWindow.postMessage(JSON.stringify({method:on?'pause':'play'}),'*');on=!on}
   else if(on){keep=fr.src;fr.src='about:blank';on=false}else{fr.src=keep;on=true;const c=w._chip;if(c&&c.isConnected)$('.mlab',c).click();toast('Page rechargée : relance la vidéo')}}}}}});
T('webcam',{t:'Caméra',i:'<span class=ic-webcam></span>',c:'cl',w:1000,h:660,init(b,w){b.style.cssText='display:flex;flex-direction:column;padding:0';
 b.innerHTML=`<div class="row" style="padding:.3em .5em;margin:0;font-size:.75em"><select class="dev" style="flex:1;min-width:10em"><option value="">Caméra…</option></select><button class="mi" title="Miroir"><span class=ic-flip-horizontal-2></span> Miroir</button><button class="ro" title="Tourner d'un quart de tour"><span class=ic-rotate-cw></span> Tourner</button><button class="fz" title="Figer l'image"><span class=ic-snowflake></span> Figer</button></div><div class="cst" style="flex:1;min-height:0;position:relative;overflow:hidden;background:#000"><video autoplay playsinline muted style="position:absolute;left:50%;top:50%;object-fit:contain"></video><canvas style="position:absolute;left:50%;top:50%;object-fit:contain;display:none"></canvas><div class="msg" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font-size:.8em;text-align:center;padding:1em">Le navigateur va demander l'autorisation d'utiliser la caméra.</div></div>`;
 const v=$('video',b),cn=$('canvas',b),stg=$('.cst',b),sel=$('.dev',b),msg=$('.msg',b);let st=null,mir=!!store.get('cammir',0),rot=store.get('camrot',0)||0,fz=false;
 const ap=()=>{const r=stg.getBoundingClientRect(),q=rot%180;[v,cn].forEach(e=>{e.style.width=(q?r.height:r.width)+'px';e.style.height=(q?r.width:r.height)+'px';e.style.transform=`translate(-50%,-50%) rotate(${rot}deg) scaleX(${mir?-1:1})`});$('.mi',b).classList.toggle('pri',mir)};
 const stop=()=>{if(st)st.getTracks().forEach(t=>t.stop());st=null};
 const fill=async cur=>{const L=(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind=='videoinput');sel.innerHTML=L.map((d,i)=>`<option value="${esc(d.deviceId)}">${esc(d.label||('Caméra '+(i+1)))}</option>`).join('')||'<option value="">Aucune caméra trouvée</option>';if(cur)sel.value=cur;sel.style.display=L.length>1?'':'none';return L};
 const start=async id=>{stop();unf();msg.style.display='flex';msg.textContent='Connexion à la caméra…';
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){msg.textContent='Caméra indisponible dans ce navigateur.';return}
  try{const q={width:{ideal:1920},height:{ideal:1080}};st=await navigator.mediaDevices.getUserMedia({video:id?{...q,deviceId:{exact:id}}:q,audio:false});
   if(!w.isConnected){stop();return}v.srcObject=st;msg.style.display='none';const cur=st.getVideoTracks()[0].getSettings().deviceId;
   const L=await fill(cur);if(!id&&!store.get('camdev')){const h=L.find(d=>/hue|visuali|philips|document/i.test(d.label));if(h&&h.deviceId!=cur){store.set('camdev',h.deviceId);return start(h.deviceId)}}
   store.set('camdev',cur)}
  catch(e){stop();msg.textContent=e.name=='NotAllowedError'?'Accès à la caméra refusé : autorise la caméra dans la barre d\'adresse du navigateur puis rouvre l\'outil.':e.name=='NotFoundError'||e.name=='OverconstrainedError'?'Caméra introuvable : vérifie qu\'elle est branchée.':e.name=='NotReadableError'?'Caméra déjà utilisée par un autre logiciel.':'Erreur caméra : '+e.message;
   if(id&&(e.name=='NotFoundError'||e.name=='OverconstrainedError')){store.set('camdev',null);return start()}}};
 const unf=()=>{fz=false;cn.style.display='none';v.style.display='';$('.fz',b).classList.remove('pri');$('.fz',b).innerHTML='<span class=ic-snowflake></span> Figer'};
 $('.fz',b).onclick=()=>{if(fz){unf();return}if(!v.videoWidth)return;cn.width=v.videoWidth;cn.height=v.videoHeight;cn.getContext('2d').drawImage(v,0,0);cn.style.display='';v.style.display='none';fz=true;$('.fz',b).classList.add('pri');$('.fz',b).innerHTML='<span class=ic-play></span> Reprendre'};
 $('.mi',b).onclick=()=>{mir=!mir;store.set('cammir',mir?1:0);ap()};
 $('.ro',b).onclick=()=>{rot=(rot+90)%360;store.set('camrot',rot);ap()};
 sel.onchange=()=>{if(sel.value){store.set('camdev',sel.value);start(sel.value)}};
 const ro=new ResizeObserver(ap);ro.observe(stg);ap();
 w._clean=()=>{stop();ro.disconnect()};
 start(store.get('camdev')||'')}});
T('musee',{t:'Visite au musée',i:'<span class=ic-landmark></span>',c:'cl',w:1300,h:760,init(b,w){
 const SRC={nga:['musee-data','National Gallery of Art, Washington — domaine public'],lou:['louvre-data','Musée du Louvre, Paris']},MZ=window._MZ2||(window._MZ2={});
 const get=m=>{try{return MZ[m]||(MZ[m]=JSON.parse(document.getElementById(SRC[m][0]).textContent))}catch(e){return null}};
 const U=(o,s)=>o.img?(s>400?o.img:o.th):'https://api.nga.gov/iiif/'+o.u+'/full/!'+s+','+s+'/0/default.jpg',N=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
 if(!get('nga')&&!get('lou')){b.textContent='Données du musée introuvables.';return}
 let ON=store.get('mz_src',['nga','lou']);if(!Array.isArray(ON)||!ON.length)ON=['nga','lou'];ON=ON.filter(get);if(!ON.length)ON=['nga'];
 const ALL={},CD={};for(const m of ['nga','lou']){const d=get(m);if(!d)continue;ALL[m]=d.o.map(o=>(o._s=m,o));Object.assign(CD,d.c)}
 const D={c:{}};Object.keys(get('nga')?get('nga').c:CD).concat(Object.keys(CD)).forEach(k=>D.c[k]=CD[k]);
 b.style.cssText+=';display:flex;flex-direction:column;overflow:hidden;padding:.3em .5em';
 b.innerHTML=`<div class="row mz-bar"><span class="mz-src"><label title="National Gallery of Art, Washington"><input type="checkbox" value="nga"> 🇺🇸 Washington</label><label title="Musée du Louvre, Paris"><input type="checkbox" value="lou"> 🇫🇷 Louvre</label></span><input class="mz-q" type="search" placeholder="Rechercher : œuvre, artiste…"><select class="mz-c"></select><button class="mz-al" title="Une œuvre au hasard"><span class=ic-shuffle></span> Aléatoire</button><button class="mz-pv" title="Précédente"><span class=ic-chevron-left></span></button><span class="mz-n"></span><button class="mz-nx" title="Suivante"><span class=ic-chevron-right></span></button><button class="mz-gl" title="Toutes les œuvres"><span class=ic-images></span> Galerie</button><button class="mz-ex" title="Afficher ou masquer les explications"><span class=ic-eye></span> Explications</button></div>
 <div class="mz-main"><div class="mz-img"><img alt="" referrerpolicy="no-referrer"><div class="mz-ld">Chargement…</div></div><div class="mz-side"></div><div class="mz-grid"></div></div>`;
 const srcs=$$('.mz-src input',b),q=$('.mz-q',b),sc=$('.mz-c',b),img=$('.mz-img img',b),ld=$('.mz-ld',b),side=$('.mz-side',b),grid=$('.mz-grid',b),cnt=$('.mz-n',b),main=$('.mz-main',b);
 let O,CK,L,cur=null;srcs.forEach(c=>{c.checked=ON.includes(c.value);if(!ALL[c.value])c.disabled=true});
 if(store.get('mz_ex',1)==0)main.classList.add('mz-noex');
 function setMu(){CK=Object.keys(D.c);O=ON.flatMap(m=>ALL[m]||[]).sort((x,y)=>CK.indexOf(x.c)-CK.indexOf(y.c));CK=CK.filter(k=>O.some(o=>o.c==k));store.set('mz_src',ON);
  sc.innerHTML=`<option value="">Tous les courants</option>${CK.map(k=>`<option>${k}</option>`).join('')}`;sc.value=store.get('mz_c','');if(!CK.includes(sc.value))sc.value='';cur=null;L=O}
 function filt(){const t=N(q.value.trim()),c=sc.value;L=O.filter(o=>(!c||o.c==c)&&(!t||N(o.t+' '+o.to+' '+o.a+' '+o.d+' '+o.c).includes(t)));cnt.textContent=L.length?`${L.includes(cur)?L.indexOf(cur)+1:'–'} / ${L.length}`:'0 / 0';if(grid.classList.contains('on'))gal()}
 function show(o){if(!o)return;cur=o;cnt.textContent=`${L.indexOf(o)+1} / ${L.length}`;grid.classList.remove('on');
  ld.style.display='';ld.textContent='Chargement…';img.style.opacity=0;img.onload=()=>{ld.style.display='none';img.style.opacity=1};img.onerror=()=>{ld.textContent='Image indisponible (connexion internet nécessaire).'};img.src=U(o,1600);
  const cp=o.cr?`Musée du Louvre, Paris — ${esc(o.cr)} — <a href="${esc(o.lk)}" target="_blank" rel="noopener">fiche du musée</a>`:esc(SRC[o._s][1]);
  side.innerHTML=`<div class="mz-cr" title="${esc(D.c[o.c])}">${esc(o.c)}</div><h2>${esc(o.t)}</h2>${o.to?`<div class="mz-to">${esc(o.to)}</div>`:''}<div class="mz-a">${esc(o.a)}</div><div class="mz-ad">${esc([o.n,o.ad].filter(Boolean).join(', '))}</div><table class="mz-tb"><tr><td>Date</td><td>${esc(o.d)}</td></tr><tr><td>Technique</td><td>${esc(o.m)}</td></tr><tr><td>Dimensions</td><td>${esc(o.dm)}</td></tr></table><p class="mz-x">${esc(o.x)}</p><div class="mz-o"><b><span class=ic-eye></span> À observer</b><br>${esc(o.o)}</div><div class="mz-cd"><b>${esc(o.c)}</b> : ${esc(D.c[o.c])}</div><div class="mz-cp">${cp}</div>`;
  side.scrollTop=0}
 function rnd1(){const P=L.length>1?L.filter(o=>o!=cur):L;show(P[Math.floor(Math.random()*P.length)])}
 function gal(){grid.innerHTML=L.length?L.map((o,j)=>`<div class="mz-th" data-j="${j}"><img loading="lazy" referrerpolicy="no-referrer" src="${U(o,300)}" alt=""><span>${esc(o.t)}<i>${esc(o.a)}</i></span></div>`).join(''):'<p style="padding:1em">Aucune œuvre ne correspond.</p>';grid.classList.add('on');grid.scrollTop=0}
 grid.onclick=e=>{const t=e.target.closest('.mz-th');if(t)show(L[+t.dataset.j])};
 srcs.forEach(c=>c.onchange=()=>{const n=srcs.filter(x=>x.checked).map(x=>x.value);if(!n.length){c.checked=true;return}ON=n;const k=sc.value;setMu();sc.value=CK.includes(k)?k:'';filt();if(!L.includes(cur))rnd1()});
 q.oninput=()=>{filt();if(!grid.classList.contains('on')&&L.length&&!L.includes(cur))gal()};
 sc.onchange=()=>{store.set('mz_c',sc.value);filt();if(L.length&&!L.includes(cur))rnd1()};
 $('.mz-al',b).onclick=rnd1;$('.mz-gl',b).onclick=()=>grid.classList.contains('on')?grid.classList.remove('on'):gal();
 $('.mz-pv',b).onclick=()=>{if(L.length)show(L[(L.indexOf(cur)-1+L.length)%L.length])};
 $('.mz-nx',b).onclick=()=>{if(L.length)show(L[(L.indexOf(cur)+1)%L.length])};
 $('.mz-ex',b).onclick=()=>{main.classList.toggle('mz-noex');store.set('mz_ex',main.classList.contains('mz-noex')?0:1)};
 img.onclick=()=>main.classList.toggle('mz-noex');
 setMu();filt();rnd1()}});
T('liens',{t:'Raccourcis',i:'<span class=ic-link></span>',c:'cl',w:820,h:520,init(b){
 b.innerHTML=`<div class="card" style="cursor:default"><b><span class=ic-plus></span> Ajouter un raccourci</b><div class="row"><input class="u" placeholder="Colle le lien ici (Ctrl+V)" style="flex:1;min-width:12em;font-size:.85em"><input class="n" placeholder="Nom (facultatif)" style="width:10em;font-size:.85em"><button type="button" class="e" data-v="" title="Choisir l'icône" style="width:2.6em;font-size:.85em"><span class=ic-link></span></button><button class="pri add">Ajouter</button></div><div class="msg" style="font-size:.65em;color:#c62828"></div></div>
 <div class="ls" style="margin-top:.4em"></div><div class="row"><button class="df">Remettre les raccourcis de départ</button></div>`;
 let ed=-1;const draw=()=>{$('.ls',b).innerHTML=liens().map((l,i)=>i===ed?`<div class="row" style="font-size:.8em;border-bottom:1px solid #eee"><button type="button" class="ee" data-v="${esc(icoN(l.i))}" title="Choisir l'icône" style="width:2.6em">${icoH(l.i)}</button><input class="en" value="${esc(l.t)}" style="width:10em"><input class="eu" value="${esc(l.u)}" style="flex:1;min-width:10em"><button class="pri" data-ok="${i}"><span class=ic-check></span> Enregistrer</button><button data-no="1"><span class=ic-x></span></button></div>`:`<div class="row" style="font-size:.8em;border-bottom:1px solid #eee"><span style="flex:1">${icoH(l.i)} <b>${esc(l.t)}</b> <span style="color:#888;font-size:.8em">${esc(l.u)}</span></span><button data-op="${i}"><span class=ic-play></span> Ouvrir</button><button data-ed="${i}" title="Modifier"><span class=ic-pencil></span></button><label title="Autoriser le micro pour ce site"><input type="checkbox" data-mic="${i}" ${l.mic||/shysafari/i.test(l.u)?'checked':''}> <span class=ic-mic></span></label><button data-up="${i}"><span class=ic-chevron-up></span></button><button data-rm="${i}"><span class=ic-trash-2></span></button></div>`).join('')};
 $('.add',b).onclick=()=>{let u=$('.u',b).value.trim();if(u&&!/^https?:\/\//i.test(u))u='https://'+u;if(!/^https?:\/\/\S+\.\S+/i.test(u)){$('.msg',b).textContent='Colle un lien valide (https://…).';return}
  let n=$('.n',b).value.trim();if(!n){try{const h=new URL(u).hostname.replace('www.','');n=/genially/.test(h)?'Genially':/youtu/.test(h)?'Vidéo YouTube':h}catch(e){n='Lien'}}
  const L=liens();L.push({i:$('.e',b).dataset.v||(/genially/.test(u)?'palette':/youtu/.test(u)?'clapperboard':'link'),t:n,u});store.set('liens',L);$('.u',b).value=$('.n',b).value='';$('.e',b).dataset.v='';$('.e',b).innerHTML=icoH('link');$('.msg',b).textContent='';draw();toast('Raccourci ajouté : bouton <span class=ic-link></span>')};
 $('.u',b).onkeydown=e=>{if(e.key=='Enter')$('.add',b).click()};
 $('.ls',b).onchange=e=>{const i=e.target.dataset.mic;if(i==null)return;const L=liens();L[i].mic=e.target.checked;store.set('liens',L)};
 $('.ls',b).onclick=e=>{const d=e.target.dataset,L=liens();if(d.op!=null)openTool('web',L[d.op]);if(d.ed!=null){ed=+d.ed;draw()}if(d.no!=null){ed=-1;draw()}if(d.ok!=null){const r=e.target.closest('.row');let u=$('.eu',r).value.trim();if(u&&!/^https?:\/\//i.test(u))u='https://'+u;if(!/^https?:\/\/\S+\.\S+/i.test(u)){toast('Lien invalide');return}const o=L[d.ok];o.u=u;o.t=$('.en',r).value.trim()||o.t;o.i=$('.ee',r).dataset.v||'link';store.set('liens',L);ed=-1;draw();toast('Raccourci modifié')}if(d.rm!=null){askYes(e.target,'Supprimer ce raccourci ?',()=>{L.splice(d.rm,1);store.set('liens',L);draw()})}if(d.up!=null&&d.up>0){[L[d.up-1],L[d.up]]=[L[d.up],L[d.up-1]];store.set('liens',L);draw()}};
 /* choix de l'icône du raccourci */
 const ICO='link globe palette music clapperboard headphones tv image book-open library pencil notebook-pen whole-word speech calculator divide triangle-right ruler table chart-column earth map landmark hourglass microscope flask-conical sprout paw-print rocket laptop keyboard gamepad-2 puzzle target dices volleyball trophy star heart lightbulb calendar-days tree-pine languages person-standing newspaper folder circle-check circle-help'.split(' ');
 const closeIco=()=>$$('.icop',b).forEach(x=>x.remove());
 b.addEventListener('click',e=>{const f=e.target.closest('button.e,button.ee');if(!f){if(!e.target.closest('.icop'))closeIco();return}closeIco();
  const P=document.createElement('div');P.className='icop';P.style.cssText='display:flex;flex-wrap:wrap;gap:4px;width:100%;flex-basis:100%;padding:6px 0';
  ICO.forEach(i=>{const x=document.createElement('button');x.type='button';x.innerHTML=icoH(i);x.title=i;x.style.cssText='width:40px;height:40px;font-size:22px;padding:0';x.onclick=ev=>{ev.stopPropagation();f.dataset.v=i;f.innerHTML=icoH(i);closeIco()};P.appendChild(x)});
  f.closest('.row').after(P)});
 $('.df',b).onclick=()=>{store.set('liens',DEF_LIENS);draw()};draw();setTimeout(()=>$('.u',b).focus(),50)}});
/* ---------- Cartes (monde, Europe, régions, départements, Occitanie, Aude) — jeu « Trouve… » ---------- */
T('cartes',{t:'Cartes',i:'<span class=ic-map></span>',c:'cl',w:1100,h:720,init(b,w){
 const MP=[['monde','Monde',40],['europe','Europe',40],['regions','Régions',30],['france','Départements',30],['occitanie','Occitanie',30],['aude','Aude',16]],TP=['#f6c28b','#a9cdf2','#b6e0b0','#f5b3b3','#d6c3ef','#a6e0dc','#f3c6dd','#efe08f','#cfe0a6','#e7c3a0','#b9c7e8','#e2b8d9','#bde3d6'],THN={cont:'Continents',ue:'Union européenne',reg:'Régions'},PAL=['#f9d5a7','#bfe3b4','#f6b8c1','#b9d7f0','#e8d3f2','#fff0a8'];
 b.style.cssText+=';display:flex;flex-direction:column;overflow:hidden;padding:.3em .5em';
 b.innerHTML=`<div class="row"><span class="mb" style="display:flex;gap:.3em"></span><span class="md" style="display:inline-flex;gap:.2em"><button data-m="ex" class="pri">Explorer</button><button data-m="qz">Jeu : trouve…</button></span><select class="fd" title="Fond de carte et données"></select><label><input type="checkbox" class="nm" checked> Noms</label><select class="dl" title="Noms des départements"><option value="nom">Noms</option><option value="num">Numéros</option><option value="both">Numéros et noms</option></select><label class="vlw"><input type="checkbox" class="vl" checked> <span class="vlt">Villes</span></label><label class="rgw"><input type="checkbox" class="rgc" checked> Régions</label><label class="fvw"><input type="checkbox" class="fv"> Fleuves</label><label class="pvw"><input type="checkbox" class="pv" checked> Pays voisins</label><label><input type="checkbox" class="rp" checked> Repères</label><label><input type="checkbox" class="rt"> Routes</label><label><input type="checkbox" class="ae"> Aéroports</label><button class="zi" title="Zoomer"><span class=ic-zoom-in></span></button><button class="zo" title="Dézoomer"><span class=ic-zoom-out></span></button><button class="rs">⟲ Recentrer</button><button class="ds" title="Retirer les pays ou départements surlignés"><span class=ic-x></span> Surlignage</button></div><div class="mp" style="flex:1;min-height:0;position:relative;overflow:hidden;background:#dceefa;border-radius:.4em;touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none"></div>`;
 const mp=$('.mp',b);let D;try{D=window._CM||(window._CM=JSON.parse(document.getElementById('cartes-data').textContent))}catch(e){mp.textContent='Données de cartes introuvables.';return}
 if(!D._plus){try{const X=JSON.parse(document.getElementById('cartes-plus').textContent);for(const k in X){const v=X[k];D[k]=v.base?Object.assign({},D[v.base],v):Object.assign(D[k]||{},v)}}catch(e){}D._plus=1}
 let quiz=false,pool=[],tgt=-1,qok=0,qtot=0,qbusy=0,qtm=0;const qs=new Map(),qp=new Map();let rvg=null,rvx=[],lwV=[],bxx=[],lwX=[];
 let stx=[],lwS=[],shown=[],dot=[],ptx=[],rtx=[],lwP=[],lwR=[],rgl=null,ptg=null,cur,M,sv,minS=1,zm=30,sel=new Set(),svg,g,lbg,pa=[],tx=[],lw=[],fsC=0,raf=0;const P=new Map();let fd=store.get('cfond','blanc');const TY=f=>M.only?(f[0]==M.only?'c':f[7]=='x'?'x':'n'):f[7],PV=()=>$('.pv',b).checked,TH=()=>M.th&&M.th[fd],IMG=()=>fd=='relief'||fd=='temp',FILL=(f,i)=>{const t=TY(f);if(t!='c'&&!PV())return 'rgba(255,255,255,0)';if(TH()){const v=M.th[fd][i];return t!='c'?'#e6e6e6':v>=0?TP[v%TP.length]:'#f4f4f4'}return IMG()?(t=='c'?'rgba(255,255,255,0)':'rgba(255,255,255,.42)'):fd=='blanc'?(t=='c'?'#ffffff':'#ededed'):(t=='c'?PAL[f[8]%6]:t=='n'?'#dcdcdc':'#e6e6e6')},STK=()=>fd=='couleur'?['#fff',1.2]:IMG()?['#3d4650',1.1]:['#4f5a66',1.3];
 let CF=null,AP=null,apS=[],apT=[],lwA=[],rdg=null;const cf=()=>{if(!CF){try{CF=window._CF||(window._CF=JSON.parse(document.getElementById('cartes-fonds').textContent))}catch(e){CF={}}}return CF};
const HRM={"monde":[[2,4,2],[4,8,4]],"europe":[[1,4,2],[2,8,4]],"france":[[1,3,2],[2,6,4],[4,11,7]],"occitanie":[[1,3,2],[2,6,3],[4,11,6]]},HRB={"monde":1,"europe":0.5,"france":0.5,"occitanie":0.5},HRX={};const hrUpd=()=>{const G=svg&&sv&&$('.hrt',svg);if(!G)return;const k=M.base||cur,L=HRM[k];const need=sv.s*(devicePixelRatio||1);if(fd!='relief'||!L||HRX[k]||need<=HRB[k]*1.3){if(G.firstChild)G.innerHTML='';return}let li=L.length-1;for(let i=0;i<L.length;i++)if(L[i][0]>=need*0.9){li=i;break}const want=new Map(),x0=-sv.tx/sv.s,y0=-sv.ty/sv.s,x1=(cw()-sv.tx)/sv.s,y1=(ch()-sv.ty)/sv.s;for(const l of(li>0?[li-1,li]:[li])){const[p,nx,ny]=L[l],u=1024/p;for(let j=Math.max(0,Math.floor((y0-M.oy)/u));j<=Math.min(ny-1,Math.floor((y1-M.oy)/u));j++)for(let i=Math.max(0,Math.floor((x0-M.ox)/u));i<=Math.min(nx-1,Math.floor((x1-M.ox)/u));i++)want.set(k+'/'+(l+1)+'/'+i+'_'+j,[l,i,j,u])}[...G.children].forEach(c=>{if(!want.has(c.dataset.t))c.remove()});const have=new Set([...G.children].map(c=>c.dataset.t));for(const[t,[l,i,j,u]]of want){if(have.has(t))continue;const im=document.createElementNS('http://www.w3.org/2000/svg','image');im.dataset.t=t;im.setAttribute('x',M.ox+i*u);im.setAttribute('y',M.oy+j*u);im.setAttribute('width',u*1025/1024);im.setAttribute('height',u*1025/1024);im.setAttribute('preserveAspectRatio','none');im.onerror=()=>{if(l==0){HRX[k]=1;G.innerHTML=''}else im.remove()};im.setAttribute('href','Cartes/'+t+'.webp');if(l<li)G.prepend(im);else G.append(im)}};
 const setBg=()=>{const im=$('.bgi',svg),u=IMG()&&cf()[M.base||cur]?.[fd=='relief'?'rl':'tp'];if(u){im.setAttribute('href',u);im.style.display=''}else{im.removeAttribute('href');im.style.display='none'}$('.lgd',mp).style.display=fd=='temp'?'':'none';hrUpd()};
 const roads=z=>{const on=$('.rt',b).checked;if(on&&!rdg){const R=cf()[cur]?.rd||cf()[M.base||cur]?.rd||[];rdg=document.createElementNS('http://www.w3.org/2000/svg','g');rdg.style.pointerEvents='none';rdg.innerHTML=R.map(r=>`<path data-z="${r[0]}" d="${r[2]}" fill="none" stroke="${r[1]?'#d84315':'#f2a516'}" stroke-width="${r[1]?1.7:1.1}" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/>`).join('');const gr=$('.grt',g)||$('.rgl',g);gr?g.insertBefore(rdg,gr):g.appendChild(rdg)}
  if(rdg){rdg.style.display=on?'':'none';if(on)[...rdg.children].forEach(p=>p.style.display=z>=+p.dataset.z?'':'none')}};
 const cw=()=>mp.clientWidth,ch=()=>mp.clientHeight,cl=(v,a,c)=>Math.max(a,Math.min(c,v));
 $('.mb',b).innerHTML=MP.map(m=>`<button data-k="${m[0]}">${m[1]}</button>`).join('');
 const clamp=()=>{sv.s=cl(sv.s,minS,minS*zm);const s=sv.s,mw=M.w2*s,mh=M.h2*s;sv.tx=mw<=cw()?(cw()-mw)/2-M.ox*s:cl(sv.tx,cw()-(M.ox+M.w2)*s,-M.ox*s);sv.ty=mh<=ch()?(ch()-mh)/2-M.oy*s:cl(sv.ty,ch()-(M.oy+M.h2)*s,-M.oy*s)};
 const fit=()=>{minS=Math.min(cw()/M.w,ch()/M.h)||1;sv={s:minS,tx:(cw()-M.w*minS)/2-(M.vx||0)*minS,ty:(ch()-M.h*minS)/2-(M.vy||0)*minS};clamp();apply()};
 const apply=()=>{g.setAttribute('transform',`translate(${sv.tx} ${sv.ty}) scale(${sv.s})`);if(!raf)raf=requestAnimationFrame(()=>{raf=0;labels();hrUpd()})};
 const zoomAt=(f,px,py)=>{const ns=cl(sv.s*f,minS,minS*zm);f=ns/sv.s;sv.tx=px-(px-sv.tx)*f;sv.ty=py-(py-sv.ty)*f;sv.s=ns;clamp();apply()};
 const load=k=>{cur=k;store.set('carte',k);M=D[k];zm=MP.find(m=>m[0]==k)[2];sel.clear();
  $$('.mb button',b).forEach(x=>x.classList.toggle('pri',x.dataset.k==k));
  mp.innerHTML=`<svg width="100%" height="100%" style="display:block"><g class="g"><image class="bgi" x="${M.ox}" y="${M.oy}" width="${M.w2}" height="${M.h2}" preserveAspectRatio="none" style="pointer-events:none;display:none"/><g class="hrt" style="pointer-events:none"></g>${M.f.map((f,i)=>`<path data-i="${i}" d="${f[2]}" fill="${FILL(f,i)}" stroke="${STK()[0]}" stroke-width="${STK()[1]}" vector-effect="non-scaling-stroke" stroke-linejoin="round"${f[9]?' style="cursor:pointer"':''}/>`).join('')}${M.cm?`<path d="${M.cm}" fill="none" stroke="#9aa5b1" stroke-width=".7" vector-effect="non-scaling-stroke" style="pointer-events:none"/>`:''}<g class="rvg" style="pointer-events:none;display:none">${(M.rv||[]).map(r=>`<path data-r="${r[2]}" d="${r[1]}" fill="none" stroke="#2f7fd0" stroke-width="${[0,2.4,1.5,1][r[2]]}" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}</g>${M.gr?`<path class="grt" d="${M.gr}" fill="none" stroke="#3f7fb0" stroke-opacity=".45" stroke-width=".8" vector-effect="non-scaling-stroke" style="pointer-events:none"/>`:''}${M.rg?`<path class="rgl" d="${M.rg}" fill="none" stroke="#a9b2bd" stroke-width=".8" vector-effect="non-scaling-stroke" style="display:none;pointer-events:none"/>`:''}${M.eq?`<path class="grt" d="${M.eq}" fill="none" stroke="#c62828" stroke-width="2" vector-effect="non-scaling-stroke" style="pointer-events:none"/><path class="grt" d="${M.gw}" fill="none" stroke="#1f5d99" stroke-width="1.8" vector-effect="non-scaling-stroke" style="pointer-events:none"/>`:''}</g><g class="pt" style="pointer-events:none"></g><g class="lb" style="pointer-events:none"></g></svg><div class="inf" style="position:absolute;left:10px;top:10px;max-width:22em;background:rgba(255,255,255,.94);border-radius:.5em;padding:.4em .7em;box-shadow:0 2px 8px rgba(0,0,0,.18);display:none;pointer-events:none"><b class="in1" style="font-size:1.35em;display:block;line-height:1.15"></b><span class="in2" style="font-size:.9em;color:#4d5866"></span></div><div class="qzp" style="position:absolute;left:50%;top:10px;transform:translateX(-50%);background:#1c3040;color:#fff;border-radius:.6em;padding:.45em .9em;box-shadow:0 4px 14px rgba(0,0,0,.3);display:${quiz?'flex':'none'};align-items:center;gap:.8em;white-space:nowrap"><span style="opacity:.8">Trouve :</span><b class="qt" style="font-size:1.5em;color:#ffc83d"></b><span class="qsc" style="font-variant-numeric:tabular-nums"></span><select class="qzz" style="display:none;background:#2b4357;color:#fff;border:1px solid #ffffff55;border-radius:.4em;min-height:0;padding:.15em .4em"></select><button class="qn" style="min-height:0;padding:.2em .8em;background:#ffc83d;color:#16222c;border:0;border-radius:.4em;font-weight:700">Passer</button></div><div class="rose" style="position:absolute;right:10px;bottom:10px;pointer-events:none"><svg width="96" height="96" viewBox="-50 -50 100 100"><circle r="30" fill="rgba(255,255,255,.85)" stroke="#5a6b7d" stroke-width="1.5"/><path d="M0,-34 L7,-7 L0,0 Z M0,34 L-7,7 L0,0 Z M34,0 L7,7 L0,0 Z M-34,0 L-7,-7 L0,0 Z" fill="#c62828"/><path d="M0,-34 L-7,-7 L0,0 Z M0,34 L7,7 L0,0 Z M34,0 L7,-7 L0,0 Z M-34,0 L-7,7 L0,0 Z" fill="#7a1616"/><g font-family="Hyperlegible,sans-serif" font-weight="700" font-size="15" text-anchor="middle" dominant-baseline="central" fill="#1a1a1a" stroke="#fff" stroke-width="3" paint-order="stroke"><text y="-42">N</text><text y="42">S</text><text x="42">E</text><text x="-42">O</text></g></svg></div><div class="lgd" style="position:absolute;left:10px;bottom:10px;pointer-events:none;background:rgba(255,255,255,.9);border-radius:.4em;padding:.35em .6em;font-size:.8em;display:none"><b>Température moyenne sur l'année</b><div style="width:15em;height:.9em;margin:.3em 0 .1em;border:1px solid #888;background:linear-gradient(90deg,#3b2c7a 0%,#2c5fb3 18.2%,#5aa9e6 36.4%,#bfe6f0 45.5%,#e9f5c4 54.5%,#fde68a 63.6%,#f9b25e 72.7%,#ef7a3a 81.8%,#d43d2a 90.9%,#8e1b1b 100%)"></div><div style="position:relative;width:15em;height:1.2em">${[-20,-10,0,10,20,30].map(t=>`<span style="position:absolute;left:${(t+25)/55*100}%;transform:translateX(-50%)">${t<0?'−'+(-t):t}</span>`).join('')}</div><div style="text-align:right">°C</div></div>`;
  svg=mp.firstChild;g=$('.g',svg);lbg=$('.lb',svg);ptg=$('.pt',svg);rgl=$('.rgl',svg);rvg=$('.rvg',svg);rvx=[];lwV=[];bxx=[];lwX=[];qs.clear();qp.clear();pa=[...g.querySelectorAll('path[data-i]')];if(!PV()||M.only)pa.forEach((p,i)=>paint(i));rdg=null;AP=cf()[M.base||k]?.ap||null;apS=[];apT=[];lwA=[];setBg();tx=[];stx=[];lwS=[];dot=[];ptx=[];rtx=[];shown=[];fsC=0;$('.vlw',b).style.display=M.pl?'':'none';$('.vlt',b).textContent=M.dep!=null&&k!='aude'?'Préfectures':'Villes';$('.rgw',b).style.display=M.rl?'':'none';$('.dl',b).style.display=M.dep?'':'none';$('.fvw',b).style.display=M.rv?'':'none';$('.pvw',b).style.display=M.f.some(f=>TY(f)!='c')?'':'none';fdOpts();hideInf();
  M.f.forEach((f,i)=>{if(!f[9])return;const t=document.createElementNS('http://www.w3.org/2000/svg','text');t.textContent=LT(f);t.setAttribute('text-anchor','middle');t.setAttribute('dominant-baseline','central');t.setAttribute('fill','#1a1a1a');t.setAttribute('stroke','#fff');t.setAttribute('stroke-linejoin','round');t.setAttribute('paint-order','stroke');t.style.display='none';lbg.appendChild(t);tx[i]=t});
  fit();if(quiz)qStart()};
 const NS='http://www.w3.org/2000/svg',mk=(t,a)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e};
 const labels=()=>{if(!M)return;const fs=Math.max(11,Math.round(parseFloat(getComputedStyle(b).fontSize)*.7)),cx=document.createElement('canvas').getContext('2d'),fp=Math.round(fs*.92),fr=Math.round(fs*.85);
  if(fs!=fsC){fsC=fs;cx.font=`600 ${fs}px Hyperlegible,sans-serif`;lw=[];M.f.forEach((f,i)=>{if(tx[i]){lw[i]=cx.measureText(tx[i].textContent).width;tx[i].setAttribute('font-size',fs);tx[i].style.fontWeight=600}});lwP=[];lwR=[];lwS=[];stx.forEach(t=>t&&t.remove());stx=[];
   ptx.forEach(t=>t&&t.setAttribute('font-size',fp));lwA=[];apT.forEach(t=>t&&t.setAttribute('font-size',fp));apS.forEach(t=>t&&t.setAttribute('font-size',Math.round(fp*1.25)));rtx.forEach(t=>t&&t.setAttribute('font-size',fr))}
  const on0=$('.nm',b).checked,on=on0&&!quiz,W=cw(),H=ch(),box=[],lh=fs*1.15,s=sv.s,z=s/minS,vOn=M.pl&&($('.vl',b).checked||quiz&&M.qz=='pl'),rOn=M.rl&&$('.rgc',b).checked;
  shown.forEach(e=>e.style.display='none');shown=[];const sh=e=>{e.style.display='';shown.push(e)};
  const hit=(a,d,c2,e)=>{for(const q of box)if(a<q[2]&&c2>q[0]&&d<q[3]&&e>q[1])return true;return false};
  const rpOn=$('.rp',b).checked;$$('.grt',svg).forEach(e=>e.style.display=rpOn?'':'none');$('.rose',mp).style.display=rpOn?'':'none';
  if(rgl)rgl.style.display=rOn&&z>=4?'':'none';roads(z);rivers(z);
  const place=(i,big)=>{const f=M.f[i],t=tx[i];if(!t)return false;if(TY(f)!='c'&&!PV())return false;const x=sv.tx+f[3]*s,y=sv.ty+f[4]*s,k=big?1.3:1,L=lw[i]*k;
   if(x<0||y<0||x>W||y>H)return false;
   if(!big&&Math.max(f[5]*s,f[6]*s*.6)<L*.6)return false;
   const a=x-L/2-3,c2=x+L/2+3,d=y-lh*k/2,e=y+lh*k/2;
   if(!big&&(a<0||c2>W||d<0||e>H))return false;
   if(hit(a,d,c2,e))return false;
   box.push([a,d,c2,e]);t.setAttribute('x',x.toFixed(1));t.setAttribute('y',y.toFixed(1));t.setAttribute('font-size',fs*k);t.setAttribute('stroke-width',big?5:4);sh(t);return true};
  sel.forEach(i=>place(i,true));
  if(on)M.f.forEach((f,i)=>{if(tx[i]&&!sel.has(i))place(i,false)});
  /* mers, océans et repères */
  const SC=['#2a6496','#1f5f99','#c62828','#1f5d99'];
  if(on&&M.sea)M.sea.forEach((q,i)=>{if(q[4]>=2&&!rpOn)return;if(q[3]>z)return;const x=sv.tx+q[1]*s,y=sv.ty+q[2]*s;if(x<0||y<0||x>W||y>H)return;
   const big=q[4]==1,f2=Math.round(fs*(big?1.1:.95));
   if(lwS[i]==null){cx.font=`italic ${big?700:500} ${f2}px Hyperlegible,sans-serif`;lwS[i]=cx.measureText(q[0]).width*(big?1.12:1.06)}
   const L=lwS[i],side=q[4]>=2;let a=side?x+6:x-L/2-2,c2=side?x+8+L:x+L/2+2;const d=y-(side?f2*1.3:f2*.6),e=side?y-2:y+f2*.6;if(a<0||c2>W||d<0||e>H||hit(a,d,c2,e))return;box.push([a,d,c2,e]);
   if(!stx[i]){stx[i]=mk('text',{'font-size':f2,'text-anchor':side?'start':'middle','dominant-baseline':'central',fill:SC[q[4]],stroke:'#fff','stroke-width':3,'stroke-linejoin':'round','paint-order':'stroke','letter-spacing':big?'.12em':'.05em'});stx[i].style.fontStyle='italic';stx[i].style.fontWeight=big?700:500;stx[i].textContent=q[0];lbg.appendChild(stx[i])}
   stx[i].setAttribute('x',(side?x+7:x).toFixed(1));stx[i].setAttribute('y',(side?y-f2*.65:y).toFixed(1));sh(stx[i])});
  const fvOn=M.rv&&$('.fv',b).checked;
  if(on0&&fvOn&&M.rvl)M.rvl.forEach((q,i)=>{const mz=q[3]<=1?1:q[3]<2?q[3]:q[3]==2?2:4;if(mz>z||!q[0])return;const x=sv.tx+q[1]*s,y=sv.ty+q[2]*s;if(x<0||y<0||x>W||y>H)return;const f2=Math.round(fs*(q[3]<=1?.95:.82));
   if(lwV[i]==null){cx.font=`italic 600 ${f2}px Hyperlegible,sans-serif`;lwV[i]=cx.measureText(q[0]).width*1.05}const L=lwV[i],a=x-L/2-2,c2=x+L/2+2,d=y-f2*.6,e=y+f2*.6;if(a<0||c2>W||d<0||e>H||hit(a,d,c2,e))return;box.push([a,d,c2,e]);
   if(!rvx[i]){rvx[i]=mk('text',{'font-size':f2,'text-anchor':'middle','dominant-baseline':'central',fill:'#0b4f9e',stroke:'#fff','stroke-width':3,'stroke-linejoin':'round','paint-order':'stroke'});rvx[i].style.fontStyle='italic';rvx[i].style.fontWeight=600;rvx[i].textContent=q[0];lbg.appendChild(rvx[i])}
   rvx[i].setAttribute('x',x.toFixed(1));rvx[i].setAttribute('y',y.toFixed(1));sh(rvx[i])});
  if(on0&&M.lbx)M.lbx.forEach((q,i)=>{if(q[3]>z)return;const x=sv.tx+q[1]*s,y=sv.ty+q[2]*s;if(x<0||y<0||x>W||y>H)return;const f2=Math.round(fs*.95);
   if(lwX[i]==null){cx.font=`italic 600 ${f2}px Hyperlegible,sans-serif`;lwX[i]=cx.measureText(q[0]).width*1.06}const L=lwX[i],a=x-L/2-2,c2=x+L/2+2,d=y-f2*.6,e=y+f2*.6;if(a<0||c2>W||d<0||e>H||hit(a,d,c2,e))return;box.push([a,d,c2,e]);
   if(!bxx[i]){bxx[i]=mk('text',{'font-size':f2,'text-anchor':'middle','dominant-baseline':'central',fill:q[4],stroke:'#fff','stroke-width':3,'stroke-linejoin':'round','paint-order':'stroke','letter-spacing':'.04em'});bxx[i].style.fontStyle='italic';bxx[i].style.fontWeight=600;bxx[i].textContent=q[0];lbg.appendChild(bxx[i])}
   bxx[i].setAttribute('x',x.toFixed(1));bxx[i].setAttribute('y',y.toFixed(1));sh(bxx[i])});
  /* villes : point + nom à droite (ou à gauche) */
  let nP=0;const city=i=>{const p=M.pl[i];if(p[4]>z)return;const x=sv.tx+p[1]*s,y=sv.ty+p[2]*s;if(x<2||y<2||x>W-2||y>H-2)return;
   const r=p[3]==2?5:p[3]==1?3.8:3.2;
   if(!dot[i]){dot[i]=mk('circle',{r,fill:p[3]==2?'#c62828':p[3]==1?'#2b2b2b':'#555',stroke:'#fff','stroke-width':p[3]==2?2:1.3});ptg.appendChild(dot[i])}
   if(quiz&&M.qz=='pl'){const st=qp.get(i);dot[i].setAttribute('r',st?r*2:r*1.6);dot[i].setAttribute('fill',st=='good'?'#1f9d5c':st=='bad'?'#d9423b':st=='hint'?'#ffc83d':'#2b2b2b');if(st=='hint'||st=='good'){if(!ptx[i]){ptx[i]=mk('text',{'font-size':fp,'dominant-baseline':'central',fill:'#1a1a1a',stroke:'#fff','stroke-width':3.5,'stroke-linejoin':'round','paint-order':'stroke'});ptx[i].style.fontWeight=700;ptx[i].textContent=p[0];lbg.appendChild(ptx[i])}ptx[i].setAttribute('x',(x+r*2+3).toFixed(1));ptx[i].setAttribute('y',y.toFixed(1));ptx[i].setAttribute('text-anchor','start');sh(ptx[i])}dot[i].setAttribute('cx',x.toFixed(1));dot[i].setAttribute('cy',y.toFixed(1));sh(dot[i]);return}else dot[i].setAttribute('r',r);
   if(!on){if(nP++>500)return;dot[i].setAttribute('cx',x.toFixed(1));dot[i].setAttribute('cy',y.toFixed(1));sh(dot[i]);return}
   if(lwP[i]==null){cx.font=`${p[3]==2?700:500} ${fp}px Hyperlegible,sans-serif`;lwP[i]=cx.measureText(p[0]).width}
   const L=lwP[i],h=fp*1.1;let side=1,a=x-r-1,c2=x+r+4+L,d=y-h/2,e=y+h/2;
   if(c2>W||hit(a,d,c2,e)){side=-1;a=x-r-4-L;c2=x+r+1;if(a<0||hit(a,d,c2,e))return}
   if(nP++>350)return;box.push([a,d,c2,e]);
   if(!ptx[i]){ptx[i]=mk('text',{'font-size':fp,'dominant-baseline':'central',fill:p[3]==2?'#8e1b1b':'#1a1a1a',stroke:'#fff','stroke-width':3.5,'stroke-linejoin':'round','paint-order':'stroke'});ptx[i].style.fontWeight=p[3]==2?700:500;ptx[i].textContent=p[0];lbg.appendChild(ptx[i])}
   const t=ptx[i];t.setAttribute('x',(x+side*(r+3)).toFixed(1));t.setAttribute('y',y.toFixed(1));t.setAttribute('text-anchor',side>0?'start':'end');
   dot[i].setAttribute('cx',x.toFixed(1));dot[i].setAttribute('cy',y.toFixed(1));sh(dot[i]);sh(t)};
  const region=i=>{const q=M.rl[i],x=sv.tx+q[1]*s,y=sv.ty+q[2]*s;if(x<0||y<0||x>W||y>H)return;
   if(lwR[i]==null){cx.font=`italic 500 ${fr}px Hyperlegible,sans-serif`;lwR[i]=cx.measureText(q[0]).width*1.06}
   const L=lwR[i];if(q[3]*s<L*.9||q[4]*s<fr*1.4)return;const a=x-L/2-2,c2=x+L/2+2,d=y-fr*.6,e=y+fr*.6;if(a<0||c2>W||d<0||e>H||hit(a,d,c2,e))return;box.push([a,d,c2,e]);
   if(!rtx[i]){rtx[i]=mk('text',{'font-size':fr,'text-anchor':'middle','dominant-baseline':'central',fill:'#4d5866',stroke:'#fff','stroke-width':3,'stroke-linejoin':'round','paint-order':'stroke','letter-spacing':'.04em'});rtx[i].style.fontStyle='italic';rtx[i].textContent=q[0];lbg.appendChild(rtx[i])}
   rtx[i].setAttribute('x',x.toFixed(1));rtx[i].setAttribute('y',y.toFixed(1));sh(rtx[i])};
  if(vOn)M.pl.forEach((p,i)=>{if(p[3]==2)city(i)});
  let nA=0;const air=i=>{const q=AP[i];if(q[4]>z)return;const x=sv.tx+q[1]*s,y=sv.ty+q[2]*s,r=fp*.62;if(x<r||y<r||x>W-r||y>H-r)return;
   if(hit(x-r,y-r,x+r,y+r))return;
   if(!apS[i]){apS[i]=mk('text',{'font-size':Math.round(fp*1.25),'text-anchor':'middle','dominant-baseline':'central',fill:q[3]?'#0d3c8c':'#3a5f9e',stroke:'#fff','stroke-width':3,'stroke-linejoin':'round','paint-order':'stroke'});apS[i].textContent='\u2708\ufe0e';lbg.appendChild(apS[i])}
   let tA=null;if(on){if(lwA[i]==null){cx.font=`${q[3]?600:500} ${fp}px Hyperlegible,sans-serif`;lwA[i]=cx.measureText(q[0]).width}const L=lwA[i],h=fp*1.1;let side=1,a=x-r,c2=x+r+3+L,d=y-h/2,e=y+h/2;
    if(c2>W||hit(a,d,c2,e)){side=-1;a=x-r-3-L;c2=x+r;if(a<0||hit(a,d,c2,e))side=0}
    if(side){box.push([a,d,c2,e]);if(!apT[i]){apT[i]=mk('text',{'font-size':fp,'dominant-baseline':'central',fill:'#0d3c8c',stroke:'#fff','stroke-width':3.5,'stroke-linejoin':'round','paint-order':'stroke'});apT[i].style.fontWeight=q[3]?600:500;apT[i].textContent=q[0];lbg.appendChild(apT[i])}
     tA=apT[i];tA.setAttribute('x',(x+side*(r+2)).toFixed(1));tA.setAttribute('y',y.toFixed(1));tA.setAttribute('text-anchor',side>0?'start':'end')}else box.push([x-r,y-r,x+r,y+r])}else box.push([x-r,y-r,x+r,y+r]);
   if(nA++>200)return;apS[i].setAttribute('x',x.toFixed(1));apS[i].setAttribute('y',y.toFixed(1));sh(apS[i]);if(tA)sh(tA)};
  if(AP&&$('.ae',b).checked)AP.forEach((q,i)=>air(i));
  if(rOn&&on&&z>=4)M.rl.forEach((q,i)=>region(i));
  if(vOn)M.pl.forEach((p,i)=>{if(p[3]!=2)city(i)})};
 const paint=i=>{const f=M.f[i],q=qs.get(i),t=TY(f);pa[i].setAttribute('fill',q?{good:'#1f9d5c',bad:'#d9423b',hint:'#ffc83d'}[q]:sel.has(i)?(IMG()?'rgba(255,213,79,.6)':'#ffd54f'):FILL(f,i));const k=STK();pa[i].setAttribute('stroke',t!='c'&&!PV()?'none':k[0])};
 const LT=f=>{if(!M.dep||f[0][0]!='d')return f[1];const c=f[0].slice(1),m=$('.dl',b).value;return m=='num'?c:m=='both'?c+' · '+f[1]:f[1]};
 const rivers=z=>{if(!rvg)return;const on=$('.fv',b).checked&&!!M.rv;rvg.style.display=on?'':'none';if(on)[...rvg.children].forEach(p=>{const r=+p.dataset.r;p.style.display=r==1||r==2&&z>=(cur=='monde'?2.5:1.3)||z>=(cur=='monde'?5:3)?'':'none'})};
 const fdOpts=()=>{const o=[['blanc','Fond blanc'],['couleur','Couleurs'],['relief','Reliefs'],['temp','Températures']];for(const t in M.th||{})if(THN[t])o.push([t,'Données : '+THN[t]]);$('.fd',b).innerHTML=o.map(x=>`<option value="${x[0]}">${x[1]}</option>`).join('');if(!o.some(x=>x[0]==fd))fd=['cont','ue','reg'].includes(fd)?'couleur':fd;$('.fd',b).value=fd;thLeg()};
 const thLeg=()=>{const L=$('.thl',b)||(()=>{const d=document.createElement('div');d.className='thl';d.style.cssText='position:absolute;left:10px;bottom:10px;background:rgba(255,255,255,.93);border-radius:.4em;padding:.35em .6em;font-size:.8em;pointer-events:none;display:none;max-width:60%';mp.appendChild(d);return d})();if(!mp.contains(L))mp.appendChild(L);
  const t=TH();if(!t){L.style.display='none';return}let names=M.thn&&M.thn[fd];if(fd=='cont')names=['Europe','Afrique','Asie','Amérique du Nord','Amérique du Sud','Océanie','Antarctique'];if(fd=='ue')names=['Pays de l’Union européenne'];
  const used=[...new Set(t.filter(v=>v>=0))].sort((a,c)=>a-c);L.innerHTML=`<b>${THN[fd]}</b><div style="display:flex;flex-wrap:wrap;gap:.2em .8em;margin-top:.2em">${used.map(v=>`<span style="display:inline-flex;align-items:center;gap:.3em"><i style="width:.9em;height:.9em;border-radius:.2em;background:${TP[v%TP.length]};border:1px solid #8a96a3;display:inline-block"></i>${names?names[v]:v}</span>`).join('')}</div>`;L.style.display=''};
 const hideInf=()=>{const d=$('.inf',mp);if(d)d.style.display='none'};
 const showInf=i=>{const d=$('.inf',mp);if(!d)return;const f=M.f[i];$('.in1',d).textContent=f[1];$('.in2',d).textContent=(M.inf&&M.inf[i])||'';d.style.display=''};
 /* jeu « Trouve… » */
 const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
 const qZones=()=>{const z=$('.qzz',mp);if(!z)return;if(cur=='monde'&&M.th?.cont){z.innerHTML=['Le monde entier','Europe','Afrique','Asie','Amérique du Nord','Amérique du Sud','Océanie'].map((n,i)=>`<option value="${i-1}">${n}</option>`).join('');z.value=store.get('czone','-1');z.style.display='';z.onchange=()=>{store.set('czone',z.value);qStart()}}else z.style.display='none'};
 const qPool=()=>{if(M.qz=='pl')return M.pl.map((p,i)=>i);const zn=cur=='monde'?+($('.qzz',mp)?.value??-1):-1;const big=cur=='monde'?9:cur=='europe'?10:4;
  return M.f.map((f,i)=>i).filter(i=>{const f=M.f[i];if(TY(f)!='c'||!f[9])return false;if(Math.max(f[5],f[6])<big)return false;if(zn>=0&&M.th.cont[i]!=zn)return false;return true})};
 const qScore=()=>{const e=$('.qsc',mp);if(e)e.textContent=`Score : ${qok} / ${qtot}`};
 const qClear=()=>{const o=[...qs.keys()];qs.clear();o.forEach(paint);qp.clear()};
 const qNext=()=>{clearTimeout(qtm);qbusy=0;qClear();if(!pool.length){pool=shuffle(qPool());if(!pool.length){$('.qt',mp).textContent='—';return}}tgt=pool.pop();$('.qt',mp).textContent=M.qz=='pl'?M.pl[tgt][0]:M.f[tgt][1];apply()};
 const qStart=()=>{qok=0;qtot=0;qScore();qZones();pool=shuffle(qPool());const p=$('.qzp',mp);if(p)p.style.display='flex';hideInf();const o=[...sel];sel.clear();o.forEach(paint);qNext()};
 const qAnswer=i=>{if(qbusy||tgt<0)return;qbusy=1;qtot++;const ok=i==tgt;if(ok)qok++;
  if(M.qz=='pl'){qp.set(i,ok?'good':'bad');if(!ok)qp.set(tgt,'hint')}else{qs.set(i,ok?'good':'bad');paint(i);if(!ok){qs.set(tgt,'hint');paint(tgt)}}
  qScore();apply();qtm=setTimeout(qNext,ok?900:2200)};
 const setMode=m=>{quiz=m=='qz';$$('.md button',b).forEach(x=>x.classList.toggle('pri',x.dataset.m==m));const p=$('.qzp',mp);if(quiz)qStart();else{clearTimeout(qtm);qClear();tgt=-1;if(p)p.style.display='none'}apply()};
 $('.md',b).onclick=e=>{const m=e.target.closest('button')?.dataset.m;if(m)setMode(m)};
 mp.addEventListener('click',e=>{if(e.target.closest('.qn')){clearTimeout(qtm);if(!qbusy&&tgt>=0){qtot++;qScore()}qNext()}});
 $('.dl',b).value=store.get('cdl','nom');$('.dl',b).onchange=e=>{store.set('cdl',e.target.value);M.f.forEach((f,i)=>{if(tx[i])tx[i].textContent=LT(f)});fsC=0;apply()};
 $('.fv',b).checked=store.get('cfleuves',false);$('.fv',b).onchange=e=>{store.set('cfleuves',e.target.checked);apply()};
 $('.pv',b).checked=store.get('cvoisins',true);$('.pv',b).onchange=e=>{store.set('cvoisins',e.target.checked);pa.forEach((p,i)=>paint(i));apply()};
 $('.fd',b).onchange=e=>{fd=e.target.value;store.set('cfond',fd);const k=STK();pa.forEach((p,i)=>{paint(i);p.setAttribute('stroke-width',k[1])});setBg();thLeg()};
 $('.rt',b).checked=store.get('croutes',false);$('.ae',b).checked=store.get('caero',false);$('.rt',b).onchange=e=>{store.set('croutes',e.target.checked);apply()};$('.ae',b).onchange=e=>{store.set('caero',e.target.checked);apply()};
 $('.mb',b).onclick=e=>{const k=e.target.dataset.k;if(k)load(k)};
 $('.nm',b).onchange=apply;$('.rp',b).onchange=apply;$('.vl',b).onchange=apply;$('.rgc',b).onchange=apply;$('.zi',b).onclick=()=>zoomAt(1.6,cw()/2,ch()/2);$('.zo',b).onclick=()=>zoomAt(1/1.6,cw()/2,ch()/2);$('.rs',b).onclick=fit;
 $('.ds',b).onclick=()=>{const o=[...sel];sel.clear();o.forEach(paint);hideInf();apply()};
 mp.addEventListener('wheel',e=>{e.preventDefault();const r=mp.getBoundingClientRect();zoomAt(Math.exp(-e.deltaY*.0016),e.clientX-r.left,e.clientY-r.top)},{passive:false});
 mp.addEventListener('dblclick',e=>{const r=mp.getBoundingClientRect();zoomAt(2,e.clientX-r.left,e.clientY-r.top)});
 let mv=0,dt=null;const pos=e=>{const r=mp.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
 mp.addEventListener('pointerdown',e=>{if(e.target.closest('.qzp'))return;P.set(e.pointerId,pos(e));try{mp.setPointerCapture(e.pointerId)}catch(_){}if(P.size==1){mv=0;dt=e.target}else mv=99;mp.style.cursor='grabbing'});
 mp.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;const o=[...P.values()].map(p=>({...p})),p=pos(e);P.set(e.pointerId,p);const n=[...P.values()];
  if(n.length>=2){const d=q=>Math.hypot(q[0].x-q[1].x,q[0].y-q[1].y),m=q=>({x:(q[0].x+q[1].x)/2,y:(q[0].y+q[1].y)/2}),om=m(o),nm=m(n);sv.tx+=nm.x-om.x;sv.ty+=nm.y-om.y;zoomAt(d(n)/(d(o)||1),nm.x,nm.y)}
  else{const dx=p.x-o[0].x,dy=p.y-o[0].y;mv+=Math.abs(dx)+Math.abs(dy);sv.tx+=dx;sv.ty+=dy;clamp();apply()}});
 const up=e=>{if(!P.has(e.pointerId))return;
  if(P.size==1&&mv<8&&quiz&&M.qz=='pl'&&!e.target.closest('.qzp')){const p=pos(e);let bi=-1,bd=1e9;M.pl.forEach((q,j)=>{const d=Math.hypot(sv.tx+q[1]*sv.s-p.x,sv.ty+q[2]*sv.s-p.y);if(d<bd){bd=d;bi=j}});if(bi>=0&&bd<26)qAnswer(bi)}
  else if(P.size==1&&mv<8&&dt&&dt.dataset&&dt.dataset.i!=null){const i=+dt.dataset.i,f=M.f[i];if(f[9]&&(TY(f)=='c'||PV())){if(quiz){if(TY(f)=='c'&&M.qz!='pl')qAnswer(i)}else{sel.has(i)?sel.delete(i):sel.add(i);paint(i);sel.has(i)?showInf(i):hideInf();apply()}}}
  P.delete(e.pointerId);if(!P.size)mp.style.cursor='grab'};
 mp.addEventListener('pointerup',up);mp.addEventListener('pointercancel',up);
 const ro=new ResizeObserver(()=>{if(!M)return;const was=Math.abs(sv.s-minS)<1e-6;minS=Math.min(cw()/M.w,ch()/M.h)||1;if(was)fit();else{clamp();apply()}});ro.observe(mp);
 w._clean=()=>{ro.disconnect();cancelAnimationFrame(raf);clearTimeout(qtm)};
 load(MP.some(m=>m[0]==store.get('carte','monde'))?store.get('carte','monde'):'monde')}});
/* bulle de confirmation */
function askYes(btn,msg,yes){$('#ask')?.remove();const d=document.createElement('div');d.id='ask';d.innerHTML=`<span>${msg}</span><button class="y">Oui</button><button class="n">Non</button>`;document.body.appendChild(d);
 const r=btn.getBoundingClientRect(),W=d.offsetWidth,H=d.offsetHeight;let x=r.left+r.width/2>innerWidth/2?r.left-W-8:r.right+8,y=r.top+r.height/2-H/2;d.style.left=Math.max(6,Math.min(innerWidth-W-6,x))+'px';d.style.top=Math.max(6,Math.min(innerHeight-H-6,y))+'px';
 const close=()=>{d.remove();removeEventListener('pointerdown',out,true)},out=e=>{if(!d.contains(e.target))close()};setTimeout(()=>addEventListener('pointerdown',out,true),0);
 $('.y',d).onclick=()=>{close();yes()};$('.n',d).onclick=close}
/* ---------- menus ---------- */
const AV_KEY='tbi_avent2026',AV_FILE='Calendrier de l\'Avent 2026.json';
const avLocal=()=>{try{const v=JSON.parse(localStorage.getItem(AV_KEY)||'null');return v&&v.opened?v:null}catch(e){return null}};
async function avDir(ask){if(window.__tbiApp)return await window.__tbiApp.dossier('outils');const h=await idb('readonly',q=>q.get('aventDir'));if(!h)return null;let p='denied';try{p=await h.queryPermission({mode:'readwrite'});if(p!='granted'&&ask)p=await h.requestPermission({mode:'readwrite'})}catch(e){}return p=='granted'?h:false}
async function avRead(h){try{const f=await(await h.getFileHandle(AV_FILE)).getFile();return{mod:f.lastModified,v:JSON.parse(await f.text())}}catch(e){return null}}
async function avWrite(h,v){const w=await(await h.getFileHandle(AV_FILE,{create:true})).createWritable();await w.write(JSON.stringify(v));await w.close();const f=await avRead(h);return f?f.mod:0}
T('avent',{t:'Calendrier de l\'Avent',i:'<span class=ic-gift></span>',c:'cl',w:1400,h:860,init(b,w){b.style.cssText='padding:0;display:flex;position:relative';w.classList.add('max');
 const f=document.createElement('iframe');f.style.cssText='flex:1;border:0;width:100%;height:100%';
 const pill=document.createElement('button');pill.style.cssText='position:absolute;right:130px;bottom:12px;z-index:5;font:14px Hyperlegible,sans-serif;padding:7px 14px;border-radius:18px;border:1px solid #fff3;background:#0003;color:#fffb;cursor:pointer';b.append(f,pill);
 let h=null,mod=0,iv=0;const st=(t,tip)=>{pill.innerHTML=t;pill.title=tip||''};
 const hm=()=>new Date().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});
 async function sync(first){if(!h)return;const r=await avRead(h),l=avLocal(),lt=l?(l.t||1):-1;
  try{if(r&&r.v&&r.v.opened&&(r.v.t||0)>lt){localStorage.setItem(AV_KEY,JSON.stringify(r.v));mod=r.mod;if(!first)f.contentWindow.postMessage({aventSet:r.v},'*')}
  else if(l&&(!r||lt>(r.v&&r.v.t||0))){if(!l.t)l.t=1;mod=await avWrite(h,l)}else if(r)mod=r.mod;st('<span class=ic-cloud></span> Synchronisé '+hm(),'Fichier « '+AV_FILE+' » dans le dossier de données')}catch(e){st('<span class=ic-triangle-alert></span> Synchro impossible','Clique pour réessayer');h=false}}
 async function start(ask){h=await avDir(ask);if(h===null)st('<span class=ic-cloud></span> Synchroniser','Choisir une fois le dossier de données de l\'outil');else if(h===false)st('<span class=ic-lock-open></span> Autoriser la synchronisation');else await sync(true)}
 pill.onclick=async()=>{if(h){await sync();return}
  if(h===false||await idb('readonly',q=>q.get('aventDir'))){await start(true);if(h)f.contentWindow.postMessage({aventSet:avLocal()},'*');return}
  if(!window.showDirectoryPicker){toast('Ce navigateur ne permet pas de choisir un dossier (Chrome, Edge, ou Brave avec le flag).');return}
  try{const d=await showDirectoryPicker({id:'avent',mode:'readwrite'});await idb('readwrite',q=>q.put(d,'aventDir'));await start(true);if(h)f.contentWindow.postMessage({aventSet:avLocal()},'*')}catch(e){if(e.name!='AbortError')toast('Choix du dossier bloqué ('+e.name+')')}};
 const onMsg=async e=>{if(e.source==f.contentWindow&&e.data&&e.data.avent&&h){try{const l=avLocal();if(l)mod=await avWrite(h,l);st('<span class=ic-cloud></span> Synchronisé '+hm())}catch(er){st('<span class=ic-triangle-alert></span> Synchro impossible','Clique pour réessayer');h=false}}};
 addEventListener('message',onMsg);
 iv=setInterval(async()=>{if(!h)return;const r=await avRead(h);if(r&&r.mod!=mod)sync()},20000);
 w._clean=()=>{clearInterval(iv);removeEventListener('message',onMsg)};
 st('<span class=ic-cloud></span> …');start(true).finally(()=>{f.srcdoc=new TextDecoder().decode(Uint8Array.from(atob(AVENT_SRC),c=>c.charCodeAt(0)))})}});
const AVENT_SRC=window.__TBI.AVENT_SRC;
/* 08-12 : Roue à histoires */
const RHX_D={p:['un pirate peureux','une sorcière maladroite','un chevalier qui a peur du noir','une princesse inventrice','un dragon végétarien','un détective distrait','un robot qui rêve d\'être humain','une exploratrice du Grand Nord','un fantôme timide','un chat qui parle'],
 l:['un château hanté','une île déserte','une forêt enchantée','un vaisseau spatial','une ville suspendue dans les nuages','une bibliothèque sans fin','un marché sous la mer','un train de nuit','un désert brûlant','une grotte de glace'],
 o:['une boussole qui montre ce qu\'on cherche','une clé de glace','un parapluie qui fait voler','une boîte à musique qui arrête le temps','une carte qui se dessine toute seule','une potion sans étiquette','un miroir qui parle','un œuf mystérieux','une montre qui remonte le temps','une vieille lampe qui brille la nuit'],
 c:['Commencer par une phrase-pépite','Écrire au moins un dialogue','Écrire au passé simple','Utiliser 3 groupes nominaux enrichis','Finir par une question','Écrire à la 1re personne']};
const RHX_H={'Commencer par une phrase-pépite':'Ta première phrase doit donner envie de lire la suite : une image, un mystère ou une surprise.',
 'Écrire au moins un dialogue':'Fais parler tes personnages : guillemets, tirets et verbes de parole (dit, demanda, s\'écria…).',
 'Écrire au passé simple':'Raconte les actions au passé simple (il marcha, elle ouvrit, ils virent) et les descriptions à l\'imparfait.',
 'Utiliser 3 groupes nominaux enrichis':'Ajoute à tes noms un adjectif, un complément du nom ou une relative : « une forêt sombre aux arbres tordus ».',
 'Finir par une question':'Ta dernière phrase est une question qui fait réfléchir le lecteur ou imaginer la suite.',
 'Écrire à la 1re personne':'Le héros est le narrateur : il raconte lui-même son histoire, utilise « je ».'};
const rhxT=t=>String(t||'').split('-->')[0].trim(),rhxH=t=>{t=String(t||'');const i=t.indexOf('-->');return i>=0?t.slice(i+3).trim():RHX_H[t.trim()]||''};
const RHX_B=[['Pour commencer','#3b6fd4',['Il était une fois','Un jour','Ce matin-là','Il y a bien longtemps','Par une nuit d\'orage','Au début']],
 ['Pour enchaîner','#2e9d63',['puis','ensuite','après','alors','plus tard','le lendemain','peu après','quelques minutes plus tard','pendant ce temps','au même moment']],
 ['Pour une surprise','#c4572b',['soudain','tout à coup','brusquement','à cet instant','sans prévenir','mais voilà que']],
 ['Pour expliquer','#7b56c8',['car','parce que','comme','donc','c\'est pourquoi','si bien que','alors']],
 ['Pour opposer','#b88518',['mais','pourtant','cependant','malgré','au contraire','or']],
 ['Pour ajouter','#0f8a9d',['et','aussi','de plus','en plus','même','également']],
 ['Pour finir','#5b6472',['enfin','finalement','pour finir','depuis ce jour','à partir de ce moment-là']],
 ['Conjonctions de coordination','#3b6fd4',['mais','ou','et','donc','or','ni','car'],'Mais où est donc Ornicar ?'],
 ['Au lieu de « dire »','#2e9d63',['demander','répondre','s\'écrier','murmurer','chuchoter','crier','ajouter','expliquer','répliquer','bafouiller']],
 ['Au lieu de « aller »','#c4572b',['courir','se précipiter','filer','avancer','s\'approcher','se diriger','s\'enfuir','grimper']],
 ['Au lieu de « voir »','#7b56c8',['apercevoir','remarquer','découvrir','observer','contempler','distinguer']],
 ['Ne pas répéter le personnage','#b88518',['il / elle','lui','le / la','notre héros','notre héroïne','ce dernier','cette dernière','le pauvre…','la courageuse…'],'Remplace aussi le nom par un autre groupe nominal : le pirate → le marin, le vieux loup de mer.']];
const RHX_K=[['p','Personnage','user','Personnages'],['l','Lieu','map-pin','Lieux'],['o','Objet','gem','Objets'],['c','Contrainte','list-checks','Contraintes']];
T('roue',{t:'Roue à histoires',i:'<span class=ic-ferris-wheel></span>',c:'fr',w:1300,h:800,init(b,w){w.classList.add('max');b.classList.add('rhx');
 const L=()=>Object.assign({},RHX_D,store.get('rhx_l',{}));
 let S=Object.assign({cur:{},lk:{},c:1,d:10},store.get('rhx_st',{})),busy=0,ac=null;
 const keep=()=>store.set('rhx_st',S),ks=()=>RHX_K.filter(k=>k[0]!='c'||S.c);
 b.innerHTML=`<div class="rhx-bar"><button class="pri rhx-go"><span class=ic-sparkles></span> Lancer</button><button class="rhx-c"><span class=ic-list-checks></span> Contrainte</button><select class=rhx-d>${[5,10,15,20,25,30].map(m=>`<option value=${m}>${m} min</option>`).join('')}</select><button class=rhx-w><span class=ic-hourglass></span> Écrire</button><button class=rhx-a><span class=ic-expand></span> Affichage</button><button class=rhx-bo><span class=ic-toolbox></span> Boîte à mots</button><button class=rhx-e><span class=ic-square-pen></span> Listes</button></div><div class=rhx-g></div><div class=rhx-tp></div><div class=rhx-A></div><div class=rhx-E></div><div class=rhx-B><div class=rhx-bar><b style="font-size:1.1em"><span class=ic-toolbox></span> Boîte à mots</b><button class="pri rhx-bf"><span class=ic-check></span> Fermer</button></div><div class=rhx-bg>${RHX_B.map(([n,c,a,x])=>`<div class=rhx-bc style="--a:${c}"><h4>${n}</h4><div>${a.map(m=>`<span class=w>${esc(m)}</span>`).join('')}</div>${x?`<small>${esc(x)}</small>`:''}</div>`).join('')}<div class=rhx-bi></div></div></div>`;
 const G=$('.rhx-g',b),A=$('.rhx-A',b),E=$('.rhx-E',b),cell=t=>`<div${t?'':' class=q'}>${t?esc(rhxT(t)):'?'}</div>`;
 const grid=()=>{const K=ks();G.style.setProperty('--n',K.length);$('.rhx-c',b).classList.toggle('on',!!S.c);
  tipU();G.innerHTML=K.map(([k,n,i])=>`<div class="rhx-r${S.lk[k]?' lk':''}" data-k=${k}><div class=rhx-h><span class=ic-${i}></span> ${n}<button class=rhx-l data-k=${k} title="${S.lk[k]?'Libérer':'Garder'}"><span class=ic-${S.lk[k]?'lock':'lock-open'}></span></button></div><div class=rhx-v><div class=rhx-s>${cell(S.cur[k])}</div></div></div>`).join('')};
 const tip=()=>{const c=S.cur,K=ks();if(!K.every(([k])=>c[k]))return '';const h=S.c?rhxH(c.c):'';
  return `<div class=rhx-tip><span class=ic-lightbulb></span><div><b>Pour te lancer :</b> qui est ${esc(c.p)} ? Que veut ce personnage ? Quel problème se pose dans ce lieu ? À quoi va servir ${esc(c.o)} ?${h?`<br><b>${esc(rhxT(c.c))} :</b> ${esc(h)}`:''}</div></div>`};
 const tipU=()=>{$('.rhx-tp',b).innerHTML=busy?'':tip()};
 const aff=on=>{b.classList.toggle('aff',on);if(on)A.innerHTML=`<button class=rhx-x><span class=ic-arrow-left></span> Retour</button><button class="rhx-xb rhx-bo"><span class=ic-toolbox></span> Boîte à mots</button>`+ks().map(([k,n,i])=>`<div class=rhx-ai data-k=${k}><span class=ic-${i}></span><small>${n}</small><span>${S.cur[k]?esc(rhxT(S.cur[k])):'?'}</span></div>`).join('')+tip()};
 const tock=()=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=660;o.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(.35,t);g.gain.exponentialRampToValueAtTime(.001,t+.12);o.start(t);o.stop(t+.13)}catch(e){}};
 const spin=()=>{if(busy)return;const Ls=L(),K=ks().filter(k=>!S.lk[k[0]]);if(!K.length)return;busy=1;tipU();let n=0;
  K.forEach(([k],i)=>{const r=$(`.rhx-r[data-k=${k}]`,G),v=$('.rhx-v',r),st=$('.rhx-s',r),a=Ls[k].length?Ls[k]:RHX_D[k];
   let f=pick(a);if(a.length>1)while(f==S.cur[k])f=pick(a);
   const seq=[S.cur[k]||''];for(let j=0;j<14+i*5;j++)seq.push(pick(a));seq.push(f);
   st.style.transition='none';st.style.transform='translateY(0)';st.innerHTML=seq.map(cell).join('');v.classList.add('spin');void st.offsetHeight;
   const H=v.clientHeight,d=1.5+i*.6;st.style.transition=`transform ${d}s cubic-bezier(.12,.6,.2,1)`;st.style.transform=`translateY(${-(seq.length-1)*H}px)`;
   S.cur[k]=f;setTimeout(()=>{if(!st.isConnected)return;st.style.transition='none';st.style.transform='';st.innerHTML=cell(f);v.classList.remove('spin');tock();if(++n==K.length){busy=0;keep();tipU()}},d*1000+40)})};
 const ed=()=>{const Ls=L();E.innerHTML=`<div class=rhx-bar><b style="font-size:1.1em">Listes de la roue</b><button class=rhx-df><span class=ic-list-restart></span> Listes par défaut</button><button class="pri rhx-ok"><span class=ic-check></span> Terminé</button></div><div class=rhx-cols>${RHX_K.map(([k,n,i,pl])=>`<div class=rhx-col data-k=${k}><h4><span class=ic-${i}></span> ${pl} (${Ls[k].length})</h4>${k=='c'?'<small class=rhx-hn>Aide aux élèves : écrire « --> » puis le conseil.</small>':''}<div class=rhx-add><input placeholder="Ajouter…"><button data-add=${k} title="Ajouter"><span class=ic-plus></span></button></div><div class=rhx-li>${Ls[k].map((t,j)=>`<div class=rhx-it data-j=${j}><span class=rhx-t title="Toucher pour modifier">${esc(k=='c'&&!t.includes('-->')&&RHX_H[t]?t+' --> '+RHX_H[t]:t)}</span><button data-mod=${j} title="Modifier"><span class=ic-square-pen></span></button><button data-del=${j} title="Retirer"><span class=ic-x></span></button></div>`).join('')}</div></div>`).join('')}</div>`};
 const setL=(k,a)=>{const o=store.get('rhx_l',{});o[k]=a;store.set('rhx_l',o);ed()};
 const mod=(k,j)=>{const it=$(`.rhx-col[data-k=${k}] .rhx-it[data-j="${j}"]`,E);if(!it||$('input',it))return;const sp=$('.rhx-t',it),o0=L()[k][j],old=k=='c'&&!o0.includes('-->')&&RHX_H[o0]?o0+' --> '+RHX_H[o0]:o0,inp=document.createElement('input');inp.value=old;inp.className='rhx-in';sp.replaceWith(inp);inp.focus();inp.select();let done=0;
  const fin=ok=>{if(done)return;done=1;const v=inp.value.trim(),a=L()[k].slice();if(ok&&v&&v!=old){a[j]=v.replace(/\s*-->\s*/,' --> ');if(S.cur[k]==o0)S.cur[k]=a[j],keep();setL(k,a)}else ed()};
  inp.onkeydown=e=>{e.stopPropagation();if(e.key=='Enter')fin(1);if(e.key=='Escape')fin(0)};inp.onblur=()=>setTimeout(()=>fin(1),150)};
 E.addEventListener('click',e=>{const tx=e.target.closest('.rhx-t');if(tx){const it=tx.closest('.rhx-it');mod(it.closest('.rhx-col').dataset.k,+it.dataset.j);return}
  const t=e.target.closest('button');if(!t)return;const col=t.closest('.rhx-col'),k=col&&col.dataset.k;
  if(t.dataset.mod!=null){const i=$('.rhx-in',t.parentNode);i?i.blur():mod(k,+t.dataset.mod);return}
  if(t.dataset.del!=null){const a=L()[k].slice();a.splice(+t.dataset.del,1);setL(k,a)}
  if(t.dataset.add){const inp=$('input',col),v=inp.value.trim();if(v){setL(k,L()[k].concat(v));$(`.rhx-col[data-k=${k}] input`,E).focus()}}
  if(t.classList.contains('rhx-df'))askYes(t,'Revenir aux listes par défaut ?',()=>{store.set('rhx_l',{});ed()});
  if(t.classList.contains('rhx-ok'))b.classList.remove('ed')});
 E.addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.tagName=='INPUT')$('[data-add]',e.target.parentNode).click()});
 /* 13-12 : minuteur d'écriture (ou chrono) affiché à droite du rappel dans la boîte à mots */
 const tw=()=>{const W=$$('#wins .win');return W.find(x=>x._id=='minuteur'&&x._mini)||W.find(x=>x._id=='chrono'&&x._mini)};let bti=null;
 const hw=m=>{$$('#wins .win.rhx-hw').forEach(x=>{if(x!==m)x.classList.remove('rhx-hw')});if(m)m.classList.add('rhx-hw')};
const btU=()=>{if(!b.isConnected||!b.classList.contains('bx')){clearInterval(bti);bti=null;hw(null);return}const bi=$('.rhx-bi',b),m=tw();hw(m&&!m.classList.contains('mn')?m:null);let el=$('.rhx-bt',bi);if(bi.classList.contains('hc')!=!!m){bi.classList.toggle('hc',!!m);bfit()}if(!m){if(el)el.remove();return}
  if(!el){el=document.createElement('button');el.className='rhx-bt';el.title='Pause / reprise';el.innerHTML=`<span class=ic-${m._id=='chrono'?'timer':'hourglass'}></span><b></b><small></small>`;bi.appendChild(el)}
  const on=m._mini.on(),al=m.classList.contains('alarm');$('b',el).textContent=m._mini.txt();el.classList.toggle('off',!on&&!al);el.classList.toggle('al',al);$('small',el).textContent=al?'Terminé':!on?'En pause':m._id=='chrono'?'Chrono':'Temps restant'};
 /* 16-12 : la boîte à mots tient sans défilement (police réduite au besoin) */
 const bfit=()=>{const g=$('.rhx-bg',b);if(!g||!b.classList.contains('bx'))return;let f=1;g.style.fontSize='';while(g.scrollHeight>g.clientHeight+1&&f>.5){f-=.03;g.style.fontSize=f+'em'}};
 try{new ResizeObserver(()=>bfit()).observe($('.rhx-B',b))}catch(e){}
 const sel=$('.rhx-d',b);sel.value=S.d;sel.onchange=()=>{S.d=+sel.value;keep()};
 b.addEventListener('click',e=>{const t=e.target.closest('button');if(!t||E.contains(t))return;
  if(t.classList.contains('rhx-go'))spin();
  if(t.classList.contains('rhx-l')&&!busy){S.lk[t.dataset.k]=!S.lk[t.dataset.k];keep();grid()}
  if(t.classList.contains('rhx-c')&&!busy){S.c=S.c?0:1;keep();grid()}
  if(t.classList.contains('rhx-a'))aff(true);
  if(t.classList.contains('rhx-bo')){$('.rhx-bi',b).innerHTML=ks().map(([k,n,i])=>`<div class=rhx-ai data-k=${k}><span class=ic-${i}></span><small>${n}</small><span>${S.cur[k]?esc(rhxT(S.cur[k])):'?'}</span></div>`).join('');b.classList.add('bx');btU();bfit();clearInterval(bti);bti=setInterval(btU,250)}
  if(t.classList.contains('rhx-bt')){const m=tw();if(m)m._mini.tog();btU()}
  if(t.classList.contains('rhx-bf')){b.classList.remove('bx');hw(null)}
  if(t.classList.contains('rhx-x'))aff(false);
  if(t.classList.contains('rhx-e')){ed();b.classList.add('ed')}
  if(t.classList.contains('rhx-w')){aff(true);const sec=S.d*60,m=$$('#wins .win').find(x=>x._id=='minuteur'&&x._go);if(m)m._go(sec);else{openTool('minuteur',{t:'Minuteur d\'écriture',s:sec});const n=$$('#wins .win').filter(x=>x._id=='minuteur').pop();if(n&&store.get('win_minuteur',{}).l==null){n.style.left=Math.max(6,innerWidth-n.offsetWidth-24)+'px';n.style.top='70px'}}}});
 grid()}});

/* 11-12 : navigateur protégé (application seulement ; filtrage dans main.js : DNS familial, SafeSearch, YouTube restreint, mots interdits, pas de téléchargement) */
T('nav',{t:'Navigateur',i:'<span class=ic-compass></span>',c:'cl',w:1300,h:780,init(b,w){b.style.cssText='display:flex;flex-direction:column;padding:0';
 if(!window.tbiApp){b.innerHTML='<div style="margin:auto;text-align:center;padding:1em">Le navigateur protégé fonctionne seulement dans l\'application Tableau TBI.</div>';return}
 const HOME='https://www.google.fr/';
 b.innerHTML=`<div class="row nvb"><button data-n="b" title="Page précédente" disabled><span class=ic-arrow-left></span></button><button data-n="f" title="Page suivante" disabled><span class=ic-arrow-right></span></button><button data-n="r" title="Recharger"><span class=ic-rotate-cw></span></button><button data-n="h" title="Accueil"><span class=ic-house></span></button><span class="nvs" title="Navigation filtrée"><span class=ic-shield-check></span></span><input class="nvu" placeholder="Adresse ou recherche" spellcheck="false" autocomplete="off"><button data-n="g" class="pri" title="Aller"><span class=ic-search></span></button><button data-n="zo" title="Dézoomer"><span class=ic-zoom-out></span></button><b class="nvz" data-n="z1" title="Taille d'origine">100 %</b><button data-n="zi" title="Zoomer"><span class=ic-zoom-in></span></button></div><div class="nvc"><webview partition="persist:nav" allowpopups></webview><div class="nvx" hidden><span class=ic-shield-check></span><b>Page bloquée</b><span>Ce site n'est pas adapté à la classe.</span><button data-n="bx">Revenir</button></div></div>`;
 const wv=$('webview',b),u=$('.nvu',b),x=$('.nvx',b),bk=$('[data-n=b]',b),fw=$('[data-n=f]',b);let z=store.get('nav_z',1.25),rdy=0;
 const zm=()=>{$('.nvz',b).textContent=Math.round(z*100)+' %';if(rdy)try{wv.setZoomFactor(z)}catch(e){}};
 const st=()=>{if(!rdy)return;try{bk.disabled=!wv.canGoBack()&&x.hidden;fw.disabled=!wv.canGoForward()}catch(e){}};
 const go=t=>{t=(t||'').trim();if(!t)return;let url;if(/^https?:\/\//i.test(t))url=t;else if(!/\s/.test(t)&&/^[\w-]+(\.[\w-]+)+([\/?#].*)?$/.test(t))url='https://'+t;else url='https://www.google.fr/search?safe=active&q='+encodeURIComponent(t);x.hidden=true;rdy?wv.loadURL(url).catch(()=>{}):(wv.src=url)};
 wv.addEventListener('dom-ready',()=>{rdy=1;zm();st()});
 const nv=e=>{if(e.isMainFrame===false)return;u.value=e.url;x.hidden=true;st()};wv.addEventListener('did-navigate',nv);wv.addEventListener('did-navigate-in-page',nv);
 wv.addEventListener('did-fail-load',e=>{if(e.isMainFrame&&e.errorCode==-20){x.hidden=false;u.value=e.validatedURL||u.value;st()}});
 b.addEventListener('click',e=>{const n=e.target.closest('[data-n]');if(!n)return;const k=n.dataset.n;
  if(k=='b'){if(!x.hidden){x.hidden=true;st()}else if(rdy&&wv.canGoBack())wv.goBack()}
  if(k=='bx'){x.hidden=true;st()}
  if(k=='f'&&rdy&&wv.canGoForward())wv.goForward();
  if(k=='r'&&rdy){x.hidden=true;wv.reload()}
  if(k=='h')go(HOME);
  if(k=='g')go(u.value);
  if(k=='zi'||k=='zo'||k=='z1'){z=k=='z1'?1:Math.max(.5,Math.min(3,Math.round((z+(k=='zi'?.1:-.1))*10)/10));store.set('nav_z',z);zm()}});
 u.addEventListener('keydown',e=>{if(e.key=='Enter'){e.preventDefault();go(u.value);u.blur()}});
 u.addEventListener('focus',()=>setTimeout(()=>u.select(),0));
 w.classList.add('max');w._clean=()=>{try{wv.stop()}catch(e){}};
 zm();wv.src=HOME;u.value=HOME}});

['numeration','glisse','fractions','fdec','droite'].forEach(k=>TOOLS[k]&&(TOOLS[k].fit=1));
const MENU={cl:['minuteur','chrono','tirage','groupes','places','metiers','ateliers','appel','sac','travail','bruit','des','date','score','texte','mental','webcam','cartes','avent','musee','nav'],fr:['phrase','conj','homo','temps','natures','ponct','dico','roue'],ma:['ops','cm','numeration','glisse','conversion','fractions','fdec','droite','ndj'],ge:['polygones','angles','solides'],jx:['quiz','sudoku','laby','croises','morpion','p4','p4x','motsmeles']};
const menu=$('#menu');let curM=null;
function showMenu(m){if(curM==m){menu.classList.remove('open');curM=null;return}if(cv.classList.contains('on'))toggleDraw(false);curM=m;
 if(m=='fond'){const FK=Math.min(store.get('subfond',0),2),FL=[[['blanc','<span class=fsw-b></span> Blanc'],['seyes','<span class=ic-notebook></span> Seyes'],['lignage','<span class=fsw-l></span> Lignage adapté'],['quad','<span class=ic-grid-3x3></span> Quadrillage'],['points','<span class=ic-grip></span> Pointillés'],['vert','<span class=fsw-v></span> Tableau vert'],['noir','<span class=fsw-n></span> Noir']],FD2L.c,FD2L.p][FK];menu.innerHTML=`<div class="tabs">${['<span class=ic-notebook></span> Fonds','<span class=ic-brush></span> Coloriages','<span class=ic-image></span> Paysages'].map((t,i)=>`<button data-sub="${i}" data-sm="fond" class="${i==FK?'on':''}">${t}</button>`).join('')}</div>`+FL.map(([k,l])=>`<button data-bg="${k}">${l}</button>`).join('')+(FK>0?`<div class="lab">${(FK==1?FD2L.c:FD2L.p).length?'':'Aucune image. '}Ajoutez vos images (PNG, JPG, SVG…) dans le dossier de données › Fonds › ${FK==1?'Coloriages':'Paysages'} : le nom du fichier devient le nom du fond.</div>`:'')+(FK==0&&window._infMB?window._infMB():'')+(FK==0?`<div class="lab">Taille des carreaux <input type="range" id="usz" min="8" max="30" value="${parseInt(getComputedStyle(document.documentElement).getPropertyValue('--u'))||14}"></div>`:'');
  if($('#usz'))$('#usz').oninput=e=>{document.documentElement.style.setProperty('--u',e.target.value+'px');store.set('u',e.target.value)}}
 else if(m=='ln')menu.innerHTML='<div class="lab">Raccourcis (s\'ouvrent dans le tableau)</div>'+liens().map((l,i)=>`<button data-ln="${i}"><b>${icoH(l.i)}</b>${esc(l.t)}</button>`).join('')+'<button data-tool="liens"><b><span class=ic-plus></span></b>Ajouter / gérer</button>';
 else if(m=='cl'){const SUB=[['<span class=ic-wrench></span> Classe',['minuteur','chrono','tirage','groupes','places','metiers','ateliers','appel','sac','travail','bruit','des','date','score','texte','mental','webcam']],['<span class=ic-book-open></span> Français',MENU.fr],['<span class=ic-calculator></span> Maths',[...MENU.ma,'polygones','angles','solides']],['<span class=ic-earth></span> Monde et arts',['cartes','avent','musee','nav']]],k=Math.min(store.get('subcl',0),SUB.length-1);
  SUB[0][1]=SUB[0][1].concat(MENU.clx||[]);SUB[3][1]=SUB[3][1].concat(MENU.mdx||[]);const vis=window._mvis||(()=>1);
  menu.innerHTML=`<div class="tabs">${SUB.map((t,i)=>`<button data-sub="${i}" data-sm="cl" class="${i==k?'on':''}">${t[0]}</button>`).join('')}</div>`+SUB[k][1].filter(vis).map(id=>`<button data-tool="${id}"><b>${TOOLS[id].i}</b>${TOOLS[id].t}</button>`).join('')}
 else menu.innerHTML=MENU[m].filter(window._mvis||(()=>1)).map(id=>`<button data-tool="${id}"><b>${TOOLS[id].i}</b>${TOOLS[id].t}</button>`).join('');if(m=='cl'||m=='jx')menu.insertAdjacentHTML('beforeend','<button class="xadd" data-xadd><b><span class=ic-plus></span></b>'+(m=='jx'?'Ajouter un jeu':'Ajouter un outil')+'</button>');menu.insertAdjacentHTML('afterbegin','<button class="xcl" title="Fermer"><span class=ic-x></span></button>');menu.classList.add('open')}
/* 03-12 : jeux (<span class=ic-gamepad-2></span>), mots mêlés HDA, clavier virtuel */
const MMD={"1": {"t": "La Grande Muraille", "w": ["Grande", "Muraille", "jamais", "jour", "fabriquer", "terre", "pierre", "Chine", "plus", "longue", "humaine", "pour", "utilisé", "ciment", "argile", "pendant", "siècles", "peuples", "chinois", "divisés", "construit", "murs", "frontières", "seigneur", "guerre", "empereur", "décidé", "réunir", "défendre", "pays", "invasions", "Nord", "recherches", "autrefois", "kilomètres", "mais", "compte", "moins", "depuis", "espace"]}, "2": {"t": "La princesse grenouille", "w": ["jeunes", "princes", "cela", "flèches", "directions", "près", "petite", "grenouille", "alors", "princesse", "Russie", "futures", "femmes", "pour", "dans", "atterrit", "épouser", "fait", "ensorcelée", "nuit", "apparence", "humaine", "réussit", "épreuves", "donne", "nouvelles", "épouses", "prince", "brule", "peau", "sorcier", "pouvoirs", "terribles", "pendant", "longs", "mois", "disparue", "parce", "sauvé", "animaux", "aident"]}, "3": {"t": "Le Taj Mahal", "w": ["monument", "siècle", "construire", "épouse", "pierres", "sont", "plusieurs", "décorer", "immense", "blanc", "Inde", "empereur", "fait", "honneur", "disparue", "précieuses", "apportées", "régions", "Asie", "pour", "tombeau", "somptueux", "jardin", "décoratif", "avec", "canaux", "fontaines", "symbolise", "paradis", "effet", "époque", "lieu", "jardins", "rares", "comme", "nouvelles", "merveilles", "souffre", "tourisme", "cause", "pollution", "magnifique", "jaunit"]}, "4": {"t": "Le Wayang Kulit", "w": ["spectacle", "artiste", "derrière", "grand", "blanc", "Indonésie", "geste", "précis", "drap", "devant", "lampe", "assistent", "véritable", "théâtre", "ombre", "raconte", "récit", "tandis", "musiciens", "jouent", "ensemble", "instrument", "collectif", "chant", "accompagne", "parfois", "pièce", "long", "durer", "dans", "pays", "seulement", "habitants", "voir", "lors", "événement", "important", "comme", "mariage", "projet"]}, "5": {"t": "Mon voisin Totoro", "w": ["filles", "père", "dans", "maison", "campagne", "découvrent", "habitent", "rient", "faire", "emménagent", "vieille", "Japon", "coins", "sombres", "éclats", "pour", "fuir", "jardin", "offre", "glands", "poussent", "très", "vite", "haut", "grâce", "pouvoirs", "magiques", "nuit", "ensemble", "jouent", "sommet", "arbre", "jour", "sœurs", "disputent", "habitants", "village", "cherchent", "mais", "fabuleux", "enfin", "fillette"]}, "6": {"t": "Burj Khalifa", "w": ["dans", "ville", "haute", "jamais", "trois", "personnes", "année", "Dubaï", "plus", "tour", "construite", "mètres", "hauteur", "presque", "tours", "visitent", "chaque", "immense", "édifice", "béton", "acier", "panneaux", "verre", "défie", "euros", "jour", "touristes", "utilisent", "ascenseurs", "étages", "depuis", "terrasses", "cité", "moderne", "milieu", "désert"]}, "7": {"t": "Le masque dogon", "w": ["masque", "visage", "personne", "ainsi", "chose", "aussi", "dansent", "parfois", "avec", "échasses", "dissimule", "transforme", "autre", "Mali", "costumes", "manière", "très", "même", "musique", "permet", "incarner", "terre", "ancêtres", "disparus", "esprits", "porte", "objet", "lors", "cérémonies", "rituelles", "afin", "demander", "assistance", "protection", "seules", "personnes", "puissantes", "droit", "posséder", "parole", "gestes", "anciennes", "légendes"]}, "8": {"t": "Le palais royal de Fès", "w": ["palais", "avant", "devenir", "rois", "passage", "comme", "pays", "lieux", "royal", "Maroc", "demeure", "sultans", "pour", "plupart", "interdit", "visiter", "somptueux", "seulement", "admirer", "façade", "matériaux", "précieux", "décorer", "bronze", "sont", "encadrées", "colonnes", "artisans", "arabesques", "dans", "métal", "soleil", "couchant", "dorées", "brillent", "feux", "milliers", "carreaux", "céramique", "colorent", "murs", "forment", "figures"]}, "9": {"t": "Le conte et les griots", "w": ["comme", "dans", "plusieurs", "pays", "racontent", "histoires", "conteurs", "avec", "tête", "Sénégal", "Afrique", "déplacent", "village", "réservoir", "plein", "récits", "griot", "avoir", "excellente", "mémoire", "connait", "cœur", "aussi", "acteur", "captiver", "public", "chanteur", "souvent", "musique", "soir", "lueur", "raconte", "aventures", "animaux", "erreurs", "cela", "auditeurs", "pendant", "heures", "mais", "surtout", "anciennes", "réfléchir"]}, "10": {"t": "Le Sphinx de Gizeh", "w": ["désert", "monde", "roche", "dresse", "plus", "grande", "sculpture", "taillé", "dans", "Égypte", "créature", "représente", "lion", "tête", "pharaon", "corps", "symbolise", "force", "sagesse", "humaine", "devant", "pyramides", "rôle", "protection", "tombeaux", "pense", "fils", "construire", "hommage", "père"]}, "11": {"t": "Dia de los muertos", "w": ["morts", "leur", "fête", "moment", "joyeux", "mort", "voyage", "familles", "nettoyer", "Mexique", "célèbre", "voit", "comme", "cimetière", "tombes", "leurs", "ancêtres", "chez", "fabriquent", "colorés", "lumineux", "dessus", "Mexicains", "placent", "photos", "défunts", "offrent", "cadeaux", "papiers", "découpés", "fleurs", "crânes", "squelettes", "prépare", "aussi", "plats", "préférés", "entre", "maison", "gens", "allument", "bougies", "jettent", "pour", "aider", "chemin"]}, "12": {"t": "Le Machu Picchu", "w": ["mètres", "célèbre", "cité", "naturel", "forêt", "cultures", "côtés", "montagne", "Pérou", "dresse", "harmonie", "avec", "terrasses", "vivaient", "Amérique", "avant", "découvrent", "continent", "très", "vaste", "territoire", "vénéraient", "soleil", "comme", "dieu", "leurs", "techniques", "parmi", "édifices", "pierre", "chaumières", "résidences", "fontaines", "dans", "quartier", "temples", "pleins", "mystère"]}, "13": {"t": "La chouette enchantée", "w": ["animaux", "principaux", "dessins", "mais", "plutôt", "comme", "parfois", "mélange", "avec", "artiste", "Canada", "sont", "sujets", "spéciaux", "leurs", "membres", "éventails", "différents", "décore", "végétaux", "réaliser", "estampe", "originaux", "pierre", "ensuite", "applique", "peinture", "puis", "support", "papier", "enfin", "détails", "imprimés", "feuille", "travaux", "peintre", "reproduits", "timbres", "pièces", "monnaie", "vitraux", "église", "reçu", "nombreux", "prix", "régionaux"]}, "14": {"t": "Le Pop Art", "w": ["quand", "arrivé", "journaux", "ensuite", "travaillé", "avant", "tourner", "peinture", "illustré", "plusieurs", "années", "publicité", "vers", "avec", "autres", "peintres", "graveurs", "voulu", "proposer", "populaire", "accessible", "mouvement", "artistique", "détourné", "univers", "bande", "dessinée", "réussi", "simples", "objets", "aliments", "personnes", "comme", "stars", "cinéma", "œuvres"]}, "15": {"t": "Le carnaval de Rio", "w": ["carnaval", "année", "musique", "cité", "pendant", "durée", "fête", "société", "Brésil", "lieu", "chaque", "danse", "rythment", "participe", "événement", "habitants", "différents", "quartiers", "dans", "rues", "ville", "soirée", "idées", "créativité", "pour", "créer", "chars", "beauté", "festivités", "déroulent", "dehors", "mais", "aussi", "capacité", "accueillir", "meilleures", "écoles", "lors", "défilés", "qualité"]}, "16": {"t": "Lava", "w": ["film", "volcans", "terre", "océan", "compte", "iles", "sont", "déroule", "Hawaï", "dressent", "plusieurs", "sous", "archipel", "résultat", "éruptions", "volcan", "avec", "envie", "animaux", "amoureux", "comme", "tortues", "baleines", "sent", "seul", "chante", "amour", "sans", "savoir", "chant", "résonne", "autre", "jour", "sort", "désespéré", "mais", "grâce", "musique", "enfin", "histoire", "origine", "imaginaire", "ukulélé"]}, "17": {"t": "La peinture aborigène", "w": ["racontent", "comment", "ancêtres", "rivières", "montagnes", "lors", "appellent", "temps", "rêve", "Australie", "œuvres", "leurs", "façonné", "êtres", "vivants", "création", "époque", "cérémonies", "rituelles", "traçait", "même", "avec", "éléments", "naturels", "lignes", "points", "cercles", "sont", "tracés", "hasard", "donnent", "parfois", "aérienne", "région", "font", "récit", "légende", "ancienne", "voilà", "aperçu"]}, "18": {"t": "Le Haka", "w": ["pratiquent", "danse", "chant", "ennemi", "lors", "combats", "simplement", "témoigner", "guerrière", "brutal", "respect", "peut", "aussi", "occasion", "cérémonies", "comme", "mariages", "selon", "hommes", "tirent", "fortement", "langue", "méchamment", "leurs", "tapent", "violemment", "cuisses", "poitrine", "ancestrale", "récemment", "célèbre", "grâce", "équipe", "bruyamment", "avant", "matchs"]}, "19": {"t": "Les Moaïs", "w": ["perdue", "océan", "énormes", "élevé", "statues", "regard", "tourné", "vers", "étrange", "Pâques", "dans", "Pacifique", "près", "sont", "installées", "terres", "leur", "tête", "possède", "parfois", "pierres", "colorées", "comme", "yeux", "leurs", "bras", "sous", "nombril", "jambes", "signes", "mystérieux", "toujours", "existence", "géants", "pierre", "peuples", "disparu", "savons", "déchiffrer", "écrits", "laissés"]}, "20": {"t": "Paul Gauguin", "w": ["quitter", "bout", "beauté", "paysages", "habitants", "célèbres", "toiles", "décidé", "embarque", "pour", "Tahiti", "éblouit", "peintre", "crée", "plus", "donné", "mission", "montrer", "paradis", "terrestre", "personnes", "harmonie", "avec", "nature", "dans", "tableaux", "simplifie", "utilise", "couleurs", "vives", "sans", "préoccuper", "réalité", "adopte", "culture", "mais", "difficile", "malade", "pauvrement", "œuvres", "paraissent", "étranges", "beaucoup", "succès"]}, "21": {"t": "Harry Potter", "w": ["roman", "chez", "soir", "rencontre", "gentil", "depuis", "sorcier", "raconte", "histoire", "orphelin", "habite", "oncle", "tante", "Angleterre", "grâce", "géant", "rend", "compte", "toujours", "rentrée", "garçon", "école", "dirigée", "professeur", "train", "dirige", "vers", "fait", "futurs", "amis", "battre", "contre", "puissant", "parents", "maléfique", "désormais", "pierre", "magique", "afin", "devenir", "immortel"]}, "22": {"t": "La Flute enchantée", "w": ["compose", "prince", "reine", "nuit", "demande", "fille", "garçon", "tombe", "amoureux", "princesse", "opéra", "Autriche", "sauver", "flute", "enchantée", "pendant", "quête", "comprend", "finalement", "protège", "jeune", "femme", "mère", "menteuse", "plusieurs", "épreuves", "leur", "sagesse", "amour", "conte", "finit", "dans", "lumière", "joie", "rôle", "cruelle", "souveraine", "exige", "talents", "actrice", "chanteuse"]}, "23": {"t": "La Casa Battló", "w": ["génial", "architecte", "gens", "regardent", "avec", "longues", "lignes", "dans", "avenue", "bourgeoise", "Espagne", "admirer", "création", "façade", "originale", "ondulent", "comme", "vagues", "sont", "morceaux", "céramique", "reflets", "changeants", "balcons", "intriguent", "semblent", "derrière", "leurs", "masques", "colonnes", "toit", "géant", "guirlande", "écailles", "distingue", "haut", "croix", "dont", "branches", "terminent", "bourgeons"]}, "24": {"t": "La Vénus de Milo", "w": ["statue", "plusieurs", "morceaux", "corps", "ensemble", "clous", "bras", "depuis", "longtemps", "Grèce", "différents", "blocs", "maintenus", "métal", "intérieur", "disparu", "pense", "déesse", "amour", "trous", "signalent", "auparavant", "bijoux", "bracelet", "boucles", "oreilles", "longs", "cheveux", "sont", "rassemblés", "chignon", "visage", "sérieux", "regard", "flou", "sculptures", "dieux", "Antiquité", "devaient", "montrer", "gens", "normaux", "mais", "modèles", "idéaux", "beaux", "sages", "courageux"]}, "25": {"t": "Le cinématographe", "w": ["inventent", "machine", "puis", "images", "réalisent", "aussi", "films", "organisent", "salle", "adore", "France", "permet", "projeter", "écran", "premières", "public", "magicien", "comprend", "multiples", "offre", "cinéma", "comme", "voyage", "utilisent", "trucages", "futurs", "effets", "spéciaux", "crée", "premier", "emploie", "comédiens", "filme", "décors", "extérieur", "enregistre", "également", "concerts", "entrent", "ainsi", "histoire"]}};
const noAcc=w=>w.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/œ/gi,'OE').toUpperCase();
function mmMake(n){const D=MMD[n],C=15,R=10,DIR=[[1,0],[0,1],[1,1]];let best=null;
 for(let tr=0;tr<25;tr++){const g=Array.from({length:R},()=>Array(C).fill('')),pl=[];
  for(const w of shuffle(D.w)){if(pl.length>=12)break;const u=noAcc(w);
   for(let k=0;k<150;k++){const[dx,dy]=DIR[rnd(0,2)];const mx=C-1-dx*(u.length-1),my=R-1-dy*(u.length-1);if(mx<0||my<0)continue;const x=rnd(0,mx),y=rnd(0,my);let ok=true;
    for(let i=0;i<u.length;i++){const c=g[y+dy*i][x+dx*i];if(c&&c!=u[i]){ok=false;break}}
    if(ok){for(let i=0;i<u.length;i++)g[y+dy*i][x+dx*i]=u[i];pl.push({w,x,y,dx,dy,l:u.length});break}}}
  if(!best||pl.length>best.pl.length)best={g,pl};if(pl.length>=12)break}
 const A='AAABCDEEEEFGHIILLMNNOOPRRSSSTTUUV';best.g.forEach(r=>r.forEach((c,i)=>{if(!c)r[i]=A[rnd(0,A.length-1)]}));
 return{n,g:best.g.map(r=>r.join('')),pl:best.pl}}
function mmSvg(M,sol){const cs=64,ox=60,oy=170,F='font-family="Arial,Helvetica,sans-serif"';
 let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900"><rect width="1600" height="900" fill="#fff"/><text x="60" y="95" ${F} font-size="46" font-weight="700" fill="#2f4b7c">Mots mêlés · Dictée n°${M.n}</text><text x="60" y="140" ${F} font-size="30" fill="#5a6b8c">${esc(MMD[M.n].t)}</text><rect x="${ox}" y="${oy}" width="${15*cs}" height="${10*cs}" rx="12" fill="#f7f9fd" stroke="#2f4b7c" stroke-width="3"/>`;
 if(sol)M.pl.forEach(p=>{s+=`<line x1="${ox+(p.x+.5)*cs}" y1="${oy+(p.y+.5)*cs}" x2="${ox+(p.x+p.dx*(p.l-1)+.5)*cs}" y2="${oy+(p.y+p.dy*(p.l-1)+.5)*cs}" stroke="#ffd54f" stroke-width="46" stroke-linecap="round" opacity=".75"/>`});
 M.g.forEach((r,y)=>[...r].forEach((c,x)=>{s+=`<text x="${ox+(x+.5)*cs}" y="${oy+(y+.5)*cs+13}" ${F} font-size="36" font-weight="700" fill="#1d2433" text-anchor="middle">${c}</text>`}));
 s+=`<rect x="1060" y="${oy}" width="490" height="${10*cs}" rx="16" fill="#eef3fb"/><text x="1270" y="${oy+56}" ${F} font-size="34" font-weight="700" fill="#2f4b7c" text-anchor="middle">Mots à trouver (${M.pl.length})</text>`;
 M.pl.map(p=>p.w.toLowerCase()).sort((a,b)=>a.localeCompare(b,'fr')).forEach((w,i)=>{s+=`<text x="1110" y="${oy+120+i*44}" ${F} font-size="32" fill="#1d2433">□ ${esc(w)}</text>`});
 return s+'</svg>'}
function mmBtn(){let B=document.getElementById('mmbtn');if(!B){B=document.createElement('button');B.id='mmbtn';B.title='Afficher / masquer la solution';B.onclick=()=>mmSet(null);document.body.appendChild(B);addEventListener('resize',mmBtn)}
 const on=store.get('bg','blanc')=='mm'&&store.get('mm',null);B.style.display=on?'':'none';if(!on)return;const k=Math.min(innerWidth/1600,innerHeight/900),ox=(innerWidth-1600*k)/2,oy=(innerHeight-900*k)/2,sz=Math.max(34,58*k);
 B.style.cssText=`left:${ox+1515*k-sz/2}px;top:${oy+214*k-sz/2}px;width:${sz}px;height:${sz}px;font-size:${sz*.55}px`;B.innerHTML=store.get('mmsol',false)?'<span class=ic-eye-off></span>':'<span class=ic-eye></span>';B.classList.toggle('on',!!store.get('mmsol',false))}
const fdGet=k=>{if(k=='mm'){const M=store.get('mm',null);return M?[mmSvg(M,store.get('mmsol',false)),'contain']:null}return FD2[k]};
const mmSet=n=>{if(n!=null){store.set('mm',mmMake(n));store.set('mmsol',false)}else{if(!store.get('mm',null))return;store.set('mmsol',!store.get('mmsol',false))}store.set('bg','mm');applyBg('mm')};
T('motsmeles',{t:'Mots mêlés',i:'<span class=ic-whole-word></span>',c:'jx',w:1200,h:780,init(b){
 b.style.cssText='display:flex;flex-direction:column;padding:.2em';
 b.innerHTML=`<div class="row center" style="margin:0;font-size:.75em"><select class="dn">${Object.keys(MMD).map(n=>`<option value="${n}">Dictée n°${n} · ${esc(MMD[n].t)}</option>`).join('')}</select><button class="pri nw"><span class=ic-shuffle></span> Nouvelle grille</button><button class="so"><span class=ic-eye></span> Solution</button><button class="gm"><span class=ic-eraser></span> Gomme</button><button class="un"><span class=ic-undo-2></span> Annuler</button><button class="re"><span class=ic-redo-2></span> Rétablir</button><button class="ef"><span class=ic-trash-2></span> Tout effacer</button></div><div class="mg" style="flex:1;min-height:0;position:relative;touch-action:none"></div>`;
 if(store.get('bg','blanc')=='mm'){store.set('bg','blanc');applyBg('blanc');mmBtn()}
 const G=$('.mg',b);let M=store.get('mm',null),sol=false,L=[],cur=null,svg,H=[],R=[],gom=false,av=null;
 const snap=a=>{H.push(a);R=[]};
 const near=(l,p)=>{const dx=l[2]-l[0],dy=l[3]-l[1],t=Math.max(0,Math.min(1,((p[0]-l[0])*dx+(p[1]-l[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(p[0]-l[0]-t*dx,p[1]-l[1]-t*dy)<25};
 const erase=p=>{const n=L.filter(l=>!near(l,p));if(n.length<L.length){L=n;draw()}};
 const line=l=>{const e=document.createElementNS('http://www.w3.org/2000/svg','line');['x1','y1','x2','y2'].forEach((k,n)=>e.setAttribute(k,l[n]));e.style.cssText='stroke:#ffb300;stroke-width:30;stroke-linecap:round;opacity:.45';svg.appendChild(e);return e};
 const draw=()=>{G.innerHTML=mmSvg(M,sol);svg=$('svg',G);svg.style.cssText='position:absolute;inset:0;width:100%;height:100%';L.forEach(line)};
 const nw=()=>{M=mmMake(+$('.dn',b).value);store.set('mm',M);sol=false;L=[];H=[];R=[];draw()};
 const pt=e=>{const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());return[p.x,p.y]};
 G.onpointerdown=e=>{e.preventDefault();G.setPointerCapture(e.pointerId);const a=pt(e);if(gom){av=L;erase(a);return}cur={l:[...a,...a]};cur.e=line(cur.l)};
 G.onpointermove=e=>{if(av){erase(pt(e));return}if(!cur)return;const p=pt(e);cur.l[2]=p[0];cur.l[3]=p[1];cur.e.setAttribute('x2',p[0]);cur.e.setAttribute('y2',p[1])};
 G.onpointerup=G.onpointercancel=()=>{if(av){if(L!==av)snap(av);av=null;return}if(!cur)return;if(Math.hypot(cur.l[2]-cur.l[0],cur.l[3]-cur.l[1])>15){snap(L);L=[...L,cur.l]}else cur.e.remove();cur=null};
 if(M)$('.dn',b).value=M.n;
 $('.dn',b).onchange=nw;$('.nw',b).onclick=nw;$('.so',b).onclick=()=>{sol=!sol;draw()};$('.ef',b).onclick=()=>{if(L.length){snap(L);L=[];draw()}};
 $('.gm',b).onclick=e=>{gom=!gom;e.currentTarget.classList.toggle('pri',gom)};
 $('.un',b).onclick=()=>{if(H.length){R.push(L);L=H.pop();draw()}};$('.re',b).onclick=()=>{if(R.length){H.push(L);L=R.pop();draw()}};
 if(M)draw();else nw()}});

/* sudoku */
T('sudoku',{t:'Sudoku',i:'<span class=ic-puzzle></span>',c:'jx',w:620,h:780,init(b){
 b.innerHTML=`<div class="row center"><select class="lv"><option value="4">4×4</option><option value="6" selected>6×6</option><option value="9">9×9 facile</option><option value="9d">9×9 moyen</option></select><button class="pri nw"><span class=ic-shuffle></span> Nouveau</button><button class="ck"><span class=ic-check></span> Vérifier</button></div><div class="sdk"></div><div class="sdp"></div><div class="center msg" style="min-height:1.3em"></div>`;
 let N,bw,bh,cur=null;const G=$('.sdk',b),P=$('.sdp',b),cells=()=>$$('input',G);
 const gen=()=>{const v=$('.lv',b).value;N=parseInt(v);bw=N==4?2:3;bh=N==9?3:2;const g=Array(N*N).fill(0);
  const ok=(a,i,d)=>{const r=Math.floor(i/N),c=i%N;for(let k=0;k<N;k++)if(a[r*N+k]==d||a[k*N+c]==d)return false;const r0=r-r%bh,c0=c-c%bw;for(let y=0;y<bh;y++)for(let x=0;x<bw;x++)if(a[(r0+y)*N+c0+x]==d)return false;return true};
  const fill=i=>{if(i==N*N)return true;for(const d of shuffle([...Array(N)].map((_,k)=>k+1)))if(ok(g,i,d)){g[i]=d;if(fill(i+1))return true;g[i]=0}return false};fill(0);
  const hole=new Set(shuffle([...Array(N*N).keys()]).slice(0,{4:8,6:17,9:v=='9d'?48:38}[N]));
  G.style.cssText=`display:grid;grid-template-columns:repeat(${N},1fr);width:min(100%,${N*62}px);aspect-ratio:1;margin:.3em auto;border:3px solid #1d2433;border-radius:6px;overflow:hidden`;
  G.innerHTML=g.map((d,i)=>{const r=Math.floor(i/N),c=i%N,bt=r%bh==0&&r?'border-top:3px solid #1d2433;':'',bl=c%bw==0&&c?'border-left:3px solid #1d2433;':'';
   return hole.has(i)?`<input inputmode="numeric" maxlength="1" style="${bt}${bl}">`:`<input value="${d}" readonly class="gv" style="${bt}${bl}">`}).join('');
  P.innerHTML=`<div class="row center">${[...Array(N)].map((_,k)=>`<button data-d="${k+1}">${k+1}</button>`).join('')}<button data-d="">⌫</button></div>`;$('.msg',b).textContent='';cur=null};
 G.addEventListener('focusin',e=>{if(!e.target.readOnly)cur=e.target;cells().forEach(x=>x.classList.toggle('sel',x==cur))});
 G.addEventListener('input',e=>{const t=e.target,v=t.value.replace(/[^0-9]/g,'').slice(-1);t.value=v&&+v>=1&&+v<=N?v:'';t.classList.remove('bad')});
 P.addEventListener('pointerdown',e=>e.preventDefault());
 P.addEventListener('click',e=>{const d=e.target.closest('button')?.dataset.d;if(d==null||!cur)return;cur.value=d;cur.classList.remove('bad')});
 $('.ck',b).onclick=()=>{const c=cells(),a=c.map(x=>+x.value||0);let bad=0,empty=0;c.forEach((x,i)=>{x.classList.remove('bad');if(!a[i]){empty++;return}if(x.readOnly)return;const r=Math.floor(i/N),cc=i%N,r0=r-r%bh,c0=cc-cc%bw;let k=false;
  for(let j=0;j<N*N;j++){if(j==i||a[j]!=a[i])continue;const rj=Math.floor(j/N),cj=j%N;if(rj==r||cj==cc||(rj-rj%bh==r0&&cj-cj%bw==c0))k=true}if(k){x.classList.add('bad');bad++}});
  $('.msg',b).innerHTML=bad?`${bad} case(s) à revoir`:empty?`Pas d'erreur pour l'instant, encore ${empty} case(s)`:'<span class=ic-party-popper></span> Bravo, grille terminée !'};
 $('.nw',b).onclick=gen;$('.lv',b).onchange=gen;gen()}});

/* labyrinthe */
T('laby',{t:'Labyrinthe',i:'<span class=ic-route></span>',c:'jx',w:960,h:720,init(b,w){
 b.style.cssText='display:flex;flex-direction:column;padding:.3em .5em';
 b.innerHTML=`<div class="row center"><select class="sz"><option value="7">Petit</option><option value="11" selected>Moyen</option><option value="16">Grand</option><option value="22">Très grand</option></select><button class="pri nw"><span class=ic-shuffle></span> Nouveau</button><button class="so"><span class=ic-eye></span> Solution</button><button class="ef"><span class=ic-eraser></span> Effacer le tracé</button></div><div class="lz" style="flex:1;position:relative;min-height:0"><svg style="position:absolute;inset:0;width:100%;height:100%"></svg><canvas style="position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:crosshair"></canvas></div>`;
 const Z=$('.lz',b),S=$('svg',Z),cv2=$('canvas',Z),g2=cv2.getContext('2d');let solOn=false;
 const gen=()=>{const R=+$('.sz',b).value,C=Math.round(R*1.6),V=new Uint8Array(R*C),E=new Set(),st=[0];V[0]=1;
  while(st.length){const c=st[st.length-1],x=c%C,y=Math.floor(c/C),nb=[[x+1,y],[x-1,y],[x,y+1],[x,y-1]].filter(([a,d])=>a>=0&&d>=0&&a<C&&d<R&&!V[d*C+a]);
   if(!nb.length){st.pop();continue}const[a,d]=pick(nb),n=d*C+a;V[n]=1;E.add(Math.min(c,n)+'-'+Math.max(c,n));st.push(n)}
  const op=(a,b2)=>E.has(Math.min(a,b2)+'-'+Math.max(a,b2));let p='';
  for(let y=0;y<R;y++)for(let x=0;x<C;x++){const c=y*C+x;if(y==0)p+=`M${x} 0h1`;if(x==0&&y>0)p+=`M0 ${y}v1`;if(x==C-1&&y<R-1)p+=`M${C} ${y}v1`;if(y==R-1)p+=`M${x} ${R}h1`;
   if(x<C-1&&!op(c,c+1))p+=`M${x+1} ${y}v1`;if(y<R-1&&!op(c,c+C))p+=`M${x} ${y+1}h1`}
  const prv=new Int32Array(R*C).fill(-1),q=[0];prv[0]=0;while(q.length){const c=q.shift(),x=c%C,y=Math.floor(c/C);for(const n of[c+1,c-1,c+C,c-C]){if(n<0||n>=R*C||prv[n]>=0)continue;if((n==c+1&&x==C-1)||(n==c-1&&x==0))continue;if(op(c,n)){prv[n]=c;q.push(n)}}}
  const path=[];for(let c=R*C-1;;c=prv[c]){path.push(c);if(c==0)break}
  S.setAttribute('viewBox',`-1.2 -0.3 ${C+2.4} ${R+.6}`);
  S.innerHTML=`<rect x="0" y="0" width="${C}" height="${R}" fill="#fff"/><circle cx="-.6" cy=".5" r=".26" fill="#43a047"/><g transform="translate(${C+.3},${R-.82}) scale(.026)" fill="none" stroke="#e53935" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"/></g><polyline class="sol" points="${path.map(c=>`${c%C+.5},${Math.floor(c/C)+.5}`).join(' ')}" fill="none" stroke="#43a047" stroke-width=".22" stroke-linecap="round" stroke-linejoin="round" opacity=".7" style="display:none"/><path d="${p}" stroke="#1d2433" stroke-width=".12" stroke-linecap="round" fill="none"/>`;
  solOn=false;clr()};
 const clr=()=>{const r=Z.getBoundingClientRect();cv2.width=r.width;cv2.height=r.height;g2.lineCap=g2.lineJoin='round';g2.strokeStyle='#e53935';g2.lineWidth=7};
 let dn=false;cv2.onpointerdown=e=>{dn=true;cv2.setPointerCapture(e.pointerId);g2.beginPath();g2.moveTo(e.offsetX,e.offsetY)};
 cv2.onpointermove=e=>{if(!dn)return;g2.lineTo(e.offsetX,e.offsetY);g2.stroke()};cv2.onpointerup=()=>dn=false;
 new ResizeObserver(clr).observe(Z);
 $('.nw',b).onclick=gen;$('.sz',b).onchange=gen;$('.ef',b).onclick=clr;$('.so',b).onclick=()=>{solOn=!solOn;$('.sol',S).style.display=solOn?'':'none'};gen()}});

/* 07-12 : pavés de réponse des jeux */
function vpadH(m){const K=m=='num'?['7','8','9','⌫','4','5','6',',','1','2','3','/','0']:['a','z','e','r','t','y','u','i','o','p','q','s','d','f','g','h','j','k','l','m','w','x','c','v','b','n',"'",'-','é','è','ê','à','ù','ç','ô','î','œ','␣','⌫'];
 return`<div class="vpad ${m}">${K.map(k=>`<button type="button" data-vk="${esc(k)}">${k=='␣'?'espace':esc(k)}</button>`).join('')}</div>`}
function vpadK(t,k){if(!t)return;if(k=='⌫')t.value=t.value.slice(0,-1);else t.value+=k=='␣'?' ':k;t.dispatchEvent(new Event('input',{bubbles:true}))}
function qNormA(s){return String(s).normalize('NFC').toLowerCase().replace(/[’`]/g,"'").replace(/\s+/g,' ').replace(/[.!]+$/,'').trim()}
function qOk(a,b){a=qNormA(a);b=qNormA(b);const n=x=>x.replace(/\s/g,'').replace(/\./g,',');if(a==b||n(a)==n(b))return true;
 const u=b.match(/^([\d\s]+(?:,\d+)?)\s*[^\d\s,].*$/);if(u&&n(a)==n(u[1]))return true;
 const p=b.match(/^(?:je |j'|tu |il |elle |on |nous |vous |ils |elles )(.+)$/);return!!(p&&a==p[1])}
const qKm=q=>/^[\d\s ,.\/]+(\s*[^\s\d]{1,3})?$/.test(q.bonne)?'num':'txt';

/* calculs croisés */
T('croises',{t:'Calculs croisés',i:'<span class=ic-grid-2x2-plus></span>',c:'jx',w:700,h:780,init(b){
 b.innerHTML=`<div class="row center"><select class="lv"><option value="1">Niveau 1 (+)</option><option value="2" selected>Niveau 2 (+ et −)</option><option value="3">Niveau 3 (×)</option></select><button class="pri nw"><span class=ic-shuffle></span> Nouveau</button><button class="ck"><span class=ic-check></span> Vérifier</button><button class="so"><span class=ic-eye></span> Solution</button></div><div class="ccx"></div><div class="sdp ccp"><div class="row center">${[...Array(10)].map((_,k)=>`<button data-d="${(k+1)%10}">${(k+1)%10}</button>`).join('')}<button data-d="⌫">⌫</button></div></div><div class="center msg" style="min-height:1.3em"></div>`;
 let V,cur=null;const X=$('.ccx',b),CP=$('.ccp',b);
 X.addEventListener('focusin',e=>{cur=e.target.matches('input')?e.target:cur;$$('input',X).forEach(x=>x.classList.toggle('sel',x==cur))});
 X.addEventListener('input',e=>{e.target.value=e.target.value.replace(/[^0-9]/g,'');e.target.classList.remove('bad','ok')});
 CP.addEventListener('pointerdown',e=>e.preventDefault());
 CP.addEventListener('click',e=>{const d=e.target.closest('button')?.dataset.d;if(d==null)return;if(!cur)return toast('Touchez d\'abord une case');if(d=='⌫')cur.value=cur.value.slice(0,-1);else if(cur.value.length<4)cur.value+=d;cur.classList.remove('bad','ok')});
 const gen=()=>{const L=+$('.lv',b).value;let a,b2,d,e,o1,o2;const f=(x,o,y)=>o=='+'?x+y:o=='−'?x-y:x*y;
  for(;;){if(L==3){o1=o2='×';[a,b2,d,e]=[rnd(2,5),rnd(2,5),rnd(2,4),rnd(2,4)]}else if(L==1){o1=o2='+';[a,b2,d,e]=[rnd(1,12),rnd(1,12),rnd(1,12),rnd(1,12)]}else{o1=pick(['+','−']);o2=pick(['+','−']);[a,b2,d,e]=[rnd(8,60),rnd(5,40),rnd(5,40),rnd(3,30)]}
   const c=f(a,o1,b2),F=f(d,o1,e),g=f(a,o2,d),h=f(b2,o2,e),i=f(g,o1,h);if(Math.min(c,F,g,h,i)>=0&&i==f(c,o2,F)){V={a,b:b2,c,d,e,f:F,g,h,i,o1,o2};break}}
  const hid=new Set(['c','f','g','h','i']);if(L>1){const k=pick(['a','b','d','e']);hid.add(k);hid.delete({a:'c',b:'c',d:'f',e:'f'}[k])}
  const cell=k=>hid.has(k)?`<input data-k="${k}" inputmode="none" autocomplete="off">`:`<span class="nv">${V[k]}</span>`,op=o=>`<span class="op">${o}</span>`,E='<span></span>';
  X.innerHTML=[cell('a'),op(V.o1),cell('b'),op('='),cell('c'),op(V.o2),E,op(V.o2),E,op(V.o2),cell('d'),op(V.o1),cell('e'),op('='),cell('f'),op('='),E,op('='),E,op('='),cell('g'),op(V.o1),cell('h'),op('='),cell('i')].join('');$('.msg',b).textContent='';cur=$('input',X);cur&&cur.classList.add('sel')};
 $('.ck',b).onclick=()=>{let bad=0,emp=0;$$('input',X).forEach(x=>{x.classList.remove('bad','ok');if(x.value==='')return emp++;if(+x.value==V[x.dataset.k])x.classList.add('ok');else{x.classList.add('bad');bad++}});$('.msg',b).innerHTML=bad?`${bad} erreur(s)`:emp?`Juste ! Encore ${emp} case(s)`:'<span class=ic-party-popper></span> Bravo !'};
 $('.so',b).onclick=()=>$$('input',X).forEach(x=>{x.value=V[x.dataset.k];x.classList.remove('bad');x.classList.add('ok')});
 $('.nw',b).onclick=gen;$('.lv',b).onchange=gen;gen()}});

/* morpion */
T('morpion',{t:'Morpion',i:'<span class=ic-hash></span>',c:'jx',w:560,h:660,init(b){
 b.innerHTML=`<div class="row center"><select class="md"><option value="2">2 équipes</option><option value="ia">Contre l'ordinateur</option></select><button class="pri nw"><span class=ic-shuffle></span> Nouvelle partie</button></div><div class="center msg" style="font-weight:700;min-height:1.3em"></div><div class="mpg"></div><div class="center sc" style="font-size:.8em"></div>`;
 const L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]],S={X:0,O:0,N:0},G=$('.mpg',b);let g,p,end,st='X';
 const win=a=>L.find(l=>a[l[0]]&&a[l[0]]==a[l[1]]&&a[l[1]]==a[l[2]]);
 const sc=(a,t)=>{const w=win(a);if(w)return a[w[0]]=='O'?1:-1;if(a.every(x=>x))return 0;let bs=t=='O'?-2:2;for(let i=0;i<9;i++)if(!a[i]){a[i]=t;const v=sc(a,t=='O'?'X':'O');a[i]='';bs=t=='O'?Math.max(bs,v):Math.min(bs,v)}return bs};
 const SY={X:'<b style="color:#e53935"><span class=ic-x></span></b>',O:'<b style="color:#1e88e5"><span class=ic-circle></span></b>'};
 const draw=(wl)=>{G.innerHTML=g.map((v,i)=>`<button data-i="${i}" class="${wl&&wl.includes(i)?'wcl':''}">${v?SY[v]:''}</button>`).join('');$('.sc',b).innerHTML=`${SY.X} ${S.X} · ${SY.O} ${S.O} · nuls ${S.N}`};
 const play=i=>{if(end||g[i])return;g[i]=p;const w=win(g);if(w){end=1;S[p]++;$('.msg',b).innerHTML=`${SY[p]} gagne !`;draw(w);return}if(g.every(x=>x)){end=1;S.N++;$('.msg',b).textContent='Match nul';draw();return}
  p=p=='X'?'O':'X';$('.msg',b).innerHTML=`Au tour de ${SY[p]}`;draw();if($('.md',b).value=='ia'&&p=='O')setTimeout(ia,450)};
 const ia=()=>{let bs=-3,mv=[];for(let i=0;i<9;i++)if(!g[i]){g[i]='O';const v=sc(g,'X');g[i]='';if(v>bs){bs=v;mv=[i]}else if(v==bs)mv.push(i)}if(Math.random()<.2)mv=g.map((x,i)=>x?-1:i).filter(i=>i>=0);play(pick(mv))};
 const nw=()=>{g=Array(9).fill('');p=st;st=st=='X'?'O':'X';end=0;$('.msg',b).innerHTML=`Au tour de ${SY[p]}`;draw();if($('.md',b).value=='ia'&&p=='O')setTimeout(ia,450)};
 G.onclick=e=>{const t=e.target.closest('button');if(!t)return;if($('.md',b).value=='ia'&&p=='O')return;play(+t.dataset.i)};
 $('.nw',b).onclick=nw;$('.md',b).onchange=nw;nw()}});

/* puissance 4 */
const win4=(a,W,H)=>{for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=a[y*W+x];if(!v)continue;for(const[dx,dy]of[[1,0],[0,1],[1,1],[1,-1]]){const c=[];for(let k=0;k<4;k++){const X=x+dx*k,Y=y+dy*k;if(X<0||Y<0||X>=W||Y>=H||a[Y*W+X]!=v)break;c.push(Y*W+X)}if(c.length==4)return c}}return null};
const P4C={r:['#e53935','Rouges'],j:['#fdd835','Jaunes']};
T('p4',{t:'Puissance 4',i:'<span class=ic-circle-dot></span>',c:'jx',w:760,h:760,init(b){
 b.innerHTML=`<div class="row center"><button class="pri nw"><span class=ic-shuffle></span> Nouvelle partie</button><button class="un"><span class=ic-undo-2></span> Annuler le dernier coup</button></div><div class="center msg" style="font-weight:700;min-height:1.3em"></div><div class="p4g"></div><div class="center sc" style="font-size:.8em"></div>`;
 const G=$('.p4g',b),S={r:0,j:0};let a,t,end,st='r',H=[];
 const dot=c=>`<i style="background:${P4C[c][0]}"></i>`;
 const draw=wl=>{G.innerHTML=a.map((v,i)=>`<span data-c="${i%7}" class="${wl&&wl.includes(i)?'wcl':''}" style="background:${v?P4C[v][0]:'#fff'}"></span>`).join('');$('.sc',b).innerHTML=`${dot('r')} ${S.r} · ${dot('j')} ${S.j}`};
 const nw=()=>{H=[];a=Array(42).fill('');t=st;st=st=='r'?'j':'r';end=0;$('.msg',b).innerHTML=`${dot(t)} Au tour des ${P4C[t][1]}`;draw()};
 G.onclick=e=>{const c=e.target.closest('[data-c]');if(!c||end)return;const x=+c.dataset.c;let y=5;while(y>=0&&a[y*7+x])y--;if(y<0)return;H.push({a:a.slice(),t,S:{...S}});a[y*7+x]=t;const w=win4(a,7,6);
  if(w){end=1;S[t]++;$('.msg',b).innerHTML=`${dot(t)} Les ${P4C[t][1]} gagnent !`;draw(w);return}if(a.every(v=>v)){end=1;$('.msg',b).textContent='Match nul';draw();return}
  t=t=='r'?'j':'r';$('.msg',b).innerHTML=`${dot(t)} Au tour des ${P4C[t][1]}`;draw()};
 $('.un',b).onclick=()=>{const h=H.pop();if(!h)return toast('Aucun coup à annuler');a=h.a;t=h.t;Object.assign(S,h.S);end=0;$('.msg',b).innerHTML=`${dot(t)} Au tour des ${P4C[t][1]}`;draw()};
 $('.nw',b).onclick=nw;nw()}});

/* puissance 4 multiplicatif */
T('p4x',{t:'Puissance 4 ×',i:'<span class=ic-circle-x></span>',c:'jx',w:860,h:820,init(b){
 const PR=[1,2,3,4,5,6,7,8,9,10,12,14,15,16,18,20,21,24,25,27,28,30,32,35,36,40,42,45,48,49,54,56,63,64,72,81];
 b.innerHTML=`<div class="row center"><button class="pri nw"><span class=ic-shuffle></span> Nouvelle partie</button><button class="un"><span class=ic-undo-2></span> Annuler</button><button class="rg"><span class=ic-circle-help></span> Règle</button></div><div class="center msg" style="font-weight:700;min-height:2.6em"></div><div class="pxg"></div><div class="pxf"></div>`;
 const G=$('.pxg',b),Fz=$('.pxf',b);let c,f,ph,mv,t,first,end,note='',H=[];const snap=()=>H.push(JSON.stringify({c,f,ph,t,first,end,note}));
 const dot=x=>`<i style="background:${P4C[x][0]}"></i>`;
 const msg=()=>{$('.msg',b).innerHTML=(note?`<span style="color:#c62828">${note}</span><br>`:'')+(end?'':`${dot(t)} ${P4C[t][1]} : `+(ph=='f'?(first?'choisissez les deux facteurs':'déplacez UN facteur'):`trouvez ${f[0]} × ${f[1]} sur la grille`))};
 const draw=wl=>{G.innerHTML=c.map((x,i)=>`<button data-i="${i}" class="${wl&&wl.includes(i)?'wcl':''}" style="${x.o?`background:${P4C[x.o][0]};color:#fff`:''}">${x.v}</button>`).join('');
  Fz.innerHTML=[0,1].map(r=>`<div class="row center"><b style="width:6.5em">Facteur ${r+1}</b>${[...Array(9)].map((_,k)=>`<button data-r="${r}" data-k="${k+1}" class="${f[r]==k+1?'on':''}">${k+1}</button>`).join('')}</div>`).join('');msg()};
 const nw=()=>{H=[];c=shuffle(PR).map(v=>({v,o:''}));f=[0,0];ph='f';mv=null;t='r';first=true;end=0;note='';draw()};
 Fz.onclick=e=>{const x=e.target.closest('[data-k]');if(!x||end||ph!='f')return;const r=+x.dataset.r,k=+x.dataset.k;if(!first&&f[r]==k)return;snap();note='';
  if(first){f[r]=k;if(f[0]&&f[1])ph='c'}else{if(f[r]==k)return;f[r]=k;ph='c'}draw()};
 G.onclick=e=>{const x=e.target.closest('[data-i]');if(!x||end||ph!='c')return;snap();const C=c[+x.dataset.i],p=f[0]*f[1];
  if(C.v!=p)note=`Non : ${f[0]} × ${f[1]} = ${p}. Tour perdu !`;else if(C.o)note='Case déjà prise. Tour perdu !';else{C.o=t;note='';const w=win4(c.map(z=>z.o),6,6);if(w){end=1;draw(w);$('.msg',b).innerHTML=`${dot(t)} Les ${P4C[t][1]} gagnent !`;return}}
  t=t=='r'?'j':'r';ph='f';first=false;draw()};
 $('.un',b).onclick=()=>{const h=H.pop();if(!h)return toast('Rien à annuler');({c,f,ph,t,first,end,note}=JSON.parse(h));draw()};
 $('.rg',b).onclick=()=>toast('Chaque équipe déplace un seul facteur, calcule le produit et le touche sur la grille. 4 cases alignées = gagné !');
 $('.nw',b).onclick=nw;nw()}});

/* clavier virtuel */
{const K=document.createElement('div');K.id='vkb';
 const RW=[['1','2','3','4','5','6','7','8','9','0','⌫'],['a','z','e','r','t','y','u','i','o','p'],['q','s','d','f','g','h','j','k','l','m'],['⇧','w','x','c','v','b','n','\'','-','↵'],['é','è','ê','à','ù','û','ç','ô','î','œ','.',',','?'],['␣']];
 K.innerHTML=`<div class="vkh"><span>⌨️ Clavier</span><button class="vkx" title="Fermer"><span class=ic-x></span></button></div>`+RW.map(r=>`<div class="vkr">${r.map(k=>`<button data-k="${esc(k)}">${k=='␣'?'espace':esc(k)}</button>`).join('')}</div>`).join('');
 document.body.appendChild(K);let tg=null,sh=false;const P=store.get('vkbpos',null);if(P){K.style.left=P[0]+'px';K.style.top=P[1]+'px';K.style.bottom='auto';K.style.transform='none'}
 const shift=v=>{sh=v;K.classList.toggle('sh',v);$$('[data-k]',K).forEach(x=>{const k=x.dataset.k;if(/^\p{Ll}$/u.test(k))x.textContent=v?k.toUpperCase():k})};
 addEventListener('blur',()=>setTimeout(()=>{const a=document.activeElement;if(a&&a.tagName=='IFRAME')tg=a}));document.addEventListener('focusin',e=>{const t=e.target;if(!K.contains(t)&&t.matches('input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=button]):not([type=color]):not([readonly]),textarea,[contenteditable]:not([contenteditable=false])'))tg=t});
 const put=ch=>{const t=tg;if(t.isContentEditable){document.execCommand(ch==null?'delete':'insertText',false,ch);return}let s=null;try{s=t.selectionStart}catch(e){}
  if(s==null)t.value=ch==null?String(t.value).slice(0,-1):t.value+ch;else{let e2=t.selectionEnd;if(ch==null){if(s==e2&&s>0)s--;t.setRangeText('',s,e2,'end')}else t.setRangeText(ch,s,e2,'end')}t.dispatchEvent(new Event('input',{bubbles:true}))};
 K.addEventListener('pointerdown',e=>{if(e.target.closest('button'))e.preventDefault()});
 K.addEventListener('click',e=>{const x=e.target.closest('button');if(!x)return;if(x.classList.contains('vkx')){K.classList.remove('open');return}const k=x.dataset.k;if(k=='⇧'){shift(!sh);return}
  const ae=tg;if(ae&&ae.tagName=='IFRAME'&&document.contains(ae)){try{ae.contentWindow.postMessage({tbiKey:k=='⌫'?'Backspace':k=='↵'?'Enter':k=='␣'?' ':sh?k.toUpperCase():k},'*')}catch(e){}if(sh&&k.length==1)shift(false);return}if(!tg||!document.contains(tg)){toast('Touchez d\'abord une zone de texte');return}tg.focus();
  if(k=='⌫')put(null);else if(k=='↵'){if(tg.tagName=='TEXTAREA'||tg.isContentEditable)put('\n');['keydown','keyup'].forEach(n=>tg.dispatchEvent(new KeyboardEvent(n,{key:'Enter',code:'Enter',keyCode:13,bubbles:true})))}
  else{put(k=='␣'?' ':sh?k.toUpperCase():k);if(sh)shift(false)}});
 const hd=$('.vkh',K);drag(hd,(dx,dy,s)=>{const l=Math.max(0,Math.min(innerWidth-80,s[0]+dx)),t=Math.max(0,Math.min(innerHeight-40,s[1]+dy));K.style.left=l+'px';K.style.top=t+'px';store.set('vkbpos',[l,t])},()=>{const r=K.getBoundingClientRect();K.style.bottom='auto';K.style.transform='none';return[r.left,r.top]});
 const G=document.createElement('div');G.className='vkg';G.innerHTML='<span class=ic-move-diagonal-2></span>';G.title='Redimensionner le clavier';K.appendChild(G);
 const size=v=>{v=Math.max(.55,Math.min(1.8,v,(innerWidth-20)/860));K.style.setProperty('--k',v);return v};size(store.get('vkbk',1));
 drag(G,(dx,dy,s)=>store.set('vkbk',size(s[0]+(Math.abs(dx/s[1])>Math.abs(dy/s[2])?dx/s[1]:dy/s[2])*s[0])),()=>{const r=K.getBoundingClientRect();K.style.left=r.left+'px';K.style.top=r.top+'px';K.style.bottom='auto';K.style.transform='none';store.set('vkbpos',[r.left,r.top]);return[+K.style.getPropertyValue('--k')||1,r.width,r.height]});
 window._vkb=()=>K.classList.toggle('open')}

/* 03-12 : fonds illustrés (SVG intégrés) */
const FD2=window.__TBI.FD2,FD2L={"c": [], "p": []};
/* 12-12 : fonds perso (Perso.json) */
{const P=store.get('perso',null);if(P&&P.fd)for(const k in P.fd){const v=P.fd[k];if(!v||!v.f)continue;FD2[k]=v.f;const L=FD2L[v.l||'c'];if(L&&!L.some(x=>x[0]==k))L.push([k,v.t||k])}}
const applyBg=k=>{setTimeout(mmBtn);const bd=$('#board');bd.removeAttribute('style');const F=fdGet(k);if(F){bd.className='bg-img';bd.style.backgroundImage=F[2]=='u'?'url("'+F[0]+'")':'url("data:image/svg+xml;utf8,'+encodeURIComponent(F[0])+'")';bd.style.backgroundPosition='center';bd.style.backgroundRepeat='no-repeat';bd.style.backgroundSize=F[1]}else bd.className='bg-'+k};
menu.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;if(t.classList.contains('xcl')){menu.classList.remove('open');curM=null;return}if(t.dataset.sub!=null){const sm=t.dataset.sm||'ma';store.set('sub'+sm,+t.dataset.sub);curM=null;showMenu(sm);return}if(t.dataset.ln){const l=liens()[t.dataset.ln];openTool('web',l);menu.classList.remove('open');curM=null;return}if(t.dataset.tool){openTool(t.dataset.tool);menu.classList.remove('open');curM=null}if(t.dataset.bg){const k=t.dataset.bg;if(k=='mmsol')mmSet(null);else if(/^mm\d+$/.test(k))mmSet(+k.slice(2));else{applyBg(k);store.set('bg',k);window._infBg&&window._infBg()}}});
$('#dock').addEventListener('click',e=>{const m=e.target.closest('button')?.dataset.m;if(m)showMenu(m)});
$('#board').addEventListener('pointerdown',()=>{menu.classList.remove('open');curM=null});
/* 12-12 : dans l'application, le bouton plein écran devient « Éteindre l'application » (dans un navigateur : plein écran, inchangé) */
if(window.tbiApp){document.querySelectorAll('#bFull,[data-p="bFull"]').forEach(b=>{b.title="Éteindre l'application";b.classList.add('bpow');const i=b.querySelector('[class^=ic-]');if(i)i.className='ic-power'});
 $('#bFull').onclick=()=>{const b=$('#rnav [data-p="bFull"]')||$('#bFull');askYes(b.offsetParent?b:$('#bFull'),"Éteindre l'application ?",()=>window.close())}}
else $('#bFull').onclick=()=>{try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen({navigationUI:'hide'})}catch(e){}};
/* 13-12 (appli 1.3.1) : bouton Plein écran ⇄ Fenêtre à côté d'Éteindre */
if(window.tbiApp&&window.tbiApp.pleinEcran){const ap=window.tbiApp,BB=[];
 document.querySelectorAll('#bFull,[data-p="bFull"]').forEach(b=>{const n=b.cloneNode(true);n.removeAttribute('id');n.removeAttribute('data-p');n.classList.remove('bpow');n.classList.add('bwin');b.before(n);BB.push(n);n.onclick=e=>{e.stopPropagation();ap.pleinEcran()}});
 const maj=plein=>BB.forEach(n=>{n.title=plein?'Passer en mode fenêtre (F11)':'Passer en plein écran (F11)';const i=n.querySelector('[class^=ic-]');if(i)i.className=plein?'ic-minimize':'ic-maximize';const l=n.querySelector('.lb');if(l)l.textContent=plein?' Fenêtre':' Plein écran';if(n.dataset.ab)n.dataset.ab=plein?'Fenêtre':'Plein écran'});
 maj(true);ap.estPleinEcran().then(maj,()=>{});ap.surFenetre(maj)}
$('#bClose').onclick=()=>$$('.win').forEach(w=>{w._clean&&w._clean();w.remove()});
if(['sapin','bonhomme','mandala','maison','fusee','montagne','campagne','plage','hiver','desert','cactus','champ'].includes(store.get('bg','blanc')))store.set('bg','blanc');applyBg(store.get('bg','blanc'));document.documentElement.style.setProperty('--u',store.get('u',14)+'px');

/* ---------- dessin ---------- */
const cv=$('#ink'),cx=cv.getContext('2d',{desynchronized:true});let pen={c:'#1d2433',w:4,m:'plume'},drawing=false,last=null;
var curRef=null,pendRemap=null;
const anchor=()=>{try{if(document.body.classList.contains('diapo')&&pdf&&sc.style.visibility=='visible'){const r=sc.getBoundingClientRect();return{l:r.left,t:r.top,w:r.width}}}catch(e){}return{l:0,t:0,w:innerWidth}};
function drawRef(c,ref,d){if(!ref)ref=anchor();const A=anchor(),k=A.w/ref.w;cx.save();cx.imageSmoothingEnabled=true;cx.imageSmoothingQuality='high';cx.globalCompositeOperation='source-over';cx.drawImage(c,A.l-ref.l*k,A.t-ref.t*k,c.width/d*k,c.height/d*k);cx.restore()}
const fit=()=>{if(window._infA&&window._infA()){window._infRs();return}const r=devicePixelRatio||1,first=!cv._d,tmp=document.createElement('canvas');tmp.width=cv.width;tmp.height=cv.height;tmp.getContext('2d').drawImage(cv,0,0);const od=cv._d||r,oref=curRef;
 cv.width=innerWidth*r;cv.height=innerHeight*r;cv.style.width=innerWidth+'px';cv.style.height=innerHeight+'px';cx.setTransform(r,0,0,r,0,0);cv._d=r;
 if(first){curRef=anchor();return}
 let dia=false;try{dia=document.body.classList.contains('diapo')&&!!pdf}catch(e){}if(dia)pendRemap={c:tmp,ref:oref,d:od};else{drawRef(tmp,oref,od);curRef=anchor()}};addEventListener('resize',()=>window._zr&&window._zr());fit();addEventListener('resize',fit);
const db=$('#drawbar');const PEN=['#1d2433','#1565c0','#c62828','#2e7d32','#ef6c00','#6a1b9a','#d81b60','#6d4c41','#00838f','#9e9e9e','#ffffff'],HL=['rgba(255,235,59,.3)','rgba(118,255,3,.25)','rgba(255,64,129,.22)','rgba(64,196,255,.25)','rgba(255,145,0,.25)','rgba(179,136,255,.25)'];
db.innerHTML=`<button class="xcl dbx" title="Fermer"><span class=ic-x></span></button><div class="grip" title="Déplacer la bulle"><span class=ic-grip-vertical></span></div><button data-mo="click" title="Mode clic (utiliser les outils)"><span class=ic-pointer></span></button><button data-mo="plume" title="Stylo (épaisseur selon la vitesse)"><span class=ic-pen-tool></span></button><button data-mo="hl" title="Surligneur"><span class=ic-highlighter></span></button><button data-x="txt" title="Texte : zone de texte déplaçable"><span class=ic-type></span></button><button class="cur" title="Couleur"><span></span></button><i class="sp"></i><button data-mo="line" title="Trait droit"><span class=ic-slash></span></button><button class="shb" title="Formes"><span class=ic-shapes></span></button><button class="geb" title="Géométrie : règle, équerre, compas, calque"><span class=ic-drafting-compass></span></button><i class="sp"></i><button data-mo="er" title="Gomme"><span class=ic-eraser></span></button><button data-x="clr" title="Tout effacer"><span class=ic-trash-2></span></button>`+'<i class="sp"></i><div class="dg3">'+[[3,6,'fin'],[6,12,'moyen'],[12,20,'épais']].map(([w,d,t])=>`<button data-w="${w}" title="Trait ${t}" class="${w==6?'wsel':''}"><span style="display:inline-block;width:${d}px;height:${d}px;border-radius:50%;background:#1d2433"></span></button>`).join('')+'</div><i class="sp"></i>'+`<button data-x="undo" title="Annuler (Ctrl+Z)"><span class=ic-undo-2></span></button><button data-x="redo" title="Rétablir (Ctrl+Y)"><span class=ic-redo-2></span></button><button data-mo="lasso" title="Lasso : sélectionner"><span class=ic-lasso></span></button><button data-x="paste" title="Coller"><span class=ic-clipboard-paste></span></button><button data-x="cap" title="Capture"><span class=ic-camera></span></button><div class="pal">${PEN.map(c=>`<button class="sw" data-c="${c}" style="background:${c}" title="Stylo"></button>`).join('')}<span></span>${HL.map(c=>`<button class="sw" data-h="${c}" style="background:${c.replace(/,\.\d+\)/,',.85)')};border:3px dashed #888" title="Surligneur"></button>`).join('')}</div><div class="shp"><button data-mo="circ" title="Cercle (centre puis rayon)"><span class=ic-circle></span></button><button data-mo="tri" title="Triangle"><span class=ic-triangle></span></button><button data-mo="rect" title="Rectangle"><span class=ic-rectangle-horizontal></span></button></div><div class="shp gpp"><button data-g="r" title="Règle"><span class=ic-ruler></span><small>Règle</small></button><button data-g="e" title="Équerre"><span class=ic-triangle-right></span><small>Équerre</small></button><button data-g="c" title="Compas"><span class=ic-drafting-compass></span><small>Compas</small></button><button data-g="k" title="Papier calque"><span class=ic-layers></span><small>Calque</small></button></div>`;
const SHI={circ:'<span class=ic-circle></span>',tri:'<span class=ic-triangle></span>',rect:'<span class=ic-rectangle-horizontal></span>'};
const selB=()=>{const on=cv.classList.contains('on');$$('[data-mo]',db).forEach(x=>x.classList.toggle('sel',on?x.dataset.mo==pen.m:x.dataset.mo=='click'));const sb=$('.shb',db);if(SHI[pen.m])sb.innerHTML=SHI[pen.m];sb.classList.toggle('sel',on&&!!SHI[pen.m])};
const curC=()=>{$('.cur span',db).style.background=pen.m=='hl'?(pen.h||HL[0]).replace(/,\.\d+\)/,',.9)'):pen.c};
db.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const pal=$('.pal',db);const shp=$('.shp',db);if(t.classList.contains('dbx')){db.classList.remove('fly');pal.classList.remove('open');shp.classList.remove('open');$('.gpp',db).classList.remove('open');return}
 if(t.dataset.g){$('.gpp',db).classList.remove('open');window._geo&&window._geo(t.dataset.g);return}
 if(t.classList.contains('cur')||t.classList.contains('shb')||t.classList.contains('geb')){const gpp=$('.gpp',db);const P=t.classList.contains('shb')?shp:t.classList.contains('geb')?gpp:pal;[pal,shp,gpp].forEach(q=>q!=P&&q.classList.remove('open'));const o=P.classList.toggle('open');if(o&&document.body.classList.contains('dk-h')){P.style.top='auto';P.style.bottom='calc(100% + 10px)';P.style.right='auto';P.style.margin='0';P.style.left=Math.max(0,t.offsetLeft-(P!=pal?60:120))+'px'}else if(o){P.style.bottom='';const r=db.getBoundingClientRect(),left=r.left+r.width/2>innerWidth/2;P.style.left=left?'auto':'100%';P.style.right=left?'100%':'auto';P.style.margin=left?'0 6px 0 0':'0 0 0 6px';P.style.top=(P!=pal&&t.offsetParent==db?t.offsetTop-6:0)+'px';const pr=P.getBoundingClientRect();if(pr.bottom>innerHeight-6)P.style.top=(innerHeight-6-pr.bottom)+'px';if(pr.top<6)P.style.top=(6-r.top)+'px'}return}
 if(t.dataset.c){pen.c=t.dataset.c;if(!['line','circ','tri','rect','pen','plume'].includes(pen.m)&&!/^f:/.test(pen.m))pen.m='plume';pal.classList.remove('open');toggleDraw(true)}
 if(t.dataset.h){pen.h=t.dataset.h;pen.m='hl';pal.classList.remove('open');toggleDraw(true)}
 if(t.dataset.mo){shp.classList.remove('open');if(t.dataset.mo=='click')toggleDraw(false);else{pen.m=t.dataset.mo;toggleDraw(true)}}
 if(t.dataset.w){pen.w=+t.dataset.w;$$('.dg3 button',db).forEach(x=>x.classList.toggle('wsel',x==t))}
 const x=t.dataset.x;if(x=='clr'){askYes(t,'Tout effacer ?',()=>{poseF();if(!(window._zFull&&window._zFull()))pushH();cx.save();cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cv.width,cv.height);cx.restore();window._infClr&&window._infClr()})}if(x=='paste'){toggleDraw(true);paste()}if(x=='txt')txNew('');if(x=='cap')capture();if(x=='undo')undo();if(x=='redo')redo();curC();selB()});

pen.w=6;
/* 16-12 : chaque outil retient sa propre épaisseur (trait / surligneur / gomme) */
{const G=m=>m=='er'?'er':m=='hl'?'hl':(m=='lasso'||m=='click')?null:'tr';
 const W=Object.assign({tr:6,hl:6,er:12},store.get('pw',{}));let m0=pen.m,g0=G(m0)||'tr';pen.w=W[g0];
 const sel=()=>$$('.dg3 button',db).forEach(x=>x.classList.toggle('wsel',+x.dataset.w==pen.w));
 Object.defineProperty(pen,'m',{configurable:true,enumerable:true,get:()=>m0,set:v=>{const g=G(v);m0=v;if(g&&g!=g0){W[g0]=pen.w;g0=g;pen.w=W[g];store.set('pw',W);sel()}}});
 db.addEventListener('click',e=>{const t=e.target.closest('[data-w]');if(t&&t.closest('.dg3')){W[g0]=pen.w;store.set('pw',W)}});
 sel()}
function toggleDraw(on){if(!on)poseF();cv.classList.toggle('on',on);$('#bDraw').classList.toggle('on',on);menu.classList.remove('open');curM=null;if(!on){$('.pal',db).classList.remove('open');$$('.shp',db).forEach(q=>q.classList.remove('open'))}selB();curC()}
$('#bDraw').onclick=()=>toggleDraw(!cv.classList.contains('on'));
let snap=null,pts=[],st0=null;const PREV=['hl','line','circ','tri','rect','lasso'];
const restore=()=>{cx.save();cx.setTransform(1,0,0,1,0,0);cx.putImageData(snap,0,0);cx.restore()};
/* 13-12 : formes de l'éditeur de documents dans la tuile Formes (mode 'f:<forme>', dessinées dans le cadre glissé) */
function formeInk(a,b){const D=window._docs;if(!D)return;const k=pen.m.slice(2),x=Math.min(a[0],b[0]),y=Math.min(a[1],b[1]),l=Math.max(8,Math.abs(b[0]-a[0])),h=Math.max(8,Math.abs(b[1]-a[1]));
 const g=D.formeGeo({forme:k,l,h,epaisseur:pen.w});const P=t=>{const L=[];t.replace(/<(path|ellipse|line|polygon|rect)\b([^>]*)\/?>/g,(m,n,at)=>{const A={};at.replace(/([\w-]+)="([^"]*)"/g,(_,k2,v)=>A[k2]=v);const p=new Path2D();
  if(n=='path')p.addPath(new Path2D(A.d));else if(n=='ellipse')p.ellipse(+A.cx,+A.cy,Math.max(.1,+A.rx),Math.max(.1,+A.ry),0,0,2*Math.PI);else if(n=='line'){p.moveTo(+A.x1,+A.y1);p.lineTo(+A.x2,+A.y2)}
  else if(n=='polygon'){const q=A.points.trim().split(/[\s,]+/).map(Number);p.moveTo(q[0],q[1]);for(let i=2;i<q.length;i+=2)p.lineTo(q[i],q[i+1]);p.closePath()}
  else if(n=='rect'){const r=+A.rx||0;p.roundRect?p.roundRect(+A.x,+A.y,+A.width,+A.height,r):p.rect(+A.x,+A.y,+A.width,+A.height)}L.push(p)});return L};
 cx.save();cx.translate(x,y);cx.strokeStyle=cx.fillStyle=pen.c;cx.lineWidth=pen.w;cx.lineJoin='round';cx.lineCap=/^(ligne|fleche)$/.test(k)?'round':'butt';
 P(g.sh).forEach(p=>cx.stroke(p));P(g.deco||'').forEach(p=>cx.fill(p));cx.restore()}
(function addF(){const D=window._docs,shp=$('#drawbar .shp:not(.gpp)');if(!D||!shp)return setTimeout(addF,200);
 (D.FORMES_D||[]).filter(([k])=>!/^(rect|cercle|triangle|ligne)$/.test(k)).forEach(([k,n])=>{const m='f:'+k;if(shp.querySelector(`[data-mo="${m}"]`))return;
  const ic=`<span class="fic">${D.formeSvg({forme:k,l:44,h:32,epaisseur:3,trait:'currentColor'},true)}</span>`;SHI[m]=ic;PREV.push(m);
  const bt=document.createElement('button');bt.dataset.mo=m;bt.title=n;bt.innerHTML=ic;shp.appendChild(bt)})})();
cv.addEventListener('pointerdown',e=>{poseF();if(pen.m!='lasso')pushH();drawing=true;sm={p:[e.clientX,e.clientY],t:performance.now(),w:pen.w,prev:null};last=st0=[e.clientX,e.clientY];pts=[last];cv.setPointerCapture(e.pointerId);snap=PREV.includes(pen.m)?cx.getImageData(0,0,cv.width,cv.height):null;
 if(pen.m=='pen'||pen.m=='plume'||pen.m=='er')dot(last,pen.m=='er')});
/* 03-12 : point au simple toucher */
function dot(p,er){cx.save();cx.globalCompositeOperation=er?'destination-out':'source-over';cx.fillStyle=er?'#000':pen.c;cx.beginPath();cx.arc(p[0],p[1],(er?pen.w*6:pen.w)/2,0,2*Math.PI);cx.fill();cx.restore()}
cv.addEventListener('pointermove',e=>{if(!drawing)return;const L=(!snap&&e.getCoalescedEvents)?e.getCoalescedEvents():[];if(L.length>1){L.forEach(mvI);return}mvI(e)});
function mvI(e){cx.lineCap=cx.lineJoin='round';const p=[e.clientX,e.clientY];cx.globalCompositeOperation='source-over';
 if(snap){restore();cx.setLineDash([]);cx.strokeStyle=pen.c;cx.lineWidth=pen.w;cx.beginPath();
  if(pen.m=='hl'){pts.push(p);cx.strokeStyle=pen.h||HL[0];cx.lineWidth=pen.w*4;cx.moveTo(...pts[0]);pts.forEach(q=>cx.lineTo(...q))}
  if(pen.m=='line'){cx.moveTo(...st0);cx.lineTo(...p)}
  if(pen.m=='circ'){const r=Math.hypot(p[0]-st0[0],p[1]-st0[1]);cx.arc(st0[0],st0[1],r,0,2*Math.PI);cv._cp=[st0[0],st0[1],r,pen.c,pen.w]}
  if(pen.m=='tri'){cx.moveTo((st0[0]+p[0])/2,st0[1]);cx.lineTo(p[0],p[1]);cx.lineTo(st0[0],p[1]);cx.closePath()}
  if(pen.m=='rect')cx.rect(st0[0],st0[1],p[0]-st0[0],p[1]-st0[1]);
  if(/^f:/.test(pen.m))formeInk(st0,p);
  if(pen.m=='lasso'){pts.push(p);cx.strokeStyle='#1565c0';cx.lineWidth=2;cx.setLineDash([8,6]);cx.moveTo(...pts[0]);pts.forEach(q=>cx.lineTo(...q));cx.closePath()}
  cx.stroke();cx.setLineDash([]);return}
 if(pen.m=='pen'||pen.m=='plume'){smooth(p);return}
 cx.globalCompositeOperation=pen.m=='er'?'destination-out':'source-over';cx.strokeStyle=pen.c;cx.lineWidth=pen.m=='er'?pen.w*6:pen.w;cx.beginPath();cx.moveTo(...last);cx.lineTo(...p);cx.stroke();cx.globalCompositeOperation='source-over';last=p}
const endS=()=>{if(!drawing)return;drawing=false;if((pen.m=='pen'||pen.m=='plume')&&sm&&sm.prev){const a=[(sm.prev[0]+sm.p[0])/2,(sm.prev[1]+sm.p[1])/2];cx.strokeStyle=pen.c;cx.lineWidth=sm.w;cx.lineCap='round';cx.beginPath();cx.moveTo(...a);cx.lineTo(...sm.p);cx.stroke()}
 if(pen.m=='hl'&&snap&&pts.length<2){cx.save();cx.fillStyle=pen.h||HL[0];cx.beginPath();cx.arc(st0[0],st0[1],pen.w*2,0,2*Math.PI);cx.fill();cx.restore()}if(pen.m=='lasso'&&snap){restore();if(pts.length>4)makeSel(pts)}if(pen.m=='circ'&&snap&&cv._cp&&window._infA&&window._infA())window._infSh(cv._cp);cv._cp=null;snap=null};
cv.addEventListener('pointerup',endS);cv.addEventListener('pointercancel',endS);
/* 05-12 : outils de géométrie — règle, équerre, compas, calque */
(()=>{
const GU=40,MM=GU/10,NS='http://www.w3.org/2000/svg',DG=Math.PI/180,TAU=2*Math.PI;
const st=Object.assign({r:{x:260,y:380,a:0},e:{x:760,y:760,a:0},c:{x:1100,y:560,r:4*GU,a:-.35},k:{x:340,y:200,w:620,h:400}},store.get('geo',{}));
['r','e','c','k'].forEach(k=>st[k].on=0);st.k.emp=0;
const save=()=>{try{const o=JSON.parse(JSON.stringify(st));store.set('geo',o)}catch(e){}};
const sv=document.createElementNS(NS,'svg');sv.id='geoS';
const kl=document.createElement('div');kl.id='geoK';
const lab=document.createElement('div');lab.id='geoL';
document.body.append(kl,sv,lab);
const el=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.append(e);return e};
const showL=(x,y,t)=>{lab.textContent=t;lab.style.left=x+'px';lab.style.top=y+'px';lab.style.display='block'},hideL=()=>lab.style.display='none';
const cmT=v=>(Math.round(v/MM)/10).toLocaleString('fr-FR',{minimumFractionDigits:1,maximumFractionDigits:1})+' cm';
const R=(p,a)=>[p[0]*Math.cos(a)-p[1]*Math.sin(a),p[0]*Math.sin(a)+p[1]*Math.cos(a)];
const W=(o,p)=>{const q=R([p[0]*(o.f||1),p[1]],o.a);return[o.x+q[0],o.y+q[1]]};
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1],len=a=>Math.hypot(a[0],a[1]),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const wrap=a=>{while(a>Math.PI)a-=TAU;while(a<-Math.PI)a+=TAU;return a};
const lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
const KEY=()=>typeof inkKey=='undefined'?'board':inkKey;
const GLs={},GPs={},gl=()=>GLs[KEY()]=GLs[KEY()]||[],gp=()=>GPs[KEY()]=GPs[KEY()]||[];
const alive=m=>{try{const d=cv._d||1,im=cx.getImageData(Math.round(m[0]*d)-2,Math.round(m[1]*d)-2,5,5).data;for(let i=3;i<im.length;i+=4)if(im[i]>20)return true}catch(e){}return false};

/* ---- règle (origine = graduation 0, bord gradué en haut) ---- */
const RL=20*GU,RM=24,RH=82;
const gR=el('g',{class:'gi','data-k':'r'},sv);
el('rect',{x:-RM,y:0,width:RL+2*RM,height:RH,rx:7,class:'gpl','data-h':'m'},gR);
{let d='';for(let i=0;i<=200;i++){const x=i*MM,l=i%10==0?22:i%5==0?15:9;d+=`M${x} 0V${l}`}el('path',{d,class:'gtk'},gR);
 for(let i=0;i<=20;i++){const t=el('text',{x:i*GU,y:41,class:'gnb'},gR);t.textContent=i}
 const t=el('text',{x:RL/2,y:RH-14,class:'gnb gsm'},gR);t.textContent='cm'}
const knob=(g,x,y)=>{const k=el('g',{'data-h':'r',class:'gkn'},g);el('circle',{cx:x,cy:y,r:19},k);el('path',{d:`M${x-8} ${y+4}A8.5 8.5 0 1 1 ${x+1} ${y+8.4}M${x-12} ${y-1}L${x-8} ${y+5}L${x-2} ${y+1}`},k);el('title',{},k).textContent='Tourner';return k};
const xb=(g,x,y)=>{const k=el('g',{'data-h':'x',class:'gxc'},g);el('circle',{cx:x,cy:y,r:14},k);el('path',{d:`M${x-5} ${y-5}L${x+5} ${y+5}M${x+5} ${y-5}L${x-5} ${y+5}`},k);el('title',{},k).textContent='Ranger';return k};
knob(gR,RL+RM-32,RH-26);xb(gR,14,RH-22);

/* ---- équerre (origine = angle droit) ---- */
let EA,EB,EC;
const gE=el('g',{class:'gi','data-k':'e'},sv);
function buildE(){const f=st.e.f||1,TX=(x,y,c)=>el('text',{x:0,y:0,transform:`translate(${x} ${y}) scale(${f} 1)`,class:c},gE);st.e.L=cl(st.e.L||10,6,25);EA=st.e.L*GU;EB=Math.round(st.e.L*.6)*GU;EC=Math.hypot(EA,EB);gE.innerHTML='';
 el('path',{d:`M0 0H${EA}L0 ${-EB}Z`,class:'gpl','data-h':'m'},gE);
 const ri=(EA+EB-EC)/2,I=[ri,-ri],fi=.4,iv=[[0,0],[EA,0],[0,-EB]].map(v=>[I[0]+fi*(v[0]-I[0]),I[1]+fi*(v[1]-I[1])]);
 el('path',{d:'M'+iv.map(v=>v.map(z=>z.toFixed(1)).join(' ')).join('L')+'Z',class:'gcut','data-h':'m'},gE);
 let d='';for(let i=1;i*MM<EA;i++){const x=i*MM,l=i%10==0?20:i%5==0?14:8;if(EB*(EA-x)/EA>l+4)d+=`M${x} 0V${-l}`}
 for(let i=1;i*MM<EB;i++){const y=i*MM,l=i%10==0?20:i%5==0?14:8;if(EA*(EB-y)/EB>l+4)d+=`M0 ${-y}H${l}`}
 el('path',{d,class:'gtk'},gE);
 for(let i=1;i<EA/GU;i++){if(EB*(EA-i*GU)/EA>40){const t=TX(i*GU,-27,'gnb');t.textContent=i}}
 for(let i=2;i<EB/GU;i++){if(EA*(EB-i*GU)/EB>40){const t=TX(31,-i*GU+5,'gnb');t.textContent=i}}
 el('path',{d:'M0 -22H22V0',class:'gra'},gE);
 knob(gE,EA*.6,-EB*.27);
 const z=el('g',{'data-h':'z',class:'gzm'},gE),zx=EA-46,zy=-15;el('circle',{cx:zx,cy:zy,r:15},z);el('path',{d:`M${zx-8} ${zy}H${zx+8}M${zx-8} ${zy}l4 -4M${zx-8} ${zy}l4 4M${zx+8} ${zy}l-4 -4M${zx+8} ${zy}l-4 4`},z);el('title',{},z).textContent='Agrandir / réduire';
 const fl=el('g',{'data-h':'f',class:'gzm'},gE),fx=Math.max(56,EA*.12),fy=-EB*.8+(EB*.8>EB-fx*EB/EA-18?18:0);el('circle',{cx:fx,cy:fy,r:15},fl);el('path',{d:`M${fx} ${fy-10}V${fy+10}M${fx-3} ${fy-6}l-6 6l6 6zM${fx+3} ${fy-6}l6 6l-6 6z`},fl);el('title',{},fl).textContent='Retourner l\'équerre';xb(gE,iv[0][0]+26,iv[0][1]-26)}
buildE();

/* ---- compas ---- */
const gC=el('g',{class:'gi','data-k':'c'},sv);
const cN=el('path',{class:'gmet','data-h':'m'},gC),cNd=el('path',{class:'gndl','data-h':'m'},gC),
 cP=el('path',{class:'gmet','data-h':'p'},gC),cRg=el('path',{class:'grg','data-h':'p'},gC),cY=el('path',{class:'gpen','data-h':'p'},gC),cW=el('path',{class:'gwood','data-h':'p'},gC),cL=el('path',{class:'glead','data-h':'p'},gC),
 hN=el('circle',{r:22,class:'gtr','data-h':'m'},gC),hM=el('circle',{r:26,class:'gtr','data-h':'p'},gC),
 cH=el('path',{class:'ghd','data-h':'s'},gC),cK=el('path',{class:'gknl'},gC),hS=el('circle',{r:32,class:'gtr','data-h':'s'},gC),
 cJ=el('circle',{r:17,class:'gjt','data-h':'m'},gC),cJi=el('circle',{r:5.5,class:'gjti'},gC);
const cX=el('g',{'data-h':'x',class:'gxc'},gC),cXc=el('circle',{r:14},cX),cXp=el('path',{},cX);el('title',{},cX).textContent='Ranger';
el('title',{},cH).textContent='Tourner pour tracer';
const quad=(a,b,w1,w2)=>{const d=sub(b,a),l=len(d)||1,p=[-d[1]/l,d[0]/l];return[[a[0]+p[0]*w1,a[1]+p[1]*w1],[b[0]+p[0]*w2,b[1]+p[1]*w2],[b[0]-p[0]*w2,b[1]-p[1]*w2],[a[0]-p[0]*w1,a[1]-p[1]*w1]]};
const PT=pts=>'M'+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')+'Z';
let CG={};
function drawC(){const c=st.c,N=[c.x,c.y],u=[Math.cos(c.a),Math.sin(c.a)],n=[u[1],-u[0]],M=[N[0]+u[0]*c.r,N[1]+u[1]*c.r];
 const L=Math.max(290,c.r/2+80),h=Math.max(45,Math.sqrt(L*L-c.r*c.r/4)*.42),H=[(N[0]+M[0])/2+n[0]*h,(N[1]+M[1])/2+n[1]*h];
 cN.setAttribute('d',PT(quad(H,lerp(H,N,.86),9,4.5)));cNd.setAttribute('d',PT(quad(lerp(H,N,.86),N,1.8,.3)));
 cP.setAttribute('d',PT(quad(H,lerp(H,M,.52),9,6.5)));cRg.setAttribute('d',PT(quad(lerp(H,M,.5),lerp(H,M,.57),10,10)));
 cY.setAttribute('d',PT(quad(lerp(H,M,.57),lerp(H,M,.9),7.5,7.5)));cW.setAttribute('d',PT(quad(lerp(H,M,.9),lerp(H,M,.975),7.5,2.4)));cL.setAttribute('d',PT(quad(lerp(H,M,.975),M,2.4,.5)));
 cL.style.fill=pen.c=='#ffffff'?'#bbb':pen.c;
 const E=[H[0]+n[0]*62,H[1]+n[1]*62];cH.setAttribute('d',PT(quad(lerp(H,E,.2),E,7,9.5)));
 let k='';for(let i=1;i<=6;i++){const q=quad(lerp(H,E,.3+i*.11),lerp(H,E,.3+i*.11),8.5,8.5);k+=`M${q[0][0].toFixed(1)} ${q[0][1].toFixed(1)}L${q[3][0].toFixed(1)} ${q[3][1].toFixed(1)}`}cK.setAttribute('d',k);
 hS.setAttribute('cx',E[0]-n[0]*14);hS.setAttribute('cy',E[1]-n[1]*14);hN.setAttribute('cx',N[0]);hN.setAttribute('cy',N[1]);hM.setAttribute('cx',M[0]);hM.setAttribute('cy',M[1]);
 cJ.setAttribute('cx',H[0]);cJ.setAttribute('cy',H[1]);cJi.setAttribute('cx',H[0]);cJi.setAttribute('cy',H[1]);const X=lerp(H,N,.42);cXc.setAttribute('cx',X[0]);cXc.setAttribute('cy',X[1]);cXp.setAttribute('d',`M${X[0]-5} ${X[1]-5}L${X[0]+5} ${X[1]+5}M${X[0]+5} ${X[1]-5}L${X[0]-5} ${X[1]+5}`);CG={N,M,H}}

/* ---- calque ---- */
const K=document.createElement('div');K.className='gcal';
K.innerHTML='<div class="gch"><span class="ic-grip-vertical"></span><b>Calque</b><button data-c="emp" title="Empreinte : le tracé marque aussi la feuille en dessous"><span class="ic-stamp"></span>Empreinte</button><button data-c="flip" title="Retourner le calque"><span class="ic-flip-horizontal-2"></span></button><button data-c="undo" title="Annuler (calque)"><span class="ic-undo-2"></span></button><button data-c="clr" title="Effacer le calque"><span class="ic-trash-2"></span></button><button data-c="x" title="Fermer"><span class="ic-x"></span></button></div><canvas></canvas><div class="gcr" title="Taille"></div>';
kl.append(K);const kc=$('canvas',K),kx=kc.getContext('2d');let KU=[];
function kSize(){const d=devicePixelRatio||1,w=Math.round(st.k.w*d),h=Math.round(st.k.h*d);if(kc.width==w&&kc.height==h)return;let t=null;if(kc.width>1){t=document.createElement('canvas');t.width=kc.width;t.height=kc.height;t.getContext('2d').drawImage(kc,0,0)}kc.width=w;kc.height=h;kc._d=d;if(t)kx.drawImage(t,0,0);KU=[]}
function place(){const k=st.k;k.x=cl(k.x,-k.w+80,innerWidth-80);k.y=cl(k.y,46,innerHeight-60);Object.assign(K.style,{left:k.x+'px',top:k.y+'px',width:k.w+'px',height:k.h+'px',display:k.on?'block':'none'});$('[data-c=emp]',K).classList.toggle('on',!!k.emp);if(k.on)kSize()}
const kPush=()=>{try{KU.push(kx.getImageData(0,0,kc.width,kc.height));if(KU.length>12)KU.shift()}catch(e){}};
K.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const c=b.dataset.c;
 if(c=='emp'){st.k.emp=!st.k.emp;place();save();toast(st.k.emp?'Empreinte activée : les tracés sur le calque marquent la feuille':'Empreinte désactivée')}
 if(c=='flip'){kPush();const t=document.createElement('canvas');t.width=kc.width;t.height=kc.height;t.getContext('2d').drawImage(kc,0,0);kx.save();kx.setTransform(1,0,0,1,0,0);kx.clearRect(0,0,kc.width,kc.height);kx.setTransform(-1,0,0,1,kc.width,0);kx.drawImage(t,0,0);kx.restore()}
 if(c=='undo'){const im=KU.pop();if(im){kx.save();kx.setTransform(1,0,0,1,0,0);kx.putImageData(im,0,0);kx.restore()}else toast('Rien à annuler sur le calque')}
 if(c=='clr'){kPush();kx.save();kx.setTransform(1,0,0,1,0,0);kx.clearRect(0,0,kc.width,kc.height);kx.restore()}
 if(c=='x')tog('k')});
drag($('.gch',K),(dx,dy,s)=>{st.k.x=s.x+dx;st.k.y=s.y+dy;place()},()=>({x:st.k.x,y:st.k.y}));
drag($('.gcr',K),(dx,dy,s)=>{st.k.w=Math.max(220,s.w+dx);st.k.h=Math.max(150,s.h+dy);place()},()=>({w:st.k.w,h:st.k.h}));
K.addEventListener('pointerup',save);

/* ---- surfaces de tracé ---- */
const inkS={c:()=>cx,prep(){},push(){poseF();pushH()},get:()=>cx.getImageData(0,0,cv.width,cv.height),put(im){cx.save();cx.setTransform(1,0,0,1,0,0);cx.putImageData(im,0,0);cx.restore()}};
const calS={c:()=>kx,prep(){const d=kc._d||1;kx.setTransform(d,0,0,d,-st.k.x*d,-st.k.y*d)},push:kPush,get:()=>kx.getImageData(0,0,kc.width,kc.height),put(im){kx.save();kx.setTransform(1,0,0,1,0,0);kx.putImageData(im,0,0);kx.restore()}};
const inCal=(x,y)=>{const k=st.k;return k.on&&x>=k.x&&x<=k.x+k.w&&y>=k.y&&y<=k.y+k.h};
const surfAt=(x,y)=>inCal(x,y)?(st.k.emp?[{s:calS},{s:inkS,f:1}]:[{s:calS}]):[{s:inkS}];
const sty=f=>f?{c:'rgba(100,106,118,.5)',w:Math.max(2,pen.w*.5)}:pen.m=='hl'?{c:pen.h||HL[0],w:pen.w*4}:{c:pen.c,w:pen.w};
const begin=L=>{L.forEach(x=>{x.s.push();x.im=x.s.get()});return L};
const paint=(L,fn)=>L.forEach(x=>{x.s.put(x.im);const c=x.s.c(),y=sty(x.f);c.save();x.s.prep();c.globalCompositeOperation='source-over';c.strokeStyle=y.c;c.lineWidth=y.w;c.lineCap=c.lineJoin='round';fn(c);c.restore()});

/* ---- bords des instruments (tracé guidé) ---- */
const mk=(o,a,b,n,z)=>{const p=W(o,a),q=W(o,b),v=sub(q,p),l=len(v);return{p,u:[v[0]/l,v[1]/l],l,n:R([n[0]*(o.f||1),n[1]],o.a),z}};
function edges(){const E=[];
 if(st.r.on){const o=st.r;E.push(mk(o,[-RM,0],[RL+RM,0],[0,-1],RM),mk(o,[-RM,RH],[RL+RM,RH],[0,1]))}
 if(st.e.on){const o=st.e;E.push(mk(o,[0,0],[EA,0],[0,1],0),mk(o,[0,0],[0,-EB],[-1,0],0),mk(o,[EA,0],[0,-EB],[EB/EC,-EA/EC]))}
 return E}
function edgeAt(P){const L=[];edges().forEach(E=>{const w=sub(P,E.p),d=dot(w,E.n),t=dot(w,E.u);if(d>-6&&d<34&&t>-12&&t<E.l+12){E.d=Math.abs(d);L.push(E)}});L.sort((a,b)=>a.d-b.d);return L.length?L:null}
let edgeOn=false;
function edgeStroke(P,Es,L){edgeOn=true;let E,t0,lock=Es.length<2;
 const pick=e=>{E=e;t0=cl(dot(sub(P,E.p),E.u),0,E.l);if(E.z!=null){const k=Math.round((t0-E.z)/MM),g=E.z+k*MM;if(Math.abs(g-t0)<8&&g>=0&&g<=E.l)t0=g}};pick(Es[0]);
 const off=sty(0).w/2+1,pt=t=>{if(t<=.01)t=-off;else if(t>=E.l-.01)t=E.l+off;return[E.p[0]+E.u[0]*t+E.n[0]*off,E.p[1]+E.u[1]*t+E.n[1]*off]};
 begin(L);let t1=t0;
 const mv=ev=>{const Q=[ev.clientX,ev.clientY];if(!lock){const v=sub(Q,P),l=len(v);if(l<10)return;lock=true;let b=Es[0],bs=-1;Es.forEach(e=>{const s=Math.abs(dot(v,e.u))/l-e.d/200;if(s>bs){bs=s;b=e}});pick(b)}const tr=cl(dot(sub(Q,E.p),E.u),0,E.l);let t=t0+Math.round((tr-t0)/MM)*MM;if(t<0)t+=MM;if(t>E.l)t-=MM;if(tr<MM*.8)t=0;if(tr>E.l-MM*.8)t=E.l;t1=t;
  paint(L,c=>{c.beginPath();c.moveTo(...pt(t0));c.lineTo(...pt(t1));c.stroke()});const q=pt(t1);showL(q[0]+E.n[0]*34,q[1]+E.n[1]*34,cmT(Math.abs(t1-t0)))};
 const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);hideL();edgeOn=false;
  if(Math.abs(t1-t0)>4&&L[0].s===inkS)gl().push({p:pt(t0),q:pt(t1)})};
 addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)}
const GUIDE=['pen','plume','line','hl'];
let lnS=null;
cv.addEventListener('pointerdown',e=>{lnS=null;const P=[e.clientX,e.clientY];if(GUIDE.includes(pen.m)){const E=edgeAt(P);if(E){e.stopImmediatePropagation();e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}edgeStroke(P,E,[{s:inkS}]);return}}if(pen.m=='line')lnS=P},true);
cv.addEventListener('pointerup',e=>{if(lnS&&!edgeOn&&pen.m=='line'){const q=[e.clientX,e.clientY];if(len(sub(q,lnS))>20)gl().push({p:lnS,q})}lnS=null});

/* ---- dessin sur le calque ---- */
kc.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const P=[e.clientX,e.clientY];try{kc.setPointerCapture(e.pointerId)}catch(_){}
 const on=()=>{};const dr=cv.classList.contains('on')&&pen.m!='lasso';
 if(!dr){const s={x:st.k.x,y:st.k.y},mv=ev=>{st.k.x=s.x+ev.clientX-P[0];st.k.y=s.y+ev.clientY-P[1];place()},up=()=>{kc.removeEventListener('pointermove',mv);kc.removeEventListener('pointerup',up);save()};kc.addEventListener('pointermove',mv);kc.addEventListener('pointerup',up);return}
 if(GUIDE.includes(pen.m)){const E=edgeAt(P);if(E)return edgeStroke(P,E,surfAt(...P))}
 const L=surfAt(...P);
 if(pen.m=='line'){begin(L);const mv=ev=>paint(L,c=>{c.beginPath();c.moveTo(...P);c.lineTo(ev.clientX,ev.clientY);c.stroke()}),up=()=>{kc.removeEventListener('pointermove',mv);kc.removeEventListener('pointerup',up)};kc.addEventListener('pointermove',mv);kc.addEventListener('pointerup',up);return}
 const er=pen.m=='er';L.forEach(x=>x.s.push());let last=P;
 const seg=(a,b)=>L.forEach(x=>{if(er&&x.f)return;const c=x.s.c(),y=sty(x.f);c.save();x.s.prep();c.globalCompositeOperation=er?'destination-out':'source-over';c.strokeStyle=er?'#000':y.c;c.lineWidth=er?pen.w*6:y.w;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke();c.restore()});
 seg(P,[P[0]+.1,P[1]+.1]);
 const mv=ev=>{const Q=ev.getCoalescedEvents?ev.getCoalescedEvents():[ev];(Q.length?Q:[ev]).forEach(q=>{const p=[q.clientX,q.clientY];seg(last,p);last=p})},
  up=()=>{kc.removeEventListener('pointermove',mv);kc.removeEventListener('pointerup',up);kc.removeEventListener('pointercancel',up)};
 kc.addEventListener('pointermove',mv);kc.addEventListener('pointerup',up);kc.addEventListener('pointercancel',up)});

/* ---- aimantation des instruments ---- */
function refs(k){const F=[];const ln=(p,a,l)=>F.push({p,e:[Math.cos(a),Math.sin(a)],l});
 if(k!='r'&&st.r.on){const o=st.r;ln(W(o,[-RM,0]),o.a,RL+2*RM);ln(W(o,[-RM,RH]),o.a,RL+2*RM)}
 if(k!='e'&&st.e.on){const o=st.e;ln([o.x,o.y],o.a+((o.f||1)<0?Math.PI:0),EA);ln([o.x,o.y],o.a-Math.PI/2,EB)}
 gl().forEach(s=>{const v=sub(s.q,s.p),l=len(v);if(l>8&&alive(lerp(s.p,s.q,.5)))F.push({p:s.p,e:[v[0]/l,v[1]/l],l,seg:1})});return F}
function pts(){const P=[];gl().forEach(s=>{if(alive(lerp(s.p,s.q,.5)))P.push(s.p,s.q)});gp().forEach(p=>{if(alive([p[0]+st.c.r,p[1]])||1)P.push(p)});return P}
const LEGS={r:[0],e:[0,-Math.PI/2]};
function lineSnap(k,F,pos){const o=st[k];let best=null;
 LEGS[k].forEach(off=>F.forEach(f=>{const fa=Math.atan2(f.e[1],f.e[0]);let d=wrap(fa-(o.a+off));if(d>Math.PI/2)d-=Math.PI;if(d<-Math.PI/2)d+=Math.PI;if(Math.abs(d)>5*DG)return;
  if(!pos){if(!best||Math.abs(d)<Math.abs(best.d))best={d};return}
  const V=[o.x,o.y],w=sub(V,f.p),t=dot(w,f.e),pp=[-f.e[1],f.e[0]],dist=dot(w,pp);if(Math.abs(dist)>22)return;if(t<-260||t>f.l+260)return;
  if(!best||Math.abs(dist)<Math.abs(best.dist))best={d,dist,pp}}));
 if(!best)return false;o.a+=best.d;if(pos){o.x-=best.pp[0]*best.dist;o.y-=best.pp[1]*best.dist}return true}
function angSnap(k,F){const o=st[k];if(lineSnap(k,F,false))return;const q=Math.round(o.a/(15*DG))*15*DG;if(Math.abs(o.a-q)<2.5*DG)o.a=q}
function ptSnap(o,P,r){let b=null,bd=r||16;P.forEach(p=>{const d=len(sub(p,[o.x,o.y]));if(d<bd){bd=d;b=p}});if(b){o.x=b[0];o.y=b[1]}}

/* ---- manipulation ---- */
let G=null,A=null;
sv.addEventListener('pointerdown',e=>{const t=e.target.closest('[data-h]');if(!t)return;const g=t.closest('[data-k]'),k=g.dataset.k,h=t.dataset.h;e.preventDefault();e.stopPropagation();
 sv.append(g);try{sv.setPointerCapture(e.pointerId)}catch(_){}
 const P0=[e.clientX,e.clientY];G={k,h,P0,o:{...st[k]},F:refs(k),P:pts()};
 if(h=='x'){G=null;tog(k);return}
 if(h=='f'){st.e.f=-(st.e.f||1);buildE();upd('e');G=null;save();return}
 if(h=='z'){const f=st.e.f||1;G.zo=EA-dot(sub(P0,[st.e.x,st.e.y]),[f*Math.cos(st.e.a),f*Math.sin(st.e.a)])}
 if(k=='c'&&h=='p'){G.tip=len(sub(P0,CG.M))<46;G.off=sub(CG.M,P0)}
 if(k=='c'&&h=='s'){const c=st.c;A={L:begin(surfAt(...CG.M)),a0:c.a,cum:0,lo:0,hi:0,pa:Math.atan2(P0[1]-c.y,P0[0]-c.x)}}});
sv.addEventListener('pointermove',e=>{if(!G)return;const P=[e.clientX,e.clientY],o=st[G.k],O=G.o,dx=P[0]-G.P0[0],dy=P[1]-G.P0[1];
 if(G.h=='m'){o.x=O.x+dx;o.y=O.y+dy}
 if(G.h=='r'){const a1=Math.atan2(G.P0[1]-O.y,G.P0[0]-O.x),a2=Math.atan2(P[1]-O.y,P[0]-O.x);o.a=O.a+wrap(a2-a1);const dg=((Math.round(-o.a/DG))%360+360)%360;showL(o.x,o.y+(G.k=='e'?42:-40),(dg>180?360-dg:dg)+'°')}
 if(G.h=='z'){const u=[(o.f||1)*Math.cos(o.a),(o.f||1)*Math.sin(o.a)],t=dot(sub(P,[o.x,o.y]),u)+G.zo,L=cl(Math.round(t/GU),6,25);if(L!=o.L){o.L=L;buildE()}showL(P[0],P[1]-50,L+' cm')}
 if(G.h=='p'){const T=[P[0]+G.off[0],P[1]+G.off[1]],v=sub(T,[o.x,o.y]);o.a=Math.atan2(v[1],v[0]);if(G.tip)o.r=cl(Math.round(len(v)/MM)*MM,MM*5,18*GU);showL((o.x+CG.M[0])/2,(o.y+CG.M[1])/2-34,'écartement '+cmT(o.r))}
 if(G.h=='s'&&A){const c=st.c,an=Math.atan2(P[1]-c.y,P[0]-c.x);A.cum=cl(A.cum+wrap(an-A.pa),-TAU,TAU);A.pa=an;c.a=A.a0+A.cum;A.lo=Math.min(A.lo,A.cum);A.hi=Math.max(A.hi,A.cum);
  paint(A.L,x=>{const u=A.cum;if(Math.abs(u)<=.003)return;x.beginPath();if(Math.abs(u)>=TAU-1e-3)x.arc(c.x,c.y,c.r,0,TAU);else x.arc(c.x,c.y,c.r,A.a0+Math.min(0,u),A.a0+Math.max(0,u));x.stroke()})}
 upd(G.k)});
const endG=()=>{if(!G)return;if(A){const u=A.cum;if(Math.abs(u)>.01&&A.L[0].s===inkS){gp().push([st.c.x,st.c.y]);if(window._infA&&window._infA()){const c=st.c,y=sty(A.L[0].f),f=Math.abs(u)>=TAU-1e-3;window._infSh([c.x,c.y,c.r,y.c,y.w,f?0:A.a0+Math.min(0,u),f?TAU:A.a0+Math.max(0,u)])}}A=null}G=null;hideL();save()};
sv.addEventListener('pointerup',endG);sv.addEventListener('pointercancel',endG);

/* ---- affichage ---- */
function upd(k){const o=st[k];if(k=='r'||k=='e'){const g=k=='r'?gR:gE;g.setAttribute('transform',`translate(${o.x.toFixed(1)} ${o.y.toFixed(1)}) rotate(${(o.a/DG).toFixed(3)}) scale(${o.f||1} 1)`);g.style.display=o.on?'':'none'}
 if(k=='c'){drawC();gC.style.display=o.on?'':'none'}if(k=='k')place()}
function sync(){const any=['r','e','c','k'].some(k=>st[k].on);$$('.gpp [data-g]',db).forEach(b=>b.classList.toggle('sel',!!st[b.dataset.g].on));const b=$('.geb',db);if(b)b.classList.toggle('sel',any)}
function inView(k){const o=st[k];if(k=='k')return;const m=80;if(o.x<m||o.x>innerWidth-m||o.y<m||o.y>innerHeight-m){o.x=innerWidth*(k=='r'?.25:k=='e'?.45:.6);o.y=innerHeight*(k=='e'?.7:.45)}}
function tog(k){const o=st[k];o.on=!o.on;if(o.on){inView(k);if(k=='e')buildE();if(!cv.classList.contains('on')){if(!GUIDE.includes(pen.m))pen.m='plume';toggleDraw(true)}}upd(k);sync();save()}
window._geo=tog;window._geoSt=st;
['r','e','c','k'].forEach(upd);
addEventListener('resize',()=>{if(st.k.on)place()});
})();

/* tracé lissé (stylo) et plume */
let sm=null;
function smooth(raw){const now=performance.now(),q=[sm.p[0]+(raw[0]-sm.p[0])*.9,sm.p[1]+(raw[1]-sm.p[1])*.9],d=Math.hypot(q[0]-sm.p[0],q[1]-sm.p[1]);if(d<.8)return;
 const v=d/Math.max(1,now-sm.t);let w=pen.w;if(pen.m=='plume'||pen.m=='pen'){const tg=pen.w*Math.max(.55,Math.min(1.2,1.2-v*.3));w=sm.w=sm.w*.75+tg*.25}
 const a=sm.prev?[(sm.prev[0]+sm.p[0])/2,(sm.prev[1]+sm.p[1])/2]:sm.p,b=[(sm.p[0]+q[0])/2,(sm.p[1]+q[1])/2];
 cx.globalCompositeOperation='source-over';cx.strokeStyle=pen.c;cx.lineWidth=w;cx.lineCap=cx.lineJoin='round';cx.beginPath();cx.moveTo(...a);cx.quadraticCurveTo(...sm.p,...b);cx.stroke();
 sm.prev=sm.p;sm.p=q;sm.t=now}
/* annuler / rétablir (par diapo) */
const HIS={};const hget=()=>HIS[typeof inkKey=='undefined'?'board':inkKey]=HIS[typeof inkKey=='undefined'?'board':inkKey]||{u:[],r:[]};
const snapI=()=>{if(window._infS&&window._infA&&window._infA())return window._infS();const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;c.getContext('2d').drawImage(cv,0,0);return{c,ref:curRef,d:cv._d||1}},putI=e=>{if(e.inf&&window._infP)return window._infP(e);if(window._zP&&window._zP(e))return;const A=anchor(),R=e.ref||A,k=A.w/R.w;cx.save();cx.clearRect(A.l-R.l*k,A.t-R.t*k,e.c.width/e.d*k,e.c.height/e.d*k);cx.restore();drawRef(e.c,e.ref,e.d)};
function pushH(){const h=hget();h.u.push(snapI());if(h.u.length>15)h.u.shift();h.r=[]}
function undo(){if(flt){const f=flt;f.d.remove();flt=null;if(f.pushed){const h=hget();if(h.u.length){putI(h.u.pop())}}return}const h=hget();if(!h.u.length)return toast('Rien à annuler');h.r.push(snapI());putI(h.u.pop())}
function redo(){const h=hget();if(!h.r.length)return toast('Rien à rétablir');h.u.push(snapI());putI(h.r.pop())}
addEventListener('keydown',e=>{if(!(e.ctrlKey||e.metaKey)||/INPUT|TEXTAREA/.test(e.target.tagName)||e.target.isContentEditable)return;const k=e.key.toLowerCase();if(k=='z'&&!e.shiftKey){e.preventDefault();undo()}if(k=='y'||(k=='z'&&e.shiftKey)){e.preventDefault();redo()}});
/* lasso : sélection flottante */
let clip=null,flt=null;
const tracePoly=(g,P)=>{g.beginPath();g.moveTo(...P[0]);P.forEach(q=>g.lineTo(...q));g.closePath()};
function grab(P,withSlide){const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),x0=Math.floor(Math.min(...xs)),y0=Math.floor(Math.min(...ys)),w=Math.ceil(Math.max(...xs))-x0+1,h=Math.ceil(Math.max(...ys))-y0+1,r=devicePixelRatio||1;
 const c=document.createElement('canvas');c.width=w*r;c.height=h*r;const g=c.getContext('2d');g.scale(r,r);g.translate(-x0,-y0);tracePoly(g,P);g.clip();
 if(withSlide&&document.body.classList.contains('diapo')&&pdf){const R=sc.getBoundingClientRect();g.drawImage(sc,R.left,R.top,R.width,R.height)}g.drawImage(cv,0,0,cv.width/r,cv.height/r);return{c,x:x0,y:y0,w,h}}
const eraseP=P=>{cx.save();tracePoly(cx,P);cx.clip();cx.clearRect(0,0,innerWidth,innerHeight);cx.restore()};
const toast=(m,d)=>{let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.style.cssText='position:fixed;top:14px;left:50%;transform:translateX(-50%);background:#263238;color:#fff;padding:10px 18px;border-radius:12px;z-index:2000;font-size:18px;transition:opacity .4s;pointer-events:none';document.body.appendChild(t)}t[/<span class=ic-/.test(m)?'innerHTML':'textContent']=m;t.style.opacity=1;clearTimeout(t._h);t._h=setTimeout(()=>t.style.opacity=0,d||1600)};
function float(o,P,cut){poseF();const d=document.createElement('div');d.className='flt';d.style.cssText=`left:${o.x}px;top:${o.y}px;width:${o.w}px;height:${o.h}px`;o.c.style.cssText='width:100%;height:100%;display:block';d.appendChild(o.c);
 d.insertAdjacentHTML('beforeend',`<div class="fbar"><button data-f="cut"><span class=ic-scissors></span> Couper</button><button data-f="copy"><span class=ic-copy></span> Copier</button><button data-f="cpd" class="fcpd" title="Copier cette zone avec le contenu de la diapo, pour la coller sur une autre diapo"><span class=ic-clipboard-copy></span> Copier avec la diapo</button><button data-f="dup"><span class=ic-copy-plus></span> Dupliquer</button><button data-f="mx" title="Miroir gauche ↔ droite"><span class=ic-flip-horizontal-2></span> Miroir</button><button data-f="my" title="Miroir haut ↕ bas"><span class=ic-flip-vertical-2></span> Miroir</button><button data-f="r90" title="Tourner d'un quart de tour"><span class=ic-rotate-cw></span> 90°</button><button data-f="del"><span class=ic-trash-2></span></button><button data-f="ok"><span class=ic-check></span></button></div><div class="frot" title="Tourner (glisser)"><span class=ic-rotate-cw></span><b></b></div><div class="fsz" title="Agrandir / réduire (glisser)"><span class=ic-move-diagonal-2></span></div>`);document.body.appendChild(d);
 flt={d,o,P,cut};let dr=null;
 if(!o.s0){o.s0=copyO(o).c;o.w0=o.w;o.h0=o.h;o.rot=0;o.sx=1;o.sy=1}
 const cutF=()=>{if(!flt.cut&&flt.P){pushH();eraseP(flt.P);flt.cut=true;flt.pushed=true}};
 const xf=()=>{cutF();const r=devicePixelRatio||1,a=o.rot*Math.PI/180,C=Math.abs(Math.cos(a)),S=Math.abs(Math.sin(a)),W=Math.ceil(o.w0*C+o.h0*S),H=Math.ceil(o.w0*S+o.h0*C),mx=d.offsetLeft+o.w/2,my=d.offsetTop+o.h/2;
  const c=document.createElement('canvas');c.width=W*r;c.height=H*r;const g=c.getContext('2d');g.scale(r,r);g.translate(W/2,H/2);g.rotate(a);g.scale(o.sx,o.sy);g.drawImage(o.s0,-o.w0/2,-o.h0/2,o.w0,o.h0);c.style.cssText='width:100%;height:100%;display:block';
  o.c.replaceWith(c);o.c=c;o.w=W;o.h=H;o.x=Math.round(mx-W/2);o.y=Math.round(my-H/2);d.style.cssText=`left:${o.x}px;top:${o.y}px;width:${W}px;height:${H}px`};
 const ro=$('.frot',d),rb=$('b',ro);let ra=null;
 ro.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();ro.setPointerCapture(e.pointerId);cutF();const R=d.getBoundingClientRect();ra={cx:R.left+R.width/2,cy:R.top+R.height/2,r0:o.rot};ra.a0=Math.atan2(e.clientY-ra.cy,e.clientX-ra.cx)*180/Math.PI;ro.classList.add('on');rb.textContent=Math.round(((o.rot%360)+360)%360)+'°'});
 ro.addEventListener('pointermove',e=>{if(!ra)return;let v=ra.r0+Math.atan2(e.clientY-ra.cy,e.clientX-ra.cx)*180/Math.PI-ra.a0;o.rot=v;xf();rb.textContent=Math.round(((v%360)+360)%360)+'°'});
 ro.addEventListener('pointerup',()=>{ra=null;ro.classList.remove('on')});
 const sz=$('.fsz',d);let zs=null;
 sz.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();sz.setPointerCapture(e.pointerId);cutF();const R=d.getBoundingClientRect();zs={cx:R.left+R.width/2,cy:R.top+R.height/2,w0:o.w0,h0:o.h0};zs.d0=Math.hypot(e.clientX-zs.cx,e.clientY-zs.cy)||1});
 sz.addEventListener('pointermove',e=>{if(!zs)return;const k=Math.hypot(e.clientX-zs.cx,e.clientY-zs.cy)/zs.d0;if(Math.min(zs.w0,zs.h0)*k<12)return;o.w0=zs.w0*k;o.h0=zs.h0*k;xf()});
 sz.addEventListener('pointerup',()=>zs=null);
 d.addEventListener('wheel',e=>{e.preventDefault();cutF();const k=e.deltaY<0?1.1:1/1.1;if(Math.min(o.w0,o.h0)*k<12)return;o.w0*=k;o.h0*=k;xf()},{passive:false});
 d.addEventListener('pointerdown',e=>{if(e.target.closest('.fbar'))return;e.preventDefault();d.setPointerCapture(e.pointerId);if(!flt.cut&&flt.P){pushH();eraseP(flt.P);flt.cut=true;flt.pushed=true}dr=[e.clientX-d.offsetLeft,e.clientY-d.offsetTop]});
 d.addEventListener('pointermove',e=>{if(!dr)return;d.style.left=e.clientX-dr[0]+'px';d.style.top=e.clientY-dr[1]+'px'});d.addEventListener('pointerup',()=>dr=null);
 $('.fbar',d).onclick=e=>{const f=e.target.dataset.f;if(!f)return;
  if(f=='cut'){if(!flt.cut&&flt.P){pushH();eraseP(flt.P)}clip=o;clipSys(o);d.remove();flt=null;toast('Coupé : <span class=ic-clipboard-paste></span> pour coller')}
  if(f=='copy'){clip=flt.P?grab(flt.P,false):o;clipSys(clip);poseF();toast('Copié : <span class=ic-clipboard-paste></span> pour coller')}
  if(f=='cpd'){clip=flt.P?grab(flt.P,true):o;clipSys(clip);poseF();toast('Copié avec la diapo : changez de diapo puis <span class=ic-clipboard-paste></span> Coller')}
  if(f=='dup'){const c2=flt.P&&!flt.cut?grab(flt.P,false):copyO(o);poseF();c2.x+=40;c2.y+=40;float(c2,null,true)}
  if(f=='mx'||f=='my'){o.rot=-o.rot;f=='mx'?o.sx*=-1:o.sy*=-1;xf()}
  if(f=='r90'){o.rot=Math.round((o.rot+90)/15)*15;xf()}
  if(f=='del'){if(!flt.cut&&flt.P){pushH();eraseP(flt.P)}d.remove();flt=null}
  if(f=='ok')poseF()}}
const copyO=o=>{const c=document.createElement('canvas');c.width=o.c.width;c.height=o.c.height;c.getContext('2d').drawImage(o.c,0,0);return{c,x:o.x,y:o.y,w:o.w,h:o.h}};
function makeSel(P){float(grab(P,false),P,false)}
function poseF(){txOk();if(!flt)return;const{d,o}=flt;if(flt.cut&&!flt.pushed)pushH();if(flt.cut)cx.drawImage(o.c,d.offsetLeft,d.offsetTop,o.w,o.h);d.remove();flt=null}
function pasteInt(){if(!clip)return toast('Rien à coller : copie un texte ou une image');const o=copyO(clip);o.x=Math.max(10,innerWidth/2-o.w/2);o.y=Math.max(10,innerHeight/2-o.h/2);float(o,null,true)}
/* 10-12 : coller depuis le presse-papiers (image, texte) + zone de texte */
function clipSys(o){try{o.c.toBlob(b=>{if(b&&navigator.clipboard&&window.ClipboardItem)navigator.clipboard.write([new ClipboardItem({'image/png':b})]).catch(()=>{})})}catch(e){}}
async function paste(){try{const it=await navigator.clipboard.read();for(const i of it){const ty=i.types.find(t=>t.startsWith('image/'));if(ty)return pImg(await i.getType(ty))}
  for(const i of it)if(i.types.includes('text/plain')){const t=(await(await i.getType('text/plain')).text()).replace(/\s+$/,'');if(t.trim())return txNew(t)}}catch(e){}pasteInt()}
async function pImg(b){let bm;try{bm=await createImageBitmap(b)}catch(e){return toast('Image illisible')}const r=devicePixelRatio||1,k0=Math.min(1,2400/Math.max(bm.width,bm.height)),c=document.createElement('canvas');c.width=Math.round(bm.width*k0);c.height=Math.round(bm.height*k0);c.getContext('2d').drawImage(bm,0,0,c.width,c.height);
 let w=bm.width/r,h=bm.height/r;const k=Math.min(1,innerWidth*.7/w,innerHeight*.7/h);w=Math.round(w*k);h=Math.round(h*k);toggleDraw(true);float({c,x:Math.round(innerWidth/2-w/2),y:Math.round(innerHeight/2-h/2),w,h},null,true)}
document.addEventListener('paste',e=>{const t=e.target;if(t&&(/INPUT|TEXTAREA/.test(t.tagName)||t.isContentEditable))return;const d=e.clipboardData;if(!d)return;const f=[...d.items].find(i=>i.kind=='file'&&i.type.startsWith('image/'));if(f){e.preventDefault();return pImg(f.getAsFile())}const s=(d.getData('text/plain')||'').replace(/\s+$/,'');if(s.trim()){e.preventDefault();txNew(s)}});
let TX=null;const TXF='Hyperlegible,Verdana,Arial,sans-serif';
function txNew(s){poseF();toggleDraw(true);const fs=store.get('txs',48),col=store.get('txc',PEN[0]);const d=document.createElement('div');d.className='ftx';
 d.innerHTML=`<div class="ftb"><button data-t="mv" title="Déplacer (glisser)"><span class=ic-grip-vertical></span></button><button data-t="-" title="Texte plus petit"><span class=ic-a-arrow-down></span></button><b></b><button data-t="+" title="Texte plus grand"><span class=ic-a-arrow-up></span></button>${PEN.map(c=>`<button class="ftc" data-c="${c}" style="background:${c}" title="Couleur"></button>`).join('')}<button data-t="kb" title="Clavier"><span class=ic-keyboard></span></button><button data-t="del" title="Supprimer"><span class=ic-trash-2></span></button><button data-t="ok" title="Valider"><span class=ic-check></span></button></div><div class="fte" contenteditable="true" spellcheck="false"></div><div class="fsz" title="Agrandir / réduire le texte (glisser)"><span class=ic-move-diagonal-2></span></div>`;
 document.body.appendChild(d);const e=$('.fte',d);e.textContent=s||'';TX={d,e,fs,col};
 const set=()=>{TX.fs=Math.max(12,Math.min(300,Math.round(TX.fs)));e.style.fontSize=TX.fs+'px';e.style.color=TX.col;$('b',d).textContent=TX.fs;$$('.ftc',d).forEach(x=>x.classList.toggle('on',x.dataset.c==TX.col));store.set('txs',TX.fs);store.set('txc',TX.col)};set();
 const W=d.offsetWidth,H=d.offsetHeight;d.style.left=Math.max(10,Math.round(innerWidth/2-W/2))+'px';d.style.top=Math.max(70,Math.round(innerHeight/2-H/2))+'px';
 e.focus();const rg=document.createRange();rg.selectNodeContents(e);rg.collapse(false);const sl=getSelection();sl.removeAllRanges();sl.addRange(rg);
 e.addEventListener('paste',v=>{v.preventDefault();document.execCommand('insertText',false,(v.clipboardData.getData('text/plain')||''))});
 let dr=null;d.addEventListener('pointerdown',v=>{const b=v.target.closest('button');if(v.target.closest('.fte,.fsz')||(b&&b.dataset.t!='mv'))return;v.preventDefault();d.setPointerCapture(v.pointerId);dr=[v.clientX-d.offsetLeft,v.clientY-d.offsetTop]});
 d.addEventListener('pointermove',v=>{if(dr){d.style.left=v.clientX-dr[0]+'px';d.style.top=v.clientY-dr[1]+'px'}});d.addEventListener('pointerup',()=>{if(dr){dr=null;e.focus()}});
 const z=$('.fsz',d);let zs=null;z.addEventListener('pointerdown',v=>{v.stopPropagation();v.preventDefault();z.setPointerCapture(v.pointerId);const R=e.getBoundingClientRect();zs={x:R.left,y:R.top,f:TX.fs,d:Math.hypot(v.clientX-R.left,v.clientY-R.top)||1}});
 z.addEventListener('pointermove',v=>{if(!zs)return;TX.fs=zs.f*Math.hypot(v.clientX-zs.x,v.clientY-zs.y)/zs.d;set()});z.addEventListener('pointerup',()=>zs=null);
 $('.ftb',d).addEventListener('pointerdown',v=>{if(v.target.closest('button')&&v.target.closest('button').dataset.t!='mv')v.preventDefault()});
 $('.ftb',d).onclick=v=>{const b=v.target.closest('button');if(!b)return;const t=b.dataset.t;if(b.dataset.c){TX.col=b.dataset.c;set()}
  if(t=='+'||t=='-'){TX.fs=t=='+'?TX.fs*1.2:TX.fs/1.2;set()}if(t=='kb'){window._vkb&&window._vkb()}if(t=='del'){TX=null;d.remove();return}if(t=='ok'){txOk();return}e.focus()}}
function txOk(){if(!TX)return;const{d,e,fs,col}=TX;TX=null;const s=e.innerText.replace(/\n+$/,''),R=e.getBoundingClientRect(),cs=getComputedStyle(e),pl=parseFloat(cs.paddingLeft),pt=parseFloat(cs.paddingTop),mw=R.width-pl-parseFloat(cs.paddingRight),esL=cs.letterSpacing=='normal'?'0px':cs.letterSpacing,esM=cs.wordSpacing=='normal'?'0px':cs.wordSpacing;d.remove();if(!s.trim())return;
 const font=fs+'px '+TXF,lh=fs*1.25,m=document.createElement('canvas').getContext('2d');m.font=font;m.letterSpacing=esL;m.wordSpacing=esM;/* 23-12 : espacement du réglage Lecture */const L=[];
 s.split('\n').forEach(p=>{let cur='';p.split(/(\s+)/).forEach(w=>{if(!w)return;const t=cur+w;if(cur.trim()&&m.measureText(t.trimEnd()).width>mw+1){L.push(cur.trimEnd());cur=w.trimStart()}else cur=t});L.push(cur.trimEnd())});
 const r=devicePixelRatio||1,W=Math.ceil(Math.max(...L.map(l=>m.measureText(l).width)))+8,H=Math.ceil(L.length*lh)+8,c=document.createElement('canvas');c.width=W*r;c.height=H*r;const g=c.getContext('2d');g.scale(r,r);g.font=font;g.letterSpacing=esL;g.wordSpacing=esM;g.fillStyle=col;g.textBaseline='middle';L.forEach((l,i)=>g.fillText(l,4,4+lh*(i+.5)));
 float({c,x:Math.round(R.left+pl-4),y:Math.round(R.top+pt-4),w:W,h:H},null,true);poseF()}
/* captures */
const CAPI='capidx',CAPF='captures.json';
const capN=m=>m.f||String(m.id);
async function capDir(ask){const h=await avDir(ask);if(!h)return h;try{return await h.getDirectoryHandle('Captures',{create:true})}catch(e){return false}}
async function capRL(d){try{return JSON.parse(await(await(await d.getFileHandle(CAPF)).getFile()).text())}catch(e){return null}}
async function capWF(d,n,v){const w=await(await d.getFileHandle(n,{create:true})).createWritable();await w.write(v);await w.close()}
async function capSync(){const d=await capDir(false);if(!d)return null;const L=(await idb('readonly',s=>s.get(CAPI)))||[];const R=await capRL(d)||[],ids=new Set(R.map(m=>m.id));let ch=false;
 for(const m of L){if(ids.has(m.id)||m.drv)continue;const x=await idb('readonly',s=>s.get('cap:'+m.id));if(!x)continue;const n=capN(m);await capWF(d,n+'.png',x.full);await capWF(d,n+' (encre).png',x.ink);const c={...m};delete c.drv;R.push(c);ch=true}
 R.sort((a,b)=>b.id-a.id);if(ch)await capWF(d,CAPF,JSON.stringify(R));const k=new Set(R.map(m=>m.id));for(const m of L)if(m.drv&&!k.has(m.id))await idb('readwrite',s=>s.delete('cap:'+m.id));
 const loc=R.map(m=>({...m,drv:1}));await idb('readwrite',s=>s.put(loc,CAPI));return loc}
async function capData(m,d){const x=await idb('readonly',s=>s.get('cap:'+m.id));if(x)return x;if(!d)return null;try{const g=async n=>await(await d.getFileHandle(n)).getFile(),n=capN(m);return{full:await g(n+'.png'),ink:await g(n+' (encre).png')}}catch(e){return null}}
async function capDel(m,d){if(d){const R=(await capRL(d)||[]).filter(x=>x.id!=m.id);await capWF(d,CAPF,JSON.stringify(R));const n=capN(m);for(const f of[n+'.png',n+' (encre).png'])try{await d.removeEntry(f)}catch(e){}}
 const L=((await idb('readonly',s=>s.get(CAPI)))||[]).filter(x=>x.id!=m.id);await idb('readwrite',s=>s.put(L,CAPI));await idb('readwrite',s=>s.delete('cap:'+m.id))}
let capFont=null;
async function capWins(g,r,W,H){const H2I=window.htmlToImage;if(!H2I)return;
 const vis=el=>{if(!el||!el.isConnected)return false;const cs=getComputedStyle(el);if(cs.display=='none'||cs.visibility=='hidden'||+cs.opacity<.05)return false;const q=el.getBoundingClientRect();return q.width>4&&q.height>4&&q.right>0&&q.bottom>0&&q.left<W&&q.top<H};
 const zi=el=>{const z=parseInt(getComputedStyle(el).zIndex);return isNaN(z)?0:z};
 const L=$$('#wins .win').filter(vis).map((el,i)=>({el,i,z:zi(el)})).sort((a,b)=>a.z-b.z||a.i-b.i).map(o=>o.el);L.push(...$$('.ep').filter(k=>!k.hidden&&vis(k)));if(!L.length)return;
 if(capFont==null){try{capFont=await H2I.getFontEmbedCSS(document.body)}catch(e){capFont=''}}
 const DE=document.documentElement;DE.classList.add('capw');try{for(const el of L){const q=el.getBoundingClientRect();try{const c=await H2I.toCanvas(el,{pixelRatio:r,fontEmbedCSS:capFont||undefined,skipAutoScale:true,cacheBust:false,width:q.width,height:q.height,style:{margin:'0',left:'0',top:'0',right:'auto',bottom:'auto',transform:'none',position:'relative'},filter:n=>!(n.tagName=='IFRAME')});
  g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(c,Math.round(q.left*r),Math.round(q.top*r),Math.round(q.width*r),Math.round(q.height*r));g.restore()}catch(e){console.warn('capture fenêtre',e)}}}finally{DE.classList.remove('capw')}}
async function capture(){poseF();const r=devicePixelRatio||1,W=innerWidth,H=innerHeight,c=document.createElement('canvas');c.width=W*r;c.height=H*r;const g=c.getContext('2d');g.scale(r,r);
 const dia=document.body.classList.contains('diapo')&&pdf,bgc={noir:'#1b1e24',vert:'#24503b'}[store.get('bg','blanc')]||'#fff';g.fillStyle=dia?'#111':bgc;g.fillRect(0,0,W,H);
 /* 14-12 : fond réellement affiché (#board), pas seulement la valeur mémorisée */const bdE=$('#board'),bdS=bdE&&getComputedStyle(bdE),bdV=bdE&&bdE.classList.contains('bg-img')&&bdS.display!='none'&&bdS.visibility!='hidden'&&+bdS.opacity>0&&bdS.backgroundImage!='none';
 if(!dia&&!bdV&&bdS){const cc=bdS.backgroundColor;g.fillStyle=(cc&&cc!='rgba(0, 0, 0, 0)'&&cc!='transparent')?cc:bgc;g.fillRect(0,0,W,H)}
 if(!dia&&bdV){const f2=fdGet(store.get('bg','blanc'));if(f2){try{const im=new Image();im.src=f2[2]=='u'?f2[0]:'data:image/svg+xml;utf8,'+encodeURIComponent(f2[0]);await im.decode();const iw=f2[2]=='u'?(im.naturalWidth||1600):1600,ih=f2[2]=='u'?(im.naturalHeight||900):900,k=(f2[1]=='cover'?Math.max:Math.min)(W/iw,H/ih);g.fillStyle='#fff';g.fillRect(0,0,W,H);g.drawImage(im,(W-iw*k)/2,(H-ih*k)/2,iw*k,ih*k)}catch(e){}}}
 if(dia){const R=sc.getBoundingClientRect();g.drawImage(sc,R.left,R.top,R.width,R.height)}g.drawImage(cv,0,0,W,H);
 /* 15-12 lot B : fenêtres ouvertes (quiz, outils…) et horloge par-dessus, dans l'ordre d'affichage */
 try{await capWins(g,r,W,H)}catch(e){console.warn('capture des fenêtres',e)}
 const t=document.createElement('canvas');t.width=360;t.height=Math.round(360*H/W);t.getContext('2d').drawImage(c,0,0,t.width,t.height);
 const blob=cn=>new Promise(res=>cn.toBlob(res,'image/png'));const id=Date.now(),d=new Date();
 const meta={id,date:d.toLocaleDateString('fr-FR')+' '+d.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}),name:dia?`${cur.split('/').pop().replace(/\.pdf$/i,'')} – diapo ${pg}`:'Tableau',pdf:dia?cur:null,page:pg,f:(d.toISOString().slice(0,10)+' '+d.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit',second:'2-digit'}).replace(':','h')+' '+(dia?`${cur.split('/').pop().replace(/\.pdf$/i,'')} diapo ${pg}`:'Tableau')).replace(/[\\/:*?"<>|]/g,'-'),thumb:t.toDataURL('image/jpeg',.8)};
 const fb=await blob(c),ib=await blob(cv);await idb('readwrite',s=>s.put({full:fb,ink:ib},'cap:'+id));const L=(await idb('readonly',s=>s.get(CAPI)))||[];L.unshift(meta);await idb('readwrite',s=>s.put(L,CAPI));let drv=false;try{drv=!!(await capSync())}catch(e){}
 const fl=document.createElement('div');fl.style.cssText='position:fixed;inset:0;background:#fff;z-index:3000;opacity:.8;transition:opacity .5s;pointer-events:none';document.body.appendChild(fl);setTimeout(()=>fl.style.opacity=0,50);setTimeout(()=>fl.remove(),600);toast('<span class=ic-camera></span> Capture enregistrée'+(drv?' dans le dossier de données':''));
 const gw=$$('.win').find(w=>w._gal);gw&&gw._gal()}
async function loadInk(b){pushH();const im=await createImageBitmap(b);cx.save();cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cv.width,cv.height);cx.drawImage(im,0,0);cx.restore()}
T('captures',{t:'Captures',i:'<span class=ic-camera></span>',c:'cl',w:1000,h:620,init(b,w){
 const draw=async()=>{let d=await capDir(false),L=null;if(d){try{L=await capSync()}catch(e){d=false}}if(!L)L=(await idb('readonly',s=>s.get(CAPI)))||[];b.innerHTML=`<div class="row"><button class="pri cp"><span class=ic-camera></span> Capturer maintenant</button><span style="font-size:.65em;color:#666">${L.length} capture(s) — ${d?'<span class=ic-cloud></span> enregistrées dans le dossier de données (Captures)':'enregistrées dans ce navigateur seulement'}. <span class=ic-undo-2></span> rouvre la diapo avec ses annotations.</span>${d?'':'<button class="cdrv"><span class=ic-folder-open></span> Enregistrer dans un dossier</button>'}</div><div class="cgal" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:.5em">${L.map((m,i)=>`<div class="card" style="font-size:.7em;cursor:default"><img src="${m.thumb}" style="width:100%;border:1px solid #ccd;border-radius:.3em;cursor:pointer" data-o="${i}"><div><b>${esc(m.name)}</b><br>${esc(m.date)}</div><div class="row"><button data-o="${i}"><span class=ic-undo-2></span> Ouvrir</button><button data-v="${i}"><span class=ic-search></span></button><button data-d="${i}"><span class=ic-download></span></button><button data-x="${i}"><span class=ic-trash-2></span></button></div></div>`).join('')||'<div style="padding:1em;color:#888">Aucune capture : utilise <span class=ic-camera></span> (ici ou dans la barre de dessin).</div>'}</div>`;
  $('.cp',b).onclick=()=>{w.style.visibility='hidden';setTimeout(async()=>{await capture();w.style.visibility=''},60)};
  const cd=$('.cdrv',b);if(cd)cd.onclick=async()=>{try{if(await idb('readonly',q=>q.get('aventDir'))){if(!await capDir(true))toast('Accès au dossier refusé')}
   else{if(!window.showDirectoryPicker)return toast('Ce navigateur ne permet pas de choisir un dossier (Chrome, Edge, ou Brave avec le flag).');toast('Choisis le dossier de données de l\'outil');const h=await showDirectoryPicker({id:'avent',mode:'readwrite'});await idb('readwrite',q=>q.put(h,'aventDir'))}}catch(e){if(e.name!='AbortError')toast('Choix du dossier bloqué ('+e.name+')')}draw()};
  b.querySelector('.cgal').onclick=async e=>{const t=e.target.closest('[data-o],[data-v],[data-d],[data-x]')?.dataset;if(!t)return;const i=t.o??t.v??t.d??t.x;if(i==null)return;const m=L[i];
   if(t.x!=null){askYes(e.target,'Supprimer cette capture ?',async()=>{await capDel(m,d);draw()});return}
   const data=await capData(m,d);
   if(!data)return toast('Capture introuvable');
   if(t.d!=null){const a=document.createElement('a');a.href=URL.createObjectURL(data.full);a.download=`Capture ${m.name} ${m.date.replace(/[/:]/g,'-')}.png`;document.body.appendChild(a);a.click();a.remove();return}
   if(t.v!=null){openTool('web',{t:m.name,u:URL.createObjectURL(data.full),img:1});return}
   if(m.pdf&&!m.pdf.startsWith('fichier:')){if(!files.length)await loadDir(true);const f=files.find(x=>x.path==m.pdf);if(f){if(!document.body.classList.contains('diapo')){document.body.classList.add('diapo');$('#bDiapo').innerHTML='<i><span class=ic-presentation></span></i><span class="lb"> Tableau</span>';$('#bDiapo').dataset.ab='Tableau'}
     $('#sList').value=files.indexOf(f);await openFile(f);pg=m.page;busy=false;await show();await loadInk(data.ink);w.remove();toast('Diapo et annotations restaurées');return}}
   if(m.img){openTool('web',{t:m.name,u:URL.createObjectURL(data.full),img:1});return}
   if(!m.pdf){if(document.body.classList.contains('diapo'))setDiapo(false);await loadInk(data.ink);w.remove();toast('Annotations restaurées');return}
   openTool('web',{t:m.name,u:URL.createObjectURL(data.full),img:1})}};
 w._gal=draw;draw()}});
function izInit(b){const V=$('.izv',b),im=$('img',V),lb=$('.izt b',b),S={z:1,x:0,y:0},P=new Map();let d0=0,c0=null;
 const cl=()=>{const w=V.clientWidth,h=V.clientHeight;S.x=Math.min(0,Math.max(w-w*S.z,S.x));S.y=Math.min(0,Math.max(h-h*S.z,S.y))};
 const ap=()=>{cl();im.style.transform=S.z>1?`translate(${S.x}px,${S.y}px) scale(${S.z})`:'';lb.textContent=Math.round(S.z*100)+' %';V.classList.toggle('zm',S.z>1)};
 const at=(cX,cY,f)=>{const r=V.getBoundingClientRect(),px=cX-r.left,py=cY-r.top,z2=Math.max(1,Math.min(6,S.z*f));S.x=px-(px-S.x)*z2/S.z;S.y=py-(py-S.y)*z2/S.z;S.z=z2<1.02?1:z2;if(S.z==1)S.x=S.y=0;ap()};
 const ctr=f=>{const r=V.getBoundingClientRect();at(r.left+r.width/2,r.top+r.height/2,f)};
 $('.izt',b).onclick=e=>{const t=e.target.closest('[data-iz]');if(!t)return;const v=+t.dataset.iz;if(!v){S.z=1;S.x=S.y=0;ap()}else ctr(v>0?1.25:.8)};
 V.addEventListener('wheel',e=>{e.preventDefault();at(e.clientX,e.clientY,Math.exp(-e.deltaY*.0015))},{passive:false});
 V.ondblclick=e=>{if(S.z>1){S.z=1;S.x=S.y=0;ap()}else at(e.clientX,e.clientY,2.5)};
 const two=()=>{const[a,c]=[...P.values()];return{d:Math.hypot(a.x-c.x,a.y-c.y),c:[(a.x+c.x)/2,(a.y+c.y)/2]}};
 V.addEventListener('pointerdown',e=>{e.stopPropagation();P.set(e.pointerId,{x:e.clientX,y:e.clientY});try{V.setPointerCapture(e.pointerId)}catch(_){}if(P.size==2){const t=two();d0=t.d;c0=t.c}});
 V.addEventListener('pointermove',e=>{const p=P.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
  if(P.size>=2){const t=two();if(d0>0){at(t.c[0],t.c[1],t.d/d0);S.x+=t.c[0]-c0[0];S.y+=t.c[1]-c0[1];ap()}d0=t.d;c0=t.c;return}
  if(S.z>1){S.x+=dx;S.y+=dy;ap();V.classList.add('drag')}});
 const up=e=>{P.delete(e.pointerId);if(P.size<2)d0=0;if(!P.size)V.classList.remove('drag')};V.addEventListener('pointerup',up);V.addEventListener('pointercancel',up);
 new ResizeObserver(ap).observe(V)}
const confirmDel=btn=>{if(btn.dataset.sure)return true;btn.dataset.sure=1;btn.textContent='Sûr ?';setTimeout(()=>{delete btn.dataset.sure;btn.innerHTML='<span class=ic-trash-2></span>'},2500);return false};
/* ---------- diaporama ---------- */
if(!window.pdfjsLib){const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';s.onload=()=>{try{pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'}catch(e){}};document.head.appendChild(s)}
const sc=$('#sc'),sx=sc.getContext('2d'),inkStore={};let slideKey=null,pdf=null,pg=1,cur=null,files=[],dirH=null,busy=false,inkKey='board';
function swapInk(key){if(key==inkKey)return;const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;c.getContext('2d').drawImage(cv,0,0);inkStore[inkKey]={c,ref:curRef,d:cv._d||1};
 cx.save();cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cv.width,cv.height);cx.restore();inkKey=key;const e=inkStore[key];if(e)drawRef(e.c,e.ref,e.d);curRef=anchor()}
const idb=(mode,fn)=>new Promise(res=>{try{const r=indexedDB.open('tbi',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>{try{const tx=r.result.transaction('kv',mode),q=fn(tx.objectStore('kv'));tx.oncomplete=()=>res(q.result);tx.onerror=()=>res(null)}catch(e){res(null)}};r.onerror=()=>res(null)}catch(e){res(null)}});
const MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const todayStr=()=>{const d=new Date();return`${d.getDate()==1?'1er':d.getDate()} ${MOIS[d.getMonth()]} ${d.getFullYear()}`};
const dateKey=n=>{const m=n.toLowerCase().match(/(1er|\d{1,2})\s+(janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)\s+(\d{4})/);return m?+m[3]*1e4+(MOIS.indexOf(m[2])+1)*100+(m[1]=='1er'?1:+m[1]):0};
const smsg=h=>{$('#smsg').innerHTML=h;$('#smsg').style.display=h?'block':'none'};
const warn=h=>{$('#swarn').innerHTML=h;$('#swarn').style.display=h?'block':'none'};
async function scan(dir,path='',depth=0,out=[]){for await(const[n,h]of dir.entries()){if(n.startsWith('~$')||n.startsWith('.')||/^archives?$/i.test(n))continue;
 if(h.kind=='directory'){/* 16-12 : un document TBI (dossier avec document.json) = une entrée ; ses medias/miniatures ne sont pas listés */if(/^(medias|miniatures)$/i.test(n))continue;let dj=null;try{dj=await h.getFileHandle('document.json')}catch(e){}if(dj){let m=0;try{m=(await dj.getFile()).lastModified}catch(e){}out.push({name:n,path:path+n+'/',dir:path,h,mod:m,doc:true});continue}if(depth<3)await scan(h,path+n+'/',depth+1,out)}else if(/\.(pdf|pptx)$/i.test(n)){const f=await h.getFile();out.push({name:n,path:path+n,dir:path,h,mod:f.lastModified})}}return out}
const BTN_DIR=`<button onclick="document.getElementById('sDir').click()"><span class=ic-folder-open></span> Choisir le dossier des diaporamas</button><button onclick="document.getElementById('sFile').click()"><span class=ic-file-text></span> Ouvrir un PDF</button>`;
function buildList(){const pdfs=files.filter(f=>f.doc||/\.pdf$/i.test(f.name)).sort((a,c)=>dateKey(c.name)-dateKey(a.name)||a.name.localeCompare(c.name)),dirs=[...new Set(pdfs.map(f=>f.dir))];
 $('#sList').innerHTML=dirs.map(d=>`<optgroup label="${esc(d.replace(/\/$/,'')||'Diaporamas')}">${pdfs.filter(f=>f.dir==d).map(f=>`<option value="${files.indexOf(f)}">${esc(f.name.replace(/\.pdf$/i,''))}</option>`).join('')}</optgroup>`).join('');return pdfs}
const WARN_PPT='<span class=ic-triangle-alert></span> Le PowerPoint a été modifié après ce PDF. Exporte-le de nouveau en PDF (même nom, même dossier) : le diaporama se mettra à jour tout seul. <button onclick="document.getElementById(\'sRef\').click()"><span class=ic-refresh-cw></span></button>';
let curMod=0;
async function refresh(silent){if(!dirH){if(!silent)toast('Choisis d\'abord le dossier des diaporamas (<span class=ic-folder-open></span>)');return}try{files=await scan(dirH)}catch(e){return}buildList();const f=files.find(x=>x.path==cur);if(f){$('#sList').value=files.indexOf(f);await openFile(f)}if(!silent)toast('<span class=ic-refresh-cw></span> Diaporama actualisé')}
setInterval(async()=>{if(!document.body.classList.contains('diapo')||!dirH||!cur||cur.startsWith('fichier:'))return;try{const f=files.find(x=>x.path==cur);if(!f)return;const fl=await f.h.getFile();if(fl.lastModified!=curMod){await refresh(true);toast('<span class=ic-refresh-cw></span> Nouvelle version du diaporama chargée');return}
 const pp=files.find(x=>x.path.toLowerCase()==cur.toLowerCase().replace(/\.pdf$/,'.pptx'));if(pp){const pf=await pp.h.getFile();if(pf.lastModified>fl.lastModified+60000)warn(WARN_PPT)}}catch(e){}},15000);
/* 13-12 : document du jour (Mes documents) ouvert à la place du PDF du jour, une fois par jour et par session */
let docJourVu='';
async function docJour(){const t=todayStr();if(docJourVu==t)return false;docJourVu=t;try{const D=window._docs,pp=D&&D.duJour&&await D.duJour(t);if(pp&&document.body.classList.contains('diapo')){await D.ouvrir(pp);toast('<span class=ic-calendar-days></span> Document du jour ouvert');return true}}catch(e){}return false}
/* 16-12 : liste des diaporamas remplie sans rien ouvrir (Réglages ouverts en mode Tableau) */
async function listDir(){if(files.length)return;try{if(!dirH&&window.__tbiApp)dirH=await window.__tbiApp.dossier('slides');if(!dirH)dirH=await idb('readonly',s=>s.get('dir'));if(!dirH)return;let p='denied';try{p=await dirH.queryPermission({mode:'read'})}catch(e){}if(p!='granted')return;files=await scan(dirH);buildList()}catch(e){}}
window._listDir=listDir;
async function loadDir(ask){
 if(!dirH&&window.__tbiApp)dirH=await window.__tbiApp.dossier('slides');
 if(!dirH)dirH=await idb('readonly',s=>s.get('dir'));
 if(!dirH){smsg(`Choisis une seule fois le <b>dossier de tes diaporamas</b><br>(fichiers PDF, éventuellement rangés en sous-dossiers).<br>${BTN_DIR}`);docJour();return}
 let p='denied';try{p=await dirH.queryPermission({mode:'read'});if(p!='granted'&&ask)p=await dirH.requestPermission({mode:'read'})}catch(e){}
 if(p!='granted'){smsg(`<button id="sAuth"><span class=ic-lock-open></span> Ouvrir mes diaporamas</button>`);$('#sAuth').onclick=()=>loadDir(true);docJour();return}
 smsg('Recherche des diaporamas…');try{files=await scan(dirH)}catch(e){smsg('Dossier introuvable. '+BTN_DIR);return}
 const pdfs=buildList();
 const t=todayStr(),today=pdfs.filter(f=>f.name.toLowerCase().includes(t)).sort((a,c)=>a.name.length-c.name.length)[0],last=pdfs.find(f=>f.path==store.get('lastPdf','')),f=today||last;
 const ppt=files.find(f=>!/\.pdf$/i.test(f.name)&&f.name.toLowerCase().includes(t));
 if(f){$('#sList').value=files.indexOf(f);await openFile(f);let dj=null;if(!today){try{dj=window._docs&&window._docs.duJour&&await window._docs.duJour(t)}catch(e){}}/* 14-12 : pas d'avertissement si le document du jour existe */if(!today&&!dj)warn(ppt?`<span class=ic-triangle-alert></span> Le diaporama du jour n'existe qu'en PowerPoint (${esc(ppt.name)}) : exporte-le en PDF.`:'Pas de diaporama pour aujourd\'hui : dernier ouvert affiché.')}
 else smsg(ppt?`Le diaporama du jour existe en PowerPoint mais pas en PDF :<br><b>${esc(ppt.name)}</b><br>PowerPoint › Fichier › Exporter › PDF (même nom, même dossier).`:pdfs.length?(['a','h'].includes(store.get('dock','a'))?'Choisis le diaporama dans <span class=ic-settings></span> Réglages.<br><button onclick="document.querySelector(\'#rail .rset\').click()"><span class=ic-settings></span> Choisir un diaporama</button>':'Choisis un diaporama dans la liste des commandes du diaporama.'):'Aucun PDF dans ce dossier. '+BTN_DIR)
 await docJour()}
async function openFile(f){if(!f)return;if(f.doc){try{const D=window._docs,R=D&&await D.racine(true),parts=R&&await R.resolve(f.h);if(parts){store.set('lastPdf',f.path);await D.ouvrir(parts);return}}catch(e){}toast('<span class=ic-triangle-alert></span> Ce document n\'est pas dans « Mes documents »');return}warn('');try{const fl=await f.h.getFile(),pp=files.find(x=>x.path.toLowerCase()==f.path.toLowerCase().replace(/\.pdf$/,'.pptx'));
 curMod=fl.lastModified;if(pp&&pp.mod>fl.lastModified+60000)warn(WARN_PPT);await openData(await fl.arrayBuffer(),f.path)}catch(e){smsg('Impossible de lire ce fichier.')}}
async function openData(buf,key){if(!window.pdfjsLib){smsg('Lecteur PDF indisponible : le dossier « pdfjs » doit rester à côté de ce fichier.');return}
 smsg('Ouverture…');try{pdf=await pdfjsLib.getDocument({data:buf}).promise}catch(e){smsg('Impossible d\'ouvrir ce PDF.');return}
 cur=key;const xf=String(key).startsWith('fichier:');document.body.classList.toggle('xpdf',xf);if(xf)toast('PDF ouvert : <span class=ic-file-x></span> pour revenir au diaporama');else{store.set('lastPdf',key);slideKey=key}pg=Math.min(store.get('pos',{})[key]||1,pdf.numPages);smsg('');show()}
async function show(){if(!pdf)return;window._srcShow&&window._srcShow(pdf,pg,cur);const IK=pdf._ik?pdf._ik(pg):'pdf:'+cur+':'+pg;if(Z.z>1&&IK!=inkKey)zReset();swapInk(IK);$('#spg').textContent=pg+' / '+pdf.numPages;const pos=store.get('pos',{});pos[cur]=pg;store.set('pos',pos);
 if(busy)return;busy=true;const want=pg;
 try{const page=await pdf.getPage(want),box=$('#slides'),v0=page.getViewport({scale:1}),s=Math.min(box.clientWidth/v0.width,box.clientHeight/v0.height),r=devicePixelRatio||1,vp=page.getViewport({scale:s*r}),ops=await page.getOperatorList(),O=pdfjsLib.OPS,hasImg=ops.fnArray.some(f=>f==O.paintImageXObject||f==O.paintInlineImageXObject||f==O.paintImageXObjectRepeat),q=hasImg?Math.max(1,Math.min(2,Math.sqrt(3.2e7/(vp.width*vp.height)))):1,vq=page.getViewport({scale:s*r*q});
  const off=document.createElement('canvas');off.width=vq.width;off.height=vq.height;await page.render({canvasContext:off.getContext('2d'),viewport:vq}).promise;
  sc.width=vp.width;sc.height=vp.height;sc.style.width=vp.width/r+'px';sc.style.height=vp.height/r+'px';sx.imageSmoothingEnabled=true;sx.imageSmoothingQuality='high';sx.drawImage(off,0,0,vp.width,vp.height);sc.style.visibility='visible';if(pendRemap){drawRef(pendRemap.c,pendRemap.ref,pendRemap.d);pendRemap=null}curRef=anchor();
  const L=$('#slinks'),vc=page.getViewport({scale:s});L.style.cssText=`left:0;top:0;width:${vp.width/r}px;height:${vp.height/r}px`;L.innerHTML='';
  (await page.getAnnotations()).filter(a=>a.subtype=='Link'&&a.url).forEach(a=>{const[x1,y1,x2,y2]=vc.convertToViewportRectangle(a.rect),e=document.createElement('a');e.href=a.url;e.target='_blank';e.rel='noopener';e.title=a.url;
   e.style.cssText=`left:${Math.min(x1,x2)}px;top:${Math.min(y1,y2)}px;width:${Math.abs(x2-x1)}px;height:${Math.abs(y2-y1)}px`;e.onclick=ev=>{ev.stopPropagation();ev.preventDefault();if(Z.moved)return;openTool('web',{t:/genially/.test(a.url)?'Genially':/youtu/.test(a.url)?'Vidéo':'Lien de la diapo',u:a.url})};L.appendChild(e)})}catch(e){}
 busy=false;if(want!=pg)show();else if(Z.z>1)hiZ()}
const goS=d=>{if(!pdf)return;const n=Math.max(1,Math.min(pdf.numPages,pg+d));if(n!=pg){pg=n;show()}};
/* ---------- zoom de la diapo ---------- */
const Z={z:1,x:0,y:0,M:null,R0:null,d0:1,dirty:false,moved:false},SL=$('#slides'),ZW=SL.firstElementChild;
function zClamp(){const w=ZW.offsetWidth,h=ZW.offsetHeight;Z.x=Math.min(0,Math.max(w-w*Z.z,Z.x));Z.y=Math.min(0,Math.max(h-h*Z.z,Z.y))}
function zApply(){try{poseF()}catch(e){}
 if(Z.z>1&&!Z.M){const K=Math.max(1,Math.min(4,Math.sqrt(2.4e7/(cv.width*cv.height)))),c=document.createElement('canvas');c.width=Math.round(cv.width*K);c.height=Math.round(cv.height*K);const g0=c.getContext('2d');g0.imageSmoothingQuality='high';g0.drawImage(cv,0,0,c.width,c.height);Z.M=c;Z.K=c.width/cv.width;Z.R0=anchor();Z.d0=(cv._d||1)*Z.K;Z.dirty=false}
 else if(Z.M&&Z.dirty){const A=anchor(),k=Z.R0.w/A.w,d=Z.d0,g=Z.M.getContext('2d');g.imageSmoothingQuality='high';const x=(Z.R0.l-A.l*k)*d,y=(Z.R0.t-A.t*k)*d,w=innerWidth*k*d,h=innerHeight*k*d;g.clearRect(x,y,w,h);g.drawImage(cv,x,y,w,h)}
 Z.dirty=false;zClamp();ZW.style.transform=Z.z>1?`translate(${Z.x}px,${Z.y}px) scale(${Z.z})`:'';
 if(Z.M){cx.save();cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cv.width,cv.height);cx.restore();drawRef(Z.M,Z.R0,Z.d0);curRef=anchor();if(Z.z<=1)Z.M=null}
 SL.classList.toggle('zm',Z.z>1);const b=$('#rnav .zpc');b.textContent=Math.round(Z.z*100)+'%';b.classList.toggle('on',Z.z>1);clearTimeout(Z.t);if(Z.z>1)Z.t=setTimeout(hiZ,300)}
function zSync(){if(!Z.M)return;const A=anchor(),k=Z.R0.w/A.w,d=Z.d0,g=Z.M.getContext('2d');g.imageSmoothingQuality='high';const x=(Z.R0.l-A.l*k)*d,y=(Z.R0.t-A.t*k)*d,w=innerWidth*k*d,h=innerHeight*k*d;g.clearRect(x,y,w,h);g.drawImage(cv,x,y,w,h);Z.dirty=false}
function zShow(){cx.save();cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cv.width,cv.height);cx.restore();drawRef(Z.M,Z.R0,Z.d0);curRef=anchor()}
window._zP=e=>{if(!Z.M)return false;zSync();const R=e.ref||Z.R0,k=Z.R0.w/R.w,d=Z.d0,g=Z.M.getContext('2d'),x=(Z.R0.l-R.l*k)*d,y=(Z.R0.t-R.t*k)*d,w=e.c.width/e.d*k*d,h=e.c.height/e.d*k*d;g.clearRect(x,y,w,h);g.imageSmoothingQuality='high';g.drawImage(e.c,x,y,w,h);zShow();return true};
window._zFull=()=>{if(!Z.M)return false;zSync();const f=Math.min(1,2/Z.K),c=document.createElement('canvas');c.width=Math.round(Z.M.width*f);c.height=Math.round(Z.M.height*f);const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(Z.M,0,0,c.width,c.height);const h=hget();h.u.push({c,ref:Z.R0,d:Z.d0*c.width/Z.M.width});if(h.u.length>15)h.u.shift();h.r=[];Z.M.getContext('2d').clearRect(0,0,Z.M.width,Z.M.height);return true};
function zAt(cX,cY,f){if(!pdf)return;const z2=Math.max(1,Math.min(5,Z.z*f));if(z2==Z.z)return;const r=ZW.getBoundingClientRect(),L0=r.left-Z.x,T0=r.top-Z.y,px=cX-L0,py=cY-T0;
 Z.x=px-(px-Z.x)*z2/Z.z;Z.y=py-(py-Z.y)*z2/Z.z;Z.z=z2;if(z2<1.02){Z.z=1;Z.x=Z.y=0}zApply()}
function zReset(){if(Z.z==1&&!Z.M)return;Z.z=1;Z.x=Z.y=0;zApply()}window._zr=zReset;
async function hiZ(){if(!pdf||busy||Z.z<=1)return;const z=Z.z,want=pg;try{const page=await pdf.getPage(want),v0=page.getViewport({scale:1}),s=Math.min(SL.clientWidth/v0.width,SL.clientHeight/v0.height),r=devicePixelRatio||1,vp=page.getViewport({scale:s*r*Math.min(z,3)});
 const off=document.createElement('canvas');off.width=vp.width;off.height=vp.height;await page.render({canvasContext:off.getContext('2d'),viewport:vp}).promise;if(want!=pg||busy||Z.z<=1)return;sc.width=vp.width;sc.height=vp.height;sx.drawImage(off,0,0)}catch(e){}}
const zCtr=()=>{const r=ZW.getBoundingClientRect(),s=SL.getBoundingClientRect();return[(Math.max(r.left,s.left)+Math.min(r.right,s.right))/2,(Math.max(r.top,s.top)+Math.min(r.bottom,s.bottom))/2]};
$$('#rnav [data-z]').forEach(b=>b.onclick=()=>{const v=+b.dataset.z;if(!v)return zReset();zAt(...zCtr(),v>0?1.25:.8)});
document.addEventListener('pointerup',e=>{if(Z.M&&!SL.contains(e.target)&&!e.target.closest('#rnav'))Z.dirty=true},true);
addEventListener('wheel',e=>{if(!document.body.classList.contains('diapo')||!pdf)return;if(!(e.target==cv||SL.contains(e.target)))return;e.preventDefault();zAt(e.clientX,e.clientY,Math.exp(-e.deltaY*.0015))},{passive:false});
{const P=new Map();let d0=0,c0=null,st=null;
 const two=()=>{const[a,b]=[...P.values()];return{d:Math.hypot(a.x-b.x,a.y-b.y),c:[(a.x+b.x)/2,(a.y+b.y)/2]}};
 SL.addEventListener('pointerdown',e=>{if(!pdf)return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});if(P.size==1){Z.moved=false;st=[e.clientX,e.clientY]}if(P.size==2){const t=two();d0=t.d;c0=t.c;Z.moved=true}});
 SL.addEventListener('pointermove',e=>{const p=P.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
  if(P.size>=2){const t=two();if(d0>0){zAt(t.c[0],t.c[1],t.d/d0);Z.x+=t.c[0]-c0[0];Z.y+=t.c[1]-c0[1];zApply()}d0=t.d;c0=t.c;return}
  if(!Z.moved&&Math.hypot(e.clientX-st[0],e.clientY-st[1])>8&&Z.z>1){Z.moved=true;try{SL.setPointerCapture(e.pointerId)}catch(_){}SL.classList.add('drag')}
  if(Z.moved&&Z.z>1){Z.x+=dx;Z.y+=dy;zApply()}});
 const up=e=>{P.delete(e.pointerId);if(P.size<2)d0=0;if(!P.size)SL.classList.remove('drag')};SL.addEventListener('pointerup',up);SL.addEventListener('pointercancel',up)}
$('#sPrev').onclick=()=>goS(-1);$('#sNext').onclick=()=>goS(1);
sc.onclick=e=>{if(Z.moved||Z.z>1){Z.moved=false;return}const r=sc.getBoundingClientRect();goS(e.clientX-r.left>r.width*.3?1:-1)};
$('#sList').onchange=e=>openFile(files[e.target.value]);
$('#sDir').onclick=async()=>{if(!window.showDirectoryPicker){smsg('Ce navigateur ne permet pas de choisir un dossier : ouvre ce fichier avec Chrome ou Edge, ou utilise <span class=ic-file-text></span>.');return}
 try{dirH=await showDirectoryPicker({id:'slides',mode:'read'});await idb('readwrite',s=>s.put(dirH,'dir'));loadDir(true)}catch(e){if(e.name!='AbortError')smsg(`Le choix d'un dossier est bloqué dans cette fenêtre (${esc(e.name)}).<br>Ouvre l\'outil directement dans Chrome ou Edge (ou dans l\'application),<br>ou ouvre un PDF ici : <button onclick="document.getElementById('sFile').click()"><span class=ic-file-text></span> Ouvrir un PDF</button>`)}};
$('#sBack').onclick=()=>{document.body.classList.remove('xpdf');const k=slideKey||store.get('lastPdf',''),f=files.find(x=>x.path==k);warn('');if(f){$('#sList').value=files.indexOf(f);openFile(f)}else{pdf=null;loadDir(true)}};
$('#sInput').addEventListener('click',()=>{$('#sInput').value=''});
$('#sFile').onclick=()=>$('#sInput').click();
$('#sInput').onchange=async e=>{const f=e.target.files[0];if(f){warn('');openData(await f.arrayBuffer(),'fichier:'+f.name)}};
function setDiapo(on,ask){document.body.classList.toggle('diapo',on);$('#bDiapo').innerHTML=on?'<i><span class=ic-presentation></span></i><span class="lb"> Tableau</span>':'<i><span class=ic-monitor-play></span></i><span class="lb"> Diapo</span>';$('#bDiapo').dataset.ab=on?'Tableau':'Diapo';store.set('mode',on?'d':'b');menu.classList.remove('open');curM=null;
 if(on){if(pdf)show();else(async()=>{/* 14-12 : 1er clic sur Diapo = document du jour s'il existe */if(!await docJour())loadDir(ask)})()}else swapInk('board');/* 14-12 : bouton Fond masqué en Diapo → recaler les barres */setTimeout(()=>{try{window._lay&&window._lay()}catch(e){}},60)}
$('#bDiapo').onclick=()=>setDiapo(!document.body.classList.contains('diapo'),true);
addEventListener('keydown',e=>{const t=e.target;if(t.isContentEditable||/INPUT|TEXTAREA|SELECT/.test(t.tagName))return;
 if(e.key=='d'||e.key=='D'){setDiapo(!document.body.classList.contains('diapo'),true);return}
 if(!document.body.classList.contains('diapo'))return;
 if(['ArrowRight','PageDown',' ','ArrowDown','Enter'].includes(e.key)){e.preventDefault();goS(1)}
 if(['ArrowLeft','PageUp','ArrowUp'].includes(e.key)){e.preventDefault();goS(-1)}
 if(e.key=='Home'&&pdf){pg=1;show()}if(e.key=='End'&&pdf){pg=pdf.numPages;show()}});
addEventListener('resize',()=>{if(document.body.classList.contains('diapo')&&pdf){busy=false;show()}});
/* 14-12 : l'outil s'ouvre toujours en mode Tableau */store.set('mode','b');
const POS=['a','h','b','r','l'];const setPos=k=>{const sb=$('#sbar');if(k=='b'){$('#dock').prepend(sb);sb.classList.remove('col')}else{document.body.appendChild(sb);sb.classList.toggle('col',k!='a'&&!!store.get('col#sbar',false))}
 document.body.classList.remove('dk-r','dk-l','dk-a','dk-h');if(k=='h')document.body.classList.add('dk-a','dk-h');else if(k!='b')document.body.classList.add('dk-'+k);db.classList.remove('fly');db.style.cssText='';if(k=='a'||k=='h'){$('#rail .rdslot').appendChild(db);db.classList.remove('col')}else document.body.appendChild(db);const dp=store.get('dbpos',null);if(dp&&k!='a'&&k!='h'){db.style.left=dp.x+'px';db.style.top=dp.y+'px';db.style.transform='none'}
 store.set('dock',k);menu.classList.remove('open');curM=null;dispatchEvent(new Event('resize'))};
/* 15-12 soir : barres toujours en bas (plus de déplacement) */$('#bPos').onclick=()=>setPos('h');store.set('railv',1);store.set('dock','h');setPos('h');
const ecur=$('#ecur');const curE=e=>{const on=pen.m=='er'&&cv.classList.contains('on');ecur.style.display=on?'block':'none';if(!on)return;const d=pen.w*6;ecur.style.width=ecur.style.height=d+'px';ecur.style.left=e.clientX+'px';ecur.style.top=e.clientY+'px'};
cv.addEventListener('pointermove',curE);cv.addEventListener('pointerdown',curE);cv.addEventListener('pointerleave',()=>ecur.style.display='none');db.addEventListener('click',()=>{if(pen.m!='er'||!cv.classList.contains('on'))ecur.style.display='none'});
$('#bCap').onclick=()=>{const g=$$('.win').find(w=>w._gal);if(g){g._clean&&g._clean();g.remove()}else openTool('captures')};
{const g=$('.grip',db);let o=null;const ap=p=>{if(!p)return;db.style.left=p.x+'px';db.style.top=p.y+'px';db.style.right='auto';db.style.transform='none'};ap(store.get('dbpos',null));
 g.addEventListener('pointerdown',e=>{e.preventDefault();g.setPointerCapture(e.pointerId);o=[e.clientX-db.offsetLeft,e.clientY-db.offsetTop]});
 g.addEventListener('pointermove',e=>{if(!o)return;const p={x:Math.max(0,Math.min(innerWidth-60,e.clientX-o[0])),y:Math.max(0,Math.min(innerHeight-60,e.clientY-o[1]))};ap(p);store.set('dbpos',p)});
 g.addEventListener('pointerup',()=>o=null);g.addEventListener('dblclick',()=>{store.set('dbpos',null);db.style.cssText=''})}
selB();curC();
/* replier chaque bulle */
[['#dock','<span class=ic-menu></span>','barre d\'outils'],['#sbar','<span class=ic-monitor-play></span>','commandes du diaporama'],['#drawbar','<span class=ic-pencil></span>','bulle de dessin']].forEach(([sel,ic,nm])=>{const el=$(sel),bt=document.createElement('button');bt.className='mini';bt.title='Replier / déplier la '+nm;el.prepend(bt);
 const ap=c=>{el.classList.toggle('col',c);bt.innerHTML=c?ic:'<span class=ic-minus></span>';store.set('col'+sel,c);if(c&&sel=='#dock'){menu.classList.remove('open');curM=null}};
 bt.addEventListener('click',e=>{e.stopPropagation();ap(!el.classList.contains('col'))});ap(store.get('col'+sel,false));if(sel=='#sbar'&&el.parentElement.id=='dock')el.classList.remove('col')});
addEventListener('keydown',e=>{if((e.key=='h'||e.key=='H')&&!e.ctrlKey&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)&&!e.target.isContentEditable){const all=['#dock','#drawbar','#sbar'].every(x=>$(x).classList.contains('col'));['#dock','#drawbar','#sbar'].forEach(x=>{const el=$(x);if(el.classList.contains('col')===all)$('.mini',el).click()})}});
$('#sRef').onclick=()=>refresh(false);
/* rail A */
const RICO={slide:'<span class=ic-monitor-play></span>',board:'<span class=ic-presentation></span>'};
{const R=$('#rail'),SP=$('#rsetp'),N=$('#rnav');
 const sync=()=>{$('.rpg',N).textContent=$('#spg').textContent;{const d=document.body.classList.contains('diapo'),B=$('.rdia',R);B.innerHTML=d?RICO.board:RICO.slide;B.dataset.lb=d?'Tableau':'Diapo';B.title=d?'Passer au tableau blanc (D)':'Afficher le diaporama (D)'}};
 new MutationObserver(sync).observe($('#spg'),{childList:true,characterData:true,subtree:true});new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});
 const route=t=>{const d=t.dataset;if(d.p){$('#'+d.p).click();return}if(d.m){showMenu(d.m);return}};
 R.addEventListener('click',e=>{const t=e.target.closest('button');if(!t||t.closest('#drawbar'))return;if(t.classList.contains('mini')){const c=R.classList.toggle('col');t.innerHTML=c?'<span class=ic-plus></span>':'<span class=ic-minus></span>';dispatchEvent(new Event('resize'));return}
  if(t.classList.contains('rflip')){setPos(store.get('dock','a')=='h'?'a':'h');return}if(t.classList.contains('rset')){menu.classList.remove('open');curM=null;const rl=()=>{$('#rList').innerHTML=$('#sList').innerHTML;$('#rList').value=$('#sList').value;SP.classList.toggle('none',!$('#sList').options.length)};rl();if(!$('#sList').options.length&&window._listDir)window._listDir().then(rl);window._opt();SP.classList.toggle('open');return}SP.classList.remove('open');route(t)});
 N.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;if(t.dataset.z!=null)return;if(t.dataset.kb){window._vkb();return}if(t.dataset.cap){capture();return}route(t)});
 SP.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;if(t.dataset.o){window._opt(t.dataset.o);return}if(t.closest('.th-gr,.th-dl,.enf-sg,.lec-sg,#rzon'))return;/* 16-12 : thème, mode daltonien, mode enfant → les Réglages restent ouverts (aperçu immédiat) */SP.classList.remove('open');if(t.classList.contains('xcl'))return;route(t)});
 $('#rList').onchange=async e=>{SP.classList.remove('open');$('#sList').value=e.target.value;await openFile(files[e.target.value]);/* 16-12 : depuis le mode Tableau, choisir une journée passe en Diapo (dernière diapo vue de ce fichier, sinon la 1re) */if(!document.body.classList.contains('diapo'))setDiapo(true)};
 sync()}
/* libellés sous les boutons de la barre */
{const L2={'[data-m=fond]':'Fond'};for(const k in L2){const e=$('#rail '+k);if(e)e.dataset.lb=L2[k]}}
/* 11-12 : raccourci Navigateur dans la barre des outils, après Liens */
{const ln=$('#rail [data-m=ln]');if(ln){const n=document.createElement('button');n.className='rnavw';n.dataset.lb='Web';n.title='Navigateur protégé';n.innerHTML='<span class=ic-compass></span>';ln.after(n);
 n.addEventListener('click',e=>{e.stopPropagation();const m=$('#menu');if(m)m.classList.remove('open');const o=[...$$('#wins .win')].find(w=>w._id=='nav');if(o){const c=o._chip;if(o.classList.contains('mn')&&c&&c.isConnected)$('.mlab',c).click();o.style.zIndex=++zTop}else openTool('nav')})}}
/* options (Réglages) */
{const DEF={rsv:false,rinv:false,rest:true,asav:true};const ap=()=>{['rsv','rinv'].forEach(k=>document.body.classList.remove(k));$$('#rsetp [data-o]').forEach(b=>b.classList.toggle('on',!!store.get('o_'+b.dataset.o,DEF[b.dataset.o])))};
 window._opt=k=>{if(k){store.set('o_'+k,!store.get('o_'+k,DEF[k]));dispatchEvent(new Event('resize'))}ap()};ap();
 const save=()=>{store.set('sess',$$('.win').filter(w=>w._id&&!w._arg&&w._id!='webcam').map(w=>w._id))};addEventListener('pagehide',save);document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='hidden')save()});
 store.get('sess',[]).forEach(id=>{if(TOOLS[id])try{openTool(id)}catch(e){}})}
/* appui long : pas de menu du navigateur */
addEventListener('contextmenu',e=>{if(!e.target.closest('input,textarea,select,[contenteditable="true"]'))e.preventDefault()});
const edEdit=()=>document.body.classList.contains('ed-edit-on');/* 13-12 : dans l'éditeur de documents, le clic droit ouvre son propre menu */
/* 02-12 : clic droit (bouton du stylet) = bascule stylo ↔ gomme (03-12) ; l'appui long au doigt ne bascule pas */
{let rT=0;const sw=()=>{const n=performance.now();if(n-rT<600)return;rT=n;const on=cv.classList.contains('on');if(on&&pen.m=='er'){pen.m=sw.pm&&sw.pm!='er'?sw.pm:'plume';toggleDraw(true);toast('Stylo')}else{sw.pm=on?pen.m:'plume';pen.m='er';toggleDraw(true);toast('Gomme')}};
 const txt=e=>e.target.closest&&e.target.closest('input,textarea,select,[contenteditable="true"]');
 /* 12-12 : clic droit bref = bascule (inchangé) ; clic droit maintenu = roue de raccourcis autour du pointeur */
 let rD=0,rTm=0,rX=0,rY=0;const W={el:null,on:0,hv:null,sub:null,cx:0,cy:0,it:[],btn:0};
 const clk=q=>{const b=typeof q=='string'?$(q,db):q;if(b)b.click()};
 const items=()=>{const L=[
  {k:'click',i:'mouse-pointer-2',t:'Clic',f:()=>clk('[data-mo="click"]')},
  {k:'plume',i:'pen-tool',t:'Stylo',f:()=>clk('[data-mo="plume"]')},
  {k:'hl',i:'highlighter',t:'Surligneur',f:()=>clk('[data-mo="hl"]'),s:HL.map(h=>({c:h.replace(/,\.\d+\)/,',.85)'),t:'Surligneur',f:()=>clk($(`.pal [data-h="${h}"],.pal [data-dc0="${h}"]`,db))}))},/* 15-12 lot C : data-dc0 = couleur d'origine si le mode daltonien a recoloré la pastille */
  {k:'col',i:'palette',t:'Couleur',s:PEN.map(c=>({c,t:'Couleur',f:()=>clk($(`.pal [data-c="${c}"],.pal [data-dc0="${c}"]`,db))}))},
  {k:'line',i:'slash',t:'Trait droit',f:()=>clk('[data-mo="line"]')},
  {k:'shp',i:'shapes',t:'Formes',s:[['circ','circle','Cercle'],['tri','triangle','Triangle'],['rect','rectangle-horizontal','Rectangle']].map(([m,i,t])=>({i,t,f:()=>clk(`.shp [data-mo="${m}"]`)}))},
  {k:'geo',i:'drafting-compass',t:'Géométrie',s:[['r','ruler','Règle'],['e','triangle-right','Équerre'],['c','drafting-compass','Compas'],['k','layers','Calque']].map(([g,i,t])=>({i,t,f:()=>clk(`[data-g="${g}"]`)}))},
  {k:'w',i:'circle-dot',t:'Épaisseur',s:[[3,'fin',8],[6,'moyen',14],[12,'épais',22]].map(([w,t,d])=>({d,t:'Trait '+t,f:()=>clk(`[data-w="${w}"]`)}))},
  {k:'clr',i:'trash-2',t:'Effacer tout',f:()=>{const x=W.cx,y=W.cy;clk('[data-x="clr"]');const d=$('#ask');if(d){d.style.left=Math.max(6,Math.min(innerWidth-d.offsetWidth-6,x-d.offsetWidth/2))+'px';d.style.top=Math.max(6,Math.min(innerHeight-d.offsetHeight-6,y-d.offsetHeight/2))+'px'}}},
  {k:'undo',i:'undo-2',t:'Annuler',f:()=>clk('[data-x="undo"]')}];
  return L};
 const R1=120,R2=200,A=k=>-Math.PI/2+k;
 const close=()=>{if(W.el)W.el.remove();W.el=null;W.on=0;W.hv=null;W.sub=null};
 const cur=()=>{const on=cv.classList.contains('on');return on?(SHI[pen.m]?'shp':pen.m):'click'};
 function open(x,y){close();const L=W.it=items(),n=L.length,m=Math.max(R2+40,0);
  W.cx=Math.min(innerWidth-m,Math.max(m,x));W.cy=Math.min(innerHeight-m,Math.max(m,y));
  const el=W.el=document.createElement('div');el.id='rwhl';el.style.left=W.cx+'px';el.style.top=W.cy+'px';
  const c=cur();el.innerHTML='<div class=rwd></div><div class=rwc></div>'+L.map((o,j)=>{const a=A(j*2*Math.PI/n);o.a=a;return`<div class="rwi${o.k==c?' rwcur':''}${o.s?' rwsb':''}" data-j=${j} style="left:${Math.cos(a)*R1}px;top:${Math.sin(a)*R1}px"><span class=ic-${o.i}></span></div>`}).join('')+'<div class=rws></div>';
  if(cv.classList.contains('on'))$('.rwi[data-j="'+L.findIndex(o=>o.k=='col')+'"] span',el).style.cssText+=';background:'+(pen.m=='hl'?(pen.h||HL[0]).replace(/,\.\d+\)/,',.9)'):pen.c);
  document.body.appendChild(el);W.on=1;hov(null);requestAnimationFrame(()=>el.classList.add('vis'))}
 function showSub(j){if(W.sub===j)return;W.sub=j;const o=W.it[j],S=$('.rws',W.el);if(!o||!o.s){S.innerHTML='';return}
  const m=o.s.length,da=.28;o.s.forEach((q,i)=>q.a=o.a+(i-(m-1)/2)*da);o.da=da;
  S.innerHTML=o.s.map((q,i)=>`<div class=rwo data-i=${i} style="left:${Math.cos(q.a)*R2}px;top:${Math.sin(q.a)*R2}px">${q.i?`<span class=ic-${q.i}></span>`:q.c?((d=window._dalto&&window._dalto.vue(q.c))=>d?`<b style="background:${d.c};display:grid;place-items:center;font:800 13px/1 sans-serif;color:${d.t}" title="${d.n}">${d.s}</b>`:`<b style="background:${q.c}"></b>`)():`<b style="width:${q.d}px;height:${q.d}px;background:currentColor"></b>`}</div>`).join('')}
 const dA=(a,b)=>{let d=a-b;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;return Math.abs(d)};
 function pick(x,y){const dx=x-W.cx,dy=y-W.cy,r=Math.hypot(dx,dy),a=Math.atan2(dy,dx);if(r<42)return null;
  if(W.sub!=null&&r>R1-6){const o=W.it[W.sub];if(o&&o.s){let b=-1,bd=9;o.s.forEach((q,i)=>{const d=dA(a,q.a);if(d<bd){bd=d;b=i}});if(bd<=o.da/2+.12&&r<R2+60)return r>R1+34?{j:W.sub,i:b}:{j:W.sub}}}
  if(r>R1+60&&W.sub==null)return null;let b=0,bd=9;W.it.forEach((o,j)=>{const d=dA(a,o.a);if(d<bd){bd=d;b=j}});return r>R2+70?null:{j:b}}
 function hov(p){if(!W.el)return;W.hv=p;$$('.rwi',W.el).forEach(e=>e.classList.toggle('hv',!!p&&+e.dataset.j==p.j&&p.i==null));
  if(p&&W.it[p.j].s)showSub(p.j);else if(!p||!W.it[p.j].s)showSub(null);
  $$('.rwo',W.el).forEach(e=>e.classList.toggle('hv',!!p&&p.i!=null&&+e.dataset.i==p.i));
  const o=p&&W.it[p.j],q=p&&p.i!=null&&o.s?o.s[p.i]:null;$('.rwc',W.el).textContent=q?q.t:o?o.t:''}
 function go(p){if(!p)return false;const o=W.it[p.j];if(p.i!=null&&o.s){close();o.s[p.i].f();return true}if(o.f){close();o.f();return true}return false}

 addEventListener('pointerdown',e=>{if(edEdit()&&!W.on)return;if(W.on&&e.button!==2){if(txt(e))return;e.preventDefault();e.stopPropagation();const p=pick(e.clientX,e.clientY);hov(p);if(!go(p)&&(!p))close();return}
  if(e.button!==2||e.pointerType==='touch'||txt(e))return;e.preventDefault();e.stopPropagation();rD=performance.now();rX=e.clientX;rY=e.clientY;W.btn=1;clearTimeout(rTm);
  if(W.on){close();W.btn=0;return}
  rTm=setTimeout(()=>{if(W.btn){open(rX,rY);rT=performance.now()}},300)},true);
 addEventListener('pointermove',e=>{if(!W.on)return;hov(pick(e.clientX,e.clientY));if(e.buttons)e.stopPropagation()},true);
 addEventListener('pointerup',e=>{if(edEdit()&&!W.on&&!W.btn)return;if(e.button===2&&W.btn){W.btn=0;clearTimeout(rTm);e.preventDefault();e.stopPropagation();if(W.on){const p=pick(e.clientX,e.clientY);go(p)}else if(!txt(e))sw();return}
  if(W.on&&e.button!==2){e.preventDefault();e.stopPropagation()}},true);
 addEventListener('click',e=>{if(W.on||e.target.closest&&e.target.closest('#rwhl')){e.stopPropagation()}},true);
 addEventListener('keydown',e=>{if(W.on&&e.key=='Escape'){close();e.stopImmediatePropagation()}},true);
 addEventListener('blur',()=>{W.btn=0;clearTimeout(rTm)});
 addEventListener('contextmenu',e=>{if(txt(e)||edEdit())return;e.preventDefault();if(performance.now()-rD<4000)return;const t=e.pointerType==='touch'||(e.sourceCapabilities&&e.sourceCapabilities.firesTouchEvents);if(!t)sw()},true)}
/* écran toujours allumé */
{let wl=null;const req=async()=>{try{if(document.visibilityState=='visible'&&navigator.wakeLock&&!wl){wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>wl=null)}}catch(e){}};req();document.addEventListener('visibilitychange',req);addEventListener('pointerdown',req,{passive:true})}
{const nv=$('#rnav'),rl=$('#rail'),B=document.body;B.style.setProperty('--nw','0px');
 const gs=rl.querySelectorAll(':scope>.grp'),g1=gs[0],g2=gs[1];g2.classList.add('rb2');
 const mkG=(cl,t)=>{const d=document.createElement('div');d.className=cl;d.title=t;d.textContent='⋮⋮';return d};
 const g=mkG('rgrip','Maintenir pour déplacer la barre');rl.prepend(g);const g3=mkG('rgrip','Maintenir pour déplacer la barre');g2.prepend(g3);const ng=mkG('ngrip','Maintenir pour déplacer la navigation');nv.prepend(ng);
 /* Outils/Français/Maths/Liens intégrés à la 2e barre (plus de flèche) */
 [...g1.children].reverse().forEach(c=>g3.after(c));g1.remove();
 const dz=document.createElement('div');dz.id='rdz';B.appendChild(dz);
 const sp=(el,k,v)=>el.style.setProperty(k,v,'important');
 const rS=()=>B.classList.contains('dk-h')?'b':store.get('rside','r');
 const BARS=[{k:'r',el:rl,ok:'br'},{k:'b2',el:g2,ok:'br'},{k:'n',el:nv,ok:'br'}];/* 13-12 : plus de bord gauche ni haut (la flèche du volet des diapos restait inaccessible) */
 const side=b=>b.k=='r'?rS():b.k=='b2'?store.get('b2s',rS()):store.get('nside','b');
 const RAD={l:'0 14px 14px 0',r:'14px 0 0 14px',b:'14px 14px 0 0',t:'0 0 14px 14px'},GAP=8;
 let lastSig='';
 const U1=document.createElement('div');U1.id='ios-one';B.appendChild(U1);
 /* 08-12 : barre qui ne tient pas en largeur sur un bord haut/bas → rangée à droite (sans changer le choix mémorisé) */
 let OV={};
 const lay=()=>{
  if(!lay._r)OV={};
  const S={};BARS.forEach(b=>{b.s=OV[b.k]||side(b);b.p=store.get('pos_'+b.k,null);b.q=store.get('ps_'+b.k,null);(S[b.s]=S[b.s]||[]).push(b)});
  B.classList.toggle('rlft',rS()=='l');rl.classList.toggle('vv',rS()=='l'||rS()=='r');
  g2.classList.toggle('vv','lr'.includes(BARS[1].s));nv.classList.toggle('vv','lr'.includes(BARS[2].s));
  ['l','r','b'].forEach(x=>B.classList.toggle('b2'+x,BARS[1].s==x));
  const vis=b=>b.el.offsetParent!==null||getComputedStyle(b.el).position=='fixed'&&getComputedStyle(b.el).display!='none';
  /* 09-12 : barres du bas trop larges → boutons resserrés par paliers ; en dernier recours la barre de droite passe à droite */
  /* 12-12 : hauteur effective --bh = réglage × échelle de l'écran (réf. 1920×1080), puis réduite par paliers si les barres débordent */
  const one=!lay._r&&BARS.every(b=>side(b)=='b')&&BARS.every(vis);if(!lay._r){B.classList.toggle('ios-one',one);U1.style.display=one?'block':'none';if(one&&window._unmin&&window._unmin())return}
  if(one){B.classList.remove('hcmp','hsm');const R=document.documentElement.style;for(let h=window._bhU||52;h>=28;h--){R.setProperty('--bh',h+'px');if(BARS.reduce((t,b)=>t+b.el.offsetWidth,0)<=innerWidth-16)break}}
  if(!lay._r&&!one){const ov=()=>{for(const x of ['b','t']){const a=(S[x]||[]).filter(vis);if(a.length<2)continue;const tot=a.reduce((t,b)=>t+b.el.offsetWidth,0)+GAP*(a.length-1);if(tot>innerWidth-8)return a}return null};
   B.classList.remove('hcmp','hsm');const U=window._bhU||52,E=Math.min(1,Math.max(.7,Math.min(innerWidth/1920,innerHeight/1080))),R=document.documentElement.style;
   let a=null;for(const f of [1,.93,.86,.8,.74,.68]){R.setProperty('--bh',Math.max(28,Math.round(U*E*f))+'px');a=ov();if(!a)break}
   if(a){R.setProperty('--bh',Math.round(U*E)+'px');const m=a.find(b=>b.k=='b2')||a.find(b=>b.k=='n');if(m){OV[m.k]='r';lay._r=1;try{lay()}finally{lay._r=0}return}}}
  const HB=(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bh'))||38)+12,top0=S.t?HB:0,bot0=innerHeight-(S.b?HB:0);
  /* compaction des barres verticales si elles ne tiennent pas sur un côté */
  const HS=[0,36,32,29,26];let L=0;
  for(;L<HS.length;L++){B.classList.toggle('vcmp',L>0);B.classList.toggle('vtiny',L>=3);if(L)B.style.setProperty('--vbh',HS[L]+'px');let fit=true;
   for(const x of ['l','r']){const a=(S[x]||[]).filter(vis);if(!a.length)continue;const tot=a.reduce((t,b)=>t+b.el.offsetHeight,0)+GAP*(a.length-1);if(tot>bot0-top0)fit=false}
   if(fit)break}
  if(L==HS.length)L--;
  for(const x in S){const a=S[x].filter(vis),v='lr'.includes(x);
   if(x=='b'&&B.classList.contains('ios-one')){const L1=[BARS[2],BARS[0],BARS[1]],W1=L1.reduce((t,b)=>t+b.el.offsetWidth,0);let X=Math.max(0,Math.round((innerWidth-W1)/2));
    U1.style.left=(X-4)+'px';U1.style.width=(W1+8)+'px';let H=0;L1.forEach(b=>{const el=b.el;['left','right','top','bottom'].forEach(k=>sp(el,k,'auto'));sp(el,'margin','0');sp(el,'transform','none');sp(el,'bottom','0px');sp(el,'left',X+'px');X+=el.offsetWidth;H=Math.max(H,el.offsetHeight)});U1.style.height=(H+2)+'px';continue}
   const sz=b=>v?b.el.offsetHeight:b.el.offsetWidth;
   const lo=v?top0:0,hi=v?bot0:innerWidth;
   const def=b=>{const z=sz(b);if(v)return b.k=='b2'?hi:b.k=='n'?(innerHeight-z)/2:(lo+hi-z)/2;if(b.k=='n')return S.b&&x=='b'&&S.b.some(c=>c.k=='r')?0:(innerWidth-z)/2;if(b.k=='b2')return hi;return (innerWidth-z)/2};
   a.forEach((b,i)=>{b.d=b.q!=null?b.q:b.p==null?def(b):b.p-sz(b)/2;b.i=i});
   a.sort((p,q)=>p.d-q.d||p.i-q.i);
   let c=lo;a.forEach(b=>{b.y=Math.max(b.d,c);c=b.y+sz(b)+GAP});
   let e=hi;for(let i=a.length-1;i>=0;i--){const b=a[i];b.y=Math.min(b.y,e-sz(b));e=b.y-GAP}
   c=lo;a.forEach(b=>{b.y=Math.max(b.y,c);c=b.y+sz(b)+GAP});
   a.forEach(b=>{const el=b.el;['left','right','top','bottom'].forEach(k=>sp(el,k,'auto'));sp(el,'margin','0');sp(el,'transform','none');sp(el,'border-radius',RAD[x]);
    if(v){sp(el,x=='l'?'left':'right','0px');sp(el,'top',b.y+'px')}else{sp(el,x=='t'?'top':'bottom','0px');sp(el,'left',b.y+'px')}})}};
 let qd=0;const LQ=()=>{if(qd)return;qd=1;requestAnimationFrame(()=>{qd=0;lay()})};window._lay=lay;
 const sig=()=>['dk-h','dk-a','diapo','rlft'].map(c=>B.classList.contains(c)?1:0).join('');
 new MutationObserver(()=>{const s2=sig();if(s2!=lastSig){lastSig=s2;LQ()}}).observe(B,{attributes:true,attributeFilter:['class']});
 new MutationObserver(LQ).observe(rl,{attributes:true,attributeFilter:['class']});
 [rl,g2,nv].forEach(el=>new ResizeObserver(LQ).observe(el));addEventListener('resize',LQ);
 /* glisser une poignée : la barre suit le doigt puis se colle au bord le plus proche */
 const near=(e,ok,cu)=>{const c={l:e.clientX,r:innerWidth-e.clientX,t:e.clientY,b:innerHeight-e.clientY};if(cu&&c[cu]!=null)c[cu]-=90;let best='b',m=1e9;for(const k of ok)if(c[k]<m){m=c[k];best=k}return best};
 const mkDrag=(grip,b)=>{let o=null;
  grip.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();grip.setPointerCapture(e.pointerId);const r=b.el.getBoundingClientRect();o={dx:e.clientX-r.left,dy:e.clientY-r.top,x:e.clientX,y:e.clientY};b.el.classList.add('bdrag')});
  grip.addEventListener('pointermove',e=>{if(!o)return;const el=b.el;sp(el,'right','auto');sp(el,'bottom','auto');sp(el,'left',(e.clientX-o.dx)+'px');sp(el,'top',(e.clientY-o.dy)+'px');dz.className=Math.hypot(e.clientX-o.x,e.clientY-o.y)>20?near(e,b.ok,side(b)):''});
  const end=e=>{if(!o)return;const mv=Math.hypot(e.clientX-o.x,e.clientY-o.y)>20;const rr=b.el.getBoundingClientRect(),wv=b.el.classList.contains('vv');o=null;b.el.classList.remove('bdrag');dz.className='';
   if(mv&&e.type=='pointerup'){window._unmin&&window._unmin();const s=near(e,b.ok,side(b)),v='lr'.includes(s);store.set('pos_'+b.k,v?e.clientY:e.clientX);store.set('ps_'+b.k,v==wv?(v?rr.top:rr.left):(v?e.clientY:e.clientX)-14);
    if(b.k=='r'){if(s=='b'){if(!B.classList.contains('dk-h'))setPos('h')}else{store.set('rside',s);if(B.classList.contains('dk-h'))setPos('a')}}
    else store.set(b.k=='b2'?'b2s':'nside',s)}
   lay();setTimeout(lay,60);if(mv&&e.type=='pointerup'){const pb=b;setTimeout(()=>{if(fitBars(pb))toast('Pas assez de place sur le côté : barre remise en bas')},300)}};
  grip.addEventListener('pointerup',end);grip.addEventListener('pointercancel',end);grip.addEventListener('dblclick',()=>{store.set('pos_'+b.k,null);store.set('ps_'+b.k,null);lay()})};
 /* 14-12 : barre sur le côté qui ne tient pas (déborde de l'écran ou de son cadre) → remise en bas */
 const over=b=>{const el=b.el;if(getComputedStyle(el).display=='none')return false;const r=el.getBoundingClientRect();if(!r.height)return false;if(r.top<-1||r.bottom>innerHeight+1||r.right>innerWidth+1)return true;for(const c of el.querySelectorAll('button,.ios-cap,.ios-pair,.ios-seg,.ios-ur')){if(!c.offsetParent||(b.k=='r'&&c.closest('.rb2')))continue;const q=c.getBoundingClientRect();if(q.width&&(q.right>r.right+8||q.left<r.left-8||q.bottom>r.bottom+4||q.top<r.top-4||q.bottom>innerHeight+1))return true}return false};
 function fitBars(pref){let n=0;for(let k=0;k<3;k++){const L=BARS.filter(b=>side(b)!='b'&&over(b));if(!L.length)break;const b=L.find(x=>x==pref)||L.find(x=>x.k=='n')||L.find(x=>x.k=='b2')||L[0];n++;
  window._unmin&&window._unmin();if(b.k=='r'){if(!B.classList.contains('dk-h'))setPos('h')}else store.set(b.k=='b2'?'b2s':'nside','b');store.set('pos_'+b.k,null);store.set('ps_'+b.k,null);lay()}if(n)setTimeout(lay,60);return n}
 setTimeout(fitBars,1500);
 {let dI=B.classList.contains('diapo');new MutationObserver(()=>{const d=B.classList.contains('diapo');if(d!=dI){dI=d;setTimeout(()=>{if(fitBars())toast('Pas assez de place sur le côté : barre remise en bas')},500)}}).observe(B,{attributes:true,attributeFilter:['class']})}
 /* 13-12 : une fois, toutes les barres en bas (nouvelle position par défaut) ; ensuite seulement bas ou droite */
 /* 15-12 soir : barres forcées en bas à chaque démarrage, poignées retirées */{store.set('bas1',1);store.set('rside','r');['r','b2','n'].forEach(k=>{store.set('pos_'+k,null);store.set('ps_'+k,null)});store.set('b2s','b');store.set('nside','b');if(!B.classList.contains('dk-h'))setPos('h')}
 if(store.get('rside','r')=='l')store.set('rside','r');if(!'br'.includes(store.get('b2s','b')))store.set('b2s','b');if(!'br'.includes(store.get('nside','b')))store.set('nside','b');
if(store.get('b2s',null)==null)store.set('b2s',rS());[g,g3,ng].forEach(x=>x.remove());
 lastSig=sig();lay()}
/* opacité commune des barres (Réglages) */
{const r=$('#rbop'),v=$('#rbopv'),ap=x=>{x=Math.min(100,Math.max(20,+x||100));document.documentElement.style.setProperty('--bop',x/100);r.value=x;v.textContent=x+' %'};
 ap(store.get('bop',100));r.addEventListener('input',()=>{ap(r.value);store.set('bop',+r.value)})}

/* 07-12 : hauteur des boutons (Réglages) */
{const r=$('#rbh'),v=$('#rbhv'),ap=x=>{x=Math.min(70,Math.max(38,+x||52));window._bhU=x;document.documentElement.style.setProperty('--bh',x+'px');r.value=x;v.textContent=x+' px';window._lay&&window._lay()};
 ap(store.get('bh',52));let tm;r.addEventListener('input',()=>{ap(r.value);clearTimeout(tm);tm=setTimeout(()=>store.set('bh',+r.value),300)})}
/* contraste automatique des barres selon ce qui est derrière */
{const c=document.createElement('canvas');c.width=48;c.height=12;const g=c.getContext('2d',{willReadFrequently:true}),IM={};
 const lum=(r)=>{const dia=document.body.classList.contains('diapo'),bd=$('#board'),cs=getComputedStyle(bd),col=cs.backgroundColor;
  g.setTransform(1,0,0,1,0,0);g.fillStyle='#fff';g.fillRect(0,0,48,12);g.fillStyle=dia?'#111':(/, 0\)$|transparent/.test(col)?'#fff':col);g.fillRect(0,0,48,12);
  g.setTransform(48/r.width,0,0,12/r.height,-r.left*48/r.width,-r.top*12/r.height);
  const put=(el,b)=>{try{g.drawImage(el,b.left,b.top,b.width,b.height)}catch(e){}};
  if(dia){const sc=$('#sc'),b=sc.getBoundingClientRect();if(b.width&&sc.width)put(sc,b)}
  else{const u=(cs.backgroundImage.match(/^url\("(.*)"\)$/)||[])[1];if(u){let im=IM[u];if(!im){im=IM[u]=new Image();im.src=u.replace(/\\"/g,'"')}
    if(im.complete&&im.naturalWidth){const z=cs.backgroundSize.match(/^([\d.]+)px(?: ([\d.]+)px)?/);
     if(z){const w=+z[1],h=+(z[2]||w*im.naturalHeight/im.naturalWidth);for(let x=Math.floor(r.left/w)*w;x<r.right;x+=w)for(let y=Math.floor(r.top/h)*h;y<r.bottom;y+=h)put(im,{left:x,top:y,width:w,height:h})}
     else put(im,bd.getBoundingClientRect())}}}
  try{const d=g.getImageData(0,0,48,12).data;let t=0;for(let i=0;i<d.length;i+=4)t+=.2126*d[i]+.7152*d[i+1]+.0722*d[i+2];return t/(48*12*255)}catch(e){return dia?0:1}};
 const set=(el,dark)=>{el.classList.toggle('ctD',dark);el.classList.toggle('ctL',!dark)};
 const one=el=>{const r=el.getBoundingClientRect();if(!r.width||!r.height)return;const l=lum(r),was=el.classList.contains('ctD');set(el,el.classList.contains('ctL')||was?(was?l>.43:l>.57):l>.5)};
 const run=()=>{const ra=$('#rail'),nv=$('#rnav');if(ra)one(ra);if(nv)one(nv);$$('#wins .win.wnav').forEach(one);$$('.ep').forEach(k=>{if(!k.hidden)one(k)});const b=$('#rail .rb2');if(b){getComputedStyle(b).position=='fixed'?one(b):set(b,ra.classList.contains('ctD'))}};
 const uni=()=>{if(!document.body.classList.contains('ios-one'))return;const d=$('#rail').classList.contains('ctD');[$('#rnav'),$('#rail .rb2'),$('#ios-one')].forEach(e=>e&&set(e,d))};
 setInterval(()=>{run();uni()},350);run();uni()}


/* 02-12 (nuit 6) : réduire les barres navigation et droite */
{const UM=[];window._unmin=()=>{let n=0;UM.forEach(([k,ap])=>{if(store.get(k,0)){store.set(k,0);ap();n++}});return n};/* 15-12 lot B : changement de position → barres dépliées */
 const mk=(el,k,after)=>{if(!el)return;const b=document.createElement('button');b.className='bmin';b.title='Réduire / déplier la barre';
  const ap=()=>{const on=!!store.get(k,0);el.classList.toggle('xmin',on);b.innerHTML=on?'<span class=ic-plus></span>':'<span class=ic-minus></span>';dispatchEvent(new Event('resize'))};
  b.addEventListener('click',e=>{e.stopPropagation();store.set(k,store.get(k,0)?0:1);ap()});
  const g=el.querySelector(after);g?g.after(b):el.prepend(b);UM.push([k,ap]);ap()};
 mk($('#rnav'),'rnmin','.ngrip');mk($('#rail .rb2'),'rb2min','.rgrip')}
/* 15-12 lot B : petite flèche au-dessus de Réglages (barre complète en bas) = masquer / réafficher la barre */
{const B=document.body,f=document.createElement('button');f.id='bhid';f.type='button';B.appendChild(f);let lh=null;
 const up=()=>{const one=B.classList.contains('ios-one');if(!one&&B.classList.contains('bhide'))B.classList.remove('bhide');const h=B.classList.contains('bhide');
  f.style.display=one?'grid':'none';if(lh!==h){lh=h;f.innerHTML=h?'<span class=ic-chevron-up></span>':'<span class=ic-chevron-down></span>';f.title=h?"Afficher la barre d'outils":"Masquer la barre d'outils"}
  if(!one)return;const rs=$('#rail .rb2 .rset'),u=$('#ios-one');if(!rs||!u)return;const r=rs.getBoundingClientRect(),q=u.getBoundingClientRect();if(!r.width||!q.height)return;
  f.style.left=Math.round(Math.max(2,Math.min(innerWidth-f.offsetWidth-2,r.left+r.width/2-f.offsetWidth/2)))+'px';f.style.bottom=(h?0:Math.round(innerHeight-q.top))+'px'};
 f.addEventListener('pointerdown',e=>e.stopPropagation());f.addEventListener('click',e=>{e.stopPropagation();B.classList.toggle('bhide');up()});
 new MutationObserver(up).observe(B,{attributes:true,attributeFilter:['class']});addEventListener('resize',()=>setTimeout(up,80));setInterval(up,600);up()}
/* 05-12 : toucher une poignée (sans glisser) = réduire / déplier la barre */
{const tap=(gs,bs)=>{const g=$(gs);if(!g)return;let o=null,tm=null;g.title='Glisser : déplacer · Toucher : réduire / déplier';
  g.addEventListener('pointerdown',e=>{o={x:e.clientX,y:e.clientY,t:Date.now()}});
  g.addEventListener('pointerup',e=>{if(!o)return;const ok=Math.hypot(e.clientX-o.x,e.clientY-o.y)<8&&Date.now()-o.t<600;o=null;if(!ok)return;clearTimeout(tm);tm=setTimeout(()=>{const b=$(bs);if(b)b.click()},280)});
  g.addEventListener('dblclick',()=>clearTimeout(tm))};
 tap('#rail>.rgrip','#rail>button.mini');tap('#rail .rb2>.rgrip','#rail .rb2>button.bmin');tap('#rnav>.ngrip','#rnav>button.bmin')}
/* 09-12 : dans la barre stylet, la bulle de dessin ne reste jamais repliée (sinon seuls Annuler / Rétablir restent visibles) */
{const fx=()=>{if(db.classList.contains('col')&&db.closest('#rail')){db.classList.remove('col');store.set('col#drawbar',false);window._lay&&window._lay()}};new MutationObserver(fx).observe(db,{attributes:true,attributeFilter:['class']});new MutationObserver(fx).observe(document.body,{attributes:true,attributeFilter:['class']});fx()}
/* 07-12 : quiz par équipes (Jeopardy, Trivial Pursuit simplifié, Qui veut gagner des points) — banque : #quiz-data ou Outils TBI\Banque quiz.json */
{
const QD=[['Nombres et calcul','Nombres et calcul','#1e88e5'],['Grandeurs, mesures et géométrie','Grandeurs et géométrie','#8e24aa'],['Conjugaison et grammaire','Conjugaison et grammaire','#d81b60'],['Orthographe et vocabulaire','Orthographe et vocabulaire','#f9a825'],['Histoire et géographie','Histoire et géographie','#43a047'],['Sciences et EMC','Sciences et EMC','#ef6c00']].map(d=>d.concat('sco')).concat([['Anglais','Anglais','#00897b','all'],['Arts plastiques','Arts plastiques','#6d4c41','all'],['Éducation musicale','Musique (instruments, styles)','#5e35b1','all']]).concat([['Animaux et nature','#43a047'],['Sport','#e53935'],['Films et dessins animés','#8e24aa'],['Jeux vidéo et loisirs','#1e88e5'],['Musique et célébrités','#d81b60'],['Monde et records','#f9a825'],['Drapeaux et pays','#c62828'],['Monuments du monde','#795548'],['Cuisine du monde','#fb8c00'],['Espace et sciences','#283593'],['Corps humain','#ad1457'],['Inventions et découvertes','#00838f'],['Expressions et mots','#6a1b9a'],['Énigmes et logique','#2e7d32'],['Contes et mythologie','#4e342e'],['Personnages à deviner','#5c6bc0'],['Blind test','#455a64']].map(([k,c])=>[k,k,c,'cg']));
window._QD=QD;const QDm=m=>QD.filter(d=>(d[3]==m||d[3]=='all')&&!(window._masq&&window._masq.q(d[0])));/* 15-12 lot A : thèmes masqués */
/* 08-12 : formats du Trivial : les thèmes cochés sont regroupés en 3, 5 ou 7 camemberts */ const QTFL={r:['Rapide',3],m:['Moyen',5],c:['Complet',7]}; const QORD={cg:['Animaux et nature','Monde et records','Drapeaux et pays','Monuments du monde','Cuisine du monde','Anglais','Espace et sciences','Corps humain','Inventions et découvertes','Sport','Films et dessins animés','Jeux vidéo et loisirs','Personnages à deviner','Arts plastiques','Musique et célébrités','Éducation musicale','Blind test','Expressions et mots','Énigmes et logique','Contes et mythologie']}; const QFAM={'Nombres et calcul':'m.M','Grandeurs, mesures et géométrie':'m.M','Conjugaison et grammaire':'f.F','Orthographe et vocabulaire':'f.F','Histoire et géographie':'w.D','Sciences et EMC':'w.D','Anglais':'a.D','Arts plastiques':'a.D','Éducation musicale':'a.D'}, QFAMcg={'Animaux et nature':'n.N','Monde et records':'n.N','Drapeaux et pays':'n.N','Monuments du monde':'n.N','Cuisine du monde':'n.N','Espace et sciences':'d.N','Corps humain':'d.N','Inventions et découvertes':'d.N','Expressions et mots':'l.C','Énigmes et logique':'l.C','Contes et mythologie':'l.C','Personnages à deviner':'e.L','Anglais':'n.N','Sport':'s.L','Films et dessins animés':'e.L','Jeux vidéo et loisirs':'e.L','Arts plastiques':'a.C','Musique et célébrités':'u.C','Éducation musicale':'u.C','Blind test':'u.C'}; const qGroup=(D,n,md)=>{const o=QORD[md],F=md=='cg'?QFAMcg:QFAM;if(o)D=D.slice().sort((a,b)=>(o.indexOf(a)+99)%99-(o.indexOf(b)+99)%99);let G=D.map(d=>[d]);const f=d=>(F[d]||'?.?').split('.'),sc=(A,B)=>{const a=A.map(f),b=B.map(f);const same=i=>a.every(x=>x[i]==a[0][i])&&b.every(x=>x[i]==a[0][i]);return(same(0)?0:same(1)?10:20)+({a:0,u:0,w:.1,e:.1,n:.1}[a[0][0]]??.2)+(A.length+B.length)/100};while(G.length>n){let bi=0,bs=1e9;for(let i=0;i<G.length-1;i++){const v=sc(G[i],G[i+1]);if(v<bs){bs=v;bi=i}}G.splice(bi,2,G[bi].concat(G[bi+1]))}return G.map(L=>L.length>1?'cat:'+md+':'+L.join('|'):L[0])}; const QFN={sco:{m:'Maths',f:'Français',w:'Histoire-géo et sciences',a:'Anglais et arts'},cg:{n:'Nature et monde',s:'Sport',e:'Films et jeux vidéo',a:'Arts',u:'Musique',d:'Sciences',l:'Mots et énigmes'}}; const qCatD=d=>/^cat:/.test(d)?d.replace(/^cat:\w+:/,'').split('|'):[d]; const qCatL=d=>{const md=d.split(':')[1],F=md=='cg'?QFAMcg:QFAM;return[...new Set(qCatD(d).map(x=>QFN[md][(F[x]||'?').split('.')[0]]||QDc(x)[1]))].join(' + ')}; const QDc=d=>QD.find(x=>x[0]==d)||(/^cat:/.test(d)?(L=>[d,qCatL(d),QDc(L[0])[2]])(qCatD(d)):[d,d,'#607d8b']);
const QCOL=['#e53935','#1e88e5','#43a047','#f9a825','#8e24aa','#00897b','#6d4c41','#ec407a'];
const QNIV=['CP','CE1','CE2','CM1','CM2'];
/* 23-12 : prix d'un camembert acheté avec les points de l'équipe (Trivial) */const QCAM=5;
const QG={jeo:['Jeopardy','<span class=ic-grid-3x3></span>','Grille de catégories, de 100 à 500 points'],tri:['Trivial Pursuit','<span class=ic-chart-pie></span>','Dé, piste et une part à gagner par thème (3, 5 ou 7 camemberts)'],qvg:['Qui veut gagner des points','<span class=ic-trophy></span>','Échelle de difficulté croissante, avec jokers']};
const QLAD=[10,20,30,50,100,150,200,300,500,750,1000,1500,2000,3000,5000];
const qpick=a=>a[Math.floor(Math.random()*a.length)];
const qBT=()=>{const L=String(store.get('quizbt','')).split('\n').map(l=>l.split('|').map(x=>x.trim())).filter(a=>a[0]&&a[1]&&/^https?:/.test(a[0]));const A=[...new Set(L.map(a=>a[1]))];
 return L.map(([u,r],i)=>({_k:'bt|'+u,domaine:'Blind test',niveau:'CM2',periode:0,difficulte:2,type:'audio',question:'Quel est ce morceau ?',media:u,bonne:r,reponses:A.length>=4?[r,...shuffle(A.filter(x=>x!=r)).slice(0,3)]:[]}))};
const QFILE='Banque quiz.json';
let QB=null,QSRC='intégrée';
/* 13-12 : questions personnelles de chaque utilisateur (ajouts, modifications, suppressions) — store 'quizperso' {a:[ajoutées],m:{id:modifiée},s:[ids masqués]} ;
   images dans IndexedDB ('qzimg:<clé>', question.image = 'idb:<clé>') ; copie auto « Mes questions quiz.json » dans le dossier de données (appli) */
const QPF='Mes questions quiz.json',QIMG={};
const qPget=()=>{const p=store.get('quizperso',null)||{};return{a:p.a||[],m:p.m||{},s:(p.s||[]).map(String)}};
const qImgK=v=>typeof v=='string'&&v.startsWith('idb:')?v.slice(4):null;
const qImgGet=async k=>k in QIMG?QIMG[k]:(QIMG[k]=(await idb('readonly',s=>s.get('qzimg:'+k)))||'');
const qImgPut=async(k,d)=>{QIMG[k]=d;await idb('readwrite',s=>s.put(d,'qzimg:'+k))};
const qImgDel=async k=>{delete QIMG[k];await idb('readwrite',s=>s.delete('qzimg:'+k))};
const qPall=p=>p.a.concat(Object.values(p.m));
async function qPexport(p){p=p||qPget();const im={};for(const q of qPall(p)){const k=qImgK(q.image);if(k)im[k]=await qImgGet(k)}return{type:'tbi-quiz-perso',version:1,t:Date.now(),a:p.a,m:p.m,s:p.s,images:im}}
async function qPsave(p,nofile){store.set('quizperso',p);if(nofile)return;try{const h=await avDir(false);if(h){const w=await(await h.getFileHandle(QPF,{create:true})).createWritable();await w.write(JSON.stringify(await qPexport(p)));await w.close()}}catch(e){}}
async function qPimport(o,nofile){if(!o||o.type!='tbi-quiz-perso')throw 0;const p=qPget(),ids=new Set(p.a.map(q=>String(q.id)));let n=0;
 for(const k in(o.images||{}))if(o.images[k])await qImgPut(k,o.images[k]);
 (o.a||[]).forEach(q=>{q=Object.assign({},q);if(ids.has(String(q.id))){const old=p.a.find(x=>String(x.id)==String(q.id));if(old&&old.question==q.question&&old.bonne==q.bonne)return;q.id='u'+Date.now().toString(36)+Math.random().toString(36).slice(2,6)}ids.add(String(q.id));p.a.push(q);n++});
 for(const id in(o.m||{})){p.m[id]=o.m[id];n++}(o.s||[]).map(String).forEach(id=>{if(!p.s.includes(id)){p.s.push(id);n++}});await qPsave(p,nofile);return n}
async function qPapply(){const p=qPget();if(!p.a.length&&!Object.keys(p.m).length&&!p.s.length)return;const S=new Set(p.s);
 const fx=async q=>{q=Object.assign({},q,{_p:1});const k=qImgK(q.image);if(k){q.image=await qImgGet(k);if(!q.image)delete q.image}return q};
 const M={};for(const id in p.m)M[id]=(await qNorm([await fx(p.m[id])]))[0];const A=[];for(const q of p.a)A.push(await fx(q));
 QB=QB.filter(q=>!S.has(String(q.id))).map(q=>M[q.id]||q).concat(qNorm(A))}
const qNorm=a=>a.filter(q=>q&&q.question&&!q.attente).map((q,i)=>Object.assign({},q,{_k:String(q.id||i)+'|'+q.question,periode:+q.periode||1,difficulte:+q.difficulte||1,reponses:Array.isArray(q.reponses)?q.reponses:[]}));
async function qLoad(ask){/* 13-12 : banque relue à chaque chargement (les questions perso s'y ajoutent ensuite) */try{QB=qNorm(JSON.parse($('#quiz-data').textContent).questions)}catch(e){QB=[]}
 try{const h=await avDir(ask);if(h){const f=await(await h.getFileHandle(QFILE)).getFile(),j=JSON.parse(await f.text());if(j&&j.questions&&j.questions.length){/* 12-12 : fichier plus ancien que la banque intégrée → banque intégrée + questions propres au fichier */let E={};try{E=JSON.parse($('#quiz-data').textContent)}catch(e){}if(E.version&&String(j.version||'')<E.version){const ids=new Set((E.questions||[]).map(q=>q.id));QB=qNorm((E.questions||[]).concat(j.questions.filter(q=>q.id==null||!ids.has(q.id))))}else QB=qNorm(j.questions);QSRC='Drive'}}}catch(e){}/* 13-12 : questions perso (restaurées depuis « Mes questions quiz.json » si le navigateur n'en a pas) */if(!store.get('quizperso',null)){try{const h=await avDir(false);if(h){const t=await(await(await h.getFileHandle(QPF)).getFile()).text();await qPimport(JSON.parse(t),1)}}catch(e){}}try{await qPapply()}catch(e){}/* 15-12 lot A : questions des extensions */try{if(window._xq)QB=QB.concat(qNorm(window._xq()))}catch(e){}/* 12-12 f : images privées (prive:1, perso-/film-) : question gardée seulement si l'image se charge */const pv=QB.filter(q=>q.prive&&q.image);if(pv.length){const ok=await Promise.all(pv.map(q=>new Promise(r=>{const i=new Image();i.onload=()=>r(1);i.onerror=()=>r(0);i.src=q.image})));const bad=new Set(pv.filter((q,k)=>!ok[k]).map(q=>q._k));if(bad.size)QB=QB.filter(q=>!bad.has(q._k))}return QSRC}
/* 13-12 : éditeur des questions (réglages du quiz) — chacun modifie sa propre banque, gardée dans son navigateur / son appli */
const QDed=()=>QD.filter(d=>d[0]!='Blind test');
async function qImgFile(f){if(!f||!/^image\//.test(f.type))throw 0;const u=URL.createObjectURL(f);try{const im=await new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=u});
 const M=1000,k=Math.min(1,M/Math.max(im.naturalWidth||M,im.naturalHeight||M)),w=Math.max(1,Math.round((im.naturalWidth||M)*k)),h=Math.max(1,Math.round((im.naturalHeight||M)*k)),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w,h);x.drawImage(im,0,0,w,h);return c.toDataURL('image/jpeg',.86)}finally{URL.revokeObjectURL(u)}}
const qImgH=v=>!v?'':/^\s*<svg/.test(v)?v:`<img src="${esc(v)}" alt="">`;
function qEdit(b,back,md0){const F={md:md0=='cg'?'cg':'sco',nv:'',dm:'',pe:'',t:'',lim:120};
 const raw=q=>{const p=qPget();return q._p?(p.m[q.id]||p.a.find(x=>String(x.id)==String(q.id))||q):q};
 const list=()=>{const ds=F.md=='mes'?null:QDm(F.md).map(d=>d[0]),t=qNormA(F.t);return(QB||[]).filter(q=>(F.md=='mes'?q._p:ds.includes(q.domaine))&&(!F.nv||q.niveau==F.nv)&&(!F.dm||q.domaine==F.dm)&&(!F.pe||q.periode==+F.pe)&&(!t||qNormA(q.question+' '+q.bonne).includes(t)))};
 const R=async()=>{await qLoad(false);const p=qPget(),L=list(),sh=L.slice(-F.lim).reverse(),nd=QDm(F.md=='mes'?'sco':F.md).concat(F.md=='mes'?QDm('cg').filter(d=>d[3]=='cg'):[]).filter(d=>d[0]!='Blind test');
  b.innerHTML=`<div class="qz-sc2 qz-ed"><div class="row qz-edh"><button class="bt qeb"><span class=ic-arrow-left></span> Retour aux réglages</button><h2>Questions du quiz</h2>
   <span class="qz-info">${p.a.length} ajoutée${p.a.length>1?'s':''} · ${Object.keys(p.m).length} modifiée${Object.keys(p.m).length>1?'s':''} · ${p.s.length} masquée${p.s.length>1?'s':''}</span></div>
  <div class="row"><select class="qef" data-f="md">${[['sco','Scolaire'],['cg','Culture G'],['mes','Mes questions (ajoutées ou modifiées)']].map(([k,l])=>`<option value="${k}" ${F.md==k?'selected':''}>${l}</option>`).join('')}</select>
   <select class="qef" data-f="nv"><option value="">Tous les niveaux</option>${QNIV.map(v=>`<option ${F.nv==v?'selected':''}>${v}</option>`).join('')}</select>
   <select class="qef" data-f="dm"><option value="">Tous les ${F.md=='cg'?'thèmes':'domaines'}</option>${nd.map(d=>`<option value="${esc(d[0])}" ${F.dm==d[0]?'selected':''}>${esc(d[1])}</option>`).join('')}</select>
   <select class="qef" data-f="pe"><option value="">Toutes les périodes</option>${[1,2,3,4,5].map(k=>`<option value="${k}" ${F.pe==k?'selected':''}>P${k}</option>`).join('')}</select>
   <input type="text" class="qes" placeholder="Rechercher un mot…" value="${esc(F.t)}" style="flex:1;min-width:12em"></div>
  <div class="row"><button class="bt pri qea"><span class=ic-plus></span> Ajouter une question</button><button class="bt qex"><span class=ic-download></span> Exporter mes questions</button><button class="bt qei"><span class=ic-upload></span> Importer des questions</button>
   ${p.s.length?`<button class="bt qeu"><span class=ic-eye></span> Réafficher les ${p.s.length} questions masquées</button>`:''}${p.a.length||Object.keys(p.m).length||p.s.length?'<button class="bt qez"><span class=ic-rotate-ccw></span> Tout réinitialiser</button>':''}</div>
  <div class="qz-info">${L.length} question${L.length>1?'s':''}${L.length>sh.length?` · les ${sh.length} plus récentes affichées : affinez avec les filtres <button class="bt qem">Afficher plus</button>`:''}</div>
  <div class="qz-el">${sh.map(q=>{const dc=QDc(q.domaine),p2=qPget(),tag=q._p?(p2.m[q.id]?'modifiée':'ajoutée'):'';return`<div class="qz-ei" data-k="${esc(q._k)}"><div class="qz-et">${qImgH(q.image)}</div><div class="qz-eq"><b>${esc(q.question)}</b>
   <small><span class="qz-tk" style="--c:${dc[2]}"></span> ${esc(dc[1])} · ${esc(q.niveau||'')} · P${q.periode} · ${'★'.repeat(q.difficulte)} · réponse : <i>${esc(q.bonne)}</i>${q.reponses.length?'':' (réponse courte)'}${tag?` <em class="qz-etg">${tag}</em>`:''}</small></div>
   <button class="bt qee" title="Modifier"><span class=ic-pencil></span></button><button class="bt qed" title="${tag=='ajoutée'?'Supprimer':'Masquer'}"><span class=ic-trash-2></span></button></div>`}).join('')||'<p class="qz-ph">Aucune question avec ces filtres.</p>'}</div></div>`;
  $('.qeb',b).onclick=back;
  $$('.qef',b).forEach(x=>x.onchange=()=>{F[x.dataset.f]=x.value;if(x.dataset.f=='md')F.dm='';F.lim=120;R()});
  let tt;$('.qes',b).oninput=e=>{clearTimeout(tt);tt=setTimeout(()=>{F.t=e.target.value;F.lim=120;R().then(()=>{const i=$('.qes',b);i.focus();i.setSelectionRange(i.value.length,i.value.length)})},300)};
  $('.qem',b)&&($('.qem',b).onclick=()=>{F.lim+=300;R()});
  $('.qea',b).onclick=()=>form(null);
  $('.qex',b).onclick=async()=>{const o=await qPexport();if(!o.a.length&&!Object.keys(o.m).length&&!o.s.length)return toast('Aucune question perso à exporter');const txt=JSON.stringify(o),nm='Questions quiz '+new Date().toLocaleDateString('fr-FR').replace(/\//g,'-')+'.json';
   const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'application/json'}));a.download=nm;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5e3);toast('<span class=ic-download></span> '+nm+' : à envoyer à un·e collègue, qui l\'importe ici')};
  const inp=document.createElement('input');inp.type='file';inp.accept='.json,application/json';inp.hidden=true;b.appendChild(inp);
  $('.qei',b).onclick=()=>inp.click();inp.onchange=async()=>{const f=inp.files[0];inp.value='';if(!f)return;try{const n=await qPimport(JSON.parse(await f.text()));toast(n+' élément'+(n>1?'s':'')+' importé'+(n>1?'s':''));R()}catch(e){toast('Fichier de questions illisible')}};
  $('.qeu',b)&&($('.qeu',b).onclick=async()=>{const p=qPget();p.s=[];await qPsave(p);R()});
  $('.qez',b)&&($('.qez',b).onclick=e=>askYes(e.currentTarget,'Effacer toutes vos questions ajoutées, vos modifications et réafficher les questions masquées ?',async()=>{const p=qPget();for(const q of qPall(p)){const k=qImgK(q.image);if(k)await qImgDel(k)}await qPsave({a:[],m:{},s:[]});R()}));
  $$('.qz-ei',b).forEach(r=>{const q=(QB||[]).find(x=>x._k==r.dataset.k);if(!q)return;$('.qee',r).onclick=()=>form(q);
   $('.qed',r).onclick=e=>{const p=qPget(),ad=p.a.some(x=>String(x.id)==String(q.id));askYes(e.currentTarget,ad?'Supprimer définitivement cette question ?':'Masquer cette question ? (vous pourrez la réafficher)',async()=>{const p=qPget(),k=qImgK(raw(q).image);
    if(ad){p.a=p.a.filter(x=>String(x.id)!=String(q.id));if(k)await qImgDel(k)}else{if(p.m[q.id]){if(k)await qImgDel(k);delete p.m[q.id]}if(!p.s.includes(String(q.id)))p.s.push(String(q.id))}await qPsave(p);R()})}})};
 /* ---- formulaire ---- */
 const form=async q0=>{const r0=q0?raw(q0):null,p0=qPget(),isB=q0&&!p0.a.some(x=>String(x.id)==String(q0.id)),isM=isB&&p0.m[q0.id];
  const E={niveau:'CM2',domaine:F.dm||(F.md=='cg'?'Animaux et nature':'Nombres et calcul'),periode:+F.pe||1,difficulte:2,type:'QCM',question:'',bonne:'',reponses:[]};
  if(!q0&&F.nv)E.niveau=F.nv;const q=Object.assign({},E,r0||{});let img=q.image||'',imgSrc=qImgK(img)?await qImgGet(qImgK(img)):img,court=!(q.reponses||[]).length&&!!q0;
  const autres=(q.reponses||[]).filter(x=>x!=q.bonne);
  const ov=document.createElement('div');ov.className='qz-eov';b.appendChild(ov);
  const draw=()=>{ov.innerHTML=`<div class="qz-ef"><h2>${q0?'Modifier la question':'Nouvelle question'}${isB?' <small>(question de la banque : la modification ne concerne que vous)</small>':''}</h2>
   <div class="row"><label>Niveau <select data-e="niveau">${QNIV.map(v=>`<option ${q.niveau==v?'selected':''}>${v}</option>`).join('')}</select></label>
    <label>Domaine / thème <select data-e="domaine"><optgroup label="Scolaire">${QDed().filter(d=>d[3]!='cg').map(d=>`<option value="${esc(d[0])}" ${q.domaine==d[0]?'selected':''}>${esc(d[1])}</option>`).join('')}</optgroup><optgroup label="Culture G">${QDed().filter(d=>d[3]=='cg').map(d=>`<option value="${esc(d[0])}" ${q.domaine==d[0]?'selected':''}>${esc(d[1])}</option>`).join('')}</optgroup></select></label>
    <label>Période <select data-e="periode">${[1,2,3,4,5].map(k=>`<option value="${k}" ${q.periode==k?'selected':''}>P${k}</option>`).join('')}</select></label>
    <label>Difficulté <select data-e="difficulte">${[[1,'★ facile'],[2,'★★ moyenne'],[3,'★★★ difficile']].map(([k,l])=>`<option value="${k}" ${q.difficulte==k?'selected':''}>${l}</option>`).join('')}</select></label></div>
   <label class="qz-el2">Question<textarea data-e="question" rows="2" placeholder="Ex. : Quelle est la capitale de l'Italie ?">${esc(q.question)}</textarea></label>
   <div class="row"><b>Type</b><label class="qz-ck"><input type="radio" name="qty" value="q" ${court?'':'checked'}> Choix multiples (QCM)</label><label class="qz-ck"><input type="radio" name="qty" value="c" ${court?'checked':''}> Réponse courte (tapée)</label></div>
   <div class="qz-eans"><label class="ok">Bonne réponse<input type="text" data-e="bonne" value="${esc(q.bonne)}" placeholder="Ex. : Rome"></label>
    ${court?'':[0,1,2].map(i=>`<label>Mauvaise réponse ${i+1}<input type="text" data-w="${i}" value="${esc(autres[i]||'')}"></label>`).join('')}</div>
   <div class="qz-eimg"><div class="qz-eip">${imgSrc?qImgH(imgSrc):'<span class="qz-ph"><span class=ic-image></span> Pas d\'image</span>'}</div>
    <div><button class="bt qeip"><span class=ic-image></span> ${imgSrc?'Changer l\'image':'Ajouter une image'}</button>${imgSrc?'<button class="bt qeix"><span class=ic-x></span> Retirer l\'image</button>':''}
    <p class="qz-ph">Ou glissez une image ici, ou copiez-la puis collez-la (Ctrl+V).</p></div></div>
   <div class="row center"><button class="bt qecan">Annuler</button>${isM?'<button class="bt qeor"><span class=ic-undo-2></span> Revenir à l\'original</button>':''}<button class="bt pri qeok"><span class=ic-check></span> Enregistrer</button></div></div>`;
   const g=()=>{$$('[data-e]',ov).forEach(x=>{q[x.dataset.e]=/periode|difficulte/.test(x.dataset.e)?+x.value:x.value});$$('[data-w]',ov).forEach(x=>autres[+x.dataset.w]=x.value)};
   $$('[data-e],[data-w]',ov).forEach(x=>x.oninput=x.onchange=g);
   $$('[name=qty]',ov).forEach(x=>x.onchange=()=>{g();court=x.value=='c';draw()});
   const fi=document.createElement('input');fi.type='file';fi.accept='image/*';fi.hidden=true;ov.appendChild(fi);
   const setImg=async f=>{try{imgSrc=await qImgFile(f);img='new';g();draw()}catch(e){toast('Image illisible')}};
   $('.qeip',ov).onclick=()=>fi.click();fi.onchange=()=>{fi.files[0]&&setImg(fi.files[0])};
   $('.qeix',ov)&&($('.qeix',ov).onclick=()=>{g();imgSrc='';img='';draw()});
   const ef=$('.qz-ef',ov);ef.ondragover=e=>{e.preventDefault();ef.classList.add('ov')};ef.ondragleave=()=>ef.classList.remove('ov');ef.ondrop=e=>{e.preventDefault();ef.classList.remove('ov');const f=[...(e.dataTransfer.files||[])].find(f=>/^image\//.test(f.type));f&&setImg(f)};
   ov.onpaste=e=>{const it=[...(e.clipboardData?.items||[])].find(i=>/^image\//.test(i.type));if(it){e.preventDefault();setImg(it.getAsFile())}};
   $('.qecan',ov).onclick=()=>ov.remove();
   $('.qeor',ov)&&($('.qeor',ov).onclick=async()=>{const p=qPget(),k=qImgK(p.m[q0.id]&&p.m[q0.id].image);if(k)await qImgDel(k);delete p.m[q0.id];await qPsave(p);ov.remove();R()});
   $('.qeok',ov).onclick=async()=>{g();const Q2=String(q.question).trim(),B=String(q.bonne).trim(),W=[...new Set(autres.map(x=>String(x||'').trim()).filter(x=>x&&x!=B))];
    if(!Q2)return toast('Écrivez la question');if(!B)return toast('Écrivez la bonne réponse');if(!court&&!W.length)return toast('Ajoutez au moins une mauvaise réponse (ou choisissez « Réponse courte »)');
    const p=qPget(),o=Object.assign({},r0||{},{niveau:q.niveau,domaine:q.domaine,periode:+q.periode,difficulte:+q.difficulte,question:Q2,bonne:B,reponses:court?[]:[B,...W].slice(0,4)});
    delete o._k;delete o._p;delete o.attente;o.type=court?'court':(imgSrc?'image':'QCM');
    const oldK=qImgK(r0&&r0.image),own=!isB||isM;
    if(img=='new'){const k='q'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);await qImgPut(k,imgSrc);o.image='idb:'+k;if(oldK&&own)await qImgDel(oldK)}else if(!imgSrc){delete o.image;delete o.prive;if(oldK&&own)await qImgDel(oldK)}
    if(isB)p.m[q0.id]=Object.assign(o,{id:q0.id});else if(q0){const i=p.a.findIndex(x=>String(x.id)==String(q0.id));p.a[i]=Object.assign(o,{id:q0.id})}else{o.id='u'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);p.a.push(o)}
    await qPsave(p);ov.remove();toast('<span class=ic-check></span> Question enregistrée');R()}};
  draw();setTimeout(()=>$('[data-e=question]',ov)?.focus(),50)};
 R()}
/* 07-12 : pions et dé du Trivial */
const QPW=[['rond','Rond'],['carre','Carré'],['triangle','Triangle'],['etoile','Étoile'],['losange','Losange'],['coeur','Cœur'],['hexagone','Hexagone']];
function qPawn(sh,c,r,nk){const st=`fill="${c}" ${nk?'':'stroke="#fff" stroke-width="3" vector-effect="non-scaling-stroke"'} stroke-linejoin="round"`,pg=a=>`<polygon points="${a.map(p=>p.join(',')).join(' ')}" ${st}/>`,ng=(n,a0,f)=>[...Array(n)].map((_,i)=>{const a=a0+i*2*Math.PI/n,k=f?f(i):1;return[(k*Math.cos(a)).toFixed(3),(k*Math.sin(a)).toFixed(3)]});
 const m={rond:`<circle r="1" ${st}/>`,carre:`<rect x="-.88" y="-.88" width="1.76" height="1.76" rx=".25" ${st}/>`,triangle:pg(ng(3,-Math.PI/2,()=>1.2).map(p=>[p[0],(+p[1]+.2).toFixed(3)])),etoile:pg(ng(10,-Math.PI/2,i=>i%2?.55:1.25)),losange:pg([[0,-1.25],[1,0],[0,1.25],[-1,0]]),
  coeur:`<path d="M0 1.05C-1.5 .1-1.25-1.05-.55-1.05-.2-1.05 0-.8 0-.55 0-.8.2-1.05.55-1.05 1.25-1.05 1.5.1 0 1.05Z" ${st}/>`,hexagone:pg(ng(6,0,()=>1.08))};
 return`<g transform="scale(${r})">${m[sh]||m.rond}</g>`}
const qDieIn=v=>v?`<span class="qz-pips">${[0,1,2,3,4,5,6,7,8].map(i=>`<i class="${({1:[4],2:[2,6],3:[2,4,6],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]})[v].includes(i)?'on':''}"></i>`).join('')}</span>`:'?';
/* 07-12 : Trivial 3D — pions debout, dé cubique */
const qShade=(h,a)=>{const n=parseInt(String(h).slice(1),16);return'#'+[n>>16,n>>8&255,n&255].map(v=>Math.max(0,Math.min(255,Math.round(a<0?v*(1+a):v+(255-v)*a))).toString(16).padStart(2,'0')).join('')};
function qPiece(sh,c,id){const d=qShade(c,-.38),l=qShade(c,.5);
 return`<svg viewBox="-34 -66 68 100" class="qz-pc"><defs><linearGradient id="qb${id}" x1="0" x2="1"><stop offset="0" stop-color="${d}"/><stop offset=".32" stop-color="${l}"/><stop offset=".62" stop-color="${c}"/><stop offset="1" stop-color="${d}"/></linearGradient><radialGradient id="qh${id}" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="${l}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${d}"/></radialGradient></defs>
 <path d="M-24 20V26A24 8 0 0 0 24 26V20Z" fill="${d}"/><ellipse cy="20" rx="24" ry="8" fill="url(#qb${id})"/>
 <path d="M-8 18C-7 6-4-6-5-14H5C4-6 7 6 8 18Z" fill="url(#qb${id})"/>
 <g transform="translate(0,-32)"><g transform="translate(0,5)">${qPawn(sh,d,20,1)}</g>${qPawn(sh,`url(#qh${id})`,20,1)}</g></svg>`}
const qCubeA=v=>({1:[0,0],6:[0,180],2:[0,-90],5:[0,90],3:[-90,0],4:[90,0]})[v||1];
const qCubeT=v=>{const m=qCubeA(v);return`rotateZ(-32deg) rotateX(${m[0]}deg) rotateY(${m[1]}deg)`};
/* 07-12 : questions déjà vues mémorisées d'une partie à l'autre */
const qSeen=k=>{try{const V=store.get('quizvu',[]).filter(x=>x!==k);V.push(k);store.set('quizvu',V.slice(-3000))}catch(e){}};
const qfresh=L=>{const V=store.get('quizvu',[]),r=q=>V.indexOf(q._k),u=L.filter(q=>r(q)<0);if(u.length)return qpick(u);const s2=L.slice().sort((a,c)=>r(a)-r(c));return qpick(s2.slice(0,Math.max(1,Math.ceil(s2.length/2))))};
const QDEF={md:'sco',sh:QPW.slice(0,6).map(x=>x[0]),domcg:QDm('cg').map(d=>d[0]),g:'jeo',n:3,noms:[1,2,3,4,5,6].map(i=>'Équipe '+i),cols:QCOL.slice(0,6),mem:[],niv:['CM2'],dom:QDm('sco').map(d=>d[0]),per:[1,2],tm:45,vol:1,ard:0,lad:10};
const qpie=(t,doms)=>{const k=doms.length,R=20;if(!k)return'';return`<svg viewBox="-22 -22 44 44">${doms.map((d,i)=>{const a0=i/k*2*Math.PI-Math.PI/2,a1=(i+1)/k*2*Math.PI-Math.PI/2,on=t.pa.includes(d);
 return k==1?`<circle r="${R}" fill="${on?QDc(d)[2]:'#ffffff18'}" stroke="#fff" stroke-width="1.5"/>`:`<path d="M0 0L${(R*Math.cos(a0)).toFixed(2)} ${(R*Math.sin(a0)).toFixed(2)}A${R} ${R} 0 ${a1-a0>Math.PI?1:0} 1 ${(R*Math.cos(a1)).toFixed(2)} ${(R*Math.sin(a1)).toFixed(2)}Z" fill="${on?QDc(d)[2]:'#ffffff18'}" stroke="#fff" stroke-width="1.5"/>`}).join('')}</svg>`};
function qBeep(){try{const c=new(window.AudioContext||window.webkitAudioContext)();[[880,0],[660,.25]].forEach(([f,t])=>{const o=c.createOscillator(),g=c.createGain();o.frequency.value=f;o.connect(g);g.connect(c.destination);g.gain.setValueAtTime(.25,c.currentTime+t);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+t+.35);o.start(c.currentTime+t);o.stop(c.currentTime+t+.4)})}catch(e){}}

T('quiz',{t:'Quiz par équipes',i:'<span class=ic-circle-help></span>',c:'jx',w:1300,h:820,init(b,w){w.classList.add('max');b.classList.add('qz');
 let C=Object.assign({},QDEF,store.get('quizcfg',{})),G=store.get('quizst',null),TM=null;
 /* 12-12 : thèmes ajoutés depuis la dernière configuration → cochés d'office */ {const K=C.dk||QD.slice(0,15).map(d=>d[0]).concat('Blind test');QD.forEach(d=>{if(K.includes(d[0]))return;if(d[3]!='sco'&&!C.domcg.includes(d[0]))C.domcg.push(d[0]);if(d[3]!='cg'&&!C.dom.includes(d[0]))C.dom.push(d[0])});C.dk=QD.map(d=>d[0])}
 const save=()=>store.set('quizcfg',C),keep=()=>store.set('quizst',G);
 const dl=()=>C.md=='cg'?C.domcg:C.dom,doms=()=>QDm(C.md).map(d=>d[0]).filter(d=>dl().includes(d)&&(d!='Blind test'||qBT().length));
 const pool=()=>C.md=='cg'?(QB||[]).filter(q=>C.domcg.includes(q.domaine)).concat(C.domcg.includes('Blind test')?qBT():[]):(QB||[]).filter(q=>C.niv.includes(q.niveau)&&C.dom.includes(q.domaine)&&C.per.includes(q.periode));
 const stopT=()=>{clearInterval(TM);TM=null};
 const nextT=i=>(i+1)%G.t.length;
 const spk=t=>t.m&&t.m.length?t.m[t.pp%t.m.length]:'';
 /* ---------- configuration ---------- */
 /* 13-12 soir : réglages en trois onglets (Jeu, Équipes, Questions) + barre « Commencer » toujours visible */
 let TAB='jeu';
 const cfg=async()=>{stopT();await qLoad(false);const old=$('.qzc-body',b),sy=old&&old.dataset.page==TAB?old.scrollTop:0;
  /* 09-12 : 1 ou 2 joueurs → l'équipe prend leurs prénoms (sauf nom tapé à la main) */
  C.na=C.na||[];C.noms=C.noms||[];for(let i=0;i<C.n;i++){const m=C.mem[i]||[],cu=C.noms[i]||'';if(cu&&!/^Équipe \d+$/.test(cu)&&cu!==C.na[i])continue;const nm=m.length==1?m[0]:m.length==2?m[0]+' et '+m[1]:'Équipe '+(i+1);C.noms[i]=nm;C.na[i]=nm}
  const sco=C.md!='cg',L=eleves().length,themes=QDm(C.md).filter(d=>d[0]=='Blind test'||!QB||QB.some(q=>q.domaine==d[0]));
  const chips=a=>a.map(x=>`<span class="qz-chip" data-el="${esc(x)}">${esc(x)}</span>`).join('');
  const ck=(k,v,l,on,cl)=>`<label class="${cl}"><input type="checkbox" data-${k}="${v}" ${on?'checked':''}>${l}</label>`;
  const seg=(att,opts,cur,cl)=>`<div class="qzc-seg ${cl||''}">${opts.map(([v,l])=>`<button data-${att}="${v}" class="${String(v)==String(cur)?'on':''}">${l}</button>`).join('')}</div>`;
  const sw=(k,t,d,on)=>`<label class="qzc-li"><span><b>${t}</b><small>${d}</small></span><input type="checkbox" class="qzc-sw" data-op="${k}" ${on?'checked':''}></label>`;
  const jeu=()=>`<h2>Que révise-t-on ?</h2>
   <div class="qzc-modes">${[['sco','<span class=ic-book-open></span>','Scolaire','Les notions vues en classe'],['cg','<span class=ic-party-popper></span>','Culture G','Animaux, monde, sport, films, musique…']].map(([k,i,t,d])=>`<button data-md="${k}" class="${C.md==k?'on':''}">${i}<span><b>${t}</b><small>${d}</small></span></button>`).join('')}</div>
   <h2>À quel jeu ?</h2>
   <div class="qzc-games">${Object.entries(QG).map(([k,g])=>`<button data-g="${k}" class="${C.g==k?'on':''}"><i>${g[1]}</i><b>${g[0]}</b><small>${g[2]}</small></button>`).join('')}</div>
   ${C.g=='tri'?`<div class="qzc-card"><div class="qzc-li"><span><b>Format</b><small>Nombre de camemberts à gagner</small></span>${seg('tf',Object.entries(QTFL).map(([k,[t,d]])=>[k,`${t} · ${d}`]),C.tf||'c')}</div></div>`:''}
   ${C.g=='qvg'?`<div class="qzc-card"><div class="qzc-li"><span><b>Paliers</b><small>Questions à réussir pour atteindre le sommet</small></span>${seg('lad',[6,8,10,12,15].map(k=>[k,k]),C.lad)}</div></div>`:''}
   <h2>Règles</h2>
   <div class="qzc-card"><div class="qzc-li"><span><b>Minuteur</b><small>Temps pour répondre</small></span>${seg('tm',[[0,'Sans'],[15,'15 s'],[30,'30 s'],[45,'45 s'],[60,'1 min'],[90,'1 min 30'],[120,'2 min']],C.tm)}</div>
    ${sw('vol','Vol de question','L\'équipe suivante peut répondre après une erreur',C.vol)}
    ${sw('ard','Ardoises','Toutes les équipes répondent : points pour les réponses justes',C.ard)}</div>`;
  const equipes=()=>`<div class="qzc-tools"><b>Équipes</b>${seg('n',[2,3,4,5,6].map(k=>[k,k]),C.n,'lg')}<span class="qzc-sp"></span>
    <button class="bt qrep"><span class=ic-users></span> Répartir les présents</button><button class="bt qvid"${C.mem.some(m=>m&&m.length)?'':' disabled'}><span class=ic-eraser></span> Vider</button></div>
   ${L?`<div class="qz-pool" data-qz="-1"><b>À placer</b>${chips(presents().filter(x=>!C.mem.slice(0,C.n).some(m=>m&&m.includes(x))))||'<span class="qz-ph">Tous les élèves présents sont placés</span>'}</div><div class="qz-pool qz-abs" data-qz="-2"><b><span class=ic-user-x></span> Absents</b>${chips(absToday())||'<span class="qz-ph">Glissez ici les absents : ils ne seront pas répartis</span>'}</div>`:''}
   <div class="qz-tms n${C.n}">${Array.from({length:C.n},(_,i)=>`<div class="qz-tc" style="--c:${C.cols[i]}"><div class="qzc-th"><button class="qz-sw" data-sw="${i}" title="Changer la couleur"></button><input type="text" data-nm="${i}" value="${esc(C.noms[i]||'Équipe '+(i+1))}">${C.g=='tri'?`<button class="qz-shp" data-sh="${i}" title="Forme du pion : ${(QPW.find(x=>x[0]==(C.sh||[])[i])||QPW[0])[1]}"><svg viewBox="-22 -22 44 44">${qPawn((C.sh||[])[i],C.cols[i],16)}</svg></button>`:''}</div><div class="qz-mb" data-qz="${i}">${chips(C.mem[i]||[])||'<span class="qz-ph">Glissez des prénoms ici</span>'}</div></div>`).join('')}</div>
   <p class="qzc-hint">Touchez le rond pour changer la couleur. Sans prénoms, le porte-parole change à chaque tour.</p>`;
  const questions=()=>`${sco?`<div class="qzc-duo"><div><h2>Niveaux</h2><div class="qzc-pills">${QNIV.map(v=>ck('nv',v,v,C.niv.includes(v),'qzc-pill')).join('')}</div></div>
     <div><h2>Périodes</h2><div class="qzc-pills">${[1,2,3,4,5].map(p=>ck('pe',p,'P'+p,C.per.includes(p),'qzc-pill')).join('')}</div></div></div>`:''}
   <div class="qzc-hd"><h2>${sco?'Domaines':'Thèmes'}</h2><button class="bt qall">Tout cocher</button><button class="bt qnone">Tout décocher</button></div>
   <div class="qzc-tiles ${sco?'sco':'cg'}">${themes.map(d=>ck('dm',d[0],`<i style="--d:${d[2]}"></i><span>${d[1]}</span>`,dl().includes(d[0]),'qzc-tile')).join('')}</div>
   ${!sco&&C.domcg.includes('Blind test')?`<div class="qz-btb"><b><span class=ic-music></span> Morceaux du blind test</b><small>Un par ligne : lien Digiview ou YouTube | réponse (4 ou plus = QCM)</small><textarea class="qbt" rows="3" placeholder="https://ladigitale.dev/digiview/#/v/... | Titre – Artiste">${esc(store.get('quizbt',''))}</textarea></div>`:''}
   <div class="qzc-bank"><span><span class=ic-library></span> Banque ${QSRC=='Drive'?'du dossier de données':QSRC}</span><span class="qzc-sp"></span><button class="bt qdrv"><span class=ic-refresh-cw></span> Recharger la banque</button><button class="bt qedq"><span class=ic-square-pen></span> Modifier les questions</button></div>`;
  b.innerHTML=`<div class="qz-cfg">
  <div class="qzc-tabs">${[['jeu','<span class=ic-dices></span>','Jeu'],['eq','<span class=ic-users></span>','Équipes'],['qs','<span class=ic-library></span>','Questions']].map(([k,i,t])=>`<button data-tab="${k}" class="${TAB==k?'on':''}">${i}<span><b>${t}</b><small></small></span></button>`).join('')}</div>
  <div class="qzc-body" data-page="${TAB}"><div class="qzc-in">${TAB=='eq'?equipes():TAB=='qs'?questions():jeu()}</div></div>
  <div class="qzc-foot"><div class="qzc-sum"><b></b><small></small></div>${G?'<button class="bt qres"><span class=ic-redo-2></span> Reprendre la partie</button>':''}<button class="bt pri qgo"><span class=ic-play></span> Commencer</button></div></div>`;
  /* compteurs mis à jour sans tout redessiner */
  const upd=()=>{const n=pool().length,nd=doms().length,T=$$('.qzc-tabs small',b);
   T[0].textContent=(sco?'Scolaire':'Culture G')+' · '+(C.g=='qvg'?'Qui veut gagner':QG[C.g][0]);
   T[1].textContent=C.n+' équipes';
   T[2].textContent=nd+(sco?' domaine':' thème')+(nd>1?'s':'')+(sco?' · '+(C.niv.join(', ')||'aucun niveau'):'');
   $('.qzc-sum b',b).textContent=n+' question'+(n>1?'s':'')+' disponible'+(n>1?'s':'');
   const pb=!nd?'Cochez au moins un '+(sco?'domaine':'thème'):n<(C.g=='jeo'?5:4)?'Pas assez de questions : élargissez la sélection':'';
   $('.qzc-sum small',b).textContent=pb||QG[C.g][0]+' · '+C.n+' équipes';$('.qzc-sum',b).classList.toggle('ko',!!pb)};
  upd();$('.qzc-body',b).scrollTop=sy;
  const on=(sel,f)=>$$(sel,b).forEach(x=>x.onclick=()=>f(x));
  on('[data-tab]',x=>{TAB=x.dataset.tab;cfg()});
  on('[data-g]',x=>{C.g=x.dataset.g;save();cfg()});on('[data-tf]',x=>{C.tf=x.dataset.tf;save();cfg()});
  on('[data-md]',x=>{C.md=x.dataset.md;save();cfg()});
  on('[data-n]',x=>{C.n=+x.dataset.n;save();cfg()});
  on('[data-tm],[data-lad]',x=>{if(x.dataset.tm!=null)C.tm=+x.dataset.tm;else C.lad=+x.dataset.lad;save();$$('button',x.parentNode).forEach(y=>y.classList.toggle('on',y==x))});
  $('.qbt',b)&&($('.qbt',b).onchange=e=>{store.set('quizbt',e.target.value);cfg()});
  $$('[data-nm]',b).forEach(x=>x.oninput=()=>{C.noms[+x.dataset.nm]=x.value;save()});
  on('[data-sh]',x=>{const i=+x.dataset.sh;C.sh=(C.sh||[]).slice();const k=QPW.findIndex(y=>y[0]==C.sh[i]);C.sh[i]=QPW[(k+1)%QPW.length][0];save();cfg()});
  on('[data-sw]',x=>{const i=+x.dataset.sw,us=C.cols.slice(0,C.n);let j=QCOL.indexOf(C.cols[i]);for(let k=0;k<QCOL.length;k++){j=(j+1)%QCOL.length;if(!us.includes(QCOL[j]))break}C.cols[i]=QCOL[j];save();cfg()});
  on('.qrep',()=>{const P=shuffle(presents().slice());if(!P.length)return toast('Aucune liste d\'élèves');C.mem=Array.from({length:C.n},()=>[]);P.forEach((p,i)=>C.mem[i%C.n].push(p));save();cfg()});
  $$('.qz-chip',b).forEach(ch=>ch.onpointerdown=e=>{e.preventDefault();const nm=ch.dataset.el,r=ch.getBoundingClientRect(),gh=ch.cloneNode(true),dx=e.clientX-r.left,dy=e.clientY-r.top;gh.classList.add('qz-gh');gh.style.left=r.left+'px';gh.style.top=r.top+'px';document.body.appendChild(gh);ch.style.opacity=.3;
   const zo=ev=>{const z=document.elementFromPoint(ev.clientX,ev.clientY)?.closest('[data-qz]');return z&&b.contains(z)?z:null};
   const mv=ev=>{gh.style.left=ev.clientX-dx+'px';gh.style.top=ev.clientY-dy+'px';const z=zo(ev);$$('[data-qz]',b).forEach(y=>y.classList.toggle('ov',y==z))};
   const up=ev=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);gh.remove();const z=zo(ev);
    if(z){C.mem=Array.from({length:Math.max(C.n,C.mem.length)},(_,i)=>(C.mem[i]||[]).filter(x=>x!=nm));const k=+z.dataset.qz;if(k>=0)C.mem[k].push(nm);
     /* 14-12 : zone Absents = absents du jour (partagés avec les autres outils) */const A=absToday().filter(x=>x!=nm);if(k==-2)A.push(nm);store.set('abs',{d:today(),l:A});save()}cfg()};
   addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)});
  on('.qvid',()=>{C.mem=[];save();cfg()});
  const rd=(a,k,num)=>$$(`[data-${a}]`,b).filter(x=>x.checked).map(x=>num?+x.dataset[k]:x.dataset[k]);
  const lire=()=>{if(C.md=='cg')C.domcg=rd('dm','dm');else{C.niv=rd('nv','nv');C.dom=rd('dm','dm');C.per=rd('pe','pe',1)}save();upd()};
  $$('[data-nv],[data-dm],[data-pe]',b).forEach(x=>x.onchange=()=>{lire();if(x.dataset.dm=='Blind test')cfg()});
  on('.qall,.qnone',x=>{const v=x.classList.contains('qall');$$('[data-dm]',b).forEach(y=>y.checked=v);lire();if(C.md=='cg')cfg()});
  $$('[data-op]',b).forEach(x=>x.onchange=()=>{C[x.dataset.op]=x.checked?1:0;save()});
  on('.qdrv',async()=>{const s=await qLoad(true);toast(s=='Drive'?'Banque de questions rechargée':'Fichier de la banque introuvable : banque intégrée utilisée');cfg()});
  on('.qres',()=>{C=Object.assign(C,G.C);board()});
  on('.qedq',()=>qEdit(b,cfg,C.md));
  on('.qgo',()=>start())};
 /* ---------- partie ---------- */
 const start=()=>{let P=pool(),D=doms();if(!D.length)return toast('Cochez au moins un domaine');if(P.length<(C.g=='jeo'?5:4))return toast('Pas assez de questions : cochez d\'autres niveaux, domaines ou périodes');
  G={g:C.g,C:{md:C.md,domcg:C.domcg,niv:C.niv,dom:C.dom,per:C.per,tm:C.tm,vol:C.vol,ard:C.ard,lad:C.lad},t:Array.from({length:C.n},(_,i)=>({n:C.noms[i]||'Équipe '+(i+1),c:C.cols[i],sh:(C.sh||[])[i]||QPW[i%QPW.length][0],s:0,m:(C.mem[i]||[]).filter(x=>!absToday().includes(x)),pp:0,pa:[],pos:0,lv:0,fin:0,jk:{f:1,c:1,p:1}})),cur:0,used:[]};
  if(G.g=='jeo'){G.cols=D.slice(0,7);G.cells=G.cols.map(()=>[0,0,0,0,0])}
  if(G.g=='tri'){D=qGroup(D,QTFL[C.tf||'c'][1],C.md);G.tf=C.tf||'c';const k=D.length,N=Math.max(4*k,12),tr=Array(N).fill(null);D.forEach((d,j)=>tr[Math.round(j*N/k)]={d,c:1});let r=0;for(let i=0;i<N;i++)if(!tr[i]){tr[i]={d:D[(i+r)%k],c:0};if(tr[i].d==(tr[i-1]||{}).d){r++;tr[i].d=D[(i+r)%k]}}G.tr=tr;G.doms=D}
  if(G.g=='qvg')G.lad=QLAD.slice(0,C.lad);
  keep();board()};
 const unit=()=>G.g=='jeo'?100:G.g=='qvg'?10:1;
 const bar=()=>`<div class="qz-bar">${G.t.map((t,i)=>`<div class="qz-tm ${i==G.cur?'cur':''}" style="--c:${t.c}">${G.g=='tri'?qpie(t,G.doms):''}<b>${esc(t.n)}</b><span class="qz-pts">${t.s}</span><span class="qz-pm"><button data-sp="${i}" title="Ajouter ${unit()}">+</button><button data-sm="${i}" title="Retirer ${unit()}">−</button></span></div>`).join('')}<button class="qz-set" title="Configuration"><span class=ic-settings></span></button></div>`;
 const wireBar=()=>{$$('[data-sp],[data-sm]',b).forEach(x=>x.onclick=()=>{const i=+(x.dataset.sp??x.dataset.sm);G.t[i].s+=x.dataset.sp!=null?unit():-unit();keep();$('.qz-bar',b).outerHTML=bar();wireBar();majAch()});
  $('.qz-set',b).onclick=e=>askYes(e.currentTarget,'Revenir à la configuration ? La partie reste reprenable.',()=>{stopT();cfg()})};
 const turn=t=>`<div class="qz-turn" style="--c:${t.c}">Au tour de <b>${esc(t.n)}</b>${spk(t)?'<br><small>Porte-parole : '+esc(spk(t))+'</small>':''}</div>`;
 const triXY=(pos,j,N)=>{const am=((pos+.5)/N)*2*Math.PI-Math.PI/2,rr=j%2?303:257,da=(Math.floor(j/2)-1)*(j%2?.075:.093);return[+(350+rr*Math.cos(am+da)).toFixed(1),+(350+rr*Math.sin(am+da)).toFixed(1)]};
 /* 23-12 : achat d'un camembert (Trivial), avant de lancer le dé, une fois par tour (G.ach = équipe qui vient d'acheter) */
 const manq=t=>G.doms.filter(d=>!t.pa.includes(d));
 const majAch=()=>{const B=$('.qach',b);if(!B||!G)return;const t=G.t[G.cur],r=QCAM-t.s,deja=G.ach===G.cur;B.disabled=r>0||deja;B.innerHTML='<span class=ic-chart-pie></span> '+(deja?'Camembert acheté':'Acheter un camembert')+'<small>'+(deja?'Un seul achat par tour':r>0?`${QCAM} points (encore ${r})`:QCAM+' points')+'</small>'};
 const achat=()=>{const t=G.t[G.cur];if(t.s<QCAM||G.ach===G.cur)return;const ov=document.createElement('div');ov.className='qz-ov';ov.innerHTML=`<div class="qz-cw"><div class="qz-q" style="--c:${t.c};--d:${t.c}"><div class="qz-txt">${esc(t.n)} : quel camembert acheter ?</div><div class="qz-who">Prix : ${QCAM} points sur ${t.s}</div><div class="qz-cam2">${manq(t).map(d=>`<button data-ac="${esc(d)}"><i style="background:${QDc(d)[2]}"></i>${esc(QDc(d)[1])}</button>`).join('')}</div><div class="row center qz-act"><button class="bt qann">Annuler</button></div></div></div>`;b.appendChild(ov);
  $('.qann',ov).onclick=()=>ov.remove();$$('[data-ac]',ov).forEach(x=>x.onclick=()=>{const d=x.dataset.ac;if(t.pa.includes(d)||t.s<QCAM)return;t.pa.push(d);t.s-=QCAM;G.ach=G.cur;keep();ov.remove();G.doms.every(z=>t.pa.includes(z))?fin(t):board()})};
 const board=()=>{stopT();if(!G)return cfg();const t=G.t[G.cur];let h='';
  if(G.g=='jeo'){const k=G.cols.length;h=`<div class="qz-side" style="flex:none;width:15cqw">${turn(t)}<div style="opacity:.8;font-size:.85em;text-align:center">Choisissez une case</div></div><div class="qz-jg" style="grid-template-columns:repeat(${k},minmax(0,1fr));grid-template-rows:auto repeat(5,minmax(0,1fr))">${G.cols.map(d=>`<div class="h" style="--d:${QDc(d)[2]}">${esc(QDc(d)[1])}</div>`).join('')}${[0,1,2,3,4].map(r=>G.cols.map((d,c)=>`<button data-c="${c}" data-r="${r}" class="${G.cells[c][r]?'pl':''}">${(r+1)*100}</button>`).join('')).join('')}</div>`}
  if(G.g=='tri'){const N=G.tr.length,R1=332,R0=228,cx=350;const arc=(i)=>{const a0=(i/N)*2*Math.PI-Math.PI/2,a1=((i+1)/N)*2*Math.PI-Math.PI/2,p=(r,a)=>`${(cx+r*Math.cos(a)).toFixed(1)} ${(cx+r*Math.sin(a)).toFixed(1)}`;return`M${p(R0,a0)}L${p(R1,a0)}A${R1} ${R1} 0 0 1 ${p(R1,a1)}L${p(R0,a1)}A${R0} ${R0} 0 0 0 ${p(R0,a0)}Z`};
   const cel=G.tr.map((c,i)=>{const col=QDc(c.d)[2],am=((i+.5)/N)*2*Math.PI-Math.PI/2,x=cx+280*Math.cos(am),y=cx+280*Math.sin(am);return`<path data-ci="${i}" d="${arc(i)}" fill="${col}" fill-opacity="${c.c?1:.62}" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>${c.c?`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="21" fill="#fff"/><text x="${x.toFixed(1)}" y="${(y+8).toFixed(1)}" text-anchor="middle" font-size="23" font-weight="700" fill="${col}">★</text>`:''}`}).join('');
   const ly=[...Array(9)].map((_,k)=>`<div class="qz-ly" style="transform:translateZ(${-(k+1)*3}px);background:${k<8?`hsl(220 8% ${74-k*3}%)`:'#6f7480'}"></div>`).join('');
   const pw=G.t.map((tt,j)=>{const[x,y]=triXY(tt.pos,j,N);return`<div class="qz-pw${j==G.cur?' cur':''}" data-j="${j}" style="left:${x/7}%;top:${y/7}%"><i class="qz-shd"></i><div class="qz-pwi" title="${esc(tt.n)}">${qPiece(tt.sh||QPW[j%QPW.length][0],tt.c,'p'+j)}</div></div>`}).join('');
   h=`<div class="qz-3d"><div class="qz-gnd"></div><div class="qz-plane">${ly}<svg viewBox="0 0 700 700"><defs><radialGradient id="qzc" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e4e6eb"/></radialGradient><linearGradient id="qzr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe2e8"/></linearGradient></defs><circle cx="350" cy="350" r="346" fill="url(#qzr)" stroke="#c7cad1" stroke-width="2"/>${cel}<circle cx="350" cy="350" r="224" fill="url(#qzc)"/><circle cx="350" cy="350" r="224" fill="none" stroke="#fff" stroke-width="4"/></svg>
    <i class="qz-dsh"></i><div class="qz-dz"><div class="qz-cube" style="transform:${qCubeT(G.dl)}">${[1,2,3,4,5,6].map(v=>`<div class="f f${v}">${qDieIn(v)}</div>`).join('')}</div></div>${pw}</div></div>
   <div class="qz-side">${turn(t)}<div class="qz-dres">${G.die?`Dé : <b>${G.die}</b>`:'&nbsp;'}</div><button class="bt pri qroll" style="font-size:1.2em"><span class=ic-dices></span> Lancer le dé</button><button class="bt qach"></button><div class="qz-leg">${G.doms.map(d=>`<i style="--d:${QDc(d)[2]}"></i><span>${esc(QDc(d)[1])}</span>`).join('')}</div><div style="font-size:.8em;color:#6e6e73;max-width:22cqw">Case ★ : question difficile, elle fait gagner le camembert. Juste ou faux, on passe à l'équipe suivante.</div></div>`}
  if(G.g=='qvg'){const L=G.lad.length;h=`<div class="qz-side">${turn(t)}<div style="opacity:.85">Palier ${t.lv+1} : ${G.lad[Math.min(t.lv,L-1)]} points</div><button class="bt pri qnext" style="font-size:1.3em"><span class=ic-circle-help></span> Question suivante</button><button class="bt qend"><span class=ic-flag></span> Terminer la partie</button></div>
   <div class="qz-lad">${G.lad.map((v,i)=>`<div class="d${i<L/3?1:i<2*L/3?2:3}"><span class="v">${v}</span><span class="tk">${G.t.filter(x=>x.lv==i&&!x.fin).map(x=>`<span class="qz-tk" style="--c:${x.c}" title="${esc(x.n)}"></span>`).join('')}</span></div>`).join('')}<div class="top"><span class=ic-trophy></span> Sommet <span class="tk">${G.t.filter(x=>x.fin).map(x=>`<span class="qz-tk" style="--c:${x.c}"></span>`).join('')}</span></div></div>`}
  b.innerHTML=bar()+`<div class="qz-main">${h}</div>`;wireBar();majAch();$('.qach',b)&&($('.qach',b).onclick=achat);
  $$('.qz-jg button',b).forEach(x=>x.onclick=()=>{const c=+x.dataset.c,r=+x.dataset.r;if(G.cells[c][r])return;
   ask({dom:G.cols[c],dif:[1,1,2,2,3][r],val:(r+1)*100},res=>{G.cells[c][r]=1;G.cur=nextT(G.cur);keep();G.cells.every(a=>a.every(Boolean))?fin():board()})});
  $('.qroll',b)&&($('.qroll',b).onclick=async e=>{const B=e.currentTarget;B.disabled=true;if($('.qach',b))$('.qach',b).disabled=true;const d=rnd(1,6),W=ms=>new Promise(r=>setTimeout(r,ms)),D=1700,cu=$('.qz-cube',b),dz=$('.qz-dz',b),m0=qCubeA(G.dl),m=qCubeA(d),sx=pick([1,-1]),sy=pick([1,-1]);
    $('.qz-dres',b).innerHTML='&nbsp;';
    cu.animate([{transform:`rotateZ(-32deg) rotateX(${m0[0]}deg) rotateY(${m0[1]}deg)`},{transform:`rotateZ(${-32+360*sx}deg) rotateX(${m[0]+1080*sx}deg) rotateY(${m[1]+720*sy}deg)`}],{duration:D,easing:'cubic-bezier(.12,.55,.2,1)'});
    dz.animate([{transform:'translateZ(40px)'},{transform:'translateZ(210px)',offset:.28},{transform:'translateZ(40px)',offset:.56},{transform:'translateZ(110px)',offset:.7},{transform:'translateZ(40px)',offset:.83},{transform:'translateZ(62px)',offset:.91},{transform:'translateZ(40px)'}],{duration:D,easing:'ease-in-out'});
    $('.qz-dsh',b).animate([{transform:'scale(1)',opacity:1},{transform:'scale(.45)',opacity:.35,offset:.28},{transform:'scale(1)',opacity:1,offset:.56},{transform:'scale(.75)',opacity:.7,offset:.7},{transform:'scale(1)',opacity:1}],{duration:D,easing:'ease-in-out'});
    await W(D);cu.style.transform=qCubeT(d);G.dl=d;G.die=d;$('.qz-dres',b).innerHTML=`Dé : <b>${d}</b>`;$('.qz-dres b',b).animate([{transform:'scale(1.8)'},{transform:'scale(1)'}],{duration:400,easing:'cubic-bezier(.3,1.6,.5,1)'});await W(550);
    const j=G.cur,tt=G.t[j],N=G.tr.length,P=$(`.qz-pw[data-j="${j}"]`,b);
    if(P){for(let st=1;st<=d;st++){const[x,y]=triXY((tt.pos+st)%N,j,N);P.style.left=x/7+'%';P.style.top=y/7+'%';$('.qz-pc',P).animate([{transform:'translateY(0)'},{transform:'translateY(-34%)',offset:.45},{transform:'translateY(0)'}],{duration:340,easing:'ease-in-out'});$('.qz-shd',P).animate([{transform:'scale(1)',opacity:1},{transform:'scale(.6)',opacity:.4,offset:.45},{transform:'scale(1)',opacity:1}],{duration:340});await W(370)}}
    tt.pos=(tt.pos+d)%N;keep();const c=G.tr[tt.pos],cp=$(`[data-ci="${tt.pos}"]`,b);
    cp&&cp.animate([{fillOpacity:c.c?1:.55},{fillOpacity:.15},{fillOpacity:c.c?1:.55},{fillOpacity:.15},{fillOpacity:c.c?1:.55}],{duration:900});
    setTimeout(()=>ask({dom:c.d,dif:c.c?3:rnd(1,2),val:1,cam:c.c},res=>{if(res.ok&&c.c){const w2=G.t[res.team];if(!w2.pa.includes(c.d))w2.pa.push(c.d)}
     G.die=null;G.ach=null;/* 23-12 : juste ou faux, on passe toujours à l'équipe suivante (demande de Théo) */G.cur=nextT(G.cur);keep();const W=G.t.find(x=>G.doms.every(d=>x.pa.includes(d)));W?fin(W):board()}),950)});
  $('.qnext',b)&&($('.qnext',b).onclick=()=>{const tt=G.t[G.cur],L=G.lad.length;ask({dom:qpick(doms()),dif:tt.lv<L/3?1:tt.lv<2*L/3?2:3,val:G.lad[tt.lv],qvg:1},res=>{if(res.ok&&!res.st){tt.lv++;if(tt.lv>=L)tt.fin=1}
   if(G.t.every(x=>x.fin))return fin();let i=G.cur;do{i=nextT(i)}while(G.t[i].fin);G.cur=i;keep();board()})});
  $('.qend',b)&&($('.qend',b).onclick=e=>askYes(e.currentTarget,'Terminer la partie ?',()=>fin()))};
 const pickQ=(dom,dif,not)=>{const P=pool().filter(q=>q._k!==not);let A=P.filter(q=>!G.used.includes(q._k));if(!A.length){G.used=[];A=P}if(!A.length)return null;
  const D=dom?A.filter(q=>qCatD(dom).includes(q.domaine)):A,S=D.length?D:A;for(const dd of[0,1,-1,2,-2]){const L=S.filter(q=>q.difficulte==dif+dd);if(L.length)return qfresh(L)}return qfresh(S)};
 /* ---------- question ---------- */
 const ask=(o,done)=>{let q=pickQ(o.dom,o.dif);if(!q)return toast('Banque vide pour ces choix');G.used.push(q._k);qSeen(q._k);
  const own=G.cur;let team=own,st=0,ph='q',res=null,hid=new Set(),bad=new Set(),nA=0,left=C.tm,ch=q.reponses.length?shuffle(q.reponses.slice()):null,ty='',km=qKm(q);
  const ov=document.createElement('div');ov.className='qz-ov';b.appendChild(ov);const cw=document.createElement('div');cw.className='qz-cw';ov.appendChild(cw);let MB=null;
  const setMed=()=>{MB&&MB.remove();MB=null;if(!q.media)return;let u=embed(q.media);if(/youtube\.com\/embed/.test(u))u+='&autoplay=1';MB=document.createElement('div');MB.className='qz-med'+(/open\.spotify\.com\/embed/.test(u)?' qz-sp':'');MB.innerHTML=`<iframe src="${esc(u)}" allow="autoplay; encrypted-media; fullscreen"></iframe><div class="qz-mask"><span class=ic-music></span><small>Écoutez bien…</small></div>`;ov.insertBefore(MB,cw)};setMed();
  const tick=()=>{const bx=$('.qz-tmr',ov);if(!bx)return;$('i',bx).style.transform=`scaleX(${Math.max(0,left/(TM0||1))})`;const s=$('.qz-tms2',ov);s.textContent=left>0?Math.ceil(left)+' s':'Temps écoulé';if(left<=0){bx.classList.add('end');s.classList.add('end')}};
  let TM0=C.tm;const runT=()=>{stopT();if(!(left>0))return;TM=setInterval(()=>{left-=.25;tick();if(left<=0){stopT();qBeep()}},250)};
  const pts=n=>o.val*(n==null?1:n);
  const R=()=>{const t=G.t[team],dc=QDc(q.domaine),jk=G.t[own].jk,qv=o.qvg&&!st&&ph=='q';
   MB&&MB.classList.toggle('rev',ph=='r');cw.innerHTML=`<div class="qz-q" style="--c:${t.c};--d:${dc[2]}"><div class="qz-qh"><span class="qz-dom">${esc(dc[1])}</span>${o.cam?'<span class="qz-cam"><span class=ic-star></span> Case part</span>':''}<span class="qz-val">${G.g=='tri'?'':o.val+' points'}</span></div>
   <div class="qz-who">${st?'<span class="qz-st"><span class=ic-hand></span> Vol de question</span> · ':''}<b>${esc(t.n)}</b>${spk(t)?' · porte-parole : <b>'+esc(spk(t))+'</b>':''}</div>
   <div class="qz-txt">${esc(q.question)}</div>${q.image?`<div class="qz-img">${/^\s*<svg/.test(q.image)?q.image:`<img src="${esc(q.image)}" alt="">`}</div>`:''}
   ${ch?`<div class="qz-ch">${ch.map((r,i)=>`<button data-r="${i}" class="${ph=='r'&&r==q.bonne?'ok':''} ${hid.has(i)?'gone':''} ${bad.has(i)?'bad':''}"><i>${'ABCDEF'[i]}</i>${esc(r)}</button>`).join('')}</div>`:''}
   ${ph=='q'&&!ch&&!(C.ard&&!st)?`<div class="qz-in"><input class="qz-rep" inputmode="none" autocomplete="off" placeholder="Réponse" value="${esc(ty)}"><button class="bt pri qtv"><span class=ic-check></span> Valider</button><button class="bt qkm">${km=='num'?'ABC':'123'}</button></div>${vpadH(km)}`:''}
   ${ph=='r'&&!ch?`<div class="qz-ans"><span class=ic-check></span> ${esc(q.bonne)}</div>`:''}
   ${C.tm&&ph=='q'?'<div class="qz-tmr"><i></i></div><div class="qz-tms2"></div>':''}
   ${qv?`<div class="qz-jk"><button class="bt" data-j="f" ${jk.f&&ch&&ch.length>=3?'':'disabled'}>50 : 50</button><button class="bt" data-j="c" ${jk.c?'':'disabled'}><span class=ic-users></span> Consulter l'équipe (+30 s)</button><button class="bt" data-j="p" ${jk.p?'':'disabled'}><span class=ic-skip-forward></span> Passer</button></div>`:''}
   ${ph=='r'&&res?`<div class="qz-res ${res.ok?'ok':'ko'}">${res.ok?`<span class=ic-ok></span> ${esc(G.t[res.team].n)}${res.p?' : +'+res.p+(G.g=='tri'?' point':' points'):''}${o.cam&&res.ok?' et la part':''}`:'<span class=ic-ko></span> Personne ne marque'}</div>`:''}
   <div class="row center qz-act">${ph=='q'?(C.ard&&!st?'<button class="bt pri qcor"><span class=ic-eye></span> Corriger les ardoises</button>':(ch?'':'<button class="bt ok qok"><span class=ic-ok></span> Juste</button><button class="bt ko qko"><span class=ic-ko></span> Faux</button>')+'<button class="bt qsh"><span class=ic-eye></span> Afficher la réponse</button>')
    :ph=='a'?`<div class="qz-ard">Ardoises justes <button class="bt" data-a="-1">−</button><b>${nA}</b><button class="bt" data-a="1">+</button></div><button class="bt pri qval"><span class=ic-check></span> Valider</button>`
    :'<button class="bt pri qcont"><span class=ic-play></span> Continuer</button>'}</div></div>`;
   if(C.tm&&ph=='q')tick();
   $$('.qz-ch button',ov).forEach(x=>x.onclick=()=>{const i=+x.dataset.r;if(ph!='q'||bad.has(i)||hid.has(i))return;if(C.ard&&!st){$$('.qz-ch button',ov).forEach(y=>y.classList.toggle('sel',y==x&&!x.classList.contains('sel')));return}
    if(ch[i]==q.bonne)return fini(true);bad.add(i);faux()});
   const faux=()=>{if(C.vol&&!st&&G.t.length>1){st=1;team=nextT(own);hid.clear();left=TM0=C.tm;R();runT()}else fini(false)};
   const fini=(ok,n)=>{stopT();const p=ok?pts(n):0;res={ok,team,st,p};if(ok)G.t[team].s+=p;G.t[team].pp++;if(st)G.t[own].pp++;ph='r';keep();$('.qz-bar',b).outerHTML=bar();wireBar();R()};
   $('.qok',ov)&&($('.qok',ov).onclick=()=>fini(true));
   $('.qko',ov)&&($('.qko',ov).onclick=faux);
   const IN=$('.qz-rep',ov),val=()=>{if(!ty.trim())return toast('Tapez d\'abord une réponse');if(qOk(ty,q.bonne))return fini(true);toast(`« ${ty.trim()} » : ce n'est pas la bonne réponse`);ty='';faux()};
   if(IN){IN.oninput=()=>ty=IN.value;IN.onkeydown=e=>{if(e.key=='Enter'){e.preventDefault();val()}};setTimeout(()=>{IN.focus();IN.setSelectionRange(IN.value.length,IN.value.length)})}
   $$('.vpad [data-vk]',ov).forEach(x=>{x.onpointerdown=e=>e.preventDefault();x.onclick=()=>vpadK(IN,x.dataset.vk)});
   $('.qtv',ov)&&($('.qtv',ov).onclick=val);$('.qkm',ov)&&($('.qkm',ov).onclick=()=>{km=km=='num'?'txt':'num';R()});
   $('.qsh',ov)&&($('.qsh',ov).onclick=e=>askYes(e.currentTarget,'Afficher la réponse sans attribuer de points ?',()=>{stopT();res={ok:false,team,st,p:0};G.t[own].pp++;ph='r';keep();R()}));
   $('.qcor',ov)&&($('.qcor',ov).onclick=()=>{stopT();ph='a';R()});
   $$('[data-a]',ov).forEach(x=>x.onclick=()=>{nA=Math.max(0,nA+(+x.dataset.a));R()});
   $('.qval',ov)&&($('.qval',ov).onclick=()=>{fini(nA>0,nA)});
   $$('[data-j]',ov).forEach(x=>x.onclick=()=>{const k=x.dataset.j;jk[k]=0;keep();
    if(k=='f'){const W=ch.map((r,i)=>i).filter(i=>ch[i]!=q.bonne);shuffle(W).slice(0,W.length-1).forEach(i=>hid.add(i));R()}
    if(k=='c'){if(C.tm){left=Math.max(left,0)+30;TM0=Math.max(TM0,left);$('.qz-tmr',ov).classList.remove('end');$('.qz-tms2',ov).classList.remove('end');R();runT()}else{C.tm=30;left=TM0=30;R();runT();C.tm=G.C.tm}}
    if(k=='p'){const n2=pickQ(o.dom,o.dif,q._k);if(n2){q=n2;G.used.push(q._k);qSeen(q._k);ch=q.reponses.length?shuffle(q.reponses.slice()):null;ty='';km=qKm(q);hid.clear();setMed();left=TM0=C.tm;R();runT()}}});
   $('.qcont',ov)&&($('.qcont',ov).onclick=()=>{ov.remove();done(res)})};
  R();runT()};
 /* ---------- fin ---------- */
 const fin=W=>{stopT();const S=G.t.map((t,i)=>({t,i})).sort((a,c)=>G.g=='tri'?(c.t.pa.length-a.t.pa.length)||(c.t.s-a.t.s):(c.t.s-a.t.s));const top=W||S[0].t;
  const pod=[S[1],S[0],S[2]].filter(Boolean),hh={0:'34cqh',1:'24cqh',2:'16cqh'};
  b.innerHTML=bar()+`<div class="qz-main" style="flex-direction:column"><div style="font-size:2.4em;font-weight:700;color:#ffd54f"><span class=ic-trophy></span> ${!W&&S[1]&&S[1].t.s==S[0].t.s&&(G.g!='tri'||S[1].t.pa.length==S[0].t.pa.length)?'Égalité !':esc(top.n)+' gagne !'}</div>
   <div class="qz-pod">${pod.map(x=>{const r=S.indexOf(x);return`<div style="--c:${x.t.c}"><b>${esc(x.t.n)}</b><span>${G.g=='tri'?x.t.pa.length+' part(s) · ':''}${x.t.s} pts</span><div class="blk" style="height:${hh[r]}">${r+1}</div></div>`}).join('')}</div>
   ${S.length>3?`<div style="opacity:.85">${S.slice(3).map((x,k)=>`${k+4}. ${esc(x.t.n)} (${x.t.s})`).join(' · ')}</div>`:''}
   <div class="row center"><button class="bt pri qagain"><span class=ic-refresh-cw></span> Rejouer</button><button class="bt qcfg"><span class=ic-settings></span> Configuration</button></div></div>`;
  wireBar();G=null;store.set('quizst',null);$('.qz-bar',b).style.pointerEvents='none';
  $('.qagain',b).onclick=start;$('.qcfg',b).onclick=cfg};
 cfg()}});
}

/* 23-12 lot 1 : outils épinglés (remplace l'horloge flottante du 07-12). Un encadré .ep par outil de EPN, par-dessus tableau et diapos.
   store 'ep' = {id:{on,x,y,m}} (x, y en fraction de l'écran ; m = réduit à son icône). Glisser = déplacer ; toucher = options ; double toucher = place d'origine. */
{const lire=()=>store.get('ep',{}),ecr=(id,o)=>{const s=lire();s[id]={...s[id],...o};store.set('ep',s)},EL={};
 const mmss=x=>{const c=Math.ceil(x);return String(Math.floor(c/60)).padStart(2,'0')+':'+String(c%60).padStart(2,'0')};
 const borne=(b,x,y)=>[Math.max(4,Math.min(innerWidth-b.offsetWidth-4,x)),Math.max(4,Math.min(innerHeight-b.offsetHeight-4,y))];
 const pose=(b,x,y)=>{[x,y]=borne(b,x,y);b.style.left=x+'px';b.style.top=y+'px';return[x,y]};
 const put=id=>{const b=EL[id];if(!b||b.hidden)return;const p=lire()[id]||{};if(p.x==null)libre(id);else pose(b,p.x*innerWidth,p.y*innerHeight)};
 /* première place libre en haut à gauche, sous les autres encadrés */
 const libre=id=>{const b=EL[id],x=Math.round(innerWidth*.0105);let y=Math.round(innerHeight*.05);const A=Object.values(EL).filter(e=>e!=b&&!e.hidden).map(e=>e.getBoundingClientRect()).sort((p,q)=>p.top-q.top);
  for(const r of A)if(x<r.right+8&&x+b.offsetWidth>r.left-8&&y<r.bottom+8&&y+b.offsetHeight>r.top-8)y=Math.round(r.bottom+10);
  [,y]=pose(b,x,y);ecr(id,{x:x/innerWidth,y:y/innerHeight})};
 const ferme=b=>{if(!b.classList.contains('epo-on'))return;b.classList.remove('epo-on');clearTimeout(b._t);put(b.dataset.ep)};
 const ouvre=b=>{b.classList.add('epo-on');clearTimeout(b._t);b._t=setTimeout(()=>ferme(b),7000);put(b.dataset.ep)};
 /* contenu de chaque encadré */
 /* 23-12 lot 3 : plusieurs minuteurs épinglés, clés 'minuteur', 'minuteur~2'… 'minuteur~6' (états 'epmin', 'epmin~2'…) */
 const base=id=>id.split('~')[0];
 const mLibre=()=>{const k=['','~2','~3','~4','~5','~6'].map(x=>'minuteur'+x).find(k=>!epOn(k));if(!k)toast('6 minuteurs épinglés au maximum');return k};
 const MK={
  date(c){c.innerHTML='<span class=epv></span>';const v=$('.epv',c),f=()=>{const d=new Date(),t=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');if(v.textContent!=t)v.textContent=t};f();const iv=setInterval(f,1000);return{fin:()=>clearInterval(iv)}},
  tirage(c){c.innerHTML='<button class=epb title="Tirer un élève au sort"><span class=ic-target></span></button><span class=epv>?</span>';const v=$('.epv',c);let anim=false;
   const f=()=>{if(!anim)v.textContent=TIR.dernier()||'?';put('tirage')};$('.epb',c).onclick=()=>TIR.tire((n,ok)=>{anim=!ok;v.textContent=n;if(ok)put('tirage')});
   document.addEventListener('tbi-tir',f);f();return{fin:()=>document.removeEventListener('tbi-tir',f)}},
  minuteur(c,b,id){const K='epmin'+id.slice(8);let s=store.get(K,null)||{tot:300,left:300,end:0};if(s.end&&s.end<Date.now())s={...s,left:s.tot,end:0};
   c.innerHTML='<button class=epb></button>'+(s.nom?`<small class=epn>${esc(s.nom)}</small>`:'')+'<span class=epv></span>';const v=$('.epv',c),g=$('.epb',c),sv=()=>store.set(K,s),reste=()=>s.end?Math.max(0,(s.end-Date.now())/1000):s.left;let on=null;
   const f=()=>{const r=reste();if(s.end&&r<=0){s.end=0;s.left=0;sv();timeUp(s.nom)}const t=mmss(s.end?r:s.left);if(v.textContent!=t)v.textContent=t;if(on!==!!s.end){on=!!s.end;g.innerHTML=on?'<span class=ic-pause></span>':'<span class=ic-play></span>';g.title=on?'Pause':'Démarrer'}b.classList.toggle('ep-fin',!s.end&&s.left<=0)};
   g.onclick=()=>{if(s.end){s.left=reste();s.end=0}else{if(s.left<=0)s.left=s.tot;if(s.left<=0)return;s.end=Date.now()+s.left*1000}sv();f()};
   const plus=d=>{const n=Math.max(0,reste()+d);if(s.end){s.end=Date.now()+n*1000;s.tot=Math.max(s.tot,n)}else s.tot=s.left=n;sv();f()};
   f();const iv=setInterval(f,200);
   return{fin:()=>clearInterval(iv),etat:()=>({...s,left:reste()}),opt:[['−1 min',()=>plus(-60)],['+1 min',()=>plus(60)],['<span class=ic-rotate-ccw></span>',()=>{s={...s,left:s.tot,end:0};sv();f()},'Remettre au départ'],['<span class=ic-plus></span>',()=>{const k=mLibre();if(!k)return;store.set('epmin'+k.slice(8),{nom:minNom(),tot:s.tot,left:s.tot,end:0});ajoute(k)},'Ajouter un autre minuteur']]}},
  score(c){const f=()=>{const E=store.get('equipes',['Équipe 1','Équipe 2','Équipe 3','Équipe 4']),S=store.get('scores',[]);c.innerHTML=E.map((e,i)=>`<button class="eps" data-i="${i}" title="Ajouter un point : ${esc(e)}"><small>${esc(e)}</small><b>${+S[i]||0}</b></button>`).join('');put('score')};
   const k=e=>{const t=e.target.closest('.eps');if(!t)return;const S=store.get('scores',[]),i=+t.dataset.i;for(let j=0;j<=i;j++)S[j]=+S[j]||0;S[i]++;store.set('scores',S);document.dispatchEvent(new Event('tbi-score'))};
   c.addEventListener('click',k);document.addEventListener('tbi-score',f);f();return{fin:()=>document.removeEventListener('tbi-score',f)}}};
 const cree=id=>{const[ic,nom]=EPN[base(id)],b=document.createElement('div');b.className='ep';b.dataset.ep=id;
  b.innerHTML=`<span class="epi" title="Afficher : ${nom}"><span class=ic-${ic}></span></span><span class="epc" title="Toucher : options · Glisser : déplacer"></span><span class="epo"></span>`;document.body.appendChild(b);EL[id]=b;
  b.classList.toggle('ep-m',!!(lire()[id]||{}).m);const m=b._m=MK[base(id)]($('.epc',b),b,id),O=$('.epo',b);
  [...(m.opt||[]).map(x=>[x[0],x[1],x[2],1]),['<span class=ic-maximize></span>',()=>agrandir(id),'Ouvrir en grand'],['<span class=ic-eye-off></span>',()=>mini(id,true),'Masquer (garder l\'icône)'],['<span class=ic-pin-off></span>',()=>retire(id),'Dépingler']].forEach(([h,f,t,reste])=>{const k=document.createElement('button');k.innerHTML=h;k.title=t||k.textContent;k.onclick=()=>{f();if(!b.isConnected)return;reste?ouvre(b):ferme(b)};O.appendChild(k)});
  drag(b,(dx,dy,s)=>{if(!b._mv&&Math.hypot(dx,dy)<7)return;b._mv=1;const[x,y]=pose(b,s.x+dx,s.y+dy);ecr(id,{x:x/innerWidth,y:y/innerHeight})},()=>{b._mv=0;return{x:b.offsetLeft,y:b.offsetTop}});
  b.addEventListener('click',e=>{if(e.target.closest('button')||b._mv)return;if(b.classList.contains('ep-m'))return mini(id,false);b.classList.contains('epo-on')?ferme(b):ouvre(b)});
  b.addEventListener('dblclick',e=>{e.stopPropagation();if(!e.target.closest('button')&&!b._mv){ferme(b);libre(id)}});
  b.style.opacity=opa()/100;put(id)};
 const mini=(id,m)=>{ecr(id,{m});EL[id].classList.toggle('ep-m',m);put(id)};
 const ajoute=id=>{ecr(id,{on:1,m:false,...(id.includes('~')&&!epOn(id)?{x:null,y:null}:{})});if(EL[id])detruit(id);cree(id);coches()};
 const detruit=id=>{const b=EL[id];if(!b)return;clearTimeout(b._t);b._m.fin();b.remove();delete EL[id]};
 const retire=id=>{ecr(id,{on:0});detruit(id);coches()};
 /* minuteur ouvert depuis son encadré : l'encadré s'efface, puis reprend l'état de la fenêtre à sa fermeture */
 const agrandir=id=>{if(base(id)!='minuteur'){const o=$$('#wins .win').find(w=>w._id==id&&!w.classList.contains('ed-anc')&&!w.classList.contains('mn'));if(o){o.style.zIndex=++zTop;return}openTool(id);return}
  const e=EL[id]._m.etat();detruit(id);const K='epmin'+id.slice(8),w=openTool('minuteur',{ep:e}),c=w._clean,g=()=>{if(w.isConnected)store.set(K,w._etat())};w._epk=id;addEventListener('pagehide',g);
  w._clean=()=>{const s=w._etat();c&&c();removeEventListener('pagehide',g);if(w._pris)return;if(epOn(id)&&!EL[id]){store.set(K,s);cree(id)}}};
 const epingle=(id,w)=>{if(id=='minuteur'){id=w._epk||mLibre();if(!id)return;store.set('epmin'+id.slice(8),w._etat())}if(id=='score')store.set('scores',w._etat());
  if(id=='tirage'){/* l'encadré lit le même journal */}
  w._pris=1;w._clean&&w._clean();w.remove();ajoute(id);document.dispatchEvent(new Event('tbi-score'))};
 addEventListener('pointerdown',e=>{Object.values(EL).forEach(b=>{if(!b.contains(e.target))ferme(b)})},true);
 /* Réglages : cocher les outils épinglés, opacité commune */
 const SP=$('#rsetp'),op0=$$('#rsetp .rlab').find(x=>x.querySelector('#rbopv')),h='<div class="rlab">Outils épinglés</div>'+Object.keys(EPN).map(id=>`<button data-o="ep:${id}" title="Petit encadré déplaçable">${EPN[id][1]}</button>`).join('')+'<div class="rlab">Opacité des outils épinglés <b id="rclkopv"></b></div><input type="range" id="rclkop" min="20" max="100" step="5" title="Opacité des outils épinglés">';
 op0?op0.insertAdjacentHTML('beforebegin',h):SP.insertAdjacentHTML('beforeend',h);
 const opa=()=>Math.min(100,Math.max(20,+store.get('clkop',100)||100)),r=$('#rclkop'),ap=()=>{r.value=opa();$('#rclkopv').textContent=opa()+' %';Object.values(EL).forEach(b=>b.style.opacity=opa()/100)};ap();r.oninput=()=>{store.set('clkop',+r.value);ap()};
 const tous=b=>Object.keys(lire()).filter(k=>base(k)==b&&epOn(k));
 const coches=()=>$$('#rsetp [data-o^="ep:"]').forEach(k=>k.classList.toggle('on',tous(k.dataset.o.slice(3)).length>0));
 const o=window._opt;window._opt=k=>{if(k&&k.startsWith('ep:')){const id=k.slice(3),L=tous(id);L.length?L.forEach(retire):ajoute(id);return}o(k);coches()};
 Object.keys(EPN).flatMap(tous).forEach(id=>{try{cree(id)}catch(e){console.warn('épingle',id,e)}});coches();
 addEventListener('resize',()=>Object.keys(EL).forEach(put));
 window._ep={epingle,retire,ajoute}}

/* 13-12 : tout clic ou toucher en dehors d'une bulle ouverte la ferme (le bouton qui l'ouvre garde son propre comportement) */
{const BUL=()=>[[menu,'#dock button[data-m],#rail button[data-m]'],[$('#rsetp'),'.rset'],[$('.pal',db),'.cur'],[$('.shp',db),'.shb'],[$('.gpp',db),'.geb']];
 const ferme=t=>BUL().forEach(([el,op])=>{if(!el||!el.classList.contains('open')||(t&&(el.contains(t)||t.closest(op))))return;el.classList.remove('open');if(el==menu)curM=null});
 addEventListener('pointerdown',e=>{if(e.target instanceof Element)ferme(e.target)},true);
 addEventListener('blur',()=>setTimeout(()=>{const a=document.activeElement;if(a&&/^(IFRAME|WEBVIEW)$/.test(a.tagName))ferme(null)},0))}
/* touche Échap */
addEventListener('keydown',e=>{if(e.key!='Escape')return;let done=false;const c=el=>{if(el&&el.classList.contains('open')){el.classList.remove('open');done=true}};
 c(menu);if(done)curM=null;c($('#rsetp'));c($('.pal',db));c($('.shp',db));if($('#ask')){$('#ask').remove();done=true}
 if(!done&&$('.tmo')){$('.tmo').remove();done=true}
 if(!done&&Z.z>1){zReset();done=true}if(done)e.preventDefault()});
/* 05-12 : tableau infini — option par fond (menu Fond), main, zoom, Recentrer / Tout voir. Encre en tuiles (monde), #ink = vue. */
{const T=1024,TL=new Map(),BB=new Map(),bd=$('#board'),B=document.body,dia=()=>B.classList.contains('diapo');
 const I={on:false,ox:0,oy:0,s:1,r:Math.max(1,devicePixelRatio||1),dirty:false,base:null,g:0,hand:false};window._INF=I;
 const flags=()=>store.get('infb',{})||{},bgk=()=>store.get('bg','blanc'),F0=['blanc','seyes','lignage','quad','points','vert','noir'],isOn=k=>{const v=flags()[k];return v==null?F0.includes(k):!!v},want=()=>isOn(bgk())&&!dia();
 const act=()=>I.on&&!dia()&&inkKey=='board';window._infA=act;
 const D=()=>cv._d||1,cl=v=>Math.max(.1,Math.min(3,v)),pix=()=>new Uint32Array(cx.getImageData(0,0,cv.width,cv.height).data.buffer);
 const tile=(i,j,mk)=>{const k=i+','+j;let t=TL.get(k);if(!t&&mk){t=document.createElement('canvas');t.width=t.height=T*I.r;t._i=i;t._j=j;TL.set(k,t)}return t};
 const any=(a,W,x0,y0,x1,y1)=>{for(let y=y0;y<y1;y++){const o=y*W;for(let x=x0;x<x1;x++)if(a[o+x])return true}return false};
 function cow(t){if(!t||!t._sh)return t;const t2=document.createElement('canvas');t2.width=t2.height=t.width;t2._i=t._i;t2._j=t._j;t2.getContext('2d').drawImage(t,0,0);TL.set(t._i+','+t._j,t2);return t2}
 function flush(){if(!I.on||(!I.dirty&&I.base))return;I.dirty=false;try{poseF()}catch(e){}
  const W=cv.width,H=cv.height,c=pix(),b=I.base;let x0=0,y0=0,x1=W,y1=H;
  if(b&&b.length==c.length){x0=W;y0=H;x1=-1;y1=-1;for(let y=0;y<H;y++){const o=y*W;let x=0;while(x<W&&c[o+x]===b[o+x])x++;if(x==W)continue;if(x<x0)x0=x;let e=W-1;while(c[o+e]===b[o+e])e--;if(e>x1)x1=e;if(y<y0)y0=y;y1=y}
   if(x1<0){I.base=c;return}x0=Math.max(0,x0-2);y0=Math.max(0,y0-2);x1=Math.min(W,x1+3);y1=Math.min(H,y1+3)}
  const d=D(),s=I.s,r=I.r,wx=p=>(p/d-I.ox)/s,wy=p=>(p/d-I.oy)/s,X0=wx(x0),Y0=wy(y0),X1=wx(x1),Y1=wy(y1),SX0=wx(0),SY0=wy(0),SX1=wx(W),SY1=wy(H);
  for(let j=Math.floor(Y0/T);j*T<Y1;j++)for(let i=Math.floor(X0/T);i*T<X1;i++){
   const ax=Math.max(X0,i*T),ay=Math.max(Y0,j*T),bx=Math.min(X1,(i+1)*T),by=Math.min(Y1,(j+1)*T);if(bx<=ax||by<=ay)continue;
   let t=cow(tile(i,j,false));if(!t){const px=v=>Math.round((v*s+I.ox)*d),py=v=>Math.round((v*s+I.oy)*d);if(!any(c,W,Math.max(0,px(ax)),Math.max(0,py(ay)),Math.min(W,px(bx)),Math.min(H,py(by))))continue;t=tile(i,j,true)}
   const n=T*r,tx0=Math.max(0,Math.floor((ax-i*T)*r),Math.ceil((SX0-i*T)*r)),ty0=Math.max(0,Math.floor((ay-j*T)*r),Math.ceil((SY0-j*T)*r)),tx1=Math.min(n,Math.ceil((bx-i*T)*r),Math.floor((SX1-i*T)*r)),ty1=Math.min(n,Math.ceil((by-j*T)*r),Math.floor((SY1-j*T)*r));if(tx1<=tx0||ty1<=ty0)continue;
   const g=t.getContext('2d');g.save();g.beginPath();g.rect(tx0,ty0,tx1-tx0,ty1-ty0);g.clip();g.clearRect(tx0,ty0,tx1-tx0,ty1-ty0);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
   g.drawImage(cv,(SX0-i*T)*r,(SY0-j*T)*r,W/d/s*r,H/d/s*r);g.restore();BB.delete(t)}
  I.base=c}
 function render(fast){const d=D(),W=cv.width,H=cv.height,k=I.s*d;cx.save();cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,W,H);cx.imageSmoothingEnabled=true;cx.imageSmoothingQuality=fast?'medium':'high';
  for(const t of TL.values()){const x=Math.round((t._i*T*I.s+I.ox)*d),y=Math.round((t._j*T*I.s+I.oy)*d),x2=Math.round(((t._i+1)*T*I.s+I.ox)*d),y2=Math.round(((t._j+1)*T*I.s+I.oy)*d);if(x2<0||y2<0||x>W||y>H)continue;cx.drawImage(t,x,y,x2-x,y2-y)}
  cx.restore();curRef=anchor();I.base=fast?null:pix()}
 const hclr=()=>{try{const h=hget();h.u=[];h.r=[]}catch(e){}};
 function bgSync(){const st=bd.style;if(bd.classList.contains('bg-img'))return;/* 14-12 : ne plus effacer l'image d'un fond illustré (photo de classe…) */['--u','background-position','background-repeat','background-image'].forEach(p=>st.removeProperty(p));if(!act()||bd.classList.contains('bg-img'))return;
  const u=(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--u'))||14)*I.s;if(u<4){st.setProperty('background-image','none','important');return}
  st.setProperty('--u',u+'px');const p=I.ox+'px '+I.oy+'px';if(bd.classList.contains('bg-seyes')){st.backgroundPosition=I.ox+'px 0,'+p+','+p+','+p;st.backgroundRepeat='no-repeat,repeat,repeat,repeat'}else st.backgroundPosition=p}
 const lbl=()=>{const b=$('#rnav .ipc');if(b){b.textContent=Math.round(I.s*100)+'%';b.classList.toggle('on',Math.abs(I.s-1)>.01)}$('#rnav [data-i="h"]')?.classList.toggle('on',I.hand);B.classList.toggle('ihand',I.hand)};
 function view(ox,oy,s,fast){if(!I.on)return;if(!I.g)flush();I.g=fast?1:0;const d=D();I.s=cl(s);I.ox=Math.round(ox*d)/d;I.oy=Math.round(oy*d)/d;render(fast);bgSync();lbl()}
 const zoomAt=(x,y,f,fast)=>{const s2=cl(I.s*f),k=s2/I.s;view(x-(x-I.ox)*k,y-(y-I.oy)*k,s2,fast)};
 const ctr=()=>[innerWidth/2,(innerHeight-50)/2];
 function tbb(t){if(BB.has(t))return BB.get(t);const n=t.width,a=new Uint32Array(t.getContext('2d').getImageData(0,0,n,n).data.buffer);let x0=n,y0=n,x1=-1,y1=-1;
  for(let y=0;y<n;y++){const o=y*n;let x=0;while(x<n&&!a[o+x])x++;if(x==n)continue;if(x<x0)x0=x;let e=n-1;while(!a[o+e])e--;if(e>x1)x1=e;if(y<y0)y0=y;y1=y}const v=x1<0?null:[x0,y0,x1+1,y1+1];BB.set(t,v);return v}
 const home=()=>view(0,0,1);
 function all(){flush();let X0=1/0,Y0=1/0,X1=-1/0,Y1=-1/0;for(const t of TL.values()){const b=tbb(t);if(!b)continue;const x=t._i*T,y=t._j*T;X0=Math.min(X0,x+b[0]/I.r);Y0=Math.min(Y0,y+b[1]/I.r);X1=Math.max(X1,x+b[2]/I.r);Y1=Math.max(Y1,y+b[3]/I.r)}
  if(X0==1/0)return home();const w=X1-X0,h=Y1-Y0,s=cl(Math.min((innerWidth-120)/w,(innerHeight-170)/h,1)),[cx0,cy0]=ctr();view(cx0-(X0+w/2)*s,cy0-(Y0+h/2)*s,s)}
 function hand(on){I.hand=!!on&&I.on;lbl()}
 function sync(swp){const w=want();
  if(w&&!I.on){I.on=true;I.ox=I.oy=0;I.s=1;I.base=null;I.dirty=true;I.g=0;flush();render();hclr()}
  else if(!w&&I.on&&!dia()){flush();I.ox=I.oy=0;I.s=1;render();hclr();I.on=false;I.hand=false}
  else if(w&&I.on&&swp)render();
  B.classList.toggle('inf',I.on&&!dia());bgSync();lbl()}
 const sw0=swapInk;swapInk=function(k){if(k==inkKey)return;if(inkKey=='board'&&I.on){I.g=0;flush()}sw0(k);if(k=='board')sync(true);else B.classList.remove('inf')};
 window._infRs=()=>{flush();const r=devicePixelRatio||1;cv.width=innerWidth*r;cv.height=innerHeight*r;cv.style.width=innerWidth+'px';cv.style.height=innerHeight+'px';cx.setTransform(r,0,0,r,0,0);cv._d=r;render();bgSync()};
 window._infS=()=>{const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;c.getContext('2d').drawImage(cv,0,0);const tl=new Map(TL);tl.forEach(t=>t._sh=1);return{c,ref:curRef,d:D(),inf:{ox:I.ox,oy:I.oy,s:I.s,tl}}};
 window._infP=e=>{const v=e.inf,o=[I.ox,I.oy,I.s];if(!I.on)return;I.g=0;TL.clear();v.tl.forEach((t,k)=>TL.set(k,t));I.ox=v.ox;I.oy=v.oy;I.s=v.s;const d=D();
  cx.save();cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cv.width,cv.height);cx.drawImage(e.c,0,0,e.c.width/e.d*d,e.c.height/e.d*d);cx.restore();
  I.base=null;I.dirty=true;flush();if(o[0]!=I.ox||o[1]!=I.oy||o[2]!=I.s){I.ox=o[0];I.oy=o[1];I.s=o[2];render()}else curRef=anchor();bgSync();lbl()};
 window._infSh=([x,y,r,c,w,a0=0,a1=2*Math.PI])=>{I.dirty=true;flush();const s=I.s,X=(x-I.ox)/s,Y=(y-I.oy)/s,Rw=r/s,lw=w/s,m=lw/2+2,vx0=-I.ox/s,vy0=-I.oy/s,vx1=(innerWidth-I.ox)/s,vy1=(innerHeight-I.oy)/s;
  if(X-Rw-m>=vx0&&Y-Rw-m>=vy0&&X+Rw+m<=vx1&&Y+Rw+m<=vy1)return;
  for(let j=Math.floor((Y-Rw-m)/T);j*T<Y+Rw+m;j++)for(let i=Math.floor((X-Rw-m)/T);i*T<X+Rw+m;i++){
   const cx0=Math.max(i*T,X-Rw-m),cy0=Math.max(j*T,Y-Rw-m),cx1=Math.min((i+1)*T,X+Rw+m),cy1=Math.min((j+1)*T,Y+Rw+m);
   const dx=Math.max(cx0-X,0,X-cx1),dy=Math.max(cy0-Y,0,Y-cy1);if(Math.hypot(dx,dy)>Rw+m)continue;
   const fx=Math.max(Math.abs(cx0-X),Math.abs(cx1-X)),fy=Math.max(Math.abs(cy0-Y),Math.abs(cy1-Y));if(Math.hypot(fx,fy)<Rw-m)continue;
   if(cx0>=vx0&&cy0>=vy0&&cx1<=vx1&&cy1<=vy1)continue;
   const t=cow(tile(i,j,true)),g=t.getContext('2d');g.save();g.setTransform(I.r,0,0,I.r,-i*T*I.r,-j*T*I.r);
   g.beginPath();g.rect(i*T,j*T,T,T);g.rect(vx0,vy0,vx1-vx0,vy1-vy0);g.clip('evenodd');
   g.strokeStyle=c;g.lineWidth=lw;g.lineCap=g.lineJoin='round';g.beginPath();g.arc(X,Y,Rw,a0,a1);g.stroke();g.restore();BB.delete(t)}};
 {const DT=new WeakSet(),bdel=BB.delete.bind(BB);BB.delete=t=>{DT.add(t);return bdel(t)};
  window._infDump=()=>{if(!act())return null;if(!I.g)flush();const tl=[];for(const[k,t]of TL){const d=DT.has(t);DT.delete(t);if(tbb(t))tl.push({k,t,d})}return{ox:I.ox,oy:I.oy,s:I.s,r:I.r,tl}};
  window._infLoad=(v,L)=>{if(!act())return false;if(!I.g)flush();I.g=0;for(const[k,b]of L){const[i,j]=k.split(',').map(Number),t=cow(tile(i,j,true)),g=t.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(b,0,0,t.width,t.height);BB.delete(t)}
   if(v){I.s=cl(v.s);I.ox=v.ox;I.oy=v.oy}render();bgSync();lbl();return true}}
 window._infClr=()=>{if(!act())return;TL.clear();BB.clear();I.base=null;I.dirty=true};
 window._infMB=()=>{const on=isOn(bgk());return `<button data-inf="1" class="infop${on?' on':''}" title="Tableau infini pour le fond choisi : main pour déplacer, zoom, Recentrer, Tout voir"><b><span class=ic-scan-eye></span></b>Tableau infini<small>pour ce fond : ${on?'oui':'non'}</small></button>`};
 window._infBg=()=>{sync();const b=$('#menu [data-inf]');if(b)b.outerHTML=window._infMB()};
 menu.addEventListener('click',e=>{const t=e.target.closest('[data-inf]');if(!t)return;const f=flags(),k=bgk();f[k]=isOn(k)?0:1;store.set('infb',f);sync();t.outerHTML=window._infMB();toast&&toast(f[k]?'Tableau infini activé pour ce fond':'Tableau infini désactivé pour ce fond')});
 menu.addEventListener('input',e=>{if(e.target.id=='usz')bgSync()});
 $$('#rnav [data-i]').forEach(b=>b.onclick=()=>{const v=b.dataset.i,[x,y]=ctr();if(v=='h')return hand(!I.hand);if(v=='c')return home();if(v=='a')return all();if(v=='0')return zoomAt(x,y,1/I.s);zoomAt(x,y,v=='+'?1.25:.8)});
 const pan=document.createElement('div');pan.id='infpan';pan.title='Main : glisser pour déplacer, pincer pour zoomer';B.appendChild(pan);
 {const P=new Map();let d0=0,c0=null;const two=()=>{const[a,b]=[...P.values()];return{d:Math.hypot(a.x-b.x,a.y-b.y),c:[(a.x+b.x)/2,(a.y+b.y)/2]}};
  const pd=e=>{if(!act())return;const el=e.currentTarget;P.set(e.pointerId,{x:e.clientX,y:e.clientY});try{el.setPointerCapture(e.pointerId)}catch(_){}el.classList.add('drag');if(P.size==2){const t=two();d0=t.d;c0=t.c}};
  const pm=e=>{const p=P.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
   if(P.size>=2){const t=two();if(d0>0&&c0){const s2=cl(I.s*t.d/d0),k=s2/I.s;view(t.c[0]-(c0[0]-I.ox)*k,t.c[1]-(c0[1]-I.oy)*k,s2,true)}d0=t.d;c0=t.c;return}
   if(dx||dy)view(I.ox+dx,I.oy+dy,I.s,true)};
  const up=e=>{if(!P.delete(e.pointerId))return;if(P.size<2)d0=0;if(!P.size){e.currentTarget.classList.remove('drag');if(I.g)view(I.ox,I.oy,I.s)}};
  [pan,bd].forEach(el=>{el.addEventListener('pointerdown',pd);el.addEventListener('pointermove',pm);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)})}
 addEventListener('wheel',e=>{if(!act()||!(e.target==cv||e.target==bd||e.target==pan))return;e.preventDefault();clearTimeout(I.wt);zoomAt(e.clientX,e.clientY,Math.exp(-e.deltaY*.0015),true);I.wt=setTimeout(()=>I.g&&view(I.ox,I.oy,I.s),200)},{passive:false});
 document.addEventListener('pointerdown',e=>{if(e.target==cv&&I.g){clearTimeout(I.wt);view(I.ox,I.oy,I.s)}},true);
 document.addEventListener('pointerup',e=>{if(act()&&e.target!=bd&&e.target!=pan&&!e.target.closest?.('#rnav'))I.dirty=true},true);
 addEventListener('keydown',()=>{if(act())I.dirty=true},true);
 db.addEventListener('click',e=>{if(e.target.closest('[data-mo]'))hand(false)});
 sync()}
/* 05-12 : sauvegarde automatique des annotations — une par diapo (pdf:<chemin>:<page>) + une pour le tableau (fond, tableau infini). IndexedDB + copie Outils TBI\Annotations (le plus récent gagne). */
{const AP='ann:',AIX='annidx',DFI='annotations.json',J30=30*864e5,on=()=>!!store.get('o_asav',true);
 let DB=null;const dbo=()=>DB||(DB=new Promise(res=>{try{const r=indexedDB.open('tbi',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>{const d=r.result;d.onversionchange=()=>{d.close();DB=null};res(d)};r.onerror=()=>{DB=null;res(null)}}catch(e){res(null)}}));
 const op=async(mode,fn)=>{const d=await dbo();if(!d)return null;return new Promise(res=>{try{const tx=d.transaction('kv',mode),q=fn(tx.objectStore('kv'));tx.oncomplete=()=>res(q&&q.result);tx.onerror=tx.onabort=()=>res(null)}catch(e){res(null)}})};
 const lidx=async()=>(await op('readonly',s=>s.get(AIX)))||{},lput=L=>op('readwrite',s=>s.put(L,AIX));
 const shs=t=>{let h=2166136261;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0).toString(36)};
 const fnm=k=>{if(k=='board')return'Tableau';if(k.startsWith('doc:')){const a=k.slice(4).split(':'),id=a.pop();return'Doc '+a.join(':').split(/[\\/]/).pop().replace(/[^\p{L}\p{N} ._-]+/gu,' ').trim().slice(0,70)+' - '+id+' - '+shs(k)}const m=k.match(/:(\d+)$/),n=k.replace(/^pdf:/,'').replace(/:\d+$/,'').split(/[\\/]/).pop().replace(/\.pdf$/i,'').replace(/[^\p{L}\p{N} ._-]+/gu,' ').trim().slice(0,80);return n+' - p'+(m?m[1]:'')+' - '+shs(k)};
 /* empreinte d'un canevas (détection des changements + vide) */
 const FP=document.createElement('canvas'),FG=FP.getContext('2d',{willReadFrequently:true});
 const fp=c=>{FP.width=512;FP.height=Math.max(1,Math.round(512*c.height/c.width));FG.clearRect(0,0,FP.width,FP.height);FG.imageSmoothingEnabled=true;FG.imageSmoothingQuality='low';FG.drawImage(c,0,0,FP.width,FP.height);const a=new Uint32Array(FG.getImageData(0,0,FP.width,FP.height).data.buffer);let h=2166136261,b=true;for(let i=0;i<a.length;i++){const v=a[i];if(v)b=false;h=Math.imul(h^v,16777619)}return{h:h>>>0,b}};
 const toB=(c,u)=>{if(u){try{const d=c.toDataURL('image/png'),x=atob(d.split(',')[1]),a=new Uint8Array(x.length);for(let i=0;i<x.length;i++)a[i]=x.charCodeAt(i);return Promise.resolve(new Blob([a],{type:'image/png'}))}catch(e){return Promise.resolve(null)}}return new Promise(r=>c.toBlob(r,'image/png'))};
 const b2u=b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.onerror=()=>r(null);f.readAsDataURL(b)});
 const u2b=async u=>{try{return await(await fetch(u)).blob()}catch(e){return null}};
 const TC=new WeakMap(),loaded=new Set(),sigs={};
 const bgNow=()=>store.get('bg','blanc'),infOn=()=>!!(window._infA&&window._infA());
 /* instantané de l'encre COMPLÈTE de la clé courante (zoom : canevas maître Z.M ; tableau infini : toutes les tuiles) */
 function snap(key){if(key!=inkKey)return null;const bg=key=='board'?bgNow():'';
  if(key=='board'&&infOn()){const v=window._infDump();if(!v)return null;const dd=v.tl.some(x=>x.d||!TC.has(x.t));
   return{b:!v.tl.length,sig:'i|'+bg+'|'+[v.ox,v.oy,v.s].map(n=>Math.round(n*100)/100)+'|'+v.tl.map(x=>x.k).sort()+'|'+(dd?Date.now():''),
    make:async u=>{const tl=[];for(const x of v.tl){let p=!x.d&&TC.get(x.t);if(!p){p=toB(x.t,u);TC.set(x.t,p)}tl.push([x.k,p])}const L=[];for(const[k,p]of tl){const b=await p;if(b)L.push([k,b])}return{kind:'i',bg,view:{ox:v.ox,oy:v.oy,s:v.s},r:v.r,tiles:L}}}}
  let src=cv,ref=curRef||anchor(),d=cv._d||1;if(Z.M){try{zSync()}catch(e){}src=Z.M;ref=Z.R0;d=Z.d0}
  const f=fp(src);return{b:f.b,sig:'c|'+bg+'|'+f.h,make:async u=>{const k=src==Z.M?Math.min(1,2*cv.width/src.width):1,c=document.createElement('canvas');c.width=Math.max(1,Math.round(src.width*k));c.height=Math.max(1,Math.round(src.height*k));const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(src,0,0,c.width,c.height);
   const blob=await toB(c,u);return blob?{kind:'c',bg,ref:{...ref},d:d*k,blob}:null}}}
 /* ---- dossier Drive : Outils TBI\Annotations ---- */
 let DC=null,DQ=Promise.resolve();const dq=f=>(DQ=DQ.then(f).catch(()=>{}));
 const ddir=async()=>{try{const h=await avDir(false);if(!h)return null;return await h.getDirectoryHandle('Annotations',{create:true})}catch(e){return null}};
 const dget=async fresh=>{if(!fresh&&DC&&Date.now()-DC.at<15e3)return DC;const d=await ddir();if(!d){DC=null;return null}let idx={};try{idx=JSON.parse(await(await(await d.getFileHandle(DFI)).getFile()).text())||{}}catch(e){}DC={d,idx,at:Date.now()};return DC};
 const dwf=async(d,n,v)=>{const w=await(await d.getFileHandle(n,{create:true})).createWritable();await w.write(v);await w.close()};
 const dread=async(D,di)=>{try{const o=JSON.parse(await(await(await D.d.getFileHandle(di.f+'.json')).getFile()).text());if(o.kind=='i'){const L=[];for(const[k,u]of o.tiles){const b=await u2b(u);if(b)L.push([k,b])}o.tiles=L}else{o.blob=await u2b(o.png);delete o.png}o.t=di.t;return o}catch(e){return null}};
 const dpush=key=>dq(async()=>{const D=await dget(true);if(!D)return;const L=await lidx(),li=L[key];if(!li)return;const di=D.idx[key];if(di&&di.t>=li.t){if(di.t==li.t&&!li.drv){li.drv=1;await lput(L)}return}
  const r=await op('readonly',s=>s.get(AP+key));if(!r)return;const o={key,t:li.t,kind:r.kind,bg:r.bg};if(r.kind=='i'){o.view=r.view;o.r=r.r;o.tiles=[];for(const[k,b]of r.tiles)o.tiles.push([k,await b2u(b)])}else{o.ref=r.ref;o.d=r.d;o.png=await b2u(r.blob)}
  const f=fnm(key);await dwf(D.d,f+'.json',JSON.stringify(o));D.idx[key]={t:li.t,f};await dwf(D.d,DFI,JSON.stringify(D.idx));const L2=await lidx();if(L2[key]&&L2[key].t==li.t){L2[key].drv=1;await lput(L2)}});
 const ddel=key=>dq(async()=>{const D=await dget(true);if(!D||!D.idx[key])return;const f=D.idx[key].f;delete D.idx[key];await dwf(D.d,DFI,JSON.stringify(D.idx));try{await D.d.removeEntry(f+'.json')}catch(e){}});
 async function ldel(key){await op('readwrite',s=>s.delete(AP+key));const L=await lidx();if(L[key]){delete L[key];await lput(L)}}
 /* ---- enregistrement ---- */
 let tm=null,dirty=false;
 async function save(key,u){if(!on()||!loaded.has(key))return;const S=snap(key);if(!S||sigs[key]===S.sig)return;sigs[key]=S.sig;
  if(S.b){await ldel(key);ddel(key);return}
  const p=S.make(u),t=Date.now(),r=await p;if(!r){sigs[key]=null;return}r.t=t;await op('readwrite',s=>s.put(r,AP+key));const L=await lidx();L[key]={t,drv:0};await lput(L);if(!u)setTimeout(()=>dpush(key),1500)}
 const later=(ms=3000)=>{dirty=true;clearTimeout(tm);tm=setTimeout(()=>{dirty=false;save(inkKey)},ms)};
 const now=u=>{clearTimeout(tm);if(dirty||u){dirty=false;return save(inkKey,u)}};
 /* ---- restauration ---- */
 const bmp=b=>createImageBitmap(b).catch(()=>null);
 const ready=async key=>{if(!/^(pdf|doc):/.test(key))return true;for(let i=0;i<80;i++){if(inkKey!=key)return false;if(!busy&&sc.style.visibility=='visible')return true;await new Promise(r=>setTimeout(r,50))}return inkKey==key};
 async function restore(key){if(!on()||loaded.has(key))return;
  const L=await lidx();let li=L[key],rec=li?await op('readonly',s=>s.get(AP+key)):null;
  const D=await dget();if(D){const di=D.idx[key];if(li&&li.drv&&!di){await ldel(key);rec=null}else if(di&&(!li||di.t>li.t)){const o=await dread(D,di);if(o){rec=o;const r2={...o};delete r2.key;await op('readwrite',s=>s.put(r2,AP+key));const L2=await lidx();L2[key]={t:di.t,drv:1};await lput(L2)}}}
  if(rec&&Date.now()-rec.t>J30)rec=null;
  let B=null,TL=null;if(rec){if(rec.kind=='i'){TL=[];for(const[k,b]of rec.tiles){const m=await bmp(b);if(m)TL.push([k,m])}}else B=await bmp(rec.blob)}
  if(!await ready(key)||inkKey!=key||loaded.has(key))return;
  if(rec){if(key=='board'&&rec.bg&&rec.bg!=bgNow()&&(fdGet(rec.bg)||['blanc','seyes','lignage','quad','points','vert','noir'].includes(rec.bg))){store.set('bg',rec.bg);applyBg(rec.bg);window._infBg&&window._infBg()}
   if(TL){if(!(window._infLoad&&window._infLoad(rec.view,TL))){const v=rec.view;for(const[k,m]of TL){const[i,j]=k.split(',').map(Number);cx.drawImage(m,i*1024*v.s+v.ox,j*1024*v.s+v.oy,1024*v.s,1024*v.s)}curRef=anchor()}}
   else if(B){if(Z.M){try{zSync()}catch(e){}const R=rec.ref,k=Z.R0.w/R.w,d=Z.d0,g=Z.M.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(B,(Z.R0.l-R.l*k)*d,(Z.R0.t-R.t*k)*d,B.width/rec.d*k*d,B.height/rec.d*k*d);zShow()}
    else{drawRef(B,rec.ref,rec.d);curRef=anchor();if(window._INF&&infOn())window._INF.dirty=true}}}
  loaded.add(key);const S=snap(key);sigs[key]=S?S.sig:null;if(dirty)later(800)}
 /* ---- branchements ---- */
 const sw1=swapInk;swapInk=function(k){if(k==inkKey)return;if(dirty){clearTimeout(tm);dirty=false;save(inkKey)}sw1(k);restore(k)};
 document.addEventListener('pointerup',e=>{if(on())later()},true);
 document.addEventListener('keyup',e=>{if(on()&&(e.ctrlKey||e.metaKey||e.key=='Delete'||e.key=='Backspace'))later()},true);
 new MutationObserver(()=>{if(on()&&inkKey=='board')later()}).observe($('#board'),{attributes:true,attributeFilter:['class']});
 addEventListener('pagehide',()=>now(true));document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='hidden')now(true)});
 /* ---- nettoyage > 30 jours + envoi des sauvegardes locales non copiées ---- */
 async function clean(){const L=await lidx(),lim=Date.now()-J30;let ch=false;for(const k in L)if(L[k].t<lim){await op('readwrite',s=>s.delete(AP+k));delete L[k];ch=true}if(ch)await lput(L);
  const D=await dget(true);if(!D)return;let dch=false;for(const k in D.idx)if(D.idx[k].t<lim){try{await D.d.removeEntry(D.idx[k].f+'.json')}catch(e){}delete D.idx[k];dch=true}if(dch)await dq(()=>dwf(D.d,DFI,JSON.stringify(D.idx)));
  for(const k in L){if(L[k].drv&&!D.idx[k]&&!loaded.has(k)){await ldel(k)}else if(!L[k].drv)dpush(k)}}
 setTimeout(clean,4000);setInterval(clean,6*3600e3);
 /* ---- Réglages : interrupteur + effacer ---- */
 {const SP=$('#rsetp'),op0=$$('#rsetp .rlab').find(x=>x.querySelector('#rbopv'));const h='<div class="rlab">Annotations</div><button data-o="asav" title="Enregistre les annotations de chaque diapo et du tableau, et les restaure à la réouverture">Sauvegarde auto</button><button id="anclr" title="Efface l\'encre et sa sauvegarde"><span class=ic-pen-off></span><span class="anl">Effacer les annotations de cette diapo</span></button>';
  op0?op0.insertAdjacentHTML('beforebegin',h):SP.insertAdjacentHTML('beforeend',h);window._opt();
  const bt=$('#anclr'),lb=()=>{$('.anl',bt).textContent=inkKey=='board'?'Effacer les annotations du tableau':'Effacer les annotations de cette diapo'};lb();
  new MutationObserver(lb).observe(SP,{attributes:true,attributeFilter:['class']});
  $('[data-o="asav"]',SP).addEventListener('click',()=>setTimeout(()=>{if(on()){toast('<span class=ic-check></span> Sauvegarde auto activée');restore(inkKey)}else toast('Sauvegarde auto désactivée')}));
  bt.addEventListener('click',e=>{e.stopPropagation();const key=inkKey;askYes(bt,inkKey=='board'?'Effacer les annotations du tableau ?':'Effacer les annotations de cette diapo ?',async()=>{try{poseF()}catch(e){}if(!(window._zFull&&window._zFull()))pushH();cx.save();cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cv.width,cv.height);cx.restore();window._infClr&&window._infClr();
   clearTimeout(tm);dirty=false;sigs[key]=null;loaded.add(key);await ldel(key);ddel(key);const S=snap(key);sigs[key]=S?S.sig:null;toast('<span class=ic-pen-off></span> Annotations effacées')})})}
 window._ann={save:k=>save(k||inkKey),now:()=>now(true),restore,loaded,lidx};
 restore(inkKey)}


/* 07-12 : importer la classe (liste collée depuis un tableur, gardée dans ce navigateur) */
{T('classe',{t:'Ma classe',i:'<span class=ic-users></span>',c:'cl',w:640,h:600,init(b){
 b.innerHTML=`<div class="clh">Dans votre tableur, sélectionnez la colonne des prénoms (ou tout le tableau avec sa ligne d'en-tête « Prénom »), copiez, puis collez ici. La liste reste enregistrée dans ce navigateur.</div><textarea class="ta clt" rows="9" placeholder="Collez ici (Ctrl + V)"></textarea><div class="clp"></div><div class="row"><button class="pri ok"><span class=ic-check></span> Importer</button><button class="pst"><span class=ic-clipboard-paste></span> Coller</button><button class="clr"><span class=ic-trash-2></span> Vider la liste</button></div><div class="clc"></div>`;
 const ta=$('.clt',b),pv=$('.clp',b),cu=$('.clc',b);
 /* 15-12 lot B : liste modifiable à l'unité (renommer, retirer, ajouter) */
 const sv=(L,msg)=>{store.set('eleves',L.length?L.join('\n'):' ');store.set('elt',Date.now());elSync(true);upd();msg&&toast(msg)};
 const absMap=f=>{const a=store.get('abs',null);if(a&&a.d==today()){a.l=f(a.l||[]);store.set('abs',a)}};
 const upd=()=>{const E=eleves();cu.innerHTML=`<b>${E.length?`Liste actuelle : ${E.length} élève${E.length>1?'s':''}`:'Aucune liste enregistrée.'}</b>${E.length?' <span class="cle-h">Touchez un prénom pour le corriger.</span>':''}<div class="cle">${E.map((n,i)=>`<div class="cle-r"><input class="cle-n" data-i="${i}" value="${esc(n)}" aria-label="Prénom" autocomplete="off" spellcheck="false"><button class="cle-x" data-i="${i}" title="Retirer ${esc(n)}"><span class=ic-x></span></button></div>`).join('')}</div><div class="cle-a"><input class="cle-ni" placeholder="Prénom à ajouter" autocomplete="off" spellcheck="false"><button class="cle-ab"><span class=ic-plus></span> Ajouter</button></div>`;const t=$('#clnb');t&&(t.textContent=E.length?'('+E.length+')':'')};
 const add=()=>{const ni=$('.cle-ni',cu),v=ni.value.replace(/\s+/g,' ').trim();if(!v)return ni.focus();const L=eleves();if(L.some(n=>n.toLowerCase()==v.toLowerCase()))return toast(v+' est déjà dans la liste');L.push(v);sv(L,'<span class=ic-check></span> '+esc(v)+' ajouté(e)');$('.cle-ni',cu).focus()};
 cu.addEventListener('change',e=>{const t=e.target;if(!t.classList.contains('cle-n'))return;const L=eleves(),i=+t.dataset.i,o=L[i],v=t.value.replace(/\s+/g,' ').trim();if(o==null)return upd();
  if(!v||v==o){t.value=o;return}if(L.some((n,j)=>j!=i&&n.toLowerCase()==v.toLowerCase())){t.value=o;return toast(v+' est déjà dans la liste')}
  L[i]=v;absMap(l=>l.map(n=>n==o?v:n));TIR.renomme(o,v);MET.renomme(o,v);ATL.renomme(o,v);PLC.renomme(o,v);APP.renomme(o,v);sv(L,'<span class=ic-check></span> '+esc(o)+' → '+esc(v))});
 cu.addEventListener('keydown',e=>{if(e.key!='Enter')return;if(e.target.classList.contains('cle-ni')){e.preventDefault();add()}else if(e.target.classList.contains('cle-n')){e.preventDefault();e.target.blur()}});
 cu.addEventListener('click',e=>{const x=e.target.closest('.cle-x');if(x){const L=eleves(),i=+x.dataset.i,o=L[i];if(o==null)return;askYes(x,'Retirer '+esc(o)+' ?',()=>{const L2=eleves(),j=L2.indexOf(o);if(j<0)return;L2.splice(j,1);absMap(l=>l.filter(n=>n!=o));sv(L2,esc(o)+' retiré(e)')});return}if(e.target.closest('.cle-ab'))add()});
 const prev=()=>{const P=elParse(ta.value);pv.innerHTML=ta.value.trim()?(P.length?`${P.length} prénom${P.length>1?'s':''} reconnu${P.length>1?'s':''} : ${P.map(esc).join(' · ')}`:'Aucun prénom reconnu'):''};
 ta.oninput=prev;
 $('.pst',b).onclick=async()=>{try{ta.value=await navigator.clipboard.readText();prev()}catch(e){ta.focus();toast('Faites Ctrl + V dans la zone')}};
 $('.ok',b).onclick=()=>{const P=elParse(ta.value);if(!P.length)return toast('Aucun prénom reconnu');store.set('eleves',P.join('\n'));store.set('abs',{d:today(),l:[]});store.set('elt',Date.now());elSync(true);ta.value='';prev();upd();toast('<span class=ic-check></span> '+P.length+' élèves importés')};
 const cl=$('.clr',b);cl.onclick=()=>askYes(cl,'Vider la liste des élèves ?',()=>{store.set('eleves',' ');store.set('abs',{d:today(),l:[]});store.set('elt',Date.now());elSync(true);upd()});
 upd()}});
 const SP=$('#rsetp'),an=$$('#rsetp .rlab').find(x=>x.textContent.trim()=='Annotations')||$$('#rsetp .rlab').find(x=>x.querySelector('#rbopv'));
 const h='<div class="rlab">Classe <b id="clnb"></b></div><button id="clImp" title="Coller la liste des élèves copiée depuis un tableur"><span class=ic-users></span> Importer la classe</button><div class="rlab">Zone de vacances</div><div id="rzon"></div><div class="rzt"></div>';
 an?an.insertAdjacentHTML('beforebegin',h):SP.insertAdjacentHTML('beforeend',h);
 {const z=()=>{$('#rzon').innerHTML=zonB();$('.rzt',SP).textContent=TIR.choisie()?ZON[TIR.zone()]:'À choisir : sert au tirage et aux métiers'};z();document.addEventListener('tbi-tir',z)}
 $('#clImp').onclick=()=>{SP.classList.remove('open');openTool('classe')};
 {const n=eleves().length;$('#clnb').textContent=n?'('+n+')':''}}


/* 11-12 : exporter / importer les réglages (localStorage) — sert aussi au passage vers l'application */
{const RF='Réglages TBI.json';
 const dump=()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);o[k]=localStorage.getItem(k)}return JSON.stringify({t:Date.now(),ls:o})};
 $('#rExp').onclick=async()=>{const txt=dump();try{const h=await avDir(true);if(h){const w=await(await h.getFileHandle(RF,{create:true})).createWritable();await w.write(txt);await w.close();return toast('<span class=ic-download></span> Réglages enregistrés dans le dossier de données › '+RF)}}catch(e){}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'application/json'}));a.download=RF;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3);toast('Réglages téléchargés : place le fichier dans le dossier de données de l\'outil')};
 const inp=document.createElement('input');inp.type='file';inp.accept='.json,application/json';inp.hidden=true;document.body.appendChild(inp);
 $('#rImp').onclick=e=>askYes(e.currentTarget,'Remplacer les réglages actuels par ceux d\'un fichier ?',()=>inp.click());
 inp.onchange=async()=>{const f=inp.files[0];inp.value='';if(!f)return;try{const o=JSON.parse(await f.text());if(!o||!o.ls)throw 0;localStorage.clear();for(const k in o.ls)localStorage.setItem(k,o.ls[k]);toast('Réglages importés');setTimeout(()=>location.reload(),700)}catch(e){toast('Fichier de réglages illisible')}}}

/* 14-12 : fonds de l'utilisateur — dossier de données › Fonds › Coloriages / Paysages (nom du fichier = nom du fond) */
(async()=>{try{const h=await avDir(false);if(!h)return;const F=await h.getDirectoryHandle('Fonds',{create:true}),EX=/\.(png|jpe?g|webp|gif|svg|bmp|avif)$/i;
 for(const[l,sub,mode,ic]of[['c','Coloriages','contain','brush'],['p','Paysages','cover','image']]){let d;try{d=await F.getDirectoryHandle(sub,{create:true})}catch(e){continue}const L=[];
  for await(const[nm,fh]of d.entries())if(fh.kind=='file'&&EX.test(nm))L.push([nm,fh]);L.sort((a,b)=>a[0].localeCompare(b[0],'fr',{numeric:true}));
  for(const[nm,fh]of L){try{const k='fx:'+l+':'+nm;FD2[k]=[URL.createObjectURL(await fh.getFile()),mode,'u'];FD2L[l].push([k,`<span class=ic-${ic}></span> `+esc(nm.replace(/\.[^.]+$/,''))])}catch(e){}}}
 const bg=store.get('bg','blanc');if(String(bg).startsWith('fx:')){if(!FD2[bg])store.set('bg','blanc');applyBg(FD2[bg]?bg:'blanc')}
}catch(e){console.warn('Fonds',e)}})();
/* 12-12 : données perso — Perso.json dans le dossier de données (jamais publié, gardé par les mises à jour) :
   {eleves:[…], avent:[…] (prénoms du calendrier de l'Avent), liens:[{t,i,u}], fd:{clé:{f:[SVG,'cover'|'contain'],t:'libellé',l:'c'|'p'}}} */
(async()=>{try{const h=await avDir(false);if(!h)return;let t;try{t=await(await(await h.getFileHandle('Perso.json')).getFile()).text()}catch(e){return}
 const p=JSON.parse(t);if(JSON.stringify(p)==JSON.stringify(store.get('perso',null)))return;store.set('perso',p);
 if(p.eleves&&!store.get('eleves',''))store.set('eleves',[].concat(p.eleves).join('\n'));
 toast('Données personnelles chargées');setTimeout(()=>location.reload(),900)}catch(e){console.warn('Perso.json',e)}})();

/* 13-12 : accès pour code/documents.js (mode Documents) — ouvrir une source de pages à la place du PDF */
window.__tbi={toast,askYes,store,idb,esc,drag,outils:()=>({TOOLS,MENU}),ouvrirOutil:openTool,
 ouvrirSrc(o,key){pdf=o;cur=key;busy=false;document.body.classList.add('xpdf');warn('');smsg('');pg=Math.max(1,Math.min(o.numPages,(store.get('pos',{})[key])||1));if(document.body.classList.contains('diapo'))show();else setDiapo(true)},
 page(n){if(!pdf)return;pg=Math.max(1,Math.min(pdf.numPages,n));show()},
 etat:()=>({pdf,cur,pg}),redessiner(){if(pdf){busy=false;show()}}};

/* 15-12 lot H : changement de résolution → fenêtres ramenées dans l'écran */
addEventListener('resize',()=>{clearTimeout(window._rzw);window._rzw=setTimeout(()=>{const FR=freeR();$$('#wins .win').forEach(w=>{if(w.classList.contains('max')||w.classList.contains('mn'))return;
 const W=Math.min(w.offsetWidth,FR.r-FR.l-12),H=Math.min(w.offsetHeight,FR.b-FR.t-12);w.style.width=W+'px';w.style.height=H+'px';
 w.style.left=Math.max(FR.l,Math.min(w.offsetLeft,FR.r-W-6))+'px';w.style.top=Math.max(FR.t,Math.min(w.offsetTop,FR.b-H-6))+'px'})},200)});

/* 15-12 lot H, 16-12 : avertissement si l'affichage sort des cibles (1920×1080 à 100 % ou 125 %, 1280×800 à 100 %) */
{const chk=()=>{if(store.get('resok',0))return;const d=window.devicePixelRatio||1,w=Math.round(screen.width*d),h=Math.round(screen.height*d),ok=(Math.abs(d-1)<.01&&((w==1920&&h==1080)||(w==1280&&h==800)))||(Math.abs(d-1.25)<.01&&w==1920&&h==1080);
 let e=document.getElementById('resw');if(ok){e&&e.remove();return}if(e)return;
 e=document.createElement('div');e.id='resw';
 e.innerHTML=`<span class=ic-triangle-alert></span><div><b>Affichage non prévu : ${w} × ${h}, mise à l'échelle ${Math.round(d*100)} %</b><br><small>L'outil est réglé pour 1920 × 1080 (mise à l'échelle 100 % ou 125 %) et 1280 × 800 (100 %). Windows : clic droit sur le bureau › Paramètres d'affichage › choisir l'écran du TBI › Résolution : 1920 × 1080 (Échelle 100 % ou 125 %) ou 1280 × 800 (Échelle 100 %).</small></div><button data-r="1" title="Ne plus afficher">Ne plus afficher</button><button data-r="0" title="Fermer"><span class=ic-x></span></button>`;
 e.onclick=ev=>{const b=ev.target.closest('button');if(!b)return;if(b.dataset.r=='1')store.set('resok',1);e.remove()};document.body.appendChild(e)};
 setTimeout(chk,1500);matchMedia('(resolution: 1dppx)').addEventListener?.('change',chk);addEventListener('resize',()=>{clearTimeout(window._rsw);window._rsw=setTimeout(chk,800)})}

/* 15-12 lot A : base commune non modifiable + masquage (outils, jeux, thèmes de quiz) + extensions personnelles.
   Extensions = fichiers JSON (format tbi-extension v1) : dossier de données › Extensions (référence si accessible) + copie IndexedDB 'exts' (objets bruts).
   Outils/jeux : iframe sandbox="allow-scripts" (origine opaque, CSP sans réseau), API tbi.lire/enregistrer/message par postMessage. Guide : extensions/ du dépôt. */
{const QDX=window._QD||[],XK='exts',XD='Extensions',XMAX=2e6,PROMPT="Tu crées une extension pour « Tableau TBI », une application de classe affichée en plein écran au tableau interactif (école élémentaire, CP au CM2). Les élèves lisent l'écran de loin (jusqu'à 7 m). La personne qui te parle est enseignante, pas informaticienne : elle ne corrigera pas le code elle-même.\n\nRÉPONSE ATTENDUE\n- Si tu peux créer des fichiers, crée un fichier <id>.json contenant uniquement le JSON. Sinon, donne le JSON complet dans UN SEUL bloc de code json, jamais coupé (« … », « reste identique » interdits).\n- Après le code, écris seulement : « Copiez toute cette réponse, puis dans Tableau TBI : Créer une extension › étape 2 › Coller. »\n- Ne pose aucune question sauf si la demande est vraiment impossible à comprendre : fais des choix raisonnables.\n- Si on te demande une modification plus tard : redonne TOUJOURS le JSON complet, avec le même « id », en respectant toutes les règles de ce message.\n\nFORMAT\n{\"format\":\"tbi-extension\",\"version\":1,\"id\":\"mots-en-minuscules-et-tirets\",\"nom\":\"…\",\"auteur\":\"Enseignant\",\"description\":\"…\",\"type\":\"outil\" | \"jeu\" | \"quiz\" | \"couleurs\", …}\n« auteur » = le nom donné par l'enseignant, sinon \"Enseignant\" (jamais le nom d'une IA).\n\nTYPE \"outil\" ou \"jeu\"\nChamps : \"titre\", \"icone\" (SVG 24×24 en traits, style lucide.dev : fill=\"none\" stroke=\"#000\" stroke-width=\"2\"), \"menu\" (\"classe\", \"francais\", \"maths\" ou \"monde\" ; inutile pour un jeu ; l'enseignant pourra le changer), \"largeur\": 900, \"hauteur\": 620, \"html\", \"css\", \"js\".\n\n1. Écriture du code (cause n° 1 des pages blanches)\n- Dans le \"js\", tous les textes sont entre apostrophes droites '…'. À l'intérieur d'un texte, l'apostrophe française s'écrit TOUJOURS ’ (typographique) : 'l’arbre', 'jusqu’à', 'aujourd’hui'. Une apostrophe droite dans un texte casse tout. Même règle dans \"html\".\n- JSON : guillemets \" écrits \\\" et barres obliques inverses écrites \\\\ dans html, css et js ; retours à la ligne écrits \\n ; aucune virgule en trop.\n- JavaScript simple, dans (function(){ 'use strict'; … })(); pas de bibliothèque, pas de réseau, pas d'image en ligne, pas de localStorage, pas d'alert() ni de pop-up.\n- Un seul objet d'état et UNE fonction render() qui reconstruit tout l'affichage à partir de cet état (app.innerHTML = …). Un seul écouteur 'click' sur le conteneur principal (délégation avec e.target.closest('[data-action]')). Rien ne doit casser si on clique vite, deux fois, ou dans un ordre inattendu.\n- Déplacer des objets (mots, nombres, étiquettes, images) : le glisser-déposer est OBLIGATOIRE dès que l'idée parle de replacer, remettre dans l'ordre, ranger, trier, classer ou manipuler. Ne l'écris pas toi-même, l'application le fournit : mets data-glisse=\"<identifiant>\" sur chaque objet déplaçable et data-depot=\"<nom de zone>\" sur chaque zone où on peut le poser (y compris la zone de départ), puis appelle UNE seule fois au démarrage :\n  tbi.glisser(function(id, zone, position){ /* id = texte de data-glisse, zone = texte de data-depot, position = rang d'insertion dans la zone (0 = au début) */ …mettre à jour l'état… ; render(); });\n  L'objet suit le doigt, la zone survolée s'entoure, et l'ordre dans une même zone peut être changé. Le simple toucher reste géré par ton écouteur 'click' (toucher un objet = le poser à la fin de la zone suivante ; le toucher à nouveau = le renvoyer). N'utilise jamais draggable, dragstart ni pointerdown pour déplacer.\n- Données gardées : tbi.lire() (objet, {} au départ), tbi.enregistrer(objet) (200 Ko max). Bulle d'information : tbi.message(\"texte\").\n\n2. Mise en page : utilise la structure fournie (déjà stylée par l'application, ne la redéfinis pas)\n<div class=\"tbi-app\">\n  <header class=\"tbi-haut\"> titre (class=\"tbi-titre\") + choix du niveau </header>\n  <main class=\"tbi-centre\"> consigne + zones de travail (class=\"tbi-zone\") </main>\n  <footer class=\"tbi-bas\"> boutons d'action (class=\"tbi-bt\", le principal en \"tbi-bt pr\") </footer>\n</div>\n- .tbi-app occupe exactement la fenêtre : le haut et la barre de boutons du bas restent TOUJOURS visibles ; seul le centre s'adapte. Ne mets aucun bouton en dehors de .tbi-haut et .tbi-bas, et pas plus de 5 boutons dans .tbi-bas (6 au plus).\n- Tailles déjà prévues, à utiliser au lieu de nombres : var(--txt) texte courant, var(--big) éléments manipulés (mots, nombres, étiquettes), var(--small) textes secondaires (jamais pour une consigne), var(--btn) hauteur minimale d'un bouton, var(--gap) espacements. N'écris aucune taille de police en px, em ou rem, et rien de plus petit que var(--small).\n- Ne redéfinis jamais .tbi-app, .tbi-haut, .tbi-centre, .tbi-bas, .tbi-bt, .tbi-zone ni .tbi-panneau dans le css (ajoute tes propres classes à côté).\n- Classes prêtes : .tbi-bt.on (bouton choisi, ex. niveau actif), .tbi-ok (juste : fond vert + bordure), .tbi-ko (faux : fond rouge + bordure en tirets), .tbi-panneau (aide ou consigne en pleine fenêtre : <div class=\"tbi-panneau\"><h2>…</h2><div>…</div><button class=\"tbi-bt pr\" data-action=\"fermer\">Fermer</button></div>).\n- Zones de travail : display:flex ou grid avec min-height:0 et min-width:0 ; grilles en repeat(n, minmax(0,1fr)) ; flex-wrap:wrap pour les étiquettes. Rien ne doit sortir de la fenêtre ni passer sous un autre élément, et pas de barre de défilement : la fenêtre va de 600×400 à 1900×1000 px (écrans 1920×1080, 1536×864 et 1280×800).\n- Une étiquette à manipuler fait au moins var(--btn) de haut, texte en var(--big).\n- Style : fond clair, contraste fort, pas d'emoji (pictogrammes SVG en traits ou mots), jamais une information donnée par la seule couleur (ajoute un mot ou un symbole : « juste », « à revoir », ✓, ✗).\n\n3. Contenus\n- En français, adaptés à l'âge, au moins 10 par niveau, vérifiés un par un (orthographe, accords, ponctuation, sens, niveau des programmes).\n- Bouton Aide ou consigne : ouvre un .tbi-panneau rédigé pour des élèves (phrases courtes, exemples).\n\nTYPE \"quiz\"\n\"theme\":{\"nom\":\"…\",\"couleur\":\"#rrggbb\",\"mode\":\"sco\" (scolaire) ou \"cg\" (culture générale)} et \"questions\":[{\"type\":\"QCM\",\"question\":\"…\",\"reponses\":[\"…\",\"…\",\"…\",\"…\"],\"bonne\":\"…\",\"difficulte\":1-3,\"periode\":1-5,\"niveau\":\"CM2\"} ou {\"type\":\"court\",\"question\":\"…\",\"bonne\":\"…\",…}]. \"niveau\" : CP, CE1, CE2, CM1 ou CM2. 4 réponses différentes par QCM, la bonne en fait partie (écrite exactement pareil), distracteurs plausibles. Image facultative : \"image\":\"<svg …>…</svg>\" (SVG simple, sans lien Internet). Au moins 15 questions.\n\nTYPE \"couleurs\" (thème de toute l'application)\n\"sombre\": true ou false et \"couleurs\":{\"accent\":\"#rrggbb\",\"fenetre\":\"#rrggbb\",\"texte\":\"#rrggbb\",\"tableau\":\"#rrggbb\"} (accent = boutons et sélections ; fenetre = fond des fenêtres et menus ; texte = contraste d'au moins 7 avec fenetre ; tableau = fond uni, toujours clair). Pas de couleur fluo ni pastel pour l'accent.\n\nFACULTATIF : \"visite\":[{\"titre\":\"…\",\"texte\":\"…\"}] (1 à 6 étapes, titre ≤ 60 caractères, texte ≤ 300) pour la visite guidée.\n\nAVANT DE LIVRER, relis en silence :\n- chaque texte du js : aucune apostrophe droite à l'intérieur (cherche « l' », « d' », « qu' », « n' », « s' », « j' », « c' » : ils doivent tous être en ’) ;\n- le JSON se lit sans erreur ; chaque id ou data-action utilisé dans le js existe dans le html produit ;\n- si des objets se déplacent : tbi.glisser est appelé, chaque objet a data-glisse et chaque zone data-depot ;\n- tu as « joué » chaque bouton dans ta tête : au départ, deux fois de suite, après Solution, après Recommencer, niveau changé en cours de partie, glisser puis toucher ;\n- aucune taille de police écrite en px, em ou rem ; tous les boutons sont dans .tbi-haut ou .tbi-bas ;\n- chaque contenu est exact et au niveau.\n\nMON IDÉE :\n",
 MQ=()=>Object.assign({o:[],q:[]},store.get('masque',{})),OFF=()=>store.get('extoff',[]),
 ID=/^[a-z0-9][a-z0-9-]{1,39}$/,HEX=/^#[0-9a-f]{6}$/i,MEN={classe:'cl',francais:'fr','français':'fr',maths:'ma',monde:'md',jeux:'jx'},RANG=[['cl','classe','Classe'],['fr','francais','Français'],['ma','maths','Maths'],['md','monde','Monde et arts'],['jx','jeux','Jeux']],RN=k=>(RANG.find(r=>r[0]==k)||RANG[0])[2];
 let RAW=[],EX=[],ERR=[],ready=false;
 window._mvis=id=>!!TOOLS[id]&&!MQ().o.includes(id);window._masq={q:k=>MQ().q.includes(k)};
 const hasIc=n=>{if(!/^[a-z0-9-]{1,40}$/.test(n||''))return false;const s=document.createElement('span');s.className='ic-'+n;s.style.display='none';document.body.appendChild(s);const v=getComputedStyle(s).getPropertyValue('--m');s.remove();return!!v.trim()};
 const icH=x=>x.icone.startsWith('data:')?`<span class=ic-xt style="${esc('--m:url("'+x.icone+'")')}"></span>`:`<span class=ic-${x.icone}></span>`;
 const txt=(v,n)=>{v=String(v==null?'':v).trim();if(!v||v.length>n)throw 0;return v};
 function vq(q,i,eid,tn){if(!q||typeof q!='object')throw 0;const ty=q.type=='court'?'court':q.type=='QCM'?'QCM':(Array.isArray(q.reponses)&&q.reponses.length>1?'QCM':'court');
  const r={id:'x:'+eid+':'+(q.id!=null?String(q.id).slice(0,30):i),niveau:String(q.niveau||'CM2').slice(0,10),domaine:tn,periode:Math.min(5,Math.max(1,Math.round(+q.periode)||1)),difficulte:Math.min(3,Math.max(1,Math.round(+q.difficulte)||1)),type:ty,question:txt(q.question,400),bonne:txt(q.bonne,120),reponses:[],_x:eid};
  if(ty=='QCM'){const R=(Array.isArray(q.reponses)?q.reponses:[]).map(v=>txt(v,120));if(R.length<2||R.length>6||new Set(R).size!=R.length||!R.includes(r.bonne))throw 0;r.reponses=R}
  if(q.image!=null&&q.image!==''){const v=String(q.image).trim();if(/^<svg[\s>]/i.test(v)&&v.length<2e5)r.image='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(v);else if(/^data:image\/(png|jpeg|webp|gif|svg\+xml)[;,]/.test(v)&&v.length<4e5)r.image=v;else throw 0}
  return r}
 function valide(o){const E=m=>{throw new Error(m)};
  if(!o||typeof o!='object'||Array.isArray(o))E('le fichier ne contient pas un objet JSON');
  if(o.format=='tbi-extensions')E('fichier d\'export (plusieurs extensions) : passez par « Importer »');
  if(o.format!='tbi-extension')E('« format » doit valoir "tbi-extension"');
  if(o.version!=1)E('« version » doit valoir 1');
  if(!ID.test(o.id||''))E('« id » invalide (2 à 40 caractères : minuscules, chiffres, tirets)');
  const nom=String(o.nom||'').trim();if(!nom||nom.length>60)E('« nom » manquant ou trop long (60 caractères au plus)');
  const x={id:o.id,nom,auteur:String(o.auteur||'').slice(0,60),description:String(o.description||'').slice(0,300),type:o.type};
  if(o.type=='quiz'){const t=o.theme&&typeof o.theme=='object'?o.theme:{},tn=String(t.nom||nom).trim().slice(0,50);
   if(t.couleur!=null&&!HEX.test(t.couleur))E('« theme.couleur » doit être une couleur #rrggbb');
   if(!Array.isArray(o.questions)||!o.questions.length)E('« questions » doit être une liste non vide');
   const Q=[],ids=new Set();let bad=0;o.questions.forEach((q,i)=>{try{const r=vq(q,i,x.id,tn);if(ids.has(r.id))r.id+='-'+i;ids.add(r.id);Q.push(r)}catch(e){bad++}});
   if(!Q.length)E('aucune question valide (question, bonne, et pour un QCM 2 à 6 réponses différentes contenant la bonne)');
   Object.assign(x,{theme:{nom:tn,couleur:t.couleur||'#5c6bc0',mode:t.mode=='cg'?'cg':'sco'},questions:Q,bad})}
  else if(o.type=='outil'||o.type=='jeu'){const L=k=>o[k]==null?'':typeof o[k]=='string'?o[k]:E('« '+k+' » doit être du texte');
   const html=L('html'),css=L('css'),js=L('js');if(!html.trim()&&!js.trim())E('il faut au moins « html » ou « js »');
   const ic=String(o.icone||'').trim(),icone=/^<svg[\s>]/i.test(ic)&&ic.length<2e4?'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(ic):hasIc(ic)?ic:'puzzle';
   Object.assign(x,{titre:String(o.titre||nom).trim().slice(0,40),icone,menu:o.type=='jeu'?'jx':(MEN[String(o.menu||'classe').toLowerCase()]||'cl'),
    largeur:Math.min(1800,Math.max(320,Math.round(+o.largeur)||720)),hauteur:Math.min(1000,Math.max(240,Math.round(+o.hauteur)||480)),html,css,js})}
  else if(o.type=='couleurs'){/* 15-12 lot C : thème de couleurs (appliqué par ios.js, window._thL) */const c=o.couleurs&&typeof o.couleurs=='object'?o.couleurs:E('« couleurs » manquant'),C={};
   ['accent','fenetre','texte','tableau'].forEach(k=>{const v=c[k]==null&&k=='tableau'?'#ffffff':c[k];if(!HEX.test(v||''))E('« couleurs.'+k+' » doit être une couleur #rrggbb');C[k]=v.toLowerCase()});
   const lu=h=>{const a=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*a[0]+.7152*a[1]+.0722*a[2]},ct=(a,b)=>{const x=lu(a),y=lu(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
   if(ct(C.texte,C.fenetre)<7)E('texte trop peu contrasté sur fenetre ('+ct(C.texte,C.fenetre).toFixed(1)+' : il faut au moins 7 pour le TBI)');
   if(lu(C.tableau)<.6)E('« couleurs.tableau » doit rester clair (on y écrit en foncé)');
   Object.assign(x,{couleurs:C,sombre:o.sombre===true||lu(C.fenetre)<.2})}
  else E('« type » doit valoir "quiz", "outil", "jeu" ou "couleurs"');
  /* 16-12 lot F : étapes de visite guidée fournies par l'extension (facultatif, 6 au plus) */
  if(Array.isArray(o.visite))x.visite=o.visite.slice(0,6).map(e=>{try{return{titre:txt(e&&e.titre,60),texte:txt(e&&e.texte,300)}}catch(_){return null}}).filter(Boolean);
  if(JSON.stringify(o).length>XMAX)E('extension trop lourde (2 Mo au plus)');
  return x}
 const ON=()=>{const f=OFF();return EX.filter(x=>!f.includes(x.id))};
 window._xq=()=>ON().filter(x=>x.type=='quiz').flatMap(x=>x.questions);
 /* cadre isolé */
 const CSP="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; media-src data: blob:",
  BASE=':root{--txt:clamp(18px,3.7vmin,42px);--big:clamp(22px,5.4vmin,62px);--small:clamp(15px,2.7vmin,30px);--btn:clamp(46px,9vmin,104px);--gap:clamp(6px,1.4vmin,18px);--ac:#0a60d0;--ok:#1a7f37;--ko:#c62828;--ln:#c9ced6;--fd:#f4f5f8;--tx:#1c1c1e}*,*::before,*::after{box-sizing:border-box}html,body{margin:0;height:100%}body{font-family:"Atkinson Hyperlegible Next","Segoe UI",system-ui,sans-serif;font-size:var(--txt);line-height:1.25;color:var(--tx);background:var(--fd);overflow:auto;-webkit-user-select:none;user-select:none}button,input,select,textarea{font:inherit;color:inherit}button{cursor:pointer}'+
  /* 16-12 : structure prête pour les extensions (prompt) */
  '.tbi-app{height:100vh;width:100vw;display:grid;grid-template-rows:auto minmax(0,1fr) auto;gap:var(--gap);padding:var(--gap);overflow:hidden}.tbi-haut{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:var(--gap);min-width:0}.tbi-haut>*{min-width:0}.tbi-centre{min-height:0;min-width:0;display:flex;flex-direction:column;gap:var(--gap);overflow:hidden}.tbi-bas{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,7.5em),1fr));gap:var(--gap);min-width:0}.tbi-titre{font-size:var(--big);font-weight:800;margin:0;overflow-wrap:anywhere}'+
  '.tbi-zone{background:#fff;border:2px solid var(--ln);border-radius:14px;padding:var(--gap);min-height:0;min-width:0}.tbi-bt{min-height:var(--btn);min-width:0;padding:.2em .7em;border:2px solid var(--ln);border-radius:12px;background:#fff;color:var(--tx);font-size:var(--txt);font-weight:700;display:inline-flex;align-items:center;justify-content:center;gap:.35em;text-align:center;overflow-wrap:anywhere;touch-action:manipulation}.tbi-bt svg{width:1.1em;height:1.1em;flex:none}.tbi-bt.pr,.tbi-bt.on{background:var(--ac);border-color:var(--ac);color:#fff}.tbi-bt:disabled{opacity:.45;cursor:default}.tbi-bt:active{transform:scale(.97)}'+
  '.tbi-ok{background:#e3f4e7!important;border:3px solid var(--ok)!important;color:#0d4f22!important}.tbi-ko{background:#fdeceb!important;border:3px dashed var(--ko)!important;color:#7f1d1d!important}.tbi-panneau{position:fixed;inset:0;z-index:50;background:#fff;padding:calc(var(--gap)*2);display:grid;grid-template-rows:auto minmax(0,1fr) auto;gap:var(--gap)}.tbi-panneau>h2{margin:0;font-size:var(--big)}.tbi-panneau>div{overflow:auto;min-height:0}.tbi-panneau li{margin:.25em 0}[data-glisse]{touch-action:none;cursor:grab}.tbi-fantome{opacity:.3}.tbi-vole{position:fixed!important;z-index:100;margin:0!important;pointer-events:none;cursor:grabbing;box-shadow:0 8px 22px rgba(0,0,0,.28)}.tbi-survol{outline:4px solid #e5a323;outline-offset:2px}';
 const sj=v=>JSON.stringify(v).replace(/</g,'\\u003c'),cl=s=>s.replace(/<\/(script)/gi,'<\\/$1');
 function cadre(b,x){b.classList.add('xm-fb');const f=document.createElement('iframe');f.className='xm-fr';f.dataset.x=x.id;f.setAttribute('sandbox','allow-scripts');f.setAttribute('referrerpolicy','no-referrer');f.title=x.titre;
  const api=`<script>(()=>{let D=${sj(store.get('xd_'+x.id,{}))};const P=m=>parent.postMessage(Object.assign({tbiExt:1},m),'*');window.tbi=Object.freeze({lire:()=>JSON.parse(JSON.stringify(D)),enregistrer:d=>{D=JSON.parse(JSON.stringify(d==null?{}:d));P({save:D})},message:t=>P({toast:String(t).slice(0,140)}),glisser:f=>{cb=typeof f=='function'?f:null}});addEventListener('error',e=>P({err:String(e.message).slice(0,200),l:e.lineno||0}));let G=null,cb=null,nc=0;const rang=(z,x,y,el)=>{const L=[...z.querySelectorAll('[data-glisse]')].filter(e=>e!==el);for(let i=0;i<L.length;i++){const r=L[i].getBoundingClientRect();if(y<r.top)return i;if(y<=r.bottom&&x<r.left+r.width/2)return i}return L.length};addEventListener('pointerdown',e=>{if(!cb||G||!e.target.closest)return;const el=e.target.closest('[data-glisse]');if(el)G={el,id:el.getAttribute('data-glisse'),x:e.clientX,y:e.clientY,p:e.pointerId,c:null}},true);addEventListener('pointermove',e=>{if(!G||e.pointerId!==G.p)return;const dx=e.clientX-G.x,dy=e.clientY-G.y;if(!G.c){if(Math.abs(dx)+Math.abs(dy)<10)return;const r=G.el.getBoundingClientRect();G.c=G.el.cloneNode(true);G.c.classList.add('tbi-vole');Object.assign(G.c.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});document.body.appendChild(G.c);G.el.classList.add('tbi-fantome')}G.c.style.transform='translate('+dx+'px,'+dy+'px)';const z=document.elementFromPoint(e.clientX,e.clientY),d=z&&z.closest('[data-depot]');document.querySelectorAll('.tbi-survol').forEach(x=>{if(x!==d)x.classList.remove('tbi-survol')});if(d)d.classList.add('tbi-survol')},true);const fin=(e,ok)=>{if(!G||e.pointerId!==G.p)return;const g=G;G=null;if(!g.c)return;g.c.remove();g.el.classList.remove('tbi-fantome');document.querySelectorAll('.tbi-survol').forEach(x=>x.classList.remove('tbi-survol'));nc=Date.now();if(!ok)return;const z=document.elementFromPoint(e.clientX,e.clientY),d=z&&z.closest('[data-depot]');if(d)cb(g.id,d.getAttribute('data-depot'),rang(d,e.clientX,e.clientY,g.el))};addEventListener('pointerup',e=>fin(e,1),true);addEventListener('pointercancel',e=>fin(e,0),true);addEventListener('click',e=>{if(Date.now()-nc<250){e.stopPropagation();e.preventDefault()}},true);addEventListener('load',()=>setTimeout(()=>{const W=[];if(!document.querySelector('.tbi-app'))W.push('la structure .tbi-app (haut, centre, barre de boutons en bas) n’est pas utilisée');let pe=0,de=0;document.querySelectorAll('body *').forEach(el=>{if(el.closest('.tbi-panneau,.tbi-vole'))return;const r=el.getBoundingClientRect();if(!r.width||!r.height)return;const cs=getComputedStyle(el);if(cs.visibility=='hidden'||cs.position=='fixed')return;if(r.right>innerWidth+2||r.bottom>innerHeight+2||r.left<-2||r.top<-2)de++;if([...el.childNodes].some(n=>n.nodeType==3&&n.textContent.trim())&&parseFloat(cs.fontSize)<15)pe++});if(de)W.push(de+' élément(s) sortent de la fenêtre ou passent sous un autre');if(pe)W.push(pe+' texte(s) trop petits pour être lus de loin');if(document.documentElement.scrollHeight>innerHeight+2||document.documentElement.scrollWidth>innerWidth+2)W.push('une barre de défilement apparaît');P({qc:W})},800))})()<\/script>`;
  const avant=`<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${CSP}"><style>${BASE}</style><style>${cl(x.css)}</style>${api}</head><body>${x.html}<script>`;f._l0=avant.split('\n').length;
  f.srcdoc=avant+`${cl(x.js)}<\/script></body></html>`;
  b.appendChild(f)}
 addEventListener('message',e=>{const d=e.data;if(!d||d.tbiExt!==1)return;const f=$$('iframe.xm-fr').find(f=>f.contentWindow===e.source);if(!f)return;const id=f.dataset.x;
  if('save' in d){let s='';try{s=JSON.stringify(d.save)}catch(_){}if(!s||s.length>2e5)return toast('Extension : données trop lourdes, non gardées');store.set('xd_'+id,d.save)}
  if(d.toast)toast(esc(d.toast));if(d.err){console.warn('Extension',id,d.err);xErr(f,d)}if(d.qc&&window._xqc)window._xqc(f,d.qc)});
 /* 16-12 : erreur d'une extension affichée dans sa fenêtre (au lieu d'une page blanche) + demande de correction prête à copier */
 const cpT=async(t,m)=>{try{await navigator.clipboard.writeText(t);toast('<span class=ic-copy></span> '+(m||'Copié'))}catch(e){const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy');toast('<span class=ic-copy></span> '+(m||'Copié'))}catch(_){toast('Copie impossible')}a.remove()}};
 const errTxt=(f,d)=>{const n=d.l&&f._l0&&d.l>=f._l0?d.l-f._l0+1:0;return d.err+(n?' (ligne '+n+' du js)':'')};
 const corr=m=>'Ton extension Tableau TBI ne fonctionne pas, elle affiche cette erreur : '+m+'\nCause fréquente : une apostrophe droite dans un texte du js (écris l’ avec ’). Corrige et redonne le JSON complet dans un seul bloc, en respectant toutes les règles de mon premier message.';
 function xErr(f,d){const m=errTxt(f,d),h=f.parentElement;if(!h)return;(f._errs=f._errs||[]).push(m);if(h.querySelector(':scope>.xm-er'))return;
  const e=document.createElement('div');e.className='xm-er';e.innerHTML=`<span class=ic-triangle-alert></span><div><b>Cette extension a un problème.</b><small>${esc(m)}</small></div><button class="xm-bt pr" data-ec><span class=ic-copy></span> Copier la demande de correction</button><button class="xm-bt" data-ex title="Fermer"><span class=ic-x></span></button>`;
  e.onclick=ev=>{const t=ev.target.closest('button');if(!t)return;ev.stopPropagation();if(t.hasAttribute('data-ec'))cpT(corr(m),'Demande copiée : collez-la à l’IA');else e.remove()};h.appendChild(e);if(window._xerr)window._xerr(f,m)}
 /* application des extensions actives */
 function appl(){for(let i=QDX.length-1;i>=0;i--)if(QDX[i]._x)QDX.splice(i,1);
  ON().filter(x=>x.type=='quiz').forEach(x=>{if(!QDX.some(d=>d[0]==x.theme.nom)){const d=[x.theme.nom,x.theme.nom,x.theme.couleur,x.theme.mode];d._x=x.id;QDX.push(d)}});
  ['fr','ma','jx','clx','mdx'].forEach(k=>MENU[k]=(MENU[k]||[]).filter(id=>!id.startsWith('x-')));Object.keys(TOOLS).filter(id=>id.startsWith('x-')).forEach(id=>delete TOOLS[id]);
  window._thL=ON().filter(x=>x.type=='couleurs');if(window._thx)window._thx();
  ON().filter(x=>x.type=='outil'||x.type=='jeu').forEach(x=>{const id='x-'+x.id;T(id,{t:esc(x.titre),i:icH(x),c:x.menu,w:x.largeur,h:x.hauteur,init(b){cadre(b,x)}});FIT_NO.add(id);MENU[x.menu=='cl'?'clx':x.menu=='md'?'mdx':x.menu].push(id)});
  $$('#wins .win').forEach(w=>{if(w._id&&w._id.startsWith('x-')&&!TOOLS[w._id])w.remove()})}
 /* stockage : IndexedDB (objets bruts) + dossier de données › Extensions */
 const xDir=async c=>{try{const h=await avDir(false);return h?await h.getDirectoryHandle(XD,{create:!!c}):null}catch(e){return null}};
 const ecr=async(d,n,o)=>{const w=await(await d.getFileHandle(n,{create:true})).createWritable();await w.write(JSON.stringify(o,null,1));await w.close()};
 const sv=()=>idb('readwrite',q=>q.put(RAW,XK));
 async function charge(){RAW=(await idb('readonly',q=>q.get(XK)))||[];ERR=[];const d=await xDir(true);
  if(d){const F=new Map();try{for await(const[n,h]of d.entries()){if(h.kind!='file'||!/\.json$/i.test(n))continue;
     try{let o;try{o=JSON.parse(await(await h.getFile()).text())}catch(e){throw new Error('JSON mal écrit ('+String(e.message).slice(0,80)+')')}valide(o);if(F.has(o.id))throw new Error('même « id » que '+F.get(o.id).f);F.set(o.id,{o,f:n,drv:1})}catch(e){ERR.push({f:n,m:e.message})}}}catch(e){console.warn('Extensions',e)}
   for(const r of RAW)if(!F.has(r.o.id)&&!r.drv){try{const n=r.o.id+'.json';await ecr(d,n,r.o);F.set(r.o.id,{o:r.o,f:n,drv:1})}catch(e){F.set(r.o.id,r)}}
   RAW=[...F.values()];await sv()}
  EX=[];RAW.forEach(r=>{try{const x=valide(r.o);x.f=r.f;EX.push(x)}catch(e){ERR.push({f:r.f||r.o.id,m:e.message})}});appl();ready=true;rf()}
 const range=(o,k)=>{const r=RANG.find(r=>r[0]==k);if(!r)return o;o=Object.assign({},o);if(k=='jx')o.type='jeu';else{if(o.type=='jeu')o.type='outil';o.menu=r[1]}return o};
 async function ajoute(o,src){const x=valide(o),d=await xDir(true),old=RAW.find(r=>r.o.id==x.id),n=old&&old.f||x.id+'.json';let drv=0;
  if(d){try{await ecr(d,n,o);drv=1}catch(e){}}RAW=RAW.filter(r=>r.o.id!=x.id).concat({o,f:n,drv});await sv();return old?'mise à jour':'ajoutée'}
 async function retire(id){const r=RAW.find(r=>r.o.id==id);if(!r)return;const d=await xDir(false);if(d&&r.f){try{await d.removeEntry(r.f)}catch(e){}}RAW=RAW.filter(x=>x!==r);await sv();store.set('extoff',OFF().filter(k=>k!=id));store.set('xd_'+id,null);try{localStorage.removeItem('tbi_xd_'+id)}catch(e){}}
 /* fenêtre « Outils et extensions » (Réglages) */
 let W=null;const rf=()=>{if(W&&W.isConnected&&W._r)W._r()};
 const GRP=()=>[['Classe',MENU.cl],['Français',MENU.fr],['Maths',MENU.ma.concat(MENU.ge)],['Jeux',MENU.jx]].map(([t,a])=>[t,a.filter(id=>TOOLS[id]&&!id.startsWith('x-'))]);
 async function impObj(j,nm,res){const L=j&&j.format=='tbi-extensions'&&Array.isArray(j.extensions)?j.extensions:[j];
   for(const o of L){try{const m=await ajoute(o);res.push(`<li class=ok><b>${esc(o.nom||o.id)}</b> : ${m}</li>`)}catch(e){res.push(`<li class=ko><b>${esc((o&&(o.nom||o.id))||nm)}</b> : ${esc(e.message)} — ignorée</li>`)}}}
 async function importe(files){const res=[];for(const f of files){let j;try{j=JSON.parse(await f.text())}catch(e){res.push(`<li class=ko><b>${esc(f.name)}</b> : JSON mal écrit</li>`);continue}
   await impObj(j,f.name,res)}
  await charge();return res.join('')}
 /* 16-12 : réponse d'une IA collée telle quelle (texte autour, bloc ```json) → on garde de la première { à la dernière } */
 function extrait(t){t=String(t||'').replace(/^﻿/,'');const B=[...t.matchAll(/```[a-zA-Z]*\s*\n([\s\S]*?)```/g)].map(m=>m[1]).filter(b=>b.includes('{'));
  const c=B.length?B.sort((a,b)=>b.length-a.length)[0]:t,j=c.lastIndexOf('}'),I=[...c.matchAll(/\{\s*"format"\s*:/g)].map(m=>m.index).reverse(),i0=c.indexOf('{');
  if(i0<0)throw new Error('aucun code d\'extension trouvé (il doit commencer par « { »)');if(j<i0)throw new Error('le code est coupé (il manque la fin « } ») : demandez à l\'IA « Donne le JSON complet dans un seul bloc de code »');
  const P=v=>{try{return JSON.parse(v)}catch(e){try{return JSON.parse(v.replace(/[“”]/g,'"'))}catch(_){throw e}}};
  for(const i of I.filter(i=>i>i0))try{return P(c.slice(i,j+1))}catch(_){}
  const i=I.length?I[I.length-1]:i0,v=c.slice(i,j+1);try{return P(v)}catch(e){
   const m=/position (\d+)/.exec(e.message),n=m?v.slice(0,+m[1]).split('\n').length:0;
   throw new Error('code mal écrit ou incomplet'+(n?' (vers la ligne '+n+')':'')+' : demandez à l\'IA « Vérifie et redonne le JSON complet dans un seul bloc de code »')}}
 async function colle(t){const res=[];let j;try{j=extrait(t)}catch(e){return`<li class=ko><b>Code collé</b> : ${esc(e.message)}</li>`}
  await impObj(j,'Code collé',res);await charge();return res.join('')}
 async function exporte(){const t=JSON.stringify({format:'tbi-extensions',version:1,t:Date.now(),extensions:RAW.map(r=>r.o)},null,1),N='Mes extensions TBI.json';
  try{const h=await avDir(true);if(h){const w=await(await h.getFileHandle(N,{create:true})).createWritable();await w.write(t);await w.close();return toast('<span class=ic-download></span> Enregistré dans le dossier de données › '+N)}}catch(e){}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'application/json'}));a.download=N;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
 T('extensions',{t:'Extensions et outils',i:'<span class=ic-puzzle></span>',c:'cl',w:980,h:680,init(b,w){W=w;b.classList.add('xm');let tab=store.get('xmtab',0),msg='',col=false,ct='';
  const inp=document.createElement('input');inp.type='file';inp.accept='.json,application/json';inp.multiple=true;
  /* 16-12 : création guidée en 3 étapes (idée → prompt, réponse collée → aperçu → garder / modifier / jeter) */
  const C={idee:store.get('xmidee',''),ty:store.get('xmtype',''),step:1,cp:false,rep:'',o:null,x:null,err:'',mod:false,rem:'',errs:[],big:false};
  /* 16-12 soir : assistant pas à pas (4 étapes) + essai en plein écran (#xw-fs) */
  const XTY=[['jeu','gamepad-2','Un jeu','pour s’entraîner en manipulant','des mots mélangés à remettre dans l’ordre pour former une phrase, 3 niveaux de difficulté, un bouton Vérifier qui montre les mots bien placés, un bouton Aide.'],
   ['outil','wrench','Un outil','pour afficher, compter, mesurer au tableau','une horloge à aiguilles qu’on règle en touchant les aiguilles, l’heure écrite en dessous (à cacher ou montrer), les minutes de 5 en 5.'],
   ['quiz','circle-help','Des questions','ajoutées au quiz par équipes','20 questions sur les fractions pour des CM1-CM2, en QCM et en réponses courtes.'],
   ['couleurs','palette','Des couleurs','un nouveau thème pour l’application','un thème vert sapin, calme, pour l’hiver.']];
  /* 16-12 17h : précisions à cocher (ajoutées à la demande) */
  const QT=(g,a,f)=>a.map(n=>[g+n,f(n)[0],f(n)[1],g]);
  const XOP={o:[['Contenus',[['n3','3 niveaux de difficulté','Prévois 3 niveaux de difficulté, choisis par des boutons en haut, avec des contenus vraiment différents d’un niveau à l’autre.'],...QT('qt',[10,20,40],n=>[n+' par niveau','Prévois au moins '+n+' contenus différents par niveau, tous vérifiés.']),['alea','Ordre aléatoire','Tire les contenus au hasard, dans un ordre différent à chaque partie, sans répétition avant d’avoir tout vu.'],['gen','Contenus calculés à l’infini','Génère les contenus par calcul (nombres, opérations…) pour en avoir une infinité, toujours au niveau choisi.']]],
   ['Manipulation',[['drag','Glisser-déposer','Les élèves déplacent les éléments en les faisant glisser (avec tbi.glisser).'],['clav','Clavier à l’écran','Les réponses se tapent sur un clavier ou un pavé numérique affiché à l’écran, à gros boutons (pas le clavier de l’ordinateur).'],['stylet','Zone pour écrire au stylet','Ajoute une zone où l’on écrit ou dessine au stylet (canvas, 2 ou 3 couleurs, bouton Effacer).'],['etape','Pas à pas','Le contenu se dévoile étape par étape avec un bouton Suivant, pour une correction collective.']]],
   ['Boutons',[['ver','Vérifier','Un bouton Vérifier montre ce qui est juste (vert, ✓) et ce qui est à revoir (rouge, ✗).'],['sol','Solution','Un bouton Solution affiche la bonne réponse.'],['aide','Aide','Un bouton Aide ouvre une consigne rédigée pour les élèves, avec un exemple.'],['reg','Réglages','Un bouton Réglages ouvre un .tbi-panneau où l’enseignant choisit les options (nombre d’exercices, affichage…) ; les choix sont gardés avec tbi.enregistrer.']]],
   ['Jeu',[['score','Score','Affiche un score (réussites / essais), remis à zéro par Recommencer.'],['equipes','Deux équipes','Mode deux équipes : chacune joue à son tour et a son propre score.'],['chrono','Minuteur','Ajoute un minuteur réglable (30 s, 1 min, 2 min) visible en haut ; à la fin, un message.'],['son','Sons','Ajoute de petits sons discrets (juste, faux, fin) créés avec Web Audio, et un bouton pour couper le son.']]],
   ['Pour l’enseignant',[['ajout','Contenus modifiables','L’enseignant peut ajouter, modifier ou supprimer ses propres contenus dans un panneau (un contenu par ligne), gardés avec tbi.enregistrer.'],['memo','Garder la progression','La progression (niveau, score, contenus déjà vus) est gardée avec tbi.enregistrer et retrouvée à la réouverture.']]]],
   q:[['Questions',[...QT('nq',[15,30,50],n=>[n+' questions','Écris au moins '+n+' questions.']),['qcm','QCM seulement','Uniquement des QCM à 4 réponses.','qy'],['court','QCM et réponses courtes','Mélange QCM et questions à réponse courte (un mot ou un nombre).','qy'],['img','Avec images','Ajoute une image SVG simple à au moins un tiers des questions.'],['dif','Les 3 difficultés','Répartis équitablement les difficultés 1, 2 et 3.'],['per','Toutes les périodes','Répartis les questions sur les périodes 1 à 5 selon la progression de l’année.']]]],
   c:[['Couleurs',[['clair','Fenêtres claires','Fenêtres claires (sombre: false).','cs'],['sombre','Fenêtres sombres','Fenêtres sombres (sombre: true), tableau toujours clair.','cs'],['doux','Couleurs douces','Couleurs calmes et peu saturées.'],['fort','Fort contraste','Contraste très fort, pour une salle lumineuse.']]]]};
  const XNIV=['CP','CE1','CE2','CM1','CM2'];C.op=store.get('xmop',[]);C.niv=store.get('xmniv',[]);
  const xop=()=>XOP[C.ty=='quiz'?'q':C.ty=='couleurs'?'c':'o'];
  const prec=()=>{const L=[];if(C.ty!='couleurs'&&C.niv.length)L.push('Niveau des élèves : '+C.niv.join(', ')+'.');xop().forEach(([,a])=>a.forEach(o=>{if(C.op.includes(o[0]))L.push(o[2])}));
   if(L.length>4&&C.ty!='quiz'&&C.ty!='couleurs')L.push('S’il y a trop de boutons pour la barre du bas, regroupe les moins utiles dans un panneau Réglages.');return L};
  const peut=n=>n<=1||(n<=3&&!!C.idee.trim())||(n==4&&!!C.x);
  const dem=()=>{const T0=XTY.find(z=>z[0]==C.ty),L=prec();return PROMPT+C.idee.trim()+'\n'+(T0?'(Type d’extension voulu : '+T0[0]+')\n':'')+(L.length?'\nPRÉCISIONS (à respecter) :\n- '+L.join('\n- ')+'\n':'')};
  const aller=n=>{if(!peut(n))return;C.step=n;if(n<4)C.big=false;R();const p=$('.xw-pg',b);if(p)p.scrollIntoView({block:'nearest'})};
  const reconnu=()=>{analyse();if(C.x){C.step=4;C.big=C.x.type=='outil'||C.x.type=='jeu';toast('<span class=ic-circle-check></span> Code reconnu : '+esc(C.x.nom))}R()};
  function plein(){const o0=document.getElementById('xw-fs');if(o0)o0.remove();if(!(C.big&&C.step==4&&C.x&&(C.x.type=='outil'||C.x.type=='jeu')&&b.isConnected))return;
   const o=document.createElement('div');o.id='xw-fs';o.dataset.pv='g';
   o.innerHTML=`<div class="xw-fh"><button class="xw-b2 xw-bk" data-a="pvb"><span class=ic-arrow-left></span> Revenir à la création de l’extension</button><b class="xw-ft">Essai : ${esc(C.x.nom)}</b><span class="xw-fa"><button class="xw-b2" data-a="mod2"><span class=ic-pencil></span> Modifier</button><button class="xw-b2 pr" data-a="keep"><span class=ic-check></span> Garder</button></span></div><div class="xw-fz"></div>`;
   document.body.appendChild(o);const z=$('.xw-fz',o);cadre(z,Object.assign({},C.x,{id:'apercu-'+C.x.id}));o.onclick=e=>b.onclick(e)}
  if(!window._xwEsc){window._xwEsc=1;addEventListener('keydown',e=>{const o=document.getElementById('xw-fs');if(e.key=='Escape'&&o)$('.xw-bk',o).click()})}
  const analyse=()=>{C.o=C.x=null;C.err='';C.errs=[];C.qc=null;C.av=[];C.mod=false;C.big=false;if(!C.rep.trim())return;try{C.o=extrait(C.rep);C.x=valide(C.o);msg='';const x=C.x;if(x.type=='outil'||x.type=='jeu'){const J=x.js||'',S=(x.css||'')+(x.html||'');if(/draggable|dragstart|dataTransfer/.test(J+S))C.av.push('le glisser-déposer utilise l’API draggable, qui ne marche pas au stylet du TBI : utilise tbi.glisser');else if(/gliss|déplac|deplac|drag|replac|rang|tri[ae]|class[ae]|ordre|manipul/i.test(C.idee)&&!/tbi\.glisser/.test(J))C.av.push('il n’y a pas de glisser-déposer : utilise tbi.glisser avec data-glisse et data-depot comme indiqué dans les règles');if(/font-size\s*:\s*[\d.]+\s*(px|r?em)/i.test(S))C.av.push('des tailles de police sont écrites en nombres : utilise var(--txt), var(--big) ou var(--small)');if(/\.tbi-(app|haut|centre|bas|bt)\s*\{/.test(x.css||''))C.av.push('la structure .tbi-… fournie est redéfinie dans le css : ne la modifie pas')}}catch(e){C.o=null;C.err=e.message}};
  window._xerr=(f,m)=>{if(f.closest('[data-pv]')&&!C.errs.includes(m)){C.errs.push(m);majQ()}};
  window._xqc=(f,W)=>{if(f.closest('[data-pv=m]')){C.qc=W;majQ()}};
  const pts=()=>C.errs.map(m=>'erreur : '+m).concat(C.av,C.qc||[]);
  function majQ(){const q=$('.xm-qc',b);if(!q)return;const L=pts();q.className='xm-qc'+(L.length?' ko':C.qc?' ok':'');
   q.innerHTML=L.length?`<b><span class=ic-triangle-alert></span> Contrôle automatique : ${L.length} point${L.length>1?'s':''} à corriger</b><ul>${L.map(m=>`<li>${esc(m)}</li>`).join('')}</ul><div class="xm-bar"><button class="xm-bt pr" data-a="cpq"><span class=ic-copy></span> Copier la demande de correction</button></div>`:C.qc?'<b><span class=ic-check></span> Contrôle automatique : rien à signaler.</b> Essayez quand même chaque bouton.':'Contrôle automatique en cours…';
   $$('[data-a=cpm]',b).forEach(x=>x.disabled=!C.rem.trim()&&!L.length)}
  function apercu(pv){const x=C.x;if(x.type=='outil'||x.type=='jeu'){const d=document.createElement('div');d.className='xm-pvf';pv.appendChild(d);cadre(d,Object.assign({},x,{id:'apercu-'+x.id}))}
   else if(x.type=='quiz')pv.insertAdjacentHTML('beforeend',`<ol class="xm-pq">${x.questions.slice(0,8).map(q=>`<li><b>${esc(q.question)}</b><small>${q.type=='QCM'?q.reponses.map(r=>r==q.bonne?'<u>'+esc(r)+'</u>':esc(r)).join(' · '):'Réponse : <u>'+esc(q.bonne)+'</u>'} · ${esc(q.niveau)}</small></li>`).join('')}</ol>${x.questions.length>8?`<p class="xm-in">… et ${x.questions.length-8} autres questions.</p>`:''}`);
   else pv.insertAdjacentHTML('beforeend',`<div class="xm-pc" style="background:${x.couleurs.tableau}"><div style="background:${x.couleurs.fenetre};color:${x.couleurs.texte}"><b>Une fenêtre</b><span>Texte d’exemple</span><i style="background:${x.couleurs.accent}">Bouton</i></div></div>`)}
  const regles=()=>PROMPT.replace(/\nMON IDÉE :\n$/,'');
  inp.onchange=async()=>{const F=[...inp.files];inp.value='';if(!F.length)return;msg=await importe(F);R()};
  w._tab=n=>{tab=n;msg='';C.big=false;R()};const R=w._r=()=>{const M=MQ(),off=OFF(),tabs=['<span class=ic-eye-off></span> Masquer des outils','<span class=ic-puzzle></span> Mes extensions','<span class=ic-sparkles></span> Créer avec l’IA'];
   let h=`<div class="xm-tabs">${tabs.map((t,i)=>`<button data-t="${i}" class="${i==tab?'on':''}">${t}</button>`).join('')}</div><div class="xm-pg">`;
   if(tab==0){h+=`<p class="xm-in">La base commune ne se modifie pas. Touchez un élément pour le masquer chez vous (il disparaît des menus) ; touchez-le à nouveau pour le réafficher.</p>`;
    GRP().forEach(([t,a])=>{h+=`<h3>${t}</h3><div class="xm-gr">${a.map(id=>{const hd=M.o.includes(id);return`<button class="xm-it${hd?' off':''}" data-o="${id}" title="${hd?'Masqué : toucher pour réafficher':'Visible : toucher pour masquer'}"><b>${TOOLS[id].i}</b><span>${TOOLS[id].t}</span><i class="ic-${hd?'eye-off':'eye'}"></i></button>`}).join('')}</div>`});
    [['Thèmes du quiz : scolaire','sco'],['Thèmes du quiz : culture générale','cg']].forEach(([t,m])=>{const L=QDX.filter(d=>!d._x&&(d[3]==m||(m=='sco'&&d[3]=='all')));
     h+=`<h3>${t}</h3><div class="xm-gr">${L.map(d=>{const hd=M.q.includes(d[0]);return`<button class="xm-it${hd?' off':''}" data-q="${esc(d[0])}"><b><span class="xm-pt" style="background:${d[2]}"></span></b><span>${esc(d[1])}</span><i class="ic-${hd?'eye-off':'eye'}"></i></button>`}).join('')}</div>`});
    if(M.o.length||M.q.length)h+=`<button class="xm-bt" data-a="tout">Tout réafficher</button>`}
   else if(tab==1){const app=!!(window.__tbiApp&&window.__tbiApp.fs&&window.__tbiApp.fs.montrer);
    h+=`<div class="xm-bar"><button class="xm-bt pr" data-a="imp"><span class=ic-upload></span> Importer</button><button class="xm-bt${col?' pr':''}" data-a="col"><span class=ic-clipboard-paste></span> Coller le code</button><button class="xm-bt" data-a="exp"${RAW.length?'':' disabled'}><span class=ic-download></span> Exporter tout</button>${app?'<button class="xm-bt" data-a="dos"><span class=ic-folder-open></span> Ouvrir le dossier</button>':''}<button class="xm-bt" data-a="rel"><span class=ic-refresh-cw></span> Recharger</button></div>`;
    if(col)h+=`<div class="xm-col"><p class="xm-in">Collez ici toute la réponse de l'IA (le texte autour du code est ignoré).</p><textarea class="xm-ta" spellcheck="false" placeholder="Collez ici (Ctrl + V)">${esc(ct)}</textarea><div class="xm-bar"><button class="xm-bt" data-a="pst"><span class=ic-clipboard-paste></span> Coller</button><button class="xm-bt pr" data-a="add"${ct.trim()?'':' disabled'}><span class=ic-check></span> Ajouter l'extension</button><button class="xm-bt" data-a="vid"${ct?'':' disabled'}><span class=ic-trash-2></span> Vider</button></div></div>`;
    if(msg)h+=`<ul class="xm-msg">${msg}</ul>`;
    h+=!ready?'<p class="xm-in">Chargement…</p>':!EX.length?`<p class="xm-in">Aucune extension. Importez un fichier .json, collez le code donné par une IA (« Coller le code »), ou rangez le fichier dans le dossier de données › ${XD}. L'onglet « Créer avec l’IA » vous guide pas à pas pour en fabriquer une.</p>`:
     `<div class="xm-ls">${EX.map(x=>{const on=!off.includes(x.id),ty=x.type=='couleurs'?'Thème de couleurs'+(x.sombre?' sombre':'')+' · Réglages › Thème':x.type=='quiz'?`Thème de quiz · ${x.questions.length} question${x.questions.length>1?'s':''}${x.bad?` (${x.bad} ignorée${x.bad>1?'s':''})`:''}`:(x.type=='jeu'?'Jeu':'Outil')+' · menu '+RN(x.menu);
      return`<div class="xm-ex${on?'':' off'}"><b class="xm-ei">${x.type=='quiz'?`<span class="xm-pt" style="background:${x.theme.couleur}"></span>`:x.type=='couleurs'?`<span class="xm-pt" style="background:linear-gradient(135deg,${x.couleurs.fenetre} 50%,${x.couleurs.accent} 50%);box-shadow:inset 0 0 0 1px rgba(128,128,128,.5)"></span>`:icH(x)}</b><div class="xm-et"><b>${esc(x.nom)}</b><small>${ty}${x.auteur?' · '+esc(x.auteur):''}</small>${x.description?`<small>${esc(x.description)}</small>`:''}</div>
       ${x.type=='outil'||x.type=='jeu'?`<select class="xm-sel" data-mv="${x.id}" title="Ranger dans">${RANG.map(r=>`<option value="${r[0]}"${x.menu==r[0]?' selected':''}>${r[2]}</option>`).join('')}</select>`:''}${on&&(x.type=='outil'||x.type=='jeu')?`<button class="xm-bt" data-op="${x.id}"><span class=ic-play></span> Ouvrir</button>`:''}<button class="xm-bt xm-sw${on?' on':''}" data-on="${x.id}">${on?'Activée':'Désactivée'}</button><button class="xm-bt xm-del" data-del="${x.id}" title="Supprimer"><span class=ic-trash-2></span></button></div>`}).join('')}</div>`;
    if(ERR.length)h+=`<h3>Fichiers ignorés</h3><ul class="xm-msg">${ERR.map(e=>`<li class=ko><b>${esc(e.f)}</b> : ${esc(e.m)}</li>`).join('')}</ul>`}
   else{const ok=!!C.x,ty=ok?C.x.type:'',deja=ok&&RAW.some(r=>r.o.id==C.x.id),S=C.step,ET=['Votre idée','Demander à l’IA','Coller la réponse','Essayer et garder'];
    h+=`<ol class="xw-et">${ET.map((t,i)=>`<li class="${i+1==S?'on':i+1<S?'ok':''}"><button data-go="${i+1}"${peut(i+1)?'':' disabled'}><b>${i+1<S?'<span class=ic-check></span>':i+1}</b><span>${t}</span></button></li>`).join('')}</ol>`;
    const nav=(p,s,ts,dis)=>`<div class="xw-nav">${p?`<button class="xm-bt" data-go="${p}"><span class=ic-arrow-left></span> Précédent</button>`:'<span></span>'}${s?`<button class="xm-bt pr xw-nx" data-go="${s}"${dis?' disabled':''}>${ts||'Suivant'} <span class=ic-arrow-right></span></button>`:''}</div>`;
    if(msg)h+=`<ul class="xm-msg">${msg}</ul>`;
    if(S==1){const T0=XTY.find(z=>z[0]==C.ty);
     h+=`<div class="xw-pg"><h3 class="xw-h">Que voulez-vous créer ?</h3><div class="xw-ty">${XTY.map(([k,ic,t,d])=>`<button class="xw-c${C.ty==k?' on':''}" data-ty="${k}"><span class="ic-${ic}"></span><b>${t}</b><small>${d}</small></button>`).join('')}</div>
      <h3 class="xw-h">Décrivez votre idée avec vos mots</h3><textarea class="xm-ta xm-id xw-ta" spellcheck="true" placeholder="Ex. : ${esc(T0?T0[4]:XTY[0][4])}">${esc(C.idee)}</textarea>
      <p class="xm-in"><span class=ic-lightbulb></span> Précisez le niveau, ce qu’on doit faire et les boutons voulus (Vérifier, Aide, Recommencer…). ${C.idee.trim()?'':`<button class="xw-lk" data-a="ex">Utiliser l’exemple</button>`}</p>
      <h3 class="xw-h">Ajoutez des précisions <small class="xw-fac">facultatif · touchez pour cocher</small></h3>
      ${C.ty!='couleurs'?`<div class="xw-op"><span class="xw-ol">Niveau</span><span class="xw-oc">${XNIV.map(n=>`<button class="xw-ch1${C.niv.includes(n)?' on':''}" data-niv="${n}">${n}</button>`).join('')}</span></div>`:''}
      ${xop().map(([t,a])=>`<div class="xw-op"><span class="xw-ol">${t}</span><span class="xw-oc">${a.map(o=>`<button class="xw-ch1${C.op.includes(o[0])?' on':''}" data-xo="${o[0]}" title="${esc(o[2])}">${C.op.includes(o[0])?'<span class=ic-check></span>':''}${o[1]}</button>`).join('')}</span></div>`).join('')}
      ${prec().length?`<p class="xm-in xw-nb">${prec().length} précision${prec().length>1?'s':''} ajoutée${prec().length>1?'s':''} à la demande. <button class="xw-lk" data-a="opz">Tout décocher</button></p>`:''}</div>${nav(0,2,'Suivant',!C.idee.trim())}`}
    else if(S==2){h+=`<div class="xw-pg"><h3 class="xw-h"><b class="xm-n">1</b> Copiez la demande</h3><p class="xm-in">Elle contient votre idée et toutes les règles techniques : vous n’avez rien à y changer.</p>
      <div class="xm-bar"><button class="xm-bt pr xw-big${C.cp?' ok':''}" data-a="cpi"><span class=ic-${C.cp?'check':'copy'}></span> ${C.cp?'Demande copiée':'Copier la demande'}</button></div>
      <details class="xw-dt"><summary>Voir le texte qui sera copié</summary><pre class="xm-pre">${esc(dem())}</pre></details>
      <h3 class="xw-h"><b class="xm-n">2</b> Envoyez-la à une IA</h3><div class="xm-bar"><a class="xm-bt" href="https://claude.ai/new" target="_blank" rel="noopener"><span class=ic-external-link></span> Ouvrir Claude</a><a class="xm-bt" href="https://chatgpt.com/" target="_blank" rel="noopener"><span class=ic-external-link></span> Ouvrir ChatGPT</a><span class="xm-in">(ou ouvrez claude.ai ou chatgpt.com dans votre navigateur)</span></div>
      <ol class="xw-ls"><li>Connectez-vous : un compte gratuit suffit.</li><li>Cliquez dans la zone de message, en bas de la page, puis appuyez sur <kbd>Ctrl</kbd> + <kbd>V</kbd>. Un long texte apparaît : c’est normal.</li><li>Appuyez sur <kbd>Entrée</kbd> et attendez que l’IA ait <b>fini</b> d’écrire (1 à 3 minutes).</li></ol>
      <h3 class="xw-h"><b class="xm-n">3</b> Copiez toute sa réponse</h3><ol class="xw-ls"><li><b>ChatGPT</b> : sous la réponse, cliquez sur l’icône <i>Copier</i> (deux petits carrés).</li><li><b>Claude</b> : si un fichier apparaît, ouvrez-le et cliquez sur <i>Copier</i> (ou téléchargez-le) ; sinon, icône <i>Copier</i> sous la réponse.</li><li>Gardez cette conversation ouverte : elle servira pour demander des modifications.</li></ol></div>${nav(1,3,'J’ai copié la réponse')}`}
    else if(S==3){h+=`<div class="xw-pg"><h3 class="xw-h">Collez la réponse de l’IA</h3><div class="xm-bar"><button class="xm-bt pr xw-big" data-a="pst2"><span class=ic-clipboard-paste></span> Coller la réponse</button><button class="xm-bt" data-a="fic"><span class=ic-file-up></span> Ouvrir le fichier téléchargé</button></div>
      <textarea class="xm-ta xm-rp xw-ta" spellcheck="false" placeholder="…ou cliquez ici et appuyez sur Ctrl + V">${esc(C.rep)}</textarea>
      ${C.err?`<div class="xm-ko"><b>Ce code ne peut pas s’installer :</b> ${esc(C.err)}<div class="xm-bar"><button class="xm-bt pr" data-a="cpc"><span class=ic-copy></span> Copier la demande de correction</button></div>Collez-la dans la même conversation avec l’IA, copiez sa nouvelle réponse, puis cliquez à nouveau sur « Coller la réponse ».</div>`:ok?`<div class="xw-okb"><span class=ic-circle-check></span> Code reconnu : <b>${esc(C.x.nom)}</b></div>`:'<p class="xm-in">La suite s’affiche toute seule dès que la réponse est collée.</p>'}</div>${nav(2,4,'Essayer',!ok)}`}
    else if(ok){const big=ty=='outil'||ty=='jeu';
     h+=`<div class="xw-pg"><div class="xw-res"><b class="xm-ei">${ty=='quiz'?`<span class="xm-pt" style="background:${C.x.theme.couleur}"></span>`:ty=='couleurs'?'<span class=ic-palette></span>':icH(C.x)}</b><div><b>${esc(C.x.nom)}</b><small>${ty=='quiz'?'Thème de quiz, '+C.x.questions.length+' questions':ty=='couleurs'?'Thème de couleurs':ty=='jeu'?'Jeu (menu Jeux)':'Outil (menu '+RN(C.x.menu)+')'}${deja?' · remplacera la version déjà installée':''}</small></div>${big?`<button class="xm-bt pr xw-big" data-a="pvb"><span class=ic-maximize></span> Essayer en plein écran</button>`:''}</div>
      ${big?`<div class="xm-bar xm-rg"><span class="xm-in">Ranger dans :</span>${RANG.map(r=>`<button class="xm-bt${C.x.menu==r[0]?' on':''}" data-rg="${r[0]}">${r[2]}</button>`).join('')}</div><div class="xw-mw"><div class="xw-mes" data-pv="m" style="width:${C.x.largeur||900}px;height:${C.x.hauteur||620}px"></div></div>`:'<div class="xm-pv" data-pv="m"></div>'}<div class="xm-qc"></div>
      <h3 class="xw-h">Que voulez-vous faire ?</h3><div class="xw-ch"><button class="xw-c ok" data-a="keep"><span class=ic-check></span><b>Garder</b><small>l’ajouter à mes outils</small></button><button class="xw-c${C.mod?' on':''}" data-a="mod"><span class=ic-pencil></span><b>Modifier</b><small>demander un changement à l’IA</small></button><button class="xw-c" data-a="jet"><span class=ic-trash-2></span><b>Jeter</b><small>et revenir à l’idée</small></button></div>`;
     if(C.mod)h+=`<div class="xm-col"><p class="xm-in"><b>1.</b> Qu’est-ce qui ne va pas ? Écrivez-le simplement (ex. « les mots sont trop petits », « le bouton Solution ne fait rien »).</p><textarea class="xm-ta xm-rm" spellcheck="true">${esc(C.rem)}</textarea>
      <div class="xm-bar"><button class="xm-bt pr" data-a="cpm"${C.rem.trim()||pts().length?'':' disabled'}><span class=ic-copy></span> Copier la demande de modification</button><button class="xm-bt" data-a="cpn" title="Si la conversation avec l’IA est perdue ou trop longue : envoie aussi les règles et le code actuel"><span class=ic-copy></span> Pour une nouvelle conversation</button></div>
      <p class="xm-in"><b>2.</b> Collez-la dans la même conversation avec l’IA et copiez sa nouvelle réponse. <b>3.</b> <button class="xw-lk" data-go="3">Revenez à l’étape « Coller la réponse »</button>.</p></div>`;
     h+=`</div>${nav(3,0)}`}
    h+=`<p class="xm-in"><small>Sécurité : le code d’un outil ou d’un jeu tourne dans un cadre isolé, sans accès à vos fichiers, au Drive, aux prénoms, aux réglages ni à Internet. Importez seulement des extensions dont vous connaissez l’origine.</small></p>`}
   b.innerHTML=h+'</div>';const pv=$('[data-pv]',b);if(pv&&C.x){apercu(pv);if(C.x.type=='outil'||C.x.type=='jeu')majQ();else{C.qc=C.qc||[];majQ()}}plein()};
  b.onchange=async e=>{const m=e.target.closest('[data-mv]');if(!m)return;const r=RAW.find(r=>r.o.id==m.dataset.mv);if(!r)return;await ajoute(range(r.o,m.value));await charge();toast('Rangée dans '+RN(m.value))};
  b.oninput=e=>{const c=e.target.classList;if(c.contains('xm-id')){C.idee=e.target.value;C.cp=false;store.set('xmidee',C.idee);$$('.xw-nx',b).forEach(x=>x.disabled=!C.idee.trim());$$('.xw-et [data-go="2"],.xw-et [data-go="3"]',b).forEach(x=>x.disabled=!C.idee.trim());return}if(c.contains('xm-rm')){C.rem=e.target.value;$$('[data-a=cpm]',b).forEach(x=>x.disabled=!C.rem.trim()&&!C.errs.length);return}if(c.contains('xm-rp')){C.rep=e.target.value;clearTimeout(C.tm);C.tm=setTimeout(()=>{reconnu();const t=$('.xm-rp',b);if(t&&!C.x&&!C.err){t.focus();t.selectionStart=t.selectionEnd=t.value.length}},500);return}if(c.contains('xm-ta')){ct=e.target.value;$$('[data-a=add]',b).forEach(x=>x.disabled=!ct.trim());$$('[data-a=vid]',b).forEach(x=>x.disabled=!ct)}};
  b.onclick=async e=>{const t=e.target.closest('button');if(!t)return;const M=MQ();
   if(t.dataset.t!=null){tab=+t.dataset.t;store.set('xmtab',tab);msg='';C.big=false;return R()}
   if(t.dataset.go){msg='';return aller(+t.dataset.go)}
   if(t.dataset.xo){const k=t.dataset.xo;let g=null;xop().forEach(([,a])=>a.forEach(o=>{if(o[0]==k)g=o[3]}));const on=C.op.includes(k);C.op=C.op.filter(x=>x!=k);
    if(!on){if(g)xop().forEach(([,a])=>a.forEach(o=>{if(o[3]==g)C.op=C.op.filter(x=>x!=o[0])}));C.op.push(k)}store.set('xmop',C.op);C.cp=false;const y=$('.xm-pg',b).scrollTop;R();$('.xm-pg',b).scrollTop=y;return}
   if(t.dataset.niv){const n=t.dataset.niv;C.niv=C.niv.includes(n)?C.niv.filter(x=>x!=n):XNIV.filter(x=>x==n||C.niv.includes(x));store.set('xmniv',C.niv);C.cp=false;const y=$('.xm-pg',b).scrollTop;R();$('.xm-pg',b).scrollTop=y;return}
   if(t.dataset.ty){C.ty=C.ty==t.dataset.ty?'':t.dataset.ty;C.cp=false;store.set('xmtype',C.ty);return R()}
   if(t.dataset.o){const k=t.dataset.o;M.o=M.o.includes(k)?M.o.filter(x=>x!=k):M.o.concat(k);store.set('masque',M);return R()}
   if(t.dataset.q!=null){const k=t.dataset.q;M.q=M.q.includes(k)?M.q.filter(x=>x!=k):M.q.concat(k);store.set('masque',M);return R()}
   if(t.dataset.on){const k=t.dataset.on,f=OFF();store.set('extoff',f.includes(k)?f.filter(x=>x!=k):f.concat(k));appl();return R()}
   if(t.dataset.op)return openTool('x-'+t.dataset.op);
   if(t.dataset.rg){C.o=range(C.o,t.dataset.rg);try{C.x=valide(C.o)}catch(e){}$$('[data-rg]',b).forEach(x=>x.classList.toggle('on',x===t));return}
   if(t.dataset.del){const x=EX.find(x=>x.id==t.dataset.del);return askYes(t,'Supprimer l\'extension « '+esc(x?x.nom:'')+' » (fichier compris) ?',async()=>{await retire(t.dataset.del);msg='';await charge()})}
   const a=t.dataset.a;
   if(a=='tout'){store.set('masque',{o:[],q:[]});R()}
   else if(a=='imp')inp.click();
   else if(a=='col'){col=!col;msg='';R();if(col){const x=$('.xm-ta',b);x&&x.focus()}}
   else if(a=='pst'){try{ct=await navigator.clipboard.readText();msg='';R()}catch(e){const x=$('.xm-ta',b);x&&x.focus();toast('Collez avec Ctrl + V')}}
   else if(a=='vid'){ct='';msg='';R()}
   else if(a=='add'){t.disabled=true;msg=await colle(ct);if(msg.includes('class=ok')&&!msg.includes('class=ko')){ct='';col=false}R()}
   else if(a=='exp')exporte();
   else if(a=='dos'){const d=await xDir(true);if(d)window.__tbiApp.fs.montrer(d)}
   else if(a=='rel'){msg='';await charge();toast('<span class=ic-refresh-cw></span> Extensions rechargées')}
   else if(a=='cpi'){cpT(dem(),'Demande copiée : collez-la dans Claude ou ChatGPT');C.cp=true;R()}
   else if(a=='opz'){C.op=[];C.niv=[];store.set('xmop',[]);store.set('xmniv',[]);C.cp=false;R()}
   else if(a=='ex'){const T0=XTY.find(z=>z[0]==C.ty)||XTY[0];C.idee=T0[4].charAt(0).toUpperCase()+T0[4].slice(1);if(!C.ty){C.ty=T0[0];store.set('xmtype',C.ty)}store.set('xmidee',C.idee);R()}
   else if(a=='fic'){const f=document.createElement('input');f.type='file';f.accept='.json,.txt,.md,application/json,text/plain';f.onchange=async()=>{const F=f.files[0];if(!F)return;C.rep=await F.text();reconnu()};f.click()}
   else if(a=='mod2'){C.big=false;C.mod=true;R();const x=$('.xm-rm',b);x&&x.focus()}
   else if(a=='pst2'){try{C.rep=await navigator.clipboard.readText();if(!C.rep.trim()){toast('Rien à coller : copiez d’abord la réponse de l’IA');return}reconnu()}catch(e){const x=$('.xm-rp',b);x&&x.focus();toast('Collez avec Ctrl + V')}}
   else if(a=='cpc')cpT(corr(C.err),'Demande copiée : collez-la à l’IA');
   else if(a=='pvb'){C.big=!C.big;R()}
   else if(a=='mod'){C.mod=!C.mod;R();if(C.mod){const x=$('.xm-rm',b);x&&x.focus()}}
   else if(a=='jet'){C.rep='';analyse();msg='';C.step=1;R()}
   else if(a=='cpq'||a=='cpm'||a=='cpn'){const L=pts(),er=L.length?'\nLe contrôle automatique de Tableau TBI signale :\n- '+L.join('\n- ')+'\n':'',dem='Modifie l’extension (même « id » : '+C.x.id+') :\n'+(a!='cpq'&&C.rem.trim()?C.rem.trim():'corrige les points ci-dessous.')+'\n'+er+'Respecte toujours toutes les règles et redonne le JSON complet dans un seul bloc.';
    cpT(a=='cpn'?regles()+'\n\nVOICI L’EXTENSION ACTUELLE :\n```json\n'+JSON.stringify(C.o)+'\n```\n\n'+dem:dem,'Demande copiée : collez-la à l’IA, puis recollez sa réponse à l’étape 2')}
   else if(a=='keep'){t.disabled=true;const x=C.x;let m;try{m=await ajoute(C.o)}catch(e){msg=`<li class=ko>${esc(e.message)}</li>`;return R()}await charge();
    msg=`<li class=ok><b>${esc(x.nom)}</b> ${m}. ${x.type=='quiz'?'Ses questions sont dans le quiz.':x.type=='couleurs'?'Choisissez-la dans Réglages › Thème.':'Elle est dans le menu '+RN(x.menu)+'.'}${x.type=='outil'||x.type=='jeu'?` <button class="xm-bt" data-op="${x.id}"><span class=ic-play></span> Ouvrir</button>`:''}</li>`;C.rep='';C.rem='';C.idee='';C.cp=false;store.set('xmidee','');C.step=1;analyse();R()}
   else if(a=='cp'){try{await navigator.clipboard.writeText(PROMPT);toast('<span class=ic-copy></span> Prompt copié')}catch(e){const r=document.createRange();r.selectNodeContents($('.xm-pre',b));getSelection().removeAllRanges();getSelection().addRange(r);toast('Texte sélectionné : Ctrl + C pour copier')}}};
  R()}});
 FIT_NO.add('extensions');
 const S0=store.get('sess',[]).filter(id=>id.startsWith('x-'));
 /* 16-12 : bouton « + » des menus Outils et Jeux → onglet Créer une extension */
 document.addEventListener('click',e=>{if(!e.target.closest||!e.target.closest('#menu [data-xadd]'))return;e.stopPropagation();menu.classList.remove('open');curM=null;store.set('xmtab',2);
  const o=$$('#wins .win').find(w=>w._id=='extensions');if(!o)return openTool('extensions');
  const k=o._chip;if(o.classList.contains('mn')&&k&&k.isConnected)$('.mlab',k).click();o.style.zIndex=++zTop;const t=$('.xm-tabs [data-t="2"]',o);if(t)t.click()},true);
 /* 23-12 : trois entrées directes dans les Réglages (créer avec l'IA / mes extensions / masquer) au lieu de « Outils et extensions » ; n = onglet de la fenêtre */
 const ongl=n=>{$('#rsetp').classList.remove('open');store.set('xmtab',n);if(W&&W.isConnected&&W._tab){W._tab(n);const c=W._chip;if(W.classList.contains('mn')&&c&&c.isConnected)$('.mlab',c).click();W.style.zIndex=++zTop}else openTool('extensions')};
 const rb=$('#rExt');if(rb){rb.title='Décrire une idée, la faire fabriquer par une IA, l\'essayer';rb.innerHTML='<span class=ic-sparkles></span> Créer une extension avec l\'IA';rb.onclick=()=>ongl(2);
  [['rMas','eye-off','Masquer des outils','Masquer les outils, jeux et thèmes de quiz inutiles',0],['rMex','puzzle','Mes extensions','Importer, activer, ranger ou supprimer vos extensions',1]].forEach(([id,ic,t,ti,n])=>{const x=document.createElement('button');x.id=id;x.title=ti;x.innerHTML='<span class=ic-'+ic+'></span> '+t;x.onclick=()=>ongl(n);rb.after(x)})}
 charge().then(()=>S0.forEach(id=>{if(TOOLS[id]&&!$$('#wins .win').some(w=>w._id==id))try{openTool(id)}catch(e){}})).catch(e=>{console.warn('Extensions',e);ready=true;rf()});
 window._ext={charge,valide,liste:()=>EX,erreurs:()=>ERR}}
}
