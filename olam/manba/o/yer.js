// Yer: balandlik, ranglar, oʻt, suv, osmon
import {YALT,T,V,TAU,cl,mx,ss,R,seed,scene,cam,U,SH,mat,sun,hemi,POST} from './core.js';import {HY,wB,rang,yol2D,BIOM,YOL2,yol2} from './biom.js';
/* shovqin */
const P=new Uint8Array(512);{let s=77;const p=[...Array(256).keys()];for(let i=255;i>0;i--){s=(s*16807)%2147483647;const j=s%(i+1);[p[i],p[j]]=[p[j],p[i]]}for(let i=0;i<512;i++)P[i]=p[i&255]}
export const vn=(x,z)=>{const X=Math.floor(x),Z=Math.floor(z);let f=x-X,g=z-Z;f=f*f*f*(f*(f*6-15)+10);g=g*g*g*(g*(g*6-15)+10);const h=(a,b)=>P[P[(X+a)&255]+((Z+b)&255)]/255;return mx(mx(h(0,0),h(1,0),f),mx(h(0,1),h(1,1),f),g)};
export const fb=(x,z,o=4)=>{let a=0,s=.5,n=0;for(let i=0;i<o;i++){a+=vn(x,z)*s;n+=s;s*=.5;const t=x*1.62-z*1.18+19.1;z=x*1.18+z*1.62+7.7;x=t}return a/n};
/* --- xarita rejasi (x sharq, z janub) --- */
export const riverX=z=>58+13*Math.sin(z*.021+.7)+6*Math.sin(z*.047+2)+Math.max(0,-z-120)*.25;
export const YOL=[ // [nuqtalar, yarim eni, tosh?]
 [[[0,118],[2,96],[0,74],[0,20]],2.5,1],[[[0,-14],[0,-56]],2.4,1],[[[0,-94],[0,-110.5]],2.1,1],[[[14,3],[30,5],[58,4.6]],2.0,1],[[[86,4.6],[98,2],[114,-14],[140,-20],[176,-6]],1.7,0],[[[-14,2],[-34,3],[-52,8],[-70,14]],1.9,0],[[[-20,2.6],[-28,-14],[-38,-28]],1.5,0],[[[12,-6],[26,-16],[36,-26],[45,-30]],1.5,0],[[[0,118],[-16,140],[-20,172],[-4,206]],1.8,0],[[[-52,8],[-60,36],[-54,62],[-30,82],[1,92]],1.4,0],[[[0,40],[18,42],[33,50],[42,64]],1.4,0]];
