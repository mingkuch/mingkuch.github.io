// Qattiq shakllar: toʻqnashuv koʻrinadigan uchburchaklarning oʻzidan hisoblanadi.
// Shuning uchun har narsa har tomondan bir xil ushlaydi: usti, osti, yoni, zina osti, panjara.
import {T} from './core.js';
const K=2,NK=512,Y0=40; // katak 2 m, dunyo ±512 m
// odam oʻtib ketadigan yumshoq narsalar
const YUMSH=new Set(['mato','bayroq','olov','sharsh','kopik','chog','rasm','chiroq','fonus','parda']);
export const QATTIQ=new Set(); // tarqatmadagi (daraxt poʻstlogʻi, tosh, muz) qattiq materiallar
export const QOSH=[]; // alohida qoʻshiladigan qoʻzgʻalmas meshlar
const SR=[];let ST=null,RF=null,YR=null;const TB=new Map();export const HOL={uch:0,ref:0,ms:0,nus:0};
/* --- yigʻish --- */
function qosh(geo,mw,nom){const pa=geo.attributes.position;let P=pa.array;if(!P||!P.length)return;const n=pa.count,e=mw&&mw.elements,bir=!e||(Math.abs(e[0]-1)+Math.abs(e[5]-1)+Math.abs(e[10]-1)+Math.abs(e[12])+Math.abs(e[13])+Math.abs(e[14])+Math.abs(e[8])+Math.abs(e[1])<1e-7);
 if(!bir){const q=new Float32Array(n*3);for(let i=0;i<n;i++){const x=P[i*3],y=P[i*3+1],z=P[i*3+2];q[i*3]=e[0]*x+e[4]*y+e[8]*z+e[12];q[i*3+1]=e[1]*x+e[5]*y+e[9]*z+e[13];q[i*3+2]=e[2]*x+e[6]*y+e[10]*z+e[14]}P=q}
 let I=geo.index?geo.index.array:null;if(!I){I=new Uint32Array(n);for(let i=0;i<n;i++)I[i]=i}
 // bogʻlangan boʻlaklar: juda mayda bezaklar tashlab yuboriladi
 const f=new Int32Array(n);for(let i=0;i<n;i++)f[i]=i;const top=i=>{while(f[i]!==i){f[i]=f[f[i]];i=f[i]}return i};for(let i=0;i<I.length;i+=3){const a=top(I[i]),b=top(I[i+1]);if(a!==b)f[b]=a;const c=top(I[i+2]),d=top(I[i]);if(c!==d)f[c]=d}
 const Q=new Float32Array(n*6);for(let i=0;i<n;i++){Q[i*6]=Q[i*6+1]=Q[i*6+2]=1e9;Q[i*6+3]=Q[i*6+4]=Q[i*6+5]=-1e9}for(let i=0;i<n;i++){const r=top(i)*6;for(let k=0;k<3;k++){const v=P[i*3+k];if(v<Q[r+k])Q[r+k]=v;if(v>Q[r+3+k])Q[r+3+k]=v}}
 const o=geo.userData.o,L=[];for(let i=0;i<I.length;i+=3){const a=I[i];if(o&&o[a]&0x8000)continue;const r=top(a)*6;if(Math.max(Q[r+3]-Q[r],Q[r+4]-Q[r+1],Q[r+5]-Q[r+2])<.17)continue;L.push(i/3)}
 if(L.length)SR.push({P,I,o,nom,hol:geo.userData.hol,L:Uint32Array.from(L)})}
