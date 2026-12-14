---
name: bai-giang-truc-quan
description: Khung thiết kế học liệu trực quan theo kiến trúc Mental-Model-First cho học sinh lớp 6 Việt Nam (Khải · Lớp 6A03 · sinh năm 2015 — Trường Ngôi Sao Hoàng Mai). Bắt buộc áp dụng Hiến chương 9 Luật Thép Nghiệm Thu và Hệ Bản Đồ Atlas Cây Tri Thức khi tạo mới hoặc chỉnh sửa bất kỳ trang HTML học tập nào.
---

# Skill: Thiết Kế Học Liệu Trực Quan KHTN 6 (Khải · Lớp 6A03 · Sinh Năm 2015 — 11 Tuổi)

## 1. Chân Dung Đối Tượng Nhận Kết Quả (Persona Contract)
- **Người học chính:** Học sinh lớp 6 Việt Nam sinh năm 2015 (11 tuổi — **Khải · Lớp 6A03**).
- **Đặc điểm nhận thức (Piaget · Sweller · Paivio):**
  - Đứng ngay ngưỡng chuyển từ tư duy *cụ thể – hình ảnh* sang *trừu tượng*: hiểu cực nhanh khi **nhìn hình thật & tự tay bấm thử nguyên nhân → kết quả** trước, rồi mới rút ra khái niệm/công thức.
  - Bộ nhớ làm việc chỉ xử lý tốt `3–4` đơn vị thông tin mỗi lần; nhìn "biển chữ" hoặc cỡ chữ nhỏ `10–12px` là lập tức ngại đọc.
  - Cần cảm giác khám phá thân thiện, mục tiêu chạm lớn (`≥ 44×44px`), phần thưởng tiến độ nhỏ (huy hiệu nguyên lý, số sao ⭐ lưu bền vững) và giọng văn gần gũi ngang hàng.

---

## 2. Hiến Chương 9 Luật Thép Nghiệm Thu (Definition of Done — Vi Phạm 1 Luật = CHƯA ĐẠT)

