// Hayvonlar tanasi: umumiy toʻr (bir turdagi hammasi bitta toʻrdan foydalanadi), har biriga alohida suyak va teri
import {T,V,mat,outline,U,YALT} from './core.js';
const NZ=`float oh(vec3 p){p=fract(p*.3183099+vec3(.11,.17,.13));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float on(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(oh(i),oh(i+vec3(1.,0.,0.)),f.x),mix(oh(i+vec3(0.,1.,0.)),oh(i+vec3(1.,1.,0.)),f.x),f.y),mix(mix(oh(i+vec3(0.,0.,1.)),oh(i+vec3(1.,0.,1.)),f.x),mix(oh(i+vec3(0.,1.,1.)),oh(i+1.),f.x),f.y),f.z);}`;
// eng yaqin katak markazigacha masofa (dogʻlar uchun)
const KT=`vec2 kt(vec3 p){vec3 b=floor(p-.5);float m=9.,id=0.;for(int i=0;i<2;i++)for(int j=0;j<2;j++)for(int k=0;k<2;k++){vec3 c=b+vec3(float(i),float(j),float(k));float r=oh(c+3.1);vec3 q=c+.5+(vec3(r,oh(c+9.7),oh(c+17.3))-.5)*.62-p;float d=dot(q,q);if(d<m){m=d;id=r;}}return vec2(sqrt(m),id);}
vec2 k2(vec2 p,float jt){vec2 b=floor(p-.5);float m=9.,id=0.;for(int i=0;i<2;i++)for(int j=0;j<2;j++){vec2 c=b+vec2(float(i),float(j));float r=oh(vec3(c,3.1));vec2 q=c+.5+(vec2(r,oh(vec3(c,9.7)))-.5)*jt-p;float d=dot(q,q);if(d<m){m=d;id=r;}}return vec2(sqrt(m),id);}
vec2 yb(){return vec2(vB.z,vB.y+abs(vB.x)*.9+(vB.x>0.?7.3:0.));}`;
const VP='attribute vec4 aC;attribute vec2 aQ;varying vec4 vC;varying vec2 vQ;varying vec3 vB,vNb;',VB='vC=vec4(aC.rgb*aC.rgb,aC.a);vQ=aQ;vB=position;vNb=normal;';
const FP='varying vec4 vC;varying vec2 vQ;varying vec3 vB,vNb;uniform float dZar,dYon,dMuz,dYoq;uniform vec3 dRang;'+NZ+KT;
const BOSHI='vec3 c=vC.rgb;float ao=vQ.x,nq=vQ.y,em=vC.a,sil=0.,uz=length(vViewPosition);if(dYoq>.003&&on(vB*7.)<dYoq*1.06)discard;';
const JUN=(f,y,k)=>`{vec3 d=vec3(vB.x*${f},vB.y*${y}-vB.z*3.,vB.z*4.2+vB.y*2.);float oy=smoothstep(1.15,.75,vB.y);d=mix(d,vec3(vB.x*22.,vB.y*4.,vB.z*22.),oy);float a=on(d),b=on(d*2.3+7.),t=smoothstep(.25,.72,a*.55+b*.45);t=mix(t,.55,smoothstep(7.,20.,uz));c*=1.-${k}+${k}*2.*t*mix(.35,1.,nq)+${k}*.65*(1.-nq);sil=t*.6*nq;}`;
const OXIR=`c*=mix(.52,1.,ao);emV=em;diffuseColor.rgb=c;`;
const NQ={
 jun:JUN('20.','9.','.24'),
 // yoʻlbars: tik qora yoʻllar
 yol:`{float w=on(vB*vec3(2.2,1.7,1.7))*2.6+on(vB*vec3(5.,4.,5.))*.7,s=sin(vB.z*15.+w*2.4+abs(vB.x)*2.),o=on(vec3(vB.x*3.,vB.y*1.3,vB.z*2.)+5.);float e=mix(.30,.90,smoothstep(1.9,1.0,vB.y)*.5+o*.5);float k=smoothstep(e,e+.10,s)*nq;c=mix(c,vec3(.018,.012,.010),k*.93);}`+JUN('20.','9.','.20'),
 // qoplon: halqa dogʻlar
 dog:`{float o=smoothstep(1.05,.6,vB.y);vec2 q=yb()*mix(4.3,8.,o);q.y+=mod(floor(q.x+.5),2.)*.0;vec2 k=k2(q,.34);float z=(on(vB*15.)-.5)*.17,h=smoothstep(.40,.35,k.x+z)*smoothstep(.17,.23,k.x+z*.6),d=h*step(.30,on(vB*7.+k.y*9.));float t=smoothstep(.27,.21,k.x+z)*max(o,smoothstep(1.95,2.15,vB.y)*smoothstep(.9,1.2,vB.z));c=mix(c,c*vec3(.70,.56,.42),smoothstep(.24,.20,k.x+z)*.55*nq);c=mix(c,vec3(.022,.014,.012),max(d*(1.-t),t)*nq*.92);}`+JUN('20.','9.','.18'),
 // oddiy xollar
 xol:`{vec2 q=yb()*3.6;vec2 k=k2(q,.36);float z=(on(vB*11.)-.5)*.10,h=smoothstep(.26,.19,k.x+z+k.y*.06);h*=smoothstep(.85,1.15,vB.y);c=mix(c,dRang,h*nq*.88);}`+JUN('20.','9.','.20'),
 // toshbaqa: kosasida olti qirrali plitalar
 tosb:`{if(nq>.5){vec2 q=vec2(vB.z*2.5,atan(vB.x,vB.y-.2)*1.55);q.x+=mod(floor(q.y+.5),2.)*.5;vec2 f=vec2(fract(q.x)-.5,fract(q.y+.5)-.5);float e=max(abs(f.x),abs(f.y)*.9+abs(f.x)*.25);float r=on(vB*9.);c=mix(c*1.35,c*.55,smoothstep(.12,.42,e+r*.08));c=mix(c,vec3(.05,.035,.022),smoothstep(.43,.48,e));c*=.8+.4*sin(e*70.)*.18+.2*r;sil=.8;}else{vec2 k=k2(vec2(vB.z,vB.y+vB.x)*13.,.3);c*=.72+.5*smoothstep(.6,.2,k.x);sil=.2;}}`,
 // qurbaqa
 qur:`{vec2 k=k2(yb()*3.1,.36);float z=(on(vB*9.)-.5)*.16,h=smoothstep(.34,.26,k.x+z)*smoothstep(.45,.8,vB.y);c=mix(c,dRang,h*nq*.8);float a=on(vB*6.),b=on(vB*26.);c*=.82+.2*a+.16*b;sil=.7+.5*b;}`,
 // tangacha
 tan:`{float a=atan(vB.x,vB.y-.45)*7.,z=vB.z*9.;vec2 p=vec2(a,z),q=vec2(p.x+p.y,p.x-p.y)*.5,f=fract(q)-.5;float e=max(abs(f.x),abs(f.y)),r=oh(vec3(floor(q),3.));c*=mix(1.,(.80+.42*r)*(1.-.55*smoothstep(.36,.5,e)),nq);float b=on(vB*3.);c*=.82+.36*b;sil=(.35+.65*smoothstep(.46,.2,e))*(.5+.5*nq);}`,
 // qum iloni / boʻgʻma ilon naqshi: orqada romblar
 ilon:`{float z=vB.z*2.4,x=abs(vB.x)*4.2+max(0.,.55-vB.y)*2.2,f=abs(fract(z)-.5)*2.,r=x*.62+f;float k=smoothstep(.98,.90,r),h=smoothstep(1.16,1.08,r)-k;c=mix(c,dRang,k*nq*.88);c=mix(c,vec3(.02,.015,.01),h*nq*.85);float a=atan(vB.x,vB.y-.2)*9.;vec2 p=vec2(a,vB.z*22.),q=vec2(p.x+p.y,p.x-p.y)*.5,g=fract(q)-.5;float e=max(abs(g.x),abs(g.y));c*=1.-.42*smoothstep(.34,.5,e)*smoothstep(16.,5.,uz);sil=.5+.5*smoothstep(.45,.15,e);}`,
 // pat
 pat:`{vec2 p=vec2(atan(vB.x,vB.y-.9)*5.5,vB.z*6.5-vB.y*2.5);p.x+=mod(floor(p.y),2.)*.5;vec2 f=vec2(fract(p.x)-.5,fract(p.y));float e=length(vec2(f.x*1.15,f.y-.15));float r=oh(vec3(floor(p),1.));c*=mix(1.,(.88+.24*r)*(1.-.30*smoothstep(.50,.62,e)),nq*smoothstep(26.,9.,uz));float b=on(vB*vec3(26.,12.,8.));c*=.90+.20*b;sil=.5*nq;}`,
 // qalin teri (fil, morj)
 teri:`{float a=on(vB*vec3(7.,16.,7.)),b=on(vB*vec3(24.,34.,24.)),k=on(vB*3.);c*=.74+.26*k+.22*a;c*=1.-.22*smoothstep(.55,.75,b)*nq;sil=.4*a;}`,
 // silliq, yaltiroq (tyulen, qurbaqa, pingvin)
 sil:`{float a=on(vB*5.),b=on(vB*17.);c*=.86+.20*a+.10*b;sil=.7+.3*b;}`,
 // devcha: teri (nq 1), mato/jun (.5), yogʻoch/temir/shox (.1)
 dev:`{float sk=smoothstep(.70,.92,nq),hd=1.-smoothstep(.18,.28,nq),mt=(1.-sk)*(1.-hd),yq=smoothstep(20.,8.,uz);float a=on(vB*9.),b=on(vB*30.),w=on(vec3(vB.x*44.,vB.y*8.,vB.z*44.));c*=mix(1.,.86+.18*a+.12*(b-.5)*yq+.05,sk);c*=mix(1.,.76+.48*mix(.5,w,yq),mt);c*=mix(1.,.86+.28*mix(.5,on(vec3(vB.x*34.,vB.y*34.,vB.z*5.)),yq),hd);sil=sk*(.30+.45*b)+hd*.6+mt*.12;}`,
 // xitin (chayon), toshbaqa kosasi
 kos:`{float a=on(vB*7.),b=on(vB*19.);c*=.72+.40*a+.18*b;sil=.5+.5*b;}`};
