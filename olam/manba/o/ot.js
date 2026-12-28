// Otlar: jun, yol, dum, egar-jabduq va ot boʻyi harakatlari
import * as SK from 'three/examples/jsm/utils/SkeletonUtils.js';import {T,V,TAU,cl,mx,ss,scene,mat,outline} from './core.js';
const c3=h=>new T.Color(h);
// a: tana, b: oyoq uchi va tumshuq, y: yol va dum, z: [olalik nuqtalari, katta ola dogʻ, oq paypoq soni, peshona oqi], s: yaltirash, e: yopinchiq va hoshiya rangi
export const TUS={toriq:{a:0x925029,b:0x24150f,y:0x35221b,z:[.12,0,2,1],s:.30,e:[0xb52a2c,0xf0bf4c]},qora:{a:0x37323c,b:0x141217,y:0x211e2a,z:[.10,0,0,.6],s:.42,e:[0x2c4fa0,0xe8e2d2]},boz:{a:0xb8bbc6,b:0x55586a,y:0xe9e7ea,z:[1,0,0,0],s:.22,e:[0x7a2f8c,0xf0bf4c]},saman:{a:0xe0a552,b:0xb97a38,y:0xfaedcf,z:[.10,0,4,1],s:.30,e:[0x1f7a68,0xf2c65a]},ola:{a:0x96502a,b:0x5a2c18,y:0x3a2018,z:[0,1,4,1],s:.24,e:[0xd08a22,0x5a2016]},oq:{a:0xf1eee8,b:0xb9b3b4,y:0xffffff,z:[.22,0,0,0],s:.20,e:[0x2a78b8,0xeaf4ff]},jiyron:{a:0xb85c2a,b:0x8c3f1c,y:0xd98a48,z:[.10,0,3,1],s:.32,e:[0x345c34,0xf0d080]}};
const NZ=`float oh(vec3 p){p=fract(p*.3183099+vec3(.11,.17,.13));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float on(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(oh(i),oh(i+vec3(1.,0.,0.)),f.x),mix(oh(i+vec3(0.,1.,0.)),oh(i+vec3(1.,1.,0.)),f.x),f.y),mix(mix(oh(i+vec3(0.,0.,1.)),oh(i+vec3(1.,0.,1.)),f.x),mix(oh(i+vec3(0.,1.,1.)),oh(i+1.),f.x),f.y),f.z);}`;
const VP='attribute vec4 _qism;varying vec3 vB,vNb;varying vec4 vQ;varying vec2 vU;',VB='vB=position;vNb=normal;vQ=_qism;vU=uv;';
const tanaFD=`float sil=0.;{vec3 p=vB;float uz=length(vViewPosition),ax=abs(p.x),oy=smoothstep(2.35,1.75,p.y),bosh=smoothstep(2.35,2.75,p.z)*smoothstep(3.2,3.5,p.y),boy=smoothstep(1.35,1.75,p.z)*smoothstep(2.6,3.0,p.y)*(1.-bosh);
 // jun yoʻnalishi: tanada orqaga, boʻyinda pastga, oyoqda pastga, boshda tumshuqqa
 float j=.5;if(uz<34.){vec3 d1=vec3(p.x*26.,(p.y*.955-p.z*.296)*26.,(p.z*.955+p.y*.296)*3.6),d2=oy>.5?vec3(p.x*26.,p.y*3.4,p.z*26.):bosh>.5?vec3(p.x*30.,(p.y*.66+p.z*.75)*30.,(p.z*.66-p.y*.75)*5.):vec3(p.x*26.,(p.y*.66-p.z*.75)*26.,(p.z*.66+p.y*.75)*3.6);float w=clamp(max(max(oy,bosh),boy),0.,1.);
  float a=on(d1)*.6+on(d1*vec3(2.3,2.3,2.)+7.)*.4,b=on(d2)*.6+on(d2*2.2+3.)*.4;j=mix(a,b,w);j=mix(j,.5,smoothstep(16.,34.,uz));}
 vec3 c=oA;float kat=on(p*1.3+5.);c*=.90+.20*kat;
 // ola nuqtalar (boʻz ot)
 {float k=0.;vec3 q=p*4.6;q+=on(p*3.)*1.3;vec3 i=floor(q),f=fract(q);float d=9.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)for(int z=-1;z<2;z++){vec3 g=vec3(float(x),float(y),float(z));float h=oh(i+g);vec3 r=g+vec3(h,fract(h*17.),fract(h*43.))*.7+.15-f;d=min(d,dot(r,r));}k=smoothstep(.10,.42,d);c*=1.-oZ.x*.42*k*smoothstep(1.7,2.4,p.y)*(1.-bosh*.7);}
 // toʻq oyoq va tumshuq
 float tq=smoothstep(1.75,.85,p.y+.25*on(p*2.2));vec3 bT=vec3(0.,3.50,3.42);float tm=smoothstep(.62,.22,length((p-bT)*vec3(1.,1.,1.)));
 c=mix(c,oB,max(tq,tm*.92));c=mix(c,c*vec3(.80,.72,.70),smoothstep(.2,-.9,vNb.y)*(1.-tq)*.55);c=mix(c,c*vec3(1.10,1.06,1.0),smoothstep(.3,1.,vNb.y)*.5);
 // katta ola dogʻlar
 {float n=on(p*vec3(1.1,1.0,.95)+vec3(sign(p.x)*3.1,2.,1.))*.72+on(p*2.6+9.)*.28;float k=smoothstep(.485,.515,n)*(1.-bosh);c=mix(c,vec3(.93,.91,.87),k*oZ.y);}
 // oq paypoqlar va peshona oqi
 {float t=(p.z>0.?0.:2.)+(p.x>0.?0.:1.),h=.92+.16*fract(t*.37+.2);float k=step(t+.5,oZ.z)*smoothstep(h+.05,h-.05,p.y+.16*on(p*vec3(6.,1.5,6.)));c=mix(c,vec3(.95,.93,.90),k);
  p.x+=.03;ax=abs(p.x);float u=(p.y-4.30)*-.74+(p.z-2.88)*.67,en=mix(.13,.045,smoothstep(0.,.35,u))+.05*smoothstep(.55,.9,u);float o=smoothstep(en+.02,en-.02,ax+.03*on(p*9.))*smoothstep(-.16,-.08,u)*smoothstep(oZ.w>.8?.92:.12,oZ.w>.8?.70:.02,u)*bosh*step(.05,oZ.w)*step(.0,dot(vNb,vec3(0.,.67,.74)));c=mix(c,vec3(.96,.94,.92),o);}
 // burun teshigi va ogʻiz chizigʻi
 {vec2 b=vec2(p.z-3.385,p.y-3.655);b=vec2(b.x*.80+b.y*.60,b.y*.80-b.x*.60);float nt=length(vec2(b.x/.040,(b.y+b.x*b.x*4.)/.062));float yn=smoothstep(.045,.085,ax);c=mix(c,oB*.9+.02,smoothstep(1.7,1.1,nt)*yn*.6);c=mix(c,vec3(.03,.012,.012),smoothstep(1.05,.75,nt)*yn);
  float og=p.y-(3.515+(3.42-p.z)*.42);c=mix(c,c*.22,smoothstep(.016,.006,abs(og))*smoothstep(3.10,3.16,p.z)*step(p.y,3.68)*step(3.,p.z));}
 // tuyoq
 c=mix(c,mix(vec3(.10,.075,.06),vec3(.27,.20,.15),on(vec3(p.x*3.,p.y*26.,p.z*3.))),smoothstep(.45,.55,vQ.z));
 // yol ostidagi toʻqroq chiziq
 c=mix(c,oC*.75,vQ.x*mix(.85,1.,bosh));
 c*=mix(.80,1.20,j);c*=mix(vec3(.50,.40,.42),vec3(1.),smoothstep(.10,.85,vQ.w));{float L=dot(c,vec3(.3,.59,.11));c*=mix(1.75,.98,smoothstep(.05,.62,L));sil=(j-.35)*1.3*(1.-smoothstep(.45,.55,vQ.z)*.4)*vQ.w*mix(1.,.35,smoothstep(.1,.6,L));}diffuseColor.rgb=c;}`;
