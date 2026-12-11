# QUY TẮC TRIỂN KHAI VIDEO (rút ra từ bản nháp WHAT IF EP001 V2.1)

Đây là chuẩn cho mọi video sau của dự án. Các mục bên dưới là những thứ đã làm nên bản nháp V2.1
(`out/v21/whatif-episode-v2.1-DRAFT-540p.mp4`, 59,7 s, −14,1 LUFS, true peak −1,4 dBTP, đạt đủ 11 mốc kiểm tra xem không tiếng).

- **Thứ tự ưu tiên:** chỉ đạo mới nhất của Khầy (chủ kênh) → brief của tập → file này → [phan-tich/STYLE.md](phan-tich/STYLE.md) → [QUY-TRINH-SAN-XUAT-VIDEO.md](QUY-TRINH-SAN-XUAT-VIDEO.md).
- **Mã tham chiếu:** `video/src/whatif/v2/` (kit2, s12, s34, s5, s678, Episode2) và `video/scripts/render_v2.py`.
- **Thư viện động tác:** [deliverables/v2.1/ANIMATION_REGISTRY.md](deliverables/v2.1/ANIMATION_REGISTRY.md).

---

## 1. Quy trình bắt buộc

1. **Brief → kịch bản đánh số câu.** Mỗi câu VO là một dòng `NN. ...`. Giữ nguyên văn kịch bản đã duyệt. Câu nào sai hoặc dễ hiểu lầm thì ghi ra để Khầy quyết, không tự sửa.
2. **Giọng đọc trước, hình sau.** Tạo VO từng câu → kiểm bằng Whisper → canh thời gian từng chữ (`timing_*.json`). Hình được dựng theo tiếng, không làm ngược lại.
3. **Shot list theo câu.** Mỗi câu VO có một hành động chính. Mỗi hành động gắn với một **chữ neo** (anchor word) trong câu đó.
4. **Dựng từng sequence** (mỗi sequence khoảng 1–3 câu VO, dài 4–30 s), mỗi sequence một file `sNN.tsx`.
5. **Soi khung hình từng sequence** (render still hoặc contact strip) trước khi render cả tập.
6. **Render nháp 540×960 (`--draft`) toàn tập → QA đầy đủ → báo cáo → gửi Khầy duyệt.**
7. **Chỉ render bản final 1080×1920 sau khi Khầy duyệt.** Không bao giờ tự đăng video.
8. **Nâng cấp, không làm lại từ đầu.** Bản sửa (V2 → V2.1) chỉnh trên nguồn cũ. Trước khi sửa phải sao lưu nguyên bản trước vào `backup/<phiên bản>-src/`, gồm nguồn, scripts và MP4 nháp.

## 2. Kịch bản & nhịp thoại

- Dài khoảng 60 s. Câu đầu tiên vang lên ngay ở khung 0 và phải là một câu hỏi hoặc nghịch lý ("What if…?").
- Mỗi câu 2–6 s. Cứ 1–3 s phải có một thông tin hình mới.
- Giữa các câu được phép nghỉ khoảng 0,3–1 s. **Khoảng nghỉ phải có hành động lấp vào**, không để khung hình đứng.
- Câu cuối là cú chốt. **Cắt đen ngay trên chữ cuối** (V2.1 cắt trên "him"). Phần đen còn lại sau khi VO tắt tối đa khoảng 0,3 s, không có outro.
- Từ khoá câu chuyện (tên quỷ, chiêu thức, "sun", "curse"…) đưa vào danh sách `HOT` để phụ đề tô vàng.

## 3. Giọng đọc

> Từ EP002 vòng 3, quy tắc giọng đọc mới ở **mục 16** thay cho phần công cụ bên dưới (ElevenLabs v4 + audio tags, áp dụng cho mọi cảnh).