const kat=v=>{const i=Math.floor(v/K)+NK;return i<0?0:i>2*NK-1?2*NK-1:i};
export function qur(scene,MTR,TARQ){const t0=performance.now(),nm=new Map(Object.entries(MTR).map(([k,m])=>[m,k]));
 scene.traverse(m=>{if(!m.isMesh||m.isInstancedMesh||m.isSkinnedMesh)return;const k=nm.get(m.material);if(!k||YUMSH.has(k)||m.userData.yum)return;for(let q=m;q;q=q.parent)if(q.isBone||q.userData.yum)return;m.updateWorldMatrix(true,false);qosh(m.geometry,m.matrixWorld,k)});
 for(const [m,k] of QOSH){m.updateWorldMatrix(true,false);qosh(m.geometry,m.matrixWorld,k)}
 const W=2*NK,cn=new Int32Array(W*W+1);let u=0;const aylan=f=>{for(let s=0;s<SR.length;s++){const {P,I,L}=SR[s];for(const t of L){const a=I[t*3]*3,b=I[t*3+1]*3,c=I[t*3+2]*3,x0=kat(Math.min(P[a],P[b],P[c])),x1=kat(Math.max(P[a],P[b],P[c])),z0=kat(Math.min(P[a+2],P[b+2],P[c+2])),z1=kat(Math.max(P[a+2],P[b+2],P[c+2]));for(let i=x0;i<=x1;i++)for(let j=z0;j<=z1;j++)f(i*W+j,s,t,a,b,c,P)}}};
 aylan(k=>{cn[k+1]++});for(const s of SR)u+=s.L.length;for(let i=0;i<W*W;i++)cn[i+1]+=cn[i];const n=cn[W*W];RF=new Uint32Array(n);YR=new Int16Array(n*2);const at=cn.slice();const sm=v=>Math.max(-32000,Math.min(32000,v));
 aylan((k,s,t,a,b,c,P)=>{const i=at[k]++;RF[i]=s*1048576+t;YR[i*2]=sm(Math.floor(Math.min(P[a+1],P[b+1],P[c+1])*50));YR[i*2+1]=sm(Math.ceil(Math.max(P[a+1],P[b+1],P[c+1])*50))});ST=cn;for(const s of SR)s.L=null;
 // nusxalar: daraxt tanasi, tosh, muz
 for(const t of TARQ){for(const [g,m] of t.L[0]){if(!QATTIQ.has(m)&&!g.userData.qat||g.userData.yum)continue;if(!g.boundingBox)g.computeBoundingBox();const b=g.boundingBox,R=Math.hypot(Math.max(b.max.x,-b.min.x),Math.max(b.max.z,-b.min.z)),h=b.max.y-b.min.y;for(const it of t.it){if(h*it.s<.32)continue;const r=(R+(b.max.y-b.min.y)*.2)*it.s+.7,e={x:it.x,z:it.z,r,g:g.userData.qob||g,m:it.m,it,W:null,t:0};HOL.nus++;for(let i=Math.floor((it.x-r)/8);i<=Math.floor((it.x+r)/8);i++)for(let j=Math.floor((it.z-r)/8);j<=Math.floor((it.z+r)/8);j++){const k=i*4096+j;(TB.get(k)||TB.set(k,[]).get(k)).push(e)}}}}
 HOL.uch=u;HOL.ref=n;HOL.ms=performance.now()-t0}
