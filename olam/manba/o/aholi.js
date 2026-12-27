// Qishloq ahli: kim, qanday kiyingan, qayerda yuradi
import {T,V,TAU,mat} from './core.js';
// tugun: [x, z, yoʻl yarim eni, qoʻshnilar, toʻxtash ehtimoli]
export const TUGUN={g0:[0,106,1.6,['s1'],.6],s1:[0,91,1.7,['g0','s2'],.05],s2:[0,74,1.7,['s1','s3'],.12],s3:[0,57,1.7,['s2','s4'],.14],s4:[0,40,1.7,['s3','s5'],.14],s5:[0,23,1.7,['s4','p1','p2'],.12],
 p1:[-5.5,11.5,.7,['s5','p3','p5'],.4],p2:[2.6,12.4,.7,['s5','p4','p5'],.4],p3:[-11.6,3.4,.6,['p1','p5','w1'],.3],p4:[12.2,3.2,.6,['p2','p5','e1'],.3],p5:[1.2,2.6,1.2,['p1','p2','p3','p4','n0'],.35],
 n0:[.25,-6.4,.25,['p5','n1'],.05],n1:[0,-16,1.5,['n0','n2'],.08],n2:[0,-31,1.6,['n1','n3'],.14],n3:[0,-47,1.6,['n2','t0'],.1],t0:[0,-55.5,1.2,['n3','t1'],.25],t1:[0,-98,1.2,['t0','t2'],.05],t2:[0,-108.5,1.2,['t1'],.9],
 e1:[24,4.1,1.1,['p4','e2'],.08],e2:[41,4.9,1.1,['e1','e3'],.12],e3:[58,4.6,.8,['e2','e4'],.08],e4:[86.5,4.6,.8,['e3','e5'],.1],e5:[99,1.6,1,['e4','e6'],.1],e6:[113,-13,1,['e5'],.8],
 w1:[-22,2.6,1.1,['p3','w2','d1'],.06],w2:[-35,3.2,1.1,['w1','w3'],.12],w3:[-52,8,1.1,['w2','w4'],.15],w4:[-69,13.6,.9,['w3'],.8],d1:[-28,-14,.9,['w1','d2'],.05],d2:[-34.6,-24.4,.7,['d1'],.8]};
