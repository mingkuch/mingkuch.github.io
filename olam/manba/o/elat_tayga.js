// Tayga qishlogʻi: Archakent
import {T,V,TAU,cl,mx,ss} from './core.js';import {H,boshjoy,soya} from './yer.js';import {BIOM,jb,jt} from './biom.js';
import {box,cyl,lathe,pipe,surf,quad,chochin,joy,nom,lc,olM,qoyM,soyaAO,olov,qoshimcha,RANG as C,TOSIQ,MAYDON,QT,QM,CHIROQ} from './bino.js';import * as E0 from './elat0.js';
const {r,YG,YT,YQ,ARQ,bur,dun,tos,sirt,xona,joyla,yerY,maydon,bolak,tort,tomX,narvon,arqon,fonar,bayroq,parda,savat,otin,uyJoy,gulxan,gola,ustun,koza,gilam,markazga}=E0;
/* ================= 1. CHANGALZOR: YASHILSOY ================= */
import {ichi} from './elat_ich.js';
const {shingil,TUTUN,QOR}=E0;
const LOG=[lc(0xa8703f),lc(0x986238),lc(0xb67e4c),lc(0x8c5a34)],MOX=[lc(0x6f8f3e),lc(0x5a7c3a),lc(0x86a04a)],SH0=[lc(0x7a5640),lc(0x8a6248),lc(0x6a4a3a),lc(0x946c50)];
// gʻoʻla devorli uy
function kulba(b,p,o={}){const W=o.W||7,D=o.D||5.6,f=.55,h1=o.h1||2.6,rh=o.rh||4.0,[u,w,al]=p,q=joyla(b,u,w,al,'kulba',.05);maydon(q,W+1.6,D+2.6);const y0=f,y1=f+h1,xd=o.xd||0,R=.145,hz=D/2+1.0,hx=W/2+.75;
 for(let i=0;i<4;i++){const s=[[0,1],[1,0],[0,-1],[-1,0]][i],L=i%2?D:W;for(let k=0,n=Math.round(L/.55);k<n;k++){const t=(k+.5)/n*L-L/2;box('tosh',s[0]*(W/2)+(i%2?0:t),f/2-.45+r(-.03,.03),s[1]*(D/2)+(i%2?t:0),i%2?.5:L/n*.97,f+.9,i%2?L/n*.97:.5,[1,1,1.04].map(v=>v*r(.86,1.06)),{t:.6,v:false})}}
 box('yogoch',0,f-.05,0,W,.1,D,YT);
 const uy=xona(q,{w:W,d:D,f,h1,xd,ins:.1,ich:o.ich});
 soyaAO((X,Y,Z,ny)=>{let k=.70+.30*cl(Y/1.0);if(Y>f&&Y<y1+.1&&Math.abs(X)<W/2+.4&&Math.abs(Z)<D/2+.4)k*=1-.42*ss(y1-1.0,y1,Y);if(ny<-.5)k*=.6;return k});
 const kc=o.bz||lc(0x3f7f9a),kc2=o.bz2||lc(0xe8b84a),n=Math.round(h1/(R*1.86));
 tort(W,D,(s,L)=>{const oc=s===0?[[xd,1.5,y0,y0+2.15],[xd<0?W/4+.3:-W/2+1.35,1.05,y0+.95,y0+1.9],...(xd===0?[[W/2-1.35,1.05,y0+.95,y0+1.9]]:[])]:s===2?[[W/4,.95,y0+1.0,y0+1.85]]:[[.2,1.0,y0+.95,y0+1.9]];
  for(let j=0;j<n+(s%2?1:0);j++){const y=y0+R+(j-(s%2?.5:0))*h1/n;if(y<y0-.05&&!(s%2))continue;const A=-L/2-.34-r(.08),B=L/2+.34+r(.08);let seg=[[A,B]];for(const [c,ww,p,t] of oc)if(y>p-.05&&y<t+.05)seg=seg.flatMap(([a,e])=>c-ww/2>e||c+ww/2<a?[[a,e]]:[[a,c-ww/2],[c+ww/2,e]].filter(z=>z[1]-z[0]>.05));const col=LOG[(j*3+s)%4];for(const [a,e] of seg)cyl('yogoch',(a+e)/2,y,0,R*r(.97,1.06),R*r(.97,1.06),e-a,col,{rz:Math.PI/2,n:9,t:.5})}
  for(const [a,c,p,t] of bolak(L,y0,y1,oc))box('yogoch',(a+c)/2,(p+t)/2,-.02,c-a,t-p,.10,lc(0xc89a66),{t:.4,v:false});
  for(const [c,ww,p,t] of oc){for(const g of[-1,1])box('yogoch',c+g*(ww/2+.04),(p+t)/2,.06,.13,t-p+.2,.34,YT,{t:.6});box('yogoch',c,t+.05,.08,ww+.36,.16,.36,YT,{t:.6});if(p>y0){box('yogoch',c,p-.04,.10,ww+.36,.11,.44,YT,{t:.6});box('nur',c,(p+t)/2,-.02,ww,t-p,.03,lc(0xf4e8c8),{t:.3});box('yogoch',c,(p+t)/2,.02,.05,t-p,.06,YQ);box('yogoch',c,(p+t)/2,.02,ww,.05,.06,YQ);
    for(const g of[-1,1]){const X=c+g*(ww/2+.30);box('yogoch',X,(p+t)/2,.20,.44,t-p+.05,.05,kc,{t:.8,v:true});for(const e of[-.3,.3])box('yogoch',X,(p+t)/2+e*(t-p),.235,.40,.07,.03,kc2);lathe('rang',X,(p+t)/2-.07,.24,[[0,0],[.075,.07],[0,.14]],kc2,4)}
    // gulli quticha
    if(s===0){box('yogoch',c,p-.02,.36,ww+.1,.2,.26,YG,{t:.7});for(let k=0;k<7;k++)lathe('rang',c-ww/2+.08+k*(ww-.16)/6,p+.06+r(.06),.36+r(-.05,.05),[[0,0],[.07,.04],[.06,.09],[0,.12]],k%2?[lc(0xe84a5a),lc(0xf4c03a),lc(0xe86aa0)][(k+u|0)%3>>0]??kc2:MOX[k%3],6)}}}});
 // tom
 const rang=(i,j,g,s)=>{const m=Math.sin(i*.9+j*1.7+g)+Math.sin(i*.37+u)+(s-.4)*1.1;return m>1.0?MOX[(i+j)%3]:SH0[(i*5+j*3)%4]};
 shingil(q,{hx,hz,h:rh,y0:y1-.28,rang,ichk:[W/2,D/2,y1+.05]});
 // choʻqqi devori
 for(const g of[-1,1]){const m=Math.round(D/.34);for(let k=0;k<m;k++){const z=-D/2+(k+.5)*D/m,hh=rh*(1-Math.abs(z)/hz)-.34;box('yogoch',g*(W/2+.02),y1+hh/2-.02,z,.09,hh+.05,D/m*.97,[LOG[1],LOG[3]][k%2],{t:.5,v:true})}
  bur(g*(W/2+.07),0,g*Math.PI/2,()=>{cyl('nur',0,y1+rh*.38,0,.36,.36,.05,lc(0xf4e8c8),{rx:Math.PI/2,n:16});const P=[...Array(17)].map((_,i)=>V(Math.cos(i/16*TAU)*.38,y1+rh*.38+Math.sin(i/16*TAU)*.38,.04));pipe('yogoch',P,.055,kc,6);box('yogoch',0,y1+rh*.38,.03,.05,.72,.05,YQ);box('yogoch',0,y1+rh*.38,.03,.72,.05,.05,YQ)});
  // oʻyma taxtalar
  for(const e of[-1,1]){const L=Math.hypot(rh,hz),an=Math.atan2(rh,hz);box('yogoch',g*(hx+.03),y1-.28+rh/2+.03,e*hz/2,.09,.30,L+.75,kc,{rx:e*an,t:.6});for(let k=0;k<9;k++){const t=(k+.5)/9;box('yogoch',g*(hx+.085),y1-.28+rh*(1-t)-.02,e*hz*t,.03,.13,.13,kc2,{rx:e*an+.785})}}
  lathe('yogoch',g*(hx+.03),y1+rh-.02,0,[[.0,-.30],[.13,-.2],[.09,.1],[.15,.28],[.07,.5],[0,.62]],kc2,8,.8)}
 // moʻri
 {const X=o.mx??W*.24,Z=-D*.18,yt=y1+rh+.35;for(let k=0,n2=12;k<n2;k++){const a=y1+.6,yy=mx(a,yt,(k+.5)/n2);box('tosh',X+r(-.02,.02),yy,Z+r(-.02,.02),.78,(yt-a)/n2*.96,.78,[1,.98,.96].map(v=>v*r(.82,1.06)),{t:.7,v:false})}box('tosh',X,yt+.06,Z,.98,.16,.98,[.9,.9,.92],{t:.7});box('rang',X,yt+.15,Z,.5,.03,.5,lc(0x1a1614));tos(q,X,Z,.42,.42,y1,yt+.14);sirt(q,X,Z,.5,.5,yt+.15,{tp:1});const c=dun(X,yt+.5,Z);TUTUN.push([c.x,c.y,c.z,1])}
 // ayvon
 {const Zf=D/2+1.75,pw=2.6;box('yogoch',xd,f-.05,D/2+.9,pw+.5,.12,1.75,YG,{t:.5,v:false});for(const g of[-1,1])box('tosh',xd+g*pw/2,f/2-.5,Zf-.2,.4,f+.8,.4,[.95,.95,1],{t:.7});sirt(q,xd,D/2+.9,pw/2+.28,.92,f+.01,{tp:1});narvon(q,xd,Zf+.02,Zf+.62,1.5,f,yerY(q,xd,Zf+.6)-.02,YG,2);
  for(const g of[-1,1]){cyl('yogoch',xd+g*pw/2,f+1.15,Zf-.15,.12,.11,2.3,LOG[1],{n:9});lathe('rang',xd+g*pw/2,f+1.45,Zf-.15,[[.13,0],[.19,.09],[.13,.18]],kc,10);tos(q,xd+g*pw/2,Zf-.15,.13,0,0,f+2.4);box('yogoch',xd+g*pw/2,f+.72,D/2+.95,.09,.1,1.4,YG);for(let k=0;k<4;k++)box('yogoch',xd+g*pw/2,f+.36,D/2+.5+k*.34,.06,.7,.07,kc);tos(q,xd+g*pw/2,D/2+.95,.07,.75,0,f+.8)}
  bur(xd,D/2+1.0,Math.PI/2,()=>shingil(q,{hx:1.15,hz:pw/2+.42,h:1.25,y0:f+2.25,n:4,rang:(i,j,g,s)=>rang(i+3,j,g,s),ar:Math.PI/2,ichk:[1,pw/2,f+2.4]}));bur(xd,Zf+.36,0,()=>{for(const e of[-1,1])box('yogoch',e*(pw/4+.1),f+2.25+.62,.08,.09,.2,Math.hypot(pw/2+.42,1.25)+.2,kc,{ry:Math.PI/2,rz:0,rx:0,...{}} )})}
 // eshik tavaqasi ochiq turadi
 bur(xd-.72,D/2+.14,-1.95,()=>{for(let k=0;k<4;k++)box('yogoch',.17+k*.33,f+1.05,0,.32,2.05,.07,[LOG[0],LOG[2]][k%2],{t:.6,v:true});for(const y of[.4,1.7])box('rang',.66,f+y,.045,1.25,.07,.02,lc(0x34343c));pipe('rang',[V(1.2,f+1.05,.05),V(1.24,f+.98,.12),V(1.2,f+.9,.05)],.018,kc2,6)});
 soyaAO(null);fonar(xd,f+2.05,D/2+1.45,.62,lc(0xf0a03a));
 // devor bezagi
 if(o.shox!==0)bur(xd,D/2+.12,0,()=>{for(const g of[-1,1]){const s=.95,y=y0+2.62,P=[V(g*.04,y,.05),V(g*.2,y+.1,.14),V(g*.36,y+.32,.12),V(g*.34,y+.6,.06)];pipe('rang',P,t=>.03*(1-t*.8),lc(0xe0cca8),6);pipe('rang',[P[1],V(g*.23,y+.32,.2)],t=>.022*(1-t*.8),lc(0xe0cca8),5);pipe('rang',[P[2],V(g*.55,y+.46,.12)],t=>.022*(1-t*.8),lc(0xe0cca8),5)}});
 otin(-W/2-.95,-.3,Math.PI/2,4,1.0);tos(q,-W/2-.95,-.3,.55,.6,-1,.85);sirt(q,-W/2-.95,-.3,.55,.6,.84,{tp:1});
 ichi(uy);return{q,uy}}
