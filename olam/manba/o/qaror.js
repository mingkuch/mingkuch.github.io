// Qarorgohlar: devchalar qabilalarining manzillari. Joylari: qarorjoy.js, buyumlari: qarorqur.js
import {T,V,TAU,cl,mx,ss,scene} from './core.js';import {H,RAW,MF} from './yer.js';import {lc,geom,CHIROQ,TOSIQ,QM} from './bino.js';import {Tarq,TARQ,BUTA} from './qishloq.js';import * as K from './qarorqur.js';import {MT} from './qozon.js';import {QARJOY} from './qarorjoy.js';
export const L=[],QB=['c','b','m','q','a'],QN=['Choʻgʻ','Barg','Moʻyna','Qum','Ayoz'],NOM=['','Kichik toʻda','Oʻrmon toʻdasi','Qoʻrgʻon','Katta qoʻrgʻon','Sardor qalʼasi'];NOM[2]='Jangchi toʻda';
let sd=1;const r=(a=1,b)=>{sd=sd*16807%2147483647;const v=(sd-1)/2147483646;return b===undefined?v*a:a+v*(b-a)};
export const TM={};const AO=[];
// yumshoq boʻlaklarsiz, hamma materialni bitta toʻqnashuv shakliga yigʻish
function qobQil(b){const P=[],I=[];for(const k in b){if(k==='mato'||k==='olov'||k==='chiroq')continue;const g=b[k],o=P.length/3;P.push(...g.P);for(let i=0;i<g.I.length;i+=3)if(!(g.O[g.I[i]]&0x8000))I.push(g.I[i]+o,g.I[i+1]+o,g.I[i+2]+o)}const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setIndex(I);return q}
const qosh2=(g,h)=>{if(!h)return g;const n=g.attributes.position.count,q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute([...g.attributes.position.array,...h.attributes.position.array],3));q.setIndex([...g.index.array,...Array.from(h.index.array,i=>i+n)]);return q};
const quti=(w,h,d,y)=>new T.BoxGeometry(w,h,d).translate(0,y+h/2,0);
// bitta buyum: 3 xil aniqlik, toʻqnashuvi soddaroq shakldan
function T3(f,rad,o={}){const B=[0,1,2].map(f),LL=B.map(b=>Object.keys(b).map(k=>[geom(b[k]),MT[k]]));for(const [g] of LL[0])g.userData.yum=1;if(!o.yum){const a=LL[0].find(([,m])=>m===MT.yogoch||m===MT.rang||m===MT.tosh)[0];a.userData.yum=0;a.userData.qat=1;a.userData.qob=o.qob||qosh2(qobQil(B[o.qd||2]),o.qosh)}const t=new Tarq(LL,o.d||[30,85,235],rad,[1,1,0]);t.qz=t.kq=1;t.uch=LL.map(e=>e.reduce((s,[g])=>s+g.index.count/3,0));return t}
const BUYUM={darvoza:3.4,chodir:2.9,bostirma:2.4,minora:5.4,but:2,bayroqcha:1.4,yuklar:1.4,orindiq:1.3,nogora:.9,jovon:1.5,toxta:1.6,taxt:2.6,gulxan:1.9};
function turla(b){const q=QB[b],t=TM[q]={};for(let v=0;v<3;v++)t['devor'+v]=T3(K.devor(q,v),1.4,{qob:quti(2.06,3.3,.40,-.9)});for(const n in BUYUM)t[n]=T3(K[n](q),BUYUM[n],n==='gulxan'?{qob:K.geom(K.gulqat())}:n==='bostirma'?{qosh:K.qirra()}:n==='chodir'?{qd:1}:{})}
/* --- joylash --- */
export function qoy(){for(let b=0;b<5;b++)turla(b);
 TM.alanga=new Tarq([[[geom(K.alanga()),MT.olov]]],[130],1.5,[0]);TM.mash=new Tarq([[[geom(K.chiroqcha()),MT.olov]]],[110],.8,[0]);TM.bochka=T3(K.bochka(),.6,{d:[22,60,120]});TM.sandiq=[0,1,2,3].map(d=>T3(K.sandiq(d),.9,{d:[20,50,120],qob:quti(1.12,.92,.70,0)}));TM.qopqoq=[0,1,2,3].map(d=>T3(K.qopqoq(d),.9,{d:[20,50,120],yum:1}));TM.zanjir=T3(l=>K.zanjir()(l),.9,{d:[18,50,60],yum:1});for(const t of[TM.alanga,TM.mash])t.qz=1;
 QARJOY.forEach((q,i)=>qur(q,i));
 for(const c of L)tozala(c);for(const t of TARQ)if(t.kq||t===TM.alanga||t===TM.mash)t.build();return L.length}
