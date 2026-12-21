# Sổ Cái 2 Chiều — Khoa học tự nhiên 6 (Lớp 6A03)

> **Link Web GitHub Pages:** `https://tqakhome5.github.io/02-khoa-hoc-tu-nhien-6a03/`  
> **Kho GitHub (Public):** `https://github.com/tqakhome5/02-khoa-hoc-tu-nhien-6a03`

---

## DANH MỤC SẢN PHẨM ĐẦU RA (DELIVERABLES REGISTRY)

| STT | Phân môn | Tên sản phẩm / Bài học | File nguồn | Trạng thái | Ghi chú |
| :---: | :---: | :--- | :--- | :---: | :--- |
| 1 | Hạ tầng | Cổng Học Tập & Bản đồ tổng Mindmap KHTN 6 | [index.html](index.html) | ✅ v4.2 | Atlas v4.2 + nút `⚡ Chọn nhanh 55 Bài` ngay Masthead + Mindmap Stage chấm lưới chuẩn Light/Dark AA + Thẻ `▶️ Học tiếp` + 4 Đảo |
| 2 | Hạ tầng | Design System Warm Interactive Lab + Split-Lab + Quick Lesson Picker v4.2 | [assets/theme-warm-lab.css](assets/theme-warm-lab.css) | ✅ v4.2 | Bảo lưu 100% biến 4 phân môn & lớp KHTN v3.3.3 + CSS Quick Lesson Picker Modal v4.2 (`.khtn-picker-*`, `--ok`) |
| 3 | Hạ tầng | Thư viện dùng chung (Dark Mode + TTS ≥14px + `SubjectProgress` v3.2) | [assets/common.js](assets/common.js) | ✅ v3.2 | `khtn6_theme`, TTS `< 170` ký tự, `SubjectProgress` (tương thích `KHTNProgress`), nhớ lá `✓`, `Học tiếp`, Kỉ lục Phản xạ |
| 4 | Hạ tầng | Cấu hình Cây Tri Thức 4 tầng & Chỉ mục 55 Bài SGK | [assets/atlas-data.js](assets/atlas-data.js) | ✅ v4.2 | Data-Driven kiểu `sidebars.js`, 4 tầng đệ quy, đủ 55 bài SGK (`lessonsIndex` kèm `lessonId` & `trackKey`), `autoCollapsePages` 3D |
| 5 | Hạ tầng | Động cơ Atlas v4.2 dùng chung 100% 5 môn 6A03 | [assets/atlas-nav.js](assets/atlas-nav.js) | ✅ v4.2 | Sidebar 1 khối liền mạch kéo giãn `256–390px` + **Quick Lesson Picker đa năng 2 mô hình** (10 Chương · 55 bài · 5 bộ lọc · tiến độ sống) + Smart Search `Ctrl K` |
| 6 | Hạ tầng | Module 3 Lớp Gây Hứng Thú dùng chung (`KHTNArcade`) | [assets/study-arcade.js](assets/study-arcade.js) | ✅ v3.2 | Cấp bậc 4 hạng · Phản xạ 60s Combo Streak 🔥 (Web Audio) · 🙈 Che ô Ma trận · Tự luận 2 chế độ (DS/Flashcard + TTS) |
| 6b | Hạ tầng | Động cơ POE Dự đoán 1 chạm & Quiz 5 sao dùng chung | [assets/lesson-quiz.js](assets/lesson-quiz.js) | ✅ v4.2 | `initLessonPredict` (POE) + `initLessonQuiz` (5 sao: Hiểu lõi · Soi bẫy · Transfer Check) đồng đều **55/55 bài** KHTN 6 |
| 7 | Hạ tầng | Quy tắc Fast-Path, 9 Luật Thép v4.2 & GitHub Issues | [GEMINI.md](GEMINI.md) | ✅ v4.2 | 6 quy tắc Fast-Path, chuẩn Atlas v4.2 (Quick Lesson Picker + 55/55 POE), bảo vệ bản quyền SGK & kho đề cương |
| 8 | Hạ tầng | Skill thiết kế trực quan lớp 6 (9 Luật Thép v3.2) | [SKILL.md](.agents/skills/bai-giang-truc-quan/SKILL.md) | ✅ v3.2 | Chân dung Khải (11 tuổi · 6A03) + 9 Luật Thép v3.2 + Adaptive Dual-Axis + 3 Lớp Gây Hứng Thú |
| 9 | **Tổng hợp HK1** | **🔑 Phòng Thí Nghiệm Ôn Tập Học Kì I (2026–2027)** | [on-tap-hk1.html](on-tap-hk1.html) | ✅ v3.2 | Atlas v3.2 (5 lá) · Split-Lab 5 Nguyên lý · Cấp bậc · Phản xạ 60s (24 câu) · Che ô · Đủ 3 dạng TN + 4 TL 2 chế độ · Thi 45p |
| 10 | **Vật lí** | **⭐ Trung tâm Tổng quan & Ôn thi 10 điểm Vật lí 6** | [ly-tong-quan-on-thi.html](ly-tong-quan-on-thi.html) | ✅ v3.2 | Atlas v3.2 (6 lá) · Cấp bậc · Phản xạ 60s (25 câu) · 4 Split-Lab SVG · Che ô · 10 TL 2 chế độ · Đề 25 câu |
| 10a | **Vật lí** | **Bài 1: Giới thiệu về Khoa học tự nhiên** (SGK tr. 7–10) | [ly-bai-01-gioi-thieu-khtn.html](ly-bai-01-gioi-thieu-khtn.html) | ✅ v3.3.3 | POE · Phân loại 4 thí nghiệm H.1.1 & vật sống/không sống + Quiz 5 sao |
| 10b | **Vật lí** | **Bài 2: An toàn trong phòng thực hành** (SGK tr. 11–12) | [ly-bai-02-an-toan-phong-thuc-hanh.html](ly-bai-02-an-toan-phong-thuc-hanh.html) | ✅ v3.3.3 | POE · Chạm 6 biển báo H.2.1–2.2 & kiểm toán an toàn + Quiz 5 sao |
| 10c | **Vật lí** | **Bài 3: Sử dụng kính lúp** (SGK tr. 13–14) | [ly-bai-03-su-dung-kinh-lup.html](ly-bai-03-su-dung-kinh-lup.html) | ✅ v3.3.3 | POE · Slider dịch kính lúp tìm điểm nét soi gân lá + Quiz 5 sao |
| 10d | **Vật lí** | **Bài 4: Sử dụng kính hiển vi quang học** (SGK tr. 15–16) | [ly-bai-04-su-dung-kinh-hien-vi.html](ly-bai-04-su-dung-kinh-hien-vi.html) | ✅ v3.3.3 | POE · Chạm cấu tạo H.4.1 & bộ tính phóng đại Thị kính × Vật kính + Quiz 5 sao |
| 10e | **Vật lí** | **Bài 5: Đo chiều dài** (SGK tr. 17–19) | [ly-bai-05-do-chieu-dai.html](ly-bai-05-do-chieu-dai.html) | ✅ v3.3.3 | POE · Slider góc mắt H.5.3 tránh sai số thị sai + bình chia độ H.5.4 + Quiz 5 sao |
| 10f | **Vật lí** | **Bài 6: Đo khối lượng** (SGK tr. 20–21) | [ly-bai-06-do-khoi-luong.html](ly-bai-06-do-khoi-luong.html) | ✅ v3.3.3 | POE · Cân đồng hồ chỉnh vạch 0, cảnh báo quá tải & nút TARE + Quiz 5 sao |
| 10g | **Vật lí** | **Bài 7: Đo thời gian** (SGK tr. 22–23) | [ly-bai-07-do-thoi-gian.html](ly-bai-07-do-thoi-gian.html) | ✅ v3.3.3 | POE · Đồng hồ bấm giây điện tử H.7.2 sống & thử đếm nhẩm 5s + Quiz 5 sao |
| 10h | **Vật lí** | **Bài 8: Đo nhiệt độ** (SGK tr. 24–27) | [ly-bai-08-do-nhiet-do.html](ly-bai-08-do-nhiet-do.html) | ✅ v3.3.3 | POE · So sánh nhiệt kế PTN vs Y tế có chỗ thắt & đổi °C ↔ °F + Quiz 5 sao |
| 10i | **Vật lí** | **Bài 40–45: Chương VIII — Lực trong đời sống** (6 bài, tr. 144–161) | `ly-bai-40`..`45.html` | ✅ v3.3.3 | 6 bài POE Split-Lab: Lực · Vẽ mũi tên · Lò xo · Trọng lượng 3 thiên thể · Ma sát · Bể nước H.45.1 |
| 10j | **Vật lí** | **Bài 46–51: Chương IX — Năng lượng** (6 bài, tr. 162–178) | `ly-bai-46`..`51.html` | ✅ v3.3.3 | 6 bài POE Split-Lab: Gió H.46.1 · 7 trạm NL · Bóng nảy 100 J · Sankey LED · 9 nguồn CO₂ · Kiểm toán bếp |
| 11 | **Hoá học** | **⭐ Trung tâm Tổng quan & Ôn thi 10 điểm Hoá 6** | [hoa-tong-quan-on-thi.html](hoa-tong-quan-on-thi.html) | ✅ v3.2 | Atlas v3.2 (5 lá) · Cấp bậc · Phản xạ 60s (20 câu) · Che ô · 12 Flashcard · 8 TL 2 chế độ · Đề 20 câu |
| 12 | **Hoá học** | **Bài 9: Sự đa dạng của chất** (SGK tr. 28–29) | [hoa-bai-09-su-da-dang-cua-chat.html](hoa-bai-09-su-da-dang-cua-chat.html) | ✅ v4.2 | POE · Split-Lab đun muối & đường (H.9.3) + Quiz 5 sao (`lesson-quiz.js`) |
| 13 | **Hoá học** | **Bài 10: Các thể của chất và sự chuyển thể** (SGK tr. 30–35) | [hoa-bai-10-cac-the-cua-chat.html](hoa-bai-10-cac-the-cua-chat.html) | ✅ v4.2 | POE · Split-Lab nhiệt độ −10°C→120°C + Quiz 5 sao (`lesson-quiz.js`) |
| 14 | **Hoá học** | **Bài 11: Oxygen. Không khí** (SGK tr. 36–41) | [hoa-bai-11-oxygen-khong-khi.html](hoa-bai-11-oxygen-khong-khi.html) | ✅ v4.2 | POE · Split-Lab úp cốc nến (H.11.5) & 78–21–1% + Quiz 5 sao (`lesson-quiz.js`) |
| 15 | **Hoá học** | **Bài 12: Một số vật liệu** (SGK tr. 42–45) | [hoa-bai-12-mot-so-vat-lieu.html](hoa-bai-12-mot-so-vat-lieu.html) | ✅ v4.2 | POE · Split-Lab mạch kẹp thử dẫn điện (H.12.3) & 3R + Quiz 5 sao (`lesson-quiz.js`) |
| 16 | **Hoá học** | **Bài 13: Một số nguyên liệu** (SGK tr. 46–49) | [hoa-bai-13-mot-so-nguyen-lieu.html](hoa-bai-13-mot-so-nguyen-lieu.html) | ✅ v4.2 | POE · Split-Lab thử đá vôi với acid & quặng + Quiz 5 sao (`lesson-quiz.js`) |
| 17 | **Hoá học** | **Bài 14: Một số nhiên liệu** (SGK tr. 50–51) | [hoa-bai-14-mot-so-nhien-lieu.html](hoa-bai-14-mot-so-nhien-lieu.html) | ✅ v4.2 | POE · Split-Lab cấu trúc 3 lớp mỏ dầu (H.14.2) + Quiz 5 sao (`lesson-quiz.js`) |
| 18 | **Hoá học** | **Bài 15: Một số lương thực, thực phẩm** (SGK tr. 52–55) | [hoa-bai-15-mot-so-luong-thuc-thuc-pham.html](hoa-bai-15-mot-so-luong-thuc-thuc-pham.html) | ✅ v4.2 | POE · Split-Lab xếp khay cơm 4 nhóm chất + Quiz 5 sao (`lesson-quiz.js`) |
| 19 | **Hoá học** | **Bài 16: Hỗn hợp các chất** (SGK tr. 56–59) | [hoa-bai-16-hon-hop-cac-chat.html](hoa-bai-16-hon-hop-cac-chat.html) | ✅ v4.2 | POE · Split-Lab quầy pha Dung dịch · Huyền phù · Nhũ tương + Quiz 5 sao (`lesson-quiz.js`) |
| 20 | **Hoá học** | **Bài 17: Tách chất khỏi hỗn hợp** (SGK tr. 60–63) | [hoa-bai-17-tach-chat-khoi-hon-hop.html](hoa-bai-17-tach-chat-khoi-hon-hop.html) | ✅ v4.2 | POE · Split-Lab 3 bộ dụng cụ Lọc · Cô cạn · Chiết + Quiz 5 sao (`lesson-quiz.js`) |
| 21 | **Sinh học** | **⭐ Trung tâm Tổng quan & Ôn thi 10 điểm Sinh 6** | [sinh-tong-quan-on-thi.html](sinh-tong-quan-on-thi.html) | ✅ v3.2 | Atlas v3.2 (6 lá) · Cấp bậc · Phản xạ 60s (25 câu) · 4 Mô phỏng SGK · Che ô · 10 TL 2 chế độ · Đề 25 câu |
| 22 | **Sinh học** | **🔬 Chuyên đề X-Ray: Giới Khởi sinh vs Giới Nguyên sinh** | [sinh-chuyen-de-khoi-sinh-vs-nguyen-sinh.html](sinh-chuyen-de-khoi-sinh-vs-nguyen-sinh.html) | ✅ v3.2 | Atlas v3.2 (4 lá `onAtlasRoute`) · Split-Lab Kính hiển vi X-Ray · Ranh giới H.25.4 · Phân loại 6 loài · Quiz 5 sao |
| 22a | **Sinh học** | **Bài 18–21: Chương V — Tế bào** (4 bài, gồm TH Ảo B21) | `sinh-bai-18`..`21.html` | ✅ v3.3.3 | Thang kích thước H.18.2 · Nhân sơ/Nhân thực/TV/ĐV · Nhân đôi 2ⁿ · Phòng TH Ảo vảy hành & trứng cá |
| 22b | **Sinh học** | **Bài 22–24: Chương VI — Từ tế bào đến cơ thể** (3 bài, gồm TH Ảo B24) | `sinh-bai-22`..`24.html` | ✅ v3.3.3 | Phân loại Đơn/Đa bào · Thang 5 cấp độ H.23.2 · Phòng TH Ảo soi nước ao & 3 hệ cơ quan người |
| 22c | **Sinh học** | **Bài 25–39: Chương VII — Đa dạng thế giới sống** (15 bài, gồm 5 Phòng TH Ảo B28, 31, 33, 35, 37) | `sinh-bai-25`..`39.html` | ✅ v3.3.3 | Tháp 7 bậc & 5 Giới · Khoá lưỡng phân H.26.2 · Vi khuẩn · Ủ sữa chua 45–50°C · Virus & Vắc-xin · Nguyên sinh · Bẫy sợi bông · Nấm & bánh mì · Giải phẫu Nấm đảm 7 phần · 4 ngành Thực vật & đồi rừng · 4 mẫu TH · 6 ngành KXS & 5 lớp CXS · Nguỵ trang thực địa · Domino lưới thức ăn H.38.3 · Khoá vợt & Nhãn 5×8 cm |
| 23 | **Thiên văn** | **⭐ Trung tâm Tổng quan & Ôn thi 10 điểm Thiên văn 6** | [thien-van-tong-quan-on-thi.html](thien-van-tong-quan-on-thi.html) | ✅ v3.2 | Atlas v3.2 (6 lá) · Cấp bậc · Phản xạ 60s (20 câu) · 4 Mô phỏng SGK · Che ô · 8 TL 2 chế độ · Đề 20 câu |
| 24 | **Thiên văn** | **🪐 Chuyên đề 3D: Mặt Trời – Trái Đất – Mặt Trăng** | [thien-van-chuyen-de-mat-trang-3d.html](thien-van-chuyen-de-mat-trang-3d.html) | ✅ v3.2 | Atlas v3.2 (`autoCollapsePages`) · Three.js 3D xoay 360° · Tra cứu pha Trăng · Quiz 5 sao (`16px`) |
| 25 | **Thiên văn** | **Bài 52: Chuyển động nhìn thấy của Mặt Trời. Thiên thể** (SGK tr. 179–182) | [thien-van-bai-52-mat-troi-thien-the.html](thien-van-bai-52-mat-troi-thien-the.html) | ✅ v3.3.3 | POE · Split-Lab kéo giờ 0h→24h Tây→Đông + soi 5 loại Thiên thể + Quiz 5 sao |
| 26 | **Thiên văn** | **Bài 53: Mặt Trăng** (SGK tr. 183–186) | [thien-van-bai-53-mat-trang.html](thien-van-bai-53-mat-trang.html) | ✅ v3.3.3 | POE · Split-Lab chạm 8 vị trí quỹ đạo (H.53.2) + cầu nối 3D + Quiz 5 sao |
| 27 | **Thiên văn** | **Bài 54: Hệ Mặt Trời** (SGK tr. 187–189) | [thien-van-bai-54-he-mat-troi.html](thien-van-bai-54-he-mat-troi.html) | ✅ v3.3.3 | POE · Split-Lab chạm 8 hành tinh (4 đá vs 4 khí, AU) + Quiz 5 sao |
| 28 | **Thiên văn** | **Bài 55: Ngân Hà** (SGK tr. 190–192) | [thien-van-bai-55-ngan-ha.html](thien-van-bai-55-ngan-ha.html) | ✅ v3.3.3 | POE · Split-Lab đổi 3 góc nhìn Ngân Hà xoắn ốc 4 cánh tay ↔ đĩa + Quiz 5 sao |
| 29 | **Kho Đề cương** | **📂 Kho Đề cương & Phiếu Ôn tập Đa đợt (Cục bộ)** | [11-on-tap-de-cuong/README.md](11-on-tap-de-cuong/README.md) | 🔒 Cục bộ | Cấu trúc `<nam-hoc>/<ky-thi>/{raw/, text/, TONG-HOP-*.md}` — chặn triệt để trong `.gitignore` |

