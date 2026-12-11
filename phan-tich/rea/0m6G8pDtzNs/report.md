# How this video was made: 0m6G8pDtzNs.mp4

**How it was made**: Mixed production: 3D render 82% + code / template render 18%

- 1:00 · vertical 9:16 · 20 shots, 3.0s each on average
- Confidence 40%, based on: tool measurements
- ⚠️ **No image model has looked at the picture yet**: live action / AI / 3D / code render come from pixel statistics only and are often wrong across the board after platform transcoding. Turn on a VLM or have an agent review the shots before remaking from this report
- ⚠️ 21 points are uncertain, see “Open questions”

![storyboard](storyboard.jpg)

# Part one · Breakdown: how this video is built

## Production pipeline at a glance

| Stage | What this video uses | Remake approach |
|---|---|---|
| **Base picture** | 3D render 19 shots (82%), code / template render 1 shot (18%); includes real material in 1 shot (3%) | AI in 6 generations; screen recording / motion graphics in code |
| **Packaging** | styled text ×2 (red fill, thick outline, blue fill, multi-colour / gradient): "HAWAII", "VEL"; text label ×203 (7 of them follow an object): "FIRE", "EMPLOYEE", "impossible", "FIRE", "EMPLOYEE", "fired" …; counter ×4: "8", "4", "10", "11"; Stickers / GIFs: animated sticker / GIF ×1; SFX hits on: text label in ×20, counter_in ×1, cut ×1; 1 persistent layers (unchanged across cuts: lay each on once for its span, not per shot): animated sticker / GIF 36.6–42.5s | export `packaging/overlays.ass` for timeline alignment |
| **Sound** | voice（TTS voice-over）, 11 distinct effects (29 hits) | voice: TTS voice-over; effects: add from a library at the listed times |

## Content and structure

- No narrative line this time (what each shot is doing in the story needs AI image reading); the “Picture” column of the shot list is a start

**Script** (local speech recognition, unchecked; trust on-screen subtitles for names and homophones)

| Time | Who | Line | Delivery |
|---|---|---|---|
| 0.0–2.0s | narration | It's impossible to get fired in Japan, | measured: rate fast (3.5 words/s), wide pitch movement, lower than this speaker's other lines |
| 2.0–8.6s | narration | but companies found something way worse imagine your boss walks you past your desk to a tiny room with no computer and no work, | measured: rate fast (3.6 words/s), wide pitch movement |
| 8.6–13.5s | narration | just a ticking clock and a guy with his feet up scrolling on his phone like he's on vacation. | measured: rate fast (3.9 words/s), wide pitch movement |
| 13.6–18.5s | narration | Your new job, your boss says is nothing just sit here until six and you're thinking wait, | measured: rate fast (3.5 words/s), wide pitch movement |
| 18.5–28.2s | narration | I'm getting paid for this at first it's paradise then your coworker start staring when you walk past the email stop and your old desk already has someone else's family photos on. | measured: rate normal (3.3 words/s), wide pitch movement |
| 28.4–33.4s | narration | Every Friday, your boss pops his head in with a big smile to ask how you're enjoying your new role Still, | measured: rate fast (4.2 words/s), wide pitch movement, higher than this speaker's other lines |
| 33.4–38.3s | narration | the guy in the corner has been doing this for three years and looks happier than anyone in the building, | measured: rate fast (4.1 words/s), flatter than the other lines |
| 38.3–40.5s | narration | so if they want to pay you to do nothing fine. | measured: rate fast (5.1 words/s), flatter than the other lines, higher than this speaker's other lines |
| 40.5–46.1s | narration | You kick your feet up right next to him then one Monday you walk in and he's gone, his chair is pushed in, | measured: rate fast (4.1 words/s), wide pitch movement |
| 46.1–52.6s | narration | his desk is cleared and nobody will tell you where he went You see Japanese law makes it almost impossible to fire someone. | measured: rate fast (3.5 words/s), wide pitch movement |
| 52.9–55.3s | narration | There's no law against making them miserable, | measured: rate normal (2.9 words/s), wide pitch movement |
| 55.3–60.5s | narration | so they take away your work and your friends and just wait because nobody can do nothing forever. | measured: rate fast (3.4 words/s), wide pitch movement |

## Shot list

