/* ============================================================
   喜帖內容設定檔
   要改文字、日期、地點、照片，全部改這一個檔案就好。
   改完存檔，手機上重新整理頁面即可看到。
   ============================================================ */

window.CONTENT = {

  /* ---------- 新人 ---------- */
  groom: '張楷翊',
  bride: '曹宜琳',
  initials: 'K & V',          // 信封封蠟上的縮寫

  /* ---------- 開場動畫 ---------- */
  /* 'css'   ＝ 網頁自己畫的信封開場（預設）。矢量繪製，任何手機都銳利，也不用等影片下載
     'video' ＝ 改播 assets/video/envelope-open.mp4。
               待機畫面就是影片第一幀（真實信封），輕觸直接開始播，播完閃白光進喜帖，
               中間不會出現 CSS 畫的那個信封 */
  intro: 'video',

  /* ---------- 婚期（格式：年, 月, 日, 時, 分）---------- */
  /* 注意：月份就寫 9 代表九月，不用減一 */
  date: { y: 2026, m: 9, d: 12, hh: 11, mm: 30 },
  dateLabel: '2026年9月12日',
  weekdayLabel: '星期六',
  dateShort: '09 / 12',

  /* ---------- 主婚人 ---------- */
  groomFamily: { title: '男方主婚人', main: '張周秋菊', parents: ['張山塗', '張淑芬'] },
  brideFamily: { title: '女方主婚人', main: '曹蔡乖',   parents: ['曹國裕', '江性慧'] },

  /* ---------- 封面 ---------- */
  cover: {
    enTop: ['TO LOVE, TO CHERISH', 'TO HOLD FOREVER'],
    enSub: 'LEGALLY YOURS, AND ALWAYS YOURS.',
    invite: '誠摯邀請您來參加我們的婚禮',
    /* 婚紗照上的 "THE WEDDING / Invitation" 浮水印。
       目前的佔位圖已經內建這行字，所以先關掉避免重複；
       換成乾淨的原始婚紗照之後，改成 true 就會由網頁自己畫上去（更清晰） */
    showMark: false
  },

  /* ---------- 文案頁 ---------- */
  story: {
    zhTitle: '小得盈滿 · 愛逢其時',
    enTitle: 'Small Blessings',
    enLine1: 'Full Hearts',
    enLine2: 'Love in Perfect Timing',
    lines: [
      '愛是穿越千里的奔赴',
      '是如莫比烏斯環般永恆的承諾',
      '而今，在各位的祝福與見證下',
      '我們將攜手開啓下一段愛的旅程'
    ]
  },

  /* ---------- 倒數頁 ---------- */
  countdown: {
    script: ['Forever begins', 'with this moment']
  },

  /* ---------- 日曆頁 ---------- */
  calendar: {
    title: '婚禮時間',
    quote: 'We said "I do" on a perfect day.'
  },

  /* ---------- 流程與地點 ---------- */
  venue: {
    title: '愛在此刻發生',
    schedule: [
      { icon: '🥂', time: '11時30分', label: '迎賓酒會' },
      { icon: '🍽️', time: '12時',     label: '準時開席' }
    ],
    lead: '我們將在',
    name: '台北萬豪酒店36樓寰宇廳',
    tail: '等待各位的到來',
    /* 導航用：地址若有誤請直接改這裡 */
    address: '台北市中山區樂群二路199號',
    mapQuery: '台北萬豪酒店'
  },

  /* ---------- 給賓客的話 ---------- */
  notes: {
    title: '愛 · 永不止息',
    script: 'Welcome',
    paragraphs: [
      '如果您身在不同的城市，或因為繁忙的工作無法出席，沒有關係，我們已經收到祝福了哦～',
      '如果您有時間，請準備好您的好心情和好胃口，開開心心地來赴約吧！',
      '我們有個小小的迎賓酒會，提供一些簡單的點心和飲品，歡迎提前來享用。現場也備有非常好玩的拍拍機，希望您可以玩得盡興！',
      '席間提供啤酒暢飲、紅酒品酌，請自行斟酌是否要開車～',
      '酒店停車場提供賓客四小時停車折抵，車位有限，請提早規劃行程喔！'
    ]
  },

  /* ---------- 結尾頁 ---------- */
  closing: {
    script: 'See you there',
    line1: '我們在 9 / 12',
    line2: '等你',
    /* 出席回覆：填手機號碼就會出現「出席回覆」按鈕，留空則自動隱藏 */
    rsvpPhone: '',
    rsvpText: '恭喜！我會出席你們 9/12 的婚禮 🎉'
  },

  /* ---------- 全域小字 ---------- */
  footer: 'SIMPLE, SINCERE, ENDLESS',
  headerLeft: 'WEDDING',
  headerRight: 'DAY',
  /* 只有電腦上才會出現，在卡片下方（手機看不到這行）*/
  deskHint: '點擊畫面翻頁　·　方向鍵或滾輪亦可',

  /* ---------- 背景音樂 ---------- */
  /* 把 mp3 放到 assets/audio/bgm.mp3 就會自動啟用，沒放則音樂鈕自動隱藏 */
  music: 'assets/audio/bgm.mp3'
};