### CODE MAP (Định vị mã nguồn cho tất cả 8 file HTML > 500 dòng)

| File HTML | Khu vực / Section | Khoảng dòng (`StartLine–EndLine`) | Ghi chú nhanh |
| :--- | :--- | :---: | :--- |
| [index.html](index.html) | Masthead, Thẻ Học tiếp & Bản đồ Mindmap SVG (Desktop + Mobile) | `50–247` | Tiến độ sống `SubjectProgress` + nút `⚡ Chọn nhanh 55 Bài` + 4 Đảo (Vật lí → Hoá → Sinh → Thiên văn) |
| [index.html](index.html) | 4 Panel phân môn (Vật lí · Hoá học · Sinh học · Thiên văn — 55/55 bài) | `248–826` | Không thẻ chết, mở mặc định Vật lí, link trực tiếp đủ 10 Chương · 55/55 bài & 2 Chuyên đề |
| [index.html](index.html) | Script: Chọn phân môn & Đồng bộ tiến độ sống | `833–910` | `selectSubject()` (mặc định `vat-li`), `renderHomeProgress()`, `getLastVisited()` |
| [hoa-tong-quan-on-thi.html](hoa-tong-quan-on-thi.html) | Masthead + Rank Bar, Bản đồ SVG, Phản xạ 60s, Bẫy che ô, Tự luận, Đề 20 câu | `36–275` | Atlas v3.2 5 lá (`ban-do`, `phan-xa`, `on-nhanh`, `tu-luan`, `thi-thu`) |
| [hoa-tong-quan-on-thi.html](hoa-tong-quan-on-thi.html) | Script: `onAtlasRoute`, Mind Map, Arcade 3 Lớp & Đề 20 câu | `278–573` | `initHoaArcade()`, `EXAM_BANK`, `gradeExam()`, `retryWrongOnly()` |
| [ly-tong-quan-on-thi.html](ly-tong-quan-on-thi.html) | Masthead + Rank Bar, Bản đồ, Phản xạ 60s & 4 Mô phỏng Split-Lab | `36–317` | Lò xo · Đèn LED 100 J · 4 Nhiệt kế · 3 Mặt đường Ma sát |
| [ly-tong-quan-on-thi.html](ly-tong-quan-on-thi.html) | Bẫy che ô, 16 Flashcard, 10 Tự luận & Đề 25 câu (HTML) | `318–425` | Ma trận che ô + 6 bảng bẫy + khung đề 25 câu |
| [ly-tong-quan-on-thi.html](ly-tong-quan-on-thi.html) | Script: `onAtlasRoute`, 4 Mô phỏng SVG, `initLyArcade()` & Đề 25 câu | `429–843` | `updateSpringSim()`, `selectLyThermo()`, `selectLyFriction()`, `KHTNArcade` |
| [sinh-tong-quan-on-thi.html](sinh-tong-quan-on-thi.html) | Masthead + Rank Bar, Bản đồ, Phản xạ 60s & 4 Mô phỏng SGK | `36–448` | Tế bào · 5 cấp · Kháng sinh/Vaccine · Cây 5 Giới + link X-Ray |
| [sinh-tong-quan-on-thi.html](sinh-tong-quan-on-thi.html) | Bẫy che ô, 16 Flashcard, 10 Tự luận & Đề 25 câu (HTML) | `449–572` | Ma trận che ô + 6 bẫy + 10 tự luận + đề 25 câu |
| [sinh-tong-quan-on-thi.html](sinh-tong-quan-on-thi.html) | Script: `onAtlasRoute`, Mô phỏng, `initSinhArcade()` & Đề 25 câu | `576–1000` | `testBioTreatment()`, `selectKingdom()`, `EXAM_BANK`, `KHTNArcade` |
| [sinh-chuyen-de-khoi-sinh-vs-nguyen-sinh.html](sinh-chuyen-de-khoi-sinh-vs-nguyen-sinh.html) | Chặng 1–4: X-Ray Split-Lab, Ranh giới H.25.4, Phân loại 6 loài & Quiz 5 sao | `45–465` | Đồng bộ 4 lá trên Cây Atlas v3.2 + Bottom Pager |
| [sinh-chuyen-de-khoi-sinh-vs-nguyen-sinh.html](sinh-chuyen-de-khoi-sinh-vs-nguyen-sinh.html) | Script: `onAtlasRoute`, X-Ray, 3 Đại diện, Phân loại & Quiz 5 sao | `468–885` | `toggleXray()`, `selectProtist()`, `inspectPart()`, `pickSort()`, `KHTNProgress` |
| [thien-van-tong-quan-on-thi.html](thien-van-tong-quan-on-thi.html) | Masthead + Rank Bar, Bản đồ, Phản xạ 60s & 4 Mô phỏng Vũ trụ | `36–299` | Ngày đêm · 8 Pha Mặt Trăng · 8 Hành tinh · Ngân Hà |
| [thien-van-tong-quan-on-thi.html](thien-van-tong-quan-on-thi.html) | Bẫy che ô, 12 Flashcard, 8 Tự luận & Đề 20 câu (HTML + Script) | `300–766` | `initTvArcade()`, `updateSunSim()`, `selectMoonPhase()`, `EXAM_BANK` |
| [thien-van-chuyen-de-mat-trang-3d.html](thien-van-chuyen-de-mat-trang-3d.html) | Masthead, Tra cứu ngày, Sân khấu 3D, Hỏi-Đáp & Quiz 5 sao | `48–668` | `autoCollapsePages` · 3 kịch bản (Thường · Nhật thực · Nguyệt thực) |
| [thien-van-chuyen-de-mat-trang-3d.html](thien-van-chuyen-de-mat-trang-3d.html) | Script Three.js 3D, Canvas 2D Pha Trăng, TTS & Quiz `SubjectProgress` | `670–1611` | `init3D()`, `updateSimulation()`, `updateEarthView2D()`, `QUIZ_DATA` |
| [on-tap-hk1.html](on-tap-hk1.html) | Masthead + Rank Bar, Phản xạ 60s (24 câu) & 5 Nguyên lý Split-Lab | `55–529` | 5 Sân khấu SVG `.khtn-lab-split` + 5 Transfer Checks |
| [on-tap-hk1.html](on-tap-hk1.html) | 12 Bài siêu gọn, Ma trận Che ô, 12 Flashcard & 9 Bài Đề cương + 3 dạng TN | `530–1016` | Đủ Nhiều lựa chọn · Đúng/Sai tư liệu · Chạm-điền có từ nhiễu |
| [on-tap-hk1.html](on-tap-hk1.html) | Đề thi thử 45p (16 TN + 4 TL 2 chế độ) & Checklist 26 mục | `1017–1124` | Có `retryWrongOnly()` & Đồng hồ 45 phút |
| [on-tap-hk1.html](on-tap-hk1.html) | Script: `onAtlasRoute`, 9 Bài Đề cương, Đề 45p, `initHk1Arcade()` & Checklist | `1127–2144` | `HK1_BLITZ_BANK` (24 câu), `HK1_TF_ITEMS`, `HK1_CLOZE`, `KHTNArcade` |

