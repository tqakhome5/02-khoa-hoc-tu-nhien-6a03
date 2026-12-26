/**
 * assets/atlas-nav.js — Động Cơ Bản Đồ Cây Tri Thức Atlas v4.4.1 (Dùng Chung 100% Hệ 9 Môn 6A03)
 * Chuẩn Global Skill sgk-to-web v4.4.1 (Monolithic Continuous Rail 100vh + Resizable Bounded Sidebar 256-390px +
 * Tủ sách 9 Môn 3×3 Child-UX: 1 thanh Dock duy nhất có chữ rõ [⊞ Đổi môn học · 9 môn ▴] ở chân Sidebar +
 * nút [⊞ 9 môn] khi thu gọn/Mobile + 9 Huy hiệu SVG & sao ⭐ sống cùng miền +
 * Nút Ẩn/Hiện Sidebar 2 trạng thái động chuẩn Antigravity [Tô đặc/Rỗng + Hover mũi tên ‹/› + Ctrl+\] +
 * Quick Lesson Picker v4.3 + Smart Search Ctrl+K + Breadcrumb 4 tầng + Bottom Pager).
 */
(function () {
  'use strict';

  var CFG = window.SUBJECT_ATLAS_CONFIG || {};
  var SUBJECT_TITLE = CFG.subjectTitle || 'Môn học 6A03';
  var SUBJECT_SHORT = CFG.subjectShort || SUBJECT_TITLE;
  var SUBJECT_CLASS = CFG.subjectClass || 'Lớp 6A03';
  var CURRENT_SUBJECT_SLUG = CFG.currentSlug || '';
  var STORAGE_PREFIX = CFG.storagePrefix || 'sub6';
  var COLLAPSE_KEY = STORAGE_PREFIX + '_atlas_collapsed';
  var PROJECTS_KEY = STORAGE_PREFIX + '_projects_collapsed';
  var WIDTH_KEY = STORAGE_PREFIX + '_sidebar_width';
  var DEFAULT_SIDEBAR_WIDTH = 280;
  var MIN_SIDEBAR_WIDTH = 256;
  var MAX_SIDEBAR_WIDTH = 390;
  var HOME_LABEL = CFG.homeLabel || ('🏠 Bản đồ tổng ' + SUBJECT_TITLE);
  var SECTION_LABEL = CFG.sectionLabel || 'Cây Tri Thức Môn Học';
  var SEARCH_PLACEHOLDER = CFG.searchPlaceholder || 'Tìm nhanh chương, bài...';
  var SEARCH_MODAL_PH = CFG.searchModalPlaceholder || 'Gõ tên chương, số bài học hoặc từ khóa không dấu...';
  var SEARCH_FOOT_HINT = CFG.searchFootHint || 'Cây Tri Thức & Bài học SGK';
  var BRANCH_SHORT_TITLES = CFG.branchShortTitles || {};
  var FLATTEN_PAGER_FILES = CFG.flattenPagerFiles || [];

  var SVG_APPS = '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="3" y="3" width="4.4" height="4.4" rx="1.1"/><rect x="9.8" y="3" width="4.4" height="4.4" rx="1.1"/><rect x="16.6" y="3" width="4.4" height="4.4" rx="1.1"/><rect x="3" y="9.8" width="4.4" height="4.4" rx="1.1"/><rect x="9.8" y="9.8" width="4.4" height="4.4" rx="1.1"/><rect x="16.6" y="9.8" width="4.4" height="4.4" rx="1.1"/><rect x="3" y="16.6" width="4.4" height="4.4" rx="1.1"/><rect x="9.8" y="16.6" width="4.4" height="4.4" rx="1.1"/><rect x="16.6" y="16.6" width="4.4" height="4.4" rx="1.1"/></svg>';

  /* Nút Ẩn/Hiện Sidebar 2 trạng thái động chuẩn Antigravity (Rest: Tô đặc/Rỗng · Hover: mũi tên [|<] / [|>]) */
  var SVG_PANEL_CLOSE =
    '<span class="khtn-sb-ico-wrap" aria-hidden="true">' +
      '<svg class="khtn-sb-ico-rest" width="18" height="18" viewBox="0 0 24 24" fill="none">' +
        '<rect x="3" y="4" width="18" height="16" rx="2.6" stroke="currentColor" stroke-width="1.75"/>' +
        '<path d="M4.2 4.8H9.2V19.2H4.2C3.54 19.2 3 18.66 3 18V6C3 5.34 3.54 4.8 4.2 4.8Z" fill="currentColor"/>' +
      '</svg>' +
      '<svg class="khtn-sb-ico-hover" width="18" height="18" viewBox="0 0 24 24" fill="none">' +
        '<rect x="3" y="4" width="18" height="16" rx="2.6" stroke="currentColor" stroke-width="1.75"/>' +
        '<line x1="9" y1="4.5" x2="9" y2="19.5" stroke="currentColor" stroke-width="1.75"/>' +
        '<polyline points="16.4 8.8 12.8 12 16.4 15.2" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</svg>' +
    '</span>';

  var SVG_PANEL_OPEN =
    '<span class="khtn-sb-ico-wrap" aria-hidden="true">' +
      '<svg class="khtn-sb-ico-rest" width="18" height="18" viewBox="0 0 24 24" fill="none">' +
        '<rect x="3" y="4" width="18" height="16" rx="2.6" stroke="currentColor" stroke-width="1.75"/>' +
        '<line x1="9" y1="4.5" x2="9" y2="19.5" stroke="currentColor" stroke-width="1.75"/>' +
      '</svg>' +
      '<svg class="khtn-sb-ico-hover" width="18" height="18" viewBox="0 0 24 24" fill="none">' +
        '<rect x="3" y="4" width="18" height="16" rx="2.6" stroke="currentColor" stroke-width="1.75"/>' +
        '<line x1="9" y1="4.5" x2="9" y2="19.5" stroke="currentColor" stroke-width="1.75"/>' +
        '<polyline points="13.2 8.8 16.8 12 13.2 15.2" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</svg>' +
    '</span>';

  var SVG_SEARCH = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>';
  var SVG_CHEVRON = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>';
  var SVG_CLOSE = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';

  /* Bậc 0: Tủ sách 9 Môn lớp 6A03 (Lưới cố định 3×3 theo 3 hàng nghĩa + Huy hiệu SVG + khóa sao localStorage cùng miền) */
  var LAUNCHER_GROUPS = [
    { key: 'science', label: 'Khoa học & Toán' },
    { key: 'language', label: 'Ngôn ngữ & Nhân văn' },
    { key: 'tech', label: 'Xã hội & Công nghệ' }
  ];

  var ECOSYSTEM_6A03 = CFG.ecosystem || window.SUBJECT_ECOSYSTEM || [
    {
      slug: 'toan-hoc-6', group: 'science', icon: '📐', title: 'Toán học 6', sub: 'Số & Hình',
      href: 'https://tqakhome5.github.io/04-toan-hoc-6a03/', progKey: 'toan_6_progress_v1',
      accentLight: '#1D4ED8', accentDark: '#60A5FA', softLight: '#EFF6FF', softDark: 'rgba(96,165,250,0.16)',
      svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19L19 4v15H4z"/><path d="M12 19v-3"/><path d="M16 19v-2"/><path d="M19 12h-3"/></svg>'
    },
    {
      slug: 'khtn-6', group: 'science', icon: '🔬', title: 'KHTN 6', sub: 'Lí · Hoá · Sinh',
      href: 'https://tqakhome5.github.io/02-khoa-hoc-tu-nhien-6a03/', progKey: 'khtn6_progress_v1',
      accentLight: '#0F766E', accentDark: '#2DD4BF', softLight: '#F0FDFA', softDark: 'rgba(45,212,191,0.16)',
      svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2.2" fill="currentColor"/><ellipse cx="12" cy="12" rx="9" ry="3.8"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)"/></svg>'
    },
    {
      slug: 'science-6', group: 'science', icon: '🧪', title: 'Science 6', sub: 'Song ngữ',
      href: 'https://tqakhome5.github.io/08-scicence-6a03/', progKey: 'science_6_progress_v1',
      accentLight: '#059669', accentDark: '#34D399', softLight: '#ECFDF5', softDark: 'rgba(52,211,153,0.16)',
      svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"/><path d="M10 3v5.4L5.2 17a2.5 2.5 0 0 0 2.2 3.7h9.2a2.5 2.5 0 0 0 2.2-3.7L14 8.4V3"/><path d="M8.5 14.5h7"/></svg>'
    },
    {
      slug: 'ngu-van-6', group: 'language', icon: '📖', title: 'Ngữ văn 6', sub: 'Đọc & Viết',
      href: 'https://tqakhome5.github.io/05-van-hoc-6a03/', progKey: 'ngu_van_6_progress_v1',
      accentLight: '#9D174D', accentDark: '#F472B6', softLight: '#FDF2F8', softDark: 'rgba(244,114,182,0.16)',
      svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11v16H4.5A2.5 2.5 0 0 0 2 21V5.5z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13v16h6.5a2.5 2.5 0 0 1 2.5 2V5.5z"/></svg>'
    },
    {
      slug: 'tieng-anh-6', group: 'language', icon: '🌐', title: 'Tiếng Anh 6', sub: 'Global 6',
      href: 'https://tqakhome5.github.io/06-tieng-anh-6a03/', progKey: 'tieng_anh_6_progress_v1',
      accentLight: '#4338CA', accentDark: '#818CF8', softLight: '#EEF2FF', softDark: 'rgba(129,140,248,0.18)',
      svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><text x="12" y="16" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="800" font-family="system-ui, sans-serif">EN</text></svg>'
    },
    {
      slug: 'tieng-trung-6', group: 'language', icon: '🀄', title: 'Tiếng Trung', sub: 'YCT 1',
      href: 'https://tqakhome5.github.io/07-tieng-trung-6a03/', progKey: 'tieng_trung_6_progress_v1',
      accentLight: '#DC2626', accentDark: '#F87171', softLight: '#FEF2F2', softDark: 'rgba(248,113,113,0.18)',
      svg: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><text x="12" y="17" text-anchor="middle" fill="currentColor" font-size="14.5" font-weight="800" font-family="system-ui, sans-serif">汉</text></svg>'
    },
    {
      slug: 'lich-su-dia-ly-6', group: 'tech', icon: '🌍', title: 'Sử & Địa 6', sub: 'Lịch sử · Địa lí',
      href: 'https://tqakhome5.github.io/01-lich-su-dia-ly-6a03/', progKey: 'dialy6_progress_v1',
      accentLight: '#B45309', accentDark: '#FBBF24', softLight: '#FFFBEB', softDark: 'rgba(251,191,36,0.16)',
      svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><line x1="3.4" y1="9" x2="20.6" y2="9"/><line x1="3.4" y1="15" x2="20.6" y2="15"/></svg>'
    },
    {
      slug: 'tin-hoc-6', group: 'tech', icon: '💻', title: 'Tin học 6', sub: 'Số & Scratch',
      href: 'https://tqakhome5.github.io/03-tin-hoc/', progKey: 'tin_hoc_6_progress_v1',
      accentLight: '#0369A1', accentDark: '#38BDF8', softLight: '#E0F2FE', softDark: 'rgba(56,189,248,0.16)',
      svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/><polyline points="9.5 8.5 7.5 10 9.5 11.5"/><polyline points="14.5 8.5 16.5 10 14.5 11.5"/></svg>'
    },
    {
      slug: 'cong-nghe-6', group: 'tech', icon: '🔧', title: 'Công nghệ 6', sub: 'Gia đình 6',
      href: 'https://tqakhome5.github.io/09-cong-nghe-6a03/', progKey: 'cong_nghe_6_progress_v1',
      accentLight: '#C2410C', accentDark: '#FB923C', softLight: '#FFEDD5', softDark: 'rgba(251,146,60,0.18)',
      svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>'
    }
  ];

  function readEcoSubjectStars(progKey) {
    if (!progKey) return 0;
    try {
      var raw = localStorage.getItem(progKey);
      if (!raw) return 0;
      var parsed = JSON.parse(raw);
      if (!parsed || !parsed.lessons) return 0;
      var total = 0;
      Object.keys(parsed.lessons).forEach(function (k) {
        total += Number(parsed.lessons[k] && parsed.lessons[k].stars) || 0;
      });
      return total;
    } catch (e) {
      return 0;
    }
  }

  var SUBJECT_ATLAS = CFG.atlas || window.SUBJECT_ATLAS || [];
  var SEARCH_LESSONS_INDEX = CFG.lessonsIndex || window.SEARCH_LESSONS_INDEX || [];
  var CROSS_LINKS = CFG.crossLinks || window.SUBJECT_CROSS_LINKS || {};
  var AUTO_COLLAPSE_PAGES = CFG.autoCollapsePages || window.SUBJECT_AUTO_COLLAPSE_PAGES || [];
  var LEGACY_HASH_MAP = CFG.legacyHashMap || {};
  var SEARCH_FILTERS = CFG.searchFilters || [
    { key: 'all', label: 'Tất cả' },
    { key: 'interactive', label: '🔬 Mô phỏng & Quiz' }
  ];

  var doneKeysMap = {};

  function normalizeVi(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function escapeHtml(s) {
    return (s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function highlightMatch(text, tokens) {
    if (!tokens || !tokens.length) return escapeHtml(text);
    var orig = String(text || '');
    var chars = Array.from(orig);
    var normChars = chars.map(function (ch) {
      return ch.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
    });
    var normJoined = normChars.join('');
    var marks = new Array(chars.length);
    tokens.forEach(function (tk) {
      if (!tk || tk.length < 2) return;
      var pos = 0;
      while ((pos = normJoined.indexOf(tk, pos)) !== -1) {
        for (var i = pos; i < pos + tk.length && i < marks.length; i++) marks[i] = true;
        pos += tk.length;
      }
    });
    var out = '';
    var inMark = false;
    for (var j = 0; j < chars.length; j++) {
      if (marks[j] && !inMark) { out += '<mark class="khtn-search-hl">'; inMark = true; }
      else if (!marks[j] && inMark) { out += '</mark>'; inMark = false; }
      out += escapeHtml(chars[j]);
    }
    if (inMark) out += '</mark>';
    return out;
  }

  function getProgressAPI() {
    return window.SubjectProgress || window.KHTNProgress || null;
  }

  function getVisitedMap() {
    var api = getProgressAPI();
    var persisted = (api && api.getVisitedNodes) ? api.getVisitedNodes() : {};
    var merged = {};
    Object.keys(persisted || {}).forEach(function (k) { if (persisted[k]) merged[k] = true; });
    Object.keys(doneKeysMap || {}).forEach(function (k) { if (doneKeysMap[k]) merged[k] = true; });
    return merged;
  }

  function getCurrentFile() {
    var path = (window.location.pathname || '').split('/').pop();
    return path || 'index.html';
  }

  function getCanonicalHash(file, rawHash) {
    var h = rawHash || '';
    var map = LEGACY_HASH_MAP[file];
    if (map && Object.prototype.hasOwnProperty.call(map, h)) return map[h];
    return h;
  }

  function splitHref(href) {
    var parts = (href || '').split('#');
    return { file: parts[0], hash: parts[1] ? ('#' + parts[1]) : '' };
  }

  function getProgressBadge(item) {
    var api = getProgressAPI();
    var visited = getVisitedMap();
    if (api) {
      if (item.progType && item.progType.indexOf('exam-') === 0 && api.getBestScore) {
        var ex = api.getBestScore(item.progType.replace('exam-', ''));
        if (ex) return '<span class="khtn-tree-badge">' + ex.best + 'đ</span>';
      }
      if (item.lessonId && api.getLessonStars) {
        var rec = api.getLessonStars(item.lessonId);
        if (rec && rec.stars > 0) return '<span class="khtn-tree-badge">⭐' + rec.stars + '</span>';
      }
    }
    if (item.trackKey && visited[item.trackKey]) {
      return '<span class="khtn-tree-done" title="Đã khám phá">✓</span>';
    }
    return '';
  }

  function collectItems(items, out) {
    (items || []).forEach(function (it) {
      out.push(it);
      if (it.children && it.children.length) collectItems(it.children, out);
    });
  }

  function getBranchSummaryMeta(branch) {
    var api = getProgressAPI();
    if (!api) return '';
    var starSum = 0;
    var bestExam = null;
    var seenLesson = {};
    var flat = [];
    collectItems(branch.items, flat);
    flat.forEach(function (item) {
      if (item.lessonId && !seenLesson[item.lessonId] && api.getLessonStars) {
        seenLesson[item.lessonId] = true;
        var rec = api.getLessonStars(item.lessonId);
        if (rec && rec.stars > 0) starSum += rec.stars;
      }
      if (item.progType && item.progType.indexOf('exam-') === 0 && api.getBestScore) {
        var ex = api.getBestScore(item.progType.replace('exam-', ''));
        if (ex && (bestExam === null || ex.best > bestExam)) bestExam = ex.best;
      }
    });
    if (starSum > 0 && bestExam !== null) return '<span class="khtn-branch-meta">⭐' + starSum + ' · ' + bestExam + 'đ</span>';
    if (starSum > 0) return '<span class="khtn-branch-meta">⭐' + starSum + '</span>';
    if (bestExam !== null) return '<span class="khtn-branch-meta">' + bestExam + 'đ</span>';
    return '';
  }

  function isNodeActive(node, file, hash) {
    var p = splitHref(node.href);
    if (p.file !== file) return false;
    if (!p.hash) return true;
    return p.hash === hash;
  }

  function findCurrentLocation() {
    var file = getCurrentFile();
    var hash = getCanonicalHash(file, window.location.hash || '');
    if (file === 'index.html') {
      return { branch: null, group: null, item: { title: 'Bản đồ tổng ' + SUBJECT_TITLE, href: 'index.html' } };
    }
    var exact = null;
    var fallback = null;
    SUBJECT_ATLAS.forEach(function (branch) {
      (branch.items || []).forEach(function (item) {
        if (item.children && item.children.length) {
          item.children.forEach(function (child) {
            var cp = splitHref(child.href);
            if (cp.file === file) {
              if (!fallback) fallback = { branch: branch, group: item, item: child };
              if ((cp.hash && cp.hash === hash) || (!cp.hash && !hash)) {
                exact = { branch: branch, group: item, item: child };
              }
            }
          });
        } else {
          var ip = splitHref(item.href);
          if (ip.file === file) {
            if (!fallback) fallback = { branch: branch, group: null, item: item };
            if ((ip.hash && ip.hash === hash) || (!ip.hash && !hash)) {
              exact = { branch: branch, group: null, item: item };
            }
          }
        }
      });
    });
    return exact || fallback || { branch: null, group: null, item: { title: document.title || SUBJECT_TITLE, href: file } };
  }

  function shortBranchLabel(branch) {
    if (!branch) return '';
    if (BRANCH_SHORT_TITLES[branch.key]) return BRANCH_SHORT_TITLES[branch.key];
    return (branch.icon ? branch.icon + ' ' : '') + branch.title.replace(/\s*\([^)]*\)/g, '').trim();
  }

  function shortGroupLabel(group) {
    if (!group) return '';
    return group.title.replace(/\s*\([^)]*\)/g, '').trim();
  }

  /* Tự động ghi nhận lá đã xem & vị trí Học tiếp bền vững qua localStorage */
  function recordCurrentVisit() {
    var file = getCurrentFile();
    if (file === 'index.html') return;
    var api = getProgressAPI();
    if (!api) return;
    var loc = findCurrentLocation();
    if (!loc || !loc.item) return;
    if (loc.item.trackKey && api.markNodeVisited) {
      api.markNodeVisited(loc.item.trackKey);
    }
    if (api.saveLastVisited && loc.item.href) {
      var pathParts = [];
      if (loc.branch) pathParts.push(shortBranchLabel(loc.branch));
      if (loc.group) pathParts.push(shortGroupLabel(loc.group));
      api.saveLastVisited({
        href: loc.item.href,
        title: loc.item.title,
        path: pathParts.join(' › ')
      });
    }
  }

  /* Xây chuỗi tuần tự cho Bottom Pager (← Trước / Tiếp theo →) */
  function getPagerContext() {
    var file = getCurrentFile();
    if (file === 'index.html') return null;
    var hash = getCanonicalHash(file, window.location.hash || '');
    var loc = findCurrentLocation();
    if (!loc.branch) return null;

    var seq = [];
    if (FLATTEN_PAGER_FILES.indexOf(file) !== -1) {
      (loc.branch.items || []).forEach(function (it) {
        if (it.children && it.children.length) {
          it.children.forEach(function (c) { if (!c.excludePager) seq.push(c); });
        } else if (!it.excludePager) {
          seq.push(it);
        }
      });
    } else if (loc.group && loc.group.children && loc.group.children.length) {
      loc.group.children.forEach(function (c) {
        if (!c.excludePager) seq.push(c);
      });
    } else if (loc.branch.items && loc.branch.items.length > 1) {
      loc.branch.items.forEach(function (it) {
        if (!it.children && !it.excludePager) seq.push(it);
      });
    } else {
      return null;
    }

    var idx = -1;
    for (var i = 0; i < seq.length; i++) {
      if (isNodeActive(seq[i], file, hash)) { idx = i; break; }
    }
    if (idx === -1) {
      if (hash === '#all' && seq.length) {
        return { prev: seq[seq.length - 1], next: seq[0] };
      }
      return null;
    }
    return {
      prev: idx > 0 ? seq[idx - 1] : null,
      next: idx < seq.length - 1 ? seq[idx + 1] : null
    };
  }

  function isCurrentEcoSubject(sub) {
    if (!CURRENT_SUBJECT_SLUG) return false;
    if (sub.slug === CURRENT_SUBJECT_SLUG) return true;
    return normalizeVi(CURRENT_SUBJECT_SLUG).replace(/\s+/g, '-') === normalizeVi(sub.slug).replace(/\s+/g, '-');
  }

  function getSubgroupMasteryBadge(item) {
    var base = getProgressBadge(item);
    if (base) return base;
    if (!item || !item.children || !item.children.length) return '';
    var api = getProgressAPI();
    var lessonChildren = item.children.filter(function (c) { return !!c.lessonId; });
    if (!lessonChildren.length || !api || !api.getLessonStars) return '';
    var done = 0;
    lessonChildren.forEach(function (c) {
      var rec = api.getLessonStars(c.lessonId);
      if (rec && rec.stars > 0) done += 1;
    });
    if (done === 0) return '';
    if (done >= lessonChildren.length) {
      return '<span class="khtn-tree-done" title="Đã hoàn thành trọn chương (' + done + '/' + lessonChildren.length + ' bài)">✓</span>';
    }
    return '<span class="khtn-tree-submeta" title="Đã học ' + done + '/' + lessonChildren.length + ' bài trong chương">' + done + '/' + lessonChildren.length + '</span>';
  }

  function renderSubgroupHTML(item, openSubKeys, file, hash) {
    var isOpen = !!openSubKeys[item.key];
    var hasActive = item.children.some(function (c) { return isNodeActive(c, file, hash); });

    var html =
      '<div class="khtn-tree-subgroup ' + (isOpen ? 'is-open ' : '') + (hasActive ? 'has-active' : '') + '" data-subgroup="' + item.key + '">' +
        '<div class="khtn-tree-subrow">' +
          '<button type="button" class="khtn-tree-subtoggle" data-toggle-subgroup="' + item.key + '" aria-expanded="' + (isOpen ? 'true' : 'false') + '" aria-label="Mở hoặc thu gọn ' + escapeHtml(item.title) + '">' +
            '<span class="khtn-branch-chevron" aria-hidden="true">' + SVG_CHEVRON + '</span>' +
          '</button>' +
          '<a href="' + item.href + '" data-atlas-link="' + item.href + '" title="' + escapeHtml(item.title) + '" class="khtn-tree-sublink ' + (hasActive && !isOpen ? 'is-active' : '') + '">' +
            '<span class="truncate">' + item.title + '</span>' +
            getSubgroupMasteryBadge(item) +
          '</a>' +
        '</div>' +
        '<div class="khtn-tree-subchildren ' + (isOpen ? '' : 'hidden') + '">';

    item.children.forEach(function (child) {
      var active = isNodeActive(child, file, hash);
      html +=
        '<a href="' + child.href + '" data-atlas-link="' + child.href + '" title="' + escapeHtml(child.title) + '" class="khtn-tree-subleaf ' + (active ? 'is-active' : '') + '"' + (active ? ' aria-current="page"' : '') + '>' +
          '<span class="truncate">' + child.title + '</span>' +
          getProgressBadge(child) +
        '</a>';
    });

    html += '</div></div>';
    return html;
  }

  function renderBranchHTML(branch, openKeys, openSubKeys, file, hash) {
    var isOpen = !!openKeys[branch.key];
    var hasActive = (branch.items || []).some(function (it) {
      if (it.children && it.children.length) {
        return it.children.some(function (c) { return isNodeActive(c, file, hash); });
      }
      return isNodeActive(it, file, hash);
    });

    var html =
      '<div class="khtn-tree-group ' + (isOpen ? 'is-open ' : '') + (hasActive ? 'has-active' : '') + '" data-branch="' + branch.key + '" style="--branch-accent:' + (branch.accent || 'var(--accent)') + ';">' +
        '<button type="button" class="khtn-tree-branch" data-toggle-branch="' + branch.key + '" title="' + escapeHtml(branch.title) + '" aria-expanded="' + (isOpen ? 'true' : 'false') + '">' +
          '<span class="flex items-center gap-1.5 min-w-0">' +
            '<span class="khtn-branch-chevron" aria-hidden="true">' + SVG_CHEVRON + '</span>' +
            '<span class="truncate">' + (branch.icon ? branch.icon + ' ' : '') + branch.title + '</span>' +
          '</span>' +
          getBranchSummaryMeta(branch) +
        '</button>' +
        '<div class="khtn-tree-children ' + (isOpen ? '' : 'hidden') + '">';

    (branch.items || []).forEach(function (item) {
      if (item.children && item.children.length) {
        html += renderSubgroupHTML(item, openSubKeys, file, hash);
      } else {
        var active = isNodeActive(item, file, hash);
        html +=
          '<a href="' + item.href + '" data-atlas-link="' + item.href + '" title="' + escapeHtml(item.title) + '" class="khtn-tree-leaf ' + (active ? 'is-active' : '') + '"' + (active ? ' aria-current="page"' : '') + '>' +
            '<span class="truncate">' + item.title + '</span>' +
            getProgressBadge(item) +
          '</a>';
      }
    });

    html += '</div></div>';
    return html;
  }

  function getPickerLessons() {
    return (SEARCH_LESSONS_INDEX || []).filter(function (ls) {
      return ls && ls.href && ls.cat !== 'nang-cao' && ls.cat !== 'on-thi';
    });
  }

  function buildLessonPickerGroups() {
    var list = getPickerLessons();
    var groups = [];
    var byGroup = {};
    var api = getProgressAPI();
    var allProg = (api && api.getAll) ? api.getAll() : {};
    var tasks = allProg.hk1Tasks || {};
    var lessonsMap = allProg.lessons || {};
    var visited = getVisitedMap();
    var doneTotal = 0;

    list.forEach(function (ls) {
      var rawHref = String(ls.href || '');
      var hasBaiQuery = rawHref.indexOf('?bai=') !== -1;
      var baseFile = rawHref.split('#')[0].split('?')[0];
      var groupKey = '';
      var groupTitle = '';
      var chId = '';

      if (hasBaiQuery) {
        groupKey = 'file:' + baseFile;
        var prefMatch = baseFile.match(/^([a-z0-9]+)-chuong-(\d+)/i);
        var chMatch = baseFile.match(/chuong-(\d+)/i);
        if (ls.chId) {
          chId = ls.chId;
        } else if (prefMatch) {
          chId = prefMatch[1].toLowerCase() + '-ch' + (prefMatch[2].length === 1 ? '0' + prefMatch[2] : prefMatch[2]);
        } else if (chMatch) {
          chId = 'ch' + (chMatch[1].length === 1 ? '0' + chMatch[1] : chMatch[1]);
        } else {
          chId = baseFile.replace(/\.html$/i, '');
        }
        var cleanPathQ = String(ls.path || '')
          .replace(/\s*[›·]\s*(?:Bài|Lesson)\b.*$/i, '')
          .replace(/\s*\((?:SGK|tr\.)[^)]*\)/gi, '')
          .trim();
        groupTitle = cleanPathQ || baseFile;
      } else {
        var cleanPath = String(ls.path || '')
          .replace(/\s*[›·]\s*(?:Bài|Lesson)\b.*$/i, '')
          .replace(/\s*\((?:SGK|tr\.)[^)]*\)/gi, '')
          .trim();
        groupTitle = cleanPath || baseFile;
        groupKey = 'path:' + groupTitle;
        chId = ls.chId || baseFile.replace(/\.html$/i, '');
      }

      if (!byGroup[groupKey]) {
        byGroup[groupKey] = {
          file: hasBaiQuery ? baseFile : '',
          chId: chId,
          cat: ls.cat || 'all',
          title: groupTitle,
          items: []
        };
        groups.push(byGroup[groupKey]);
      }
      var grp = byGroup[groupKey];
      var idxInChapter = grp.items.length;
      var taskDone = !!tasks['lesson-' + grp.chId + '-' + idxInChapter] || !!(ls.lessonId && tasks['lesson-' + ls.lessonId]);
      var starRec = (ls.lessonId && lessonsMap[ls.lessonId]) ? lessonsMap[ls.lessonId] : null;
      var stars = (starRec && Number(starRec.stars) > 0) ? Number(starRec.stars) : 0;
      var visitedDone = !!(ls.trackKey && visited[ls.trackKey]);
      var isDone = taskDone || stars > 0 || visitedDone;
      if (isDone) doneTotal++;
      grp.items.push({
        title: ls.title,
        href: ls.href,
        file: baseFile,
        cat: ls.cat || 'all',
        idx: idxInChapter,
        stars: stars,
        done: isDone
      });
    });

    return { groups: groups, total: list.length, done: doneTotal };
  }

  function renderSidebarHTML(openKeys, openSubKeys, projectsOpen) {
    var file = getCurrentFile();
    var hash = getCanonicalHash(file, window.location.hash || '');
    var isHome = (file === 'index.html');
    var api = getProgressAPI();
    var summary = api && api.getSummary ? api.getSummary() : null;
    var pickerInfo = buildLessonPickerGroups();

    var coreBranches = SUBJECT_ATLAS.filter(function (b) { return b.section === 'core'; });
    var subjectBranches = SUBJECT_ATLAS.filter(function (b) { return b.section !== 'core'; });

    var html =
      '<div class="khtn-sidebar-head">' +
        '<a href="index.html" class="khtn-sidebar-brand" title="Về trang chủ ' + escapeHtml(SUBJECT_TITLE) + '">' +
          '<span aria-hidden="true">🧭</span><span class="truncate">' + SUBJECT_TITLE + ' · ' + SUBJECT_CLASS + '</span>' +
        '</a>' +
        '<button type="button" id="atlasCollapseBtn" class="khtn-sidebar-icon-btn khtn-sb-toggle khtn-sb-toggle-close khtn-sidebar-collapse-desktop" aria-label="Thu gọn Cây Tri Thức (Ctrl+\\)" title="Thu gọn Cây Tri Thức (Ctrl+\\)">' + SVG_PANEL_CLOSE + '</button>' +
        '<button type="button" id="atlasMobileClose" class="khtn-sidebar-icon-btn khtn-sidebar-close-mobile" aria-label="Đóng bản đồ">' + SVG_CLOSE + '</button>' +
      '</div>' +
      '<div class="khtn-sidebar-search-wrap">' +
        '<button type="button" id="atlasSidebarSearchBtn" class="khtn-sidebar-search" aria-label="Tìm nhanh chương, bài học (Ctrl+K)">' +
          '<span class="flex items-center gap-2 truncate">' + SVG_SEARCH + '<span>' + escapeHtml(SEARCH_PLACEHOLDER) + '</span></span>' +
          '<span class="khtn-sidebar-kbd">Ctrl K</span>' +
        '</button>' +
      '</div>' +
      '<nav class="khtn-sidebar-nav" aria-label="Cây tri thức ' + escapeHtml(SUBJECT_TITLE) + '">' +
        '<div class="khtn-tree-section-label">Tổng quan &amp; Trọng tâm</div>' +
        '<a href="index.html" title="' + escapeHtml(HOME_LABEL) + '" class="khtn-tree-home ' + (isHome ? 'is-active' : '') + '"' + (isHome ? ' aria-current="page"' : '') + '>' +
          '<span class="truncate">' + HOME_LABEL + '</span>' +
          (summary && summary.totalStars > 0 ? '<span class="khtn-tree-badge">⭐' + summary.totalStars + '</span>' : '') +
        '</a>' +
        (pickerInfo.total > 0
          ? '<button type="button" id="atlasLessonPickerBtn" class="khtn-tree-home khtn-tree-picker-btn" title="Chọn nhanh 1 trong ' + pickerInfo.total + ' Bài học để Ôn nhanh 5 phút">' +
              '<span class="truncate">⚡ Chọn nhanh ' + pickerInfo.total + ' Bài</span>' +
              (pickerInfo.done > 0 ? '<span class="khtn-tree-done khtn-nums">' + pickerInfo.done + '/' + pickerInfo.total + '✓</span>' : '') +
            '</button>'
          : '');

    coreBranches.forEach(function (branch) { html += renderBranchHTML(branch, openKeys, openSubKeys, file, hash); });

    if (subjectBranches.length) {
      html += '<div class="khtn-tree-divider" aria-hidden="true"></div>';
      html += '<div class="khtn-tree-section-label">' + escapeHtml(SECTION_LABEL) + '</div>';
      subjectBranches.forEach(function (branch) { html += renderBranchHTML(branch, openKeys, openSubKeys, file, hash); });
    }

    html += '</nav>';

    html +=
      '<div class="khtn-launcher-dock" aria-label="Tủ sách đổi môn học lớp 6A03">' +
        '<button type="button" id="atlasLauncherBtn" class="khtn-launcher-dock-btn" aria-label="Mở Tủ sách ' + ECOSYSTEM_6A03.length + ' Môn lớp 6A03 (Alt+M)" aria-haspopup="dialog" aria-expanded="false" title="Mở Tủ sách ' + ECOSYSTEM_6A03.length + ' Môn lớp 6A03 (Alt+M)">' +
          '<span class="khtn-launcher-dock-left">' +
            '<span class="khtn-launcher-dock-ico" aria-hidden="true">' + SVG_APPS + '</span>' +
            '<span class="khtn-launcher-dock-label">Đổi môn học</span>' +
          '</span>' +
          '<span class="khtn-launcher-dock-right">' +
            '<span class="khtn-launcher-dock-badge khtn-nums">' + ECOSYSTEM_6A03.length + ' môn</span>' +
            '<span class="khtn-launcher-dock-caret" aria-hidden="true">▴</span>' +
          '</span>' +
        '</button>' +
      '</div>';
    return html;
  }

  function renderTopBreadcrumbHTML() {
    var loc = findCurrentLocation();
    var file = getCurrentFile();
    var parts = ['<a href="index.html" class="khtn-bc-link khtn-bc-root">' + escapeHtml(SUBJECT_SHORT) + '</a>'];
    if (loc.branch) {
      parts.push('<span class="khtn-bc-sep khtn-bc-sep-mid" aria-hidden="true">/</span>');
      parts.push('<span class="khtn-bc-branch">' + shortBranchLabel(loc.branch) + '</span>');
    }
    if (loc.group && loc.item && loc.group.title !== loc.item.title) {
      parts.push('<span class="khtn-bc-sep khtn-bc-sep-mid" aria-hidden="true">/</span>');
      parts.push('<a href="' + loc.group.href + '" data-atlas-link="' + loc.group.href + '" class="khtn-bc-link khtn-bc-branch">' + shortGroupLabel(loc.group) + '</a>');
    }
    if (loc.item && file !== 'index.html') {
      parts.push('<span class="khtn-bc-sep khtn-bc-sep-last" aria-hidden="true">/</span>');
      parts.push('<span class="khtn-bc-current">' + loc.item.title + '</span>');
    } else if (file === 'index.html') {
      parts.push('<span class="khtn-bc-sep khtn-bc-sep-last" aria-hidden="true">/</span>');
      parts.push('<span class="khtn-bc-current">Bản đồ tổng</span>');
    }
    return parts.join('');
  }

  function buildSearchItems() {
    var all = [
      {
        title: HOME_LABEL,
        path: 'Cổng môn học · ' + SUBJECT_TITLE,
        href: 'index.html',
        cat: 'all',
        kind: 'tree',
        kindLabel: '🏠 Cổng môn',
        priority: 30,
        searchTitle: normalizeVi(HOME_LABEL),
        searchAll: normalizeVi('cong ban do tong mindmap trang chu ' + SUBJECT_TITLE)
      }
    ];

    SUBJECT_ATLAS.forEach(function (b) {
      (b.items || []).forEach(function (it) {
        if (it.children && it.children.length) {
          it.children.forEach(function (c) {
            var k = c.kind || (c.progType ? 'quiz' : 'tree');
            all.push({
              title: c.title,
              path: (b.icon ? b.icon + ' ' : '') + b.title + ' › ' + it.title,
              href: c.href,
              cat: b.key,
              kind: k,
              kindLabel: k === 'quiz' ? '🏆 Quiz' : (k === 'lab' ? '🔬 Mô phỏng' : '🌳 Cây tri thức'),
              priority: 40,
              searchTitle: normalizeVi(c.title),
              searchAll: normalizeVi(b.title + ' ' + it.title + ' ' + c.title + ' ' + (c.keywords || '') + ' ' + (it.keywords || ''))
            });
          });
        } else {
          var k2 = it.kind || (it.progType ? 'quiz' : 'tree');
          all.push({
            title: it.title,
            path: (b.icon ? b.icon + ' ' : '') + b.title,
            href: it.href,
            cat: b.key,
            kind: k2,
            kindLabel: k2 === 'quiz' ? '🏆 Quiz' : '🌳 Cây tri thức',
            priority: 38,
            searchTitle: normalizeVi(it.title),
            searchAll: normalizeVi(b.title + ' ' + it.title + ' ' + (it.keywords || ''))
          });
        }
      });
    });

    SEARCH_LESSONS_INDEX.forEach(function (ls) {
      all.push({
        title: ls.title,
        path: ls.path,
        href: ls.href,
        cat: ls.cat || 'all',
        kind: ls.kind || 'lesson',
        kindLabel: ls.kindLabel || '📖 Bài SGK',
        priority: 22,
        searchTitle: normalizeVi(ls.title),
        searchAll: normalizeVi(ls.title + ' ' + ls.path + ' ' + (ls.kw || ls.keywords || ''))
      });
    });

    ECOSYSTEM_6A03.forEach(function (sub) {
      if (!isCurrentEcoSubject(sub)) {
        all.push({
          title: sub.icon + ' Chuyển sang môn ' + sub.title,
          path: 'Tủ sách 9 Môn lớp 6A03',
          href: sub.href,
          cat: 'eco',
          kind: 'eco',
          kindLabel: '🎒 Môn 6A03',
          priority: 10,
          searchTitle: normalizeVi(sub.title),
          searchAll: normalizeVi('mon hoc tu sach 6a03 ' + sub.title + ' ' + (sub.sub || '') + ' ' + sub.slug)
        });
      }
    });

    return all;
  }

  function scoreSearchItem(it, tokens, fullNorm) {
    if (!tokens.length) return it.priority;
    for (var i = 0; i < tokens.length; i++) {
      if (it.searchAll.indexOf(tokens[i]) === -1) return -1;
    }
    var score = it.priority;
    if (it.searchTitle === fullNorm) score += 150;
    else if (it.searchTitle.indexOf(fullNorm) === 0) score += 110;
    else if (it.searchTitle.indexOf(fullNorm) !== -1) score += 75;
    tokens.forEach(function (tk) {
      if (it.searchTitle.indexOf(tk) === 0) score += 35;
      else if (it.searchTitle.indexOf(' ' + tk) !== -1) score += 28;
      else if (it.searchTitle.indexOf(tk) !== -1) score += 16;
      else score += 6;
    });
    return score;
  }

  function mountAtlas() {
    if (document.getElementById('khtnAtlasSidebar')) return;
    var mainEl = document.querySelector('main');
    if (!mainEl) return;

    var file = getCurrentFile();
    var openKeys = {};
    var openSubKeys = {};

    /* Accordion thông minh kiểu Docusaurus autoCollapseCategories */
    function ensureActiveBranchesOpen(autoCollapseSiblings) {
      var curLoc = findCurrentLocation();
      if (curLoc.branch) {
        if (autoCollapseSiblings) openKeys = {};
        openKeys[curLoc.branch.key] = true;
      } else {
        /* Trang chủ index.html: mở sẵn cụm Trọng tâm (core), thu gọn các phân môn để toàn bộ Cây Tri Thức hiện trọn 1 khung hình */
        if (autoCollapseSiblings) openKeys = {};
        SUBJECT_ATLAS.forEach(function (b) {
          if (b.section === 'core') openKeys[b.key] = true;
        });
      }
      if (curLoc.group && curLoc.group.key) {
        if (autoCollapseSiblings) openSubKeys = {};
        openSubKeys[curLoc.group.key] = true;
      } else if (autoCollapseSiblings) {
        openSubKeys = {};
      }
    }

    recordCurrentVisit();
    ensureActiveBranchesOpen(true);

    var projectsOpen = true;
    try {
      if (localStorage.getItem(PROJECTS_KEY) === '1') projectsOpen = false;
    } catch (e) {}

    var shell = document.createElement('div');
    shell.id = 'khtnAtlasShell';
    shell.className = 'khtn-atlas-shell';

    var backdrop = document.createElement('div');
    backdrop.id = 'khtnAtlasBackdrop';
    backdrop.className = 'khtn-drawer-backdrop';

    var sidebar = document.createElement('aside');
    sidebar.id = 'khtnAtlasSidebar';
    sidebar.className = 'khtn-sidebar';
    sidebar.setAttribute('aria-label', 'Bản đồ Cây Tri Thức ' + SUBJECT_TITLE);
    sidebar.innerHTML = renderSidebarHTML(openKeys, openSubKeys, projectsOpen);

    /* Atlas v3.3 — Tay kéo giãn độ rộng Sidebar có giới hạn (256px–390px) */
    var resizer = document.createElement('div');
    resizer.id = 'atlasResizeHandle';
    resizer.className = 'khtn-sidebar-resizer';
    resizer.setAttribute('role', 'separator');
    resizer.setAttribute('aria-orientation', 'vertical');
    resizer.setAttribute('aria-label', 'Kéo để chỉnh độ rộng Cây Tri Thức (nhấp đúp để đặt lại mặc định)');
    resizer.setAttribute('title', 'Kéo sang phải/trái để mở rộng Cây Tri Thức · Nhấp đúp để đặt lại mặc định');
    resizer.setAttribute('tabindex', '0');

    function getMaxSidebarWidth() {
      var capByViewport = Math.round((window.innerWidth || 1280) * 0.34);
      return Math.max(MIN_SIDEBAR_WIDTH, Math.min(MAX_SIDEBAR_WIDTH, capByViewport));
    }

    function clampSidebarWidth(w) {
      var num = Number(w);
      if (!isFinite(num)) return DEFAULT_SIDEBAR_WIDTH;
      return Math.round(Math.max(MIN_SIDEBAR_WIDTH, Math.min(getMaxSidebarWidth(), num)));
    }

    function applySidebarWidth(w, savePref) {
      var clamped = clampSidebarWidth(w);
      shell.style.setProperty('--sidebar-width', clamped + 'px');
      document.documentElement.style.setProperty('--sidebar-width', clamped + 'px');
      resizer.setAttribute('aria-valuenow', String(clamped));
      resizer.setAttribute('aria-valuemin', String(MIN_SIDEBAR_WIDTH));
      resizer.setAttribute('aria-valuemax', String(getMaxSidebarWidth()));
      if (savePref) {
        try { localStorage.setItem(WIDTH_KEY, String(clamped)); } catch (e) {}
      }
      return clamped;
    }

    var savedWidth = null;
    try { savedWidth = localStorage.getItem(WIDTH_KEY); } catch (e) {}
    applySidebarWidth(savedWidth ? parseInt(savedWidth, 10) : DEFAULT_SIDEBAR_WIDTH, false);

    resizer.addEventListener('pointerdown', function (e) {
      if (window.innerWidth < 1024 || shell.classList.contains('is-collapsed')) return;
      e.preventDefault();
      var startX = e.clientX;
      var startW = sidebar.getBoundingClientRect().width || DEFAULT_SIDEBAR_WIDTH;
      shell.classList.add('is-resizing');
      if (resizer.setPointerCapture) {
        try { resizer.setPointerCapture(e.pointerId); } catch (err) {}
      }
      function onMove(ev) {
        var delta = ev.clientX - startX;
        applySidebarWidth(startW + delta, false);
      }
      function onUp(ev) {
        shell.classList.remove('is-resizing');
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
        var finalW = applySidebarWidth(startW + (ev.clientX - startX), true);
        if (resizer.releasePointerCapture) {
          try { resizer.releasePointerCapture(ev.pointerId); } catch (err) {}
        }
        window.dispatchEvent(new Event('resize'));
        return finalW;
      }
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
    });

    resizer.addEventListener('dblclick', function () {
      applySidebarWidth(DEFAULT_SIDEBAR_WIDTH, true);
      window.dispatchEvent(new Event('resize'));
    });

    resizer.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        var cur = sidebar.getBoundingClientRect().width || DEFAULT_SIDEBAR_WIDTH;
        applySidebarWidth(cur + (e.key === 'ArrowRight' ? 16 : -16), true);
        window.dispatchEvent(new Event('resize'));
      } else if (e.key === 'Home') {
        e.preventDefault();
        applySidebarWidth(DEFAULT_SIDEBAR_WIDTH, true);
        window.dispatchEvent(new Event('resize'));
      }
    });

    var contentWrap = document.createElement('div');
    contentWrap.className = 'khtn-atlas-content';

    var headerEl = document.querySelector('header.khtn-header');
    var footerEl = document.querySelector('footer');
    var insertAnchor = headerEl || mainEl;
    var parent = insertAnchor.parentNode;

    parent.insertBefore(shell, insertAnchor);
    shell.appendChild(backdrop);
    shell.appendChild(sidebar);
    shell.appendChild(resizer);
    shell.appendChild(contentWrap);
    if (headerEl) contentWrap.appendChild(headerEl);
    contentWrap.appendChild(mainEl);
    if (footerEl) contentWrap.appendChild(footerEl);

    var mobileNodeBar = null;
    if (file !== 'index.html') {
      mobileNodeBar = document.createElement('div');
      mobileNodeBar.id = 'khtnMobileNodeBar';
      mobileNodeBar.className = 'khtn-mobile-node-bar';
      mainEl.insertBefore(mobileNodeBar, mainEl.firstChild);
    }

    var cross = CROSS_LINKS[file];
    if (cross) {
      var crossWrap = document.createElement('div');
      crossWrap.className = 'khtn-cross-strip';
      crossWrap.innerHTML = '<a href="' + cross.href + '" class="khtn-bc-cross">' + cross.label + ' →</a>';
      if (mobileNodeBar && mobileNodeBar.nextSibling) {
        mainEl.insertBefore(crossWrap, mobileNodeBar.nextSibling);
      } else {
        mainEl.insertBefore(crossWrap, mainEl.firstChild);
      }
    }

    var pagerEl = null;
    if (file !== 'index.html') {
      pagerEl = document.createElement('nav');
      pagerEl.id = 'khtnAtlasPager';
      pagerEl.className = 'khtn-atlas-pager hidden';
      pagerEl.setAttribute('aria-label', 'Chuyển nhanh sang mục trước hoặc tiếp theo');
      mainEl.appendChild(pagerEl);
    }

    var topBreadcrumbEl = null;
    var headerInner = headerEl ? (headerEl.querySelector('.khtn-header-inner') || headerEl.firstElementChild) : null;
    if (headerInner) {
      if (!headerInner.classList.contains('khtn-header-inner')) {
        headerInner.classList.add('khtn-header-inner');
      }
      var legacyLeft = headerInner.firstElementChild;
      if (legacyLeft && !legacyLeft.classList.contains('khtn-header-actions')) {
        legacyLeft.classList.add('khtn-legacy-header-left');
      }

      var topLeft = document.createElement('div');
      topLeft.className = 'khtn-topbar-left';

      var menuBtn = document.createElement('button');
      menuBtn.type = 'button';
      menuBtn.id = 'atlasMenuBtn';
      menuBtn.className = 'khtn-sidebar-icon-btn khtn-sb-toggle khtn-sb-toggle-open';
      menuBtn.setAttribute('aria-label', 'Mở Cây Tri Thức (Ctrl+\\)');
      menuBtn.setAttribute('title', 'Mở Cây Tri Thức (Ctrl+\\)');
      menuBtn.innerHTML = SVG_PANEL_OPEN;

      var topLauncherBtn = document.createElement('button');
      topLauncherBtn.type = 'button';
      topLauncherBtn.id = 'atlasTopLauncherBtn';
      topLauncherBtn.className = 'khtn-top-launcher-btn';
      topLauncherBtn.setAttribute('aria-label', 'Mở Tủ sách ' + ECOSYSTEM_6A03.length + ' Môn lớp 6A03 (Alt+M)');
      topLauncherBtn.setAttribute('aria-haspopup', 'dialog');
      topLauncherBtn.setAttribute('aria-expanded', 'false');
      topLauncherBtn.setAttribute('title', 'Mở Tủ sách ' + ECOSYSTEM_6A03.length + ' Môn lớp 6A03 (Alt+M)');
      topLauncherBtn.innerHTML = SVG_APPS + '<span class="khtn-top-launcher-text">' + ECOSYSTEM_6A03.length + ' môn</span>';

      topBreadcrumbEl = document.createElement('nav');
      topBreadcrumbEl.id = 'khtnTopBreadcrumb';
      topBreadcrumbEl.className = 'khtn-top-breadcrumb';
      topBreadcrumbEl.setAttribute('aria-label', 'Vị trí hiện tại');
      topBreadcrumbEl.innerHTML = renderTopBreadcrumbHTML();

      topLeft.appendChild(menuBtn);
      topLeft.appendChild(topLauncherBtn);
      topLeft.appendChild(topBreadcrumbEl);
      headerInner.insertBefore(topLeft, headerInner.firstChild);

      topLauncherBtn.addEventListener('click', function () {
        toggleSubjectLauncher('top');
      });

      var actions = headerInner.querySelector('.khtn-header-actions') || (headerInner.children.length >= 2 ? headerInner.lastElementChild : null);
      if (actions && actions !== topLeft && actions !== legacyLeft) {
        if (!actions.classList.contains('khtn-header-actions')) {
          actions.classList.add('khtn-header-actions');
        }
        var searchBtn = document.createElement('button');
        searchBtn.type = 'button';
        searchBtn.id = 'atlasSearchBtn';
        searchBtn.className = 'khtn-icon-btn';
        searchBtn.setAttribute('aria-label', 'Tìm nhanh chương, bài học (Ctrl+K)');
        searchBtn.innerHTML = SVG_SEARCH + '<span class="khtn-btn-text">Tìm bài</span>';
        actions.insertBefore(searchBtn, actions.firstChild);
        searchBtn.addEventListener('click', openSearchModal);
      }

      menuBtn.addEventListener('click', function () {
        if (window.innerWidth >= 1024) setCollapsed(false, true);
        else toggleMobileDrawer();
      });
    }

    var isAutoCollapse = AUTO_COLLAPSE_PAGES.indexOf(file) !== -1;
    var savedCollapsed = null;
    try { savedCollapsed = localStorage.getItem(COLLAPSE_KEY); } catch (e) {}
    var startCollapsed = isAutoCollapse ? true : (savedCollapsed === '1');

    function setCollapsed(collapsed, savePref) {
      shell.classList.toggle('is-collapsed', collapsed);
      document.body.classList.toggle('atlas-is-collapsed', collapsed);
      if (savePref && !isAutoCollapse) {
        try { localStorage.setItem(COLLAPSE_KEY, collapsed ? '1' : '0'); } catch (e) {}
      }
      setTimeout(function () { window.dispatchEvent(new Event('resize')); }, 220);
    }

    function toggleMobileDrawer(forceState) {
      var open = typeof forceState === 'boolean' ? forceState : !shell.classList.contains('is-drawer-open');
      shell.classList.toggle('is-drawer-open', open);
      if (open) scrollActiveLeafIntoView();
    }

    function scrollActiveLeafIntoView() {
      setTimeout(function () {
        var act = sidebar.querySelector('.khtn-tree-subleaf.is-active, .khtn-tree-leaf.is-active');
        if (act && act.scrollIntoView) {
          try { act.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { act.scrollIntoView(false); }
        }
      }, 40);
    }

    function navigateToHref(href, opts) {
      var p = splitHref(href);
      var curFile = getCurrentFile();
      if (p.file === curFile && p.hash) {
        var targetHash = getCanonicalHash(curFile, p.hash);
        if (history.replaceState) {
          try { history.replaceState(null, '', targetHash); } catch (e) { window.location.hash = targetHash; }
        } else {
          window.location.hash = targetHash;
        }
        if (typeof window.onAtlasRoute === 'function') {
          window.onAtlasRoute(targetHash, opts || {});
        } else if (/^#tab-(\d+)$/.test(p.hash) && typeof window.switchTab === 'function') {
          window.switchTab(Number(p.hash.replace('#tab-', '')));
        }
        recordCurrentVisit();
        toggleMobileDrawer(false);
        ensureActiveBranchesOpen(true);
        refreshAtlasActive();
        scrollActiveLeafIntoView();
        if (!opts || opts.scrollTop !== false) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return true;
      }
      toggleMobileDrawer(false);
      window.location.href = href;
      return false;
    }

    function renderMobileNodeBar() {
      if (!mobileNodeBar) return;
      var curLoc = findCurrentLocation();
      var subText = curLoc.group ? shortGroupLabel(curLoc.group) : (curLoc.branch ? shortBranchLabel(curLoc.branch) : SUBJECT_TITLE);
      var curTitle = curLoc.item ? curLoc.item.title : SUBJECT_TITLE;
      mobileNodeBar.innerHTML =
        '<div class="khtn-mobile-node-info">' +
          '<span class="khtn-mobile-node-sub">' + escapeHtml(subText) + '</span>' +
          '<span class="khtn-mobile-node-title">' + escapeHtml(curTitle) + '</span>' +
        '</div>' +
        '<button type="button" id="khtnMobileTreeOpen" class="khtn-mobile-node-btn" aria-label="Mở Cây Tri Thức để đổi mục">🌳 Đổi mục</button>';
      var btn = document.getElementById('khtnMobileTreeOpen');
      if (btn) btn.addEventListener('click', function () { toggleMobileDrawer(true); });
    }

    function renderBottomPager() {
      if (!pagerEl) return;
      var ctx = getPagerContext();
      if (!ctx || (!ctx.prev && !ctx.next)) {
        pagerEl.classList.add('hidden');
        pagerEl.innerHTML = '';
        return;
      }
      pagerEl.classList.remove('hidden');
      var prevHtml = ctx.prev
        ? '<a href="' + ctx.prev.href + '" data-atlas-link="' + ctx.prev.href + '" class="khtn-pager-btn is-prev">' +
            '<span class="khtn-pager-label">← Mục trước</span>' +
            '<span class="khtn-pager-title">' + escapeHtml(ctx.prev.title) + '</span>' +
          '</a>'
        : '<span class="khtn-pager-spacer"></span>';
      var nextHtml = ctx.next
        ? '<a href="' + ctx.next.href + '" data-atlas-link="' + ctx.next.href + '" class="khtn-pager-btn is-next">' +
            '<span class="khtn-pager-label">Tiếp theo →</span>' +
            '<span class="khtn-pager-title">' + escapeHtml(ctx.next.title) + '</span>' +
          '</a>'
        : '<span class="khtn-pager-spacer"></span>';
      pagerEl.innerHTML = prevHtml + nextHtml;
      bindAtlasLinks(pagerEl);
    }

    function bindAtlasLinks(root) {
      if (!root) return;
      root.querySelectorAll('[data-atlas-link]').forEach(function (a) {
        a.addEventListener('click', function (e) {
          var href = a.getAttribute('data-atlas-link') || '';
          var p = splitHref(href);
          if (p.file === getCurrentFile() && p.hash) {
            e.preventDefault();
            navigateToHref(href);
          } else {
            toggleMobileDrawer(false);
          }
        });
      });
    }

    function openSearchModal() {
      var modal = document.getElementById('khtnSearchModal');
      if (!modal) {
        var filterChipsHtml = SEARCH_FILTERS.map(function (f, i) {
          return '<button type="button" class="khtn-search-chip ' + (i === 0 ? 'is-active' : '') + '" data-sfilter="' + escapeHtml(f.key) + '">' + escapeHtml(f.label) + '</button>';
        }).join('');
        modal = document.createElement('div');
        modal.id = 'khtnSearchModal';
        modal.className = 'khtn-search-modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-label', 'Tìm nhanh chương, bài học ' + SUBJECT_TITLE);
        modal.innerHTML =
          '<div class="khtn-search-backdrop" data-close-search="1"></div>' +
          '<div class="khtn-search-dialog">' +
            '<div class="khtn-search-head">' +
              SVG_SEARCH +
              '<input id="khtnSearchInput" type="search" placeholder="' + escapeHtml(SEARCH_MODAL_PH) + '" autocomplete="off" />' +
              '<button type="button" data-close-search="1" class="khtn-sidebar-icon-btn" aria-label="Đóng tìm kiếm">' + SVG_CLOSE + '</button>' +
            '</div>' +
            '<div class="khtn-search-filters" role="group" aria-label="Lọc nhanh kết quả">' + filterChipsHtml + '</div>' +
            '<div id="khtnSearchResults" class="khtn-search-results"></div>' +
            '<div class="khtn-search-foot">' +
              '<span id="khtnSearchMeta">Tìm trong ' + escapeHtml(SEARCH_FOOT_HINT) + '</span>' +
              '<span class="hidden sm:inline">↑↓ Chọn · Enter Mở · Esc Đóng</span>' +
            '</div>' +
          '</div>';
        document.body.appendChild(modal);

        var allItems = buildSearchItems();
        var activeFilter = 'all';
        var selectedIdx = 0;
        var currentList = [];

        modal.addEventListener('click', function (e) {
          if (e.target && e.target.closest('[data-close-search]')) closeSearchModal();
        });

        modal.querySelectorAll('[data-sfilter]').forEach(function (chip) {
          chip.addEventListener('click', function () {
            activeFilter = chip.getAttribute('data-sfilter') || 'all';
            modal.querySelectorAll('[data-sfilter]').forEach(function (c) {
              c.classList.toggle('is-active', c === chip);
            });
            selectedIdx = 0;
            renderResults(inp.value);
            inp.focus();
          });
        });

        var inp = document.getElementById('khtnSearchInput');

        function updateSelectionUI() {
          var box = document.getElementById('khtnSearchResults');
          if (!box) return;
          box.querySelectorAll('.khtn-search-item').forEach(function (el, idx) {
            var isSel = (idx === selectedIdx);
            el.classList.toggle('is-selected', isSel);
            if (isSel && el.scrollIntoView) {
              try { el.scrollIntoView({ block: 'nearest' }); } catch (e) {}
            }
          });
        }

        function triggerItem(it) {
          closeSearchModal();
          navigateToHref(it.href);
        }

        function renderResults(q) {
          var norm = normalizeVi(q);
          var tokens = norm ? norm.split(' ').filter(Boolean) : [];
          var scored = [];
          allItems.forEach(function (it) {
            if (activeFilter === 'interactive') {
              if (it.kind !== 'lab' && it.kind !== 'quiz') return;
            } else if (activeFilter !== 'all' && it.cat !== activeFilter) {
              return;
            }
            var sc = scoreSearchItem(it, tokens, norm);
            if (sc >= 0) scored.push({ item: it, score: sc });
          });
          scored.sort(function (a, b) { return b.score - a.score; });

          var cap = tokens.length ? 16 : 10;
          currentList = scored.slice(0, cap).map(function (x) { return x.item; });
          if (selectedIdx >= currentList.length) selectedIdx = 0;

          var meta = document.getElementById('khtnSearchMeta');
          if (meta) {
            meta.textContent = tokens.length
              ? ('Tìm thấy ' + scored.length + ' kết quả khớp')
              : ('Đang lập chỉ mục ' + allItems.length + ' mục (' + SEARCH_FOOT_HINT + ')');
          }

          var box = document.getElementById('khtnSearchResults');
          if (!currentList.length) {
            box.innerHTML = '<div class="p-6 text-center khtn-muted text-base">Không thấy bài khớp — thử gõ từ khoá ngắn hơn không dấu nhé!</div>';
            return;
          }

          box.innerHTML = currentList.map(function (it, idx) {
            return '<a href="' + it.href + '" class="khtn-search-item ' + (idx === selectedIdx ? 'is-selected' : '') + '" data-sidx="' + idx + '">' +
              '<div class="khtn-search-item-main">' +
                '<span class="khtn-search-item-title">' + highlightMatch(it.title, tokens) + '</span>' +
                '<span class="khtn-search-path">' + highlightMatch(it.path, tokens) + '</span>' +
              '</div>' +
              '<span class="khtn-search-kind">' + it.kindLabel + '</span>' +
            '</a>';
          }).join('');

          box.querySelectorAll('[data-sidx]').forEach(function (a) {
            a.addEventListener('mouseenter', function () {
              selectedIdx = Number(a.getAttribute('data-sidx')) || 0;
              updateSelectionUI();
            });
            a.addEventListener('click', function (e) {
              e.preventDefault();
              var idx = Number(a.getAttribute('data-sidx')) || 0;
              if (currentList[idx]) triggerItem(currentList[idx]);
            });
          });
        }

        inp.addEventListener('input', function () { selectedIdx = 0; renderResults(inp.value); });
        inp.addEventListener('keydown', function (e) {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (currentList.length) { selectedIdx = (selectedIdx + 1) % currentList.length; updateSelectionUI(); }
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (currentList.length) { selectedIdx = (selectedIdx - 1 + currentList.length) % currentList.length; updateSelectionUI(); }
          } else if (e.key === 'Enter') {
            if (currentList[selectedIdx]) { e.preventDefault(); triggerItem(currentList[selectedIdx]); }
          }
        });

        modal._render = renderResults;
        modal._resetFilter = function () {
          activeFilter = 'all';
          selectedIdx = 0;
          modal.querySelectorAll('[data-sfilter]').forEach(function (c) {
            c.classList.toggle('is-active', c.getAttribute('data-sfilter') === 'all');
          });
        };
      }
      modal.classList.add('is-open');
      var input = document.getElementById('khtnSearchInput');
      if (input) {
        input.value = '';
        if (modal._resetFilter) modal._resetFilter();
        if (modal._render) modal._render('');
        setTimeout(function () { input.focus(); }, 30);
      }
    }

    function closeSearchModal() {
      var modal = document.getElementById('khtnSearchModal');
      if (modal) modal.classList.remove('is-open');
    }

    /* Bảng Chọn Nhanh Bài học (Quick Lesson Picker v4.2 — dùng chung cho cả 5 môn 6A03) */
    var pickerCat = 'all';

    function closeLessonPicker() {
      var modal = document.getElementById('khtnLessonPickerModal');
      if (modal) modal.classList.remove('is-open');
    }

    function renderLessonPickerBody() {
      var body = document.getElementById('khtnLessonPickerBody');
      var meta = document.getElementById('khtnLessonPickerMeta');
      var filtersEl = document.getElementById('khtnLessonPickerFilters');
      if (!body) return;

      var info = buildLessonPickerGroups();
      if (meta) {
        meta.innerHTML = 'Đã ôn <strong class="khtn-nums" style="color: var(--ok);">' + info.done + ' / ' + info.total + '</strong> bài · Bấm bài bất kỳ để vào thẳng Không gian Ôn 5 Phút!';
      }

      if (filtersEl) {
        var existingCats = {};
        info.groups.forEach(function (g) {
          if (g.cat) existingCats[g.cat] = true;
        });
        var seenCat = {};
        var cats = [{ key: 'all', label: 'Tất cả (' + info.total + ' bài)' }];
        SUBJECT_ATLAS.forEach(function (b) {
          if (b && b.key && existingCats[b.key] && !seenCat[b.key]) {
            seenCat[b.key] = true;
            cats.push({ key: b.key, label: BRANCH_SHORT_TITLES[b.key] || b.title || b.key });
          }
        });
        info.groups.forEach(function (g) {
          if (g.cat && !seenCat[g.cat]) {
            seenCat[g.cat] = true;
            cats.push({ key: g.cat, label: BRANCH_SHORT_TITLES[g.cat] || g.cat });
          }
        });
        if (cats.length > 2) {
          filtersEl.innerHTML = cats.map(function (c) {
            return '<button type="button" data-picker-cat="' + escapeHtml(c.key) + '" class="khtn-picker-filter-btn' + (pickerCat === c.key ? ' is-active' : '') + '">' + escapeHtml(c.label) + '</button>';
          }).join('');
          filtersEl.querySelectorAll('[data-picker-cat]').forEach(function (btn) {
            btn.addEventListener('click', function () {
              pickerCat = btn.getAttribute('data-picker-cat');
              renderLessonPickerBody();
            });
          });
        } else {
          filtersEl.innerHTML = '';
        }
      }

      var visibleGroups = info.groups.filter(function (g) {
        return pickerCat === 'all' || g.cat === pickerCat;
      });

      body.innerHTML = visibleGroups.map(function (grp) {
        var itemsHtml = grp.items.map(function (it) {
          var statusHtml = it.stars > 0
            ? '<span class="khtn-picker-check khtn-nums" aria-label="Đạt ' + it.stars + ' sao">⭐' + it.stars + ' ✓</span>'
            : (it.done
                ? '<span class="khtn-picker-check" aria-label="Đã ôn xong">✓</span>'
                : '<span class="khtn-picker-arrow" aria-hidden="true">→</span>');
          return (
            '<a href="' + escapeHtml(it.href) + '" data-picker-file="' + escapeHtml(it.file || grp.file) + '" data-picker-idx="' + it.idx + '" class="khtn-picker-item' + (it.done ? ' is-done' : '') + '">' +
              '<span class="khtn-picker-item-title">' + escapeHtml(it.title) + '</span>' +
              statusHtml +
            '</a>'
          );
        }).join('');
        return (
          '<section class="khtn-picker-group">' +
            '<h3 class="khtn-picker-group-title">' + escapeHtml(grp.title) + '</h3>' +
            '<div class="khtn-picker-grid">' + itemsHtml + '</div>' +
          '</section>'
        );
      }).join('');

      body.querySelectorAll('.khtn-picker-item').forEach(function (a) {
        a.addEventListener('click', function (e) {
          var targetFile = a.getAttribute('data-picker-file');
          var idx = parseInt(a.getAttribute('data-picker-idx'), 10);
          var rawHref = a.getAttribute('href') || '';
          if (targetFile === getCurrentFile()) {
            if (window.ChapterEngine && typeof window.ChapterEngine.openLesson === 'function') {
              e.preventDefault();
              closeLessonPicker();
              window.ChapterEngine.showPanel('ly-thuyet');
              window.ChapterEngine.openLesson(idx, true);
              return;
            }
            if (rawHref.indexOf('#') !== -1) {
              e.preventDefault();
              closeLessonPicker();
              navigateToHref(rawHref);
              return;
            }
          }
          closeLessonPicker();
        });
      });
    }

    function openLessonPicker() {
      var modal = document.getElementById('khtnLessonPickerModal');
      if (!modal) {
        modal = document.createElement('div');
        modal.id = 'khtnLessonPickerModal';
        modal.className = 'khtn-search-modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-label', 'Bảng Chọn Nhanh Bài học Ôn 5 phút');
        modal.innerHTML =
          '<div class="khtn-search-backdrop" data-close-picker="1"></div>' +
          '<div class="khtn-picker-dialog" style="position:relative;z-index:1;">' +
            '<div class="khtn-picker-head">' +
              '<div>' +
                '<div class="khtn-picker-title">⚡ Chọn nhanh Bài học — Ôn nhanh 5 phút (' + escapeHtml(SUBJECT_SHORT) + ')</div>' +
                '<div id="khtnLessonPickerMeta" class="khtn-picker-meta"></div>' +
              '</div>' +
              '<button type="button" id="khtnLessonPickerClose" class="khtn-sidebar-icon-btn" aria-label="Đóng bảng chọn bài">' + SVG_CLOSE + '</button>' +
            '</div>' +
            '<div id="khtnLessonPickerFilters" class="khtn-picker-filters"></div>' +
            '<div id="khtnLessonPickerBody" class="khtn-picker-body"></div>' +
          '</div>';
        document.body.appendChild(modal);
        modal.addEventListener('click', function (e) {
          if (e.target === modal || (e.target && e.target.closest('[data-close-picker]'))) closeLessonPicker();
        });
        var closeBtn = document.getElementById('khtnLessonPickerClose');
        if (closeBtn) closeBtn.addEventListener('click', closeLessonPicker);
      }
      pickerCat = 'all';
      renderLessonPickerBody();
      modal.classList.add('is-open');
    }

    /* Tủ sách 9 Môn 6A03 — Subject Launcher 3×3 (Atlas v4.4 · Start Menu Popover / Mobile Bottom Sheet) */
    function setLauncherTriggerState(isOpen) {
      ['atlasLauncherBtn', 'atlasTopLauncherBtn'].forEach(function (id) {
        var btn = document.getElementById(id);
        if (btn) {
          btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
          btn.classList.toggle('is-open', isOpen);
        }
      });
    }

    function closeSubjectLauncher() {
      var modal = document.getElementById('khtnSubjectLauncherModal');
      if (modal) modal.classList.remove('is-open');
      setLauncherTriggerState(false);
    }

    function renderSubjectLauncherBody() {
      var body = document.getElementById('khtnLauncherBody');
      var summaryEl = document.getElementById('khtnLauncherSummary');
      if (!body) return;

      var totalAllStars = 0;
      var starsBySlug = {};
      ECOSYSTEM_6A03.forEach(function (sub) {
        var st = readEcoSubjectStars(sub.progKey);
        starsBySlug[sub.slug] = st;
        totalAllStars += st;
      });

      if (summaryEl) {
        summaryEl.innerHTML = totalAllStars > 0
          ? '<span class="khtn-launcher-total-pill khtn-nums">⭐ ' + totalAllStars + ' sao</span><span class="khtn-launcher-count-pill khtn-nums">' + ECOSYSTEM_6A03.length + ' môn</span>'
          : '<span class="khtn-launcher-count-pill khtn-nums">' + ECOSYSTEM_6A03.length + ' môn</span>';
      }

      var groupedHtml = '';
      var hasGroups = ECOSYSTEM_6A03.some(function (s) { return !!s.group; });
      var rows = hasGroups ? LAUNCHER_GROUPS : [{ key: 'all', label: 'Tất cả các môn lớp 6A03' }];

      rows.forEach(function (row) {
        var items = hasGroups
          ? ECOSYSTEM_6A03.filter(function (s) { return s.group === row.key; })
          : ECOSYSTEM_6A03;
        if (!items.length) return;

        var tilesHtml = items.map(function (sub) {
          var isCur = isCurrentEcoSubject(sub);
          var href = isCur ? 'index.html' : sub.href;
          var st = starsBySlug[sub.slug] || 0;
          var emblemStyle =
            '--tile-accent-l:' + (sub.accentLight || '#1D4ED8') + ';' +
            '--tile-accent-d:' + (sub.accentDark || '#60A5FA') + ';' +
            '--tile-soft-l:' + (sub.softLight || '#EFF6FF') + ';' +
            '--tile-soft-d:' + (sub.softDark || 'rgba(96,165,250,0.16)') + ';';

          var badgeHtml = '';
          if (isCur) {
            badgeHtml = '<span class="khtn-launcher-cur-dot" title="Đang học môn này" aria-label="Đang học"></span>';
          } else if (st > 0) {
            badgeHtml = '<span class="khtn-launcher-star khtn-nums" title="Đã đạt ' + st + ' sao">⭐' + st + '</span>';
          }

          var subLine = isCur
            ? (st > 0 ? ('Đang học · ⭐' + st) : 'Đang học')
            : (sub.sub || 'Lớp 6A03');

          return (
            '<a href="' + escapeHtml(href) + '" class="khtn-launcher-tile' + (isCur ? ' is-current' : '') + '" style="' + emblemStyle + '"' + (isCur ? ' aria-current="true"' : '') + '>' +
              '<div class="khtn-launcher-tile-top">' +
                '<span class="khtn-launcher-emblem" aria-hidden="true">' + (sub.svg || sub.icon || '📘') + '</span>' +
                badgeHtml +
              '</div>' +
              '<div class="khtn-launcher-tile-title">' + escapeHtml(sub.title) + '</div>' +
              '<div class="khtn-launcher-tile-sub">' + escapeHtml(subLine) + '</div>' +
            '</a>'
          );
        }).join('');

        groupedHtml +=
          '<div class="khtn-launcher-group">' +
            '<div class="khtn-launcher-row-label">' + escapeHtml(row.label) + '</div>' +
            '<div class="khtn-launcher-grid">' + tilesHtml + '</div>' +
          '</div>';
      });

      body.innerHTML = groupedHtml;
    }

    function openSubjectLauncher(source) {
      closeSearchModal();
      closeLessonPicker();
      toggleMobileDrawer(false);
      var modal = document.getElementById('khtnSubjectLauncherModal');
      if (!modal) {
        modal = document.createElement('div');
        modal.id = 'khtnSubjectLauncherModal';
        modal.className = 'khtn-launcher-modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-label', 'Tủ sách 9 Môn lớp 6A03');
        modal.innerHTML =
          '<div class="khtn-launcher-backdrop" data-close-launcher="1"></div>' +
          '<div class="khtn-launcher-panel">' +
            '<div class="khtn-launcher-head">' +
              '<div class="khtn-launcher-head-title">' +
                '<span aria-hidden="true">🎒</span>' +
                '<span>Tủ sách ' + escapeHtml(SUBJECT_CLASS) + '</span>' +
              '</div>' +
              '<div class="khtn-launcher-head-right">' +
                '<div id="khtnLauncherSummary" class="khtn-launcher-summary"></div>' +
                '<button type="button" id="khtnLauncherClose" class="khtn-sidebar-icon-btn" aria-label="Đóng Tủ sách">' + SVG_CLOSE + '</button>' +
              '</div>' +
            '</div>' +
            '<div id="khtnLauncherBody" class="khtn-launcher-body"></div>' +
            '<div class="khtn-launcher-foot">' +
              '<span>Alt+M mở Tủ sách · Ctrl+\\ ẩn/hiện cột · Ctrl+K tìm bài</span>' +
              '<span>Esc đóng</span>' +
            '</div>' +
          '</div>';
        document.body.appendChild(modal);

        modal.addEventListener('click', function (e) {
          if (e.target === modal || (e.target && e.target.closest('[data-close-launcher]'))) {
            closeSubjectLauncher();
          }
        });
        var closeBtn = document.getElementById('khtnLauncherClose');
        if (closeBtn) closeBtn.addEventListener('click', closeSubjectLauncher);
      }
      var fromDock = (source === 'dock') || (!source && window.innerWidth >= 1024 && !shell.classList.contains('is-collapsed'));
      modal.classList.toggle('from-dock', fromDock);
      renderSubjectLauncherBody();
      modal.classList.add('is-open');
      setLauncherTriggerState(true);
    }

    function toggleSubjectLauncher(source) {
      var modal = document.getElementById('khtnSubjectLauncherModal');
      if (modal && modal.classList.contains('is-open')) closeSubjectLauncher();
      else openSubjectLauncher(source);
    }

    setCollapsed(startCollapsed, false);

    function bindSidebarEvents() {
      var launchBtn = document.getElementById('atlasLauncherBtn');
      if (launchBtn) launchBtn.addEventListener('click', function () { toggleSubjectLauncher('dock'); });
      var colBtn = document.getElementById('atlasCollapseBtn');
      if (colBtn) colBtn.addEventListener('click', function () { setCollapsed(true, true); });
      var mobClose = document.getElementById('atlasMobileClose');
      if (mobClose) mobClose.addEventListener('click', function () { toggleMobileDrawer(false); });
      var sbSearch = document.getElementById('atlasSidebarSearchBtn');
      if (sbSearch) sbSearch.addEventListener('click', function () { toggleMobileDrawer(false); openSearchModal(); });
      var sbPicker = document.getElementById('atlasLessonPickerBtn');
      if (sbPicker) sbPicker.addEventListener('click', function () { toggleMobileDrawer(false); openLessonPicker(); });

      sidebar.querySelectorAll('[data-toggle-branch]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var key = btn.getAttribute('data-toggle-branch');
          openKeys[key] = !openKeys[key];
          var grp = btn.closest('.khtn-tree-group');
          var kids = grp.querySelector('.khtn-tree-children');
          grp.classList.toggle('is-open', openKeys[key]);
          kids.classList.toggle('hidden', !openKeys[key]);
          btn.setAttribute('aria-expanded', openKeys[key] ? 'true' : 'false');
        });
      });

      sidebar.querySelectorAll('[data-toggle-subgroup]').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          var key = btn.getAttribute('data-toggle-subgroup');
          openSubKeys[key] = !openSubKeys[key];
          var grp = btn.closest('.khtn-tree-subgroup');
          var kids = grp.querySelector('.khtn-tree-subchildren');
          grp.classList.toggle('is-open', openSubKeys[key]);
          kids.classList.toggle('hidden', !openSubKeys[key]);
          btn.setAttribute('aria-expanded', openSubKeys[key] ? 'true' : 'false');
        });
      });

      bindAtlasLinks(sidebar);
    }

    function refreshAtlasActive() {
      sidebar.innerHTML = renderSidebarHTML(openKeys, openSubKeys, projectsOpen);
      bindSidebarEvents();
      setCollapsed(shell.classList.contains('is-collapsed'), false);
      if (topBreadcrumbEl) {
        topBreadcrumbEl.innerHTML = renderTopBreadcrumbHTML();
        bindAtlasLinks(topBreadcrumbEl);
      }
      renderMobileNodeBar();
      renderBottomPager();
    }

    backdrop.addEventListener('click', function () { toggleMobileDrawer(false); });
    bindSidebarEvents();
    if (topBreadcrumbEl) bindAtlasLinks(topBreadcrumbEl);
    renderMobileNodeBar();
    renderBottomPager();
    scrollActiveLeafIntoView();

    window.addEventListener('hashchange', function () {
      var curFile = getCurrentFile();
      var targetHash = getCanonicalHash(curFile, window.location.hash || '');
      if (typeof window.onAtlasRoute === 'function') {
        window.onAtlasRoute(targetHash, { fromHashChange: true });
      }
      recordCurrentVisit();
      ensureActiveBranchesOpen(true);
      refreshAtlasActive();
      scrollActiveLeafIntoView();
    });

    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault(); closeLessonPicker(); closeSubjectLauncher(); openSearchModal();
      } else if ((e.ctrlKey || e.metaKey) && (e.key === '\\' || e.code === 'Backslash')) {
        e.preventDefault();
        if (window.innerWidth >= 1024) setCollapsed(!shell.classList.contains('is-collapsed'), true);
        else toggleMobileDrawer();
      } else if (e.altKey && !e.ctrlKey && !e.metaKey && e.key.toLowerCase() === 'm') {
        e.preventDefault();
        toggleSubjectLauncher();
      } else if (e.key === 'Escape') {
        closeSearchModal(); closeLessonPicker(); closeSubjectLauncher(); toggleMobileDrawer(false);
      }
    });

    window.SubjectAtlas = window.KHTNAtlas = {
      refresh: refreshAtlasActive,
      openSearch: openSearchModal,
      openLessonPicker: openLessonPicker,
      openSubjectLauncher: openSubjectLauncher,
      toggleSidebar: function () { setCollapsed(!shell.classList.contains('is-collapsed'), true); },
      setRoute: function (hash, opts) {
        var curFile = getCurrentFile();
        var clean = hash && hash.charAt(0) === '#' ? hash : ('#' + (hash || ''));
        var targetHash = getCanonicalHash(curFile, clean);
        if (history.replaceState) {
          try { history.replaceState(null, '', targetHash); } catch (e) { window.location.hash = targetHash; }
        } else {
          window.location.hash = targetHash;
        }
        recordCurrentVisit();
        ensureActiveBranchesOpen(true);
        refreshAtlasActive();
        scrollActiveLeafIntoView();
        if (opts && opts.scrollTop) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      },
      setDoneKeys: function (keys) {
        doneKeysMap = {};
        var api = getProgressAPI();
        (keys || []).forEach(function (k) {
          doneKeysMap[k] = true;
          if (api && api.markNodeVisited) api.markNodeVisited(k);
        });
        refreshAtlasActive();
      },
      navigate: navigateToHref
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountAtlas);
  else mountAtlas();
})();
