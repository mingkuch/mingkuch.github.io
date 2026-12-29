// Oshxona: butun olamga tarqalgan oʻchoqlar (tosh oʻchoq, qozon, olov, stol, oʻtin, soyabon). Joylari: qozonjoy.js
import {T,V,TAU,cl,mx,ss,U,scene,mat} from './core.js';import {H,RAW,MF} from './yer.js';import {surf,box,cyl,pipe,lathe,quad,chochin,joy,keep,chiqit,geom,yumshoq,lc,CHIROQ,TOSIQ,RANG as C} from './bino.js';import {Tarq,TARQ,BUTA} from './qishloq.js';import {JOYLAR} from './qozonjoy.js';
export const L=[],R0=1.98,QZ0=.34;
let sd=3301;const r=(a=1,b)=>{sd=sd*16807%2147483647;const v=(sd-1)/2147483646;return b===undefined?v*a:a+v*(b-a)};
const S=[1.02,1.0,1.02],Q=lc(0x3a3f47),QY=lc(0x7a818c),k_=(c,k)=>c.map(v=>v*k);
// yumaloq tosh
const xarsang=(x,y,z,a,b,c,ur,q=1,n=9)=>{const f=[r(TAU),r(TAU),r(TAU)],col=k_(S,r(.72,1.02)*q);surf('tosh',(u,w)=>{const A=-u*TAU,E=w*Math.PI,s=Math.sin(E),X=Math.cos(A)*s,Y=-Math.cos(E),Z=Math.sin(A)*s,k=1+.10*Math.sin(X*3+f[0]+Y*2)+.08*Math.sin(Z*4+f[1])+.05*Math.sin(Y*5+X*3+f[2]),p=v=>Math.sign(v)*Math.pow(Math.abs(v),.74);const X1=p(X)*a*k,Z1=p(Z)*c*k,cs=Math.cos(ur),sn=Math.sin(ur);return V(x+X1*cs+Z1*sn,y+p(Y)*b*k,z-X1*sn+Z1*cs)},n,Math.max(5,n-3),col,(u,w)=>[u*1.1+f[0],w*.55+f[1]])};
function model(l){return chiqit(()=>keep(()=>{sd=3301;joy(0,0,0,0);const uz=l===2,n=(a,b,c)=>[a,b,c][l],cz=QZ0;
 // tosh supa
 cyl(uz?'rang':'tosh',0,-.36,0,R0+.05,R0,.80,uz?k_(lc(0x9a968e),.9):k_(S,.62),{n:n(34,20,12),t:.5});
 if(!uz)for(let j=0;j<2;j++){const R=[1.72,1.14][j],m=[18,12][j];for(let i=0;i<m;i++){const a=(i+j*.4)/m*TAU;box('tosh',Math.cos(a)*R,.035,Math.sin(a)*R,.50,.10,.545,k_(S,r(.86,1.10)),{ry:-a+r(-.07,.07),t:.7})}}
 // oʻchoq: loy devor va toshlar, oldi ochiq
 const a0=.62,a1=TAU-.62,pf=[[.455,.03],[.455,.50],[.50,.565],[.60,.565],[.665,.48],[.70,.03]];
 if(uz)cyl('rang',0,.30,cz,.72,.62,.56,lc(0x6e6860),{n:10});else{const m=n(26,12);surf('tosh',(u,w)=>{const a=a0+(a1-a0)*u,q=w*(pf.length-1),i=Math.min(pf.length-2,Math.floor(q)),t=q-i,R=mx(pf[i][0],pf[i+1][0],t),y=mx(pf[i][1],pf[i+1][1],t);return V(Math.sin(a)*R,y,cz+Math.cos(a)*R)},m,10,[.50,.42,.36],(u,w)=>[u*2.6,w*.8],1,(u,w)=>w<.3?.34:1);
  for(const g of[0,1]){const a=g?a1:a0,p=pf.map(([R,y])=>V(Math.sin(a)*R,y,cz+Math.cos(a)*R));for(const [i,j] of[[0,5],[1,4]]){const q=i===0?[p[0],p[5],p[4],p[1]]:[p[1],p[4],p[3],p[2]];if(!g)q.reverse();quad('tosh',...q,[.46,.38,.33],[[0,0],[.2,0],[.2,.3],[0,.3]])}}
  const N=n(11,8);for(let q=0;q<2;q++)for(let i=0;i<N-q;i++){const a=mx(a0+.10,a1-.10,(i+q*.5)/(N-1)),R=[.735,.675][q];xarsang(Math.sin(a)*R,[.165,.405][q],cz+Math.cos(a)*R,.215,.135,.125,a+Math.PI/2*0+r(-.12,.12),q?.94:.86,n(10,6))}
  for(const g of[1,-1])xarsang(g*.47,.13,cz+.63,.15,.14,.13,r(1),.8,n(9,6))}
 // kul va choʻgʻ, oʻtin
 if(!uz){cyl('rang',0,.075,cz+.08,.46,.36,.09,lc(0x4a4440),{n:14});for(let i=0;i<n(14,0);i++){const a=r(TAU),R=r(.05,.36);box('olov',Math.sin(a)*R,.13,cz+.05+Math.cos(a)*R,r(.05,.10),.05,r(.05,.09),k_(lc(0xff6a1e),r(.6,1.3)),{ry:r(3),rx:r(.5)})}
  for(let i=0;i<4;i++)cyl('yogoch',Math.cos(i*1.6)*.15,.20,cz+Math.sin(i*1.6)*.15,.045,.05,.58,lc(0x4a2e20),{rz:1.05,ry:-i*1.6,n:7});
  for(const [x,g,h] of[[-.14,.16,.13],[.10,-.10,.12],[.0,.02,.215]]){cyl('yogoch',x,h,cz+.62,.05,.058,.86,lc(0x8a5a38),{rx:Math.PI/2-.07,rz:g,n:n(9,6)})}
 }
 // qozon
 lathe('rang',0,0,cz,uz?[[.30,.50],[.55,.78],[.62,1.0],[.54,.98],[0,.90]]:[[.02,.44],[.22,.46],[.40,.56],[.515,.73],[.555,.90],[.565,.965],[.625,.985],[.632,1.005],[.62,1.02],[.545,1.015],[.525,.96],[.50,.86],[.40,.72],[0,.66]],Q,n(34,18,9));
 if(!uz){lathe('rang',0,0,cz,[[.558,.868],[.572,.876],[.575,.892],[.562,.902]],QY,n(34,18));for(const g of[1,-1]){pipe('rang',[...Array(9)].map((_,i)=>{const a=i/8*Math.PI;return V(g*(.60+.115*Math.sin(a)),.965+.02*Math.sin(a),cz+.13*Math.cos(a))}),.021,QY,n(8,5))}
  // qopqoq: oʻchoqqa suyab qoʻyilgan yogʻoch qopqoq
  const Z=cz-.02;cyl('yogoch',-1.04,.42,Z+.30,.40,.40,.045,lc(0xb07c4c),{rz:Math.PI/2-.42,ry:-.25,n:n(22,12),t:.9});if(l===0)box('yogoch',-1.085,.445,Z+.312,.05,.07,.52,lc(0x6d4a34),{rz:-.42,ry:-.25})}
 // soyabon: ikki ustun, toʻsin, qiya tom, parda
 const yg=uz?'rang':'yogoch',zu=-1.30;for(const g of[1,-1]){box(yg,g*1.42,1.14,zu,.13,2.34,.13,lc(0x7a4c32));if(!uz)box('tosh',g*1.42,.10,zu,.30,.22,.30,S);if(l===0)box('yogoch',g*1.20,2.06,zu,.07,.52,.07,lc(0x6a4430),{rz:g*.80})}
 box(yg,0,2.28,zu,3.24,.12,.12,lc(0x8a3a28));for(const g of[1,-1]){box(yg,0,2.505,zu+g*.33,3.50,.055,.78,lc(uz?0x8c4a34:0xa8553a),{rx:g*.46,t:.8});if(!uz)for(let i=0;i<9;i++)box('yogoch',-1.6+i*.4,2.55,zu+g*.33,.045,.035,.80,lc(0x5e3423),{rx:g*.46})}
 box(yg,0,2.70,zu,3.60,.10,.13,lc(0x5e3423));for(const g of[1,-1])for(const h of l?[]:[1,-1])box('yogoch',g*1.42,2.40,zu+h*.26,.08,.075,.56,lc(0x5e3423),{rx:h*.46});
 // parda: uch boʻlak mato, oʻrtasida kosa belgisi
 const ty=2.215,uzu=.62,mt=uz?'rang':'mato';for(let i=0;i<3;i++){const x0=-.96+i*.65;surf(mt,(u,w)=>V(x0+u*.62,ty-w*uzu,zu+(uz?0:.012*Math.sin(u*9+i)*w)),uz?1:5,uz?1:5,lc(0xd9452e),(u,w)=>[u,w],1);if(uz)surf(mt,(u,w)=>V(x0+u*.62,ty-w*uzu,zu-.01),1,1,lc(0xd9452e),(u,w)=>[u,w],0)}
 {const oq=lc(0xfff3dc),cx=.0,cy=ty-.36;for(const g of[1,-1]){const zz=zu+g*(uz?.03:.020);surf(mt,(u,w)=>{const a=Math.PI+u*Math.PI;return V(cx+Math.cos(a)*.17*w,cy+Math.sin(a)*.155*w,zz)},uz?6:12,1,oq,(u,w)=>[.5,(ty-(cy+Math.sin(Math.PI+u*Math.PI)*.155*w))/uzu],g>0?0:1);if(!uz){surf(mt,(u,w)=>V(cx-.20+u*.40,cy+.035-w*.035,zz),4,1,oq,(u,w)=>[.5,(ty-cy-.035+w*.035)/uzu],g>0?1:0);surf(mt,(u,w)=>V(cx-.075+u*.15,cy-.150-w*.032,zz),2,1,oq,(u,w)=>[.5,(ty-cy+.15+w*.032)/uzu],g>0?1:0);for(let i=0;i<3;i++)surf(mt,(u,w)=>V(cx-.09+i*.09+Math.sin(w*6)*.013+(u-.5)*.020,cy+.075+w*.115,zz),1,6,oq,(u,w)=>[.5,(ty-(cy+.075+w*.115))/uzu],g>0?0:1)}}}
 // stol: taxta, pichoq, sabzavot, goʻsht, kosalar
 const tx=1.36,tz=.50;for(const [a,b] of[[-1,-1],[1,-1],[-1,1],[1,1]])if(!uz)box('yogoch',tx+a*.24,.31,tz+b*.42,.07,.56,.07,lc(0x6d4a34));for(let i=0;i<(uz?1:4);i++)box(yg,tx+(uz?0:-.24+i*.16),.60,tz,uz?.66:.152,.055,1.04,lc(0xc08a56).map(v=>v*(uz?1:r(.9,1.08))),{t:.8});
 if(!uz){box('yogoch',tx,.41,tz-.42,.44,.05,.04,lc(0x6d4a34));box('yogoch',tx,.41,tz+.42,.44,.05,.04,lc(0x6d4a34));
  box('yogoch',tx-.02,.645,tz+.14,.36,.035,.46,lc(0xe0b47c),{ry:.12,t:1.2});
  // goʻsht va pichoq
  yumshoq(()=>{surf('rang',(u,w)=>{const A=-u*TAU,E=w*Math.PI,s=Math.sin(E);return V(tx-.06+Math.cos(A)*s*.115*(1+.12*Math.sin(A*2)),.69-Math.cos(E)*.034,tz+.05+Math.sin(A)*s*.085)},n(14,8),n(7,4),lc(0xc8483e),(u,w)=>[u,w]);if(l===0){surf('rang',(u,w)=>{const A=-u*TAU,E=w*Math.PI,s=Math.sin(E);return V(tx-.02+Math.cos(A)*s*.03,.712-Math.cos(E)*.016,tz+.05+Math.sin(A)*s*.028)},9,5,lc(0xfbe9dc),(u,w)=>[u,w]);box('rang',tx+.10,.668,tz+.20,.045,.006,.21,lc(0xdfe6ee),{ry:.5});cyl('rang',tx+.165,.674,tz+.34,.014,.016,.12,lc(0x4a2e20),{rx:Math.PI/2,rz:-.5,n:7});
   // sabzi boʻlaklari
   for(let i=0;i<5;i++)cyl('rang',tx-.10+i*.035,.672,tz+.28+r(-.012,.012),.022,.022,.012,lc(0xff8a2a),{rx:Math.PI/2*r(.0,.35),n:9})}
   // sabzi, piyoz, koʻkat
   for(let i=0;i<3;i++){const X=tx+.17,Z=tz-.30+i*.075;pipe('rang',[V(X+.10,.662,Z),V(X+.02,.664,Z+.004),V(X-.10,.652,Z+.01)],t=>mx(.034,.007,t),lc(0xff7a1e),n(9,5));if(l===0)for(let k=0;k<4;k++)pipe('rang',[V(X+.10,.665,Z),V(X+.17+r(.03),.68+r(.05),Z+r(-.04,.04))],t=>mx(.007,.003,t),lc(0x5fae3a),4)}
   for(const [X,Z,c,s] of[[-.16,-.36,0xe8b46a,1],[-.05,-.41,0xc06a8a,.95],[-.19,-.24,0xe8b46a,.85]])lathe('rang',tx+X,.627,tz+Z,[[.0,0],[.035*s,.006*s],[.055*s,.035*s],[.048*s,.068*s],[.018*s,.088*s],[.008*s,.115*s],[0,.118*s]],lc(c),n(14,8))});
  // kosalar
  for(let i=0;i<n(4,2);i++)lathe('rang',tx+.16,.63+i*.030,tz+.42,[[.035,0],[.04,.012],[.075,.035],[.092,.075],[.086,.075],[.068,.04],[0,.02]],i%2?lc(0xf6f1e4):lc(0x3f6fb8),n(20,10))}
 // qop guruch
 const qx=1.32,qz=-.56;lathe('rang',qx,.06,qz,[[.02,0],[.20,.0],[.262,.10],[.272,.30],[.240,.50],[.218,.55],[.270,.60],[.258,.625],[.205,.575],[.19,.54]].slice(0,uz?6:10),lc(0xd9c096),n(20,12,7));if(!uz){lathe('rang',qx,.06,qz,[[.21,.52],[.16,.565],[.07,.60],[0,.605]],lc(0xfffaf0),n(18,10));box('rang',qx-.175,.33,qz+.195,.16,.13,.012,lc(0xb84a34),{ry:-.74})}
 // oʻtin gʻarami va kunda
 const gx=-1.42;for(let q=0;q<3;q++)for(let i=0;i<3-q;i++){if(uz&&q!==1)continue;const X=gx+(i-(2-q)/2)*.21,Y=.165+q*.175;cyl(yg,X,Y,-.52,uz?.24:.098,uz?.24:.104,.78,lc(0x7a4e32).map(v=>v*r(.85,1.1)),{rx:Math.PI/2,n:n(11,7,6),cap:false});if(!uz)for(const g of[1,-1])cyl('rang',X,Y,-.52+g*.391,.095,.095,.006,lc(0xe2b47c).map(v=>v*r(.9,1.08)),{rx:Math.PI/2,n:n(11,7)})}
 if(!uz){const kx=-1.30,kz=.98;cyl('yogoch',kx,.26,kz,.245,.225,.44,lc(0x6e462e),{n:n(18,10),cap:false});cyl('rang',kx,.483,kz,.222,.222,.012,lc(0xdcae78),{n:n(18,10)});if(l===0){cyl('rang',kx,.490,kz,.13,.13,.004,lc(0xc89660),{n:16});cyl('rang',kx,.4925,kz,.06,.06,.003,lc(0xdcae78),{n:12})}
  yumshoq(()=>{cyl('yogoch',kx+.10,.71,kz-.05,.017,.02,.62,lc(0xc99a68),{rz:-.55,n:7});box('rang',kx-.045,.515,kz-.05,.17,.12,.035,lc(0xaab4c0),{rz:-.55})});
  // paqir
  const px=.92,pz=1.38;lathe('yogoch',px,.05,pz,[[.02,0],[.145,0],[.185,.30],[.17,.30],[.14,.10],[0,.09]],lc(0xb98452),n(18,10));for(const Y of[.07,.24])lathe('rang',px,.05,pz,[[.148+Y*.13,Y-.014],[.156+Y*.13,Y],[.152+Y*.13,Y+.014]],QY,n(18,10));cyl('rang',px,.29,pz,.165,.165,.006,lc(0x8fd0ea),{n:n(18,10)});yumshoq(()=>pipe('rang',[...Array(9)].map((_,i)=>{const a=i/8*Math.PI;return V(px+Math.cos(a)*.185,.34+Math.sin(a)*.17,pz)}),.008,QY,5))}
 // osilgan sarimsoq, qalampir, choʻmichlar va chiroq
 if(l===0)yumshoq(()=>{for(let i=0;i<7;i++){const X=-1.12+(i%2?.045:-.045)*(1-i*.09),Y=2.10-i*.082;lathe('rang',X,Y-.05,zu+.09,[[0,0],[.034,.012],[.040,.034],[.022,.058],[.006,.085]],lc(0xf7efe2),9)}for(let i=0;i<14;i++){const a=i*2.4,Y=2.12-i*.035,X=1.02,Z=zu+.09;pipe('rang',[V(X,Y,Z),V(X+Math.cos(a)*.04,Y-.03,Z+Math.sin(a)*.03),V(X+Math.cos(a)*.055,Y-.10,Z+Math.sin(a)*.045)],t=>mx(.014,.003,t),lc(i%4?0xd82a1c:0xe8541e),5)}pipe('rang',[V(-1.12,2.22,zu+.08),V(-1.12,1.55,zu+.09)],.006,lc(0xc9a870),4);pipe('rang',[V(1.02,2.22,zu+.08),V(1.02,1.6,zu+.09)],.006,lc(0x6a8a3a),4)});
 if(!uz){const m=CHIROQ.length;chochin(1.60,1.98,zu+.16,.40,lc(0xe8542e));CHIROQ.length=m;box('rang',1.60,2.20,zu+.16,.012,.20,.012,C.qora)}
}))}
// toʻqnashuv shakli: har buyum yaxlit, orasiga oyoq kirmaydi
const tana=()=>geom(chiqit(()=>keep(()=>{joy(0,0,0,0);const t='tosh',c=[1,1,1],cz=QZ0,zu=-1.30;cyl(t,0,-.36,0,R0+.05,R0,.87,c,{n:26});cyl(t,0,.51,cz,.80,.80,1.02,c,{n:22});box(t,-1.02,.40,cz+.28,.46,.80,.80,c);
 for(const g of[1,-1]){box(t,g*1.42,1.14,zu,.15,2.34,.15,c);box(t,g*1.42,.10,zu,.30,.22,.30,c);box(t,0,2.505,zu+g*.33,3.50,.085,.80,c,{rx:g*.46})}box(t,0,2.28,zu,3.24,.12,.12,c);box(t,0,2.70,zu,3.60,.10,.13,c);
 box(t,1.36,.35,.50,.68,.70,1.06,c);cyl(t,1.32,.35,-.56,.275,.275,.70,c,{n:14});box(t,-1.42,.33,-.52,.62,.66,.79,c);cyl(t,-1.30,.245,.98,.245,.245,.49,c,{n:14});cyl(t,.92,.19,1.38,.185,.19,.34,c,{n:12})})).tosh);