const YL={jun:['(.03+.08*sil)',18],yol:['(.04+.10*sil)',20],dog:['(.04+.10*sil)',20],xol:['(.03+.09*sil)',18],tosb:['(.05+.22*sil)',26],qur:['(.12+.45*sil)',36],tan:['(.05+.26*sil)',26],ilon:['(.06+.34*sil)',34],pat:['(.05+.16*sil)',20],teri:['(.03+.08*sil)',14],sil:['(.10+.50*sil)',40],kos:['(.08+.34*sil)',30],dev:['(.03+.30*sil)',26]},RIM={jun:1.2,yol:1.2,dog:1.2,xol:1.2,tosb:.9,qur:1.1,tan:.9,ilon:.9,pat:1.1,teri:.8,sil:1.2,kos:1,dev:1.25};
const TUG=`{outgoingLight+=vC.rgb*emV*1.6;vec3 vv=normalize(vViewPosition);float fr=1.-max(dot(vv,normal),0.);outgoingLight=mix(outgoingLight,vec3(1.9,1.7,1.5),clamp(dZar,0.,1.)*(.32+.55*fr));
 if(dYon>.01){float n=on(vB*3.2+vec3(0.,-uT*3.,0.)),m=on(vB*7.+vec3(0.,-uT*5.,3.));float k=smoothstep(1.05-dYon*.75,1.35-dYon*.75,n*.7+m*.5);outgoingLight=mix(outgoingLight,outgoingLight*.35,dYon*.4)+vec3(2.6,.75,.10)*k*1.5+vec3(1.4,.30,.03)*dYon*fr*.9;}
 if(dMuz>.01)outgoingLight=mix(outgoingLight,vec3(.55,.85,1.25)*(.45+.7*fr+.35*on(vB*6.)),dMuz*.75);
 if(dYoq>.003)outgoingLight+=vec3(2.4,1.5,.5)*smoothstep(.09,.0,on(vB*7.)-dYoq*1.06);}`;
