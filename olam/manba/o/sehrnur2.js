// Sirli jutsular koʻrinishi: kaftdagi shar va burgʻi, yogʻoch qoʻllar, yorugʻ qilichlar, yulduzli makon
import {T,V,TAU,cl,mx,ss,scene,U,mat} from './core.js';
const NQ=`float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1.,0.,0.)),f.x),mix(h3(i+vec3(0.,1.,0.)),h3(i+vec3(1.,1.,0.)),f.x),f.y),mix(mix(h3(i+vec3(0.,0.,1.)),h3(i+vec3(1.,0.,1.)),f.x),mix(h3(i+vec3(0.,1.,1.)),h3(i+1.),f.x),f.y),f.z);}float f3(vec3 p){return n3(p)*.55+n3(p*2.1+5.)*.29+n3(p*4.3+9.)*.16;}`;
const QO={transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor};
const mesh=(g,o,r=8)=>{const m=new T.Mesh(g,new T.ShaderMaterial({...QO,...o}));m.frustumCulled=false;m.renderOrder=r;return m};
/* --- kaftda aylanadigan shar: toʻrt qavat ip har tomonga aylanadi, oʻrtasi oppoq --- */
export class KaftShar{constructor(){const u=this.u={T:U.t,op:{value:0},k:{value:0},yo:{value:1}};
 this.g=mesh(new T.PlaneGeometry(2,2),{uniforms:u,vertexShader:'uniform float yo;varying vec2 q;void main(){q=position.xy;vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);float s=length(modelMatrix[0].xyz);c.xy+=position.xy*s;gl_Position=projectionMatrix*c;vec4 e=projectionMatrix*vec4(c.xy,c.z+s*.34*yo,1.);gl_Position.z=e.z/e.w*gl_Position.w;}',
 fragmentShader:NQ+`uniform float T,op,k;varying vec2 q;void main(){float r=length(q)/.40;if(r>2.5)discard;float z=sqrt(max(0.,1.-r*r)),an=atan(q.y,q.x);vec3 d=vec3(q/.40,z);float s=0.,w=0.;
  for(int i=0;i<5;i++){float f=float(i),b=f*1.13+.3,a=T*(11.+f*3.2)*(mod(f,2.)<.5?1.:-1.),cb=cos(b),sb=sin(b),ca=cos(a),sa=sin(a);vec3 e=vec3(d.x*cb-d.y*sb,d.x*sb+d.y*cb,d.z);e=vec3(e.x*ca+e.z*sa,e.y,-e.x*sa+e.z*ca);float la=atan(e.z,e.x),v=sin(la*(2.+mod(f,2.))+e.y*(6.+f*2.2)+n3(e*3.2+f*7.)*3.4);s=max(s,smoothstep(.76,.98,v)*(1.-.10*f));w+=smoothstep(-.1,1.,v)*.2;}
  vec3 A=vec3(.008,.07,.46),B=vec3(.04,.34,1.12),C=vec3(.62,1.25,1.60);float ic=smoothstep(1.02,.95,r),yd=exp(-r*r*15.);vec3 c=mix(A,B,clamp(w*1.05,0.,1.));c=mix(c,C,s*.92);c+=vec3(1.3,1.5,1.6)*yd*.9;float hx=pow(1.-z,2.6);c=mix(c,vec3(.25,.85,1.6),hx*.8);c=mix(c,vec3(.01,.06,.34),smoothstep(.90,.985,r)*smoothstep(1.03,.985,r)*.85);
  // tashqariga sachragan iplar va shuʼla
  float h=max(0.,r-1.),sp=sin(an*3.+r*7.-T*31.+n3(vec3(q*4.,T*3.))*2.),t=smoothstep(.86,1.,sp)*exp(-h*2.6)*step(1.,r)*.9,g=exp(-h*3.4)*.55+exp(-h*1.3)*.16;g*=smoothstep(2.5,1.5,r)*(1.-ic);vec3 o=c*ic+(vec3(.06,.36,1.2)*g+vec3(.4,1.1,1.8)*t)*(1.-ic);float al=ic*(.86+.12*s)+(1.-ic)*(g*.22+t*.5);o*=op*(1.-k);al*=op*(1.-k);if(max(max(o.r,o.g),max(o.b,al))<.006)discard;gl_FragColor=vec4(o,al);}`},10);this.g.visible=false;scene.add(this.g)}
 qoy(p,R,op=1){this.g.visible=true;this.g.position.copy(p);this.g.scale.setScalar(R/.40);this.u.op.value=op}
 yoq(){this.g.visible=false}}
