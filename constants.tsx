
import { Service, GalleryImage } from './types';

export const STUDIO_INFO = {
  name: '蕎光 Chialight.Lash.Beauty',
  phone: '0931380698',
  status: '副業經營 / 預約制',
};

/** 
 * 採用高品質且穩定的美學圖片，精準符合服務特色描述
 */
// 經典款：自然原生感
const CLASSIC_IMAGE = 'https://scontent.cdninstagram.com/v/t51.82787-15/548901570_17936516346085006_4411332249189690655_n.jpg?stp=dst-jpg_e35_p1080x1080_tt6&_nc_cat=110&ig_cache_key=MzcyMjg3MDk4NjU0Mzk1NDEwNQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkxNi5zZHIuQzMifQ%3D%3D&_nc_ohc=_TymFAjD-wwQ7kNvwFSgF-q&_nc_oc=Adl6gpB5KxioL4E4Z7EV-QrTZOrs_J1bn66bBLPgMVnYq03KVny0f7DJyqlGxuoV5KU&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=xA4xE6G_6pwY7H_qRsLvYQ&oh=00_AflzFdpdopLjuhGkQ13Wude27ElLQdNePedasg1Qp2YAtw&oe=6956CC44';
// 漫畫款：簇狀大眼感
const MANGA_IMAGE = 'https://scontent.cdninstagram.com/v/t51.82787-15/550187357_17936652219085006_2515549441308456026_n.jpg?stp=dst-jpg_e35_p1080x1080_tt6&_nc_cat=103&ig_cache_key=MzcyMzc5NTYyMjczMTYxMDEwOQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkyMC5zZHIuQzMifQ%3D%3D&_nc_ohc=SQmd2OorznoQ7kNvwEIZgGx&_nc_oc=AdkqiPnM12g7O2ls7KJlkXtnff6ms01txuLwiUcC-E5CBgcZvW8FEZ3TK9PGgz7sqh8&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=xA4xE6G_6pwY7H_qRsLvYQ&oh=00_Afl3kD9p12iTLOZlSHeocIKC535udhSt_tN5z8i0Ii3wFg&oe=6956EA3D';
// 狐系：眼尾拉長提拉
const FOX_IMAGE = 'https://scontent.cdninstagram.com/v/t51.82787-15/548926024_17936415309085006_3355777438822130252_n.jpg?stp=dst-jpg_e35_p1080x1080_tt6&_nc_cat=109&ig_cache_key=MzcyMjE0NzM2OTQyMjE0NjU4OQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkyMC5zZHIuQzMifQ%3D%3D&_nc_ohc=FxjNyMAyDQIQ7kNvwERrJ5J&_nc_oc=Adlknr1QKOCxs7rpsk8r6ehZ2DmH5ZEtgPfjezGubxcYi3mUMUsHbux5y8QPk9Jfido&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=xA4xE6G_6pwY7H_qRsLvYQ&oh=00_Afl-Du08epRAF-nkwwq6ME9aRDm3JcaLa4V98lS0pCecCA&oe=6956F77D';
// 貓系：慵懶嫵媚感
const CAT_IMAGE = 'https://scontent.cdninstagram.com/v/t51.82787-15/553805661_17937613824085006_4103952528308291704_n.jpg?stp=dst-jpg_e35_p1080x1080_tt6&_nc_cat=106&ig_cache_key=MzcyOTkzOTgwODM1NDUwMTg2Ng%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkxNi5zZHIuQzMifQ%3D%3D&_nc_ohc=Hk7_803c934Q7kNvwF_07SE&_nc_oc=Adk3syCrBbfP90gvCzvsHrUR6YYDrgLzyQp442WCExpq6xPPo6HWIjXpmAT_5GcLnNM&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=6t5XRQw-ygqq-80Y6PhpHg&oh=00_Afnve-rMQy5LsP3wXu96yaZ16ztLagv0nAODnokAbxnjuA&oe=6956DD6C';

