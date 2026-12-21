# GEMINI.md — Quy Tắc Fast-Path Dự Án Khoa Học Tự Nhiên 6 (Lớp 6A03)

Dự án xây dựng học liệu tương tác môn **Khoa học tự nhiên 6 (Kết nối tri thức với cuộc sống)** cho **Lớp 6A03**. Mọi agent làm việc trên workspace này **BẮT BUỘC** tuân thủ 6 quy tắc tối ưu tốc độ & tiết kiệm token sau:

---

## Quy tắc 1: CẤM Quét Thư Mục Mù & CẤM Đọc File PDF Gốc
- **CẤM** chạy `Get-ChildItem -Recurse` (hoặc tương đương) vào thư mục ảnh `pages/` (chứa 198 file ảnh trang SGK).
- **CẤM** mở hoặc đọc trực tiếp file PDF gốc `05-sgk-Khoa-Học-Tự-Nhiên-6.pdf`.

## Quy tắc 2: Định Tuyến Đầu Vào (SGK) Trong 1 Bước Qua `INDEX.md`
- Mọi tra cứu nội dung SGK phải đi từ [INDEX.md](INDEX.md) → mở thẳng file `.md` tương ứng của bài học trong `00-mo-dau/`, `chuong-01/`..`chuong-10/`, hoặc `phu-luc/`.
- Chỉ mở ảnh trang gốc (`pages/page-XXX.jpg`) khi **thật sự cần** quan sát chi tiết hình vẽ/thí nghiệm/sơ đồ để mô phỏng lại bằng SVG.

## Quy tắc 3: Định Tuyến Đầu Ra Qua Sổ Cái Trong `INDEX.md`
- Trước khi sửa hoặc mở rộng sản phẩm HTML/JS, luôn tra bảng **DANH MỤC SẢN PHẨM ĐẦU RA & CODE MAP** ngay đầu [INDEX.md](INDEX.md) để đi thẳng tới file và đúng vùng dòng cần sửa.

## Quy tắc 4: CẤM Đọc Tuần Tự File HTML Lớn (>500 Dòng)
- Với các file `.html` dài hơn 500 dòng, **CẤM** đọc từ đầu đến cuối.
- Bắt buộc tra **Code Map** trong `INDEX.md` hoặc dùng `Select-String` tìm số dòng chính xác rồi gọi `read_file(StartLine, EndLine)`.