// oʻyma ustun: hayvon yuzlari
const totem=(q,x,z,a)=>bur(x,z,a,()=>{const y=yerY(q,0,0)-.2,yz=(Y,c,k)=>{cyl('yogoch',0,Y+.62,0,.46,.43,1.24,c,{n:12,t:.6});for(const g of[-1,1]){cyl('rang',g*.17,Y+.82,.40,.12,.12,.06,C.oq,{rx:Math.PI/2,n:12});cyl('rang',g*.17,Y+.82,.44,.055,.055,.04,C.qora,{rx:Math.PI/2,n:10});box('yogoch',g*.18,Y+1.0,.40,.26,.08,.12,YQ,{rz:-g*.35});
   if(k===0)lathe('yogoch',g*.36,Y+1.12,.05,[[.13,0],[.17,.12],[.09,.24],[0,.27]],c,8);if(k===1)lathe('yogoch',g*.33,Y+1.15,.08,[[.13,0],[.1,.2],[0,.46]],c,5);if(k===2){for(let e=0;e<3;e++)box('yogoch',g*(.62+e*.18),Y+.62-e*.05,-.02,.22,.95-e*.2,.08,[lc(0xc84a34),lc(0xe8b84a),lc(0x3f7f9a)][e],{rz:-g*(.3+.12*e),t:.7})}}
   if(k===2){lathe('rang',0,Y+.58,.42,[[.0,-.1],[.11,0],[.05,.16],[0,.2]],lc(0xe8b84a),6)}else{box('yogoch',0,Y+.55,.44,.30,.24,.2,lc(0xc89a66),{t:.8});box('rang',0,Y+.62,.555,.13,.09,.05,C.qora);box('rang',0,Y+.34,.41,.42,.12,.08,lc(0x8a2a24));for(const g of[-1,1])box('rang',g*.13,Y+.38,.46,.07,.1,.04,C.oq)}};
 yz(y+.2,LOG[1],0);yz(y+1.5,lc(0x8a97a4),1);yz(y+2.8,lc(0xa06a42),2);for(const Y of[1.42,2.72])lathe('rang',0,y+Y,0,[[.44,0],[.5,.05],[.44,.1]],lc(0xc84a34),14);lathe('yogoch',0,y+4.05,0,[[.46,0],[.3,.25],[.12,.5],[0,.6]],YT,10);tos(q,0,0,.48,0,-1,4.3)});