/* --- burgʻi: urilgan tomonga otiladigan buralma nur (konus) --- */
export class Burgi{constructor(){const u=this.u={T:U.t,op:{value:0},k:{value:0},b:{value:0}};const g=new T.CylinderGeometry(1,.14,1,40,18,true).translate(0,.5,0).rotateX(Math.PI/2);
 this.g=mesh(g,{side:T.DoubleSide,uniforms:u,vertexShader:NQ+'uniform float T,b;varying vec3 q;varying vec2 v;void main(){vec3 p=position;float a=atan(p.y,p.x),r=length(p.xy);r*=1.+.16*sin(a*3.+p.z*9.-T*30.)+.10*(n3(vec3(p.xy*3.,p.z*5.-T*6.))-.5);p.xy=vec2(cos(a),sin(a))*r;p.z*=b;v=vec2(a,position.z);q=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
 fragmentShader:NQ+`uniform float T,op,k;varying vec3 q;varying vec2 v;void main(){float n=n3(vec3(cos(v.x)*2.,sin(v.x)*2.,v.y*4.-T*7.)),s=sin(v.x*3.+v.y*13.-T*38.+n*3.),s2=sin(v.x*2.+v.y*24.-T*52.+n*2.);float f=.14+.62*smoothstep(.30,1.,s)+.42*smoothstep(.62,1.,s2)+.18*n;f*=smoothstep(1.,.45,v.y+n*.18)*smoothstep(0.,.05,v.y);f=f*(1.-k)-k*.25;float A=clamp(f,0.,1.)*op;if(A<.012)discard;vec3 c=mix(mix(vec3(.02,.16,.72),vec3(.16,.72,1.6),smoothstep(.1,.5,f)),vec3(1.25,1.8,2.1),smoothstep(.5,1.,f));gl_FragColor=vec4(c*A,A*.80);}`},9);this.g.visible=false;scene.add(this.g)}
 qoy(p,a,L,R,op,k=0){const g=this.g;g.visible=true;g.position.copy(p);g.rotation.set(0,a,0);g.scale.set(R,R,L);this.u.b.value=1;this.u.op.value=op;this.u.k.value=k}
 yoq(){this.g.visible=false}}
