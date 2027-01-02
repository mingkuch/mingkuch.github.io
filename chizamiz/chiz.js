'use strict';
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const el=h=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstElementChild};
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,k)=>a+(b-a)*k;
const tuval=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const blobga=(c,t='image/png',q)=>new Promise(ok=>c.toBlob(ok,t,q));
const ik=(d,x='')=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}${x}</svg>`;
const IK={uy:ik('<path d="M15 5l-7 7 7 7"/>'),ort:ik('<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>'),old:ik('<path d="M15 14l5-5-5-5"/><path d="M20 9H10a6 6 0 0 0 0 12h3"/>'),
qosh:ik('<path d="M12 5v14M5 12h14"/>'),qat:ik('<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>'),yop:ik('<path d="M6 6l12 12M18 6L6 18"/>'),koz:ik('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
kozy:ik('<path d="M3 3l18 18M10 5.200A10 10 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3 3.600M6 7a17 17 0 0 0-4 5s4 7 10 7a10 10 0 0 0 4-.9"/>'),qulf:ik('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
tepa:ik('<path d="M12 19V5M6 11l6-6 6 6"/>'),pastga:ik('<path d="M12 5v14M6 13l6 6 6-6"/>'),uch:ik('<circle cx="5" cy="12" r="1.300" fill="currentColor"/><circle cx="12" cy="12" r="1.300" fill="currentColor"/><circle cx="19" cy="12" r="1.300" fill="currentColor"/>'),
ax:ik('<path d="M12 3v18M8 7l-5 10h5zM16 7l5 10h-5z"/>'),stiker:ik('<circle cx="12" cy="12" r="9"/><path d="M8 14s1.500 2.500 4 2.500 4-2.500 4-2.500M9 9h.01M15 9h.01"/>'),matn:ik('<path d="M5 6V4h14v2M12 4v16M9 20h6"/>'),
foto:ik('<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>'),pip:ik('<path d="M14 4l6 6M12 6l6 6M15 9l-8.500 8.500L3 21l3.500-3.500"/><path d="M16 2.500a2.800 2.800 0 0 1 5.500 5.500"/>'),ochir:ik('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'),
play:ik('<path d="M7 4l13 8-13 8z" fill="currentColor"/>'),nusxa:ik('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M4 16V6a2 2 0 0 1 2-2h10"/>'),qalam:ik('<path d="M4 20l1-4L16 5l3 3L8 19z"/>'),birlash:ik('<path d="M12 3v9M8 9l4 4 4-4M4 17h16M4 21h16"/>'),toza:ik('<path d="M3 20h18M6 16l9-12 4 3-8 11"/>'),
chizgich:ik('<path d="M4 20L20 4"/>'),turt:ik('<rect x="4" y="6" width="16" height="12" rx="1"/>'),doira:ik('<circle cx="12" cy="12" r="8.500"/>'),uchb:ik('<path d="M12 4l9 16H3z"/>'),yul:ik('<path d="M12 3l2.700 5.800 6.300.800-4.600 4.400 1.200 6.300L12 17.200 6.400 20.300l1.200-6.300L3 9.600l6.300-.800z"/>'),yur:ik('<path d="M12 20S3 14.500 3 8.700A4.700 4.700 0 0 1 12 7a4.700 4.700 0 0 1 9 1.700C21 14.500 12 20 12 20z"/>'),oq:ik('<path d="M4 12h15M13 6l6 6-6 6"/>'),bulut:ik('<path d="M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9a4.500 4.500 0 0 1 0 9z"/>')};
let xT;const xabar=(m,ms=2200)=>{const x=$('#xabar');x.textContent=m;x.classList.add('bor');clearTimeout(xT);xT=setTimeout(()=>x.classList.remove('bor'),ms)};

/* ---------- xotira (shu telefonda) ---------- */
const DB={p:null,zx:{rasm:new Map,mazmun:new Map,kitob:new Map},yomon:false,
och(){return this.p||=new Promise((ok,no)=>{let r;try{r=indexedDB.open('chizamiz',2)}catch(e){return no(e)}r.onupgradeneeded=()=>{for(const n of['rasm','mazmun','kitob'])if(!r.result.objectStoreNames.contains(n))r.result.createObjectStore(n,{keyPath:'id'})};r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);r.onblocked=()=>no(Error('band'))}).catch(e=>{this.yomon=true;return null})},
async q(n,m,f,zx){const d=await this.och();if(!d)return zx(this.zx[n]);return new Promise((ok,no)=>{const t=d.transaction(n,m),r=f(t.objectStore(n));t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error||Error('xotira'))})},
qoy(n,v){return this.q(n,'readwrite',s=>s.put(v),m=>{m.set(v.id,v)})},ol(n,id){return this.q(n,'readonly',s=>s.get(id),m=>m.get(id))},hamma(n){return this.q(n,'readonly',s=>s.getAll(),m=>[...m.values()])},ochir(n,id){return this.q(n,'readwrite',s=>s.delete(id),m=>{m.delete(id)})}};

/* ---------- asboblar ---------- */
const rgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
const rnd=Math.random;
const yogoch='<path d="M9 34l11-26 11 26z" fill="#f0cfa2"/>';
const ASB={
quy:{nom:'To‘ldirish',min:1,max:1,v:.5,o:1,tur:'quy',svg:'<path class="ch" d="M6 30q14-9 28 0l2 9q3 12-1 21t-5-7q0-9-4-9H6z"/><path d="M6 34h28l-4 52H10z" fill="#c3ccd4"/><path class="ch" d="M6 34h28l-1 11q-4-4-7 1t-7 0-7 0-5-1z"/><path d="M6 32q-3-24 14-24t14 24" fill="none" stroke="#7d8b96" stroke-width="3"/>'},
soya:{nom:'Soya',min:20,max:420,v:.5,o:.5,tur:'dab',qad:.07,sil:.5,gco:'multiply',oz:'#4b3f78',svg:'<path d="M20 4c11 10 13 20 10 30H10C7 24 9 14 20 4z" fill="#4b3f78"/><path d="M11 36h18v13H11z" fill="#c3ccd4"/><path d="M12 49h16l-2 51H14z" fill="#2b2350"/>',
 en:w=>w,dab(g,s,x,y,w){g.globalAlpha=.09;g.drawImage(s.yum,x-w/2,y-w/2,w,w)}},
nur:{nom:'Nur',min:12,max:360,v:.42,o:.6,tur:'dab',qad:.07,sil:.5,oz:'#ffffff',svg:'<path d="M20 4c11 10 13 20 10 30H10C7 24 9 14 20 4z" fill="#fff3b8" stroke="#e5a800" stroke-width="1.500"/><path d="M11 36h18v13H11z" fill="#c3ccd4"/><path d="M12 49h16l-2 51H14z" fill="#e5a800"/>',
 en:w=>w,dab(g,s,x,y,w){g.globalAlpha=.1;g.drawImage(s.yum,x-w/2,y-w/2,w,w)}},
qalam:{nom:'Qalam',min:2,max:46,v:.46,o:.95,tur:'dab',qad:.16,sil:.6,svg:yogoch+'<path class="ch" d="M16 17.500L20 8l4 9.500z"/><path d="M9 34q3.500-5 7.300 0 3.700-5 7.400 0 3.700-5 7.300 0v66H9z" fill="#ffc629"/><path d="M16.300 34v66h7.400V34z" fill="#e5a800"/>',
 en:(w,b)=>w*(.55+.6*b),dab(g,s,x,y,w){const n=w*1.5;g.globalAlpha=.34+.5*s.b;g.drawImage(s.dog[(rnd()*6)|0],x-n/2,y-n/2,n,n)}},
ruchka:{nom:'Ruchka',min:2,max:60,v:.52,o:1,tur:'seg',sil:.42,svg:'<path d="M15 30l5-22 5 22z" fill="#9aa8b5"/><circle class="ch" cx="20" cy="8.500" r="3"/><path d="M12 30h16v70H12z" fill="#22343c"/><path d="M12 42h16v8H12z" class="ch"/>',en:w=>w},
moy:{nom:'Mo‘yqalam',min:4,max:150,v:.56,o:1,tur:'seg',sil:.45,uch:1,svg:'<path class="ch" d="M20 4c9 14 9 22 7 30H13c-2-8-2-16 7-30z"/><path d="M12 34h16v17H12z" fill="#c3ccd4"/><path d="M12 39h16M12 45h16" stroke="#8d99a5" stroke-width="2"/><path d="M13 51h14l-2 49H15z" fill="#b5502a"/>',
 en:(w,b,s)=>w*(s.qalamcha?.15+1.1*b:lerp(1.1,.34,cl(s.tez/3.4)))},
marker:{nom:'Marker',min:10,max:130,v:.5,o:.5,tur:'seg',sil:.45,gco:'multiply',svg:'<path class="ch" d="M14 22l3-15 8 4v11z"/><path d="M12 22h16v12H12z" fill="#dfe6ea"/><path class="ch" d="M8 34h24v66H8z"/><path d="M8 52h24v20H8z" fill="#fff"/>',en:w=>w},
sprey:{nom:'Sprey',min:24,max:360,v:.45,o:.9,tur:'sprey',sil:.8,svg:'<path d="M15 12h10v10H15z" fill="#dfe6ea"/><circle class="ch" cx="12" cy="10" r="2"/><circle class="ch" cx="7" cy="6" r="1.600"/><circle class="ch" cx="7" cy="13" r="1.600"/><path d="M8 32q0-10 12-10t12 10z" fill="#aab6bf"/><path class="ch" d="M8 32h24v68H8z"/><path d="M8 46h24v22H8z" fill="#fff9"/>',en:w=>w},
neon:{nom:'Neon',min:4,max:70,v:.46,o:1,tur:'yol',sil:.42,svg:'<path d="M14 88V24a6 6 0 0 1 12 0v64" stroke="#14231e" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M14 88V24a6 6 0 0 1 12 0v64" style="stroke:var(--rang)" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M14 88V24a6 6 0 0 1 12 0v64" stroke="#fff" stroke-width="3.500" fill="none"/>',en:w=>w},
kamalak:{nom:'Kamalak',min:4,max:130,v:.48,o:1,tur:'seg',sil:.45,rang:s=>`hsl(${(s.uz/2.6+s.hue)%360} 95% 58%)`,svg:'<path d="M12 34l5-24h6l5 24z" fill="#ffd21f"/><path d="M8 34h24v13H8z" fill="#ff3b30"/><path d="M8 47h24v13H8z" fill="#ff9500"/><path d="M8 60h24v13H8z" fill="#34c759"/><path d="M8 73h24v27H8z" fill="#1e6bff"/>',en:w=>w},
akvarel:{nom:'Akvarel',min:16,max:260,v:.55,o:.85,tur:'dab',qad:.05,sil:.5,svg:'<path class="ch" d="M20 3c11 17 12 25 9 33H11c-3-8-2-16 9-33z" opacity=".75"/><path d="M11 36h18v15H11z" fill="#e6c45a"/><path d="M12 51h16l-3 49H15z" fill="#22343c"/>',
 en:(w,b,s)=>w*(.8+.3*s.qal),dab(g,s,x,y,w){s.qal=cl((s.qal??.5)+(rnd()-.5)*.12);g.globalAlpha=MT.length>4?.18:.07;g.drawImage(s.yum,x-w/2+(rnd()-.5)*w*.07,y-w/2+(rnd()-.5)*w*.07,w,w)}},
yulduz:{nom:'Yulduzcha',min:20,max:200,v:.42,o:1,tur:'dab',qad:.55,sil:.6,svg:'<path class="ch" d="M20 2l4.500 10 11 1.300-8 7.700 2 11L20 26.500 10.500 32l2-11-8-7.700 11-1.300z"/><path d="M17 31h6v69h-6z" fill="#7a3bf0"/><path d="M17 44h6v9h-6zM17 66h6v9h-6z" fill="#ffc629"/>',en:w=>w,
 dab(g,s,x,y,w){const n=w*(.18+.42*rnd()*rnd()+.1),a=rnd()*6.3,r=rnd()*w*.55;g.globalAlpha=.55+.45*rnd();g.fillStyle=rnd()<.25?'#fff':rnd()<.5?s.rang:s.och;yulduzcha(g,x+Math.cos(a)*r,y+Math.sin(a)*r,n,a)}},
ochir:{nom:'O‘chirg‘ich',min:10,max:320,v:.5,o:1,tur:'seg',sil:.5,gco:'destination-out',svg:'<path d="M7 30q0-16 13-16t13 16v16H7z" fill="#f2808f"/><path d="M7 46h26v54H7z" fill="#1e6bff"/><path d="M7 56h26v9H7zM7 76h26v9H7z" fill="#fff"/>',en:w=>w},
shakl:{nom:'Shakl',min:2,max:80,v:.4,o:1,tur:'shakl',sil:1,svg:'<path d="M5 12h30v88H5z" fill="#35c2f5"/><path d="M5 20h12M5 28h8M5 36h12M5 44h8M5 52h12M5 60h8M5 68h12M5 76h8" stroke="#14231e" stroke-width="2.500"/><path class="ch" d="M26 22l6 11H20z"/><circle class="ch" cx="26" cy="46" r="5.500"/><path class="ch" d="M21 58h10v10H21z"/>',en:w=>w}};
const PAL='#14161a #7a818c #c9ced6 #ffffff #e5262b #ff5a1f #ff9500 #ffd21f #a6d800 #22b14c #0b6b3a #00a8a0 #35c2f5 #1e6bff #1b2a80 #7a3bf0 #b03be0 #ff5fa8 #ffb3c9 #ffe0c2 #f2b98a #c98250 #8a4b22 #4a2512'.split(' ');
const SHK=[['chiziq','Chiziq',IK.chizgich],['oq','Strelka',IK.oq],['turt','To‘rtburchak',IK.turt],['doira','Doira',IK.doira],['uchb','Uchburchak',IK.uchb],['yul','Yulduz',IK.yul],['yur','Yurakcha',IK.yur],['bulut','Bulut',IK.bulut]];
let S={asb:'quy',rang:'#1e6bff',shakl:'doira',toliq:false,kozgu:0,ox:[],v:{},o:{}};
try{S=Object.assign(S,JSON.parse(localStorage.getItem('chizamiz')||'{}'))}catch(e){}
if(!ASB[S.asb])S.asb='quy';S.kozgu=0;
const saqS=()=>{try{localStorage.setItem('chizamiz',JSON.stringify(S))}catch(e){}};
const kat=(t=S.asb)=>{const T=ASB[t];return T.min*Math.pow(T.max/T.min,S.v[t]??T.v)},quyuq=(t=S.asb)=>S.o[t]??ASB[t].o;
function yulduzcha(g,x,y,n,a){g.beginPath();for(let i=0;i<10;i++){const r=i%2?n*.4:n,u=a+i*Math.PI/5;g[i?'lineTo':'moveTo'](x+Math.cos(u)*r,y+Math.sin(u)*r)}g.closePath();g.fill()}
const ochroq=h=>{const[r,g,b]=rgb(h);return`rgb(${lerp(r,255,.45)|0},${lerp(g,255,.45)|0},${lerp(b,255,.45)|0})`};
// qalam donalari va suv boʻyogʻi izi
function dogla(rang){return Array.from({length:6},()=>{const c=tuval(64,64),g=c.getContext('2d'),d=g.createImageData(64,64),[r,gg,b]=rgb(rang);for(let y=0;y<64;y++)for(let x=0;x<64;x++){const i=(y*64+x)*4,q=Math.hypot(x-31.5,y-31.5)/32,a=q>1?0:(1-q*q*.7)*(rnd()<.66?1:.12)*(.55+.45*rnd());d.data[i]=r;d.data[i+1]=gg;d.data[i+2]=b;d.data[i+3]=a*255}g.putImageData(d,0,0);return c})}
function mayin(rang){const c=tuval(160,160),g=c.getContext('2d'),[r,q,b]=rgb(rang),z=g.createRadialGradient(80,80,0,80,80,80);for(let i=0;i<=10;i++){const t=i/10;z.addColorStop(t,`rgba(${r},${q},${b},${Math.pow(Math.cos(t*Math.PI/2),2).toFixed(3)})`)}g.fillStyle=z;g.fillRect(0,0,160,160);return c}
function yumshoq(rang){const c=tuval(160,160),g=c.getContext('2d'),[r,q,b]=rgb(rang),z=g.createRadialGradient(80,80,0,80,80,80),f=a=>`rgba(${r},${q},${b},${a})`;z.addColorStop(0,f(.75));z.addColorStop(.62,f(.8));z.addColorStop(.86,f(1));z.addColorStop(.95,f(.35));z.addColorStop(1,f(0));g.fillStyle=z;g.fillRect(0,0,160,160);return c}

/* ---------- varaq va qatlamlar ---------- */
const stol=$('#stol'),varaq=$('#varaq');
let R=null,V={x:0,y:0,s:1},J=null,jg=null,skr=null,ost=null,og=null;
const akt=()=>R.q[R.act];
function qatlam(nom,o={}){const c=tuval(R.w,R.h);return{id:Math.random().toString(36).slice(2),c,g:c.getContext('2d'),nom,kor:true,sh:1,qulf:false,iflos:true,blob:null,...o}}
function jonliJoy(){const q=akt();$$('canvas.q',varaq).forEach(c=>c.remove());R.q.forEach((l,i)=>{l.c.className='q';l.c.style.zIndex=i*2+1;l.c.style.opacity=l.sh;l.c.style.display=l.kor?'':'none';varaq.append(l.c)});J.style.zIndex=R.act*2+2}
function qoy(){varaq.style.transform=`translate(${V.x}px,${V.y}px) scale(${V.s})`}
function joyi(){const w=innerWidth,h=stol.clientHeight,t=$('#tepa').offsetHeight,P_=$('#past'),p=P_.offsetHeight,l=w<760?40:60;if(P_.offsetLeft>w/2)return{x:118,y:8,w:P_.offsetLeft-118-120,h:h-16};return{x:l,y:t+4,w:w-l-(w<760?8:60),h:h-t-p-14}}
function sigdir(){const j=joyi();V.s=Math.min(j.w/R.w,j.h/R.h);V.x=j.x+(j.w-R.w*V.s)/2;V.y=j.y+(j.h-R.h*V.s)/2;namJoy(j);qoy()}
function yigma(c,w,h,{jonli=false,orqa=true}={}){const g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,w,h);if(orqa){g.fillStyle='#fff';g.fillRect(0,0,w,h)}g.imageSmoothingQuality='high';R.q.forEach((l,i)=>{if(!l.kor)return;g.globalAlpha=l.sh;g.drawImage(l.c,0,0,w,h);if(jonli&&i===R.act&&st&&!st.oc){g.globalAlpha=l.sh*st.o;g.globalCompositeOperation=st.T.gco||'source-over';g.drawImage(J,0,0,w,h);g.globalCompositeOperation='source-over'}});g.globalAlpha=1;return g}

/* ---------- ortga qaytarish: faqat oʻzgargan katakchalar ---------- */
const KT=128,Y={u:[],r:[],h:0,MAX:80e6};
function olKat(q,set){if(!set.size)return[];let x0=1e9,y0=1e9,x1=0,y1=0;const n=Math.ceil(R.w/KT);for(const k of set){const x=k%n,y=(k/n)|0;x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)}
const X=x0*KT,Yy=y0*KT,W=Math.min(R.w,(x1+1)*KT)-X,H=Math.min(R.h,(y1+1)*KT)-Yy,m=new Uint32Array(q.g.getImageData(X,Yy,W,H).data.buffer),o=[];
for(const k of set){const x=(k%n)*KT,y=((k/n)|0)*KT,w=Math.min(KT,R.w-x),h=Math.min(KT,R.h-y),d=new Uint32Array(w*h);let bor=0;for(let j=0;j<h;j++){const a=(y-Yy+j)*W+x-X,s=m.subarray(a,a+w);d.set(s,j*w);if(!bor)for(let i=0;i<w;i++)if(s[i]){bor=1;break}}o.push({k,x,y,w,h,d:bor?d:null})}return o}
const yozKat=(q,a)=>{for(const t of a){if(t.d)q.g.putImageData(new ImageData(new Uint8ClampedArray(t.d.buffer),t.w,t.h),t.x,t.y);else q.g.clearRect(t.x,t.y,t.w,t.h)}q.iflos=true};
const hajm=a=>a.reduce((s,t)=>s+(t.d?t.d.byteLength:40),0);
function esla(e){Y.u.push(e);Y.h+=e.h;for(const r of Y.r)Y.h-=r.h;Y.r=[];while((Y.h>Y.MAX||Y.u.length>80)&&Y.u.length>1)Y.h-=Y.u.shift().h;tugma()}
const eslaKat=(q,a)=>esla({q,a,h:hajm(a)});
function almash(e){if(e.a){const yangi=olKat(e.q,new Set(e.a.map(t=>t.k)));yozKat(e.q,e.a);Y.h+=hajm(yangi)-e.h;e.a=yangi;e.h=hajm(yangi);const i=R.q.indexOf(e.q);if(i>=0&&i!==R.act&&!e.q.qulf){R.act=i;jonliJoy()}}}
function ortga(){if(st||joy)return;const e=Y.u.pop();if(!e)return xabar('Qaytaradigan narsa yo‘q');e.a?almash(e):e.ort();Y.r.push(e);tugma();ozgardi()}
function oldga(){if(st||joy)return;const e=Y.r.pop();if(!e)return;e.a?almash(e):e.old();Y.u.push(e);tugma();ozgardi()}
const tugma=()=>{$('#t_ort').disabled=!Y.u.length;$('#t_old').disabled=!Y.r.length};
function tuzil(qil,bekor,h=0){qil();esla({ort:()=>{bekor();jonliJoy()},old:()=>{qil();jonliJoy()},h});jonliJoy();ozgardi()}

/* ---------- koʻzgu ---------- */
let MT=[[1,0,0,1,0,0]];
function kozgu(){const k=S.kozgu,X=R.w/2,Yy=R.h/2,o=[];const yon=([a,b,c,d])=>o.push([a,b,c,d,X-a*X-c*Yy,Yy-b*X-d*Yy]);yon([1,0,0,1]);if(k===2)yon([-1,0,0,1]);else if(k===4){yon([-1,0,0,1]);yon([1,0,0,-1]);yon([-1,0,0,-1])}else if(k>4){o.length=0;for(let i=0;i<k;i++){const u=i*2*Math.PI/k,c=Math.cos(u),s=Math.sin(u);yon([c,s,-s,c]);yon([-c,-s,-s,c])}}MT=o;
const sv=$('#chiziqcha');sv.setAttribute('viewBox',`0 0 ${R.w} ${R.h}`);let p='';if(k===2)p=`M${X} 0V${R.h}`;else if(k===4)p=`M${X} 0V${R.h}M0 ${Yy}H${R.w}`;else if(k>4)for(let i=0;i<k;i++){const u=i*Math.PI/k+Math.PI/2;p+=`M${X-3000*Math.cos(u)} ${Yy-3000*Math.sin(u)}L${X+3000*Math.cos(u)} ${Yy+3000*Math.sin(u)}`}sv.innerHTML=p?`<path d="${p}" stroke="#1e6bff" stroke-opacity=".4" stroke-width="4" stroke-dasharray="18 18"/>`:''}

/* ---------- chiziqdan chiqmaslik: boʻyoq faqat barmoq qoʻyilgan boʻlakda qoladi ---------- */
let NQ=null,ng=null;
function bolaklar(){const M=R.reg,w=R.w,b=new Int32Array((R.k+1)*4);for(let i=0;i<=R.k;i++){b[i*4]=w;b[i*4+1]=R.h;b[i*4+2]=b[i*4+3]=-1}for(let y=0,i=0;y<R.h;y++)for(let x=0;x<w;x++,i++){const k=M[i]*4;if(x<b[k])b[k]=x;if(y<b[k+1])b[k+1]=y;if(x>b[k+2])b[k+2]=x;if(y>b[k+3])b[k+3]=y}R.bb=b;R.nq=0}
const qaysi=p=>{const x=cl(Math.round(p.x),0,R.w-1),y=cl(Math.round(p.y),0,R.h-1);return p.x<-20||p.y<-20||p.x>R.w+20||p.y>R.h+20?0:R.reg[y*R.w+x]};
function niqob(k){if(R.nq===k)return;const o=i=>{const b=i*4;return[R.bb[b],R.bb[b+1],R.bb[b+2]-R.bb[b]+1,R.bb[b+3]-R.bb[b+1]+1]};if(R.nq)ng.clearRect(...o(R.nq));const[x,y,w,h]=o(k),d=ng.createImageData(w,h),u=new Uint32Array(d.data.buffer),M=R.reg;for(let j=0;j<h;j++){const a=(y+j)*R.w+x;for(let i=0;i<w;i++)if(M[a+i]===k)u[j*w+i]=0xff000000}ng.putImageData(d,x,y);R.nq=k}
function qirq(s){if(!s.reg||!s.ifl)return;let[x0,y0,x1,y1]=s.ifl;s.ifl=null;x0=Math.max(0,Math.floor(x0));y0=Math.max(0,Math.floor(y0));x1=Math.min(R.w,Math.ceil(x1));y1=Math.min(R.h,Math.ceil(y1));const w=x1-x0,h=y1-y0;if(w<1||h<1)return;const kes=(g,f)=>{g.save();g.setTransform(1,0,0,1,0,0);g.beginPath();g.rect(x0,y0,w,h);g.clip();g.globalAlpha=1;f();g.restore()};
kes(jg,()=>{jg.globalCompositeOperation='destination-in';jg.drawImage(NQ,0,0)});
if(s.oc){const g=s.q.g;kes(g,()=>{g.globalCompositeOperation='copy';g.drawImage(ost,0,0);g.globalCompositeOperation='destination-out';g.globalAlpha=s.o;g.drawImage(J,0,0)})}}

/* ---------- chizish ---------- */
let st=null,kad=0;
const belgi=(s,x,y,w)=>{if(s.reg){const r=w/2+18,f=s.ifl;if(f){f[0]=Math.min(f[0],x-r);f[1]=Math.min(f[1],y-r);f[2]=Math.max(f[2],x+r);f[3]=Math.max(f[3],y+r)}else s.ifl=[x-r,y-r,x+r,y+r]}const n=Math.ceil(R.w/KT),r=w/2+3;for(const m of MT){const X=m[0]*x+m[2]*y+m[4],Z=m[1]*x+m[3]*y+m[5];const a=Math.max(0,((X-r)/KT)|0),b=Math.min(n-1,((X+r)/KT)|0),c=Math.max(0,((Z-r)/KT)|0),d=Math.min(Math.ceil(R.h/KT)-1,((Z+r)/KT)|0);if(X+r<0||Z+r<0||X-r>R.w||Z-r>R.h)continue;for(let j=c;j<=d;j++)for(let i=a;i<=b;i++)s.kt.add(j*n+i)}};
function boshla(p){const q=akt(),T=ASB[S.asb];if(q.qulf){xabar('Bu qatlam qulflangan. Boshqasini tanlang');return}if(!q.kor){xabar('Bu qatlam yashirilgan');return}let reg=0;if(R.reg){reg=qaysi(p);if(!reg)return;niqob(reg)}
const oc=T.gco==='destination-out',s={T,tur:T.tur,q,o:quyuq(),w:kat(),rang:S.rang,och:ochroq(S.rang),kt:new Set,uz:0,ort:0,hue:rnd()*360,tez:0,b:p.b,qalamcha:p.pen,L:{...p},M:{...p},yol:[{...p}],t0:performance.now(),oc,bir:{...p},kq:0,reg};
if(T===ASB.qalam)s.dog=dogla(S.rang);if(T===ASB.akvarel)s.yum=yumshoq(S.rang);if(T.oz)s.yum=mayin(T.oz);
if(oc){og.setTransform(1,0,0,1,0,0);og.clearRect(0,0,R.w,R.h);og.drawImage(q.c,0,0);s.g=reg?jg:q.g;if(reg)J.style.opacity=0}else{s.g=jg;J.style.opacity=s.o*q.sh;J.style.mixBlendMode=T.gco==='multiply'?'multiply':''}
st=s;const g=s.g;g.save();g.lineCap=g.lineJoin='round';g.globalCompositeOperation=oc&&!reg?'destination-out':'source-over';g.globalAlpha=1;g.strokeStyle=g.fillStyle=s.rang;
s.en=T.en(s.w,s.b,s)*(T.uch?.3:1);
if(s.tur==='seg'){if(T.rang)g.strokeStyle=g.fillStyle=T.rang(s);nuq(s,p.x,p.y,s.en)}else if(s.tur==='dab')dab(s,p.x,p.y,T.en(s.w,s.b,s));else if(s.tur==='yol')yolChiz(s);else if(s.tur==='sprey')(function pur(){if(st!==s)return;purka(s,s.L);qirq(s);s.raf=requestAnimationFrame(pur)})();qirq(s)}
const hamM=(g,f)=>{for(const m of MT){g.setTransform(...m);f()}g.setTransform(1,0,0,1,0,0)};
function nuq(s,x,y,w){hamM(s.g,()=>{s.g.beginPath();s.g.arc(x,y,w/2,0,7);s.g.fill()});belgi(s,x,y,w)}
function dab(s,x,y,w){hamM(s.g,()=>s.T.dab(s.g,s,x,y,w));belgi(s,x,y,w*(s.T===ASB.yulduz?2.4:1.7))}
function purka(s,p){const n=Math.ceil(5+s.w*.14),g=s.g;g.globalAlpha=.75;const N=[];for(let i=0;i<n;i++){const a=rnd()*6.283,r=s.w/2*Math.pow(rnd(),.7);N.push([p.x+Math.cos(a)*r,p.y+Math.sin(a)*r,1+rnd()*2.2*(.5+s.w/260)])}hamM(g,()=>{g.beginPath();for(const[x,y,r]of N){g.moveTo(x+r,y);g.arc(x,y,r,0,7)}g.fill()});belgi(s,p.x,p.y,s.w+8)}
function bol(s,a,c,b){const d=Math.hypot(a.x-c.x,a.y-c.y)+Math.hypot(b.x-c.x,b.y-c.y),n=Math.max(1,Math.ceil(d/(s.tur==='dab'?2:Math.max(2,Math.min(9,s.w*.3)))));let px=a.x,py=a.y;const g=s.g;
for(let i=1;i<=n;i++){const t=i/n,u=1-t,x=u*u*a.x+2*u*t*c.x+t*t*b.x,y=u*u*a.y+2*u*t*c.y+t*t*b.y,l=Math.hypot(x-px,y-py);s.uz+=l;s.b=lerp(a.b,b.b,t);let w=s.T.en(s.w,s.b,s);if(s.T.uch)w*=Math.min(1,.3+s.uz/(s.w*1.6));const e0=s.en;s.en=s.T.uch?lerp(s.en,w,.28):w;
if(s.tur==='seg'){if(s.T.rang)g.strokeStyle=s.T.rang(s);g.lineWidth=(e0+s.en)/2;hamM(g,()=>{g.beginPath();g.moveTo(px,py);g.lineTo(x,y);g.stroke()});belgi(s,x,y,s.en)}
else if(s.tur==='dab'){const q=Math.max(1,s.w*s.T.qad*(MT.length>4&&s.T!==ASB.yulduz?3:1));s.ort+=l;while(s.ort>=q){s.ort-=q;const k=l?1-s.ort/l:1;dab(s,lerp(px,x,k),lerp(py,y,k),w)}}
px=x;py=y}}
function yolChiz(s){const g=s.g,L=s.yol;if(s.q_){const[a,b,c,d]=s.q_;g.setTransform(1,0,0,1,0,0);g.clearRect(a,b,c,d)}else g.clearRect(0,0,R.w,R.h);
const yol=()=>{g.beginPath();g.moveTo(L[0].x,L[0].y);if(L.length<3)g.lineTo(L[L.length-1].x+.01,L[L.length-1].y);else{for(let i=1;i<L.length-1;i++)g.quadraticCurveTo(L[i].x,L[i].y,(L[i].x+L[i+1].x)/2,(L[i].y+L[i+1].y)/2);g.lineTo(L[L.length-1].x,L[L.length-1].y)}};
hamM(g,()=>{yol();g.strokeStyle=s.rang;for(const[k,a]of[[3.4,.07],[2.6,.1],[2,.16],[1.5,.3],[1.05,.95]]){g.globalAlpha=a;g.lineWidth=s.w*k;g.stroke()}g.globalAlpha=.92;g.strokeStyle='#fff';g.lineWidth=s.w*.38;g.stroke()});g.globalAlpha=1;belgi(s,L[L.length-1].x,L[L.length-1].y,s.w*3.6);if(s.reg){s.ifl=[0,0,R.w,R.h];qirq(s)}}
function yur(p){const s=st;if(!s)return;if(s.tur==='shakl'){shaklChiz(s,p);return}
const dt=Math.max(1,p.t-s.L.t||8);s.tez=lerp(s.tez,Math.hypot(p.x-s.L.x,p.y-s.L.y)/dt*(V.s*2.2),.25);
const k=s.T.sil,q={x:lerp(s.L.x,p.x,k),y:lerp(s.L.y,p.y,k),b:lerp(s.L.b,p.b,.45),t:p.t};if(Math.hypot(q.x-s.L.x,q.y-s.L.y)<.5)return;
if(s.tur==='sprey'){s.L=q;purka(s,q);qirq(s);return}
if(s.tur==='yol'){s.yol.push(q);s.L=q;return}
const m={x:(s.L.x+q.x)/2,y:(s.L.y+q.y)/2,b:(s.L.b+q.b)/2};bol(s,s.M,s.L,m);s.M=m;s.pr=s.L;s.L=q;qirq(s)}
function tugat(p){const s=st;if(!s)return;
if(p&&s.tur!=='shakl'&&s.tur!=='sprey'){for(let i=0;i<5;i++)yur({...p,t:p.t+8*(i+1)});if(s.tur==='seg'||s.tur==='dab'){if(s.uz>1)bol(s,s.M,s.L,s.L);
if(s.T.uch&&s.pr){const dx=s.L.x-s.pr.x,dy=s.L.y-s.pr.y,d=Math.hypot(dx,dy)||1;let{x,y}=s.L,w=s.en;const g=s.g,uz=Math.min(s.w*.9,10+d*4);for(let i=1;i<=10;i++){const nx=s.L.x+dx/d*uz*i/10,ny=s.L.y+dy/d*uz*i/10;g.lineWidth=Math.max(.6,w*(1-i/10.5));hamM(g,()=>{g.beginPath();g.moveTo(x,y);g.lineTo(nx,ny);g.stroke()});belgi(s,nx,ny,w);x=nx;y=ny}}}}
if(s.tur==='yol'){yolChiz(s);s.yol.forEach((q,i)=>{const o=s.yol[i?i-1:0],n=Math.ceil(Math.hypot(q.x-o.x,q.y-o.y)/60)||1;for(let k=1;k<=n;k++)belgi(s,lerp(o.x,q.x,k/n),lerp(o.y,q.y,k/n),s.w*3.6)})}
cancelAnimationFrame(s.raf);qirq(s);s.g.restore();
if(s.oc){const a=olKat({g:og},s.kt);eslaKat(s.q,a);if(s.reg)tozaJ()}else if(s.kt.size){const a=olKat(s.q,s.kt);const g=s.q.g;g.save();g.globalAlpha=s.o;g.globalCompositeOperation=s.T.gco||'source-over';g.drawImage(J,0,0);g.restore();eslaKat(s.q,a);tozaJ()}
s.q.iflos=true;st=null;ozgardi()}
function bekor(){const s=st;if(!s)return;cancelAnimationFrame(s.raf);s.g.restore();if(s.oc){s.q.g.save();s.q.g.globalCompositeOperation='copy';s.q.g.drawImage(ost,0,0);s.q.g.restore();if(s.reg)tozaJ()}else tozaJ();st=null}
const tozaJ=()=>{jg.setTransform(1,0,0,1,0,0);jg.clearRect(0,0,R.w,R.h);J.style.opacity=1;J.style.mixBlendMode=''};
function shaklChiz(s,p){const g=s.g,a=s.bir,w=s.w;s.L=p;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,R.w,R.h);s.kt.clear();const X=Math.min(a.x,p.x),Z=Math.min(a.y,p.y),W=Math.abs(p.x-a.x),H=Math.abs(p.y-a.y),t=S.shakl,P2=new Path2D;let yopiq=true;
if(t==='chiziq'){P2.moveTo(a.x,a.y);P2.lineTo(p.x,p.y);yopiq=false}else if(t==='oq'){const u=Math.atan2(p.y-a.y,p.x-a.x),n=Math.min(Math.hypot(W,H)*.45,26+w*2.6);P2.moveTo(a.x,a.y);P2.lineTo(p.x,p.y);for(const d of[-.55,.55]){P2.moveTo(p.x,p.y);P2.lineTo(p.x-n*Math.cos(u+d),p.y-n*Math.sin(u+d))}yopiq=false}
else if(t==='turt')P2.rect(X,Z,W,H);else if(t==='doira')P2.ellipse(X+W/2,Z+H/2,W/2,H/2,0,0,7);else if(t==='uchb'){P2.moveTo(X+W/2,Z);P2.lineTo(X+W,Z+H);P2.lineTo(X,Z+H);P2.closePath()}
else if(t==='yul'){for(let i=0;i<10;i++){const r=i%2?.4:1,u=-Math.PI/2+i*Math.PI/5;P2[i?'lineTo':'moveTo'](X+W/2+Math.cos(u)*r*W/1.9,Z+H*.53+Math.sin(u)*r*H/1.9)}P2.closePath()}
else if(t==='yur'){const x=i=>X+W*i,y=i=>Z+H*i;P2.moveTo(x(.5),y(1));P2.bezierCurveTo(x(-.18),y(.52),x(.02),y(-.1),x(.3),y(.01));P2.bezierCurveTo(x(.42),y(.05),x(.48),y(.15),x(.5),y(.26));P2.bezierCurveTo(x(.52),y(.15),x(.58),y(.05),x(.7),y(.01));P2.bezierCurveTo(x(.98),y(-.1),x(1.18),y(.52),x(.5),y(1));P2.closePath()}
else{const x=i=>X+W*i,y=i=>Z+H*i;P2.moveTo(x(.22),y(1));P2.bezierCurveTo(x(-.08),y(1),x(-.06),y(.5),x(.18),y(.5));P2.bezierCurveTo(x(.16),y(.08),x(.52),y(-.14),x(.64),y(.28));P2.bezierCurveTo(x(.86),y(.16),x(.96),y(.44),x(.86),y(.55));P2.bezierCurveTo(x(1.08),y(.62),x(1.04),y(1),x(.8),y(1));P2.closePath()}
g.lineWidth=w;hamM(g,()=>{if(yopiq&&S.toliq)g.fill(P2);g.stroke(P2)});
const n=6;for(let i=0;i<=n;i++)for(let j=0;j<=n;j++)belgi(s,X+W*i/n,Z+H*j/n,Math.max(W,H)/n+w*2+60)}

/* ---------- toʻldirish ---------- */
function boyaBolak(q,k){if(!k)return;niqob(k);const b=k*4,x0=R.bb[b],y0=R.bb[b+1],w=R.bb[b+2]-x0+1,h=R.bb[b+3]-y0+1,n=Math.ceil(R.w/KT),kt=new Set;for(let j=(y0/KT)|0;j<=((y0+h-1)/KT|0);j++)for(let i=(x0/KT)|0;i<=((x0+w-1)/KT|0);i++)kt.add(j*n+i);const a=olKat(q,kt);tozaJ();jg.fillStyle=S.rang;jg.fillRect(x0,y0,w,h);jg.save();jg.beginPath();jg.rect(x0,y0,w,h);jg.clip();jg.globalCompositeOperation='destination-in';jg.drawImage(NQ,0,0);jg.restore();q.g.save();q.g.globalAlpha=quyuq();q.g.drawImage(J,x0,y0,w,h,x0,y0,w,h);q.g.restore();tozaJ();eslaKat(q,a);q.iflos=true;ozgardi()}
function quyish(p){const q=akt();if(q.qulf)return xabar('Bu qatlam qulflangan. Boshqasini tanlang');if(!q.kor)return xabar('Bu qatlam yashirilgan');if(R.reg)return boyaBolak(q,qaysi(p));const w=R.w,h=R.h;let x=p.x|0,y=p.y|0;if(x<0||y<0||x>=w||y>=h)return;
// barmoq qora chiziqqa tegsa, eng yaqin boʻsh joydan boshlanadi
const lq=R.q.filter(l=>l!==q&&l.kor&&l.qulf);if(lq.length){const n=36,X=Math.max(0,x-n),Z=Math.max(0,y-n),W=Math.min(w,x+n+1)-X,H=Math.min(h,y+n+1)-Z,ds=lq.map(l=>l.g.getImageData(X,Z,W,H).data),qo=(i,j)=>ds.some(d=>d[((j-Z)*W+i-X)*4+3]>24);if(qo(x,y)){let e=1e9,bx=x,by=y;for(let j=Z;j<Z+H;j++)for(let i=X;i<X+W;i++){const u=(i-p.x)**2+(j-p.y)**2;if(u<e&&!qo(i,j)){e=u;bx=i;by=j}}x=bx;y=by}}
const d=yigma(skr,w,h).getImageData(0,0,w,h).data,D=new Uint32Array(d.buffer),i0=y*w+x,c=D[i0],cr=c&255,cg=c>>8&255,cb=c>>16&255,[r,g,b]=rgb(S.rang);
if(Math.abs(cr-r)+Math.abs(cg-g)+Math.abs(cb-b)<6&&quyuq()>.98)return;
const m=new Uint8Array(w*h),TL=96,ok=i=>{const v=D[i];if(v===c)return true;return Math.abs((v&255)-cr)+Math.abs((v>>8&255)-cg)+Math.abs((v>>16&255)-cb)<=TL};
const sx=[x],sy=[y];let x0=x,x1=x,y0=y,y1=y;
while(sx.length){let X=sx.pop();const Z=sy.pop(),o=Z*w;if(m[o+X]||!ok(o+X))continue;let l=X;while(l>0&&!m[o+l-1]&&ok(o+l-1))l--;let u=X;while(u<w-1&&!m[o+u+1]&&ok(o+u+1))u++;m.fill(1,o+l,o+u+1);if(l<x0)x0=l;if(u>x1)x1=u;if(Z<y0)y0=Z;if(Z>y1)y1=Z;
for(const k of[Z-1,Z+1]){if(k<0||k>=h)continue;const e=k*w;let ich=false;for(let i=l;i<=u;i++){const t=!m[e+i]&&ok(e+i);if(t&&!ich){sx.push(i);sy.push(k);ich=true}else if(!t)ich=false}}}
// chet piksellar chiziq ostiga kirib tursin
const alohida=R.q.some(l=>l!==q&&l.kor&&l.qulf),n=alohida?3:2;let a0=Math.max(0,x0-n),b0=Math.max(0,y0-n),a1=Math.min(w-1,x1+n),b1=Math.min(h-1,y1+n);
let cur=m;for(let k=0;k<n;k++){const y_=new Uint8Array(cur);for(let j=b0;j<=b1;j++)for(let i=a0;i<=a1;i++){const t=j*w+i;if(!cur[t]&&((i&&cur[t-1])||(i<w-1&&cur[t+1])||(j&&cur[t-w])||(j<h-1&&cur[t+w])))y_[t]=2}cur=y_}
const W=a1-a0+1,H=b1-b0+1,ich=new ImageData(W,H),chet=new ImageData(W,H),I=new Uint32Array(ich.data.buffer),C=new Uint32Array(chet.data.buffer),px=(255<<24|b<<16|g<<8|r)>>>0;
for(let j=0;j<H;j++)for(let i=0;i<W;i++){const t=cur[(j+b0)*w+i+a0];if(t)(t===1||alohida?I:C)[j*W+i]=px}
const kt=new Set,nn=Math.ceil(w/KT);for(let j=(b0/KT)|0;j<=(b1/KT|0);j++)for(let i=(a0/KT)|0;i<=(a1/KT|0);i++)kt.add(j*nn+i);
const eski=olKat(q,kt),cc=tuval(W,H),cg2=cc.getContext('2d'),G=q.g;G.save();G.globalAlpha=quyuq();cg2.putImageData(chet,0,0);if(!alohida){G.globalCompositeOperation='destination-over';G.drawImage(cc,a0,b0);G.globalCompositeOperation='source-over'}cg2.putImageData(ich,0,0);G.drawImage(cc,a0,b0);G.restore();eslaKat(q,eski);q.iflos=true;ozgardi()}
function pipetka(p){const x=p.x|0,y=p.y|0;if(x<0||y<0||x>=R.w||y>=R.h)return;const d=yigma(skr,R.w,R.h).getImageData(x,y,1,1).data;rangQoy('#'+[...d].slice(0,3).map(v=>v.toString(16).padStart(2,'0')).join(''));S.pip=false;stol.style.cursor='';xabar('Rang olindi')}

/* ---------- barmoqlar ---------- */
const B=new Map;let hol=null,pz=null,penBor=false,teg=null;
const nuqta=e=>{const r=stol.getBoundingClientRect();return{x:(e.clientX-r.left-V.x)/V.s,y:(e.clientY-r.top-V.y)/V.s,b:e.pointerType==='pen'?cl(e.pressure||.1,.05,1):.5,pen:e.pointerType==='pen',t:e.timeStamp}};
const ikki=()=>{const[a,b]=[...B.values()];return{x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.hypot(a.x-b.x,a.y-b.y)||1,u:Math.atan2(b.y-a.y,b.x-a.x)}};
stol.addEventListener('pointerdown',e=>{if(!R)return;e.preventDefault();try{stol.setPointerCapture(e.pointerId)}catch(_){}
if(e.pointerType==='pen')penBor=true;B.set(e.pointerId,{x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY});
if(B.size===1)teg={t:performance.now(),n:1,yur:0};else if(teg)teg.n=Math.max(teg.n,B.size);
if(joy){joyBosh();return}
if(B.size===1){if(e.button===1||e.button===2||probel||(penBor&&e.pointerType==='touch')){hol='sur';pz={x:e.clientX,y:e.clientY};return}
const p=nuqta(e);if(S.pip){hol='pip';return}if(S.asb==='quy'){hol='quy';return}hol='chiz';boshla(p);if(!st)hol=null}
else if(B.size===2){if(st){const uz=Math.hypot(e.timeStamp-st.bir.t,0);if(uz<350||st.uz<14)bekor();else tugat()}hol='ikki';pz=ikki()}});
stol.addEventListener('pointermove',e=>{const b=B.get(e.pointerId);if(!b)return;const dx=e.clientX-b.x,dy=e.clientY-b.y;b.x=e.clientX;b.y=e.clientY;if(teg)teg.yur=Math.max(teg.yur,Math.hypot(b.x-b.x0,b.y-b.y0));
if(joy){joyYur(dx,dy);return}
if(hol==='chiz'&&st){const L=e.getCoalescedEvents?.()||[];for(const k of L.length?L:[e])yur(nuqta(k));if(st&&st.tur==='yol'&&!kad)kad=requestAnimationFrame(()=>{kad=0;if(st&&st.tur==='yol')yolChiz(st)});if(st&&performance.now()-(st.kq||st.t0)>650){st.kq=performance.now();kadrOl(true)}}
else if(hol==='sur'){V.x+=e.clientX-pz.x;V.y+=e.clientY-pz.y;pz={x:e.clientX,y:e.clientY};qoy()}
else if(hol==='ikki'&&B.size>=2){const n=ikki(),s=cl(V.s*n.d/pz.d,.08,9),k=s/V.s,r=stol.getBoundingClientRect(),cx=pz.x-r.left,cy=pz.y-r.top;V.x=n.x-r.left-(cx-V.x)*k;V.y=n.y-r.top-(cy-V.y)*k;V.s=s;pz=n;qoy()}});
function qoyib(e){if(!B.has(e.pointerId))return;B.delete(e.pointerId);if(joy){if(B.size)joyBosh();return}
if(hol==='chiz'&&st)e.type==='pointercancel'?bekor():tugat(nuqta(e));
else if(hol==='quy'&&e.type==='pointerup'&&teg.yur<14)quyish(nuqta(e));
else if(hol==='pip'&&e.type==='pointerup')pipetka(nuqta(e));
if(!B.size){if(teg&&teg.n>1&&teg.yur<12&&performance.now()-teg.t<330)teg.n===2?ortga():oldga();
if(hol==='ikki'){const j=joyi(),m=Math.min(j.w/R.w,j.h/R.h);if(V.s<m*.8)sigdir();else{V.x=cl(V.x,60-R.w*V.s,innerWidth-60);V.y=cl(V.y,90-R.h*V.s,stol.clientHeight-170);qoy()}}hol=null;teg=null}else if(hol==='ikki'&&B.size===1)hol='kut'}
stol.addEventListener('pointerup',qoyib);stol.addEventListener('pointercancel',qoyib);
stol.addEventListener('wheel',e=>{e.preventDefault();if(joy){joy.s=cl(joy.s*Math.exp(-e.deltaY*.002),.05,20);joyQoy();return}if(e.ctrlKey||e.metaKey||!e.deltaX&&Math.abs(e.deltaY)>40){const r=stol.getBoundingClientRect(),s=cl(V.s*Math.exp(-e.deltaY*(e.ctrlKey?.01:.0015)),.08,9),k=s/V.s,x=e.clientX-r.left,y=e.clientY-r.top;V.x=x-(x-V.x)*k;V.y=y-(y-V.y)*k;V.s=s}else{V.x-=e.deltaX;V.y-=e.deltaY}qoy()},{passive:false});
stol.addEventListener('contextmenu',e=>e.preventDefault());for(const n of['gesturestart','gesturechange','dblclick'])document.addEventListener(n,e=>e.preventDefault(),{passive:false});
for(const n of['touchstart','touchmove'])stol.addEventListener(n,e=>e.preventDefault(),{passive:false});
let probel=false;
addEventListener('keydown',e=>{if(!$('#parda').hidden){if(e.key==='Escape')yop();return}if(!R||/INPUT/.test(e.target.tagName))return;const z=e.key.toLowerCase();if((e.ctrlKey||e.metaKey)&&z==='z'){e.preventDefault();e.shiftKey?oldga():ortga()}else if((e.ctrlKey||e.metaKey)&&z==='y'){e.preventDefault();oldga()}else if(z===' '&&e.target===document.body){e.preventDefault();probel=true}else if(z==='['||z===']'){S.v[S.asb]=cl((S.v[S.asb]??ASB[S.asb].v)+(z===']'?.05:-.05));surQoy()}else if(z==='escape'&&joy)joyTugat(false)});
addEventListener('keyup',e=>{if(e.key===' ')probel=false});

/* ---------- stiker, matn va rasmni joylash ---------- */
let joy=null,jz=null;
function joylaBosh(c,{yangi=false,nom='Rasm',s}={}){const sc=s||Math.min(R.w*.9/c.width,R.h*.9/c.height,1.6);joy={c,x:R.w/2,y:R.h/2,s:sc,u:0,ax:1,yangi,nom};c.className='narsa';varaq.append(c);joyQoy();$('#joylash').hidden=false;$('#ustaxona').classList.add('joyda');joyBosh()}
function joyQoy(){const j=joy;j.c.style.transform=`translate(${j.x}px,${j.y}px) rotate(${j.u}rad) scale(${j.s*j.ax},${j.s}) translate(-50%,-50%)`}
function joyBosh(){jz=B.size>=2?ikki():null}
function joyYur(dx,dy){if(B.size>=2){const n=ikki();if(jz){joy.s=cl(joy.s*n.d/jz.d,.04,20);joy.u+=n.u-jz.u;joy.x+=(n.x-jz.x)/V.s;joy.y+=(n.y-jz.y)/V.s}jz=n}else{joy.x+=dx/V.s;joy.y+=dy/V.s}joyQoy()}
function joyTugat(ok){const j=joy;joy=null;j.c.remove();$('#joylash').hidden=true;$('#ustaxona').classList.remove('joyda');if(!ok)return;
const chiz=g=>{g.save();g.imageSmoothingQuality='high';g.translate(j.x,j.y);g.rotate(j.u);g.scale(j.s*j.ax,j.s);g.drawImage(j.c,-j.c.width/2,-j.c.height/2);g.restore()};
if(j.yangi&&R.q.length<5){const q=qatlam(j.nom),eski=R.act;chiz(q.g);const jy=R.q.findIndex(l=>l.qulf),i=jy>=0?jy:R.act+1;tuzil(()=>{R.q.splice(i,0,q);R.act=i},()=>{R.q.splice(R.q.indexOf(q),1);R.act=Math.min(eski,R.q.length-1)},R.w*R.h*4);return}
const q=akt();if(q.qulf)return xabar('Bu qatlam qulflangan');const r=Math.hypot(j.c.width,j.c.height)*j.s/2+4,nn=Math.ceil(R.w/KT),kt=new Set;for(let y=Math.max(0,(j.y-r)/KT|0);y<=Math.min(Math.ceil(R.h/KT)-1,(j.y+r)/KT|0);y++)for(let x=Math.max(0,(j.x-r)/KT|0);x<=Math.min(nn-1,(j.x+r)/KT|0);x++)kt.add(y*nn+x);
const a=olKat(q,kt);chiz(q.g);eslaKat(q,a);q.iflos=true;ozgardi()}
function emojiRasm(m){const c=tuval(520,520),g=c.getContext('2d');g.font='400px "Apple Color Emoji","Noto Color Emoji",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(m,260,280);return c}
function matnRasm(m){const f='700 170px Shantell,system-ui',t=tuval(8,8).getContext('2d');t.font=f;const q=m.split('\n'),w=Math.max(...q.map(x=>t.measureText(x).width)),c=tuval(Math.min(4000,Math.ceil(w)+60),q.length*210+50),g=c.getContext('2d');g.font=f;g.fillStyle=S.rang;g.textAlign='center';g.textBaseline='middle';q.forEach((x,i)=>g.fillText(x,c.width/2,130+i*210));return c}
$('#fayl').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f||!R)return;try{const u=URL.createObjectURL(f),i=new Image;i.src=u;await i.decode();const k=Math.min(1,1600/Math.max(i.naturalWidth,i.naturalHeight)),c=tuval(Math.round(i.naturalWidth*k),Math.round(i.naturalHeight*k));c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);joylaBosh(c,{yangi:true,nom:'Foto',s:Math.min(R.w/c.width,R.h/c.height)})}catch(_){xabar('Bu rasmni ochib bo‘lmadi')}};
$('#joylash').onclick=e=>{const b=e.target.closest('[data-j]');if(!b||!joy)return;if(b.dataset.j==='a'){joy.ax*=-1;joyQoy()}else joyTugat(b.dataset.j==='ok')};
$('[data-j=x]').innerHTML=IK.yop;$('[data-j=a]').innerHTML=IK.ax;

/* ---------- namuna: asl rasm, ustiga bosilsa rangi olinadi ---------- */
const nam=$('#namuna');let nc=null,nkat=false;
async function namOch(){nc=null;if(!R.varaq){nam.hidden=true;return}const i=await rasmOch(R.varaq.nam,'image/jpeg'),c=$('canvas',nam);c.width=i.naturalWidth;c.height=i.naturalHeight;nc=c.getContext('2d',{willReadFrequently:true});nc.drawImage(i,0,0);nkat=false;namKor(S.nam!==false)}
function namKor(b){nam.hidden=!b;$('#t_nam').classList.toggle('yoq',b);$('#t_nam').setAttribute('aria-pressed',b)}
function namYop(){nam.hidden=true;nc=null}
function namJoy(j){if(!nc||nam.hidden)return;const a=R.w/R.h,c=$('canvas',nam),bos=j.h-R.h*V.s;let w,x,y;if(nkat){w=Math.min(innerWidth-36,(j.h-10)*a,760);x=(innerWidth-w)/2;y=j.y+4}
else if(bos>150){const h=Math.min(bos-26,420);w=Math.min(h*a,j.w-20);x=j.x+(j.w-w)/2;V.y=j.y;y=j.y+R.h*V.s+14}
else{const yon=j.w-R.w*V.s;if(yon>260){w=Math.min(yon/2-24,300,(j.h-10)*a);x=V.x+R.w*V.s+14;y=j.y+4}else if($('#past').offsetLeft>innerWidth/2){w=Math.min(112,(j.h-130)*a);x=$('#past').offsetLeft-w-18;y=118}else{w=Math.min(118,innerWidth*.3)*Math.min(1.25,Math.max(.8,a));x=innerWidth-w-14;y=j.y+8}}
c.style.width=w+'px';c.style.height=w/a+'px';nam.style.left=x+'px';nam.style.top=y+'px';nam.classList.toggle('katta',nkat)}
{let b=null;nam.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;e.preventDefault();nam.setPointerCapture(e.pointerId);b={x:e.clientX,y:e.clientY,l:nam.offsetLeft,t:nam.offsetTop,y_:0}});
nam.addEventListener('pointermove',e=>{if(!b)return;const dx=e.clientX-b.x,dy=e.clientY-b.y;b.y_=Math.max(b.y_,Math.hypot(dx,dy));if(b.y_>8&&!nkat){nam.style.left=cl(b.l+dx,-nam.offsetWidth*.5,innerWidth-nam.offsetWidth*.5)+'px';nam.style.top=cl(b.t+dy,0,innerHeight-60)+'px'}});
nam.addEventListener('pointerup',e=>{if(!b)return;const z=b;b=null;if(z.y_>8)return;const c=$('canvas',nam),q=c.getBoundingClientRect(),x=(e.clientX-q.left)/q.width*c.width|0,y=(e.clientY-q.top)/q.height*c.height|0;if(x<0||y<0||x>=c.width||y>=c.height)return;const d=nc.getImageData(Math.max(0,x-1),Math.max(0,y-1),3,3).data,t=[0,0,0];for(let i=0;i<d.length;i+=4)for(let j=0;j<3;j++)t[j]+=d[i+j]/9;rangQoy('#'+t.map(v=>Math.min(255,Math.round(v)).toString(16).padStart(2,'0')).join(''));if(nkat){nkat=false;sigdir()}xabar('Namunadan rang olindi')});
nam.addEventListener('pointercancel',()=>{b=null})}
$('#n_kat').innerHTML=ik('<path d="M4 10V4h6M20 14v6h-6M4 4l7 7M20 20l-7-7"/>');$('#n_yop').innerHTML=IK.yop;
$('#n_kat').onclick=()=>{nkat=!nkat;sigdir()};$('#n_yop').onclick=()=>{S.nam=false;saqS();namKor(false);sigdir()};$('#t_nam').innerHTML=IK.foto;$('#t_nam').onclick=()=>{const b=nam.hidden;S.nam=b;saqS();namKor(b);nkat=false;sigdir()};

/* ---------- saqlash ---------- */
let sT=0,saqlanyapti=null;
function ozgardi(){R.yangi=Date.now();R.iflos=true;kadrOl();clearTimeout(sT);sT=setTimeout(()=>{if(st||joy){ozgT();return}saqla()},2200)}
const ozgT=()=>{clearTimeout(sT);sT=setTimeout(()=>st||joy?ozgT():saqla(),1200)};
async function saqla(){if(!R||!R.iflos)return saqlanyapti;if(saqlanyapti)await saqlanyapti;if(!R||!R.iflos)return;const r=R;r.iflos=false;
return saqlanyapti=(async()=>{try{for(const q of r.q)if(q.iflos||!q.blob){q.iflos=false;q.blob=await (await blobga(q.c)).arrayBuffer()}
if(R!==r&&!r.yopildi)return;const k=420/Math.max(r.w,r.h),c=tuval(Math.round(r.w*k),Math.round(r.h*k)),g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.imageSmoothingQuality='high';for(const q of r.q)if(q.kor){g.globalAlpha=q.sh;g.drawImage(q.c,0,0,c.width,c.height)}
await DB.qoy('mazmun',{id:r.id,act:r.act,kadr:r.kadr,varaq:r.varaq,q:r.q.map(q=>({nom:q.nom,kor:q.kor,sh:q.sh,qulf:q.qulf,blob:q.blob}))});await DB.qoy('rasm',{id:r.id,nom:r.nom,w:r.w,h:r.h,turi:r.turi,yaratildi:r.yaratildi,yangi:r.yangi||Date.now(),kich:await(await blobga(c)).arrayBuffer()});if(DB.yomon&&!DB.ayt){DB.ayt=1;xabar('Bu oynada rasmlar saqlanmaydi. Oddiy oynada oching',4000)}}
catch(e){r.iflos=true;console.warn(e);xabar(/quota/i.test(e&&e.name||'')?'Telefonda joy tugadi. Eski rasmlarni o‘chiring':'Saqlab bo‘lmadi, yana urinaman',3500)}finally{saqlanyapti=null}})()}
addEventListener('pagehide',()=>saqla());document.addEventListener('visibilitychange',()=>{if(document.hidden){if(st)tugat();saqla()}});

/* ---------- chizilish videosi uchun kadrlar ---------- */
let kq=Promise.resolve();
function kadrOl(jonli=false){const r=R,k=640/Math.max(R.w,R.h),c=tuval(Math.round(R.w*k/2)*2,Math.round(R.h*k/2)*2);yigma(c,c.width,c.height,{jonli});kq=kq.then(async()=>{const b=await blobga(c,'image/jpeg',.82);c.width=0;r.kadr.push(await b.arrayBuffer());if(r.kadr.length>360)r.kadr=r.kadr.filter((_,i)=>i%2===0||i===r.kadr.length-1)})}

/* ---------- ochish ---------- */
const rle=M=>{const o=[];for(let i=0;i<M.length;){let j=i+1;while(j<M.length&&M[j]===M[i]&&j-i<65535)j++;o.push(M[i],j-i);i=j}return Uint16Array.from(o)},unrle=(a,n)=>{const M=new Uint16Array(n);for(let i=0,p=0;i<a.length;i+=2){M.fill(a[i],p,p+a[i+1]);p+=a[i+1]}return M};
const rasmOch=async(b,t='image/png')=>{const u=URL.createObjectURL(new Blob([b],{type:t})),i=new Image;i.src=u;try{await i.decode()}finally{setTimeout(()=>URL.revokeObjectURL(u),1e4)}return i};
// varaq: {reg,k,nam,ranglar} boʻyash kitobidan; eski rasmlarda boʻlmaydi
async function och(r,m,v){v=v||m?.varaq||null;R={...r,q:[],act:0,kadr:m?.kadr||[],iflos:false,varaq:v&&{reg:v.reg,k:v.k,nam:v.nam,ranglar:v.ranglar}};if(!J||J.width!==R.w||J.height!==R.h){J?.remove();J=tuval(R.w,R.h);J.id='jonli';jg=J.getContext('2d');skr=tuval(R.w,R.h);skr.getContext('2d',{willReadFrequently:true});ost=tuval(R.w,R.h);og=ost.getContext('2d');NQ=tuval(R.w,R.h);ng=NQ.getContext('2d')}else ng.clearRect(0,0,R.w,R.h);
if(v){R.reg=unrle(v.reg,R.w*R.h);R.k=v.k;bolaklar()}
varaq.style.width=R.w+'px';varaq.style.height=R.h+'px';varaq.append(J);tozaJ();Y.u=[];Y.r=[];Y.h=0;S.kozgu=0;S.pip=false;
if(m)for(const k of m.q){const q=qatlam(k.nom,{kor:k.kor,sh:k.sh,qulf:k.qulf,blob:k.blob,iflos:false});try{q.g.drawImage(await rasmOch(k.blob),0,0)}catch(e){console.warn(e)}R.q.push(q)}
else{R.q.push(qatlam('Rang'));const q=qatlam('Chiziqlar',{qulf:true});q.g.drawImage(await rasmOch(v.chiz),0,0);R.q.push(q)}
R.act=m?Math.min(m.act,R.q.length-1):0;$('#ustaxona').classList.toggle('boyash',!!v);$('#bosh').hidden=true;$('#ustaxona').hidden=false;document.body.style.overflow='hidden';palitra();jonliJoy();kozgu();tugma();await namOch();sigdir();if(v&&S.asb==='shakl')S.asb='quy';tanla(m?S.asb:'quy');if(!m){R.iflos=true;kadrOl();saqla();navigator.storage?.persist?.().catch(()=>{})}history.pushState({r:1},'')}
const yangiId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
function yangiRasm(v){const n=Date.now();return och({id:yangiId(),nom:v.nom,w:v.w,h:v.h,turi:'kitob',yaratildi:n,yangi:n},null,{reg:v.reg,k:v.k,nam:v.nam,ranglar:v.ranglar,chiz:v.chiz})}
async function yopish(){if(!R)return;if(st)tugat();if(joy)joyTugat(false);clearTimeout(sT);const r=R;r.yopildi=true;await kq;await saqla();await saqlanyapti;namYop();R=null;r.q.forEach(q=>{q.c.remove();q.c.width=0});$('#ustaxona').hidden=true;$('#bosh').hidden=false;document.body.style.overflow='';$('#ustaxona').classList.remove('boyash');await Promise.all([kitob(),devor()])}
addEventListener('popstate',()=>{if(!$('#parda').hidden){yop();if(R)history.pushState({r:1},'')}else if(R)yopish()});
$('#t_uy').onclick=()=>history.state?.r?history.back():yopish();

/* ---------- boshqaruv paneli ---------- */
for(const[i,k]of[['t_uy','uy'],['t_ort','ort'],['t_old','old'],['t_qosh','qosh'],['t_qat','qat']])$('#'+i).innerHTML=IK[k];
$('#t_ort').onclick=ortga;$('#t_old').onclick=oldga;
$('#asboblar').innerHTML=Object.entries(ASB).map(([k,t])=>`<button data-a="${k}" aria-label="${t.nom}"><span class="a"><svg viewBox="0 0 40 100">${t.svg}</svg></span><b>${t.nom}</b></button>`).join('');
function palitra(){const b=c=>`<button data-c="${c}" aria-label="Rang ${c}"><i style="background:${c}"></i></button>`,v=R?.varaq?.ranglar||[];$('#palitra').innerHTML=(v.length?v.map(b).join('')+'<hr>':'')+PAL.filter(c=>!v.includes(c)).map(b).join('');$('#palitra').scrollTo(0,0);rangQoy(v.length&&!v.includes(S.rang)&&!PAL.includes(S.rang)?v[0]:S.rang)}
$('#asboblar').onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;const k=b.dataset.a;if(k==='shakl')shaklOyna();tanla(k)};
$('#palitra').onclick=e=>{const b=e.target.closest('[data-c]');if(b)rangQoy(b.dataset.c)};
function tanla(k){S.asb=k;S.pip=false;$$('#asboblar button').forEach(b=>{const h=b.dataset.a===k;b.classList.toggle('bor',h);b.setAttribute('aria-pressed',h);if(h&&b.offsetParent){const p=$('#asboblar');p.scrollTo({left:b.offsetLeft-(p.clientWidth-b.offsetWidth)/2,top:b.offsetTop-(p.clientHeight-b.offsetHeight)/2,behavior:'smooth'})}});$('#s_kat').style.visibility=k==='quy'?'hidden':'';surQoy();saqS()}
function rangQoy(c){S.rang=c.toLowerCase();document.documentElement.style.setProperty('--rang',S.rang);$$('#palitra button').forEach(b=>b.classList.toggle('bor',b.dataset.c===S.rang));if(!PAL.includes(S.rang)&&!R?.varaq?.ranglar.includes(S.rang))S.ox=[S.rang,...S.ox.filter(x=>x!==S.rang)].slice(0,10);if(['ochir','soya','nur'].includes(S.asb)&&R)tanla(R.varaq?'quy':'qalam');saqS()}
function surQoy(){for(const[i,v]of[['s_kat',S.v[S.asb]??ASB[S.asb].v],['s_och',quyuq()]]){const s=$('#'+i);$('i',s).style.top=`calc(14px + (100% - 28px)*${1-v})`;s.setAttribute('aria-valuenow',Math.round(v*100))}}
function kozQoy(t){const k=$('#koz');k.hidden=false;const w=cl(kat()*V.s,2,170);k.innerHTML=t==='o'?`<svg width="190" height="190"><defs><pattern id="sh" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M0 0h10v10H0zM10 10h10v10H10z" fill="#d4dcd9"/></pattern></defs><circle cx="95" cy="80" r="52" fill="url(#sh)"/><circle cx="95" cy="80" r="52" fill="${S.rang}" opacity="${quyuq()}"/><text x="95" y="168" text-anchor="middle" font-family="Shantell" font-weight="700" font-size="22" fill="#14231e">${Math.round(quyuq()*100)}%</text></svg>`:`<svg width="190" height="190"><circle cx="95" cy="95" r="${w/2}" fill="${S.asb==='ochir'?'#f2808f':ASB[S.asb].oz||S.rang}" stroke="#14231e22"/></svg>`}
for(const[i,t]of[['s_kat','v'],['s_och','o']]){const s=$('#'+i);const q=e=>{const r=s.getBoundingClientRect(),v=cl(1-(e.clientY-r.top-14)/(r.height-28));S[t][S.asb]=t==='o'?Math.max(.05,v):v;surQoy();kozQoy(t)};s.onpointerdown=e=>{e.preventDefault();s.setPointerCapture(e.pointerId);q(e)};s.onpointermove=e=>{if(s.hasPointerCapture(e.pointerId))q(e)};s.onpointerup=s.onpointercancel=()=>{$('#koz').hidden=true;saqS()};s.onkeydown=e=>{const d={ArrowUp:.05,ArrowRight:.05,ArrowDown:-.05,ArrowLeft:-.05}[e.key];if(d){e.preventDefault();const T=ASB[S.asb];S[t][S.asb]=cl((S[t][S.asb]??T[t])+d,t==='o'?.05:0);surQoy();saqS()}}}