## Quy tắc 5: Chuẩn Hoá Sản Phẩm Với Skill, 9 Luật Thép v4.2 & Hạ Tầng Atlas Data-Driven
- Bắt buộc áp dụng Skill [.agents/skills/bai-giang-truc-quan/SKILL.md](.agents/skills/bai-giang-truc-quan/SKILL.md) cùng Global Skill `sgk-to-web` **v4.2** (Chân dung Khải · 11 tuổi · 6A03 · Ngôi Sao Hoàng Mai; **9 Luật Thép Nghiệm Thu**: Luật #0 Atlas v4.2 Single-Tree dọc 1 khối liền mạch `100vh` có tay kéo giãn `256–390px` mặc định `280px` nhớ `localStorage`, **Bảng Chọn Nhanh 55 Bài (`openLessonPicker`) đa năng gom 10 Chương + lọc 4 phân môn + tiến độ sống**, Cây 1 dòng thẳng hàng có dây dọc mảnh `1px` thuần khiết + Active Path Beacon đỏ trầm + tooltip, chân cột đồng mép 5 môn, Mindmap Stage `.khtn-mindmap-stage`, `Adaptive Dual-Axis` Split-Workbench `.khtn-lab-split` + Smart Search `Ctrl K` đủ 55 bài SGK; Luật #1 Nguyên lý gốc; Luật #2 thân bài đọc chính **`16px` (`text-base`)**, sàn nhãn phụ **`≥ 14px`**, `0` chữ `< 13.5px` ngoài `<svg>`; Luật #3–5 Vòng lặp 4 nhịp + **POE Dự đoán 1 chạm & Quiz 5 sao đồng đều 55/55 bài** qua `assets/lesson-quiz.js` + **3 Lớp Gây Hứng Thú Tuổi 11** giữ 100% chi tiết barem qua `assets/study-arcade.js`; Luật #6 `SubjectProgress` v3.2 nhớ lá `✓` & `▶️ Học tiếp`; Luật #7–8 sạch tuyệt đối).
- Bắt buộc nhúng `<meta name="subject-theme-key" content="khtn6_theme" />`, `<link rel="stylesheet" href="assets/theme-warm-lab.css" />`, `<script src="assets/common.js"></script>`, `<script src="assets/atlas-data.js"></script>` và `<script src="assets/atlas-nav.js"></script>` (kèm `<script src="assets/lesson-quiz.js"></script>` cho 55 bài lẻ và `<script src="assets/study-arcade.js"></script>` cho các trang Ôn thi/Tổng quan).
- **CẤM** đặt thanh `<nav class="khtn-tablist">` hoặc `<nav class="sticky">` tab ngang trùng lặp với Cây Tri Thức dọc bên trái; **CẤM** viết lặp logic Dark Mode, TTS (`#ttsBar`), `copyShareLink`, `SubjectProgress`, Atlas hay 3 Lớp Gây Hứng Thú trong từng file HTML.
- **CẤM** nhúng ảnh Base64 (`data:image/...`), **CẤM** `transition-all`, **CẤM** `font-mono`; ưu tiên vẽ **SVG tương tác gọn nhẹ**.
- Chỉ được coi là "Hoàn thành" sau khi vượt qua **3 Cổng Nghiệm Thu Cứng**: `audit_pedagogy.ps1` đạt `100% PASS`, kiểm thử trình duyệt thật Desktop (`1280×800`) & Mobile (`390×844`) cả Light & Dark Mode (đo DOM thật `fontSize`), và kiểm tra bản quyền Git.
- Sau khi tạo hoặc cập nhật sản phẩm mới, **LUÔN** cập nhật đồng bộ bảng Deliverables + Code Map (`> 500` dòng) trong `INDEX.md`, dữ liệu Cây 4 tầng trong `assets/atlas-data.js` và gắn liên kết trên `index.html`.

## Quy tắc 6: Quy Trình GitHub Pages, Kho Đề Cương Cục Bộ & GitHub Issues (Bắt Buộc)
- **Kho GitHub (Public):** `tqakhome5/02-khoa-hoc-tu-nhien-6a03` (`https://github.com/tqakhome5/02-khoa-hoc-tu-nhien-6a03`)
- **Link Web GitHub Pages:** `https://tqakhome5.github.io/02-khoa-hoc-tu-nhien-6a03/`
- **BẢO VỆ BẢN QUYỀN & QUYỀN RIÊNG TƯ:** Không bao giờ bỏ qua `.gitignore` hay đẩy file `.pdf`, thư mục `pages/`, kho `.md` trích xuất SGK (`00-mo-dau/`, `chuong-*/`, `phu-luc/`), kho đề cương nội bộ & vở viết tay (`11-on-tap-de-cuong/`, `*-on-tap-de-cuong/`, `de-cuong/`), hay `.agent-state/` lên kho Public.
- Khi nhận nhiệm vụ mới (tạo bài giảng, bản đồ môn học, ôn tập, thí nghiệm ảo, sửa lỗi), thực hiện trọn gói 4 bước:
  1. **Tạo Issue:**
     ```powershell
     gh issue create --repo tqakhome5/02-khoa-hoc-tu-nhien-6a03 --title "<Tiêu đề nhiệm vụ>" --body "<Mô tả ngắn mục tiêu & đầu ra>"
     ```
  2. **Thực hiện công việc**, đồng thời cập nhật `index.html` và `INDEX.md`.
  3. **Commit & đẩy lên GitHub:**
     ```powershell
     git add . && git commit -m "<Mô tả thay đổi> (closes #<số_issue>)" && git push
     ```
  4. **Bình luận link web đầu ra** (`https://tqakhome5.github.io/02-khoa-hoc-tu-nhien-6a03/<file>.html`) vào Issue bằng `gh issue comment` và gửi link đó cho người dùng.
