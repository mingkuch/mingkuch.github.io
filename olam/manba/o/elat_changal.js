// Changalzor qishlogʻi: Yashilsoy
import {T,V,TAU,cl,mx,ss} from './core.js';import {H,boshjoy,soya} from './yer.js';import {BIOM,jb,jt} from './biom.js';
import {box,cyl,lathe,pipe,surf,quad,chochin,joy,nom,lc,olM,qoyM,soyaAO,olov,qoshimcha,RANG as C,TOSIQ,MAYDON,QT,QM,CHIROQ} from './bino.js';import * as E0 from './elat0.js';
import {ichi} from './elat_ich.js';import {SHOV} from './muhit.js';import {SHR} from './biom.js';
const {r,YG,YT,YQ,ARQ,bur,dun,tos,sirt,xona,joyla,yerY,maydon,bolak,tort,tomX,narvon,arqon,fonar,bayroq,parda,savat,otin,uyJoy,gulxan,gola,ustun,koza,gilam,markazga}=E0;
/* ================= 1. CHANGALZOR: YASHILSOY ================= */
const BAM=[lc(0xc9b45e),lc(0xb79a4a),lc(0xd6c676),lc(0xa9a050)],BARGT=lc(0xc8b46a);
// bambuk devor boʻlagi
const bamD=(x0,x1,y0,y1,c)=>{const n=Math.max(1,Math.round((x1-x0)/.17)),w=(x1-x0)/n;for(let i=0;i<n;i++)cyl('yogoch',x0+(i+.5)*w,(y0+y1)/2,.03,w*.53,w*.53,y1-y0,BAM[(i*7+(x0*9|0)&15)%4].map(v=>v*c),{n:7,cap:false,t:.5});box('yogoch',(x0+x1)/2,(y0+y1)/2,-.05,x1-x0,y1-y0,.05,lc(0xb8925a),{t:.5,v:true})};
function qoziqUy(b,i,o={}){const W=o.W||6.6,D=o.D||5.0,f=o.f||2.25,h1=2.6,E=2.3,Yo=1.0,Zi=f*1.25,[u,w,al]=uyJoy(b,i,D,E+Zi+.4),q=joyla(b,u,w,al,'stilt'),yk=Math.max(0,q.Y+yerY(q,0,D/2+E+Zi))-f+2.1;if(q.Y<yk){q.Y=yk;joy(q.X,q.Y,q.Z,q.A)}maydon(q,W+2.2,D+E*2+.4);const y0=f,y1=f+h1,zf=D/2+E,cz=(E-.5)/2,xd=0;
 // qoziqlar va supa
 for(const X of[-W/2-Yo+.25,-W/6,W/6,W/2+Yo-.25])for(const Z of[-D/2-.3,-D/6,D/4,zf-.2]){const yy=yerY(q,X,Z);cyl('yogoch',X,(f+yy)/2-.25,Z,.15,.12,f-yy+.5,YT,{n:8});tos(q,X,Z,.15,0,-2,f-.1)}
 for(const Z of[-D/2-.3,-D/6,D/4,zf-.2])cyl('yogoch',0,f-.24,Z,.09,.09,W+Yo*2+.3,YG,{rz:Math.PI/2,n:8});
 {const L=D+E+.5,n=Math.round(L/.3);for(let k=0;k<n;k++)box('yogoch',r(-.05,.05),f-.07,-D/2-.5+(k+.5)*L/n,W+Yo*2+r(.12),.1,L/n*.95,[YG,lc(0xb98654),lc(0x9a6a42)][k%3],{t:.5})}
 sirt(q,0,cz,W/2+Yo,(D+E+.5)/2,f,{tp:1,pol:.3});
 let L1=0;while(L1<14&&q.Y+yerY(q,xd,zf+L1+Zi)<.45)L1+=.3;narvon(q,xd,zf+L1,zf+L1+Zi,1.5,f,yerY(q,xd,zf+L1+Zi)-.02,YG);
 // uy suv ustida boʻlsa: qirgʻoqqacha yogʻoch yoʻlak
 if(L1){const n=Math.round(L1/.3);for(let k=0;k<n;k++)box('yogoch',xd+r(-.03,.03),f-.07,zf+(k+.5)*L1/n,1.72+r(.08),.1,L1/n*.95,[YG,lc(0xb98654),lc(0x9a6a42)][k%3],{t:.5});sirt(q,xd,zf+L1/2,.9,L1/2+.12,f,{tp:1,pol:.3});for(const g of[-1,1]){box('yogoch',xd+g*.72,f-.2,zf+L1/2,.12,.16,L1,YT);arqon(q,[...Array(Math.max(2,Math.round(L1/1.6))+1)].map((_,i,a)=>[xd+g*.82,zf+.02+(L1-.04)*i/(a.length-1),f]))}for(let z=zf+1.4;z<zf+L1+.1;z+=2.2)for(const g of[-1,1]){const yy=yerY(q,xd+g*.72,z);cyl('yogoch',xd+g*.72,(f+yy)/2-.3,z,.11,.1,f-yy+.5,YT,{n:8});tos(q,xd+g*.72,z,.11,0,-3,f-.2)}}
 arqon(q,[[-.82,zf-.08,f],[-W/2-Yo+.1,zf-.08,f],[-W/2-Yo+.1,D/2+.1,f],[-W/2-Yo+.1,-D/2-.4,f]]);arqon(q,[[.82,zf-.08,f],[W/2+Yo-.1,zf-.08,f],[W/2+Yo-.1,D/2+.1,f],[W/2+Yo-.1,-D/2-.4,f]]);
 const uy=xona(q,{w:W,d:D,f,h1,ich:o.ich,ost:f-.35});
 soyaAO((X,Y,Z,ny)=>{let k=1;if(Y>f&&Y<y1+.1)k*=(.72+.28*cl((Y-f)/.8))*(1-.34*ss(f+h1*.45,y1,Y));else if(Y<f-.1)k*=.72;if(ny<-.5)k*=.6;return k});
 tort(W,D,(s,L)=>{const oc=s===0?[[xd,1.36,y0,y0+2.1],[-W/2+1.15,.95,y0+1.0,y0+1.85],[W/2-1.15,.95,y0+1.0,y0+1.85]]:s===2?[]:[[0,1.3,y0+1.0,y0+1.9]];for(const [a,c,p,t] of bolak(L,y0,y1,oc))bamD(a,c,p,t,1);for(const [c,ww,p,t] of oc){for(const g of[-1,1])cyl('yogoch',c+g*ww/2,(p+t)/2,.05,.06,.06,t-p+.1,YT,{n:7});cyl('yogoch',c,t,.05,.06,.06,ww+.25,YT,{rz:Math.PI/2,n:7});if(p>y0){cyl('yogoch',c,p,.05,.06,.06,ww+.25,YT,{rz:Math.PI/2,n:7});bur(0,0,0,()=>{for(let k=0;k<5;k++)cyl('yogoch',c-ww/2+ww*(k+.5)/5,(p+t)/2+.16,.42,.028,.028,(t-p)*.98,BAM[k%4],{rx:-.95,n:5});cyl('yogoch',c,t-.02,.09,.03,.03,ww,YT,{rz:Math.PI/2,n:5})})}}for(const y of[y0+.06,y0+.95,y1-.05])for(const [a,c,p,t] of bolak(L,y0,y1,oc))if(p<=y&&t>=y)pipe('somon',[V(a,y,.13),V(c,y,.13)],.035,ARQ,6,2)});
 for(const g of[-1,1])for(const e of[-1,1])cyl('yogoch',g*W/2,f+h1/2,e*D/2,.13,.12,h1+.1,YT,{n:9});
 for(const g of[-1,1]){cyl('yogoch',g*(W/2+Yo-.2),f+h1/2-.05,zf-.25,.09,.08,h1,YT,{n:8});tos(q,g*(W/2+Yo-.2),zf-.25,.1,0,f-.2,y1)}
 // egarsimon baland tom
 const hz=D/2+1.45,rh=o.rh||4.3;tomX(q,{hx:W/2+.75,hz,h:rh,y0:y1-.42,ext:1.25,lift:1.0,cv:.34,k:'somon',col:[1.02,.98,.72],th:.34,ichk:[W/2,D/2,y1+.05],oc:lc(0x8a6a44)});
 // old ayvon tomi
 {const zz0=hz-.25,zz1=zf+.55,yA=y1-.30,yB=y1-.78;for(let k=0;k<2;k++)surf('somon',(a,c)=>V((a*2-1)*(W/2+1.15),mx(yA,yB,c)-.06*Math.sin(c*3.1)-k*.16,mx(zz0,zz1,c)),12,3,k?lc(0x9a7c4c):[.98,.94,.68],(a,c,p)=>[p.x*.42,c*.6],k?0:1)}
 // choʻqqi uchlari, devor uchburchagi
 for(const g of[-1,1]){for(let k=0;k<7;k++){const s=(k+.5)/7*(D/2+.1),hh=rh*(1-s/hz)*.80;for(const e of[-1,1])cyl('yogoch',g*(W/2+.02),y1-.05+hh/2,e*s,.15,.15,hh,BAM[k%4].map(v=>v*.85),{n:6,cap:false})}
  for(const e of[-1,1])pipe('yogoch',[...Array(7)].map((_,j)=>{const s=j/6*1.02-.10;return V(g*(W/2+.75+1.25*(1-s)+.03),y1-.42+rh*((1-s)-.34*s*(1-s))+1.0*(1-s*.55)-.05,e*s*hz)}),.085,YT,7);lathe('rang',g*(W/2+1.55),y1+rh*.42,0,[[0,0],[.16,.05],[.2,.2],[.1,.42],[0,.5]].map(p=>[p[0],p[1]*1.2]),o.c1||lc(0xe0503a),10)}
 soyaAO(null);
 parda(xd,y0+2.12,D/2+.12,1.36,2.1,o.par||[lc(0xe8743a),lc(0xf4e6c0),lc(0x3f9a6a)]);for(const g of[-1,1])fonar(g*(W/2+.55),y1-.9,zf+.15,.62,g>0?lc(0xf4b83a):lc(0x8ed04a));
 // niqoblar
 for(const g of[-1,1])bur(g*1.35,D/2+.22,0,()=>{const Y=y0+1.62,c=g>0?lc(0xd8562c):lc(0x2f8a8a);lathe('rang',0,0,0,[[0,0]],c,4);surf('rang',(a,v)=>{const A=(a-.5)*2.6,t=v;return V(Math.sin(A)*.21*Math.sin(Math.PI*(.12+.80*t)),Y+.34-t*.72,.10*Math.cos(A)*Math.sin(Math.PI*(.1+.8*t)))},10,10,c,(a,v)=>[a,v],1);for(const e of[-1,1]){box('rang',e*.085,Y+.08,.115,.075,.035,.03,C.oq,{rz:e*.3});box('rang',e*.085,Y+.075,.13,.028,.03,.02,C.qora)}box('rang',0,Y-.16,.10,.13,.045,.03,C.oq);box('rang',0,Y-.02,.13,.035,.14,.05,C.tilla);for(let k=0;k<5;k++)quad('bayroq',V((k-2)*.075-.03,Y+.3,.02),V((k-2)*.075+.03,Y+.3,.02),V((k-2)*.12+.02,Y+.72-.05*Math.abs(k-2),0),V((k-2)*.12-.02,Y+.72-.05*Math.abs(k-2),0),[lc(0xf4c83a),lc(0xe0503a),lc(0x3f9a6a)][k%3],[[0,0],[1,0],[1,0],[0,0]])});
 // ostidagi buyumlar
 savat(-W/2+.4,yerY(q,-W/2+.4,-.4),-.4,1.25,0,[lc(0xf4b03a),lc(0xe8743a)]);savat(-W/2+1.1,yerY(q,-W/2+1.1,0),0,1.05,0,[lc(0x8a3a8a),lc(0xb04a9a)]);
 ichi(uy);return{q,uy,W,D,f,h1,zf}}