- **Mỗi câu một file** `LNN.wav`, và **tạo từng câu một**. OmniVoice cắt cụt khi gặp đoạn dài.
- **Kiểm Whisper:** điểm khớp chữ phải ≥ 0,9. Câu dưới ngưỡng thì tạo lại với seed khác, tối đa 8 lần, và giữ lần có điểm cao nhất. Tên riêng (Tanjiro, Muzan…) phải **nghe bằng tai** thêm một lần.
- **Hậu kỳ từng câu:** cắt im lặng hai đầu (chừa 30 ms đầu, 80 ms cuối) → `loudnorm I=-18:TP=-2` → 48 kHz mono.
- **Ghi log** cho mỗi câu: voice id, tên giọng, seed, tốc độ, điểm Whisper, câu Whisper nghe được, thời lượng. Mẫu: [deliverables/v2.1/voice_v13_log.json](deliverables/v2.1/voice_v13_log.json).
- **Không tăng tốc VO để nhét cho vừa hình.** Giọng đổi làm thời lượng đổi thì dời điểm bắt đầu của từng câu (`L3`, `L5`…) sao cho chữ neo vẫn rơi đúng hành động.
- **Canh chữ:** `tts/align.py` (faster-whisper medium) phải khớp 100 % mọi câu trước khi dựng.
- **Công cụ và giọng hiện có:**
  - VoiceStudio CLI `%LOCALAPPDATA%\Programs\VoiceStudio\resources\cli\voicestudio.exe`, mẫu script `tts/make_v13.py`. Giọng EP001: `2f2070d9` "HM Young Very High", tốc độ 1,08.
  - Giọng **Fen** (`29e116b8`) đã được Khầy chọn cho lối kể nhanh kiểu TikTok. Đọc tiếng Anh với `--seed 7 --speed 1.1 --language English`.
  - Vibi/ElevenLabs (Joel) còn giữ làm dự phòng: khoá nằm trong `tts/.vibi_key`, không in ra, đưa vào curl qua stdin.
- **Giấy phép:** trọng số OmniVoice là CC-BY-NC. Phải báo Khầy trước khi dùng cho kênh có kiếm tiền.

## 4. Đồng bộ hình – tiếng (quy tắc cốt lõi)

- **Đơn vị thời gian:** mỗi sequence có đồng hồ riêng tính bằng **beat = 1/30 s** (`useBeat()`, `B = 30`). Mọi chuyển động là hàm thuần của beat, không có state.
- **Neo mọi hành động vào chữ:** `cue(n, "word", L)` trả về beat của chữ đó trong câu n, với câu n bắt đầu ở beat `L` của sequence. Ví dụ:
  - `HIT = cue(5,"through",L5)`: đấm xuyên đúng chữ "through".
  - Cú chém rơi vào "sliced", vụ bùng nổ rơi vào "Blood", lao tới rơi vào "hunting".
- **Lấy đà nằm trước chữ neo:** đòn trúng ở đúng chữ neo, phần lấy đà bắt đầu khoảng 6–12 beat trước đó.
- **Tiếng động đặt theo hằng số hành động** (`{at: HIT, file: "hit"}`), không gõ số beat bằng tay.
- **Thời gian VO tuyệt đối** được tính từ `seqStart + offset` trong `Episode2.SEQS`. Phụ đề, ducking và file SRT đều lấy từ cùng nguồn đó, nên chỉ có một nguồn sự thật.

## 5. Diễn xuất nhân vật

- **Mỗi động tác đủ 3 nhịp:** lấy đà → ra đòn → hồi về. Không đòn nào bắt đầu từ tư thế đứng yên.
  - Lấy đà: dồn trọng tâm về chân sau, xoắn thân, hạ hông.
  - Hồi về: theo quán tính, rồi trở lại thế thủ (`AK_STANCE`, `TJ_STANCE`).
- **Thứ tự cơ thể:** mắt và đầu đi trước, rồi đến thân, cuối cùng là tay và vũ khí. Phản ứng thì nhìn trước, động sau (Akaza "notices, eyes first").
- **Hit-stop:** 3 beat khung đứng (`STOP = 3`), kèm 3 beat ảnh âm bản (`impactFilter`). Sau đó văng ra theo hướng lực.
- **Chân không trượt:**
  - Đi và chạy dùng `gait()`: chân đặt cố định trên nền, chu kỳ khoảng 9 beat khi chạy, `duty` khoảng 0,36.
  - Bước đơn dùng `step()`.
  - Bay, nhảy, văng dùng `shift()`. Hàm này dời cả hình nhưng giữ bóng tiếp đất nằm trên sàn.