const add=(t,x,z,y,a,s=1)=>{t.add(x,z,s,{a,y,sink:0});return t.it.at(-1)};
function qur([x0,z0,k,R,b],i){sd=1009+i*7919;const q=QB[b],t=TM[q],c={i,x:x0,z:z0,k,R,b,q,nom:QN[b]+' '+['','toʻdasi','jangchilari','qoʻrgʻoni','katta qoʻrgʻoni','sardori qalʼasi'][k],ol:[],bochka:[],joy:[],TL:[]},ab=Math.atan2;L.push(c);
 // darvoza tomoni: eng tekis va qishloqqa qaragan tomon
 let best=-1e9;const bx=[0,-455,-335,455,330][b],bz=[9,95,-355,60,-385][b],a1=ab(bx-x0,bz-z0);for(let j=0;j<16;j++){const a=j/16*TAU,h0=H(x0+Math.sin(a)*(R-1),z0+Math.cos(a)*(R-1)),h1=H(x0+Math.sin(a)*(R+5),z0+Math.cos(a)*(R+5)),s=Math.cos(a-a1)*1.0-Math.abs(h1-h0)*1.2-Math.abs(h0-H(x0,z0))*.8-(h1<.9?9:0);if(s>best){best=s;c.a=a}}
 const P=(th,rr)=>[x0+Math.sin(c.a+th)*rr,z0+Math.cos(c.a+th)*rr],D=[],bosh=(x,z,rr)=>D.every(d=>Math.hypot(d[0]-x,d[1]-z)>d[2]+rr),band=(x,z,rr)=>D.push([x,z,rr]),past=(x,z,rr)=>{let m=H(x,z);for(let j=0;j<8;j++)m=Math.min(m,H(x+Math.sin(j*.785)*rr,z+Math.cos(j*.785)*rr));return m},soyala=(x,z,rr,kk)=>AO.push([x,z,rr,kk]);
 const ich=(x,z,rr)=>Math.hypot(x-x0,z-z0)+rr;
 // gulxan
 const fx=k===5?P(0,R*.16):[x0,z0],fy=H(...fx);add(t.gulxan,fx[0],fx[1],fy,c.a+Math.PI/2+.4);add(TM.alanga,fx[0],fx[1],fy,c.a);CHIROQ.push([fx[0],fy+.5,fx[1],2.6,lc(0xffa040)]);band(fx[0],fx[1],3.1);soyala(fx[0],fx[1],1.7,.35);c.olov={x:fx[0],z:fx[1],y:fy};
 // devor va darvoza
 const gw=Math.asin(2.52/R);let teshik=-1;if(k>=2){const gy=past(...P(0,R),1.6),[gx,gz]=P(0,R);if(k>=3){add(t.darvoza,gx,gz,gy,c.a);for(const g of[1,-1]){const ca=Math.cos(c.a),sa=Math.sin(c.a),X=g*2.05-g*.41,Z=.64,wx=gx+X*ca+Z*sa,wz=gz-X*sa+Z*ca;add(TM.mash,wx,wz,gy+3.5,0,.95);CHIROQ.push([wx,gy+3.7,wz,.9,lc(0xffa040)])}}
  c.ol.push({x:gx,z:gz,a:c.a});for(const g of[0,2.4])band(...P(0,R-g),2.2);
  const n=Math.round((TAU-2*gw)/(2*Math.asin(.98/R))),st=(TAU-2*gw)/n;teshik=k>=3?Math.round(n*(r()<.5?.36:.64)):-1;for(let j=0;j<n;j++){const th=gw+st*(j+.5);if(k===2&&(Math.abs(th-Math.PI)>1.75&&!(j%n<2||j>=n-2)))continue;if(j===teshik||j===teshik+1&&R>12.9){if(j===teshik){const [hx,hz]=P(gw+st*(j+.5+(R>12.9?.5:0)),R);c.ol.push({x:hx,z:hz,a:c.a+gw+st*(j+.5+(R>12.9?.5:0)),kich:1});band(hx,hz,1.6)}continue}const [x,z]=P(th,R),y=past(x,z,1)+.16;add(t['devor'+(j*7+i)%3],x,z,y,c.a+th);soyala(x,z,1.5,.26)}}
 else c.ol.push({x:P(0,R)[0],z:P(0,R)[1],a:c.a});c.devor=k>=3;
 // katta buyum: joyi topilguncha buriladi
 const kat=(n,th,rr,fr,o={})=>{for(let j=0;j<26;j++){const e=(j%2?-1:1)*Math.ceil(j/2)*.10,[x,z]=P(th+e,rr);if(!bosh(x,z,fr))continue;const y=past(x,z,fr*.75)+(o.y||.05);let hi=y;for(let w=0;w<8;w++)hi=Math.max(hi,H(x+Math.sin(w*.785)*fr*.8,z+Math.cos(w*.785)*fr*.8));if(hi-y>(o.dh||.75))continue;const a=ab(x0-x,z0-z)+(o.a||0);add(t[n],x,z,y,a);band(x,z,fr);soyala(x,z,fr*1.25,.42);return{x,z,y,a}}return null};
 // sandiq, taxt yoki but
 const orqa=k===5?kat('taxt',Math.PI,R-2.5,2.3,{dh:1}):k===4?kat('but',Math.PI,R-1.9,1.5):null;if(orqa&&k===5){const ca=Math.cos(orqa.a),sa=Math.sin(orqa.a);for(const g of[1,-1]){const wx=orqa.x+g*1.62*ca+1.25*sa,wz=orqa.z-g*1.62*sa+1.25*ca;add(TM.mash,wx,wz,orqa.y+1.98,0,1.1);CHIROQ.push([wx,orqa.y+2.2,wz,1,lc(0xffa040)])}c.taxt=orqa}
 {const d=[0,0,1,1,2,3][k],rr=k===5?R-6.0:k===4?R-4.3:k>=2?R-2.1:R-2.8;let sx,sz;for(let j=0;j<20;j++){const th=Math.PI+(j%2?-1:1)*Math.ceil(j/2)*.09;[sx,sz]=P(th,rr);if(bosh(sx,sz,.9))break}const y=past(sx,sz,.5)+.0,a=ab(x0-sx,z0-sz);const s={x:sx,z:sz,y,a,d,it:add(TM.sandiq[d],sx,sz,y,a)};s.qm=new T.Matrix4().makeRotationY(a).setPosition(sx,y,sz);s.q=add(TM.qopqoq[d],sx,sz,y,a);s.zan=add(TM.zanjir,sx,sz,y,a);qopqoq(s,0);c.sandiq=s;band(sx,sz,1.5);soyala(sx,sz,1,.4)}
 // minora: zinasi devor boʻylab, ichkariga sal burilgan
 c.min=[];const nm=[0,0,1,1,2,R>12.5?2:1][k];for(let m=0;m<nm;m++){const g=m?-1:1;let ok=0;for(let j=0;j<30&&!ok;j++){const th=g*(gw+(k===2?1.0:.36)+j*.075),[x,z]=P(th,R-2.75);const tg=c.a+th+g*(Math.PI/2+.42),sx=Math.sin(tg),sz=Math.cos(tg);const S=[0,1.9,3.4,4.9,6.2].map((e,w)=>[x+sx*e,z+sz*e,w?.95:2.15]);if(!S.every(([X,Z,q])=>bosh(X,Z,q)&&(k===2||ich(X,Z,q)<R+.1)))continue;const y=H(x,z),yz=H(x+sx*6,z+sz*6);if(yz-y<-.75||yz-y>.7)continue;add(t.minora,x,z,y,tg);for(const e of S)band(...e);soyala(x,z,2.9,.40);soyala(x+sx*4,z+sz*4,1.6,.3);c.min.push({x,z,y:y+K.MIN.h,a:tg,y0:y});ok=1}}
 // chodir va bostirmalar
 const nc=[0,0,1,2,3,R>12.5?3:2][k],nb=[0,1,1,1,1,1][k];c.uy=[];c.bos=[];for(let m=0;m<nc;m++){const th=[2.25,-2.25,-1.45][m]+r(-.1,.1),e=kat('chodir',th,R-(k===2?3.0:3.05),2.45);if(e)c.uy.push(e)}for(let m=0;m<nb;m++){const e=kat('bostirma',k===1?2.4:k===2?-2.1:1.5+m*3,R-(k===1?2.9:2.75),1.95);if(e)c.bos.push(e)}
 // gulxan atrofidagi oʻrindiqlar
 c.otir=[];const no=[0,2,2,3,3,3][k];for(let m=0;m<no;m++){const th=c.a+(k===5?[1.5,-1.5,.0][m]+(m===2?Math.PI*0:0):[2.2,-1.9,.75][m])+r(-.12,.12),x=fx[0]+Math.sin(th)*2.55,z=fx[1]+Math.cos(th)*2.55;if(k===5&&m===2)continue;add(t.orindiq,x,z,past(x,z,.6)+.03,th+Math.PI);band(x,z,1.1);soyala(x,z,1.2,.34);for(const g of k===1?[0]:[.55,-.55])c.otir.push({x:x+Math.cos(th)*g,z:z-Math.sin(th)*g,a:th+Math.PI,y:past(x,z,.6)+.03})}
 // nogʻora, bayroqlar
 if(k>=2)kat('nogora',k===5?Math.PI-.62:-.75,R-(k===5?4.4:3.2),.85);if(k>=3){for(const g of[1,-1]){const [x,z]=P(g*(gw+.02),R+1.5),y=past(x,z,.3);add(t.bayroqcha,x,z,y,c.a);band(x,z,.5);soyala(x,z,.8,.3);const [X,Z]=P(g*.30,R+4.6),Y=past(X,Z,.6);if(Math.abs(Y-H(...P(0,R)))<1.6){add(t.toxta,X,Z,Y,c.a+g*.25);band(X,Z,1.5);soyala(X,Z,1.4,.3)}}}else{const [x,z]=P(k===1?-.9:.45,k===1?R-2:R-.6);if(bosh(x,z,.5)){add(t.bayroqcha,x,z,past(x,z,.3),k===1?ab(x0-x,z0-z)+Math.PI:c.a);band(x,z,.5);soyala(x,z,.8,.3)}}
 // mayda buyumlar boʻsh joylarga
 const may=(n,m,fr,f)=>{for(let e=0;e<m;e++)for(let j=0;j<60;j++){const th=r(TAU),rr=r(R*.42,R-fr-.75),[x,z]=P(th,rr);if(!bosh(x,z,fr))continue;const y=past(x,z,fr*.6)+.02;f(x,z,y,th);band(x,z,fr);soyala(x,z,fr*1.2,.34);break}};
 may('yuk',[0,1,1,2,2,3][k],1.15,(x,z,y,th)=>add(t.yuklar,x,z,y,ab(x0-x,z0-z)+r(-.5,.5)));may('jov',[0,0,1,1,1,1][k],1.25,(x,z,y,th)=>add(t.jovon,x,z,y,ab(x0-x,z0-z)));may('boch',[0,1,2,3,4,5][k],.75,(x,z,y,th)=>{const it=add(TM.bochka,x,z,y,r(TAU));c.bochka.push({x,z,y,it,on:1})});
 // jangchilar roʻyxati va turar joylari
 const J=(tur,x,z,a,ish,y)=>c.joy.push({tur,x,z,a,ish,y:y??null}),ot=[...c.otir],ov=(tur,ish)=>{const o=ot.shift();if(o)J(tur,o.x,o.z,o.a,ish||'otir',o.y);else{const th=r(TAU);J(tur,fx[0]+Math.sin(th)*3,fx[1]+Math.cos(th)*3,th+Math.PI,'raqs')}},qo=(tur,g,e=1.6)=>{const [x,z]=P(g*(k===1?.7:1.3/R*1.3),R+e);J(tur,x,z,c.a,'soqchi')},bo=(tur,ish='yur')=>{for(let j=0;j<80;j++){const [x,z]=P(r(TAU),r(R*.35,R-2.2));if(bosh(x,z,.5)){J(tur,x,z,r(TAU),ish);band(x,z,.6);return}}J(tur,...P(.3,R*.45),0,ish)},mn=tur=>{const m=c.min[c.mk=(c.mk||0)];if(m){c.mk++;J(tur,m.x,m.z,c.a,'minora',m.y)}else bo(tur,'soqchi')},rq=tur=>{const n=c.joy.filter(j=>j.ish==='raqs').length,th=c.a+n*2.1+.9;J(tur,fx[0]+Math.sin(th)*2.35,fx[1]+Math.cos(th)*2.35,th+Math.PI,'raqs')};
 const al=i%2;if(k===1){ov('toq');al?rq('toq'):bo('toq');al?ov('bom'):bo('kam','soqchi')}
 if(k===2){ov('toq');rq('toq');mn('kam');al?qo('qal',1,-1.5):ov('bom');if(b>0||al)bo('toq')}
 if(k===3){qo('toq',1);ov('toq');rq('toq');mn('kam');qo('qal',-1);ov('bom');bo('sho','sehr')}
 if(k===4){qo('qal',1);qo('toq',-1);ov('toq');ov('bom');rq('toq');mn('kam');mn('kam');bo('sho','sehr');bo('pah','yur')}
 if(k===5){J('sar',...(orqa?[orqa.x+Math.sin(orqa.a)*2.35,orqa.z+Math.cos(orqa.a)*2.35]:P(Math.PI,R-5)),orqa?orqa.a:c.a,'sardor');qo('qal',1);qo('qal',-1);mn('kam');mn('kam');ov('bom');ov('toq');rq('toq');bo('sho','sehr');bo('pah','yur')}
 c.D=D;c.soni=c.joy.length}
