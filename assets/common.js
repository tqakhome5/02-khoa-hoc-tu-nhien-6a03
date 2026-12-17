/**
 * assets/common.js — Thư viện dùng chung chuẩn sgk-to-web v3.2 (KHTN 6 · Lớp 6A03)
 * Bao gồm:
 *  1. Dark Mode đồng bộ (đọc <meta name="subject-theme-key">, mặc định: khtn6_theme)
 *  2. Bộ đọc giọng nói phân đoạn (Chunked Web Speech TTS < 170 ký tự) + #ttsBar (sàn >= 14px)
 *  3. Sao chép link chia sẻ copyShareLink(btnId)
 *  4. Trí nhớ Tinh thông xuyên trang SubjectProgress v3.2 (tương thích ngược 100% KHTNProgress & khtn6_progress_v1)
 */
(function () {
  'use strict';

  /* =========================================================================
   * 1. DARK MODE ĐỒNG BỘ (khtn6_theme)
   * ========================================================================= */
  function resolveThemeKey() {
    var meta = document.querySelector('meta[name="subject-theme-key"]');
    if (meta && meta.content && meta.content.trim()) {
      return meta.content.trim();
    }
    return 'khtn6_theme';
  }

  var THEME_KEY = resolveThemeKey();

  function getPreferredTheme() {
    try {
      var saved = localStorage.getItem(THEME_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (e) {}
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  }

  function updateThemeUI(theme) {
    var isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);

    var icon = document.getElementById('themeIcon');
    var label = document.getElementById('themeLabel');
    var toggle = document.getElementById('themeToggle');

    if (icon) icon.textContent = isDark ? '☀️' : '🌙';
    if (label) label.textContent = isDark ? 'Sáng' : 'Tối';
    if (toggle) {
      toggle.setAttribute('aria-pressed', isDark ? 'true' : 'false');
      toggle.title = isDark ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối';
    }
  }

  function applyTheme(theme) {
    var normalized = theme === 'dark' ? 'dark' : 'light';
    try { localStorage.setItem(THEME_KEY, normalized); } catch (e) {}
    updateThemeUI(normalized);
  }

  function toggleTheme() {
    var isDark = document.documentElement.classList.contains('dark');
    applyTheme(isDark ? 'light' : 'dark');
  }

  function initTheme() {
    updateThemeUI(getPreferredTheme());
    var toggle = document.getElementById('themeToggle');
    if (toggle && !toggle.dataset.subjectThemeBound) {
      toggle.dataset.subjectThemeBound = '1';
      toggle.addEventListener('click', toggleTheme);
    }
  }

  document.documentElement.classList.toggle('dark', getPreferredTheme() === 'dark');

  /* =========================================================================
   * 2. BỘ ĐỌC GIỌNG NÓI PHÂN ĐOẠN (CHUNKED WEB SPEECH TTS — VI / EN)
   * ========================================================================= */
  var MAX_CHUNK_LEN = 165;
  var ttsState = {
    activeId: null,
    title: '',
    lang: 'vi-VN',
    chunks: [],
    index: 0,
    rate: 1.0,
    isPlaying: false,
    isPaused: false,
    sessionToken: 0,
    voice: null
  };

  function selectBestVoice(targetLang) {
    if (!('speechSynthesis' in window)) return null;
    var voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;

    var langNorm = String(targetLang || 'vi-VN').toLowerCase();
    var langPrefix = langNorm.split('-')[0];

    var matched = voices.filter(function (v) {
      var vLang = (v.lang || '').toLowerCase();
      var vName = (v.name || '').toLowerCase();
      if (langPrefix === 'vi') {
        return vLang.indexOf('vi') === 0 || vName.indexOf('vietnam') !== -1 || vName.indexOf('tiếng việt') !== -1;
      }
      return vLang.indexOf(langPrefix) === 0;
    });

    if (!matched.length) return null;

    function scoreVoice(v) {
      var n = (v.name || '').toLowerCase();
      var vLang = (v.lang || '').toLowerCase();
      var score = 0;
      if (langPrefix === 'vi') {
        if (n.indexOf('hoaimy') !== -1 || n.indexOf('hoai my') !== -1) score += 100;
        if (n.indexOf('namminh') !== -1 || n.indexOf('nam minh') !== -1) score += 90;
      } else if (langPrefix === 'en') {
        if (n.indexOf('aria') !== -1 || n.indexOf('jenny') !== -1 || n.indexOf('guy') !== -1) score += 80;
        if (n.indexOf('samantha') !== -1) score += 60;
      }
      if (n.indexOf('natural') !== -1) score += 50;
      if (n.indexOf('google') !== -1) score += 45;
      if (n.indexOf('online') !== -1) score += 20;
      if (vLang === langNorm) score += 15;
      return score;
    }

    matched.sort(function (a, b) { return scoreVoice(b) - scoreVoice(a); });
    return matched[0];
  }

  function splitTextToChunks(rawText) {
    var cleaned = String(rawText || '').replace(/\s+/g, ' ').trim();
    if (!cleaned) return [];
    var roughSentences = cleaned.match(/[^.!?;:]+[.!?;:]*/g) || [cleaned];
    var chunks = [];

    roughSentences.forEach(function (sentence) {
      var s = sentence.trim();
      if (!s) return;
      if (s.length <= MAX_CHUNK_LEN) {
        if (chunks.length && (chunks[chunks.length - 1].length + 1 + s.length) <= MAX_CHUNK_LEN) {
          chunks[chunks.length - 1] += ' ' + s;
        } else {
          chunks.push(s);
        }
        return;
      }
      var subParts = s.split(/,\s*/);
      var current = '';
      subParts.forEach(function (part, idx) {
        var piece = idx < subParts.length - 1 ? part + ',' : part;
        if (piece.length > MAX_CHUNK_LEN) {
          if (current) { chunks.push(current.trim()); current = ''; }
          var words = piece.split(' ');
          var buf = '';
          words.forEach(function (w) {
            if ((buf + ' ' + w).trim().length <= MAX_CHUNK_LEN) buf = (buf ? buf + ' ' : '') + w;
            else { if (buf) chunks.push(buf.trim()); buf = w; }
          });
          if (buf) chunks.push(buf.trim());
        } else if ((current + ' ' + piece).trim().length <= MAX_CHUNK_LEN) {
          current = (current ? current + ' ' : '') + piece;
        } else {
          if (current) chunks.push(current.trim());
          current = piece;
        }
      });
      if (current) chunks.push(current.trim());
    });
    return chunks.filter(Boolean);
  }

  function ensureTTSBar() {
    var bar = document.getElementById('ttsBar');
    if (bar) return bar;
    if (!document.body) return null;

    bar = document.createElement('div');
    bar.id = 'ttsBar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Trình đọc giọng nói');
    bar.className = [
      'fixed bottom-4 left-1/2 -translate-x-1/2 z-50 hidden',
      'w-[94%] max-w-xl rounded-2xl border border-slate-200 dark:border-slate-700',
      'bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-2xl',
      'px-4 py-3 text-slate-800 dark:text-slate-100 transition-opacity'
    ].join(' ');

    bar.innerHTML =
      '<div class="flex flex-wrap items-center justify-between gap-2">' +
        '<div class="flex items-center gap-2.5 min-w-0 flex-1">' +
          '<span class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 text-base">🔊</span>' +
          '<div class="min-w-0">' +
            '<div id="ttsTitle" class="text-sm font-bold truncate">Đang đọc...</div>' +
            '<div id="ttsProgress" class="text-sm text-slate-500 dark:text-slate-400 khtn-nums">Đoạn 0/0</div>' +
          '</div>' +
        '</div>' +
        '<div class="flex items-center gap-1.5">' +
          '<button type="button" id="ttsPauseBtn" class="px-3 py-2 min-h-[40px] rounded-xl text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white transition-colors">⏸ Tạm dừng</button>' +
          '<button type="button" id="ttsStopBtn" class="px-3 py-2 min-h-[40px] rounded-xl text-sm font-bold bg-rose-100 hover:bg-rose-200 dark:bg-rose-900/40 dark:hover:bg-rose-900/70 text-rose-700 dark:text-rose-300 transition-colors">⏹ Dừng</button>' +
        '</div>' +
      '</div>' +
      '<div class="mt-2 pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 text-sm">' +
        '<span class="text-slate-500 dark:text-slate-400 font-medium">Tốc độ đọc:</span>' +
        '<div class="flex items-center gap-1.5">' +
          '<button type="button" data-tts-rate="0.85" class="tts-rate-btn px-2.5 py-1.5 rounded-lg text-sm font-semibold border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">0.85x</button>' +
          '<button type="button" data-tts-rate="1" class="tts-rate-btn px-2.5 py-1.5 rounded-lg text-sm font-bold border border-emerald-500 bg-emerald-50 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 transition-colors">1.0x</button>' +
          '<button type="button" data-tts-rate="1.15" class="tts-rate-btn px-2.5 py-1.5 rounded-lg text-sm font-semibold border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">1.15x</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(bar);
    document.getElementById('ttsPauseBtn').addEventListener('click', togglePauseTTS);
    document.getElementById('ttsStopBtn').addEventListener('click', stopTTS);
    bar.querySelectorAll('.tts-rate-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setTTSRate(parseFloat(btn.getAttribute('data-tts-rate')));
      });
    });
    return bar;
  }

  function updateTTSBarUI() {
    var bar = ensureTTSBar();
    if (!bar) return;
    if (!ttsState.isPlaying && !ttsState.isPaused) {
      bar.classList.add('hidden');
      return;
    }
    bar.classList.remove('hidden');
    var titleEl = document.getElementById('ttsTitle');
    var progEl = document.getElementById('ttsProgress');
    var pauseBtn = document.getElementById('ttsPauseBtn');

    if (titleEl) titleEl.textContent = ttsState.title || 'Đang đọc bài giảng';
    if (progEl) {
      var cur = Math.min(ttsState.index + 1, ttsState.chunks.length);
      progEl.textContent = (ttsState.isPaused ? 'Đã tạm dừng · ' : 'Đang đọc · ') + 'Đoạn ' + cur + '/' + ttsState.chunks.length;
    }
    if (pauseBtn) pauseBtn.textContent = ttsState.isPaused ? '▶ Tiếp tục' : '⏸ Tạm dừng';

    bar.querySelectorAll('.tts-rate-btn').forEach(function (btn) {
      var r = parseFloat(btn.getAttribute('data-tts-rate'));
      var active = Math.abs(r - ttsState.rate) < 0.01;
      btn.className = active
        ? 'tts-rate-btn px-2.5 py-1.5 rounded-lg text-sm font-bold border border-emerald-500 bg-emerald-50 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 transition-colors'
        : 'tts-rate-btn px-2.5 py-1.5 rounded-lg text-sm font-semibold border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors';
    });
  }

  function speakCurrentChunk(token) {
    if (token !== ttsState.sessionToken) return;
    if (ttsState.index >= ttsState.chunks.length) { stopTTS(); return; }
    var utter = new SpeechSynthesisUtterance(ttsState.chunks[ttsState.index]);
    utter.lang = ttsState.lang || 'vi-VN';
    utter.rate = ttsState.rate;
    var voice = ttsState.voice || selectBestVoice(utter.lang);
    if (voice) { ttsState.voice = voice; utter.voice = voice; }
    utter.onend = function () {
      if (token !== ttsState.sessionToken || ttsState.isPaused) return;
      ttsState.index += 1;
      if (ttsState.index < ttsState.chunks.length) { updateTTSBarUI(); speakCurrentChunk(token); }
      else stopTTS();
    };
    utter.onerror = function (ev) {
      if (token !== ttsState.sessionToken) return;
      if (ev && (ev.error === 'interrupted' || ev.error === 'canceled')) return;
      stopTTS();
    };
    updateTTSBarUI();
    window.speechSynthesis.speak(utter);
  }

  function startTTS(id, title, text, lang) {
    if (!('speechSynthesis' in window)) {
      alert('Trình duyệt hiện tại không hỗ trợ đọc giọng nói (Web Speech API).');
      return;
    }
    if (ttsState.isPlaying && ttsState.activeId && id && ttsState.activeId === id) {
      stopTTS();
      return;
    }
    var chunks = splitTextToChunks(text);
    if (!chunks.length) return;
    var chosenLang = lang || 'vi-VN';
    window.speechSynthesis.cancel();
    ttsState.sessionToken += 1;
    ttsState.activeId = id || null;
    ttsState.title = title || 'Đang đọc nội dung';
    ttsState.lang = chosenLang;
    ttsState.chunks = chunks;
    ttsState.index = 0;
    ttsState.isPlaying = true;
    ttsState.isPaused = false;
    ttsState.voice = selectBestVoice(chosenLang);
    ensureTTSBar();
    speakCurrentChunk(ttsState.sessionToken);
  }

  function stopTTS() {
    ttsState.sessionToken += 1;
    ttsState.activeId = null;
    ttsState.chunks = [];
    ttsState.index = 0;
    ttsState.isPlaying = false;
    ttsState.isPaused = false;
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    updateTTSBarUI();
  }

  function togglePauseTTS() {
    if (!('speechSynthesis' in window)) return;
    if (!ttsState.isPlaying && !ttsState.isPaused) return;
    if (!ttsState.isPaused) {
      ttsState.isPaused = true;
      ttsState.isPlaying = false;
      window.speechSynthesis.cancel();
      updateTTSBarUI();
    } else {
      ttsState.isPaused = false;
      ttsState.isPlaying = true;
      ttsState.sessionToken += 1;
      speakCurrentChunk(ttsState.sessionToken);
    }
  }

  function setTTSRate(r) {
    var rate = parseFloat(r);
    if (isNaN(rate) || rate < 0.5 || rate > 2.0) return;
    ttsState.rate = rate;
    updateTTSBarUI();
    if (ttsState.isPlaying && !ttsState.isPaused && ttsState.chunks.length) {
      window.speechSynthesis.cancel();
      ttsState.sessionToken += 1;
      speakCurrentChunk(ttsState.sessionToken);
    }
  }

  if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = function () { ttsState.voice = selectBestVoice(ttsState.lang); };
    window.addEventListener('beforeunload', function () { window.speechSynthesis.cancel(); });
  }

  /* =========================================================================
   * 3. SAO CHÉP LINK CHIA SẺ copyShareLink(btnId)
   * ========================================================================= */
  function copyShareLink(btnId) {
    var url = window.location.href;
    var btn = btnId ? document.getElementById(btnId) : null;
    function showCopiedFeedback() {
      if (!btn) return;
      if (!btn.dataset.origHtml) btn.dataset.origHtml = btn.innerHTML;
      btn.innerHTML = '✅ Đã sao chép link!';
      clearTimeout(btn._copyTimer);
      btn._copyTimer = setTimeout(function () {
        if (btn.dataset.origHtml) btn.innerHTML = btn.dataset.origHtml;
      }, 2000);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(showCopiedFeedback).catch(function () { fallbackCopy(url, showCopiedFeedback); });
    } else {
      fallbackCopy(url, showCopiedFeedback);
    }
  }

  function fallbackCopy(text, onDone) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      if (onDone) onDone();
    } catch (e) {
      window.prompt('Sao chép đường link bên dưới:', text);
    }
  }

  /* =========================================================================
   * 4. TRÍ NHỚ TINH THÔNG XUYÊN TRANG (SubjectProgress v3.2 + KHTNProgress Compat)
   * ========================================================================= */
  var PROG_KEY = (function () {
    var base = THEME_KEY.replace(/_theme$/, '');
    return (base || 'khtn6') + '_progress_v1';
  })();

  function readProgress() {
    var base = {
      lessons: {},
      principles: { hk1: {} },
      tasks: { hk1: {} },
      hk1Principles: {},
      hk1Tasks: {},
      exams: {},
      visitedNodes: {},
      lastVisited: null,
      blitz: {},
      essays: {}
    };
    try {
      var raw = localStorage.getItem(PROG_KEY);
      if (!raw) return base;
      var p = JSON.parse(raw);
      if (!p || typeof p !== 'object') return base;
      base.lessons = (p.lessons && typeof p.lessons === 'object') ? p.lessons : {};
      base.principles = (p.principles && typeof p.principles === 'object') ? p.principles : {};
      if (!base.principles.hk1 || typeof base.principles.hk1 !== 'object') base.principles.hk1 = {};
      if (p.hk1Principles && typeof p.hk1Principles === 'object') {
        Object.keys(p.hk1Principles).forEach(function (k) { if (p.hk1Principles[k]) base.principles.hk1[k] = true; });
      }
      base.hk1Principles = base.principles.hk1;

      base.tasks = (p.tasks && typeof p.tasks === 'object') ? p.tasks : {};
      if (!base.tasks.hk1 || typeof base.tasks.hk1 !== 'object') base.tasks.hk1 = {};
      if (p.hk1Tasks && typeof p.hk1Tasks === 'object') {
        Object.keys(p.hk1Tasks).forEach(function (k) { if (p.hk1Tasks[k]) base.tasks.hk1[k] = true; });
      }
      base.hk1Tasks = base.tasks.hk1;

      base.exams = (p.exams && typeof p.exams === 'object') ? p.exams : {};
      base.visitedNodes = (p.visitedNodes && typeof p.visitedNodes === 'object') ? p.visitedNodes : {};
      base.lastVisited = p.lastVisited || null;
      base.blitz = (p.blitz && typeof p.blitz === 'object') ? p.blitz : {};
      base.essays = (p.essays && typeof p.essays === 'object') ? p.essays : {};
      return base;
    } catch (e) {
      return base;
    }
  }

  function writeProgress(data) {
    try { localStorage.setItem(PROG_KEY, JSON.stringify(data)); } catch (e) {}
    return data;
  }

  var SubjectProgress = {
    load: readProgress,
    getAll: readProgress,
    saveLessonStars: function (lessonId, stars, maxStars) {
      if (!lessonId) return null;
      var data = readProgress();
      var prev = data.lessons[lessonId];
      var s = Math.max(0, Number(stars) || 0);
      var m = Math.max(1, Number(maxStars) || 5);
      var best = prev ? Math.max(prev.stars || 0, s) : s;
      data.lessons[lessonId] = { stars: best, max: m, total: m, ts: Date.now() };
      writeProgress(data);
      return data.lessons[lessonId];
    },
    getLessonStars: function (lessonId) {
      var data = readProgress();
      return data.lessons[lessonId] || null;
    },
    markPrincipleDone: function (pageId, principleId, done) {
      if (!pageId || !principleId) return null;
      var data = readProgress();
      if (!data.principles[pageId]) data.principles[pageId] = {};
      if (done === false) delete data.principles[pageId][principleId];
      else data.principles[pageId][principleId] = true;
      if (pageId === 'hk1') data.hk1Principles = data.principles.hk1;
      writeProgress(data);
      return data.principles[pageId];
    },
    getPrinciplesDone: function (pageId) {
      var data = readProgress();
      return data.principles[pageId || 'hk1'] || {};
    },
    setPrincipleDone: function (id, done) {
      return this.markPrincipleDone('hk1', id, done !== false);
    },
    togglePrinciple: function (id) {
      var cur = this.getPrinciplesDone('hk1');
      return this.markPrincipleDone('hk1', id, !cur[id]);
    },
    markTaskDone: function (pageIdOrTaskId, taskIdOrDone, maybeDone) {
      var data = readProgress();
      var pageId = 'hk1';
      var taskId = pageIdOrTaskId;
      var done = true;
      if (typeof taskIdOrDone === 'string') {
        pageId = pageIdOrTaskId;
        taskId = taskIdOrDone;
        done = maybeDone !== false;
      } else {
        done = taskIdOrDone !== false;
      }
      if (!taskId) return null;
      if (!data.tasks[pageId]) data.tasks[pageId] = {};
      if (done === false) delete data.tasks[pageId][taskId];
      else data.tasks[pageId][taskId] = true;
      if (pageId === 'hk1') data.hk1Tasks = data.tasks.hk1;
      writeProgress(data);
      return data.tasks[pageId];
    },
    getTasksDone: function (pageId) {
      var data = readProgress();
      return data.tasks[pageId || 'hk1'] || {};
    },
    saveBestScore: function (examId, score10) {
      if (!examId) return null;
      var data = readProgress();
      var val = Math.round(Math.max(0, Math.min(10, Number(score10) || 0)) * 100) / 100;
      var prev = data.exams[examId];
      var best = prev ? Math.max(prev.best || 0, val) : val;
      data.exams[examId] = { best: best, last: val, ts: Date.now() };
      writeProgress(data);
      return data.exams[examId];
    },
    saveExamScore: function (examId, score10) {
      return this.saveBestScore(examId, score10);
    },
    getBestScore: function (examId) {
      var data = readProgress();
      return data.exams[examId] || null;
    },
    markNodeVisited: function (nodeKey) {
      if (!nodeKey) return null;
      var data = readProgress();
      data.visitedNodes[nodeKey] = true;
      return writeProgress(data);
    },
    getVisitedNodes: function () {
      var data = readProgress();
      return data.visitedNodes || {};
    },
    saveLastVisited: function (entry) {
      if (!entry || !entry.href) return null;
      var data = readProgress();
      data.lastVisited = { href: entry.href, title: entry.title || '', path: entry.path || '', ts: Date.now() };
      return writeProgress(data);
    },
    getLastVisited: function () {
      var data = readProgress();
      return data.lastVisited || null;
    },
    saveBlitzBest: function (pageId, score, maxStreak) {
      if (!pageId) return null;
      var data = readProgress();
      var s = Math.max(0, Number(score) || 0);
      var st = Math.max(0, Number(maxStreak) || 0);
      var prev = data.blitz[pageId] || { best: 0, maxStreak: 0 };
      data.blitz[pageId] = {
        best: Math.max(prev.best || 0, s),
        last: s,
        maxStreak: Math.max(prev.maxStreak || 0, st),
        ts: Date.now()
      };
      writeProgress(data);
      return data.blitz[pageId];
    },
    getBlitzBest: function (pageId) {
      var data = readProgress();
      return data.blitz[pageId] || null;
    },
    markEssayMastered: function (pageId, essayId, mastered) {
      if (!pageId || !essayId) return null;
      var data = readProgress();
      if (!data.essays[pageId]) data.essays[pageId] = {};
      if (mastered === false) delete data.essays[pageId][essayId];
      else data.essays[pageId][essayId] = true;
      writeProgress(data);
      return data.essays[pageId];
    },
    getEssaysMastered: function (pageId) {
      var data = readProgress();
      return data.essays[pageId] || {};
    },
    getSummary: function () {
      var data = readProgress();
      var totalStars = 0;
      var lessonsCompleted = 0;
      Object.keys(data.lessons).forEach(function (k) {
        var it = data.lessons[k];
        if (it && it.stars) totalStars += Number(it.stars) || 0;
        if (it && it.stars >= (it.max || it.total || 5)) lessonsCompleted += 1;
      });
      var dynamicMaxStars = 55;
      try {
        var cfg = window.SUBJECT_ATLAS_CONFIG;
        if (cfg && Array.isArray(cfg.atlas)) {
          var seenIds = {};
          var scan = function (arr) {
            (arr || []).forEach(function (node) {
              if (node && node.lessonId && !seenIds[node.lessonId]) seenIds[node.lessonId] = true;
              if (node && node.items) scan(node.items);
              if (node && node.children) scan(node.children);
            });
          };
          scan(cfg.atlas);
          var count = Object.keys(seenIds).length;
          if (count > 0) dynamicMaxStars = count * 5;
        }
      } catch (e) {}
      var hk1Principles = Object.keys(data.principles.hk1 || {}).length;
      var hk1Tasks = Object.keys(data.tasks.hk1 || {}).length;
      return {
        totalStars: totalStars,
        maxStars: dynamicMaxStars,
        lessonsCompleted: lessonsCompleted,
        lessonsDone: Object.keys(data.lessons).length,
        visitedCount: Object.keys(data.visitedNodes || {}).length,
        hk1Principles: hk1Principles,
        hk1Tasks: hk1Tasks,
        hk1ExamBest: data.exams.hk1 ? data.exams.hk1.best : null,
        exams: data.exams,
        blitz: data.blitz,
        lastVisited: data.lastVisited || null
      };
    }
  };

  window.applyTheme = applyTheme;
  window.toggleTheme = toggleTheme;
  window.startTTS = startTTS;
  window.stopTTS = stopTTS;
  window.togglePauseTTS = togglePauseTTS;
  window.setTTSRate = setTTSRate;
  window.copyShareLink = copyShareLink;
  window.SubjectProgress = SubjectProgress;
  window.KHTNProgress = SubjectProgress;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { initTheme(); ensureTTSBar(); });
  } else {
    initTheme();
    ensureTTSBar();
  }
})();