/* ---------- oynalar ---------- */
let yopF=null,oldF=null;
function oyna(h,f){oldF=oldF||document.activeElement;const p=$('#parda'),o=$('#oyna');o.innerHTML=h;p.hidden=false;o.scrollTop=0;yopF=f||null;const t=$('h3 .tg',o);if(t)t.onclick=yop;(t||$('button',o))?.focus({preventScroll:true});return o}
function yop(){const f=yopF;yopF=null;$('#parda').hidden=true;$('#oyna').innerHTML='';if(f)f();oldF?.focus?.({preventScroll:true});oldF=null}
$('#parda').onclick=e=>{if(e.target.id==='parda')yop()};
const sarl=t=>`<h3>${t}<button class="tg" aria-label="Yopish">${IK.yop}</button></h3>`;
function shaklOyna(){const o=oyna(sarl('Qaysi shakl?')+`<div class="tanlov">${SHK.map(([k,n,i])=>`<button data-s="${k}" class="${S.shakl===k?'bor':''}">${i}${n}</button>`).join('')}</div><h4>Ko‘rinishi</h4><div class="tanlov" style="grid-template-columns:1fr 1fr"><button data-t="0" class="${S.toliq?'':'bor'}">Faqat chiziq</button><button data-t="1" class="${S.toliq?'bor':''}">Ichi bo‘yalgan</button></div>`);
o.onclick=e=>{const b=e.target.closest('[data-s],[data-t]');if(!b)return;if(b.dataset.s){S.shakl=b.dataset.s;saqS();yop();xabar('Varaqda barmoqni torting')}else{S.toliq=b.dataset.t==='1';saqS();shaklOyna()}}}
const EMO='😀😂😍😎🥳😱😴🤖👻👽🐱🐶🦊🐼🐯🦁🐵🐸🐰🐻🐲🦄🐬🦋🐝🌸🌹🌻🌲🌵🍎🍉🍓🍕🍔🍦🎂🍿⚽🏀🏆🎮🚗🏎️✈️🚀🛸⭐🌙☀️🌈⚡🔥❄️💧❤️💙💛💥💯🎈🎁👑💎🗡️🛡️🎵💬'.match(/\p{Extended_Pictographic}\uFE0F?/gu);
const KZ=[[0,'Oddiy','<circle cx="12" cy="12" r="3"/>'],[2,'Yonma-yon','<path d="M12 2v20" stroke-dasharray="3 3"/><path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>'],[4,'To‘rt tomon','<path d="M12 2v20M2 12h20" stroke-dasharray="3 3"/><path d="M7 7h.01M17 7h.01M7 17h.01M17 17h.01"/>'],[6,'Mandala','<circle cx="12" cy="12" r="3"/><path d="M12 2v5M12 17v5M3.300 7l4.400 2.500M16.300 14.500l4.400 2.500M20.700 7l-4.400 2.500M7.700 14.500L3.300 17"/>']];
function qoshOyna(){const o=oyna(sarl('Qo‘shish')+`<div class="tanlov"><button data-q="stiker">${IK.stiker}Stiker</button><button data-q="matn">${IK.matn}Matn</button>${R.varaq?`<button data-q="qat">${IK.qat}Qatlamlar</button>`:`<button data-q="foto">${IK.foto}Foto</button>`}<button data-q="pip">${IK.pip}Rang olish</button></div>${R.varaq?'':`<h4>Ko‘zgu: bir chizsangiz, hamma tomonda chiqadi</h4><div class="tanlov">${KZ.map(([k,n,i])=>`<button data-k="${k}" class="${S.kozgu===k?'bor':''}">${ik(i)}${n}</button>`).join('')}</div>`}`);
o.onclick=e=>{const b=e.target.closest('[data-q],[data-k]');if(!b)return;if(b.dataset.k){S.kozgu=+b.dataset.k;kozgu();yop();if(S.kozgu)xabar('Ko‘zgu yoqildi');return}const q=b.dataset.q;if(q==='stiker')stikerOyna();else if(q==='matn')matnOyna();else if(q==='qat')qatOyna();else if(q==='foto'){yop();$('#fayl').click()}else{yop();pipYoq()}}}
const pipYoq=()=>{S.pip=true;stol.style.cursor='cell';xabar('Rang olinadigan joyni bosing',3000)};
function stikerOyna(){const o=oyna(sarl('Stiker')+`<div class="emoji">${EMO.map(m=>`<button>${m}</button>`).join('')}</div>`);o.onclick=e=>{const b=e.target.closest('.emoji button');if(b){const m=b.textContent;yop();joylaBosh(emojiRasm(m),{s:.9})}}}
function matnOyna(){const o=oyna(sarl('Matn')+`<form><input type="text" maxlength="60" placeholder="Nima yozamiz?" aria-label="Matn" autocomplete="off"><div class="qator"><button class="asosiy">Qo‘yish</button></div></form>`);$('input',o).focus();$('form',o).onsubmit=async e=>{e.preventDefault();const m=$('input',o).value.trim();if(!m)return;yop();try{await document.fonts.load('700 170px Shantell',m)}catch(_){}joylaBosh(matnRasm(m))}}
$('#t_qosh').onclick=qoshOyna;
// qatlamlar
function qatOyna(){const o=oyna(sarl('Qatlamlar')+`<div id="qr">${R.q.map((q,i)=>`<div class="qat ${i===R.act?'bor':''} ${q.kor?'':'kor0'}" data-i="${i}"><button class="nomi" data-d="tanla" style="display:flex;gap:10px;align-items:center"><span class="kich"></span><span>${q.nom}${q.qulf?' 🔒':''}</span></button><button class="tg" data-d="kor" aria-label="${q.kor?'Yashirish':'Ko‘rsatish'}">${q.kor?IK.koz:IK.kozy}</button><button class="tg" data-d="tep" aria-label="Tepaga" ${i===R.q.length-1?'disabled':''}>${IK.tepa}</button><button class="tg" data-d="och" aria-label="O‘chirish" ${R.q.length<2?'disabled':''}>${IK.ochir}</button></div>`).reverse().join('')}</div><h4>«${akt().nom}» quyuqligi</h4><input type="range" min="5" max="100" value="${Math.round(akt().sh*100)}" aria-label="Qatlam quyuqligi"><div class="qator"><button class="asosiy" data-d="yangi" ${R.q.length>4?'disabled style="opacity:.45"':''}>Yangi qatlam</button><button class="oddiy" data-d="toza">Tozalash</button></div>`);
$$('.qat',o).forEach(d=>{const q=R.q[d.dataset.i],c=tuval(96,Math.round(96*R.h/R.w));c.getContext('2d').drawImage(q.c,0,0,c.width,c.height);$('.kich',d).append(c)});
const r=$('input',o);let bosh=akt().sh;r.oninput=()=>{akt().sh=r.value/100;jonliJoy()};r.onchange=()=>{const q=akt(),a=bosh,b=r.value/100;bosh=b;tuzil(()=>{q.sh=b},()=>{q.sh=a})};
o.onclick=e=>{const b=e.target.closest('[data-d]');if(!b||b.disabled)return;const d=b.dataset.d,i=+(b.closest('.qat')?.dataset.i??R.act),q=R.q[i],act=akt();
const topAkt=()=>{R.act=Math.max(0,R.q.indexOf(act));if(R.q[R.act].qulf){const k=R.q.findIndex(x=>!x.qulf);if(k>=0)R.act=k}};
if(d==='tanla'){if(q.qulf){tasdiq('Chiziqlar qulfi ochilsinmi?','Ochilsa, chiziqlarni ham o‘chirish va bo‘yash mumkin bo‘ladi.','Ochish',()=>{q.qulf=false;R.act=i;jonliJoy();ozgardi()});return}R.act=i;jonliJoy()}
else if(d==='kor')tuzil(()=>{q.kor=!q.kor},()=>{q.kor=!q.kor});
else if(d==='tep')tuzil(()=>{const k=R.q.indexOf(q);R.q.splice(k,1);R.q.splice(k+1,0,q);topAkt()},()=>{const k=R.q.indexOf(q);R.q.splice(k,1);R.q.splice(k-1,0,q);topAkt()});
else if(d==='och')tuzil(()=>{R.q.splice(R.q.indexOf(q),1);topAkt()},()=>{R.q.splice(i,0,q);topAkt()},R.w*R.h*4);
else if(d==='yangi'){const n=qatlam(`${R.q.length+1}-qatlam`),k=R.act+1,a=R.act;tuzil(()=>{R.q.splice(k,0,n);R.act=k},()=>{R.q.splice(R.q.indexOf(n),1);R.act=Math.min(a,R.q.length-1)})}
else if(d==='toza'){if(act.qulf)return xabar('Bu qatlam qulflangan');const kt=new Set;for(let k=0;k<Math.ceil(R.w/KT)*Math.ceil(R.h/KT);k++)kt.add(k);const a=olKat(act,kt);act.g.clearRect(0,0,R.w,R.h);eslaKat(act,a);act.iflos=true;ozgardi();yop();xabar('Tozalandi. Ortga qaytarsa bo‘ladi');return}
qatOyna()}}
$('#t_qat').onclick=qatOyna;
function tasdiq(t,m,b,f,xavf){const o=oyna(sarl(t)+`<p>${m}</p><div class="qator"><button class="oddiy" data-x>Yo‘q, qolsin</button><button class="${xavf?'oddiy xavf':'asosiy'}" data-ha>${b}</button></div>`);$('[data-x]',o).onclick=yop;$('[data-ha]',o).onclick=()=>{yop();f()}}
// dunyodagi ranglar: 12 oila, har birida 72 tus, yana teri va kulranglar
const TUS=(()=>{const gm=v=>v<=.0031308?v*12.92:1.055*v**(1/2.4)-.055,f=(L,C,h)=>{const a=C*Math.cos(h),b=C*Math.sin(h),l=(L+.3963377774*a+.2158037573*b)**3,m=(L-.1055613458*a-.0638541728*b)**3,s=(L-.0894841775*a-1.291485548*b)**3;return[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s]},ich=v=>v.every(x=>x>=-.0005&&x<=1.0005),
rang=(L,k,H)=>{const h=H*Math.PI/180;let a=0,b=.4;for(let i=0;i<18;i++){const c=(a+b)/2;ich(f(L,c,h))?a=c:b=c}return'#'+f(L,a*k,h).map(v=>Math.round(255*cl(gm(cl(v)))).toString(16).padStart(2,'0')).join('')},
Ls=[.95,.89,.83,.77,.71,.65,.59,.53,.47,.41,.35,.28],bor=new Set,oila=(q)=>q.filter(c=>!bor.has(c)&&bor.add(c));
const T=[['Qizil',27],['To‘q sariq',52],['Sariq',95],['Och yashil',122],['Yashil',146],['Zumrad',168],['Feruza',198],['Havorang',232],['Ko‘k',262],['Siyohrang',290],['Binafsha',318],['Pushti',356]].map(([n,h])=>[n,oila([[1,-9],[1,0],[1,9],[.74,0],[.5,0],[.28,0]].flatMap(([k,d])=>Ls.map(L=>rang(L,k,h+d))))]);
T.push(['Teri va jigarrang',oila([[.3,48],[.42,55],[.55,62],[.7,68]].flatMap(([k,h])=>[.96,.93,.9,.86,.81,.75,.68,.6,.52,.44,.36,.27].map(L=>rang(L,k,h))))]);T.push(['Oq, kulrang, qora',oila(Array.from({length:24},(_,i)=>'#'+Math.round(255-i*255/23).toString(16).padStart(2,'0').repeat(3)))]);return T})();
const TSON=TUS.reduce((a,t)=>a+t[1].length,0);
// rang
const hsv2=(h,s,v)=>{const f=n=>{const k=(n+h/60)%6;return v-v*s*Math.max(0,Math.min(k,4-k,1))};return'#'+[f(5),f(3),f(1)].map(x=>Math.round(x*255).toString(16).padStart(2,'0')).join('')};
const hsv=c=>{const[r,g,b]=rgb(c).map(x=>x/255),v=Math.max(r,g,b),d=v-Math.min(r,g,b);let h=0;if(d)h=v===r?((g-b)/d+6)%6:v===g?(b-r)/d+2:(r-g)/d+4;return[h*60,v?d/v:0,v]};
$('#r_hozir').onclick=()=>{let[h,s,v]=hsv(S.rang);const tg=c=>`<button data-c="${c}" style="background:${c}" aria-label="${c}"></button>`,vr=R?.varaq?.ranglar||[];const o=oyna(sarl('Ranglar')+`<div id="sv"><i></i></div><div id="tus"><i></i></div><div class="qator"><button class="oddiy" data-p>Rasmdan rang olish</button><button class="asosiy" data-ok>Tayyor</button></div>${vr.length?`<h4>Shu rasmning ranglari</h4><div class="tuslar">${vr.map(tg).join('')}</div>`:''}${S.ox.length?`<h4>Oxirgi ranglar</h4><div class="tuslar">${S.ox.map(tg).join('')}</div>`:''}<h4 class="son">Hamma ranglar: ${TSON} ta</h4>${TUS.map(([n,q])=>`<h4>${n}</h4><div class="tuslar">${q.map(tg).join('')}</div>`).join('')}`,()=>rangQoy(hz));let hz=S.rang;
const k=()=>{hz=hsv2(h,s,v);document.documentElement.style.setProperty('--rang',hz);$('#sv').style.setProperty('--tus',hsv2(h,1,1));const a=$('#sv i'),b=$('#tus i');a.style.left=s*100+'%';a.style.top=(1-v)*100+'%';a.style.background=hz;b.style.left=h/3.6+'%';b.style.background=hsv2(h,1,1)};k();
const sur=(id,f)=>{const d=$(id);const q=e=>{const r=d.getBoundingClientRect();f(cl((e.clientX-r.left)/r.width),cl((e.clientY-r.top)/r.height));k()};d.onpointerdown=e=>{e.preventDefault();d.setPointerCapture(e.pointerId);q(e)};d.onpointermove=e=>{if(d.hasPointerCapture(e.pointerId))q(e)}};sur('#sv',(x,y)=>{s=x;v=1-y});sur('#tus',x=>{h=x*359.9});
$('[data-ok]',o).onclick=yop;$('[data-p]',o).onclick=()=>{yop();pipYoq()};o.onclick=e=>{const b=e.target.closest('.tuslar button');if(b){hz=b.dataset.c;yop()}}};
// saqlash oynasi
const faylNomi=x=>`chizamiz-${new Date().toISOString().slice(0,10)}.${x}`;
async function ulash(b,x){const f=new File([b],faylNomi(x),{type:b.type});if(navigator.canShare?.({files:[f]})&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')return}}const u=URL.createObjectURL(b),a=el(`<a href="${u}" download="${f.name}"></a>`);document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4);xabar('Yuklab olindi')}
$('#t_tay').onclick=async()=>{if(st)tugat();yigma(skr,R.w,R.h);const b=await blobga(skr),u=URL.createObjectURL(b);saqla();const o=oyna(sarl('Rasmingiz tayyor')+`<img class="oldi" src="${u}" alt="Sizning rasmingiz"><div class="qator"><button class="asosiy" data-s>Rasmni saqlash</button><button class="oddiy" data-v>Qanday chizilgani</button></div><p style="margin-top:14px;color:var(--kulrang)">${/iP(hone|ad|od)/.test(navigator.userAgent)?'Telefoningizga tushirish uchun «Rasmni saqlash», keyin «Save Image» ni bosing.':'Bu yerda ham avtomatik saqlanib turadi.'}</p>`,()=>URL.revokeObjectURL(u));$('[data-s]',o).onclick=()=>ulash(b,'png');$('[data-v]',o).onclick=videoOyna};
// chizilish videosi
async function videoOyna(){await kq;const r=R,K=r.kadr;if(K.length<3)return xabar('Avval biroz chizing');const ras=b=>createImageBitmap(new Blob([b],{type:'image/jpeg'})),B0=await ras(K[0]),W=B0.width,H=B0.height,k=Math.min(2,1080/W),c=tuval(Math.round(W*k/2)*2,Math.round(H*k/2)*2),g=c.getContext('2d');c.className='oldi';
const o=oyna(sarl('Qanday chizilgani')+`<div id="vj"></div><div class="qator"><button class="oddiy" data-q>Qaytadan ko‘rish</button><button class="asosiy" data-v>Videoni saqlash</button></div>`,()=>{tur=0});$('#vj',o).append(c);let tur=1;const oxir=tuval(c.width,c.height);yigma(oxir,c.width,c.height);
const dav=cl(K.length*.11,2.5,12)*1000;let yuk=new Map;const rasm=async i=>{if(!yuk.has(i)){yuk.set(i,ras(K[i]));if(yuk.size>14){const e=yuk.keys().next().value;(await yuk.get(e)).close?.();yuk.delete(e)}}return yuk.get(i)};
const oyna_=async f=>{const men=++tur,t0=performance.now();let i=-1;for(;;){if(tur!==men)return false;const t=performance.now()-t0,n=Math.min(K.length-1,Math.floor(t/dav*K.length));if(t>=dav){g.drawImage(oxir,0,0);if(t>=dav+1400)return true}else if(n!==i){i=n;const b=await rasm(n);if(tur!==men)return false;g.imageSmoothingQuality='high';g.drawImage(b,0,0,c.width,c.height)}await new Promise(requestAnimationFrame)}};
oyna_();$('[data-q]',o).onclick=()=>oyna_();const vb=$('[data-v]',o);const tur_=['video/mp4;codecs=avc1.42E01E','video/mp4','video/webm;codecs=vp9','video/webm'].find(x=>window.MediaRecorder?.isTypeSupported?.(x));if(!tur_||!c.captureStream){vb.remove();return}
let tay=null;vb.onclick=async()=>{if(tay)return ulash(tay,tay.type.includes('mp4')?'mp4':'webm');vb.disabled=true;vb.textContent='Tayyorlanyapti…';const q=[],m=new MediaRecorder(c.captureStream(30),{mimeType:tur_,videoBitsPerSecond:5e6});m.ondataavailable=e=>e.data.size&&q.push(e.data);const tug=new Promise(x=>m.onstop=x);m.start(500);const ok=await oyna_();m.stop();await tug;if(!ok){if(vb.isConnected){vb.disabled=false;vb.textContent='Videoni saqlash'}return}tay=new Blob(q,{type:tur_.split(';')[0]});vb.disabled=false;vb.textContent='Yuklab olish'}}

/* ---------- bosh sahifa: boʻyash kitobi ---------- */
let band=false;const ochish=async f=>{if(band)return;band=true;try{await f()}catch(e){console.error(e);xabar('Ocholmadim, yana urinib ko‘ring')}band=false};
const IH={q:[],jami:0,i:0,f:0,ish:false};let kmanz=[];
async function kitob(){let L=[];try{L=await DB.hamma('kitob')}catch(e){console.warn(e)}L.sort((a,b)=>a.t-b.t);kmanz.forEach(u=>URL.revokeObjectURL(u));kmanz=[];const d=$('#kitob');d.innerHTML='';
L.forEach((v,i)=>{const u=URL.createObjectURL(new Blob([v.kich],{type:'image/jpeg'}));kmanz.push(u);const b=el(`<div class="ish varoq"><button><i><img alt="" width="${v.w}" height="${v.h}" src="${u}"></i></button><div><span></span><button class="koproq" aria-label="Yana">${IK.uch}</button></div></div>`);$('span',b).textContent=v.nom;$('button',b).setAttribute('aria-label',v.nom+' varag‘ini bo‘yash');$('button',b).onclick=()=>ochish(()=>yangiRasm(v));$('.koproq',b).onclick=()=>varaqOyna(v);d.append(b)});
const q=el(`<button id="qosh"><i>${IK.qosh}</i><b></b><span></span><u><s></s></u></button>`);q.onclick=()=>IH.ish?xabar('Biroz kuting, rasmlar tayyorlanyapti'):$('#fayllar').click();d.append(q);d.classList.toggle('bosh_kitob',!L.length);ihol()}
function ihol(){const q=$('#qosh');if(!q)return;q.classList.toggle('ishda',IH.ish);$('b',q).textContent=IH.ish?`${Math.min(IH.i+1,IH.jami)} / ${IH.jami} tayyorlanyapti`:'Rasm qo‘shish';$('span',q).textContent=IH.ish?'':'Telefondan bir nechta rasm tanlang. Har biri chiziqli varaqqa aylanadi.';$('s',q).style.width=IH.jami?(IH.i+IH.f)/IH.jami*100+'%':0}
let ishchi=null;
const ajratIsh=(d,w,h)=>new Promise((ok,no)=>{try{ishchi||=new Worker('ajrat.js')}catch(e){return no(e)}ishchi.onmessage=e=>{const m=e.data;if(m.f!=null){IH.f=m.f;ihol()}else if(m.r)ok(m.r);else no(Error(m.xato))};ishchi.onerror=e=>{ishchi.terminate();ishchi=null;no(Error(e.message||'ishchi'))};ishchi.postMessage({d,w,h},[d.buffer])});
async function varaqYasa(f,nom){const i=await rasmOch(f,f.type||'image/jpeg'),W=i.naturalWidth,H=i.naturalHeight;if(W<40||H<40)throw Error('kichik');const k=Math.sqrt(2.5e6/(W*H)),w=Math.round(W*k/2)*2,h=Math.round(H*k/2)*2,c=tuval(w,h),g=c.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality='high';g.fillStyle='#fff';g.fillRect(0,0,w,h);g.drawImage(i,0,0,w,h);
const r=await ajratIsh(g.getImageData(0,0,w,h).data,w,h),z=Math.min(1,1400/Math.max(w,h)),n=tuval(Math.round(w*z),Math.round(h*z)),ng_=n.getContext('2d');ng_.imageSmoothingQuality='high';ng_.drawImage(c,0,0,n.width,n.height);
const d=g.createImageData(w,h),u=new Uint32Array(d.data.buffer);for(let p=0;p<u.length;p++)u[p]=(r.chiz[p]<<24|0x1a1614)>>>0;g.putImageData(d,0,0);const ch=await(await blobga(c)).arrayBuffer();
const s=460/Math.max(w,h),t=tuval(Math.round(w*s),Math.round(h*s)),q=t.getContext('2d');q.imageSmoothingQuality='high';q.fillStyle='#fff';q.fillRect(0,0,t.width,t.height);q.drawImage(c,0,0,t.width,t.height);q.save();q.beginPath();q.moveTo(t.width,0);q.lineTo(t.width,t.height);q.lineTo(0,t.height);q.closePath();q.clip();q.drawImage(n,0,0,t.width,t.height);q.restore();q.strokeStyle='#fff';q.lineWidth=7;q.beginPath();q.moveTo(t.width,0);q.lineTo(0,t.height);q.stroke();
const v={id:yangiId(),t:Date.now(),nom,w,h,chiz:ch,reg:rle(r.M),k:r.k,ranglar:r.ranglar,nam:await(await blobga(n,'image/jpeg',.88)).arrayBuffer(),kich:await(await blobga(t,'image/jpeg',.86)).arrayBuffer()};c.width=n.width=t.width=0;await DB.qoy('kitob',v);return v}
async function rasmQosh(F){F=[...F].filter(f=>/^image/.test(f.type)||/\.(jpe?g|png|webp|heic|gif|avif)$/i.test(f.name));if(!F.length||IH.ish)return;Object.assign(IH,{jami:F.length,i:0,f:0,ish:true});let n=(await DB.hamma('kitob')).length,x=0;ihol();$('#qosh')?.scrollIntoView({block:'nearest',behavior:'smooth'});
for(const f of F){try{await varaqYasa(f,`${++n}-rasm`)}catch(e){console.warn(e);x++;n--;if(/quota/i.test(e&&e.name||'')){xabar('Telefonda joy tugadi. Eski rasmlarni o‘chiring',4000);IH.i++;break}}IH.i++;IH.f=0;if(!R)await kitob()}
IH.ish=false;ishchi?.terminate();ishchi=null;if(!R)await kitob();xabar(x?`${F.length-x} ta tayyor, ${x} tasini ochib bo‘lmadi`:`${F.length} ta varaq tayyor!`,3200);navigator.storage?.persist?.().catch(()=>{})}
$('#fayllar').onchange=e=>{const F=[...e.target.files];e.target.value='';rasmQosh(F)};
function varaqOyna(v){const o=oyna(sarl('Varaq')+`<form><input type="text" maxlength="30" aria-label="Varaq nomi"></form><div class="qator"><button class="oddiy xavf" data-o>O‘chirish</button><button class="asosiy" data-t>Tayyor</button></div>`);const n=$('input',o);n.value=v.nom;const t=async()=>{const x=n.value.trim();yop();if(x&&x!==v.nom){await DB.qoy('kitob',{...v,nom:x});kitob()}};$('form',o).onsubmit=e=>{e.preventDefault();t()};$('[data-t]',o).onclick=t;$('[data-o]',o).onclick=()=>tasdiq('Varaq o‘chirilsinmi?','Bo‘yab bo‘lgan rasmlaringiz qoladi, faqat shu varaq kitobdan ketadi.','O‘chirish',async()=>{await DB.ochir('kitob',v.id);kitob()},true)}
let manz=[];
async function devor(){let L=[];try{L=await DB.hamma('rasm')}catch(e){console.warn(e)}L.sort((a,b)=>b.yangi-a.yangi);manz.forEach(u=>URL.revokeObjectURL(u));manz=[];const d=$('#devor');if(!L.length){d.innerHTML='<div class="bosh_joy">Bo‘yagan rasmlaringiz shu yerda turadi.</div>';return}
d.innerHTML='';L.forEach((r,i)=>{const u=URL.createObjectURL(new Blob([r.kich],{type:'image/png'}));manz.push(u);const b=el(`<div class="ish" style="--b:${[-1.2,.9,-.5,1.4][i%4]}deg"><button><i><img alt="" width="${r.w}" height="${r.h}" src="${u}"></i></button><div><span></span><button class="koproq" aria-label="Yana">${IK.uch}</button></div></div>`);$('span',b).textContent=r.nom;$('button',b).setAttribute('aria-label',r.nom+' rasmini ochish');$('button',b).onclick=()=>ochish(async()=>{const m=await DB.ol('mazmun',r.id);if(!m)return xabar('Bu rasm topilmadi');await och(r,m)});$('.koproq',b).onclick=()=>ishOyna(r);d.append(b)})}
function ishOyna(r){const o=oyna(sarl('Rasm')+`<form><input type="text" maxlength="30" aria-label="Rasm nomi"></form><div class="qator"><button class="oddiy" data-n>Nusxa olish</button><button class="oddiy xavf" data-o>O‘chirish</button></div><div class="qator"><button class="asosiy" data-t>Tayyor</button></div>`);const n=$('input',o);n.value=r.nom;const t=async()=>{const v=n.value.trim();yop();if(v&&v!==r.nom){await DB.qoy('rasm',{...r,nom:v});devor()}};$('form',o).onsubmit=e=>{e.preventDefault();t()};$('[data-t]',o).onclick=t;
$('[data-n]',o).onclick=async()=>{yop();const id=yangiId(),m=await DB.ol('mazmun',r.id);await DB.qoy('mazmun',{...m,id});await DB.qoy('rasm',{...r,id,nom:r.nom+' 2',yangi:Date.now()});devor();xabar('Nusxa tayyor')};
$('[data-o]',o).onclick=()=>tasdiq('Rasm o‘chirilsinmi?','O‘chirilgan rasmni qaytarib bo‘lmaydi.','O‘chirish',async()=>{await DB.ochir('mazmun',r.id);await DB.ochir('rasm',r.id);devor()},true)}
// «Chizamiz» yozuvi qoʻlda chizilgandek paydo boʻladi
(()=>{const H=[['M96 62C84 40 46 42 34 74S44 142 92 120','#ffc629'],['M122 30V128M122 96C132 70 164 70 164 98V128','#fff'],['M192 78V128M192 50V51','#ff8a9a'],['M218 78H262L218 128H266','#35c2f5'],['M336 94C330 68 290 72 290 104S332 134 336 102V78 116Q338 130 350 126','#fff'],['M374 128V78M374 98C380 72 412 72 412 98V128M412 98C418 72 450 72 450 98V128','#ffc629'],['M480 78V128M480 50V51','#a6d800'],['M506 78H552L506 128H556','#ff8a9a']];
$('#yozuv').innerHTML=H.map(([d,c],i)=>`<path d="${d}" stroke="#0b3a2d" stroke-opacity=".35" stroke-width="17" transform="translate(3 6)"/>`).join('')+H.map(([d,c])=>`<path class="h" d="${d}" stroke="${c}" stroke-width="17"/>`).join('')+'<path class="h" d="M30 166C160 148 420 150 584 164" stroke="#fff" stroke-width="7"/>';
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){const s=$$('#yozuv path:not(.h)');s.forEach(p=>p.animate([{opacity:0},{opacity:0,offset:.8},{opacity:1}],{duration:1900,fill:'backwards'}));let t=150;$$('#yozuv .h').forEach(p=>{const n=p.getTotalLength(),d=Math.max(130,n*1.1);p.style.strokeDasharray=n+1;p.animate([{strokeDashoffset:n+1,opacity:0},{opacity:1,offset:.02},{strokeDashoffset:0,opacity:1}],{duration:d,delay:t,fill:'backwards',easing:'ease-in-out'}).onfinish=()=>p.style.strokeDasharray='';t+=d*.8})}})();
palitra();tanla(S.asb);kitob();devor();
let oT;addEventListener('resize',()=>{clearTimeout(oT);oT=setTimeout(()=>{if(R&&!/INPUT/.test(document.activeElement?.tagName))sigdir()},180)});
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
