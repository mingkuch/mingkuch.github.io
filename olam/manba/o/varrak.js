// Varrak: adras matodan qanot, bambuk qovurgʻa, dumli lentalar. Shamol ustunlari
import {T,V,TAU,cl,mx,ss,U,scene,mat} from './core.js';
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
let sd=11;const rn=(a=1,b)=>{sd=(sd*16807)%2147483647;const v=sd/2147483647;return b===undefined?v*a:a+v*(b-a)};
// adras naqshi: chetlari tuklangan rang-barang yoʻllar, oʻrtasi simmetrik
export const adrasT=(S=1024)=>{const [c,x]=cv(S,S/2),H=S/2,f=S/1024;x.fillStyle='#fbf3df';x.fillRect(0,0,S,H);
 // tuklangan chetli shakl: gorizontal chiziqchalar bilan chiziladi
 const tuk=(cx,cy,w,h,kr,rang,n=1)=>{for(const m of n?[cx,S-cx]:[cx])for(let y=-h/2;y<h/2;y+=2*f){const k=kr(y/h+.5);if(k<=0)continue;const W=w*k;x.fillStyle=rang;const a=rn(-9,9)*f,b=rn(-9,9)*f;x.fillRect(m-W/2+a,cy+y,W-a+b,2.4*f);x.globalAlpha=.45;x.fillRect(m-W/2+a-rn(12)*f,cy+y,W-a+b+rn(24)*f,1.2*f);x.globalAlpha=1}};
 const bod=t=>Math.sin(Math.PI*cl(t))**.6,rom=t=>1-Math.abs(t*2-1),nok=t=>t<.35?ss(0,.35,t)*.8+.2:1-(t-.35)/.65;
 const Y=[['#c3202f',.055],['#fbf3df',.10],['#1d5fae',.145],['#f3b61f',.20],['#c3202f',.27],['#fbf3df',.335],['#0f8a5f',.39],['#f3b61f',.44],['#c3202f',.5]];
 let p=0;for(const [r,e] of Y){const a=p*S,b=e*S;for(const s of[0,1])for(let y=0;y<H;y+=2*f){const j=rn(-5,5)*f,k=rn(-5,5)*f,q0=s?S-b:a,q1=s?S-a:b;x.fillStyle=r;x.fillRect(q0+j-2,y,q1-q0+k-j+4,2.4*f)}p=e}
 for(let i=0;i<3;i++){const y=H*(.17+i*.33);tuk(S*.5,y,150*f,150*f,rom,'#fbf3df',0);tuk(S*.5,y,108*f,112*f,rom,'#1d5fae',0);tuk(S*.5,y,62*f,66*f,rom,'#f3b61f',0);tuk(S*.5,y,24*f,30*f,rom,'#c3202f',0);
  tuk(S*.365,y+H*.12,86*f,140*f,nok,'#c3202f');tuk(S*.365,y+H*.12,50*f,96*f,nok,'#fbf3df');tuk(S*.365,y+H*.12,22*f,54*f,nok,'#1d5fae');
  tuk(S*.235,y,96*f,132*f,bod,'#fbf3df');tuk(S*.235,y,62*f,92*f,bod,'#6a2a8c');tuk(S*.235,y,28*f,46*f,bod,'#f3b61f');
  tuk(S*.122,y+H*.12,58*f,120*f,rom,'#f3b61f');tuk(S*.122,y+H*.12,28*f,70*f,rom,'#c3202f')}
 // toʻqima iplari
 x.globalAlpha=.10;for(let y=0;y<H;y+=2){x.fillStyle=y%4?'#000':'#fff';x.fillRect(0,y,S,1)}for(let i=0;i<S;i+=2){x.fillStyle=i%4?'#000':'#fff';x.fillRect(i,0,1,H)}x.globalAlpha=1;
 // old va orqa zar hoshiya
 for(const [y,h] of[[0,20],[H-24,24]]){x.fillStyle='#8a1524';x.fillRect(0,y*1,S,h*f);x.fillStyle='#ffd36a';x.fillRect(0,y+(y?0:h*f-4*f),S,4*f);for(let i=0;i<S;i+=26*f){x.beginPath();x.arc(i+13*f,y+h*f*.5,5*f,0,7);x.fill()}}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
export const EN=2.15,ORQA=1.55; // yarim en, uzunlik
// qanot sirti: u -1..1, v 0 (old) .. 1 (orqa)
const QV=[-1,-.62,-.22,.22,.62,1];
const sirt=(u,v,o=V())=>{const a=Math.abs(u);let i=0;while(i<4&&u>QV[i+1])i++;const t=(u-QV[i])/(QV[i+1]-QV[i]),b=Math.sin(Math.PI*cl(t)),x=u*EN*(1-.05*a*a),oldi=-.62*a*a-.10*(1-a),orq=oldi+ORQA*(1-.42*a**1.6)-.17*b,z=mx(oldi,orq,v);
 return o.set(x,.46*(1-a*a)-.10*a**4+.13*b*Math.sin(Math.PI*cl(v*.92+.06))+.07*Math.sin(Math.PI*v),z)};
const pipe=(P,r,k=6)=>new T.TubeGeometry(new T.CatmullRomCurve3(P),Math.max(6,P.length*3),r,k,false);
export function varrakYasa(tx){const g=new T.Group(),u={vY:{value:0},vK:{value:1}};
 {const n=60,m=12,p=[],uv=[],I=[],q=V();for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){sirt(i/n*2-1,j/m,q);p.push(q.x,q.y,q.z);uv.push(i/n,1-j/m)}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;I.push(a,a+n+1,a+1,a+1,a+n+1,a+n+2)}
  const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(p,3));e.setAttribute('uv',new T.Float32BufferAttribute(uv,2));e.setIndex(I);e.computeVertexNormals();
  const M=mat({map:tx,side:T.DoubleSide},{soft:1,key:'vrk',vb:'{float v=1.-uv.y,b=abs(sin((uv.x*2.-1.)*7.8));transformed.y+=(sin(uT*15.+position.x*5.+v*7.)*.022+sin(uT*8.3-position.x*3.+v*4.)*.018)*v*(.35+b);}'});
  const k=new T.Mesh(e,M);k.castShadow=true;k.receiveShadow=false;g.add(k);g.mato=k}
 const yog=mat({color:0xd9a54e},{soft:1}),zar=mat({color:0xffc94a},{soft:1}),qiz=mat({color:0xb51f33},{soft:1});const qosh=(G,M)=>{const m=new T.Mesh(G,M);m.castShadow=true;g.add(m);return m};
 for(const e of QV){const P=[];for(let k=0;k<=6;k++){const q=sirt(e,k/6*.99);q.y-=.022;P.push(q)}qosh(pipe(P,.018),yog)}
 {const P=[];for(let k=0;k<=24;k++){const q=sirt(k/12-1,0);q.y-=.012;q.z-=.012;P.push(q)}qosh(pipe(P,.030,8),yog)}
 {const P=[];for(let k=0;k<=16;k++){const q=sirt((k/8-1)*.62,.5);q.y-=.032;P.push(q)}qosh(pipe(P,.016),yog)}
 // tutqich: pastdagi tayoq va arqonlar
 const TY=-.62,TZ=.28;g.tut=[V(-.27,TY,TZ),V(.27,TY,TZ)];qosh(new T.CylinderGeometry(.021,.021,.92,10).rotateZ(Math.PI/2).translate(0,TY,TZ),yog);for(const s of[-1,1]){qosh(new T.SphereGeometry(.036,10,8).translate(s*.46,TY,TZ),zar);for(const h of[.27])qosh(new T.CylinderGeometry(.027,.027,.15,10).rotateZ(Math.PI/2).translate(s*h,TY,TZ),qiz);
  for(const [a,b] of[[.22,.06],[.62,.10],[.22,.72]]){const q=sirt(s*a,b);q.y-=.03;qosh(pipe([V(s*.44,TY,TZ),V(s*.44,TY,TZ).lerp(q,.5),q],.008,5),yog)}}
 // popuklar
 for(const s of[-1,1]){const q=sirt(s,.98);qosh(new T.SphereGeometry(.05,10,8).translate(q.x,q.y-.03,q.z),zar);qosh(new T.ConeGeometry(.055,.24,10).translate(q.x,q.y-.17,q.z),qiz)}
 // lentalar
 const L=(x0,rang,rang2,uz)=>{const n=36,p=[],uv=[],c=[],I=[],A=new T.Color(rang),B=new T.Color(rang2);for(let i=0;i<=n;i++){const t=i/n;for(const s of[-1,1]){p.push(s*.07*(1-t*.55),0,t*uz);uv.push(s*.5+.5,t);const k=(i/2|0)%4===0?B:A;c.push(k.r,k.g,k.b)}if(i<n){const a=i*2;I.push(a,a+1,a+2,a+2,a+1,a+3)}}const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(p,3));e.setAttribute('normal',new T.Float32BufferAttribute(p.map((_,i)=>i%3===1?1:0),3));e.setAttribute('uv',new T.Float32BufferAttribute(uv,2));e.setAttribute('color',new T.Float32BufferAttribute(c,3));e.setIndex(I);
  const m=new T.Mesh(e,mat({vertexColors:true,side:T.DoubleSide},{soft:1,key:'vrl',vb:`{float t=uv.y,f=${(x0*3+2).toFixed(2)};transformed.x+=sin(uT*6.+f-t*8.)*.24*t;transformed.y+=(sin(uT*7.3+f*2.-t*9.)*.22-.35*t)*t;}`}));const q=sirt(x0,.97);m.position.set(q.x,q.y,q.z);m.frustumCulled=false;m.castShadow=true;g.add(m)};
 L(-.22,0xd12a3c,0xffd36a,2.6);L(.22,0x1d6fc0,0xffd36a,2.6);L(0,0xffc42e,0xc3202f,3.3);
 g.visible=false;return g}