- **Tư thế bất đối xứng.** Biểu cảm phóng đại (mắt mở to, há miệng hét) ở các nhịp cao trào.
- Khi có tư thế mới, thêm vào `poses2.ts` **và** đăng ký trong `video/src/anim/library.ts` (46 mục, 7 nhóm). Tập sau lấy lại từ thư viện, không vẽ lại.
- **Biến đổi phải có tiến trình nhìn thấy được**, không bật/tắt một cái. Ví dụ:
  - vết thương liền: lỗ thu nhỏ → đường khâu sáng → ánh sáng tắt dần;
  - lời nguyền: vệt đỏ bay đi → sợi chỉ quấn vào → vết nứt lan ra → sợi chỉ mỏng dần → đứt.

## 6. Dàn dựng chiến đấu

- **Đòn nào cũng có nhân → quả rõ ràng.** Đỡ được, bị trúng, hoặc phá được thế đỡ, và hậu quả hiện ngay trên hình (văng, nứt, toa tàu móp).
- **Mỗi phe một kiểu đánh riêng.** EP001: Akaza lao vào đấm; Tanjiro đỡ, né, phản đòn, hồi phục.
- **Bước ngoặt phải đổi kết quả.** Trước khi thức tỉnh thì bị áp đảo; sau khi thức tỉnh thì chém xuyên thế đỡ và vết thương không lành.
- **Giữ hướng màn hình:** mỗi phe giữ một bên khung cho đến khi có cú đánh làm đổi vị trí. Toàn trận diễn trên **một sân khấu** liên tục.
- **Rút lui phải có lý do nhìn thấy được.** Ví dụ ánh nắng lan trên mặt đất, chạm chân thì bỏ chạy. Bên đuổi theo dừng lại ở mép, có lý do.

## 7. Camera

- **Giới hạn của rig:** nhân vật là hình 2D phẳng trên mặt phẳng z. Máy quay **phải lệch không quá khoảng 25°** so với hướng nhìn thẳng vào nhân vật. Không quay ngang mép hoặc sau lưng.
- **Khung 9:16 rất hẹp ngang** (fov 50 chỉ khoảng 29° ngang). Muốn đặt hai nhân vật cùng khung thì lùi máy, dời z, hoặc đẩy một nhân vật ra sau (z âm).
- **Máy không bao giờ đứng yên:** luôn có đẩy vào, trôi, `camTo`/`lookTo` hoặc `brake` (lao nhanh rồi hãm trong N beat).
- **Mỗi tập phải có đủ các cú máy:** toàn cảnh (establishing) · trung cảnh · cận · đặc tả (mắt, tay, vết thương) · máy chạy theo lúc lao tới · góc thấp cho nhân vật có uy · orbit (`orbit()`) cho khoảnh khắc anh hùng · góc qua vai.
- **Góc qua vai (OTS) và lao tới:** dựng máy **dọc đường nối hai nhân vật** (`behind(d, y, side)`), không đặt sau lưng thật.
- **Rung:** `shakeAfter([[beat, biên độ]])`, tắt dần theo e^(−t/4). Chỉ rung khi có va chạm.
- **Máy không được đi xuyên vật thể** (thân cây, toa tàu), trừ khi cố ý dùng làm wipe, và wipe ngắn khoảng ≤ 0,3 s.
- **Soi từng cú máy:** nhân vật không bị lọt ra ngoài khung, phụ đề không đè lên mặt, không lộ mép set.

## 8. VFX, ánh sáng, màu

- **Hậu kỳ chuẩn** (`Stage` / `Post`): bloom 1,0 (ngưỡng 0,92), vignette 0,5, saturation +0,12.
- **Va chạm** dùng `ImpactBurst` + `Shockwave` + `Flash` (màu ấm). Kèm `Debris`/`Dust` **bay theo hướng lực**, có màu của vật bị phá (mảnh vải áo xanh đen, gỗ, đá).
- **Lao tới:** bụi bốc lên ở chân đạp và dọc đường lao, `SpeedLines` theo phương ngang, bóng mờ (afterimage), `Trail` theo lưỡi kiếm, bắt đầu từ lúc rút kiếm.
- **Sức mạnh:** năng lượng chạy dọc cơ thể (`FlameAlong` từ ngực xuống tay rồi tới kiếm), `Aura`, `GroundCracks` phát sáng.
- **Ánh sáng động:** pointLight màu theo sức mạnh (đỏ máu ↔ cam mặt trời) chiếu lên cả bối cảnh. Ánh sáng là một phần của câu chuyện, ví dụ mép nắng lan trên mặt đất.
- **Không gore tả thực:** tay đứt là mỏm cụt kiểu hoạt hình; tro (`Ash`) thay cho máu.