const segD=(x,z,L)=>{let b=1e9;for(let i=0;i+1<L.length;i++){const [ax,az]=L[i],[bx,bz]=L[i+1],dx=bx-ax,dz=bz-az,t=cl(((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz)),d=Math.hypot(x-ax-dx*t,z-az-dz*t);if(d<b)b=d}return b};
export const yolD=(x,z)=>{let b=1e9;for(const [L,w] of YOL)b=Math.min(b,segD(x,z,L)-w);return Math.min(b,Math.hypot(x,z-3)-13.6)};
export const SHOLI=[];for(let r=0;r<3;r++)for(let c=0;c<3;c++)SHOLI.push({x0:-76-(c+1)*17+1,x1:-76-c*17-1,z0:-20+r*21+1,z1:-20+(r+1)*21-1,y:1.75+c*.85});
export const TEPA={x:0,z:-116,y:15,r:21}; // ibodatxona tepaligi
export const HOVLI=14.86; // ibodatxona hovlisi balandligi
export const ZINA={z0:-56,z1:-95,w:2.6};
export const TEG={z:-30,x:0};TEG.x=riverX(TEG.z)-6; // tegirmon gʻildiragi
export function H0(x,z){const r=Math.hypot(x,z),fl=ss(84,150,r);
 let h=1.9+(fb(x*.03+5,z*.03)-.5)*.5;const hill=fb(x*.0125+40,z*.0125+9,5);h+=fl*(hill-.36)*34;
 const mr=ss(205,400,r);if(mr>0){const q=1-Math.abs(fb(x*.0062+3,z*.0062+70,5)*2-1);h+=mr*(18+q*q*122)*(.75+.5*vn(x*.004+9,z*.004))}
 const td=Math.hypot(x-TEPA.x,(z-TEPA.z)*1.05);const tb=ss(60,TEPA.r,td);h=mx(h,TEPA.y+(fb(x*.05,z*.05)-.5)*(1-ss(15,8,td))*1.5,tb);
 for(const s of SHOLI){const dx=Math.max(s.x0-x,0,x-s.x1),dz=Math.max(s.z0-z,0,z-s.z1),d=Math.hypot(dx,dz);if(d<7){const e=d===0?Math.min(x-s.x0,s.x1-x,z-s.z0,s.z1-z):0;h=mx(h,d===0?s.y-.32*ss(0,.5,e)+.12:s.y+.12,d===0?1:ss(7,1.2,d))}}
 const lk=Math.hypot((x-44)*.8,z-196);h=mx(h,-3.4,ss(56,38,lk));h=mx(h,1.0,ss(78,58,lk)*(1-ss(56,38,lk)));
 const rx=riverX(z),dv=Math.abs(x-rx)/Math.sqrt(1+(.27*Math.cos(z*.021+.7)+.28*Math.cos(z*.047+2))**2);const w=7+1.4*Math.sin(z*.05);h=mx(-2.1-.5*fb(x*.1,z*.1),h,ss(w-2.6,w+4.2,dv));if(dv<46&&h>3)h=mx(3+(h-3)*.12,h,ss(14,46,dv));
 // ibodatxona hovlisi: tep-tekis, chetlari yumshoq qiyalik
 {const dx=Math.max(Math.abs(x)-13,0),dz=z>-96?(z+96)*2.6:Math.max(-134-z,0),d=Math.hypot(dx,dz);if(d<18)h=mx(h,HOVLI,ss(18,0,d))}
 // zina ostidagi yer: zina bilan bir tekis, yonlari tabiiy qiyalik
 if(Math.abs(x)<12&&z<ZINA.z0+5&&z>ZINA.z1-4){const t=cl((ZINA.z0-z)/(ZINA.z0-ZINA.z1)),y=mx(1.9,TEPA.y,t),k=ss(10,3.9,Math.abs(x))*ss(ZINA.z1-4,ZINA.z1-1,z)*ss(ZINA.z0+5,ZINA.z0+1,z);h=mx(h,y-.14,k)}
 // tegirmon arigʻi: gʻildirak daryo suvida aylanadi
 {const kz=ss(8.6,6.4,Math.abs(z-TEG.z));if(kz>0&&x>TEG.x-3&&x<rx+1)h=mx(h,Math.min(h,-1.55),kz*ss(TEG.x-1.35,TEG.x-.85,x))}
 return h}
/* --- aniq yer toʻri: chizilgan yer bilan oyoq tagidagi yer bir xil --- */
const QB=-8,QK=256/65535,N1=512,N2=1536;let F1=null,F2=null;
export function tor(buf){if(buf){const u=new Uint16Array(buf),a=(N1+1)**2,b=(N2+1)**2;F1=new Float32Array(a);F2=new Float32Array(b);for(let i=0;i<a;i++)F1[i]=QB+u[i]*QK;for(let i=0;i<b;i++)F2[i]=QB+u[a+i]*QK;return}
 const u=new Uint16Array((N1+1)**2+(N2+1)**2);let o=0;for(const [n,s,q] of[[N1,.5,-128],[N2,1,-768]])for(let j=0;j<=n;j++)for(let i=0;i<=n;i++)u[o++]=Math.round((cl(HY(q+i*s,q+j*s),-7.9,247)-QB)/QK);tor(u.buffer);return u}
const ip=(F,n,X,Z)=>{let i=Math.floor(X),j=Math.floor(Z);i=i<0?0:i>n-1?n-1:i;j=j<0?0:j>n-1?n-1:j;const u=X-i,v=Z-j,a=j*(n+1)+i,h0=F[a],h1=F[a+1],h2=F[a+n+1],h3=F[a+n+2];if((i+j)&1)return u+v<1?h0+(h1-h0)*u+(h2-h0)*v:h3+(h2-h3)*(1-u)+(h1-h3)*(1-v);return v>u?h0+(h2-h0)*v+(h3-h2)*u:h0+(h1-h0)*u+(h3-h1)*v};
export function H(x,z){if(!F1)return H0(x,z);return x>-128&&x<128&&z>-128&&z<128?ip(F1,N1,(x+128)*2,(z+128)*2):ip(F2,N2,x+768,z+768)}
// eski yer (biomlardan oldingi): daraxtlar joyi siljib ketmasligi uchun
const HK=new Map(),hq=(i,j)=>{const k=(i+2048)*4096+j+2048;let v=HK.get(k);if(v===undefined){v=Math.fround(QB+Math.round((cl(H0(i,j),-7.9,247)-QB)/QK)*QK);HK.set(k,v)}return v};export const heToza=()=>HK.clear();
export function He(x,z){if(Math.hypot(x,z)<183)return H(x,z);const i=Math.floor(x),j=Math.floor(z),u=x-i,v=z-j,h0=hq(i,j),h1=hq(i+1,j),h2=hq(i,j+1),h3=hq(i+1,j+1);if((i+j)&1)return u+v<1?h0+(h1-h0)*u+(h2-h0)*v:h3+(h2-h3)*(1-u)+(h1-h3)*(1-v);return v>u?h0+(h2-h0)*v+(h3-h2)*u:h0+(h1-h0)*u+(h3-h1)*v}
export const nrm=(x,z,e=.5)=>V(H(x-e,z)-H(x+e,z),2*e,H(x,z-e)-H(x,z+e)).normalize();
/* --- xaritani teksturaga chizish --- */
const N=1024,SZ=512;export let HT,CT,HF,CF,MF,WT,LF;const lin=h=>[(h>>16)/255,(h>>8&255)/255,(h&255)/255];
const G=[0x4f9a3c,0x86c24a,0xb7d957,0x3f8a4a,0x9aa84a].map(lin),mix3=(a,b,t)=>[mx(a[0],b[0],t),mx(a[1],b[1],t),mx(a[2],b[2],t)];
export const soya=[]; // daraxt tagidagi soya: [x,z,r]
export const boshjoy=[]; // oʻt oʻsmaydigan joylar (uylar): [x,z,w,d,ang]
const inBox=(x,z,b,m=0)=>{const c=Math.cos(b[4]),s=Math.sin(b[4]),dx=x-b[0],dz=z-b[1],u=dx*c-dz*s,v=dx*s+dz*c;return Math.max(Math.abs(u)-b[2]/2-m,Math.abs(v)-b[3]/2-m)};
export const uyD=(x,z)=>{let d=1e9;for(const b of boshjoy)d=Math.min(d,inBox(x,z,b));return d};
export const RAW={};export function xarita(buf){const n=N*N,h=new Uint16Array(buf,0,n*2),c=new Uint8Array(buf,n*4,n*4),m=new Uint8Array(buf,n*8,n*4);const q=1536*1536;return tekstura(h,c,m,new Uint16Array(buf,n*12,q*2),new Uint8Array(buf,n*12+q*4,q*4))}
const nurT=(L,n,S)=>{const a=new Uint8Array(n*n);for(const [x,y,z,s] of L){const gy=H(x,z),r=3.6+s*1.6,k=ss(6.5,1.5,y-gy)*s;const X=(x/S+.5)*n,Z=(z/S+.5)*n,q=r/S*n;for(let j=Math.max(0,Z-q|0);j<Math.min(n,Z+q+1);j++)for(let i=Math.max(0,X-q|0);i<Math.min(n,X+q+1);i++){const d=Math.hypot(i-X,j-Z)/q;if(d<1){const o=j*n+i;a[o]=Math.min(255,a[o]+150*k*(1-d*d)**2)}}}const t=new T.DataTexture(a,n,n,T.RedFormat);t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;return t};
export let LT;export function nurlar(L){LT=nurT(L,512,256);LF=nurT(L.filter(c=>Math.hypot(c[0],c[2])>190),1536,1536);return LT}
/* biomlar niqobi: yoʻl, tosh, uy osti tuproq (1 metr) va biom ogʻirligi */
export function niqob2(){const n=1536,m=new Uint8Array(n*n*4),put=(x,z,r,f)=>{const X=x+768,Z=z+768;for(let j=Math.max(0,Z-r|0);j<=Math.min(n-1,Z+r+1);j++)for(let i=Math.max(0,X-r|0);i<=Math.min(n-1,X+r+1);i++)f(i+.5-768,j+.5-768,(j*n+i)*4)},yoz=(x,z,o)=>{const d=yol2D(x,z)+(fb(x*.7,z*.7,2)-.5)*.9;m[o]=255*ss(1.1,-1.,d);m[o+3]=255*ss(1.9,.2,d)};
 for(const y of YOL2)for(const [x,z] of y.L)put(x,z,5,yoz);for(const b of BIOM)put(b.x,b.z,12,yoz);for(const b of boshjoy){if(Math.hypot(b[0],b[1])<190)continue;put(b[0],b[1],Math.hypot(b[2],b[3])/2+3,(x,z,o)=>{m[o+2]=Math.max(m[o+2],255*ss(1.4,-.4,inBox(x,z,b)))})}
 MF=new T.DataTexture(m,n,n,T.RGBAFormat);MF.minFilter=T.LinearMipmapLinearFilter;MF.magFilter=T.LinearFilter;MF.generateMipmaps=true;MF.anisotropy=4;MF.needsUpdate=true;
 const k=256,w=new Uint8Array(k*k*4);for(let j=0;j<k;j++)for(let i=0;i<k;i++)w.set(wB((i+.5)*6-768,(j+.5)*6-768).map(v=>v*255),(j*k+i)*4);WT=new T.DataTexture(w,k,k,T.RGBAFormat);WT.minFilter=WT.magFilter=T.LinearFilter;WT.needsUpdate=true}
const hT=h=>{const N=Math.sqrt(h.length/2),t=new T.DataTexture(h,N,N,T.RGFormat,T.HalfFloatType);t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;return t},cT=c=>{const N=Math.sqrt(c.length/4),t=new T.DataTexture(c,N,N,T.RGBAFormat);t.colorSpace=T.SRGBColorSpace;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t};
function tekstura(h,c,m,hf,cf){HF=hT(hf);CF=cT(cf);HT=hT(h);CT=cT(c);const MT=new T.DataTexture(m,N,N,T.RGBAFormat);MT.minFilter=T.LinearMipmapLinearFilter;MT.magFilter=T.LinearFilter;MT.generateMipmaps=true;MT.needsUpdate=true;Object.assign(RAW,{h,c,m,hf,cf});return MT}
function chiz1(SZ,N=1024){const h=new Uint16Array(N*N*2),c=new Uint8Array(N*N*4),hf=T.DataUtils.toHalfFloat;const sh=new Float32Array(N*N);for(const [x,z,r,k=.42] of soya){const X=(x/SZ+.5)*N,Z=(z/SZ+.5)*N,q=r/SZ*N;for(let j=Math.max(0,Z-q|0);j<Math.min(N,Z+q+1);j++)for(let i=Math.max(0,X-q|0);i<Math.min(N,X+q+1);i++){const d=Math.hypot(i-X,j-Z)/q;if(d<1){const v=k*(1-d*d);const o=j*N+i;sh[o]=1-(1-sh[o])*(1-v)}}}
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=((i+.5)/N-.5)*SZ,z=((j+.5)/N-.5)*SZ,o=j*N+i,y=H(x,z);const r=Math.hypot(x,z);
  let gr=1;const near=r<170;let pd=99;if(near||z>0&&r<215){pd=yolD(x,z)+(fb(x*.7,z*.7,2)-.5)*1.1;gr*=ss(-.1,.9,pd)}if(r<150||BIOM.some(b=>Math.abs(x-b.x)<62&&Math.abs(z-b.z)<62)){const u=uyD(x,z);gr*=ss(-.2,.7,u)}gr*=ss(-.1,.9,yol2D(x,z)+(fb(x*.7,z*.7,2)-.5)*1.1);
  const e=1,sl=Math.hypot(H(x+e,z)-y,H(x,z+e)-y);gr*=1-ss(.75,1.15,sl);gr*=ss(.12,.55,y);for(const s of SHOLI)if(x>s.x0-.4&&x<s.x1+.4&&z>s.z0-.4&&z<s.z1+.4)gr*=(x<s.x0+.45||x>s.x1-.45||z<s.z0+.45||z>s.z1-.45)?.7:0;gr*=1-ss(70,105,y);if(z<ZINA.z0+.6&&z>ZINA.z1-1)gr*=ss(3.15,3.6,Math.abs(x));
  const a=fb(x*.018+3,z*.018+8,4),b=fb(x*.07+30,z*.07,3);let q=mix3(G[0],G[1],ss(.3,.62,a));q=mix3(q,G[2],ss(.5,.78,a*.55+b*.45)*.8);q=mix3(q,G[3],ss(.58,.75,b)*.45);if(r>150)q=mix3(q,G[3],ss(150,240,r)*.5);[q,gr]=rang(x,z,q,gr);const k=1-sh[o];q=[q[0]*mx(.45,1,k),q[1]*mx(.55,1,k),q[2]*mx(.72,1,k)];
  if(SZ>600){const d=ss(5,17,Math.abs(x-riverX(z)));gr*=mx(.55,1,d)}h[o*2]=hf(y);h[o*2+1]=hf(cl(gr,0,1.6)*(1-sh[o]*.55));c[o*4]=q[0]*255;c[o*4+1]=q[1]*255;c[o*4+2]=q[2]*255;c[o*4+3]=k*255}
 return[h,c]}
