/**
 * assets/atlas-nav.js — Hệ thống Bản Đồ Cây Tri Thức v2.2 (Full-Height App Shell · KHTN 6 · 6A03)
 * Chuẩn Apple HIG / Linear / Antigravity:
 *  - Full-Height Split-View (`100vh`): Sidebar chạy từ đỉnh top:0 xuống đáy (0 khoảng trống góc trên-trái)
 *  - Đồng trục 52px giữa Đỉnh Sidebar (trái) và Top Bar Breadcrumb (phải)
 *  - Single Control Affordance: luôn đúng 1 nút SVG đóng/mở Sidebar và 1 nút Tìm kiếm trên màn hình
 *  - Unified Top Bar: gộp Breadcrumb thẳng lên thanh đỉnh phải, bỏ nút quay lui trùng lặp
 *  - Bộ icon SVG nét mảnh 1.75px đồng nhất + Đèn hiệu nhánh cha (has-active) + Ngăn chuyển nhanh 5 Môn 6A03
 */
(function () {
  'use strict';

  var CURRENT_SUBJECT_SLUG = 'khtn-6';
  var COLLAPSE_KEY = 'khtn6_atlas_collapsed';
  var PROJECTS_KEY = 'khtn6_projects_collapsed';

  /* Bộ icon SVG nét mảnh 1.75px chuẩn đồng nhất trên mọi hệ điều hành */
  var SVG_PANEL = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><line x1="9" y1="3" x2="9" y2="21"/></svg>';
  var SVG_SEARCH = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>';
  var SVG_CHEVRON = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>';
  var SVG_CLOSE = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';

  /* Bậc 0: Hệ sinh thái 5 Môn lớp 6A03 (5/5 kho GitHub Pages đang LIVE) */
  var ECOSYSTEM_6A03 = [
    { slug: 'lich-su-dia-ly-6', icon: '🌍', title: 'Lịch sử & Địa lí 6', href: 'https://tqakhome5.github.io/01-lich-su-dia-ly-6a03/' },
    { slug: 'khtn-6', icon: '🔬', title: 'Khoa học tự nhiên 6', href: 'https://tqakhome5.github.io/02-khoa-hoc-tu-nhien-6a03/' },
    { slug: 'tin-hoc-6', icon: '💻', title: 'Tin học 6', href: 'https://tqakhome5.github.io/03-tin-hoc/' },
    { slug: 'toan-hoc-6', icon: '📐', title: 'Toán học 6', href: 'https://tqakhome5.github.io/04-toan-hoc-6a03/' },
    { slug: 'ngu-van-6', icon: '📖', title: 'Ngữ văn 6', href: 'https://tqakhome5.github.io/05-van-hoc-6a03/' }
  ];

  /* Bậc 1–3: Cây Tri Thức Khoa học tự nhiên 6 */
  var KHTN_ATLAS = [
    {
      key: 'hk1',
      section: 'core',
      title: 'Ôn thi Học kì I',
      icon: '🔑',
      accent: 'var(--accent)',
      items: [
        { title: '1. 5 Nguyên lý gốc (SVG)', href: 'on-tap-hk1.html#nguyen-ly', keywords: 'nguyen ly goc khuc go khay com 2110 chay bo vi khuan nhiet ke luc', progType: 'hk1-p' },
        { title: '2. 12 Bài gọn & Thẻ lật', href: 'on-tap-hk1.html#kien-thuc', keywords: '12 bai tom tat flashcard the lat' },
        { title: '3. 9 Bài đề cương', href: 'on-tap-hk1.html#de-cuong', keywords: 'de cuong bai 1 2 3 4 5 6 7 8 9 gas 2110 khoa luong phan 7h15 11h35 da bong', progType: 'hk1-t' },
        { title: '4. Đề thi thử 45p & Checklist', href: 'on-tap-hk1.html#thi-thu', keywords: 'de thi thu 45 phut 16 cau tu luan checklist bi kip', progType: 'exam-hk1' }
      ]
    },
    {
      key: 'hoa',
      section: 'subjects',
      title: 'Hoá học (9 bài)',
      icon: '🧪',
      accent: 'var(--sub-hoa)',
      items: [
        { title: 'Tổng quan & 3 Nguyên lý Hoá', href: 'hoa-tong-quan-on-thi.html', keywords: 'tong quan hoa 6 mindmap on thi 20 cau', progType: 'exam-hoa' },
        { title: 'Bài 9: Sự đa dạng của chất', href: 'hoa-bai-09-su-da-dang-cua-chat.html', keywords: 'bai 9 vat the chat dun muoi duong vat li hoa hoc', lessonId: 'hoa-bai-09' },
        { title: 'Bài 10: Các thể của chất', href: 'hoa-bai-10-cac-the-cua-chat.html', keywords: 'bai 10 ran long khi nong chay dong dac bay hoi ngung tu soi 0 100', lessonId: 'hoa-bai-10' },
        { title: 'Bài 11: Oxygen & Không khí', href: 'hoa-bai-11-oxygen-khong-khi.html', keywords: 'bai 11 oxygen oxi khong khi 78 21 up coc nen', lessonId: 'hoa-bai-11' },
        { title: 'Bài 12: Một số vật liệu', href: 'hoa-bai-12-mot-so-vat-lieu.html', keywords: 'bai 12 vat lieu kim loai nhua cao su thuy tinh 3r mach dien', lessonId: 'hoa-bai-12' },
        { title: 'Bài 13: Một số nguyên liệu', href: 'hoa-bai-13-mot-so-nguyen-lieu.html', keywords: 'bai 13 nguyen lieu da voi quang sat bauxite nhom acid', lessonId: 'hoa-bai-13' },
        { title: 'Bài 14: Một số nhiên liệu', href: 'hoa-bai-14-mot-so-nhien-lieu.html', keywords: 'bai 14 nhien lieu hoa thach than da dau mo khi gas mo dau', lessonId: 'hoa-bai-14' },
        { title: 'Bài 15: Lương thực, thực phẩm', href: 'hoa-bai-15-mot-so-luong-thuc-thuc-pham.html', keywords: 'bai 15 luong thuc thuc pham dinh duong khay com carbohydrate protein lipid vitamin', lessonId: 'hoa-bai-15' },
        { title: 'Bài 16: Hỗn hợp các chất', href: 'hoa-bai-16-hon-hop-cac-chat.html', keywords: 'bai 16 hon hop dung dich huyen phu nhu tuong', lessonId: 'hoa-bai-16' },
        { title: 'Bài 17: Tách chất khỏi hỗn hợp', href: 'hoa-bai-17-tach-chat-khoi-hon-hop.html', keywords: 'bai 17 tach chat loc co can chiet pheu', lessonId: 'hoa-bai-17' }
      ]
    },
    {
      key: 'ly',
      section: 'subjects',
      title: 'Vật lí (16 bài)',
      icon: '⚡',
      accent: 'var(--sub-ly)',
      items: [
        { title: 'Tổng quan & 3 Nguyên lý Lí', href: 'ly-tong-quan-on-thi.html#ban-do', keywords: 'tong quan vat li 6 do luong luc nang luong', progType: 'exam-ly' },
        { title: 'Mô phỏng Lò xo, Nhiệt kế & Ma sát', href: 'ly-tong-quan-on-thi.html#hinh-sgk', keywords: 'lo xo trong luong den led 100j nhiet ke ma sat' },
        { title: '6 Bẫy thi & 16 Flashcard Lí', href: 'ly-tong-quan-on-thi.html#on-nhanh', keywords: 'bay thi flashcard vat li ghd dcnn' },
        { title: 'Đề thi thử 25 câu Vật lí', href: 'ly-tong-quan-on-thi.html#thi-thu', keywords: 'de thi thu 25 cau vat li 6' }
      ]
    },
    {
      key: 'sinh',
      section: 'subjects',
      title: 'Sinh học (24 bài)',
      icon: '🌿',
      accent: 'var(--sub-sinh)',
      items: [
        { title: 'Tổng quan & 4 Nguyên lý Sinh', href: 'sinh-tong-quan-on-thi.html#ban-do', keywords: 'tong quan sinh hoc 6 te bao co the 5 gioi', progType: 'exam-sinh' },
        { title: '🔬 Khởi sinh vs Nguyên sinh (X-Ray)', href: 'sinh-chuyen-de-khoi-sinh-vs-nguyen-sinh.html', keywords: 'khoi sinh nguyen sinh nhan so nhan thuc vi khuan trung roi trung giay trung bien hinh rong bien khang sinh x-ray', lessonId: 'sinh-khoi-sinh-nguyen-sinh' },
        { title: 'Tế bào, Kháng sinh & Cây 5 Giới', href: 'sinh-tong-quan-on-thi.html#hinh-sgk', keywords: 'te bao dong vat thuc vat vi khuan virus khang sinh vaccine 5 gioi' },
        { title: '6 Bẫy thi & 16 Flashcard Sinh', href: 'sinh-tong-quan-on-thi.html#on-nhanh', keywords: 'bay thi flashcard sinh hoc 6' },
        { title: 'Đề thi thử 25 câu Sinh học', href: 'sinh-tong-quan-on-thi.html#thi-thu', keywords: 'de thi thu 25 cau sinh hoc 6' }
      ]
    },
    {
      key: 'thien-van',
      section: 'subjects',
      title: 'Thiên văn (4 bài + 3D)',
      icon: '🌌',
      accent: 'var(--sub-thien-van)',
      items: [
        { title: 'Tổng quan & 3 Nguyên lý TV', href: 'thien-van-tong-quan-on-thi.html#ban-do', keywords: 'tong quan thien van chuong x mat troi mat trang he mat troi ngan ha', progType: 'exam-tv' },
        { title: '🪐 Mô phỏng 3D Mặt Trăng', href: 'thien-van-chuyen-de-mat-trang-3d.html', keywords: '3d mat trang nhat thuc nguyet thuc tuan trang 8 pha tra cuu ngay', lessonId: 'thien-van-3d' },
        { title: '4 Mô phỏng SGK Vũ trụ', href: 'thien-van-tong-quan-on-thi.html#hinh-sgk', keywords: 'ngay dem 8 pha trang 8 hanh tinh ngan ha' },
        { title: 'Đề thi thử 20 câu Thiên văn', href: 'thien-van-tong-quan-on-thi.html#thi-thu', keywords: 'de thi thu 20 cau thien van' }
      ]
    }
  ];

  /* Cầu nối liên môn tinh gọn */
  var CROSS_LINKS = {
    'hoa-bai-10-cac-the-cua-chat.html': { label: '🔗 Liên kết Vật lí: Đo nhiệt độ 0°C – 100°C', href: 'on-tap-hk1.html#nguyen-ly' },
    'hoa-bai-14-mot-so-nhien-lieu.html': { label: '🔗 Liên kết Vật lí: Năng lượng & Đèn LED 100 J', href: 'ly-tong-quan-on-thi.html#hinh-sgk' },
    'hoa-bai-15-mot-so-luong-thuc-thuc-pham.html': { label: '🔗 Liên kết HK1: Bài toán 2110 kcal & Chạy bộ', href: 'on-tap-hk1.html#de-cuong' },
    'on-tap-hk1.html': { label: '🗺️ Xem Bản đồ tổng 4 phân môn', href: 'index.html#ban-do-tong' },
    'thien-van-chuyen-de-mat-trang-3d.html': { label: '🔗 Tổng quan Chương X & Đề 20 câu', href: 'thien-van-tong-quan-on-thi.html' },
    'ly-tong-quan-on-thi.html': { label: '🔗 Liên kết HK1: Nhiệt kế & Lực đá bóng', href: 'on-tap-hk1.html#nguyen-ly' },
    'sinh-tong-quan-on-thi.html': { label: '🔬 Chuyên đề X-Ray: Khởi sinh vs Nguyên sinh', href: 'sinh-chuyen-de-khoi-sinh-vs-nguyen-sinh.html' },
    'sinh-chuyen-de-khoi-sinh-vs-nguyen-sinh.html': { label: '🔗 Tổng quan Sinh 6 & Cây 5 Giới', href: 'sinh-tong-quan-on-thi.html#hinh-sgk' }
  };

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

  function getCurrentFile() {
    var path = (window.location.pathname || '').split('/').pop();
    return path || 'index.html';
  }

  function getProgressBadge(item) {
    if (!window.KHTNProgress) return '';
    var s = window.KHTNProgress.getSummary();
    if (item.progType === 'hk1-p' && s.hk1Principles > 0) return '<span class="khtn-tree-badge">' + s.hk1Principles + '/5</span>';
    if (item.progType === 'hk1-t' && s.hk1Tasks > 0) return '<span class="khtn-tree-badge">' + s.hk1Tasks + '/9</span>';
    if (item.progType && item.progType.indexOf('exam-') === 0) {
      var ex = window.KHTNProgress.getBestScore(item.progType.replace('exam-', ''));
      if (ex) return '<span class="khtn-tree-badge">' + ex.best + 'đ</span>';
    }
    if (item.lessonId) {
      var rec = window.KHTNProgress.getLessonStars(item.lessonId);
      if (rec && rec.stars > 0) return '<span class="khtn-tree-badge">⭐' + rec.stars + '</span>';
    }
    return '';
  }

  function getBranchSummaryMeta(branch) {
    if (!window.KHTNProgress) return '';
    var s = window.KHTNProgress.getSummary();
    if (branch.key === 'hk1') {
      if (s.hk1Principles > 0) return '<span class="khtn-branch-meta">' + s.hk1Principles + '/5</span>';
      if (s.hk1Tasks > 0) return '<span class="khtn-branch-meta">' + s.hk1Tasks + '/9</span>';
      return '';
    }
    var starSum = 0;
    var bestExam = null;
    branch.items.forEach(function (item) {
      if (item.lessonId) {
        var rec = window.KHTNProgress.getLessonStars(item.lessonId);
        if (rec && rec.stars > 0) starSum += rec.stars;
      }
      if (item.progType && item.progType.indexOf('exam-') === 0) {
        var ex = window.KHTNProgress.getBestScore(item.progType.replace('exam-', ''));
        if (ex) bestExam = ex.best;
      }
    });
    if (starSum > 0) return '<span class="khtn-branch-meta">⭐' + starSum + '</span>';
    if (bestExam !== null) return '<span class="khtn-branch-meta">' + bestExam + 'đ</span>';
    return '';
  }

  function findCurrentLocation() {
    var file = getCurrentFile();
    var hash = window.location.hash || '';
    if (file === 'index.html') {
      return { branch: null, item: { title: 'Bản đồ tổng KHTN 6', href: 'index.html' } };
    }
    var exactMatch = null;
    var fileMatch = null;
    KHTN_ATLAS.forEach(function (branch) {
      branch.items.forEach(function (item) {
        var parts = item.href.split('#');
        var iFile = parts[0];
        var iHash = parts[1] ? ('#' + parts[1]) : '';
        if (iFile === file) {
          if (!fileMatch) fileMatch = { branch: branch, item: item };
          if (iHash && iHash === hash) exactMatch = { branch: branch, item: item };
        }
      });
    });
    return exactMatch || fileMatch || { branch: null, item: { title: document.title, href: file } };
  }

  function isItemActive(item, branch, file, hash) {
    var parts = item.href.split('#');
    var iFile = parts[0];
    var iHash = parts[1] ? ('#' + parts[1]) : '';
    return (iFile === file) && (!iHash || iHash === hash || (!hash && item === branch.items[0]));
  }

  function renderBranchHTML(branch, openKeys, file, hash) {
    var isOpen = !!openKeys[branch.key];
    var hasActive = branch.items.some(function (it) { return isItemActive(it, branch, file, hash); });

    var html =
      '<div class="khtn-tree-group ' + (isOpen ? 'is-open ' : '') + (hasActive ? 'has-active' : '') + '" data-branch="' + branch.key + '" style="--branch-accent:' + branch.accent + ';">' +
        '<button type="button" class="khtn-tree-branch" data-toggle-branch="' + branch.key + '" aria-expanded="' + (isOpen ? 'true' : 'false') + '">' +
          '<span class="flex items-center gap-1.5 min-w-0">' +
            '<span class="khtn-branch-chevron" aria-hidden="true">' + SVG_CHEVRON + '</span>' +
            '<span class="truncate">' + branch.icon + ' ' + branch.title + '</span>' +
          '</span>' +
          getBranchSummaryMeta(branch) +
        '</button>' +
        '<div class="khtn-tree-children ' + (isOpen ? '' : 'hidden') + '">';

    branch.items.forEach(function (item) {
      var active = isItemActive(item, branch, file, hash);
      html +=
        '<a href="' + item.href + '" data-atlas-link="' + item.href + '" class="khtn-tree-leaf ' + (active ? 'is-active' : '') + '"' + (active ? ' aria-current="page"' : '') + '>' +
          '<span class="truncate">' + item.title + '</span>' +
          getProgressBadge(item) +
        '</a>';
    });

    html += '</div></div>';
    return html;
  }

  function renderSidebarHTML(openKeys, projectsOpen) {
    var file = getCurrentFile();
    var hash = window.location.hash || '';
    var isHome = (file === 'index.html');
    var summary = window.KHTNProgress ? window.KHTNProgress.getSummary() : null;

    var coreBranches = KHTN_ATLAS.filter(function (b) { return b.section === 'core'; });
    var subjectBranches = KHTN_ATLAS.filter(function (b) { return b.section !== 'core'; });

    var html =
      /* ĐỈNH CỘT 52px ĐỒNG TRỤC VỚI TOP BAR PHẢI */
      '<div class="khtn-sidebar-head">' +
        '<a href="index.html" class="khtn-sidebar-brand">' +
          '<span aria-hidden="true">🔬</span><span class="truncate">KHTN 6 · Lớp 6A03</span>' +
        '</a>' +
        '<button type="button" id="atlasCollapseBtn" class="khtn-sidebar-icon-btn khtn-sidebar-collapse-desktop" aria-label="Thu gọn bản đồ" title="Thu gọn Cây Tri Thức">' + SVG_PANEL + '</button>' +
        '<button type="button" id="atlasMobileClose" class="khtn-sidebar-icon-btn khtn-sidebar-close-mobile" aria-label="Đóng bản đồ">' + SVG_CLOSE + '</button>' +
      '</div>' +

      /* Ô TÌM NHANH TÍCH HỢP */
      '<div class="khtn-sidebar-search-wrap">' +
        '<button type="button" id="atlasSidebarSearchBtn" class="khtn-sidebar-search" aria-label="Tìm nhanh bài học (Ctrl+K)">' +
          '<span class="flex items-center gap-2 truncate">' + SVG_SEARCH + '<span>Tìm nhanh bài...</span></span>' +
          '<span class="khtn-sidebar-kbd">Ctrl K</span>' +
        '</button>' +
      '</div>' +

      /* CÂY TRI THỨC PHÂN TẦNG */
      '<nav class="khtn-sidebar-nav" aria-label="Cây tri thức Khoa học tự nhiên 6">' +
        '<div class="khtn-tree-section-label">Tổng quan &amp; Trọng tâm</div>' +
        '<a href="index.html" class="khtn-tree-home ' + (isHome ? 'is-active' : '') + '"' + (isHome ? ' aria-current="page"' : '') + '>' +
          '<span class="truncate">🏠 Bản đồ tổng KHTN 6</span>' +
          (summary && summary.totalStars > 0 ? '<span class="khtn-tree-badge">⭐' + summary.totalStars + '</span>' : '') +
        '</a>';

    coreBranches.forEach(function (branch) { html += renderBranchHTML(branch, openKeys, file, hash); });

    html += '<div class="khtn-tree-section-label">4 Phân môn</div>';
    subjectBranches.forEach(function (branch) { html += renderBranchHTML(branch, openKeys, file, hash); });

    html += '</nav>';

    /* NGĂN CHUYỂN NHANH 5 MÔN LỚP 6A03 (PROJECTS) */
    html +=
      '<div class="khtn-projects-box" aria-label="Chuyển nhanh giữa 5 môn học lớp 6A03">' +
        '<button type="button" id="atlasProjectsToggle" class="khtn-projects-head" aria-expanded="' + (projectsOpen ? 'true' : 'false') + '">' +
          '<span>Môn học lớp 6A03</span>' +
          '<span class="khtn-branch-chevron" aria-hidden="true">' + SVG_CHEVRON + '</span>' +
        '</button>' +
        '<div id="atlasProjectsList" class="khtn-projects-list ' + (projectsOpen ? '' : 'hidden') + '">';

    ECOSYSTEM_6A03.forEach(function (sub) {
      var isCurrent = (sub.slug === CURRENT_SUBJECT_SLUG);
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
    var parts = ['<a href="index.html" class="khtn-bc-link">KHTN 6</a>'];
    if (loc.branch) {
      parts.push('<span class="khtn-bc-sep khtn-bc-sep-mid" aria-hidden="true">/</span>');
      parts.push('<span class="khtn-bc-branch">' + loc.branch.title + '</span>');
    }
    if (loc.item && file !== 'index.html') {
      parts.push('<span class="khtn-bc-sep" aria-hidden="true">/</span>');
      parts.push('<span class="khtn-bc-current">' + loc.item.title + '</span>');
    } else if (file === 'index.html') {
      parts.push('<span class="khtn-bc-sep" aria-hidden="true">/</span>');
      parts.push('<span class="khtn-bc-current">Bản đồ tổng</span>');
    }
    return parts.join('');
  }

  function buildSearchItems() {
    var all = [{ title: '🏠 Cổng & Bản đồ tổng Mindmap KHTN 6', branch: 'Cổng môn học', href: 'index.html#ban-do-tong', search: 'cong ban do tong mindmap trang chu' }];
    KHTN_ATLAS.forEach(function (b) {
      b.items.forEach(function (it) {
        all.push({
          title: b.icon + ' ' + it.title,
          branch: b.title,
          href: it.href,
          search: normalizeVi(b.title + ' ' + it.title + ' ' + (it.keywords || ''))
        });
      });
    });
    ECOSYSTEM_6A03.forEach(function (sub) {
      if (sub.slug !== CURRENT_SUBJECT_SLUG) {
        all.push({
          title: sub.icon + ' Chuyển sang môn ' + sub.title,
          branch: 'Môn học lớp 6A03',
          href: sub.href,
          search: normalizeVi('mon hoc 6a03 ' + sub.title + ' ' + sub.slug)
        });
      }
    });
    return all;
  }

  function openSearchModal() {
    var modal = document.getElementById('khtnSearchModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'khtnSearchModal';
      modal.className = 'khtn-search-modal';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-label', 'Tìm nhanh bài học KHTN 6');
      modal.innerHTML =
        '<div class="khtn-search-backdrop" data-close-search="1"></div>' +
        '<div class="khtn-search-dialog">' +
          '<div class="khtn-search-head">' +
            SVG_SEARCH +
            '<input id="khtnSearchInput" type="search" placeholder="Gõ tên bài, hiện tượng hoặc môn khác (VD: nhiệt kế, toán, văn)..." autocomplete="off" />' +
            '<button type="button" data-close-search="1" class="khtn-sidebar-icon-btn" aria-label="Đóng tìm kiếm">' + SVG_CLOSE + '</button>' +
          '</div>' +
          '<div id="khtnSearchResults" class="khtn-search-results"></div>' +
        '</div>';
      document.body.appendChild(modal);

      modal.addEventListener('click', function (e) {
        if (e.target && e.target.closest('[data-close-search]')) closeSearchModal();
      });
      var inp = document.getElementById('khtnSearchInput');
      var allItems = buildSearchItems();
      function renderResults(q) {
        var norm = normalizeVi(q);
        var list = !norm ? allItems.slice(0, 8) : allItems.filter(function (it) { return it.search.indexOf(norm) !== -1; });
        var box = document.getElementById('khtnSearchResults');
        if (!list.length) {
          box.innerHTML = '<div class="p-4 text-center khtn-muted text-[15px]">Không tìm thấy bài phù hợp — thử gõ ngắn hơn như <strong>nhiệt kế</strong>, <strong>vi khuẩn</strong>, <strong>toán</strong>!</div>';
          return;
        }
        box.innerHTML = list.slice(0, 12).map(function (it) {
          return '<a href="' + it.href + '" class="khtn-search-item" data-search-go="1">' +
            '<span class="font-bold text-[15px]">' + it.title + '</span>' +
            '<span class="text-sm khtn-muted">' + it.branch + '</span>' +
          '</a>';
        }).join('');
        box.querySelectorAll('[data-search-go]').forEach(function (a) {
          a.addEventListener('click', function () { closeSearchModal(); });
        });
      }
      inp.addEventListener('input', function () { renderResults(inp.value); });
      modal._render = renderResults;
    }
    modal.classList.add('is-open');
    var input = document.getElementById('khtnSearchInput');
    if (input) {
      input.value = '';
      if (modal._render) modal._render('');
      setTimeout(function () { input.focus(); }, 30);
    }
  }

  function closeSearchModal() {
    var modal = document.getElementById('khtnSearchModal');
    if (modal) modal.classList.remove('is-open');
  }

  function mountAtlas() {
    if (document.getElementById('khtnAtlasSidebar')) return;
    var mainEl = document.querySelector('main');
    if (!mainEl) return;

    var file = getCurrentFile();
    var loc = findCurrentLocation();
    var openKeys = {};
    if (loc.branch) openKeys[loc.branch.key] = true;
    else openKeys['hk1'] = true;

    var projectsOpen = true;
    try {
      if (localStorage.getItem(PROJECTS_KEY) === '1') projectsOpen = false;
    } catch (e) {}

    // 1. Tạo khung Full-Height Split-View App Shell (100vh): đưa <header>, <main>, <footer> vào cột phải
    var shell = document.createElement('div');
    shell.id = 'khtnAtlasShell';
    shell.className = 'khtn-atlas-shell';

    var backdrop = document.createElement('div');
    backdrop.id = 'khtnAtlasBackdrop';
    backdrop.className = 'khtn-drawer-backdrop';

    var sidebar = document.createElement('aside');
    sidebar.id = 'khtnAtlasSidebar';
    sidebar.className = 'khtn-sidebar';
    sidebar.setAttribute('aria-label', 'Bản đồ Cây Tri Thức KHTN 6');
    sidebar.innerHTML = renderSidebarHTML(openKeys, projectsOpen);

    var contentWrap = document.createElement('div');
    contentWrap.className = 'khtn-atlas-content';

    var headerEl = document.querySelector('header.khtn-header');
    var footerEl = document.querySelector('footer');
    var insertAnchor = headerEl || mainEl;
    var parent = insertAnchor.parentNode;

    parent.insertBefore(shell, insertAnchor);
    shell.appendChild(backdrop);
    shell.appendChild(sidebar);
    shell.appendChild(contentWrap);
    if (headerEl) contentWrap.appendChild(headerEl);
    contentWrap.appendChild(mainEl);
    if (footerEl) contentWrap.appendChild(footerEl);

    // 2. Cầu nối liên môn tinh gọn đầu <main> (nếu trang có liên kết chéo)
    var cross = CROSS_LINKS[file];
    if (cross) {
      var crossWrap = document.createElement('div');
      crossWrap.className = 'khtn-cross-strip';
      crossWrap.innerHTML = '<a href="' + cross.href + '" class="khtn-bc-cross">' + cross.label + ' →</a>';
      mainEl.insertBefore(crossWrap, mainEl.firstChild);
    }

    // 3. Gộp Breadcrumb & nút mở Sidebar đơn nhất lên Top Bar 52px của cột phải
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
        searchBtn.setAttribute('aria-label', 'Tìm nhanh bài học (Ctrl+K)');
        searchBtn.innerHTML = SVG_SEARCH + '<span class="khtn-btn-text">Tìm bài</span>';
        actions.insertBefore(searchBtn, actions.firstChild);
        searchBtn.addEventListener('click', openSearchModal);
      }

      menuBtn.addEventListener('click', function () {
        if (window.innerWidth >= 1024) setCollapsed(false, true);
        else toggleMobileDrawer();
      });
    }

    // 4. Trạng thái thu gọn thông minh (mặc định thu gọn trên trang 3D nhường sân khấu WebGL)
    var is3DPage = (file === 'thien-van-chuyen-de-mat-trang-3d.html');
    var savedCollapsed = null;
    try { savedCollapsed = localStorage.getItem(COLLAPSE_KEY); } catch (e) {}
    var startCollapsed = is3DPage ? true : (savedCollapsed === '1');

    function setCollapsed(collapsed, savePref) {
      shell.classList.toggle('is-collapsed', collapsed);
      document.body.classList.toggle('atlas-is-collapsed', collapsed);
      if (savePref && !is3DPage) {
        try { localStorage.setItem(COLLAPSE_KEY, collapsed ? '1' : '0'); } catch (e) {}
      }
      setTimeout(function () {
        window.dispatchEvent(new Event('resize'));
      }, 220);
    }

    function toggleMobileDrawer(forceState) {
      var open = typeof forceState === 'boolean' ? forceState : !shell.classList.contains('is-drawer-open');
      shell.classList.toggle('is-drawer-open', open);
    }

    setCollapsed(startCollapsed, false);

    // 5. Gắn sự kiện tương tác Sidebar
    function bindSidebarEvents() {
      var colBtn = document.getElementById('atlasCollapseBtn');
      if (colBtn) colBtn.addEventListener('click', function () { setCollapsed(true, true); });

      var mobClose = document.getElementById('atlasMobileClose');
      if (mobClose) mobClose.addEventListener('click', function () { toggleMobileDrawer(false); });

      var sbSearch = document.getElementById('atlasSidebarSearchBtn');
      if (sbSearch) sbSearch.addEventListener('click', function () {
        toggleMobileDrawer(false);
        openSearchModal();
      });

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

      sidebar.querySelectorAll('[data-atlas-link]').forEach(function (a) {
        a.addEventListener('click', function (e) {
          var href = a.getAttribute('data-atlas-link') || '';
          var parts = href.split('#');
          if (parts[0] === getCurrentFile() && parts[1]) {
            e.preventDefault();
            var targetHash = parts[1];
            if (typeof window.switchStage === 'function') window.switchStage(targetHash);
            else if (typeof window.switchHubTab === 'function') window.switchHubTab(targetHash);
            else window.location.hash = targetHash;
            toggleMobileDrawer(false);
            refreshAtlasActive();
          } else {
            toggleMobileDrawer(false);
          }
        });
      });
    }

    function refreshAtlasActive() {
      sidebar.innerHTML = renderSidebarHTML(openKeys, projectsOpen);
      bindSidebarEvents();
      setCollapsed(shell.classList.contains('is-collapsed'), false);
      if (topBreadcrumbEl) topBreadcrumbEl.innerHTML = renderTopBreadcrumbHTML();
    }

    backdrop.addEventListener('click', function () { toggleMobileDrawer(false); });
    bindSidebarEvents();

    window.addEventListener('hashchange', refreshAtlasActive);
    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearchModal();
      } else if (e.key === 'Escape') {
        closeSearchModal();
        toggleMobileDrawer(false);
      }
    });

    window.KHTNAtlas = {
      refresh: refreshAtlasActive,
      openSearch: openSearchModal,
      toggleSidebar: function () { setCollapsed(!shell.classList.contains('is-collapsed'), true); }
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountAtlas);
  } else {
    mountAtlas();
  }
})();