## 9. Phụ đề

- Font Segoe UI Black, 96 px (ở 1080p), chữ trắng, viền đen (paint-order stroke), có hiệu ứng nảy (pop) nhẹ.
- **Tối đa 3 chữ** mỗi lần hiện, ngắt khi gặp dấu câu. Từ trong danh sách `HOT` tô vàng `#ffd23a`.
- **Vị trí:** top 64 %, nằm trong vùng an toàn của Shorts, tránh dải giao diện ở đáy. Không đè lên mặt nhân vật; nếu đè thì sửa cú máy, không dời phụ đề.
- Thời gian lấy từ word timestamps của VO thật. Xuất kèm `captions_en.srt`.

## 10. Âm thanh

> Áp dụng cho EP001. Từ EP002, nhạc nền và cách cân mix theo **mục 16**.

- **Không có nhạc nền** (đã khoá). Mix gồm VO + SFX + nền môi trường (ambience).
- **SFX tự tổng hợp** (`video/scripts/make_sfx_v2.py` → `public/sfx`, 48 kHz). Mỗi sequence có một danh sách `Sx_SFX`, mỗi tiếng đặt theo hằng số hành động của nó.
- **Ambience** lặp lại theo từng sequence (`wind_loop`, `forest_loop`, `room_loop`, âm lượng 0,25–0,5), fade vào và ra 6 beat, **tự hạ còn 50 % khi có VO**.
- **Âm lượng gợi ý:** đòn chính (hit/boom) 0,7–0,9; whoosh 0,5–0,6; bước chân 0,3; nền 0,3–0,45.
  Nhiều tiếng trùng một beat thì giảm từng tiếng, vì mix thô **không được vượt 0 dBFS**.
- **Master:** loudnorm 2 lượt, I = −14 LUFS, TP = −2. Sau AAC sẽ ra khoảng −1,4 dBTP, **phải ≤ −1 dBTP**.

## 11. Kỹ thuật dựng (Remotion + Three.js)

- Remotion 4 + `@remotion/three`. Chuyển động lấy từ `useBeat()` hoặc `useCurrentFrame()`. **Cấm `useFrame()`**, vì sẽ nháy khi xuất.
- Mỗi sequence export các hằng số `Sx_LEN`, `Sx_SFX`, các offset VO `Lx`, và component `Seqxx`. `Episode2.SEQS` ghép chúng lại; `render_v2.py` đọc `Sx_LEN` từ mã.
- **Phần tử DOM của Remotion** (`Flash`, `Black`, `SpeedLines`, phụ đề) **phải nằm ngoài `<Stage>`**, nếu không sẽ gặp lỗi R3F "Div is not part of the THREE namespace".
- **Pose dùng khoá thời gian:** `animate(frame, base, [{f, pose, ease}])`. Thời điểm của khoá lấy từ hằng số `cue`, không dùng số tự đặt.
- Hiệu ứng ngẫu nhiên phải tất định: dùng `rnd(i, k)` hoặc `noise(seed)`, không dùng `Math.random()`.

## 12. Render

- **Lệnh** (chạy trong `video/`):
  - `python scripts/render_v2.py render <dir> --draft`: bản nháp 540×960.
  - `python scripts/render_v2.py render <dir>`: bản final 1080×1920.
  - `python scripts/render_v2.py master <dir> <file.mp4>`: ghép hình và tiếng.