export function chiz(){const [h,c]=chiz1(512),[hf,cf]=chiz1(1536,1536);
 // yoʻl/tosh niqobi (aniqroq, faqat qishloq)
 const M=1024,S2=256,m=new Uint8Array(M*M*4);for(let j=0;j<M;j++)for(let i=0;i<M;i++){const x=((i+.5)/M-.5)*S2,z=((j+.5)/M-.5)*S2,o=(j*M+i)*4;let d1=1e9,d2=Math.hypot(x,z-3)-13.6;for(const [L,w,t] of YOL){const d=segD(x,z,L)-w;if(t)d2=Math.min(d2,d);else d1=Math.min(d1,d)}d1=Math.min(d1,yol2D(x,z));m[o]=255*ss(.9,-.9,d1);m[o+1]=255*ss(.45,-.25,d2);const u=uyD(x,z);m[o+2]=255*ss(1.2,-.3,u);m[o+3]=255*ss(1.6,.0,Math.min(d1,d2))}
 return tekstura(h,c,m,hf,cf)}
/* --- yer toʻri: 64 metrlik plitkalar, uzoqligiga qarab zichligi oʻzgaradi --- */
const IX={},indeks=(n,st)=>IX[n+'_'+st]??=(()=>{const q=[],w=n+1,B=w*w;for(let j=0;j<n;j+=st)for(let i=0;i<n;i+=st){const a=j*w+i,b=a+st,c=a+st*w,d=c+st;if((i+j)/st&1)q.push(a,c,b,b,c,d);else q.push(a,c,d,a,d,b)}
 const et=(f,g,t)=>{for(let k=0;k<n;k+=st){const a=f(k),b=f(k+st),c=B+g*w+k,d=c+st;t?q.push(a,b,c,b,d,c):q.push(a,c,b,b,c,d)}};et(k=>k,0,1);et(k=>n*w+k,1,0);et(k=>k*w,2,0);et(k=>k*w+n,3,1);return new T.BufferAttribute(new Uint16Array(q),1)})();