---

## Thông tin đầu vào — SGK Khoa học tự nhiên 6 (Kết nối tri thức với cuộc sống)

- **Bộ sách:** Kết nối tri thức với cuộc sống (Tái bản lần thứ năm)
- **Nhà xuất bản:** Nhà xuất bản Giáo dục Việt Nam
- **Tổng Chủ biên:** Vũ Văn Hùng
- **Đồng Chủ biên:** Đinh Đoàn Long, Lê Kim Long, Bùi Gia Thịnh
- **Tác giả:** Nguyễn Hữu Chung, Nguyễn Thu Hà, Bùi Thị Việt Hà, Nguyễn Đức Hiệp, Trần Thị Thanh Huyền, Lê Trọng Huyền, Vũ Trọng Rỹ, Nguyễn Văn Vịnh
- **File PDF gốc:** `05-sgk-Khoa-Học-Tự-Nhiên-6.pdf` (34,67 MB — 198 trang, PDF dạng ảnh)
- **Thư mục ảnh trang gốc:** `pages/page-001.jpg` → `pages/page-198.jpg`
- **Quy luật quy đổi số trang:** `Trang PDF = Trang SGK + 1` (từ trang SGK 2 / PDF 003 đến trang SGK 195 / PDF 196; trang PDF 001 là Bìa 1, PDF 002 là trang tên sách, PDF 197 là trang bản quyền, PDF 198 là Bìa 4)