// nusxaning dunyodagi uchburchaklari: yaqin kelinganda bir marta hisoblanadi
let soat=0;const JON=[];function ochNus(e){const p=e.g.attributes.position,Q=e.g.userData.qat,I=Q?{getX:i=>Q[i]}:e.g.index,n=(Q?Q.length:I?I.count:p.count),m=e.m.elements,W=new Float32Array(n/3*11);for(let i=0;i<n;i+=3){const o=i/3*11;let lo=1e9,hi=-1e9;for(let k=0;k<3;k++){const j=I?I.getX(i+k):i+k,x=p.getX(j),y=p.getY(j),z=p.getZ(j),Y=m[1]*x+m[5]*y+m[9]*z+m[13];W[o+k*3]=m[0]*x+m[4]*y+m[8]*z+m[12];W[o+k*3+1]=Y;W[o+k*3+2]=m[2]*x+m[6]*y+m[10]*z+m[14];if(Y<lo)lo=Y;if(Y>hi)hi=Y}W[o+9]=lo;W[o+10]=hi}e.W=W;JON.push(e);if(JON.length>220){JON.sort((a,b)=>b.t-a.t);for(const q of JON.splice(150))q.W=null}}
/* --- soʻrovlar --- */
let ax,ay,az,bx,by,bz,cx,cy,cz,ks=null,ko=0;
// (x,z) atrofidagi r doira va y0..y1 oraligʻiga tegishi mumkin boʻlgan uchburchaklar
function har(x,z,r,y0,y1,f){if(!ST)return;const W=2*NK,i0=kat(x-r),i1=kat(x+r),j0=kat(z-r),j1=kat(z+r),a0=Math.floor(y0*50),a1=Math.ceil(y1*50);
 for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const k=i*W+j;for(let q=ST[k],e=ST[k+1];q<e;q++){if(YR[q*2]>a1||YR[q*2+1]<a0)continue;const v=RF[q],s=SR[v/1048576|0];if(s.hol&&s.hol.oc)continue;const t=(v%1048576)*3,P=s.P,I=s.I,a=I[t]*3,b=I[t+1]*3,c=I[t+2]*3;ax=P[a];bx=P[b];cx=P[c];if(ax<x-r&&bx<x-r&&cx<x-r||ax>x+r&&bx>x+r&&cx>x+r)continue;az=P[a+2];bz=P[b+2];cz=P[c+2];if(az<z-r&&bz<z-r&&cz<z-r||az>z+r&&bz>z+r&&cz>z+r)continue;ay=P[a+1];by=P[b+1];cy=P[c+1];ks=s;ko=I[t];f()}}
 const L=TB.get(Math.floor(x/8)*4096+Math.floor(z/8));if(L){soat++;for(const e of L){const dx=x-e.x,dz=z-e.z;if(dx*dx+dz*dz>(e.r+r)*(e.r+r)||e.it.yoq)continue;e.t=soat;if(!e.W)ochNus(e);const Q=e.W;ks=TSH;for(let o=0;o<Q.length;o+=11){if(Q[o+9]>y1||Q[o+10]<y0)continue;ax=Q[o];bx=Q[o+3];cx=Q[o+6];if(ax<x-r&&bx<x-r&&cx<x-r||ax>x+r&&bx>x+r&&cx>x+r)continue;az=Q[o+2];bz=Q[o+5];cz=Q[o+8];if(az<z-r&&bz<z-r&&cz<z-r||az>z+r&&bz>z+r&&cz>z+r)continue;ay=Q[o+1];by=Q[o+4];cy=Q[o+7];f()}}}}
const TSH={nom:'tosh',o:null};
// eng yaqin nuqta (yuqoridan qaraganda), uchburchakning y0..y1 orasidagi qismi boʻyicha
let nd=9,nx=0,nz=0,nin=0,nks=null,nko=0,qx=0,qz=0,qa=0,qb=0;const X1=new Float64Array(12),Y1=new Float64Array(12),Z1=new Float64Array(12),X2=new Float64Array(12),Y2=new Float64Array(12),Z2=new Float64Array(12);
function kes(n,Xa,Ya,Za,Xb,Yb,Zb,y,g){let m=0;for(let i=0;i<n;i++){const j=i+1===n?0:i+1,di=(Ya[i]-y)*g,dj=(Ya[j]-y)*g;if(di>=0){Xb[m]=Xa[i];Yb[m]=Ya[i];Zb[m++]=Za[i]}if(di>=0!==dj>=0){const t=di/(di-dj);Xb[m]=Xa[i]+(Xa[j]-Xa[i])*t;Yb[m]=y;Zb[m++]=Za[i]+(Za[j]-Za[i])*t}}return m}
function yqT(){let n=3,X=X1,Y=Y1,Z=Z1;X1[0]=ax;Y1[0]=ay;Z1[0]=az;X1[1]=bx;Y1[1]=by;Z1[1]=bz;X1[2]=cx;Y1[2]=cy;Z1[2]=cz;if(ay<qa||by<qa||cy<qa){n=kes(n,X1,Y1,Z1,X2,Y2,Z2,qa,1);X=X2;Y=Y2;Z=Z2;if(!n)return}if(ay>qb||by>qb||cy>qb){if(X===X1){n=kes(n,X1,Y1,Z1,X2,Y2,Z2,qb,-1);X=X2;Z=Z2}else{n=kes(n,X2,Y2,Z2,X1,Y1,Z1,qb,-1);X=X1;Z=Z1}if(!n)return}
 let ch=0,ong=0;for(let i=0;i<n;i++){const j=i+1===n?0:i+1,ex=X[j]-X[i],ez=Z[j]-Z[i],px=qx-X[i],pz=qz-Z[i],l=ex*ex+ez*ez,k=ex*pz-ez*px;if(k>1e-9)ch=1;else if(k<-1e-9)ong=1;let t=l>1e-12?(px*ex+pz*ez)/l:0;t=t<0?0:t>1?1:t;const x=X[i]+ex*t,z=Z[i]+ez*t,d=Math.hypot(qx-x,qz-z);if(d<nd){nd=d;nx=x;nz=z;nin=0;nks=ks;nko=ko}}
 if(ch!==ong&&n>2){let s=0;for(let i=1;i<n-1;i++)s+=(X[i]-X[0])*(Z[i+1]-Z[0])-(X[i+1]-X[0])*(Z[i]-Z[0]);if(Math.abs(s)>2e-4){nd=0;nin=1;nx=qx;nz=qz;nks=ks;nko=ko}}}