const mt=(q,p,u,k)=>mat(p,{soft:1,rim:RIM[q],key:'jon'+q+k,u,vp:VP,vb:VB,fp:FP+'float emV=0.;',fd:BOSHI+NQ[q]+OXIR,fe:YALT('normal',...YL[q])+TUG});
/* fayldan umumiy toʻr */
export function jonOqi(buf){const dv=new DataView(buf),n=dv.getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,n))),at=4+n,N=h.v,u8=new Uint8Array(buf),P=new Float32Array(N*3),Nm=new Int8Array(N*4),C=new Uint8Array(N*4),Q=new Uint8Array(N*2),J=new Uint8Array(N*4),Wt=new Uint8Array(N*4);
 for(let i=0;i<N;i++){const p=at+i*24;for(let c=0;c<3;c++){P[i*3+c]=h.lo[c]+dv.getUint16(p+c*2,true)/65535*h.s;Nm[i*4+c]=dv.getInt8(p+8+c);C[i*4+c]=u8[p+12+c]}C[i*4+3]=u8[p+15];Q[i*2]=u8[p+6];Q[i*2+1]=u8[p+11];for(let c=0;c<4;c++){J[i*4+c]=u8[p+16+c];Wt[i*4+c]=u8[p+20+c]}}
 const g=new T.BufferGeometry(),A=(k,a,s,nm=true)=>g.setAttribute(k,new T.BufferAttribute(a,s,nm));A('position',P,3,false);A('normal',Nm,4);A('aC',C,4);A('aQ',Q,2);A('skinIndex',J,4,false);A('skinWeight',Wt,4);const ix=new(h.b32?Uint32Array:Uint16Array)(buf.slice(at+N*24));g.setIndex(new T.BufferAttribute(ix,1));g.addGroup(0,h.i0,0);if(h.i1)g.addGroup(h.i0,h.i1,1);g.computeBoundingSphere();
 const go=new T.BufferGeometry();for(const k of['position','normal','skinIndex','skinWeight'])go.setAttribute(k,g.attributes[k]);go.setIndex(new T.BufferAttribute(ix.subarray(0,h.i0),1));return{h,g,go,iv:h.sp.map(w=>new T.Matrix4().makeTranslation(-w[0],-w[1],-w[2]))}}