---

## Hướng dẫn tra cứu nhanh

1. **Tìm theo Chương / Bài:** Nhấp vào link file `.md` tương ứng trong bảng Mục lục bên dưới.
2. **Đối chiếu trang gốc:** Mỗi trang trong file `.md` bắt đầu bằng mốc `<!-- page: PDF XXX | SGK YY | img: ../pages/page-XXX.jpg -->` và mỗi hình ảnh/thí nghiệm/sơ đồ đều gắn link trực tiếp tới ảnh `pages/page-XXX.jpg`.
3. **Tìm kiếm nhanh bằng từ khoá:** Dùng tìm kiếm toàn văn (Full-text search) theo công thức, đơn vị đo, tên thí nghiệm, thuật ngữ hoặc mô tả hình ảnh trong toàn bộ kho Markdown.

---

## Mục lục toàn bộ sách

| Mục | Tên bài / Phần | Trang SGK | Trang PDF | File Markdown |
| :--- | :--- | :---: | :---: | :--- |
| Mở đầu | Bìa, Hướng dẫn sử dụng sách, Lời nói đầu, Mục lục | 1–6 | 001–007 | [00-thong-tin-sach.md](00-mo-dau/00-thong-tin-sach.md) |
| **Chương I** | **MỞ ĐẦU VỀ KHOA HỌC TỰ NHIÊN** | **7–27** | **008–028** | |
| Bài 1 | Giới thiệu về Khoa học tự nhiên | 7–10 | 008–011 | [bai-01-gioi-thieu-ve-khoa-hoc-tu-nhien.md](chuong-01/bai-01-gioi-thieu-ve-khoa-hoc-tu-nhien.md) |
| Bài 2 | An toàn trong phòng thực hành | 11–12 | 012–013 | [bai-02-an-toan-trong-phong-thuc-hanh.md](chuong-01/bai-02-an-toan-trong-phong-thuc-hanh.md) |
| Bài 3 | Sử dụng kính lúp | 13–14 | 014–015 | [bai-03-su-dung-kinh-lup.md](chuong-01/bai-03-su-dung-kinh-lup.md) |
| Bài 4 | Sử dụng kính hiển vi quang học | 15–16 | 016–017 | [bai-04-su-dung-kinh-hien-vi-quang-hoc.md](chuong-01/bai-04-su-dung-kinh-hien-vi-quang-hoc.md) |
| Bài 5 | Đo chiều dài | 17–19 | 018–020 | [bai-05-do-chieu-dai.md](chuong-01/bai-05-do-chieu-dai.md) |
| Bài 6 | Đo khối lượng | 20–21 | 021–022 | [bai-06-do-khoi-luong.md](chuong-01/bai-06-do-khoi-luong.md) |
| Bài 7 | Đo thời gian | 22–23 | 023–024 | [bai-07-do-thoi-gian.md](chuong-01/bai-07-do-thoi-gian.md) |
| Bài 8 | Đo nhiệt độ | 24–27 | 025–028 | [bai-08-do-nhiet-do.md](chuong-01/bai-08-do-nhiet-do.md) |
| **Chương II** | **CHẤT QUANH TA** | **28–41** | **029–042** | |
| Bài 9 | Sự đa dạng của chất | 28–29 | 029–030 | [bai-09-su-da-dang-cua-chat.md](chuong-02/bai-09-su-da-dang-cua-chat.md) |
| Bài 10 | Các thể của chất và sự chuyển thể | 30–35 | 031–036 | [bai-10-cac-the-cua-chat-va-su-chuyen-the.md](chuong-02/bai-10-cac-the-cua-chat-va-su-chuyen-the.md) |
| Bài 11 | Oxygen. Không khí | 36–41 | 037–042 | [bai-11-oxygen-khong-khi.md](chuong-02/bai-11-oxygen-khong-khi.md) |
| **Chương III** | **MỘT SỐ VẬT LIỆU, NGUYÊN LIỆU, NHIÊN LIỆU, LƯƠNG THỰC – THỰC PHẨM THÔNG DỤNG** | **42–55** | **043–056** | |
| Bài 12 | Một số vật liệu | 42–45 | 043–046 | [bai-12-mot-so-vat-lieu.md](chuong-03/bai-12-mot-so-vat-lieu.md) |
| Bài 13 | Một số nguyên liệu | 46–49 | 047–050 | [bai-13-mot-so-nguyen-lieu.md](chuong-03/bai-13-mot-so-nguyen-lieu.md) |
| Bài 14 | Một số nhiên liệu | 50–51 | 051–052 | [bai-14-mot-so-nhien-lieu.md](chuong-03/bai-14-mot-so-nhien-lieu.md) |
| Bài 15 | Một số lương thực, thực phẩm | 52–55 | 053–056 | [bai-15-mot-so-luong-thuc-thuc-pham.md](chuong-03/bai-15-mot-so-luong-thuc-thuc-pham.md) |
| **Chương IV** | **HỖN HỢP. TÁCH CHẤT RA KHỎI HỖN HỢP** | **56–63** | **057–064** | |
| Bài 16 | Hỗn hợp các chất | 56–59 | 057–060 | [bai-16-hon-hop-cac-chat.md](chuong-04/bai-16-hon-hop-cac-chat.md) |
| Bài 17 | Tách chất khỏi hỗn hợp | 60–63 | 061–064 | [bai-17-tach-chat-khoi-hon-hop.md](chuong-04/bai-17-tach-chat-khoi-hon-hop.md) |
| **Chương V** | **TẾ BÀO** | **64–74** | **065–075** | |
| Bài 18 | Tế bào – Đơn vị cơ bản của sự sống | 64–66 | 065–067 | [bai-18-te-bao-don-vi-co-ban-cua-su-song.md](chuong-05/bai-18-te-bao-don-vi-co-ban-cua-su-song.md) |
| Bài 19 | Cấu tạo và chức năng các thành phần của tế bào | 67–69 | 068–070 | [bai-19-cau-tao-va-chuc-nang-cac-thanh-phan-cua-te-bao.md](chuong-05/bai-19-cau-tao-va-chuc-nang-cac-thanh-phan-cua-te-bao.md) |
| Bài 20 | Sự lớn lên và sinh sản của tế bào | 70–72 | 071–073 | [bai-20-su-lon-len-va-sinh-san-cua-te-bao.md](chuong-05/bai-20-su-lon-len-va-sinh-san-cua-te-bao.md) |
| Bài 21 | Thực hành: Quan sát và phân biệt một số loại tế bào | 73–74 | 074–075 | [bai-21-thuc-hanh-quan-sat-va-phan-biet-mot-so-loai-te-bao.md](chuong-05/bai-21-thuc-hanh-quan-sat-va-phan-biet-mot-so-loai-te-bao.md) |
| **Chương VI** | **TỪ TẾ BÀO ĐẾN CƠ THỂ** | **75–85** | **076–086** | |
| Bài 22 | Cơ thể sinh vật | 75–78 | 076–079 | [bai-22-co-the-sinh-vat.md](chuong-06/bai-22-co-the-sinh-vat.md) |
| Bài 23 | Tổ chức cơ thể đa bào | 79–82 | 080–083 | [bai-23-to-chuc-co-the-da-bao.md](chuong-06/bai-23-to-chuc-co-the-da-bao.md) |
| Bài 24 | Thực hành: Quan sát và mô tả cơ thể đơn bào, cơ thể đa bào | 83–85 | 084–086 | [bai-24-thuc-hanh-quan-sat-va-mo-ta-co-the-don-bao-co-the-da-bao.md](chuong-06/bai-24-thuc-hanh-quan-sat-va-mo-ta-co-the-don-bao-co-the-da-bao.md) |
| **Chương VII** | **ĐA DẠNG THẾ GIỚI SỐNG** | **86–143** | **087–144** | |
| Bài 25 | Hệ thống phân loại sinh vật | 86–89 | 087–090 | [bai-25-he-thong-phan-loai-sinh-vat.md](chuong-07/bai-25-he-thong-phan-loai-sinh-vat.md) |
| Bài 26 | Khoá lưỡng phân | 90–91 | 091–092 | [bai-26-khoa-luong-phan.md](chuong-07/bai-26-khoa-luong-phan.md) |
| Bài 27 | Vi khuẩn | 92–95 | 093–096 | [bai-27-vi-khuan.md](chuong-07/bai-27-vi-khuan.md) |
| Bài 28 | Thực hành: Làm sữa chua và quan sát vi khuẩn | 96–97 | 097–098 | [bai-28-thuc-hanh-lam-sua-chua-va-quan-sat-vi-khuan.md](chuong-07/bai-28-thuc-hanh-lam-sua-chua-va-quan-sat-vi-khuan.md) |
| Bài 29 | Virus | 98–101 | 099–102 | [bai-29-virus.md](chuong-07/bai-29-virus.md) |
| Bài 30 | Nguyên sinh vật | 102–105 | 103–106 | [bai-30-nguyen-sinh-vat.md](chuong-07/bai-30-nguyen-sinh-vat.md) |
| Bài 31 | Thực hành: Quan sát nguyên sinh vật | 106–107 | 107–108 | [bai-31-thuc-hanh-quan-sat-nguyen-sinh-vat.md](chuong-07/bai-31-thuc-hanh-quan-sat-nguyen-sinh-vat.md) |
| Bài 32 | Nấm | 108–111 | 109–112 | [bai-32-nam.md](chuong-07/bai-32-nam.md) |
| Bài 33 | Thực hành: Quan sát các loại nấm | 112–114 | 113–115 | [bai-33-thuc-hanh-quan-sat-cac-loai-nam.md](chuong-07/bai-33-thuc-hanh-quan-sat-cac-loai-nam.md) |
| Bài 34 | Thực vật | 115–122 | 116–123 | [bai-34-thuc-vat.md](chuong-07/bai-34-thuc-vat.md) |
| Bài 35 | Thực hành: Quan sát và phân biệt một số nhóm thực vật | 123–124 | 124–125 | [bai-35-thuc-hanh-quan-sat-va-phan-biet-mot-so-nhom-thuc-vat.md](chuong-07/bai-35-thuc-hanh-quan-sat-va-phan-biet-mot-so-nhom-thuc-vat.md) |
| Bài 36 | Động vật | 125–132 | 126–133 | [bai-36-dong-vat.md](chuong-07/bai-36-dong-vat.md) |
| Bài 37 | Thực hành: Quan sát và nhận biết một số nhóm động vật ngoài thiên nhiên | 133–134 | 134–135 | [bai-37-thuc-hanh-quan-sat-va-nhan-biet-mot-so-nhom-dong-vat-ngoai-thien-nhien.md](chuong-07/bai-37-thuc-hanh-quan-sat-va-nhan-biet-mot-so-nhom-dong-vat-ngoai-thien-nhien.md) |
| Bài 38 | Đa dạng sinh học | 135–138 | 136–139 | [bai-38-da-dang-sinh-hoc.md](chuong-07/bai-38-da-dang-sinh-hoc.md) |
| Bài 39 | Tìm hiểu sinh vật ngoài thiên nhiên | 139–143 | 140–144 | [bai-39-tim-hieu-sinh-vat-ngoai-thien-nhien.md](chuong-07/bai-39-tim-hieu-sinh-vat-ngoai-thien-nhien.md) |
| **Chương VIII** | **LỰC TRONG ĐỜI SỐNG** | **144–161** | **145–162** | |
| Bài 40 | Lực là gì? | 144–146 | 145–147 | [bai-40-luc-la-gi.md](chuong-08/bai-40-luc-la-gi.md) |
| Bài 41 | Biểu diễn lực | 147–150 | 148–151 | [bai-41-bieu-dien-luc.md](chuong-08/bai-41-bieu-dien-luc.md) |
| Bài 42 | Biến dạng của lò xo | 151–153 | 152–154 | [bai-42-bien-dang-cua-lo-xo.md](chuong-08/bai-42-bien-dang-cua-lo-xo.md) |
| Bài 43 | Trọng lượng, lực hấp dẫn | 154–156 | 155–157 | [bai-43-trong-luong-luc-hap-dan.md](chuong-08/bai-43-trong-luong-luc-hap-dan.md) |
| Bài 44 | Lực ma sát | 157–159 | 158–160 | [bai-44-luc-ma-sat.md](chuong-08/bai-44-luc-ma-sat.md) |
| Bài 45 | Lực cản của nước | 160–161 | 161–162 | [bai-45-luc-can-cua-nuoc.md](chuong-08/bai-45-luc-can-cua-nuoc.md) |
| **Chương IX** | **NĂNG LƯỢNG** | **162–178** | **163–179** | |
| Bài 46 | Năng lượng và sự truyền năng lượng | 162–164 | 163–165 | [bai-46-nang-luong-va-su-truyen-nang-luong.md](chuong-09/bai-46-nang-luong-va-su-truyen-nang-luong.md) |
| Bài 47 | Một số dạng năng lượng | 165–167 | 166–168 | [bai-47-mot-so-dang-nang-luong.md](chuong-09/bai-47-mot-so-dang-nang-luong.md) |
| Bài 48 | Sự chuyển hoá năng lượng | 168–170 | 169–171 | [bai-48-su-chuyen-hoa-nang-luong.md](chuong-09/bai-48-su-chuyen-hoa-nang-luong.md) |
| Bài 49 | Năng lượng hao phí | 171–172 | 172–173 | [bai-49-nang-luong-hao-phi.md](chuong-09/bai-49-nang-luong-hao-phi.md) |
| Bài 50 | Năng lượng tái tạo | 173–175 | 174–176 | [bai-50-nang-luong-tai-tao.md](chuong-09/bai-50-nang-luong-tai-tao.md) |
| Bài 51 | Tiết kiệm năng lượng | 176–178 | 177–179 | [bai-51-tiet-kiem-nang-luong.md](chuong-09/bai-51-tiet-kiem-nang-luong.md) |
| **Chương X** | **TRÁI ĐẤT VÀ BẦU TRỜI** | **179–192** | **180–193** | |
| Bài 52 | Chuyển động nhìn thấy của Mặt Trời. Thiên thể | 179–182 | 180–183 | [bai-52-chuyen-dong-nhin-thay-cua-mat-troi-thien-the.md](chuong-10/bai-52-chuyen-dong-nhin-thay-cua-mat-troi-thien-the.md) |
| Bài 53 | Mặt Trăng | 183–186 | 184–187 | [bai-53-mat-trang.md](chuong-10/bai-53-mat-trang.md) |
| Bài 54 | Hệ Mặt Trời | 187–189 | 188–190 | [bai-54-he-mat-troi.md](chuong-10/bai-54-he-mat-troi.md) |
| Bài 55 | Ngân Hà | 190–192 | 191–193 | [bai-55-ngan-ha.md](chuong-10/bai-55-ngan-ha.md) |
| **Phụ lục** | **Giải thích một số thuật ngữ dùng trong sách & Thông tin xuất bản** | **193–196** | **194–198** | [giai-thich-thuat-ngu.md](phu-luc/giai-thich-thuat-ngu.md) |
