(() => {
  'use strict';

  const REMOTE_BASE = 'https://abdalrhmanhjazy.github.io/Quran/';
  const VERSION_KEY = 'rukn_remote_version_v5';

  const SURAHS = [
    [1,'الفاتحة',7],[2,'البقرة',286],[3,'آل عمران',200],[4,'النساء',176],[5,'المائدة',120],[6,'الأنعام',165],[7,'الأعراف',206],[8,'الأنفال',75],[9,'التوبة',129],[10,'يونس',109],[11,'هود',123],[12,'يوسف',111],[13,'الرعد',43],[14,'إبراهيم',52],[15,'الحجر',99],[16,'النحل',128],[17,'الإسراء',111],[18,'الكهف',110],[19,'مريم',98],[20,'طه',135],[21,'الأنبياء',112],[22,'الحج',78],[23,'المؤمنون',118],[24,'النور',64],[25,'الفرقان',77],[26,'الشعراء',227],[27,'النمل',93],[28,'القصص',88],[29,'العنكبوت',69],[30,'الروم',60],[31,'لقمان',34],[32,'السجدة',30],[33,'الأحزاب',73],[34,'سبأ',54],[35,'فاطر',45],[36,'يس',83],[37,'الصافات',182],[38,'ص',88],[39,'الزمر',75],[40,'غافر',85],[41,'فصلت',54],[42,'الشورى',53],[43,'الزخرف',89],[44,'الدخان',59],[45,'الجاثية',37],[46,'الأحقاف',35],[47,'محمد',38],[48,'الفتح',29],[49,'الحجرات',18],[50,'ق',45],[51,'الذاريات',60],[52,'الطور',49],[53,'النجم',62],[54,'القمر',55],[55,'الرحمن',78],[56,'الواقعة',96],[57,'الحديد',29],[58,'المجادلة',22],[59,'الحشر',24],[60,'الممتحنة',13],[61,'الصف',14],[62,'الجمعة',11],[63,'المنافقون',11],[64,'التغابن',18],[65,'الطلاق',12],[66,'التحريم',12],[67,'الملك',30],[68,'القلم',52],[69,'الحاقة',52],[70,'المعارج',44],[71,'نوح',28],[72,'الجن',28],[73,'المزمل',20],[74,'المدثر',56],[75,'القيامة',40],[76,'الإنسان',31],[77,'المرسلات',50],[78,'النبأ',40],[79,'النازعات',46],[80,'عبس',42],[81,'التكوير',29],[82,'الانفطار',19],[83,'المطففين',36],[84,'الانشقاق',25],[85,'البروج',22],[86,'الطارق',17],[87,'الأعلى',19],[88,'الغاشية',26],[89,'الفجر',30],[90,'البلد',20],[91,'الشمس',15],[92,'الليل',21],[93,'الضحى',11],[94,'الشرح',8],[95,'التين',8],[96,'العلق',19],[97,'القدر',5],[98,'البينة',8],[99,'الزلزلة',8],[100,'العاديات',11],[101,'القارعة',11],[102,'التكاثر',8],[103,'العصر',3],[104,'الهمزة',9],[105,'الفيل',5],[106,'قريش',4],[107,'الماعون',7],[108,'الكوثر',3],[109,'الكافرون',6],[110,'النصر',3],[111,'المسد',5],[112,'الإخلاص',4],[113,'الفلق',5],[114,'الناس',6]
  ];

  const JUZ_START_SURAHS = {
    1:1,2:2,3:2,4:3,5:4,6:4,7:5,8:6,9:7,10:8,11:9,12:11,13:12,14:15,15:17,
    16:18,17:21,18:23,19:25,20:27,21:29,22:33,23:36,24:39,25:41,26:46,27:51,28:58,29:67,30:78
  };

  const BUILTIN_QURAN = {
    1: ['بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ','الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ','الرَّحْمَٰنِ الرَّحِيمِ','مَالِكِ يَوْمِ الدِّينِ','إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ','اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ','صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ'],
    112: ['قُلْ هُوَ اللَّهُ أَحَدٌ','اللَّهُ الصَّمَدُ','لَمْ يَلِدْ وَلَمْ يُولَدْ','وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ'],
    113: ['قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ','مِنْ شَرِّ مَا خَلَقَ','وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ','وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ','وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ'],
    114: ['قُلْ أَعُوذُ بِرَبِّ النَّاسِ','مَلِكِ النَّاسِ','إِلَٰهِ النَّاسِ','مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ','الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ','مِنَ الْجِنَّةِ وَالنَّاسِ']
  };

  const DEFAULT_PRAYERS = [
    { name: 'الفجر', time: '05:03', iqamah: 20, offset: 0 },
    { name: 'الظهر', time: '11:40', iqamah: 15, offset: 0 },
    { name: 'العصر', time: '14:25', iqamah: 15, offset: 0 },
    { name: 'المغرب', time: '16:46', iqamah: 10, offset: 0 },
    { name: 'العشاء', time: '18:08', iqamah: 15, offset: 0 }
  ];

  const AZKAR_DATA = {
    morning: [['أصبحنا وأصبح الملك لله، والحمد لله', 1],['سبحان الله وبحمده', 100],['اللهم بك أصبحنا وبك أمسينا', 1]],
    evening: [['أمسينا وأمسى الملك لله، والحمد لله', 1],['أعوذ بكلمات الله التامات من شر ما خلق', 3],['اللهم بك أمسينا وبك أصبحنا', 1]],
    after: [['أستغفر الله العظيم', 3],['سبحان الله', 33],['الحمد لله', 33],['الله أكبر', 34]]
  };

  const DUAS = [
    'اللهم إني أسألك علماً نافعاً، ورزقاً طيباً، وعملاً متقبلاً.',
    'ربنا آتنا في الدنيا حسنة وفي الآخرة حسنة وقنا عذاب النار.',
    'اللهم اشف مرضانا وعاف مبتلانا وارحم موتانا.'
  ];

  const STORIES = [
    ['قصة أصحاب الكهف', 'فتية آمنوا بربهم فزادهم الله هدى وحفظهم في كهفهم سنين عدداً.'],
    ['فضل سورة الملك', 'هي المانعة المنجية من عذاب القبر لمن تعاهدها كل ليلة.'],
    ['السكينة بالقرآن', 'ألا بذكر الله تطمئن القلوب، واجعل وردك اليومي بصوت الشيخ الحصري.']
  ];

  const state = JSON.parse(localStorage.getItem('rukn_hussary_pro_v5') || '{}');
  state.currentSurah = state.currentSurah || 1;
  state.fontSize = state.fontSize || 1.5;
  state.theme = state.theme || 'default';
  state.memorizeMode = !!state.memorizeMode;
  state.hideTashkeel = !!state.hideTashkeel;
  state.loopAudio = !!state.loopAudio;
  state.autoNext = state.autoNext !== false;
  state.audioSpeed = state.audioSpeed || 1;
  state.tasbeeh = state.tasbeeh || 0;
  state.tasbeehToday = state.tasbeehToday || {};
  state.doneSurahs = state.doneSurahs || [];
  state.quranCache = state.quranCache || BUILTIN_QURAN;
  state.city = state.city || 'Gaza';
  state.country = state.country || 'Palestine';
  state.prayers = state.prayers || DEFAULT_PRAYERS;
  state.bookmarks = state.bookmarks || [];
  state.notes = state.notes || [];
  state.prayerLog = state.prayerLog || {};
  state.azkarCounts = state.azkarCounts || {};
  state.lastVisit = state.lastVisit || '';
  state.pin = state.pin || '';
  state.preAdhan = state.preAdhan !== false;
  state.preIqamah = state.preIqamah !== false;

  let activeZikrTab = 'morning';
  let sleepTimerId = null;
  let quickIqTimer = null;
  let stopAtEndOfSurah = false;
  let pendingUpdate = false;

  const audioEl = document.getElementById('hussaryAudio');
  const adhanPlayer = new Audio();

  function save() { localStorage.setItem('rukn_hussary_pro_v5', JSON.stringify(state)); }
  function todayKey() { return new Date().toISOString().slice(0, 10); }
  function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg; t.classList.remove('hidden');
    clearTimeout(toast._id); toast._id = setTimeout(() => t.classList.add('hidden'), 2200);
  }
  function updateNetBadge() {
    document.getElementById('netBadge').textContent = navigator.onLine ? 'متصل' : 'أوفلاين';
  }
  function goTab(id) {
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === id));
    document.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.go === id));
  }
  function pad3(n) { return String(n).padStart(3, '0'); }
  function stripDiacritics(str) { return str.replace(/[\u064B-\u065F\u0670]/g, ''); }
  function applyTheme() {
    document.body.classList.remove('theme-dark', 'theme-ivory', 'theme-royal');
    if (state.theme !== 'default') document.body.classList.add(`theme-${state.theme}`);
  }

  async function checkRemoteAppUpdate(manual = false) {
    if (!navigator.onLine) return;
    try {
      const res = await fetch(`${REMOTE_BASE}manifest.json?t=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) return;
      const text = await res.text();
      const prev = localStorage.getItem(VERSION_KEY);
      if (prev && prev !== text) {
        pendingUpdate = true;
        localStorage.setItem(VERSION_KEY, text);
        document.getElementById('updateBanner').classList.remove('hidden');
      } else {
        localStorage.setItem(VERSION_KEY, text);
        if (manual) toast('التطبيق محدث ✓');
      }
    } catch {}
  }

  async function applyUpdateNow() {
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map(k => caches.delete(k)));
    }
    location.reload();
  }

  async function ensureSurahTextSilent(surahId) {
    if (state.quranCache[surahId]) return state.quranCache[surahId];
    if (!navigator.onLine) return null;
    try {
      const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahId}/quran-uthmani`);
      const data = await res.json();
      if (data?.data?.ayahs) {
        state.quranCache[surahId] = data.data.ayahs.map(a => a.text);
        save();
        return state.quranCache[surahId];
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
    document.getElementById('btnToggleMemorize').textContent = state.memorizeMode ? '👁 إظهار' : '🙈 تسميع';

    const verses = await ensureSurahTextSilent(id);
    const box = document.getElementById('mushafText');
    box.style.fontSize = `${state.fontSize}rem`;
    if (!verses) {
      box.innerHTML = `<div class="muted">السورة غير متاحة بدون نت بعد.</div>`;
      document.getElementById('readingProgress').style.width = '0%';
      return;
    }

    const q = filter.trim();
    const rows = verses.map((txt, idx) => ({ num: idx + 1, txt })).filter(item => !q || item.txt.includes(q));
    box.innerHTML = rows.map(item => {
      let body = state.memorizeMode ? '••••••••••' : (state.hideTashkeel ? stripDiacritics(item.txt) : item.txt);
      if (q && !state.memorizeMode) body = body.split(q).join(`<mark class="search-hit">${q}</mark>`);
      return `<span class="ayah-item ${item.num === 1 ? 'tj-madd' : ''}" data-ayah="${item.num}">${body} <span class="ayah-num">﴿${item.num}﴾</span> </span>`;
    }).join('');

    const pct = Math.min(100, Math.round((state.doneSurahs.length / 114) * 100));
    document.getElementById('readingProgress').style.width = `${pct}%`;
  }

  function renderBookmarks() {
    const box = document.getElementById('bookmarksList');
    if (!state.bookmarks.length) { box.innerHTML = '<span class="muted small-note">لا توجد علامات محفوظة</span>'; return; }
    box.innerHTML = state.bookmarks.map((b, i) => {
      const s = SURAHS.find(x => x[0] === b.surah)?.[1] || b.surah;
      return `<button class="bookmark-chip" data-bm-idx="${i}">سورة ${s} • آية ${b.ayah}</button>`;
    }).join('');
  }

  function renderNotes() {
    const box = document.getElementById('notesList');
    const items = state.notes.filter(n => n.surah === state.currentSurah);
    if (!items.length) { box.innerHTML = '<div class="muted small-note">لا توجد ملاحظات على هذه السورة.</div>'; return; }
    box.innerHTML = items.map((n, i) => `
      <div class="list-row"><span>${n.text}</span><button class="btn-outline" data-del-note="${i}">حذف</button></div>
    `).join('');
  }

  function renderAzkar() {
    const hour = new Date().getHours();
    const hint = hour < 12 ? 'الصباح' : (hour >= 15 ? 'المساء' : 'بعد الصلاة');
    const list = AZKAR_DATA[activeZikrTab] || [];
    document.getElementById('azkarContainer').innerHTML =
      `<div class="muted small-note">المقترح الآن حسب الوقت: ${hint}</div>` +
      list.map(([txt, max], idx) => {
        const key = `${activeZikrTab}_${idx}`;
        const done = state.azkarCounts[key] || 0;
        return `<div class="list-row" data-zikr-key="${key}" data-zikr-max="${max}"><span>${txt}</span><strong>${done >= max ? '✓' : `${done}/${max}`}</strong></div>`;
      }).join('');
  }

  function renderDuas() {
    document.getElementById('duasContainer').innerHTML = DUAS.map(d =>
      `<div class="list-row" data-copy-dua="${d}"><span>${d}</span><strong>نسخ</strong></div>`
    ).join('');
  }

  function hussaryUrl(id) { return `audio/hussary/${pad3(id)}.ogg`; }
  function hussaryFallback(id) { return `https://server13.mp3quran.net/husr/${pad3(id)}.mp3`; }

  async function playSurah(surahId) {
    state.currentSurah = surahId; save();
    const meta = SURAHS.find(s => s[0] === surahId) || SURAHS[0];
    document.getElementById('nowPlayingLabel').textContent = `الشيخ الحصري — سورة ${meta[1]}`;
    let src = hussaryUrl(surahId);
    let badge = 'كاش محلي';
    if (!('caches' in window) || !(await caches.match(src))) {
      src = hussaryFallback(surahId);
      badge = 'بث مباشر';
    }
    document.getElementById('audioSourceBadge').textContent = badge;
    audioEl.src = src;
    audioEl.loop = state.loopAudio;
    audioEl.playbackRate = Number(state.audioSpeed || 1);
    audioEl.play().catch(() => toast('اضغط تشغيل مرة أخرى'));

    if ('mediaSession' in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: `سورة ${meta[1]}`,
        artist: 'الشيخ محمود خليل الحصري',
        album: 'مصحف الحصري — ركن'
      });
    }
    renderAudioList(document.getElementById('audioSearchInput').value);
  }

  function stopAllAudio() {
    audioEl.pause(); audioEl.currentTime = 0;
    adhanPlayer.pause(); adhanPlayer.currentTime = 0;
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    clearTimeout(quickIqTimer); clearTimeout(sleepTimerId);
    stopAtEndOfSurah = false;
    document.querySelectorAll('#mushafText .ayah-item.active-ayah').forEach(el => el.classList.remove('active-ayah'));
    toast('تم إيقاف الصوت ⏹');
  }

  function playIqamahOfflineFirst() {
    adhanPlayer.pause(); adhanPlayer.currentTime = 0;
    adhanPlayer.src = 'audio/iqamah.mp3';
    adhanPlayer.play().catch(() => {
      if ('speechSynthesis' in window) {
        const u = new SpeechSynthesisUtterance('قد قامت الصلاة، قد قامت الصلاة');
        u.lang = 'ar-SA'; speechSynthesis.speak(u);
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
    const tKey = todayKey();
    const log = state.prayerLog[tKey] || {};
    const pList = state.prayers || DEFAULT_PRAYERS;
    document.getElementById('prayerGrid').innerHTML = pList.map(p =>
      `<div class="prayer-chip"><strong>${p.name}</strong><div>${p.time}</div><small class="muted">إقامة +${p.iqamah}د (${p.offset >= 0 ? '+' : ''}${p.offset || 0})</small></div>`
    ).join('');
    document.getElementById('prayerStrip').innerHTML = pList.slice(0, 3).map(p =>
      `<div class="prayer-chip"><strong>${p.name}</strong><div>${p.time}</div></div>`
    ).join('');
    document.getElementById('prayerLogRow').innerHTML = pList.map(p =>
      `<button class="btn-outline ${log[p.name] ? 'active' : ''}" data-log-prayer="${p.name}">${log[p.name] ? '✓ ' : ''}${p.name}</button>`
    ).join('');
    document.getElementById('iqamahCustomGrid').innerHTML = pList.map((p, i) => `
      <div class="iqamah-item">
        <label>${p.name} (إقامة/معايرة)</label>
        <input type="number" min="1" max="60" value="${p.iqamah}" data-iq-idx="${i}" />
        <input type="number" min="-30" max="30" value="${p.offset || 0}" data-off-idx="${i}" />
      </div>
    `).join('');

    let total = 0, done = 0;
    for (let d = 0; d < 7; d++) {
      const dt = new Date(Date.now() - d * 86400000).toISOString().slice(0, 10);
      const dayLog = state.prayerLog[dt] || {};
      total += 5;
      done += Object.values(dayLog).filter(Boolean).length;
    }
    document.getElementById('weeklyCommitmentBadge').textContent = `التزام 7 أيام: ${Math.round((done / total) * 100)}%`;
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
      const keys = ['Fajr','Dhuhr','Asr','Maghrib','Isha'];
      const names = ['الفجر','الظهر','العصر','المغرب','العشاء'];
      state.prayers = names.map((name, i) => ({
        name,
        time: t[keys[i]].slice(0, 5),
        iqamah: state.prayers[i]?.iqamah || [20,15,15,10,15][i],
        offset: state.prayers[i]?.offset || 0
      }));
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
    if (state.pin) {
      document.getElementById('pinModal').classList.remove('hidden');
    }
    applyTheme();
    document.getElementById('audioSpeed').value = String(state.audioSpeed);
    document.getElementById('btnAudioLoop').textContent = state.loopAudio ? '🔁 تكرار: تشغيل' : '🔁 تكرار: إيقاف';
    document.getElementById('btnAutoNext').textContent = state.autoNext ? '⏭ تلقائي: تشغيل' : '⏭ تلقائي: إيقاف';
    document.getElementById('chkPreAdhan').checked = state.preAdhan;
    document.getElementById('chkPreIqamah').checked = state.preIqamah;

    const nowStr = new Date().toLocaleString('ar-EG');
    document.getElementById('lastVisitLabel').textContent = state.lastVisit ? `آخر زيارة: ${state.lastVisit}` : '';
    state.lastVisit = nowStr; save();

    const sMeta = SURAHS.find(s => s[0] === state.currentSurah) || SURAHS[0];
    document.getElementById('dailyWirdBox').innerHTML = `سورة ${sMeta[1]} • ${AZKAR_DATA.morning[0][0]} • <button class="btn-outline" id="btnWirdPlay">تشغيل الحصري</button>`;
    document.getElementById('btnWirdPlay').addEventListener('click', () => { goTab('tab-audio'); playSurah(state.currentSurah); });

    updateNetBadge();
    checkRemoteAppUpdate(false);
    window.addEventListener('online', () => { updateNetBadge(); checkRemoteAppUpdate(false); });
    window.addEventListener('offline', updateNetBadge);

    const sel = document.getElementById('surahSelect');
    sel.innerHTML = SURAHS.map(([id, name]) => `<option value="${id}">${id}. سورة ${name}</option>`).join('');
    const juzSel = document.getElementById('juzSelect');
    for (let j = 1; j <= 30; j++) juzSel.innerHTML += `<option value="${j}">الجزء ${j}</option>`;

    document.getElementById('cityInput').value = state.city;
    document.getElementById('countryInput').value = state.country;
    document.getElementById('tasbeehCount').textContent = String(state.tasbeeh);
    document.getElementById('tasbeehStats').textContent = `اليوم: ${state.tasbeehToday[todayKey()] || 0}`;

    const story = STORIES[new Date().getDate() % STORIES.length];
    document.getElementById('dailyStoryTitle').textContent = story[0];
    document.getElementById('dailyStoryBody').textContent = story[1];

    renderBookmarks(); renderMushaf(); renderNotes(); renderAzkar(); renderDuas(); renderAudioList(); renderPrayers(); tickCountdown();
    setInterval(tickCountdown, 1000);

    document.getElementById('btnApplyUpdate').addEventListener('click', applyUpdateNow);
    document.getElementById('btnCheckUpdateNow').addEventListener('click', () => checkRemoteAppUpdate(true));
    document.getElementById('btnSavePin').addEventListener('click', () => {
      state.pin = document.getElementById('pinSetInput').value.trim();
      save(); toast(state.pin ? 'تم حفظ PIN ✓' : 'تم إلغاء PIN');
    });
    document.getElementById('btnUnlockPin').addEventListener('click', () => {
      if (document.getElementById('pinInput').value.trim() === state.pin) {
        document.getElementById('pinModal').classList.add('hidden');
      } else { toast('رمز PIN غير صحيح'); }
    });

    document.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => goTab(b.dataset.go)));
    sel.addEventListener('change', (e) => { state.currentSurah = Number(e.target.value); save(); renderMushaf(); renderNotes(); });
    juzSel.addEventListener('change', (e) => {
      const j = Number(e.target.value);
      if (JUZ_START_SURAHS[j]) { state.currentSurah = JUZ_START_SURAHS[j]; save(); renderMushaf(); renderNotes(); }
    });
    document.getElementById('btnPrevSurah').addEventListener('click', () => { state.currentSurah = Math.max(1, state.currentSurah - 1); save(); renderMushaf(); renderNotes(); });
    document.getElementById('btnNextSurah').addEventListener('click', () => { state.currentSurah = Math.min(114, state.currentSurah + 1); save(); renderMushaf(); renderNotes(); });
    document.getElementById('btnToggleMemorize').addEventListener('click', () => { state.memorizeMode = !state.memorizeMode; save(); renderMushaf(document.getElementById('quranSearchInput').value); });
    document.getElementById('btnToggleTashkeel').addEventListener('click', () => { state.hideTashkeel = !state.hideTashkeel; save(); renderMushaf(document.getElementById('quranSearchInput').value); });
    document.getElementById('quranSearchInput').addEventListener('input', (e) => renderMushaf(e.target.value));
    document.getElementById('btnFontPlus').addEventListener('click', () => { state.fontSize = Math.min(2.4, +(state.fontSize + 0.15).toFixed(2)); save(); renderMushaf(); });
    document.getElementById('btnFontMinus').addEventListener('click', () => { state.fontSize = Math.max(1.1, +(state.fontSize - 0.15).toFixed(2)); save(); renderMushaf(); });

    document.getElementById('mushafText').addEventListener('click', (e) => {
      const el = e.target.closest('[data-ayah]');
      if (!el) return;
      const ayahNum = Number(el.dataset.ayah);
      const verses = state.quranCache[state.currentSurah];
      const txt = verses?.[ayahNum - 1] || '';
      document.getElementById('bigAyahCard').textContent = `${txt} ﴿${ayahNum}﴾`;
      state.bookmarks = [{ surah: state.currentSurah, ayah: ayahNum }, ...state.bookmarks.filter(x => !(x.surah === state.currentSurah && x.ayah === ayahNum))].slice(0, 5);
      save(); renderBookmarks();
      if (state.memorizeMode && txt) el.innerHTML = `${txt} <span class="ayah-num">﴿${ayahNum}﴾</span> `;
      else toast(`تم حفظ العلامة: الآية ${ayahNum}`);
    });
    document.getElementById('bookmarksList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-bm-idx]');
      if (!btn) return;
      const bm = state.bookmarks[Number(btn.dataset.bmIdx)];
      if (!bm) return;
      state.currentSurah = bm.surah; save(); goTab('tab-mushaf'); renderMushaf(); renderNotes();
    });
    document.getElementById('btnJumpBookmark').addEventListener('click', () => {
      const bm = state.bookmarks[0];
      if (!bm) return toast('لا توجد علامة محفوظة');
      state.currentSurah = bm.surah; save(); goTab('tab-mushaf'); renderMushaf(); renderNotes();
    });
    document.getElementById('btnCopyBigAyah').addEventListener('click', () => {
      navigator.clipboard?.writeText(document.getElementById('bigAyahCard').textContent || '').catch(() => {});
      toast('تم النسخ ✓');
    });

    document.getElementById('btnAddNote').addEventListener('click', () => {
      const input = document.getElementById('noteInput');
      const txt = input.value.trim();
      if (!txt) return;
      state.notes.push({ surah: state.currentSurah, text: txt });
      input.value = ''; save(); renderNotes(); toast('تم حفظ الملاحظة ✓');
    });
    document.getElementById('notesList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-del-note]');
      if (!btn) return;
      const surahNotes = state.notes.filter(n => n.surah === state.currentSurah);
      const target = surahNotes[Number(btn.dataset.delNote)];
      state.notes = state.notes.filter(n => n !== target);
      save(); renderNotes();
    });

    document.getElementById('btnPlayCurrentSurah').addEventListener('click', () => { goTab('tab-audio'); playSurah(state.currentSurah); });
    document.getElementById('btnAudioToggle').addEventListener('click', () => audioEl.paused ? playSurah(state.currentSurah) : audioEl.pause());
    document.getElementById('btnAudioStop').addEventListener('click', stopAllAudio);
    document.getElementById('btnAudioLoop').addEventListener('click', (e) => {
      state.loopAudio = !state.loopAudio; audioEl.loop = state.loopAudio;
      e.target.textContent = state.loopAudio ? '🔁 تكرار: تشغيل' : '🔁 تكرار: إيقاف'; save();
    });
    document.getElementById('btnAutoNext').addEventListener('click', (e) => {
      state.autoNext = !state.autoNext;
      e.target.textContent = state.autoNext ? '⏭ تلقائي: تشغيل' : '⏭ تلقائي: إيقاف'; save();
    });
    document.getElementById('audioSpeed').addEventListener('change', (e) => { state.audioSpeed = Number(e.target.value); audioEl.playbackRate = state.audioSpeed; save(); });
    document.getElementById('sleepTimerSelect').addEventListener('change', (e) => {
      clearTimeout(sleepTimerId); stopAtEndOfSurah = false;
      const v = e.target.value;
      if (v === 'end') { stopAtEndOfSurah = true; toast('سيتم الإيقاف بنهاية السورة'); return; }
      const mins = Number(v);
      if (mins > 0) { sleepTimerId = setTimeout(() => { stopAllAudio(); toast('انتهى مؤقت النوم'); }, mins * 60000); toast(`إيقاف بعد ${mins} دقيقة`); }
    });
    audioEl.addEventListener('ended', () => {
      document.querySelectorAll('#mushafText .ayah-item.active-ayah').forEach(el => el.classList.remove('active-ayah'));
      if (stopAtEndOfSurah) { stopAllAudio(); return; }
      if (state.autoNext && !state.loopAudio) playSurah(state.currentSurah < 114 ? state.currentSurah + 1 : 1);
    });
    document.getElementById('audioSearchInput').addEventListener('input', (e) => renderAudioList(e.target.value));
    document.getElementById('audioSurahList').addEventListener('click', (e) => { const row = e.target.closest('[data-play]'); if (row) playSurah(Number(row.dataset.play)); });

    document.getElementById('btnToggleTajweed').addEventListener('click', () => { document.body.classList.toggle('tajweed-on'); document.getElementById('tajweedLegend').classList.toggle('hidden'); });
    document.getElementById('btnCycleTheme').addEventListener('click', () => {
      const order = ['default', 'dark', 'ivory', 'royal'];
      state.theme = order[(order.indexOf(state.theme) + 1) % order.length];
      applyTheme(); save(); toast(`الثيم: ${state.theme}`);
    });
    document.getElementById('btnToggleFocus').addEventListener('click', () => { document.body.classList.add('focus-mode'); document.getElementById('btnExitFocus').classList.remove('hidden'); });
    document.getElementById('btnExitFocus').addEventListener('click', () => { document.body.classList.remove('focus-mode'); document.getElementById('btnExitFocus').classList.add('hidden'); });

    document.getElementById('btnFetchPrayers').addEventListener('click', fetchPrayersByCity);
    document.getElementById('chkPreAdhan').addEventListener('change', (e) => { state.preAdhan = e.target.checked; save(); });
    document.getElementById('chkPreIqamah').addEventListener('change', (e) => { state.preIqamah = e.target.checked; save(); });
    document.getElementById('prayerLogRow').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-log-prayer]');
      if (!btn) return;
      const k = todayKey(); state.prayerLog[k] = state.prayerLog[k] || {};
      const p = btn.dataset.logPrayer; state.prayerLog[k][p] = !state.prayerLog[k][p];
      save(); renderPrayers();
    });
    document.getElementById('iqamahCustomGrid').addEventListener('change', (e) => {
      if (e.target.dataset.iqIdx !== undefined) state.prayers[Number(e.target.dataset.iqIdx)].iqamah = Math.max(1, Number(e.target.value) || 15);
      if (e.target.dataset.offIdx !== undefined) state.prayers[Number(e.target.dataset.offIdx)].offset = Number(e.target.value) || 0;
      save(); renderPrayers();
    });
    document.getElementById('btnTestAdhan').addEventListener('click', playAdhan);
    document.getElementById('btnTestIqamah').addEventListener('click', playIqamahOfflineFirst);
    document.getElementById('btnQuickIqamahNow').addEventListener('click', playIqamahOfflineFirst);
    document.querySelectorAll('[data-iq-min]').forEach(b => b.addEventListener('click', () => {
      const mins = Number(b.dataset.iqMin); clearTimeout(quickIqTimer);
      quickIqTimer = setTimeout(playIqamahOfflineFirst, mins * 60000);
      toast(`⏱ إقامة سريعة بعد ${mins} دقائق`);
    }));
    document.getElementById('btnStopAdhanIqamah').addEventListener('click', stopAllAudio);

    document.querySelectorAll('.zikr-tab').forEach(b => b.addEventListener('click', () => {
      activeZikrTab = b.dataset.zikr;
      document.querySelectorAll('.zikr-tab').forEach(x => x.classList.toggle('active', x === b));
      renderAzkar();
    }));
    document.getElementById('azkarContainer').addEventListener('click', (e) => {
      const row = e.target.closest('[data-zikr-key]');
      if (!row) return;
      const key = row.dataset.zikrKey, max = Number(row.dataset.zikrMax);
      state.azkarCounts[key] = Math.min(max, (state.azkarCounts[key] || 0) + 1);
      save(); renderAzkar();
    });
    document.getElementById('duasContainer').addEventListener('click', (e) => {
      const row = e.target.closest('[data-copy-dua]');
      if (!row) return;
      navigator.clipboard?.writeText(row.dataset.copyDua).catch(() => {});
      toast('تم نسخ الدعاء ✓');
    });

    document.getElementById('btnTasbeehTap').addEventListener('click', () => {
      state.tasbeeh += 1;
      const k = todayKey(); state.tasbeehToday[k] = (state.tasbeehToday[k] || 0) + 1;
      const target = Number(document.getElementById('tasbeehTarget').value) || 100;
      if (state.tasbeehToday[k] % target === 0) toast(`بلغت هدف ${target} ✓`);
      save();
      document.getElementById('tasbeehCount').textContent = String(state.tasbeeh);
      document.getElementById('tasbeehStats').textContent = `اليوم: ${state.tasbeehToday[k]}`;
    });
    document.getElementById('btnTasbeehReset').addEventListener('click', () => { state.tasbeeh = 0; save(); document.getElementById('tasbeehCount').textContent = '0'; });
    document.getElementById('btnCalcKhatmah').addEventListener('click', () => {
      const days = Math.max(1, Number(document.getElementById('khatmahDaysInput').value) || 30);
      const rem = Math.max(0, 114 - state.doneSurahs.length);
      document.getElementById('khatmahDailyPlan').textContent = `لختم المتبقي (${rem} سورة) خلال ${days} يوماً: ~${Math.ceil(rem / days)} سورة يومياً.`;
    });
    document.getElementById('btnMarkSurahDone').addEventListener('click', () => {
      if (!state.doneSurahs.includes(state.currentSurah)) { state.doneSurahs.push(state.currentSurah); save(); renderMushaf(); toast('تم تسجيل السورة ✓'); }
    });
    document.getElementById('btnEnableCompass').addEventListener('click', () => {
      if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
        DeviceOrientationEvent.requestPermission().then(r => toast(r === 'granted' ? 'تم تفعيل البوصلة' : 'تم رفض الإذن')).catch(() => {});
      } else { toast('البوصلة جاهزة على الأجهزة الداعمة'); }
    });
    document.getElementById('btnResetAll').addEventListener('click', () => { localStorage.removeItem('rukn_hussary_pro_v5'); location.reload(); });

    // السحب بالإصبع (Swipe) للتنقل بين السور على الجوال
    const mushafBox = document.getElementById('mushafText');
    let touchStartX = 0;
    let touchStartY = 0;

    mushafBox.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
      touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });

    mushafBox.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].screenX - touchStartX;
      const dy = e.changedTouches[0].screenY - touchStartY;
      if (Math.abs(dx) < 60 || Math.abs(dy) > Math.abs(dx)) return;

      if (dx > 0) {
        if (state.currentSurah < 114) {
          state.currentSurah += 1;
          save(); renderMushaf(); renderNotes();
          toast('السورة التالية ←');
        }
      } else {
        if (state.currentSurah > 1) {
          state.currentSurah -= 1;
          save(); renderMushaf(); renderNotes();
          toast('→ السورة السابقة');
        }
      }
    }, { passive: true });

    // تظليل الآية تلقائياً أثناء قراءة الشيخ الحصري
    function highlightAyahByProgress() {
      const verses = state.quranCache[state.currentSurah];
      if (!verses || !verses.length || !audioEl.duration || isNaN(audioEl.duration)) return;

      const weights = verses.map(v => Math.max(4, v.length));
      const totalWeight = weights.reduce((a, b) => a + b, 0);
      const progress = audioEl.currentTime / audioEl.duration;

      let acc = 0;
      let activeIdx = 0;
      for (let i = 0; i < weights.length; i++) {
        acc += weights[i] / totalWeight;
        if (progress <= acc) {
          activeIdx = i;
          break;
        }
      }

      const activeAyahNum = activeIdx + 1;
      document.querySelectorAll('#mushafText .ayah-item.active-ayah').forEach(el => {
        if (Number(el.dataset.ayah) !== activeAyahNum) el.classList.remove('active-ayah');
      });

      const targetEl = document.querySelector(`#mushafText .ayah-item[data-ayah="${activeAyahNum}"]`);
      if (targetEl && !targetEl.classList.contains('active-ayah')) {
        targetEl.classList.add('active-ayah');
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }

    audioEl.addEventListener('timeupdate', highlightAyahByProgress);

    if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  }
  document.addEventListener('DOMContentLoaded', init);
})();
