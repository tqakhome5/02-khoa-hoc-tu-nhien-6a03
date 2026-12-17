---
name: bai-giang-truc-quan
description: Khung thiết kế học liệu trực quan chuẩn v3.2 (Atlas Adaptive Dual-Axis + 9 Luật Thép + 3 Lớp Gây Hứng Thú Tuổi 11) cho học sinh lớp 6 Việt Nam (Khải · Lớp 6A03 · sinh năm 2015 — Trường Ngôi Sao Hoàng Mai). Bắt buộc áp dụng khi tạo mới hoặc chỉnh sửa bất kỳ trang HTML học tập nào của KHTN 6.
---

# Skill: Thiết Kế Học Liệu Trực Quan KHTN 6 v3.2 (Khải · Lớp 6A03 · 11 Tuổi)

## 1. Chân Dung Đối Tượng Nhận Kết Quả (Persona Contract)
- **Người học chính:** Học sinh lớp 6 Việt Nam sinh năm 2015 (11 tuổi — **Khải · Lớp 6A03 · Trường Ngôi Sao Hoàng Mai**).
- **Đặc điểm nhận thức (Piaget · Sweller · Paivio · Mayer):**
  - Đứng ngay ngưỡng chuyển từ tư duy *cụ thể – hình ảnh* sang *trừu tượng*: hiểu cực nhanh khi **nhìn hình thật & tự tay bấm thử nguyên nhân → kết quả trong cùng 1 khung hình** (*Split-Workbench*) trước rồi mới chốt khái niệm/công thức.
  - Bộ nhớ làm việc chỉ xử lý tốt `3–4` đơn vị thông tin mỗi lần; nhìn "biển chữ" hoặc cỡ chữ nhỏ `< 14px` là lập tức ngại đọc.
  - Hứng thú nội tại tăng mạnh khi thấy tiến độ sống (*Cấp bậc 4 hạng*, *Combo Streak 60s*, dấu `✓` trên Cây Tri Thức & nút `▶️ Học tiếp`), mục tiêu chạm lớn (`≥ 44×44px`) và giọng văn đồng hành thân thiện.

---

## 2. Hiến Chương 9 Luật Thép Nghiệm Thu v3.2 (Vi Phạm 1 Luật = CHƯA ĐẠT)

