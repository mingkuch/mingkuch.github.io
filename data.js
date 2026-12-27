// Kuchlar, boblar va belgilar. Yangi kuch qoʻshish: shu yerga yozing, amalini game.js dagi CAST ga qoʻshing
const S = d => `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON = {
  back: S('<path d="M30 10 16 24l14 14"/>'), pause: S('<path d="M17 11v26M31 11v26"/>'),
  fist: S('<path d="M11 21v-4a4 4 0 0 1 8 0v-3a4 4 0 0 1 8 0v2a4 4 0 0 1 8 0v3a3.5 3.5 0 0 1 4 3.500v6C39 36 33 41 25 41S11 36 11 29zM11 24h13v6"/>'),
  dash: S('<path d="M8 16h14M4 24h16M8 32h14M27 12l12 12-12 12"/>')
};
const POWERS = [
  { id: 'beam', n: 'Nur toʻlqini', c: 0x38c8ff, cd: 7, t: 'Quvvatni kaftga yigʻib, oldindagi hammani kuydiradigan nur otadi.', i: S('<circle cx="13" cy="24" r="7"/><path d="M22 18h21M22 24h23M22 30h21"/>') },
  { id: 'clone', n: 'Soya egizaklar', c: 0xff9a2e, cd: 15, t: 'Uchta egizak paydo boʻlib, yoningizda jang qiladi.', i: S('<circle cx="24" cy="14" r="6"/><path d="M14 40c0-10 4-15 10-15s10 5 10 15"/><path d="M10 12a5 5 0 0 0 0 9M38 12a5 5 0 0 1 0 9M5 36c0-5 1-8 4-10M43 36c0-5-1-8-4-10"/>') },
  { id: 'water', n: 'Suv qilichi', c: 0x2f7bff, cd: 8, t: 'Suv toʻlqini bilan aylanib, atrofdagilarni kesib oʻtadi.', i: S('<path d="M8 40 36 12l4-4-1 7-27 27z"/><path d="M6 20c5-6 9 4 14-2M28 38c5-6 9 4 14-2"/>') },
  { id: 'fist', n: 'Uzun mushtlar', c: 0xff4d3d, cd: 9, t: 'Qoʻli rezinadek choʻzilib, uzoqdagini ham mushtlar yomgʻiriga tutadi.', i: S('<path d="M4 24c5-6 8 6 13 0"/><rect x="20" y="13" width="22" height="22" rx="7"/><path d="M28 13v8M35 13v8"/>') },
  { id: 'bolt', n: 'Chaqmoq qadam', c: 0xffe14a, cd: 9, t: 'Chaqmoqdek sakrab, ketma-ket yettita dushmanga zarba beradi.', i: S('<path d="M27 5 11 27h12l-3 16 17-23H25z"/>') },
  { id: 'ice', n: 'Muz bogʻi', c: 0x9fefff, cd: 12, t: 'Yerdan muz gullari oʻsib, hammani joyida qotiradi.', i: S('<path d="M24 5v38M8 14l32 20M40 14 8 34M24 13l-5-4M24 13l5-4M24 35l-5 4M24 35l5 4"/>') },
  { id: 'dragon', n: 'Olov ajdari', c: 0xff6a1f, cd: 13, t: 'Olovdan ajdar uchib chiqib, dushmanlarni oʻzi quvadi.', i: S('<path d="M24 5c3 8 12 12 12 23a12 12 0 0 1-24 0c0-5 3-8 5-11 1 4 3 5 4 6 1-6-1-11 3-18z"/>') },
  { id: 'army', n: 'Soya qoʻshin', c: 0x9b5cff, cd: 20, t: 'Yengilgan soyalar turib, endi sizga xizmat qiladi.', i: S('<path d="M8 40V22l8-12 8 12v18M24 40V22l8-12 8 12v18M13 26h6M29 26h6"/>') },
  { id: 'hole', n: 'Qora tuynuk', c: 0xc04dff, cd: 15, t: 'Boʻshliq ochilib, hammani ichiga tortadi va portlaydi.', i: S('<circle cx="24" cy="24" r="8" fill="currentColor"/><path d="M4 28c8 10 32 8 40-4M4 24C12 12 36 14 44 20"/>') },
  { id: 'time', n: 'Vaqt toʻxtashi', c: 0x55e0b5, cd: 20, t: 'Besh soniya hamma narsa qotadi, faqat siz harakatlanasiz.', i: S('<circle cx="24" cy="24" r="18"/><path d="M24 13v11l8 5"/>') },
  { id: 'giant', n: 'Ulkan shakl', c: 0xd98a4a, cd: 24, t: 'Togʻdek kattalashasiz, har zarba yerni titratadi.', i: S('<circle cx="24" cy="9" r="5"/><path d="M10 20h28l-3 12h-4v11h-5V33h-4v10h-5V32h-4z"/>') },
  { id: 'max', n: 'Mingkuch shakli', c: 0xfff1a8, cd: 32, t: 'Hamma kuch birlashadi: zarba ikki baravar, kuchlar uch baravar tez.', i: S('<path d="m24 4 6 13 14 2-10 10 2 14-12-7-12 7 2-14L4 19l14-2z"/>') }
];
// p: tevarak turi, s: osmon tepa/past, g: yer ikki rangi, a: bezak rangi, d: havodagi zarra
const CHAPTERS = [
  { n: 'Sakura qishlogʻi', b: 'Niqobli Soya', p: 'tree', s: ['#3f8fe8', '#ffd9e6'], g: ['#8fd16a', '#6fb955'], a: 0xff9ec4, d: 0xffc2dc, l: ['Bu tun osmondan yulduz tushdi… u toʻgʻri kaftimga qoʻndi!', 'Qishloqqa soyalar bostirib keldi. Kaftim yonyapti. Sinab koʻraman!'] },
  { n: 'Bambuk oʻrmoni', b: 'Shoxli Qorovul', p: 'bamboo', s: ['#2fa79b', '#e6ffd6'], g: ['#7dbb5a', '#5e9c49'], a: 0x4fb85a, d: 0xc8ff9a, l: ['Oʻrmonda oʻnlab ovoz bor, hammasi meniki. Egizaklarim uygʻondi!'] },
  { n: 'Moviy koʻl', b: 'Koʻl Yutuvchi', p: 'rock', s: ['#1f6fe0', '#c9f3ff'], g: ['#58c4d6', '#3aa4c2'], a: 0x6f8fb8, d: 0xbdf3ff, l: ['Suv qilichimga ergashyapti. Nafasni rostlab, bitta harakat…'] },
  { n: 'Dengiz qoyalari', b: 'Temir Toshbaqa', p: 'palm', s: ['#1698e6', '#fff0c2'], g: ['#f2d48a', '#ddb768'], a: 0x3fb878, d: 0xfff3c4, l: ['Uzoqdagilar ham qochib qutulmaydi. Mushtim istagan joyga yetadi!'] },
  { n: 'Momaqaldiroq dashti', b: 'Boʻron Hukmdori', p: 'rock', s: ['#3b3f7d', '#e8b7ff'], g: ['#8a83b8', '#6b649c'], a: 0x55508a, d: 0xffef8a, l: ['Chaqmoq tushmasdan oldin yetib boraman. Koʻz ochib yumguncha.'] },
  { n: 'Muz vodiysi', b: 'Qor Malikasi', p: 'crystal', s: ['#5aa9f0', '#ffffff'], g: ['#cbe4f4', '#a6cde6'], a: 0x8fdcff, d: 0xffffff, l: ['Sovuq menga ham boʻysunar ekan. Gullasin, muz bogʻim!'] },
  { n: 'Olov togʻi', b: 'Lava Yirtqichi', p: 'spike', s: ['#4a1230', '#ff9a4a'], g: ['#7a3a35', '#57262b'], a: 0x3b1d2a, d: 0xff8a3a, l: ['Vulqon ichida bir ajdar uxlab yotibdi. Endi u men bilan.'] },
  { n: 'Soyalar qasri', b: 'Soya Sarkardasi', p: 'pillar', s: ['#1a1446', '#8a5cff'], g: ['#4a4378', '#38325f'], a: 0x6a60a8, d: 0xb08aff, l: ['Siz uni xizmatkor qilgansiz. Men esa safdosh qilaman. Turinglar!'] },
  { n: 'Yulduzlar boʻshligʻi', b: 'Yulduz Yutar', p: 'crystal', s: ['#0c0a2e', '#5a2a9c'], g: ['#3a2f78', '#29215c'], a: 0xc77dff, d: 0xffffff, l: ['Bu yerda yer ham, osmon ham yoʻq. Faqat men yaratgan boʻshliq bor.'] },
  { n: 'Toʻxtagan shahar', b: 'Soat Ustasi', p: 'tower', s: ['#2c6e8f', '#ffd9a0'], g: ['#a8a4a0', '#8b8784'], a: 0x54718f, d: 0xffe6b0, l: ['Shahar soatlari toʻxtagan. Endi vaqtni men yurgizaman.'] },
  { n: 'Ulkanlar yurti', b: 'Togʻ Bobo', p: 'spike', s: ['#d9713c', '#ffe9b8'], g: ['#c99a5a', '#ab7c44'], a: 0x8f5e3c, d: 0xffd9a0, l: ['Ular mendan oʻn baravar katta. Demak, men ham kattaraman!'] },
  { n: 'Soʻnggi osmon', b: 'Zulmat Shohi', p: 'pillar', s: ['#ff5a4a', '#ffe27a'], g: ['#fff0d0', '#f0cf98'], a: 0xffffff, d: 0xfff4b0, l: ['Bu boʻldi. Zulmat Shohi, mingta kuch bitta bolada boʻla olmaydi degandingiz…', 'Hammasi bir vaqtda. MINGKUCH!'] }
];
