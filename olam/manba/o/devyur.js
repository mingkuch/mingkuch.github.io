// Maxluqlar harakati: qadam tashlash (oyoq yerda sirpanmaydi), qoʻl-oyoq hisobi, harakat jadvallari
import {T,V,TAU,cl,mx,ss,U} from './core.js';import {DevTan} from './devtan.js';import {HAR} from './devhar.js';
const Q=T.Quaternion,a1=V(),a2=V(),a3=V(),a4=V(),a5=V(),q1=new Q(),q2=new Q(),e1=new T.Euler(),M1=new T.Matrix4(),M2=new T.Matrix4(),X1=V(),Y1=V(),Z1=V();
const fr=x=>x-Math.floor(x),bur=(a,b)=>{let d=(b-a)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return d};
// [oʻq, yon] juftligidan burilish: rest yoʻnalishi -> kerakli yoʻnalish
const ram=(o,d,p)=>{X1.copy(d).normalize();Z1.crossVectors(X1,p);if(Z1.lengthSq()<1e-8)Z1.set(X1.y,-X1.x,0);Z1.normalize();Y1.crossVectors(Z1,X1);return o.makeBasis(X1,Y1,Z1)};
/* ---------- harakat jadvali: [vaqt,{kanal:[x,y,z]},1=keskin zarba] ---------- */
function yig(h){if(h.C)return h.C;const C={};for(const [t,o,m] of h.K)for(const k in o)(C[k]||=[]).push([t,o[k],m||0]);for(const k in C){const L=C[k];for(let i=0;i<L.length;i++){const [t,v,m]=L[i],a=L[i-1],b=L[i+1],I=[0,0,0],O=[0,0,0];for(let c=0;c<3;c++){const s0=a?(v[c]-a[1][c])/(t-a[0]):0,s1=b?(b[1][c]-v[c])/(b[0]-t):0;if(m){I[c]=s0*1.9;O[c]=0}else if(s0*s1>0){const s=(s0+s1)/2,g=3*Math.min(Math.abs(s0),Math.abs(s1));I[c]=O[c]=Math.sign(s)*Math.min(Math.abs(s),g)}}L[i][3]=I;L[i][4]=O}}return h.C=C}
function ol(L,t,o){let i=0;while(i<L.length&&L[i][0]<=t)i++;if(!i)return o.set(...L[0][1]);if(i===L.length)return o.set(...L[i-1][1]);const A=L[i-1],B=L[i],d=B[0]-A[0],u=(t-A[0])/d,u2=u*u,u3=u2*u,f=c=>(2*u3-3*u2+1)*A[1][c]+(u3-2*u2+u)*d*A[4][c]+(3*u2-2*u3)*B[1][c]+(u3-u2)*d*B[3][c];return o.set(f(0),f(1),f(2))}
/* ---------- tuzilish: har turning oyoqlari, yurishi ---------- */
const TUR={
 ildiz:{tik:1,oy:['O','C'],ol:[0,.5],d:.64,f:v=>.62+.20*v,h:.55,R:.95,og:1.15},
 muz:{tik:1,oy:['O','C'],ol:[0,.5],d:.63,f:v=>.66+.21*v,h:.50,R:.92,og:1.0},
 bori:{oy:['oO','oC','kO','kC'],h:.62,R:1.6,og:.55},
 chayon:{oy:['O0','O1','O2','O3','C0','C1','C2','C3'],ol:[0,.5,.06,.56,.5,0,.56,.06],d:.60,f:v=>1.05+.52*v,h:.62,R:3,og:.35}};
