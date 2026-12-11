# STYLE.md — phong cách "Ricks Clips"

Rút ra từ 3 video mẫu trong `mau/` (Ricks Clips, 19–36 triệu view) bằng rea-video + xem khung hình.
Ảnh tham chiếu: `ref/storyboard_jar.jpg`, `ref/storyboard_railroad.jpg`, `ref/storyboard_japan.jpg`, `ref/contact.jpg`.
Số đo 3 video: 22 / 15 / 20 cảnh; tốc độ đọc trung bình khoảng 3,5 từ/giây, câu kịch tính lên tới 4–5 từ/giây.
Số liệu đo: `rea/<id>/video/*.md`. Lưu ý: rea-video chỉ dựa vào thống kê điểm ảnh nên tự đoán là "quay thật".
Đoán đó sai. Xem khung hình thì thấy rõ đây là nhân vật 2D vẽ tay đặt trên nền 3D.

## 1. Định dạng
- Video dọc 1080×1920, 30 fps, dài khoảng 61–65 giây.
- 15–22 cảnh mỗi video. Trung bình mỗi cảnh dài khoảng 3 giây, ngắn nhất 0,3 giây, dài nhất 6–7 giây
  (cảnh dài thường là cảnh giải thích).

## 2. Hình ảnh
- **Nền:** cảnh 3D hoặc tranh vẽ rất chi tiết và giàu màu: cung điện, nhà ga, hẻm núi, văn phòng.
  Ánh sáng điện ảnh, có giờ vàng hoàng hôn, đêm trăng xanh và đèn đuốc ấm. Có chiều sâu và sương mờ phía xa.
- **Nhân vật:** 2D phẳng, đầu tròn trắng to (rộng khoảng 1/3 khung), viền đen dày, mắt đơn giản,
  thân là khối áo màu, tay chân là nét đen mảnh. Không đổ bóng kiểu 3D. Thân vẽ phẳng, đặt đứng trên nền 3D.
  → Độ tương phản giữa nhân vật đơn giản và nền xịn chính là "chất" của kênh.
- **Nhân vật quay mặt về máy quay**, biểu cảm phóng đại (mắt to khi sợ, giọt mồ hôi, nhe răng).
- **Cảnh không có nhân vật:** chiếm khoảng 15–25% thời lượng. Gồm toàn cảnh 3D đặt bối cảnh hoặc cận cảnh đạo cụ
  (con rồng, quả cầu, ray tàu), thường đi kèm lúc giải thích cơ chế.

## 3. Máy quay
- **Máy quay không bao giờ đứng yên.** Cảnh nào cũng có chuyển động mượt: đẩy vào chậm, trôi ngang, nâng lên hạ xuống.
- Có cảnh bay xuyên không gian rất nhanh, kiểu FPV dọc ray tàu hay lao xuống vực.
- Góc ngang tầm mắt là chính, xen góc thấp khi nhân vật có uy (hoàng đế),
  góc cao hoặc toàn cảnh khi đặt bối cảnh mới.
- Cận mặt nhân vật ở những câu cao trào (biểu cảm phủ gần nửa khung).

## 4. Chuyển cảnh
- Phần lớn là cắt thẳng hoặc hoà hình ngắn 0,2–0,5 giây.
- Chuyển cảnh đặc trưng: **vệt kéo nhoè do chuyển động** (cả khung kéo vệt màu ngang hoặc dọc), lia nhanh có nhoè,
  phóng to, lướt ngang. Thường dùng khi đổi địa điểm hoặc nhảy thời gian ("Weeks later", "That night").
- Rung màn hình 1–3 giây khi có sự kiện mạnh: va chạm, động đất, nổ.

## 5. Phụ đề (rất quan trọng)
- **Mỗi lần hiện 1–2 chữ**, khớp đúng nhịp đọc, đặt ở **giữa khung, khoảng 55% chiều cao**.
- Chữ trắng in đậm, viền đen dày, cỡ khoảng 75–95 px (khoảng 4,5% chiều cao khung). Hiện và tắt cắt thẳng, không hiệu ứng.
- Từ khoá quan trọng có thể đổi màu hoặc thêm hộp nền, kèm âm "ding".
- Thỉnh thoảng có **chữ trang trí** to (X đỏ, "Z Z Z" khi ngủ, số) bật lên rồi tắt trong khoảng 0,1–0,5 giây.

## 6. Âm thanh
- **Lồng tiếng:** người kể chuyện, giọng nam, rất nhanh **3,4–3,8 từ/giây**, lên xuống nhiều, kể như đang buôn chuyện.
  Lời phủ khoảng 60% thời lượng.
- **Nhạc nền:** khoảng 140 BPM, vui và nhẹ, để nhỏ dưới giọng. Nhạc vào sau 5–8 giây đầu và tắt trước khi hết video.
- **Hiệu ứng âm thanh:** khoảng 24 lần mỗi video, đa số là **"ding" hoặc "pop" khi một chữ phụ đề quan trọng hiện**,
  cộng thêm tiếng động theo sự kiện (va chạm, gió, cười).

## 7. Cấu trúc kể chuyện
1. **Mở đầu (0–7 giây):** một câu gây tò mò hoặc một nghịch lý, bắt đầu nói ngay từ khung hình đầu tiên.
2. **Bối cảnh / vấn đề:** ai cũng chế giễu hoặc không tin.
3. **Leo thang:** sự kiện xảy ra, thất bại, bị đuổi đi.
4. **Bước ngoặt:** điều tưởng là trò hề hoá ra đúng.
5. **Giải thích hoặc kết:** cận cảnh cơ chế, câu cuối là "cú chốt" nặng ký, cắt ngay khi đọc xong (không có outro).

## 8. Áp dụng cho dự án "In This Town"
- Nhân vật: dùng bộ 5 nhân vật đã duyệt trong `video/src/characters/`.
- Nền 3D dựng bằng Three.js: toa tàu, nhà ga đêm, đường hầm, cửa lớn, ánh mặt trời xuyên cửa sổ.
- Trái tim trên đầu là chi tiết hình ảnh xuyên suốt, làm cảnh "tim biến mất" như một khoảnh khắc chữ trang trí kèm âm "pop".
- Kịch bản 219 từ đọc ở tốc độ 3,5 từ/giây ≈ 63 giây, vừa khung 61–65 giây.