// ona daraxt: aylana zina, supa va kulba
function onaDaraxt(b){const q=joyla(b,0,0,0,'onadaraxt'),HT=6.4,R0=1.5,Ri=1.75,Ro=3.15,n=34,A0=.55,AT=TAU*1.08;q.R=R0;q.sc=1.75;tos(q,0,0,R0+.05,0,-2,30);
 for(let i=0;i<n;i++){const a=A0+AT*(i+.5)/n,y=HT*(i+1)/n,rm=(Ri+Ro)/2;box('yogoch',Math.sin(a)*rm,y-.05,Math.cos(a)*rm,(AT/n)*rm*1.28,.09,Ro-Ri+.25,i%2?YG:lc(0x9a6a42),{ry:a,t:.6});if(i%3===1){box('yogoch',Math.sin(a)*(Ri+.1),y-.5,Math.cos(a)*(Ri+.1),.12,.14,1.0,YT,{ry:a,rx:.75});}}
 // aylana zina sirti
 sirt(q,0,0,Ro+.05,Ro+.05,(u,w)=>{const d=Math.hypot(u,w);if(d<Ri-.35||d>Ro)return-99;let a=Math.atan2(u,w)-A0;a=((a%TAU)+TAU)%TAU;const k=a/AT*n;if(k>n)return-99;const i=Math.floor(k);return HT*Math.min(n,i+ss(0,.35,k-i)+(i?0:.0))/n},{});
 {const over=AT-TAU;sirt(q,0,0,Ro+.05,Ro+.05,(u,w)=>{const d=Math.hypot(u,w);if(d<Ri-.35||d>Ro)return-99;let a=Math.atan2(u,w)-A0;a=((a%TAU)+TAU)%TAU;if(a>over)return-99;const k=(a+TAU)/AT*n,i=Math.floor(k);return HT*Math.min(n,i+ss(0,.35,k-i))/n},{pol:.25})}
 const rail=[];for(let i=0;i<=n;i+=2){const a=A0+AT*Math.min(1,(i+.5)/n);rail.push([Math.sin(a)*(Ro+.06),Math.cos(a)*(Ro+.06),HT*Math.min(n,i+1)/n])}for(let i=0;i<rail.length;i++){const [x,z,y]=rail[i];cyl('yogoch',x,y+.40,z,.05,.045,1.15,BAM[i%4],{n:7})}for(const [h,q] of[[.90,.034],[.50,.026]])pipe('somon',rail.map(p=>V(p[0],p[2]+h,p[1])),q,ARQ,6,2);
 // supa: halqa taxtalar. chiqish joyi ochiq
 Object.assign(q,{HT,A0,AT,Ri,Ro});const aE=A0+AT,Rp=5.6,m=44;const OCH=2.25,ochiq=a=>{let e=((a-(aE-OCH))%TAU+TAU)%TAU;return e<OCH-.03},yolda=a=>{let e=((aE-a)%TAU+TAU)%TAU;return e<4.75};for(let i=0;i<m;i++){const a=(i+.5)/m*TAU,ri=ochiq(a)?Ro+.12:R0-.1;box('yogoch',Math.sin(a)*(ri+Rp)/2,HT-.06,Math.cos(a)*(ri+Rp)/2,TAU/m*Rp*.985,.1,Rp-ri,[YG,lc(0xb98654),lc(0x9a6a42)][i%3],{ry:a,t:.5})}
 for(let i=0;i<12;i++){const a=i/12*TAU+.1,p=V(Math.sin(a),0,Math.cos(a)),W=(r,y)=>p.clone().multiplyScalar(r).setY(y);if(yolda(a)){if(i%2===0&&Math.abs(((a-4.84)%TAU+TAU+Math.PI)%TAU-Math.PI)>.3){const yy=yerY(q,p.x*(Rp-.45),p.z*(Rp-.45));cyl('yogoch',p.x*(Rp-.45),(HT-.1+yy)/2-.15,p.z*(Rp-.45),.13,.10,HT-.1-yy+.3,YT,{n:8});tos(q,p.x*(Rp-.45),p.z*(Rp-.45),.14,0,-1,HT-.2);pipe('yogoch',[W(Rp-.5,HT-1.3),W(Ro+.45,HT-.2)],.06,YT,6)}pipe('yogoch',[W(ochiq(a)?Ro+.18:Ro+.2,HT-.2),W(Rp-.1,HT-.2)],.08,YT,7)}else{pipe('yogoch',[W(R0*.9,HT-2.7),W(Rp-.5,HT-.18)],.11,YT,7);pipe('yogoch',[W(R0*.9,HT-.2),W(Rp-.1,HT-.2)],.085,YT,7)}}
 // supadagi teshik cheti ham panjarali: tepadan zinaga yiqilib tushmaydi
 {const G=[];for(let i=0;i<=9;i++){const a=aE-OCH+(OCH-.30)*i/9;G.push([Math.sin(a)*(Ro+.22),Math.cos(a)*(Ro+.22),HT])}for(let i=0;i<G.length;i++)cyl('yogoch',G[i][0],HT+.42,G[i][1],.045,.04,.98,BAM[i%4],{n:6});for(const [h,q] of[[.88,.032],[.48,.025]])pipe('somon',G.map(p=>V(p[0],HT+h,p[1])),q,ARQ,6,2);const a=aE-OCH-.02,E=[[1.62,0],[2.4,0],[Ro+.22,0]].map(([r])=>V(Math.sin(a)*r,HT,Math.cos(a)*r));for(const p of E.slice(0,2))cyl('yogoch',p.x,HT+.42,p.z,.045,.04,.98,YT,{n:6});for(const h of[.88,.48])pipe('somon',E.map(p=>V(p.x,HT+h,p.z)),.03,ARQ,6,2)}
 for(const e of[Rp-.25,Ro+.28])pipe('yogoch',[...Array(37)].map((_,i)=>V(Math.sin(i/36*TAU)*e,HT-.18,Math.cos(i/36*TAU)*e)),.075,YT,6);
 sirt(q,0,0,Rp,Rp,(u,w)=>{const d=Math.hypot(u,w);if(d>Rp)return-99;if(d<Ro+.1&&ochiq(Math.atan2(u,w)))return-99;return HT},{tp:1,pol:.3});
 const P=[...Array(25)].map((_,i)=>{const a=i/24*TAU;return[Math.sin(a)*(Rp-.12),Math.cos(a)*(Rp-.12),HT]});arqon(q,P,1.0,{uz:[18]});
 // supadagi kulba
 for(let i=0;i<8;i++){const a=i/8*TAU+.2;fonar(Math.sin(a)*(Rp-.35),HT-.95,Math.cos(a)*(Rp-.35),.7,[lc(0xf4b83a),lc(0x8ed04a),lc(0xe8743a)][i%3])}
 for(const [a,s] of[[aE+1.5,1],[aE+2.6,.9]]){savat(Math.sin(a)*4.5,HT,Math.cos(a)*4.5,1.3*s,0,[lc(0xf4b03a),lc(0xe0503a),lc(0x8ed04a)])}
 bur(Math.sin(aE+3.6)*4.1,Math.cos(aE+3.6)*4.1,aE+3.6+Math.PI,()=>{box('yogoch',0,HT+.42,0,1.7,.08,.5,YG,{t:.6});for(const g of[-1,1])box('yogoch',g*.7,HT+.2,0,.12,.4,.4,YT);const p=dun(0,0,0);QM.push({x:p.x,z:p.z,w:.85,d:.27,a:q.A+aE+3.6+Math.PI,tp:1,y:()=>q.Y+HT+.46})});
 return q}