export function qopqoq(s,k){const u=k*1.75;s.q.m.copy(s.qm).multiply(new T.Matrix4().makeRotationX(-u).setPosition(0,K.SN.y,K.SN.z))}
/* --- daraxt, buta, toshlarni olish --- */
function tozala(c){const R=c.R+1.4;for(const q of TARQ){if(q.qz||q.xm)continue;const e=q.rad>1.9?R+1.2:R+.5;for(let i=q.it.length;i--;){const o=q.it[i],d=Math.hypot(o.x-c.x,o.z-c.z);if(d<e||d<R+8&&Math.abs(((Math.atan2(o.x-c.x,o.z-c.z)-c.a)%TAU+TAU*1.5)%TAU-Math.PI)<.42)q.it.splice(i,1)}}
 for(let i=BUTA.length;i--;)if(Math.hypot(BUTA[i][0]-c.x,BUTA[i][1]-c.z)<R+.8)BUTA.splice(i,1);for(let i=TOSIQ.length;i--;){const t=TOSIQ[i];if((!t[3]||t[9]&&t[9].tosh)&&Math.hypot(t[0]-c.x,t[1]-c.z)<R+1.5)TOSIQ.splice(i,1)}for(let i=QM.length;i--;)if(QM[i].tosh&&Math.hypot(QM[i].x-c.x,QM[i].z-c.z)<R+1.5)QM.splice(i,1)}
