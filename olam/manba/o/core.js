// Asosiy: ekran, yorugʻlik, materiallar, porlash
import * as T from 'three';
export {T};export const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),TAU=Math.PI*2,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mx=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
let sd=12345;export const seed=s=>sd=s,rs=()=>sd,R=(a=1,b)=>{sd=(sd*16807)%2147483647;const r=(sd-1)/2147483646;return b===undefined?r*a:a+r*(b-a)};
export const ren=new T.WebGLRenderer({canvas:document.getElementById('c'),antialias:false,powerPreference:'high-performance'});ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.info.autoReset=false;
export const scene=new T.Scene(),cam=new T.PerspectiveCamera(52,1,.12,1600);scene.fog=new T.Fog(0xffffff,1,2);
export const U={t:{value:0},sun:{value:V(-.55,.62,.6).normalize()},fogC:{value:new T.Color()},fogS:{value:new T.Color()},fogD:{value:.0032},rim:{value:new T.Color()},hero:{value:V()},iz:{value:[...Array(8)].map(()=>new T.Vector4(0,-99,0,0))},night:{value:0},wind:{value:1},leafT:{value:new T.Color()},water:{value:0}};
export const hemi=new T.HemisphereLight(0xffffff,0xffffff,1),sun=new T.DirectionalLight(0xffffff,1);scene.add(hemi,sun,sun.target);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-46,right:46,top:46,bottom:-46,near:1,far:220});sun.shadow.bias=-.0006;sun.shadow.normalBias=.06;sun.shadow.radius=2.2;
/* --- umumiy shader boʻlaklari --- */
const C=T.ShaderChunk;
C.gradientmap_pars_fragment=`vec3 getGradientIrradiance(vec3 n,vec3 l){float d=dot(n,l);
#ifdef YUMSHOQ
 float k=clamp(d*.82+.2,0.,1.);k=mix(k,smoothstep(.02,.45,d),.55);return vec3(k);
#else
 float k=smoothstep(-.03,.14,d);return vec3(k)+vec3(.30,.07,.03)*smoothstep(-.16,.04,d)*(1.-smoothstep(.04,.24,d));
#endif
}`;
C.fog_pars_vertex='varying vec3 vWP;';C.fog_vertex='vWP=cameraPosition+transpose(mat3(viewMatrix))*mvPosition.xyz;';
C.fog_pars_fragment=`varying vec3 vWP;uniform vec3 fogC,fogS,uSun;uniform float fogD;
vec3 tuman(vec3 c,vec3 w){vec3 v=w-cameraPosition;float d=length(v);v/=d;float f=1.-exp(-pow(d*fogD,1.35));f*=mix(.42,1.,exp(-max(w.y-4.,0.)*.022));float s=pow(max(dot(v,uSun),0.),5.);return mix(c,mix(fogC,fogS,s),min(f,.97));}`;
C.fog_fragment='gl_FragColor.rgb=tuman(gl_FragColor.rgb,vWP);';
export const SH=(m,s)=>Object.assign(s.uniforms,{uT:U.t,uSun:U.sun,fogC:U.fogC,fogS:U.fogS,fogD:U.fogD,uRim:U.rim,uHero:U.hero,uIz:U.iz,uNight:U.night,uWind:U.wind,uLeafT:U.leafT});
const WIND=`uniform float uT,uWind;uniform vec3 uHero;uniform vec4 uIz[8];
// iz: Natsu bosib oʻtgan joylar (yoʻnalish.xy, kuch)
vec3 itar(vec2 o,float y,float R){vec3 b=vec3(0.);for(int i=0;i<8;i++){vec2 v=o-uIz[i].xz;float d=length(v)+1e-4,a=uIz[i].w*smoothstep(R,R*.3,d)*step(abs(uIz[i].y-y),1.1);if(a>b.z)b=vec3(v/d,a);}return b;}
float esh(vec2 p){return sin(p.x*.13+p.y*.09-uT*1.35)*.5+sin(p.x*.31-p.y*.22-uT*2.1)*.3+sin(p.x*.05+p.y*.41+uT*.9)*.2;}`;
let no=0;
// k: {soft, wind:'barg'|'mato', rim, sss, glow}
export function mat(p={},k={}){const m=new T.MeshToonMaterial(p),id='m'+JSON.stringify(k,(n,v)=>n==='u'&&v?Object.keys(v):v);if(k.soft)m.defines={...m.defines,YUMSHOQ:1};
 m.onBeforeCompile=s=>{SH(m,s);if(k.u)Object.assign(s.uniforms,k.u);
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+WIND+(k.vp||'')).replace('#include <begin_vertex>',`#include <begin_vertex>
  ${k.wind?`{mat4 im=modelMatrix;
  #ifdef USE_INSTANCING
   im=modelMatrix*instanceMatrix;
  #endif
  vec3 wp=(im*vec4(transformed,1.)).xyz;float e=esh(wp.xz)*uWind;`+(k.wind==='barg'?`float hh=clamp(transformed.y*.16,0.,1.);transformed.x+=e*.16*hh+sin(uT*3.1+wp.x*2.+wp.y*3.)*.028*hh*uWind;transformed.z+=e*.09*hh+cos(uT*2.7+wp.z*2.3+wp.y*2.)*.028*hh*uWind;`:k.wind==='gul'?`transformed.xz+=e*.10*clamp(transformed.y,0.,1.)*vec2(1.,.6);vec3 o0=(im*vec4(0.,0.,0.,1.)).xyz,iz=itar(o0.xz,o0.y,${(k.iR||.85).toFixed(2)});if(iz.z>.002){vec3 rl=(im*vec4(transformed,1.)).xyz-o0;float th=iz.z*${(k.eg||1.2).toFixed(2)},du=dot(rl.xz,iz.xy),cs=cos(th),sn=sin(th);vec3 nw=rl;nw.xz+=iz.xy*(du*cs+rl.y*sn-du+iz.z*${(k.sr||0).toFixed(2)});nw.y=max(rl.y*cs-du*sn,min(rl.y,.03));mat3 m3=mat3(im);transformed=transpose(m3)*nw/dot(m3[0],m3[0]);}`:k.wind==='buta'?`transformed.xz+=e*.05*clamp(transformed.y,0.,1.)*vec2(1.,.6);for(int i=0;i<4;i++){vec2 hv=wp.xz-uIz[i].xz;float d=length(hv)+1e-3,q=.30*smoothstep(.95,.0,d)*uIz[i].w*step(uIz[i].y-.4,wp.y)*step(wp.y,uIz[i].y+1.9);if(q>0.){mat3 m3=mat3(im);transformed+=transpose(m3)*vec3(hv.x/d*q,-q*.9*clamp(wp.y-uIz[i].y,0.,1.),hv.y/d*q)/dot(m3[0],m3[0]);}}`:`float hh=uv.y;transformed.z+=(sin(uT*2.6+wp.x*2.4)*.5+e)*.09*hh*uWind;transformed.x+=e*.03*hh;`)+'}':''}${k.vb||''}`);
  if(k.nup)s.vertexShader=s.vertexShader.replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>\nobjectNormal=normalize(objectNormal+vec3(0.,${k.nup},0.));`);
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uT,uNight;uniform vec3 uRim,uLeafT;'+(k.fp||''));
  if(k.sss)s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;').replace('#include <opaque_fragment>',`{float b=pow(max(dot(normalize(vViewPosition),-normalize((viewMatrix*vec4(uSun,0.)).xyz)),0.),2.5);outgoingLight+=diffuseColor.rgb*uLeafT*(b*1.5+.10);outgoingLight=mix(outgoingLight,diffuseColor.rgb*(1.+.0*b),.10);}\n#include <opaque_fragment>`);
  if(k.rim)s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`{vec3 vv=normalize(vViewPosition);float f=1.-max(dot(vv,normal),0.);vec3 L=normalize((viewMatrix*vec4(uSun,0.)).xyz);float r=smoothstep(.62,.78,f)*smoothstep(-.35,.5,dot(normal,L));outgoingLight+=diffuseColor.rgb*uRim*r*${k.rim.toFixed(2)};}\n#include <opaque_fragment>`);
  if(k.glow)s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`outgoingLight+=diffuseColor.rgb*mix(vec3(${k.glow[0]}),${k.glow[1]},uNight);\n#include <opaque_fragment>`);
  if(k.nf)s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>',k.nf);if(k.fd)s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',k.fd);if(k.fe)s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',k.fe+'\n#include <opaque_fragment>')};
 m.customProgramCacheKey=()=>id+(k.key||'');return m}