// alanga (oʻzi alohida, soya tashlamaydi)
const alanga=()=>chiqit(()=>keep(()=>{sd=77;joy(0,0,0,0);for(const [a,q,s] of[[0,0,.60],[.6,.17,.46],[2.4,.20,.42],[4.2,.19,.44],[5.4,.24,.36]])lathe('olov',Math.cos(a)*q,.10,QZ0+.04+Math.sin(a)*q,[[.12*s,0,lc(0xffe9a0)],[.23*s,.14*s,lc(0xffe08a)],[.21*s,.34*s,lc(0xffa83a)],[.13*s,.60*s,lc(0xff8a24)],[.05*s,.80*s,lc(0xe8481a)],[0,.94*s,lc(0xe8481a)]],lc(0xff9a2e),9)}));
export const suyuqM=new T.ShaderMaterial({uniforms:{t:U.t,uNight:U.night,k:{value:0},qx:{value:new T.Vector2(1e6,1e6)},c1:{value:new T.Color(.62,.27,.09)},c0:{value:new T.Color(.62,.27,.09)}},vertexShader:`varying vec2 q;varying float f;uniform vec2 qx;void main(){q=uv*2.-1.;
#ifdef USE_INSTANCING
 vec4 w=instanceMatrix*vec4(position,1.);
#else
 vec4 w=vec4(position,1.);
#endif
 f=1.-step(.7,distance(w.xz,qx));gl_Position=projectionMatrix*modelViewMatrix*w;}`,fragmentShader:`uniform float t,k,uNight;uniform vec3 c0,c1;varying vec2 q;varying float f;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){float d=length(q);if(d>1.)discard;float K=k*f,a=atan(q.y,q.x)+t*(.25+K*1.6)-d*2.2;vec3 c=mix(c0,c1,f);vec2 p=vec2(cos(a),sin(a))*d*3.;float v=n(p*1.5+t*.12)*.6+n(p*3.4-t*.2)*.4;vec3 r=mix(c*.62,c*1.22,smoothstep(.25,.8,v));
 // yogʻ tomchilari, sabzi va koʻkat boʻlaklari
 vec2 g=p*2.6,gi=floor(g);float e=h(gi);vec2 o=vec2(h(gi+7.),h(gi+13.))*.5+.25;float m=length(fract(g)-o);if(e>.45){vec3 b=e>.86?vec3(.36,.62,.16):e>.68?vec3(1.,.46,.08):e>.58?vec3(.55,.22,.13):vec3(1.,.74,.30);float R=e>.58?.17:.12;r=mix(r,b*(e>.58?1.:1.1),smoothstep(R,R*.72,m)*step(d,.93)*.92);}
 float b=0.;for(int i=0;i<6;i++){float s=float(i)*2.4,u=fract(t*(.35+.12*float(i)+K*.8)+h(vec2(s)));vec2 z=vec2(cos(s*1.7+floor(t*.35+h(vec2(s)))),sin(s*2.3))*.66;float l=length(q-z);b+=(smoothstep(.022,.0,abs(l-.11*u))*.6+smoothstep(.10*u,.0,l)*.12)*(1.-u);}
 r+=b*vec3(1.,.86,.6)*(.5+K*.5);r*=mix(1.,.30,smoothstep(.86,1.,d));r*=mix(1.,.62,uNight);gl_FragColor=vec4(r,1.);}`});