// 太陽花系：根根分明、放射狀設計
const SUNFLOWER_IMAGE = 'https://scontent.cdninstagram.com/v/t51.82787-15/539570059_17934286647085006_3815088635567540710_n.jpg?stp=dst-jpg_e35_s1080x1080_tt6&_nc_cat=105&ig_cache_key=MzcwNzc2ODMyNzI5NTExODYyMA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTExMy5zZHIuQzMifQ%3D%3D&_nc_ohc=TC9H7YuyLqQQ7kNvwEfYDzP&_nc_oc=Adl9UzqYocIfUgjLM4EzFRTrEBf_WKyjrXHQ4ROnATzCVmEonKG6nWypoXtvDioSIKs&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=xA4xE6G_6pwY7H_qRsLvYQ&oh=00_Aflhp4ZGdbO9XlPRyyX8ULRDv-Fzm-lykpzcbdRNZ_X2ZA&oe=6956D93F';
// 蝴蝶系：眼尾加長、層次交錯感
const BUTTERFLY_IMAGE = 'https://scontent.cdninstagram.com/v/t51.82787-15/540003354_17934513384085006_5101134113663671308_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=105&ig_cache_key=MzcwOTI3MTAzNDkyODUwODMyMQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTQ0MC5zZHIuQzMifQ%3D%3D&_nc_ohc=j51YoH6M71sQ7kNvwEge13a&_nc_oc=AdmxnEf3lEkU9W_l0y4FM16ztqXGqQfGK8Ku-RBIauRee67jOC_nZ_cvAWw__P1V7o0&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=xA4xE6G_6pwY7H_qRsLvYQ&oh=00_Afl0oOf4Hwy4PsOX_PrctMar6zxJtTJ6XO3RNEYuJC1RuA&oe=6956D4EE';
// 兔系：中段加長、無辜圓眼感
const RABBIT_IMAGE = 'https://scontent.cdninstagram.com/v/t51.82787-15/539595520_17934384141085006_6244714927606527672_n.jpg?stp=dst-jpg_e35_p1080x1080_tt6&_nc_cat=104&ig_cache_key=MzcwODQyOTE5MTgyNDQ2MTY1NA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkyMC5zZHIuQzMifQ%3D%3D&_nc_ohc=SnLUrcUwm94Q7kNvwEARTmR&_nc_oc=AdkehR-gZ6nau-rg1z0iSn6nPNNS4ugIBfd3RIv4InMxm0bvfdPzW4kyVHfxfJtXW_M&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=xA4xE6G_6pwY7H_qRsLvYQ&oh=00_Afmj2FwbIOsRRLnZbFmNfpka51tDnB3NNNpipLKDs6zz4Q&oe=6956E883';
// 專業睫毛養護細節
const LASH_CARE_IMAGE = 'https://scontent.cdninstagram.com/v/t51.82787-15/565181129_17940172053085006_3551370433378480337_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=103&ig_cache_key=Mzc0NjUxNzkxMTI5ODA2NDUxOA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTQ0MC5zZHIuQzMifQ%3D%3D&_nc_ohc=AIoubjdo0K0Q7kNvwH0CHtJ&_nc_oc=AdkPodfeAK6SdL-aZucyxRh_dh7eVuUjGDYeBpq9sIxP19_JaKX2Qo-rzB9d5UH7SzQ&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=6t5XRQw-ygqq-80Y6PhpHg&oh=00_AfnUN1AgpcHW3PBQWpw4yrpQBfpvz6LV475zULAkA1VfWg&oe=6956EC50';
// 無創粉嫩唇
const LIP_IMAGE = 'https://scontent.cdninstagram.com/v/t51.82787-15/605448954_17947478817085006_1679589251130493499_n.jpg?stp=dst-jpg_e35_p1080x1080_tt6&_nc_cat=102&ig_cache_key=Mzc5NzUyMTA5OTM4NzgyMDM3NQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEyMDB4MTYwMC5zZHIuQzMifQ%3D%3D&_nc_ohc=u-y0_JOfPDgQ7kNvwEw8Y81&_nc_oc=Adln_Ohp-rxDG22RupaQwXsCvtaLb377gAGK0usGLuVXp0T8ZD9ZWrD-_fmlkhBP3Zo&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=XhrdQHVNialk_XRFJNQ4QA&oh=00_AfkBuIbvOAFZYCdyySmUTczXxMMnzaL_3WwipJJw9KPgpg&oe=6956E8A1';

