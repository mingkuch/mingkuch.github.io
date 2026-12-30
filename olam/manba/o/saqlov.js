// ---------- ishonchli saqlash ----------
// 1) har yozuv ikki joyga: localStorage + IndexedDB (diskka qatʼiy);  2) ochilganda eng oldinga ketgani olinadi;
// 3) boshqa oynadagi eski oʻyin yangi yutuqlar ustidan yoza olmaydi, yutuqlar qoʻshib olinadi;  4) "eng yaxshi" nusxa alohida turadi
const K='mingkuch_olam',son=v=>+v||0,ob=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{},ar=v=>Array.isArray(v)?v:[],oqi=s=>{try{const o=JSON.parse(s);return o&&typeof o==='object'?o:null}catch(e){return null}};
export const SQ={sid:Math.random().toString(36).slice(2,9),ox:null,toxta:0,och:0,db:null,nav:null,t:0,begona:null,xato:0};
// oʻyindagi yutuqlar soni (faqat oʻsadigan narsalar): qaysi yozuv oldinda ekanini bilish uchun
export const ochko=o=>{if(!o)return-1;const q=ob(o.kq);let n=0;for(const k in ob(o.bs))n+=o.bs[k]?300:0;for(const v of ar(o.fu))n+=v?20:0;n+=ar(o.jm).length*60+son(o.mv)*12+son(o.ol)*50+son(o.sk)*50+ar(o.sn).length*6+son(q.sd)*8+son(q.n)*4+son(q.k)*4;for(const k in ob(q.g))n+=son(q.g[k])*2;for(const k in ob(q.m))n+=son(q.m[k])*2;return n};
const kat=(a,b)=>{const o={...ob(b),...ob(a)};for(const k in ob(b))if(son(b[k])>son(o[k]))o[k]=b[k];return o},tup=(a,b)=>{const L=[...ar(a)],h=new Set(L.map(x=>JSON.stringify(x)));for(const x of ar(b))if(!h.has(JSON.stringify(x)))L.push(x);return L},harf=(a,b)=>[...new Set([...String(a||''),...String(b||'')])].join('');
// a — asosiy (yangiroq) yozuv, b — ikkinchisi: b dagi hech bir yutuq yoʻqolmaydi
export function birlash(a,b){if(!a)return b;if(!b)return a;const o={...b,...a};
 for(const k of['bs','bk'])if(a[k]||b[k])o[k]=kat(a[k],b[k]);
 if(a.fu||b.fu){o.fu=[];const n=Math.max(ar(a.fu).length,ar(b.fu).length);for(let i=0;i<n;i++)o.fu[i]=ar(a.fu)[i]||ar(b.fu)[i]?1:0}
 for(const k of['jm','kr','sn'])if(a[k]||b[k])o[k]=tup(a[k],b[k]);
 for(const k of['sd','ms'])if(a[k]||b[k])o[k]=harf(a[k],b[k]);
 if(a.ruh||b.ruh)o.ruh={...ob(b.ruh),...ob(a.ruh)};
 for(const k of['ol','jo','sk','kt','kk','ko','hk','q','mv','ov','oq','px1','px2','px3','qgk'])if(a[k]!==undefined||b[k]!==undefined)o[k]=Math.max(son(a[k]),son(b[k]));
 if(typeof o.sd==='string'&&o.sd.length>son(o.mv))o.mv=o.sd.length;
 if(a.kq&&b.kq){const x=a.kq,y=b.kq,z={...y,...x};for(const k of['n','ns','k','ks','sd','yb'])z[k]=Math.max(son(x[k]),son(y[k]));z.sx=son(x.sd)===son(y.sd)?Math.max(son(x.sx),son(y.sx)):son((son(x.sd)>son(y.sd)?x:y).sx);z.g=kat(x.g,y.g);z.m=kat(x.m,y.m);z.b={...ob(y.b),...ob(x.b)};o.kq=z}
 return o}