export let TM={},CHM=null,MT=null;
export function qoy(tx){const RL=(k,n,a,g,q)=>{const e=tx['r_'+k];return e?mat({map:tx[k],vertexColors:true,normalMap:e,normalScale:new T.Vector2(n,n)},{soft:1,rel:[a,g,q]}):mat({map:tx[k],vertexColors:true},{soft:1})};
 const M={tosh:RL('toshdevor',.75,.5,.05,26),yogoch:RL('yogoch',1.6,.6,.05,30),rang:mat({vertexColors:true},{soft:1,rim:.25}),mato:mat({vertexColors:true,side:T.DoubleSide},{soft:1,wind:'mato'}),chiroq:mat({vertexColors:true},{soft:1,glow:['.28','1.55*vec3(1.35,.78,.42)']}),olov:mat({vertexColors:true},{key:'olov',vb:'{float h=max(uv.y,0.);transformed.xz+=vec2(sin(uT*6.3+position.y*4.5+position.x*3.),cos(uT*5.1+position.y*3.7))*.075*h*h;transformed.y+=.07*h*sin(uT*8.7+position.x*9.);}',fe:'outgoingLight=diffuseColor.rgb*(1.15+.12*sin(uT*9.+vWP.y*6.));'})};
 MT=M;const LL=[0,1,2].map(l=>{const b=model(l);return Object.keys(b).filter(k=>b[k].I.length).map(k=>{const g=geom(b[k]);if(l===0){if(k!=='tosh')g.userData.yum=1;else{const q=tana(),I=q.index;g.userData.qob=q;g.userData.qat=1}}return[g,M[k]]})});
 TM.uch=LL.map(q=>q.reduce((s,[g])=>s+g.index.count/3,0));
 const t=new Tarq(LL,[26,72,215],3.2,[1,1,0]);t.qz=1;const f=new Tarq([[[geom(alanga().olov),M.olov]]],[95],1.2,[0]);f.qz=1;
 const sg=new T.CircleGeometry(.53,30);sg.rotateX(-Math.PI/2);sg.translate(0,.925,QZ0);const s=new Tarq([[[sg,suyuqM]]],[60],1,[0]);s.qz=1;
 // choʻmich: turganda qozon chetiga suyaladi, pishirayotganda qoʻlda aylanadi
 const cg=geom(chiqit(()=>keep(()=>{joy(0,0,0,0);cyl('rang',0,.52,0,.018,.022,1.0,lc(0xb98a5a),{n:8});lathe('rang',0,-.055,0,[[0,0],[.055,.012],[.078,.05],[.070,.05],[.05,.02],[0,.012]],lc(0x8f98a4),14)})).rang),c=new Tarq([[[cg,M.rang]]],[48],1,[1]);c.qz=1;cg.userData.yum=1;
 CHM=new T.Mesh(cg,M.rang);CHM.castShadow=true;CHM.visible=false;scene.add(CHM);
 const q1=new T.Quaternion().setFromUnitVectors(V(0,1,0),V(.62,.70,-.30).normalize()),lm=new T.Matrix4().compose(V(-.06,.90,QZ0+.04),q1,V(1,1,1));
 // joylar
 for(const [x,z,a] of JOYLAR){let y=H(x,z);t.add(x,z,1,{a,y,sink:0});const it=t.it.at(-1);f.add(x,z,1,{a,y,sink:0});s.add(x,z,1,{a,y,sink:0});c.add(x,z,1,{a,y,sink:0});const ci=c.it.at(-1);ci.m.multiply(lm);
  const o={id:'taom',n:L.length,nom:'Oʻchoq',e:'🍲',izoh:'Goʻshtdan mazali taom pishadi. Taom jonni toʻldiradi',x,z,y,a,h:[0,-.82],ha:0,k:[0,0],m:[.12,.12,1.10,4.3,.10],ci,cm:ci.m.clone(),it};L.push(o);
  const cs=Math.cos(a),sn=Math.sin(a),w=(X,Z)=>[x+X*cs+Z*sn,z-X*sn+Z*cs];const e=w(0,QZ0+.55),d=w(1.60,-1.14);CHIROQ.push([e[0],y+.35,e[1],1.5,lc(0xffa040)],[d[0],y+1.98,d[1],.4,lc(0xe8542e)]);
  TOSIQ.push([x,z,1.95,0,a,y+1,y-1,1]);
  for(const q of TARQ)if(!q.qz&&!q.xm&&q.rad<=1.9)for(let i=q.it.length;i--;)if(Math.hypot(q.it[i].x-x,q.it[i].z-z)<2.35)q.it.splice(i,1);
  for(let i=BUTA.length;i--;)if(Math.hypot(BUTA[i][0]-x,BUTA[i][1]-z)<2.9)BUTA.splice(i,1)}
 for(const q of[t,f,s,c])q.build();TM.t=t;TM.f=f;TM.s=s;TM.c=c;return L.length}