// osma koʻprik va kuzatuv daraxti
function kuzatuv(b,ona){const A=18.5/24*TAU,d=15.5,q=joyla(b,Math.sin(A)*d,Math.cos(A)*d,0,'kuzatuv'),HT=ona.Y+7.5-q.Y,R0=1.02,Rp=3.1;q.sc=1.12;tos(q,0,0,R0,0,-2,26);
 for(let i=0;i<30;i++){const a=(i+.5)/30*TAU;box('yogoch',Math.sin(a)*(R0+Rp)/2,HT-.06,Math.cos(a)*(R0+Rp)/2,TAU/30*Rp*.985,.1,Rp-R0+.1,[YG,lc(0xb98654),lc(0x9a6a42)][i%3],{ry:a,t:.5})}for(let i=0;i<7;i++){const a=i/7*TAU,p=V(Math.sin(a),0,Math.cos(a));pipe('yogoch',[p.clone().multiplyScalar(R0*.85).setY(HT-2.0),p.clone().multiplyScalar(Rp-.3).setY(HT-.16)],.1,YT,7)}pipe('yogoch',[...Array(29)].map((_,i)=>V(Math.sin(i/28*TAU)*(Rp-.2),HT-.17,Math.cos(i/28*TAU)*(Rp-.2))),.085,YT,6);
 sirt(q,0,0,Rp,Rp,(u,w)=>Math.hypot(u,w)>Rp?-99:HT,{tp:1,pol:.3});const kr=A+Math.PI,n=14,P=[...Array(n+1)].map((_,i)=>{const a=kr+.24+(TAU-.48)*i/n;return[Math.sin(a)*(Rp-.1),Math.cos(a)*(Rp-.1),HT]});arqon(q,P,1.0);
 // somon soyabon
 for(let i=0;i<6;i++){const a=kr+(i+.5)/6*TAU;cyl('yogoch',Math.sin(a)*(Rp-.2),HT+1.3,Math.cos(a)*(Rp-.2),.075,.07,2.7,BAM[i%4],{n:7});tos(q,Math.sin(a)*(Rp-.2),Math.cos(a)*(Rp-.2),.09,0,HT-.2,HT+2.6)}lathe('somon',0,HT+2.35,0,[[Rp+1.0,0],[Rp+.95,.12],[2.4,1.0],[1.3,1.75],[.9,2.0]],[1.0,.96,.70],26,.42);lathe('somon',0,HT+2.33,0,[[.9,1.9],[2.35,.9],[Rp+1.0,0]],lc(0x8a6c42),26,.42);sirt(q,0,0,Rp+.95,Rp+.95,(u,w)=>{const e=Math.hypot(u,w);return e>Rp+.95||e<.95?-99:HT+2.4+2.0*Math.pow(1-(e-.95)/(Rp),1.1)},{tp:1,tom:1,pol:.25});
 for(let i=0;i<6;i++){const a=kr+i/6*TAU;fonar(Math.sin(a)*(Rp+.55),HT+1.95,Math.cos(a)*(Rp+.55),.62,[lc(0xf4b83a),lc(0x8ed04a),lc(0xe8743a)][i%3])}savat(Math.sin(A)*2.4,HT,Math.cos(A)*2.4,1.2,0,[lc(0xf4b03a),lc(0xe8743a)]);
 // koʻprik: onadaraxt joyidan hisoblanadi
 const M=olM();joy(ona.X,ona.Y,ona.Z,ona.A);bur(0,0,A,()=>{const z0=5.5,z1=d-Rp+.05,L=z1-z0,y0=6.4,y1=7.5,Yy=t=>mx(y0,y1,t)-.85*4*t*(1-t)*.5,m=Math.round(L/.34);for(let i=0;i<m;i++){const t=(i+.5)/m;box('yogoch',r(-.03,.03),Yy(t)-.05,z0+t*L,1.5+r(.12),.07,L/m*.82,[YG,lc(0xb98654),lc(0x9a6a42)][i%3],{t:.6,rx:-Math.atan2(Yy(t+.02)-Yy(t-.02),.04*L)})}for(const g of[-1,1]){for(const e of[-.08,.55,1.0])pipe('somon',[...Array(11)].map((_,i)=>V(g*(.80+e*.06),Yy(i/10)+e,z0+i/10*L)),e<0?.045:.032,ARQ,6,2);for(let i=1;i<10;i++)pipe('somon',[V(g*.80,Yy(i/10)-.05,z0+i/10*L),V(g*.86,Yy(i/10)+1.0,z0+i/10*L)],.018,ARQ,4,2);for(const [z,y] of[[z0,y0],[z1,y1]])cyl('yogoch',g*.84,y+.55,z,.075,.07,1.4,YT,{n:7})}
  const c=dun(0,0,(z0+z1)/2),a=ona.A+A;QM.push({x:c.x,z:c.z,w:.86,d:L/2+.25,a,tp:1,y:(u,w)=>ona.Y+Yy(cl(w/L+.5)),pol:(u,w,t)=>t-.2});for(const g of[-1,1])for(let i=0;i<4;i++){const t=(i+.5)/4,p=dun(g*.92,0,z0+t*L);TOSIQ.push([p.x,p.z,.06,L/8,a,ona.Y+Yy(t)+1.0,ona.Y+Yy(t)-.4,1])}
  bayroq([V(.86,y0+1.4,z0),V(.9,Yy(.5)+1.0,(z0+z1)/2),V(.86,y1+1.4,z1)],[lc(0xe0503a),lc(0xf4c83a),lc(0x3f9a6a)],11,.3)});qoyM(M);return q}
