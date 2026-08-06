/* ═══════════════════════════════════════════════════════
   張楷翊 & 曹宜琳 · 電子喜帖 — 互動邏輯
   ═══════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var C = window.CONTENT;
  var $  = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ─────────── 視窗高度（處理手機瀏覽器工具列）─────────── */
  function setVH() {
    document.documentElement.style.setProperty('--vh', (window.innerHeight * 0.01) + 'px');
  }
  setVH();
  window.addEventListener('resize', setVH);
  window.addEventListener('orientationchange', function () { setTimeout(setVH, 220); });


  /* ═══════════ 1. 把 content.js 的內容灌進畫面 ═══════════ */
  function txt(el, v) { if (el && v != null) el.textContent = v; }

  function hydrate() {
    var d = C.date;

    // 信封（封蠟裂成左右兩半，兩半都要寫字，合起來才是完整的縮寫）
    var dateDot = d.y + '.' + pad(d.m) + '.' + pad(d.d);
    $$('.seal-initials').forEach(function (el) { el.textContent = C.initials; });
    txt($('#envNames'), C.groom + ' · ' + C.bride);
    txt($('#envDate'), dateDot);
    txt($('#cardNames'), C.groom + ' & ' + C.bride);
    txt($('#cardDate'), dateDot);

    document.title = C.groom + ' & ' + C.bride + ' · 婚禮邀請';

    // 頁首 / 頁腳
    $$('.pg-head-side').forEach(function (el, i) { el.textContent = i % 2 ? C.headerRight : C.headerLeft; });
    $$('.pg-head-mid').forEach(function (el) {
      el.innerHTML = '';
      C.cover.enTop.forEach(function (t) {
        var em = document.createElement('em'); em.textContent = t; el.appendChild(em);
      });
    });
    $$('.pg-foot').forEach(function (el) { el.textContent = C.footer; });
    txt($('#deskHint'), C.deskHint);

    // 封面
    var ns = $$('.couple-n');
    txt(ns[0], C.groom); txt(ns[1], C.bride);
    txt($('.en-sub'), C.cover.enSub);
    if (!C.cover.showMark) {
      var mk = $('.photo--hero .photo-mark');
      if (mk) mk.remove();
    }
    $('.big-date').innerHTML = pad(d.m) + '<span>/</span>' + pad(d.d);
    txt($('.zh-invite'), C.cover.invite);

    // 家長
    var names = $$('.duo-name');
    txt(names[0], C.groom); txt(names[1], C.bride);
    fillFamily($$('.duo-fam')[0], C.groomFamily);
    fillFamily($$('.duo-fam')[1], C.brideFamily);

    // 文案
    txt($('.story-zh-top'), C.story.zhTitle);
    txt($('.story-en-lead'), C.story.enTitle);
    txt($('.story-en-2'), C.story.enLine1);
    txt($('.story-en-3'), C.story.enLine2);
    var sb = $('.story-body'); sb.innerHTML = '';
    C.story.lines.forEach(function (line) {
      var p = document.createElement('p'); p.setAttribute('data-a', 'up'); p.textContent = line; sb.appendChild(p);
    });

    // 倒數
    var cs = $('.count-script'); cs.innerHTML = '';
    C.countdown.script.forEach(function (t) {
      var em = document.createElement('em'); em.textContent = t; cs.appendChild(em);
    });

    // 日曆
    $$('.brk-title')[0].innerHTML = '<i>【</i>' + C.calendar.title + '<i>】</i>';
    txt($('.cal-date'), C.dateLabel);
    txt($('.cal-week'), C.weekdayLabel);
    $('.cal-md').innerHTML = pad(d.m) + '<span>/</span>' + pad(d.d);
    txt($('.cal-quote'), C.calendar.quote);

    // 流程與地點
    $$('.brk-title')[1].innerHTML = '<i>【</i>' + C.venue.title + '<i>】</i>';
    var sched = $('.sched'); sched.innerHTML = '';
    C.venue.schedule.forEach(function (s) {
      var li = document.createElement('li');
      li.setAttribute('data-a', 'up');
      li.innerHTML = '<span class="sched-ic"></span><b></b><i>—</i><span></span>';
      li.children[0].textContent = s.icon;
      li.children[1].textContent = s.time;
      li.children[3].textContent = s.label;
      sched.appendChild(li);
    });
    var vt = $$('.venue-txt p');
    txt(vt[0], C.venue.lead); txt(vt[1], C.venue.name); txt(vt[2], C.venue.tail);

    // 給賓客的話
    $$('.brk-title')[2].innerHTML = '<i>【</i>' + C.notes.title + '<i>】</i>';
    $('.photo--notes .mark-script').textContent = C.notes.script;
    $('.photo--notes .mark-en').textContent = C.initials;
    var nb = $('#notesBody'); nb.innerHTML = '';
    C.notes.paragraphs.forEach(function (t) {
      var p = document.createElement('p'); p.setAttribute('data-a', 'up'); p.textContent = t; nb.appendChild(p);
    });

    // 結尾
    txt($('.end-script'), C.closing.script);
    $('.end-line1').innerHTML = C.closing.line1.replace('/', '<i>/</i>');
    txt($('.end-line2'), spaced(C.closing.line2));
    txt($('.end-sig'), C.groom + ' & ' + C.bride);
    if (C.closing.rsvpPhone) $('[data-act="rsvp"]').hidden = false;
  }

  function fillFamily(box, f) {
    if (!box) return;
    box.innerHTML =
      '<p class="fam-title"></p><p class="fam-main"></p><p class="fam-parents"></p>';
    box.children[0].textContent = f.title;
    box.children[1].textContent = f.main;
    f.parents.forEach(function (n) {
      var s = document.createElement('span'); s.textContent = n; box.children[2].appendChild(s);
    });
  }

  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function spaced(s) { return s.split('').join(' '); }


  /* ═══════════ 2. 進場動畫的接力延遲 ═══════════ */
  function computeStagger() {
    $$('.page').forEach(function (page) {
      $$('[data-a]', page).forEach(function (el, i) {
        el.style.setProperty('--d', (110 + i * 85) + 'ms');
      });
    });
  }


  /* ═══════════ 3. 日曆 ═══════════ */
  function buildCalendar() {
    var d = C.date;
    var grid = $('#calGrid');
    grid.innerHTML = '';

    ['一', '二', '三', '四', '五', '六', '日'].forEach(function (h) {
      var e = document.createElement('div'); e.className = 'cal-h'; e.textContent = h; grid.appendChild(e);
    });

    var first = new Date(d.y, d.m - 1, 1);
    var lead  = (first.getDay() + 6) % 7;                 // 週一為第一欄
    var total = new Date(d.y, d.m, 0).getDate();
    var idx = 0;

    for (var i = 0; i < lead; i++) {
      var b = document.createElement('div'); b.className = 'cal-d is-empty'; grid.appendChild(b);
    }
    for (var day = 1; day <= total; day++) {
      var c = document.createElement('div');
      c.className = 'cal-d' + (day === d.d ? ' is-day' : '');
      c.textContent = day;
      c.style.animationDelay = (500 + (idx++) * 22) + 'ms';
      grid.appendChild(c);
    }
  }


  /* ═══════════ 4. 倒數計時 ═══════════ */
  var target = new Date(C.date.y, C.date.m - 1, C.date.d, C.date.hh, C.date.mm, 0).getTime();
  var cells = {};
  $$('.count-num').forEach(function (el) { cells[el.getAttribute('data-unit')] = { el: el, last: null }; });

  function setDigit(key, val) {
    var c = cells[key];
    if (!c || c.last === val) return;
    c.last = val;
    c.el.textContent = val;
    c.el.classList.remove('tick');
    void c.el.offsetWidth;           // 強制重排，讓動畫重播
    c.el.classList.add('tick');
  }

  function tickCountdown() {
    var diff = target - Date.now();
    if (diff <= 0) {
      $('#countGrid').style.display = 'none';
      $('#countDone').classList.add('show');
      return;
    }
    var s = Math.floor(diff / 1000);
    setDigit('day',  pad(Math.floor(s / 86400)));
    setDigit('hour', pad(Math.floor(s % 86400 / 3600)));
    setDigit('min',  pad(Math.floor(s % 3600 / 60)));
    setDigit('sec',  pad(s % 60));
  }


  /* ═══════════ 5. 翻頁 ═══════════ */
  var pages = $$('.page');
  var deck = $('#deck');
  var dotsNav = $('#dotsNav');
  var cur = 0, busy = false;


  /* ═══════════ 整頁自動縮放 ═══════════
     每支手機的可用高度都不同（Safari 工具列會吃掉近 120px），
     用固定尺寸調版一定會在某些機型爆版。
     作法：把整頁內容包進 .page-inner，量測後套上 scale()，
     保證永遠剛好塞進可用區、也永遠不需要捲動。 */

  function wrapPages() {
    /* 這些是絕對定位的圖層，要留在 .page 底下不能被包進去。
       頁首（pg-head）與頁腳（pg-foot）也留在外面：包進去的話它們會跟著內容
       一起置中＋縮放，每一頁離畫面上／下緣的距離就都不一樣
       （使用者實機看到的就是這個） */
    var KEEP = /(^|\s)(rule|count-bg|count-veil|pg-head|pg-foot)(\s|--|$)/;
    pages.forEach(function (p) {
      // 有頁首／頁腳的頁面要把上下那條帶狀區域讓出來，內容才不會壓上去
      if (p.querySelector('.pg-head')) p.classList.add('has-head');
      if (p.querySelector('.pg-foot')) p.classList.add('has-foot');
      var fit = document.createElement('div');
      fit.className = 'page-fit';
      var inner = document.createElement('div');
      inner.className = 'page-inner';
      fit.appendChild(inner);

      Array.prototype.slice.call(p.children).forEach(function (ch) {
        if (!KEEP.test(ch.className || '')) inner.appendChild(ch);
      });
      p.appendChild(fit);
    });
  }

  /* 頁首是兩行英文，字級用 clamp 會隨螢幕變 —— 量到實際高度再寫進 --head-band，
     .page-fit 才知道上面要讓出多少（跟 --foot-band 是對稱的一組）。
     一定要在 fitPage 之前跑，不然量到的可用高度是舊的 */
  function measureHead(p) {
    var head = p.querySelector('.pg-head');
    if (!head) return;
    var h = head.getBoundingClientRect().height;
    if (h > 0) p.style.setProperty('--head-band', h + 'px');
  }

  function fitPage(p) {
    var fit = p.querySelector('.page-fit');
    var inner = p.querySelector('.page-inner');
    if (!fit || !inner) return;

    inner.style.transform = 'none';
    var availH = fit.clientHeight;
    // 用實際邊界框量測：scrollHeight 是整數且會少算外距，會低估約 1.5%
    var needH  = Math.max(inner.getBoundingClientRect().height, inner.scrollHeight);
    if (!availH || !needH) return;

    var k = Math.min(1, availH / needH);
    inner.style.transform = k < 1 ? 'scale(' + k + ')' : 'none';
  }

  function fitAll() { pages.forEach(measureHead); pages.forEach(fitPage); }

  pages.forEach(function (_, i) {
    var b = document.createElement('b');
    b.addEventListener('click', function (e) { e.stopPropagation(); goTo(i); });
    dotsNav.appendChild(b);
  });
  var dots = $$('b', dotsNav);

  /* 讓某一頁成為當前頁（goTo 與開場都走這裡，確保狀態一致）*/
  var safetyTimers = [];

  function activate(n) {
    var to = pages[n];
    to.classList.remove('exit-up', 'exit-down', 'is-leaving', 'anim-done');
    to.scrollTop = 0;
    void to.offsetWidth;                 // 強制重排，確保進場動畫必定重播
    to.classList.add('is-active');
    cur = n;
    dots.forEach(function (b, i) { b.classList.toggle('on', i === cur); });
    updateHint();

    /* 保險：萬一進場動畫沒被觸發（省電模式、瀏覽器節流等），
       時間到就強制把內容顯示出來，絕不留白 */
    clearTimeout(safetyTimers[n]);
    safetyTimers[n] = setTimeout(function () {
      if (to.classList.contains('is-active')) to.classList.add('anim-done');
    }, 2200);
  }

  function goTo(next) {
    /* 開場還沒結束就不接受翻頁：滾輪與方向鍵在信封畫面上照樣會發，
       翻過去之後 finish() 的 activate(0) 會再開一頁，畫面上就同時有兩頁疊著 */
    if (!deck.classList.contains('is-live')) return;
    if (busy || next === cur || next < 0 || next >= pages.length) return;
    busy = true;
    var dir = next > cur ? 1 : -1;
    var from = pages[cur];

    from.classList.add('is-leaving', dir > 0 ? 'exit-up' : 'exit-down');
    from.classList.remove('is-active');
    activate(next);

    setTimeout(function () {
      from.classList.remove('is-leaving', 'exit-up', 'exit-down');
      busy = false;
    }, 800);
  }

  function updateHint() { /* 提示已移除，保留空函式讓呼叫端不用改 */ }

  function bounce() {
    var p = pages[cur];
    p.animate(
      [{ transform: 'none' }, { transform: 'translateY(-10px)' }, { transform: 'none' }],
      { duration: 420, easing: 'cubic-bezier(.22,.68,.24,1)' }
    );
  }

  /* 點畫面左側 28% ＝ 上一頁。座標要拿 deck 自己的，不能用 window.innerWidth：
     桌機版的 deck 是置中的一張卡片，用視窗寬度算的話整張卡片都落在右側，
     使用者永遠點不回上一頁 */
  function isLeftZone(clientX) {
    var r = deck.getBoundingClientRect();
    return (clientX - r.left) < r.width * 0.28;
  }

  /* 手勢：輕觸翻頁 + 左右滑動翻頁 */
  var sx = 0, sy = 0, st = 0, moved = false;

  deck.addEventListener('touchstart', function (e) {
    var t = e.changedTouches[0];
    sx = t.clientX; sy = t.clientY; st = Date.now(); moved = false;
  }, { passive: true });

  deck.addEventListener('touchmove', function (e) {
    var t = e.changedTouches[0];
    if (Math.abs(t.clientX - sx) > 12 || Math.abs(t.clientY - sy) > 12) moved = true;
  }, { passive: true });

  deck.addEventListener('touchend', function (e) {
    var t = e.changedTouches[0];
    var dx = t.clientX - sx, dy = t.clientY - sy, dt = Date.now() - st;
    var isSwipe = Math.abs(dy) > 45 || Math.abs(dx) > 50;

    // 按鈕只攔「輕觸」；從按鈕上開始的「滑動」仍然要能翻頁，
    // 否則結尾頁那種按鈕密集的版面會滑不動
    if (!isSwipe && isInteractive(e.target)) return;

    // 上下滑動翻頁（頁面本身不捲動，所以不會打架）
    // 往上滑 = 下一頁，往下滑 = 上一頁
    if (Math.abs(dy) > 45 && Math.abs(dy) >= Math.abs(dx)) {
      if (dy < 0) { cur < pages.length - 1 ? goTo(cur + 1) : bounce(); }
      else        { goTo(cur - 1); }
      return;
    }

    // 左右滑動也可以翻頁
    if (Math.abs(dx) > 50) {
      if (dx < 0) { cur < pages.length - 1 ? goTo(cur + 1) : bounce(); }
      else        { goTo(cur - 1); }
      return;
    }
    // 輕觸
    if (!moved && dt < 420) {
      if (isLeftZone(t.clientX)) goTo(cur - 1);
      else cur < pages.length - 1 ? goTo(cur + 1) : bounce();
    }
  }, { passive: true });

  /* 桌機用滑鼠 */
  deck.addEventListener('click', function (e) {
    if (isInteractive(e.target)) return;
    if ('ontouchstart' in window) return;
    if (isLeftZone(e.clientX)) goTo(cur - 1);
    else cur < pages.length - 1 ? goTo(cur + 1) : bounce();
  });
  window.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') goTo(cur + 1);
    if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp') goTo(cur - 1);
  });

  /* 滾輪翻頁：桌機使用者第一個反應就是滾動，但頁面本身不捲動，
     沒接的話會以為卡住。手機的觸控不會發 wheel，所以不用擋。
     滾一次鎖 900ms，觸控板的慣性才不會一路翻到最後一頁 */
  var wheelAt = 0;
  window.addEventListener('wheel', function (e) {
    if (Math.abs(e.deltaY) < 8) return;
    var now = Date.now();
    if (now - wheelAt < 900) return;
    wheelAt = now;
    if (e.deltaY > 0) { cur < pages.length - 1 ? goTo(cur + 1) : bounce(); }
    else goTo(cur - 1);
  }, { passive: true });

  /* 這裡只列真正的控制元件。任何佔滿畫面中央的東西都不要列進來，
     否則點在它上面會完全沒反應，使用者會卡在那一頁翻不過去 */
  function isInteractive(el) {
    return !!(el && el.closest && el.closest('button, a, .dots-nav'));
  }


  /* ═══════════ 6. 背景音樂 ═══════════ */
  var bgm = $('#bgm'), musicBtn = $('#musicBtn'), musicOK = false;

  if (C.music) {
    bgm.src = C.music;
    bgm.volume = 0;
    musicOK = true;
    bgm.addEventListener('error', function () { musicOK = false; musicBtn.hidden = true; });
  } else {
    musicBtn.hidden = true;
  }

  function fadeVolume(to, ms) {
    var from = bgm.volume, t0 = Date.now();
    (function step() {
      var k = Math.min(1, (Date.now() - t0) / ms);
      bgm.volume = from + (to - from) * k;
      if (k < 1) requestAnimationFrame(step);
    })();
  }

  /* iOS/Chrome 只允許在使用者手勢裡開始播放。
     所以點信封的當下就先用 0 音量偷偷播起來解鎖，
     真正「聽得到」的時機留到開場動畫結束（finish()）再淡入。 */
  function unlockMusic() {
    if (!musicOK) return;
    bgm.volume = 0;
    var p = bgm.play();
    if (p && p.catch) p.catch(function () {});
  }

  function playMusic() {
    if (!musicOK) return;
    var p = bgm.play();
    if (p && p.catch) p.catch(function () {});
    fadeVolume(0.45, 1800);
    musicBtn.classList.add('playing');
  }

  musicBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    if (bgm.paused) { playMusic(); }
    else { bgm.pause(); musicBtn.classList.remove('playing'); }
  });


  /* ═══════════ 7. 提示條 ═══════════ */
  var toastEl = $('#toast'), toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2200);
  }


  /* ═══════════ 8. 功能按鈕 ═══════════ */
  var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
              (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  function utcStamp(offsetHours) {
    var d = C.date;
    var t = Date.UTC(d.y, d.m - 1, d.d, d.hh - 8 + (offsetHours || 0), d.mm, 0);
    return new Date(t).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  }

  var evTitle = C.groom + ' & ' + C.bride + ' 婚禮',
      evLoc   = C.venue.name + ' ' + C.venue.address,
      evDesc  = C.venue.schedule.map(function (s) { return s.time + ' ' + s.label; }).join('　');

  function addToCalendar() {
    var start = utcStamp(0), end = utcStamp(3.5);
    if (isIOS) {
      var ics = [
        'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wedding//TW//EN', 'CALSCALE:GREGORIAN',
        'BEGIN:VEVENT',
        'UID:' + start + '-wedding@invitation',
        'DTSTAMP:' + start,
        'DTSTART:' + start,
        'DTEND:' + end,
        'SUMMARY:' + evTitle,
        'LOCATION:' + evLoc,
        'DESCRIPTION:' + evDesc,
        'END:VEVENT', 'END:VCALENDAR'
      ].join('\r\n');
      var url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
      var a = document.createElement('a');
      a.href = url; a.download = 'wedding.ics';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      toast('已下載，請開啟加入行事曆');
    } else {
      window.open(
        'https://calendar.google.com/calendar/render?action=TEMPLATE' +
        '&text=' + encodeURIComponent(evTitle) +
        '&dates=' + start + '/' + end +
        '&location=' + encodeURIComponent(evLoc) +
        '&details=' + encodeURIComponent(evDesc),
        '_blank'
      );
    }
  }

  function copyText(t, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(t).then(function () { toast(okMsg); },
        function () { legacyCopy(t, okMsg); });
    } else { legacyCopy(t, okMsg); }
  }
  function legacyCopy(t, okMsg) {
    var ta = document.createElement('textarea');
    ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); toast(okMsg); } catch (err) { toast('複製失敗，請手動選取'); }
    ta.remove();
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('[data-act]');
    if (!btn) return;
    e.stopPropagation();
    var act = btn.getAttribute('data-act');

    if (act === 'map') {
      window.open('https://www.google.com/maps/search/?api=1&query=' +
        encodeURIComponent(C.venue.mapQuery || C.venue.address), '_blank');
    }
    else if (act === 'copyAddr') copyText(C.venue.address, '地址已複製');
    else if (act === 'ics') addToCalendar();
    else if (act === 'rsvp') {
      location.href = 'sms:' + C.closing.rsvpPhone +
        (isIOS ? '&' : '?') + 'body=' + encodeURIComponent(C.closing.rsvpText);
    }
    else if (act === 'share') {
      if (navigator.share) {
        navigator.share({ title: evTitle, text: C.cover.invite, url: location.href })
          .catch(function () {});
      } else copyText(location.href, '連結已複製');
    }
    else if (act === 'restart') goTo(0);
  });

  /* ═══════════ 9. 信封開場 ═══════════ */
  var envelope = $('#envelope'),
      video    = $('#envVideo'),
      ring     = $('#ringFill'),
      RING_LEN = 339.29,
      /* 平常看 content.js 的 intro，但網址加 ?intro=video / ?intro=css 可以當場覆蓋，
         要當面展示兩種開場做比較時不用改檔案，準備兩個連結輪流開就好 */
      useVideo = (/[?&]intro=video/.test(location.search) ||
                  (C.intro === 'video' && !/[?&]intro=css/.test(location.search))),
      /* CSS 版開場的總長度，要跟 style.css 的 keyframes 對齊：
         封蠟裂開 0.1→1.05s ▸ 封口翻開 0.55→1.6s ▸ 卡片抽出 1.2→2.25s ▸ 卡片飛近 2.25→3.15s */
      OPEN_MS  = 2980,
      /* 影片版不等影片播完（mp4 全長 4.08s），第 3.3 秒就開始白光轉場，
         最後那 0.8 秒讓白光蓋掉 */
      VIDEO_MS = 3300,
      ready    = false,
      opened   = false;

  function setProgress(p) {
    ring.style.strokeDashoffset = RING_LEN * (1 - Math.max(0, Math.min(1, p)));
  }

  function markReady() {
    if (ready) return;
    ready = true;
    setProgress(1);
    envelope.classList.add('is-ready');
  }

  // 預載封面圖
  var imgDone = false;
  var heroImg = new Image();
  heroImg.onload = heroImg.onerror = function () { imgDone = true; check(); };
  heroImg.src = 'assets/photos/hero.jpg';

  var videoDone = !useVideo;
  function check() { if (imgDone && videoDone) markReady(); }

  if (useVideo) {
    envelope.classList.add('mode-video');
    /* 待機畫面就是影片本身，所以要先擺一張第一幀當 poster：
       影片還在下載時（或 iOS 還沒解到第一幀時）畫面就已經是那個信封，不會黑一片。
       圖是 _frame.html 從 mp4 抓出來的，換影片的話要一起重抓 */
    video.setAttribute('poster', 'assets/video/envelope-poster.jpg');
    video.addEventListener('progress', function () {
      try {
        if (video.buffered.length && video.duration) {
          var p = video.buffered.end(video.buffered.length - 1) / video.duration;
          setProgress(p * 0.92);
          if (p > 0.97) { videoDone = true; check(); }
        }
      } catch (err) { /* ignore */ }
    });
    video.addEventListener('canplaythrough', function () { videoDone = true; check(); });
    video.addEventListener('error', function () { videoDone = true; check(); });
    video.preload = 'auto';
    video.src = 'assets/video/envelope-open.mp4';
    video.load();
  } else {
    /* CSS 版沒有影片要等，但進場動畫（信封浮出、封蠟蓋上）要 1.5 秒才走完，
       進度環就陪著跑完這段，不然「輕觸開啟」會在信封還在飛的時候就冒出來 */
    var t0 = Date.now();
    var tick = setInterval(function () {
      if (ready) { clearInterval(tick); return; }
      var p = Math.min((Date.now() - t0) / 1600, imgDone ? 1 : 0.85);
      setProgress(p);
      if (p >= 1) { clearInterval(tick); markReady(); }
    }, 60);
  }

  // 保險：最多等 9 秒就放行
  setTimeout(function () { videoDone = true; imgDone = true; check(); }, 9000);

  /* click 與 touchend 都掛，避免某些手機瀏覽器不對 div 發 click。
     open() 內有 opened 旗標，重複觸發不會出事 */
  function onEnvelopeTap(e) {
    if (e.target && e.target.closest && e.target.closest('#envSkip')) return;
    if (!ready || opened) return;
    open();
  }
  envelope.addEventListener('click', onEnvelopeTap);
  envelope.addEventListener('touchend', onEnvelopeTap);

  $('#envSkip').addEventListener('click', function (e) {
    e.stopPropagation();
    unlockMusic();   /* 跳過時沒經過 open()，在這個手勢裡補解鎖 */
    finish();
  });

  function open() {
    opened = true;
    envelope.classList.add('is-opening');
    unlockMusic();

    if (!useVideo) { setTimeout(finish, OPEN_MS); return; }

    var p = video.play();
    if (p && p.catch) p.catch(function () { setTimeout(finish, 400); });

    // 第 3.3 秒就轉場（影片最後那段讓白光蓋掉）
    setTimeout(finish, VIDEO_MS);
    // 保險：萬一影片提早結束（載入不全／解碼失敗）就跟著收
    video.addEventListener('ended', finish, { once: true });
  }

  var finished = false;
  function finish() {
    if (finished) return;
    finished = true;
    opened = true;

    envelope.classList.add('is-flash');
    setTimeout(function () {
      deck.classList.add('is-live');
      deck.setAttribute('aria-hidden', 'false');
      activate(0);
      try { video.pause(); } catch (err) {}
      playMusic();          /* 開場結束、切進第一頁才真正響起 */
    }, 240);
    setTimeout(function () { envelope.classList.add('is-gone'); }, 1000);
  }


  /* ═══════════ 啟動 ═══════════ */
  hydrate();
  buildCalendar();
  wrapPages();
  computeStagger();
  tickCountdown();
  setInterval(tickCountdown, 250);

  fitAll();
  // 字體、圖片載入後尺寸會變，要重算
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitAll);
  $$('img').forEach(function (im) {
    if (!im.complete) im.addEventListener('load', fitAll, { once: true });
  });
  window.addEventListener('load', fitAll);
  window.addEventListener('resize', function () { setVH(); fitAll(); });
  window.addEventListener('orientationchange', function () {
    setTimeout(function () { setVH(); fitAll(); }, 250);
  });
  // Safari 工具列收合會改變可用高度
  window.addEventListener('scroll', fitAll, { passive: true });

  /* 除錯／檢視用：
     ?p=3         → 略過信封，直接跳到第 3 頁
     ?auto=1      → 自動播放信封開場（測試完整流程用）
     ?intro=css   → 這次用 CSS 信封開場
     ?intro=video → 這次改播舊的 envelope-open.mp4  */
  var jump = /[?&]p=(\d+)/.exec(location.search);
  if (jump) {
    finish();
    var n = Math.min(pages.length - 1, Math.max(0, parseInt(jump[1], 10) - 1));
    if (n > 0) setTimeout(function () { goTo(n); }, 420);
  } else if (/[?&]auto=1/.test(location.search)) {
    var waitReady = setInterval(function () {
      if (!ready) return;
      clearInterval(waitReady);
      open();
    }, 120);
  }

})();
