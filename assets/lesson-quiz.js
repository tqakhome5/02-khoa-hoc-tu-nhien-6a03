/**
 * assets/lesson-quiz.js — Động Cơ POE (Dự Đoán 1 Chạm) & Quiz 5 Sao Dùng Chung (KHTN 6 · 6A03)
 * Chuẩn v2.0 (Brilliant.org Guided Discovery × PhET Implicit Scaffolding × 9 Luật Thép v3.3):
 * - initLessonPredict(cfg): Dự đoán 1 chạm trước khi kéo/bấm thí nghiệm SVG (POE)
 * - initLessonQuiz(cfg): Thử thách 5 sao (Hiểu lõi · Soi bẫy · Đổi bối cảnh) lưu bền vững SubjectProgress
 * - Tuyệt đối 0 chữ < 13.5px, thân chữ 16px (text-base), nút chạm >= 48px, 0 transition-all.
 */
(function () {
  'use strict';

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* =========================================================================
   * 1. WIDGET DỰ ĐOÁN 1 CHẠM (POE — Predict -> Observe -> Explain)
   * ========================================================================= */
  function initLessonPredict(cfg) {
    if (!cfg || !cfg.containerId) return null;
    var root = document.getElementById(cfg.containerId);
    if (!root) return null;

    var picked = null;
    var revealed = false;

    function render() {
      var html =
        '<div class="khtn-predict-box space-y-3">' +
          '<div class="font-extrabold text-base" style="color: var(--page-accent);">🤔 Dự đoán nhanh trước khi thử (1 chạm)</div>' +
          '<p class="text-base font-semibold">' + escapeHtml(cfg.prompt) + '</p>' +
          '<div class="grid grid-cols-1 sm:grid-cols-3 gap-2">';

      (cfg.choices || []).forEach(function (label, idx) {
        var cls = 'khtn-choice-btn';
        if (picked === idx) {
          if (revealed) cls += (idx === cfg.correctIndex ? ' is-correct' : ' is-wrong');
          else cls += ' is-selected';
        } else if (revealed && idx === cfg.correctIndex) {
          cls += ' is-correct';
        }
        html += '<button type="button" data-predict-idx="' + idx + '" class="' + cls + '">' + escapeHtml(label) + '</button>';
      });

      html += '</div>';

      if (picked !== null && !revealed) {
        html +=
          '<div class="p-3 rounded-xl bg-amber-50/90 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-base flex flex-wrap items-center justify-between gap-2">' +
            '<span><strong>Đã ghi dự đoán của bạn!</strong> Giờ hãy bấm hoặc kéo thí nghiệm ngay bên dưới để tự kiểm chứng xem có đúng không nhé.</span>' +
            '<button type="button" data-predict-reveal="1" class="px-3.5 py-2 min-h-[44px] rounded-xl text-sm font-bold border border-amber-400 dark:border-amber-700 bg-white dark:bg-slate-900 hover:bg-amber-100 dark:hover:bg-amber-900/50">Xem kết luận ngay</button>' +
          '</div>';
      } else if (revealed) {
        var right = (picked === cfg.correctIndex);
        html +=
          '<div class="p-3.5 rounded-xl text-base ' + (right ? 'bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800' : 'bg-sky-50 dark:bg-sky-950/50 border border-sky-200 dark:border-sky-800') + '">' +
            '<strong>' + (picked === null ? '💡 Kết luận thí nghiệm: ' : (right ? '🎯 Chuẩn không cần chỉnh! ' : '💡 À há! Khám phá bất ngờ: ')) + '</strong>' +
            escapeHtml(cfg.revealText) +
          '</div>';
      }

      html += '</div>';
      root.innerHTML = html;

      root.querySelectorAll('[data-predict-idx]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (revealed) return;
          picked = Number(btn.getAttribute('data-predict-idx'));
          render();
          if (typeof cfg.onPredict === 'function') cfg.onPredict(picked);
        });
      });

      var revBtn = root.querySelector('[data-predict-reveal]');
      if (revBtn) {
        revBtn.addEventListener('click', function () {
          revealed = true;
          render();
        });
      }
    }

    render();

    return {
      reveal: function () {
        if (!revealed && picked !== null) {
          revealed = true;
          render();
        }
      },
      forceReveal: function () {
        if (!revealed) {
          revealed = true;
          render();
        }
      },
      isRevealed: function () {
        return revealed;
      }
    };
  }

  /* =========================================================================
   * 2. ĐỘNG CƠ QUIZ 5 SAO (Hiểu lõi · Soi bẫy · Đổi bối cảnh ngoài SGK)
   * ========================================================================= */
  function initLessonQuiz(cfg) {
    if (!cfg || !cfg.lessonId || !Array.isArray(cfg.questions)) return null;
    var container = document.getElementById(cfg.containerId || 'quizContainer');
    var scoreEl = document.getElementById(cfg.scoreId || 'starScore');
    var finishEl = document.getElementById(cfg.finishId || 'quizFinish');
    var resetBtn = document.getElementById(cfg.resetBtnId || 'quizResetBtn');
    if (!container) return null;

    var questions = cfg.questions;
    var answered = {};
    var stars = 0;

    function getTagText(type) {
      if (type === 'trap') return 'Soi bẫy dễ nhầm';
      if (type === 'transfer') return 'Đổi bối cảnh thực tế';
      return 'Hiểu lõi nguyên lý';
    }

    function updateScoreBadge() {
      if (scoreEl) scoreEl.textContent = '⭐ ' + stars + ' / ' + questions.length;
    }

    function render() {
      container.innerHTML = '';
      if (finishEl) finishEl.classList.add('hidden');
      updateScoreBadge();

      questions.forEach(function (item, idx) {
        var card = document.createElement('div');
        card.className = 'rounded-2xl p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/70 space-y-2.5';

        var html =
          '<div class="space-y-1">' +
            '<div class="text-sm font-bold" style="color: var(--page-accent);">' + escapeHtml(getTagText(item.type)) + '</div>' +
            '<div class="font-bold text-base">' + escapeHtml(item.q) + '</div>' +
          '</div>' +
          '<div class="grid grid-cols-1 gap-2">';

        (item.opts || []).forEach(function (opt, oIdx) {
          html +=
            '<button type="button" id="lq-' + idx + '-o-' + oIdx + '" data-q="' + idx + '" data-o="' + oIdx + '" class="khtn-choice-btn">' +
              escapeHtml(opt) +
            '</button>';
        });

        html += '</div><div id="lfb-' + idx + '" class="hidden text-base font-semibold pt-1"></div>';
        card.innerHTML = html;
        container.appendChild(card);
      });

      container.querySelectorAll('button[data-q]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          pick(Number(btn.getAttribute('data-q')), Number(btn.getAttribute('data-o')));
        });
      });
    }

    function pick(qIdx, oIdx) {
      if (answered[qIdx]) return;
      answered[qIdx] = true;

      var item = questions[qIdx];
      var isRight = (oIdx === item.ans);
      var fb = document.getElementById('lfb-' + qIdx);
      if (fb) fb.classList.remove('hidden');

      (item.opts || []).forEach(function (_, i) {
        var b = document.getElementById('lq-' + qIdx + '-o-' + i);
        if (!b) return;
        b.disabled = true;
        if (i === item.ans) b.classList.add('is-correct');
        else if (i === oIdx && !isRight) b.classList.add('is-wrong');
      });

      if (isRight) {
        stars += 1;
        if (fb) {
          fb.className = 'text-base font-semibold pt-1 text-emerald-700 dark:text-emerald-400';
          fb.textContent = '🌟 Đúng rồi (+1 sao)! ' + item.why;
        }
      } else {
        if (fb) {
          fb.className = 'text-base font-semibold pt-1 text-rose-600 dark:text-rose-400';
          fb.textContent = '💡 Chưa đúng mất rồi! ' + item.why;
        }
      }

      updateScoreBadge();

      var api = cfg.progressApi || window.SubjectProgress || window.KHTNProgress;
      if (api && api.saveLessonStars) {
        api.saveLessonStars(cfg.lessonId, stars, questions.length);
      }
      var atlas = window.SubjectAtlas || window.KHTNAtlas;
      if (atlas && atlas.refresh) atlas.refresh();

      if (Object.keys(answered).length === questions.length && finishEl) {
        finishEl.classList.remove('hidden');
        var label = cfg.lessonLabel || 'bài học này';
        finishEl.innerHTML =
          '<div class="font-extrabold text-base text-emerald-800 dark:text-emerald-200">' +
            (stars === questions.length
              ? '🏆 Quá đỉnh! Bạn săn trọn ' + stars + '/' + questions.length + ' sao ' + escapeHtml(label) + '!'
              : '👏 Bạn đạt ' + stars + '/' + questions.length + ' sao ' + escapeHtml(label) + ' — bấm "Làm lại" để săn đủ 5 sao nhé!') +
          '</div>';
      }
    }

    function reset() {
      answered = {};
      stars = 0;
      render();
    }

    if (resetBtn && !resetBtn.dataset.lqBound) {
      resetBtn.dataset.lqBound = '1';
      resetBtn.addEventListener('click', reset);
    }

    render();
    return { reset: reset };
  }

  window.initLessonPredict = initLessonPredict;
  window.initLessonQuiz = initLessonQuiz;
})();