- **Render từng sequence:**
  - GPU `--gl=angle`; thử lại 1 lần, sau đó mới chuyển sang SwiftShader (`swangle`). **Báo cáo phải ghi số lần phải dùng fallback** (V2.1: 0).
  - Ảnh JPEG chất lượng 95 → x264 veryfast CRF 18, `--concurrency=1`.
  - `fingerprint` là hash nội dung của từng sequence. Chỉ sequence có thay đổi mới bị render lại.
  - Đếm frame bằng ffprobe phải khớp với `Sx_LEN` trước khi ghép.
- **Master:** H.264 High CRF 16 preset slow, yuv420p, AAC 320 kbps 48 kHz, `+faststart`.
- **fps:** mặc định 30. Engine chạy theo thời gian nên có thể render **60 fps thật** (chỉ đổi fps của composition, thời gian render gấp khoảng 2 lần). **Cấm nội suy từ 30 lên 60 rồi báo là 60 thật.**
- Ambient occlusion (GTAO) dự định chỉ bật cho bản final 1080. Hiện **chưa có trong mã**, nên muốn dùng phải thêm vào `Post` và kiểm tra lại trước.

## 13. QA (bắt buộc trước khi gửi duyệt)

- **Kỹ thuật** (đo, không ước lượng):
  - số frame, thời lượng, độ phân giải, fps CFR;
  - LUFS, true peak, sample peak (ebur128);
  - số lần render phải dùng fallback.
- **Hình:**
  - nhân vật nhất quán qua các cảnh;
  - không trượt chân;
  - không xuyên vật;
  - không lọt khung;
  - phụ đề không đè mặt;
  - hướng màn hình giữ nhất quán;
  - lực và phản lực đọc được;
  - biến đổi có tiến trình.
- **Tiếng:**
  - VO đủ chữ (Whisper 100 %), tên riêng nghe bằng tai;
  - SFX khớp hành động: liệt kê mốc thời gian của từng tiếng chính;
  - không clip, không có gì đè lên VO.
- **Xem không tiếng (silent viewing test):** liệt kê từng mốc câu chuyện (EP001 có 11 mốc), mỗi mốc ghi rõ "nhìn thấy gì, ở giây nào". Dùng contact strip khoảng 50 khung (`video/scripts/strip.sh`) cộng thêm ảnh các khung then chốt.
- **Xem trên điện thoại:** đọc được phụ đề ở cỡ màn hình điện thoại, khoảnh khắc chính lấp đầy khung.
- **Tự chấm điểm, mục tiêu ≥ 90/100**, mỗi điểm phải có dẫn chứng bằng mốc thời gian:
  hook & nhịp 15 · diễn xuất 20 · camera 15 · chiến đấu 15 · VFX & bối cảnh 15 · kể bằng hình 10 · VO & âm thanh 10.
  Ghi trung thực: V2.1 tự chấm 86, chưa đạt 90 thì phải ghi rõ là chưa đạt.

## 14. Bàn giao

- **Thư mục `deliverables/<phiên bản>/`:**
  - `REVISION_REPORT` (mỗi thay đổi kèm mốc thời gian và bằng chứng);
  - `QA_REPORT`;
  - `ANIMATION_REGISTRY`;
  - `captions_en.srt`;
  - VO ghép (`voiceover_*.wav`);
  - log giọng.
- **File video:** `whatif-episode-<phiên bản>-DRAFT-540p.mp4` và, sau khi được duyệt, `...-FINAL.mp4`.
- Báo cáo phải ghi đúng trạng thái: nháp / chờ duyệt / đã duyệt. Ghi rõ phần chưa làm và các giới hạn của bản này.
- **Gửi file cho Khầy rồi hỏi duyệt.** Không render bản final và không đăng khi chưa có câu trả lời.

## 15. Lỗi đã gặp → cách tránh