function minora(b,u,w,al){const q=joyla(b,u,w,al,'minora'),H1=5.4,s=1.7;maydon(q,4.4,4.4);for(const g of[-1,1])for(const e of[-1,1]){const yy=yerY(q,g*s,e*s);cyl('yogoch',g*(s-.15),(H1+2.5+yy)/2-.2,e*(s-.15),.17,.13,H1+2.7-yy,LOG[1],{n:9});tos(q,g*(s-.15),e*(s-.15),.18,0,-1,H1+2.4)}
 for(const y of[1.5,3.3])tort(s*2-.3,s*2-.3,(i,L)=>{if(i===0&&y<2)return;const a=Math.atan2(1.7,L);for(const g of[-1,1])cyl('yogoch',0,y+.6,g*.04,.06,.06,Math.hypot(L,1.7),YG,{rz:Math.PI/2+g*a,n:6})});
 for(let k=0;k<11;k++)box('yogoch',0,H1-.05,-s-.3+(k+.5)*(s*2+.6)/11,s*2+.6,.1,(s*2+.6)/11*.96,[YG,lc(0xb98654)][k%2],{t:.5});sirt(q,0,0,s+.3,s+.3,H1,{tp:1,pol:.25});
 narvon(q,0,s+.3,s+.3+4.9,1.25,H1,yerY(q,0,s+5.2)-.02,YG);for(const g of[-1,1])pipe('yogoch',[V(g*.66,H1+.9,s+.3),V(g*.66,yerY(q,0,s+5.2)+.9,s+5.2)],.045,YG,6);for(const g of[-1,1])for(const t of[.02,.35,.68,.98])cyl('yogoch',g*.66,mx(H1,yerY(q,0,s+5.2),t)+.4,s+.3+4.9*t,.045,.045,1.0,YG,{n:6});
 const z=s+.18;arqon(q,[[.75,z,H1],[z,z,H1],[z,-z,H1],[-z,-z,H1],[-z,z,H1],[-.75,z,H1]],1.0,{c:LOG[1]});
 shingil(q,{hx:s+.7,hz:s+.8,h:1.7,y0:H1+2.35,n:5,rang:(i,j)=>(i+j*2)%5===0?MOX[i%3]:SH0[(i*3+j)%4]});for(const g of[-1,1])for(let k=0;k<9;k++){const zz=-s-.4+(k+.5)*(2*s+.8)/9,hh=1.7*(1-Math.abs(zz)/(s+.8))-.1;box('yogoch',g*(s+.2),H1+2.4+hh/2,zz,.07,hh,.4,LOG[k%2],{v:true})}
 fonar(0,H1+2.0,0,.85,lc(0xf0a03a));const p=dun(0,0,0);bur(-.9,-.8,.6,()=>{lathe('yogoch',0,H1,0,[[.24,0],[.3,.2],[.29,.55],[.24,.72],[.22,.72],[0,.66]],YG,14,1)});return q}
