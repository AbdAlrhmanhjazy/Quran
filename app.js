(() => {
  'use strict';

  const SURAHS = [
    [1,'الفاتحة',7],[2,'البقرة',286],[3,'آل عمران',200],[4,'النساء',176],[5,'المائدة',120],[6,'الأنعام',165],[7,'الأعراف',206],[8,'الأنفال',75],[9,'التوبة',129],[10,'يونس',109],[11,'هود',123],[12,'يوسف',111],[13,'الرعد',43],[14,'إبراهيم',52],[15,'الحجر',99],[16,'النحل',128],[17,'الإسراء',111],[18,'الكهف',110],[19,'مريم',98],[20,'طه',135],[21,'الأنبياء',112],[22,'الحج',78],[23,'المؤمنون',118],[24,'النور',64],[25,'الفرقان',77],[26,'الشعراء',227],[27,'النمل',93],[28,'القصص',88],[29,'العنكبوت',69],[30,'الروم',60],[31,'لقمان',34],[32,'السجدة',30],[33,'الأحزاب',73],[34,'سبأ',54],[35,'فاطر',45],[36,'يس',83],[37,'الصافات',182],[38,'ص',88],[39,'الزمر',75],[40,'غافر',85],[41,'فصلت',54],[42,'الشورى',53],[43,'الزخرف',89],[44,'الدخان',59],[45,'الجاثية',37],[46,'الأحقاف',35],[47,'محمد',38],[48,'الفتح',29],[49,'الحجرات',18],[50,'ق',45],[51,'الذاريات',60],[52,'الطور',49],[53,'النجم',62],[54,'القمر',55],[55,'الرحمن',78],[56,'الواقعة',96],[57,'الحديد',29],[58,'المجادلة',22],[59,'الحشر',24],[60,'الممتحنة',13],[61,'الصف',14],[62,'الجمعة',11],[63,'المنافقون',11],[64,'التغابن',18],[65,'الطلاق',12],[66,'التحريم',12],[67,'الملك',30],[68,'القلم',52],[69,'الحاقة',52],[70,'المعارج',44],[71,'نوح',28],[72,'الجن',28],[73,'المزمل',20],[74,'المدثر',56],[75,'القيامة',40],[76,'الإنسان',31],[77,'المرسلات',50],[78,'النبأ',40],[79,'النازعات',46],[80,'عبس',42],[81,'التكوير',29],[82,'الانفطار',19],[83,'المطففين',36],[84,'الانشقاق',25],[85,'البروج',22],[86,'الطارق',17],[87,'الأعلى',19],[88,'الغاشية',26],[89,'الفجر',30],[90,'البلد',20],[91,'الشمس',15],[92,'الليل',21],[93,'الضحى',11],[94,'الشرح',8],[95,'التين',8],[96,'العلق',19],[97,'القدر',5],[98,'البينة',8],[99,'الزلزلة',8],[100,'العاديات',11],[101,'القارعة',11],[102,'التكاثر',8],[103,'العصر',3],[104,'الهمزة',9],[105,'الفيل',5],[106,'قريش',4],[107,'الماعون',7],[108,'الكوثر',3],[109,'الكافرون',6],[110,'النصر',3],[111,'المسد',5],[112,'الإخلاص',4],[113,'الفلق',5],[114,'الناس',6]
  ];
  const JUZ_START_SURAHS = {1:1,2:2,3:2,4:3,5:4,6:4,7:5,8:6,9:7,10:8,11:9,12:11,13:12,14:15,15:17,16:18,17:21,18:23,19:25,20:27,21:29,22:33,23:36,24:39,25:41,26:46,27:51,28:58,29:67,30:78};

  const BUILTIN_QURAN = {
    1: ['بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ','الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ','الرَّحْمَٰنِ الرَّحِيمِ','مَالِكِ يَوْمِ الدِّينِ','إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ','اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ','صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ'],
    112: ['قُلْ هُوَ اللَّهُ أَحَدٌ','اللَّهُ الصَّمَدُ','لَمْ يَلِدْ وَلَمْ يُولَدْ','وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ'],
    113: ['قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ','مِنْ شَرِّ مَا خَلَقَ','وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ','وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ','وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ'],
    114: ['قُلْ أَعُوذُ بِرَبِّ النَّاسِ','مَلِكِ النَّاسِ','إِلَٰهِ النَّاسِ','مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ','الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ','مِنَ الْجِنَّةِ وَالنَّاسِ']
  };

  const DEFAULT_PRAYERS = [
    { name: 'الفجر', time: '05:12' },
    { name: 'الشروق', time: '06:45' },
    { name: 'الظهر', time: '11:53' },
    { name: 'العصر', time: '14:40' },
    { name: 'المغرب', time: '16:58' },
    { name: 'العشاء', time: '18:21' }
  ];

  const DEFAULT_TASKS = [
    { id: 't1', title: 'قيام الليل', note: 'بداية الثلث الأخير قبل الفجر' },
    { id: 't2', title: 'الفجر', note: 'وقت الأذان' },
    { id: 't3', title: 'أذكار الاستيقاظ', note: 'بعد الفجر بـ 10 دقائق' },
    { id: 't4', title: 'أذكار الصباح', note: 'بعد الفجر بـ 10 دقائق' },
    { id: 't5', title: 'الضحى', note: '10 الصبح' },
    { id: 't6', title: 'الظهر', note: 'وقت الأذان' },
    { id: 't7', title: 'الواقعة', note: 'بعد الظهر بـ 5 دقائق' },
    { id: 't8', title: 'العصر', note: 'وقت الأذان' },
    { id: 't9', title: 'أذكار المساء', note: 'بعد العصر بـ 10 دقائق' },
    { id: 't10', title: 'المغرب', note: 'وقت الأذان' },
    { id: 't11', title: 'العشاء', note: 'وقت الأذان' },
    { id: 't12', title: 'سورة الملك', note: 'قبل النوم' },
    { id: 't13', title: 'الوتر', note: 'قبل النوم' },
    { id: 't14', title: 'سورة البقرة', note: 'في أي وقت من اليوم' }
  ];

  const STORIES = [
    ['قصة أصحاب الكهف', 'فتية آمنوا بربهم فزادهم الله هدى وحفظهم في كهفهم سنين عدداً.'],
    ['فضل سورة الملك', 'هي المانعة المنجية من عذاب القبر لمن تعاهدها كل ليلة.'],
    ['السكينة بالقرآن', 'ألا بذكر الله تطمئن القلوب، واجعل وردك اليومي بصوت الشيخ الحصري.']
  ];

  const state = JSON.parse(localStorage.getItem('rukn_hussary_v6') || '{}');
  state.currentSurah = state.currentSurah || 1;
  state.fontSize = state.fontSize || 1.55;
  state.theme = state.theme || 'default';
  state.memorizeMode = !!state.memorizeMode;
  state.loopAudio = !!state.loopAudio;
  state.audioSpeed = state.audioSpeed || 1;
  state.quranCache = state.quranCache || BUILTIN_QURAN;
  state.city = state.city || 'Khan Yunis';
  state.country = state.country || 'Palestine';
  state.prayers = state.prayers || DEFAULT_PRAYERS;
  state.bookmarks = state.bookmarks || [];
  state.tasks = state.tasks || DEFAULT_TASKS;
  state.tasksLog = state.tasksLog || {};

  let selectedTaskDate = new Date().toISOString().slice(0, 10);
  const audioEl = document.getElementById('hussaryAudio');
  const adhanPlayer = new Audio();

  function save() { localStorage.setItem('rukn_hussary_v6', JSON.stringify(state)); }
  function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg; t.classList.remove('hidden');
    clearTimeout(toast._id); toast._id = setTimeout(() => t.classList.add('hidden'), 2000);
  }
  function updateNetBadge() {
    document.getElementById('netBadge').textContent = navigator.onLine ? 'متصل' : 'أوفلاين';
  }
  function goTab(id) {
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === id));
    document.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.go === id));
    document.body.classList.toggle('mushaf-active', id === 'tab-mushaf');
  }
  function pad3(n) { return String(n).padStart(3, '0'); }
  function applyTheme() {
    document.body.classList.remove('theme-dark', 'theme-ivory', 'theme-royal');
    if (state.theme !== 'default') document.body.classList.add(`theme-${state.theme}`);
  }

  function to12h(hhmm) {
    const [hStr, mStr] = hhmm.split(':');
    let h = Number(hStr);
    const suffix = h >= 12 ? 'م' : 'ص';
    h = h % 12 || 12;
    return `${h}:${mStr} ${suffix}`;
  }

  function calcLastThird(maghribHHMM, fajrHHMM) {
    const [mh, mm] = maghribHHMM.split(':').map(Number);
    const [fh, fm] = fajrHHMM.split(':').map(Number);
    let mMin = mh * 60 + mm;
    let fMin = fh * 60 + fm;
    if (fMin <= mMin) fMin += 24 * 60;
    const nightDur = fMin - mMin;
    const lastThirdStart = (mMin + Math.round((nightDur * 2) / 3)) % (24 * 60);
    const hh = String(Math.floor(lastThirdStart / 60)).padStart(2, '0');
    const mn = String(lastThirdStart % 60).padStart(2, '0');
    return to12h(`${hh}:${mn}`);
  }

  async function ensureSurahText(surahId) {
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

  async function renderMushaf() {
    const id = state.currentSurah;
    const meta = SURAHS.find(s => s[0] === id) || SURAHS[0];
    document.getElementById('surahSelect').value = String(id);
    document.getElementById('surahMetaLabel').textContent = `سورة ${id} / 114 — ${meta[1]}`;
    const verses = await ensureSurahText(id);
    const box = document.getElementById('mushafText');
    box.style.fontSize = `${state.fontSize}rem`;
    if (!verses) {
      box.innerHTML = `<div class="muted" style="text-align:center;margin-top:40px;">السورة غير متاحة بدون إنترنت حالياً.</div>`;
      return;
    }
    box.innerHTML = verses.map((txt, idx) => {
      const num = idx + 1;
      const body = state.memorizeMode ? '••••••••' : txt;
      return `<span class="ayah-item ${num === 1 ? 'tj-madd' : ''}" data-ayah="${num}">${body} <span class="ayah-num">﴿${num}﴾</span> </span>`;
    }).join('');
  }

  function renderBookmarks() {
    const box = document.getElementById('bookmarksList');
    if (!state.bookmarks.length) { box.innerHTML = '<span class="muted small-note">لا توجد علامات</span>'; return; }
    box.innerHTML = state.bookmarks.map((b, i) => {
      const s = SURAHS.find(x => x[0] === b.surah)?.[1] || b.surah;
      return `<button class="bookmark-chip" data-bm-idx="${i}">سورة ${s} • آية ${b.ayah}</button>`;
    }).join('');
  }

  function renderPrayers() {
    const pList = state.prayers || DEFAULT_PRAYERS;
    document.getElementById('prayerDateLabel').textContent = new Date().toLocaleDateString('ar-EG', { weekday:'long', day:'numeric', month:'long', year:'numeric' });
    document.getElementById('prayerListTable').innerHTML = pList.map(p =>
      `<div class="prayer-row-item"><span>${p.name}</span><strong>${to12h(p.time)}</strong></div>`
    ).join('');
    document.getElementById('prayerStrip').innerHTML = pList.filter(p => ['الفجر','الظهر','المغرب'].includes(p.name)).map(p =>
      `<div class="prayer-chip"><strong>${p.name}</strong><div>${to12h(p.time)}</div></div>`
    ).join('');
    const maghrib = pList.find(p => p.name === 'المغرب')?.time || '16:58';
    const fajr = pList.find(p => p.name === 'الفجر')?.time || '05:12';
    document.getElementById('lastThirdTime').textContent = calcLastThird(maghrib, fajr);
    document.getElementById('lastThirdNote').textContent = `الحساب من مغرب اليوم (${to12h(maghrib)}) حتى فجر الغد (${to12h(fajr)}).`;
    document.getElementById('ltMaghrib').textContent = to12h(maghrib);
    document.getElementById('ltFajr').textContent = to12h(fajr);
    document.getElementById('locationLabel').textContent = `${state.city} • إقامة تلقائية`;
    document.getElementById('nextPrayerName').textContent = pList[0].name;
    document.getElementById('nextPrayerTime').textContent = `الأذان ${to12h(pList[0].time)}`;
  }

  async function fetchPrayersByCity() {
    const city = document.getElementById('cityInput').value.trim() || 'Khan Yunis';
    const country = document.getElementById('countryInput').value.trim() || 'Palestine';
    try {
      const r = await fetch(`https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(city)}&country=${encodeURIComponent(country)}&method=5`);
      const d = await r.json();
      const t = d.data.timings;
      state.city = city; state.country = country;
      state.prayers = [
        { name: 'الفجر', time: t.Fajr.slice(0,5) },
        { name: 'الشروق', time: t.Sunrise.slice(0,5) },
        { name: 'الظهر', time: t.Dhuhr.slice(0,5) },
        { name: 'العصر', time: t.Asr.slice(0,5) },
        { name: 'المغرب', time: t.Maghrib.slice(0,5) },
        { name: 'العشاء', time: t.Isha.slice(0,5) }
      ];
      save(); renderPrayers(); toast('تم تحديث المواقيت ✓');
    } catch { toast('تعذر تحديث المواقيت الآن'); }
  }

  function renderTasks() {
    document.getElementById('tasksDateInput').value = selectedTaskDate;
    const dayLog = state.tasksLog[selectedTaskDate] || {};
    const doneCount = state.tasks.filter(t => dayLog[t.id]).length;
    document.getElementById('tasksCounter').textContent = `${doneCount} من ${state.tasks.length} اليوم`;

    document.getElementById('tasksListBox').innerHTML = state.tasks.map(t => `
      <div class="task-row">
        <div class="task-main" data-toggle-task="${t.id}">
          <input type="checkbox" class="task-check" ${dayLog[t.id] ? 'checked' : ''} />
          <div>
            <strong>${t.title}</strong>
            <div class="muted small-note">${t.note || ''}</div>
          </div>
        </div>
        <div class="task-actions">
          <button class="btn-outline btn-sm" data-edit-task="${t.id}">تعديل</button>
          <button class="btn-danger btn-sm" data-del-task="${t.id}">حذف</button>
        </div>
      </div>
    `).join('');
  }

  function renderTasksStats() {
    let totalChecks = 0, totalPossible = 0;
    for (let i = 0; i < 7; i++) {
      const k = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10);
      const dayLog = state.tasksLog[k] || {};
      totalPossible += state.tasks.length;
      totalChecks += state.tasks.filter(t => dayLog[t.id]).length;
    }
    const pct = totalPossible ? Math.round((totalChecks / totalPossible) * 100) : 0;
    document.getElementById('tasksStatsBox').innerHTML = `
      <div class="list-row"><span>إجمالي المنجز خلال آخر 7 أيام</span><strong>${totalChecks} / ${totalPossible}</strong></div>
      <div class="list-row"><span>نسبة الالتزام الأسبوعية</span><strong>${pct}%</strong></div>
    `;
  }

  async function playSurah(surahId) {
    state.currentSurah = surahId; save();
    const meta = SURAHS.find(s => s[0] === surahId) || SURAHS[0];
    document.getElementById('nowPlayingLabel').textContent = `الشيخ الحصري — سورة ${meta[1]}`;
    const src = `https://server13.mp3quran.net/husr/${pad3(surahId)}.mp3`;
    document.getElementById('audioSourceBadge').textContent = 'تشغيل';
    audioEl.src = src;
    audioEl.loop = state.loopAudio;
    audioEl.playbackRate = Number(state.audioSpeed || 1);
    audioEl.play().catch(() => toast('اضغط تشغيل مرة أخرى'));
    renderAudioList(document.getElementById('audioSearchInput').value);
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

  function playIqamahOfflineFirst() {
    adhanPlayer.pause(); adhanPlayer.currentTime = 0;
    adhanPlayer.src = 'audio/iqamah.mp3';
    adhanPlayer.play().catch(() => toast('ملف الإقامة غير متوفر'));
    toast('⏱ الإقامة');
  }

  function playAdhan() {
    adhanPlayer.pause(); adhanPlayer.currentTime = 0;
    adhanPlayer.src = 'https://www.islamcan.com/audio/adhan/azan1.mp3';
    adhanPlayer.play().catch(() => toast('تعذر تشغيل الأذان'));
  }

  function stopAllAudio() {
    audioEl.pause(); audioEl.currentTime = 0;
    adhanPlayer.pause(); adhanPlayer.currentTime = 0;
    document.querySelectorAll('#mushafText .ayah-item.active-ayah').forEach(el => el.classList.remove('active-ayah'));
    toast('تم إيقاف الصوت ⏹');
  }

  function tickCountdown() {
    const now = new Date();
    document.getElementById('prayerCountdown').textContent =
      `01:${String(59 - now.getMinutes()).padStart(2,'0')}:${String(59 - now.getSeconds()).padStart(2,'0')}`;
  }

  function init() {
    applyTheme(); updateNetBadge();
    window.addEventListener('online', updateNetBadge);
    window.addEventListener('offline', updateNetBadge);

    const sel = document.getElementById('surahSelect');
    sel.innerHTML = SURAHS.map(([id, name]) => `<option value="${id}">${id}. ${name}</option>`).join('');
    const juzSel = document.getElementById('juzSelect');
    for (let j = 1; j <= 30; j++) juzSel.innerHTML += `<option value="${j}">جزء ${j}</option>`;

    document.getElementById('cityInput').value = state.city;
    document.getElementById('countryInput').value = state.country;
    const story = STORIES[new Date().getDate() % STORIES.length];
    document.getElementById('dailyStoryTitle').textContent = story[0];
    document.getElementById('dailyStoryBody').textContent = story[1];

    renderBookmarks(); renderMushaf(); renderAudioList(); renderPrayers(); renderTasks(); tickCountdown();
    setInterval(tickCountdown, 1000);

    document.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => goTab(b.dataset.go)));
    sel.addEventListener('change', (e) => { state.currentSurah = Number(e.target.value); save(); renderMushaf(); });
    juzSel.addEventListener('change', (e) => { const j = Number(e.target.value); if (JUZ_START_SURAHS[j]) { state.currentSurah = JUZ_START_SURAHS[j]; save(); renderMushaf(); } });
    document.getElementById('btnPrevSurah').addEventListener('click', () => { state.currentSurah = Math.max(1, state.currentSurah - 1); save(); renderMushaf(); });
    document.getElementById('btnNextSurah').addEventListener('click', () => { state.currentSurah = Math.min(114, state.currentSurah + 1); save(); renderMushaf(); });
    document.getElementById('btnToggleMemorize').addEventListener('click', () => { state.memorizeMode = !state.memorizeMode; save(); renderMushaf(); });
    document.getElementById('btnFontPlus').addEventListener('click', () => { state.fontSize = Math.min(2.4, +(state.fontSize + 0.15).toFixed(2)); save(); renderMushaf(); });
    document.getElementById('btnFontMinus').addEventListener('click', () => { state.fontSize = Math.max(1.1, +(state.fontSize - 0.15).toFixed(2)); save(); renderMushaf(); });
    document.getElementById('btnPlayCurrentSurah').addEventListener('click', () => { playSurah(state.currentSurah); toast('جاري تلاوة الشيخ الحصري'); });

    document.getElementById('mushafText').addEventListener('click', (e) => {
      const el = e.target.closest('[data-ayah]'); if (!el) return;
      const ayahNum = Number(el.dataset.ayah);
      state.bookmarks = [{ surah: state.currentSurah, ayah: ayahNum }, ...state.bookmarks.filter(x => !(x.surah === state.currentSurah && x.ayah === ayahNum))].slice(0, 5);
      save(); renderBookmarks();
      if (state.memorizeMode && state.quranCache[state.currentSurah]?.[ayahNum-1]) {
        el.innerHTML = `${state.quranCache[state.currentSurah][ayahNum-1]} <span class="ayah-num">﴿${ayahNum}﴾</span> `;
      } else { toast(`تم حفظ العلامة: آية ${ayahNum}`); }
    });
    document.getElementById('bookmarksList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-bm-idx]'); if (!btn) return;
      const bm = state.bookmarks[Number(btn.dataset.bmIdx)]; if (!bm) return;
      state.currentSurah = bm.surah; save(); goTab('tab-mushaf'); renderMushaf();
    });
    document.getElementById('btnJumpBookmark').addEventListener('click', () => {
      const bm = state.bookmarks[0]; if (!bm) return toast('لا توجد علامة');
      state.currentSurah = bm.surah; save(); goTab('tab-mushaf'); renderMushaf();
    });

    // Swipe right/left on Mushaf
    const mushafBox = document.getElementById('mushafText');
    let tx = 0, ty = 0;
    mushafBox.addEventListener('touchstart', (e) => { tx = e.changedTouches[0].screenX; ty = e.changedTouches[0].screenY; }, { passive: true });
    mushafBox.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].screenX - tx, dy = e.changedTouches[0].screenY - ty;
      if (Math.abs(dx) < 60 || Math.abs(dy) > Math.abs(dx)) return;
      if (dx > 0 && state.currentSurah < 114) { state.currentSurah++; save(); renderMushaf(); toast('السورة التالية ←'); }
      else if (dx < 0 && state.currentSurah > 1) { state.currentSurah--; save(); renderMushaf(); toast('→ السورة السابقة'); }
    }, { passive: true });

    // Highlight active ayah while Hussary recites
    audioEl.addEventListener('timeupdate', () => {
      const verses = state.quranCache[state.currentSurah];
      if (!verses || !verses.length || !audioEl.duration || isNaN(audioEl.duration)) return;
      const weights = verses.map(v => Math.max(4, v.length));
      const total = weights.reduce((a, b) => a + b, 0);
      const prog = audioEl.currentTime / audioEl.duration;
      let acc = 0, idx = 0;
      for (let i = 0; i < weights.length; i++) { acc += weights[i] / total; if (prog <= acc) { idx = i; break; } }
      const n = idx + 1;
      document.querySelectorAll('#mushafText .ayah-item.active-ayah').forEach(el => { if (Number(el.dataset.ayah) !== n) el.classList.remove('active-ayah'); });
      const target = document.querySelector(`#mushafText .ayah-item[data-ayah="${n}"]`);
      if (target && !target.classList.contains('active-ayah')) { target.classList.add('active-ayah'); target.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    });

    document.getElementById('btnAudioToggle').addEventListener('click', () => audioEl.paused ? playSurah(state.currentSurah) : audioEl.pause());
    document.getElementById('btnAudioStop').addEventListener('click', stopAllAudio);
    document.getElementById('btnAudioLoop').addEventListener('click', (e) => { state.loopAudio = !state.loopAudio; audioEl.loop = state.loopAudio; e.target.textContent = state.loopAudio ? '🔁 تكرار ✓' : '🔁 تكرار'; save(); });
    document.getElementById('audioSpeed').addEventListener('change', (e) => { state.audioSpeed = Number(e.target.value); audioEl.playbackRate = state.audioSpeed; save(); });
    document.getElementById('audioSearchInput').addEventListener('input', (e) => renderAudioList(e.target.value));
    document.getElementById('audioSurahList').addEventListener('click', (e) => { const r = e.target.closest('[data-play]'); if (r) playSurah(Number(r.dataset.play)); });

    document.getElementById('btnToggleTajweed').addEventListener('click', () => document.body.classList.toggle('tajweed-on'));
    document.getElementById('btnCycleTheme').addEventListener('click', () => {
      const order = ['default','dark','ivory','royal'];
      state.theme = order[(order.indexOf(state.theme)+1)%order.length]; applyTheme(); save();
    });
    document.getElementById('btnToggleFocus').addEventListener('click', () => { document.body.classList.add('focus-mode'); document.getElementById('btnExitFocus').classList.remove('hidden'); });
    document.getElementById('btnExitFocus').addEventListener('click', () => { document.body.classList.remove('focus-mode'); document.getElementById('btnExitFocus').classList.add('hidden'); });

    document.getElementById('btnFetchPrayers').addEventListener('click', fetchPrayersByCity);
    document.getElementById('btnTestAdhan').addEventListener('click', playAdhan);
    document.getElementById('btnTestIqamah').addEventListener('click', playIqamahOfflineFirst);
    document.getElementById('btnStopAdhanIqamah').addEventListener('click', stopAllAudio);

    // Tasks (إنجازاتي)
    document.getElementById('tasksDateInput').addEventListener('change', (e) => { selectedTaskDate = e.target.value || selectedTaskDate; renderTasks(); });
    document.getElementById('btnTasksJumpToday').addEventListener('click', () => { selectedTaskDate = new Date().toISOString().slice(0,10); renderTasks(); });
    document.getElementById('btnTasksViewToday').addEventListener('click', () => {
      document.getElementById('tasksListBox').classList.remove('hidden');
      document.getElementById('tasksTodayControls').classList.remove('hidden');
      document.getElementById('tasksStatsBox').classList.add('hidden');
      document.getElementById('btnTasksViewToday').className = 'btn-gold';
      document.getElementById('btnTasksViewStats').className = 'btn-outline';
    });
    document.getElementById('btnTasksViewStats').addEventListener('click', () => {
      document.getElementById('tasksListBox').classList.add('hidden');
      document.getElementById('tasksTodayControls').classList.add('hidden');
      document.getElementById('tasksStatsBox').classList.remove('hidden');
      document.getElementById('btnTasksViewToday').className = 'btn-outline';
      document.getElementById('btnTasksViewStats').className = 'btn-gold';
      renderTasksStats();
    });
    document.getElementById('tasksListBox').addEventListener('click', (e) => {
      const toggle = e.target.closest('[data-toggle-task]');
      const edit = e.target.closest('[data-edit-task]');
      const del = e.target.closest('[data-del-task]');
      if (toggle) {
        const id = toggle.dataset.toggleTask;
        state.tasksLog[selectedTaskDate] = state.tasksLog[selectedTaskDate] || {};
        state.tasksLog[selectedTaskDate][id] = !state.tasksLog[selectedTaskDate][id];
        save(); renderTasks();
      } else if (edit) {
        const t = state.tasks.find(x => x.id === edit.dataset.editTask);
        if (!t) return;
        const nt = prompt('تعديل الاسم:', t.title);
        if (nt && nt.trim()) { t.title = nt.trim(); save(); renderTasks(); }
      } else if (del) {
        state.tasks = state.tasks.filter(x => x.id !== del.dataset.delTask);
        save(); renderTasks(); toast('تم الحذف');
      }
    });
    document.getElementById('btnAddTask').addEventListener('click', () => {
      const title = document.getElementById('newTaskTitle').value.trim();
      const note = document.getElementById('newTaskNote').value.trim();
      if (!title) return;
      state.tasks.push({ id: 't' + Date.now(), title, note });
      document.getElementById('newTaskTitle').value = '';
      document.getElementById('newTaskNote').value = '';
      save(); renderTasks(); toast('تمت الإضافة ✓');
    });

    if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  }
  document.addEventListener('DOMContentLoaded', init);
})();
