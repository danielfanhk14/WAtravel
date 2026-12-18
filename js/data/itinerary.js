// ==========================================
// 3. 每日詳細行程時間軸資料
// ==========================================
const itineraryData = [
  {
    day: 1,
    code: 'DAY 01',
    title: '機場採買 → 純白沙丘 → 尖峰石陣 → 朱里恩灣',
    subtitle: '西澳荒野自駕第一天！從外星石灰岩柱走到印度洋木棧橋夕陽',
    accommodation: 'Jurien Bay Motel Apartments（附烤箱、爐台）',
    events: [
      { time: '07:00 – 08:30', title: '伯斯機場早餐 & 領取自駕休旅車', desc: '清晨抵達伯斯機場後先找間咖啡店吃早餐休息，前往指定接送區聯繫租車公司接駁取車。' },
      { time: '08:30 – 10:30', title: '亞洲超市 & Woolworths 大採買', desc: '快速採買未來幾晚自煮的泡麵、白米、小瓶油鹽、沙茶醬/烤肉醬、茶包咖啡、長途開車零食與常備藥品。' },
      { time: '10:30 – 13:00', title: '蘭斯林純白沙丘 & 鎮上午餐補油', desc: '前往 Lancelin Sand Dunes 欣賞純白沙丘美景並拍照，中午在鎮上 Lancelin Seafood 或 Offshore Cafe 外帶午餐並補油。' },
      {
        time: '13:00 – 16:00',
        title: '尖峰石陣（The Pinnacles Desert）',
        desc: '先逛遊客中心了解地質歷史，接著開車行駛 4 公里單向景觀土路（Loop Drive），並下車步行 1.2 公里環形步道感受外星地貌。',
        photos: [{ src: 'images/20260704_122326.jpg', caption: '尖峰石陣石灰岩柱群' }]
      },
      {
        time: '16:00 – 18:30',
        title: '朱里恩灣長木棧橋夕陽散步',
        desc: '驅車抵達 Jurien Bay，漫步於向海延伸的 Jurien Bay Jetty 欣賞冬日落日與海鳥（偶爾可見海豹），順遊綠松石小徑與遊艇碼頭。',
        photos: [{ src: 'images/20260704_164546.jpg', caption: '朱里恩灣長木棧橋夕陽' }]
      }
    ]
  },
  {
    day: 2,
    code: 'DAY 02',
    title: '夢幻粉紅湖 → 卡爾巴里壯麗海岸斷崖',
    subtitle: '一路向北追逐玫瑰色鹽湖，在紅崖邊尋找冬季遷徙的座頭鯨',
    accommodation: 'Kalbarri Edge Resort（連住兩晚｜附泳池、爐台、洗衣烘衣機、燒烤架）',
    events: [
      { time: '08:00 – 09:00', title: '【重要加油】離開 Jurien Bay 前加滿油箱', desc: '北上路段城鎮間距較長，務必在鎮上先加滿油再出發。' },
      { time: '09:00 – 11:30', title: '途經歷史小鎮 Dongara 咖啡休息', desc: '沿海岸公路往北行駛，在古色古香的 Dongara 小鎮散步買杯熱咖啡、欣賞歷史街道。' },
      {
        time: '11:30 – 13:00',
        title: '夢幻粉紅湖（Hutt Lagoon）& 神奇的樹',
        desc: '趁著中午陽光直射時段欣賞粉紅湖最夢幻的玫瑰色澤！前後也在公路旁欣賞被海風吹彎 90 度的奇景 Leaning Trees。',
        photos: [
          { src: 'images/20260705_110751.jpg', caption: '神奇的樹 Leaning Trees' },
          { src: 'images/20260705_134200.jpg', caption: '正午陽光下的夢幻粉紅湖' }
        ]
      },
      {
        time: '13:00 – 15:30',
        title: '卡爾巴里沿海三景巡禮',
        desc: '依序造訪天然海蝕拱門「自然橋（Natural Bridge）」、矗立海中的「孤島岩（Island Rock）」以及制高點「紅崖（Red Bluff）」賞鯨。',
        photos: [{ src: 'images/20260705_150013.jpg', caption: '卡爾巴里自然橋與海岸斷崖' }]
      },
      { time: '15:30 – 18:30', title: '河口夕陽 & Finlay’s 精釀海鮮晚餐', desc: '辦理入住後前往河口公園看夕陽，晚餐推薦到由舊魚工廠改建的 Finlay’s Kalbarri 大啖炭烤海鮮與精釀啤酒。' }
    ]
  },
  {
    day: 3,
    code: 'DAY 03',
    title: '卡爾巴里國家公園峽谷天空步道與自然之窗',
    subtitle: '站在 100 公尺高懸浮步道俯瞰億萬年紅色砂岩峽谷',
    accommodation: 'Kalbarri Edge Resort（續住）',
    events: [
      {
        time: '08:00 – 12:00',
        title: '自然之窗（Nature’s Window）& 天空步道',
        desc: '驅車進入國家公園內陸區，在經典紅砂岩天然石洞捕捉 Murchison River 蜿蜒畫框，並走上 360 度無死角的懸浮天空步道。',
        photos: [
          { src: 'images/20260706_100623.jpg', caption: '100 公尺高懸浮天空步道' },
          { src: 'images/20260706_111811.jpg', caption: '億萬年赤紅砂岩壁與河谷' }
        ]
      },
      { time: '12:00 – 14:00', title: 'Z 字灣（Z-Bend）壯麗峽谷觀景台', desc: '河流在此劇烈轉向形成震撼的 Z 字型深邃河道，紅色岩層與河水色彩對比極為強烈。' },
      { time: '14:00 – 15:00', title: '鷹頭石 & 羅斯格蘭姆崖', desc: '欣賞外型酷似展翅雄鷹的 Eagle Head，並沿著平緩步道走到 Ross Graham Lookout 河岸近距離觸摸古老紅砂岩。' },
      { time: '15:00 – 18:00', title: '【重要補給】Ampol Kalbarri 加滿油箱', desc: '回到鎮上務必加滿油箱（隔日南下長途必做！），傍晚在公寓利用燒烤架與廚房自煮豐盛晚餐。' }
    ]
  },
  {
    day: 4,
    code: 'DAY 04',
    title: '傑拉爾頓二戰歷史海港 → 塞萬提斯龍蝦夜',
    subtitle: '從感人的 645 隻銀翼海鷗紀念碑，到產地直送的奶油烤岩龍蝦',
    accommodation: 'RAC Cervantes Holiday Park（附爐台、微波爐、燒烤架）',
    events: [
      { time: '08:30 – 10:30', title: '從卡爾巴里出發前往傑拉爾頓（Geraldton）', desc: '沿途欣賞西澳中西部海岸風光，抵達海港城市後先在市區加油補給。' },
      {
        time: '10:30 – 14:30',
        title: '傑拉爾頓四大景點 & 港邊午餐',
        desc: '參觀由 645 隻鋼製海鷗組成的「雪梨二號紀念碑」、砂岩雙塔「聖方濟沙勿略主教座堂」、趣味黃色潛水艇與紅白條紋摩爾角燈塔，並在港邊享用午餐。',
        photos: [
          { src: 'images/20260707_102103.jpg', caption: '雪梨二號紀念碑銀翼圓頂' },
          { src: 'images/20260707_105546.jpg', caption: '聖方濟沙勿略主教座堂' }
        ]
      },
      { time: '14:30 – 16:30', title: '往南驅車 & Green Head 海岸伸展', desc: '途經寧靜海濱小鎮 Green Head 下車伸展筋骨、吹海風看海景。' },
      {
        time: '16:30 – 19:30',
        title: '塞萬提斯夕陽營地 & Lobster Shack 龍蝦大餐',
        desc: '前往 Lake Thetis 觀察地球最古老生命形式「活層疊石」，欣賞夕陽穿過尤加利樹冠的營地美景後，晚餐到龍蝦屋享用產地直送奶油烤岩龍蝦！',
        photos: [{ src: 'images/20260707_170907.jpg', caption: '塞萬提斯夕陽營地與桉樹剪影' }]
      }
    ]
  },
  {
    day: 5,
    code: 'DAY 05',
    title: '重返伯斯市區：國王公園 → 歷史街區 → 伊莉莎白堤岸',
    subtitle: '結束四天北上自駕，善用免費貓巴士輕鬆漫遊伯斯城市魅力',
    accommodation: 'Pensione Hotel Perth（市中心精華地段，續住兩晚）',
    events: [
      { time: '06:30 – 10:30', title: '【還車前加滿油】返回伯斯還車 & 寄放行李', desc: '早起往南返回伯斯，在市區還車前務必加滿油箱，辦理還車手續後前往飯店寄放行李。' },
      {
        time: '10:30 – 13:30',
        title: '國王公園（Kings Park）俯瞰天鵝河與城市天際線',
        desc: '搭乘綠貓（Green CAT）或 935 路公車直達山頂景觀台，將湛藍天鵝河、伊莉莎白堤岸與伯斯市中心天際線盡收眼底。',
        photos: [{ src: 'images/20260708_125721.jpg', caption: '國王公園俯瞰天鵝河與伯斯天際線' }]
      },
      {
        time: '13:30 – 16:30',
        title: '聖喬治大教堂、歷史紅磚建築與倫敦閣漫步',
        desc: '走訪市中心古蹟 COMO The Treasury 紅磚建築群、聖喬治大教堂與充滿都鐸英倫風情的 London Court 採買伴手禮。',
        photos: [{ src: 'images/20260708_144301.jpg', caption: '聖喬治大教堂旁歷史紅磚建築街景' }]
      },
      { time: '16:30 – 19:00', title: '伊莉莎白堤岸日落 & 北橋區晚餐', desc: '傍晚步行或搭藍貓到 Elizabeth Quay 欣賞夕陽倒映天鵝河，晚上前往美食林立的北橋區享用晚餐。' }
    ]
  },
  {
    day: 6,
    code: 'DAY 06',
    title: '羅特尼斯島全日遊：碧海白沙與微笑短尾矮袋鼠',
    subtitle: '搭乘渡輪航行天鵝河出海，環島追尋寶石海灣、海獅與超萌 Quokka',
    accommodation: 'Pensione Hotel Perth（續住）',
    events: [
      { time: '08:00 – 09:30', title: 'Barrack Street Jetty 搭船出發', desc: '從市中心碼頭搭乘 SeaLink 或 Rottnest Express 渡輪（航程約 90 分鐘），前 45 分鐘可從河面欣賞伯斯豪宅區與天際線。' },
      {
        time: '09:30 – 15:00',
        title: 'Island Explorer 環島巴士逆時針暢遊碧海白沙',
        desc: '冬季風強推薦搭隨上隨下環島巴士！走訪清澈如寶石的 The Basin 海灣、瓦杰馬普燈塔、西端野生長鼻海獅群，沿著木棧道漫步純白沙灘。',
        photos: [{ src: 'images/20260709_123801.jpg', caption: '羅特尼斯島碧海白沙與木棧道' }]
      },
      { time: '15:00 – 16:15', title: 'Thompson Bay 尋找短尾矮袋鼠（Quokka）', desc: '回到碼頭商店街後方草地與樹蔭下尋找可愛的 Quokka！記得壓低身子或趴在地上等牠好奇靠近（禁止觸摸或餵食）。' },
      { time: '16:30 – 20:00', title: '搭渡輪返回伯斯 & 北橋區晚餐', desc: '傍晚搭船回到市區碼頭，晚上前往熱鬧的北橋區享用豐盛晚餐。' }
    ]
  },
  {
    day: 7,
    code: 'DAY 07',
    title: '弗里曼特港口慢活 → 監獄與市集 → 溫暖返程',
    subtitle: '在百年世界遺產與露天咖啡香中，為西澳之旅畫下完美句點',
    accommodation: '夜宿機上',
    events: [
      { time: '09:00 – 11:00', title: '退房寄放行李 & 感應刷卡搭火車去弗里曼特', desc: '使用感應式信用卡或 Apple Pay 刷卡進站，搭乘火車前往充滿懷舊海港風情的 Fremantle。' },
      { time: '11:00 – 14:00', title: '弗里曼特監獄 & 圓屋（Round House）鳴砲', desc: '參觀西澳唯一世界文化遺產「弗里曼特監獄」，並於下午 1 點準時在西澳最古老公共建築「圓屋」觀看傳統鳴砲儀式。',

        photos: [{ src: 'images/20260709_163607.jpg', caption: '「弗里曼特監獄」前方歷史街道' }]
      },

      { time: '14:00 – 18:30', title: '卡布奇諾大道、假日市集 & 精釀啤酒', desc: '在露天咖啡廳林立的 Cappuccino Strip 享受慢活咖啡，逛熱鬧的 Fremantle Markets 挖寶，最後到 Little Creatures Brewery 喝一杯！' },
      { time: '18:30 – 21:00', title: '返回伯斯堤岸晚餐 & 前往機場梳洗搭機', desc: '搭火車回伯斯，在堤岸邊 The Island 享用告別晚餐，領取行李後搭火車前往機場（T1 航廈過安檢前有免費淋浴間可梳洗）。' }
    ]
  }
];