/* --- yogʻoch qoʻl: ildizlardan oʻralgan bilak, kaft va besh barmoq. k=0 ochiq, k=1 musht --- */
const qolQur=s=>{// s: 1 oʻng, -1 chap. +y yuqoriga (barmoqlar), +z kaft ichi tomoni
 const V_=[],U_=[],I=[],K=[];// V_: {f:barmoq yoki -1, s:0..1, u,v: yon siljish, b,d,L}
 const nay=(yo,rad,n,m,bur,f=-1,o={})=>{const o0=V_.length;for(let i=0;i<=n;i++){const t=i/n,c=yo(t),r=rad(t);for(let j=0;j<=m;j++){const a=j/m*TAU,g=1+.10*Math.sin(a*3+t*bur)+.06*Math.sin(a*7-t*bur*1.7);V_.push({f,t,c,r:r*g,a,o});U_.push(j/m*2,t*(o.uz||2.2));K.push(o.ko??0)}}for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=o0+i*(m+1)+j,b=a+m+1;I.push(a,a+1,b,b,a+1,b+1)}};
 // bilak: oʻrtada tana, atrofida toʻrtta oʻralgan ildiz
 nay(t=>V(.10*Math.sin(t*2.2)*s,-3.2+3.3*t,-.10+.10*t),t=>mx(.62,.33,Math.pow(t,.7)),16,12,5,-1,{uz:3});
 for(let k=0;k<5;k++){const f=k*TAU/5;nay(t=>{const a=f+t*4.2,r=mx(.62,.34,Math.pow(t,.7));return V(.10*Math.sin(t*2.2)*s+Math.cos(a)*r,-3.2+3.35*t,-.10+.10*t+Math.sin(a)*r)},t=>mx(.24,.11,t),22,7,9,-1,{uz:5,ko:.35})}
 // kaft
 nay(t=>V(0,mx(-.05,1.10,t),.02*Math.sin(t*3)),t=>[.34,.50,.58,.60,.55,.36][Math.round(t*5)]||.4,5,14,2,-1,{yas:.52,uz:1.4});
 for(let k=0;k<4;k++)nay(t=>V((k-1.5)*.27*(.7+.3*t),mx(-.1,1.12,t),-.20-.04*Math.sin(t*3)),t=>.13*(1-.25*Math.abs(t-.5)),8,7,6,-1,{uz:2.4,ko:.35});
 // barmoqlar: asos, yoʻnalish, uzunlik, yoʻgʻonlik
 const B=[[V(-.42*s,1.02,0),V(-.13*s,1,0),1.05,.150],[V(-.15*s,1.12,0),V(-.03*s,1,0),1.22,.158],[V(.13*s,1.10,0),V(.05*s,1,0),1.14,.150],[V(.39*s,1.0,0),V(.16*s,1,0),.90,.130],[V(-.46*s,.34,.06),V(-.74*s,.62,.30),1.02,.175]];
 B.forEach(([b,d,L,r],f)=>{d.normalize();nay(()=>V(),t=>r*(1+.20*Math.pow(Math.abs(Math.cos(t*Math.PI*3)),6))*(1-.30*t)*(t>.92?Math.sqrt(Math.max(.02,(1-t)/.08)):1),20,9,7,f,{b,d,L,uz:2});nay(()=>V(),t=>.055*(1-.5*t)*(t>.9?(1-t)*10:1),20,5,3,f,{b,d,L:L*.96,uz:4,bur:3.4,yo:r*.92,ko:.35})});
 const g=new T.BufferGeometry(),P=new Float32Array(V_.length*3);g.setAttribute('position',new T.BufferAttribute(P,3).setUsage(T.DynamicDrawUsage));g.setAttribute('uv',new T.Float32BufferAttribute(U_,2));g.setAttribute('kz',new T.Float32BufferAttribute(K,1));g.setIndex(I);
 const n=V(),t=V(),y=V(),q=V(),X=V();
 g.eg=k=>{for(let i=0;i<V_.length;i++){const v=V_[i];if(v.f<0){if(g.t0)continue;const e=v.r;q.set(Math.cos(v.a)*e,0,Math.sin(v.a)*e*(v.o.yas||1)).add(v.c)}
   else{const th=v.f===4,{b,d,L}=v.o,mxk=th?1.55:2.95,Q=Math.max(.001,mx(.12,mxk,k)),z=v.t;n.set(th?.55*s:0,0,1);n.addScaledVector(d,-n.dot(d)).normalize();X.crossVectors(d,n).normalize();const A=Q*z;q.copy(b).addScaledVector(d,Math.sin(A)/Q*L).addScaledVector(n,(1-Math.cos(A))/Q*L);y.copy(n).multiplyScalar(Math.cos(A)).addScaledVector(d,-Math.sin(A));const a=v.o.bur?v.o.bur*z*2+v.f:0,c1=v.o.yo?Math.cos(a)*v.o.yo*(1-.3*z):0,c2=v.o.yo?Math.sin(a)*v.o.yo*(1-.3*z):0;q.addScaledVector(X,Math.cos(v.a)*v.r+c1).addScaledVector(y,Math.sin(v.a)*v.r+c2)}
   P[i*3]=q.x;P[i*3+1]=q.y;P[i*3+2]=q.z}g.t0=1;g.attributes.position.needsUpdate=true;g.computeVertexNormals()};g.eg(0);return g};