export const PLIT=[];
export function yer(tx,MT){
 const m=mat({color:0xffffff},{soft:1,key:'yer2',u:{lT:{value:LT},cT:{value:CT},cF:{value:CF},mT:{value:MT},mF:{value:MF},wT:{value:WT},lF:{value:LF},kM:{value:new T.Vector3(BIOM[3].kol.x,BIOM[3].kol.z,BIOM[3].kol.r)},dT:{value:tx.tuproq},yT:{value:tx.yolak},qT:{value:tx.qoya},yN:{value:tx.r_yolak||null},dN:{value:tx.r_tuproq||null}},fp:`uniform sampler2D lT,cT,cF,mT,dT,yT,qT,yN,dN,mF,wT,lF;uniform vec3 kM;varying vec3 vN2;float gLav,gK=0.,gIz=0.;vec3 gB;vec2 hv2(vec2 p){p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)));return fract(sin(p)*43758.5453);}float yoriq(vec2 p){vec2 i=floor(p),f=fract(p);float d=8.,e=8.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y),o=hv2(i+g);float q=length(g+o-f);if(q<d){e=d;d=q;}else if(q<e)e=q;}return e-d;}`,vp:'varying vec3 vN2;',vb:'vN2=normal;',
 fd:`{vec2 p=vWP.xz;float ch=smoothstep(228.,250.,max(abs(p.x),abs(p.y)));vec4 g=mix(texture2D(cT,p/512.+.5),texture2D(cF,p/1536.+.5),ch);vec2 mu=p/256.+.5;vec4 m=(mu.x>0.&&mu.x<1.&&mu.y>0.&&mu.y<1.)?texture2D(mT,mu):texture2D(mF,p/1536.+.5);vec4 bw=texture2D(wT,p/1536.+.5);vec3 n=normalize(vN2);float sl=1.-n.y;gB=vec3(0.);
 vec3 P=vWP,dX=dFdx(P),dY=dFdy(P);float uz=length(P-cameraPosition),far=smoothstep(40.,170.,uz);
 vec3 det=texture2D(dT,p*.21).rgb,yo=texture2D(yT,p*.27).rgb;float dl=dot(det,vec3(.33));dl=mix(dl,.42,far);vec3 c=g.rgb*(.80+.5*dl);
 vec3 tup=det*vec3(1.12,.98,.80)*g.a;tup=mix(tup,tup*.8+g.rgb*.18,.4);float a=smoothstep(.25,.75,m.r+(dl-.42)*.7);c=mix(c,tup,max(a,m.b*.85));c=mix(c,tup*vec3(.92,1.02,.8),m.a*.5*(1.-m.g));
 float hy=dot(yo,vec3(.33));c=mix(c,yo*vec3(1.08,1.02,.98)*mix(.6,1.,g.a),smoothstep(.3,.62,m.g+(hy-.4)*.55));
 float ql=.5,qs=smoothstep(.19,.36,sl+(dl-.42)*.25)*(1.-m.g);
 if(qs>.002){vec3 w=pow(abs(n),vec3(5.));w/=w.x+w.y+w.z;float r1=0.,r2=0.;const float A=.21,B=.031;vec3 b1=vec3(0.),b2=vec3(0.);
  if(w.x>.015){vec3 t=textureGrad(qT,P.zy*A,dX.zy*A,dY.zy*A).rgb,u=textureGrad(qT,P.zy*B,dX.zy*B,dY.zy*B).rgb;r1+=w.x*pow(t.r,2.2);r2+=w.x*pow(u.r,2.2);b1+=w.x*vec3(0.,t.b-.5,t.g-.5);b2+=w.x*vec3(0.,u.b-.5,u.g-.5);}
  if(w.z>.015){vec3 t=textureGrad(qT,P.xy*A+.37,dX.xy*A,dY.xy*A).rgb,u=textureGrad(qT,P.xy*B+.37,dX.xy*B,dY.xy*B).rgb;r1+=w.z*pow(t.r,2.2);r2+=w.z*pow(u.r,2.2);b1+=w.z*vec3(t.g-.5,t.b-.5,0.);b2+=w.z*vec3(u.g-.5,u.b-.5,0.);}
  if(w.y>.015){vec3 t=textureGrad(qT,P.xz*A+.71,dX.xz*A,dY.xz*A).rgb,u=textureGrad(qT,P.xz*B+.71,dX.xz*B,dY.xz*B).rgb;r1+=w.y*pow(t.r,2.2);r2+=w.y*pow(u.r,2.2);b1+=w.y*vec3(t.g-.5,0.,t.b-.5);b2+=w.y*vec3(u.g-.5,0.,u.b-.5);}
  ql=mix(r1*.55+r2*.45,r2,far*.8);gB=(b1*(1.-far*.85)*1.7+b2*1.9)*qs;
  vec3 q=mix(vec3(.205,.195,.205),vec3(.56,.54,.52),smoothstep(.08,.80,ql));q=mix(q,vec3(.66,.63,.60),smoothstep(.55,.95,ql)*.6);q*=mix(vec3(.95,.97,1.02),vec3(1.10,1.02,.90),smoothstep(.35,.65,r2+.12*sin(P.y*.55+r2*5.)));
  q=mix(q,g.rgb*(.55+.75*ql),smoothstep(.60,.80,n.y+(r1-.5)*.25)*.55);c=mix(c,q,qs);}
 float kt=.5;if(uz>60.){const float K=.0072;vec3 w=pow(abs(n),vec3(4.));w/=w.x+w.y+w.z;vec3 a1=textureGrad(qT,P.zy*K+.13,dX.zy*K,dY.zy*K).rgb,a2=textureGrad(qT,P.xy*K+.41,dX.xy*K,dY.xy*K).rgb,a3=textureGrad(qT,P.xz*K+.77,dX.xz*K,dY.xz*K).rgb;kt=w.x*a1.r+w.z*a2.r+w.y*a3.r;float k=smoothstep(60.,150.,uz);
  gB+=(w.x*vec3(0.,a1.b-.5,a1.g-.5)+w.z*vec3(a2.g-.5,a2.b-.5,0.)+w.y*vec3(a3.g-.5,0.,a3.b-.5))*1.9*k*qs;c*=mix(vec3(1.),mix(vec3(.50,.54,.74),vec3(1.22,1.16,1.06),smoothstep(.30,.72,kt)),k*qs);
  float or=smoothstep(.80,.45,sl+(kt-.5)*.9)*smoothstep(104.,62.,vWP.y+(kt-.5)*60.)*k*step(4.,vWP.y);float dn=texture2D(qT,p*.034).r;c=mix(c,mix(vec3(.055,.135,.085),vec3(.20,.36,.13),smoothstep(.35,.75,dn))*mix(.75,1.15,kt),or*.80);}
 float pm=max(max(a,m.b*.85),smoothstep(.3,.62,m.g));
 if(bw.r>.004&&uz>50.)c=mix(c,g.rgb*(.66+.62*kt),bw.r*smoothstep(50.,140.,uz)*.62*(1.-qs*.35));
 if(bw.b>.004){float u1=p.x*.86+p.y*.51,fz=u1*5.6+sin(p.y*.85+p.x*.31)*1.6+sin(p.x*.21-p.y*.13)*3.,rw=sin(fz)*.5+.5,rf=(1.-smoothstep(12.,55.,uz))*(1.-smoothstep(.10,.28,sl));vec3 sd=g.rgb*(.86+.30*dl)*mix(1.,.86+.22*rw,rf);gB*=mix(1.,.55,bw.b);gB+=vec3(.86,0.,.51)*cos(fz)*.17*rf*bw.b*(1.-pm);
  float by=P.y*.60+kt*1.5+sin(p.x*.05+p.y*.07)*1.2,st=.5+.32*sin(by*2.4)+.18*sin(by*5.7+1.3),qz=smoothstep(.17,.33,sl+(dl-.42)*.2);vec3 rk=mix(vec3(.46,.17,.10),vec3(.90,.50,.26),smoothstep(.08,.85,ql))*mix(.78,1.16,st);c=mix(c,mix(sd,rk,qz),bw.b*(1.-pm*.72));c*=mix(vec3(1.),vec3(1.12,1.0,.86),bw.b*pm);}
 float sn=smoothstep(80.,92.,vWP.y+ql*26.+(kt-.5)*54.-sl*44.+sin(vWP.x*.11)*3.+sin(vWP.z*.13+vWP.x*.05)*4.);c=mix(c,mix(vec3(.72,.82,1.05),vec3(.94,.97,1.06),smoothstep(.3,.6,kt)),sn);{sn*=1.-bw.b;}
 if(bw.a>.004){float tk=smoothstep(.20,.40,sl+(ql-.5)*.16),yq=1.-smoothstep(20.,80.,uz);vec3 ic=mix(vec3(.24,.50,.82),vec3(.78,.93,1.06),smoothstep(.10,.85,ql));ic*=.9+.16*sin(P.y*1.7+ql*3.);float dr=texture2D(qT,p*.045).r;vec3 qr=mix(vec3(.70,.80,1.02),vec3(.95,.975,1.05),smoothstep(.25,.62,mix(kt,dr,yq)));qr*=.96+.10*dl;
  float ch=step(.9975,hv2(floor(p*22.)).x)*yq*smoothstep(.3,.9,fract(hv2(floor(p*22.)).y*7.+uT*.4));qr+=ch*.9;vec3 zc=mix(qr,ic,tk);zc=mix(zc,mix(zc*vec3(.60,.70,.86),c*vec3(.95,1.05,1.30),.35),pm*.85);c=mix(c,zc,bw.a);gB*=1.-.55*bw.a*(1.-tk);
  float il=smoothstep(kM.z+1.2,kM.z-1.,length(p-kM.xy)+(dr-.5)*5.)*bw.a*(1.-smoothstep(.02,.09,sl));if(il>.01){float y1=yoriq(p*.17+dr*.35),y2=yoriq(p*.62+7.);vec3 mz=mix(vec3(.16,.44,.66),vec3(.42,.74,.88),smoothstep(.2,.8,dr));mz=mix(mz,vec3(.86,.97,1.05),smoothstep(.045,.0,y1)*.85+smoothstep(.05,.0,y2)*.30*yq);mz=mix(mz,qr,smoothstep(.62,.78,texture2D(qT,p*.021+.3).r)*.8);c=mix(c,mz,il);gIz=il;gB*=1.-il;}}
 gB*=1.-sn*.7;
 float qu=smoothstep(.62,.05,vWP.y);c=mix(c,vec3(.66,.58,.42)*(.65+.7*dl),qu*step(-9.,vWP.y)*(1.-sn));c*=mix(1.,.5,smoothstep(.12,-.3,vWP.y));
 if(uz<90.&&RELF>0){float ck=smoothstep(.3,.62,m.g+(hy-.4)*.55),dk=max(max(a,m.b*.85),m.a*.5)*(1.-ck)*(1.-qs),kf=1.-smoothstep(50.,90.,uz);if(ck>.01){vec3 r=texture2D(yN,p*.27).xyz;gB-=vec3(r.x-.5,0.,r.y-.5)*2.3*ck*kf;c*=mix(1.,.42+.72*r.z,ck*kf);gK=ck*kf*r.z;}if(dk>.01){vec3 r=texture2D(dN,p*.21).xyz;gB-=vec3(r.x-.5,0.,r.y-.5)*2.2*dk*kf;c*=mix(1.,.55+.58*r.z,dk*kf);}}
 diffuseColor.rgb=c;gLav=max(abs(p.x),abs(p.y))<127.?texture2D(lT,p/256.+.5).r:texture2D(lF,p/1536.+.5).r;}`,nf:'normal=normalize(normal-(viewMatrix*vec4(gB,0.)).xyz);',fe:'outgoingLight+=diffuseColor.rgb*vec3(1.5,.82,.34)*gLav*uNight*.85;if(gK>.01)'+YALT('normal','gK*.055',22)+'if(gIz>.01){vec3 v=normalize(cameraPosition-vWP);float f=pow(1.-max(v.y,0.),3.);outgoingLight=mix(outgoingLight,fogC*1.04+vec3(.0,.03,.06),gIz*(.10+.62*f));'+YALT('normal','gIz*.55',90)+'}'});m.defines.RELF=tx.r_yolak&&tx.r_tuproq?1:0;
 for(let tj=-12;tj<12;tj++)for(let ti=-12;ti<12;ti++){const x0=ti*64,z0=tj*64,mk=ti>=-2&&ti<2&&tj>=-2&&tj<2,nx=cl(0,x0,x0+64),nz=cl(0,z0,z0+64),rm=Math.hypot(nx,nz),bz=Math.min(...BIOM.map(b=>Math.hypot(x0+32-b.x,z0+32-b.z)-b.R)),s=mk?.5:bz<50||yol2(x0+32,z0+32,1)[0]<60?1:bz<95||rm<350?2:4,n=64/s,w=n+1,P=new Float32Array((w*w+4*w)*3),Q=new Int16Array((w*w+4*w)*4);let lo=1e9,hi=-1e9;
  const q=(o,x,z,d)=>{const y=H(x,z);P[o*3]=x;P[o*3+1]=y-d;P[o*3+2]=z;const e=Math.max(s,.5),a=H(x-e,z)-H(x+e,z),b=H(x,z-e)-H(x,z+e),l=Math.hypot(a,2*e,b);Q[o*4]=a/l*32767;Q[o*4+1]=2*e/l*32767;Q[o*4+2]=b/l*32767;if(!d){lo=Math.min(lo,y);hi=Math.max(hi,y)}};
  for(let j=0;j<w;j++)for(let i=0;i<w;i++)q(j*w+i,x0+i*s,z0+j*s,0);const D=mk?2.5:s*3+5;for(let k=0;k<w;k++){q(w*w+k,x0+k*s,z0,D);q(w*w+w+k,x0+k*s,z0+64,D);q(w*w+2*w+k,x0,z0+k*s,D);q(w*w+3*w+k,x0+64,z0+k*s,D)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(Q,4,true));g.setIndex(indeks(n,1));g.boundingSphere=new T.Sphere(V(x0+32,(lo+hi)/2,z0+32),Math.hypot(45.3,(hi-lo)/2+1));const me=new T.Mesh(g,m);me.receiveShadow=true;me.matrixAutoUpdate=false;scene.add(me);PLIT.push({me,x0,z0,s,n,st:1})}
 yerUpd(V(0,0,84));return PLIT}