| Luật | Tên quy tắc | Chuẩn định lượng bắt buộc |
| :---: | :--- | :--- |
| **#0** | **Cây Tri Thức 1 Khối Liền Mạch, Kéo Giãn & `Adaptive Dual-Axis` (Atlas v3.3 Data-Driven)** | Mọi trang nhúng `assets/atlas-data.js` (Cây 4 tầng + 55 bài SGK) + `assets/atlas-nav.js` (Engine dùng chung 5 môn): Sidebar dọc **1 khối nền liền mạch `100vh`** (không đóng thẻ bo góc rời bên trong) đồng trục `52px` Top Bar Breadcrumb 4 tầng, mặc định **`280px`** có tay kéo giãn Quiet Chrome **`256–390px`** (`#atlasResizeHandle`, nhấp đúp reset, lưu `localStorage`, ẩn trên Mobile), phân 3 vùng bằng đường kẻ ngang `1px` toàn chiều rộng + chân cột đồng mép `100%`, Cây **1 dòng thẳng hàng (`truncate` + tooltip)** với **dây dẫn dọc mảnh `1px` thuần khiết (không gạch ngang nhỏ) + Active Path Beacon đỏ trầm (`#C83E2B`/`#F87171`) thắp sáng trọn mạch nhánh & lá đang học**, Mindmap Stage `.khtn-mindmap-stage` chuẩn Light/Dark AA, Bottom Pager `← Trước / Tiếp theo →`, Mobile Node Bar, Smart Search `Ctrl K` đa từ không dấu & Ngăn 5 môn 6A03. **CẤM** thanh `<nav class="khtn-tablist">` hoặc `<nav class="sticky">` tab ngang trùng lặp với Cây! Trong `<main>`: đọc sâu theo trục dọc (`≤ 65ch`), **Phòng thí nghiệm SVG/3D dùng bố cục ngang 2 cột Split-Workbench `.khtn-lab-split` (`61% Sân khấu` ↔ `39% Điều khiển & Thông số sống`)** trên Desktop `≥ 1024px`, tự xếp dọc mượt trên Mobile. |
| **#1** | **Nguyên lý gốc đi đầu (Rễ trước Lá)** | Mọi trang Ôn tập/Tổng quan mở bằng **3–5 Nguyên lý gốc có SVG tương tác thật**; mọi bài lẻ 5 phút có hộp **🔑 Nguyên lý gốc 1 câu** ngay đầu trang. |
| **#2** | **Typography Đẳng Cấp Thế Giới & Tương Phản Tuổi 11** | Nhúng `assets/theme-warm-lab.css`. Thân bài đọc chính (`<p>`, `<li>`, `<td>`, câu hỏi/đáp án/giải thích Quiz, bẫy đề, Nguyên lý gốc) bắt buộc **`16px` (`text-base`, `line-height: 1.65–1.7`)**; sàn nhãn phụ/badge/nút bấm **`≥ 14px` (`text-sm`)**, nút chạm `≥ 44px`, dùng `tabular-nums`. **CẤM TUYỆT ĐỐI** chữ `< 13.5px` ở cả HTML tĩnh lẫn JS động (trừ nhãn bên trong `<svg>`). |
| **#3** | **Ngân sách chữ & Visual-First** | Thẻ mở sẵn `≤ 45 chữ`, tối đa 3 gạch đầu dòng. **CẤM mô phỏng giả**: đã gọi là Mô phỏng phải có SVG/3D đổi trạng thái thật khi bấm/kéo. |
| **#4** | **1 Màn hình = 1 Nhiệm vụ** | Điều hướng từng chương/chặng qua **Cây Tri Thức dọc (`onAtlasRoute` / `SubjectAtlas.setRoute`) + Bottom Pager** (kèm chế độ `"Xem tất cả"` khi cần in/chép vở). |
| **#5** | **Vòng lặp 4 nhịp & 3 Lớp Gây Hứng Thú Tuổi 11 (Giữ 100% Barem)** | *Bấm thử → Thấy ngay → Chốt 1 câu → Kiểm chứng đổi bối cảnh*. Mọi trang Ôn thi/Tổng quan tích hợp đủ 3 Lớp qua `assets/study-arcade.js`: ① **🏅 Thanh Cấp bậc 4 hạng (`0%–100%`)** · ② **⚡ Đấu Phản xạ 60s Combo Streak 🔥** (`≥ 20` câu chi tiết, Web Audio bật/tắt, bảng câu sai) · ③ **🃏 Active Recall song song** (*🙈 Che ô bảng so sánh* + Tự luận *📋 Danh sách barem ↔ 🃏 Flashcard + 🔊 TTS + `😎 Trúng phóc / 😅 Luyện lại`*) + Thi thử có **🔁 Chỉ làm lại câu sai**. |
| **#6** | **Trí nhớ Tinh thông bền vững (`SubjectProgress` v3.2)** | Lưu bền vững qua `assets/common.js` (`khtn6_progress_v1`, tương thích ngược `KHTNProgress`): số sao ⭐, nguyên lý, bài đề cương, điểm thi thử, kỉ lục Phản xạ 60s, Tự luận đã trúng phóc, dấu `✓` từng lá Cây và thẻ **`▶️ Học tiếp`** trên `index.html`. |
| **#7** | **0 Lỗi thô & 0 Thẻ chết** | `0` LaTeX thô, `0` Markdown thô, `0` `font-mono`, `0` ảnh Base64, `0` `transition-all`, `0` code lặp `common.js`/`atlas-nav.js`/`study-arcade.js`, `0` thẻ chết. |
| **#8** | **Warm Interactive Lab & Giọng đồng hành lớp 6** | Nền sáng `#F6F8F9` / tối `#0E1318`, viền nhấn phân môn mảnh `2px` (không banner gradient chói, không eyebrow `ALL CAPS`), xưng hô gần gũi (**Khải / lớp 6A03**, không xưng *"Anh"*). |

---

## 3. Tech Stack Chuẩn v3.2
- **HTML5 + Tailwind CSS CDN (`darkMode: 'class'`) + Font `Be Vietnam Pro`**
- **Meta bắt buộc:** `<meta name="subject-theme-key" content="khtn6_theme" />`
- **Hạ tầng 5 tệp chuẩn:** `assets/theme-warm-lab.css` · `assets/common.js` · `assets/atlas-data.js` · `assets/atlas-nav.js` · `assets/study-arcade.js` (cho các trang Ôn thi/Tổng quan).

## 4. Ba Cổng Nghiệm Thu Bắt Buộc
1. **Cổng 1:** `powershell -ExecutionPolicy Bypass -File "C:\Users\home\.gemini\config\skills\sgk-to-web\scripts\audit_pedagogy.ps1"` đạt **100% PASS (`EXIT=0`)**.
2. **Cổng 2:** Kiểm thử trình duyệt thật Desktop (`1280×800`) & Mobile (`390×844`) cả **Light & Dark Mode**: `0` lỗi console, `0px` tràn ngang, đo DOM thật `getComputedStyle(el).fontSize` đạt `0` phần tử `< 13.5px` trong `<main>` ngoài `<svg>` và thân bài chính `= 16px`.
3. **Cổng 3:** `git status --short` sạch bản quyền (không lọt `.pdf`, `pages/`, kho `.md` SGK, `11-on-tap-de-cuong/`, `de-cuong/`, `.agent-state/`), cập nhật `INDEX.md` + `assets/atlas-data.js` + `index.html`, commit `(closes #<issue>)`, push & bình luận link GitHub Pages vào Issue.