| Lỗi | Cách tránh |
|---|---|
| Máy quay ngang mép rig phẳng, nhân vật thành một vạch mỏng | Giữ máy ≤ 25° so với hướng nhìn thẳng; dựng OTS dọc đường nối hai nhân vật |
| Nhân vật lọt khung sau khi bị văng | Mỗi pha văng phải có cú máy đi theo hoặc khung lại ở điểm rơi |
| Thân cây che kín khung khoảng 0,4 s | Rút ngắn sequence để vật cản chỉ còn là wipe ≤ 0,3 s |
| Cảnh mặt trời yếu, không thấy nguyên nhân | Làm mép nắng thật trên mặt đất (`SunGround`, mép sáng) |
| Đổi giọng làm thứ tự hành động bị đảo | Dời offset từng câu theo chữ neo; không tăng tốc VO |
| Mix bị clip khi nhiều đòn trùng beat | Giảm âm lượng từng tiếng chồng nhau; master TP −2 |
| Render lại toàn bộ dù chỉ sửa một cảnh | Dùng fingerprint theo từng sequence |
| ffprobe in ra "123," làm hỏng bước đếm frame | Parse `split(",")[0]` |
| OmniVoice nuốt chữ hoặc cắt cụt | Tạo từng câu một, kiểm Whisper, đổi seed |
| Cảnh kết đen quá lâu | Cắt đen ngay trên chữ cuối; phần đen ≤ 0,3 s |

## 16. Quy tắc mới từ EP002 vòng 3 (11/12/2026), áp dụng cho các tập sau

### 16.1 Nguyên nhân → kết quả (liên tục giữa các cảnh)
- Đòn nào trúng thì vết phải còn ở các cảnh sau, cho đến khi câu chuyện chữa nó. Ví dụ EP002: cảnh 6 Rengoku chém Akaza → cảnh 7 Akaza còn vết cháy (`BurningCut`), gặp nắng thì bỏ chạy; Akaza xé ngực Rengoku → cảnh 7–8 còn sẹo khâu (`StitchScar`); Rengoku bế cậu bé qua nắng → vết bỏng (`Scorch`) lớn dần trong cảnh 7 và còn âm ỉ ở cảnh 8.
- Vết là overlay theo thân (`overlay` của `Body`, toạ độ rig), nên đi theo hông. Không máu, không gore: vết cháy, muội, đường khâu.
- Hiệu ứng khói/đốm lửa (`Wisps`, `Embers3`) đặt ở đúng chỗ bị thương và giảm dần theo thời gian.
- Âm thanh đi cùng nguyên nhân: nắng chạm da có tiếng xèo (`es2_sizzle`), cú trúng có tiếng chém + lửa.

### 16.2 Giọng đọc: ElevenLabs `eleven_v4` + audio tags, cho **mọi** cảnh
- Mỗi câu một file, viết prompt có tag cảm xúc hợp với cảnh: `[dramatically]`, `[softly]`, `[breathless]`, `[determined]`, `[awed]`, `[ominous]`, `[cold] [whispers]`, `[angry] [deep voice]`, `[intense]`, `[excited]`, `[sad]`, `[warmly] [trembling voice]`, `[emotional]`. Tag đặt ở đầu câu hoặc ngay trước đoạn đổi cảm xúc.
- Tạo 2 take mỗi câu, chọn take có cảm xúc đúng và đọc rõ tên riêng. Báo số credit trước khi tạo lại.
- Hậu kỳ như cũ (`tts/make_ep002.py`): cắt im lặng, loudnorm −18 LUFS, 48 kHz mono, lưu word timings. Tag không phải là chữ được đọc: lọc khỏi danh sách từ trước khi canh phụ đề.
- Chỉ dùng giọng có sẵn trong thư viện, không clone giọng diễn viên thật.

### 16.3 Nhạc nền: mỗi cảnh một bản Epidemic Sound
- Chọn bản hợp tâm trạng từng cảnh, cắt đúng đoạn năng lượng phù hợp (xem phong bì RMS), từ 0,5 s trước cảnh đến 0,6 s sau cảnh, loudnorm −18 LUFS (`video/scripts/prep_es_round3.py`).
- Hai bản liền nhau chồng khoảng 1 s và crossfade (fade vào 10 beat, fade ra 14 beat).
- Mức nền 0,65–0,75. Khi có VO: nhạc ×0,4, ambience ×0,55, SFX ×0,6, hạ mượt 0,15 s trước câu và trả lại trong 0,3 s sau câu.
- Kiểm bằng số: trong dải tiếng nói 250 Hz–5 kHz, VO phải cao hơn phần còn lại ít nhất 6 dB ở mọi câu. Đo RMS toàn dải dễ sai vì tiếng bass của boom/heartbeat.
- Câu thì thầm đo nhỏ hơn các câu khác thì nâng riêng câu đó (`VO_GAIN`), không nâng cả bè.