export const yer=()=>{for(const [x,z] of JOYLAR)yerTozala(x,z)};
// oʻchoq ostidan oʻtni olib, tuproq qoʻyadi
function yerTozala(x,z){const g=(A,N,SZ,k,of,f)=>{const X=(x/SZ+.5)*N,Z=(z/SZ+.5)*N,q=3.4/SZ*N;if(X<q||Z<q||X>N-q||Z>N-q)return;for(let j=Math.floor(Z-q);j<=Z+q;j++)for(let i=Math.floor(X-q);i<=X+q;i++){const d=Math.hypot((i+.5-X),(j+.5-Z))/N*SZ,o=(j*N+i)*k+of;A[o]=f(A[o],d)}},hf=T.DataUtils.toHalfFloat,fh=T.DataUtils.fromHalfFloat,ot=(v,d)=>hf(fh(v)*ss(2.05,3.1,d)),tp=(v,d)=>Math.max(v,255*ss(3.0,1.9,d));
 if(RAW.h)g(RAW.h,1024,512,2,1,ot);if(RAW.hf)g(RAW.hf,1536,1536,2,1,ot);if(MF)g(MF.image.data,1536,1536,4,2,tp);if(RAW.m)g(RAW.m,1024,256,4,2,tp)}
export const joyi=(u,X,Z)=>{const c=Math.cos(u.a),s=Math.sin(u.a);return[u.x+X*c+Z*s,u.z-X*s+Z*c]};
export const yaqin=(x,z,r)=>{let b=null,bd=r;for(const u of L){if(Math.abs(u.x-x)>r||Math.abs(u.z-z)>r)continue;const d=Math.hypot(u.x-x,u.z-z);if(d<bd){bd=d;b=u}}return b};
