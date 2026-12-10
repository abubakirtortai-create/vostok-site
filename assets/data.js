/* ===== Vostok Shop KZ — данные сайта (единственный источник правды) =====
   Источники: Instagram @vostok_shop_kz / @vostok_shop_almaty, Taplink, 2ГИС (декабрь 2026), бриф.
   Цены — из постов Instagram (декабрь 2026); могут меняться → на сайте приписка «нақтылаймыз».
   НЕ писать: «лечит», «от простуды», «укрепляет иммунитет», «№1 в Казахстане», «нутрициолог» (квалификация не подтверждена). */
window.VS_CONFIG = {
  wa: { 'Астана':'77007722389', 'Алматы':'77478403086', other:'77007722389' },
  instagram: 'https://www.instagram.com/vostok_shop_kz/',
  vitagum: 'https://abubakirtortai-create.github.io/vitagum-site/kk/index.html',
  postPrice: 1500,
  pixelId: '',   // ID Meta Pixel — вставить, когда будет
};

/* cat: sleep | kids | beauty | daily ; price: null → «бағасын сұрау» */
window.VS_PRODUCTS = [
  /* img — студийные рендеры assets/img/p/ (studio.py). price из постов Instagram (декабрь 2026) */
  {id:'mg', img:'nurelum-mg.webp', cat:'sleep', price:12000, brand:'Nurelum',
   ru:['Магний 3X','Бисглицинат, малат и цитрат магния · 60 таблеток'], kk:['Магний 3X','Магний бисглицинаты, малаты, цитраты · 60 таблетка']},
  {id:'set-mg', img:'set-mg.webp', cat:'sleep', price:38500, brand:'Nurelum · Orzax', set:true,
   ru:['Набор «Магний · Инозитол · D3K2»','Магний 3X, Orzax Proceive F, Orzax D3K2 капли'], kk:['«Магний · Инозитол · D3K2» жиынтығы','Магний 3X, Orzax Proceive F, Orzax D3K2 тамшы']},
  {id:'mahrem', img:'mahrem.webp', cat:'women', price:18500, brand:'Altun Deva',
   ru:['Mahrem Women’s Tea','Минерально-витаминный чайный комплекс для женщин'], kk:['Mahrem Women’s Tea','Әйелдерге арналған минералды-витаминді шай кешені']},
  {id:'set-bm', hi:true, img:'set-bm.webp', cat:'women', price:12000, brand:'Swiss Bork · Nutraxin', set:true,
   ru:['Набор «B-Complex · Women’s Multi»','Swiss B-Complex, Nutraxin Women’s Multivitamin'], kk:['«B-Complex · Women’s Multi» жиынтығы','Swiss B-Complex, Nutraxin Women’s Multivitamin']},
  {id:'set-ic', img:'set-ic.webp', cat:'women', price:16700, brand:'Phytotics · Orzax', set:true,
   ru:['Набор «Инозитол · Витамин C»','Phytotics Choline Inositol, Orzax Ocean Vitamin C 1000'], kk:['«Инозитол · C витамині» жиынтығы','Phytotics Choline Inositol, Orzax Ocean Vitamin C 1000']},
  {id:'omega-d3', img:'omega-d3.webp', cat:'women', price:17500, brand:'Shiffa Home · Aksuvital', set:true,
   ru:['Набор «Омега-3 · D3K2»','Shiffa Home Omega-3, Aksuvital D3+K2 5000 IU'], kk:['«Омега-3 · D3K2» жиынтығы','Shiffa Home Omega-3, Aksuvital D3+K2 5000 IU']},
  {id:'keratin', hi:true, img:'keratin.webp', cat:'beauty', price:8100, brand:'Nutraxin Beauty',
   ru:['Keratin Formula','Коллаген, хвощ, биотин, цинк · 60 таблеток'], kk:['Keratin Formula','Коллаген, қырықбуын, биотин, мырыш · 60 таблетка']},
  {id:'set-kg', hi:true, img:'set-kg.webp', cat:'beauty', price:19100, brand:'Nutraxin · Korea', set:true,
   ru:['Набор «Кератин · Глутатион»','Keratin Formula и корейский липосомальный глутатион'], kk:['«Кератин · Глутатион» жиынтығы','Keratin Formula және корей липосомалық глутатионы']},
  {id:'bioxcin', hi:true, img:'bioxcin.webp', cat:'beauty', price:10000, brand:'Bioxcin · Orzax', set:true,
   ru:['Набор «Bioxcin · Biotin»','Шампунь Bioxcin Keratin &amp; Argan и Orzax Ocean Biotin'], kk:['«Bioxcin · Biotin» жиынтығы','Bioxcin Keratin &amp; Argan сусабыны және Orzax Ocean Biotin']},
  {id:'blackseed', hi:true, img:'blackseed.webp', cat:'women', price:null, brand:'Orzax',
   ru:['Black Seed Oil','Масло чёрного тмина, 1000 мг · 90 капсул'], kk:['Black Seed Oil','Қара зере майы, 1000 мг · 90 капсула']},
  {id:'d3k2', hi:true, img:'d3k2-drops.webp', cat:'kids', price:null, brand:'Orzax',
   ru:['Vitamin D3K2 Drops','Капли D3 + K2, 30 мл'], kk:['Vitamin D3K2 Drops','D3 + K2 тамшылары, 30 мл']},
  {id:'zinc', hi:true, img:'zinc.webp', cat:'kids', price:null, brand:'Swiss Bork',
   ru:['Zinc Syrup','Детский сироп: цинк + витамин C, 120 мл'], kk:['Zinc Syrup','Балалар шәрбаты: мырыш + C витамині, 120 мл']},
  {id:'imunol', hi:true, img:'imunol.webp', cat:'kids', price:null, brand:'Orzax',
   ru:['Imunol Sambucus','Сироп с бузиной, витамином C и цинком, 150 мл'], kk:['Imunol Sambucus','Бүзина, C витамині, мырыш қосылған шәрбат, 150 мл']},
  {id:'altun-c', img:'altun-c.webp', cat:'kids', price:null, brand:'Altun Deva',
   ru:['Liposomal Vitamin C','Жидкий липосомальный витамин C, 250 мл'], kk:['Liposomal Vitamin C','Сұйық липосомалық C витамині, 250 мл']},
  {id:'vitagum', img:'vitagum.webp', cat:'kids', price:2200, brand:'VITAGUM', link:true,
   ru:['VITAGUM','Витаминные мишки · халяль, без желатина · 40 шт.'], kk:['VITAGUM','Витаминді аюшықтар · халал, желатинсіз · 40 дана']},
];

window.VS_STORES = [
  {city:'Астана', ru:'ул. Кунаева, 12', kk:'Қонаев к-сі, 12', hours:'10:00–20:00', rating:'5,0', votes:272, gis:'https://2gis.kz/astana/firm/70000001046190925'},
  {city:'Астана', ru:'ул. Петрова, 24, ТЦ «Евразия-1», цоколь, бутик 062', kk:'Петров к-сі, 24, «Евразия-1» СО, цоколь, 062-бутик', hours:'10:00–19:30', rating:'4,8', votes:68, gis:'https://2gis.kz/astana/firm/70000001091222331'},
  {city:'Астана', ru:'ТЦ «Тумар», ул. Сыганак, 1Б, 2 этаж', kk:'«Тұмар» СО, Сығанақ к-сі, 1Б, 2-қабат', hours:'10:00–19:30', rating:'4,6', votes:95, gis:'https://2gis.kz/astana/firm/70000001035280873'},
  {city:'Алматы', ru:'пр. Жибек Жолы, 125', kk:'Жібек жолы даңғ., 125', hours:'11:00–21:00', rating:'4,9', votes:160, gis:'https://2gis.kz/almaty/firm/70000001064864988'},
];
