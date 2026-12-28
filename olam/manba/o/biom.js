// Biomlar: changalzor, tayga, choʻl, muzlik — joylashuvi, yoʻllari, yer balandligi va rangi
import {cl,mx,ss} from './core.js';import {fb,vn,H0,riverX} from './yer.js';
// x,z markazi (qishlogʻi shu yerda), R yarim kengligi, a qishloqqa kirish tomoni
export const BIOM=[
 {k:'changal',n:'Changalzor',q:'Yashilsoy',e:'🌴',x:-455,z:95,R:168,y:4.2,yol:[[-54,62],[-80,68.5],[-102,72],[-135,77],[-185,85],[-245,92],[-300,96],[-352,90],[-400,97],[-447,95]]},
 {k:'tayga',n:'Tayga',q:'Archakent',e:'🌲',x:-335,z:-355,R:168,y:9.4,yol:[[-39,-27.5],[-50,-33],[-60,-43],[-84,-70],[-118,-108],[-158,-156],[-203,-205],[-240,-256],[-284,-296],[-329,-349]]},
 {k:'chol',n:'Choʻl',q:'Oltinqum',e:'🌵',x:455,z:60,R:170,y:4.0,yol:[[176,-6],[205,0],[245,14],[292,34],[345,38],[398,58],[447,60]]},
 {k:'muz',n:'Muzlik',q:'Oqmuz',e:'❄️',x:330,z:-385,R:165,y:16,yol:[[114,-14],[117,-48],[121,-94],[140,-140],[166,-182],[197,-222],[232,-268],[268,-318],[325,-379]]}];
for(const b of BIOM){const L=b.yol,[ex,ez]=L[L.length-3];b.a=Math.atan2(ex-b.x,ez-b.z);b.c=Math.cos(b.a);b.s=Math.sin(b.a)}
// qishloq ichidagi joy (u oʻngga, w kirish yoʻli tomonga) -> dunyo
export const jb=(b,u,w)=>[b.x+u*b.c+w*b.s,b.z-u*b.s+w*b.c];export const jt=(b,x,z)=>{const X=x-b.x,Z=z-b.z;return[X*b.c-Z*b.s,X*b.s+Z*b.c]};
/* --- suv va muz koʻllari: [u,w,radius,chuqurlik balandligi] --- */
export const KOL={changal:{u:-33,w:-17,r:19,y:-2.6},tayga:{u:46,w:-34,r:17,y:-2.3},chol:{u:27,w:-23,r:11.5,y:-2.1},muz:{u:-40,w:-32,r:30,y:14.2}};
for(const b of BIOM){const k=KOL[b.k];[k.x,k.z]=jb(b,k.u,k.w);b.kol=k}
// sharshara: jar labi, suv tushadigan joy (koʻl markazidan), yarim eni, soy balandligi
export const SHR={al:-.72,Rl:23.3,Rb:20.4,Rs:38.5,W:3.1,y:12.75};
/* --- qishloqlar ichki yoʻllari (mahalliy) --- */
export const IYOL={changal:[[[0,0],[-9,-8],[-16,-12.5]],[[0,0],[13,-9],[23,-17]],[[0,0],[-8,14],[-22,20]],[[0,0],[14,12],[25,16]],[[0,0],[2,-16],[4,-31]]],
 tayga:[[[0,0],[-14,-8],[-25,-12]],[[0,0],[13,-12],[26,-21],[34,-27]],[[0,0],[-13,13],[-24,20]],[[0,0],[15,11],[27,14]],[[0,0],[-2,-17],[-3,-31]]],
 chol:[[[0,0],[10,-10],[17,-17]],[[0,0],[-14,-10],[-26,-15]],[[0,0],[-13,13],[-25,19]],[[0,0],[14,11],[26,15]],[[0,0],[-3,-17],[-6,-31]]],
 muz:[[[0,0],[-10,-10],[-17,-17]],[[0,0],[14,-10],[25,-15]],[[0,0],[-14,12],[-25,17]],[[0,0],[13,13],[24,20]],[[0,0],[4,-17],[6,-30]]]};