| Luật | Tên quy tắc | Chuẩn định lượng bắt buộc |
| :---: | :--- | :--- |
| **#0** | **Bản đồ Cái Cây luôn đồng hành (Atlas v2.2 · Full-Height App Shell)** | Mọi trang nhúng **`assets/atlas-nav.js`** với kiến trúc *Full-Height Split-View (`100vh`)* chuẩn Apple HIG / Antigravity: Sidebar chạy từ `top: 0` xuống `100vh` đồng trục `52px` với Top Bar Breadcrumb bên phải (`0` khoảng trống góc trên-trái, luôn đúng `1` nút SVG đóng/mở Sidebar, bỏ nút quay lui thừa trên Desktop), cây 4 bậc có đường dẫn `1px` & đèn hiệu nhánh cha `has-active`, ngăn **`Môn học lớp 6A03`** chuyển nhanh 5 môn LIVE trên cùng tab, Mobile Drawer & **Mindmap SVG Desktop + Mobile** trên `index.html`. |
| **#1** | **Nguyên lý gốc đi trước chi tiết (Rễ trước Lá)** | Mọi trang Ôn tập/Tổng quan **bắt buộc** mở đầu bằng **3–5 Nguyên lý gốc có hình SVG tương tác thật**; mọi bài lẻ 5 phút có **1 Câu chốt Nguyên lý (≤ 20 chữ)** ngay đầu bài. |
| **2** | **Cỡ chữ thân thiện tuổi 11** | Nội dung học chính, câu hỏi, đáp án, giải thích, bảng so sánh **tối thiểu `15px–16px`** (`text-[15px]` / `text-base`). **CẤM** dùng `10px`, `11px`, `text-xs` (`12px`) cho phần kiến thức đọc hiểu hay lời giải. |
| **3** | **Ngân sách chữ & Dual Coding** | Mỗi thẻ kiến thức mở sẵn **≤ 45 chữ**, mỗi ý **≤ 15 chữ**, in đậm 1–2 từ khoá. Không để 1 màn hình cuộn (`~600px`) chỉ toàn chữ. **Cấm "mô phỏng giả"**: đã gọi là Mô phỏng/Hình tương tác phải có SVG/Canvas bấm/kéo đổi trạng thái thực sự (không phải hộp chữ nhật nhét văn bản). |
| **4** | **1 Màn hình = 1 Nhiệm vụ (Chunking)** | Không đổ 9–12 bài hay 20–25 câu nối đuôi nhau thành bức tường cuộn vô tận. Dùng **Thanh chọn Chặng / Nhiệm vụ (Stepper)** để mỗi lần tập trung đúng 1 bài (có thêm nút *"Xem tất cả / Chép vở"* khi cần rà nhanh hoặc in). |
| **5** | **Vòng lặp 4 nhịp chủ động & Hiểu lõi** | Đi theo nhịp: **① Chạm thử SVG → ② Chốt cốt tủy 1 câu → ③ Thực hành + nút mở `📖 Xem dàn ý chép vở` → ④ Kiểm chứng hiểu lõi (luôn có câu đổi bối cảnh thực tế ngoài SGK)**. |
| **6** | **Tiến độ sống xuyên toàn dự án** | Mọi số sao ⭐, nguyên lý đã thông, nhiệm vụ hoàn thành và điểm thi thử cao nhất đều lưu bền vững qua **`window.KHTNProgress`** trong `assets/common.js` (`localStorage: khtn6_progress_v1`) và hiển thị trực tiếp trên `index.html`. |
| **7** | **0 Lỗi thô & 0 Thẻ chết** | `0` LaTeX thô (`$\Delta`, `\times`, `\text{`), `0` Markdown thô (`*(...)*`), `0` `font-mono` trong lời giải học sinh, `0` thẻ chết trên `index.html`, `0` ảnh Base64 (`data:image/`), `0` `transition-all`, `0` code lặp `common.js`. |
| **8** | **Thẩm mỹ Warm Interactive Lab & Giọng điệu đồng hành** | Nền sáng dịu `#F6F8F9` / nền tối dịu `#0E1318` (không banner gradient xếp chồng, không thẻ lồng thẻ), hình vẽ SVG tươi sáng sinh động, nút chạm ≥ `44×44px`, xưng hô gần gũi (**Khải / bạn 6A03**, không xưng *"Anh"*), phản hồi khích lệ khi đúng và gợi ý tránh bẫy khi sai. |

---

## 3. Tech Stack Chuẩn & Quy Ước Dùng Chung
- **HTML5 + Tailwind CSS CDN** (`darkMode: 'class'`) + Font **`Be Vietnam Pro`** + **`assets/khtn-theme.css`** + **`assets/common.js`** + **`assets/atlas-nav.js`**.
- **TUYỆT ĐỐI KHÔNG** viết lặp lại logic Dark Mode (`khtn6_theme`), TTS (`#ttsBar`), `copyShareLink` hay `KHTNProgress` trong từng file HTML.
- **Quy ước đặt tên file theo phân môn:** `hoa-bai-XX-...html` (Hoá học), `ly-bai-XX-...html` (Vật lí), `sinh-bai-XX-...html` (Sinh học), `thien-van-...html` (Thiên văn), `on-tap-hkX.html` (Ôn tập học kì).
- Header luôn gọn đúng **1 dòng** (`.khtn-header`) trên cả Desktop (`1280×800`) và Mobile (`390×844`), nút quay về trỏ đúng phân môn (`index.html#hoa-hoc`, `index.html#vat-li`, `index.html#sinh-hoc`, `index.html#thien-van`).

## 4. Checklist Nghiệm Thu Trước Khi Xuất Bản
1. Đạt **100% 9 Luật Thép Nghiệm Thu** ở Mục 2 (đặc biệt: có Bản đồ Atlas v2.1, Nguyên lý gốc, chữ học ≥ `15px`, không tường chữ, không lỗi LaTeX/Markdown thô, có lưu tiến độ `KHTNProgress`).
2. Kiểm thử trực quan trên trình duyệt ở **Desktop `1280×800` & Mobile `390×844`**, cả **Light Mode & Dark Mode** (0 lỗi console, 0 tràn ngang, bấm thử mọi tương tác SVG/mini-game/quiz/lưu tiến độ).
3. Cập nhật bảng Deliverables + Code Map trong `INDEX.md` và đồng bộ liên kết trên `index.html`.