const YAL=(g,q)=>`{vec3 vv=normalize(vViewPosition),L=normalize((viewMatrix*vec4(uSun,0.)).xyz),hv=normalize(vv+L);float s=pow(max(dot(normal,hv),0.),${q.toFixed(1)}),s2=pow(max(dot(normal,hv),0.),${(q*.28).toFixed(1)});vec3 li=reflectedLight.directDiffuse/max(diffuseColor.rgb,vec3(.03));outgoingLight+=li*(s*max(sil,0.)*1.6+s2*.16)*${g}*mix(vec3(1.),normalize(diffuseColor.rgb+.12)*1.6,.45);}`;
const yolFD=`float sil=0.;{float t=vQ.x,r=vQ.y,u=vU.x;float n=on(vec3((u+r*31.)*7.,t*2.2+r*17.,r*40.)),n2=on(vec3((u+r*13.)*17.,t*3.1,r*70.)),k=n*.6+n2*.4;float ch=abs(u);
 if(ch>.98-.42*smoothstep(.35,1.,t)*n-.25*n2*smoothstep(.1,.5,t)||t>.80+.25*k)discard;
 vec3 c=oC*mix(.62,1.32,k)*(.86+.28*r);c=mix(c,oB*.7+oC*.3,smoothstep(.25,.0,t)*.45);c*=vQ.w;c*=1.-.30*smoothstep(.55,1.,ch);sil=k;if(!gl_FrontFacing)c*=.62;{float L=dot(c,vec3(.3,.59,.11));c*=mix(1.75,.92,smoothstep(.05,.62,L));sil*=mix(1.,.4,smoothstep(.1,.6,L));}diffuseColor.rgb=c;}`;