/* --- barcha yangi yoʻllar --- */
const sg=(x,z,ax,az,bx,bz)=>{const dx=bx-ax,dz=bz-az,t=cl(((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz||1));return[Math.hypot(x-ax-dx*t,z-az-dz*t),t]};
// egri chiziqni silliqlab, 4 metrlik nuqtalarga boʻlish
const silliq=(L,q=4)=>{const cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t),o=[];for(let i=0;i+1<L.length;i++){const P=[L[Math.max(0,i-1)],L[i],L[i+1],L[Math.min(L.length-1,i+2)]],n=Math.max(1,Math.round(Math.hypot(L[i+1][0]-L[i][0],L[i+1][1]-L[i][1])/q));for(let k=0;k<n;k++)o.push([0,1].map(e=>cr(P[0][e],P[1][e],P[2][e],P[3][e],k/n)))}o.push([...L.at(-1)]);return o};
export const YOL2=[];for(const b of BIOM){b.yl=silliq(b.yol);YOL2.push({b,L:b.yl,w:1.75});b.iy=IYOL[b.k].map(l=>silliq(l.map(([u,w])=>jb(b,u,w)),3));for(const L of b.iy)YOL2.push({b,L,w:1.25,ich:1})}
// tez qidirish uchun katakchalar
const YK=new Map(),YQ=16;for(const y of YOL2)for(let i=0;i+1<y.L.length;i++){const [ax,az]=y.L[i],[bx,bz]=y.L[i+1],m=52;for(let p=Math.floor((Math.min(ax,bx)-m)/YQ);p<=Math.floor((Math.max(ax,bx)+m)/YQ);p++)for(let q=Math.floor((Math.min(az,bz)-m)/YQ);q<=Math.floor((Math.max(az,bz)+m)/YQ);q++){const k=p*4096+q;(YK.get(k)||YK.set(k,[]).get(k)).push([y,i])}}
// yangi yoʻlgacha masofa (chetidan), asosiy yoʻl boʻlsa undagi balandlik ham
export const yol2=(x,z,faqat)=>{const L=YK.get(Math.floor(x/YQ)*4096+Math.floor(z/YQ));let b=1e9,B=null,T=0;if(L)for(const [y,i] of L){if(faqat&&y.ich)continue;const [d,t]=sg(x,z,y.L[i][0],y.L[i][1],y.L[i+1][0],y.L[i+1][1]);if(d-y.w<b){b=d-y.w;B=y;T=i+t}}return[b,B,T]};
export const yol2D=(x,z)=>{let d=yol2(x,z)[0];for(const b of BIOM)d=Math.min(d,Math.hypot(x-b.x,z-b.z)-8.6);return d};
/* --- biom ogʻirligi --- */
const oy=(i,x,z)=>(fb(x*.012+i*17,z*.012+i*5,3)-.5)*66;
const wH=(i,x,z)=>{const b=BIOM[i],d=Math.hypot(x-b.x,z-b.z);if(d>b.R+100)return 0;const n=oy(i,x,z);return ss(b.R+62+n,b.R-16+n,d)*ss(186,214,Math.hypot(x,z))*ss(16,62,Math.abs(x-riverX(z)))};
export const wC=(i,x,z)=>{const b=BIOM[i],d=Math.hypot(x-b.x,z-b.z);if(d>b.R+150)return 0;const n=oy(i,x,z)*.8;return ss(b.R+108+n,b.R+18+n,d)*ss(196,232,Math.hypot(x,z)+n*.2)};
export const wB=(x,z)=>[0,1,2,3].map(i=>wC(i,x,z));
// qaysi biom ichida: raqami yoki -1
export const qaysi=(x,z)=>{for(let i=0;i<4;i++){const b=BIOM[i];if(Math.hypot(x-b.x,z-b.z)<b.R+22)return i}return-1};
/* --- har bir biomning oʻz yeri --- */
export const mesa=(x,z)=>{const b=BIOM[2],dv=Math.hypot(x-b.x,z-b.z),m=fb(x*.0125+200,z*.0125+30,4)-.12*ss(92,58,dv);return[ss(.585,.612,m),ss(.665,.688,m)]};
export const muzT=(x,z)=>{const b=BIOM[3],dv=Math.hypot(x-b.x,z-b.z),m=fb(x*.0135+61,z*.0135+140,4)-.12*ss(96,60,dv);return[ss(.575,.600,m),ss(.655,.680,m)]};
const kolE=(b,h,x,z)=>{const k=b.kol,d=Math.hypot(x-k.x,z-k.z)+(fb(x*.09,z*.09,2)-.5)*5;return mx(h,k.y,ss(k.r+(b.k==='muz'?6:9),k.r-(b.k==='muz'?3:5),d))};
const YER=[(x,z,b,dv)=>{const f=ss(40,86,dv),n=fb(x*.0145+11,z*.0145+3,5);let h=b.y+(fb(x*.05,z*.05,2)-.5)*.9+f*Math.max(-.9,(n-.42)*44);
  // sharshara jari: koʻlning orqasida
  {const k=b.kol,X=x-k.x,Z=z-k.z,d=Math.hypot(X,Z),[u,w]=[X*b.c-Z*b.s,X*b.s+Z*b.c],al=Math.abs(Math.atan2(u,-w)+.72);if(d<64)h=mx(h,13.5+(fb(x*.06,z*.06,3)-.5)*5,ss(k.r+1.6,k.r+5.2,d)*ss(64,42,d)*ss(1.05,.72,al));h=kolE(b,h,x,z);const a0=Math.atan2(u,-w)+.72;if(d>11&&d<48&&Math.abs(a0)<1){const nz=(fb(x*.33+7,z*.33,2)-.5),R=d*Math.cos(a0)+nz*1.3,s=Math.abs(d*Math.sin(a0)),s1=s+nz*3,y=SHR.y;h=mx(h,Math.max(h,mx(-2,y+.55+nz*1.2,ss(21.4,24.3,R))),ss(8.6,5.6,s1)*ss(21.2,22,R)*ss(46,38,d));h=mx(h,Math.min(h,-2.1),ss(7.6,5.8,s1)*ss(22.3,21.4,R)*ss(9,13,d));h=mx(h,y-.42,ss(4.4,3.2,s)*ss(23.0,23.7,R-nz*1.3)*ss(41,38,d))}return h}return kolE(b,h,x,z)},
 (x,z,b,dv)=>{const f=ss(40,90,dv),n=fb(x*.0108+50,z*.0108+80,5);let h=b.y+(fb(x*.05+4,z*.05,2)-.5)*1.1+f*Math.max(-4.2,(n-.44)*46);return kolE(b,h,x,z)},
 (x,z,b,dv)=>{const f=ss(36,76,dv),u=x*.86+z*.51+(fb(x*.011,z*.011+9,3)-.5)*46,w=-x*.51+z*.86;const t=((u/43)%1+1)%1,p=t<.70?ss(0,1,t/.70)*.5+t/.70*.5:ss(1,0,(t-.70)/.30);const amp=(2.2+6.2*fb(w*.012+7,u*.008,3));let h=b.y+(fb(x*.06,z*.06,2)-.5)*.5+f*(p*amp-1.1);const [m1,m2]=mesa(x,z);h=mx(h,Math.max(h,b.y+13.5+3.5*vn(x*.03,z*.03)),m1*f)+m2*f*(8+3*vn(x*.05,z*.05+7));return kolE(b,h,x,z)},
 (x,z,b,dv)=>{const f=ss(40,84,dv),n=fb(x*.0115+90,z*.0115+10,5);let h=b.y+(fb(x*.045,z*.045+3,2)-.5)*.8+f*Math.max(-3,(n-.44)*32);const [m1,m2]=muzT(x,z);h+=f*(m1*(8+2*vn(x*.04,z*.04))+m2*8);return kolE(b,h,x,z)}];
