/*
  企業資源共享中心｜資料檔
  ─────────────────────────────────────────────
  這個檔案和網頁程式分開，之後要新增、修改廠商，只要改這裡。
  ⚠ 目前全部是「示範資料」，不是已簽約或已授權的廠商。
     正式上線前，請換成取得授權的真實資料，並把 demo 改成 false。
  欄位：
    cat   分類代號（equip 硬體設備 / talent 專業人才 / product 品牌產品 / health 健康運動 / biz 企業服務）
    name  名稱      tags  搜尋關鍵字      desc  一句話服務說明
    bni   是否為 BNI 夥伴（取得授權才可設為 true 並公開）
    contact 聯絡方式（未授權前一律寫「登錄後提供」）
*/
window.RESOURCE_CATS = [
  { id: "all",     label: "全部" },
  { id: "equip",   label: "活動硬體與設備" },
  { id: "talent",  label: "活動專業人才" },
  { id: "product", label: "品牌與產品" },
  { id: "health",  label: "健康與運動服務" },
  { id: "biz",     label: "企業專業服務" }
];

window.RESOURCES = [
  { demo: true, cat: "equip", name: "舞台・燈光・音響", tags: "舞台 燈光 音響 音控 喇叭 PA", desc: "戶外舞台搭建、燈光與音響設備、現場音控人員。", bni: true, contact: "登錄後提供" },
  { demo: true, cat: "equip", name: "大圖輸出・背板", tags: "大圖 輸出 背板 布條 旗幟 海報 印刷", desc: "活動背板、攤位招牌、布條與路線指示牌製作。", bni: true, contact: "登錄後提供" },
  { demo: true, cat: "equip", name: "帳篷・桌椅・攤位", tags: "帳篷 桌椅 攤位 棚架 租借", desc: "標準市集帳篷、桌椅與攤位配置租借。", bni: false, contact: "登錄後提供" },
  { demo: true, cat: "equip", name: "電力・發電設備", tags: "電力 發電機 配電 延長線 用電", desc: "戶外活動臨時用電、發電機與配電安全規劃。", bni: false, contact: "登錄後提供" },
  { demo: true, cat: "equip", name: "流動廁所・環境清潔", tags: "廁所 清潔 垃圾 回收 環保", desc: "流動廁所、垃圾分類站與活動後場地復原。", bni: false, contact: "登錄後提供" },

  { demo: true, cat: "talent", name: "活動主持人・司儀", tags: "主持 主持人 司儀 MC 頒獎", desc: "起跑開場、頒獎典禮、品牌舞台串場主持。", bni: true, contact: "登錄後提供" },
  { demo: true, cat: "talent", name: "模特兒・品牌接待", tags: "模特兒 model 接待 showgirl 禮賓", desc: "品牌攤位接待、產品展示與現場導覽。", bni: false, contact: "登錄後提供" },
  { demo: true, cat: "talent", name: "網紅・KOL・KOC", tags: "網紅 KOL KOC 直播 社群 曝光 業配", desc: "活動前後社群宣傳、現場直播與開箱。", bni: false, contact: "登錄後提供" },
  { demo: true, cat: "talent", name: "攝影師・錄影師", tags: "攝影 錄影 空拍 影片 剪輯 照片", desc: "賽事攝影、品牌攤位紀錄、空拍與活動影片剪輯。", bni: true, contact: "登錄後提供" },
  { demo: true, cat: "talent", name: "表演團隊・樂團・DJ", tags: "表演 樂團 DJ 舞團 熱舞 鼓", desc: "起跑暖場、沿線加油表演與終點慶祝演出。", bni: false, contact: "登錄後提供" },
  { demo: true, cat: "talent", name: "活動企劃・執行團隊", tags: "企劃 執行 統籌 活動公司 工讀", desc: "攤位動線規劃、現場執行與人力調度。", bni: true, contact: "登錄後提供" },

  { demo: true, cat: "product", name: "飲料・礦泉水", tags: "飲料 礦泉水 運動飲料 補給 水", desc: "補給物資贊助、品牌試飲與現場販售。", bni: false, contact: "登錄後提供" },
  { demo: true, cat: "product", name: "食品・巧克力・能量棒", tags: "食品 巧克力 能量棒 點心 試吃", desc: "跑者補給試吃、親子點心與伴手禮。", bni: false, contact: "登錄後提供" },
  { demo: true, cat: "product", name: "水果・在地農產", tags: "水果 農產品 在地 小農 芭樂 鳳梨", desc: "在地小農直送，公益形象與健康補給兼顧。", bni: false, contact: "登錄後提供" },
  { demo: true, cat: "product", name: "跑鞋・運動服飾", tags: "跑鞋 運動服 服飾 裝備 襪子 試穿", desc: "跑鞋試穿、裝備展示與賽後優惠。", bni: false, contact: "登錄後提供" },
  { demo: true, cat: "product", name: "健康食品", tags: "健康食品 保健 營養 蛋白", desc: "保健產品展示與試用（不得宣稱療效）。", bni: false, contact: "登錄後提供" },
  { demo: true, cat: "product", name: "汽車・機車・3C", tags: "汽車 機車 電動車 3C 手機 耳機", desc: "大型產品展示、試乘體驗與科技互動。", bni: false, contact: "登錄後提供" },
  { demo: true, cat: "product", name: "生活用品・地方特色", tags: "生活用品 文創 伴手禮 地方 特色", desc: "高雄在地品牌、文創商品與伴手禮。", bni: false, contact: "登錄後提供" },

  { demo: true, cat: "health", name: "運動按摩", tags: "按摩 運動按摩 放鬆 恢復", desc: "賽後放鬆按摩，回應跑者最實際的需求。", bni: true, contact: "登錄後提供" },
  { demo: true, cat: "health", name: "物理治療", tags: "物理治療 復健 傷害 貼紮", desc: "肌貼、運動傷害諮詢與恢復建議。", bni: false, contact: "登錄後提供" },
  { demo: true, cat: "health", name: "健身房・運動教練", tags: "健身房 教練 體驗課 重訓 跑步教練", desc: "會員體驗、現場熱身帶領與課程優惠。", bni: true, contact: "登錄後提供" },
  { demo: true, cat: "health", name: "健康檢測", tags: "健康檢測 體脂 血壓 檢測", desc: "體脂、血壓等簡易檢測與健康諮詢。", bni: false, contact: "登錄後提供" },

  { demo: true, cat: "biz", name: "保險・金融", tags: "保險 金融 銀行 信用卡 理財", desc: "運動保障、家庭規劃諮詢與品牌贊助。", bni: true, contact: "登錄後提供" },
  { demo: true, cat: "biz", name: "法律・會計", tags: "法律 律師 會計 記帳 稅務", desc: "中小企業法律與財稅諮詢。", bni: true, contact: "登錄後提供" },
  { demo: true, cat: "biz", name: "AI・資訊科技", tags: "AI 資訊 網站 系統 數位 科技", desc: "活動網站、AI 互動體驗與數位行銷工具。", bni: true, contact: "登錄後提供" },
  { demo: true, cat: "biz", name: "教育訓練・行銷顧問", tags: "教育訓練 行銷 顧問 品牌 講師", desc: "品牌策略、活動行銷與企業內訓。", bni: true, contact: "登錄後提供" },
  { demo: true, cat: "biz", name: "企業管理顧問", tags: "管理顧問 經營 輔導 補助 計畫", desc: "企業經營輔導、政府計畫申請協助。", bni: true, contact: "登錄後提供" }
];