export const SERVICES: Service[] = [
  {
    id: 'lash-classic',
    title: '經典款 - 美睫服務',
    description: '追求極簡與原生美，採 1:1 或 1:2 的自然嫁接方式，輕盈無感，適合想要素顏也能擁有深邃眼神的妳。',
    price: 1200,
    duration: '120 min',
    image: CLASSIC_IMAGE
  },
  {
    id: 'lash-manga',
    title: '漫畫款 - 美睫服務',
    description: '如少女漫畫主角般的簇狀設計，長短交錯營造靈動、活潑的二次元大眼效果，適合追求精緻造型感的顧客。',
    price: 1200,
    duration: '120 min',
    image: MANGA_IMAGE
  },
  {
    id: 'lash-sunflower',
    title: '太陽花系 - 美睫服務',
    description: '根根分明且具有放射狀的設計，如同太陽花般綻放，視覺上極大化放大雙眼，營造明亮有神的精緻感。',
    price: 1200,
    duration: '120 min',
    image: SUNFLOWER_IMAGE
  },
  {
    id: 'lash-fox',
    title: '狐系 - 美睫服務',
    description: '眼尾顯著加長並向上提拉，形塑深邃且具勾魂感的迷人眼神，適合想要展現成熟、魅惑韻味的妳。',
    price: 1200,
    duration: '120 min',
    image: FOX_IMAGE
  },
  {
    id: 'lash-cat',
    title: '貓系 - 美睫服務',
    description: '兼具圓眼與拉長效果，自然過渡至眼尾，營造如貓咪般慵懶且嫵媚的氣息，讓神態更顯靈動。',
    price: 1200,
    duration: '120 min',
    image: CAT_IMAGE
  },
  {
    id: 'lash-butterfly',
    title: '蝴蝶系 - 美睫服務',
    description: '著重於眼尾的加長與層次交錯，如同蝶翼般翩翩起舞，帶出一抹神秘而嫵媚的拉長眼型效果。',
    price: 1200,
    duration: '120 min',
    image: BUTTERFLY_IMAGE
  },
  {
    id: 'lash-rabbit',
    title: '兔系 - 美睫服務',
    description: '強調中段加長，營造圓眼般的無辜感，讓眼神看起來更加清澈、楚楚可憐，適合喜歡軟萌風格的妳。',
    price: 1200,
    duration: '120 min',
    image: RABBIT_IMAGE
  },
  {
    id: 'lash-care',
    title: '養護育睫',
    description: '針對受損或稀疏睫毛設計的深層修護療程，強化毛囊健康，讓原生睫毛自然濃密。',
    price: 2000,
    duration: '60 min',
    image: LASH_CARE_IMAGE
  },
  {
    id: 'lip-pink',
    title: '無創粉嫩唇',
    description: '改善唇部暗沉與色素不均，還原少女般的自然質地，色澤透亮且持久自然。',
    price: 6000,
    duration: '30 min',
    image: LIP_IMAGE
  }
];

export const AVAILABLE_SCHEDULE = [
  { date: '2026-01-01', times: ['10:00', '14:00', '18:00'] },
  { date: '2026-01-02', times: ['18:30', '20:00'] },
  { date: '2026-01-03', times: ['10:00', '14:00', '18:00'] },
  { date: '2026-01-04', times: ['10:00', '14:00', '18:00'] },
  { date: '2026-01-05', times: ['18:30', '20:00'] },
];

export const GALLERY: GalleryImage[] = [
  { id: 'g1', url: RABBIT_IMAGE, title: '軟萌兔系實作', category: '兔系' },
  { id: 'g2', url: SUNFLOWER_IMAGE, title: '綻放太陽花', category: '太陽花系' },
  { id: 'g3', url: BUTTERFLY_IMAGE, title: '靈動蝴蝶款', category: '蝴蝶系' },
  { id: 'g4', url: LIP_IMAGE, title: '水潤粉嫩唇', category: '無創粉嫩唇' },
  { id: 'g5', url: CLASSIC_IMAGE, title: '自然經典實作', category: '經典款' },
  { id: 'g6', url: MANGA_IMAGE, title: '靈動漫畫款', category: '漫畫款' },
];

export const THEME_COLORS = {
  primary: '#b08d57', // 暖金奶茶
  secondary: '#d2b48c', // 淺棕
  background: '#fdfaf7', // 極淡奶茶
  accent: '#e3dac9', // 香草奶茶
  text: '#5c4033', // 深焦 caramel
};
