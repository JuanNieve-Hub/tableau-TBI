/* Pont avec l'application Windows « Tableau TBI » (Electron).
   Dans un navigateur, ce fichier ne fait rien.
   Dans l'application, il remplace l'API « dossiers » du navigateur (showDirectoryPicker)
   par un accès direct aux fichiers : plus d'autorisation à redonner. */
(function(){
const A=window.tbiApp;if(!A)return;
const err=(n,m)=>new DOMException(m||n,n);
const join=(p,n)=>{if(!n||/[\\/]/.test(n)||n=='.'||n=='..')throw new TypeError('Nom invalide');return p+'/'+n};
const MIME={pdf:'application/pdf',json:'application/json',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',txt:'text/plain',html:'text/html',webp:'image/webp',gif:'image/gif',svg:'image/svg+xml',mp3:'audio/mpeg',mp4:'video/mp4',webm:'video/webm'};
const typ=n=>MIME[(n.split('.').pop()||'').toLowerCase()]||'';
const toBuf=async d=>{if(d==null)return new ArrayBuffer(0);if(typeof d=='string')return new TextEncoder().encode(d).buffer;
 if(d instanceof Blob)return d.arrayBuffer();if(d instanceof ArrayBuffer)return d;if(ArrayBuffer.isView(d))return d.buffer.slice(d.byteOffset,d.byteOffset+d.byteLength);
 if(d.type=='write')return toBuf(d.data);throw new TypeError('Donnée non prise en charge')};
class FH{constructor(p,n){this.kind='file';this.name=n;this._p=p}
 async queryPermission(){return'granted'}async requestPermission(){return'granted'}
 async isSameEntry(o){return!!o&&o._p==this._p}
 async getFile(){const r=await A.lire(this._p);if(!r)throw err('NotFoundError');return new File([r.data],this.name,{lastModified:r.mtime,type:typ(this.name)})}
 async createWritable(){const parts=[],p=this._p;return{
  async write(d){parts.push(new Uint8Array(await toBuf(d)))},
  async truncate(){parts.length=0},
  async close(){await A.ecrire(p,await new Blob(parts).arrayBuffer())},
  async abort(){parts.length=0}}}}
class DH{constructor(p,n){this.kind='directory';this.name=n;this._p=p}
 async queryPermission(){return'granted'}async requestPermission(){return'granted'}
 async isSameEntry(o){return!!o&&o._p==this._p}
 /* 16-12 : resolve() comme dans l'API du navigateur (ouvrir un document TBI depuis les réglages) */
 async resolve(o){if(!o||!o._p)return null;const N=p=>String(p).replace(/[\\/]+/g,'/').replace(/\/+$/,'').normalize('NFC'),a=N(this._p),b=N(o._p);
  if(a.toLowerCase()==b.toLowerCase())return[];return b.toLowerCase().startsWith(a.toLowerCase()+'/')?b.slice(a.length+1).split('/'):null}
 async getFileHandle(n,o){const p=join(this._p,n),s=await A.stat(p);
  if(!s){if(!(o&&o.create))throw err('NotFoundError');await A.ecrire(p,new ArrayBuffer(0))}else if(s.d)throw err('TypeMismatchError');return new FH(p,n)}
 async getDirectoryHandle(n,o){const p=join(this._p,n),s=await A.stat(p);
  if(!s){if(!(o&&o.create))throw err('NotFoundError');await A.creerDossier(p)}else if(!s.d)throw err('TypeMismatchError');return new DH(p,n)}
 async removeEntry(n,o){const p=join(this._p,n);if(!await A.stat(p))throw err('NotFoundError');await A.supprimer(p,!!(o&&o.recursive))}
 async *entries(){for(const e of await A.liste(this._p))yield[e.n,e.d?new DH(this._p+'/'+e.n,e.n):new FH(this._p+'/'+e.n,e.n)]}
 async *values(){for await(const[,h]of this.entries())yield h}
 async *keys(){for await(const[n]of this.entries())yield n}
 [Symbol.asyncIterator](){return this.entries()}}
/* dossiers connus : « outils » = dossier du fichier HTML, « slides » = dossier des diaporamas */
/* 13-12 : « documents » = Mes documents ; choisir(k) ouvre le sélecteur et mémorise la racine ; fs = API générique (appli ≥ 1.2.0) */
const dossier=async k=>{const r=await A.racine(k);return r?new DH(r.p,r.n):null};
const choisir=async(k,memo)=>{if(!A.choisirRacine){const r=await A.choisirDossier(k);return r?new DH(r.p,r.n):null}const r=await A.choisirRacine(k,memo);return r?new DH(r.p,r.n):null};
const chemin=h=>h&&h._p;
const fsx=A.arbre?{arbre:(h,n)=>A.arbre(h._p,n),deplacer:(h,dest,nom)=>A.deplacer(h._p,dest._p+'/'+nom),copier:(h,dest,nom)=>A.copier(h._p,dest._p+'/'+nom),montrer:h=>A.montrer(h._p),url:h=>A.url(h._p),
 poignee:(p,n,d)=>d?new DH(p,n):new FH(p,n)}:null;
window.__tbiApp={dossier,choisir,chemin,fs:fsx,version:A.version};
window.showDirectoryPicker=async o=>{const r=await A.choisirDossier(o&&o.id||'');if(!r)throw err('AbortError');return new DH(r.p,r.n)};
document.documentElement.classList.add('tbi-app');
})();
