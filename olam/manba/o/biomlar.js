// Biomlar: tozalash, ekish, muhit
import {T,V,TAU,cl,mx,ss,U,scene,cam,mat,YALT} from './core.js';import {H,soya,boshjoy,uyD,fb,vn,riverX} from './yer.js';import {BIOM,wB,wC,yol2D,qaysi,jb,jt,mesa,muzT} from './biom.js';import {TARQ,BUTA,Tarq} from './qishloq.js';import {TOSIQ,QM,ustki} from './bino.js';import * as O from './osim.js';import {Hs} from './arena.js';import {QATTIQ} from './toq.js';
import {qurElat,elatOch} from './elatlar.js';import {SHT} from './elat_changal.js';
const {r,urug,lin}=O;
export function qur(P){qurElat(P)}
export function tozala(){elatOch();const yoq=(x,z,r)=>{if(yol2D(x,z)<r)return 1;if(Math.hypot(x,z)<196)return 0;const w=wB(x,z);if(w[0]+w[1]+w[2]+w[3]>.35)return 1;const y=H(x,z);return y<.6||Math.hypot(H(x+1,z)-y,H(x,z+1)-y)>1.15};
 const S=new Set();for(const t of TARQ){const d=t.rad>1.9?1.0:t.rad<=1?.35:.8;t.it=t.it.filter(q=>{if(!yoq(q.x,q.z,d*q.s))return 1;S.add(q.x+'_'+q.z);return 0})}
 const ket=(L,f)=>{for(let i=L.length;i--;)if(S.has(f(L[i])))L.splice(i,1)};ket(TOSIQ,t=>t[0]+'_'+t[1]);ket(QM,m=>m.x+'_'+m.z);ket(soya,s=>s[0]+'_'+s[1]);ket(BUTA,b=>b[0]+'_'+b[1])}