// xoda taxlami: ustiga chiqish mumkin
const xoda=(q,x,z,a,L=4.4,n=4)=>bur(x,z,a,()=>{const R=.27,y=yerY(q,0,0);for(let j=0;j<3;j++)for(let i=0;i<n-j;i++)cyl('yogoch',0,y+R*.9+j*R*1.72,(i-(n-j-1)/2)*R*2,R,R*.94,L*r(.93,1.05),LOG[(i+j*2)%4],{rz:Math.PI/2,n:11,t:.5});for(const e of[-1,1])for(const g of[-1,1])box('yogoch',e*L*.33,y+.4,g*(n*R+.09),.14,1.1,.14,YT);const p=dun(0,0,0);QM.push({x:p.x,z:p.z,w:L/2,d:n*R,a:q.A+a,tp:1,y:(u,w)=>q.Y+y+R*1.85+Math.max(0,Math.min(2,Math.floor((n*R-Math.abs(w))/R/1.05)))*R*1.72});TOSIQ.push([p.x,p.z,L/2,n*R*.95,q.A+a,q.Y+y+R*1.8,q.Y+y-1])});
export function tayga(b){const p=i=>uyJoy(b,i,5.6,1.9),U=[kulba(b,p(0),{ich:'t_oila'}),kulba(b,p(2),{ich:'t_nonvoy',bz:lc(0xb8463a),bz2:lc(0xf4e6c0)}),kulba(b,p(3),{ich:'t_duradgor',bz:lc(0x4a8a4a)}),kulba(b,uyJoy(b,4,6.6,2.0),{ich:'t_oqsoqol',W:8.8,D:6.6,rh:5.0,h1:2.9,bz:lc(0xc84a34),bz2:lc(0xf4c84a),mx:2.6}),kulba(b,markazga(19,-19.5),{ich:'t_ovchi',bz:lc(0x3f6fae)})];
 minora(b,-27,5,Math.PI/2);
 const q=joyla(b,0,0,0,'markaz');gulxan(q,0,0,1.15);for(const [a,L] of[[.5,2.2],[2.1,2.2],[3.7,2.2],[5.3,2.2]])gola(q,Math.sin(a)*3.0,Math.cos(a)*3.0,a,L);totem(q,-5.8,-5.2,.75);totem(q,6.2,-5.0,-.85);
 for(const [x,z,a] of[[-7.4,4.6,.6],[7.6,4.4,-2.6],[-1.9,-8.6,1.4],[-4,15,0],[4,24,3.1]])ustun(q,x,z,{a,f:lc(0xf0a03a),h:2.8});
 xoda(q,18.5,2,.35);xoda(q,17.6,7.6,.9,3.6,3);
 // toʻnka va bolta, arra
 bur(13.2,3.4,.4,()=>{const y=yerY(q,0,0);cyl('yogoch',0,y+.28,0,.42,.36,.7,YG,{n:12,t:.6});pipe('yogoch',[V(.05,y+.70,0),V(.38,y+1.28,.06)],.022,LOG[2],6);box('rang',.06,y+.70,0,.22,.13,.04,lc(0xa8b0ba),{rz:-.5});for(let i=0;i<5;i++)box('yogoch',r(-1,1),y+.08,r(-.9,.9),.36,.16,.16,LOG[i%4],{ry:r(3),t:.8});tos(q,0,0,.4,0,-1,y+.62)});
 // baliq quritgich
 const qt=(x,z,a)=>bur(x,z,a,()=>{const y=yerY(q,0,0);for(const g of[-1,1]){for(const e of[-1,1])cyl('yogoch',g*1.5,y+.95,e*.35,.05,.05,2.1,YG,{rx:e*.36,n:6});tos(q,0,0,.01,.01,-1,-.5)}for(const Y of[1.75,1.2])cyl('yogoch',0,y+Y,Y>1.5?0:.24,.04,.04,3.3,YT,{rz:Math.PI/2,n:6});for(let i=0;i<9;i++){const X=-1.35+i*.34;lathe('rang',X,y+1.18,0,[[0,0],[.04,.05],[.085,.2],[.06,.36],[.02,.5]],[lc(0xc87a5a),lc(0x98a4b0)][i%2],8,1,.45,1)}const c=dun(0,0,0);TOSIQ.push([c.x,c.z,1.6,.3,q.A+a,q.Y+y+1.8,q.Y+y-1])});qt(28,-17,.8);
 // koʻprikcha (koʻl boʻyi)
 {const P=[[33.0,-26.0],[39.0,-30.2]],L=Math.hypot(6,4.2),a=Math.atan2(4.2,6);const [X0,Z0]=[(P[0][0]+P[1][0])/2,(P[0][1]+P[1][1])/2];bur(X0,Z0,a,()=>{const y=.55-q.Y+0;const n=Math.round((L+2)/.3);for(let i=0;i<n;i++)box('yogoch',-L/2-1+(i+.5)*(L+2)/n,y-.05,0,(L+2)/n*.93,.09,2.1+r(.1),[YG,lc(0xb98654),lc(0x9a6a42)][i%3],{t:.5,v:true});for(let i=0;i<4;i++)for(const g of[-1,1]){const X=-L/2+.3+i*(L+.4)/3;cyl('yogoch',X,y-.6,g*.95,.12,.11,2.9,YT,{n:8})}const c=dun(0,0,0);MAYDON.push({x:c.x,z:c.z,w:L/2+1,d:1.05,a:q.A+a,y:()=>q.Y+y});for(const g of[-1,1]){cyl('yogoch',L/2+.85,y+.75,g*.95,.06,.05,1.5,YT,{n:7});}fonar(L/2+.85,y+1.2,.95,.55,lc(0xf0a03a));lathe('somon',L/2+.3,y,-.6,[[.16,0],[.24,.14],[.26,.3],[.2,.3],[.17,.1]],lc(0xd8a860),12,1.6)})}
 // savat va bochkalar
 for(const [x,z,s,k] of[[-9.6,1.6,1.3,[lc(0xd84a3a),lc(0xe86a4a)]],[-9.9,2.5,1.1,[lc(0x4a5ad0)]],[9.4,-1.2,1.2,[lc(0xe8a050)]]]){savat(x,yerY(q,x,z),z,s,0,k);tos(q,x,z,.28*s,0,-1,yerY(q,x,z)+.4)}
 for(const [x,z] of[[10.2,-2],[10.6,-1.2],[-10.6,-9.5]]){lathe('yogoch',x,yerY(q,x,z),z,[[.26,0],[.34,.25],[.34,.6],[.27,.86],[.24,.86],[0,.8]],LOG[0],14,1);tos(q,x,z,.32,0,-1,yerY(q,x,z)+.84);sirt(q,x,z,.3,.3,yerY(q,x,z)+.84,{tp:1})}
 darvoza(q,b);return U}