let OLM;
export class JonTan{
 constructor(D,naqsh='jun',o={}){const h=this.h=D.h;this.D=D;this.S=o.s||1;const u=this.u={dZar:{value:0},dYon:{value:0},dMuz:{value:0},dYoq:{value:0},dRang:{value:new T.Vector3(...(o.rang||[.9,.85,.75]))}};
  const M=[mt(naqsh,{},u,'a')];if(h.i1)M.push(mt(naqsh,{side:T.DoubleSide},u,'b'));this.M=M;this.g=new T.Group();this.g.scale.setScalar(this.S);this.b={};this.B=[];
  h.sn.forEach((k,i)=>{const b=new T.Bone();b.name=k;const p=h.ot[i],w=h.sp[i],w0=p<0?[0,0,0]:h.sp[p];b.position.set(w[0]-w0[0],w[1]-w0[1],w[2]-w0[2]);b.userData.p0=b.position.clone();(p<0?this.g:this.B[p]).add(b);this.B.push(b);this.b[k]=b});
  this.sk=new T.Skeleton(this.B,D.iv);const m=this.m=new T.SkinnedMesh(D.g,h.i1?M:M[0]);m.bind(this.sk,new T.Matrix4());m.castShadow=m.receiveShadow=true;m.frustumCulled=false;this.g.add(m);const e=this.ol=new T.SkinnedMesh(D.go,OLM||=outline(.0034,0x1a1018));e.bind(this.sk,new T.Matrix4());e.frustumCulled=false;this.g.add(e);this.g.visible=false}
 nol(){for(const b of this.B){b.position.copy(b.userData.p0);b.quaternion.identity()}}
 yoq(){this.g.removeFromParent();this.sk.dispose();for(const m of this.M)m.dispose()}
}