/* --- ekish --- */
const MOSF=`float mosH(vec3 p){p=fract(p*.3183099+vec3(.11,.17,.13));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float mosN(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(mosH(i),mosH(i+vec3(1.,0.,0.)),f.x),mix(mosH(i+vec3(0.,1.,0.)),mosH(i+vec3(1.,1.,0.)),f.x),f.y),mix(mix(mosH(i+vec3(0.,0.,1.)),mosH(i+vec3(1.,0.,1.)),f.x),mix(mosH(i+vec3(0.,1.,1.)),mosH(i+1.),f.x),f.y),f.z);}`;const wq=`vec3 wn=normalize((vec4(normalize(vNormal),0.)*viewMatrix).xyz);`;
export async function ek(G,tx,kut){urug(90210);
 const P0={map:tx.bargb,vertexColors:true,alphaTest:.42,alphaToCoverage:true,side:T.DoubleSide},brg=mat(P0,{soft:1,wind:'barg',sss:1}),uz=mat({...P0,alphaTest:.3},{soft:1,sss:1}),past=mat(P0,{soft:1,wind:'gul',iR:1.0,eg:.95,sss:1}),qattiq=mat({...P0,side:T.FrontSide},{soft:1,rim:.35}),QOR=`#include <map_fragment>\n{${wq}float q=smoothstep(.20,.62,wn.y*.62+(sampledDiffuseColor.r-.45)*1.05);vec3 vk=max(vColor.rgb,vec3(.004));diffuseColor.rgb=mix(diffuseColor.rgb*vk,vec3(.86,.93,1.04)*(.80+.30*sampledDiffuseColor.r),q)/vk;}`,qbrg=mat(P0,{soft:1,wind:'barg',key:'qor',fd:QOR}),quz=mat({...P0,alphaTest:.3},{soft:1,key:'qor',fd:QOR});
 const bk=(k,c)=>mat({map:tx[k],normalMap:tx[k+'_n']||null,color:c},{soft:1,key:tx[k+'_n']?'n':''}),bN=bk('NormalTree',new T.Color(.98,1.30,1.05)),bO=bk('NormalTree',new T.Color(.86,1.12,.86)),bP=bk('PineTree',new T.Color(1.35,1.25,1.12)),bL=mat({map:tx.Palm,normalMap:tx.Palm_n||null,vertexColors:true},{soft:1,key:tx.Palm_n?'n':''}),tD=mat({map:tx.Rocks_D,color:new T.Color(2.1,1.45,1.12)},{soft:1}),tG=mat({map:tx.Rocks_G,color:new T.Color(3.4,3.5,3.0)},{soft:1,key:'yosin2',fp:MOSF,fd:`#include <map_fragment>\n{vec3 wn=normalize((vec4(normalize(vNormal),0.)*viewMatrix).xyz);float n1=mosN(vWP*.9)*.6+mosN(vWP*3.1)*.4;float ms=smoothstep(.42,.80,wn.y+(n1-.5)*1.1)*.95;float lum=dot(diffuseColor.rgb,vec3(.33));diffuseColor.rgb=mix(diffuseColor.rgb*mix(vec3(.90,.94,1.04),vec3(1.10,1.04,.94),mosN(vWP*.35)),vec3(.16,.42,.10)*(.55+.9*n1)+lum*.10,ms);diffuseColor.rgb+=vec3(.20,.21,.13)*smoothstep(.70,.78,mosN(vWP*2.3+7.))*(1.-ms)*.35;}`}),tQ=mat({map:tx.Rocks,color:new T.Color(1.9,2.15,2.8)},{soft:1,key:'qort',fd:`#include <map_fragment>\n{${wq}float q=smoothstep(.30,.62,wn.y+(sampledDiffuseColor.r-.35)*.5);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.94,1.05),q);}`}),muz=mat({vertexColors:true},{key:'bil',fe:`{vec3 vv=normalize(vViewPosition);float f=1.-max(dot(vv,normal),0.);vec3 b=diffuseColor.rgb;outgoingLight=mix(outgoingLight,b,.45);outgoingLight+=vec3(.55,.85,1.1)*pow(f,2.4)*(.75-.45*uNight);outgoingLight+=b*uNight*vec3(.35,.62,.95)*.55;}`+YALT('normal','.9',60)});
 for(const m of[bN,bO,bP,bL,tD,tG,tQ,muz,qattiq])QATTIQ.add(m);
 const mk=(LL,mm,dist,rad,cast)=>{const t=new Tarq(LL.map((l,i)=>l.map((g,k)=>[g,mm[i][k]])),dist,rad,cast);t.bio=1;return t},D3=(LL,b,ds,rad,l0=brg,l2=uz)=>mk(LL,[[l0,b],[l0,b],[l2]],ds,rad,[1,1,0]),bir=(g,m,d,rad=1,c=0)=>mk([[g]],[[m]],[d],rad,[c]);
 const pts=new Map(),kz=(x,z)=>Math.floor(x/8)*4096+Math.floor(z/8),qoy=(x,z,d)=>{const k=kz(x,z);(pts.get(k)||pts.set(k,[]).get(k)).push([x,z,d])},bosh=(x,z,d)=>{const m=Math.ceil((d+3)/8);for(let i=-m;i<=m;i++)for(let j=-m;j<=m;j++)for(const p of pts.get((Math.floor(x/8)+i)*4096+Math.floor(z/8)+j)||[])if(Math.hypot(p[0]-x,p[1]-z)<d+p[2])return 0;return 1};
 // toʻsiqlar (uylar) yaqiniga ekilmaydi
 const TK=new Map();for(const t of [...TOSIQ,...boshjoy.map(q=>[q[0],q[1],q[2]/2,q[3]/2,q[4]||0]),...QM.map(m=>[m.x,m.z,m.w,m.d,m.a||0])]){if(Math.hypot(t[0],t[1])<230)continue;const R=t[3]?Math.hypot(t[2],t[3]):t[2];for(let i=Math.floor((t[0]-R-3)/8);i<=Math.floor((t[0]+R+3)/8);i++)for(let j=Math.floor((t[1]-R-3)/8);j<=Math.floor((t[1]+R+3)/8);j++){const k=i*4096+j;(TK.get(k)||TK.set(k,[]).get(k)).push(t)}}
 const tos=(x,z,d)=>{for(const t of TK.get(kz(x,z))||[]){const dx=x-t[0],dz=z-t[1];if(!t[3]){if(Math.hypot(dx,dz)<t[2]+d)return 0;continue}const c=Math.cos(t[4]),s=Math.sin(t[4]),u=Math.max(0,Math.abs(dx*c-dz*s)-t[2]),w=Math.max(0,Math.abs(dx*s+dz*c)-t[3]);if(Math.hypot(u,w)<d)return 0}return 1};
 const qiya=(x,z)=>{const y=Hs(x,z);return Math.hypot(Hs(x+1,z)-y,Hs(x,z+1)-y)};
 // i biomga n ta nuqta: d masofa, m yoʻldan, ic markazdan eng yaqin, f(x,z) ehtimol, sl qiyalik
 const sep=(i,n,{d=3,m=1.2,ic=44,R=190,f=null,sl=.85,y0=.5,u=1.2,sy=0},cb)=>{const b=BIOM[i];let k=0;for(let q=0;q<n*9&&k<n;q++){const a=r(TAU),e=Math.sqrt(r())*R,x=b.x+Math.cos(a)*e,z=b.z+Math.sin(a)*e;if(e<ic&&(e<13||!sy))continue;if(wC(i,x,z)<.62||f&&r()>f(x,z,e))continue;if(yol2D(x,z)<m||uyD(x,z)<u||!bosh(x,z,d)||!tos(x,z,u*.6))continue;const y=Hs(x,z);if(y<y0||qiya(x,z)>sl)continue;if(i===3&&Math.hypot(x-b.kol.x,z-b.kol.z)<b.kol.r+(m>1?5:2))continue;qoy(x,z,d);k++;cb(x,z,y,e)}return k};
 const dar=(t,x,z,s,R0,o={})=>{const v=r(.9,1.1);t.add(x,z,s,{a:r(TAU),c:[v*r(.96,1.04),v,v*r(.94,1.04)],...o});if(R0){TOSIQ.push([x,z,R0*s,0,0,H(x,z)+12,-20]);soya.push([x,z,Math.min(7,(o.sh||3.6)*s),.42])}};
 // toshlar
 const tR=(i,m,n,s0,s1,o={})=>{const ts=[1,2,3,4,5].map(k=>bir(G['tosh'+k],m,k>2?260:170,2,1));sep(i,n,{d:.9,m:1.4,ic:16,sy:1,sl:1.3,...o},(x,z,y)=>{const s=mx(s0,s1,Math.pow(r(),2.6)),t=ts[r(5)|0];if(s>1.2&&(yol2D(x,z)<s*.8+.6||uyD(x,z)<s*.7||!tos(x,z,s*.75)))return;t.add(x,z,s,{a:r(TAU),sink:.12*s,tag:.55,tilt:r(-.18,.18)});ust(t,.55*s)});return ts};
 const ust=(t,R)=>{const i=t.it[t.it.length-1],g=t.L[0][0][0];if(!g.boundingBox)g.computeBoundingBox();const bb=g.boundingBox,y=i.m.elements[13]+bb.max.y*i.s*.74;let Q=null;const w=Math.max(bb.max.x,bb.max.z,-bb.min.x,-bb.min.z)*i.s*1.1+.2,m={x:i.x,z:i.z,a:0,w,d:w,tp:1,tosh:1,y:(u,v)=>{Q||=ustki(g,i.m,.12);const a=u+i.x-Q.x,b=v+i.z-Q.z;return Math.abs(a)<Q.w&&Math.abs(b)<Q.d?Q.y(a,b):-99}};QM.push(m);TOSIQ.push([i.x,i.z,R,0,0,y,-9,0,0,m])};
 const yM=[];
 /* ===== 1. CHANGALZOR ===== */
 {const Uk=[O.ulkan(11,23),O.ulkan(23,27)].map(L=>D3(L,bN,[34,95,330],22)),Or=[O.orta(3,11.5),O.orta(8,10,0x2f8a2a,0xd4f05a),O.orta(14,13,0x1c6a3c,0x8ed85a)].map(L=>D3(L,bO,[24,68,300],10)),Pa=[O.palma(5,9.5),O.palma(9,7.2)].map(L=>D3(L,bL,[24,70,300],8)),Bm=[O.bambuk(4,8.5)].map(L=>mk(L,[[brg],[brg],[uz]],[20,60,240],6,[1,1,0])),Bn=[O.banan(2,2.5),O.banan(5,3.1)].map(L=>mk(L,[[past],[past]],[22,95],3,[1,0])),Mo=[1,2].map(k=>bir(O.monstera(k,1.05),past,64,1,1)),Pp=[1,2].map(k=>bir(O.papor(k,.95),past,58,1,1)),Gb=[[0xff3a7a,0xff9ac4],[0xff6a1c,0xffc04a],[0xb04aff,0xe8b4ff]].map((c,k)=>bir(O.gulbuta(k+4,1.1,...c),past,90,1,1)),Oz=[bir(O.ozgul(3,1.15),past,64,1,1),bir(O.ozgul(6,1.0,0xf0287a,0xffa0c8),past,64,1,1)];
 const b=BIOM[0];
 // ona daraxt va kuzatuv daraxti
 for(const [q,L] of[[b.ona,O.ulkan(31,20,{il:[.28,.16],kq:.05})],[b.ona2,O.ulkan(37,16,{il:[.28,.16],kq:.05})]]){if(!q)continue;D3(L,bN,[60,140,420],28).add(q.X,q.Z,q.sc,{a:2.2,y:H(q.X,q.Z),c:[1.04,1.06,.96]});soya.push([q.X,q.Z,11,.42])}
 sep(0,78,{d:6.9,m:4.2,ic:50,sl:.6,u:4},(x,z)=>dar(Uk[r(2)|0],x,z,r(.85,1.12),1.5,{sh:7}));await kut();
 sep(0,680,{d:2.2,m:2.2,ic:40,u:3},(x,z)=>dar(Or[r(3)|0],x,z,r(.78,1.2),.33,{sh:3.4}));
 sep(0,210,{d:1.9,m:1.7,ic:26,sy:1,u:2.4,f:(x,z)=>ss(.35,.6,vn(x*.03+4,z*.03))},(x,z)=>dar(Pa[r(2)|0],x,z,r(.8,1.2),.25,{sh:2.6}));
 sep(0,90,{d:1.6,m:1.8,ic:30,sy:1,u:2.4,f:(x,z)=>ss(.5,.62,vn(x*.022+40,z*.022+9))},(x,z)=>dar(Bm[0],x,z,r(.8,1.15),.62,{sh:2.4}));await kut();
 sep(0,420,{d:1.0,m:1.0,ic:18,sy:1,u:1.2,sl:1},(x,z)=>dar(Bn[r(2)|0],x,z,r(.75,1.2),0));
 sep(0,900,{d:.55,m:.75,ic:14,sy:1,u:.7,sl:1.1,f:(x,z)=>ss(.3,.55,vn(x*.05+8,z*.05+3))},(x,z)=>dar(Mo[r(2)|0],x,z,r(.7,1.35),0));
 sep(0,900,{d:.5,m:.6,ic:14,sy:1,u:.6,sl:1.2},(x,z)=>dar(Pp[r(2)|0],x,z,r(.7,1.35),0));
 sep(0,330,{d:.75,m:.9,ic:14,sy:1,u:.7},(x,z)=>{const s=r(.75,1.25),t=r(3)|0;dar(Gb[(vn(x*.03,z*.03+50)*6|0)%3],x,z,s,0);BUTA.push([x,z,.62*s,0])});
 sep(0,210,{d:.5,m:.7,ic:14,sy:1,u:.6},(x,z)=>dar(Oz[r(2)|0],x,z,r(.8,1.2),0));
 const TG=tR(0,tG,120,.6,3.2);SHT.forEach(([x,z,s,h,q],i)=>{const t=TG[[0,1,2,4][(i*3+1)%4]],g=t.L[0][0][0];if(!g.boundingBox)g.computeBoundingBox();const bb=g.boundingBox,e=.35*s;let y=h-bb.max.y*s,yp=1e9;for(const [a,c] of[[0,0],[e,0],[-e,0],[0,e],[0,-e]])yp=Math.min(yp,H(x+a,z+c));if(y+bb.min.y*s>yp-.05)y=yp-.05-bb.min.y*s;t.add(x,z,s,{a:i*2.4,y,sink:0,tilt:q});t.it.at(-1).sh=1;ust(t,.5*s)});yM.push([0,b])}await kut();
 /* ===== 2. TAYGA ===== */
 {const Ar=[O.archa(3,20),O.archa(7,26,{R:.185}),O.archa(12,16,{R:.235,lo:0x24664a,hi:0x9cc65e})].map((L,k)=>D3(L,bP,[26,80,360],[20,26,16][k])),Yo=[O.archa(21,5,{R:.30,past:.05,lo:0x2a6e44,hi:0xa4cc62})].map(L=>D3(L,bP,[22,60,220],5)),Go=[O.gola(3,6.2,.40),O.gola(8,4.4,.30)].map(l=>mk([l],[[past,bP]],[130],5,[1])),To=bir(O.tonka(4,.46),bP,110,1,1),Qz=[O.qoziqorin(3,6),O.qoziqorin(9,5,0x8a5a2c,0xd8a45a)].map(g=>bir(g,qattiq,42,1,1)),Pp=[bir(O.papor(4,.85,0x23603a,0x86b84e),past,56,1,1),bir(O.papor(7,.95,0x3a6a2c,0xb4c04a),past,56,1,1)],Rz=bir(O.gulbuta(12,.85,0x3a4ad0,0x8a9aff),past,80,1,1);
 sep(1,700,{d:2.75,m:3.0,ic:42,sl:1.0,u:4},(x,z,y,e)=>{const k=vn(x*.02+7,z*.02);dar(Ar[k<.42?2:r()<.55?0:1],x,z,r(.8,1.18),.42,{sh:3.6})});await kut();
 sep(1,170,{d:1.4,m:1.6,ic:22,sy:1,u:2.2},(x,z)=>dar(Yo[0],x,z,r(.55,1.4),.13,{sh:1.6}));
 sep(1,46,{d:3.2,m:3.4,ic:30,sy:1,sl:.45,u:4},(x,z)=>{const k=r(2)|0,a=r(TAU),L=[6.2,4.4][k],t=Go[k];t.add(x,z,1,{a,sink:.08});for(let q=-3;q<=3;q++){const u=q/3*(L/2-.3),X=x+Math.cos(a)*u,Z=z-Math.sin(a)*u;TOSIQ.push([X,Z,.36,0,0,H(X,Z)+.62,-9])}});
 sep(1,44,{d:1,m:1.6,ic:18,sy:1,u:1.4},(x,z)=>{const s=r(.8,1.25);To.add(x,z,s,{a:r(TAU),sink:.05});TOSIQ.push([x,z,.5*s,0,0,H(x,z)+.6*s,-9])});
 sep(1,150,{d:.4,m:.5,ic:14,sy:1,u:.5},(x,z)=>dar(Qz[r()<.65?0:1],x,z,r(.9,1.7),0));
 sep(1,560,{d:.5,m:.6,ic:14,sy:1,u:.6,sl:1.2,f:(x,z)=>ss(.36,.6,vn(x*.045+2,z*.045))},(x,z)=>dar(Pp[r(2)|0],x,z,r(.7,1.3),0));
 sep(1,150,{d:.7,m:.9,ic:16,sy:1,u:.8},(x,z)=>{const s=r(.7,1.1);dar(Rz,x,z,s,0);BUTA.push([x,z,.5*s,0])});
 tR(1,tG,170,.6,4.6)}await kut();
 /* ===== 3. CHOʻL ===== */
 {const b=BIOM[2],k=b.kol,tek=(x,z)=>{const [m1]=mesa(x,z);return m1>.05&&m1<.95?0:1},Ka=[O.kaktus(3,3.9,2),O.kaktus(8,5.0,3),O.kaktus(15,2.7,1)].map(L=>mk(L,[[qattiq],[qattiq]],[34,260],5,[1,1])),Bo=[1,2].map(q=>bir(O.bochka(q,.44),qattiq,110,1,1)),Op=[3,7].map(q=>bir(O.opunsiya(q,1.05),qattiq,120,2,1)),Ag=[bir(O.agava(3,1),qattiq,100,1,1),bir(O.agava(6,.8,0x5a7a3a,0xd8d88a),qattiq,100,1,1)],Qb=bir(O.kesishma('quruq',1.5,1.15,0x7a5a38,0xc8a470,3,4),past,120,1,1),Qo=bir(O.kesishma('somon',.95,.72,0xa88a48,0xe8cc84,3,9),past,80,1,1),Xu=[O.palma(31,7.6,{n:22,L:3.1,hosil:'xurmo',lo:0x3a7a3c,hi:0xa8cc62}),O.palma(37,5.6,{n:20,L:2.8,hosil:'xurmo',lo:0x3a7a3c,hi:0xb4d468})].map(L=>D3(L,bL,[24,70,300],8)),Qm=bir(O.qamish(4),past,95,2,1),Pp=bir(O.papor(5,.75,0x3a7a34,0xb4d862),past,60,1,1);
 // voha
 for(let i=0,n=0;i<400&&n<26;i++){const a=r(TAU),R=k.r+r(1.2,9.5),x=k.x+Math.cos(a)*R,z=k.z+Math.sin(a)*R;if(H(x,z)<.35||yol2D(x,z)<1.6||uyD(x,z)<2.6||!bosh(x,z,1.7)||!tos(x,z,1.6))continue;qoy(x,z,1.7);n++;dar(Xu[r(2)|0],x,z,r(.8,1.2),.25,{sh:2.8})}
 for(let i=0,n=0;i<500&&n<70;i++){const a=r(TAU),R=k.r+r(-2.2,2.5),x=k.x+Math.cos(a)*R,z=k.z+Math.sin(a)*R,y=H(x,z);if(y<-.55||y>.75||yol2D(x,z)<1||!bosh(x,z,.4))continue;qoy(x,z,.4);n++;dar(Qm,x,z,r(.75,1.2),0,{y:y})}
 sep(2,60,{d:.5,m:.7,ic:0,sy:1,u:.6,f:(x,z)=>ss(k.r+11,k.r+2,Math.hypot(x-k.x,z-k.z))},(x,z)=>dar(Pp,x,z,r(.7,1.2),0));
 sep(2,175,{d:2.2,m:2.2,ic:24,sy:1,u:2.4,sl:.6,f:tek},(x,z)=>{const q=r(3)|0;dar(Ka[q],x,z,r(.75,1.25),.36,{sh:1.3})});
 sep(2,95,{d:.8,m:1,ic:16,sy:1,u:1,sl:.7,f:tek},(x,z)=>{const s=r(.7,1.3);dar(Bo[r(2)|0],x,z,s,0);TOSIQ.push([x,z,.42*s,0,0,H(x,z)+.7*s,-9])});
 sep(2,105,{d:1.1,m:1.2,ic:16,sy:1,u:1.2,sl:.7,f:tek},(x,z)=>dar(Op[r(2)|0],x,z,r(.8,1.3),.5,{sh:1.2}));
 sep(2,110,{d:.8,m:.9,ic:14,sy:1,u:.8,sl:.8,f:tek},(x,z)=>dar(Ag[r(2)|0],x,z,r(.8,1.3),0));
 sep(2,170,{d:.8,m:.8,ic:14,sy:1,u:.8,sl:.8,f:tek},(x,z)=>dar(Qb,x,z,r(.6,1.25),0));
 sep(2,340,{d:.5,m:.4,ic:12,sy:1,u:.5,sl:.8,f:tek},(x,z)=>dar(Qo,x,z,r(.7,1.4),0));
 tR(2,tD,190,.5,4.4)}await kut();
 /* ===== 4. MUZLIK ===== */
 {const Ar=[O.archa(4,13,{R:.24,lo:0x1f5a5a,hi:0x7ab88a}),O.archa(9,18,{R:.21,lo:0x1f5a5a,hi:0x7ab88a})].map((L,k)=>D3(L,bP,[26,80,330],[13,18][k],qbrg,quz)),Bi=[O.billur(3,1.3,7),O.billur(8,2.8,8),O.billur(12,6.5,7,.8),O.billur(17,11,8,.75)].map((g,k)=>bir(g,muz,[90,180,300,340][k],[2,3,7,12][k],1)),Qb=bir(O.kesishma('quruq',1.3,1.0,0x7a8294,0xd8e4f4,3,4),past,100,1,1),tek=(x,z)=>{const [m1]=muzT(x,z);return m1>.05&&m1<.95?0:1},bt=(k,x,z,s)=>{Bi[k].add(x,z,s,{a:r(TAU),sink:.1*s});const h=[1.3,2.8,6.5,11][k];TOSIQ.push([x,z,h*(k>1?.21:.26)*s,0,0,H(x,z)+h*.8*s,-9])};
 sep(3,210,{d:2.6,m:2.6,ic:40,u:3.5,sl:.9,f:(x,z)=>tek(x,z)*ss(.40,.58,vn(x*.02+70,z*.02+3))},(x,z)=>dar(Ar[r(2)|0],x,z,r(.72,1.2),.32,{sh:2.4}));
 sep(3,11,{d:9,m:9,ic:62,u:9,sl:.6,f:tek},(x,z)=>bt(3,x,z,r(.8,1.25)));sep(3,26,{d:4.5,m:5,ic:46,u:6,sl:.7,f:tek},(x,z)=>bt(2,x,z,r(.7,1.2)));sep(3,60,{d:1.8,m:2.4,ic:30,sy:1,u:3,sl:.9,f:tek},(x,z)=>bt(1,x,z,r(.7,1.25)));sep(3,95,{d:.9,m:1.2,ic:16,sy:1,u:1.6,sl:1,f:tek},(x,z)=>bt(0,x,z,r(.6,1.3)));
 sep(3,90,{d:.8,m:.8,ic:14,sy:1,u:.8,sl:.8,f:tek},(x,z)=>dar(Qb,x,z,r(.6,1.2),0));tR(3,tQ,170,.5,4.2)}
 for(const t of TARQ)if(t.bio)t.build()}
export {uzoqSoni,SHOV,muhit,upd20,upd,shov,qadam,havo,holat} from './muhit.js';
