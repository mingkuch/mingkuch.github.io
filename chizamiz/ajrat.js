'use strict';
/* Rasmdan boʻyash varagʻi yasaydi. Hammasi telefonning oʻzida: rasm hech qayerga yuborilmaydi.
   Kirish: w×h (ikkalasi juft) RGBA. Chiqish: chiziq (alfa), boʻlaklar xaritasi, ranglar. */
function ajrat(D,w,h,ayt=()=>{}){const n=w*h,W=w>>1,H=h>>1,N=W*H;
// --- OKLab ---
const lin=new Float32Array(256);for(let i=0;i<256;i++){const c=i/255;lin[i]=c<=.04045?c/12.92:((c+.055)/1.055)**2.4}
const lab=(r,g,b,o,i)=>{const l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);o[i]=100*(.2104542553*l+.793617785*m-.0040720468*s);o[i+1]=100*(1.9779984951*l-2.428592205*m+.4505937099*s);o[i+2]=100*(.0259040371*l+.7827717662*m-.808675766*s)};
// --- katta oʻlchamda yorugʻlik va ingichka qora chiziqlar (yopish minus oʻzi) ---
const L=new Float32Array(n);{for(let i=0,k=0;i<n;i++,k+=4){const y=.2126*lin[D[k]]+.7152*lin[D[k+1]]+.0722*lin[D[k+2]];L[i]=100*(Math.cbrt(y+.006)-.18)}}
const suz=(a,w,h,r,max)=>{// van Herk: kvadrat oynada eng katta/kichik
const o=new Float32Array(a.length),q=2*r+1,f=max?Math.max:Math.min,z=max?-1e9:1e9,ish=(src,dst,len,cnt,st,sl)=>{const m=len+2*r,A=new Float32Array(m+q),G=new Float32Array(m+q),B=new Float32Array(m+q);for(let c=0;c<cnt;c++){const b=c*sl;A.fill(z);for(let i=0;i<len;i++)A[i+r]=src[b+i*st];for(let i=0;i<m;i++)G[i]=i%q?f(G[i-1],A[i]):A[i];for(let i=m-1;i>=0;i--)B[i]=(i%q===q-1||i===m-1)?A[i]:f(B[i+1],A[i]);for(let i=0;i<len;i++)dst[b+i*st]=f(B[i],G[i+2*r])}};
const t=new Float32Array(a.length);ish(a,t,w,h,1,w);ish(t,o,h,w,w,1);return o};
const xira=(a,w,h,k=1)=>{let s=a;for(;k--;){const t=new Float32Array(a.length),o=new Float32Array(a.length);for(let y=0;y<h;y++){const b=y*w;for(let x=0;x<w;x++)t[b+x]=(s[b+(x?x-1:0)]+2*s[b+x]+s[b+(x<w-1?x+1:x)])/4}for(let y=0;y<h;y++){const b=y*w,u=y?b-w:b,v=y<h-1?b+w:b;for(let x=0;x<w;x++)o[b+x]=(t[u+x]+2*t[b+x]+t[v+x])/4}s=o}return s};
const r=Math.max(5,Math.round(Math.sqrt(n)*.0052)),Ls=xira(L,w,h,1);
const yop=suz(suz(Ls,w,h,r,true),w,h,r,false),ink=new Float32Array(n);
for(let i=0;i<n;i++){const t=(yop[i]-Ls[i])/(yop[i]+14),u=(t-.075)/.17;ink[i]=u<=0?0:u>=1?1:u*u*(3-2*u)}
ayt(.25);
// --- mayda dogʻlarni olib tashlash ---
{const bor=new Uint8Array(n),q=new Int32Array(n);for(let i=0;i<n;i++)if(ink[i]>.3)bor[i]=1;const eng=Math.round(n*.00005);for(let s=0;s<n;s++){if(bor[s]!==1)continue;let a=0,b=0,k=0;q[b++]=s;bor[s]=2;let x0=w,x1=0,y0=h,y1=0;while(a<b){const p=q[a++],x=p%w,y=(p/w)|0;k+=ink[p];if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const X=x+i,Z=y+j;if(X<0||Z<0||X>=w||Z>=h)continue;const o=Z*w+X;if(bor[o]===1){bor[o]=2;q[b++]=o}}}
const uz=Math.max(x1-x0,y1-y0);if(k<eng||uz<r*3.2)for(let i=0;i<b;i++)ink[q[i]]=0}for(let i=0;i<n;i++)if(!bor[i]&&ink[i]<.12)ink[i]=0}
// --- fondagi gʻuj-gʻuj shovqin (barglar, dogʻlar): katta maydonni egallasa, qora chiziqlari olinadi ---
{const q=8,a=Math.ceil(w/q),b=Math.ceil(h/q),Z=new Float32Array(a*b);for(let y=1;y<h;y++)for(let x=1;x<w;x++){const i=y*w+x,v=ink[i]>.5;if(v!==(ink[i-1]>.5)||v!==(ink[i-w]>.5))Z[((y/q)|0)*a+((x/q)|0)]++}let s=xira(Z,a,b,10);const m=new Uint8Array(a*b),Q=new Int32Array(a*b);for(let i=0;i<m.length;i++)m[i]=s[i]>11.5?1:0;for(let i=0;i<m.length;i++){if(m[i]!==1)continue;let u=0,z=0;Q[z++]=i;m[i]=2;while(u<z){const p=Q[u++],x=p%a;for(const o of[x?p-1:-1,x<a-1?p+1:-1,p-a,p+a])if(o>=0&&o<m.length&&m[o]===1){m[o]=2;Q[z++]=o}}if(z<m.length*.012)for(let k=0;k<z;k++)m[Q[k]]=0}
const F=xira(Float32Array.from(m,v=>v?1:0),a,b,2);for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(F[((y/q)|0)*a+((x/q)|0)]>.3)ink[y*w+x]=0}
// --- kichik oʻlchamda rang ---
let C=new Float32Array(N*3);{const o=new Float32Array(3);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const k=(y*2*w+x*2)*4,k2=k+w*4;let R=0,G=0,B=0;for(const j of[k,k+4,k2,k2+4]){R+=lin[D[j]];G+=lin[D[j+1]];B+=lin[D[j+2]]}lab(R/4+.005,G/4+.005,B/4+.005,o,0);const i=(y*W+x)*3;C[i]=o[0];C[i+1]=o[1];C[i+2]=o[2]}}
const C0=C;
// chetni saqlab silliqlash
for(let t=0;t<3;t++){const O=new Float32Array(N*3);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*3,a=C[i],b=C[i+1],c=C[i+2];let s=0,A=0,B=0,K=0;for(let j=-2;j<=2;j++){const Z=y+j;if(Z<0||Z>=H)continue;for(let k=-2;k<=2;k++){const X=x+k;if(X<0||X>=W)continue;const o=(Z*W+X)*3,d=(C[o]-a)**2+(C[o+1]-b)**2+(C[o+2]-c)**2,g=1/(1+d*d*.0016);s+=g;A+=g*C[o];B+=g*C[o+1];K+=g*C[o+2]}}O[i]=A/s;O[i+1]=B/s;O[i+2]=K/s}C=O}
ayt(.45);
// --- toʻsiq: rang oʻzgarishi va qora chiziq ---
const T=new Uint8Array(N),inkK=new Float32Array(N);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const p=y*2*w+x*2;inkK[y*W+x]=Math.max(ink[p],ink[p+1],ink[p+w],ink[p+w+1])}
for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,a=(x?i-1:i)*3,b=(x<W-1?i+1:i)*3,c=(y?i-W:i)*3,d=(y<H-1?i+W:i)*3;let g=0;for(let k=0;k<3;k++)g+=(C[a+k]-C[b+k])**2+(C[c+k]-C[d+k])**2;T[i]=Math.min(255,Math.max(Math.sqrt(g)*3,inkK[i]*150))}
// --- suv boʻlgich (watershed) ---
const lb=new Int32Array(N);let m=0;{const c=new Int32Array(257);for(let i=0;i<N;i++)c[T[i]+1]++;for(let i=0;i<256;i++)c[i+1]+=c[i];const s=new Int32Array(N),z=c.slice();for(let i=0;i<N;i++)s[z[T[i]]++]=i;const q=new Int32Array(N);const qosh=(p,f)=>{const x=p%W;if(x)f(p-1);if(x<W-1)f(p+1);if(p>=W)f(p-W);if(p<N-W)f(p+W)};
for(let l=0;l<256;l++){let a=0,b=0;const A=c[l],B=c[l+1];const kor=new Uint8Array(0);for(let i=A;i<B;i++){const p=s[i];if(lb[p])continue;let e=1e9,k=0;qosh(p,o=>{const v=lb[o];if(v>0&&T[o]<=l){const d=Math.abs(C[o*3]-C[p*3])+Math.abs(C[o*3+1]-C[p*3+1])+Math.abs(C[o*3+2]-C[p*3+2]);if(d<e){e=d;k=v}}});if(k){lb[p]=k;q[b++]=p}}
while(a<b){const p=q[a++];qosh(p,o=>{if(!lb[o]&&T[o]<=l){lb[o]=lb[p];q[b++]=o}})}
for(let i=A;i<B;i++){const p=s[i];if(lb[p])continue;m++;lb[p]=m;a=b=0;q[b++]=p;while(a<b){const u=q[a++];qosh(u,o=>{if(!lb[o]&&T[o]<=l){lb[o]=m;q[b++]=o}})}}}}
ayt(.6);
// --- oʻxshash boʻlaklarni qoʻshish ---
const ota=new Int32Array(m+1),may=new Float64Array(m+1),per=new Float64Array(m+1),ver=new Int32Array(m+1),qs=Array.from({length:m+1},()=>new Map);for(let i=0;i<=m;i++)ota[i]=i;for(let i=0;i<N;i++)may[lb[i]]++;
const chet=(p,o)=>{const a=lb[p],b=lb[o];if(a===b)return;const t=Math.max(T[p],T[o])/3;per[a]++;per[b]++;for(const[x,y]of[[a,b],[b,a]]){const e=qs[x].get(y);if(e){e[0]+=t;e[1]++}else qs[x].set(y,[t,1])}};
for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(x<W-1)chet(i,i+1);if(y<H-1)chet(i,i+W)}
const A0=N*.0011,narx=(a,b)=>{const e=qs[a].get(b),k=may[a]<may[b]?a:b,en=2*may[k]/(per[k]+1);return e[0]/e[1]*Math.min(1,Math.pow(may[k]/A0,.42))*Math.min(1,en/3.2)};
const U=[],hp=(v,a,b,c,d)=>{let i=U.length;U.push(0);const t=[v,a,b,c,d];while(i){const p=(i-1)>>1;if(U[p][0]<=v)break;U[i]=U[p];i=p}U[i]=t},ol=()=>{const t=U[0],z=U.pop();if(U.length){let i=0;for(;;){let c=2*i+1;if(c>=U.length)break;if(c+1<U.length&&U[c+1][0]<U[c][0])c++;if(U[c][0]>=z[0])break;U[i]=U[c];i=c}U[i]=z}return t};
for(let a=1;a<=m;a++)for(const b of qs[a].keys())if(a<b)hp(narx(a,b),a,b,0,0);
let son=m;const CH=ajrat.chegara||5.2,KOP=ajrat.kop||230;
while(U.length){const[v,a0,b0,va,vb]=ol();if(ota[a0]!==a0||ota[b0]!==b0||ver[a0]!==va||ver[b0]!==vb)continue;if(v>CH&&son<=KOP)break;let a=a0,b=b0;if(qs[a].size<qs[b].size){a=b0;b=a0}
const e=qs[a].get(b);qs[a].delete(b);qs[b].delete(a);may[a]+=may[b];per[a]+=per[b]-2*e[1];for(const[o,x]of qs[b]){const y=qs[a].get(o);if(y){y[0]+=x[0];y[1]+=x[1]}else qs[a].set(o,[x[0],x[1]]);const z=qs[o];z.delete(b);const t=qs[a].get(o);z.set(a,[t[0],t[1]])}qs[b]=new Map;ota[b]=a;ver[a]++;son--;for(const o of qs[a].keys())hp(narx(a,o),a,o,ver[a],ver[o])}
const top=i=>{while(ota[i]!==i)i=ota[i]=ota[ota[i]];return i},yangi=new Int32Array(m+1);let k=0;const K1=new Uint16Array(N);for(let i=0;i<N;i++){const t=top(lb[i]);if(!yangi[t])yangi[t]=++k;K1[i]=yangi[t]}
ayt(.75);
// --- chegaralarni silliqlash (koʻpchilik ovozi) ---
const ovoz=(src,w,h,r,t)=>{let s=src;const ls=new Int32Array(64),ws=new Float32Array(64);for(;t--;){const o=s.slice();for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,v=s[i],xl=x>=r?i-r:i,xr=x<w-r?i+r:i,yu=y>=r?i-r*w:i,yd=y<h-r?i+r*w:i;if(s[xl]===v&&s[xr]===v&&s[yu]===v&&s[yd]===v)continue;let c=0;for(let j=-r;j<=r;j++){const Z=y+j;if(Z<0||Z>=h)continue;for(let z=-r;z<=r;z++){const X=x+z;if(X<0||X>=w)continue;const q=s[Z*w+X],g=1/(1+j*j+z*z);let u=0;while(u<c&&ls[u]!==q)u++;if(u===c){if(c===64)continue;ls[c]=q;ws[c++]=0}ws[u]+=g}}let b=0;for(let u=1;u<c;u++)if(ws[u]>ws[b])b=u;o[i]=ls[b]}s=o}return s};
const K2=ovoz(K1,W,H,2,2);let M=new Uint16Array(n);for(let y=0;y<h;y++)for(let x=0;x<w;x++)M[y*w+x]=K2[Math.min(H-1,y>>1)*W+Math.min(W-1,x>>1)];M=ovoz(M,w,h,4,3);
ayt(.88);
// --- chiziqsiz chegaralarga ingichka chiziq ---
{const a=xira(suz(ink,w,h,1,true),w,h,1);for(let i=0;i<n;i++){const v=(a[i]-.28)/.44;ink[i]=v<=0?0:v>=1?1:v*v*(3-2*v)}}
const E=new Float32Array(n);for(let y=0;y<h-1;y++)for(let x=0;x<w-1;x++){const i=y*w+x;if(M[i]!==M[i+1]||M[i]!==M[i+w])E[i]=1}const Es=xira(suz(E,w,h,1,true),w,h,2),chiz=new Uint8ClampedArray(n);
for(let i=0;i<n;i++){const e=Math.min(1,Math.max(0,(Es[i]-.3)*2.6));chiz[i]=255*Math.max(ink[i],e)}
// --- har boʻlakning oʻz rangi va rasm ranglari ---
const sum=new Float64Array((k+1)*4);for(let i=0;i<N;i++){if(inkK[i]>.3)continue;const a=K1[i]*4;sum[a]+=C0[i*3];sum[a+1]+=C0[i*3+1];sum[a+2]+=C0[i*3+2];sum[a+3]++}
const gam=v=>{v=v<=.0031308?v*12.92:1.055*Math.max(v,0)**(1/2.4)-.055;return Math.max(0,Math.min(255,Math.round(v*255)))},hex=(L,a,b)=>{L/=100;a/=100;b/=100;const l=(L+.3963377774*a+.2158037573*b)**3,m=(L-.1055613458*a-.0638541728*b)**3,s=(L-.0894841775*a-1.291485548*b)**3;return'#'+[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s].map(v=>gam(v).toString(16).padStart(2,'0')).join('')};
const B=[];for(let i=1;i<=k;i++){const a=i*4,s=sum[a+3];if(s>6)B.push({v:[sum[a]/s,sum[a+1]/s,sum[a+2]/s],s})}B.sort((a,b)=>b.s-a.s);const P=[];const dd=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);for(let es=7;es>=3.2&&P.length<36;es-=1.2)for(const b of B)if(P.length<36&&P.every(p=>dd(p,b.v)>es))P.push(b.v);
const gur=v=>Math.hypot(v[1],v[2])<3?99:(Math.round((Math.atan2(v[2],v[1])+6.2832)%6.2832/.7));P.sort((a,b)=>gur(a)-gur(b)||b[0]-a[0]);
ayt(1);return{chiz,M,k,ranglar:P.map(v=>hex(...v)),boshida:m}}
if(typeof importScripts==='function')onmessage=e=>{const{d,w,h}=e.data;try{const r=ajrat(d,w,h,v=>postMessage({f:v}));postMessage({r},[r.chiz.buffer,r.M.buffer])}catch(x){postMessage({xato:String(x)})}};