// sharshara
export const SHT=[]; // sharshara atrofidagi haqiqiy toshlar: [x,z,kattalik,botishi,qiyshayishi]
function sharshara(b){const k=b.kol,{al,Rl,Rb,Rs,W,y:ys}=SHR,ux=Math.sin(al),uz=-Math.cos(al),[lu,lw]=jt(b,k.x,k.z);joy(0,0,0);nom('sharshara',k.x,k.z);const dw=(R,s)=>jb(b,lu+ux*R-uz*s,lw+uz*R+ux*s),yt=ys+.10;
 // tepada soy, labdan keyin suv otilib koʻlga tushadi (erkin tushish yoyi)
 const nuq=(u,v)=>{const s=u*2-1;let R,y,w;if(v<.34){const t=v/.34;R=mx(Rs,Rl,t);w=mx(1.5,W*.94,t);y=yt+.03*Math.sin(R*2.1+u*9)}else{const e=(v-.34)/.66;R=mx(Rl,Rb,e)+.16*Math.sin(u*11)*e;w=W*(.94+.16*e);y=yt-(yt+.35)*e*e+.09*Math.sin(u*13+v*3)*(1-e)}const [x,z]=dw(R,s*w);return V(x,y,z)};
 surf('sharsh',nuq,26,46,[1,1,1],(u,v)=>[u,v],0);
 // koʻpik: suv urilgan joyda, suv yuzasida
 const [fx,fz]=dw(Rb-.3,0),[ex,ez]=dw(Rb-.3,1);for(let i=0;i<2;i++)surf('kopik',(a,v)=>{const A=a*TAU,q=v*(4.6-i*1.2);return V(fx+(ex-fx)*Math.cos(A)*q+(ez-fz)*-1*Math.sin(A)*q*.62,.035+i*.02,fz+(ez-fz)*Math.cos(A)*q+(ex-fx)*Math.sin(A)*q*.62)},28,4,[1,1,1],(a,v)=>[a,v],0);
 {const [px,pz]=dw((Rl+Rs)/2,0),[qx,qz]=dw((Rl+Rs)/2+1,0),A=Math.atan2(qx-px,qz-pz);boshjoy.push([px,pz,8.4,Rs-Rl+4,A]);const [hx,hz]=dw(18.5,0);boshjoy.push([hx,hz,15,9,A])}
 // toshlar: [R,s,kattalik,ustining balandligi]. suvdagilari tubiga, tepadagilari yerga oʻrnashadi
 const t=(R,s,k,top,q=0)=>SHT.push([...dw(R,s),k,top,q]);
 for(const g of[-1,1]){t(20.6,g*5.0,3.9,2.3,.1*g);t(18.7,g*6.0,3.0,1.0);t(17.0,g*7.4,2.4,.55);t(20.2,g*7.6,3.6,3.0);t(18.0,g*4.3,2.6,.25);t(25.6,g*4.5,2.4,ys+1.0);t(28.0,g*4.0,1.8,ys+.65);t(31.2,g*3.9,2.2,ys+.8);t(34.6,g*3.4,1.9,ys+.7)}
 t(39.2,0,3.4,ys+1.9);t(38.2,2.4,2.7,ys+1.2);t(38.0,-2.5,2.8,ys+1.3);t(14.6,-5.4,2.7,.35);t(15.4,6.2,2.8,.3);
 SHOV.push([fx,.3,fz,1.9,(ex-fx)*.62,(ez-fz)*.62])}
