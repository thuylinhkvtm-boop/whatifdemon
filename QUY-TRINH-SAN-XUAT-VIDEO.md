# Quy trình sản xuất video bằng code (từ video "6 phong cách video 3D viral")

> **Chuẩn triển khai hiện hành:** [QUY-TAC-TRIEN-KHAI-VIDEO.md](QUY-TAC-TRIEN-KHAI-VIDEO.md) được rút ra từ bản nháp WHAT IF EP001 V2.1. Khi hai file nói khác nhau thì làm theo file đó.
> File này là phần nền tảng: nguồn học, các skill, cấu trúc thư mục.
> Mục "Giọng đọc" bên dưới ghi lại cách làm ở V1. Từ V2.1 làm theo mục 3 của file quy tắc: VoiceStudio, mỗi câu một file, kiểm bằng Whisper.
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
phan-tich/     STYLE.md + ref/ (ảnh tham chiếu) do rea-video/watch tạo
kich-ban/      kịch bản và phân cảnh (shot-director)
video/         dự án Remotion + Three.js (src/scenes/ = từng cảnh)
out/           file xuất: demo.mp4, ảnh chụp khung hình
```

Lệnh (chạy trong `video/`):
- Xem trước: `npm run dev` (mở Remotion Studio)
- Xuất MP4: `npx remotion render Demo ../out/demo.mp4 --gl=angle`
- Chụp 1 khung hình để soi lỗi: `npx remotion still Demo ../out/f.png --frame=120 --gl=angle`

Quy tắc Remotion cho 3D: mọi chuyển động phải chạy theo `useCurrentFrame()`, không dùng `useFrame()`, nếu không video xuất ra sẽ bị nháy.

## 6 phong cách trong video

Người que 2D trên nền 3D · Phim tài liệu kiểu Vox/Netflix (đồ họa chuyển động) · Giải thích kiến thức bằng khối 3D pixel
(cắt cảnh theo nhịp trống) · Kể chuyện thị trấn kiểu Roblox · 3D tả thực kiểu Zack D. Films · Phim tài liệu 3D dài, điện ảnh, tông tối kiểu Fern

## Giọng đọc (VieNeu-TTS v3 Turbo, chạy CPU)

- Môi trường: `tts/.venv` (đã `pip install vieneu`, model tự tải lần đầu từ Hugging Face).
- Thử giọng: `tts/.venv/Scripts/python tts/voices_test.py "Hải Đăng,Thiện Minh"` → `tts/samples/`; chấm điểm bằng `python tts/score_voices.py` (Whisper nghe lại, tốc độ, độ trầm).
- Tạo giọng cho kịch bản (mỗi dòng đánh số `1. ...` thành một file):
  `tts/.venv/Scripts/python tts/make_voice.py kich-ban/what-if-tanjiro-hoa-quy.md video/public/voice/whatif "Hải Đăng"`
- Canh phụ đề theo tiếng: `python tts/align.py kich-ban/what-if-tanjiro-hoa-quy.md video/public/voice/whatif video/src/whatif/timing.json`
- Render demo: `cd video && npx remotion render WhatIfDemo ../out/whatif-demo.mp4 --gl=angle`
- Phụ đề tiếng Việt dùng font Segoe UI Black (Arial Black thiếu dấu tiếng Việt).

### Bản tiếng Anh

- Kịch bản: `kich-ban/what-if-tanjiro-demon-en.md`. Giọng **Adam** (Whisper nhận là tiếng Anh 98,8%, trầm ~90 Hz), tăng nhịp 1.15×:
  `tts/.venv/Scripts/python tts/make_voice.py kich-ban/what-if-tanjiro-demon-en.md video/public/voice/whatif-en Adam 1.15`
- Thử/chấm giọng tiếng Anh: `voices_test.py "" en` rồi `python tts/score_voices.py en`.
- Canh phụ đề: `python tts/align.py kich-ban/what-if-tanjiro-demon-en.md video/public/voice/whatif-en video/src/whatif/timing-en.json en`
- Render: `cd video && npx remotion render WhatIfDemoEN ../out/whatif-demo-en.mp4 --gl=angle`
