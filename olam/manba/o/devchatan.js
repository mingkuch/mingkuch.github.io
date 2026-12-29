// Devchalar: tana, suyak va harakat (odam kliplari ularning kalta-katta tanasiga moslanadi, oyogʻi yerda turadi)
import {T,V,TAU,cl,mx,ss,U} from './core.js';import {AN} from './odam.js';import {JonTan} from './jontan.js';
const Q=T.Quaternion,XR={hips:'tos',spine:'bel',chest:'kok',upperChest:'kok2',neck:'boy',head:'bosh'};for(const [a,b] of[['Shoulder','yel'],['UpperArm','qol'],['LowerArm','bil'],['Hand','pan'],['UpperLeg','son'],['LowerLeg','tiz'],['Foot','tov'],['Toes','bar']]){XR['left'+a]=b+'C';XR['right'+a]=b+'O'}
const v1=V(),v2=V(),v3=V(),v4=V(),v5=V(),q1=new Q(),q2=new Q(),q3=new Q(),m1=new T.Matrix4(),e1=new T.Euler();
function olin(k,t,o){const c=AN.m.clips[k];if(!c)throw Error('klip yoʻq '+k);const d=AN.d,st=AN.st,n=AN.m.bones.length,x=cl(t)*(c.n-1),i=Math.min(c.n-2,x|0),f=x-i,a=c.at+i*st,b=a+st;for(let j=0;j<n;j++){const p=j*4;let s=0;for(let q=0;q<4;q++)s+=d[a+p+q]*d[b+p+q];s=s<0?-1:1;let l=0;for(let q=0;q<4;q++){const v=mx(d[a+p+q],s*d[b+p+q],f);o[p+q]=v;l+=v*v}l=1/Math.sqrt(l);for(let q=0;q<4;q++)o[p+q]*=l}for(let q=0;q<3;q++)o[n*4+q]=mx(d[a+n*4+q],d[b+n*4+q],f)/1e4;return o}
function qor(a,b,t,o){const n=AN.m.bones.length;for(let j=0;j<n;j++){const i=j*4,s=a[i]*b[i]+a[i+1]*b[i+1]+a[i+2]*b[i+2]+a[i+3]*b[i+3]<0?-1:1;let l=0;for(let q=0;q<4;q++){const v=mx(a[i+q],s*b[i+q],t);o[i+q]=v;l+=v*v}l=1/Math.sqrt(l);for(let q=0;q<4;q++)o[i+q]*=l}for(let q=n*4;q<n*4+3;q++)o[q]=mx(a[q],b[q],t);return o}
const HIP=.80;
export class Devcha extends JonTan{
 constructor(D,o={}){super(D,'dev',o);const m=this.h.m,N=AN.st;this.tur='dc';this.i={};this.h.sn.forEach((k,i)=>this.i[k]=i);this.rp=this.h.sp.map(p=>V(...p));this.J={S:this.S};this.pj=m.pj;this.kat=m.kat;this.lo=m.hip/HIP;this.tepa=m.tepa*this.S;
  this.par=AN.m.bones.map(k=>this.b[XR[k]]);this.pose=new Float32Array(N);this.from=new Float32Array(N);this.tA=new Float32Array(N);this.tB=new Float32Array(N);this.t=0;this.k='';this.w=1;this.fd=.2;this.lp=1;this.rate=1;this.it=Math.random();this.ph=Math.random();
  this.x=this.z=this.y=this.a=0;this.v=0;this.ja=0;this.jt=0;this.yum=0;this.blk=1+Math.random()*3;this.qr=null;this.lw=0;this.ly=this.lp_=0;this.uch=0;this.et=0;this.ev=0;this.ql=[0,0];this.kyo=0;this.wy=this.wk=this.wq=0;this.ny=V(0,0,1);this.sil=0;this.ik=null;this.yk=0;this.egx=this.egz=this.zx=this.zz=0;this.dr=0;this.yerY=()=>0;
  this.nq=['tovO','tovC','barO','barC','tizO','tizC','tos','bosh','panO','panC','kok2'].map(k=>[this.b[k],{tov:this.rp[this.i.tovO].y,bar:this.rp[this.i.barO].y,tiz:.085*m.pj,tos:.20*(m.kat?1.7:1),bos:.10,pan:.085*m.pj,kok:.20*(m.kat?1.8:1)}[k.slice(0,3)]]);for(const k of['oq','bomb'])if(this.b[k])this.b[k].scale.setScalar(k==='oq'?.001:1)}
 joyla(x,z,a,y){this.x=x;this.z=z;this.a=a;this.y=y??this.yerY(x,z)}
 bos(k,{fade=.16,loop=0,rate=1,t=0,oxir=null}={}){this.from.set(this.pose);this.w=0;this.fd=fade;this.k=k;this.t=t;this.lp=loop;this.rate=rate;this.oxir=oxir}
 yur(sp){if(this.k!=='loco'){this.from.set(this.pose);this.w=0;this.fd=.2;this.k='loco'}this.sp=sp}
 get dur(){return AN.m.clips[this.k]?.d||1}
 get tugadi(){return this.k!=='loco'&&!this.lp&&this.t>=this.dur}
 burW(b,q){b.parent.getWorldQuaternion(q3);b.quaternion.premultiply(q2.copy(q3).invert().multiply(q).multiply(q3));b.updateMatrixWorld(true)}
 egil(n,ax,a){this.burW(this.b[n],q1.setFromAxisAngle(ax,a))}
 // panjani P nuqtadagi dastaga qoʻyish: h dasta oʻqi (bosh barmoq tomonga), f barmoqlar yoʻnalishi (dunyoda)
 ushla(s,P,h,f,pol,w=1){if(w<.01)return;const o=s==='C'?1:-1,U_=this.b['qol'+s],L=this.b['bil'+s],Hn=this.b['pan'+s],S=this.S,A=U_.getWorldPosition(v1.clone()),z=h.clone().normalize(),x=f.clone().addScaledVector(z,-f.dot(z)).normalize().multiplyScalar(o),y=z.clone().cross(x),c=P.clone().addScaledVector(x,-o*.125*this.pj*S).addScaledVector(y,.035*this.pj*S),E=L.getWorldPosition(V()),C=Hn.getWorldPosition(V()),t=C.clone().lerp(c,w),l1=E.distanceTo(A),l2=C.distanceTo(E),dr=t.clone().sub(A);let d=dr.length();dr.divideScalar(d||1);d=cl(d,Math.abs(l1-l2)+.01,(l1+l2)*.998);t.copy(A).addScaledVector(dr,d);const cu=E.clone().sub(A);cu.addScaledVector(dr,-cu.dot(dr)).normalize();const p=pol.clone();p.addScaledVector(dr,-p.dot(dr)).normalize();cu.lerp(p,w);cu.addScaledVector(dr,-cu.dot(dr)).normalize();const ca=cl((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1),e=A.clone().addScaledVector(dr,l1*ca).addScaledVector(cu,l1*Math.sqrt(1-ca*ca));
  this.burW(U_,q1.setFromUnitVectors(E.sub(A).normalize(),e.clone().sub(A).normalize()));const E2=L.getWorldPosition(V()),C2=Hn.getWorldPosition(V());this.burW(L,q1.setFromUnitVectors(C2.sub(E2).normalize(),t.clone().sub(E2).normalize()));m1.makeBasis(x,y,z);const wq=new Q().setFromRotationMatrix(m1);L.getWorldQuaternion(q3);Hn.quaternion.slerp(q3.invert().multiply(wq),w);Hn.updateMatrixWorld(true)}
 zarb(fx,fz,k=1){this.zx+=fx*k;this.zz+=fz*k}
 upd(dt,toliq=1){this.t+=dt*this.rate;const P=this.tA;
  if(this.k==='loco'){const n=this.lo*this.S*HIP/.8,s=this.sp/n,L=[['idle',0],['walk',1.05],['jog',3.6],['run',7]];let i=0;while(i<2&&s>L[i+1][1])i++;const a=L[i],b=L[i+1],f=cl((s-a[1])/(b[1]-a[1])),da=AN.m.clips[a[0]].d,db=AN.m.clips[b[0]].d;if(!i){this.it=(this.it+dt/da)%1;this.ph=(this.ph+dt/db*Math.max(.55,s/1.05))%1;olin('idle',this.it,this.tA);olin('walk',this.ph,this.tB)}else{const o=s>7?s/7:1;this.ph=(this.ph+dt*mx(1/da*Math.min(s,b[1])/a[1],1/db*Math.min(s,b[1])/b[1],f)*o)%1;olin(a[0],this.ph,this.tA);olin(b[0],this.ph,this.tB)}qor(this.tA,this.tB,f,this.tA)}
  else if(this.k){const d=this.dur;let t=this.t/d;t=this.lp?t%1:cl(t);olin(this.k,t,P)}
  if(this.w<1){this.w=Math.min(1,this.w+dt/this.fd);const e=this.w*this.w*(3-2*this.w);qor(this.from,P,e,this.pose)}else this.pose.set(P);
  this.zx*=Math.pow(.004,dt);this.zz*=Math.pow(.004,dt);if(!toliq&&!this.kq0)return;this.kq0=0;
  const p=this.pose,n=this.par.length,g=this.g,B=this.b,S=this.S;for(let j=0;j<n;j++){const b=this.par[j];if(b)b.quaternion.set(-p[j*4],p[j*4+1],-p[j*4+2],p[j*4+3])}const h0=this.rp[this.i.tos];B.tos.position.set(-p[n*4]*this.lo*.6,h0.y+p[n*4+1]*this.lo,-p[n*4+2]*this.lo*.6);
  g.position.set(this.x,this.y,this.z);g.rotation.set(0,this.a,0);
  // katta bosh oldinga egiladi, tana tebranadi
  if(this.kat){B.bel.quaternion.premultiply(q1.setFromAxisAngle(v1.set(1,0,0),.10));B.boy.quaternion.premultiply(q1.setFromAxisAngle(v1.set(1,0,0),-.10))}
  // zarbadan silkinish
  if(Math.abs(this.zx)+Math.abs(this.zz)>.01){const c=Math.cos(this.a),s=Math.sin(this.a),X=this.zx*c-this.zz*s,Z=this.zx*s+this.zz*c;B.bel.quaternion.premultiply(q1.setFromEuler(e1.set(Z*.22,0,-X*.22)));B.bosh.quaternion.premultiply(q1.setFromEuler(e1.set(Z*.30,0,-X*.30)))}
  this.ust?.(dt,this);
  // kamonchi yonboshlab turadi, qalqonchi yelkasini oldinga beradi
  if(this.wy>.01){const w=this.wy;B.bel.quaternion.premultiply(q1.setFromEuler(e1.set(0,-.42*w,0)));B.kok.quaternion.premultiply(q1.setFromEuler(e1.set(0,-.42*w,0)));B.boy.quaternion.premultiply(q1.setFromEuler(e1.set(0,.62*w,0)))}else if(this.wq>.01)B.kok.quaternion.premultiply(q1.setFromEuler(e1.set(.10*this.wq,-.28*this.wq,0)));
  // nazar
  const lt=this.qr&&!this.yum?1:0;this.lw+=(lt-this.lw)*cl(dt*6);if(this.qr){const dx=this.qr.x-this.x,dz=this.qr.z-this.z,ya=cl(((Math.atan2(dx,dz)-this.a+Math.PI*3)%TAU+TAU)%TAU-Math.PI,-1.15,1.15),pt=cl(-Math.atan2(this.qr.y-this.y-this.tepa*.85,Math.hypot(dx,dz)),-.6,.6);this.ly+=(ya-this.ly)*cl(dt*8);this.lp_+=(pt-this.lp_)*cl(dt*8)}if(this.lw>.01){B.bosh.quaternion.premultiply(q1.setFromEuler(e1.set(this.lp_*this.lw*.8,this.ly*this.lw*.62,0,'YXZ')));B.boy.quaternion.premultiply(q1.setFromEuler(e1.set(0,this.ly*this.lw*.30,0)))}
  // eng past nuqta yerda
  g.updateMatrixWorld(true);let y0=9;for(const [b,r] of this.nq){const y=(b.matrixWorld.elements[13]-this.y)/S-r;if(y<y0)y0=y}const ky=-y0;this.yk+=(ky-this.yk)*(this.yk===0?1:cl(dt*22));g.position.y=this.y+(Math.max(this.yk,ky-.03)+this.kyo)*S+this.uch;
  if(this.egx||this.egz){g.rotation.set(this.egx,this.a,this.egz,'YXZ')}g.updateMatrixWorld(true);if(this.wy>.01)this.yoyPoz();else if(this.wq>.01)this.qalqonPoz();this.ik?.(this,dt);
  // jagʻ, koʻz, quloq, etak, dum
  this.jt+=(this.ja-this.jt)*cl(dt*16);B.jag.quaternion.setFromAxisAngle(v1.set(1,0,0),this.jt*.62);this.blk-=dt;if(this.blk<-.14)this.blk=1.4+Math.random()*4;const yo=Math.max(this.yum,this.blk<0?Math.sin(cl(-this.blk/.14)*Math.PI):0),ks=mx(1,.10,yo);B.kozO.scale.set(1,ks,1);B.kozC.scale.set(1,ks,1);
  const t=U.t.value+this.ph0(),qv=this.v>2?.35:0;for(const [s,o,i] of[['O',-1,0],['C',1,1]]){const e=Math.sin(t*1.7+i*2)*.05+(Math.sin(t*.63+i*3.1)>.93?Math.sin(t*26)*.16:0);this.ql[i]+=((this.yum?.45:qv+this.jt*.25)-this.ql[i])*cl(dt*8);B['qul'+s].quaternion.setFromEuler(e1.set(-this.ql[i]*.2,o*this.ql[i]*.9,o*(-this.ql[i]*.55+e)))}
  const f=Math.max(0,...['O','C'].map(s=>{const q=B['son'+s].quaternion;return-2*Math.atan2(q.x,q.w)})),et=Math.min(1.5,f*.80);this.ev+=((et-this.et)*160-this.ev*15)*Math.min(dt,.033);this.et+=this.ev*Math.min(dt,.033);if(!(Math.abs(this.et)<3))this.et=this.ev=0;B.etak.quaternion.setFromAxisAngle(v1.set(1,0,0),-Math.max(this.et,et*.82));B.dum.quaternion.setFromEuler(e1.set(Math.sin(t*2.3)*.1,Math.sin(t*(this.v>1?9:3.1))*.45,0));g.updateMatrixWorld(true)}
 ph0(){return this._p0??=Math.random()*20}
 // yoy koʻtarish: wy — vazni, wk — tortish 0..1, ny — oʻq yoʻnalishi (dunyoda)
 yoyPoz(){const S=this.S,w=this.wy,k=this.wk,F=this.ny,U_=v4.set(0,1,0).addScaledVector(F,-F.y).normalize().clone(),C=this.b.qolC.getWorldPosition(V()),L=this.b.bilC.getWorldPosition(V()).distanceTo(C)+this.b.panC.getWorldPosition(V()).distanceTo(this.b.bilC.getWorldPosition(V())),P=C.clone().addScaledVector(F,L*.93+.10*S).addScaledVector(U_,.06*S),y=V(Math.cos(this.a),0,-Math.sin(this.a));this.ushla('C',P,U_,F,y.clone().multiplyScalar(.6).add(V(0,-1,0)),w);const q=P.clone().addScaledVector(F,-(.225+.50*k)*S*1.0);this.ushla('O',q,U_,F,y.clone().multiplyScalar(-1).add(V(0,.35,0)),w*cl(k*4+(this.wt||0)));this.g.updateMatrixWorld(true)}
 // qalqonni koʻkrak oldida tutish
 qalqonPoz(){const S=this.S,c=Math.cos(this.a),s=Math.sin(this.a),n=(x,y,z)=>V(x*c+z*s,y,-x*s+z*c),K=this.b.kok2.getWorldPosition(V());this.ushla('C',K.clone().add(n(.10,.02,.46).multiplyScalar(S)),V(0,1,0).addScaledVector(n(0,0,1),.06),n(-1,0,.12),n(1,-.5,.2),this.wq);this.g.updateMatrixWorld(true)}
 // kamon: tortish 0..1, oʻq bormi
 kamon(k,oq){const b=this.b;if(!b.yoy)return;const n0=this.rp[this.i.oq],X=-k*.50;b.oq.position.copy(b.oq.userData.p0).setX(b.oq.userData.p0.x+X);b.oq.scale.setScalar(oq?1:.001);for(const [s,g] of[['ipO',-1],['ipC',1]]){const e=b[s],l=.655;v1.set(X,0,-g*l);const L=v1.length();e.quaternion.setFromUnitVectors(v2.set(0,0,-g),v1.normalize());e.scale.set(1,1,L/l)}b.yoy.updateMatrixWorld(true)}
}