const darvoza=(q)=>bur(0,26,0,()=>{const y=yerY(q,0,0);for(const g of[-1,1]){cyl('yogoch',g*3.1,y+2.3,0,.30,.25,4.9,LOG[1],{n:11});tos(q,g*3.1,0,.32,0,-1,y+4.6);cyl('yogoch',g*3.1,y+.35,0,.42,.40,1.0,YT,{n:11});lathe('rang',g*3.1,y+3.55,0,[[.27,0],[.34,.08],[.34,.2],[.27,.28]],lc(0xc84a34),12);for(let k=0;k<4;k++)cyl('yogoch',g*(3.9+k*.62),y+.75-.06*k,.0,.15,.12,1.9-.12*k,LOG[k%4],{n:8});tos(q,g*4.8,0,1.3,.18,-1,y+1.6);fonar(g*2.4,y+3.35,0,.8,lc(0xf0a03a))}cyl('yogoch',0,y+4.05,0,.24,.24,8.0,LOG[0],{rz:Math.PI/2,n:11});cyl('yogoch',0,y+4.65,0,.17,.17,6.6,LOG[2],{rz:Math.PI/2,n:9});
 for(const g of[-1,1]){const P=[V(g*.16,y+4.75,0),V(g*.75,y+5.15,.1),V(g*1.35,y+5.85,.1),V(g*1.25,y+6.7,0)];pipe('yogoch',P,t=>.13*(1-t*.75),lc(0xe0cca8),8);pipe('yogoch',[P[1],V(g*.85,y+5.95,.2)],t=>.09*(1-t*.75),lc(0xe0cca8),7);pipe('yogoch',[P[2],V(g*2.0,y+6.3,.1)],t=>.09*(1-t*.75),lc(0xe0cca8),7)}lathe('yogoch',0,y+4.45,.2,[[0,0],[.3,.15],[.36,.45],[.2,.75],[0,.85]],LOG[3],10,.8)});