/* --- shamol ustuni: yuqoriga aylanib koʻtariladigan oqim --- */
const OQ={c:{value:new T.Color(.70,1.05,1.12)}};
export function shamolYasa(L){const g=new T.CylinderGeometry(1,1,1,40,14,true);g.translate(0,.5,0);
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{uT:U.t,c:OQ.c,nt:U.night},
  vertexShader:'attribute vec4 st;uniform float uT;varying vec2 q;varying float d,s,yz;void main(){q=uv;s=st.z;vec3 p=position;float w=1.+.10*sin(p.y*9.-uT*2.+st.w);p.xz*=st.x*w*(.82+.30*p.y);p.y*=st.y;vec4 w4=modelMatrix*instanceMatrix*vec4(p,1.);d=distance(w4.xyz,cameraPosition);yz=abs(dot(normalize(vec2(position.x,position.z)),normalize(cameraPosition.xz-w4.xz)));gl_Position=projectionMatrix*viewMatrix*w4;}',
  fragmentShader:'uniform vec3 c;uniform float uT,nt;varying vec2 q;varying float d,s,yz;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float n(vec2 x,float w){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);float a=mod(i.x,w),b=mod(i.x+1.,w);return mix(mix(h(vec2(a,i.y)),h(vec2(b,i.y)),f.x),mix(h(vec2(a,i.y+1.)),h(vec2(b,i.y+1.)),f.x),f.y);}void main(){float y=q.y,x=q.x+y*.85*s;float a=n(vec2(fract(x)*14.,y*4.5-uT*1.5),14.),b=n(vec2(fract(x+.3)*26.,y*7.-uT*2.4),26.);float l=smoothstep(.60,.86,a)*.55+smoothstep(.70,.93,b)*.55;l*=smoothstep(0.,.07,y)*smoothstep(1.,.62,y);l+=.05*smoothstep(0.,.1,y)*smoothstep(1.,.2,y);l*=smoothstep(170.,70.,d)*smoothstep(.6,3.,d)*mix(1.,.55,nt)*smoothstep(0.,.75,yz)*.72;vec3 k=mix(c,vec3(1.15),smoothstep(.5,1.,l));gl_FragColor=vec4(k*l*.62,l*.30);}'});
 const N=L.length*2,I=new T.InstancedMesh(g,m,N),A=new Float32Array(N*4),M=new T.Matrix4();L.forEach((q,i)=>{for(const k of[0,1]){const j=i*2+k;M.makeTranslation(q.x,q.y,q.z);I.setMatrixAt(j,M);A.set([q.r*(k?.62:1),q.h*(k?.93:1),k?-1:1,i*1.7+k],j*4)}});g.setAttribute('st',new T.InstancedBufferAttribute(A,4));I.frustumCulled=false;I.renderOrder=5;scene.add(I);return I}