// doiraga eng yaqin qattiq narsagacha masofa (r dan uzoq boʻlsa r)
export function yaqin(x,z,y0,y1,r){nd=r;nin=0;qx=x;qz=z;qa=y0;qb=y1;nks=null;har(x,z,r,y0,y1,yqT);return nd}
export const nima=()=>nks?[nks.nom,nks.o?nks.o[nko]:-1]:null;
// p ni qattiq narsalardan tashqariga suradi. ox,oz: oldingi joy. qolgan botish (m) qaytadi
export function sur(p,y0,y1,r,ox,oz){let qay=0;for(let i=0;i<7;i++){if(yaqin(p.x,p.z,y0,y1,r)>r-.0015)return 0;if(nin||nd<.002){if(qay||ox===undefined)break;qay=1;p.x=ox;p.z=oz;continue}const k=(r-nd+.001)/nd;p.x+=(p.x-nx)*k;p.z+=(p.z-nz)*k}
 const e=r-yaqin(p.x,p.z,y0,y1,r);if(e<.02)return 0;if(ox!==undefined){const q=r-yaqin(ox,oz,y0,y1,r);if(q<e){p.x=ox;p.z=oz;return q}}return e}
// nuqta ostidagi eng baland sirt (ym dan past)
let pb=-99,pm=9,pn=1,pk=null,pko=0;function polT(){const T2=(bz-cz)*(ax-cx)+(cx-bx)*(az-cz);if(T2<1e-7&&T2>-1e-7)return;const p=((bz-cz)*(qx-cx)+(cx-bx)*(qz-cz))/T2;if(p<-1e-4)return;const q=((cz-az)*(qx-cx)+(ax-cx)*(qz-cz))/T2;if(q<-1e-4||p+q>1.0001)return;const y=p*ay+q*by+(1-p-q)*cy;if(y<=pm&&y>pb){pb=y;pk=ks;pko=ko;const ux=bx-ax,uy=by-ay,uz=bz-az,vx=cx-ax,vy=cy-ay,vz=cz-az,a=uy*vz-uz*vy,b=uz*vx-ux*vz,c=ux*vy-uy*vx;pn=Math.abs(b)/(Math.hypot(a,b,c)||1)}}
export function pol(x,z,ym,past=-99){pb=past;pm=ym;pk=null;qx=x;qz=z;har(x,z,.001,past,ym,polT);return pb}
export const polN=()=>pn,polM=()=>pk?pk.nom:null,polO=()=>pk&&pk.o?pk.o[pko]&0x7fff:-1;
// nuqta tepasidagi eng past sirt (y0 dan baland)
let hb=99,hm=0;function shT(){const T2=(bz-cz)*(ax-cx)+(cx-bx)*(az-cz);if(T2<1e-7&&T2>-1e-7)return;const p=((bz-cz)*(qx-cx)+(cx-bx)*(qz-cz))/T2;if(p<-1e-4)return;const q=((cz-az)*(qx-cx)+(ax-cx)*(qz-cz))/T2;if(q<-1e-4||p+q>1.0001)return;const y=p*ay+q*by+(1-p-q)*cy;if(y>=hm&&y<hb){hb=y;pk=ks;pko=ko}}
export function shift(x,z,y0,y1=99){hb=y1;hm=y0;pk=null;qx=x;qz=z;har(x,z,.001,y0,y1,shT);return hb}
export const bormi=()=>!!ST;
