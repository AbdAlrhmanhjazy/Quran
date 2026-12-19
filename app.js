(() => {
  'use strict';

  const SURAHS = [
    [1,'الفاتحة',7],[2,'البقرة',286],[3,'آل عمران',200],[4,'النساء',176],[5,'المائدة',120],[6,'الأنعام',165],[7,'الأعراف',206],[8,'الأنفال',75],[9,'التوبة',129],[10,'يونس',109],[11,'هود',123],[12,'يوسف',111],[13,'الرعد',43],[14,'إبراهيم',52],[15,'الحجر',99],[16,'النحل',128],[17,'الإسراء',111],[18,'الكهف',110],[19,'مريم',98],[20,'طه',135],[21,'الأنبياء',112],[22,'الحج',78],[23,'المؤمنون',118],[24,'النور',64],[25,'الفرقان',77],[26,'الشعراء',227],[27,'النمل',93],[28,'القصص',88],[29,'العنكبوت',69],[30,'الروم',60],[31,'لقمان',34],[32,'السجدة',30],[33,'الأحزاب',73],[34,'سبأ',54],[35,'فاطر',45],[36,'يس',83],[37,'الصافات',182],[38,'ص',88],[39,'الزمر',75],[40,'غافر',85],[41,'فصلت',54],[42,'الشورى',53],[43,'الزخرف',89],[44,'الدخان',59],[45,'الجاثية',37],[46,'الأحقاف',35],[47,'محمد',38],[48,'الفتح',29],[49,'الحجرات',18],[50,'ق',45],[51,'الذاريات',60],[52,'الطور',49],[53,'النجم',62],[54,'القمر',55],[55,'الرحمن',78],[56,'الواقعة',96],[57,'الحديد',29],[58,'المجادلة',22],[59,'الحشر',24],[60,'الممتحنة',13],[61,'الصف',14],[62,'الجمعة',11],[63,'المنافقون',11],[64,'التغابن',18],[65,'الطلاق',12],[66,'التحريم',12],[67,'الملك',30],[68,'القلم',52],[69,'الحاقة',52],[70,'المعارج',44],[71,'نوح',28],[72,'الجن',28],[73,'المزمل',20],[74,'المدثر',56],[75,'القيامة',40],[76,'الإنسان',31],[77,'المرسلات',50],[78,'النبأ',40],[79,'النازعات',46],[80,'عبس',42],[81,'التكوير',29],[82,'الانفطار',19],[83,'المطففين',36],[84,'الانشقاق',25],[85,'البروج',22],[86,'الطارق',17],[87,'الأعلى',19],[88,'الغاشية',26],[89,'الفجر',30],[90,'البلد',20],[91,'الشمس',15],[92,'الليل',21],[93,'الضحى',11],[94,'الشرح',8],[95,'التين',8],[96,'العلق',19],[97,'القدر',5],[98,'البينة',8],[99,'الزلزلة',8],[100,'العاديات',11],[101,'القارعة',11],[102,'التكاثر',8],[103,'العصر',3],[104,'الهمزة',9],[105,'الفيل',5],[106,'قريش',4],[107,'الماعون',7],[108,'الكوثر',3],[109,'الكافرون',6],[110,'النصر',3],[111,'المسد',5],[112,'الإخلاص',4],[113,'الفلق',5],[114,'الناس',6]
  ];
  const JUZ_START_SURAHS = {1:1,2:2,3:2,4:3,5:4,6:4,7:5,8:6,9:7,10:8,11:9,12:11,13:12,14:15,15:17,16:18,17:21,18:23,19:25,20:27,21:29,22:33,23:36,24:39,25:41,26:46,27:51,28:58,29:67,30:78};

  const DEFAULT_PRAYERS = [
    { name: 'الفجر', time: '05:12' }, { name: 'الشروق', time: '06:45' },
    { name: 'الظهر', time: '11:53' }, { name: 'العصر', time: '14:40' },
    { name: 'المغرب', time: '16:58' }, { name: 'العشاء', time: '18:21' }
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

  const state = JSON.parse(localStorage.getItem('rukn_hussary_v7') || '{}');
  state.currentSurah = state.currentSurah || 1;
  state.fontSize = state.fontSize || 1.6;
  state.theme = state.theme || 'default';
  state.memorizeMode = !!state.memorizeMode;
  state.loopAudio = !!state.loopAudio;
  state.audioSpeed = state.audioSpeed || 1;
  state.quranCache = state.quranCache || {};
  state.tafsirCache = state.tafsirCache || {};
  state.city = state.city || 'Khan Yunis';
  state.country = state.country || 'Palestine';
  state.prayers = state.prayers || DEFAULT_PRAYERS;
  state.bookmarks = state.bookmarks || [];
  state.tasks = state.tasks || DEFAULT_TASKS;
  state.tasksLog = state.tasksLog || {};

  let fullQuranData = null;
  let selectedAyah = { surah: 1, ayah: 1, text: '' };
  let selectedTaskDate = new Date().toISOString().slice(0, 10);
  const audioEl = document.getElementById('hussaryAudio');
  const adhanPlayer = new Audio();

  function save() { localStorage.setItem('rukn_hussary_v7', JSON.stringify(state)); }
  function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg; t.classList.remove('hidden');
    clearTimeout(toast._id); toast._id = setTimeout(() => t.classList.add('hidden'), 2100);
  }
  function hapticLight() {
    if (window.Capacitor?.Plugins?.Haptics) {
      window.Capacitor.Plugins.Haptics.impact({ style: 'LIGHT' }).catch(() => {});
    } else if (navigator.vibrate) {
      navigator.vibrate(25);
    }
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

  function getNextPrayerInfo(pList) {
    const now = new Date();
    const nowSec = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
    const prayers = pList.filter(p => p.name !== 'الشروق');

    for (const p of prayers) {
      const [h, m] = p.time.split(':').map(Number);
      const pSec = h * 3600 + m * 60;
      if (pSec > nowSec) {
        return { prayer: p, diffSec: pSec - nowSec };
      }
    }
    const fajr = prayers[0];
    const [fh, fm] = fajr.time.split(':').map(Number);
    const fajrSecTomorrow = (24 * 3600) + (fh * 3600 + fm * 60);
    return { prayer: fajr, diffSec: fajrSecTomorrow - nowSec };
  }

  function updateNextPrayerAndCountdown() {
    const pList = state.prayers || DEFAULT_PRAYERS;
    const { prayer, diffSec } = getNextPrayerInfo(pList);

    const hh = String(Math.floor(diffSec / 3600)).padStart(2, '0');
    const mm = String(Math.floor((diffSec % 3600) / 60)).padStart(2, '0');
    const ss = String(diffSec % 60).padStart(2, '0');

    document.getElementById('nextPrayerName').textContent = prayer.name;
    document.getElementById('nextPrayerTime').textContent = `الأذان ${to12h(prayer.time)}`;
    document.getElementById('prayerCountdown').textContent = `${hh}:${mm}:${ss}`;
  }

  async function loadBundledFullQuran() {
    try {
      const res = await fetch('data/quran-full.json');
      if (!res.ok) return;
      const json = await res.json();
      if (json?.data?.surahs?.length === 114) {
        fullQuranData = json.data.surahs;
        fullQuranData.forEach(s => { state.quranCache[s.number] = s.ayahs.map(a => a.text); });
        toast('المصحف الكامل جاهز أوفلاين ✓');
      }
    } catch {}
  }

  async function ensureSurahText(surahId) {
    if (state.quranCache[surahId]) return state.quranCache[surahId];
    if (!navigator.onLine) return null;
    try {
      const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahId}/quran-uthmani`);
      const d = await res.json();
      if (d?.data?.ayahs) { state.quranCache[surahId] = d.data.ayahs.map(a => a.text); save(); return state.quranCache[surahId]; }
    } catch {}
    return null;
  }

  async function renderMushaf() {
    const id = state.currentSurah;
    const meta = SURAHS.find(s => s[0] === id) || SURAHS[0];
    document.getElementById('surahSelect').value = String(id);
    document.getElementById('surahMetaLabel').textContent = `سورة ${id} / 114 — ${meta[1]}`;
    document.getElementById('mushafHeaderInfo').textContent = (id === 1 || id === 9) ? `سورة ${meta[1]}` : 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ';
    const verses = await ensureSurahText(id);
    const box = document.getElementById('mushafText');
    box.style.fontSize = `${state.fontSize}rem`;
    if (!verses) { box.innerHTML = '<div class="muted" style="text-align:center;margin-top:40px;">السورة غير متاحة بدون إنترنت حالياً.</div>'; return; }
    box.innerHTML = verses.map((txt, idx) => {
      const num = idx + 1;
      const body = state.memorizeMode ? '••••••••' : txt;
      return `<span class="ayah-item" data-ayah="${num}">${body} <span class="ayah-num">﴿${num}﴾</span> </span>`;
    }).join('');
  }

  async function fetchTafsirForSelected() {
    const key = `${selectedAyah.surah}:${selectedAyah.ayah}`;
    const box = document.getElementById('ayahTafsirBox');
    if (state.tafsirCache[key]) { box.textContent = state.tafsirCache[key]; return; }
    box.textContent = 'جاري جلب التفسير الميسّر...';
    try {
      const r = await fetch(`https://api.alquran.cloud/v1/ayah/${key}/ar.muyassar`);
      const d = await r.json();
      const txt = d?.data?.text || 'تعذر جلب التفسير حالياً.';
      state.tafsirCache[key] = txt; save(); box.textContent = txt;
    } catch { box.textContent = 'يلزم إنترنت لجلب التفسير لأول مرة ثم يُحفظ أوفلاين.'; }
  }

  function shareAyahAsImage() {
    const canvas = document.getElementById('shareCanvas');
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#0d4b37'; ctx.fillRect(0, 0, 1080, 1080);
    ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 18; ctx.strokeRect(48, 48, 984, 984);
    ctx.fillStyle = '#f7f3e8'; ctx.textAlign = 'center'; ctx.direction = 'rtl';
    ctx.font = 'bold 46px "Traditional Arabic", serif';
    const words = selectedAyah.text.split(' ');
    let line = '', y = 360;
    for (const w of words) {
      const test = line + w + ' ';
      if (ctx.measureText(test).width > 820) { ctx.fillText(line, 540, y); line = w + ' '; y += 84; }
      else line = test;
    }
    ctx.fillText(line, 540, y);
    const sName = SURAHS.find(s => s[0] === selectedAyah.surah)?.[1] || '';
    ctx.fillStyle = '#d4af37'; ctx.font = 'bold 38px sans-serif';
    ctx.fillText(`سورة ${sName} — آية ${selectedAyah.ayah}`, 540, 880);
    ctx.fillStyle = 'rgba(247,243,232,0.7)'; ctx.font = '28px sans-serif';
    ctx.fillText('مصحف الحصري — ركن', 540, 950);
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = `ayah-${selectedAyah.surah}-${selectedAyah.ayah}.png`; a.click();
      toast('تم حفظ بطاقة الآية كصورة ✓');
    });
  }

  function doGlobalSearch() {
    const q = document.getElementById('globalSearchInput').value.trim();
    const resBox = document.getElementById('globalSearchResults');
    const countBox = document.getElementById('globalSearchCount');
    if (q.length < 2) { countBox.textContent = 'اكتب حرفين على الأقل'; return; }
    const hits = [];
    for (const s of SURAHS) {
      const verses = state.quranCache[s[0]];
      if (!verses) continue;
      verses.forEach((v, i) => { if (v.includes(q) && hits.length < 60) hits.push({ surah: s[0], name: s[1], ayah: i+1, text: v }); });
    }
    countBox.textContent = `عدد النتائج: ${hits.length}`;
    resBox.innerHTML = hits.map(h => `<div class="list-row" data-jump-s="${h.surah}" data-jump-a="${h.ayah}"><div><strong>سورة ${h.name} (${h.ayah})</strong><div class="muted small-note">${h.text.slice(0,90)}...</div></div></div>`).join('') || '<div class="muted">لا توجد نتائج في السور المحفوظة محلياً.</div>';
  }

  function calcGpsQibla() {
    if (!navigator.geolocation) { toast('GPS غير مدعوم'); return; }
    navigator.geolocation.getCurrentPosition((pos) => {
      const lat = pos.coords.latitude * Math.PI / 180, lon = pos.coords.longitude * Math.PI / 180;
      const kLat = 21.4225 * Math.PI / 180, kLon = 39.8262 * Math.PI / 180;
      const dLon = kLon - lon;
      const y = Math.sin(dLon) * Math.cos(kLat);
      const x = Math.cos(lat) * Math.sin(kLat) - Math.sin(lat) * Math.cos(kLat) * Math.cos(dLon);
      const brng = Math.round((Math.atan2(y, x) * 180 / Math.PI + 360) % 360);
      document.getElementById('qiblaStatus').textContent = `زاوية القبلة الدقيقة من موقعك الحالي: ${brng}°`;
      toast(`القبلة: ${brng}°`);
    }, () => toast('فعّل خدمة الموقع GPS'));
  }

  async function scheduleNativePrayerAlarms() {
    const LN = window.Capacitor?.Plugins?.LocalNotifications;
    if (!LN) { toast('تعمل الإشعارات الأصلية داخل تطبيق أندرويد APK'); return; }
    await LN.requestPermissions();
    const now = new Date();
    const notifs = state.prayers.filter(p => p.name !== 'الشروق').map((p, idx) => {
      const [h, m] = p.time.split(':').map(Number);
      const at = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m, 0);
      if (at <= now) at.setDate(at.getDate() + 1);
      return { id: 100 + idx, title: `حان وقت صلاة ${p.name}`, body: `الأذان الساعة ${to12h(p.time)}`, schedule: { at, repeats: true } };
    });
    await LN.schedule({ notifications: notifs });
    toast('تمت جدولة إشعارات الأذان ✓');
  }

  function renderBookmarks() {
    const box = document.getElementById('bookmarksList');
    if (!state.bookmarks.length) { box.innerHTML = '<span class="muted small-note">لا توجد علامات</span>'; return; }
    box.innerHTML = state.bookmarks.map((b, i) => `<button class="bookmark-chip" data-bm-idx="${i}">سورة ${SURAHS.find(x=>x[0]===b.surah)?.[1]||b.surah} • ${b.ayah}</button>`).join('');
  }

  function renderPrayers() {
    const pList = state.prayers || DEFAULT_PRAYERS;
    document.getElementById('prayerDateLabel').textContent = new Date().toLocaleDateString('ar-EG', { weekday:'long', day:'numeric', month:'long', year:'numeric' });
    document.getElementById('prayerListTable').innerHTML = pList.map(p => `<div class="prayer-row-item"><span>${p.name}</span><strong>${to12h(p.time)}</strong></div>`).join('');
    document.getElementById('prayerStrip').innerHTML = pList.filter(p => ['الفجر','الظهر','المغرب'].includes(p.name)).map(p => `<div class="prayer-chip"><strong>${p.name}</strong><div>${to12h(p.time)}</div></div>`).join('');
    const mg = pList.find(p=>p.name==='المغرب')?.time||'16:58', fj = pList.find(p=>p.name==='الفجر')?.time||'05:12';
    document.getElementById('lastThirdTime').textContent = calcLastThird(mg, fj);
    document.getElementById('lastThirdNote').textContent = `الحساب من مغرب اليوم (${to12h(mg)}) حتى فجر الغد (${to12h(fj)}).`;
    document.getElementById('ltMaghrib').textContent = to12h(mg);
    document.getElementById('ltFajr').textContent = to12h(fj);

    updateNextPrayerAndCountdown();
  }

  async function fetchPrayersByCity() {
    const city = document.getElementById('cityInput').value.trim() || 'Khan Yunis';
    const country = document.getElementById('countryInput').value.trim() || 'Palestine';
    try {
      const r = await fetch(`https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(city)}&country=${encodeURIComponent(country)}&method=5`);
      const t = (await r.json()).data.timings;
      state.city = city; state.country = country;
      state.prayers = [
        {name:'الفجر',time:t.Fajr.slice(0,5)},{name:'الشروق',time:t.Sunrise.slice(0,5)},
        {name:'الظهر',time:t.Dhuhr.slice(0,5)},{name:'العصر',time:t.Asr.slice(0,5)},
        {name:'المغرب',time:t.Maghrib.slice(0,5)},{name:'العشاء',time:t.Isha.slice(0,5)}
      ];
      save(); renderPrayers(); toast('تم تحديث المواقيت ✓');
    } catch { toast('تعذر تحديث المواقيت'); }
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
    audioEl.src = `https://server13.mp3quran.net/husr/${pad3(surahId)}.mp3`;
    audioEl.loop = state.loopAudio; audioEl.playbackRate = Number(state.audioSpeed||1);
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

    document.getElementById('cityInput').value = state.city;
    document.getElementById('countryInput').value = state.country;

    loadBundledFullQuran().then(() => renderMushaf());
    renderBookmarks(); renderAudioList(); renderPrayers(); renderTasks();
    setInterval(updateNextPrayerAndCountdown, 1000);

    document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>{ hapticLight(); goTab(b.dataset.go); }));
    sel.addEventListener('change', e=>{ state.currentSurah=Number(e.target.value); save(); renderMushaf(); });
    jsel.addEventListener('change', e=>{ const j=Number(e.target.value); if(JUZ_START_SURAHS[j]){ state.currentSurah=JUZ_START_SURAHS[j]; save(); renderMushaf(); } });
    document.getElementById('btnPrevSurah').addEventListener('click', ()=>{ state.currentSurah=Math.max(1,state.currentSurah-1); save(); renderMushaf(); });
    document.getElementById('btnNextSurah').addEventListener('click', ()=>{ state.currentSurah=Math.min(114,state.currentSurah+1); save(); renderMushaf(); });
    document.getElementById('btnToggleMemorize').addEventListener('click', ()=>{ state.memorizeMode=!state.memorizeMode; save(); renderMushaf(); });
    document.getElementById('btnFontPlus').addEventListener('click', ()=>{ state.fontSize=Math.min(2.6,+(state.fontSize+0.15).toFixed(2)); save(); renderMushaf(); });
    document.getElementById('btnFontMinus').addEventListener('click', ()=>{ state.fontSize=Math.max(1.1,+(state.fontSize-0.15).toFixed(2)); save(); renderMushaf(); });
    document.getElementById('btnPlayCurrentSurah').addEventListener('click', ()=>playSurah(state.currentSurah));

    document.getElementById('mushafText').addEventListener('click', e=>{
      const el = e.target.closest('[data-ayah]'); if (!el) return;
      const num = Number(el.dataset.ayah);
      const txt = state.quranCache[state.currentSurah]?.[num-1] || '';
      selectedAyah = { surah: state.currentSurah, ayah: num, text: txt };
      document.getElementById('ayahModalTitle').textContent = `سورة ${SURAHS.find(s=>s[0]===state.currentSurah)?.[1]} • آية ${num}`;
      document.getElementById('ayahModalText').textContent = `${txt} ﴿${num}﴾`;
      document.getElementById('ayahTafsirBox').textContent = state.tafsirCache[`${selectedAyah.surah}:${num}`] || 'اضغط «التفسير الميسّر» لعرض المعنى.';
      document.getElementById('ayahModal').classList.remove('hidden');
      hapticLight();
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
      state.bookmarks = [{ surah: selectedAyah.surah, ayah: selectedAyah.ayah }, ...state.bookmarks.filter(x=>!(x.surah===selectedAyah.surah&&x.ayah===selectedAyah.ayah))].slice(0,5);
      save(); renderBookmarks(); document.getElementById('ayahModal').classList.add('hidden'); toast('تم حفظ العلامة ✓');
    });

    document.getElementById('btnOpenSearch').addEventListener('click', ()=>document.getElementById('searchModal').classList.remove('hidden'));
    document.getElementById('btnCloseSearchModal').addEventListener('click', ()=>document.getElementById('searchModal').classList.add('hidden'));
    document.getElementById('btnDoGlobalSearch').addEventListener('click', doGlobalSearch);
    document.getElementById('globalSearchResults').addEventListener('click', e=>{
      const row = e.target.closest('[data-jump-s]'); if (!row) return;
      state.currentSurah = Number(row.dataset.jumpS); save();
      document.getElementById('searchModal').classList.add('hidden'); goTab('tab-mushaf'); renderMushaf();
    });

    const mb = document.getElementById('mushafText'); let tx=0, ty=0;
    mb.addEventListener('touchstart', e=>{ tx=e.changedTouches[0].screenX; ty=e.changedTouches[0].screenY; }, { passive:true });
    mb.addEventListener('touchend', e=>{
      const dx=e.changedTouches[0].screenX-tx, dy=e.changedTouches[0].screenY-ty;
      if (Math.abs(dx)<60 || Math.abs(dy)>Math.abs(dx)) return;
      if (dx>0 && state.currentSurah<114) { state.currentSurah++; save(); renderMushaf(); toast('السورة التالية ←'); }
      else if (dx<0 && state.currentSurah>1) { state.currentSurah--; save(); renderMushaf(); toast('→ السورة السابقة'); }
    }, { passive:true });

    audioEl.addEventListener('timeupdate', ()=>{
      const verses = state.quranCache[state.currentSurah];
      if (!verses || !verses.length || !audioEl.duration || isNaN(audioEl.duration)) return;
      const w = verses.map(v=>Math.max(4,v.length)), tot = w.reduce((a,b)=>a+b,0), p = audioEl.currentTime/audioEl.duration;
      let acc=0, idx=0; for(let i=0;i<w.length;i++){ acc+=w[i]/tot; if(p<=acc){ idx=i; break; } }
      const n=idx+1;
      document.querySelectorAll('#mushafText .ayah-item.active-ayah').forEach(el=>{ if(Number(el.dataset.ayah)!==n) el.classList.remove('active-ayah'); });
      const t=document.querySelector(`#mushafText .ayah-item[data-ayah="${n}"]`);
      if (t && !t.classList.contains('active-ayah')) { t.classList.add('active-ayah'); t.scrollIntoView({ behavior:'smooth', block:'center' }); }
    });

    document.getElementById('btnAudioToggle').addEventListener('click', ()=>audioEl.paused?playSurah(state.currentSurah):audioEl.pause());
    document.getElementById('btnAudioStop').addEventListener('click', ()=>{ audioEl.pause(); audioEl.currentTime=0; adhanPlayer.pause(); toast('تم إيقاف الصوت ⏹'); });
    document.getElementById('btnAudioLoop').addEventListener('click', e=>{ state.loopAudio=!state.loopAudio; audioEl.loop=state.loopAudio; e.target.textContent=state.loopAudio?'🔁 تكرار ✓':'🔁 تكرار'; save(); });
    document.getElementById('audioSpeed').addEventListener('change', e=>{ state.audioSpeed=Number(e.target.value); audioEl.playbackRate=state.audioSpeed; save(); });
    document.getElementById('audioSearchInput').addEventListener('input', e=>renderAudioList(e.target.value));
    document.getElementById('audioSurahList').addEventListener('click', e=>{ const r=e.target.closest('[data-play]'); if(r) playSurah(Number(r.dataset.play)); });

    document.getElementById('btnCycleTheme').addEventListener('click', ()=>{ const o=['default','dark','ivory','royal']; state.theme=o[(o.indexOf(state.theme)+1)%o.length]; applyTheme(); save(); });
    document.getElementById('btnToggleFocus').addEventListener('click', ()=>{ document.body.classList.add('focus-mode'); document.getElementById('btnExitFocus').classList.remove('hidden'); });
    document.getElementById('btnExitFocus').addEventListener('click', ()=>{ document.body.classList.remove('focus-mode'); document.getElementById('btnExitFocus').classList.add('hidden'); });

    document.getElementById('btnCalcGpsQibla').addEventListener('click', calcGpsQibla);
    document.getElementById('btnFetchPrayers').addEventListener('click', fetchPrayersByCity);
    document.getElementById('btnScheduleNativeAlarms').addEventListener('click', scheduleNativePrayerAlarms);
    document.getElementById('btnTestAdhan').addEventListener('click', ()=>{ adhanPlayer.src='https://www.islamcan.com/audio/adhan/azan1.mp3'; adhanPlayer.play().catch(()=>toast('تعذر تشغيل الأذان')); });
    document.getElementById('btnTestIqamah').addEventListener('click', ()=>{ adhanPlayer.src='audio/iqamah.mp3'; adhanPlayer.play().catch(()=>toast('ملف الإقامة غير متوفر')); });
    document.getElementById('btnStopAdhanIqamah').addEventListener('click', ()=>{ audioEl.pause(); adhanPlayer.pause(); toast('تم الإيقاف'); });

    document.getElementById('bookmarksList').addEventListener('click', e=>{ const b=e.target.closest('[data-bm-idx]'); if(!b) return; const bm=state.bookmarks[Number(b.dataset.bmIdx)]; if(bm){ state.currentSurah=bm.surah; save(); goTab('tab-mushaf'); renderMushaf(); } });
    document.getElementById('btnJumpBookmark').addEventListener('click', ()=>{ const bm=state.bookmarks[0]; if(!bm) return toast('لا توجد علامة'); state.currentSurah=bm.surah; save(); goTab('tab-mushaf'); renderMushaf(); });

    document.getElementById('tasksDateInput').addEventListener('change', e=>{ selectedTaskDate=e.target.value||selectedTaskDate; renderTasks(); });
    document.getElementById('btnTasksJumpToday').addEventListener('click', ()=>{ selectedTaskDate=new Date().toISOString().slice(0,10); renderTasks(); });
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
