(() => {
  'use strict';
  const SURAHS = [
    [1,'الفاتحة',7],[2,'البقرة',286],[3,'آل عمران',200],[18,'الكهف',110],[36,'يس',83],[55,'الرحمن',78],[56,'الواقعة',96],[67,'الملك',30],[112,'الإخلاص',4],[113,'الفلق',5],[114,'الناس',6]
  ];
  const PRAYERS = [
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
  const AZKAR = [
    ['سبحان الله وبحمده', 100],
    ['أستغفر الله العظيم', 100],
    ['لا إله إلا الله وحده لا شريك له', 10],
    ['اللهم صل وسلم على نبينا محمد', 10]
  ];

  const state = JSON.parse(localStorage.getItem('rukn_hussary_v1') || '{}');
  state.currentSurah = state.currentSurah || 1;
  state.page = state.page || 1;
  state.tasbeeh = state.tasbeeh || 0;
  state.doneSurahs = state.doneSurahs || [];
  state.adhanEnabled = state.adhanEnabled !== false;
  state.iqamahEnabled = state.iqamahEnabled !== false;

  const audioEl = document.getElementById('hussaryAudio');
  const adhanPlayer = new Audio();
  let quickIqTimer = null;

  function save() { localStorage.setItem('rukn_hussary_v1', JSON.stringify(state)); }
  function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg; t.classList.remove('hidden');
    clearTimeout(toast._id); toast._id = setTimeout(() => t.classList.add('hidden'), 2400);
  }

  function goTab(id) {
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === id));
    document.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.go === id));
  }

  function pad3(n) { return String(n).padStart(3, '0'); }
  function hussaryUrl(surahId) {
    return `audio/hussary/${pad3(surahId)}.ogg`;
  }
  function hussaryFallback(surahId) {
    return `https://server13.mp3quran.net/husr/${pad3(surahId)}.mp3`;
  }

  async function cacheSurahOffline(surahId) {
    const url = hussaryFallback(surahId);
    if (!('caches' in window)) return toast('المتصفح لا يدعم التخزين');
    try {
      const cache = await caches.open('rukn-hussary-audio-v1');
      const res = await fetch(url);
      if (!res.ok) throw new Error();
      await cache.put(hussaryUrl(surahId), res);
      toast(`تم حفظ سورة ${SURAHS.find(s=>s[0]===surahId)?.[1] || surahId} بدون نت ✓`);
    } catch {
      toast('تعذر التنزيل الآن (تحقق من الاتصال)');
    }
  }

  async function playSurah(surahId) {
    state.currentSurah = surahId; save();
    const meta = SURAHS.find(s => s[0] === surahId) || SURAHS[0];
    document.getElementById('surahSelect').value = String(surahId);
    document.getElementById('nowPlayingLabel').textContent = `الشيخ الحصري — سورة ${meta[1]}`;
    let src = hussaryUrl(surahId);
    if ('caches' in window) {
      const hit = await caches.match(src);
      if (!hit) src = hussaryFallback(surahId);
    }
    audioEl.src = src;
    audioEl.play().catch(() => toast('اضغط تشغيل مرة أخرى'));
    renderAudioList();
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

  function renderMushaf() {
    const meta = SURAHS.find(s => s[0] === state.currentSurah) || SURAHS[0];
    const box = document.getElementById('mushafText');
    let html = '';
    for (let i = 1; i <= meta[2]; i++) {
      const cls = i === 1 ? 'ayah-item tj-madd' : 'ayah-item';
      html += `<span class="${cls}">﴿${i}﴾ آية من سورة ${meta[1]} </span>`;
    }
    box.innerHTML = html;
    document.getElementById('pageIndicator').textContent = `صفحة ${state.page} / 604`;
    document.getElementById('khatmahProgressText').textContent = `${state.doneSurahs.length} / 114 سورة مكتملة`;
  }

  function renderAudioList() {
    document.getElementById('audioSurahList').innerHTML = SURAHS.map(([id, name, count]) => `
      <div class="list-row" data-play="${id}">
        <div><strong>${id}. سورة ${name}</strong><div class="muted small-note">${count} آية</div></div>
        <span>${state.currentSurah === id ? '🔊' : '▶'}</span>
      </div>
    `).join('');
  }

  function renderPrayers() {
    const gridHtml = PRAYERS.map(p => `<div class="prayer-chip"><strong>${p.name}</strong><div>${p.time}</div><small class="muted">إقامة +${p.iqamah}د</small></div>`).join('');
    document.getElementById('prayerGrid').innerHTML = gridHtml;
    document.getElementById('prayerStrip').innerHTML = PRAYERS.slice(0, 3).map(p => `<div class="prayer-chip"><strong>${p.name}</strong><div>${p.time}</div></div>`).join('');
    document.getElementById('nextPrayerName').textContent = PRAYERS[0].name;
    document.getElementById('nextPrayerTime').textContent = `الأذان ${PRAYERS[0].time}`;
  }

  function renderAzkar() {
    document.getElementById('azkarList').innerHTML = AZKAR.map(([txt, cnt]) => `
      <div class="list-row"><span>${txt}</span><strong>×${cnt}</strong></div>
    `).join('');
  }

  function tickCountdown() {
    const now = new Date();
    const s = String(59 - now.getSeconds()).padStart(2, '0');
    const m = String(59 - now.getMinutes()).padStart(2, '0');
    document.getElementById('prayerCountdown').textContent = `01:${m}:${s}`;
  }

  function init() {
    const sel = document.getElementById('surahSelect');
    sel.innerHTML = SURAHS.map(([id, name]) => `<option value="${id}">${id}. سورة ${name}</option>`).join('');
    sel.value = String(state.currentSurah);
    const story = STORIES[new Date().getDate() % STORIES.length];
    document.getElementById('dailyStoryTitle').textContent = story[0];
    document.getElementById('dailyStoryBody').textContent = story[1];
    document.getElementById('tasbeehCount').textContent = String(state.tasbeeh);
    renderMushaf(); renderAudioList(); renderPrayers(); renderAzkar(); tickCountdown();
    setInterval(tickCountdown, 1000);

    document.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => goTab(b.dataset.go)));
    sel.addEventListener('change', (e) => { state.currentSurah = Number(e.target.value); save(); renderMushaf(); });
    document.getElementById('btnPlayCurrentSurah').addEventListener('click', () => { goTab('tab-audio'); playSurah(state.currentSurah); });
    document.getElementById('btnAudioToggle').addEventListener('click', () => audioEl.paused ? playSurah(state.currentSurah) : audioEl.pause());
    document.getElementById('btnAudioStop').addEventListener('click', stopAllAudio);
    document.getElementById('btnCacheSurah').addEventListener('click', () => cacheSurahOffline(state.currentSurah));
    document.getElementById('audioSurahList').addEventListener('click', (e) => {
      const row = e.target.closest('[data-play]');
      if (row) playSurah(Number(row.dataset.play));
    });
    document.getElementById('btnPrevPage').addEventListener('click', () => { state.page = Math.max(1, state.page - 1); save(); renderMushaf(); });
    document.getElementById('btnNextPage').addEventListener('click', () => { state.page = Math.min(604, state.page + 1); save(); renderMushaf(); });
    document.getElementById('btnToggleTajweed').addEventListener('click', () => {
      document.body.classList.toggle('tajweed-on');
      document.getElementById('tajweedLegend').classList.toggle('hidden');
    });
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
    document.getElementById('chkAdhan').addEventListener('change', (e) => { state.adhanEnabled = e.target.checked; save(); });
    document.getElementById('chkIqamah').addEventListener('change', (e) => { state.iqamahEnabled = e.target.checked; save(); });

    if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  }
  document.addEventListener('DOMContentLoaded', init);
})();
