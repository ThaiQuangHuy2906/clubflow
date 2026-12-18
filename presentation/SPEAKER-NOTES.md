# ClubFlow PA#6 Speaker Notes & 30-Second Rehearsal Guide

**Official PA#6 Slides Segment Budget:** ~30 seconds total across 3 English slides (~26.2 to 28.3 seconds estimated spoken delivery, leaving a natural buffer for slide transitions).  
**Important:** Official slides and the exported PDF are strictly in English. The Vietnamese rehearsal guide below is for team practice only and is not embedded in the slides or PDF.

---

## Official English Spoken Script (59 Words)

### Slide 01 — Scope & Product-Owner Decisions (~9–10 seconds · 20 words)

> "ClubFlow runs student club recruitment from publishing to final results across public visitors, three roles, and two Product Owner decisions."

**Visual focus while speaking:** Let the six-stage recruitment journey trace cleanly left to right along the bottom rail while the audience sees the hero statement, the real Applicant Portal screenshot (`A01` Pass / `A02` Fail + owner notices), and the two Product Owner decision columns on the left.

---

### Slide 02 — System Architecture (~8–9 seconds · 19 words)

> "React calls our Express API through same-origin routes, backed by JWT and database authorization, PostgreSQL, and private PDF storage."

**Visual focus while speaking:** Let the crisp request packet glide along the corridor tracks from React through Same-Origin `/api` (no open CORS), Express Auth and Modules, to PostgreSQL and back, while Private CV Storage remains outside regular API calls. Do not click the trace controls during the 30-second pass.

---

### Slide 03 — What Does Not Work Yet (~9–10 seconds · 20 words)

> "Core flows work. Remaining gaps are unsaved preview exit prompts and undecided screening notices, plus out-of-scope withdrawal and server-only linting."

**Visual focus while speaking:** Lead calmly with *"Core flows work."*, point to the two prioritized product gaps on the upper left and the annotated `/executive/schedule` capture on the right, note the two intentional boundaries below, and move directly into the live product demo.

---

## Timing & Pacing Estimate

| Slide | Exact Word Count | Estimated Pace (125–135 WPM, calm) | Target Rehearsal Window |
| --- | ---: | ---: | --- |
| Slide 01 | 20 words | ~8.9 – 9.6 s | 00:00 – 00:10 |
| Slide 02 | 19 words | ~8.4 – 9.1 s | 00:10 – 00:20 |
| Slide 03 | 20 words | ~8.9 – 9.6 s | 00:20 – 00:30 |
| **Total** | **59 words** | **~26.2 – 28.3 s** | **00:00 – 00:30** |

*Estimation note:* Spoken durations above are mathematical estimates derived from exact whitespace word counts at 125–135 WPM (calm, clear academic English delivery), NOT recorded human rehearsal measurements. Confirm actual speaking duration with a live stopwatch read-through before the 29 December 2026 Google Meet session (press `P`, then `T` in Presenter Console to run the built-in 30-second rehearsal timer).

---

## Hướng dẫn luyện nói nhanh (Tiếng Việt — Chỉ dùng để luyện tập, KHÔNG đưa vào Slide/PDF)

1. **Nhịp điệu và nhấn giọng (mục tiêu 26–28 giây, bình tĩnh và rõ ràng):**
   - **Slide 1 (0–10 giây):** Đọc đều nhịp, nhấn nhẹ vào *"student club recruitment"*, *"publishing to final results"*, *"public visitors, three roles"* và *"two Product Owner decisions"*. Bấm `Right` hoặc `Space` ngay sau chữ *"decisions"*.
   - **Slide 2 (10–20 giây):** Nhấn vào *"same-origin routes"*, *"JWT and database authorization"*, *"PostgreSQL"* và *"private PDF storage"*. Gói tin tự di chuyển theo đúng hành lang kết nối, không cần bấm thêm chuột trong 30 giây.
   - **Slide 3 (20–30 giây):** Mở đầu chắc chắn với *"Core flows work."*, nghỉ nửa nhịp rồi đọc gọn 2 product gaps (*"unsaved preview exit prompts and undecided screening notices"*) và 2 intentional boundaries (*"out-of-scope withdrawal and server-only linting"*). Kết thúc gọn trước mốc 30 giây rồi chuyển thẳng sang live demo.
2. **Thao tác trình chiếu trên Google Meet:**
   - Mở trực tiếp `offline/ClubFlow-Presentation-Offline.html` (hoặc chạy `node scripts\serve.mjs` nếu cần cửa sổ Presenter Console `?presenter=1` song song).
   - Nhấn `F` để bật Fullscreen (HUD tự ẩn) trước khi chia sẻ màn hình.
   - Không cần chờ hiệu ứng chạy hết mới chuyển slide: bấm `Right` hoặc `Space` chuyển tức thì và tự động hủy hiệu ứng cũ.
   - Trước buổi báo cáo, mở Presenter Console (`P`), nhấn `T` chạy đồng hồ 30 giây và bấm giờ đọc thật 3–5 lượt để chốt nhịp tự nhiên.