/* --- chegara chizigʻi --- */
export const outline=(w=.0035,c=0x1a1030)=>{const m=new T.MeshBasicMaterial({color:c,side:T.BackSide});m.onBeforeCompile=s=>{SH(m,s);s.vertexShader=s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>\n{vec3 nn=normalize(normalMatrix*objectNormal);mvPosition.xyz+=nn*${w.toFixed(4)}*clamp(-mvPosition.z*.42,.35,3.2);gl_Position=projectionMatrix*mvPosition;}`).replace('#include <beginnormal_vertex>','').replace('#include <skinnormal_vertex>','').replace('#include <begin_vertex>','#include <begin_vertex>').replace('#include <skinbase_vertex>','#include <beginnormal_vertex>\n#include <skinbase_vertex>\n#include <skinnormal_vertex>')};m.customProgramCacheKey=()=>'ol'+w;return m};
/* --- porlash (bloom) + rang --- */
export const POST=(()=>{const F={hit:{value:0},mono:{value:0},vig:{value:.36},ex:{value:1},warm:{value:new T.Vector3(1,1,1)}},half=ren.extensions.has('EXT_color_buffer_float')||ren.extensions.has('EXT_color_buffer_half_float');
 const o={type:half?T.HalfFloatType:T.UnsignedByteType,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false},main=new T.WebGLRenderTarget(4,4,{...o,depthBuffer:true,samples:4}),N=6,D=[],P=[];for(let i=0;i<N;i++){D.push(new T.WebGLRenderTarget(4,4,o));P.push(new T.WebGLRenderTarget(4,4,o))}
 const vs='varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',sh=(u,f)=>new T.ShaderMaterial({uniforms:u,vertexShader:vs,fragmentShader:'varying vec2 v;'+f,depthTest:false,depthWrite:false});
 const down=sh({t:{value:null},p:{value:new T.Vector2()},th:{value:0}},'uniform sampler2D t;uniform vec2 p;uniform float th;vec3 s(vec2 o){vec3 c=min(texture2D(t,v+o*p).rgb,vec3(9.));if(th>0.){float m=max(c.r,max(c.g,c.b));c*=smoothstep(th,th+.7,m);}return c;}void main(){gl_FragColor=vec4((s(vec2(0.))*4.+s(vec2(1.,1.))+s(vec2(-1.,1.))+s(vec2(1.,-1.))+s(vec2(-1.,-1.)))/8.,1.);}');
 const up=sh({t:{value:null},b:{value:null},p:{value:new T.Vector2()}},'uniform sampler2D t,b;uniform vec2 p;void main(){vec3 c=texture2D(t,v+vec2(p.x*2.,0.)).rgb+texture2D(t,v-vec2(p.x*2.,0.)).rgb+texture2D(t,v+vec2(0.,p.y*2.)).rgb+texture2D(t,v-vec2(0.,p.y*2.)).rgb;c+=2.*(texture2D(t,v+p).rgb+texture2D(t,v-p).rgb+texture2D(t,v+vec2(p.x,-p.y)).rgb+texture2D(t,v+vec2(-p.x,p.y)).rgb);gl_FragColor=vec4(c/12.+texture2D(b,v).rgb,1.);}');
 const fin=sh({t:{value:null},b:{value:null},px:{value:new T.Vector2()},...F},`uniform sampler2D t,b;uniform vec2 px;uniform float hit,mono,vig,ex;uniform vec3 warm;
 vec3 tm(vec3 x){vec3 a=x*(x*2.15+.05)/(x*(x*1.9+.62)+.14);return mix(a,min(x,1.),.32);}
 vec3 rg(vec3 c){c*=ex*warm;float m=max(c.r,max(c.g,c.b));if(m>1.3)c=mix(c,vec3(m),clamp((m-1.3)*.13,0.,.75));return tm(c);}
 float lu(vec3 c){return sqrt(max(0.,dot(c,vec3(.3,.59,.11))));}
 float L(vec2 u){return lu(rg(texture2D(t,u).rgb));}
 void main(){vec2 q=v-.5;vec3 c;if(hit>.01){vec2 k=q*hit*.02;c=vec3(texture2D(t,v+k).r,texture2D(t,v).g,texture2D(t,v-k).b);}else c=texture2D(t,v).rgb;vec3 bl=texture2D(b,v).rgb*.15;
 if(hit<=.01){float a=L(v+vec2(-1.,-1.)*px),b1=L(v+vec2(1.,-1.)*px),d=L(v+vec2(-1.,1.)*px),e=L(v+px),m0=lu(rg(c)),mi=min(m0,min(min(a,b1),min(d,e))),ma=max(m0,max(max(a,b1),max(d,e)));if(ma-mi>max(.045,ma*.11)){vec2 r=vec2(-((a+b1)-(d+e)),(a+d)-(b1+e));float k=1./(min(abs(r.x),abs(r.y))+max((a+b1+d+e)*.03125,.0078));r=clamp(r*k,-6.,6.)*px;vec3 A=.5*(rg(texture2D(t,v-r*.1667).rgb+bl)+rg(texture2D(t,v+r*.1667).rgb+bl)),B=A*.5+.25*(rg(texture2D(t,v-r*.5).rgb+bl)+rg(texture2D(t,v+r*.5).rgb+bl));float lb=lu(B);c=(lb<mi||lb>ma)?A:B;}else c=rg(c+bl);}else c=rg(c+bl);float l=dot(c,vec3(.3,.59,.11));{float ma=max(c.r,max(c.g,c.b)),mi=min(c.r,min(c.g,c.b)),st=(ma-mi)/max(ma,1e-3);c=mix(vec3(l),c,1.12-.30*smoothstep(.70,1.,st));}c=mix(c,vec3(l)*vec3(.7,.85,1.1),mono);c*=1.-dot(q,q)*vig;c=clamp(c,0.,1.);
 c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;gl_FragColor=vec4(c,1.);}`);
 const sc=new T.Scene(),cm=new T.Camera(),q=new T.Mesh(new T.PlaneGeometry(2,2),down);q.frustumCulled=false;sc.add(q);const pass=(m,to)=>{q.material=m;ren.setRenderTarget(to);ren.render(sc,cm)};
 return{F,main,half,size(w,h){main.setSize(w,h);for(let i=0;i<N;i++){const a=Math.max(2,w>>i+1),b=Math.max(2,h>>i+1);D[i].setSize(a,b);P[i].setSize(a,b)}},
 render(){ren.info.reset();ren.setRenderTarget(main);ren.render(scene,cam);const au=ren.shadowMap.autoUpdate;ren.shadowMap.autoUpdate=false;let s=main;for(let i=0;i<N;i++){down.uniforms.t.value=s.texture;down.uniforms.p.value.set(1/s.width,1/s.height);down.uniforms.th.value=i?0:1.05;pass(down,D[i]);s=D[i]}
 for(let i=N-1;i--;){up.uniforms.t.value=s.texture;up.uniforms.b.value=D[i].texture;up.uniforms.p.value.set(.5/s.width,.5/s.height);pass(up,P[i]);s=P[i]}fin.uniforms.t.value=main.texture;fin.uniforms.b.value=s.texture;fin.uniforms.px.value.set(1/main.width,1/main.height);pass(fin,null);ren.shadowMap.autoUpdate=au}}})();
/* --- yuklash --- */
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
export const LD={n:0,b:0,on:null};const FX=typeof __F__==='undefined'?{}:__F__;let kesh=null;const keshP=(async()=>{try{kesh=await caches.open('mingkuch-olam')}catch(e){}})();
const url=u=>{const h=FX[u.replace(/^a\//,'')];return h?u+'?'+h:u};
const oqi=async(r)=>{if(!r.body)return r.arrayBuffer();const rd=r.body.getReader(),ch=[];let n=0;for(;;){const{done,value}=await rd.read();if(done)break;ch.push(value);n+=value.length;LD.b+=value.length;LD.on?.(LD.b)}const o=new Uint8Array(n);let i=0;for(const c of ch){o.set(c,i);i+=c.length}return o.buffer};
// avval telefondagi nusxadan, boʻlmasa internetdan (uch marta urinadi)
const buf=async u=>{await keshP;const U=url(u);if(kesh&&U!==u)try{const r=await kesh.match(U);if(r){LD.kesh=(LD.kesh||0)+1;return await oqi(r)}}catch(e){}for(let k=0;;k++){const b0=LD.b;try{const r=await fetch(U);if(!r.ok)throw Error(u+' '+r.status);const b=await oqi(r);if(kesh&&U!==u)kesh.put(U,new Response(b.slice(0),{headers:{'content-type':'application/octet-stream'}})).catch(()=>{});return b}catch(e){if(k>=3)throw e;await new Promise(r=>setTimeout(r,900*(k+1)))}}};
export const tozala=async()=>{if(!kesh)return;try{const ok=new Set(Object.entries(FX).map(([f,h])=>'a/'+f+'?'+h));for(const q of await kesh.keys())if(![...ok].some(o=>q.url.endsWith('/'+o)))await kesh.delete(q)}catch(e){}};
// rasmlar navbat bilan ochiladi va darrov videokartaga oʻtadi (xotira toʻlmasin)
export const YEN={v:false};let nav=Promise.resolve();const navbat=f=>{const p=nav.then(f);nav=p.catch(()=>{});return p};
const yukla=async t=>{let im=t.image;if(YEN.v&&im&&Math.max(im.width,im.height)>1024)try{const k=await createImageBitmap(im,{resizeWidth:im.width>>1,resizeHeight:im.height>>1,resizeQuality:'high',premultiplyAlpha:'none',colorSpaceConversion:'none'});im.close?.();t.image=im=k}catch(e){}t.needsUpdate=true;ren.initTexture(t);im.close?.();await new Promise(r=>setTimeout(r,0))};
const G=new GLTFLoader();export const load={buf,json:async u=>JSON.parse(new TextDecoder().decode(await buf(u))),glb:async u=>{const b=await buf(u);return navbat(async()=>{const g=await G.parseAsync(b,''),S=new Set();g.scene.traverse(o=>{if(o.isMesh&&o.material.map)S.add(o.material.map)});for(const t of S){t.anisotropy=8;await yukla(t)}return g})},
 tex:async(u,o={})=>{const d=await buf(u);return navbat(async()=>{const b=new Blob([d],{type:'image/webp'}),im=await createImageBitmap(b,{premultiplyAlpha:'none',colorSpaceConversion:'none'}).catch(()=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=URL.createObjectURL(b)}));const t=new T.Texture(im);t.flipY=false;t.wrapS=t.wrapT=o.clamp?T.ClampToEdgeWrapping:T.RepeatWrapping;if(!o.lin)t.colorSpace=T.SRGBColorSpace;t.anisotropy=o.an??8;if(o.nomip){t.generateMipmaps=false;t.minFilter=T.LinearFilter}await yukla(t);return t})}};
