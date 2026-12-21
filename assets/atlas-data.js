/**
 * assets/atlas-data.js — Cấu Hình Cây Tri Thức 4 Tầng & Chỉ Mục 55 Bài SGK (KHTN 6 · 6A03)
 * Chuẩn Atlas v4.2 Data-Driven (Meta Docusaurus sidebars.js + Quick Lesson Picker + Khan Academy Mastery):
 * Tách sạch dữ liệu riêng của KHTN 6 khỏi động cơ dùng chung assets/atlas-nav.js.
 */
window.SUBJECT_ATLAS_CONFIG = {
  subjectTitle: 'KHTN 6',
  subjectShort: 'KHTN 6',
  subjectClass: 'Lớp 6A03',
  currentSlug: 'khtn-6',
  storagePrefix: 'khtn6',
  homeLabel: '🏠 Bản đồ tổng KHTN 6',
  sectionLabel: '4 Phân môn KHTN 6',
  searchPlaceholder: 'Tìm bài, thí nghiệm...',
  searchModalPlaceholder: 'Gõ tên bài, hiện tượng hoặc từ khoá không dấu (VD: bai 10, nhiet ke, vi khuan, 3d)...',
  searchFootHint: 'Cây Tri Thức & 55 Bài SGK KHTN 6',
  searchFilters: [
    { key: 'all', label: 'Tất cả' },
    { key: 'hk1', label: '🔑 Ôn thi HK1' },
    { key: 'hoa', label: '🧪 Hoá học' },
    { key: 'ly', label: '⚡ Vật lí' },
    { key: 'sinh', label: '🌿 Sinh học' },
    { key: 'thien-van', label: '🌌 Thiên văn' },
    { key: 'interactive', label: '🔬 Mô phỏng & Quiz' }
  ],
  branchShortTitles: {
    hk1: 'Ôn thi HK1',
    hoa: 'Hoá học',
    ly: 'Vật lí',
    sinh: 'Sinh học',
    'thien-van': 'Thiên văn'
  },
  flattenPagerFiles: [
    'on-tap-hk1.html',
    'hoa-tong-quan-on-thi.html',
    'ly-tong-quan-on-thi.html',
    'sinh-tong-quan-on-thi.html',
    'thien-van-tong-quan-on-thi.html',
    'thien-van-chuyen-de-mat-trang-3d.html',
    'sinh-chuyen-de-khoi-sinh-vs-nguyen-sinh.html'
  ],
  autoCollapsePages: [
    'thien-van-chuyen-de-mat-trang-3d.html'
  ],
  legacyHashMap: {
    'on-tap-hk1.html': { '': '#nguyen-ly', '#ban-do': '#nguyen-ly' },
    'hoa-tong-quan-on-thi.html': { '': '#ban-do' },
    'ly-tong-quan-on-thi.html': { '': '#ban-do' },
    'sinh-tong-quan-on-thi.html': { '': '#ban-do' },
    'thien-van-tong-quan-on-thi.html': { '': '#ban-do' },
    'sinh-chuyen-de-khoi-sinh-vs-nguyen-sinh.html': { '': '#stage-1' }
  },

  /* =========================================================================
   * CÂY TRI THỨC 4 TẦNG KHOA HỌC TỰ NHIÊN 6
   * ========================================================================= */
  atlas: [
    {
      key: 'hk1',
      section: 'core',
      title: 'Ôn thi Học kì I',
      icon: '🔑',
      accent: 'var(--accent)',
      items: [
        {
          key: 'hk1-hub',
          title: 'Phòng Thí Nghiệm Ôn thi HK1',
          href: 'on-tap-hk1.html#nguyen-ly',
          keywords: 'on thi hoc ki 1 hk1 ngoi sao hoang mai de cuong 5 nguyen ly phan xa 60s',
          progType: 'exam-hk1',
          children: [
            { title: '1. 5 Nguyên lý gốc (SVG Split-Lab)', href: 'on-tap-hk1.html#nguyen-ly', trackKey: 'hk1:nguyen-ly', kind: 'lab', keywords: 'nguyen ly goc khuc go khay com 2110 chay bo vi khuan 2n nhiet ke luc', progType: 'hk1-p' },
            { title: '2. Đấu Phản xạ 60s & Cấp bậc', href: 'on-tap-hk1.html#phan-xa', trackKey: 'hk1:phan-xa', kind: 'quiz', keywords: 'dau phan xa 60 giay combo streak cap bac tan binh huyen thoai 10 diem' },
            { title: '3. 12 Bài gọn, Ma trận & Thẻ lật', href: 'on-tap-hk1.html#kien-thuc', trackKey: 'hk1:kien-thuc', kind: 'lesson', keywords: '12 bai tom tat ma tran so sanh che o flashcard the lat' },
            { title: '4. 9 Bài đề cương (3 dạng + Tự luận)', href: 'on-tap-hk1.html#de-cuong', trackKey: 'hk1:de-cuong', kind: 'lab', keywords: '9 bai de cuong gas 2110 khoa luong phan 7h15 11h35 da bong dung sai dien khuyet', progType: 'hk1-t' },
            { title: '5. Phòng Thi thử 45p & Checklist', href: 'on-tap-hk1.html#thi-thu', trackKey: 'hk1:thi-thu', kind: 'quiz', keywords: 'de thi thu 45 phut 16 cau tu luan checklist lam lai cau sai', progType: 'exam-hk1' }
          ]
        }
      ]
    },
    {
      key: 'hoa',
      section: 'subjects',
      title: 'Hoá học (Chương II–IV)',
      icon: '🧪',
      accent: 'var(--sub-hoa)',
      items: [
        {
          key: 'hoa-hub',
          title: '⭐ Trung tâm Ôn thi Hoá 6',
          href: 'hoa-tong-quan-on-thi.html#ban-do',
          keywords: 'tong quan hoa hoc 6 mindmap 3 nguyen ly bay thi flashcard tu luan 20 cau',
          progType: 'exam-hoa',
          children: [
            { title: '1. Bản đồ SVG & 3 Nguyên lý Hoá', href: 'hoa-tong-quan-on-thi.html#ban-do', trackKey: 'hoa:ban-do', kind: 'lab', keywords: 'ban do tu duy hoa 6 3 nguyen ly goc hat nhiet do chat moi' },
            { title: '2. Đấu Phản xạ 60s Hoá 6', href: 'hoa-tong-quan-on-thi.html#phan-xa', trackKey: 'hoa:phan-xa', kind: 'quiz', keywords: 'phan xa 60 giay hoa hoc combo streak' },
            { title: '3. 5 Bẫy thi (Che ô) & 12 Flashcard', href: 'hoa-tong-quan-on-thi.html#on-nhanh', trackKey: 'hoa:on-nhanh', kind: 'lesson', keywords: 'bay thi hoa 6 che o so sanh flashcard' },
            { title: '4. 8 Tự luận (Danh sách / Flashcard)', href: 'hoa-tong-quan-on-thi.html#tu-luan', trackKey: 'hoa:tu-luan', kind: 'lesson', keywords: '8 cau tu luan tai sao hoa 6 barem' },
            { title: '5. Đề thi thử 20 câu Hoá 6', href: 'hoa-tong-quan-on-thi.html#thi-thu', trackKey: 'hoa:thi-thu', kind: 'quiz', keywords: 'de thi thu 20 cau hoa 6 lam lai cau sai', progType: 'exam-hoa' }
          ]
        },
        {
          key: 'hoa-c2',
          title: 'Chương II: Chất quanh ta',
          href: 'hoa-bai-09-su-da-dang-cua-chat.html',
          keywords: 'chuong 2 chat quanh ta the ran long khi oxygen khong khi',
          children: [
            { title: 'Bài 9: Sự đa dạng của chất', href: 'hoa-bai-09-su-da-dang-cua-chat.html', trackKey: 'hoa:b9', kind: 'lab', lessonId: 'hoa-bai-09', keywords: 'bai 9 vat the chat dun muoi duong vat li hoa hoc' },
            { title: 'Bài 10: Các thể của chất', href: 'hoa-bai-10-cac-the-cua-chat.html', trackKey: 'hoa:b10', kind: 'lab', lessonId: 'hoa-bai-10', keywords: 'bai 10 ran long khi nong chay dong dac bay hoi ngung tu soi 0 100' },
            { title: 'Bài 11: Oxygen & Không khí', href: 'hoa-bai-11-oxygen-khong-khi.html', trackKey: 'hoa:b11', kind: 'lab', lessonId: 'hoa-bai-11', keywords: 'bai 11 oxygen oxi khong khi 78 21 up coc nen' }
          ]
        },
        {
          key: 'hoa-c3',
          title: 'Chương III: Vật · Nguyên · Nhiên · TP',
          href: 'hoa-bai-12-mot-so-vat-lieu.html',
          keywords: 'chuong 3 vat lieu nguyen lieu nhien lieu luong thuc thuc pham',
          children: [
            { title: 'Bài 12: Một số vật liệu', href: 'hoa-bai-12-mot-so-vat-lieu.html', trackKey: 'hoa:b12', kind: 'lab', lessonId: 'hoa-bai-12', keywords: 'bai 12 vat lieu kim loai nhua cao su thuy tinh 3r mach dien' },
            { title: 'Bài 13: Một số nguyên liệu', href: 'hoa-bai-13-mot-so-nguyen-lieu.html', trackKey: 'hoa:b13', kind: 'lab', lessonId: 'hoa-bai-13', keywords: 'bai 13 nguyen lieu da voi quang sat bauxite nhom acid' },
            { title: 'Bài 14: Một số nhiên liệu', href: 'hoa-bai-14-mot-so-nhien-lieu.html', trackKey: 'hoa:b14', kind: 'lab', lessonId: 'hoa-bai-14', keywords: 'bai 14 nhien lieu hoa thach than da dau mo khi gas mo dau' },
            { title: 'Bài 15: Lương thực, thực phẩm', href: 'hoa-bai-15-mot-so-luong-thuc-thuc-pham.html', trackKey: 'hoa:b15', kind: 'lab', lessonId: 'hoa-bai-15', keywords: 'bai 15 luong thuc thuc pham dinh duong khay com carbohydrate protein lipid vitamin' }
          ]
        },
        {
          key: 'hoa-c4',
          title: 'Chương IV: Hỗn hợp & Tách chất',
          href: 'hoa-bai-16-hon-hop-cac-chat.html',
          keywords: 'chuong 4 hon hop tach chat dung dich huyen phu nhu tuong loc co can chiet',
          children: [
            { title: 'Bài 16: Hỗn hợp các chất', href: 'hoa-bai-16-hon-hop-cac-chat.html', trackKey: 'hoa:b16', kind: 'lab', lessonId: 'hoa-bai-16', keywords: 'bai 16 hon hop dung dich huyen phu nhu tuong' },
            { title: 'Bài 17: Tách chất khỏi hỗn hợp', href: 'hoa-bai-17-tach-chat-khoi-hon-hop.html', trackKey: 'hoa:b17', kind: 'lab', lessonId: 'hoa-bai-17', keywords: 'bai 17 tach chat loc co can chiet pheu' }
          ]
        }
      ]
    },
    {
      key: 'ly',
      section: 'subjects',
      title: 'Vật lí (Chương I, VIII, IX)',
      icon: '⚡',
      accent: 'var(--sub-ly)',
      items: [
        {
          key: 'ly-hub',
          title: '⭐ Trung tâm Ôn thi Vật lí 6',
          href: 'ly-tong-quan-on-thi.html#ban-do',
          keywords: 'tong quan vat li 6 do luong luc nang luong 25 cau',
          progType: 'exam-ly',
          children: [
            { title: '1. Bản đồ SVG & 3 Nguyên lý Lí', href: 'ly-tong-quan-on-thi.html#ban-do', trackKey: 'ly:ban-do', kind: 'lab', keywords: 'ban do vat li 6 3 nguyen ly goc do luong luc nang luong' },
            { title: '2. Đấu Phản xạ 60s Vật lí 6', href: 'ly-tong-quan-on-thi.html#phan-xa', trackKey: 'ly:phan-xa', kind: 'quiz', keywords: 'phan xa 60 giay vat li combo streak' },
            { title: '3. 4 Mô phỏng SVG Split-Lab', href: 'ly-tong-quan-on-thi.html#hinh-sgk', trackKey: 'ly:hinh-sgk', kind: 'lab', keywords: 'lo xo trong luong den led 100j nhiet ke y te ma sat' },
            { title: '4. 6 Bẫy thi (Che ô) & 16 Flashcard', href: 'ly-tong-quan-on-thi.html#on-nhanh', trackKey: 'ly:on-nhanh', kind: 'lesson', keywords: 'bay thi flashcard vat li ghd dcnn p 10m' },
            { title: '5. 10 Tự luận (Danh sách / Flashcard)', href: 'ly-tong-quan-on-thi.html#tu-luan', trackKey: 'ly:tu-luan', kind: 'lesson', keywords: '10 cau tu luan tai sao vat li 6' },
            { title: '6. Đề thi thử 25 câu Vật lí 6', href: 'ly-tong-quan-on-thi.html#thi-thu', trackKey: 'ly:thi-thu', kind: 'quiz', keywords: 'de thi thu 25 cau vat li 6 lam lai cau sai', progType: 'exam-ly' }
          ]
        },
        {
          key: 'ly-c1',
          title: 'Chương I: Mở đầu về KHTN',
          href: 'ly-bai-01-gioi-thieu-khtn.html',
          keywords: 'chuong 1 mo dau khtn an toan phong thuc hanh kinh lup kinh hien vi do luong chieu dai khoi luong thoi gian nhiet do',
          children: [
            { title: 'Bài 1: Giới thiệu về KHTN', href: 'ly-bai-01-gioi-thieu-khtn.html', trackKey: 'ly:b1', kind: 'lab', lessonId: 'ly-bai-01', keywords: 'bai 1 khoa hoc tu nhien vat song khong song 5 linh vuc' },
            { title: 'Bài 2: An toàn phòng thực hành', href: 'ly-bai-02-an-toan-phong-thuc-hanh.html', trackKey: 'ly:b2', kind: 'lab', lessonId: 'ly-bai-02', keywords: 'bai 2 an toan bien bao cam canh bao nguy hiem phong thuc hanh' },
            { title: 'Bài 3: Sử dụng kính lúp', href: 'ly-bai-03-su-dung-kinh-lup.html', trackKey: 'ly:b3', kind: 'lab', lessonId: 'ly-bai-03', keywords: 'bai 3 kinh lup 3 den 20 lan gan la' },
            { title: 'Bài 4: Kính hiển vi quang học', href: 'ly-bai-04-su-dung-kinh-hien-vi.html', trackKey: 'ly:b4', kind: 'lab', lessonId: 'ly-bai-04', keywords: 'bai 4 kinh hien vi 40 den 3000 lan thi kinh vat kinh oc to oc nho' },
            { title: 'Bài 5: Đo chiều dài', href: 'ly-bai-05-do-chieu-dai.html', trackKey: 'ly:b5', kind: 'lab', lessonId: 'ly-bai-05', keywords: 'bai 5 do chieu dai thuoc met ghd dcnn the tich binh chia do' },
            { title: 'Bài 6: Đo khối lượng', href: 'ly-bai-06-do-khoi-luong.html', trackKey: 'ly:b6', kind: 'lab', lessonId: 'ly-bai-06', keywords: 'bai 6 do khoi luong can dong ho can dien tu tare kg' },
            { title: 'Bài 7: Đo thời gian', href: 'ly-bai-07-do-thoi-gian.html', trackKey: 'ly:b7', kind: 'lab', lessonId: 'ly-bai-07', keywords: 'bai 7 do thoi gian dong ho bam giay giay s' },
            { title: 'Bài 8: Đo nhiệt độ', href: 'ly-bai-08-do-nhiet-do.html', trackKey: 'ly:b8', kind: 'lab', lessonId: 'ly-bai-08', keywords: 'bai 8 do nhiet do nhiet ke y te cho that 35 42 do c do f' }
          ]
        },
        {
          key: 'ly-c8',
          title: 'Chương VIII: Lực trong đời sống',
          href: 'ly-bai-40-luc-la-gi.html',
          keywords: 'chuong 8 luc trong doi song bieu dien lo xo trong luong hap dan ma sat luc can nuoc',
          children: [
            { title: 'Bài 40: Lực là gì?', href: 'ly-bai-40-luc-la-gi.html', trackKey: 'ly:b40', kind: 'lab', lessonId: 'ly-bai-40', keywords: 'bai 40 luc la gi day keo bien dang tiep xuc khong tiep xuc' },
            { title: 'Bài 41: Biểu diễn lực', href: 'ly-bai-41-bieu-dien-luc.html', trackKey: 'ly:b41', kind: 'lab', lessonId: 'ly-bai-41', keywords: 'bai 41 bieu dien luc mui ten diem dat phuong chieu do lon ti xich newton' },
            { title: 'Bài 42: Biến dạng của lò xo', href: 'ly-bai-42-bien-dang-lo-xo.html', trackKey: 'ly:b42', kind: 'lab', lessonId: 'ly-bai-42', keywords: 'bai 42 bien dang lo xo do dan delta l dan hoi luc ke' },
            { title: 'Bài 43: Trọng lượng, lực hấp dẫn', href: 'ly-bai-43-trong-luong-luc-hap-dan.html', trackKey: 'ly:b43', kind: 'lab', lessonId: 'ly-bai-43', keywords: 'bai 43 trong luong luc hap dan p 10m mat trang hoa tinh niu ton' },
            { title: 'Bài 44: Lực ma sát', href: 'ly-bai-44-luc-ma-sat.html', trackKey: 'ly:b44', kind: 'lab', lessonId: 'ly-bai-44', keywords: 'bai 44 luc ma sat nghi truot o bi an toan giao thong' },
            { title: 'Bài 45: Lực cản của nước', href: 'ly-bai-45-luc-can-cua-nuoc.html', trackKey: 'ly:b45', kind: 'lab', lessonId: 'ly-bai-45', keywords: 'bai 45 luc can cua nuoc khi dong hoc ca map tau ngam' }
          ]
        },
        {
          key: 'ly-c9',
          title: 'Chương IX: Năng lượng',
          href: 'ly-bai-46-nang-luong-va-truyen-nang-luong.html',
          keywords: 'chuong 9 nang luong chuyen hoa bao toan hao phi tai tao tiet kiem',
          children: [
            { title: 'Bài 46: Năng lượng & Truyền NL', href: 'ly-bai-46-nang-luong-va-truyen-nang-luong.html', trackKey: 'ly:b46', kind: 'lab', lessonId: 'ly-bai-46', keywords: 'bai 46 nang luong truyen nang luong jun joule nhien lieu' },
            { title: 'Bài 47: Một số dạng năng lượng', href: 'ly-bai-47-mot-so-dang-nang-luong.html', trackKey: 'ly:b47', kind: 'lab', lessonId: 'ly-bai-47', keywords: 'bai 47 7 dang nang luong dong the hoa dien quang am nhiet' },
            { title: 'Bài 48: Chuyển hoá năng lượng', href: 'ly-bai-48-su-chuyen-hoa-nang-luong.html', trackKey: 'ly:b48', kind: 'lab', lessonId: 'ly-bai-48', keywords: 'bai 48 chuyen hoa bao toan nang luong qua bong nay may say toc' },
            { title: 'Bài 49: Năng lượng hao phí', href: 'ly-bai-49-nang-luong-hao-phi.html', trackKey: 'ly:b49', kind: 'lab', lessonId: 'ly-bai-49', keywords: 'bai 49 nang luong hao phi den led 80j soi dot 5j compact 20j' },
            { title: 'Bài 50: Năng lượng tái tạo', href: 'ly-bai-50-nang-luong-tai-tao.html', trackKey: 'ly:b50', kind: 'lab', lessonId: 'ly-bai-50', keywords: 'bai 50 nang luong tai tao mat troi gio nuoc dia nhiet sinh khoi urani' },
            { title: 'Bài 51: Tiết kiệm năng lượng', href: 'ly-bai-51-tiet-kiem-nang-luong.html', trackKey: 'ly:b51', kind: 'lab', lessonId: 'ly-bai-51', keywords: 'bai 51 tiet kiem nang luong chi phi den tai che' }
          ]
        }
      ]
    },
    {
      key: 'sinh',
      section: 'subjects',
      title: 'Sinh học (Chương V–VII)',
      icon: '🌿',
      accent: 'var(--sub-sinh)',
      items: [
        {
          key: 'sinh-hub',
          title: '⭐ Trung tâm Ôn thi Sinh học 6',
          href: 'sinh-tong-quan-on-thi.html#ban-do',
          keywords: 'tong quan sinh hoc 6 te bao co the 5 gioi vi khuan virus 25 cau',
          progType: 'exam-sinh',
          children: [
            { title: '1. Bản đồ SVG & 4 Nguyên lý Sinh', href: 'sinh-tong-quan-on-thi.html#ban-do', trackKey: 'sinh:ban-do', kind: 'lab', keywords: 'ban do sinh hoc 6 4 nguyen ly goc te bao 5 gioi' },
            { title: '2. Đấu Phản xạ 60s Sinh học 6', href: 'sinh-tong-quan-on-thi.html#phan-xa', trackKey: 'sinh:phan-xa', kind: 'quiz', keywords: 'phan xa 60 giay sinh hoc combo streak' },
            { title: '3. 4 Mô phỏng Tế bào, Kháng sinh & 5 Giới', href: 'sinh-tong-quan-on-thi.html#hinh-sgk', trackKey: 'sinh:hinh-sgk', kind: 'lab', keywords: 'te bao dong vat thuc vat vi khuan virus khang sinh vaccine cay 5 gioi' },
            { title: '4. 6 Bẫy thi (Che ô) & 16 Flashcard', href: 'sinh-tong-quan-on-thi.html#on-nhanh', trackKey: 'sinh:on-nhanh', kind: 'lesson', keywords: 'bay thi flashcard sinh hoc 6 khoi sinh nguyen sinh' },
            { title: '5. 10 Tự luận (Danh sách / Flashcard)', href: 'sinh-tong-quan-on-thi.html#tu-luan', trackKey: 'sinh:tu-luan', kind: 'lesson', keywords: '10 cau tu luan tai sao sinh hoc 6' },
            { title: '6. Đề thi thử 25 câu Sinh học 6', href: 'sinh-tong-quan-on-thi.html#thi-thu', trackKey: 'sinh:thi-thu', kind: 'quiz', keywords: 'de thi thu 25 cau sinh hoc 6 lam lai cau sai', progType: 'exam-sinh' }
          ]
        },
        {
          key: 'sinh-c5',
          title: 'Chương V: Tế bào',
          href: 'sinh-bai-18-te-bao-don-vi-su-song.html',
          keywords: 'chuong 5 te bao don vi su song cau tao nhan so nhan thuc lon len sinh san thuc hanh hanh tay trung ca',
          children: [
            { title: 'Bài 18: Tế bào – Đơn vị sự sống', href: 'sinh-bai-18-te-bao-don-vi-su-song.html', trackKey: 'sinh:b18', kind: 'lab', lessonId: 'sinh-bai-18', keywords: 'bai 18 te bao don vi co ban su song robert hooke hinh dang kich thuoc' },
            { title: 'Bài 19: Cấu tạo & chức năng TB', href: 'sinh-bai-19-cau-tao-te-bao.html', trackKey: 'sinh:b19', kind: 'lab', lessonId: 'sinh-bai-19', keywords: 'bai 19 cau tao te bao mang nhan nhan so nhan thuc thanh te bao luc lap khong bao' },
            { title: 'Bài 20: Lớn lên & sinh sản TB', href: 'sinh-bai-20-lon-len-va-sinh-san-te-bao.html', trackKey: 'sinh:b20', kind: 'lab', lessonId: 'sinh-bai-20', keywords: 'bai 20 lon len sinh san phan chia te bao 2 mu n khoi u' },
            { title: 'Bài 21: TH Quan sát tế bào', href: 'sinh-bai-21-thuc-hanh-quan-sat-te-bao.html', trackKey: 'sinh:b21', kind: 'lab', lessonId: 'sinh-bai-21', keywords: 'bai 21 thuc hanh quan sat te bao bieu bi hanh tay trung ca lamen 45 do' }
          ]
        },
        {
          key: 'sinh-c6',
          title: 'Chương VI: Từ tế bào đến cơ thể',
          href: 'sinh-bai-22-co-the-sinh-vat.html',
          keywords: 'chuong 6 tu te bao den co the don bao da bao 5 cap do to chuc mo co quan he co quan',
          children: [
            { title: 'Bài 22: Cơ thể sinh vật', href: 'sinh-bai-22-co-the-sinh-vat.html', trackKey: 'sinh:b22', kind: 'lab', lessonId: 'sinh-bai-22', keywords: 'bai 22 co the sinh vat don bao da bao 6 qua trinh song nam men' },
            { title: 'Bài 23: Tổ chức cơ thể đa bào', href: 'sinh-bai-23-to-chuc-co-the-da-bao.html', trackKey: 'sinh:b23', kind: 'lab', lessonId: 'sinh-bai-23', keywords: 'bai 23 to chuc co the da bao te bao mo co quan he co quan mach go mach ray he re he choi' },
            { title: 'Bài 24: TH Cơ thể đơn & đa bào', href: 'sinh-bai-24-thuc-hanh-don-bao-da-bao.html', trackKey: 'sinh:b24', kind: 'lab', lessonId: 'sinh-bai-24', keywords: 'bai 24 thuc hanh nuoc ao trung giay trung roi he tieu hoa tuan hoan than kinh' }
          ]
        },
        {
          key: 'sinh-c7',
          title: 'Chương VII: Đa dạng thế giới sống',
          href: 'sinh-bai-25-he-thong-phan-loai.html',
          keywords: 'chuong 7 da dang the gioi song phan loai khoa luong phan vi khuan sua chua virus nguyen sinh nam thuc vat dong vat da dang sinh hoc',
          children: [
            { title: 'Bài 25: Hệ thống phân loại SV', href: 'sinh-bai-25-he-thong-phan-loai.html', trackKey: 'sinh:b25', kind: 'lab', lessonId: 'sinh-bai-25', keywords: 'bai 25 he thong phan loai 7 bac 5 gioi ten khoa hoc panthera leo' },
            { title: 'Bài 26: Khoá lưỡng phân', href: 'sinh-bai-26-khoa-luong-phan.html', trackKey: 'sinh:b26', kind: 'lab', lessonId: 'sinh-bai-26', keywords: 'bai 26 khoa luong phan chia doi dac diem doi lap ca ro luon nhen cua' },
            { title: 'Bài 27: Vi khuẩn', href: 'sinh-bai-27-vi-khuan.html', trackKey: 'sinh:b27', kind: 'lab', lessonId: 'sinh-bai-27', keywords: 'bai 27 vi khuan nhan so 5 hinh dang truc xoan phay cau khang sinh' },
            { title: 'Bài 28: TH Làm sữa chua & soi VK', href: 'sinh-bai-28-thuc-hanh-lam-sua-chua.html', trackKey: 'sinh:b28', kind: 'lab', lessonId: 'sinh-bai-28', keywords: 'bai 28 thuc hanh lam sua chua vi khuan lactic 45 50 do c nhuom gram' },
            { title: 'Bài 29: Virus', href: 'sinh-bai-29-virus.html', trackKey: 'sinh:b29', kind: 'lab', lessonId: 'sinh-bai-29', keywords: 'bai 29 virus chua cau tao te bao vo protein loi dna rna vaccine khang sinh' },
            { title: 'Bài 30: Nguyên sinh vật', href: 'sinh-bai-30-nguyen-sinh-vat.html', trackKey: 'sinh:b30', kind: 'lab', lessonId: 'sinh-bai-30', keywords: 'bai 30 nguyen sinh vat trung roi trung giay trung bien hinh sot ret kiet li thuy trieu do' },
            { title: 'Bài 31: TH Quan sát nguyên sinh', href: 'sinh-bai-31-thuc-hanh-quan-sat-nguyen-sinh.html', trackKey: 'sinh:b31', kind: 'lab', lessonId: 'sinh-bai-31', keywords: 'bai 31 thuc hanh quan sat nguyen sinh vat soi bong trung roi trung giay' },
            { title: 'Bài 32: Nấm', href: 'sinh-bai-32-nam.html', trackKey: 'sinh:b32', kind: 'lab', lessonId: 'sinh-bai-32', keywords: 'bai 32 nam tui nam dam nam tiep hop nam doc dia y cong sinh banh mi moc' },
            { title: 'Bài 33: TH Quan sát các loại nấm', href: 'sinh-bai-33-thuc-hanh-quan-sat-nam.html', trackKey: 'sinh:b33', kind: 'lab', lessonId: 'sinh-bai-33', keywords: 'bai 33 thuc hanh quan sat nam dam 7 bo phan mu phien cuong bao goc moc' },
            { title: 'Bài 34: Thực vật', href: 'sinh-bai-34-thuc-vat.html', trackKey: 'sinh:b34', kind: 'lab', lessonId: 'sinh-bai-34', keywords: 'bai 34 thuc vat reu duong xi hat tran hat kin mach dan doi rung 0.6 21' },
            { title: 'Bài 35: TH Phân biệt thực vật', href: 'sinh-bai-35-thuc-hanh-phan-biet-thuc-vat.html', trackKey: 'sinh:b35', kind: 'lab', lessonId: 'sinh-bai-35', keywords: 'bai 35 thuc hanh phan biet reu duong xi non thong qua bi ngo' },
            { title: 'Bài 36: Động vật', href: 'sinh-bai-36-dong-vat.html', trackKey: 'sinh:b36', kind: 'lab', lessonId: 'sinh-bai-36', keywords: 'bai 36 dong vat khong xuong song 6 nganh co xuong song 5 lop san ho ca heo lon gao' },
            { title: 'Bài 37: TH Nhận biết động vật', href: 'sinh-bai-37-thuc-hanh-nhan-biet-dong-vat.html', trackKey: 'sinh:b37', kind: 'lab', lessonId: 'sinh-bai-37', keywords: 'bai 37 thuc hanh nhan biet dong vat ngoai thien nhien nguy trang sau xanh bo que' },
            { title: 'Bài 38: Đa dạng sinh học', href: 'sinh-bai-38-da-dang-sinh-hoc.html', trackKey: 'sinh:b38', kind: 'lab', lessonId: 'sinh-bai-38', keywords: 'bai 38 da dang sinh hoc luoi thuc an cu meo pha rung bao ve rung vuon quoc gia' },
            { title: 'Bài 39: Tìm hiểu SV thiên nhiên', href: 'sinh-bai-39-tim-hieu-sinh-vat-thien-nhien.html', trackKey: 'sinh:b39', kind: 'lab', lessonId: 'sinh-bai-39', keywords: 'bai 39 tim hieu sinh vat ngoai thien nhien vot buom khoa vot panh kep nhan mau 5x8' }
          ]
        },
        {
          key: 'sinh-xray',
          title: '🔬 X-Ray: Khởi sinh vs Nguyên sinh',
          href: 'sinh-chuyen-de-khoi-sinh-vs-nguyen-sinh.html#stage-1',
          keywords: 'khoi sinh nguyen sinh nhan so nhan thuc vi khuan trung roi trung giay trung bien hinh x-ray',
          lessonId: 'sinh-khoi-sinh-nguyen-sinh',
          children: [
            { title: '1. Soi Kính hiển vi X-Ray', href: 'sinh-chuyen-de-khoi-sinh-vs-nguyen-sinh.html#stage-1', trackKey: 'xray:1', kind: 'lab', keywords: 'kinh hien vi x-ray mang nhan nhan so nhan thuc' },
            { title: '2. Ranh giới Cây 5 Giới (H.25.4)', href: 'sinh-chuyen-de-khoi-sinh-vs-nguyen-sinh.html#stage-2', trackKey: 'xray:2', kind: 'lab', keywords: 'ranh gioi 5 gioi hinh 25.4 khang sinh' },
            { title: '3. Phân loại 6 loài sinh vật', href: 'sinh-chuyen-de-khoi-sinh-vs-nguyen-sinh.html#stage-3', trackKey: 'xray:3', kind: 'quiz', keywords: 'phan loai 6 loai vi khuan tao trung roi' },
            { title: '4. Quiz 5 sao Chuyên đề', href: 'sinh-chuyen-de-khoi-sinh-vs-nguyen-sinh.html#stage-4', trackKey: 'xray:4', kind: 'quiz', lessonId: 'sinh-khoi-sinh-nguyen-sinh', keywords: 'quiz 5 sao khoi sinh nguyen sinh' }
          ]
        }
      ]
    },
    {
      key: 'thien-van',
      section: 'subjects',
      title: 'Thiên văn (Chương X + 3D)',
      icon: '🌌',
      accent: 'var(--sub-thien-van)',
      items: [
        {
          key: 'tv-hub',
          title: '⭐ Trung tâm Ôn thi Thiên văn 6',
          href: 'thien-van-tong-quan-on-thi.html#ban-do',
          keywords: 'tong quan thien van chuong 10 mat troi mat trang he mat troi ngan ha 20 cau',
          progType: 'exam-tv',
          children: [
            { title: '1. Bản đồ SVG & 3 Nguyên lý Vũ trụ', href: 'thien-van-tong-quan-on-thi.html#ban-do', trackKey: 'tv:ban-do', kind: 'lab', keywords: 'ban do thien van 3 nguyen ly goc tay sang dong' },
            { title: '2. Đấu Phản xạ 60s Thiên văn 6', href: 'thien-van-tong-quan-on-thi.html#phan-xa', trackKey: 'tv:phan-xa', kind: 'quiz', keywords: 'phan xa 60 giay thien van combo streak' },
            { title: '3. 4 Mô phỏng SGK Vũ trụ Split-Lab', href: 'thien-van-tong-quan-on-thi.html#hinh-sgk', trackKey: 'tv:hinh-sgk', kind: 'lab', keywords: 'ngay dem 8 pha trang 8 hanh tinh ngan ha' },
            { title: '4. 6 Bẫy thi (Che ô) & 12 Flashcard', href: 'thien-van-tong-quan-on-thi.html#on-nhanh', trackKey: 'tv:on-nhanh', kind: 'lesson', keywords: 'bay thi flashcard thien van 6' },
            { title: '5. 8 Tự luận (Danh sách / Flashcard)', href: 'thien-van-tong-quan-on-thi.html#tu-luan', trackKey: 'tv:tu-luan', kind: 'lesson', keywords: '8 cau tu luan tai sao thien van 6' },
            { title: '6. Đề thi thử 20 câu Thiên văn 6', href: 'thien-van-tong-quan-on-thi.html#thi-thu', trackKey: 'tv:thi-thu', kind: 'quiz', keywords: 'de thi thu 20 cau thien van lam lai cau sai', progType: 'exam-tv' }
          ]
        },
        {
          key: 'tv-c10',
          title: 'Chương X: Trái Đất & Bầu trời',
          href: 'thien-van-bai-52-mat-troi-thien-the.html',
          keywords: 'chuong 10 trai dat bau troi mat troi mat trang he mat troi ngan ha',
          children: [
            { title: 'Bài 52: Mặt Trời & Thiên thể', href: 'thien-van-bai-52-mat-troi-thien-the.html', trackKey: 'tv:b52', kind: 'lab', lessonId: 'tv-bai-52', keywords: 'bai 52 mat troi moc dong lan tay trai dat quay tay sang dong thien the sao hanh tinh ve tinh sao choi' },
            { title: 'Bài 53: Mặt Trăng (8 Pha)', href: 'thien-van-bai-53-mat-trang.html', trackKey: 'tv:b53', kind: 'lab', lessonId: 'tv-bai-53', keywords: 'bai 53 mat trang 8 pha tuan trang 29.5 ngay ban nguyet trang tron' },
            { title: 'Bài 54: Hệ Mặt Trời (8 Hành tinh)', href: 'thien-van-bai-54-he-mat-troi.html', trackKey: 'tv:b54', kind: 'lab', lessonId: 'tv-bai-54', keywords: 'bai 54 he mat troi 8 hanh tinh thuy kim trai dat hoa moc tho thien vuong hai vuong au' },
            { title: 'Bài 55: Ngân Hà', href: 'thien-van-bai-55-ngan-ha.html', trackKey: 'tv:b55', kind: 'lab', lessonId: 'tv-bai-55', keywords: 'bai 55 ngan ha xoan oc 4 canh tay nam anh sang 26000 100000' }
          ]
        },
        {
          title: '🪐 Mô phỏng 3D Mặt Trăng (Tuần Trăng)',
          href: 'thien-van-chuyen-de-mat-trang-3d.html',
          trackKey: 'tv:3d',
          kind: 'lab',
          lessonId: 'thien-van-3d',
          keywords: '3d mat trang nhat thuc nguyet thuc tuan trang 29.5 ngay 8 pha tra cuu ngay'
        }
      ]
    }
  ],

  /* =========================================================================
   * CHỈ MỤC SÂU ĐỦ 55/55 BÀI HỌC SGK KHTN 6 (KẾT NỐI TRI THỨC)
   * ========================================================================= */
  lessonsIndex: [
    /* Chương I — Mở đầu về KHTN (Bài 1–8) */
    { title: 'Bài 1: Giới thiệu về Khoa học tự nhiên', path: 'Chương I · Mở đầu về KHTN (SGK tr. 7–10)', href: 'ly-bai-01-gioi-thieu-khtn.html', cat: 'ly', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'ly-bai-01', trackKey: 'ly:b1', keywords: 'bai 1 gioi thieu khoa hoc tu nhien vat song vat khong song' },
    { title: 'Bài 2: An toàn trong phòng thực hành', path: 'Chương I · Mở đầu về KHTN (SGK tr. 11–12)', href: 'ly-bai-02-an-toan-phong-thuc-hanh.html', cat: 'ly', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'ly-bai-02', trackKey: 'ly:b2', keywords: 'bai 2 an toan phong thuc hanh ky hieu canh bao' },
    { title: 'Bài 3: Sử dụng kính lúp', path: 'Chương I · Mở đầu về KHTN (SGK tr. 13–14)', href: 'ly-bai-03-su-dung-kinh-lup.html', cat: 'ly', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'ly-bai-03', trackKey: 'ly:b3', keywords: 'bai 3 kinh lup phong dai vat nho' },
    { title: 'Bài 4: Sử dụng kính hiển vi quang học', path: 'Chương I · Mở đầu về KHTN (SGK tr. 15–16)', href: 'ly-bai-04-su-dung-kinh-hien-vi.html', cat: 'ly', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'ly-bai-04', trackKey: 'ly:b4', keywords: 'bai 4 kinh hien vi quang hoc thi kinh vat kinh do phong dai' },
    { title: 'Bài 5: Đo chiều dài', path: 'Chương I · Mở đầu về KHTN (SGK tr. 17–19)', href: 'ly-bai-05-do-chieu-dai.html', cat: 'ly', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'ly-bai-05', trackKey: 'ly:b5', keywords: 'bai 5 do chieu dai thuoc met ghd dcnn' },
    { title: 'Bài 6: Đo khối lượng', path: 'Chương I · Mở đầu về KHTN (SGK tr. 20–21)', href: 'ly-bai-06-do-khoi-luong.html', cat: 'ly', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'ly-bai-06', trackKey: 'ly:b6', keywords: 'bai 6 do khoi luong can kilogam kg' },
    { title: 'Bài 7: Đo thời gian', path: 'Chương I · Mở đầu về KHTN (SGK tr. 22–23)', href: 'ly-bai-07-do-thoi-gian.html', cat: 'ly', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'ly-bai-07', trackKey: 'ly:b7', keywords: 'bai 7 do thoi gian dong ho bam giay' },
    { title: 'Bài 8: Đo nhiệt độ', path: 'Chương I · Mở đầu về KHTN (SGK tr. 24–27)', href: 'ly-bai-08-do-nhiet-do.html', cat: 'ly', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'ly-bai-08', trackKey: 'ly:b8', keywords: 'bai 8 do nhiet do nhiet ke y te thuy ngan cho that 35 42 do c' },

    /* Chương II–IV — Hoá học (Bài 9–17) */
    { title: 'Bài 9: Sự đa dạng của chất', path: 'Chương II · Hoá học (SGK tr. 28–29)', href: 'hoa-bai-09-su-da-dang-cua-chat.html', cat: 'hoa', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'hoa-bai-09', trackKey: 'hoa:b9', keywords: 'bai 9 su da dang cua chat vat the tinh chat vat li hoa hoc' },
    { title: 'Bài 10: Các thể của chất và sự chuyển thể', path: 'Chương II · Hoá học (SGK tr. 30–35)', href: 'hoa-bai-10-cac-the-cua-chat.html', cat: 'hoa', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'hoa-bai-10', trackKey: 'hoa:b10', keywords: 'bai 10 cac the ran long khi nong chay dong dac bay hoi ngung tu soi' },
    { title: 'Bài 11: Oxygen. Không khí', path: 'Chương II · Hoá học (SGK tr. 36–41)', href: 'hoa-bai-11-oxygen-khong-khi.html', cat: 'hoa', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'hoa-bai-11', trackKey: 'hoa:b11', keywords: 'bai 11 oxygen oxi khong khi 78 nitrogen 21 o2 o nhiem' },
    { title: 'Bài 12: Một số vật liệu', path: 'Chương III · Hoá học (SGK tr. 42–45)', href: 'hoa-bai-12-mot-so-vat-lieu.html', cat: 'hoa', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'hoa-bai-12', trackKey: 'hoa:b12', keywords: 'bai 12 vat lieu kim loai nhua cao su thuy tinh gom 3r' },
    { title: 'Bài 13: Một số nguyên liệu', path: 'Chương III · Hoá học (SGK tr. 46–49)', href: 'hoa-bai-13-mot-so-nguyen-lieu.html', cat: 'hoa', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'hoa-bai-13', trackKey: 'hoa:b13', keywords: 'bai 13 nguyen lieu da voi quang sat bauxite nhom' },
    { title: 'Bài 14: Một số nhiên liệu', path: 'Chương III · Hoá học (SGK tr. 50–51)', href: 'hoa-bai-14-mot-so-nhien-lieu.html', cat: 'hoa', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'hoa-bai-14', trackKey: 'hoa:b14', keywords: 'bai 14 nhien lieu than da dau mo khi thien nhien gas an toan' },
    { title: 'Bài 15: Một số lương thực, thực phẩm', path: 'Chương III · Hoá học (SGK tr. 52–55)', href: 'hoa-bai-15-mot-so-luong-thuc-thuc-pham.html', cat: 'hoa', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'hoa-bai-15', trackKey: 'hoa:b15', keywords: 'bai 15 luong thuc thuc pham tinh bot protein lipid vitamin 4 9 kcal' },
    { title: 'Bài 16: Hỗn hợp các chất', path: 'Chương IV · Hoá học (SGK tr. 56–59)', href: 'hoa-bai-16-hon-hop-cac-chat.html', cat: 'hoa', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'hoa-bai-16', trackKey: 'hoa:b16', keywords: 'bai 16 hon hop chat tinh khiet dung dich huyen phu nhu tuong' },
    { title: 'Bài 17: Tách chất khỏi hỗn hợp', path: 'Chương IV · Hoá học (SGK tr. 60–63)', href: 'hoa-bai-17-tach-chat-khoi-hon-hop.html', cat: 'hoa', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'hoa-bai-17', trackKey: 'hoa:b17', keywords: 'bai 17 tach chat loc co can chiet pheu chiet' },

    /* Chương V–VII — Sinh học (Bài 18–39) */
    { title: 'Bài 18: Tế bào – Đơn vị cơ bản của sự sống', path: 'Chương V · Sinh học (SGK tr. 64–66)', href: 'sinh-bai-18-te-bao-don-vi-su-song.html', cat: 'sinh', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'sinh-bai-18', trackKey: 'sinh:b18', keywords: 'bai 18 te bao don vi co ban su song' },
    { title: 'Bài 19: Cấu tạo và chức năng thành phần tế bào', path: 'Chương V · Sinh học (SGK tr. 67–69)', href: 'sinh-bai-19-cau-tao-te-bao.html', cat: 'sinh', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'sinh-bai-19', trackKey: 'sinh:b19', keywords: 'bai 19 cau tao te bao nhan so nhan thuc luc lap thanh te bao mang te bao' },
    { title: 'Bài 20: Sự lớn lên và sinh sản của tế bào', path: 'Chương V · Sinh học (SGK tr. 70–72)', href: 'sinh-bai-20-lon-len-va-sinh-san-te-bao.html', cat: 'sinh', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'sinh-bai-20', trackKey: 'sinh:b20', keywords: 'bai 20 lon len sinh san phan chia te bao 2 mu n' },
    { title: 'Bài 21: Thực hành: Quan sát & phân biệt tế bào', path: 'Chương V · Sinh học (SGK tr. 73–74)', href: 'sinh-bai-21-thuc-hanh-quan-sat-te-bao.html', cat: 'sinh', kind: 'lab', kindLabel: 'Thực hành 5p', lessonId: 'sinh-bai-21', trackKey: 'sinh:b21', keywords: 'bai 21 thuc hanh quan sat te bao bieu bi hanh trung ca' },
    { title: 'Bài 22: Cơ thể sinh vật', path: 'Chương VI · Sinh học (SGK tr. 75–78)', href: 'sinh-bai-22-co-the-sinh-vat.html', cat: 'sinh', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'sinh-bai-22', trackKey: 'sinh:b22', keywords: 'bai 22 co the sinh vat don bao da bao vat song dac trung song' },
    { title: 'Bài 23: Tổ chức cơ thể đa bào', path: 'Chương VI · Sinh học (SGK tr. 79–82)', href: 'sinh-bai-23-to-chuc-co-the-da-bao.html', cat: 'sinh', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'sinh-bai-23', trackKey: 'sinh:b23', keywords: 'bai 23 to chuc co the da bao 5 cap do te bao mo co quan he co quan' },
    { title: 'Bài 24: Thực hành: Cơ thể đơn bào & đa bào', path: 'Chương VI · Sinh học (SGK tr. 83–85)', href: 'sinh-bai-24-thuc-hanh-don-bao-da-bao.html', cat: 'sinh', kind: 'lab', kindLabel: 'Thực hành 5p', lessonId: 'sinh-bai-24', trackKey: 'sinh:b24', keywords: 'bai 24 thuc hanh don bao da bao' },
    { title: 'Bài 25: Hệ thống phân loại sinh vật', path: 'Chương VII · Sinh học (SGK tr. 84–88)', href: 'sinh-bai-25-he-thong-phan-loai.html', cat: 'sinh', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'sinh-bai-25', trackKey: 'sinh:b25', keywords: 'bai 25 he thong phan loai 7 bac 5 gioi khoi sinh nguyen sinh nam thuc vat dong vat' },
    { title: 'Bài 26: Khoá lưỡng phân', path: 'Chương VII · Sinh học (SGK tr. 89–92)', href: 'sinh-bai-26-khoa-luong-phan.html', cat: 'sinh', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'sinh-bai-26', trackKey: 'sinh:b26', keywords: 'bai 26 khoa luong phan chia doi dac diem doi lap ca ro luon nhen cua' },
    { title: 'Bài 27: Vi khuẩn', path: 'Chương VII · Sinh học (SGK tr. 93–96)', href: 'sinh-bai-27-vi-khuan.html', cat: 'sinh', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'sinh-bai-27', trackKey: 'sinh:b27', keywords: 'bai 27 vi khuan nhan so khang sinh sua chua 5 hinh dang' },
    { title: 'Bài 28: Thực hành: Làm sữa chua & quan sát vi khuẩn', path: 'Chương VII · Sinh học (SGK tr. 97–98)', href: 'sinh-bai-28-thuc-hanh-lam-sua-chua.html', cat: 'sinh', kind: 'lab', kindLabel: 'Thực hành 5p', lessonId: 'sinh-bai-28', trackKey: 'sinh:b28', keywords: 'bai 28 lam sua chua len men vi khuan lactic 45 50 do c' },
    { title: 'Bài 29: Virus', path: 'Chương VII · Sinh học (SGK tr. 99–102)', href: 'sinh-bai-29-virus.html', cat: 'sinh', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'sinh-bai-29', trackKey: 'sinh:b29', keywords: 'bai 29 virus chua co cau tao te bao vaccine khang sinh cum sot xuat huyet' },
    { title: 'Bài 30: Nguyên sinh vật', path: 'Chương VII · Sinh học (SGK tr. 102–105)', href: 'sinh-bai-30-nguyen-sinh-vat.html', cat: 'sinh', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'sinh-bai-30', trackKey: 'sinh:b30', keywords: 'bai 30 nguyen sinh vat trung roi trung giay trung bien hinh sot ret kiet li' },
    { title: 'Bài 31: Thực hành: Quan sát nguyên sinh vật', path: 'Chương VII · Sinh học (SGK tr. 106–107)', href: 'sinh-bai-31-thuc-hanh-quan-sat-nguyen-sinh.html', cat: 'sinh', kind: 'lab', kindLabel: 'Thực hành 5p', lessonId: 'sinh-bai-31', trackKey: 'sinh:b31', keywords: 'bai 31 thuc hanh quan sat nguyen sinh vat nuoc ao ho soi bong' },
    { title: 'Bài 32: Nấm', path: 'Chương VII · Sinh học (SGK tr. 108–111)', href: 'sinh-bai-32-nam.html', cat: 'sinh', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'sinh-bai-32', trackKey: 'sinh:b32', keywords: 'bai 32 nam don bao da bao nam men nam moc nam dam doc khong quang hop dia y' },
    { title: 'Bài 33: Thực hành: Quan sát các loại nấm', path: 'Chương VII · Sinh học (SGK tr. 112–114)', href: 'sinh-bai-33-thuc-hanh-quan-sat-nam.html', cat: 'sinh', kind: 'lab', kindLabel: 'Thực hành 5p', lessonId: 'sinh-bai-33', trackKey: 'sinh:b33', keywords: 'bai 33 thuc hanh quan sat nam dam 7 bo phan nam moc' },
    { title: 'Bài 34: Thực vật', path: 'Chương VII · Sinh học (SGK tr. 115–122)', href: 'sinh-bai-34-thuc-vat.html', cat: 'sinh', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'sinh-bai-34', trackKey: 'sinh:b34', keywords: 'bai 34 thuc vat reu duong xi hat tran hat kin mach dan quang hop doi rung' },
    { title: 'Bài 35: Thực hành: Phân biệt các nhóm thực vật', path: 'Chương VII · Sinh học (SGK tr. 123–124)', href: 'sinh-bai-35-thuc-hanh-phan-biet-thuc-vat.html', cat: 'sinh', kind: 'lab', kindLabel: 'Thực hành 5p', lessonId: 'sinh-bai-35', trackKey: 'sinh:b35', keywords: 'bai 35 thuc hanh phan biet nhom thuc vat reu duong xi thong bi ngo' },
    { title: 'Bài 36: Động vật', path: 'Chương VII · Sinh học (SGK tr. 125–132)', href: 'sinh-bai-36-dong-vat.html', cat: 'sinh', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'sinh-bai-36', trackKey: 'sinh:b36', keywords: 'bai 36 dong vat khong xuong song co xuong song ca luong cu bo sat chim thu san ho' },
    { title: 'Bài 37: Thực hành: Nhận biết nhóm động vật', path: 'Chương VII · Sinh học (SGK tr. 133–134)', href: 'sinh-bai-37-thuc-hanh-nhan-biet-dong-vat.html', cat: 'sinh', kind: 'lab', kindLabel: 'Thực hành 5p', lessonId: 'sinh-bai-37', trackKey: 'sinh:b37', keywords: 'bai 37 thuc hanh nhan biet dong vat ngoai thien nhien nguy trang' },
    { title: 'Bài 38: Đa dạng sinh học', path: 'Chương VII · Sinh học (SGK tr. 135–138)', href: 'sinh-bai-38-da-dang-sinh-hoc.html', cat: 'sinh', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'sinh-bai-38', trackKey: 'sinh:b38', keywords: 'bai 38 da dang sinh hoc bao ve rung luoi thuc an cu meo vuon quoc gia' },
    { title: 'Bài 39: Tìm hiểu sinh vật ngoài thiên nhiên', path: 'Chương VII · Sinh học (SGK tr. 139–143)', href: 'sinh-bai-39-tim-hieu-sinh-vat-thien-nhien.html', cat: 'sinh', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'sinh-bai-39', trackKey: 'sinh:b39', keywords: 'bai 39 tim hieu sinh vat ngoai thien nhien vot buom panh kep nhan mau' },

    /* Chương VIII–IX — Vật lí (Bài 40–51) */
    { title: 'Bài 40: Lực là gì?', path: 'Chương VIII · Vật lí (SGK tr. 144–146)', href: 'ly-bai-40-luc-la-gi.html', cat: 'ly', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'ly-bai-40', trackKey: 'ly:b40', keywords: 'bai 40 luc la gi day keo bien dang bien doi chuyen dong' },
    { title: 'Bài 41: Biểu diễn lực', path: 'Chương VIII · Vật lí (SGK tr. 147–150)', href: 'ly-bai-41-bieu-dien-luc.html', cat: 'ly', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'ly-bai-41', trackKey: 'ly:b41', keywords: 'bai 41 bieu dien luc mui ten diem dat phuong chieu do lon newton' },
    { title: 'Bài 42: Biến dạng của lò xo', path: 'Chương VIII · Vật lí (SGK tr. 151–153)', href: 'ly-bai-42-bien-dang-lo-xo.html', cat: 'ly', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'ly-bai-42', trackKey: 'ly:b42', keywords: 'bai 42 bien dang lo xo do dan luc ke' },
    { title: 'Bài 43: Trọng lượng, lực hấp dẫn', path: 'Chương VIII · Vật lí (SGK tr. 154–156)', href: 'ly-bai-43-trong-luong-luc-hap-dan.html', cat: 'ly', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'ly-bai-43', trackKey: 'ly:b43', keywords: 'bai 43 trong luong trong luc luc hap dan p 10m khoi luong' },
    { title: 'Bài 44: Lực ma sát', path: 'Chương VIII · Vật lí (SGK tr. 157–159)', href: 'ly-bai-44-luc-ma-sat.html', cat: 'ly', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'ly-bai-44', trackKey: 'ly:b44', keywords: 'bai 44 luc ma sat truot lan nghi co loi co hai' },
    { title: 'Bài 45: Lực cản của nước', path: 'Chương VIII · Vật lí (SGK tr. 160–161)', href: 'ly-bai-45-luc-can-cua-nuoc.html', cat: 'ly', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'ly-bai-45', trackKey: 'ly:b45', keywords: 'bai 45 luc can cua nuoc hinh thoi tau ngam ca boi' },
    { title: 'Bài 46: Năng lượng và sự truyền năng lượng', path: 'Chương IX · Vật lí (SGK tr. 162–164)', href: 'ly-bai-46-nang-luong-va-truyen-nang-luong.html', cat: 'ly', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'ly-bai-46', trackKey: 'ly:b46', keywords: 'bai 46 nang luong truyen nang luong jun joule' },
    { title: 'Bài 47: Một số dạng năng lượng', path: 'Chương IX · Vật lí (SGK tr. 165–167)', href: 'ly-bai-47-mot-so-dang-nang-luong.html', cat: 'ly', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'ly-bai-47', trackKey: 'ly:b47', keywords: 'bai 47 dong nang the nang quang nang nhiet nang dien nang hoa nang' },
    { title: 'Bài 48: Sự chuyển hoá năng lượng', path: 'Chương IX · Vật lí (SGK tr. 168–170)', href: 'ly-bai-48-su-chuyen-hoa-nang-luong.html', cat: 'ly', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'ly-bai-48', trackKey: 'ly:b48', keywords: 'bai 48 chuyen hoa bao toan nang luong den led 100j' },
    { title: 'Bài 49: Năng lượng hao phí', path: 'Chương IX · Vật lí (SGK tr. 171–172)', href: 'ly-bai-49-nang-luong-hao-phi.html', cat: 'ly', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'ly-bai-49', trackKey: 'ly:b49', keywords: 'bai 49 nang luong hao phi nhiet nang bong den soi dot' },
    { title: 'Bài 50: Năng lượng tái tạo', path: 'Chương IX · Vật lí (SGK tr. 173–175)', href: 'ly-bai-50-nang-luong-tai-tao.html', cat: 'ly', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'ly-bai-50', trackKey: 'ly:b50', keywords: 'bai 50 nang luong tai tao mat troi gio thuy trieu sinh khoi' },
    { title: 'Bài 51: Tiết kiệm năng lượng', path: 'Chương IX · Vật lí (SGK tr. 176–178)', href: 'ly-bai-51-tiet-kiem-nang-luong.html', cat: 'ly', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'ly-bai-51', trackKey: 'ly:b51', keywords: 'bai 51 tiet kiem nang luong dien xanh' },

    /* Chương X — Thiên văn (Bài 52–55) */
    { title: 'Bài 52: Chuyển động nhìn thấy của Mặt Trời. Thiên thể', path: 'Chương X · Thiên văn (SGK tr. 179–182)', href: 'thien-van-bai-52-mat-troi-thien-the.html', cat: 'thien-van', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'tv-bai-52', trackKey: 'tv:b52', keywords: 'bai 52 mat troi moc dong lan tay trai dat tu quay tay sang dong thien the' },
    { title: 'Bài 53: Mặt Trăng', path: 'Chương X · Thiên văn (SGK tr. 183–186)', href: 'thien-van-bai-53-mat-trang.html', cat: 'thien-van', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'tv-bai-53', trackKey: 'tv:b53', keywords: 'bai 53 mat trang 8 pha tuan trang 29.5 ngay nhat thuc nguyet thuc 3d' },
    { title: 'Bài 54: Hệ Mặt Trời', path: 'Chương X · Thiên văn (SGK tr. 187–189)', href: 'thien-van-bai-54-he-mat-troi.html', cat: 'thien-van', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'tv-bai-54', trackKey: 'tv:b54', keywords: 'bai 54 he mat troi 8 hanh tinh thuy kim trai dat hoa moc tho thien vuong hai vuong' },
    { title: 'Bài 55: Ngân Hà', path: 'Chương X · Thiên văn (SGK tr. 190–192)', href: 'thien-van-bai-55-ngan-ha.html', cat: 'thien-van', kind: 'lab', kindLabel: 'Bài 5p', lessonId: 'tv-bai-55', trackKey: 'tv:b55', keywords: 'bai 55 ngan ha milky way xoan oc nam anh sang' }
  ],

  /* Cầu nối liên môn tinh gọn */
  crossLinks: {
    'hoa-bai-10-cac-the-cua-chat.html': { label: '🔗 Liên kết Vật lí: Đo nhiệt độ 0°C – 100°C', href: 'ly-tong-quan-on-thi.html#hinh-sgk' },
    'hoa-bai-14-mot-so-nhien-lieu.html': { label: '🔗 Liên kết Vật lí: Năng lượng & Đèn LED 100 J', href: 'ly-tong-quan-on-thi.html#hinh-sgk' },
    'hoa-bai-15-mot-so-luong-thuc-thuc-pham.html': { label: '🔗 Liên kết HK1: Bài toán 2110 kcal & Chạy bộ', href: 'on-tap-hk1.html#de-cuong' },
    'on-tap-hk1.html': { label: '🗺️ Xem Bản đồ tổng 4 phân môn KHTN 6', href: 'index.html#ban-do-tong' },
    'hoa-tong-quan-on-thi.html': { label: '🧪 Mở ngay Bài 9–17 (9 thí nghiệm ảo Hoá)', href: 'hoa-bai-09-su-da-dang-cua-chat.html' },
    'thien-van-chuyen-de-mat-trang-3d.html': { label: '🔗 Tổng quan Chương X & Đề 20 câu Thiên văn', href: 'thien-van-tong-quan-on-thi.html#ban-do' },
    'thien-van-tong-quan-on-thi.html': { label: '🪐 Mở Bài 52–55 hoặc Mô phỏng 3D Mặt Trăng', href: 'thien-van-bai-52-mat-troi-thien-the.html' },
    'thien-van-bai-52-mat-troi-thien-the.html': { label: '⭐ Mở Trung tâm Ôn thi 20 câu Thiên văn 6', href: 'thien-van-tong-quan-on-thi.html#thi-thu' },
    'thien-van-bai-53-mat-trang.html': { label: '🪐 Mở Mô phỏng 3D Mặt Trăng xoay 360°', href: 'thien-van-chuyen-de-mat-trang-3d.html' },
    'thien-van-bai-54-he-mat-troi.html': { label: '⭐ Mở Đấu Phản xạ 60s Thiên văn 6', href: 'thien-van-tong-quan-on-thi.html#phan-xa' },
    'thien-van-bai-55-ngan-ha.html': { label: '⭐ Tổng ôn 20 câu Chương X Thiên văn 6', href: 'thien-van-tong-quan-on-thi.html#thi-thu' },
    'ly-tong-quan-on-thi.html': { label: '⚡ Mở ngay Bài 1–8 Chương I (Mở đầu & Đo lường)', href: 'ly-bai-01-gioi-thieu-khtn.html' },
    'ly-bai-03-su-dung-kinh-lup.html': { label: '🌿 Liên kết Sinh học: Kính soi & Thế giới Tế bào', href: 'sinh-tong-quan-on-thi.html#ban-do' },
    'ly-bai-04-su-dung-kinh-hien-vi.html': { label: '🌿 Liên kết Sinh học: Soi Tế bào & Chuyên đề X-Ray', href: 'sinh-chuyen-de-khoi-sinh-vs-nguyen-sinh.html#stage-1' },
    'ly-bai-08-do-nhiet-do.html': { label: '🧪 Liên kết Hoá học: Chuyển thể của chất 0°C – 100°C', href: 'hoa-bai-10-cac-the-cua-chat.html' },
    'sinh-tong-quan-on-thi.html': { label: '🔬 Chuyên đề X-Ray: Khởi sinh vs Nguyên sinh', href: 'sinh-chuyen-de-khoi-sinh-vs-nguyen-sinh.html#stage-1' },
    'sinh-chuyen-de-khoi-sinh-vs-nguyen-sinh.html': { label: '🔗 Tổng quan Sinh 6 & Cây 5 Giới', href: 'sinh-tong-quan-on-thi.html#hinh-sgk' },
    'sinh-bai-25-he-thong-phan-loai.html': { label: '🔬 X-Ray: Ranh giới Khởi sinh vs Nguyên sinh', href: 'sinh-chuyen-de-khoi-sinh-vs-nguyen-sinh.html#stage-2' },
    'sinh-bai-27-vi-khuan.html': { label: '🔬 Soi X-Ray Vi khuẩn vs Nguyên sinh', href: 'sinh-chuyen-de-khoi-sinh-vs-nguyen-sinh.html#stage-1' },
    'sinh-bai-29-virus.html': { label: '⭐ Ôn thi 25 câu Sinh học 6 (Kháng sinh vs Vắc-xin)', href: 'sinh-tong-quan-on-thi.html#hinh-sgk' },
    'sinh-bai-30-nguyen-sinh-vat.html': { label: '🔬 Soi X-Ray Trùng roi, Trùng giày vs Vi khuẩn', href: 'sinh-chuyen-de-khoi-sinh-vs-nguyen-sinh.html#stage-1' },
    'sinh-bai-38-da-dang-sinh-hoc.html': { label: '⭐ Tổng ôn 25 câu Sinh học 6 (Chương V–VII)', href: 'sinh-tong-quan-on-thi.html#thi-thu' }
  }
};
