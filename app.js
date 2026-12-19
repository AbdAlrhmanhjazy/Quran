(() => {
  'use strict';

  const OFFICIAL_GAZA_RAJAB_1448 = {"2026-12-10": {"fajr1": "04:27", "fajr": "04:57", "sunrise": "06:31", "dhuhr": "11:35", "asr": "14:22", "maghrib": "16:43", "isha": "18:04"}, "2026-12-11": {"fajr1": "04:27", "fajr": "04:57", "sunrise": "06:31", "dhuhr": "11:36", "asr": "14:22", "maghrib": "16:43", "isha": "18:05"}, "2026-12-12": {"fajr1": "04:28", "fajr": "04:58", "sunrise": "06:32", "dhuhr": "11:36", "asr": "14:22", "maghrib": "16:43", "isha": "18:05"}, "2026-12-13": {"fajr1": "04:29", "fajr": "04:59", "sunrise": "06:33", "dhuhr": "11:37", "asr": "14:22", "maghrib": "16:44", "isha": "18:05"}, "2026-12-14": {"fajr1": "04:30", "fajr": "05:00", "sunrise": "06:34", "dhuhr": "11:37", "asr": "14:23", "maghrib": "16:44", "isha": "18:05"}, "2026-12-15": {"fajr1": "04:30", "fajr": "05:00", "sunrise": "06:34", "dhuhr": "11:38", "asr": "14:23", "maghrib": "16:44", "isha": "18:06"}, "2026-12-16": {"fajr1": "04:31", "fajr": "05:01", "sunrise": "06:35", "dhuhr": "11:38", "asr": "14:23", "maghrib": "16:44", "isha": "18:06"}, "2026-12-17": {"fajr1": "04:31", "fajr": "05:01", "sunrise": "06:36", "dhuhr": "11:38", "asr": "14:23", "maghrib": "16:44", "isha": "18:06"}, "2026-12-18": {"fajr1": "04:32", "fajr": "05:02", "sunrise": "06:36", "dhuhr": "11:39", "asr": "14:24", "maghrib": "16:45", "isha": "18:07"}, "2026-12-19": {"fajr1": "04:32", "fajr": "05:02", "sunrise": "06:36", "dhuhr": "11:40", "asr": "14:25", "maghrib": "16:46", "isha": "18:08"}, "2026-12-20": {"fajr1": "04:33", "fajr": "05:03", "sunrise": "06:37", "dhuhr": "11:40", "asr": "14:25", "maghrib": "16:46", "isha": "18:08"}, "2026-12-21": {"fajr1": "04:33", "fajr": "05:03", "sunrise": "06:37", "dhuhr": "11:40", "asr": "14:25", "maghrib": "16:46", "isha": "18:08"}, "2026-12-22": {"fajr1": "04:33", "fajr": "05:03", "sunrise": "06:37", "dhuhr": "11:41", "asr": "14:26", "maghrib": "16:47", "isha": "18:09"}, "2026-12-23": {"fajr1": "04:34", "fajr": "05:04", "sunrise": "06:38", "dhuhr": "11:41", "asr": "14:27", "maghrib": "16:48", "isha": "18:10"}, "2026-12-24": {"fajr1": "04:34", "fajr": "05:04", "sunrise": "06:38", "dhuhr": "11:42", "asr": "14:27", "maghrib": "16:48", "isha": "18:10"}, "2026-12-25": {"fajr1": "04:34", "fajr": "05:04", "sunrise": "06:38", "dhuhr": "11:42", "asr": "14:27", "maghrib": "16:48", "isha": "18:10"}, "2026-12-26": {"fajr1": "04:35", "fajr": "05:05", "sunrise": "06:39", "dhuhr": "11:42", "asr": "14:28", "maghrib": "16:49", "isha": "18:11"}, "2026-12-27": {"fajr1": "04:35", "fajr": "05:05", "sunrise": "06:39", "dhuhr": "11:43", "asr": "14:29", "maghrib": "16:50", "isha": "18:12"}, "2026-12-28": {"fajr1": "04:35", "fajr": "05:05", "sunrise": "06:39", "dhuhr": "11:43", "asr": "14:29", "maghrib": "16:50", "isha": "18:12"}, "2026-12-29": {"fajr1": "04:36", "fajr": "05:06", "sunrise": "06:40", "dhuhr": "11:44", "asr": "14:29", "maghrib": "16:50", "isha": "18:12"}, "2026-12-30": {"fajr1": "04:36", "fajr": "05:06", "sunrise": "06:40", "dhuhr": "11:44", "asr": "14:30", "maghrib": "16:51", "isha": "18:13"}, "2026-12-31": {"fajr1": "04:37", "fajr": "05:07", "sunrise": "06:41", "dhuhr": "11:45", "asr": "14:31", "maghrib": "16:52", "isha": "18:14"}, "2027-01-01": {"fajr1": "04:37", "fajr": "05:07", "sunrise": "06:41", "dhuhr": "11:45", "asr": "14:31", "maghrib": "16:52", "isha": "18:14"}, "2027-01-02": {"fajr1": "04:37", "fajr": "05:07", "sunrise": "06:41", "dhuhr": "11:45", "asr": "14:32", "maghrib": "16:53", "isha": "18:15"}, "2027-01-03": {"fajr1": "04:37", "fajr": "05:07", "sunrise": "06:41", "dhuhr": "11:46", "asr": "14:32", "maghrib": "16:54", "isha": "18:15"}, "2027-01-04": {"fajr1": "04:37", "fajr": "05:07", "sunrise": "06:41", "dhuhr": "11:46", "asr": "14:33", "maghrib": "16:55", "isha": "18:16"}, "2027-01-05": {"fajr1": "04:38", "fajr": "05:08", "sunrise": "06:41", "dhuhr": "11:47", "asr": "14:34", "maghrib": "16:55", "isha": "18:17"}, "2027-01-06": {"fajr1": "04:38", "fajr": "05:08", "sunrise": "06:41", "dhuhr": "11:47", "asr": "14:35", "maghrib": "16:56", "isha": "18:17"}, "2027-01-07": {"fajr1": "04:38", "fajr": "05:08", "sunrise": "06:41", "dhuhr": "11:48", "asr": "14:35", "maghrib": "16:57", "isha": "18:18"}, "2027-01-08": {"fajr1": "04:38", "fajr": "05:08", "sunrise": "06:41", "dhuhr": "11:48", "asr": "14:36", "maghrib": "16:58", "isha": "18:19"}};

  const SURAHS = [
    [1,'الفاتحة',7],[2,'البقرة',286],[3,'آل عمران',200],[4,'النساء',176],[5,'المائدة',120],[6,'الأنعام',165],[7,'الأعراف',206],[8,'الأنفال',75],[9,'التوبة',129],[10,'يونس',109],[11,'هود',123],[12,'يوسف',111],[13,'الرعد',43],[14,'إبراهيم',52],[15,'الحجر',99],[16,'النحل',128],[17,'الإسراء',111],[18,'الكهف',110],[19,'مريم',98],[20,'طه',135],[21,'الأنبياء',112],[22,'الحج',78],[23,'المؤمنون',118],[24,'النور',64],[25,'الفرقان',77],[26,'الشعراء',227],[27,'النمل',93],[28,'القصص',88],[29,'العنكبوت',69],[30,'الروم',60],[31,'لقمان',34],[32,'السجدة',30],[33,'الأحزاب',73],[34,'سبأ',54],[35,'فاطر',45],[36,'يس',83],[37,'الصافات',182],[38,'ص',88],[39,'الزمر',75],[40,'غافر',85],[41,'فصلت',54],[42,'الشورى',53],[43,'الزخرف',89],[44,'الدخان',59],[45,'الجاثية',37],[46,'الأحقاف',35],[47,'محمد',38],[48,'الفتح',29],[49,'الحجرات',18],[50,'ق',45],[51,'الذاريات',60],[52,'الطور',49],[53,'النجم',62],[54,'القمر',55],[55,'الرحمن',78],[56,'الواقعة',96],[57,'الحديد',29],[58,'المجادلة',22],[59,'الحشر',24],[60,'الممتحنة',13],[61,'الصف',14],[62,'الجمعة',11],[63,'المنافقون',11],[64,'التغابن',18],[65,'الطلاق',12],[66,'التحريم',12],[67,'الملك',30],[68,'القلم',52],[69,'الحاقة',52],[70,'المعارج',44],[71,'نوح',28],[72,'الجن',28],[73,'المزمل',20],[74,'المدثر',56],[75,'القيامة',40],[76,'الإنسان',31],[77,'المرسلات',50],[78,'النبأ',40],[79,'النازعات',46],[80,'عبس',42],[81,'التكوير',29],[82,'الانفطار',19],[83,'المطففين',36],[84,'الانشقاق',25],[85,'البروج',22],[86,'الطارق',17],[87,'الأعلى',19],[88,'الغاشية',26],[89,'الفجر',30],[90,'البلد',20],[91,'الشمس',15],[92,'الليل',21],[93,'الضحى',11],[94,'الشرح',8],[95,'التين',8],[96,'العلق',19],[97,'القدر',5],[98,'البينة',8],[99,'الزلزلة',8],[100,'العاديات',11],[101,'القارعة',11],[102,'التكاثر',8],[103,'العصر',3],[104,'الهمزة',9],[105,'الفيل',5],[106,'قريش',4],[107,'الماعون',7],[108,'الكوثر',3],[109,'الكافرون',6],[110,'النصر',3],[111,'المسد',5],[112,'الإخلاص',4],[113,'الفلق',5],[114,'الناس',6]
  ];
  const JUZ_START_PAGES = {1:1,2:22,3:42,4:62,5:82,6:102,7:121,8:142,9:162,10:182,11:201,12:222,13:242,14:262,15:282,16:302,17:322,18:342,19:362,20:382,21:402,22:422,23:442,24:462,25:482,26:502,27:522,28:542,29:562,30:582};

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

  function todayLocalISO() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  }

  function getOfficialTodayPrayers() {
    const key = todayLocalISO();
    const row = OFFICIAL_GAZA_RAJAB_1448[key] || OFFICIAL_GAZA_RAJAB_1448['2026-12-19'];
    return [
      { name: 'الفجر', time: row.fajr },
      { name: 'الشروق', time: row.sunrise },
      { name: 'الظهر', time: row.dhuhr },
      { name: 'العصر', time: row.asr },
      { name: 'المغرب', time: row.maghrib },
      { name: 'العشاء', time: row.isha }
    ];
  }

  const state = JSON.parse(localStorage.getItem('rukn_hussary_v8') || '{}');
  state.currentSurah = state.currentSurah || 1;
  state.currentPage = state.currentPage || 1;
  state.fontSize = state.fontSize || 1.6;
  state.theme = state.theme || 'default';
  state.memorizeMode = !!state.memorizeMode;
  state.loopAudio = !!state.loopAudio;
  state.audioSpeed = state.audioSpeed || 1;
  state.quranCache = state.quranCache || {};
  state.tafsirCache = state.tafsirCache || {};
  state.city = state.city || 'Khan Yunis';
  state.country = state.country || 'Palestine';
  state.prayers = getOfficialTodayPrayers();
  state.bookmarks = state.bookmarks || [];
  state.tasks = state.tasks || DEFAULT_TASKS;
  state.tasksLog = state.tasksLog || {};

  let fullQuranData = null;
  let pagesMap = {};
  let selectedAyah = { surah: 1, ayah: 1, text: '' };
  let selectedTaskDate = todayLocalISO();
  const audioEl = document.getElementById('hussaryAudio');
  const adhanPlayer = new Audio();

  function save() { localStorage.setItem('rukn_hussary_v8', JSON.stringify(state)); }
  function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg; t.classList.remove('hidden');
    clearTimeout(toast._id); toast._id = setTimeout(() => t.classList.add('hidden'), 2100);
  }
  function hapticLight() {
    if (window.Capacitor?.Plugins?.Haptics) window.Capacitor.Plugins.Haptics.impact({ style: 'LIGHT' }).catch(() => {});
    else if (navigator.vibrate) navigator.vibrate(20);
  }
  function pad3(n) { return String(n).padStart(3, '0'); }
  function goTab(id) {
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === id));
    document.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.go === id));
    document.body.classList.toggle('mushaf-active', id === 'tab-mushaf');
  }
  function applyTheme() {
    document.body.classList.remove('theme-dark', 'theme-ivory', 'theme-royal');
    if (state.theme !== 'default') document.body.classList.add(`theme-${state.theme}`);
  }
  function to12h(hhmm) {
    const [hStr, mStr] = hhmm.split(':'); let h = Number(hStr);
    const suf = h >= 12 ? 'م' : 'ص'; h = h % 12 || 12;
    return `${h}:${mStr} ${suf}`;
  }
  function calcLastThird(mStr, fStr) {
    const [mh, mm] = mStr.split(':').map(Number); const [fh, fm] = fStr.split(':').map(Number);
    let m = mh * 60 + mm, f = fh * 60 + fm; if (f <= m) f += 1440;
    const start = (m + Math.round(((f - m) * 2) / 3)) % 1440;
    return to12h(`${String(Math.floor(start / 60)).padStart(2,'0')}:${String(start % 60).padStart(2,'0')}`);
  }

  function stripTashkeel(str) {
    return str.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي');
  }

  function getNextPrayerInfo(pList) {
    const now = new Date();
    const nowSec = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
    const prayers = pList.filter(p => p.name !== 'الشروق');
    for (const p of prayers) {
      const [h, m] = p.time.split(':').map(Number);
      const pSec = h * 3600 + m * 60;
      if (pSec > nowSec) return { prayer: p, diffSec: pSec - nowSec };
    }
    const fajr = prayers[0];
    const [fh, fm] = fajr.time.split(':').map(Number);
    return { prayer: fajr, diffSec: (24 * 3600 + fh * 3600 + fm * 60) - nowSec };
  }

  function updateNextPrayerAndCountdown() {
    const pList = state.prayers;
    const { prayer, diffSec } = getNextPrayerInfo(pList);
    const hh = String(Math.floor(diffSec / 3600)).padStart(2, '0');
    const mm = String(Math.floor((diffSec % 3600) / 60)).padStart(2, '0');
    const ss = String(diffSec % 60).padStart(2, '0');
    document.getElementById('nextPrayerName').textContent = prayer.name;
    document.getElementById('nextPrayerTime').textContent = `الأذان ${to12h(prayer.time)}`;
    document.getElementById('prayerCountdown').textContent = `${hh}:${mm}:${ss}`;
  }

  function buildPagesMap() {
    pagesMap = {};
    if (!fullQuranData) return;
    for (const s of fullQuranData) {
      for (const a of s.ayahs) {
        const p = a.page || 1;
        if (!pagesMap[p]) pagesMap[p] = [];
        pagesMap[p].push({
          surah: s.number,
          surahName: s.name.replace('سُورَةُ ', ''),
          ayah: a.numberInSurah,
          text: a.text,
          juz: a.juz
        });
      }
    }
  }

  async function loadBundledFullQuran() {
    try {
      const res = await fetch('data/quran-full.json');
      if (!res.ok) return;
      const json = await res.json();
      if (json?.data?.surahs?.length === 114) {
        fullQuranData = json.data.surahs;
        fullQuranData.forEach(s => { state.quranCache[s.number] = s.ayahs.map(a => a.text); });
        buildPagesMap();
      }
    } catch {}
  }

  async function loadBundledFullTafsir() {
    try {
      const res = await fetch('data/tafsir-muyassar.json');
      if (!res.ok) return;
      const json = await res.json();
      if (json?.data?.surahs?.length === 114) {
        json.data.surahs.forEach(s => {
          s.ayahs.forEach(a => {
            state.tafsirCache[`${s.number}:${a.numberInSurah}`] = a.text;
          });
        });
      }
    } catch {}
  }

  function renderMushaf(highlightQuery = '') {
    const p = Math.min(604, Math.max(1, Number(state.currentPage) || 1));
    state.currentPage = p;
    const box = document.getElementById('mushafText');
    box.style.fontSize = `${state.fontSize}rem`;
    const items = pagesMap[p];
    if (!items || !items.length) {
      box.innerHTML = '<div class="muted" style="text-align:center;margin-top:40px;">جاري تحميل صفحات المصحف الكامل (1-604)...</div>';
      return;
    }
    const first = items[0];
    state.currentSurah = first.surah;
    document.getElementById('surahSelect').value = String(first.surah);
    document.getElementById('surahMetaLabel').textContent = `صفحة ${p} / 604 — الجزء ${first.juz}`;
    document.getElementById('mushafHeaderInfo').textContent = `${first.surahName} • صفحة ${p}`;

    let html = '';
    const q = highlightQuery.trim();
    const qNorm = stripTashkeel(q);
    for (const item of items) {
      if (item.ayah === 1) {
        html += `<div class="page-surah-banner">سورة ${item.surahName}</div>`;
        if (item.surah !== 1 && item.surah !== 9) html += `<div class="page-bismillah">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>`;
      }
      let body = state.memorizeMode ? '••••••••' : item.text;
      if (q && !state.memorizeMode) {
        if (body.includes(q)) {
          body = body.split(q).join(`<mark class="search-hit">${q}</mark>`);
        } else if (qNorm && stripTashkeel(body).includes(qNorm)) {
          body = `<mark class="search-hit">${body}</mark>`;
        }
      }
      html += `<span class="ayah-item" data-surah="${item.surah}" data-ayah="${item.ayah}">${body} <span class="ayah-num">﴿${item.ayah}﴾</span> </span>`;
    }
    box.innerHTML = html;
    box.scrollTop = 0;
  }

  function goToSurahPage(surahId) {
    if (!fullQuranData) return;
    const s = fullQuranData.find(x => x.number === surahId);
    if (s?.ayahs[0]?.page) { state.currentPage = s.ayahs[0].page; save(); renderMushaf(); }
  }

  async function fetchTafsirForSelected() {
    const key = `${selectedAyah.surah}:${selectedAyah.ayah}`;
    const box = document.getElementById('ayahTafsirBox');
    if (state.tafsirCache[key]) { box.textContent = state.tafsirCache[key]; return; }
    box.textContent = 'جاري جلب التفسير الميسّر...';
    try {
      const r = await fetch(`https://api.alquran.cloud/v1/ayah/${key}/ar.muyassar`);
      const txt = (await r.json())?.data?.text || 'تعذر جلب التفسير.';
      state.tafsirCache[key] = txt; save(); box.textContent = txt;
    } catch { box.textContent = 'يلزم إنترنت لجلب التفسير لأول مرة ثم يُحفظ أوفلاين.'; }
  }

  function shareAyahAsImage() {
    const canvas = document.getElementById('shareCanvas');
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#0d4b37'; ctx.fillRect(0, 0, 1080, 1080);
    ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 18; ctx.strokeRect(48, 48, 984, 984);
    ctx.fillStyle = '#f7f3e8'; ctx.textAlign = 'center'; ctx.direction = 'rtl';
    ctx.font = 'bold 46px "AmiriQuranOffline", "Traditional Arabic", serif';
    const words = selectedAyah.text.split(' '); let line = '', y = 360;
    for (const w of words) {
      const t = line + w + ' ';
      if (ctx.measureText(t).width > 820) { ctx.fillText(line, 540, y); line = w + ' '; y += 84; }
      else line = t;
    }
    ctx.fillText(line, 540, y);
    const sName = SURAHS.find(s => s[0] === selectedAyah.surah)?.[1] || '';
    ctx.fillStyle = '#d4af37'; ctx.font = 'bold 38px sans-serif';
    ctx.fillText(`سورة ${sName} — آية ${selectedAyah.ayah}`, 540, 880);
    ctx.fillStyle = 'rgba(247,243,232,0.7)'; ctx.font = '28px sans-serif';
    ctx.fillText('مصحف الحصري — ركن', 540, 950);
    canvas.toBlob(blob => {
      if (!blob) return;
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
      a.download = `ayah-${selectedAyah.surah}-${selectedAyah.ayah}.png`; a.click();
      toast('تم حفظ بطاقة الآية كصورة ✓');
    });
  }

  function doGlobalSearch() {
    const rawQ = document.getElementById('globalSearchInput').value.trim();
    const resBox = document.getElementById('globalSearchResults');
    const countBox = document.getElementById('globalSearchCount');
    if (rawQ.length < 2) { countBox.textContent = 'اكتب حرفين على الأقل'; return; }

    const q = stripTashkeel(rawQ);
    const hits = [];
    for (const p of Object.keys(pagesMap)) {
      for (const item of pagesMap[p]) {
        if (stripTashkeel(item.text).includes(q) && hits.length < 60) {
          hits.push({ page: Number(p), surah: item.surah, name: item.surahName, ayah: item.ayah, text: item.text });
        }
      }
    }
    countBox.textContent = `عدد النتائج: ${hits.length}`;
    resBox.innerHTML = hits.map(h =>
      `<div class="list-row" data-jump-page="${h.page}" data-jump-q="${rawQ}"><div><strong>${h.name} (آية ${h.ayah}) — صفحة ${h.page}</strong><div class="muted small-note">${h.text.slice(0,90)}...</div></div></div>`
    ).join('') || '<div class="muted">لا توجد نتائج.</div>';
  }

  function renderBookmarks() {
    const box = document.getElementById('bookmarksList');
    if (!state.bookmarks.length) { box.innerHTML = '<span class="muted small-note">لا توجد علامات</span>'; return; }
    box.innerHTML = state.bookmarks.map((b, i) => `<button class="bookmark-chip" data-bm-idx="${i}">صفحة ${b.page || 1} • آية ${b.ayah}</button>`).join('');
  }

  function renderPrayers() {
    const pList = state.prayers;
    document.getElementById('prayerDateLabel').textContent = new Date().toLocaleDateString('ar-EG', { weekday:'long', day:'numeric', month:'long', year:'numeric' });
    document.getElementById('prayerListTable').innerHTML = pList.map(p => `<div class="prayer-row-item"><span>${p.name}</span><strong>${to12h(p.time)}</strong></div>`).join('');
    document.getElementById('prayerStrip').innerHTML = pList.filter(p => ['الفجر','الظهر','المغرب'].includes(p.name)).map(p => `<div class="prayer-chip"><strong>${p.name}</strong><div>${to12h(p.time)}</div></div>`).join('');
    const mg = pList.find(p=>p.name==='المغرب')?.time||'16:46', fj = pList.find(p=>p.name==='الفجر')?.time||'05:02';
    document.getElementById('lastThirdTime').textContent = calcLastThird(mg, fj);
    document.getElementById('lastThirdNote').textContent = `الحساب من مغرب اليوم (${to12h(mg)}) حتى فجر الغد (${to12h(fj)}).`;
    document.getElementById('ltMaghrib').textContent = to12h(mg);
    document.getElementById('ltFajr').textContent = to12h(fj);
    updateNextPrayerAndCountdown();
  }

  function renderTasks() {
    document.getElementById('tasksDateInput').value = selectedTaskDate;
    const log = state.tasksLog[selectedTaskDate] || {};
    document.getElementById('tasksCounter').textContent = `${state.tasks.filter(t=>log[t.id]).length} من ${state.tasks.length} اليوم`;
    document.getElementById('tasksListBox').innerHTML = state.tasks.map(t => `
      <div class="task-row">
        <div class="task-main" data-toggle-task="${t.id}">
          <input type="checkbox" class="task-check" ${log[t.id]?'checked':''} />
          <div><strong>${t.title}</strong><div class="muted small-note">${t.note||''}</div></div>
        </div>
        <div class="task-actions">
          <button class="btn-outline btn-sm" data-edit-task="${t.id}">تعديل</button>
          <button class="btn-danger btn-sm" data-del-task="${t.id}">حذف</button>
        </div>
      </div>`).join('');
  }

  function playSurah(surahId, seekRatio = null) {
    state.currentSurah = surahId; save();
    const meta = SURAHS.find(s=>s[0]===surahId)||SURAHS[0];
    document.getElementById('nowPlayingLabel').textContent = `الشيخ الحصري — سورة ${meta[1]}`;
    audioEl.src = `audio/husr/${pad3(surahId)}.mp3`;
    audioEl.loop = state.loopAudio;
    audioEl.playbackRate = Number(state.audioSpeed||1);
    audioEl.onloadedmetadata = () => { if (seekRatio !== null && audioEl.duration) audioEl.currentTime = audioEl.duration * seekRatio; };
    audioEl.play().catch(() => toast('اضغط تشغيل مرة أخرى'));
    if ('mediaSession' in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({ title: `سورة ${meta[1]}`, artist: 'الشيخ محمود خليل الحصري', album: 'مصحف الحصري — ركن' });
    }
    renderAudioList(document.getElementById('audioSearchInput').value);
  }

  function renderAudioList(filter='') {
    const q = filter.trim();
    document.getElementById('audioSurahList').innerHTML = SURAHS.filter(([id,n])=>!q||n.includes(q)||String(id)===q).map(([id,n,c])=>`
      <div class="list-row" data-play="${id}"><div><strong>${id}. سورة ${n}</strong><div class="muted small-note">${c} آية</div></div><span>${state.currentSurah===id?'🔊':'▶'}</span></div>`).join('');
  }

  function init() {
    applyTheme();
    document.getElementById('netBadge').textContent = navigator.onLine ? 'متصل' : 'أوفلاين';
    window.addEventListener('online', () => document.getElementById('netBadge').textContent = 'متصل');
    window.addEventListener('offline', () => document.getElementById('netBadge').textContent = 'أوفلاين');

    const sel = document.getElementById('surahSelect');
    sel.innerHTML = SURAHS.map(([id,n])=>`<option value="${id}">${id}. ${n}</option>`).join('');
    const jsel = document.getElementById('juzSelect');
    for (let j=1;j<=30;j++) jsel.innerHTML += `<option value="${j}">جزء ${j}</option>`;

    loadBundledFullQuran().then(() => renderMushaf());
    loadBundledFullTafsir();
    renderBookmarks(); renderAudioList(); renderPrayers(); renderTasks();
    setInterval(updateNextPrayerAndCountdown, 1000);

    document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>{ hapticLight(); goTab(b.dataset.go); }));
    sel.addEventListener('change', e=>goToSurahPage(Number(e.target.value)));
    jsel.addEventListener('change', e=>{ const j=Number(e.target.value); if(JUZ_START_PAGES[j]){ state.currentPage=JUZ_START_PAGES[j]; save(); renderMushaf(); } });
    document.getElementById('btnPrevSurah').addEventListener('click', ()=>{ if(state.currentPage>1){ state.currentPage--; save(); renderMushaf(); } });
    document.getElementById('btnNextSurah').addEventListener('click', ()=>{ if(state.currentPage<604){ state.currentPage++; save(); renderMushaf(); } });
    document.getElementById('btnToggleMemorize').addEventListener('click', ()=>{ state.memorizeMode=!state.memorizeMode; save(); renderMushaf(); });
    document.getElementById('btnFontPlus').addEventListener('click', ()=>{ state.fontSize=Math.min(2.6,+(state.fontSize+0.15).toFixed(2)); save(); renderMushaf(); });
    document.getElementById('btnFontMinus').addEventListener('click', ()=>{ state.fontSize=Math.max(1.1,+(state.fontSize-0.15).toFixed(2)); save(); renderMushaf(); });
    document.getElementById('btnPlayCurrentSurah').addEventListener('click', ()=>playSurah(state.currentSurah));
    document.getElementById('btnMushafSearch').addEventListener('click', ()=>document.getElementById('searchModal').classList.remove('hidden'));
    document.getElementById('btnOpenSearch').addEventListener('click', ()=>document.getElementById('searchModal').classList.remove('hidden'));
    document.getElementById('btnCloseSearchModal').addEventListener('click', ()=>document.getElementById('searchModal').classList.add('hidden'));
    document.getElementById('btnDoGlobalSearch').addEventListener('click', doGlobalSearch);
    document.getElementById('globalSearchResults').addEventListener('click', e=>{
      const row = e.target.closest('[data-jump-page]'); if (!row) return;
      state.currentPage = Number(row.dataset.jumpPage); save();
      document.getElementById('searchModal').classList.add('hidden');
      goTab('tab-mushaf'); renderMushaf(row.dataset.jumpQ || '');
    });

    document.getElementById('mushafText').addEventListener('click', e=>{
      const el = e.target.closest('[data-ayah]'); if (!el) return;
      const s = Number(el.dataset.surah), a = Number(el.dataset.ayah);
      const txt = state.quranCache[s]?.[a-1] || '';
      selectedAyah = { surah: s, ayah: a, text: txt };
      document.getElementById('ayahModalTitle').textContent = `سورة ${SURAHS.find(x=>x[0]===s)?.[1]} • آية ${a}`;
      document.getElementById('ayahModalText').textContent = `${txt} ﴿${a}﴾`;
      document.getElementById('ayahTafsirBox').textContent = state.tafsirCache[`${s}:${a}`] || 'اضغط «التفسير الميسّر» لعرض المعنى.';
      document.getElementById('ayahModal').classList.remove('hidden'); hapticLight();
    });
    document.getElementById('btnCloseAyahModal').addEventListener('click', ()=>document.getElementById('ayahModal').classList.add('hidden'));
    document.getElementById('btnLoadTafsir').addEventListener('click', fetchTafsirForSelected);
    document.getElementById('btnShareAyahImg').addEventListener('click', shareAyahAsImage);
    document.getElementById('btnPlayFromAyah').addEventListener('click', ()=>{
      const verses = state.quranCache[selectedAyah.surah] || [];
      const ratio = verses.length ? (selectedAyah.ayah - 1) / verses.length : 0;
      document.getElementById('ayahModal').classList.add('hidden');
      playSurah(selectedAyah.surah, ratio);
    });
    document.getElementById('btnBookmarkModalAyah').addEventListener('click', ()=>{
      state.bookmarks = [{ page: state.currentPage, surah: selectedAyah.surah, ayah: selectedAyah.ayah }, ...state.bookmarks].slice(0,5);
      save(); renderBookmarks(); document.getElementById('ayahModal').classList.add('hidden'); toast('تم حفظ العلامة ✓');
    });

    const mb = document.getElementById('mushafText'); let tx=0, ty=0;
    mb.addEventListener('touchstart', e=>{ tx=e.changedTouches[0].screenX; ty=e.changedTouches[0].screenY; }, { passive:true });
    mb.addEventListener('touchend', e=>{
      const dx=e.changedTouches[0].screenX-tx, dy=e.changedTouches[0].screenY-ty;
      if (Math.abs(dx)<60 || Math.abs(dy)>Math.abs(dx)) return;
      if (dx>0 && state.currentPage<604) { state.currentPage++; save(); renderMushaf(); toast(`صفحة ${state.currentPage}`); }
      else if (dx<0 && state.currentPage>1) { state.currentPage--; save(); renderMushaf(); toast(`صفحة ${state.currentPage}`); }
    }, { passive:true });

    document.getElementById('btnAudioToggle').addEventListener('click', ()=>audioEl.paused?playSurah(state.currentSurah):audioEl.pause());
    document.getElementById('btnAudioStop').addEventListener('click', ()=>{ audioEl.pause(); audioEl.currentTime=0; adhanPlayer.pause(); toast('تم إيقاف الصوت ⏹'); });
    document.getElementById('btnAudioLoop').addEventListener('click', e=>{ state.loopAudio=!state.loopAudio; audioEl.loop=state.loopAudio; e.target.textContent=state.loopAudio?'🔁 تكرار ✓':'🔁 تكرار'; save(); });
    document.getElementById('audioSpeed').addEventListener('change', e=>{ state.audioSpeed=Number(e.target.value); audioEl.playbackRate=state.audioSpeed; save(); });
    document.getElementById('audioSearchInput').addEventListener('input', e=>renderAudioList(e.target.value));
    document.getElementById('audioSurahList').addEventListener('click', e=>{ const r=e.target.closest('[data-play]'); if(r) playSurah(Number(r.dataset.play)); });

    document.getElementById('btnCycleTheme').addEventListener('click', ()=>{ const o=['default','dark','ivory','royal']; state.theme=o[(o.indexOf(state.theme)+1)%o.length]; applyTheme(); save(); });
    document.getElementById('btnToggleFocus').addEventListener('click', ()=>{ document.body.classList.add('focus-mode'); document.getElementById('btnExitFocus').classList.remove('hidden'); });
    document.getElementById('btnExitFocus').addEventListener('click', ()=>{ document.body.classList.remove('focus-mode'); document.getElementById('btnExitFocus').classList.add('hidden'); });

    document.getElementById('btnCalcGpsQibla').addEventListener('click', ()=>{
      if (!navigator.geolocation) return toast('GPS غير مدعوم');
      navigator.geolocation.getCurrentPosition(pos=>{
        const lat=pos.coords.latitude*Math.PI/180, lon=pos.coords.longitude*Math.PI/180;
        const kLat=21.4225*Math.PI/180, kLon=39.8262*Math.PI/180, dLon=kLon-lon;
        const brng=Math.round((Math.atan2(Math.sin(dLon)*Math.cos(kLat), Math.cos(lat)*Math.sin(kLat)-Math.sin(lat)*Math.cos(kLat)*Math.cos(dLon))*180/Math.PI+360)%360);
        document.getElementById('qiblaStatus').textContent=`زاوية القبلة الدقيقة: ${brng}°`; toast(`القبلة: ${brng}°`);
      }, ()=>toast('فعّل GPS'));
    });
    document.getElementById('btnFetchPrayers').addEventListener('click', async ()=>{
      const c=document.getElementById('cityInput').value.trim()||'Khan Yunis', co=document.getElementById('countryInput').value.trim()||'Palestine';
      try {
        const t=(await (await fetch(`https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(c)}&country=${encodeURIComponent(co)}&method=5`)).json()).data.timings;
        state.prayers=[{name:'الفجر',time:t.Fajr.slice(0,5)},{name:'الشروق',time:t.Sunrise.slice(0,5)},{name:'الظهر',time:t.Dhuhr.slice(0,5)},{name:'العصر',time:t.Asr.slice(0,5)},{name:'المغرب',time:t.Maghrib.slice(0,5)},{name:'العشاء',time:t.Isha.slice(0,5)}];
        save(); renderPrayers(); toast('تم تحديث المواقيت ✓');
      } catch { toast('تعذر التحديث'); }
    });
    document.getElementById('btnScheduleNativeAlarms').addEventListener('click', async ()=>{
      const LN=window.Capacitor?.Plugins?.LocalNotifications;
      if(!LN) return toast('تعمل داخل تطبيق أندرويد APK');
      await LN.requestPermissions(); const now=new Date();
      const notifs=state.prayers.filter(p=>p.name!=='الشروق').map((p,i)=>{
        const [h,m]=p.time.split(':').map(Number); const at=new Date(now.getFullYear(),now.getMonth(),now.getDate(),h,m,0);
        if(at<=now) at.setDate(at.getDate()+1);
        return {id:100+i,title:`حان وقت صلاة ${p.name}`,body:`الأذان ${to12h(p.time)}`,schedule:{at,repeats:true}};
      });
      await LN.schedule({notifications:notifs}); toast('تمت جدولة الإشعارات ✓');
    });
    document.getElementById('btnTestAdhan').addEventListener('click', ()=>{ adhanPlayer.src='https://www.islamcan.com/audio/adhan/azan1.mp3'; adhanPlayer.play().catch(()=>toast('تعذر تشغيل الأذان')); });
    document.getElementById('btnTestIqamah').addEventListener('click', ()=>{ adhanPlayer.src='audio/iqamah.mp3'; adhanPlayer.play().catch(()=>toast('ملف الإقامة غير متوفر')); });
    document.getElementById('btnStopAdhanIqamah').addEventListener('click', ()=>{ audioEl.pause(); adhanPlayer.pause(); toast('تم الإيقاف'); });

    document.getElementById('bookmarksList').addEventListener('click', e=>{ const b=e.target.closest('[data-bm-idx]'); if(!b) return; const bm=state.bookmarks[Number(b.dataset.bmIdx)]; if(bm){ state.currentPage=bm.page||1; save(); goTab('tab-mushaf'); renderMushaf(); } });
    document.getElementById('btnJumpBookmark').addEventListener('click', ()=>{ const bm=state.bookmarks[0]; if(!bm) return toast('لا توجد علامة'); state.currentPage=bm.page||1; save(); goTab('tab-mushaf'); renderMushaf(); });

    document.getElementById('tasksDateInput').addEventListener('change', e=>{ selectedTaskDate=e.target.value||selectedTaskDate; renderTasks(); });
    document.getElementById('btnTasksJumpToday').addEventListener('click', ()=>{ selectedTaskDate=todayLocalISO(); renderTasks(); });
    document.getElementById('btnTasksViewToday').addEventListener('click', ()=>{ document.getElementById('tasksListBox').classList.remove('hidden'); document.getElementById('tasksTodayControls').classList.remove('hidden'); document.getElementById('tasksStatsBox').classList.add('hidden'); });
    document.getElementById('btnTasksViewStats').addEventListener('click', ()=>{
      document.getElementById('tasksListBox').classList.add('hidden'); document.getElementById('tasksTodayControls').classList.add('hidden');
      let done=0, tot=0; for(let i=0;i<7;i++){ const k=new Date(Date.now()-i*86400000).toISOString().slice(0,10); const l=state.tasksLog[k]||{}; tot+=state.tasks.length; done+=state.tasks.filter(t=>l[t.id]).length; }
      const box=document.getElementById('tasksStatsBox'); box.classList.remove('hidden');
      box.innerHTML=`<div class="list-row"><span>المنجز آخر 7 أيام</span><strong>${done} / ${tot} (${Math.round((done/(tot||1))*100)}%)</strong></div>`;
    });
    document.getElementById('tasksListBox').addEventListener('click', e=>{
      const tg=e.target.closest('[data-toggle-task]'), ed=e.target.closest('[data-edit-task]'), dl=e.target.closest('[data-del-task]');
      if(tg){ const id=tg.dataset.toggleTask; state.tasksLog[selectedTaskDate]=state.tasksLog[selectedTaskDate]||{}; state.tasksLog[selectedTaskDate][id]=!state.tasksLog[selectedTaskDate][id]; save(); hapticLight(); renderTasks(); }
      else if(ed){ const t=state.tasks.find(x=>x.id===ed.dataset.editTask); if(t){ const nt=prompt('تعديل:',t.title); if(nt&&nt.trim()){ t.title=nt.trim(); save(); renderTasks(); } } }
      else if(dl){ state.tasks=state.tasks.filter(x=>x.id!==dl.dataset.delTask); save(); renderTasks(); }
    });
    document.getElementById('btnAddTask').addEventListener('click', ()=>{
      const title=document.getElementById('newTaskTitle').value.trim(), note=document.getElementById('newTaskNote').value.trim();
      if(!title) return; state.tasks.push({id:'t'+Date.now(),title,note});
      document.getElementById('newTaskTitle').value=''; document.getElementById('newTaskNote').value=''; save(); renderTasks(); toast('تمت الإضافة ✓');
    });

    if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  }
  document.addEventListener('DOMContentLoaded', init);
})();
