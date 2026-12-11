# Quy trình sản xuất video bằng code (từ video "6 phong cách video 3D viral")

> **Chuẩn triển khai hiện hành:** [QUY-TAC-TRIEN-KHAI-VIDEO.md](QUY-TAC-TRIEN-KHAI-VIDEO.md) được rút ra từ bản nháp WHAT IF EP001 V2.1. Khi hai file nói khác nhau thì làm theo file đó.
> File này là phần nền tảng: nguồn học, các skill, cấu trúc thư mục.
> Bản nháp Tanjiro V2.1 (composition `WhatIfV2`) là benchmark cho mọi tập.
> Lệnh render hiện hành là `python scripts/render_v2.py`, không gọi `npx remotion render` trực tiếp.

Nguồn: https://www.youtube.com/watch?v=nkjOl_9gSwQ
Prompt phân tích ngược của tác giả: https://docs.google.com/document/d/1dRhocnIHKNUrepNwupXimFHLsfar21r3-NEz_mQRQSQ/edit

## 5 skill đã cài (trong `~/.claude/skills/`)

| # | Skill | Vai trò |
|---|---|---|
| 1 | `threejs-*` (13 skill) | Dựng cảnh 3D: ánh sáng, camera, vật liệu, hậu kỳ |
| 2 | `watch` | Xem video mẫu theo từng khung hình + transcript |
| 3 | `rea-video` | Phân tích ngược video: từng cú máy, ánh sáng, nhịp dựng, âm thanh |
| 4 | `shot-director` (+ `still-to-film`) | Ngôn ngữ máy quay điện ảnh |
| 5 | `webapp-testing` | Mở bản dựng bằng Playwright, chụp khung hình, soi lỗi |

## Công thức 3 bước

1. **Lấy mẫu**: tải 2–3 video tiêu biểu nhất của kênh muốn học (không 1, không 20).
2. **Phân tích ngược**: tạo thư mục dự án riêng, đưa video mẫu vào cùng prompt phân tích ngược
   → AI dùng `watch` + `rea-video` để viết **file hướng dẫn phong cách** (kịch bản, góc máy, ánh sáng,
   nhịp chuyển cảnh, bảng màu) và **thư mục ảnh tham chiếu**.
3. **Dựng demo ngắn**: mở phiên mới, đưa file hướng dẫn và ảnh tham chiếu vào, yêu cầu làm một demo **8–20 giây**.
   Sửa từng điểm bằng một câu ngắn, rồi mới kéo dài.

## Mẹo

- Luôn làm demo ngắn trước ("nếm nước lèo trước khi bưng ra mâm").
- Cảnh 3D tả thực (kiểu Zack D. Films): đừng bắt AI tự nặn người bằng Three.js thuần. Cho nó tải
  tài nguyên miễn phí bản quyền: HDRI (ánh sáng môi trường), vật liệu PBR, mô hình người đã gắn xương.
- **Trợ lý soi lỗi**: dùng `webapp-testing` mở bản dựng, soi từng khung hình (vật thể xuyên nhau, tỷ lệ sai,
  tay lơ lửng, chữ bị đè, hình đen), viết danh sách lỗi rồi bắt bên dựng cảnh sửa.
- Chạy lâu thì hỏi thẳng AI cách tăng tốc: tách mẫu dựng sẵn, chạy nháp ở độ phân giải thấp, chốt rồi mới xuất bản nét.
- Nhân vật đứng đơ thì chỉ cần một câu: "cho nhân vật cử động nhiều hơn".
- Chọn một phong cách và đào sâu, đừng chạy nhiều dự án song song.

## Cấu trúc dự án

```
mau/           video mẫu của kênh muốn học (bỏ vào đây)
phan-tich/     STYLE.md do rea-video/watch tạo
kich-ban/      kịch bản và phân cảnh (shot-director)
video/         dự án Remotion + Three.js (src/whatif/v2/ = tập V2.1, mỗi sequence một file sNN.tsx)
deliverables/  báo cáo QA, phụ đề, giọng đọc của từng bản (v2.1 = benchmark)
out/           file xuất (không đưa lên Git)
```

Lệnh (chạy trong `video/`):
- Xem trước: `npm run dev` (mở Remotion Studio)
- Render nháp 540p toàn tập V2.1: `python scripts/render_v2.py render ../out/v21 --draft`
- Chụp nhiều khung hình để soi lỗi: `node scripts/frames.mjs WhatIfV2 ../out/frames.png 0.25 120 480 900`
- Dải khung hình nhanh: `sh scripts/strip.sh WhatIfV2 ../out/strip.png 120 480 900`

Quy tắc Remotion cho 3D: mọi chuyển động phải chạy theo `useCurrentFrame()`, không dùng `useFrame()`, nếu không video xuất ra sẽ bị nháy.

## 6 phong cách trong video

Người que 2D trên nền 3D · Phim tài liệu kiểu Vox/Netflix (đồ họa chuyển động) · Giải thích kiến thức bằng khối 3D pixel
(cắt cảnh theo nhịp trống) · Kể chuyện thị trấn kiểu Roblox · 3D tả thực kiểu Zack D. Films · Phim tài liệu 3D dài, điện ảnh, tông tối kiểu Fern

## Giọng đọc (chuẩn V2.1)

- Làm theo mục 3 của [QUY-TAC-TRIEN-KHAI-VIDEO.md](QUY-TAC-TRIEN-KHAI-VIDEO.md): mỗi câu một file, kiểm bằng Whisper.
- Kịch bản V2.1 (Script V3, tiếng Anh): `deliverables/v2/script_v3_en.txt`, bản đánh số `tts/script_v3_en_numbered.md`.
- Tạo giọng voice 13 (VoiceStudio): `python tts/make_v13.py [số dòng...]`. Dự phòng Joel qua Vibi: `python tts/make_joel.py`.
- Canh chữ: `python tts/align.py tts/script_v3_en_numbered.md video/public/voice/v13 video/src/whatif/timing_v13.json en`
- Thử và chấm giọng mới: `tts/voices_test.py`, `tts/voice_samples_v2.py`, `tts/clone_test.py`, `tts/score_voices.py`. Giọng tiếng Việt: `tts/make_voice.py` (VieNeu-TTS v3 Turbo).
- Tiếng động tự tổng hợp: `python video/scripts/make_sfx_v2.py`, `make_sfx_episode.py`, `make_sfx_train.py`.