/* --- ikkinchi joy: IndexedDB --- */
const och=()=>SQ.pr||=new Promise(f=>{try{const r=indexedDB.open('mingkuch',1);r.onupgradeneeded=()=>r.result.createObjectStore('sv');r.onsuccess=()=>{SQ.db=r.result;SQ.db.onversionchange=()=>SQ.db.close();f(SQ.db)};r.onerror=r.onblocked=()=>f(null)}catch(e){f(null)}});
const yoz=o=>{const d=SQ.db;if(!d)return;try{let t;try{t=d.transaction('sv','readwrite',{durability:'strict'})}catch(e){t=d.transaction('sv','readwrite')}const s=t.objectStore('sv');for(const k in o)s.put(o[k],k);t.onabort=()=>SQ.xato++}catch(e){SQ.xato++;SQ.db=null;SQ.pr=null;och()}};
const oqiDb=()=>och().then(d=>new Promise(f=>{if(!d)return f({});try{const s=d.transaction('sv').objectStore('sv'),o={};let n=2;for(const k of['asosiy','eng']){const r=s.get(k);r.onsuccess=()=>{o[k]=oqi(r.result);--n||f(o)};r.onerror=()=>{--n||f(o)}}}catch(e){f({})}}));
let engO=-1;
const navbat=(s,o,hoz)=>{SQ.nav=[s,o];if(!SQ.och)return;const f=()=>{SQ.t=0;const q=SQ.nav;SQ.nav=null;if(!q)return;const n=ochko(q[1]),y={asosiy:q[0]};if(n>=engO){engO=n;y.eng=q[0]}yoz(y)};if(hoz){clearTimeout(SQ.t);f()}else if(!SQ.t)SQ.t=setTimeout(f,350)};
/* --- yozish --- */
export function saqlaS(S,hoz){if(SQ.toxta)return 0;let d=null;try{d=localStorage[K]}catch(e){}
 if(d&&d!==SQ.ox){const o=oqi(d);if(o&&o.sid&&o.sid!==SQ.sid&&son(o.nn)>son(S.nn)){SQ.toxta=1;const m=birlash(o,S);m.nn=son(o.nn)+1;m.sid=SQ.sid;const s=JSON.stringify(m);try{localStorage[K]=s}catch(e){}SQ.nav=null;yoz({asosiy:s,eng:s});SQ.begona?.();return 0}}
 S.nn=son(S.nn)+1;S.vt=Date.now();S.sid=SQ.sid;const s=JSON.stringify(S);let y=1;try{localStorage[K]=s;SQ.ox=s}catch(e){SQ.xato++;y=0}navbat(s,S,hoz);return y}
/* --- ochilishda: ikki joydagi yozuvni solishtirish. true — yozuv tuzatildi, sahifa qayta ochilsin --- */
export async function solishtir(S){const D=await Promise.race([oqiDb(),new Promise(f=>setTimeout(()=>f(null),2500))]);if(!D){SQ.och=1;return false}
 let m=S;if(D.asosiy&&(son(D.asosiy.nn)>son(S.nn)))m=birlash(D.asosiy,S);if(D.eng&&ochko(D.eng)>ochko(m))m=birlash(m,D.eng);
 engO=D.eng?ochko(D.eng):-1;let tak=0;try{tak=+sessionStorage.mk_tik||0}catch(e){}
 if(m!==S&&ochko(m)>ochko(S)&&tak<2){m.nn=Math.max(son(m.nn),son(S.nn))+1;m.sid=SQ.sid;const s=JSON.stringify(m);let y=0;try{localStorage[K]=s;y=1;sessionStorage.mk_tik=tak+1}catch(e){}if(y){SQ.toxta=1;SQ.nav=null;yoz({asosiy:s,eng:s});return true}}
 SQ.och=1;if(!SQ.nav)SQ.nav=[JSON.stringify(S),S];navbat(...SQ.nav,1);try{navigator.storage?.persist?.().catch(()=>{})}catch(e){}return false}
// oʻyin ekranga qaytganda: boshqa oyna oldinga ketgan boʻlsa bilish
export const oldinda=S=>{try{const o=oqi(localStorage[K]);return!!(o&&o.sid&&o.sid!==SQ.sid&&son(o.nn)>son(S.nn))}catch(e){return false}};