| # | Frame | Time | Picture | Camera | Made with |
|---|---|---|---|---|---|
| 1 | ![#1](shots/shot_001_first.jpg) | 0:00.0 · 1.3s | — | smooth move | 3D render |
| 2 | ![#2](shots/shot_002_first.jpg) | 0:01.3 · 0.8s | — | smooth move | 3D render |
| 3 | ![#3](shots/shot_003_first.jpg) | 0:02.1 · 7.3s | — | smooth move | 3D render |
| 4 | ![#4](shots/shot_004_first.jpg) | 0:09.5 · 4.3s | — | smooth move | 3D render |
| 5 | ![#5](shots/shot_005_first.jpg) | 0:13.8 · 2.4s | — | smooth move | 3D render |
| 6 | ![#6](shots/shot_006_first.jpg) | 0:16.1 · 1.4s | — | smooth move | 3D render |
| 7 | ![#7](shots/shot_007_first.jpg) | 0:17.5 · 1.7s | — | smooth move | 3D render |
| 8 | ![#8](shots/shot_008_first.jpg) | 0:19.2 · 0.8s | — | smooth move | 3D render |
| 9 | ![#9](shots/shot_009_first.jpg) | 0:20.1 · 1.4s | — | smooth move | 3D render |
| 10 | ![#10](shots/shot_010_first.jpg) | 0:21.4 · 4.3s | — | smooth move | 3D render |
| 11 | ![#11](shots/shot_011_first.jpg) | 0:25.7 · 3.1s | — | smooth move | 3D render |
| 12 | ![#12](shots/shot_012_first.jpg) | 0:28.8 · 0.9s | — | smooth move | 3D render |
| 13 | ![#13](shots/shot_013_first.jpg) | 0:29.7 · 3.7s | — | smooth move | 3D render |
| 14 | ![#14](shots/shot_014_first.jpg) | 0:33.4 · 3.1s | — | smooth move | 3D render |
| 15 | ![#15](shots/shot_015_first.jpg) | 0:36.5 · 3.2s | — | smooth move | 3D render |
| 16 | ![#16](shots/shot_016_first.jpg) | 0:39.6 · 2.9s | — | smooth move | 3D render |
| 17 | ![#17](shots/shot_017_first.jpg) | 0:42.6 · 2.7s | — | smooth move | 3D render |
| 18 | ![#18](shots/shot_018_first.jpg) | 0:45.3 · 2.3s | — | smooth move | 3D render |
| 19 | ![#19](shots/shot_019_first.jpg) | 0:47.6 · 2.1s | — | smooth move | 3D render |
| 20 | ![#20](shots/shot_020_first.jpg) | 0:49.6 · 10.9s | — | smooth move | code / template render |

## Cast, scenes and props

- No cast extracted this time (needs AI image reading); shots where the face detector saw a face (person or character): #3, #16

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- styled text ×2 (red fill, thick outline, blue fill, multi-colour / gradient): "HAWAII", "VEL"
- text label ×203 (7 of them follow an object): "FIRE", "EMPLOYEE", "impossible", "FIRE", "EMPLOYEE", "fired" …
- counter ×4: "8", "4", "10", "11"
- Stickers / GIFs: animated sticker / GIF ×1
- SFX hits on: text label in ×20, counter_in ×1, cut ×1
- 1 persistent layers (unchanged across cuts: lay each on once for its span, not per shot): animated sticker / GIF 36.6–42.5s

<details class="ref"><summary>text timeline (120 rows)</summary>

| Time | Kind | Text | Style | In / out | SFX |
|---|---|---|---|---|---|
| 0.00–0.10s | text label | FIRE | red text, keywords highlighted in orange, bold, line height 4.4% (about 84px) | hard out | — |
| 0.00–0.10s | text label | EMPLOYEE | brown text, orange outline, line height 2.1% (about 41px) | hard out | — |
| 0.00–0.90s | text label | impossible | white text, black outline, line height 4.3% (about 83px) | hard out (bounces / changes colour midway) | — |
| 0.40–0.60s | text label | FIRE | red text, bold, line height 5.5% (about 107px) | hard in / hard out | — |
| 0.40–0.60s | text label | EMPLOYEE | brown text, line height 3.0% (about 57px) | hard in / hard out | — |
| 1.00–1.10s | text label | fired | white text, black outline, line height 4.5% (about 87px) | hard in / hard out | — |
| 1.50–1.60s | text label | Japan, | white text, black outline, line height 4.8% (about 92px) | hard in / hard out | — |
| 1.70–2.10s | text label | but | white text, black outline, line height 4.2% (about 81px) | hard in / hard out | — |
| 1.90–2.10s | text label | FIRE | red text, bold, line height 5.9% (about 114px) | hard in / hard out | — |
| 1.90–2.10s | text label | EMPLOYEE | brown text, line height 2.9% (about 55px) | hard in / hard out | — |
| 2.30–2.80s | text label | companies | white text, black outline, line height 4.4% (about 84px) | hard in / hard out | — |
| 3.00–3.10s | text label | STORAGE | white text, red outline, line height 9.1% (about 174px) | hard in / hard out | — |
| 3.00–3.10s | text label | something | white text, black outline, line height 4.9% (about 94px) | hard in / hard out | — |
| 3.40–3.60s | text label | way | white text, black outline, line height 4.1% (about 79px) | hard out | — |
| 3.50–4.10s | text label | TORAGE | orange text, red outline, line height 11.5% (about 220px) | fade in / fade out | — |
| 3.80–4.30s | text label | worse. | white text, black outline, bold, line height 3.0% (about 59px) | hard in | — |
| 4.40–4.60s | text label | Imagine | white text, black outline, red box, line height 4.5% (about 87px) | fade in / hard out | — |
| 5.00–5.10s | text label | TEAM | cyan text, line height 1.6% (about 31px) | hard in / hard out | — |
| 5.00–5.10s | text label | PARTY | red text, line height 1.2% (about 24px) | hard in / hard out | — |
| 5.00–5.10s | text label | ORDER | yellow text, keywords highlighted in yellow, line height 1.8% (about 35px) | hard in / hard out | — |
| 5.00–5.10s | text label | FRI | yellow text, line height 1.5% (about 28px) | hard in / hard out | — |
| 5.00–5.10s | text label | ET | red text, white box, keywords highlighted in red, line height 1.2% (about 22px) | hard in / hard out | — |
| 5.00–5.10s | text label | boss | white text, black outline, line height 3.2% (about 61px) | hard in / hard out | — |
| 5.50–5.60s | text label | SAFETY | red text, line height 1.7% (about 33px) | hard in / hard out | — |
| 5.50–5.60s | text label | FIRST | grey text, white box, line height 1.3% (about 26px) | hard in / hard out | — |
| 5.50–5.60s | text label | PARTY | red text, white box, line height 0.9% (about 17px) | hard in / hard out | — |
| 5.50–5.60s | text label | L PAREL | grey text, line height 1.2% (about 22px) | hard in / hard out | — |
| 5.50–5.60s | text label | past | white text, black outline, line height 4.8% (about 93px) | hard in / hard out | — |
| 5.50–5.60s | text label | KER | blue text, bold, line height 2.6% (about 50px) | hard in / hard out | — |
| 6.00–6.10s | text label | SAFEY | orange text, line height 1.2% (about 24px) | hard in / hard out | pop |
| 6.00–6.10s | text label | FIRST | white text, keywords highlighted in grey, line height 0.9% (about 18px) | hard in / hard out | — |
| 6.00–6.10s | text label | FIRE | red text, black box, bold, line height 1.4% (about 27px) | hard in / hard out | — |
| 6.00–6.10s | text label | PALONE | red text, white outline, keywords highlighted in red, line height 1.1% (about 21px) | hard in / hard out | — |
| 6.00–6.10s | text label | desk | white text, black outline, line height 4.1% (about 79px) | hard in / hard out | — |
| 6.00–6.10s | text label | KEN | blue text, line height 3.2% (about 61px) | hard in / hard out | — |
| 6.50–6.60s | text label | USI | grey text, line height 0.5% (about 11px) | hard in / hard out | — |
| 6.50–6.60s | text label | ROOM | red text, white box, bold, line height 2.0% (about 39px) | hard in / hard out | — |
| 6.50–6.60s | text label | + +  7 | grey text, line height 1.5% (about 28px) | hard in / hard out | — |
| 6.50–6.60s | text label | tiny | white text, black outline, line height 5.0% (about 96px) | hard in / hard out | — |
| 7.00–7.10s | text label | PUSH | white text, keywords highlighted in grey, line height 1.3% (about 26px) | hard in / hard out | — |
| 7.00–7.10s | text label | CAREER ⏎ DEVELOPMENT | blue text, line height 2.4% (about 46px) | hard in / hard out | — |
| 7.00–7.10s | text label | ROOM | red text, keywords highlighted in white, line height 3.0% (about 57px) | hard in / hard out | — |
| 7.00–8.30s | text label | no computer | white text, black outline, line height 4.1% (about 78px) | fade in / fade out | — |
| 7.50–7.60s | text label | CAREER | blue text, white box, line height 3.4% (about 66px) | hard in / hard out | ding |
| 7.50–7.60s | text label | ROOM | red text, white box, line height 6.2% (about 118px) | hard in / hard out | — |
| 8.00–8.60s | text label · follows an object | OUT OF ORDER | orange text, yellow outline, white box, keywords highlighted in black, line height 2.7% (about 53px) | fade in / hard out | — |
| 8.00–8.60s | text label · follows an object | TO DO | blue text, blue outline, black box, line height 3.8% (about 72px) | hard in / hard out | — |
| 8.00–8.10s | text label | WELCOME TO | black text, white box, line height 3.0% (about 57px) | hard in / hard out | — |
| 8.00–8.10s | text label | YOUR NEW ROLE! | black text, white outline, line height 3.5% (about 68px) | hard in / hard out | — |
| 8.00–8.10s | text label | HR | grey text, keywords highlighted in black, line height 1.8% (about 35px) | hard in / hard out | — |
| 8.50–8.60s | text label | TODAY- | brown text, keywords highlighted in yellow, line height 1.6% (about 31px) | hard in / hard out | — |
| 8.50–8.60s | text label | and no | white text, black outline, line height 4.1% (about 78px) | hard in / hard out | — |
| 9.00–9.20s | text label | OUT OF ORDER | black text, yellow outline, keywords highlighted in yellow, line height 2.9% (about 55px) | hard in / hard out | click |
| 9.00–9.10s | text label | TO DO | blue text, keywords highlighted in blue, line height 5.7% (about 109px) | hard in / hard out | — |
| 9.00–9.10s | text label | justa | white text, black outline, line height 4.8% (about 93px) | hard in / hard out | — |
| 9.50–9.70s | text label | 12 | grey text, line height 3.4% (about 65px) | hard in / hard out | click |
| 9.50–9.60s | text label | 11 | grey text, line height 3.0% (about 57px) | hard in / hard out | — |
| 9.50–9.60s | text label | 2 | black text, line height 3.0% (about 57px) | hard in / hard out | — |
| 9.50–9.60s | text label | 10 | black text, line height 3.0% (about 59px) | hard in / hard out | — |
| 9.50–9.60s | text label | 3 | black text, line height 3.0% (about 59px) | hard in / hard out | — |
| 9.50–9.60s | text label | 9 | white text, black outline, bold, line height 1.8% (about 35px) | hard in / hard out | — |
| 9.50–9.60s | text label | 8 | black text, line height 2.7% (about 52px) | hard in / hard out | — |
| 9.50–9.60s | text label | 4 | black text, line height 2.5% (about 48px) | hard in / hard out | — |
| 9.50–9.80s | text label | ticking | white text, black outline, line height 9.8% (about 188px) | hard in / hard out | — |
| 9.90–10.20s | text label | and | white text, black outline, line height 4.8% (about 93px) | hard in / hard out | — |
| 10.00–10.10s | text label | 12 | black text, line height 2.3% (about 44px) | hard in / hard out | — |
| 10.00–10.10s | text label | 11 | grey text, line height 2.2% (about 42px) | hard in / hard out | — |
| 10.00–10.10s | text label | 10 | black text, line height 2.5% (about 48px) | hard in / hard out | — |
| 10.00–10.10s | text label | 2 | black text, line height 1.9% (about 37px) | hard in / hard out | — |
| 10.00–10.10s | text label | 3 | black text, line height 2.2% (about 42px) | hard in / hard out | — |
| 10.00–10.10s | counter | 8 | black text, line height 1.6% (about 30px) | hard in / hard out | — |
| 10.00–10.10s | counter | 4 | white text, black outline, line height 1.4% (about 27px) | hard in / hard out | — |
| 10.00–10.10s | text label | 7 ⏎ 6 | black text, line height 1.6% (about 30px) | hard in / hard out | — |
| 10.40–10.60s | text label | with | white text, black outline, line height 3.9% (about 75px) | hard in / hard out | — |
| 10.50–11.10s | counter | 10 | grey text, keywords highlighted in black, line height 0.9% (about 18px) | hard in | ding |
| 10.50–10.60s | text label | 3 | grey text, keywords highlighted in black, line height 1.2% (about 24px) | hard in / hard out | — |
| 10.50–10.60s | styled text | HAWAII | red text, white outline, line height 2.7% (about 51px) | hard in / hard out | — |
| 11.00–11.10s | text label | 12 | grey text, keywords highlighted in black, line height 2.0% (about 39px) | hard in / hard out | — |
| 11.00–11.10s | counter | 11 | grey text, keywords highlighted in black, line height 1.2% (about 24px) | hard in / hard out | — |
| 11.00–11.10s | text label | feet up | white text, black outline, line height 5.5% (about 107px) | hard in / hard out | — |
| 11.40–11.80s | text label | scrolling | white text, black outline, line height 5.1% (about 98px) | hard in / hard out | — |
| 11.50–11.60s | text label | 12 | white text, keywords highlighted in black, line height 0.7% (about 13px) | hard in / hard out | — |
| 12.00–12.60s | text label | he'son | white text, black outline, line height 4.8% (about 92px) | fade in | — |
| 12.80–13.50s | text label | vacation. | white text, black outline, line height 3.8% (about 74px) | hard in | — |
| 13.50–13.80s | text label | Your new | white text, black outline, line height 4.4% (about 84px) | hard in | — |
| 14.00–14.10s | text label | 'qo! | white text, black outline, line height 5.2% (about 99px) | hard in / hard out | — |
| 14.30–14.70s | text label | says, | white text, black outline, line height 4.5% (about 87px) | hard in / hard out | — |
| 14.70–15.10s | text label | is | white text, black outline, line height 4.2% (about 81px) | hard in / hard out | — |
| 15.40–15.90s | text label | nothing | white text, black outline, line height 4.4% (about 84px) | hard in | — |
| 15.90–16.20s | text label | sit | white text, black outline, line height 4.8% (about 92px) | hard in / hard out | — |
| 16.00–17.10s | text label · follows an object | APR | white text, red box, line height 1.9% (about 37px) | type-on / fade out (bounces / changes colour midway) | — |
| 16.50–17.10s | text label | 7 | grey text, black outline, white box, keywords highlighted in black, line height 2.7% (about 52px) | fade in / fade out | — |
| 16.50–16.70s | text label | until | white text, black outline, line height 4.0% (about 76px) | hard in / hard out | — |
| 16.90–17.20s | text label | sixand | white text, black outline, line height 4.4% (about 84px) | hard in / hard out | — |
| 17.50–18.00s | text label | thinking, | white text, black outline, line height 5.2% (about 99px) | hard in / hard out | — |
| 18.00–18.60s | text label | 9:41 | blue text, blue box, line height 1.3% (about 25px) | fade in / hard out | ding |
| 18.00–18.50s | text label | Wait, | white text, black outline, line height 5.2% (about 100px) | hard in | — |
| 18.00–19.10s | text label | deposited | blue text, keywords highlighted in cyan, line height 1.3% (about 26px) | fade in / fade out | — |
| 18.50–18.60s | text label | PAYROLL DEPOSIT | blue text, keywords highlighted in blue, line height 1.1% (about 21px) | hard in / hard out | — |
| 18.50–18.60s | text label | +$4,850 | cyan text, line height 1.7% (about 33px) | hard in / hard out | — |
| 18.50–18.60s | text label | getting | white text, black outline, line height 4.5% (about 87px) | hard in / hard out | — |
| 18.90–19.20s | text label | for | white text, black outline, line height 5.1% (about 98px) | hard in / hard out | — |
| 19.00–19.10s | text label | 9:41 | white text, blue box, line height 2.4% (about 46px) | hard in / hard out | — |
| 19.00–19.60s | text label | OUT OF ORDER | yellow text, yellow box, line height 3.3% (about 64px) | fade in / hard out | — |
| 19.40–19.80s | text label | this. | white text, black outline, line height 4.3% (about 83px) | hard in / hard out | — |
| 20.00–20.20s | text label | first | white text, black outline, line height 4.4% (about 84px) | hard in / hard out | — |
| 20.50–20.80s | text label | it's | white text, black outline, line height 4.6% (about 89px) | hard in | ding |
| 20.80–21.50s | text label | paradise. | white text, black outline, line height 4.7% (about 90px) | — | — |
| 21.50–21.60s | text label | TEAN ⏎ HONN | blue text, line height 1.8% (about 35px) | hard in / hard out | — |
| 21.50–21.60s | text label | ORDER | yellow text, line height 1.6% (about 30px) | hard in / hard out | — |
| 21.50–21.60s | text label | FRI | green text, line height 1.6% (about 30px) | hard in / hard out | — |
| 21.50–22.10s | text label · follows an object | READY | cyan text, cyan outline, keywords highlighted in cyan, line height 1.1% (about 20px) | hard in / hard out | — |
| 21.50–22.00s | text label | Then | white text, black outline, line height 4.3% (about 83px) | hard in | — |
| 21.50–23.80s | text label | KEN | white text, blue outline, blue box, bold, line height 2.1% (about 41px) | hard in / hard out (bounces / changes colour midway) | — |
| 22.00–22.20s | text label | your coworkers | white text, black outline, line height 4.6% (about 89px) | hard in / hard out | — |
| 22.50–23.10s | text label | staring | white text, black outline, line height 4.4% (about 84px) | slide out | ding |
| 23.00–23.10s | text label | 0 0 | grey text, line height 5.1% (about 98px) | hard in / hard out | — |
| 23.00–23.10s | text label | 00 | white text, grey outline, line height 7.3% (about 140px) | hard in / hard out | — |
| 23.50–23.90s | text label | when you walk | white text, black outline, line height 4.3% (about 83px) | hard in | pop |
| 23.50–23.60s | text label | Inbox (0) | grey text, line height 1.2% (about 22px) | hard in / hard out | — |

</details>

**Stickers / GIFs / picture-in-picture**

| Time | Kind | Position | Motion | Confidence | Crop |
|---|---|---|---|---|---|
| 36.60–42.50s | animated sticker / GIF | x55% y40% w15% h9% | animated | medium (unchanged across a cut) | ![sticker_01](packaging/sticker_01.jpg) |

- Remake: styled version in `packaging/overlays.ass`; find matching stickers and GIFs in an asset library

## Sound

**Voice**

- Source: TTS voice-over
- Remake: TTS voice-over: CapCut text-to-speech or another TTS tool, with a similar voice and pace

**Sound effects** (29 hits, 11 distinct sounds)

| Sound | Listen | Type | Times used | At | On screen |
|---|---|---|---|---|---|
| F1 | [listen](sfx/sfx_01.wav) | ding | 3 | 5.9s, 22.4s, 51.7s | text label "SAFEY" appears; text label "staring" appears |
| F2 | [listen](sfx/sfx_02.wav) | ding | 11 | 7.5s, 10.6s, 20.4s, 25.3s, 26.2s, 31.1s, 33.2s, 42.4s, 44.5s, 45.9s, 58.8s | text label "CAREER" appears; counter "10" appears; text label "it's" appears |
| F3 | [listen](sfx/sfx_03.wav) | click | 2 | 9.0s, 9.5s | text label "OUT OF ORDER" appears; text label "12" appears |
| F4 | [listen](sfx/sfx_04.wav) | click | 1 | 13.8s | cut |
| F5 | [listen](sfx/sfx_05.wav) | ding | 2 | 18.1s, 35.4s | text label "9:41" appears; text label "years" appears |
| F6 | [listen](sfx/sfx_06.wav) | pop | 3 | 23.6s, 27.4s, 53.2s | text label "when you walk" appears; text label "FRI" appears |
| F7 | [listen](sfx/sfx_07.wav) | pop | 2 | 24.2s, 38.7s | text label "60" appears |
| F8 | [listen](sfx/sfx_08.wav) | pop | 1 | 28.1s | text label "FIRE" appears |
| F9 | [listen](sfx/sfx_09.wav) | whoosh | 1 | 28.8s | text label "your" appears |
| F10 | [listen](sfx/sfx_10.wav) | ding | 2 | 40.5s, 47.6s | text label "kick" appears; text label "DEVELOPNENT" appears |
| F11 | [listen](sfx/sfx_11.wav) | click | 1 | 58.1s | — |

- Remake: play each sound, find a similar one in your editor's library and place it at the times under “At”

**Listen to the tracks**

- voice: [stems/vocals.wav](stems/vocals.wav)

<details class="ref"><summary>Sound measurements and evidence</summary>

![audio](audio.png)

- Loudness -17.0 dBFS, peak -2.2 dBFS
- sound runs across cuts, laid in post as one bed (background changes 8.0dB at cuts vs 5.6dB within shots)
- Voice on 74% of the duration, pitch about 191.7Hz
- Voice source: TTS voice-over (TTS voice-over 64%, human recording 27%, native dialogue from the AI video model 9%)
  - Voice and background sound run across cuts: the voice-over was laid on separately in post (TTS or a human voice-over)

</details>

## Open questions

- The VLM did not run (No VLM; live action / AI / 3D are told apart from pixel statistics only, so confidence is limited. An agent that can see images: run rea-video review, look at each shot and merge with apply-review; otherwise configure a VLM: set GEMINI_API_KEY to use Gemini directly; for another multimodal model (GPT-4o, Doubao, Qwen-VL...), set REA_VLM_BASE_URL, REA_VLM_API_KEY and REA_VLM_MODEL. Then rerun with --vlm): live action / AI / 3D is decided by signal forensics alone; configure a multimodal model and rerun with --vlm, or have an agent review the frames
- Shot #1 (0.0–1.3s): 3D render at only 41% confidence, runner-up live action
- Shot #2 (1.3–2.1s): 3D render at only 49% confidence, runner-up code / template render
- Shot #3 (2.1–9.5s): 3D render at only 38% confidence, runner-up live action
- Shot #4 (9.5–13.8s): 3D render at only 40% confidence, runner-up live action
- Shot #5 (13.8–16.1s): 3D render at only 49% confidence, runner-up code / template render
- Shot #6 (16.1–17.5s): 3D render at only 49% confidence, runner-up live action
- Shot #7 (17.5–19.2s): 3D render at only 59% confidence, runner-up code / template render
- Shot #8 (19.2–20.1s): 3D render at only 50% confidence, runner-up code / template render
- Shot #9 (20.1–21.4s): 3D render at only 37% confidence, runner-up live action
- Shot #10 (21.4–25.7s): 3D render at only 38% confidence, runner-up live action
- Shot #11 (25.7–28.8s): 3D render at only 39% confidence, runner-up live action
- Shot #13 (29.7–33.4s): 3D render at only 52% confidence, runner-up code / template render
- Shot #14 (33.4–36.5s): 3D render at only 43% confidence, runner-up live action
- Shot #15 (36.5–39.6s): 3D render at only 33% confidence, runner-up live action
- Shot #16 (39.6–42.6s): 3D render at only 44% confidence, runner-up live action
- Shot #17 (42.6–45.3s): 3D render at only 52% confidence, runner-up code / template render
- Shot #18 (45.3–47.6s): 3D render at only 38% confidence, runner-up live action
- Shot #19 (47.6–49.6s): 3D render at only 49% confidence, runner-up code / template render
- Shot #20 (49.6–60.5s): code / template render at only 24% confidence, runner-up 3D render
- No AI listened to the soundtrack: real voice versus TTS is inferred from the waveform; the effects were found on the separated effects track and their types are estimated from the sound. Play the stems and each effect under “Sound” to check

# Part two · Remake plan

Planned for **MiniMax H3 / H3 Max**: ≤15 s per call, several shots per call, takes reference video (3 clips, ≤15 s in all), ≤9 reference images, first / last frame, native sound. Name another model and the split, lengths and prompts are redone for it.

## Remake it yourself: do it in this order

Copy the method and the rhythm, not the pictures: keep what each part does and fill it with your own content and material.

This is a 3D / animation. Do the steps in this order; the detail for each is in the matching subsection below.

1. **Write the content**: replace the original's 12 lines with your own (script table under “Sound”); pictures follow the shot list
2. **Collect material**: the real material in the picture (UI screenshot) needs the original files, listed under “What to prepare”
3. **Fill in the prompts**: this run had no image reading, so the shot descriptions in the units are empty; have the agent read the shots first
4. **Generate**: 6 calls (50 s), several shots each. Each shot gets one source frame for composition (subtitles erased, in `remake/refs/`), the swapped-in people, animals and products get reference images, and the prompt lists the shots in order
5. **Adapt the prompts to your model**: each unit's draft is already laid out in MiniMax H3 / H3 Max's shot, tag and audio format; refine it against the model's prompt guide before generating, or have the agent rewrite it against the guide
6. **Motion graphics**: have the agent make an editable first version and change the text and pictures on top of it rather than starting from scratch; the first version is only a start, where it differs from the original is under “Code build”
7. **Voice**: the original is TTS voice-over; record it yourself or use TTS; 12 lines with their pace in the script table under “Sound”
8. **Edit**: follow the order and lengths in the shot list; the original has 20 shots at 3.0s each; 9 transitions under “Edit”
9. **Subtitles and styled text**: timing and style under “Packaging layer”
10. **Sound effects**: 29; place similar ones from a library at the times under “Sound”
11. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

### What to prepare

- Real files shown in the picture (screenshots, photos, recordings; get the originals):
  - **UI screenshot** (part of the frame x0% y18% w100% h78%): shots #19, 2.1s in all

### AI generation

**6 generations, 50 s in total**

> ⚠️ G1, G2, G3, G4, G5, G6: the prompts are the tool's drafts, already in MiniMax H3 / H3 Max's layout. Check them against the model's conventions and good prompts for similar shots, then put the finals into `remake/prompts.json` and have the agent check the format.

- **How it is generated**: multi-shot from key frames

| Part | Shots | Time | Length | Prepare |
|---|---|---|---|---|
| G1 | #1–#3 | 0.0–9.5s | generate 10s, trim to 9.5s | reference images |
| G2 | #4–#7 | 9.5–19.2s | 9.8s | reference images |
| G3 | #8–#11 | 19.2–28.8s | 9.5s | reference images |
| G4 | #12–#14 | 28.8–36.5s | 7.7s | reference images |
| G5 | #15, #16 | 36.5–42.6s | generate 7s, trim to 6.1s | reference images |
| G6 | #17–#19 | 42.6–49.6s | generate 8s, trim to 7.1s | reference images |

<details class="ref"><summary>Why it is split this way</summary>

- Grouping: consecutive shots share a call where they fit, ≤10s per call, ≤4 shots; a long stretch is cut at a scene change first
- Inputs: the model also takes reference video, but key frames are used here: one key frame per shot fixes composition and look, swapped-in things get their own images
- Audio: the model can generate action sound effects and ambience along with the picture; voice-over is better done as separate TTS and mixed in, so copy and timing stay editable
- Packaging: the text label, counter, styled text, sticker on the generated shots is post-production packaging: keep it out of the prompts (erased from source references) and lay it back on from the packaging timeline after generation

</details>

<details><summary>Frames to make first (19)</summary>

When swapping people or products, or switching to shot-by-shot image-to-video, prepare each shot's first frame as below:

| Shot | Role | How | Reference images | Save as |
|---|---|---|---|---|
| #1 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_001_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot001.png` |
| #2 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_002_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot002.png` |
| #3 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_003_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot003.png` |
| #4 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_004_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot004.png` |
| #5 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_005_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot005.png` |
| #6 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_006_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot006.png` |
| #7 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_007_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot007.png` |
| #8 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_008_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot008.png` |
| #9 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_009_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot009.png` |
| #10 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_010_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot010.png` |
| #11 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_011_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot011.png` |
| #12 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_012_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot012.png` |
| #13 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_013_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot013.png` |
| #14 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_014_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot014.png` |
| #15 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_015_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot015.png` |
| #16 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_016_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot016.png` |
| #17 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_017_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot017.png` |
| #18 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_018_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot018.png` |
| #19 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_019_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot019.png` |

- **#1 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame, camera push-in
- **#2 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject in the lower middle of the frame, camera push-in
- **#3 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame, camera push-in
- **#4 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame, camera pull-out
- **#5 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame, camera push-in
- **#6 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject in the right of the frame, camera push-in
- **#7 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. close-up, subject in the upper middle of the frame, camera push-in
- **#8 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject in the lower right of the frame, camera push-in
- **#9 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. close-up, subject centred in frame, camera push-in
- **#10 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame, camera push-in
- **#11 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame, camera pull-out
- **#12 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame, camera pull-out
- **#13 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame, camera push-in
- **#14 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame, camera push-in
- **#15 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium shot, subject in the lower middle of the frame, camera push-in
- **#16 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium shot, subject centred in frame, camera push-in
- **#17 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame, camera push-in
- **#18 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject in the upper left of the frame, camera push-in
- **#19 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame, camera push-in

</details>

<details><summary>G1 · shots #1–#3 · 9.5s</summary>

- reference images: source frames of shots #1, #2, #3 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; soft frontal light, cool tones, background clearly blurred.
[Shot 1] (no description: write one in the image review) (composition: <Picture 1>)
[Shot 2] At 00:01.300, the camera cuts to: (no description: write one in the image review) (composition: <Picture 2>)
[Shot 3] At 00:02.133, the camera cuts to: (no description: write one in the image review) (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

</details>

<details><summary>G2 · shots #4–#7 · 9.8s</summary>

- reference images: source frames of shots #4, #5, #6, #7 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; soft frontal light, cool tones, background clearly blurred.
[Shot 1] (no description: write one in the image review) (composition: <Picture 1>)
[Shot 2] At 00:04.300, the camera cuts to: (no description: write one in the image review) (composition: <Picture 2>)
[Shot 3] At 00:06.667, the camera cuts to: (no description: write one in the image review) (composition: <Picture 3>)
[Shot 4] At 00:08.034, the camera cuts to: (no description: write one in the image review) (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

</details>

<details><summary>G3 · shots #8–#11 · 9.5s</summary>

- reference images: source frames of shots #8, #9, #10, #11 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; soft frontal light, cool tones, background clearly blurred.
[Shot 1] (no description: write one in the image review) (composition: <Picture 1>)
[Shot 2] At 00:00.833, the camera cuts to: (no description: write one in the image review) (composition: <Picture 2>)
[Shot 3] At 00:02.200, the camera cuts to: (no description: write one in the image review) (composition: <Picture 3>)
[Shot 4] At 00:06.467, the camera cuts to: (no description: write one in the image review) (composition: <Picture 4>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

</details>

<details><summary>G4 · shots #12–#14 · 7.7s</summary>

- reference images: source frames of shots #12, #13, #14 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; soft frontal light, cool tones, background clearly blurred.
[Shot 1] (no description: write one in the image review) (composition: <Picture 1>)
[Shot 2] At 00:00.900, the camera cuts to: (no description: write one in the image review) (composition: <Picture 2>)
[Shot 3] At 00:04.633, the camera cuts to: (no description: write one in the image review) (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

</details>

<details><summary>G5 · shots #15, #16 · 6.1s</summary>

- reference images: source frames of shots #15, #16 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; soft frontal light, cool tones, background clearly blurred.
[Shot 1] (no description: write one in the image review) (composition: <Picture 1>)
[Shot 2] At 00:03.167, the camera cuts to: (no description: write one in the image review) (composition: <Picture 2>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

</details>

<details><summary>G6 · shots #17–#19 · 7.1s</summary>

- reference images: source frames of shots #17, #18, #19 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; soft frontal light, cool tones, background clearly blurred.
[Shot 1] (no description: write one in the image review) (composition: <Picture 1>)
[Shot 2] At 00:02.700, the camera cuts to: (no description: write one in the image review) (composition: <Picture 2>)
[Shot 3] At 00:05.000, the camera cuts to: (no description: write one in the image review) (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

</details>

<details><summary>Prompt guides for MiniMax H3 / H3 Max</summary>

- https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/docs/VIDEO_PROMPT_WRITING_GUIDE_base_en.md
- https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/docs/VIDEO_PROMPT_WRITING_GUIDE_ref_en.md
- https://platform.minimax.io/docs/api-reference/video-generation-v2-create
- https://docs.comfy.org/tutorials/video/minimax/minimax-h3-prompt-guide.md
- https://github.com/MiniMax-AI/MiniMax-H3/blob/main/skills/h3-prompt-writing/SKILL.md
- https://fuser.studio/articles/minimax-h3-prompt-guide
- https://fal.ai/learn/devs/minimax-h3-prompting-guide

</details>

### Code build

Have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code as one project, optionally on an HTML video framework such as HyperFrames or Remotion: cuts, transitions and each shot's key frames from "Rhythm and key frames", layout, colours and elements from the scenes below. Text and UI are 100% controllable, changing copy is a data change.

- Part 1: shots #20 (49.6–60.5s)

Remake assets (all in the report folder; hand them over together with the data below to whoever writes the code, or to an LLM):
- `shots/shot_XXX_first.jpg` / `_last.jpg`: first / last frame of each shot at full size, for layout, type size and margins
- `shots/shot_XXX_strip.jpg`: key frames about every 0.5 s, to follow the animation
- `shots/shot_XXX_elements.jpg` and `_el_NN.jpg` / `_st_NN.jpg` / `_ly_NN.jpg`: full-size crop of every element once settled, numbered as in the motion timeline; redraw shapes from them, cut out icons, logos and illustrations that cannot be redrawn
- `packaging/overlays.ass`, `packaging/timeline.json`: timing, position and colour of the text

How to build the pictures (by the measured picture type):
- vector shapes: SVG shapes + interpolate() / spring() keyframes, positions and timing measured from the frame

| Shot | Time | Build | Picture | Camera | Colours | On-screen text |
|---|---|---|---|---|---|---|
| #20 | 49.6–60.5s | vector shapes | (to fill from the images: what the elements form and how they move) | push in 12%/s, picture drifts up | ground #253da2 · #4756a9 #6d6da9 #938083 #322d59 · drawn #171125 #ebc5a7 #958aad | — |

**Picture scenes** (a new scene whenever what is drawn moves or changes shape as a whole inside a shot. `frames/` holds first / middle / last full-size frames per scene, `scene_XX_layer.png` the drawn layer of the middle frame (background and text removed, alpha by how strongly it stands out), `frames/points/scene_XX.json` samples of that layer, one `x y r g b a` per row with x, y in 0–1. Place particles, trace lines or redraw shapes from these instead of guessing from a description. `track` in `frames/scenes.json` follows the layer's centre and spread over time)

| Scene | Shot | Time | Ground | Background glow | Drawn colours | Pieces | Area (x0 y0 x1 y1) | Motion |
|---|---|---|---|---|---|---|---|---|
| scene_01 | #20 | 49.6–51.1s | #2c3792 | #dab195, centre (0.72, 0.30), radius 0.44 | #d7af9d #0d0d25 #7b7c96 | 109 | 0.01 0.18 0.89 0.97 | zoom in 125%/s, pans (-16.4%, -2.6%)/s, points wander |
| scene_02 | #20 | 51.1–60.5s | #142c91 | #d8ba9a, centre (0.29, 0.30), radius 0.35 | #eecea8 #151427 #5186d0 | 106 | 0.03 0.25 0.99 0.97 | morphs in from the last scene, pans (-2.2%, +0.6%)/s, points wander |

Per-shot motion timeline (measured: positions in % of frame width / height, colours sampled once the element settles; read together with the key-frame strip)

<details class="ref"><summary>Motion #20 49.6–60.5s · 0 events</summary>

![#20 49.6–60.5s](shots/shot_020_strip.jpg)

- Ground #253da2; other main colours #4756a9 #6d6da9 #938083 #322d59; drawn layer #171125 #ebc5a7 #958aad
Element crops (numbers match the motion list below; L = the continuously moving layer mid-shot and at the end, S = elements that never move), full-size files in `shots/`:

![#20 49.6–60.5s](shots/shot_020_elements.jpg)

- [crop L1](shots/shot_020_ly_01.jpg) [crop L2](shots/shot_020_ly_02.jpg) · Continuous layer: 100% of the frame moves through the whole shot (x 0%–100%, y 0%–100%), e.g. drifting gradients, particle flow, breathing glow

</details>

### Edit

- Cut in the order and lengths of the shot list
- Rhythm: 3.0s per shot; transitions cut×10, dissolve×8, zoom transition×1

**Transitions**

| Time | Into shot | Transition |
|---|---|---|
| 9.4–9.5s | #4 | dissolve, 0.2s |
| 13.7–13.9s | #5 | dissolve, 0.2s |
| 19.8–20.3s | #9 | dissolve, 0.5s |
| 21.2–21.7s | #10 | dissolve, 0.5s |
| 25.6–25.7s | #11 | dissolve, 0.1s |
| 33.3–33.5s | #14 | dissolve, 0.2s |
| 39.3–39.7s | #16 | dissolve, 0.4s |
| 42.5–42.8s | #17 | dissolve, 0.3s |
| 43.9–46.7s | #18 | zoom transition, 2.8s |

## Appendix

### Shot by shot

Each shot has two parts: what is visible on screen, and how the tools infer it was made (with the basis); remake prompts last. Folded by default.

<details class="ref"><summary>#1 00:00.000–00:01.300 · 3D render + code / editor overlays (subtitles)</summary>

![shot_001](shots/shot_001.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; camera push-in; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (almost no lit / shadow edge); cool tone
- Text on objects in the scene (not subtitles): FIRE, EMPLOYEE
- Text track (subtitle/bottom): impossible / fired
- Text track (subtitle/middle): FIRE / EMPLOYEE
- Text track (text/middle): EMPLOYEE

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 41%, live action 20%, AI-generated video 18% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#2 00:01.300–00:02.133 · 3D render + code / editor overlays (subtitles)</summary>

![shot_002](shots/shot_002.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; camera push-in; key light frame left, three-quarter front; medium-soft; cool tone
- Text track (subtitle/bottom): Japan, / but
- Text track (subtitle/bottom): FIRE / EMPLOYEE

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 49%, code / template render 17%, live action 15% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 35% flat colour blocks, 95% of pixels use only 194 colours, 49% axis-aligned edges
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#3 00:02.133–00:09.467 · 3D render + code / editor overlays (subtitles)</summary>

![shot_003](shots/shot_003.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; camera push-in; key light frontal (from the camera side; both sides of the subject about equally bright); hard light (sharp shadow edge); cool tone
- Text on objects in the scene (not subtitles): STORAGE, TORAGE, WELCOME TO, TEAM, PARTY, ORDER
- Text track (subtitle/bottom): companies / something / way / worse.
- Text track (text/bottom): KER
- Text track (text/bottom): KEN
- Text track (subtitle/middle): STORAGE / TORAGE / WELCOME TO / YOUR NEW ROLE!

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 38%, live action 22%, AI-generated video 20% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#4 00:09.467–00:13.766 · 3D render + code / editor overlays (subtitles, text labels)</summary>

![shot_004](shots/shot_004.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; camera pull-out; key light frontal (from the camera side; both sides of the subject about equally bright); hard light (sharp shadow edge); warm tone
- Text track (subtitle/bottom): ticking / and / with / feet up
- Text track (text/bottom): HAWAII
- Text track (subtitle/middle): 12 / 11 / 8 / 4
- Text track (subtitle/middle): 10 / 2

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 41%, live action 22%, AI-generated video 20% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#5 00:13.766–00:16.133 · 3D render + code / editor overlays (subtitles)</summary>

![shot_005](shots/shot_005.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; camera push-in; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (almost no lit / shadow edge); cool tone
- Text track (subtitle/bottom): 'qo! / says, / is / nothing
- Text track (subtitle/middle): APR / MON

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 49%, code / template render 18%, live action 14% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 36% flat colour blocks, 95% of pixels use only 133 colours, 52% axis-aligned edges
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#6 00:16.133–00:17.500 · 3D render + code / editor overlays (subtitles)</summary>

![shot_006](shots/shot_006.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; right of centre; camera push-in; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (almost no lit / shadow edge); cool tone
- Text track (subtitle/bottom): until / sixand
- Text track (subtitle/middle): APR / MON / 7

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 49%, live action 17%, AI-generated video 16% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#7 00:17.500–00:19.233 · 3D render + code / editor overlays (subtitles, text labels)</summary>

![shot_007](shots/shot_007.jpg)

**Visible on screen** (check against the frames)
- Framing / light: close-up; centred; camera push-in; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (almost no lit / shadow edge); cool tone
- Text track (subtitle/bottom): thinking, / Wait, / getting / for
- Text track (subtitle/middle): 9:41 / +$4,850 / PAYROLL DEPOSIT / deposited
- Text track (text/middle): 9:41
- Text track (text/middle): OUT OF ORDER

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 59%, code / template render 23%, live action 6% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 47% flat colour blocks, 95% of pixels use only 67 colours, 66% axis-aligned edges
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#8 00:19.233–00:20.066 · 3D render + code / editor overlays (subtitles)</summary>

![shot_008](shots/shot_008.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; right of centre; camera push-in; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (almost no lit / shadow edge); cool tone
- Text track (subtitle/bottom): this. / OUT OF ORD / first

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 50%, code / template render 18%, live action 14% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 40% flat colour blocks, 95% of pixels use only 131 colours, 49% axis-aligned edges
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#9 00:20.066–00:21.433 · 3D render + code / editor overlays (subtitles)</summary>

![shot_009](shots/shot_009.jpg)

**Visible on screen** (check against the frames)
- Framing / light: close-up; centred; camera push-in; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (almost no lit / shadow edge); cool tone
- Text track (subtitle/bottom): it's / paradise.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 37%, live action 25%, AI-generated video 23% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#10 00:21.433–00:25.700 · 3D render + code / editor overlays (subtitles, text labels, title)</summary>

![shot_010](shots/shot_010.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; camera push-in; key light frame left, three-quarter front; soft light (wide lit-to-shadow ramp); cool tone
- Text on objects in the scene (not subtitles): READY, 0 0, 00, No new mail, Your inbox is empty.
- Text track (subtitle/bottom): Then / KEN / your coworkers / start
- Text track (subtitle/bottom): Inbox (0) / No new mail
- Text track (subtitle/bottom): No reynail / Checking for Mail.. / Your inbox is empty.
- Text track (subtitle/middle): TEAN / HONN / ORDER / FRI

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 38%, live action 24%, AI-generated video 22% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#11 00:25.700–00:28.766 · 3D render + code / editor overlays (subtitles, text labels, styled text)</summary>

![shot_011](shots/shot_011.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; camera pull-out; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (almost no lit / shadow edge); cool tone
- Text track (subtitle/bottom): already / someone / else's / photos
- Text track (subtitle/middle): VEL / NOV
- Text track (text/middle): salmy
- Text track (subtitle/middle): FIRE / FR

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 39%, live action 23%, AI-generated video 21% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#12 00:28.766–00:29.666 · 3D render + code / editor overlays (subtitles, text labels)</summary>

![shot_012](shots/shot_012.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; camera pull-out; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (almost no lit / shadow edge); warm tone
- Text track (subtitle/bottom): your / pops
- Text track (text/middle): NOV
- Text track (text/middle): FRI
- Text track (text/middle): 18

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 62%, code / template render 30%, live action 2% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 56% flat colour blocks, 95% of pixels use only 30 colours, 62% axis-aligned edges
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#13 00:29.666–00:33.399 · 3D render + code / editor overlays (subtitles)</summary>

![shot_013](shots/shot_013.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; camera push-in; key light frame left, three-quarter front; hard light (sharp shadow edge); neutral tone
- Text track (subtitle/bottom): his head / big / smile / how

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 52%, code / template render 19%, live action 12% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 41% flat colour blocks, 95% of pixels use only 95 colours, 40% axis-aligned edges
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#14 00:33.399–00:36.466 · 3D render + code / editor overlays (subtitles)</summary>

![shot_014](shots/shot_014.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; camera push-in; key light frontal (from the camera side; both sides of the subject about equally bright); medium-soft; warm tone
- Text track (subtitle/bottom): the guy in / thecorner / doing / three

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 43%, live action 21%, AI-generated video 19% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#15 00:36.466–00:39.633 · 3D render + code / editor overlays (subtitles, animated sticker / GIF)</summary>

![shot_015](shots/shot_015.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium shot; centred; camera push-in; key light frame right, three-quarter front; hard light (sharp shadow edge); cool tone
- Text track (subtitle/bottom): happier / anyone / 00 / the building.

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 33%, live action 26%, AI-generated video 24% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#16 00:39.633–00:42.566 · 3D render + code / editor overlays (subtitles, animated sticker / GIF)</summary>

![shot_016](shots/shot_016.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium shot; centred; camera push-in; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (almost no lit / shadow edge); cool tone
- Text track (subtitle/bottom): fine. / kick / feetup / next
- Text track (text/middle): V
- Text track (subtitle/middle): APR / MON / 28

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 44%, live action 20%, AI-generated video 19% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#17 00:42.566–00:45.266 · 3D render + code / editor overlays (subtitles)</summary>

![shot_017](shots/shot_017.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; camera push-in; key light frontal (from the camera side; both sides of the subject about equally bright); medium-soft; cool tone
- Text track (subtitle/bottom): Monday / walkin / and / gone.
- Text track (subtitle/middle): APR / MON / 28 / B

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 52%, code / template render 18%, live action 12% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 38% flat colour blocks, 95% of pixels use only 90 colours, 39% axis-aligned edges
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#18 00:45.266–00:47.566 · 3D render + code / editor overlays (subtitles)</summary>

![shot_018](shots/shot_018.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; left of centre; camera push-in; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (almost no lit / shadow edge); cool tone
- Text track (subtitle/bottom): pushed / his desk / cleared, / nobody
- Text track (subtitle/middle): CARE / DEVELOPNENT / LROOM

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 38%, live action 22%, AI-generated video 21% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#19 00:47.566–00:49.633 · 3D render + code / editor overlays (subtitles); brings in real material (UI screenshot)</summary>

![shot_019](shots/shot_019.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; camera push-in; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (almost no lit / shadow edge); cool tone
- Text on objects in the scene (not subtitles): CAR, DEVELOPI, ROOM
- Text track (subtitle/bottom): tell you / went. / see, / Japanese
- Text track (subtitle/middle): CAR / DEVELOPI / ROOM / PUSH
- Text track (subtitle/middle): ++1785 / ROOM / +JPH

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 49%, code / template render 20%, live action 13% (deterministic)
- Material: mixed (includes real material): UI screenshot
  - UI screenshot: a light UI panel holding 7 text items (6 of them small type)
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 41% flat colour blocks, 95% of pixels use only 121 colours, 58% axis-aligned edges
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender; real material the user must supply: UI screenshot (part of the frame x0% y18% w100% h78%)

</details>

<details class="ref"><summary>#20 00:49.633–01:00.499 · code / template render</summary>

![shot_020](shots/shot_020.jpg)

**Visible on screen** (check against the frames)
- Text track (text in the picture/bottom): law / almost / impossible / tofire
- Text track (text in the picture/bottom): DEVELOPMENT / ROOM
- Text track (text in the picture/middle): ELECTRICAL PANEL / FIRE / PUSH / CAREER
- Text track (text in the picture/middle): DEVELOPMENT / ROOM / AW / ++  7HRS

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: code / template render 24%, 3D render 24%, live action 19% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (100% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: Code render: have a strong coding model (such as Claude Opus 5.5 or later, or the Gemini 4 series) rebuild it in code from the rhythm, key frames and layout, optionally on an HTML video framework such as HyperFrames or Remotion; 100% controllable, no video model needed

</details>

### Metadata clues

- Encoder: `Lavf63.1.102`
- platform: YouTube

### Notes

- Deterministic forensics is reliable on motion, whole-frame pan/zoom, rendered texture and 24→30 fps conversion; telling live action from AI from 3D needs image reading (a VLM or an AI assistant's review), and a look at the frames yourself.
- Platform transcoding usually strips metadata; missing metadata proves nothing.
- The full data is in `breakdown.json`; the package for models starts at `VIDEO.md`.

---

Made with [REA-VIDEO](https://github.com/JuneYaooo/rea-video) · https://github.com/JuneYaooo/rea-video
