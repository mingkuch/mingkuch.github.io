// Doʻstlar tarmogʻi: nik, doʻstlik, onlayn belgisi, 5 kishilik guruh.
// Hamma xabar shifrlangan: uni faqat doʻstlarning oʻzi oʻqiy oladi. Oʻyin maʼlumoti telefondan telefonga toʻgʻridan-toʻgʻri boradi,
// boʻlmasa pochta (ochiq xabar serveri) orqali sekinroq oʻtadi. Tarmoqdagi hech bir xato oʻyinni toʻxtatmaydi.
const te=new TextEncoder(),td=new TextDecoder(),sub=globalThis.crypto?.subtle,KEY='mingkuch_dost',PRE='mkuch1/',KOP=5;
export const POCHTA=['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://mqtt.eclipseprojects.io/mqtt','wss://test.mosquitto.org:8081/mqtt'];
const STUN=[{urls:['stun:stun.cloudflare.com:3478','stun:stun.l.google.com:19302']}];
const b64=u=>btoa(String.fromCharCode(...new Uint8Array(u))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),un64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const rnd=n=>crypto.getRandomValues(new Uint8Array(n)),qosh=(...L)=>{const o=new Uint8Array(L.reduce((s,a)=>s+a.length,0));let i=0;for(const a of L){o.set(a,i);i+=a.length}return o};
const sha=async x=>new Uint8Array(await sub.digest('SHA-256',typeof x==='string'?te.encode(x):x));
const kalit=u=>sub.importKey('raw',u,'AES-GCM',false,['encrypt','decrypt']);
const yop=async(k,u)=>{const iv=rnd(12);return qosh(iv,new Uint8Array(await sub.encrypt({name:'AES-GCM',iv},k,u)))};
const och=async(k,u)=>new Uint8Array(await sub.decrypt({name:'AES-GCM',iv:u.subarray(0,12)},k,u.subarray(12)));
const hoz=()=>Date.now(),xavf=f=>{try{return f()}catch(e){TM.xat=String(e?.message||e)}};
/* --- eng kichik MQTT ulanishi --- */
class Pochta{constructor(url,i,T){this.u=url;this.i=i;this.T=T;this.k=0;this.ol=0;this.b=new Uint8Array(0)}
 och(){if(this.w||this.ot)return;let w;try{w=this.w=new WebSocket(this.u,'mqtt')}catch(e){this.w=null;this.kut();return}w.binaryType='arraybuffer';const id='mk'+b64(rnd(9)).replace(/[-_]/g,'x');this.vt=setTimeout(()=>xavf(()=>w.close()),12000);
  w.onopen=()=>xavf(()=>{const c=te.encode(id);this.yoz(0x10,qosh(new Uint8Array([0,4,77,81,84,84,4,2,0,50,0,c.length]),c))});
  w.onmessage=e=>xavf(()=>this.kel(new Uint8Array(e.data)));
  w.onclose=w.onerror=()=>{if(this.w!==w)return;clearTimeout(this.vt);clearInterval(this.pt);this.w=null;const o=this.ol;this.ol=0;this.b=new Uint8Array(0);if(o&&hoz()-this.t0>20000)this.k=0;if(o)xavf(()=>this.T.holat());this.kut()}}
 kut(){if(this.ot||this.kt)return;const s=Math.min(150,2*Math.pow(1.9,this.k++))*(.7+Math.random()*.6);this.kt=setTimeout(()=>{this.kt=0;if(this.T.yoq&&!document.hidden)this.och();else if(this.T.yoq)this.kut()},s*1000)}
 qayta(){if(this.w)return;clearTimeout(this.kt);this.kt=0;this.k=0;this.och()}
 yop(){this.ot=1;clearTimeout(this.kt);clearTimeout(this.vt);clearInterval(this.pt);xavf(()=>this.w?.close());this.w=null;this.ol=0}
 yoz(h,b){const w=this.w;if(!w||w.readyState!==1)return 0;const L=[h];let n=b.length;do{let d=n%128;n=n/128|0;if(n)d|=128;L.push(d)}while(n);w.send(qosh(new Uint8Array(L),b));return 1}
 obuna(t,v=1){if(!this.ol)return;const c=te.encode(t),p=this.p=(this.p||0)%60000+1;this.yoz(v?0x82:0xA2,qosh(new Uint8Array([p>>8,p&255,c.length>>8,c.length&255]),c,v?new Uint8Array([0]):new Uint8Array(0)))}
 yubor(t,u){if(!this.ol||this.w.bufferedAmount>200000)return 0;const c=te.encode(t);return this.yoz(0x30,qosh(new Uint8Array([c.length>>8,c.length&255]),c,u))}
 kel(u){let b=this.b.length?qosh(this.b,u):u;for(;;){if(b.length<2)break;let n=0,m=1,i=1,x;do{x=b[i++];n+=(x&127)*m;m*=128}while(x&128&&i<b.length&&i<5);if(x&128)break;if(n>400000){this.w?.close();return}if(b.length<i+n)break;this.pak(b[0],b.subarray(i,i+n));b=b.subarray(i+n)}this.b=b.length?b.slice():new Uint8Array(0)}
 pak(h,d){const t=h>>4;if(t===2){clearTimeout(this.vt);if(d[1]!==0){this.w?.close();return}this.ol=1;this.t0=hoz();this.pt=setInterval(()=>this.yoz(0xC0,new Uint8Array(0)),25000);for(const k of this.T.mav.keys())this.obuna(k);this.T.holat(1)}
  else if(t===3){const l=d[0]<<8|d[1],q=(h>>1&3)?2:0;this.T.keldi(td.decode(d.subarray(2,2+l)),d.slice(2+l+q))}}}