const kozFD=`float sil=0.;{vec2 u=vU;float tep=.60-.62*u.x*u.x-.16*u.x,pas=-.52+.42*u.x*u.x;if(u.y>tep+.10||u.y<pas-.07||abs(u.x)>.97)discard;float qo=smoothstep(-.03,.03,u.y-tep+.02*0.)+smoothstep(.02,-.03,u.y-pas);
 vec3 c=mix(vec3(.145,.055,.022),vec3(.030,.013,.010),smoothstep(-.45,.35,u.y));c=mix(vec3(.006,.004,.008),c,smoothstep(.50,.72,length((u-vec2(.0,.02))*vec2(1.2,2.0))));c+=vec3(.26,.12,.05)*smoothstep(.40,.0,length((u-vec2(.05,-.36))*vec2(.7,1.4)))*.6;c*=mix(1.,.45,smoothstep(-.30,.0,u.y-tep));
 c=mix(c,vec3(1.),smoothstep(.15,.11,length(u-vec2(.24,.20))));c=mix(c,vec3(.70,.76,.9),smoothstep(.08,.04,length(u-vec2(-.22,-.20)))*.7);c=mix(c,vec3(.018,.010,.012),clamp(qo,0.,1.));diffuseColor.rgb=c*1.7;}`;
// yopinchiq, ayil, koʻkrak tasmasi va yugan: tana nusxasiga chiziladi
const jabFD=`float sil=.25;{float t=vQ.x;vec3 p=vB,c=vec3(.3);if(t<.5){float i=floor(vQ.y+.5);c=i<.5?vec3(.27,.115,.045):i<1.5?vec3(.045,.035,.04):i<2.5?vec3(.80,.52,.16):i<3.5?oE:vec3(.86,.76,.55);float n=on(p*vec3(22.));c*=i<.5?.78+.44*n:.92+.16*n;sil=i>1.5&&i<2.5?1.6:.35;if(i<.5)c*=mix(.7,1.,smoothstep(0.,.12,min(min(vU.x,1.-vU.x),min(vU.y,1.-vU.y))));c*=vQ.w;}
 else if(t<1.5){float z=(p.z+.10)/.80,ax=abs(p.x),yo=ax+max(0.,3.42-p.y)*1.05;float w=yo/1.52;vec2 q=abs(vec2(z,w));float e=1.-max(q.x,max(q.y,length(max(q-.80,0.))/.20*.20+.80));if(e<0.)discard;
  float to=on(vec3(p.z*46.,yo*46.,1.));c=oE*(.80+.40*to);float h=smoothstep(.035,.045,e)*smoothstep(.115,.105,e);c=mix(c,oF,h);c=mix(c,oE*.45,smoothstep(.13,.135,e)*smoothstep(.16,.155,e));
  vec2 g=vec2(z*4.,(1.-w)*7.);vec2 f=abs(fract(g)-.5);float rm=f.x+f.y;float zn=smoothstep(.16,.2,e)*smoothstep(.62,.55,1.-w);c=mix(c,oF*.92,smoothstep(.34,.30,rm)*smoothstep(.17,.21,rm)*zn);c=mix(c,oF,smoothstep(.09,.06,rm)*zn);if(e<.03)c=mix(c,oF*(.6+.6*on(vec3(p.z*60.,yo*60.,2.))),.8);c*=vQ.w;sil=.05;}
 else if(t<2.5){float d=abs(p.z-.47-(2.4-p.y)*.06);if(d>.075||p.y>2.62)discard;c=vec3(.10,.055,.035)*(.8+.4*on(p*vec3(9.,9.,40.)));c=mix(c,oF*.8,smoothstep(.052,.056,d)*smoothstep(.068,.064,d)*.7);c*=vQ.w;}
 else if(t<3.5){vec3 b=vec3(p.x,p.y-4.46,p.z-2.52);float s=-b.y*.745+b.z*.667,h=b.y*.667+b.z*.745;float a=abs(s-.86)-.042,o=max(abs(s+.02*0.-.10)-.036,-h+.02),y=max(abs(h-.02+.16*smoothstep(0.,.86,s))-.034,max(s-.86,-.35-s)),b2=max(abs(s-.86-.30)-.03,h+.02);float d=min(min(a,o),y);if(d>0.)discard;c=vec3(.13,.06,.035)*(.85+.3*on(p*30.));c=mix(c,oF,smoothstep(-.018,-.012,d)*smoothstep(-.003,-.008,d)*.55);if(abs(s-.86)<.042&&abs(abs(p.x+.03)-.13)<.02&&vNb.y>.0)c=oF;c*=vQ.w;}
 else{float yq=2.62-.20*smoothstep(.55,.0,abs(p.x))+(2.0-p.z)*.42;float d=abs(p.y-yq)-.062;if(d>0.||p.z<.64)discard;c=oE*(.8+.3*on(p*24.));c=mix(c,oF,smoothstep(-.026,-.02,d));vec2 q=vec2(fract(p.x*4.)-.5,(p.y-yq)*4.);if(length(q)<.13)c=oF*1.1;c*=vQ.w;}
 diffuseColor.rgb=c*1.6;}`;