### 16.4 SFX: đa dạng, mỗi tiếng tối đa 2 cảnh
- Không dùng một SFX cho quá nhiều cảnh: mỗi file tối đa 2 cảnh (trừ tiếng đấm lặp trong cùng một pha).
- Ưu tiên tiếng thật của Epidemic Sound (katana, bước chân trên đất rừng, ngã xuống đất, xèo lửa, gầm, thì thầm, stinger); tiếng tự tổng hợp chỉ để lấp chỗ trống.
- Ambience theo nơi chốn: rừng đêm, gió cỏ cho cảnh biến hình, phòng tối cho Muzan, rừng lúc bình minh cho cảnh 7–8 (đã có tiếng chim nên bỏ tiếng chim tổng hợp).
- Cân theo độ lớn thật của file (đo LUFS), không theo đỉnh: file đã chuẩn đỉnh −3 dBFS vẫn có thể chênh nhau 20 dB (lửa lớn −11 LUFS, bước chân −31 LUFS). Mức cue thường 0,25–0,5 cho tiếng to, 0,6–0,75 cho tiếng nhỏ.
- Nhiều tiếng to trùng một beat thì giảm từng tiếng; bản mix thô phải còn đỉnh dưới 0 dBFS trước khi master.
- Giấy phép: ghi ID, tên bản, đoạn cắt và cảnh dùng vào `LICENSING.md`. `public/es/` không đưa lên Git; link tải có chữ ký không bao giờ ghi vào repo hay ghi chú.

### 16.5 Thành phim ngắn hoàn chỉnh
- Mỗi cảnh: hình (VFX) + giọng (đúng cảm xúc) + nhạc (đúng tâm trạng) + SFX (đúng hành động) cùng kể một nhịp.
- Thứ tự QA âm thanh: nghe VO rõ trên điện thoại, không tiếng nào lấn VO, chuyển cảnh không hụt hay giật nhạc, master −14 LUFS và ≤ −1 dBTP.

## 17. Outro signature và bộ đăng bài (EP002 vòng 4, 11/12/2026), áp dụng cho các tập sau
### 17.1 Câu outro signature
- Mọi tập kết bằng cùng một câu, cùng giọng narrator: *"Every story has another ending. This was… What If."*
  (ElevenLabs v4: `[softly] Every story has another ending. [whispers] This was… What If.`). Giữ nguyên chữ để thành dấu ấn kênh.
- Cảnh outro là một sequence riêng (`s9outro.tsx` ở EP002, khoảng 6 s), 2D thuần (SVG/HTML), render nhanh:
  nền đen → một đốm lửa lớn dần trên chữ "story" → logo **WHAT IF…?** cháy lên đúng chữ "What If"
  → dòng `EP.00N · <TÊN TẬP>` + "fan-made alternate timeline" → lửa tắt thành khói, tắt hẳn về đen.
- Phụ đề cháy trên hình bỏ chữ "What If" (logo đã nói); file SRT vẫn giữ đủ câu.
- Âm thanh: tiếng lửa bùng nhỏ khi lửa lớn, dây đàn swell dưới logo, tiếng xì khói khi tắt; nhạc nền của cảnh cuối chạy tới hết.
- Đổi màu lửa/biểu tượng theo nhân vật chính của tập nếu cần, nhưng giữ bố cục và câu nói.
### 17.2 Bàn giao bản đăng TikTok / YouTube Shorts
- Video 1080×1920, 30 fps, H.264 High + AAC 48 kHz, −14 LUFS, đỉnh ≤ −1 dBTP, dưới 3 phút.
- Thumbnail dọc 1080×1920 (Remotion still `…Thumb`): mặt nhân vật rõ, mắt không bị chữ che, tiêu đề hook 3 dòng ở phần trên, nhãn "fan-made".
- `PUBLISHING.md` trong thư mục tập: tiêu đề, caption, hashtag cho từng nền tảng, ghi chú fan-made và nguồn âm thanh, cài đặt khi đăng
  (bật nhãn nội dung AI nếu nền tảng hỏi). Không tự đăng video.