export function changal(b){const T1=[];b.ona=onaDaraxt(b);b.ona2=kuzatuv(b,b.ona);sharshara(b);bezakC(b);const U=[qoziqUy(b,0,{ich:'c_tabib',f:2.1,par:[lc(0x3f9a6a),lc(0xf4e6c0),lc(0x8ed04a)]}),qoziqUy(b,1,{ich:'c_ovchi',f:2.3}),qoziqUy(b,2,{ich:'c_oila',f:2.0,par:[lc(0xf4c83a),lc(0xf4e6c0),lc(0xe0503a)]}),qoziqUy(b,3,{ich:'c_meva',f:1.9,par:[lc(0xe86a9a),lc(0xf4e6c0),lc(0xf4b03a)]}),qoziqUy(b,4,{ich:'c_sardor',f:2.6,W:8.4,D:6.0,rh:5.4,par:[lc(0xd8362c),lc(0xf4c83a),lc(0xd8362c)]})];
 return U}
// maydon: nogʻoralar, meva rastalari, gulxan, totem niqoblar
const bezakC=b=>{const q=joyla(b,0,0,0,'markaz');
 const nogora=(x,z,s)=>{const y=yerY(q,x,z);lathe('yogoch',x,y,z,[[.26*s,0],[.32*s,.1*s],[.23*s,.46*s],[.36*s,.95*s]],lc(0xc8743c),14,.8);cyl('rang',x,y+.965*s,z,.355*s,.355*s,.04*s,lc(0xf6eed8),{n:18});cyl('rang',x,y+.87*s,z,.375*s,.38*s,.07*s,lc(0xd0452f),{n:18});for(let i=0;i<9;i++){const a=i/9*TAU,e=a+.35;pipe('rang',[V(x+Math.cos(a)*.37*s,y+.84*s,z+Math.sin(a)*.37*s),V(x+Math.cos(e)*.25*s,y+.48*s,z+Math.sin(e)*.25*s)],.009,C.oq,4)}tos(q,x,z,.34*s,0,-1,y+.95*s);sirt(q,x,z,.3*s,.3*s,y+.98*s,{tp:1})};nogora(7.6,-1.4,1.05);nogora(8.3,-.4,.8);nogora(7.4,.4,.9);
 // banan bargli meva soyaboni
 const ras=(x,z,a,m)=>bur(x,z,a,()=>{const y=yerY(q,0,0),w=2.6;for(const g of[-1,1])for(const e of[-1,1]){cyl('yogoch',g*w/2,y+1.2,e*.8,.065,.06,2.6,BAM[(g+e+2)%4|0],{n:7});tos(q,g*w/2,e*.8,.09,0,-1,y+2.3)}for(let k=0;k<3;k++)surf('somon',(u,v)=>V((u-.5)*(w+1.2),y+2.95-Math.abs(v-.5)*1.5-k*.05,(v-.5)*2.7+0),10,8,k?lc(0x7f9a44):[.86,1.06,.52],(u,v,p)=>[p.x*.5,v*1.3],k?0:1);sirt(q,0,0,w/2+.55,1.3,(u,v)=>y+2.98-Math.abs(v/2.7)*1.5,{tp:1,tom:1,ar:a,pol:.2});for(let k=0;k<13;k++)cyl('yogoch',-w/2+(k+.5)*w/13,y+.42,.52,.09,.09,.86,BAM[k%4],{n:7});box('yogoch',0,y+.86,.12,w+.1,.07,1.0,YG,{t:.6});m.forEach((c,i)=>savat(-1.0+i*.5,y+.9,.12+(i%2)*.16,.92,0,c));const p=dun(0,0,.12);TOSIQ.push([p.x,p.z,w/2,.5,q.A+a,q.Y+y+.88,q.Y+y-1]);QM.push({x:p.x,z:p.z,w:w/2,d:.5,a:q.A+a,tp:1,y:()=>q.Y+y+.9})});
 ras(5.2,8.6,-2.6,[[lc(0xf4b03a)],[lc(0xe0503a),lc(0xe86a4a)],[lc(0x8ed04a)],[lc(0xb04a9a)],[lc(0xf4d84a)]]);ras(-6.2,7.8,2.45,[[lc(0xe8843a)],[lc(0x6a3a2a)],[lc(0xf4d84a)],[lc(0xd0452f)],[lc(0x8ed04a)]]);
 gulxan(q,12.5,2.5,.95);for(const [a,L] of[[.4,1.9],[2.5,1.9],[4.6,1.9]])gola(q,12.5+Math.sin(a)*2.5,2.5+Math.cos(a)*2.5,a,L);
 for(const [x,z,a] of[[-8.8,-4.4,.8],[3.6,14.5,3.1],[-3.4,22,0],[13.8,-6.6,2.4],[-11.6,13.2,.4]])ustun(q,x,z,{a,f:lc(0xf4b83a),h:2.7,c:BAM[1]});
 // kirish: bambuk darvoza va niqob
 bur(0,26,0,()=>{const y=yerY(q,0,0);for(const g of[-1,1]){for(let k=0;k<3;k++)cyl('yogoch',g*(2.9+k*.24),y+2.0,(k%2)*.2,.12,.11,4.4-.3*k,BAM[k],{n:8});tos(q,g*3.1,.1,.4,0,-1,y+4);pipe('yogoch',[V(g*2.9,y+3.9,0),V(g*2.6,y+4.9,0),V(g*1.8,y+5.5,0)],t=>.1*(1-t*.6),BAM[1],7);fonar(g*2.1,y+3.15,.1,.75,lc(0xf4b83a));lathe('somon',g*3.1,y+3.0,.08,[[.44,0],[.52,.22],[.4,.5]],lc(0x8fb04a),10,1.4)}for(const [Y,L,R] of[[3.9,7.4,.13],[4.3,6.4,.10]])cyl('yogoch',0,y+Y,0,R,R,L,BAM[2],{rz:Math.PI/2,n:8});surf('rang',(u,v)=>{const A=(u-.5)*2.6;return V(Math.sin(A)*.72*Math.sin(Math.PI*(.12+.8*v)),y+5.3-v*2.1,.12+.34*Math.cos(A)*Math.sin(Math.PI*(.1+.8*v)))},14,14,lc(0x2f9a7a),(u,v)=>[u,v],1);for(const g of[-1,1]){box('rang',g*.27,y+4.55,.46,.25,.12,.08,C.oq,{rz:g*.3});box('rang',g*.27,y+4.54,.50,.09,.1,.05,C.qora);box('rang',g*.27,y+4.74,.45,.34,.07,.08,lc(0xf4c83a),{rz:g*.3})}box('rang',0,y+3.85,.42,.46,.15,.08,lc(0x7a1f1a));for(let k=0;k<5;k++)box('rang',(k-2)*.09,y+3.89,.47,.055,.08,.03,C.oq);box('rang',0,y+4.3,.5,.12,.42,.16,lc(0xe0503a));for(let k=0;k<7;k++){const a=(k-3)*.3;quad('bayroq',V(Math.sin(a)*.62-.08,y+5.0+Math.cos(a)*.18,.08),V(Math.sin(a)*.62+.08,y+5.0+Math.cos(a)*.18,.08),V(Math.sin(a)*1.35+.07,y+5.0+Math.cos(a)*1.25,-.05),V(Math.sin(a)*1.35-.07,y+5.0+Math.cos(a)*1.25,-.05),[lc(0xf4c83a),lc(0xe0503a),lc(0x3f9a6a),lc(0x2f7fd0)][k%4],[[0,0],[1,0],[1,0],[0,0]])}})};