export class Ot{constructor(glb,o={}){const t=TUS[o.tus||'toriq'];this.g=new T.Group();this.o=o;const s=this.s=SK.clone(glb.scene);this.g.add(s);this.S=(o.s||1)*.43;s.scale.setScalar(this.S);
 const u=this.u={oA:{value:c3(t.a)},oB:{value:c3(t.b)},oC:{value:c3(t.y)},oZ:{value:new T.Vector4(...t.z)},oE:{value:c3(t.e[0])},oF:{value:c3(t.e[1])},oY:{value:new T.Vector4()}};
 const FP='uniform vec3 oA,oB,oC,oE,oF;uniform vec4 oZ;varying vec3 vB,vNb;varying vec4 vQ;varying vec2 vU;'+NZ,M={tana:()=>mat({},{soft:1,rim:.75,key:'ot1',u,vp:VP,vb:VB,fp:FP,fd:tanaFD,fe:YAL(t.s.toFixed(2),30)}),yol:()=>mat({side:T.DoubleSide},{soft:1,rim:.9,key:'ot2',u,vp:VP+'uniform vec4 oY;',vb:VB+`{float k=vQ.x*vQ.x,f=_qism.y*6.28;vec3 e=vec3(sin(uT*2.1+f*.6+position.z*1.5)*.10+sin(uT*3.7+f)*.05,0.,cos(uT*1.7+f*.7+position.y)*.08)*(.5+uWind*.5);float g=oY.w;e+=vec3(sin(uT*11.+f+position.z*3.)*.10,sin(uT*9.+f*1.3)*.12+.34,-.62)*g;transformed+=(e+oY.xyz)*k;}`,fp:FP,fd:yolFD,fe:YAL((t.s*1.1).toFixed(2),18)}),koz:()=>mat({},{rim:.2,key:'ot3',u,vp:VP,vb:VB,fp:FP,fd:kozFD,fe:'outgoingLight=mix(outgoingLight,diffuseColor.rgb*(1.-.72*uNight),.55);'}),jabduq:()=>mat({side:T.DoubleSide},{soft:1,rim:.5,key:'ot4',u,vp:VP,vb:VB,fp:FP,fd:jabFD,fe:YAL('.55',34)})};
 const L=[];s.traverse(q=>{if(q.isMesh)L.push(q)});for(const q of L){const n=q.material.name;q.material=M[n]();q.castShadow=n!=='koz';q.receiveShadow=true;q.frustumCulled=false;if(n==='tana'){const e=q.clone();e.material=outline(.0032,0x1a1018);e.castShadow=false;e.frustumCulled=false;q.parent.add(e);this.ol=e}(this.m??={})[n]=q}
 this.b={};s.traverse(q=>{if(q.isBone)this.b[q.name]=q});this.mix=new T.AnimationMixer(s);this.cl={};for(const a of glb.animations)this.cl[a.name.split('|').pop()]=this.mix.clipAction(a);scene.add(this.g)}
 play(k,f=.3){if(this.k===k)return;const a=this.cl[k];if(!a)return;if(this.cur)a.reset().crossFadeFrom(this.cur,f).play();else a.play();this.cur=a;this.k=k}}
