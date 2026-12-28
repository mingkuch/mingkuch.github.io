// Yoʻl koʻrsatkichlar: qishloqdagi eski koʻrsatkich uslubida, biom nomi va masofasi bilan
import {T,V,mat,scene} from './core.js';import {BIOM,jb} from './biom.js';import {box,cyl,quad,RANG as C} from './bino.js';import {joyla,bur,yerY,tos,dun} from './elat0.js';
const uz=L=>{let s=0;for(let i=1;i<L.length;i++)s+=Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]);return s},L0=2.0,HH=.35;
export function belgilar(){const Q=[],b0={x:0,z:0,a:0,c:1,s:0,k:'markaz'};
 // al — old tomoni qaragan burchak (dunyo), T0: [biom, yoʻnalish x, z]
 const belgi=(b,x,z,al,T0)=>{const q=joyla(b,0,0,0,'belgi'),y=yerY(q,x,z),h=(T0.length>2?.84:1.2)+T0.length*.42,[wx,wz]=b===b0?[x,z]:jb(b,x,z),cx=Math.cos(al),sx=-Math.sin(al);
  bur(x,z,al-(b.a||0),()=>{box('yogoch',0,y+h/2-.15,0,.15,h+.3,.15,C.jigar);box('yogoch',0,y+h+.04,0,.24,.08,.24,C.qora)});tos(q,x,z,.98,.11,y-1,y+h,al-(b.a||0),0);
  T0.forEach(([i,dx,dz],k)=>{const B=i<4?BIOM[i]:BIOM[-i-1]||b,L=B.yl,m=i<4?Math.hypot(L[0][0]-wx,L[0][1]-wz)*1.12+uz(L):uz(L)+70,g=dx*cx+dz*sx>=0?1:-1,Y=y+h-.22-k*.42,e=.035;
   bur(x,z,al-(b.a||0)+[.04,-.09,.11,-.04][k%4],()=>{const p=(X,W,f)=>dun(X,Y+W,.1+f*e),x0=g<0?-L0/2+.2:-L0/2,x1=g>0?L0/2-.2:L0/2,t=g*L0/2,h2=HH/2,K=g>0?[[x0,-h2],[x1,-h2],[t,0],[x1,h2],[x0,h2]]:[[x1,h2],[x0,h2],[t,0],[x0,-h2],[x1,-h2]];
    for(const f of[1,-1])Q.push({t:(i<4?B.e+' '+B.n:'🌸 Sakura'),m,f,P:K.map(([X,W])=>p(X,W,f)),U:K.map(([X,W])=>[f>0?X/L0+.5:.5-X/L0,.5+W/HH*.96])});
    K.forEach((a,j)=>{const c=K[(j+1)%5],w=(a,f)=>V(a[0],Y+a[1],.1+f*e);quad('yogoch',w(a,1),w(a,-1),w(c,-1),w(c,1),C.jigar,[[0,0],[.05,0],[.05,1],[0,1]])});for(const s of[-1,1])cyl('rang',0,Y+s*HH*.39,.1+e+.006,.013,.013,.016,C.qora,{rx:Math.PI/2,n:6})})})};
 belgi(b0,-4.6,20.6,.12,[[0,-1,.2],[1,-1,-.6],[2,1,0],[3,1,-.6]]);belgi(b0,-52.4,57.6,.93,[[0,-26,6.5]]);belgi(b0,-41.6,-25.2,.69,[[1,-11,-6]]);belgi(b0,51.6,.1,-.7,[[2,1,0],[3,1,0]]);belgi(b0,118.8,-21.4,-.83,[[3,3,-34],[2,60,5]]);
 // har qishloq darvozasi oldida orqaga yoʻl
 for(const b of BIOM)belgi(b,-4.7,30.5,b.a+Math.PI-.8,[[4,b.s,b.c]]);
 // yozuvlar bitta rasmda: yogʻoch rangi, oʻyma harflar
 const n=Q.length/2,H0=160,c=document.createElement('canvas');c.width=1024;c.height=H0*n;const x=c.getContext('2d');x.textBaseline='middle';x.textAlign='left';
 for(let i=0;i<n;i++){const o=Q[i*2],y=i*H0;x.fillStyle=['#e2b780','#d9ab72','#e6bd88','#ddb079'][i%4];x.fillRect(0,y,1024,H0);for(let k=0;k<46;k++){x.fillStyle=k%3?'rgba(120,70,30,.10)':'rgba(255,236,200,.14)';x.fillRect(0,y+(k*37%H0),1024,1+k%3)}x.strokeStyle='rgba(90,50,24,.55)';x.lineWidth=5;x.strokeRect(9,y+9,1006,H0-18);
  const m=Math.round(o.m/50)*50+' m';let f=100,A,B;const F=s=>`bold ${s}px Georgia,"Times New Roman",serif`;do{f-=4;x.font=F(f);A=x.measureText(o.t).width;x.font=F(f*.62);B=x.measureText(m).width}while(A+B+34>790);const X=512-(A+B+34)/2;for(const [d,q] of[[3,'rgba(255,240,214,.6)'],[0,'#43230f']]){x.fillStyle=q;x.font=F(f);x.fillText(o.t,X+d,y+84+d);x.font=F(f*.62);x.fillText(m,X+A+34+d,y+92+d)}}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const P=[],N=[],U=[],I=[];Q.forEach((q,k)=>{const i=k>>1,o=P.length/3,nn=q.P[1].clone().sub(q.P[0]).cross(q.P[4].clone().sub(q.P[0])).normalize().multiplyScalar(q.f);q.P.forEach((a,j)=>{P.push(a.x,a.y,a.z);N.push(nn.x,nn.y,nn.z);U.push(q.U[j][0],1-(i+1-q.U[j][1])/n)});for(let j=1;j<4;j++)I.push(...(q.f>0?[o,o+j,o+j+1]:[o,o+j+1,o+j]))});
 const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('normal',new T.Float32BufferAttribute(N,3));G.setAttribute('uv',new T.Float32BufferAttribute(U,2));G.setIndex(I);const M=new T.Mesh(G,mat({map:t},{soft:1,key:'belgi'}));M.receiveShadow=true;scene.add(M)}