/* --- asosiy --- */
export const TM={xat:'',yoq:0,P:[],mav:new Map(),kor:new Set(),R:{},sor:[],G:null,f:{},M:null,holatim:()=>'',
 // f: {yangi(), taklif(f), qosh(f), guruh(), hol(i,u8), ish(i,obj), xabar(matn)}
 saqla(){try{localStorage.setItem(KEY,JSON.stringify(this.M))}catch(e){}},
 oqi(){try{const q=JSON.parse(localStorage.getItem(KEY)||'null');if(q&&q.n&&q.k&&q.x&&q.p){q.L=(q.L||[]).filter(f=>f&&f.n&&f.p);q.S||=[];q.Y||=[];this.M=q}}catch(e){}return this.M},
 mum(){return !!(sub&&globalThis.WebSocket)},
 nikTek(s){s=String(s||'').normalize('NFC').replace(/[^\p{L}\p{N}_ ʻʼ'’.-]/gu,'').replace(/\s+/g,' ').trim();return [...s].slice(0,12).join('')},
 belgi:f=>f.n+'#'+f.k,
 async nik(n){n=this.nikTek(n);if([...n].length<2)return 0;if(this.M){// nik almashsa kod oʻsha qoladi, doʻstlar yangi nikni oʻzi oladi
   this.M.n=n;this.saqla();await this.eshit();this.salom(1);return 1}
  const j=await sub.generateKey({name:'ECDH',namedCurve:'P-256'},true,['deriveBits']),x=await sub.exportKey('jwk',j.privateKey),p=b64(await sub.exportKey('raw',j.publicKey));
  const r=rnd(2);this.M={n,k:String(1000+((r[0]<<8|r[1])%9000)),x,p,L:[],S:[],Y:[]};this.saqla();await this.boshla();return 1},
 async boshla(){if(!this.M||this.yoq||!this.mum())return;this.yoq=1;try{this.prv=await sub.importKey('jwk',this.M.x,{name:'ECDH',namedCurve:'P-256'},false,['deriveBits']);this.i=await this.pid(this.M.p);
   await this.eshit();for(const f of this.M.L)await this.juft(f);
   const U=globalThis.MK_POCHTA||POCHTA;this.P=U.map((u,i)=>new Pochta(u,i,this));for(const p of this.P)p.och();
   this.tv=setInterval(()=>xavf(()=>this.yurak()),1000);
   document.addEventListener('visibilitychange',this.kv=()=>xavf(()=>{if(document.hidden)this.ketdim();else{for(const p of this.P)p.qayta();this.salom(1);if(this.G)this.hi(1)}}));addEventListener('online',()=>xavf(()=>{for(const p of this.P)p.qayta()}));addEventListener('pagehide',()=>xavf(()=>this.ketdim()));
   this.qaytGuruh()}catch(e){this.xat=String(e);this.yoq=0}},
 pid:async p=>b64(await sha('id|'+p)).slice(0,8),
 get ulan(){return this.P.reduce((m,p)=>m|(p.ol?1<<p.i:0),0)},
 holat(yan){if(yan){this.salom(1);if(this.G)this.hi(1)}this.f.yangi?.()},
 // oʻzimga soʻrov keladigan quti: nik + kod
 async quti(bel){const s=bel.toLowerCase().normalize('NFC').replace(/\s+/g,' ').trim();return{t:PRE+b64(await sha('quti|'+s)).slice(0,24),k:await kalit(await sha('kalit|'+s))}},
 async eshit(){const q=await this.quti(this.belgi(this.M));if(this.qt&&this.qt!==q.t)this.tok(this.qt);this.qt=q.t;this.ten(q.t,q.k,o=>this.soʻrov(o))},
 ten(t,k,f){this.mav.set(t,{k,f,n:0,s:0});for(const p of this.P)p.obuna(t)},
 tok(t){this.mav.delete(t);for(const p of this.P)p.obuna(t,0)},
 async juft(f){const i=f.i=await this.pid(f.p);if(this.R[i])return this.R[i];const pub=await sub.importKey('raw',un64(f.p),{name:'ECDH',namedCurve:'P-256'},false,[]),b=new Uint8Array(await sub.deriveBits({name:'ECDH',public:pub},this.prv,256));
  const r=this.R[i]={f,i,k:await kalit(await sha(qosh(b,te.encode('k')))),t:PRE+b64(await sha(qosh(b,te.encode('t')))).slice(0,24),son:0,h:'',g:0,gi:'',jv:0};this.ten(r.t,r.k,o=>this.dostdan(r,o));return r},
 async yubor(t,k,o){if(!this.ulan)return 0;const u=o instanceof Uint8Array?qosh(new Uint8Array([1]),o):qosh(new Uint8Array([0]),te.encode(JSON.stringify(o))),x=await yop(k,u);let n=0;for(const p of this.P)n+=p.yubor(t,x);return n},
 async keldi(t,u){const m=this.mav.get(t);if(!m||u.length<30||u.length>60000)return;const s=hoz()/1000|0;if(m.s!==s){m.s=s;m.n=0}if(++m.n>240)return;
  const b=b64(u.subarray(0,12));if(this.kor.has(b))return;this.kor.add(b);if(this.kor.size>900){let i=0;for(const x of this.kor){this.kor.delete(x);if(++i>450)break}}
  try{const d=await och(m.k,u);if(d[0]===1)m.f(d.subarray(1),1);else{const o=JSON.parse(td.decode(d.subarray(1)));if(o&&typeof o==='object')m.f(o)}}catch(e){}},
 /* --- doʻstlik --- */
 men(){return{n:this.M.n,k:this.M.k,p:this.M.p}},
 async dostQosh(bel){bel=String(bel||'').replace(/\s*#\s*/,'#').trim();const m=bel.match(/^(.{2,14})#(\d{4})$/u);if(!m)return'shakl';const n=this.nikTek(m[1]),k=m[2];if(!n)return'shakl';const b=n+'#'+k,l=b.toLowerCase();
  if(l===this.belgi(this.M).toLowerCase())return'ozing';if(this.M.L.some(f=>this.belgi(f).toLowerCase()===l))return'bor';
  const kel=this.sor.find(q=>this.belgi(q).toLowerCase()===l);if(kel){await this.javob(kel,1);return'dost'}
  if(!this.M.S.some(x=>x.toLowerCase()===l))this.M.S.push(b);if(this.M.S.length>20)this.M.S.shift();this.saqla();await this.sorYubor(b);this.f.yangi?.();return'ketdi'},
 async sorYubor(b){const q=await this.quti(b);await this.yubor(q.t,q.k,{t:'sor',...this.men(),v:b})},
 async soʻrov(o){const n=this.nikTek(o.n),k=String(o.k||'');if([...n].length<2||!/^\d{4}$/.test(k)||typeof o.p!=='string'||o.p.length!==87||o.p===this.M.p)return;const q={n,k,p:o.p},b=this.belgi(q),l=b.toLowerCase();
  const eski=this.M.L.find(f=>f.p===q.p);
  if(o.t==='sor'){if(eski){this.haYubor(b);return}if(this.M.Y.includes(q.p))return;if(this.M.S.some(x=>x.toLowerCase()===l)){await this.dost(q);this.haYubor(b);return}
   if(this.sor.some(x=>x.p===q.p)||this.sor.length>=12)return;this.sor.push(q);this.f.yangi?.();this.f.sorov?.(q)}
  else if(o.t==='ha'){const i=this.M.S.findIndex(x=>x.toLowerCase()===l);if(eski||i<0)return;await this.dost(q)}},
 async haYubor(b){const q=await this.quti(b);this.yubor(q.t,q.k,{t:'ha',...this.men()})},
 async javob(q,ha){this.sor=this.sor.filter(x=>x!==q);if(ha){await this.dost(q);await this.haYubor(this.belgi(q))}else{this.M.Y.push(q.p);if(this.M.Y.length>60)this.M.Y.shift();this.saqla()}this.f.yangi?.()},
 async dost(q){if(this.M.L.some(f=>f.p===q.p))return;if(this.M.L.length>=40){this.f.xabar?.('Doʻstlar roʻyxati toʻlgan (40 ta)');return}const f={n:q.n,k:q.k,p:q.p};this.M.L.push(f);const l=this.belgi(q).toLowerCase();this.M.S=this.M.S.filter(x=>x.toLowerCase()!==l);this.sor=this.sor.filter(x=>x.p!==q.p);this.saqla();const r=await this.juft(f);this.bor(r,1);this.f.yangi?.();this.f.dost?.(f)},
 ochir(i){const r=this.R[i];if(!r)return;this.yubor(r.t,r.k,{t:'ket',i:this.i});this.tok(r.t);delete this.R[i];this.M.L=this.M.L.filter(f=>f.p!==r.f.p);this.saqla();this.f.yangi?.()},
 /* --- onlayn --- */
 bor(r,ask){r.yt=hoz();return this.yubor(r.t,r.k,{t:'bor',i:this.i,n:this.M.n,h:String(this.holatim()||'').slice(0,40),g:this.G?this.G.A.size+1:0,gi:this.G?.s||'',q:ask?1:0})},
 salom(ask){if(!this.yoq)return;for(const i in this.R)this.bor(this.R[i],ask)},
 ketdim(){for(const i in this.R){const r=this.R[i];if(this.onl(r))this.yubor(r.t,r.k,{t:'ket',i:this.i})}},
 onl:r=>hoz()-r.son<62000,
 dostdan(r,o){if(o.i!==r.i)return;const on=this.onl(r);
  if(o.t==='ket'){r.son=0;this.f.yangi?.();return}
  r.son=hoz();if(o.t==='bor'){const n=this.nikTek(o.n);if(n&&n!==r.f.n){r.f.n=n;this.saqla()}r.h=String(o.h||'').slice(0,40);r.g=o.g|0;r.gi=String(o.gi||'').slice(0,12);if(o.q&&hoz()-r.jv>1500){r.jv=hoz();this.bor(r)}if(!on)this.f.onlayn?.(r);this.f.yangi?.()}
  else if(o.t==='chaq'&&typeof o.r==='string'&&typeof o.k==='string'&&o.r.length<40&&o.k.length<60){if(this.G?.r===o.r)return;if(hoz()-(r.men||0)<60000){r.men=0;this.kir(o.r,o.k)}else if(hoz()-(r.ct||0)>4000||r.cr!==o.r){r.ct=hoz();r.cr=o.r;this.f.taklif?.(r,o)}}
  else if(o.t==='sorq'){if(this.G&&this.G.A.size>=KOP-1){this.yubor(r.t,r.k,{t:'tola',i:this.i});return}if(hoz()-(r.sq||0)>4000){r.sq=hoz();this.f.qosh?.(r)}}
  else if(o.t==='yoq')this.f.xabar?.(r.f.n+' hozir oʻynay olmaydi');else if(o.t==='tola')this.f.xabar?.('Guruh toʻlgan (5 kishi)')},
 /* --- guruh --- */
 async chaq(i){const r=this.R[i];if(!r)return;if(!this.G)await this.kir(b64(rnd(12)),b64(rnd(32)),1);if(this.G.A.size>=KOP-1){this.f.xabar?.('Guruh toʻlgan (5 kishi)');return}await this.yubor(r.t,r.k,{t:'chaq',i:this.i,r:this.G.r,k:this.G.k0})},
 async sora(i){const r=this.R[i];if(!r)return;r.men=hoz();await this.yubor(r.t,r.k,{t:'sorq',i:this.i})},
 radd(i){const r=this.R[i];if(r)this.yubor(r.t,r.k,{t:'yoq',i:this.i})},
 async kir(r,k0,bosh){try{if(this.G)this.chiq(1);const h=b64(await sha('guruh|'+r)),G={r,k0,s:h.slice(0,12),t:PRE+h.slice(0,24),k:await kalit(un64(k0)),A:new Map(),tt:hoz(),bosh:bosh?1:0};this.G=G;this.ten(G.t,G.k,(o,x)=>{if(this.G===G)x?this.relay(o):this.guruhdan(o)});this.gsaq();setTimeout(()=>this.hi(1),250);setTimeout(()=>this.hi(1),1500);this.salom();this.f.guruh?.();this.f.yangi?.()}catch(e){this.xat=String(e);this.G=null}},
 gsaq(){try{if(this.G&&this.G.A.size)localStorage.setItem(KEY+'_g',JSON.stringify({r:this.G.r,k:this.G.k0,t:hoz()}));else if(!this.G)localStorage.removeItem(KEY+'_g')}catch(e){}},
 // oʻyin yopilib qolgan boʻlsa, oxirgi guruhga oʻzi qaytadi
 qaytGuruh(){try{const q=JSON.parse(localStorage.getItem(KEY+'_g')||'null');if(q&&hoz()-q.t<8*60000){this.kir(q.r,q.k);const G0=q.r;setTimeout(()=>{if(this.G?.r===G0&&!this.G.A.size)this.chiq(1)},25000)}}catch(e){}},
 chiq(jim){const G=this.G;if(!G)return;this.yubor(G.t,G.k,{t:'xayr',i:this.i});for(const m of [...G.A.values()])this.uz(m);G.A.clear();const t=G.t;setTimeout(()=>{if(this.G?.t!==t)this.tok(t)},700);this.G=null;if(!jim)this.gsaq();this.salom();this.f.guruh?.();this.f.yangi?.()},
 hi(tez,q){const G=this.G;if(!G)return;const t=hoz();if(!tez&&t-(G.ht||0)<6500)return;if(t-(G.ht||0)<200){if(q)G.hq=1;G.hk||=setTimeout(()=>{G.hk=0;if(this.G===G)this.hi(1)},220);return}G.ht=t;q||=G.hq;G.hq=0;this.yubor(G.t,G.k,{t:'hi',i:this.i,n:this.M.n,tt:G.tt,v:1,q:q?1:0})},
 // notanish aʼzodan gap keldi: kimligini soʻraymiz
 kim(){const G=this.G,t=hoz();if(!G||t-(G.kt||0)<1200)return;G.kt=t;this.hi(1,1)},
 guruhdan(o){const G=this.G,i=String(o.i||'');if(!G||i.length!==8||i===this.i)return;let m=G.A.get(i);
  if(o.t==='xayr'){if(m){this.uz(m);G.A.delete(i);this.f.guruh?.(m,0);this.f.yangi?.()}return}
  if(o.t==='tola'){if(o.to===this.i&&G.A.size<KOP-1&&hoz()-G.tt<15000||o.to===this.i&&hoz()-G.tt<15000){this.chiq();this.f.xabar?.('Guruh toʻlgan (5 kishi)')}return}
  if(!m){if(o.t!=='hi'){if(o.t==='ish')this.kim();return}if(G.A.size>=KOP-1){const men=[...G.A.values()].every(x=>x.i>this.i);if(men)this.yubor(G.t,G.k,{t:'tola',i:this.i,to:i});return}
   m={i,n:this.nikTek(o.n)||'Doʻst',tt:+o.tt||0,son:hoz(),ol:0,u:0,ks:0,es:0,ko:0};G.A.set(i,m);this.hi(1);this.gsaq();this.f.guruh?.(m,1);this.f.yangi?.();if(this.i>i)setTimeout(()=>this.rtc(m),300)}
  m.son=hoz();if(o.t==='hi'){const n=this.nikTek(o.n);if(n)m.n=n;m.tt=+o.tt||m.tt;if(o.q)this.hi(1)}
  else if(o.t==='rtc'&&o.to===this.i)this.rtcKel(m,o);
  else if(o.t==='ish'&&(!o.to||o.to===this.i)&&Array.isArray(o.L))for(const e of o.L.slice(0,40))this.ishKel(m,e)},
 relay(u){const G=this.G;if(!G||u.length<10)return;const i=td.decode(u.subarray(0,8));if(i===this.i)return;const m=G.A.get(i);if(!m){this.kim();return}m.son=hoz();if(!m.ol)this.f.hol?.(m,u.slice(8))},
 ishKel(m,e){if(!e||typeof e!=='object')return;// takror kelsa tashlanadi
  const s=e._|0;if(s){(m.kq||=[]);if(m.kq.includes(s))return;m.kq.push(s);if(m.kq.length>80)m.kq.splice(0,40)}xavf(()=>this.f.ish?.(m,e))},
 /* --- telefondan telefonga --- */
 uz(m){m.ol=0;clearTimeout(m.vt);clearTimeout(m.qt);const p=m.pc;m.pc=m.ds=m.de=null;if(p)xavf(()=>{p.onconnectionstatechange=p.ondatachannel=null;p.close()})},
 pc(m){this.uz(m);const p=m.pc=new RTCPeerConnection({iceServers:globalThis.MK_STUN||STUN}),kan=(d,e)=>{d.binaryType='arraybuffer';d.onopen=()=>{if(m.pc!==p)return;if(m.ds?.readyState==='open'&&m.de?.readyState==='open'){m.ol=1;m.u=0;clearTimeout(m.vt);this.f.yangi?.()}};d.onmessage=x=>xavf(()=>{if(m.pc!==p)return;m.son=hoz();if(e){if(typeof x.data==='string'&&x.data.length<60000){const o=JSON.parse(x.data);if(Array.isArray(o))for(const q of o.slice(0,60))this.ishKel(m,q)}}else if(x.data.byteLength<4000)this.f.hol?.(m,new Uint8Array(x.data))});d.onclose=()=>{if(m.pc===p)this.buz(m)}};
  m.ds=p.createDataChannel('s',{negotiated:true,id:0,ordered:false,maxRetransmits:0});m.de=p.createDataChannel('e',{negotiated:true,id:1});kan(m.ds,0);kan(m.de,1);p.onconnectionstatechange=()=>{if(m.pc===p&&(p.connectionState==='failed'||p.connectionState==='closed'))this.buz(m)};m.vt=setTimeout(()=>{if(m.pc===p&&!m.ol)this.buz(m)},16000);return p},
 buz(m){const bor=this.G?.A.get(m.i)===m;this.uz(m);this.f.yangi?.();if(bor&&this.i>m.i&&m.u<5)m.qt=setTimeout(()=>{if(this.G?.A.get(m.i)===m&&!m.ol)this.rtc(m)},[1500,5000,15000,40000,90000][m.u]||90000)},
 yigil:p=>new Promise(r=>{if(p.iceGatheringState==='complete')return r();const t=setTimeout(r,1800);p.addEventListener('icegatheringstatechange',()=>{if(p.iceGatheringState==='complete'){clearTimeout(t);r()}})}),
 async rtc(m){if(!globalThis.RTCPeerConnection||!this.G||globalThis.MK_RELAY)return;m.u++;try{const p=this.pc(m),n=m.un=b64(rnd(4));await p.setLocalDescription(await p.createOffer());await this.yigil(p);if(m.pc!==p||!this.G)return;this.yubor(this.G.t,this.G.k,{t:'rtc',i:this.i,to:m.i,n,o:p.localDescription.sdp})}catch(e){this.xat=String(e);this.buz(m)}},
 async rtcKel(m,o){if(globalThis.MK_RELAY||!globalThis.RTCPeerConnection)return;try{if(typeof o.o==='string'){const p=this.pc(m);await p.setRemoteDescription({type:'offer',sdp:o.o});await p.setLocalDescription(await p.createAnswer());await this.yigil(p);if(m.pc!==p||!this.G)return;this.yubor(this.G.t,this.G.k,{t:'rtc',i:this.i,to:m.i,n:o.n,a:p.localDescription.sdp})}else if(typeof o.a==='string'&&o.n===m.un&&m.pc?.signalingState==='have-local-offer')await m.pc.setRemoteDescription({type:'answer',sdp:o.a})}catch(e){this.xat=String(e);this.buz(m)}},
 // tez-tez yuboriladigan holat (yoʻqolsa ham boʻladi)
 hol(u){const G=this.G;if(!G||!G.A.size)return;let r=0;for(const m of G.A.values()){if(m.ol){if(m.ds.bufferedAmount<24000)xavf(()=>m.ds.send(u))}else r=1}if(r&&hoz()-(G.rt||0)>230){G.rt=hoz();this.yubor(G.t,G.k,qosh(te.encode(this.i),u))}},
 // muhim voqea: albatta yetib borishi kerak
 ish(e,to){const G=this.G;if(!G||!G.A.size)return;e._=this.es=(this.es||0)%2e9+1;(G.nav||=[]).push([e,to||'']);if(G.nav.length>200)G.nav.splice(0,100)},
 ishKet(){const G=this.G;if(!G?.nav?.length)return;const Q=G.nav.splice(0);let r=[];for(const m of G.A.values()){const L=Q.filter(q=>!q[1]||q[1]===m.i).map(q=>q[0]);if(!L.length)continue;if(m.ol)xavf(()=>m.de.send(JSON.stringify(L)));else r.push([m,L])}
  if(r.length){const um=Q.filter(q=>!q[1]).map(q=>q[0]);if(um.length)this.yubor(G.t,G.k,{t:'ish',i:this.i,L:um});for(const [m] of r){const x=Q.filter(q=>q[1]===m.i).map(q=>q[0]);if(x.length)this.yubor(G.t,G.k,{t:'ish',i:this.i,to:m.i,L:x})}}},
 yurak(){if(document.hidden)return;const t=hoz(),G=this.G;let oz=0;for(const i in this.R){const r=this.R[i];if(r.on_!==this.onl(r)){r.on_=!r.on_;oz=1}if(t-(r.yt||0)>24000)this.bor(r)}
  if(this.M.S.length&&t-(this.st||0)>30000&&this.ulan){this.st=t;for(const b of this.M.S)this.sorYubor(b)}
  if(G){this.hi();for(const m of [...G.A.values()])if(t-m.son>(m.ol?15000:24000)){this.uz(m);G.A.delete(m.i);this.f.guruh?.(m,0);oz=1}if(G.A.size&&t-(G.gt||0)>30000){G.gt=t;this.gsaq()}}if(oz)this.f.yangi?.()},
 toxta(){if(!this.yoq)return;this.chiq();this.ketdim();this.yoq=0;clearInterval(this.tv);document.removeEventListener('visibilitychange',this.kv);for(const p of this.P)p.yop();this.P=[]}};