/* ---- yurish aralashmasi ---- */
const KL=['Idle','Idle_2','Idle_Headlow','Eating','Walk','Gallop','Gallop_Jump'];
Object.assign(Ot.prototype,{
 // maqsad ogʻirliklar; yigʻindisi doim 1
 ogir(M,dt,tz=8){const w=this.w||={};let s=0;for(const k of KL){const t=M[k]||0,o=w[k]??(this.w1?0:t);let v=o+(t-o)*cl(dt*tz);if(v<.002&&!t)v=0;w[k]=v;s+=v}this.w1=1;for(const k of KL){const a=this.cl[k],v=w[k]/s;if(v>0){if(!a.isRunning()){a.reset();a.play()}a.setEffectiveWeight(v)}else if(a.isRunning())a.stop()}},
 // sp: tezlik, ik: turganda qaysi harakat, sk: sakrash vaqti (0..1) yoki undefined
 harakat(sp,dt,ik='Idle',sk){const g=this.g1=ss(2.3,3.7,sp),i=1-ss(.12,.75,sp);if(sk!==undefined){this.cl.Gallop_Jump.enabled=true;this.ogir({Gallop_Jump:1},dt,16);const a=this.cl.Gallop_Jump;a.timeScale=0;a.time=a.getClip().duration*sk}else{this.ogir({[ik]:i,Walk:(1-i)*(1-g),Gallop:(1-i)*g},dt);this.cl.Walk.timeScale=cl(sp/1.02,.75,2.3);this.cl.Gallop.timeScale=mx(.74,1.52,cl((sp-3)/10.5));this.cl.Gallop_Jump.timeScale=1}this.mix.update(dt)},
 // oʻrindiq, uzangi, suvliq va egar qoshi: suyakka bogʻlangan nuqtalar
 nuqta(){if(this.nq)return this.nq;const q=this.nq={},s=this.s;this.g.updateMatrixWorld(true);const sk=this.m.tana.skeleton,inv=sk.boneInverses,add=(n,b,x,y,z)=>{const i=sk.bones.indexOf(this.b[b]),o=new T.Object3D(),m=inv[i].clone().multiply(new T.Matrix4().makeTranslation(x,y,z));m.decompose(o.position,o.quaternion,o.scale);this.b[b].add(o);q[n]=o};add('orin','Torso2',0,3.589,-.16);add('uzL','Torso2',.63,1.925,.17);add('uzR','Torso2',-.63,1.925,.17);add('suL','Head',.17,3.73,3.13);add('suR','Head',-.235,3.71,3.13);add('qosh','Torso2',0,4.02,.50);add('boyL','Neck1',.42,3.22,1.35);add('boyR','Neck1',-.42,3.22,1.35);return q}});