export class YogQol{constructor(tx){const u=this.u={gu:{value:0},yq:{value:0}};const m=mat({map:tx,side:T.DoubleSide},{key:'yql',rim:.7,u,vp:'attribute float kz;varying float vK;varying vec3 vO;',vb:'vK=kz;vO=position;',fp:NQ+'varying float vK;varying vec3 vO;uniform float gu,yq;',fd:'vec3 tx_=texture2D(map,vMapUv).rgb;float n_=f3(vO*3.4);float o_=n_*.7+h3(floor(vO*9.))*.3;if(o_<yq*1.1)discard;diffuseColor.rgb=mix(tx_*vec3(3.0,2.05,1.35)+vec3(.035,.018,.008),tx_*vec3(2.0,1.25,.75)+vec3(.02,.009,.004),vK*2.)*(.62+.6*n_);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.36,.07)*(.6+n_),smoothstep(.52,.66,f3(vO*1.7+3.))*.75);',fe:'outgoingLight+=vec3(1.5,.55,.85)*smoothstep(.10,.0,o_-yq*1.1)*step(.01,yq)+vec3(.30,.95,.25)*gu*smoothstep(.62,.72,n_)*1.2;'});
 this.L=[-1,1].map(s=>{const g=qolQur(s),q=new T.Mesh(g,m);q.castShadow=true;q.receiveShadow=true;q.frustumCulled=false;q.visible=false;const G=new T.Group();G.add(q);G.visible=false;scene.add(G);return{G,q,g,s,k:-1}})}
 // q: 0 yoki 1; (x,y,z) — oʻrta nuqta, a — burilish; o — koʻtarilish 0..1, e — bir-biriga egilish, k — musht
 qoy(i,x,y,z,a,S,o,e,k,ya=1){const q=this.L[i],s=q.s;q.G.visible=q.q.visible=o>.01;q.G.position.set(x,y,z);q.G.rotation.set(0,a,0);q.G.scale.setScalar(S);q.q.rotation.order='YXZ';q.q.position.set(s*mx(2.35,1.18,e)*ya,mx(-3.4,1.05,o),0);q.q.rotation.set(0,-s*Math.PI/2,0);q.q.rotateZ(0);q.q.rotateX(mx(-.42,.30,e));if(Math.abs(q.k-k)>.004){q.k=k;q.g.eg(k)}}
 yoq(){for(const q of this.L)q.G.visible=false}}
/* --- yorugʻ qilichlar: havoda darchalardan chiqib, birin-ketin yogʻiladi --- */
const qilG=()=>{const P=[],C=[],I=[],pu=(p,c)=>{P.push(...p);C.push(...c);return P.length/3-1},n=16,L=1.15;const o=[];for(let i=0;i<=n;i++){const t=i/n,y=t*L,x=-.075*t*t,w=.030*(1-.2*t)*(t>.9?Math.sqrt(Math.max(.0,(1-t)/.1)):1),h=.0085*(1-.3*t);o.push([pu([x-w,y,0],[.55,.62,.80]),pu([x,y,h],[.92,.96,1.1]),pu([x+w,y,0],[1.3,1.3,1.35]),pu([x,y,-h],[.92,.96,1.1])])}for(let i=0;i<n;i++)for(let k=0;k<4;k++){const a=o[i][k],b=o[i][(k+1)%4],c=o[i+1][k],d=o[i+1][(k+1)%4];I.push(a,c,b,b,c,d)}
 const nay=(y0,y1,r0,r1,c,m=10)=>{const a0=P.length/3;for(const [y,r] of[[y0,0],[y0,r0],[y1,r1],[y1,0]])for(let j=0;j<=m;j++){const a=j/m*TAU;pu([Math.cos(a)*r,y,Math.sin(a)*r*.8],c)}for(let i=0;i<3;i++)for(let j=0;j<m;j++){const a=a0+i*(m+1)+j;I.push(a,a+m+1,a+1,a+1,a+m+1,a+m+2)}};nay(-.02,.0,.075,.075,[1.1,.72,.18],14);nay(-.34,-.02,.022,.026,[.16,.10,.30]);nay(-.37,-.34,.03,.028,[1.1,.72,.18]);for(let i=0;i<5;i++)nay(-.30+i*.055,-.285+i*.055,.029,.029,[.95,.9,.8],8);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();return g};