/* --- yangi yer balandligi: eski qishloq (r<186) oʻzgarmaydi --- */
const H1=(x,z)=>{let h=H0(x,z);if(Math.hypot(x,z)<186)return h;for(let i=0;i<4;i++){const w=wH(i,x,z);if(w>0){const b=BIOM[i];h=mx(h,YER[i](x,z,b,Math.hypot(x-b.x,z-b.z)),w)}}return h};
// yoʻl boʻylama kesimi: tik joylar kesiladi, dovon ochiladi
let KES=0;const kesim=()=>{KES=1;for(const y of YOL2){if(y.ich)continue;const L=y.L,n=L.length,h=L.map(p=>H1(p[0],p[1])),r=L.map(p=>Math.hypot(p[0],p[1])),i=YOL2.indexOf(y),bi=BIOM.indexOf(y.b);let s=0,e=n-1;while(s<n-1&&r[s+1]<196)s++;e=s+1;while(e<n-1&&wH(bi,...L[e])<.93)e++;for(let k=s+1;k<e;k++)h[k]=mx(h[s],h[e],ss(0,1,(k-s)/(e-s))*.5+(k-s)/(e-s)*.5);for(let q=0;q<70;q++){const o=h.slice();for(let k=s+1;k<n-1;k++)h[k]=o[k-1]*.25+o[k]*.5+o[k+1]*.25}y.h=h;y.s=s;y.e=e}};
function HE0(x,z){const r=Math.hypot(x,z);if(r<186)return H0(x,z);if(!KES)kesim();let h=H1(x,z);const [d,y,t]=yol2(x,z,1);if(y){const i=Math.min(y.L.length-2,t|0),g=mx(y.h[i],y.h[i+1],t-i),dv=Math.hypot(x-y.b.x,z-y.b.z),ich=ss(y.e-6,y.e+10,t),w1=mx(44,15,ich);if(d<w1){const j=(fb(x*.04+3,z*.04,3)-.5)*9*(1-ich);h=mx(mx(h,g+(fb(x*.2,z*.2,2)-.5)*.25,ss(186,212,r)*ss(26,44,dv)),h,ss(2.2+j*.3,w1+j,d))}}return h}
/* --- jang maydonlari: yassi doira (markazi, balandligi) --- */
export const MAYD=[{k:'ildiz',b:0,x:-554,z:20,y:3.7},{k:'bori',b:1,x:-435,z:-379,y:5.6},{k:'chayon',b:2,x:437,z:142,y:5.2},{k:'muz',b:3,x:312,z:-302,y:21.1}];
for(const m of MAYD){const b=BIOM[m.b];m.a=Math.atan2(b.x-m.x,b.z-m.z)}
export const MR=22,maydon=(x,z,r)=>{for(const m of MAYD){const d=Math.hypot(x-m.x,z-m.z);if(d<r)return m}return null};
export const HE=HE0;
export function HY(x,z){const m=maydon(x,z,52);if(!m)return HE0(x,z);const d=Math.hypot(x-m.x,z-m.z),n=(fb(x*.05+70,z*.05,3)-.5)*9,e=m.y+Math.max(0,d-27)*.05+(fb(x*.16,z*.16+5,2)-.5)*.7*ss(24.5,31,d);return mx(e,HE0(x,z),ss(29,48+n*.4,d+n))}
/* --- yurish mumkin boʻlgan joy: eski olam, dovonlar va biomlar --- */
export const zona=(x,z)=>{if(Math.hypot(x,z)<330)return 1;for(const b of BIOM)if(Math.hypot(x-b.x,z-b.z)<b.R+40)return 1;return yol2(x,z,1)[0]<44};
/* --- rang (tekstura uchun): [rang, oʻt zichligi] --- */
const lin=h=>[(h>>16)/255,(h>>8&255)/255,(h&255)/255],m3=(a,b,t)=>[mx(a[0],b[0],t),mx(a[1],b[1],t),mx(a[2],b[2],t)];
const J=[0x3c9a34,0x7fd13e,0xc4ea55,0x2c7f45].map(lin),TY=[0x4e7d3e,0x86a548,0x7d6238,0x37604a].map(lin),CH=[0xeec583,0xf9e2ae,0xdca25c,0x9cb84a].map(lin),MZ=[0xdfeaf8,0xf8fbff,0xb8d4f0].map(lin);
const MRANG={ildiz:[0x4a3a22,0x6d5a30],bori:[0x4a4a58,0x6c6a72],chayon:[0xc9965a,0xe6c083],muz:[0x9fc8ea,0xd6ecfb]};for(const k in MRANG)MRANG[k]=MRANG[k].map(lin);
export const rang=(x,z,q,gr)=>{if(Math.hypot(x,z)<190)return[q,gr];const a=fb(x*.02+3,z*.02+8,3),b=fb(x*.075+30,z*.075,3);for(let i=0;i<4;i++){const w=wC(i,x,z);if(w<=0)continue;const B=BIOM[i],k=B.kol,dk=Math.hypot(x-k.x,z-k.z);let c,g;
  if(i===0){c=m3(m3(J[0],J[1],ss(.34,.62,a)),J[2],ss(.5,.72,a*.5+b*.5)*.7);c=m3(c,J[3],ss(.58,.76,b)*.4);g=1.45}
  else if(i===1){c=m3(m3(TY[0],TY[1],ss(.36,.64,a)),TY[3],ss(.52,.7,b)*.5);const n=ss(.52,.66,fb(x*.05+90,z*.05+4,3));c=m3(c,TY[2],n*.75);g=.95*(1-n*.7)}
  else if(i===2){c=m3(m3(CH[0],CH[1],ss(.35,.65,a)),CH[2],ss(.55,.75,b)*.45);const o=ss(k.r+9,k.r+1,dk);c=m3(c,CH[3],o*.85);g=o*.95}
  else{c=m3(m3(MZ[0],MZ[1],ss(.35,.65,a)),MZ[2],ss(.6,.8,b)*.4);g=0}
  q=m3(q,c,w);gr=mx(gr,Math.min(1.6,g*(gr>0?1:0)),w)}
 const M=maydon(x,z,34);if(M){const d=Math.hypot(x-M.x,z-M.z)+(fb(x*.22+9,z*.22,3)-.5)*7,k=ss(28.5,22.5,d),c=MRANG[M.k],t=fb(x*.16+20,z*.16+40,3);q=m3(q,m3(c[0],c[1],ss(.34,.66,t)),k*.94);gr=mx(gr,0,ss(29,24.5,d))}return[q,gr]};
