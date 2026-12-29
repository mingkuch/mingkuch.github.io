/* --- koʻrish darvozasi: kamera qaramagan tomondagi jonzotlar (ot, hayvon, odam, maxluq) yopiq turadi.
   Har kadrda chizishdan OLDIN hisoblanadi: tez burilganda ham oʻsha kadrning oʻzidayoq ochiladi --- */
import * as T from 'three';
const F=new T.Frustum(),M=new T.Matrix4(),S=new T.Sphere(),H=new WeakMap();let L=[],son=-1,soat=0;const Y=[];
// zaxira: dumi, qanoti, sakrashi uchun
export const DV={on:1,yopiq:0,jami:0,chet:1.2};const D=new T.Vector3(),C=new T.Vector3();
const olch=g=>{let sk=0,R=0;g.updateWorldMatrix(true,true);const q=g.matrixWorld.getMaxScaleOnAxis()||1;g.traverse(m=>{if(!m.isSkinnedMesh)return;sk=1;const e=m.geometry;if(!e.boundingSphere)e.computeBoundingSphere();const s=e.boundingSphere;R=Math.max(R,(s.center.length()+s.radius)*m.matrixWorld.getMaxScaleOnAxis()/q)});return sk?{g,R}:0};
function yig(scene){L=[];for(const g of scene.children){if(g.isMesh||g.isLight||g.isPoints)continue;let e=H.get(g);if(e===undefined||e===0&&g.children.length!==H.get(g.children)){e=olch(g);H.set(g,e);H.set(g.children,g.children.length)}if(e)L.push(e)}son=scene.children.length}
export function yopib(scene,cam,sun,men,hamma){Y.length=0;if(!DV.on||hamma)return;if(scene.children.length!==son||++soat>40){soat=0;yig(scene)}
 cam.updateMatrixWorld();M.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);F.setFromProjectionMatrix(M);
 // soya tomoni: jonzotning oʻzi koʻrinmasa ham, soyasi kadrga tushsa u ochiq qoladi
 D.copy(sun.position).sub(sun.target.position).normalize();const sy=Math.max(.12,D.y),sx=-D.x/sy,sz=-D.z/sy;
 for(const e of L){const g=e.g;if(!g.visible||g===men)continue;const k=Math.max(g.scale.x,g.scale.y,g.scale.z);C.copy(g.position);const r=Math.max(1.4,e.R*k),h=r*1.6;S.radius=r*1.4+DV.chet;let kor=0;for(let i=0;i<5&&!kor;i++){const t=h*i/4;S.center.set(C.x+sx*t,C.y,C.z+sz*t);kor=F.intersectsSphere(S)}if(!kor){g.visible=false;Y.push(g)}}DV.yopiq=Y.length;DV.jami=L.length}
export function ochib(){for(const g of Y)g.visible=true;Y.length=0}