const LG=[[3.35,.02,2.05],[3.9,.02,.72],[3.8,.02,-1.2],[3.2,.02,-2.9]];
export class Dev extends DevTan{
 constructor(buf,tur,o={}){super(buf,tur,o);const n=this.B.length;this.t0=TUR[tur];this.i={};this.h.sn.forEach((k,i)=>this.i[k]=i);this.p0=this.B.map(b=>b.userData.p0);this.rp=this.h.sp.map(p=>V(...p));this.ql=this.B.map(()=>new Q());this.mq=this.B.map(()=>new Q());this.mp=this.h.sp.map(p=>V(...p));this.k={};this.k0={};this.nK=[];
  this.x=this.z=this.y=0;this.a=0;this.vx=this.vz=0;this.om=0;this.ph=0;this.t=0;this.har=null;this.ht=0;this.fd=1;this.fD=.2;this.vq=[];this.qr=null;this.qy=this.qp=0;this.ja=0;this.yq=1;this.jon=1;this.yerY=()=>this.y;this.ovoz=null;this.qad=null;this.tez=1;this.dl=0;this.ky=0;
  const S=this.S,ye=(k,x,z,y=0)=>({k,x,z,y,w:V(),f:V(),sw:0,a:0,af:0,s:0,L:V()});
  if(this.t0.tik)this.oy=this.t0.oy.map(s=>{const p=this.rp[this.i['top'+s]];return ye(s,p.x,p.z,p.y)});else if(tur==='bori')this.oy=['oO','oC','kO','kC'].map(s=>{const p=this.rp[this.i[s[0]+'p'+s[1]]];return ye(s,p.x,p.z,p.y)});else this.oy=this.t0.oy.map(s=>{const p=LG[+s[1]],k=s[0]==='O'?-1:1;return ye(s,p[0]*k,p[2],p[1])});
  this.kanal();this.pl=this.pole();this.joyla(0,0,0)}
 kanal(){const K=(k,...d)=>{this.k[k]=V(...d);this.k0[k]=V(...d);this.nK.push(k);(this.dK||={})[k]=d},r=(k,i=0)=>this.rp[this.i[k]].getComponent(i);
  if(this.t0.tik){for(const k of['tosp','tos','bel','kok','bosh','jag','rO','rC'])K(k,0,0,0);for(const [s,g] of[['O',-1],['C',1]]){K('h'+s,r('kaf'+s,0),r('kaf'+s,1),r('kaf'+s,2));K('p'+s,g*.75,0,-.6);K('f'+s,g*.95,.3,0);K('u'+s,0,0,0)}if(this.tur==='ildiz'){K('eO',0,0,0);K('eC',0,0,0)}else K('bol',0,0,0)}
  else if(this.tur==='bori'){for(const k of['tosp','tos','bel','kok','boy','bosh','jag','dum'])K(k,0,0,0);for(const q of this.oy){K('f'+q.k,q.x,q.y,q.z);K('u'+q.k,0,0,0)}}
  else{for(const k of['tosp','tos','qor','jag','baO','baC','ub','uf'])K(k,0,0,0);for(const [s,g] of[['O',-1],['C',1]]){K('h'+s,g*2.18,1.55,2.75);K('r'+s,0,0,0)}K('nt',0,4.4,-.55)}}
 // qoʻl-oyoq zanjirlarining tinch holatdagi egilish tomoni
 pole(){const P={},pr=(A,B,C)=>{const a=this.rp[this.i[A]],b=this.rp[this.i[B]],c=this.rp[this.i[C]],d=c.clone().sub(a).normalize(),e=b.clone().sub(a);return e.addScaledVector(d,-e.dot(d)).normalize()};
  const Z=this.t0.tik?['O','C'].flatMap(s=>[['yel'+s,'tir'+s,'kaf'+s],['son'+s,'tiz'+s,'top'+s]]):this.tur==='bori'?['O','C'].flatMap(s=>[['oy'+s,'ob'+s,'oc'+s],['ky'+s,'kb'+s,'kc'+s]]):['O','C'].flatMap(s=>[['el'+s,'bl'+s,'qi'+s],...[0,1,2,3].map(i=>['oa'+s+i,'ob'+s+i,'oc'+s+i])]);for(const [a,b,c] of Z)P[a]=pr(a,b,c);return P}
 joyla(x,z,a,y){this.x=x;this.z=z;this.a=a;this.y=y??this.yerY(x,z);this.vx=this.vz=this.om=0;for(const q of this.oy){this.uy(q,q.w);q.a=a;q.sw=0}this.ky=0}
 // oyoqning tinch joyi (dunyoda)
 uy(q,o,da=0){const c=Math.cos(this.a+da),s=Math.sin(this.a+da),S=this.S;return o.set(this.x+(q.x*c+q.z*s)*S,this.y+q.y*S,this.z+(-q.x*s+q.z*c)*S)}
 dn(o,x,y,z){const c=Math.cos(this.a),s=Math.sin(this.a),S=this.S;return o.set(this.x+(x*c+z*s)*S,this.y+this.ky+y*S,this.z+(-x*s+z*c)*S)}
 ich(o,w){const c=Math.cos(this.a),s=Math.sin(this.a),S=this.S,dx=(w.x-this.x)/S,dz=(w.z-this.z)/S;return o.set(dx*c-dz*s,(w.y-this.y-this.ky)/S,dx*s+dz*c)}
 // harakat boshlash
 boshla(k,o={}){const h=typeof k==='string'?HAR[this.tur][k]:k;if(!h)throw Error('harakat yoʻq '+this.tur+' '+k);for(const c of this.nK)this.k0[c].copy(this.k[c]);this.fd=0;this.fD=o.f??h.f??.22;this.har=h;this.hk=h.nom||k;this.ht=o.t||0;this.hz=o.z||h.z||1;this.vi=0;this.vo=o.voq||h.voq||[];this.sil=o.sil??h.sil??0;return h}
 tugat(f=.35){if(!this.har)return;for(const c of this.nK)this.k0[c].copy(this.k[c]);this.fd=0;this.fD=f;this.har=null;this.hk=''}
 upd(dt){dt*=this.tez;this.t+=dt;const h=this.har;if(h){this.ht+=dt*this.hz;while(this.vi<this.vo.length&&this.vo[this.vi][0]<=this.ht){const f=this.vo[this.vi++][1];typeof f==='function'?f(this):this.voqea?.(f,this)}if(this.har===h&&this.ht>=h.T){if(h.ay)this.ht-=h.T;else if(!h.qol)this.tugat(h.chiq??.35)}}
  this.fd=Math.min(1,this.fd+dt/this.fD);this.qad1(dt);this.asos(dt);const H1=this.har;if(H1){const C=yig(H1);for(const k in C){const c=this.k[k];if(!c)continue;ol(C[k],this.ht,a1);if(H1.q?.includes(k))c.add(a1);else c.copy(a1)}}
  this.maxsus?.(dt,this);if(this.fd<1){const w=this.fd*this.fd*(3-2*this.fd);for(const k of this.nK)this.k[k].lerpVectors(this.k0[k],this.k[k],w)}
  this.sur();for(const q of this.oy)q.k0=0}
 /* --- qadam --- */
 qad1(dt){const t=this.t0,v=Math.hypot(this.vx,this.vz),B=this.tur==='bori',sp=Math.max(v,Math.abs(this.om)*t.R);this.sp=mx(this.sp||0,sp,1-Math.exp(-dt*9));let d=t.d,f,O=t.ol,g=0;
  if(B){g=this.gal=mx(this.gal||0,v>7?1:0,1-Math.exp(-dt*7));d=v>7?.36:v>3?.52:.64;f=v>7?1.75+.045*v:.85+.27*Math.min(7,sp);O=v>7?[0,.13,.52,.63]:[0,.5,.52,.02]}else f=t.f(sp);
  let uz=0,ha=0;for(const q of this.oy){this.uy(q,a1);uz=Math.max(uz,Math.hypot(a1.x-q.w.x,a1.z-q.w.z));if(q.sw)ha=1}
  const kerak=!this.osma&&(sp>.06||uz>(.22+.1*t.R)*this.S);if(kerak||ha)this.ph+=dt*Math.max(f,.9);this.yur=kerak;
  this.oy.forEach((q,i)=>{const u=fr(this.ph+O[i]),st=u<d;if(this.osma){q.sw=0;return}
   if(st){if(q.sw){q.sw=0;this.uy(q,a1,0);q.w.y=this.yerY(q.w.x,q.w.z)+q.y*this.S;this.qad?.(q,this)}}
   else{if(!q.sw){if(!kerak)return;q.sw=1;q.f.copy(q.w);q.af=q.a}const s=(u-d)/(1-d),T=d/Math.max(f,.9)*.5,e=s*s*(3-2*s);this.uy(q,a1,cl(this.om*T,-.6,.6));const k=v>.05?1:0;a1.x+=this.vx*T*k;a1.z+=this.vz*T*k;q.w.lerpVectors(q.f,a1,e);const y=mx(q.f.y,this.yerY(a1.x,a1.z)+q.y*this.S,e);q.w.y=y+t.h*this.S*Math.sin(Math.PI*Math.pow(s,.8))*(B?mx(.75,1,g):1)*(sp>.3?1:.55);q.a=q.af+bur(q.af,this.a+cl(this.om*T,-.6,.6))*e;q.s=s}})}
 /* --- tayanch holat: nafas, qadam tebranishi, qarash --- */
 asos(dt){const K=this.k,t=this.t,w=cl(this.sp/1.2),p=this.ph*TAU;for(const c of this.nK)K[c].set(...this.dK[c]);
  // qarash
  let gy=0,gp=0;if(this.qr){const c=Math.cos(this.a),s=Math.sin(this.a),dx=this.qr.x-this.x,dz=this.qr.z-this.z,X=dx*c-dz*s,Z=dx*s+dz*c,d=Math.hypot(X,Z);gy=cl(Math.atan2(X,Math.max(Z,.01*d)),-1,1);if(Z<0)gy*=.6;gp=cl(-Math.atan2((this.qr.y??this.y+1.2)-this.y-(this.t0.tik?4.7:this.tur==='bori'?3.4:1.4)*this.S,d),-.5,.75)}
  const e=1-Math.exp(-dt*5);this.qy=mx(this.qy,gy,e);this.qp=mx(this.qp,gp,e);const wy=this.wy=mx(this.wy||0,this.om,1-Math.exp(-dt*6));
  if(this.t0.tik){const og=this.t0.og,s=Math.sin(p-.55),c2=Math.cos(p*2-.5),n=Math.sin(t*1.25),n2=Math.sin(t*.8+1);K.tosp.set(-.20*og*s*w,-.10-.07*w-.07*w*c2+.025*n,.04*w);K.tos.set(.05*w,.10*s*w,.055*s*w*og);K.bel.set(.05+.02*n,-.08*s*w,-.04*s*w);K.kok.set(.06+.035*n+.04*w,-.13*s*w+.05*n2*(1-w),-.05*s*w+.02*n2);K.bosh.set(this.qp*.8+.03*Math.sin(t*1.25-.7)-.08,this.qy*.75,.05*n2);K.jag.set(.10+.05*Math.sin(t*1.25-.4)+this.ja,0,0);
   for(const [q,g,o] of[['O',-1,1],['C',1,-1]]){const h=K['h'+q];h.x+=g*(.10+.05*n);h.y+=.18+.05*n+.10*w*Math.abs(s);h.z+=.25+o*.85*s*w+.06*Math.sin(t*1.1+g);K['r'+q].set(-.25+o*-.3*s*w,g*-.15,0)}
   if(this.tur==='muz'){K.hO.x+=.35;K.hO.y+=.55;K.hO.z+=.35;K.rO.set(-.55-.2*s*w,.55,0)}}
  else if(this.tur==='bori'){const g=this.gal||0,n=Math.sin(t*1.7),s=Math.sin(p),c=Math.cos(p),c2=Math.cos(p*2);const tr=w*(1-g);K.tosp.set(.05*s*tr,-.06+.02*n-.05*tr*c2-.10*g+.22*g*Math.sin(p+1.1),0);K.tos.set(.03*tr*s-.20*g*Math.sin(p+.2)+.02*g,.05*s*tr,.04*s*tr);K.bel.set(.02*n+.24*g*Math.sin(p+.2-.5),-.05*s*tr,0);K.kok.set(.015*n+.20*g*Math.sin(p+.2-.9),-.05*s*tr,0);K.boy.set(-.04*n+.06*g-.10*g*s+.5*Math.max(0,this.qp)*.6,this.qy*.45,0);K.bosh.set(.03*n+this.qp*.55-.12*g+.10*g*Math.sin(p-.4),this.qy*.5,.05*Math.sin(t*.7));K.jag.set(.10+.07*Math.sin(t*3.4)+.12*g+this.ja,0,0);K.dum.set(-.12+.05*n+.20*g+.12*g*s,-wy*.22+.10*Math.sin(t*1.3)+.06*s*tr,-wy*.12+.06*Math.sin(t*1.3-.9))}
  else{const n=Math.sin(t*1.5),s=Math.sin(p),c2=Math.cos(p*2);K.tosp.set(.05*s*w,-.06+.04*n+.04*w*c2,0);K.tos.set(.02*n+.02*w*c2,0,.03*s*w);K.qor.set(.03*n,-wy*.10+.03*s*w,.02*s*w);K.jag.set(.12+.12*Math.sin(t*4.2)*Math.max(0,Math.sin(t*.7)),0,0);K.baO.set(.18+.14*Math.sin(t*1.1),0,0);K.baC.set(.18+.14*Math.sin(t*1.1+1.7),0,0);for(const [q,g] of[['O',-1],['C',1]]){const h=K['h'+q];h.x+=g*.12+.4*this.qy*.5;h.y+=.30+.08*Math.sin(t*1.5+g)-.06*c2*w;h.z+=.05+.14*g*s*w;K['r'+q].set(-.10+.06*n,g*-.22+this.qy*.35,g*.10)}K.nt.set(.28*Math.sin(t*.9)-wy*.35+this.qy*.8,4.55+.12*n,-.35+.16*Math.sin(t*1.3))}}
 /* --- suyaklarga oʻtkazish --- */
 fk(i){const p=this.h.ot[i];if(p<0){this.mq[i].copy(this.ql[i]);this.mp[i].copy(this.B[i].position);return}this.mp[i].copy(this.p0[i]).applyQuaternion(this.mq[p]).add(this.mp[p]);this.mq[i].multiplyQuaternions(this.mq[p],this.ql[i])}
 er(k,v){const i=this.i[k];this.ql[i].setFromEuler(e1.set(v.x,v.y,v.z,'YXZ'));this.fk(i)}
 yon(i,rd,rp,d,p){this.mq[i].setFromRotationMatrix(ram(M1,d,p).multiply(ram(M2,rd,rp).transpose()));const o=this.h.ot[i];this.ql[i].copy(this.mq[o]).invert().multiply(this.mq[i])}
 // ikki boʻgʻinli zanjir: A->B->C uchi t nuqtaga, egilish p tomonga
 ik(A,B,C,t,p){const a=this.i[A],b=this.i[B],c=this.i[C],o=this.h.ot[a],P=this.mp[a].copy(this.p0[a]).applyQuaternion(this.mq[o]).add(this.mp[o]),l1=this.p0[b].length(),l2=this.p0[c].length(),d=a2.copy(t).sub(P);let L=d.length()||1e-4;d.divideScalar(L);L=cl(L,Math.abs(l1-l2)+.03,(l1+l2)*.997);const x=cl((l1*l1+L*L-l2*l2)/(2*l1*L),-1,1),n=a3.copy(p).addScaledVector(d,-p.dot(d));if(n.lengthSq()<1e-6)n.set(0,0,1).addScaledVector(d,-d.z);n.normalize();
  const E=this.mp[b].copy(P).addScaledVector(d,l1*x).addScaledVector(n,l1*Math.sqrt(1-x*x)),F=this.mp[c].copy(P).addScaledVector(d,L),rp=this.pl[A];this.yon(a,this.p0[b],rp,a4.copy(E).sub(P),n);this.yon(b,this.p0[c],rp,a4.copy(F).sub(E),n)}
 tek(i,q){this.mq[i].copy(q);const o=this.h.ot[i];this.ql[i].copy(this.mq[o]).invert().multiply(q)}
 sur(){const K=this.k,I=this.i,B=this.B,r=B[0];r.position.copy(this.p0[0]).add(K.tosp);
  const oyL=(q,u,f)=>{this.ich(q.L,q.w);if(u){const w=cl(u.x);if(w>0){q.L.lerp(f,w);if(w>.5){this.dn(q.w,q.L.x,0,q.L.z);q.w.y=this.yerY(q.w.x,q.w.z)+q.y*this.S;q.a=this.a;q.sw=0}}}return q.L};
  if(this.t0.tik){for(const k of['tos','bel','kok','bosh'])this.er(k,K[k]);a1.set(cl(K.jag.x,-.05,1.1),0,0);this.er('jag',a1);
   if(I.eshO!==undefined){for(const s of['O','C']){const v=K['e'+s];this.er('esh'+s,v)}}else for(const k of['zkok','zbosh','zorqa']){this.ql[I[k]].identity();this.fk(I[k])}
   for(const q of this.oy){const s=q.k,t=oyL(q,K['u'+s],K['f'+s]);const da=bur(this.a,q.a),pi=q.sw?.75*Math.sin(Math.PI*q.s)*(q.s<.5?1:-.5):0;a5.set(Math.sin(da)*.9+(s==='O'?-.18:.18),0,1);this.ik('son'+s,'tiz'+s,'top'+s,t,a5);this.tek(I['top'+s],q1.setFromEuler(e1.set(pi,da,0,'YXZ')))}
   for(const s of['O','C']){this.ik('yel'+s,'tir'+s,'kaf'+s,K['h'+s],K['p'+s]);const v=K['r'+s];if(this.tur==='muz'&&s==='O')this.tek(I.kafO,q1.setFromEuler(e1.set(v.x,v.y,v.z,'YXZ')));else{this.ql[I['kaf'+s]].setFromEuler(e1.set(v.x,v.y,v.z,'YXZ'));this.fk(I['kaf'+s])}}
   if(I.bol!==undefined)this.er('bol',K.bol);for(const k in I)if(k[0]==='z'&&/^z(yel|tir|son)/.test(k)){this.ql[I[k]].identity();this.fk(I[k])}}
  else if(this.tur==='bori'){for(const k of['tos','bel','kok','boy','bosh'])this.er(k,K[k]);a1.set(cl(K.jag.x,-.02,1.0),0,0);this.er('jag',a1);const d=K.dum;for(let i=0;i<5;i++){a1.set(d.x*(i?.55:1)+.05*Math.sin(this.t*1.6-i*.7),d.y*(1+i*.12)+.04*Math.sin(this.t*1.3-i*.8),d.z*.3);this.er('dm'+i,a1)}
   for(const q of this.oy){const s=q.k[1],f=q.k[0]==='o',t=oyL(q,K['u'+q.k],K['f'+q.k]),pa=f?['oy','ob','oc','op']:['ky','kb','kc','kp'],c=I[pa[2]+s],e=I[pa[3]+s],sw=q.sw?Math.sin(Math.PI*q.s):0,oz=K['u'+q.k].x,A=f?.95*sw+.9*oz:.55*sw+.5*oz;
    // bilak/toʻpiq: yerdan koʻtarilganda egiladi
    a4.copy(this.p0[e]).negate().applyAxisAngle(Xo,(f?1:-1)*A*(f?1:.6));const C=a5.copy(t).add(a4);this.ik(pa[0]+s,pa[1]+s,pa[2]+s,V(C.x,C.y,C.z),f?Zk:Zo);this.yon(c,this.p0[e],this.pl[pa[0]+s],a4.copy(t).sub(this.mp[c]),f?Zk:Zo);this.mp[e].copy(t);this.tek(e,q1.setFromEuler(e1.set(f?A*.8:A*.6,bur(this.a,q.a),0,'YXZ')))}}
  else{this.er('tana',K.tos);for(const s of['O','C']){a1.set(0,(s==='O'?-1:1)*cl(K.jag.x,0,.8),0);this.er('jag'+s,a1)}for(let i=0;i<6;i++){a1.copy(K.qor).multiplyScalar(.45);this.er('q'+i,a1)}
   this.dumI(K.nt);for(const s of['O','C']){const g=s==='O'?-1:1;this.ik('el'+s,'bl'+s,'qi'+s,K['h'+s],a5.set(g*.8,.75,-.2));const v=K['r'+s];this.tek(I['qi'+s],q1.setFromEuler(e1.set(v.x+K.tos.x,v.y,v.z,'YXZ')));a1.set(0,-g*cl(K['ba'+s].x,-.12,.95),0);this.er('ba'+s,a1)}
   const uf=K.uf.x;for(const q of this.oy){const s=q.k,g=s[0]==='O'?-1:1,j=+s[1],p=LG[j];this.ich(q.L,q.w);if(uf>0){a1.set(p[0]*g,p[1]+K.uf.y,p[2]);a1.y+=K.uf.z*Math.sin(this.t*17+j*1.9+g);a1.sub(r.userData.p0).applyQuaternion(this.mq[0]).add(r.position);q.L.lerp(a1,cl(uf));if(uf>.5){this.dn(q.w,q.L.x,0,q.L.z);q.w.y=this.yerY(q.w.x,q.w.z)+q.y*this.S;q.sw=0;q.a=this.a}}
    const c=I['oc'+s],t=q.L,ev=a4.set(g*p[0]-this.rp[c].x,p[1]-this.rp[c].y,p[2]-this.rp[c].z).clone(),C=t.clone().sub(ev);this.ik('oa'+s,'ob'+s,'oc'+s,C,Yo);this.yon(c,ev,this.pl['oa'+s],a4.copy(t).sub(this.mp[c]),Yo)}}
  for(let i=0;i<B.length;i++)B[i].quaternion.copy(this.ql[i]);this.g.position.set(this.x,this.y+this.ky,this.z);this.g.rotation.y=this.a}
 // dum: olti boʻgʻinli zanjir, uchi (nish) t nuqtaga
 dumI(t){const L=this.dz||=['d0','d1','d2','d3','d4','nish'].map(k=>this.i[k]),n=6,P=this.dp||=[...Array(7)].map(()=>V()),l=[1,2,3,4,5].map(i=>this.p0[L[i]].length());l.push(.75);const o=this.h.ot[L[0]],b=a1.copy(this.p0[L[0]]).applyQuaternion(this.mq[o]).add(this.mp[o]),lf=this.dl?.45:1;const f=cl((t.z+3)/7);
  // boshlangʻich yoy: orqadan tepaga, keyin oldinga
  P[0].copy(b);const sum=l.reduce((a,c)=>a+c),d=a2.copy(t).sub(b),R1=Math.min(d.length(),sum*.985);d.setLength(R1);const uchi=a3.copy(b).add(d),kt=Math.sqrt(Math.max(0,sum*sum-R1*R1))*.50;for(let i=1;i<=n;i++){let s=0;for(let j=0;j<i;j++)s+=l[j];const u=s/sum;P[i].copy(b).lerp(uchi,u);P[i].y+=Math.sin(Math.PI*u)*kt*.95;P[i].z-=Math.sin(Math.PI*Math.min(1,u*1.25))*kt*.62;}
  for(let k=0;k<14;k++){P[n].copy(uchi);for(let i=n-1;i>=0;i--){a4.copy(P[i]).sub(P[i+1]).setLength(l[i]);P[i].copy(P[i+1]).add(a4)}P[0].copy(b);for(let i=1;i<=n;i++){a4.copy(P[i]).sub(P[i-1]).setLength(l[i-1]);P[i].copy(P[i-1]).add(a4)}}
  const yn=a5.set(Math.cos(Math.atan2(d.x,Math.max(.6,Math.abs(d.z)))),0,-Math.sin(Math.atan2(d.x,Math.max(.6,Math.abs(d.z)))));for(let i=0;i<n;i++){const j=L[i];this.mp[j].copy(P[i]);const rd=i<5?this.p0[L[i+1]]:Nv;this.yon(j,rd,Xo,a4.copy(P[i+1]).sub(P[i]),yn)}}
 // nish uchi / jagʻ / qoʻl uchi dunyodagi joyi
 nuqta(k,o=V(),x=0,y=0,z=0){const i=this.i[k];o.set(x,y,z).applyQuaternion(this.mq[i]).add(this.mp[i]);return this.dn(o,o.x,o.y,o.z)}
}
const Xo=V(1,0,0),Yo=V(0,1,0),Zo=V(0,0,1),Zk=V(0,0,-1),Nv=V(0,-.27,.70);
export {yig,ol,bur};