export class Qilichlar{constructor(n=42){this.n=n;const u=this.u={T:U.t};const g=qilG();this.kq=new T.InstancedBufferAttribute(new Float32Array(n),1).setUsage(T.DynamicDrawUsage);g.setAttribute('kq',this.kq);
 this.m=new T.InstancedMesh(g,mat({vertexColors:true,side:T.DoubleSide},{key:'qlY',rim:1.6,u:{},vp:'attribute float kq;varying float vKq;varying float vY;',vb:'vKq=kq;vY=position.y;',fp:'varying float vKq,vY;',fe:'{float e=smoothstep(-.4,1.15,vY);if(e>vKq)discard;outgoingLight+=vec3(1.3,.72,.16)*(smoothstep(.16,.0,vKq-e)*1.6+.16+1.3*max(0.,vKq-1.36));}'}),n);this.m.frustumCulled=false;this.m.castShadow=true;this.m.visible=false;this.m.instanceMatrix.setUsage(T.DynamicDrawUsage);scene.add(this.m);
 // darcha: toʻqqiz qirrali girih nuri
 this.do_=new T.InstancedBufferAttribute(new Float32Array(n),1).setUsage(T.DynamicDrawUsage);const d=new T.PlaneGeometry(1.5,1.5);d.setAttribute('kq',this.do_);
 this.d=new T.InstancedMesh(d,new T.ShaderMaterial({...QO,side:T.DoubleSide,uniforms:u,vertexShader:'attribute float kq;varying float k;varying vec2 q;void main(){k=kq;q=position.xy/.75;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}',fragmentShader:`uniform float T;varying float k;varying vec2 q;float L(float d,float w){return smoothstep(w,w*.3,abs(d));}void main(){float r=length(q);if(r>1.||k<.01)discard;float a=atan(q.y,q.x)+T*.9,s=mod(a,.7854)-.3927,f=L(r-.93*k,.03)+L(r-.80*k,.016);float c=r*cos(s),y=r*abs(sin(s));f+=L(c*.62+y*.95-.52*k,.022)*step(r,.80*k)+L(c-.40*k,.018)*step(r,.55*k)*.8;f*=.75;f+=exp(-r*r*16./max(.05,k))*.55*k+.07*step(r,.9*k);f*=k;vec3 o=mix(vec3(1.25,.50,.06),vec3(1.7,1.15,.5),clamp(f-.7,0.,1.))*f;gl_FragColor=vec4(o,min(1.,f*.35));}`}),n);this.d.frustumCulled=false;this.d.visible=false;this.d.renderOrder=8;scene.add(this.d);
 this.M=new T.Matrix4();this.o=new T.Object3D();this.L=[]}
 yoz(){const o=this.o;let j=0;for(const q of this.L){if(j>=this.n)break;o.position.copy(q.p);o.quaternion.copy(q.q);o.scale.setScalar(q.s||1);o.updateMatrix();this.m.setMatrixAt(j,o.matrix);this.kq.array[j]=q.k;if(q.p0){o.position.copy(q.p0);o.scale.setScalar(.62*(q.s||1));o.rotateX(Math.PI/2);o.updateMatrix();this.d.setMatrixAt(j,o.matrix)}this.do_.array[j]=q.d||0;j++}this.m.count=this.d.count=j;this.m.visible=this.d.visible=j>0;this.m.instanceMatrix.needsUpdate=this.d.instanceMatrix.needsUpdate=this.kq.needsUpdate=this.do_.needsUpdate=true}
 yoq(){this.L.length=0;this.m.visible=this.d.visible=false}}
