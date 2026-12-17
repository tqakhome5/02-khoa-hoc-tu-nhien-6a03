/**
 * assets/study-arcade.js — KHTNArcade: Động Cơ 3 Lớp Gây Hứng Thú Tuổi 11 (KHTN 6 · 6A03 · Chuẩn v3.2)
 * Giữ 100% độ chi tiết chuẩn barem 10 điểm, không lặp code giữa 5 trang Ôn thi & Tổng quan:
 *  Lớp 1: 🏅 Thanh Cấp bậc & Danh hiệu sống 0%–100% (Tân binh → Thám hiểm → Chuyên gia 9+ → Huyền thoại 10 Điểm)
 *  Lớp 2: ⚡ Đấu Phản xạ 60s Combo Streak 🔥 (>= 20 câu chi tiết, Web Audio bật/tắt, câu chốt mỗi chạm, bảng đúng câu sai)
 *  Lớp 3: 🃏 Active Recall Song Song (🙈 Che ô bảng so sánh + Tự luận 2 chế độ Danh sách barem ↔ Flashcard + 🔊 TTS + tự chấm)
 */
(function () {
  'use strict';

  var MUTE_KEY = 'khtn6_sfx_muted';
  var audioCtx = null;

  function isMuted() {
    try { return localStorage.getItem(MUTE_KEY) === '1'; } catch (e) { return false; }
  }

  function setMuted(val) {
    try { localStorage.setItem(MUTE_KEY, val ? '1' : '0'); } catch (e) {}
  }

  function playSfx(type) {
    if (isMuted()) return;
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      var now = audioCtx.currentTime;
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === 'ok') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.12);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.start(now);
        osc.stop(now + 0.19);
      } else if (type === 'streak') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(587.33, now);
        osc.frequency.setValueAtTime(783.99, now + 0.08);
        osc.frequency.setValueAtTime(1046.5, now + 0.16);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
        osc.start(now);
        osc.stop(now + 0.29);
      } else if (type === 'err') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(145, now + 0.16);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.21);
      } else if (type === 'finish') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.1);
        osc.frequency.setValueAtTime(783.99, now + 0.2);
        osc.frequency.setValueAtTime(1046.5, now + 0.3);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
        osc.start(now);
        osc.stop(now + 0.5);
      }
    } catch (e) {}
  }

  function escHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* =========================================================================
   * LỚP 1: THANH CẤP BẬC & DANH HIỆU SỐNG (0%–100%)
   * ========================================================================= */
  var rankRegistry = {};

  function getTier(pct) {
    if (pct >= 90) return { idx: 3, icon: '👑', name: 'Huyền thoại 10 Điểm', nextHint: 'Khải đã chạm đỉnh phong độ 10 điểm!' };
    if (pct >= 70) return { idx: 2, icon: '🛡️', name: 'Chuyên gia 9+', nextHint: 'Còn ' + (90 - pct) + '% nữa để lên Huyền thoại 10 Điểm!' };
    if (pct >= 35) return { idx: 1, icon: '⚔️', name: 'Thám hiểm', nextHint: 'Còn ' + (70 - pct) + '% nữa để đạt Chuyên gia 9+!' };
    return { idx: 0, icon: '🧭', name: 'Tân binh', nextHint: 'Hoàn thành thêm mục học hoặc Phản xạ 60s để lên hạng Thám hiểm!' };
  }

  function renderRankBar(id) {
    var cfg = rankRegistry[id];
    if (!cfg) return;
    var el = document.getElementById(cfg.containerId);
    if (!el) return;
    var res = cfg.compute();
    var pct = Math.max(0, Math.min(100, Math.round(res.pct || 0)));
    var tier = getTier(pct);
    var tiers = [
      { min: 0, label: '🧭 Tân binh' },
      { min: 35, label: '⚔️ Thám hiểm' },
      { min: 70, label: '🛡️ Chuyên gia 9+' },
      { min: 90, label: '👑 Huyền thoại 10đ' }
    ];
    el.innerHTML =
      '<div class="khtn-rank-card">' +
        '<div class="khtn-rank-row">' +
          '<div class="khtn-rank-badge">' +
            '<span aria-hidden="true">' + tier.icon + '</span>' +
            '<span>Hạng hiện tại: ' + tier.name + '</span>' +
          '</div>' +
          '<span class="khtn-rank-pct">' + pct + '% tinh thông</span>' +
        '</div>' +
        '<div class="khtn-rank-track" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100">' +
          '<div class="khtn-rank-fill" style="width:' + pct + '%"></div>' +
        '</div>' +
        '<div class="khtn-rank-row">' +
          '<div class="khtn-rank-tiers">' +
            tiers.map(function (t) {
              return '<span class="' + (pct >= t.min ? 'is-reached' : '') + '">' + t.label + '</span>';
            }).join('') +
          '</div>' +
          '<span class="text-sm khtn-muted font-semibold">' + escHtml(res.detail || tier.nextHint) + '</span>' +
        '</div>' +
      '</div>';
  }

  function mountRankBar(containerId, cfg) {
    var id = cfg.id || containerId;
    rankRegistry[id] = { containerId: containerId, compute: cfg.compute };
    renderRankBar(id);
    return id;
  }

  function refreshRank(id) {
    if (id) renderRankBar(id);
    else Object.keys(rankRegistry).forEach(renderRankBar);
  }

  /* =========================================================================
   * LỚP 2: ĐẤU PHẢN XẠ 60 GIÂY (COMBO STREAK 🔥 + WEB AUDIO + BẢNG CÂU SAI)
   * ========================================================================= */
  function shuffleArr(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i]; copy[i] = copy[j]; copy[j] = tmp;
    }
    return copy;
  }

  function mountBlitz60(containerId, cfg) {
    var root = document.getElementById(containerId);
    if (!root) return;
    var pageId = cfg.pageId || 'khtn';
    var title = cfg.title || '⚡ Đấu Phản xạ 60 giây';
    var subtitle = cfg.subtitle || 'Trả lời siêu tốc trong 60 giây — giữ chuỗi đúng liên tiếp (Combo Streak 🔥) để nhân điểm!';
    var bank = cfg.questions || [];

    var state = {
      running: false,
      timeLeft: 60,
      score: 0,
      streak: 0,
      maxStreak: 0,
      correct: 0,
      answered: 0,
      queue: [],
      qIdx: 0,
      locked: false,
      wrongList: [],
      timer: null,
      nextTimer: null
    };

    function getBest() {
      var api = window.SubjectProgress || window.KHTNProgress;
      return (api && api.getBlitzBest) ? api.getBlitzBest(pageId) : null;
    }

    function stopTimers() {
      if (state.timer) { clearInterval(state.timer); state.timer = null; }
      if (state.nextTimer) { clearTimeout(state.nextTimer); state.nextTimer = null; }
    }

    function renderIdle() {
      stopTimers();
      var best = getBest();
      var muted = isMuted();
      root.innerHTML =
        '<div class="khtn-blitz-box">' +
          '<div class="flex flex-wrap items-start justify-between gap-3">' +
            '<div class="space-y-1">' +
              '<h2 class="text-xl font-extrabold">' + escHtml(title) + '</h2>' +
              '<p class="text-base khtn-muted khtn-prose">' + escHtml(subtitle) + '</p>' +
            '</div>' +
            '<button type="button" data-blitz-mute="1" class="khtn-cta-subtle">' + (muted ? '🔇 Âm thanh: Tắt' : '🔊 Âm thanh: Bật') + '</button>' +
          '</div>' +
          '<div class="khtn-blitz-hud">' +
            '<span class="khtn-blitz-stat">📚 Ngân hàng: ' + bank.length + ' câu chi tiết</span>' +
            '<span class="khtn-blitz-stat">⏱️ Thời gian: 60 giây</span>' +
            '<span class="khtn-blitz-stat">🏆 Kỉ lục của Khải: ' + (best ? (best.best + ' điểm (Combo 🔥' + best.maxStreak + ')') : 'Chưa lập kỉ lục') + '</span>' +
          '</div>' +
          '<div class="flex flex-wrap items-center gap-3">' +
            '<button type="button" data-blitz-start="1" class="khtn-cta">⚡ Bắt đầu 60 giây ngay!</button>' +
            '<span class="text-sm khtn-muted font-semibold">Đúng liên tiếp 3 câu → nhân x2 điểm · 5 câu → nhân x3 điểm!</span>' +
          '</div>' +
        '</div>';
      bindCommonControls();
      var startBtn = root.querySelector('[data-blitz-start]');
      if (startBtn) startBtn.addEventListener('click', startGame);
    }

    function bindCommonControls() {
      var mBtn = root.querySelector('[data-blitz-mute]');
      if (mBtn) {
        mBtn.addEventListener('click', function () {
          var next = !isMuted();
          setMuted(next);
          mBtn.textContent = next ? '🔇 Âm thanh: Tắt' : '🔊 Âm thanh: Bật';
          if (!next) playSfx('ok');
        });
      }
    }

    function getNextQuestion() {
      if (state.qIdx >= state.queue.length) {
        state.queue = shuffleArr(bank);
        state.qIdx = 0;
      }
      return state.queue[state.qIdx++];
    }

    function startGame() {
      stopTimers();
      state.running = true;
      state.timeLeft = 60;
      state.score = 0;
      state.streak = 0;
      state.maxStreak = 0;
      state.correct = 0;
      state.answered = 0;
      state.wrongList = [];
      state.queue = shuffleArr(bank);
      state.qIdx = 0;
      state.locked = false;
      renderQuestion(getNextQuestion());
      state.timer = setInterval(function () {
        state.timeLeft -= 1;
        var tEl = root.querySelector('[data-blitz-time]');
        if (tEl) tEl.textContent = '⏱️ ' + state.timeLeft + 's';
        if (state.timeLeft <= 0) finishGame();
      }, 1000);
    }

    function renderQuestion(item) {
      if (!state.running) return;
      state.locked = false;
      var mult = state.streak >= 5 ? 3 : (state.streak >= 3 ? 2 : 1);
      var muted = isMuted();
      root.innerHTML =
        '<div class="khtn-blitz-box">' +
          '<div class="khtn-blitz-hud">' +
            '<span class="khtn-blitz-stat" data-blitz-time="1">⏱️ ' + state.timeLeft + 's</span>' +
            '<span class="khtn-blitz-stat">⭐ Điểm: ' + state.score + '</span>' +
            '<span class="khtn-blitz-stat">🔥 Chuỗi: ' + state.streak + ' (x' + mult + ')</span>' +
            '<div class="flex items-center gap-2">' +
              '<button type="button" data-blitz-mute="1" class="khtn-cta-subtle">' + (muted ? '🔇 Tắt tiếng' : '🔊 Bật tiếng') + '</button>' +
              '<button type="button" data-blitz-stop="1" class="khtn-cta-subtle">⏹ Kết thúc</button>' +
            '</div>' +
          '</div>' +
          '<div class="space-y-3">' +
            '<p class="text-lg font-extrabold leading-snug">' + escHtml(item.q) + '</p>' +
            '<div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">' +
              item.opts.map(function (opt, idx) {
                return '<button type="button" class="khtn-blitz-opt" data-bopt="' + idx + '"><strong>' + String.fromCharCode(65 + idx) + '.</strong> ' + escHtml(opt) + '</button>';
              }).join('') +
            '</div>' +
            '<div id="' + containerId + '_fb" class="hidden rounded-xl p-3.5 text-base leading-relaxed border"></div>' +
          '</div>' +
        '</div>';

      bindCommonControls();
      var stopBtn = root.querySelector('[data-blitz-stop]');
      if (stopBtn) stopBtn.addEventListener('click', finishGame);

      root.querySelectorAll('[data-bopt]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (state.locked || !state.running) return;
          state.locked = true;
          var chosen = Number(btn.getAttribute('data-bopt'));
          var isOk = (chosen === item.ans);
          state.answered += 1;
          var fb = document.getElementById(containerId + '_fb');
          root.querySelectorAll('[data-bopt]').forEach(function (b, bi) {
            b.disabled = true;
            if (bi === item.ans) b.classList.add('is-ok');
            else if (bi === chosen && !isOk) b.classList.add('is-err');
          });

          if (isOk) {
            state.correct += 1;
            state.streak += 1;
            if (state.streak > state.maxStreak) state.maxStreak = state.streak;
            var curMult = state.streak >= 5 ? 3 : (state.streak >= 3 ? 2 : 1);
            var gained = 10 * curMult;
            state.score += gained;
            playSfx(state.streak >= 3 ? 'streak' : 'ok');
            fb.className = 'rounded-xl p-3.5 text-base leading-relaxed border border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/50';
            fb.innerHTML = '<strong>✅ Chuẩn xác! +' + gained + ' điểm</strong> (Combo 🔥' + state.streak + ') — ' + escHtml(item.tip);
          } else {
            state.streak = 0;
            state.wrongList.push({ q: item.q, chosen: item.opts[chosen], correct: item.opts[item.ans], tip: item.tip });
            playSfx('err');
            fb.className = 'rounded-xl p-3.5 text-base leading-relaxed border border-rose-300 dark:border-rose-700 bg-rose-50 dark:bg-rose-950/50';
            fb.innerHTML = '<strong>💡 Chốt lại:</strong> Đáp án đúng là <strong>' + escHtml(item.opts[item.ans]) + '</strong> — ' + escHtml(item.tip);
          }

          state.nextTimer = setTimeout(function () {
            if (state.running && state.timeLeft > 0) renderQuestion(getNextQuestion());
          }, isOk ? 950 : 1750);
        });
      });
    }

    function finishGame() {
      stopTimers();
      state.running = false;
      playSfx('finish');
      var api = window.SubjectProgress || window.KHTNProgress;
      var best = (api && api.saveBlitzBest) ? api.saveBlitzBest(pageId, state.score, state.maxStreak) : null;
      if (typeof cfg.onFinish === 'function') cfg.onFinish(state, best);
      refreshRank();
      if (window.SubjectAtlas && window.SubjectAtlas.refresh) window.SubjectAtlas.refresh();

      var acc = state.answered ? Math.round((state.correct / state.answered) * 100) : 0;
      var wrongHtml = state.wrongList.length
        ? '<div class="space-y-2.5">' +
            '<h3 class="text-lg font-extrabold text-rose-700 dark:text-rose-300">🔎 Soi lại đúng ' + state.wrongList.length + ' câu Khải vừa nhầm</h3>' +
            state.wrongList.map(function (w, i) {
              return '<div class="rounded-xl p-3.5 border border-rose-200 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-950/40 space-y-1 text-base">' +
                '<p class="font-bold">' + (i + 1) + '. ' + escHtml(w.q) + '</p>' +
                '<p>❌ Khải chọn: <span class="text-rose-700 dark:text-rose-300 font-semibold">' + escHtml(w.chosen) + '</span> · ✅ Đáp án đúng: <strong class="text-emerald-700 dark:text-emerald-300">' + escHtml(w.correct) + '</strong></p>' +
                '<p class="khtn-muted">💡 ' + escHtml(w.tip) + '</p>' +
              '</div>';
            }).join('') +
          '</div>'
        : '<div class="rounded-xl p-4 border border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 text-base font-bold text-emerald-800 dark:text-emerald-200">🎉 Tuyệt vời! Không sai câu nào trong lượt phản xạ vừa rồi!</div>';

      root.innerHTML =
        '<div class="khtn-blitz-box">' +
          '<div class="flex flex-wrap items-center justify-between gap-3">' +
            '<h2 class="text-xl font-extrabold">🏁 Kết quả Đấu Phản xạ 60 giây</h2>' +
            '<button type="button" data-blitz-again="1" class="khtn-cta">🔁 Đấu lượt mới phá kỉ lục!</button>' +
          '</div>' +
          '<div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 khtn-nums">' +
            '<div class="khtn-surface-soft p-3 text-center"><div class="text-sm khtn-muted font-semibold">Điểm lượt này</div><div class="text-2xl font-extrabold" style="color:var(--page-accent)">' + state.score + '</div></div>' +
            '<div class="khtn-surface-soft p-3 text-center"><div class="text-sm khtn-muted font-semibold">Chuỗi cao nhất</div><div class="text-2xl font-extrabold">🔥 ' + state.maxStreak + '</div></div>' +
            '<div class="khtn-surface-soft p-3 text-center"><div class="text-sm khtn-muted font-semibold">Đúng / Tổng</div><div class="text-2xl font-extrabold">' + state.correct + '/' + state.answered + ' (' + acc + '%)</div></div>' +
            '<div class="khtn-surface-soft p-3 text-center"><div class="text-sm khtn-muted font-semibold">Kỉ lục cá nhân</div><div class="text-2xl font-extrabold">🏆 ' + (best ? best.best : state.score) + '</div></div>' +
          '</div>' +
          wrongHtml +
        '</div>';

      var againBtn = root.querySelector('[data-blitz-again]');
      if (againBtn) againBtn.addEventListener('click', startGame);
    }

    renderIdle();
  }

  /* =========================================================================
   * LỚP 3A: CHẾ ĐỘ 🙈 CHE Ô TỰ KIỂM TRA TRÊN BẢNG SO SÁNH / BẪY THI
   * ========================================================================= */
  function enhanceMaskTables(rootSelector) {
    var scope = rootSelector ? document.querySelector(rootSelector) : document;
    if (!scope) return;
    var tables = scope.querySelectorAll('table.khtn-maskable-table');
    tables.forEach(function (tbl, idx) {
      if (tbl.dataset.maskEnhanced === '1') return;
      tbl.dataset.maskEnhanced = '1';

      tbl.querySelectorAll('tbody tr').forEach(function (tr) {
        var cells = tr.querySelectorAll('td');
        cells.forEach(function (td, ci) {
          if (ci > 0) {
            td.classList.add('khtn-mask-cell');
            td.addEventListener('click', function () {
              if (tbl.classList.contains('khtn-mask-active')) {
                td.classList.toggle('is-revealed');
                playSfx('ok');
              }
            });
          }
        });
      });

      var wrap = tbl.parentElement;
      if (!wrap) return;
      var bar = document.createElement('div');
      bar.className = 'khtn-mask-bar';
      var btnId = 'maskBtn_' + idx + '_' + Math.floor(Math.random() * 10000);
      bar.innerHTML =
        '<span class="text-sm font-bold khtn-muted">🧠 Tự kiểm tra chủ động (Active Recall):</span>' +
        '<button type="button" id="' + btnId + '" class="khtn-cta-subtle">🙈 Che ô để tự nhẩm</button>';
      wrap.parentNode.insertBefore(bar, wrap);

      var btn = document.getElementById(btnId);
      btn.addEventListener('click', function () {
        var on = !tbl.classList.contains('khtn-mask-active');
        tbl.classList.toggle('khtn-mask-active', on);
        tbl.querySelectorAll('.khtn-mask-cell').forEach(function (c) { c.classList.remove('is-revealed'); });
        btn.textContent = on ? '👁️ Hiện toàn bộ đáp án' : '🙈 Che ô để tự nhẩm';
      });
    });
  }

  /* =========================================================================
   * LỚP 3B: TỰ LUẬN SONG SONG 2 CHẾ ĐỘ (DANH SÁCH BAREM ↔ FLASHCARD ACTIVE RECALL)
   * ========================================================================= */
  function mountDualEssays(containerId, cfg) {
    var root = document.getElementById(containerId);
    if (!root) return;
    var pageId = cfg.pageId || 'khtn';
    var items = cfg.items || [];
    var mode = 'list';
    var fcIdx = 0;
    var fcFlipped = false;

    function getMasteredMap() {
      var api = window.SubjectProgress || window.KHTNProgress;
      return (api && api.getEssaysMastered) ? api.getEssaysMastered(pageId) : {};
    }

    function setMastered(id, val) {
      var api = window.SubjectProgress || window.KHTNProgress;
      if (api && api.markEssayMastered) api.markEssayMastered(pageId, id, val);
      if (typeof cfg.onChange === 'function') cfg.onChange();
      refreshRank();
    }

    function speakItem(it) {
      if (typeof window.startTTS === 'function') {
        var plain = (it.q + '. Từ khoá barem: ' + (it.keywords || []).join(', ') + '. Dàn ý trả lời: ' + (it.plainAnswer || it.a.replace(/<[^>]+>/g, ' ')));
        window.startTTS('essay-' + pageId + '-' + it.id, it.q, plain);
      }
    }

    function render() {
      var mastered = getMasteredMap();
      var doneCount = items.filter(function (it) { return !!mastered[it.id]; }).length;

      var toolbar =
        '<div class="flex flex-wrap items-center justify-between gap-3 mb-4">' +
          '<div class="khtn-seg-group" role="tablist" aria-label="Chế độ ôn Tự luận">' +
            '<button type="button" data-emode="list" class="khtn-seg-btn ' + (mode === 'list' ? 'is-active' : '') + '">📋 Danh sách đầy đủ barem (' + items.length + ')</button>' +
            '<button type="button" data-emode="flashcard" class="khtn-seg-btn ' + (mode === 'flashcard' ? 'is-active' : '') + '">🃏 Flashcard tự nói 5 giây</button>' +
          '</div>' +
          '<span class="khtn-star-pill khtn-nums">😎 Trúng phóc: ' + doneCount + ' / ' + items.length + ' câu</span>' +
        '</div>';

      if (mode === 'list') {
        var listHtml = items.map(function (it, idx) {
          var isDone = !!mastered[it.id];
          var kwHtml = (it.keywords && it.keywords.length)
            ? '<div class="flex flex-wrap gap-1.5 mt-2">' +
                it.keywords.map(function (kw) {
                  return '<span class="px-2.5 py-1 rounded-lg text-sm font-bold bg-amber-100/80 dark:bg-amber-900/40 text-amber-900 dark:text-amber-200">🔑 ' + escHtml(kw) + '</span>';
                }).join('') +
              '</div>'
            : '';
          return '<div class="khtn-surface p-4 md:p-5 space-y-3" style="border-left: 3px solid ' + (isDone ? '#15803D' : 'var(--page-accent)') + ';">' +
            '<div class="flex flex-wrap items-start justify-between gap-2">' +
              '<h3 class="text-base md:text-lg font-extrabold leading-snug">' + (idx + 1) + '. ' + escHtml(it.q) + '</h3>' +
              '<span class="text-sm font-bold ' + (isDone ? 'text-emerald-700 dark:text-emerald-300' : 'khtn-muted') + '">' + (isDone ? '😎 Đã trúng phóc' : '📝 Chưa chốt') + '</span>' +
            '</div>' +
            kwHtml +
            '<div class="text-base leading-relaxed text-slate-700 dark:text-slate-200">' + it.a + '</div>' +
            '<div class="flex flex-wrap items-center gap-2 pt-1">' +
              '<button type="button" data-espeak="' + idx + '" class="khtn-cta-subtle">🔊 Nghe dàn ý</button>' +
              '<button type="button" data-erate-ok="' + escHtml(it.id) + '" class="khtn-cta-subtle">' + (isDone ? '✅ Đã thuộc' : '😎 Trúng phóc') + '</button>' +
              (isDone ? '<button type="button" data-erate-retry="' + escHtml(it.id) + '" class="khtn-cta-subtle">😅 Luyện lại</button>' : '') +
            '</div>' +
          '</div>';
        }).join('');
        root.innerHTML = toolbar + '<div class="space-y-4">' + listHtml + '</div>';
      } else {
        var cur = items[fcIdx] || items[0];
        var curDone = !!mastered[cur.id];
        var curKw = (cur.keywords && cur.keywords.length)
          ? '<div class="flex flex-wrap gap-1.5">' +
              cur.keywords.map(function (kw) {
                return '<span class="px-2.5 py-1 rounded-lg text-sm font-bold bg-amber-100/80 dark:bg-amber-900/40 text-amber-900 dark:text-amber-200">🔑 ' + escHtml(kw) + '</span>';
              }).join('') +
            '</div>'
          : '';
        root.innerHTML = toolbar +
          '<div class="khtn-essay-fc-card">' +
            '<div class="flex flex-wrap items-center justify-between gap-2">' +
              '<span class="text-sm font-extrabold khtn-nums" style="color:var(--page-accent)">Thẻ ' + (fcIdx + 1) + ' / ' + items.length + '</span>' +
              '<span class="text-sm font-bold ' + (curDone ? 'text-emerald-700 dark:text-emerald-300' : 'khtn-muted') + '">' + (curDone ? '😎 Đã trúng phóc' : '🎯 Tự nói 5 giây trước khi lật') + '</span>' +
            '</div>' +
            '<h3 class="text-lg md:text-xl font-extrabold leading-snug">' + escHtml(cur.q) + '</h3>' +
            (!fcFlipped
              ? '<div class="p-4 rounded-xl khtn-surface-soft text-base khtn-muted space-y-3">' +
                  '<p>Khải thử tự nhẩm to <strong>2–3 từ khoá cốt lõi</strong> trong 5 giây rồi bấm lật xem dàn ý chuẩn barem 10 điểm nhé!</p>' +
                  '<button type="button" data-fc-flip="1" class="khtn-cta">🃏 Lật xem từ khoá &amp; dàn ý barem</button>' +
                '</div>'
              : '<div class="space-y-3 p-4 rounded-xl khtn-surface-soft">' +
                  curKw +
                  '<div class="text-base leading-relaxed text-slate-800 dark:text-slate-100">' + cur.a + '</div>' +
                  '<div class="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200 dark:border-slate-700">' +
                    '<button type="button" data-espeak="' + fcIdx + '" class="khtn-cta-subtle">🔊 Nghe đọc</button>' +
                    '<button type="button" data-fc-rate="ok" class="khtn-cta">😎 Trúng phóc!</button>' +
                    '<button type="button" data-fc-rate="retry" class="khtn-cta-subtle">😅 Luyện lại sau</button>' +
                  '</div>' +
                '</div>') +
            '<div class="flex items-center justify-between gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">' +
              '<button type="button" data-fc-prev="1" class="khtn-cta-subtle">← Câu trước</button>' +
              '<button type="button" data-fc-next="1" class="khtn-cta-subtle">Câu tiếp →</button>' +
            '</div>' +
          '</div>';
      }

      root.querySelectorAll('[data-emode]').forEach(function (b) {
        b.addEventListener('click', function () {
          mode = b.getAttribute('data-emode');
          fcFlipped = false;
          render();
        });
      });
      root.querySelectorAll('[data-espeak]').forEach(function (b) {
        b.addEventListener('click', function () { speakItem(items[Number(b.getAttribute('data-espeak'))]); });
      });
      root.querySelectorAll('[data-erate-ok]').forEach(function (b) {
        b.addEventListener('click', function () {
          playSfx('ok');
          setMastered(b.getAttribute('data-erate-ok'), true);
          render();
        });
      });
      root.querySelectorAll('[data-erate-retry]').forEach(function (b) {
        b.addEventListener('click', function () {
          setMastered(b.getAttribute('data-erate-retry'), false);
          render();
        });
      });

      var flipBtn = root.querySelector('[data-fc-flip]');
      if (flipBtn) flipBtn.addEventListener('click', function () { fcFlipped = true; render(); });
      var prevBtn = root.querySelector('[data-fc-prev]');
      if (prevBtn) prevBtn.addEventListener('click', function () { fcIdx = (fcIdx - 1 + items.length) % items.length; fcFlipped = false; render(); });
      var nextBtn = root.querySelector('[data-fc-next]');
      if (nextBtn) nextBtn.addEventListener('click', function () { fcIdx = (fcIdx + 1) % items.length; fcFlipped = false; render(); });
      root.querySelectorAll('[data-fc-rate]').forEach(function (b) {
        b.addEventListener('click', function () {
          var isOk = b.getAttribute('data-fc-rate') === 'ok';
          playSfx(isOk ? 'ok' : 'err');
          setMastered(items[fcIdx].id, isOk);
          fcIdx = (fcIdx + 1) % items.length;
          fcFlipped = false;
          render();
        });
      });
    }

    render();
  }

  window.SubjectArcade = window.KHTNArcade = {
    playSfx: playSfx,
    mountRankBar: mountRankBar,
    refreshRank: refreshRank,
    mountBlitz60: mountBlitz60,
    enhanceMaskTables: enhanceMaskTables,
    mountDualEssays: mountDualEssays
  };
})();
