/**
 * assets/atlas-nav.js — Động Cơ Bản Đồ Cây Tri Thức Atlas v4.2 (Dùng Chung 100% Hệ 5 Môn 6A03)
 * Chuẩn Global Skill sgk-to-web v4.2 (Monolithic Continuous Rail 100vh + Resizable Bounded Sidebar #atlasResizeHandle 256-390px + Crisp Single-Line Architectural Tree + Quick Lesson Picker đa năng 2 mô hình + Docusaurus Data-Driven + Khan Academy Mastery):
 * - Đọc toàn bộ cấu hình môn học từ assets/atlas-data.js (window.SUBJECT_ATLAS_CONFIG).
 * - Single-Tree Vertical Navigation (100vh), Accordion autoCollapseCategories, Breadcrumb 4 tầng sống,
 *   Bottom Pager chống Pogo-Sticking, Mobile Node Bar, Trí nhớ lá ✓ & Học tiếp bền vững qua F5,
 *   và Smart Search Ctrl+K đa từ không dấu lập chỉ mục sâu tới từng bài học SGK.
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

  var SVG_PANEL = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><line x1="9" y1="3" x2="9" y2="21"/></svg>';
  var SVG_SEARCH = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>';
  var SVG_CHEVRON = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>';
  var SVG_CLOSE = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';

  /* Bậc 0: Hệ sinh thái 5 Môn lớp 6A03 (mở cùng tab) */
  var ECOSYSTEM_6A03 = CFG.ecosystem || window.SUBJECT_ECOSYSTEM || [
    { slug: 'lich-su-dia-ly-6', icon: '🌍', title: 'Lịch sử & Địa lí 6', href: 'https://tqakhome5.github.io/01-lich-su-dia-ly-6a03/' },
    { slug: 'khtn-6', icon: '🔬', title: 'Khoa học tự nhiên 6', href: 'https://tqakhome5.github.io/02-khoa-hoc-tu-nhien-6a03/' },
    { slug: 'tin-hoc-6', icon: '💻', title: 'Tin học 6', href: 'https://tqakhome5.github.io/03-tin-hoc/' },
    { slug: 'toan-hoc-6', icon: '📐', title: 'Toán học 6', href: 'https://tqakhome5.github.io/04-toan-hoc-6a03/' },
    { slug: 'ngu-van-6', icon: '📖', title: 'Ngữ văn 6', href: 'https://tqakhome5.github.io/05-van-hoc-6a03/' }
  ];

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
        var chMatch = baseFile.match(/chuong-(\d+)/i);
        chId = chMatch ? ('ch' + (chMatch[1].length === 1 ? '0' + chMatch[1] : chMatch[1])) : baseFile.replace(/\.html$/i, '');
        var pParts = String(ls.path || '').split('·');
        if (pParts.length >= 2) groupTitle = pParts[0].trim() + ' · ' + pParts[1].trim();
        else groupTitle = ls.path || baseFile;
      } else {
        var cleanPath = String(ls.path || '').replace(/\s*\((?:SGK|tr\.)[^)]*\)/gi, '').trim();
        groupTitle = cleanPath || baseFile;
        groupKey = 'path:' + groupTitle;
        chId = baseFile.replace(/\.html$/i, '');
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
        '<a href="index.html" class="khtn-sidebar-brand">' +
          '<span aria-hidden="true">🧭</span><span class="truncate">' + SUBJECT_TITLE + ' · ' + SUBJECT_CLASS + '</span>' +
        '</a>' +
        '<button type="button" id="atlasCollapseBtn" class="khtn-sidebar-icon-btn khtn-sidebar-collapse-desktop" aria-label="Thu gọn bản đồ" title="Thu gọn Cây Tri Thức">' + SVG_PANEL + '</button>' +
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
      '<div class="khtn-projects-box" aria-label="Chuyển nhanh giữa 5 môn học lớp 6A03">' +
        '<button type="button" id="atlasProjectsToggle" class="khtn-projects-head" aria-expanded="' + (projectsOpen ? 'true' : 'false') + '">' +
          '<span>Môn học lớp 6A03</span>' +
          '<span class="khtn-branch-chevron" aria-hidden="true">' + SVG_CHEVRON + '</span>' +
        '</button>' +
        '<div id="atlasProjectsList" class="khtn-projects-list ' + (projectsOpen ? '' : 'hidden') + '">';

    ECOSYSTEM_6A03.forEach(function (sub) {
      var isCurrent = isCurrentEcoSubject(sub);
      var href = isCurrent ? 'index.html' : sub.href;
      html +=
        '<a href="' + href + '" class="khtn-project-item ' + (isCurrent ? 'is-current' : '') + '"' + (isCurrent ? ' aria-current="true"' : '') + '>' +
          '<span class="flex items-center gap-2 min-w-0">' +
            '<span aria-hidden="true">' + sub.icon + '</span>' +
            '<span class="truncate">' + sub.title + '</span>' +
          '</span>' +
          (isCurrent ? '<span class="khtn-project-tag">đang học</span>' : '') +
        '</a>';
    });

    html += '</div></div>';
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
          path: 'Hệ sinh thái 5 Môn lớp 6A03',
          href: sub.href,
          cat: 'eco',
          kind: 'eco',
          kindLabel: '🧭 Môn 6A03',
          priority: 10,
          searchTitle: normalizeVi(sub.title),
          searchAll: normalizeVi('mon hoc 6a03 ' + sub.title + ' ' + sub.slug)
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
    var headerInner = headerEl ? headerEl.querySelector('.khtn-header-inner') : null;
    if (headerInner) {
      var legacyLeft = headerInner.firstElementChild;
      if (legacyLeft && !legacyLeft.classList.contains('khtn-header-actions')) {
        legacyLeft.classList.add('khtn-legacy-header-left');
      }

      var topLeft = document.createElement('div');
      topLeft.className = 'khtn-topbar-left';

      var menuBtn = document.createElement('button');
      menuBtn.type = 'button';
      menuBtn.id = 'atlasMenuBtn';
      menuBtn.className = 'khtn-sidebar-icon-btn';
      menuBtn.setAttribute('aria-label', 'Mở Bản đồ Cây Tri Thức');
      menuBtn.setAttribute('title', 'Mở Cây Tri Thức');
      menuBtn.innerHTML = SVG_PANEL;

      topBreadcrumbEl = document.createElement('nav');
      topBreadcrumbEl.id = 'khtnTopBreadcrumb';
      topBreadcrumbEl.className = 'khtn-top-breadcrumb';
      topBreadcrumbEl.setAttribute('aria-label', 'Vị trí hiện tại');
      topBreadcrumbEl.innerHTML = renderTopBreadcrumbHTML();

      topLeft.appendChild(menuBtn);
      topLeft.appendChild(topBreadcrumbEl);
      headerInner.insertBefore(topLeft, headerInner.firstChild);

      var actions = headerInner.querySelector('.khtn-header-actions');
      if (actions) {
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
          if (targetFile === getCurrentFile() && window.ChapterEngine && typeof window.ChapterEngine.openLesson === 'function') {
            e.preventDefault();
            closeLessonPicker();
            window.ChapterEngine.showPanel('ly-thuyet');
            window.ChapterEngine.openLesson(idx, true);
            return;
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

    setCollapsed(startCollapsed, false);

    function bindSidebarEvents() {
      var colBtn = document.getElementById('atlasCollapseBtn');
      if (colBtn) colBtn.addEventListener('click', function () { setCollapsed(true, true); });
      var mobClose = document.getElementById('atlasMobileClose');
      if (mobClose) mobClose.addEventListener('click', function () { toggleMobileDrawer(false); });
      var sbSearch = document.getElementById('atlasSidebarSearchBtn');
      if (sbSearch) sbSearch.addEventListener('click', function () { toggleMobileDrawer(false); openSearchModal(); });
      var sbPicker = document.getElementById('atlasLessonPickerBtn');
      if (sbPicker) sbPicker.addEventListener('click', function () { toggleMobileDrawer(false); openLessonPicker(); });

      var projBtn = document.getElementById('atlasProjectsToggle');
      var projList = document.getElementById('atlasProjectsList');
      if (projBtn && projList) {
        projBtn.addEventListener('click', function () {
          projectsOpen = !projectsOpen;
          projList.classList.toggle('hidden', !projectsOpen);
          projBtn.setAttribute('aria-expanded', projectsOpen ? 'true' : 'false');
          try { localStorage.setItem(PROJECTS_KEY, projectsOpen ? '0' : '1'); } catch (e) {}
        });
      }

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
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); closeLessonPicker(); openSearchModal(); }
      else if (e.key === 'Escape') { closeSearchModal(); closeLessonPicker(); toggleMobileDrawer(false); }
    });

    window.SubjectAtlas = window.KHTNAtlas = {
      refresh: refreshAtlasActive,
      openSearch: openSearchModal,
      openLessonPicker: openLessonPicker,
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