// rang: [tus burilishi, toʻyinganlik, yorqinlik]; past: shim; soch: soch rangi
export const AHOLI=[
 {k:'a1',n:'Aoi',g:'yuki',joy:'s2',rang:[2.5,.7,.9],soch:[.7,.62,.7],L:[['Xayrli kun, Natsu! Bugun havo juda yoqimli-a? 🌸'],['Choyxonada yangi shirinlik bor, tatib koʻr.']]},
 {k:'a2',n:'Haru',g:'taro',joy:'s4',rang:[2.6,1.1,1.15],past:[1.5,1.2,1.9],soch:[.45,.42,.5],L:[['Salom! Katanang bor ekan, endi haqiqiy jangchiga oʻxshabsan.'],['Kenji ustoz qattiqqoʻl, lekin yaxshi oʻrgatadi.']]},
 {k:'a3',n:'Mei',g:'yuki',joy:'p1',rang:[-.75,.5,.85],soch:[3.4,1.5,.8],L:[['Voy, Natsu! Katta boʻlib ketibsan.'],['Kechqurun chiroqlar yonganda maydonga kel, juda chiroyli boʻladi 🏮']]},
 {k:'a4',n:'Daiki',g:'kenji',joy:'n1',rang:[2.5,.9,.9],past:[.6,.75,.6],soch:[.3,.36,.5],yuk:'Crate',v:.78,L:[['Uf… bu quti ogʻir ekan. Bozorgacha olib borishim kerak.'],['Yordam bermoqchimisan? Rahmat, oʻzim eplayman!']]},
 {k:'a5',n:'Riku',g:'kenji',joy:'p5',rang:[-2.4,1.1,1.1],past:[1,1,1],soch:[.55,.55,.7],s:.74,v:2.5,bola:1,zon:['p1','p2','p3','p4','p5','s5','s4'],L:[['Natsu aka! Men ham kattarganda katana olaman! ⚔️'],['Meni quvlab yetolmaysan!']]},
 {k:'a6',n:'Momo',g:'yuki',joy:'p2',rang:[.62,.9,1.05],soch:[2.3,1.3,.75],s:.7,v:2.3,bola:1,zon:['p1','p2','p3','p4','p5','s5','s4'],L:[['Hi-hi! Men yashirinyapman, Rikuga aytma 🤫'],['Kuchukcha juda shirin-a? 🐕']]},
 {k:'a7',n:'Toshi bobo',g:'taro',joy:'w2',rang:[.0,.35,1.35],past:[1.6,1.4,1.7],soch:[7,9.5,14],s:.95,v:.82,sh:1,L:[['Bolam, shoshma. Kuch sekin keladi, lekin uzoq qoladi.'],['Men yoshligimda togʻ ortiga borganman… bu uzun hikoya.']]},
 {k:'a8',n:'Emi',g:'yuki',joy:'e2',rang:[3.0,.55,.92],soch:[1.5,.8,.5],L:[['Daryo boʻyidan kelyapman. Suv bugun juda tiniq.'],['Koʻprikdan baliqlarni koʻrdingmi? 🐟']]},
 {k:'a9',n:'Jiro',g:'taro',joy:'w3',rang:[1.1,.8,1.1],past:[1.2,1,.8],soch:[1.2,1,.9],sh:1,yuk:'Bags',v:.76,L:[['Bu qopda sholi bor. Yaxshi hosil boʻldi bu yil!'],['Dala ishi ogʻir, lekin halol non shirin.']]},
 {k:'b1',n:'Sora',g:'kenji',joy:'s3',rang:[-1.3,.75,1.05],past:[.8,1.2,1.3],soch:[1.9,1.7,1.3],L:[['Oʻ, Natsu! Mashqdan keyin birga aylanamizmi?'],['Men qoʻriqchi boʻlmoqchiman. Qishloqni himoya qilaman!']]},
 {k:'b2',n:'Sachi',g:'yuki',joy:'n2',rang:[-.35,.35,.8],soch:[4.5,5.2,6],s:.97,v:.86,L:[['Ibodatxonaga chiqyapman. Qishloq tinch boʻlsin deb tilayman ⛩️'],['Zina baland, lekin tepasidan butun olam koʻrinadi.']]},
 {k:'b3',n:'Botan',g:'taro',joy:'e1',rang:[-1.9,.9,1.1],past:[.7,.8,1.3],soch:[.9,.55,.45],L:[['Sayohatchiman. Bunday chiroyli qishloqni birinchi koʻrishim!'],['Uzoq yerlarda gʻalati soyalar koʻrinibdi, deyishadi…']]},
 {k:'b4',n:'Nana',g:'yuki',joy:'s5',rang:[1.75,.5,.85],soch:[4,2.2,1],kut:1,L:[['Bozorda Hananing sabzavotlari eng yangisi 🥕'],['Bugun kechqurun osh damlayman!']]},
 {k:'b5',n:'Ken',g:'kenji',joy:'d2',rang:[.9,.8,.8],past:[1.3,.8,.7],soch:[.42,.3,.3],L:[['Men ham Kenji ustozda oʻqiyman. Somon odamlar juda qattiq!'],['Uch zarbali komboni bilasanmi? Ketma-ket bos.']]},
];
let sm;
// konus somon shlyapa (kasa)
export function shlyapa(o){sm||=mat({color:0xe2c078,side:T.DoubleSide},{soft:1,rim:.5,key:'ks',u:{},vp:'varying vec3 vKs;',vb:'vKs=position;',fp:'varying vec3 vKs;',fd:'#include <map_fragment>\n{float a=atan(vKs.z,vKs.x),r=length(vKs.xz);diffuseColor.rgb*=.8+.2*step(.35,fract(r*34.))+.12*step(.5,fract(a*9.5));if(!gl_FrontFacing)diffuseColor.rgb*=.5;}'});const g=new T.ConeGeometry(.31,.17,28,3,true),h=new T.Mesh(g,sm);h.position.set(0,.232,.012);h.rotation.x=.1;h.castShadow=true;o.b.head.add(h);const b=new T.Mesh(new T.TorusGeometry(.307,.008,5,28),mat({color:0x9a7038},{soft:1}));b.rotation.x=Math.PI/2;b.position.y=-.085;h.add(b)}
// qoʻlidagi yuk
export function qosh(o,P,k){const g=P[k];g.computeBoundingBox();const b=g.boundingBox,w=b.max.x-b.min.x,s=(k==='Crate'?.38:.46)/w,m=new T.Mesh(g,mat({vertexColors:true,color:new T.Color(1.8,1.8,1.8)},{soft:1,key:'yk'}));m.scale.setScalar(s);m.position.set(-(b.max.x+b.min.x)/2*s,-.29-b.min.y*s,-.36);m.castShadow=true;o.b.chest.add(m)}