export function yerUpd(C){for(const t of PLIT){const d=Math.hypot(Math.max(t.x0-C.x,0,C.x-t.x0-64),Math.max(t.z0-C.z,0,C.z-t.z0-64)),k=d<36?.5:d<96?1:d<210?2:d<360?4:8,st=Math.max(1,k/t.s);if(st!==t.st){t.st=st;t.me.geometry.index=indeks(t.n,st)}}}
/* --- oʻt: kamera atrofida, GPUda --- */
export const OT=[];export function ot(n,S,h,w,far){const g=new T.InstancedBufferGeometry(),p=[],id=[];const B=far?2:3,q=far?1:2;for(let b=0;b<B;b++){const o=p.length/3;for(let k=0;k<=q;k++){const t=k/(q+1),ww=(1-t*t*.75);p.push(-ww,t,b,ww,t,b)}p.push(0,1,b);for(let k=0;k<q;k++){const a=o+k*2;id.push(a,a+1,a+2,a+1,a+3,a+2)}const a=o+q*2;id.push(a,a+1,a+2)}
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(id);const of=new Float32Array(n*4);const s=Math.ceil(Math.sqrt(n));const tb=[...Array(n).keys()];for(let i=n;i-->1;){const j=R(i+1)|0;[tb[i],tb[j]]=[tb[j],tb[i]]}for(let k=0;k<n;k++){const i=tb[k];of[k*4]=((i%s)+R())/s*S;of[k*4+1]=((i/s|0)+R())/s*S;of[k*4+2]=R();of[k*4+3]=R()}g.setAttribute('of',new T.InstancedBufferAttribute(of,4));g.instanceCount=n;
 const m=mat({color:0xffffff,side:T.DoubleSide},{soft:1,key:'ot'+(far?1:0),u:{hT:{value:HT},cT:{value:CT},hF:{value:HF},cF:{value:CF},uC:U.grC,lT:{value:LT},lF:{value:LF}},vp:`attribute vec4 of;uniform sampler2D hT,cT,hF,cF,lT,lF;uniform float uNight;uniform vec2 uC;varying vec3 vG;varying float vH,vLv;
 float rn(float x){return fract(sin(x*91.7)*4375.85);}`,fp:'varying vec3 vG;varying float vH,vLv;',fd:'diffuseColor.rgb=vG;',fe:'outgoingLight+=vG*vec3(1.5,.82,.34)*vLv*.8;'});const old=m.onBeforeCompile;m.onBeforeCompile=s=>{old(s);s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;');s.vertexShader=s.vertexShader.replace('#include <beginnormal_vertex>','vec3 objectNormal=vec3(0.,1.,0.);').replace('#include <begin_vertex>',`float S=${S.toFixed(1)},b=position.z;vec2 q=of.xy+floor((uC-of.xy)/S+.5)*S;vec2 cw=q+(vec2(rn(of.z+b),rn(of.w+b*3.1))-.5)*${far?'.9':'.42'};bool ich=max(abs(cw.x),abs(cw.y))<250.;vec2 hd=ich?textureLod(hT,cw/512.+.5,0.).rg:textureLod(hF,cw/1536.+.5,0.).rg;vec4 gc=ich?textureLod(cT,cw/512.+.5,0.):textureLod(cF,cw/1536.+.5,0.);vec3 iz=itar(cw,hd.x,.62);
 float dd=length(q-uC)/(S*.5),keep=step(of.z*.92+.04,hd.y)*(1.-smoothstep(.78,1.,dd));${far?`float cd=length(cw-cameraPosition.xz);keep*=smoothstep(12.,20.,cd);`:`keep*=1.-smoothstep(.55,1.,length(cw-cameraPosition.xz)/(S*.78))*step(.5,of.w);`}
 keep*=smoothstep(.55,1.7,length(vec3(cw.x,hd.x+.15,cw.y)-cameraPosition));float hh=(${h.toFixed(3)}*(.55+.8*rn(of.w+b*7.)))*(.72+.5*gc.g)*keep*smoothstep(0.,.5,hd.y+.18)*(1.+max(hd.y-1.,0.)*1.5);float an=(of.w+b*.37)*6.283;vec2 dr=vec2(cos(an),sin(an));float t=position.y;
 vec3 vv=vec3(cw.x,hd.x-.03,cw.y);float e=esh(cw)*uWind;vec2 lean=vec2(rn(of.w*3.+b)-.5,rn(of.z*5.+b)-.5)*.75;vec2 bd=lean+vec2(.42,.2)*(e*.75+.18);bd*=1.-iz.z;
 vec3 side=normalize(cross(vec3(0.,1.,0.),cameraPosition-vv));side=normalize(mix(vec3(dr.x,0.,dr.y),side,.55));
 vv+=side*position.x*${w.toFixed(3)}*(${far?'1.':'.75+.5*of.z'})*step(.001,keep);vv.xz+=bd*hh*t*t+iz.xy*iz.z*hh*t*(.62+.25*of.z);vv.y+=hh*t*mix(1.-.22*dot(bd,bd)*t,.20+.16*of.w,iz.z);vec3 transformed=vv;vH=t;
 float wv=smoothstep(.35,.95,e);vec3 tip=gc.rgb*vec3(1.42,1.30,.95)+vec3(.05,.06,.0);tip=mix(tip,tip*vec3(1.16,1.14,1.0)+.025,wv);tip*=.84+.3*of.z;tip=mix(tip,vec3(dot(tip,vec3(.33)))*vec3(1.05,1.06,.72),.12+.18*of.w);vG=mix(gc.rgb*vec3(.62,.70,.62),tip,t*.92+.08);vLv=(max(abs(cw.x),abs(cw.y))<127.?textureLod(lT,cw/256.+.5,0.).r:textureLod(lF,cw/1536.+.5,0.).r)*uNight;`).replace('#include <shadowmap_vertex>','#include <shadowmap_vertex>')};
 const me=new T.Mesh(g,m);me.frustumCulled=false;me.receiveShadow=true;scene.add(me);OT.push([me,S]);return me}
U.grC={value:new T.Vector2()};
/* --- suv --- */
export function suv(cT){const g=new T.PlaneGeometry(1536,1536,1,1).rotateX(-Math.PI/2);const m=new T.ShaderMaterial({transparent:true,depthWrite:true,uniforms:{},vertexShader:'varying vec3 vWP;void main(){vec4 w=modelMatrix*vec4(position,1.);vWP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
 fragmentShader:`uniform sampler2D hT,hF,bT,oT;uniform mat4 oM;uniform float uT,uNight,oOk;uniform vec3 uSunC,uSky,uSky2,uDeep,uShal;${T.ShaderChunk.fog_pars_fragment}
 vec2 h2(vec2 p){p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)));return fract(sin(p)*43758.5453);}
 float vo(vec2 p){vec2 i=floor(p),f=fract(p);float d=1.,e=1.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y),o=.5+.42*sin(uT*.9+6.283*h2(i+g));float q=length(g+o-f);if(q<d){e=d;d=q;}else if(q<e)e=q;}return e-d;}
 float n1(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=h2(i).x,b=h2(i+vec2(1,0)).x,c=h2(i+vec2(0,1)).x,d=h2(i+1.).x;return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
 void main(){vec2 p=vWP.xz;float h=max(abs(p.x),abs(p.y))<250.?textureLod(hT,p/512.+.5,0.).r:textureLod(hF,p/1536.+.5,0.).r,d=vWP.y-h;if(d<-.02)discard;vec2 fl=vec2(-.12,1.)*uT*.55;vec3 v=normalize(cameraPosition-vWP);float cd=length(cameraPosition-vWP);
 float a=n1(p*vec2(.9,.55)-fl),b=n1(p*vec2(1.9,1.2)-fl*1.7+4.),e=.04;vec2 gr=vec2(n1((p+vec2(e,0))*vec2(.9,.55)-fl)-a,n1((p+vec2(0,e))*vec2(.9,.55)-fl)-a)/e*.13+vec2(n1((p+vec2(e,0))*vec2(1.9,1.2)-fl*1.7+4.)-b,n1((p+vec2(0,e))*vec2(1.9,1.2)-fl*1.7+4.)-b)/e*.07;gr*=1./(1.+cd*.018);vec3 n=normalize(vec3(-gr.x,1.,-gr.y));vec3 n0=normalize(vec3(-gr.x*.35,1.,-gr.y*.35));
 float dp=smoothstep(.05,2.1,d);vec3 c=mix(uShal,uDeep,dp);float cau=smoothstep(.16,.02,vo(p*.85-fl*.4))*.35*(1.-dp)*smoothstep(.1,.4,d);c+=cau*uSunC*.35;
 float fr=pow(1.-max(dot(n0,v),0.),3.1)*.84+.05;vec3 r=reflect(-v,n0);r.y=abs(r.y);vec3 sk=mix(uSky2,uSky,smoothstep(.0,.55,r.y));float az=atan(r.x,r.z)/6.2831853;vec4 cl=textureLod(bT,vec2(fract(az),1.-sqrt(asin(clamp(r.y,0.,1.))/1.5708)),0.);sk=mix(sk,uSunC*.55*(.55+.45*cl.r)+uSky*.2,cl.a*.85);
 // atrofdagi narsalarning aksi: oldingi kadr ichidan nur yurgizib topiladi
 if(oOk>.5&&cd<170.){vec3 o=vWP+vec3(0.,.03,0.);float st=.3+cd*.022,j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),t=st*(.4+.6*j),pt=0.,hk=0.;vec3 hc=vec3(0.);for(int i=0;i<20;i++){vec4 q=oM*vec4(o+r*t,1.);vec2 s=q.xy/q.w*.5+.5;if(q.w<.1||s.x<0.||s.x>1.||s.y<0.||s.y>1.)break;float dz=q.w-textureLod(oT,s,0.).a;if(dz>0.&&dz<(t-pt)*1.5+.3){float a0=pt,b0=t;for(int k=0;k<4;k++){float m=(a0+b0)*.5;vec4 w=oM*vec4(o+r*m,1.);s=w.xy/w.w*.5+.5;if(w.w>textureLod(oT,s,0.).a)b0=m;else a0=m;}vec2 e=smoothstep(vec2(0.),vec2(.10,.06),s)*smoothstep(vec2(0.),vec2(.10,.06),1.-s);hk=e.x*e.y*(1.-smoothstep(15.,20.,float(i)));hc=min(textureLod(oT,s,0.).rgb,vec3(4.));break;}pt=t;t=t*1.37+st*.6;}sk=mix(sk,hc,hk);}
 c=mix(c,sk,fr);
 float sp=pow(max(dot(reflect(-uSun,n),v),0.),220.);c+=uSunC*sp*2.2;float gl=smoothstep(.80,.9,n1(p*8.-fl*3.)*n1(p*2.3+fl*2.)*1.5);c+=uSunC*gl*.55*smoothstep(26.,4.,cd);
 float ed=smoothstep(.34,.0,d+(n1(p*1.6-fl*1.2)-.5)*.34),wv=smoothstep(.06,.0,abs(d-.42-.14*sin(uT*1.1+n1(p*.5)*6.))-.02)*.55*n1(p*2.);c=mix(c,vec3(.9,.97,1.)*(uSunC*.42+uSky*.35),clamp(ed*.85+wv,0.,1.));
 float al=mix(.62,.96,dp);al=max(al,ed);al*=smoothstep(-.02,.05,d);gl_FragColor=vec4(tuman(c,vWP),al);}`});
 Object.assign(m.uniforms,{oT:POST.OLD.t,oM:POST.OLD.m,oOk:POST.OLD.ok,hT:{value:HT},hF:{value:HF},bT:{value:cT},uT:U.t,uNight:U.night,uSun:U.sun,fogC:U.fogC,fogS:U.fogS,fogD:U.fogD,uSunC:PAL.sunC,uSky:PAL.top,uSky2:PAL.hor,uDeep:PAL.deep,uShal:PAL.shal});const me=new T.Mesh(g,m);me.renderOrder=2;scene.add(me);
 // sholi suvi
 for(const s of SHOLI){const q=new T.Mesh(new T.PlaneGeometry(s.x1-s.x0-.2,s.z1-s.z0-.2).rotateX(-Math.PI/2),m);q.position.set((s.x0+s.x1)/2,s.y-.02,(s.z0+s.z1)/2);q.renderOrder=2;scene.add(q)}return me}
/* --- osmon va kun vaqti --- */
const c3=h=>({value:new T.Color(h)});export const PAL={top:c3(0),hor:c3(0),sunC:c3(0),clL:c3(0),clD:c3(0),deep:c3(0),shal:c3(0),star:{value:0},disk:{value:1}};
// soat: [quyosh balandligi, quyosh rangi, kuchi, osmon, ufq, tepa nur, past nur, nur kuchi, tuman, tuman-quyosh, bulut yorugʻ, bulut soya, chuqur suv, sayoz suv, barg nuri, chekka nur, tun, ekspoz]
const K={6.2:[14,0xffc09a,2.2,0x5f9fe0,0xffd8c4,0xcfd2ff,0x9a7f98,1.5,0xf0c8c0,0xffc49a,0xffe6da,0xc79ab8,0x2a6a8a,0x72c0b8,0xffb070,0xffd0b0,.25,1],
 9:[42,0xfff0d2,3.1,0x3f97ea,0xc4ebff,0xd2e6ff,0x8f9a86,1.72,0xb4dcf6,0xfff0d0,0xffffff,0x9fbce6,0x14698e,0x5fd0c4,0xd8f07a,0xfff4e0,0,1],
 14:[52,0xfff4dc,3.2,0x338ee8,0xbfe9ff,0xd2e8ff,0x8f9c84,1.75,0xb0dbf7,0xfff2d6,0xffffff,0x9dbbe8,0x12668e,0x5cd0c6,0xdcf27c,0xfff6e4,0,1],
 17.6:[19,0xffb880,3.05,0x4f82d6,0xffd3a6,0xc3bcf4,0x8d7a90,1.42,0xcdb0c0,0xf5a45c,0xffdcb8,0xb48ab8,0x23588a,0x74b0b8,0xffb458,0xffcb94,.30,1.04],
 19:[9,0xff7a58,1.5,0x2c3a86,0xf08a86,0xa49ae0,0x584c78,1.35,0x8a6a9c,0xe8786a,0xe88a90,0x5a4a8a,0x1a2f60,0x4a6a98,0xff7a50,0xc89adf,.8,1.06],
 21:[48,0x9ab8ff,1.15,0x0c1638,0x2f4a86,0x7a92e8,0x2c3260,1.15,0x26386c,0x4a64a8,0x5a74b4,0x1c2850,0x0a1c40,0x2a4e78,0x5a80d0,0xa8c4ff,1,1.12]};
const ks=[[0,21],[4.6,21],[6.2,6.2],[9,9],[14,14],[17.6,17.6],[19,19],[20.6,21],[24,21]];const cA=new T.Color(),cB=new T.Color();
export const VAQT={h:10},TUS={c:new T.Color(0xffffff),k:0};export function vaqt(h){h=((h%24)+24)%24;VAQT.h=h;let i=0;while(ks[i+1][0]<h)i++;let t=(h-ks[i][0])/(ks[i+1][0]-ks[i][0]);t=t*t*(3-2*t);const a=K[ks[i][1]],b=K[ks[i+1][1]],n=k=>mx(a[k],b[k],t),c=(k,o)=>{cA.setHex(a[k]);cB.setHex(b[k]);return o.copy(cA).lerp(cB,t)};
 const el=n(0)*Math.PI/180;U.sun.value.set(-.68*Math.cos(el),Math.sin(el),.73*Math.cos(el)).normalize();c(1,sun.color);sun.intensity=n(2);c(3,PAL.top.value);c(4,PAL.hor.value);c(5,hemi.color);c(6,hemi.groundColor);hemi.intensity=n(7);c(8,U.fogC.value);c(9,U.fogS.value);c(10,PAL.clL.value);c(11,PAL.clD.value);c(12,PAL.deep.value);c(13,PAL.shal.value);c(14,U.leafT.value);c(15,U.rim.value);U.night.value=n(16);POST.F.ex.value=n(17);PAL.sunC.value.copy(sun.color).multiplyScalar(sun.intensity*.36);PAL.star.value=ss(.7,1,U.night.value);const F=POST.F;F.nC.value.copy(sun.color);F.nur.value=mx(mx(.05,.34,ss(46,20,n(0))),.14,PAL.star.value);U.bk.value=mx(.5,.34,U.night.value);if(TUS.k>.003){const k=TUS.k*(1-.86*U.night.value);for(const o of[U.fogC,PAL.hor]){const L=Math.max(.02,Math.max(o.value.r,o.value.g,o.value.b));cA.copy(TUS.c).multiplyScalar(L);o.value.lerp(cA,k)}}}
export function osmon(bT){const m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{bT:{value:bT},uT:U.t,uSun:U.sun,uSunC:{value:sun.color},top:PAL.top,hor:PAL.hor,cL:PAL.clL,cD:PAL.clD,star:PAL.star,fogC:U.fogC,fogS:U.fogS,uNight:U.night},vertexShader:'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
 fragmentShader:`varying vec3 d;uniform sampler2D bT;uniform float uT,star,uNight;uniform vec3 uSun,uSunC,top,hor,cL,cD,fogC,fogS;float h1(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
 void main(){vec3 n=normalize(d);float y=max(n.y,0.),s=max(dot(n,uSun),0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.62,y),.62));c=mix(c,fogC,smoothstep(.10,0.,y)*.75);float w=pow(s,6.)*(1.-smoothstep(0.,.6,y)*.6);c=mix(c,fogS,w*.55*(1.-uNight*.4));
 if(star>.01){vec3 q=n*170.,i=floor(q);float r=h1(i);vec3 f=fract(q)-.5;float st=step(.985,r)*smoothstep(.32,.0,length(f))*(.6+.4*sin(uT*(1.5+r*3.)+r*90.));float mw=exp(-pow(dot(n,normalize(vec3(.5,.35,.8)))*3.2,2.));c+=st*star*smoothstep(.02,.25,y)*vec3(.9,.95,1.2)*(1.+mw);c+=mw*star*.035*vec3(.6,.7,1.2)*smoothstep(.05,.4,y);}
 float moon=star,dk=mix(.99965,.9988,moon);float ds=smoothstep(dk,dk+.0002,dot(n,uSun));c+=uSunC*ds*mix(7.,1.6,moon)+uSunC*pow(s,420.)*mix(1.1,.35,moon)+uSunC*pow(s,38.)*mix(.16,.10,moon);
 if(n.y>0.){float az=atan(n.x,n.z)/6.2831853+uT*.00035;vec4 b=textureGrad(bT,vec2(fract(az),1.-sqrt(asin(clamp(n.y,0.,1.))/1.5707963)),vec2(0.),vec2(0.));float li=smoothstep(.05,.85,b.r);vec3 cc=mix(cD,cL,li)*(.86+.2*b.g);cc+=uSunC*pow(s,14.)*.35*(1.-b.a*.5);cc=mix(cc,mix(hor,fogC,.4),smoothstep(.2,.0,n.y)*.42);c=mix(c,cc,b.a*(1.-star*.25));}
 gl_FragColor=vec4(c,1.);}`});const me=new T.Mesh(new T.SphereGeometry(900,48,32),m);me.frustumCulled=false;me.renderOrder=-1;scene.add(me);return me}
