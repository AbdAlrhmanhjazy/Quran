(() => {
  'use strict';

  const REMOTE_BASE = 'https://abdalrhmanhjazy.github.io/Quran/';
  const VERSION_KEY = 'rukn_remote_version_v1';

  const SURAHS = [
    [1,'الفاتحة',7],[2,'البقرة',286],[3,'آل عمران',200],[4,'النساء',176],[5,'المائدة',120],[6,'الأنعام',165],[7,'الأعراف',206],[8,'الأنفال',75],[9,'التوبة',129],[10,'يونس',109],[11,'هود',123],[12,'يوسف',111],[13,'الرعد',43],[14,'إبراهيم',52],[15,'الحجر',99],[16,'النحل',128],[17,'الإسراء',111],[18,'الكهف',110],[19,'مريم',98],[20,'طه',135],[21,'الأنبياء',112],[22,'الحج',78],[23,'المؤمنون',118],[24,'النور',64],[25,'الفرقان',77],[26,'الشعراء',227],[27,'النمل',93],[28,'القصص',88],[29,'العنكبوت',69],[30,'الروم',60],[31,'لقمان',34],[32,'السجدة',30],[33,'الأحزاب',73],[34,'سبأ',54],[35,'فاطر',45],[36,'يس',83],[37,'الصافات',182],[38,'ص',88],[39,'الزمر',75],[40,'غافر',85],[41,'فصلت',54],[42,'الشورى',53],[43,'الزخرف',89],[44,'الدخان',59],[45,'الجاثية',37],[46,'الأحقاف',35],[47,'محمد',38],[48,'الفتح',29],[49,'الحجرات',18],[50,'ق',45],[51,'الذاريات',60],[52,'الطور',49],[53,'النجم',62],[54,'القمر',55],[55,'الرحمن',78],[56,'الواقعة',96],[57,'الحديد',29],[58,'المجادلة',22],[59,'الحشر',24],[60,'الممتحنة',13],[61,'الصف',14],[62,'الجمعة',11],[63,'المنافقون',11],[64,'التغابن',18],[65,'الطلاق',12],[66,'التحريم',12],[67,'الملك',30],[68,'القلم',52],[69,'الحاقة',52],[70,'المعارج',44],[71,'نوح',28],[72,'الجن',28],[73,'المزمل',20],[74,'المدثر',56],[75,'القيامة',40],[76,'الإنسان',31],[77,'المرسلات',50],[78,'النبأ',40],[79,'النازعات',46],[80,'عبس',42],[81,'التكوير',29],[82,'الانفطار',19],[83,'المطففين',36],[84,'الانشقاق',25],[85,'البروج',22],[86,'الطارق',17],[87,'الأعلى',19],[88,'الغاشية',26],[89,'الفجر',30],[90,'البلد',20],[91,'الشمس',15],[92,'الليل',21],[93,'الضحى',11],[94,'الشرح',8],[95,'التين',8],[96,'العلق',19],[97,'القدر',5],[98,'البينة',8],[99,'الزلزلة',8],[100,'العاديات',11],[101,'القارعة',11],[102,'التكاثر',8],[103,'العصر',3],[104,'الهمزة',9],[105,'الفيل',5],[106,'قريش',4],[107,'الماعون',7],[108,'الكوثر',3],[109,'الكافرون',6],[110,'النصر',3],[111,'المسد',5],[112,'الإخلاص',4],[113,'الفلق',5],[114,'الناس',6]
  ];

  const BUILTIN_QURAN = {
    1: ['بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ','الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ','الرَّحْمَٰنِ الرَّحِيمِ','مَالِكِ يَوْمِ الدِّينِ','إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ','اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ','صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ'],
    112: ['قُلْ هُوَ اللَّهُ أَحَدٌ','اللَّهُ الصَّمَدُ','لَمْ يَلِدْ وَلَمْ يُولَدْ','وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ'],
    113: ['قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ','مِنْ شَرِّ مَا خَلَقَ','وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ','وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ','وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ'],
    114: ['قُلْ أَعُوذُ بِرَبِّ النَّاسِ','مَلِكِ النَّاسِ','إِلَٰهِ النَّاسِ','مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ','الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ','مِنَ الْجِنَّةِ وَالنَّاسِ']
  };

  const DEFAULT_PRAYERS = [
    { name: 'الفجر', time: '05:03', iqamah: 20 },
    { name: 'الظهر', time: '11:40', iqamah: 15 },
    { name: 'العصر', time: '14:25', iqamah: 15 },
    { name: 'المغرب', time: '16:46', iqamah: 10 },
    { name: 'العشاء', time: '18:08', iqamah: 15 }
  ];

  const STORIES = [
    ['قصة أصحاب الكهف', 'فتية آمنوا بربهم فزادهم الله هدى وحفظهم في كهفهم سنين عدداً.'],
    ['فضل سورة الملك', 'هي المانعة المنجية من عذاب القبر لمن تعاهدها كل ليلة.'],
    ['السكينة بالقرآن', 'ألا بذكر الله تطمئن القلوب، واجعل وردك اليومي بصوت الشيخ الحصري.']
  ];

  const state = JSON.parse(localStorage.getItem('rukn_hussary_pro_v1') || '{}');
  state.currentSurah = state.currentSurah || 1;
  state.fontSize = state.fontSize || 1.5;
  state.darkMode = !!state.darkMode;
  state.tasbeeh = state.tasbeeh || 0;
  state.doneSurahs = state.doneSurahs || [];
  state.quranCache = state.quranCache || BUILTIN_QURAN;
  state.city = state.city || 'Gaza';
  state.country = state.country || 'Palestine';
  state.prayers = state.prayers || DEFAULT_PRAYERS;
  state.bookmark = state.bookmark || null;

  const audioEl = document.getElementById('hussaryAudio');
  const adhanPlayer = new Audio();
  let quickIqTimer = null;

  function save() { localStorage.setItem('rukn_hussary_pro_v1', JSON.stringify(state)); }
  function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg; t.classList.remove('hidden');
    clearTimeout(toast._id); toast._id = setTimeout(() => t.classList.add('hidden'), 2400);
  }
  function updateNetBadge() {
    document.getElementById('netBadge').textContent = navigator.onLine ? 'متصل' : 'أوفلاين';
  }
  function goTab(id) {
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === id));
    document.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.go === id));
  }
  function pad3(n) { return String(n).padStart(3, '0'); }

  async function checkRemoteAppUpdate(silent = true) {
    if (!navigator.onLine) return;
    try {
      const res = await fetch(`${REMOTE_BASE}manifest.json?t=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) return;
      const text = await res.text();
      const prev = localStorage.getItem(VERSION_KEY);
      if (prev && prev !== text) {
        localStorage.setItem(VERSION_KEY, text);
        if ('caches' in window) {
          const keys = await caches.keys();
          await Promise.all(keys.map((k) => caches.delete(k)));
        }
        toast('تم اكتشاف تحديث جديد — جاري التطبيق...');
        setTimeout(() => location.reload(), 1200);
      } else {
        localStorage.setItem(VERSION_KEY, text);
        if (!silent) toast('التطبيق محدث ✓');
      }
    } catch {}
  }

  async function ensureSurahText(surahId, forceMsg = false) {
    if (state.quranCache[surahId]) return state.quranCache[surahId];
    try {
      const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahId}/quran-uthmani`);
      const data = await res.json();
      if (data && data.data && Array.isArray(data.data.ayahs)) {
        const verses = data.data.ayahs.map(a => a.text);
        state.quranCache[surahId] = verses;
        save();
        if (forceMsg) toast('تم حفظ نص السورة للعمل بدون نت ✓');
        return verses;
      }
    } catch {}
    return null;
  }

  async function renderMushaf(filter = '') {
    const id = state.currentSurah;
    const meta = SURAHS.find(s => s[0] === id) || SURAHS[0];
    document.getElementById('surahSelect').value = String(id);
    document.getElementById('surahMetaLabel').textContent = `سورة ${id} / 114 — ${meta[1]}`;
    document.getElementById('khatmahProgressText').textContent = `${state.doneSurahs.length} / 114 سورة مكتملة`;

    const verses = await ensureSurahText(id);
    const box = document.getElementById('mushafText');
    box.style.fontSize = `${state.fontSize}rem`;

    if (!verses) {
      box.innerHTML = `<div class="muted">هذه السورة غير مخزنة محلياً بعد. اتصل بالإنترنت واضغط <strong>⬇ حفظ النص</strong> لحفظها أوفلاين.</div>`;
      return;
    }

    const q = filter.trim();
    const items = verses
      .map((txt, idx) => ({ num: idx + 1, txt }))
      .filter(item => !q || item.txt.includes(q));

    box.innerHTML = items.map(item => {
      const cls = item.num === 1 ? 'ayah-item tj-madd' : 'ayah-item';
      return `<span class="${cls}" data-ayah="${item.num}" title="اضغط لحفظ علامة مرجعية">${item.txt} <span class="ayah-num">﴿${item.num}﴾</span> </span>`;
    }).join('');
  }

  function renderBookmark() {
    const el = document.getElementById('bookmarkText');
    if (!state.bookmark) { el.textContent = 'لا توجد علامة محفوظة بعد'; return; }
    const s = SURAHS.find(x => x[0] === state.bookmark.surah)?.[1] || state.bookmark.surah;
    el.textContent = `سورة ${s} — الآية ${state.bookmark.ayah}`;
  }

  function hussaryUrl(surahId) { return `audio/hussary/${pad3(surahId)}.ogg`; }
  function hussaryFallback(surahId) { return `https://server13.mp3quran.net/husr/${pad3(surahId)}.mp3`; }

  async function cacheSurahOffline(surahId) {
    if (!('caches' in window)) return toast('المتصفح لا يدعم التخزين');
    try {
      const cache = await caches.open('rukn-hussary-audio-v1');
      const res = await fetch(hussaryFallback(surahId));
      if (!res.ok) throw new Error();
      await cache.put(hussaryUrl(surahId), res);
      toast(`تم حفظ تلاوة سورة ${SURAHS.find(s=>s[0]===surahId)?.[1]} بدون نت ✓`);
    } catch { toast('تعذر تنزيل التلاوة الآن'); }
  }

  async function playSurah(surahId) {
    state.currentSurah = surahId; save();
    const meta = SURAHS.find(s => s[0] === surahId) || SURAHS[0];
    document.getElementById('nowPlayingLabel').textContent = `الشيخ الحصري — سورة ${meta[1]}`;
    let src = hussaryUrl(surahId);
    if ('caches' in window && !(await caches.match(src))) src = hussaryFallback(surahId);
    audioEl.src = src;
    audioEl.playbackRate = Number(document.getElementById('audioSpeed').value || 1);
    audioEl.play().catch(() => toast('اضغط تشغيل مرة أخرى'));
    renderAudioList(document.getElementById('audioSearchInput').value);
  }

  function stopAllAudio() {
    audioEl.pause(); audioEl.currentTime = 0;
    adhanPlayer.pause(); adhanPlayer.currentTime = 0;
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    clearTimeout(quickIqTimer);
    toast('تم إيقاف الصوت ⏹');
  }

  function playIqamahOfflineFirst() {
    adhanPlayer.pause(); adhanPlayer.currentTime = 0;
    adhanPlayer.src = 'audio/iqamah.mp3';
    adhanPlayer.play().catch(() => {
      if ('speechSynthesis' in window) {
        const u = new SpeechSynthesisUtterance('قد قامت الصلاة، قد قامت الصلاة');
        u.lang = 'ar-SA';
        speechSynthesis.speak(u);
      }
    });
    toast('⏱ الإقامة');
  }

  function playAdhan() {
    adhanPlayer.pause(); adhanPlayer.currentTime = 0;
    adhanPlayer.src = 'https://www.islamcan.com/audio/adhan/azan1.mp3';
    adhanPlayer.play().catch(() => toast('تعذر تشغيل الأذان الخارجي'));
    toast('🕌 الأذان');
  }

  function renderAudioList(filter = '') {
    const q = filter.trim();
    const list = SURAHS.filter(([id, name]) => !q || name.includes(q) || String(id) === q);
    document.getElementById('audioSurahList').innerHTML = list.map(([id, name, count]) => `
      <div class="list-row" data-play="${id}">
        <div><strong>${id}. سورة ${name}</strong><div class="muted small-note">${count} آية</div></div>
        <span>${state.currentSurah === id ? '🔊' : '▶'}</span>
      </div>
    `).join('');
  }

  function renderPrayers() {
    const pList = state.prayers || DEFAULT_PRAYERS;
    document.getElementById('prayerGrid').innerHTML = pList.map(p =>
      `<div class="prayer-chip"><strong>${p.name}</strong><div>${p.time}</div><small class="muted">إقامة +${p.iqamah}د</small></div>`
    ).join('');
    document.getElementById('prayerStrip').innerHTML = pList.slice(0, 3).map(p =>
      `<div class="prayer-chip"><strong>${p.name}</strong><div>${p.time}</div></div>`
    ).join('');
    document.getElementById('locationLabel').textContent = `${state.city} • إقامة تلقائية`;
    document.getElementById('nextPrayerName').textContent = pList[0].name;
    document.getElementById('nextPrayerTime').textContent = `الأذان ${pList[0].time}`;
  }

  async function fetchPrayersByCity() {
    const city = document.getElementById('cityInput').value.trim() || 'Gaza';
    const country = document.getElementById('countryInput').value.trim() || 'Palestine';
    try {
      const r = await fetch(`https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(city)}&country=${encodeURIComponent(country)}&method=4`);
      const d = await r.json();
      const t = d.data.timings;
      state.city = city; state.country = country;
      state.prayers = [
        { name: 'الفجر', time: t.Fajr.slice(0,5), iqamah: 20 },
        { name: 'الظهر', time: t.Dhuhr.slice(0,5), iqamah: 15 },
        { name: 'العصر', time: t.Asr.slice(0,5), iqamah: 15 },
        { name: 'المغرب', time: t.Maghrib.slice(0,5), iqamah: 10 },
        { name: 'العشاء', time: t.Isha.slice(0,5), iqamah: 15 }
      ];
      save(); renderPrayers(); toast('تم تحديث المواقيت ✓');
    } catch { toast('تعذر تحديث المواقيت الآن'); }
  }

  function tickCountdown() {
    const now = new Date();
    const s = String(59 - now.getSeconds()).padStart(2, '0');
    const m = String(59 - now.getMinutes()).padStart(2, '0');
    document.getElementById('prayerCountdown').textContent = `01:${m}:${s}`;
  }

  function init() {
    if (state.darkMode) document.body.classList.add('dark-mode');
    updateNetBadge();
    checkRemoteAppUpdate(true);

    window.addEventListener('online', () => {
      updateNetBadge();
      checkRemoteAppUpdate(true);
    });
    window.addEventListener('offline', updateNetBadge);

    const sel = document.getElementById('surahSelect');
    sel.innerHTML = SURAHS.map(([id, name]) => `<option value="${id}">${id}. سورة ${name}</option>`).join('');
    document.getElementById('cityInput').value = state.city;
    document.getElementById('countryInput').value = state.country;
    document.getElementById('tasbeehCount').textContent = String(state.tasbeeh);

    const story = STORIES[new Date().getDate() % STORIES.length];
    document.getElementById('dailyStoryTitle').textContent = story[0];
    document.getElementById('dailyStoryBody').textContent = story[1];

    renderBookmark(); renderMushaf(); renderAudioList(); renderPrayers(); tickCountdown();
    setInterval(tickCountdown, 1000);

    document.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => goTab(b.dataset.go)));
    sel.addEventListener('change', (e) => { state.currentSurah = Number(e.target.value); save(); renderMushaf(); });
    document.getElementById('btnPrevSurah').addEventListener('click', () => { state.currentSurah = Math.max(1, state.currentSurah - 1); save(); renderMushaf(); });
    document.getElementById('btnNextSurah').addEventListener('click', () => { state.currentSurah = Math.min(114, state.currentSurah + 1); save(); renderMushaf(); });
    document.getElementById('btnDownloadSurahText').addEventListener('click', () => ensureSurahText(state.currentSurah, true));
    document.getElementById('quranSearchInput').addEventListener('input', (e) => renderMushaf(e.target.value));
    document.getElementById('btnFontPlus').addEventListener('click', () => { state.fontSize = Math.min(2.4, +(state.fontSize + 0.15).toFixed(2)); save(); renderMushaf(); });
    document.getElementById('btnFontMinus').addEventListener('click', () => { state.fontSize = Math.max(1.1, +(state.fontSize - 0.15).toFixed(2)); save(); renderMushaf(); });
    document.getElementById('mushafText').addEventListener('click', (e) => {
      const el = e.target.closest('[data-ayah]');
      if (!el) return;
      state.bookmark = { surah: state.currentSurah, ayah: Number(el.dataset.ayah) };
      save(); renderBookmark(); toast(`تم حفظ العلامة: الآية ${state.bookmark.ayah}`);
    });
    document.getElementById('btnJumpBookmark').addEventListener('click', () => {
      if (!state.bookmark) return toast('لا توجد علامة محفوظة');
      state.currentSurah = state.bookmark.surah; save(); goTab('tab-mushaf'); renderMushaf();
    });

    document.getElementById('btnPlayCurrentSurah').addEventListener('click', () => { goTab('tab-audio'); playSurah(state.currentSurah); });
    document.getElementById('btnAudioToggle').addEventListener('click', () => audioEl.paused ? playSurah(state.currentSurah) : audioEl.pause());
    document.getElementById('btnAudioStop').addEventListener('click', stopAllAudio);
    document.getElementById('btnCacheSurah').addEventListener('click', () => cacheSurahOffline(state.currentSurah));
    document.getElementById('audioSpeed').addEventListener('change', (e) => { audioEl.playbackRate = Number(e.target.value); });
    document.getElementById('audioSearchInput').addEventListener('input', (e) => renderAudioList(e.target.value));
    document.getElementById('audioSurahList').addEventListener('click', (e) => {
      const row = e.target.closest('[data-play]');
      if (row) playSurah(Number(row.dataset.play));
    });

    document.getElementById('btnToggleTajweed').addEventListener('click', () => {
      document.body.classList.toggle('tajweed-on');
      document.getElementById('tajweedLegend').classList.toggle('hidden');
    });
    document.getElementById('btnToggleDark').addEventListener('click', () => {
      state.darkMode = !state.darkMode;
      document.body.classList.toggle('dark-mode', state.darkMode);
      save();
    });

    document.getElementById('btnFetchPrayers').addEventListener('click', fetchPrayersByCity);
    document.getElementById('btnTestAdhan').addEventListener('click', playAdhan);
    document.getElementById('btnTestIqamah').addEventListener('click', playIqamahOfflineFirst);
    document.getElementById('btnQuickIqamahNow').addEventListener('click', playIqamahOfflineFirst);
    document.querySelectorAll('[data-iq-min]').forEach(b => b.addEventListener('click', () => {
      const mins = Number(b.dataset.iqMin);
      clearTimeout(quickIqTimer);
      quickIqTimer = setTimeout(playIqamahOfflineFirst, mins * 60000);
      toast(`⏱ إقامة سريعة بعد ${mins} دقائق`);
    }));
    document.getElementById('btnStopAdhanIqamah').addEventListener('click', stopAllAudio);

    document.getElementById('btnTasbeehTap').addEventListener('click', () => { state.tasbeeh += 1; save(); document.getElementById('tasbeehCount').textContent = String(state.tasbeeh); });
    document.getElementById('btnTasbeehReset').addEventListener('click', () => { state.tasbeeh = 0; save(); document.getElementById('tasbeehCount').textContent = '0'; });
    document.getElementById('btnMarkSurahDone').addEventListener('click', () => {
      if (!state.doneSurahs.includes(state.currentSurah)) { state.doneSurahs.push(state.currentSurah); save(); renderMushaf(); toast('تم تسجيل السورة ✓'); }
    });
    document.getElementById('btnEnableCompass').addEventListener('click', () => {
      if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
        DeviceOrientationEvent.requestPermission().then(r => toast(r === 'granted' ? 'تم تفعيل البوصلة' : 'تم رفض الإذن')).catch(() => {});
      } else {
        toast('البوصلة جاهزة على الأجهزة الداعمة');
      }
    });
    document.getElementById('btnExportBackup').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'rukn-hussary-backup.json';
      a.click();
    });
    document.getElementById('btnResetAll').addEventListener('click', () => {
      localStorage.removeItem('rukn_hussary_pro_v1');
      location.reload();
    });

    if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  }
  document.addEventListener('DOMContentLoaded', init);
})();
