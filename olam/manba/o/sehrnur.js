// Toʻrtta ulugʻ sehr nurlari: yulduz-girdob, sof kuch sharlari (koʻk, qizil, binafsha), oq tulki, muhr doirasi va tobut
import {T,V,TAU,cl,mx,ss,scene,cam,U} from './core.js';import {DevTan} from './devtan.js';
const NQ=`float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1.,0.,0.)),f.x),mix(h3(i+vec3(0.,1.,0.)),h3(i+vec3(1.,1.,0.)),f.x),f.y),mix(mix(h3(i+vec3(0.,0.,1.)),h3(i+vec3(1.,0.,1.)),f.x),mix(h3(i+vec3(0.,1.,1.)),h3(i+1.),f.x),f.y),f.z);}float f3(vec3 p){return n3(p)*.55+n3(p*2.1+5.)*.29+n3(p*4.3+9.)*.16;}`;
const QO={transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor};
const VS='varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const mesh=(g,o,r=8)=>{const m=new T.Mesh(g,new T.ShaderMaterial({...QO,...o}));m.frustumCulled=false;m.renderOrder=r;return m};
/* --- yulduz-girdob: aylanayotgan toʻrt tigʻli ulkan yulduz, oʻrtasida nur shari --- */
export class Yulduz{constructor(){const u=this.u={T:U.t,k:{value:0},op:{value:0},sp:{value:0}};this.g=new T.Group();
 const rang=`vec3 az(float h){vec3 a=vec3(.02,.16,.62),b=vec3(.10,.55,1.35),c=vec3(.34,1.02,1.70),d=vec3(1.30,1.75,2.05);return h<.33?mix(a,b,h*3.):h<.66?mix(b,c,(h-.33)*3.):mix(c,d,cl01((h-.66)*3.));}`.replace('cl01(','min(1.,');
 const tig=(s,y,o)=>{const m=mesh(new T.PlaneGeometry(2,2).rotateX(-Math.PI/2),{side:T.DoubleSide,uniforms:{...u,o:{value:o},d:{value:s}},vertexShader:'varying vec2 q;void main(){q=vec2(position.x,position.z);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:NQ+rang+`uniform float T,k,op,sp,o,d;varying vec2 q;void main(){float r=length(q)/max(op,.01);if(r>1.)discard;float a=atan(q.y,q.x)+sp+d;
  // tigʻ: old qirrasi oʻtkir, orqasi yumshab yoʻqoladi
  float s=fract((a+r*1.25)/1.5708),w=.66*pow(1.-r,.55)+.014;float n=n3(vec3(r*22.,s*4.,T*3.));float ti=smoothstep(w,w-.05-.10*r,s)*(.62+.38*n);float qi=exp(-s*(26.+30.*r))*(1.-pow(r,8.));float iz=exp(-s*3.2)*(1.-r)*.5*n3(vec3(r*40.,a*1.5,T*2.));
  float h=smoothstep(.030,.0,abs(r-.93))*.35*n3(vec3(a*6.,T*9.,1.));float f=ti*.50+qi*1.12+iz+h;f*=1.-k;f-=k*.25;float A=clamp(f,0.,1.)*o;if(A<.01)discard;gl_FragColor=vec4(az(clamp(f*.92,0.,1.))*A,A*.86);}`},9);m.position.y=y;return m};
 this.tg=[tig(0,.0,1),tig(-.06,.0,.75),tig(.06,.0,.75),tig(-.03,.030,.8),tig(.03,-.030,.8)];this.tg[1].rotation.x=.15;this.tg[2].rotation.x=-.15;
 this.sh=mesh(new T.IcosahedronGeometry(1,12),{side:T.FrontSide,uniforms:u,vertexShader:NQ+'uniform float T;varying vec3 q,w,n;void main(){q=normalize(position);vec3 P=q*(1.+(n3(q*3.+vec3(T*5.,0.,0.))-.5)*.10);vec4 v=modelViewMatrix*vec4(P,1.);w=-v.xyz;n=normalMatrix*q;gl_Position=projectionMatrix*v;}',fragmentShader:NQ+rang+`uniform float T,k;varying vec3 q,w,n;void main(){float fr=max(0.,dot(normalize(n),normalize(w))),la=atan(q.z,q.x);float s=0.;for(int i=0;i<3;i++){float f=float(i);vec3 e=i==0?q.xyz:i==1?q.yzx:q.zxy;s=max(s,smoothstep(.72,1.,sin(atan(e.z,e.x)*(2.+f)+e.y*(8.+f*3.)+n3(e*3.+f)*4.-T*(24.+f*9.))));}float f=.20+.12*pow(fr,2.2)+.50*s+.40*pow(1.-fr,3.)+.55*pow(fr,11.);f=f*(1.-k)-k*.2;float A=clamp(f,0.,1.);gl_FragColor=vec4(az(A)*A,A*.9);}`},10);
 this.nu=mesh(new T.PlaneGeometry(2,2),{uniforms:u,vertexShader:'varying vec2 q;void main(){q=position.xy;vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);c.xy+=position.xy*length(modelMatrix[0].xyz);gl_Position=projectionMatrix*c;}',fragmentShader:'uniform float k;varying vec2 q;void main(){float r=length(q),a=pow(max(0.,1.-r),2.6)*(1.-k);gl_FragColor=vec4(vec3(.12,.46,1.25)*a,a*.22);}'},8);this.nu.scale.setScalar(2.6);
 this.g.add(...this.tg,this.sh,this.nu);this.g.visible=false;scene.add(this.g)}
 // R — tigʻ uzunligi, r — shar radiusi
 qoy(x,y,z,R,r,op=1,ex=0,ez=0){const g=this.g;g.visible=true;g.position.set(x,y,z);g.rotation.set(ex,0,ez,'YXZ');for(const t of this.tg)t.scale.setScalar(R);this.u.op.value=op;this.sh.scale.setScalar(r);this.nu.scale.setScalar(r*3.4+R*.35)}
 upd(dt){if(this.g.visible)this.u.sp.value-=dt*21}
 yoq(){this.g.visible=false}}
/* --- sof kuch shari: silliq rangli nur. y=1 boʻlsa ikki rang bir-biriga oʻralib aylanadi, m — binafshaga qoʻshilish --- */
export class Kuch{constructor(a,b){const u=this.u={T:U.t,ca:{value:new T.Vector3(...a)},cb:{value:new T.Vector3(...(b||a))},y:{value:b?1:0},m:{value:0},k:{value:0},fa:{value:0},op:{value:1},yo:{value:1}};
 this.g=mesh(new T.PlaneGeometry(2,2),{uniforms:u,vertexShader:'uniform float yo;varying vec2 q;void main(){q=position.xy;vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);float s=length(modelMatrix[0].xyz);c.xy+=position.xy*s;gl_Position=projectionMatrix*c;vec4 e=projectionMatrix*vec4(c.xy,c.z+s*.30*yo,1.);gl_Position.z=e.z/e.w*gl_Position.w;}',fragmentShader:NQ+`uniform float T,y,m,k,fa,op;uniform vec3 ca,cb;varying vec2 q;void main(){float r=length(q)/.34,an=atan(q.y,q.x);if(r>2.94)discard;vec3 vi=vec3(.62,.07,2.05),V1=vec3(1.20,.48,2.40);
  // ikki rang chegarasi: buralgan toʻlqin
  float bu=an+fa-min(r,1.6)*2.5,sn=sin(bu+(n3(vec3(q*5.,T*1.5))-.5)*1.1),yn=mix(0.,smoothstep(-.32,.32,sn),y);vec3 c=mix(ca,cb,yn),l=mix(c,vec3(1.9),.42);c=mix(c,vi,m);l=mix(l,V1,m);
  float z=sqrt(max(0.,1.-r*r));vec3 d=vec3(q/.34,z);float cs=cos(T*2.2),si=sin(T*2.2);vec3 e=vec3(d.x*cs+d.z*si,d.y,-d.x*si+d.z*cs);
  float n=n3(e*3.1+vec3(0.,T*.8,0.)),to=smoothstep(.085,.0,abs(n3(e*2.6+vec3(T*.7,0.,4.))-.5)),t2=smoothstep(.06,.0,abs(n3(e*5.+vec3(0.,-T*1.3,9.))-.5));
  float ic=smoothstep(1.03,.93,r);vec3 o=c*(.40+.55*n)+l*(to*.62+t2*.28)+l*pow(1.-z,2.2)*.75;o=mix(o,vec3(2.1,2.0,2.2),smoothstep(.40,.03,r)*.88);
  // tashqi shuʼla va ingichka tillar
  float h=max(0.,r-.94),ti=n3(vec3(cos(an+T*.6)*3.2,sin(an+T*.6)*3.2,T*2.4+r*1.6)),x=exp(-h*3.0)*.95+exp(-h*1.15)*.30*(.45+ti);x*=smoothstep(2.94,1.7,r)*(1.-ic);float hq=smoothstep(.05,.0,abs(r-1.28-.05*sin(an*3.+T*5.)))*(.35+.65*ti)*.55;
  vec3 O=o*ic+c*(x+hq)*(1.-ic);float A=(ic*.96+(1.-ic)*(x*.30))*op;O*=op*(1.-k);if(max(max(O.r,O.g),max(O.b,A))<.006)discard;gl_FragColor=vec4(O,A*(1.-k));}`},10);this.g.visible=false;scene.add(this.g)}
 // R — sharning koʻrinadigan radiusi
 qoy(p,R){this.g.visible=true;this.g.position.copy(p);this.g.scale.setScalar(R/.34)}
 yoq(){this.g.visible=false}}
/* --- toʻldirilgan girdob: ichi shamol iplari bilan toʻla ulkan shar --- */
export class Girdob{constructor(){const u=this.u={T:U.t,k:{value:0},v:{value:0}};
 this.g=mesh(new T.IcosahedronGeometry(1,16),{side:T.FrontSide,uniforms:u,vertexShader:NQ+'uniform float T;varying vec3 q,w,n;void main(){q=normalize(position);vec3 P=q*(1.+(n3(q*2.6+vec3(0.,T*4.,0.))-.5)*.10);vec4 v=modelViewMatrix*vec4(P,1.);w=-v.xyz;n=normalMatrix*q;gl_Position=projectionMatrix*v;}',fragmentShader:NQ+`uniform float T,k,v;varying vec3 q,w,n;void main(){float fr=max(0.,dot(normalize(n),normalize(w))),la=atan(q.z,q.x),e=f3(q*3.+vec3(0.,T*1.6,0.)),s=0.;for(int i=0;i<4;i++){float f=float(i),b=sin(la*(2.+f)+q.y*(9.+f*7.)*(i==1?-1.:1.)+e*6.-T*(20.+f*8.));s=max(s,smoothstep(.70-.05*f,1.,b)*(1.-.14*f));}
  vec3 a=mix(vec3(.03,.20,.66),vec3(.16,.05,.62),v),b=mix(vec3(.16,.72,1.5),vec3(.62,.20,1.7),v),c=mix(vec3(.95,1.60,2.0),vec3(1.45,.80,2.4),v);float f=.10+.34*e+.50*s+.46*pow(1.-fr,2.4);f=f*(1.-k)-k*.35;vec3 o=mix(mix(a,b,smoothstep(.15,.5,f)),c,smoothstep(.55,1.,f));float A=clamp(f*1.5,0.,1.)*(.55+.40*pow(1.-fr,1.2));if(A<.01)discard;gl_FragColor=vec4(o*A,A*.92);}`},7);this.g.visible=false;scene.add(this.g)}
 qoy(x,y,z,R,k=0,v=0){this.g.visible=true;this.g.position.set(x,y,z);this.g.scale.setScalar(R);this.u.k.value=k;this.u.v.value=v}
 yoq(){this.g.visible=false}}
/* --- yerdagi muhr doirasi: aylanuvchi halqalar, belgilar, nur --- */
export class Muhr{constructor(HF){this.H=HF;const u=this.u={T:U.t,k:{value:0},s:{value:0},c:{value:new T.Vector3(.75,.16,2.1)}},n=36,g=this.gg=new T.PlaneGeometry(2,2,n,n).rotateX(-Math.PI/2);
 this.g=mesh(g,{uniforms:u,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-12,vertexShader:'varying vec2 q;void main(){q=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:NQ+`uniform float T,k,s;uniform vec3 c;varying vec2 q;float hl(float r,float a,float w){return smoothstep(w,w*.35,abs(r-a));}
  // oʻzimizning belgilar: kichik katakchadagi tasodifiy chiziqlar
  float bl(float a,float r,float r0,float w,float n,float sd){float x=a/6.28318*n,i=floor(x);vec2 p=vec2(fract(x)-.5,(r-r0)/w);if(abs(p.y)>.5||abs(p.x)>.36)return 0.;float o=0.;for(int j=0;j<4;j++){float f=float(j);vec3 h=vec3(i,f,sd);float u=(floor(h3(h)*3.)-1.)*.27,b=(floor(h3(h+7.)*3.)-1.)*.30;o=max(o,h3(h+3.)<.5?smoothstep(.085,.03,abs(p.x-u))*step(abs(p.y-b*.4),.36):smoothstep(.085,.03,abs(p.y-b))*step(abs(p.x),.30));}return o;}
  void main(){float r=length(q),a=atan(q.y,q.x);if(r>1.)discard;float K=k*1.08;float a1=a+T*.35,a2=a-T*.55,a3=a+T*.9;float f=hl(r,.965,.014)+hl(r,.925,.007)+hl(r,.745,.012)+hl(r,.52,.010)+hl(r,.30,.012);f+=bl(mod(a1,6.28318),r,.835,.13,22.,1.)*.95;f+=bl(mod(a2,6.28318),r,.632,.15,14.,2.)*.95;f+=bl(mod(a3,6.28318),r,.41,.12,9.,3.)*.9;
  // besh qirrali yulduz chiziqlari va markaz koʻzi
  for(int i=0;i<5;i++){float b=float(i)*1.25664-T*.25,b2=b+2.51327;vec2 A=vec2(cos(b),sin(b))*.74,B=vec2(cos(b2),sin(b2))*.74,d=B-A;float t=clamp(dot(q-A,d)/dot(d,d),0.,1.);f+=smoothstep(.011,.004,length(q-A-d*t))*.75;}
  vec2 e=q;float ko=length(e*vec2(1.,3.4));f+=smoothstep(.20,.06,ko)*1.4;f+=.16*(1.-r)*(.6+.4*n3(vec3(q*6.,T*1.6)));
  float oc=smoothstep(K,K-.05,r),qi=smoothstep(.05,.0,abs(r-K))*step(k,.98);f=f*oc+qi*1.6;f*=.78+.22*sin(T*7.+r*20.);f*=1.-s;if(f<.012)discard;vec3 o=mix(c,vec3(1.9,1.5,2.4),clamp(f-.75,0.,1.)*.7)*f;gl_FragColor=vec4(o,min(1.,f*.55));}`},3);this.g.visible=false;scene.add(this.g)}
 och(x,z,R){this.x=x;this.z=z;this.R=R;const y=this.y=this.H(x,z),p=this.gg.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,(this.H(x+p.getX(i)*R,z+p.getZ(i)*R)-y+.06)/R);p.needsUpdate=true;this.g.position.set(x,y,z);this.g.scale.setScalar(R);this.g.visible=true;this.u.k.value=0;this.u.s.value=0}
 yoq(){this.g.visible=false}}
/* --- ulkan oq tulki boshi va tobut --- */
export class Tulki extends DevTan{constructor(buf){super(buf,'tulki',{s:1.7,ol:.0050});this.m.castShadow=true}
 // p — burun oldidagi nuqta emas, bosh markazi; a,b — burilish va egilish; og — ogʻiz ochilishi
 qoy(p,a,b,ro,og,s,t){const g=this.g,B=this.b;g.visible=true;g.position.copy(p);g.rotation.set(b,a,ro,'YXZ');g.scale.setScalar(s);B.jag.rotation.x=.92*og;B.bosh.rotation.x=-.30*og+.03*Math.sin(t*2.2);B.boy.rotation.set(.05*Math.sin(t*1.7),.05*Math.sin(t*1.3),0);const q=.10*Math.sin(t*9)*Math.max(0,Math.sin(t*2.1))+.25*og;B.quO.rotation.x=-q;B.quC.rotation.x=-q}
 yoq(){this.g.visible=false}}
export class Tobut extends DevTan{constructor(buf){super(buf,'tobut',{s:1.06,ol:.0045})}
 yoq(){this.g.visible=false}}