/* ---- jilov: ikki tomondan qoʻlga yoki egar qoshiga ---- */
const j1=V(),j2=V(),j3=V(),j4=V(),jn=V(),jb=V(),jt=V(),JU=V(0,1,0);
export class Jilov{constructor(){const n=this.n=15,g=this.g=new T.BufferGeometry(),P=new Float32Array(n*2*4*3),I=[];for(let s=0;s<2;s++)for(let i=0;i<n-1;i++)for(let k=0;k<4;k++){const a=(s*n+i)*4+k,b=(s*n+i)*4+(k+1)%4;I.push(a,a+4,b,b,a+4,b+4)}g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(P.length),3));g.setIndex(I);this.m=new T.Mesh(g,mat({color:0x5a2c18},{rim:.6,key:'jl'}));this.m.frustumCulled=false;this.m.castShadow=true;scene.add(this.m)}
 // L, R: qoʻl nuqtalari (dunyo), berilmasa egar qoshi
 upd(o,L,R){const q=o.nuqta(),A=this.g.attributes.position,B=this.g.attributes.normal,n=this.n;for(let s=0;s<2;s++){const a=(s?q.suR:q.suL).getWorldPosition(j1),b=s?R:L,e=b?j2.copy(b):q.qosh.getWorldPosition(j2),m=(s?q.boyR:q.boyL).getWorldPosition(j3),d=a.distanceTo(e),os=cl((1.62-d)*.42,.02,.30)*(b?.45:1);
  // oʻrta nuqta: boʻyin yonidan, sal osilib
  j4.copy(a).lerp(e,.5);const y=j4.y-os;m.y=Math.min(m.y,y);j4.lerp(m,.55);j4.y=y;j4.multiplyScalar(2).addScaledVector(a,-.5).addScaledVector(e,-.5);
  for(let i=0;i<n;i++){const t=i/(n-1),u=1-t;jt.set(0,0,0).addScaledVector(a,u*u).addScaledVector(j4,2*u*t).addScaledVector(e,t*t);jn.copy(j4).sub(a).multiplyScalar(2*u).addScaledVector(e,2*t).addScaledVector(j4,-2*t).normalize();jb.crossVectors(jn,JU).normalize();jn.cross(jb).normalize();for(let k=0;k<4;k++){const c=[.0045,0,-.0045,0][k],h=[0,.012,0,-.012][k],o=((s*n+i)*4+k);A.setXYZ(o,jt.x+jb.x*c+jn.x*h,jt.y+jb.y*c+jn.y*h,jt.z+jb.z*c+jn.z*h);const w=k%2?0:Math.sign(c);B.setXYZ(o,w?jb.x*w:jn.x*Math.sign(h),w?jb.y*w:jn.y*Math.sign(h),w?jb.z*w:jn.z*Math.sign(h))}}}A.needsUpdate=B.needsUpdate=true}}
