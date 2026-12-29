// Hayvonlar jadvali. S — kattalik, vy/vc — yurish va chopish (m/s), aql: q — qochadi, t — tegsang uradi, y — oʻzi hujum qiladi
// jon/zr — asosiy jon va zarba, tg — tanga, ol — oʻlja, gr — nechtadan yuradi, r — tana doiralari [x,z,radius] (modelda)
const T4=[[0,.75,.52],[0,-.1,.55],[0,-.85,.50]],Q=[[0,.1,.62]];
export const JT={
 // Sakura
 quyon:{n:'Quyon',S:.17,nq:'jun',vy:1.2,vc:6.4,aql:'q',jon:34,tg:[4,7],ol:[['gosht',1,1],['teri',1,1]],gr:[1,3],dts:2},
 tulki:{n:'Tulki',S:.25,nq:'jun',vy:1.2,vc:6.8,aql:'q',jon:60,tg:[7,11],ol:[['gosht',1,1],['teri',1,2]],gr:[1,2],hm:'tishla',kay:.22},
 kiyik:{n:'Kiyik',S:.46,nq:'xol',rang:[.95,.9,.8],vy:1.2,vc:7.6,aql:'q',jon:85,tg:[8,13],ol:[['gosht',2,3],['teri',1,2],['shox',0,1]],gr:[2,4],hm:'suz',dum:-.2},
 qirgovul:{n:'Qirgʻovul',S:.24,nq:'pat',vy:.8,vc:5.4,aql:'q',jon:30,tg:[4,7],ol:[['parr',1,1],['pat',1,2]],gr:[1,3],hm:'choqi'},
 turna:{n:'Turna',S:.44,nq:'pat',vy:.9,vc:6.0,aql:'q',jon:55,tg:[8,12],ol:[['parr',1,2],['pat',2,3]],gr:[2,3],hm:'choqi'},
 tipratikan:{n:'Tipratikan',S:.17,nq:'jun',vy:.5,vc:2.2,aql:'q',jon:45,tg:[6,9],ol:[['gosht',1,1],['tish',1,2]],gr:[1,2],bk:.6},
 yenot:{n:'Yenotsimon it',S:.24,nq:'jun',vy:1.0,vc:5.6,aql:'q',jon:55,tg:[6,10],ol:[['gosht',1,1],['teri',1,2]],gr:[1,2],hm:'tishla'},
 borsiq:{n:'Boʻrsiq',S:.23,nq:'jun',vy:.9,vc:4.8,aql:'t',jon:110,zr:62,tg:[11,16],ol:[['gosht',1,2],['teri',1,2],['tish',0,1]],gr:[1,1],hm:'tishla'},
 echki:{n:'Yovvoyi echki',S:.42,nq:'jun',vy:1.0,vc:6.6,aql:'t',jon:120,zr:70,tg:[10,16],ol:[['gosht',2,2],['teri',1,2],['shox',0,1]],gr:[1,3],hm:'suz'},
 buqa:{n:'Yovvoyi buqa',S:.74,nq:'jun',vy:1.1,vc:7.4,aql:'y',jon:330,zr:135,tg:[30,44],ol:[['gosht',3,5],['teri',2,3],['shox',1,2]],gr:[1,1],hm:'suz',hT:1.0,kz:11,dash:1},
 // Changalzor
 yolbars:{n:'Yoʻlbars',S:.52,nq:'yol',vy:1.3,vc:8.0,aql:'y',jon:380,zr:160,tg:[38,55],ol:[['gosht',2,4],['teri',2,3],['tish',1,2]],gr:[1,1],hm:['tishla','panja'],hT:.85,kz:15,yb:.1,kay:.24,fl:.7},
 qoplon:{n:'Qoplon',S:.40,nq:'dog',vy:1.3,vc:8.4,aql:'y',jon:250,zr:120,tg:[28,40],ol:[['gosht',2,3],['teri',2,2],['tish',1,2]],gr:[1,1],hm:['panja','tishla'],hT:.75,kz:14,yb:.1,kay:.26,fl:.75},
 maymun:{n:'Maymun',S:.27,nq:'jun',vy:1.2,vc:6.4,aql:'q',jon:55,tg:[9,14],ol:[['gosht',1,1],['teri',1,1]],gr:[2,4],hm:'panja',kay:.3},
 tovus:{n:'Tovus',S:.33,nq:'pat',vy:.7,vc:5.0,aql:'q',jon:50,tg:[12,18],ol:[['parr',1,2],['pat',3,5]],gr:[1,2],hm:'choqi'},
 kapibara:{n:'Kapibara',S:.32,nq:'jun',vy:.7,vc:4.8,aql:'q',jon:95,tg:[8,12],ol:[['gosht',2,3],['teri',1,2]],gr:[2,4]},
 tapir:{n:'Tapir',S:.46,nq:'sil',vy:.8,vc:5.6,aql:'q',jon:140,tg:[11,16],ol:[['gosht',2,4],['teri',1,2]],gr:[1,2]},
 timsoh:{n:'Timsoh',S:.50,nq:'tan',vy:.7,vc:5.2,aql:'y',jon:360,zr:170,tg:[36,52],ol:[['gosht',2,4],['tangacha',2,4],['tish',1,2]],gr:[1,2],hm:'tishla',hT:.8,kz:9,dumu:1,r:[[0,1.9,.42],[0,.7,.60],[0,-.6,.60],[0,-1.8,.38]]},
 boa:{n:'Boʻgʻma ilon',S:.42,nq:'ilon',rang:[.10,.07,.03],vy:.7,vc:3.2,aql:'y',jon:210,zr:105,zah:1,tg:[24,34],ol:[['gosht',1,3],['tangacha',2,3],['zahar',1,1]],gr:[1,1],hm:'sanch',hT:.9,kz:7,r:[[0,0,.6]]},
 qurbaqa:{n:'Zahar qurbaqa',S:.14,nq:'qur',rang:[.05,.12,.03],vy:.9,vc:3.6,aql:'q',jon:28,tg:[4,7],ol:[['gosht',1,1],['zahar',0,1]],gr:[2,4]},
 fil:{n:'Fil',S:1.05,nq:'teri',vy:1.3,vc:6.4,aql:'t',jon:900,zr:260,tg:[80,115],ol:[['gosht',5,8],['teri',3,5],['tish',1,2]],gr:[1,3],hm:['tushla','tik'],hT:1.25,kat:1,gal:9},
 // Tayga
 ayiq:{n:'Qoʻngʻir ayiq',S:.62,nq:'jun',vy:1.1,vc:7.2,aql:'y',jon:460,zr:185,tg:[42,60],ol:[['gosht',3,5],['teri',2,4],['tish',1,2]],gr:[1,1],hm:['panja','tik','tishla'],hT:.95,kz:12},
 bori:{n:'Boʻri',S:.40,nq:'jun',vy:1.3,vc:7.8,aql:'y',jon:170,zr:92,tg:[18,27],ol:[['gosht',1,2],['teri',1,2],['tish',1,1]],gr:[2,4],hm:'tishla',hT:.75,kz:15},
 bugu:{n:'Bugʻu',S:.64,nq:'jun',vy:1.2,vc:7.8,aql:'q',jon:140,tg:[12,18],ol:[['gosht',2,4],['teri',1,2],['shox',1,2]],gr:[1,3],hm:'suz'},
 los:{n:'Los',S:.90,nq:'jun',vy:1.2,vc:7.4,aql:'t',jon:420,zr:165,tg:[34,50],ol:[['gosht',4,6],['teri',2,3],['shox',1,2]],gr:[1,1],hm:['suz','tep'],hT:1.05,dash:1},
 silovsin:{n:'Silovsin',S:.34,nq:'xol',rang:[.12,.07,.04],vy:1.2,vc:7.8,aql:'y',jon:180,zr:98,tg:[20,30],ol:[['gosht',1,2],['teri',2,2],['tish',1,1]],gr:[1,1],hm:['panja','tishla'],hT:.75,kz:13,fl:.7},
 olmaxon:{n:'Olmaxon',S:.13,nq:'jun',vy:1.3,vc:5.8,aql:'q',jon:22,tg:[4,6],ol:[['gosht',1,1],['teri',0,1]],gr:[1,3]},
 qunduz:{n:'Qunduz',S:.21,nq:'jun',vy:.6,vc:3.6,aql:'q',jon:70,tg:[8,12],ol:[['gosht',1,2],['teri',1,3]],gr:[1,2]},
 karqush:{n:'Karqush',S:.30,nq:'pat',vy:.7,vc:5.0,aql:'q',jon:45,tg:[7,10],ol:[['parr',1,2],['pat',2,3]],gr:[1,2],hm:'choqi'},
 suvsar:{n:'Suvsar',S:.18,nq:'jun',vy:1.2,vc:6.0,aql:'q',jon:36,tg:[7,11],ol:[['gosht',1,1],['teri',1,2]],gr:[1,1],fl:.8},
 arxar:{n:'Arxar',S:.50,nq:'jun',vy:1.0,vc:6.8,aql:'t',jon:190,zr:105,tg:[16,24],ol:[['gosht',2,3],['teri',1,2],['shox',1,2]],gr:[1,3],hm:'suz',dash:1},
 // Choʻl
 tuya:{n:'Tuya',S:.92,nq:'jun',vy:1.2,vc:6.8,aql:'t',jon:360,zr:130,tg:[26,38],ol:[['gosht',4,6],['teri',2,3]],gr:[1,3],hm:['tishla','tep'],hT:1.0},
 jayron:{n:'Jayron',S:.38,nq:'jun',vy:1.2,vc:8.0,aql:'q',jon:75,tg:[9,13],ol:[['gosht',2,2],['teri',1,2],['shox',0,1]],gr:[2,5],hm:'suz'},
 fennek:{n:'Choʻl tulkisi',S:.17,nq:'jun',vy:1.1,vc:6.4,aql:'q',jon:40,tg:[7,11],ol:[['gosht',1,1],['teri',1,2]],gr:[1,2]},
 echkemar:{n:'Echkemar',S:.30,nq:'tan',vy:.7,vc:4.4,aql:'t',jon:130,zr:80,tg:[13,20],ol:[['gosht',1,2],['tangacha',1,3]],gr:[1,1],hm:'tishla',hT:.8,dumu:1,r:[[0,1.2,.38],[0,.1,.50],[0,-1.1,.36]]},
 qumiloni:{n:'Qum iloni',S:.30,nq:'ilon',rang:[.30,.17,.07],vy:.8,vc:3.4,aql:'y',jon:120,zr:88,zah:1,tg:[17,25],ol:[['gosht',1,1],['tangacha',1,2],['zahar',1,2]],gr:[1,2],hm:'sanch',hT:.8,kz:7,r:[[0,0,.6]]},
 chayon:{n:'Chayon',S:.17,nq:'kos',vy:.8,vc:4.0,aql:'y',jon:190,zr:110,zah:1,tg:[21,30],ol:[['tangacha',2,3],['zahar',1,2]],gr:[1,2],hm:'sanch',hT:.95,kz:9,r:[[0,1.6,1.9],[0,-1.2,1.9]]},
 toshbaqa:{n:'Toshbaqa',S:.26,nq:'tosb',vy:.25,vc:.6,aql:'q',jon:230,tg:[14,20],ol:[['gosht',1,2],['tangacha',2,3]],gr:[1,2],r:[[0,.3,.95],[0,-.6,.95]]},
 qoshoyoq:{n:'Qoʻshoyoq',S:.12,nq:'jun',vy:1.3,vc:6.2,aql:'q',jon:22,tg:[4,7],ol:[['gosht',1,1],['teri',0,1]],gr:[2,4]},
 sirtlon:{n:'Sirtlon',S:.40,nq:'xol',rang:[.05,.03,.02],vy:1.2,vc:7.4,aql:'y',jon:180,zr:100,tg:[19,28],ol:[['gosht',1,2],['teri',1,2],['tish',1,2]],gr:[2,3],hm:'tishla',hT:.8,kz:14},
 tuyaqush:{n:'Tuyaqush',S:.62,nq:'pat',vy:1.1,vc:8.4,aql:'t',jon:170,zr:115,tg:[18,26],ol:[['parr',2,4],['pat',2,4]],gr:[1,3],hm:['tep','choqi'],hT:.85},
 jayra:{n:'Jayra',S:.24,nq:'jun',vy:.7,vc:3.6,aql:'t',jon:110,zr:85,tg:[12,18],ol:[['gosht',1,2],['tish',2,3]],gr:[1,2],hm:'tishla'},
 // Muzlik
 oqayiq:{n:'Oq ayiq',S:.70,nq:'jun',vy:1.1,vc:7.2,aql:'y',jon:560,zr:215,tg:[52,74],ol:[['gosht',3,6],['teri',3,4],['tish',1,2]],gr:[1,1],hm:['panja','tik','tishla'],hT:.95,kz:14},
 oqtulki:{n:'Oq tulki',S:.24,nq:'jun',vy:1.2,vc:6.8,aql:'q',jon:62,tg:[9,14],ol:[['gosht',1,1],['teri',1,3]],gr:[1,2],kay:.22},
 oqbori:{n:'Qutb boʻrisi',S:.42,nq:'jun',vy:1.3,vc:7.9,aql:'y',jon:200,zr:108,tg:[21,32],ol:[['gosht',1,2],['teri',1,3],['tish',1,1]],gr:[2,4],hm:'tishla',hT:.75,kz:15},
 pingvin:{n:'Pingvin',S:.42,nq:'sil',vy:.5,vc:2.4,aql:'q',jon:60,tg:[8,12],ol:[['parr',1,2],['pat',1,2]],gr:[3,6],hm:'choqi'},
 tyulen:{n:'Tyulen',S:.36,nq:'sil',vy:.5,vc:2.6,aql:'q',jon:110,tg:[11,16],ol:[['gosht',2,3],['teri',1,2]],gr:[2,3],r:[[0,.5,.62],[0,-.6,.60],[0,-1.6,.40]]},
 morj:{n:'Morj',S:.68,nq:'teri',vy:.5,vc:3.0,aql:'t',jon:460,zr:180,tg:[38,54],ol:[['gosht',4,6],['teri',2,3],['tish',2,2]],gr:[1,2],hm:'sanch',hT:1.1,kat:1,r:[[0,.5,.78],[0,-.6,.74],[0,-1.6,.5]]},
 shimbugu:{n:'Shimol bugʻusi',S:.56,nq:'jun',vy:1.2,vc:7.4,aql:'q',jon:130,tg:[13,19],ol:[['gosht',2,4],['teri',1,3],['shox',1,2]],gr:[2,4],hm:'suz'},
 qotos:{n:'Qoʻtos',S:.78,nq:'jun',vy:1.0,vc:6.6,aql:'t',jon:480,zr:170,tg:[36,52],ol:[['gosht',4,6],['teri',3,4],['shox',1,2]],gr:[1,3],hm:'suz',hT:1.05,dash:1},
 qorqoplon:{n:'Qor qoploni',S:.40,nq:'dog',vy:1.3,vc:8.4,aql:'y',jon:300,zr:140,tg:[34,48],ol:[['gosht',2,3],['teri',2,4],['tish',1,2]],gr:[1,1],hm:['panja','tishla'],hT:.75,kz:14,yb:.1,kay:.24,fl:.75},
 oqquyon:{n:'Oq quyon',S:.18,nq:'jun',vy:1.2,vc:6.6,aql:'q',jon:38,tg:[5,8],ol:[['gosht',1,1],['teri',1,2]],gr:[1,3]}};
export const JBIOM=[
 ['quyon','tulki','kiyik','qirgovul','turna','tipratikan','yenot','borsiq','echki','buqa'],
 ['yolbars','qoplon','maymun','tovus','kapibara','tapir','timsoh','boa','qurbaqa','fil'],
 ['ayiq','bori','bugu','los','silovsin','olmaxon','qunduz','karqush','suvsar','arxar'],
 ['tuya','jayron','fennek','echkemar','qumiloni','chayon','toshbaqa','qoshoyoq','sirtlon','tuyaqush','jayra'],
 ['oqayiq','oqtulki','oqbori','pingvin','tyulen','morj','shimbugu','qotos','qorqoplon','oqquyon']];
export const JTANA={quad:T4,qush:Q};