/* --- yulduzli makon gumbazi --- */
export class Makon{constructor(){const u=this.u={T:U.t,k:{value:0},y:{value:0},ch:{value:0}};
 this.g=new T.Mesh(new T.SphereGeometry(1,64,40),new T.ShaderMaterial({side:T.BackSide,transparent:true,depthWrite:true,uniforms:u,vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:NQ+`uniform float T,k,y,ch;varying vec3 d;float L(float x,float w){return smoothstep(w,w*.35,abs(x));}
 float yul(vec3 p,float s,float z){vec3 q=p*s,i=floor(q),f=fract(q)-.5;float h=h3(i);if(h<z)return 0.;vec3 o=vec3(h3(i+1.7),h3(i+3.1),h3(i+5.3))-.5;float r=length(f-o*.6);return smoothstep(.13,.0,r)*(.55+.45*sin(T*(2.+h*5.)+h*40.));}
 void main(){vec3 e=normalize(d);float yq=max(e.y,0.);
  // parchalanish: boʻlaklar yoʻqoladi
  if(y>.001){vec3 p=e*6.,i=floor(p);float m=9.,id=0.;for(int a=-1;a<=1;a++)for(int b=-1;b<=1;b++)for(int c=-1;c<=1;c++){vec3 g=i+vec3(float(a),float(b),float(c)),s=g+.5+(vec3(h3(g),h3(g+4.),h3(g+8.))-.5)*.8;float r=length(s-p);if(r<m){m=r;id=h3(g+2.);}}if(id<y*1.05)discard;}
  float ca=cos(T*.02),sa=sin(T*.02);vec3 p=vec3(e.x*ca+e.z*sa,e.y,-e.x*sa+e.z*ca);
  float n=f3(p*2.3+vec3(0.,T*.02,0.)),n2=f3(p*4.6+7.+n*1.6),b=smoothstep(.36,.78,n*.6+n2*.5);
  vec3 c=mix(vec3(.004,.004,.020),vec3(.012,.010,.050),smoothstep(-.1,.9,1.-yq));c+=mix(vec3(.17,.02,.36),vec3(.02,.14,.46),n2)*b*b*.75;c+=vec3(.80,.28,.62)*pow(b,6.)*.40;
  c+=vec3(1.5,1.6,2.0)*(yul(p,26.,.78)*1.3+yul(p,52.,.84)*.8)+vec3(1.9,1.5,1.0)*yul(p,13.,.90)*1.8;
  // tepada buralgan yulduz uyumi
  float r=acos(clamp(e.y,-1.,1.)),a=atan(e.z,e.x);float gl=smoothstep(.62,.0,r),sp=.5+.5*sin(a*2.-log(r+.04)*4.2+T*.35);c+=(mix(vec3(.22,.34,1.3),vec3(1.5,.95,1.3),smoothstep(.35,.0,r))*pow(sp,2.2)*gl*(.5+n2)+vec3(2.1,1.7,1.5)*exp(-r*r*120.))*.85;
  // girih: oltin yulduz toʻri asta aylanadi
  float a2=a+T*.06,s=mod(a2,.628319)-.314159,x=r*cos(s),z=r*abs(sin(s)),f=L(x*.80+z*.92-.66,.007)+L(x*.52+z*1.05-.66,.006)+L(r-.92,.006)+L(r-1.24,.008)+L(x-1.06,.006)*step(r,1.24)*step(.92,r);float a3=mod(a2*20./6.28319,1.)-.5;f+=L(abs(a3)*.32-(r-1.24)*.9,.006)*step(1.24,r)*step(r,1.42)+L(r-1.42,.006);f*=.55+.45*sin(T*1.7+r*9.);c+=vec3(1.5,.86,.24)*f*.62*k;
  // ochilish qirrasi va ufq shuʼlasi
  c+=vec3(.09,.05,.34)*exp(-max(e.y,0.)*9.)*.55;c+=vec3(.40,.28,.85)*ch;gl_FragColor=vec4(c,1.);}`}));this.g.frustumCulled=false;this.g.renderOrder=-1;this.g.visible=false;scene.add(this.g)}
 qoy(x,y,z,R,k,yo,ch){this.g.visible=true;this.g.position.set(x,y,z);this.g.scale.setScalar(R);this.u.k.value=k;this.u.y.value=yo;this.u.ch.value=ch}
 yoq(){this.g.visible=false}}
