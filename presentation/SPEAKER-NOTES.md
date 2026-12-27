# ClubFlow PA#6 Speaker Notes & 30-Second Rehearsal Guide

**Official PA#6 Slides Segment Budget:** ~35 to 40 seconds total across 4 English slides (3 core slides + optional workflow slide explicitly allowed by the PA#6 assignment).  
**Important:** Official slides and the exported PDF are strictly in English. The Vietnamese rehearsal guide below is for team practice only and is not embedded in the slides or PDF.

---

## Official English Spoken Script (81 Words)

### Slide 01 — Scope & Product-Owner Decisions (~9–10 seconds · 20 words)

> "ClubFlow runs student club recruitment from publishing to final results across public visitors, three roles, and two Product Owner decisions."

**Visual focus while speaking:** Let the four-stage `F1–F11` recruitment flow animate left to right while the audience sees the single-line value statement, four user views, and both Product Owner decisions clearly below.

---

### Slide 02 — System Architecture (~8–9 seconds · 19 words)

> "React calls our Express API through same-origin routes, backed by JWT and database authorization, PostgreSQL, and private PDF storage."

**Visual focus while speaking:** Let the crisp request packet glide along the corridor tracks from React through Same-Origin `/api` (no open CORS), Express Auth and Modules, to PostgreSQL and back, while Private CV Storage remains outside regular API calls. Do not click the trace controls during the 30-second pass.

---

### Slide 03 — What Does Not Work Yet (~9–10 seconds · 20 words)

> "Core flows work. Remaining gaps are unsaved preview exit prompts and undecided screening notices, plus out-of-scope withdrawal and server-only linting."

**Visual focus while speaking:** Lead calmly with *"Core flows work."*, gesture to the two Product Gaps on the left and the two Intentional Boundaries on the right, then advance cleanly to Slide 04.

---

### Slide 04 — Our LLM Workflow (~9–10 seconds · 21 words)

> "Our LLM workflow pairs scoped briefs and automated CI gates with evolving project rules, human merges, and Tool: none team decisions."

**Visual focus while speaking:** Let the five-step change flow animate across the top (`Scoped Brief` to `Audit Log`), highlight the three safety pillars below (`Gates`, `Rules`, `Humans`), then transition straight into the live demo.

---

## Timing & Pacing Estimate

| Slide | Exact Word Count | Estimated Pace (125–135 WPM, calm) | Target Rehearsal Window |
| --- | ---: | ---: | --- |
| Slide 01 | 20 words | ~8.9 – 9.6 s | 00:00 – 00:10 |
| Slide 02 | 19 words | ~8.4 – 9.1 s | 00:10 – 00:20 |
| Slide 03 | 20 words | ~8.9 – 9.6 s | 00:20 – 00:30 |
| Slide 04 | 22 words | ~9.8 – 10.6 s | 00:30 – 00:40 |
| **Total** | **81 words** | **~36.0 – 38.9 s** | **00:00 – 00:40** |

*Estimation note:* Spoken durations above are mathematical estimates derived from exact whitespace word counts at 125–135 WPM (calm, clear academic English delivery), NOT recorded human rehearsal measurements. Confirm actual speaking duration with a live stopwatch read-through before the 29 December 2026 Google Meet session (press `P`, then `T` in Presenter Console to run the built-in 30-second rehearsal timer).

---

## Hướng dẫn luyện nói nhanh (Tiếng Việt — Chỉ dùng để luyện tập, KHÔNG đưa vào Slide/PDF)

1. **Nhịp điệu và nhấn giọng (mục tiêu 26–28 giây, bình tĩnh và rõ ràng):**
   - **Slide 1 (0–10 giây):** Đọc đều nhịp, nhấn nhẹ vào *"student club recruitment"*, *"publishing to final results"*, *"public visitors, three roles"* và *"two Product Owner decisions"*. Bấm `Right` hoặc `Space` ngay sau chữ *"decisions"*.
   - **Slide 2 (10–20 giây):** Nhấn vào *"same-origin routes"*, *"JWT and database authorization"*, *"PostgreSQL"* và *"private PDF storage"*. Gói tin tự di chuyển theo đúng hành lang kết nối, không cần bấm thêm chuột trong 30 giây.
   - **Slide 3 (20–30 giây):** Mở đầu chắc chắn với *"Core flows work."*, nghỉ nửa nhịp rồi đọc gọn 2 product gaps (*"unsaved preview exit prompts and undecided screening notices"*) và 2 intentional boundaries (*"out-of-scope withdrawal and server-only linting"*), rồi bấm chuyển sang Slide 4.
   - **Slide 4 (30–40 giây):** Đọc đều nhịp nhấn vào *"brief-first diffs"*, *"green CI gates"*, *"evolving AGENTS.md rules"*, *"human merges"* và *"Tool: none team decisions"*, sau đó chuyển thẳng sang live demo.
2. **Thao tác trình chiếu trên Google Meet:**
   - Mở trực tiếp `offline/ClubFlow-Presentation-Offline.html` (hoặc chạy `node scripts\serve.mjs` nếu cần cửa sổ Presenter Console `?presenter=1` song song).
   - Nhấn `F` để bật Fullscreen (HUD tự ẩn) trước khi chia sẻ màn hình.
   - Không cần chờ hiệu ứng chạy hết mới chuyển slide: bấm `Right` hoặc `Space` chuyển tức thì và tự động hủy hiệu ứng cũ.
   - Trước buổi báo cáo, mở Presenter Console (`P`), nhấn `T` chạy đồng hồ 30 giây và bấm giờ đọc thật 3–5 lượt để chốt nhịp tự nhiên.
