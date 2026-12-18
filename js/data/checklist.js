// ==========================================
// 4. 旅人實測：西澳超市與伴手禮推薦資料庫
// ==========================================
const checklistData = [
  {
    id: 'c1',
    cat: 'supply',
    mustBuy: true,
    tag: '★ 自煮救星',
    store: '伯斯亞洲超市 / Woolworths',
    name: '主食補給：泡麵、白米',
    note: 'Day 1 採買，北上沿線小鎮餐廳選擇少，公寓晚餐煮鍋物超方便'
  },
  {
    id: 'c2',
    cat: 'supply',
    mustBuy: false,
    tag: '自駕必備',
    store: 'Coles / Woolworths',
    name: '台式調味料：小瓶油、鹽、胡椒',
    note: '澳洲超市牛排便宜又好吃，公寓廚房煎牛排必備基礎調味'
  },
  {
    id: 'c3',
    cat: 'supply',
    mustBuy: true,
    tag: '★ 旅人私心必買',
    store: '伯斯亞洲超市',
    name: '靈魂醬料：沙茶醬 / 烤肉醬 / 咖哩 / 辣椒醬',
    note: '搭配 Kalbarri 度假村的戶外燒烤架（BBQ）簡直人間美味'
  },
  {
    id: 'c4',
    cat: 'supply',
    mustBuy: true,
    tag: '★ 公路補給',
    store: 'Coles / Woolworths',
    name: '長途開車補給：瓶裝水、茶包、咖啡、餅乾糖果',
    note: '車程動輒 2 小時以上，隨車備足糧草與提神飲料很重要'
  },
  {
    id: 'c5',
    cat: 'supply',
    mustBuy: false,
    tag: '行前準備',
    store: '台灣出發前備妥',
    name: '防疫與常備藥品',
    note: '暈車藥、感冒藥、腸胃藥與個人常備藥，荒野小鎮藥局較早關門'
  },
  {
    id: 'c6',
    cat: 'supermarket',
    mustBuy: true,
    tag: '★ 旅人私心必買',
    store: 'Coles / Woolworths（常有半價）',
    name: 'Tim Tam 巧克力餅乾（Double Coat 雙層巧克力）',
    note: '澳洲國寶級零食！雙層巧克力最濃郁，遇上特價請直接掃貨'
  },
  {
    id: 'c7',
    cat: 'supermarket',
    mustBuy: true,
    tag: '★ 旅人私心必買',
    store: 'Coles / Woolworths',
    name: 'Red Rock Deli 洋芋片（蜜汁雞 Honey Soy Chicken）',
    note: '洋芋片界的愛馬仕，口感紮實酥脆，追劇或長途車程必吃'
  },
  {
    id: 'c8',
    cat: 'supermarket',
    mustBuy: false,
    tag: '零食推薦',
    store: 'Coles / Woolworths',
    name: 'Pods 巧克力小圓餅（Twix / Snickers 口味）',
    note: '脆餅外殼塞滿濃郁巧克力餡，冰過之後口感更脆超涮嘴'
  },
  {
    id: 'c9',
    cat: 'supermarket',
    mustBuy: true,
    tag: '★ 送禮首選',
    store: 'Coles / Woolworths',
    name: 'Twinings 澳洲限定茶包（Australian Afternoon）',
    note: '只有澳洲買得到的限定配方，茶香溫潤順口，當辦公室伴手禮超體面'
  },
  {
    id: 'c10',
    cat: 'supermarket',
    mustBuy: false,
    tag: '趣味體驗',
    store: 'Coles / Woolworths',
    name: 'Vegemite 澳洲國民酵母抹醬',
    note: '挑戰等級高！強烈建議烤土司先抹厚厚一層奶油，再薄塗一點點就好'
  },
  {
    id: 'c11',
    cat: 'souvenir',
    mustBuy: true,
    tag: '★ 西澳限定珍品',
    store: '西澳蜂蜜專賣店 / 機場免稅店',
    name: '西澳紅桉樹蜂蜜（Jarrah Honey）',
    note: '西澳特有珍貴蜂蜜（TA 30+ 以上），抗菌活性比一般麥盧卡蜂蜜更高'
  },
  {
    id: 'c12',
    cat: 'souvenir',
    mustBuy: false,
    tag: '微醺推薦',
    store: "Dan Murphy's 酒專賣店",
    name: 'Margaret River 頂級紅酒（Cabernet Sauvignon）',
    note: '西澳最負盛名的葡萄酒產區，在市區酒專賣店買價格比機場划算許多'
  },
  {
    id: 'c13',
    cat: 'souvenir',
    mustBuy: false,
    tag: '咖啡控必收',
    store: '弗里曼特咖啡街 / 週末市集',
    name: 'Fremantle Coffee Roasters 烘焙咖啡豆',
    note: '把弗里曼特卡布奇諾大道的烘焙香氣帶回家，手沖或義式都香醇'
  },
  {
    id: 'c14',
    cat: 'souvenir',
    mustBuy: true,
    tag: '★ 旅人私心必買',
    store: '羅特尼斯島遊客中心 / 倫敦閣',
    name: 'Quokka 微笑短尾矮袋鼠周邊紀念品',
    note: '全世界只有羅特尼斯島看得到的微笑小袋鼠，娃娃跟刺繡磁鐵超萌'
  },
  {
    id: 'c15',
    cat: 'souvenir',
    mustBuy: true,
    tag: '★ 送禮首選',
    store: 'Chemist Warehouse 藥妝店',
    name: "Lucas' Papaw Ointment 澳洲萬用木瓜霜",
    note: '紅管 25g 隨身條裝最實用，乾燥脫皮或蚊蟲叮咬都能擦，人手一條'
  },
  {
    id: 'c16',
    cat: 'souvenir',
    mustBuy: false,
    tag: '冬季保養',
    store: 'Chemist Warehouse 藥妝店',
    name: 'Goat Soap 羊奶皂 & Blackmores / Swisse 維他命',
    note: '原味與燕麥羊奶皂溫和不緊繃，非常適合 7 月冬季乾燥皮膚保養'
  }
];