/* --- yer: oʻt olinadi, tepilgan tuproq, buyumlar tagida soya --- */
const sh=(x,z)=>{const s=(a,b)=>{const v=Math.sin(a*127.1+b*311.7)*43758.5453;return v-Math.floor(v)},n=(u,w)=>{const i=Math.floor(u),j=Math.floor(w),f=u-i,g=w-j,e=f*f*(3-2*f),h=g*g*(3-2*g);return mx(mx(s(i,j),s(i+1,j),e),mx(s(i,j+1),s(i+1,j+1),e),h)};return n(x*.45,z*.45)*.65+n(x*1.3+9,z*1.3)*.35};
export function yer(){const fh=T.DataUtils.fromHalfFloat,hf=T.DataUtils.toHalfFloat,gz=(N,SZ,x,z,q,f)=>{const X=(x/SZ+.5)*N,Z=(z/SZ+.5)*N,w=q/SZ*N;for(let j=Math.max(0,Math.floor(Z-w));j<=Math.min(N-1,Z+w);j++)for(let i=Math.max(0,Math.floor(X-w));i<=Math.min(N-1,X+w);i++)f(j*N+i,((i+.5)/N-.5)*SZ,((j+.5)/N-.5)*SZ)};
 for(const c of L){const kr=(x,z)=>{const d=Math.hypot(x-c.x,z-c.z)+(sh(x,z)-.5)*2.6;let k=ss(c.R+.9,c.R-1.2,d);const u=(x-c.x)*Math.sin(c.a)+(z-c.z)*Math.cos(c.a),w=Math.abs((x-c.x)*Math.cos(c.a)-(z-c.z)*Math.sin(c.a));if(u>0&&u<c.R+7)k=Math.max(k,ss(2.6,1.2,w+(sh(x,z)-.5)*1.4)*ss(c.R+7,c.R+3,u));return k};const oc=(C,o,k)=>{// eski daraxt soyasini ochish
   const q=C[o*4+3]/255;if(k<=0||q>.995)return;const n=mx(q,1,k);for(const [i,m] of[[0,.45],[1,.55],[2,.72]])C[o*4+i]=Math.min(255,C[o*4+i]*mx(m,1,n)/mx(m,1,q));C[o*4+3]=n*255};
  for(const [h,C,N,SZ] of[[RAW.h,RAW.c,1024,512],[RAW.hf,RAW.cf,1536,1536]])if(h)gz(N,SZ,c.x,c.z,c.R+8,(o,x,z)=>{const k=kr(x,z);if(k<=0)return;h[o*2+1]=hf(fh(h[o*2+1])*(1-Math.min(1,k*1.25)));if(C)oc(C,o,k)});
  const tp=(A,ch)=>(o,x,z)=>{const k=kr(x,z);if(k>0)A[o*4+ch]=Math.max(A[o*4+ch],255*k*mx(.55,.98,sh(x*.8+5,z*.8)))};if(MF)gz(1536,1536,c.x,c.z,c.R+8,tp(MF.image.data,2));if(RAW.m)gz(1024,256,c.x,c.z,c.R+8,tp(RAW.m,2))}
 for(const [x,z,q,k] of AO)for(const [C,N,SZ] of[[RAW.c,1024,512],[RAW.cf,1536,1536]])if(C)gz(N,SZ,x,z,q,(o,X,Z)=>{const d=Math.hypot(X-x,Z-z)/q;if(d<1){const n=1-k*(1-d*d);for(const [i,m] of[[0,.45],[1,.55],[2,.72]])C[o*4+i]*=mx(m,1,n);C[o*4+3]*=n}})}
export const yaqin=(x,z,m=1e9)=>{let b=null;for(const c of L){const d=Math.hypot(c.x-x,c.z-z)-c.R;if(d<m){m=d;b=c}}return{c:b,d:m}};
