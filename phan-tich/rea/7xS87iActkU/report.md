# How this video was made: 7xS87iActkU.mp4

**How it was made**: Mixed production: live action or AI, to confirm 87% + 3D render 13%

- 1:05 · vertical 9:16 · 15 shots, 4.3s each on average
- Confidence 46%, based on: tool measurements
- ⚠️ **No image model has looked at the picture yet**: live action / AI / 3D / code render come from pixel statistics only and are often wrong across the board after platform transcoding. Turn on a VLM or have an agent review the shots before remaking from this report
- ⚠️ 16 points are uncertain, see “Open questions”

![storyboard](storyboard.jpg)

# Part one · Breakdown: how this video is built

## Production pipeline at a glance

| Stage | What this video uses | Remake approach |
|---|---|---|
| **Base picture** | live action 10 shots (87%), to confirm, 3D render 5 shots (13%); includes real material in 10 shots (88%) | filmed in 4 scenes; AI in 3 generations |
| **Packaging** | 3 subtitle lines (middle, up to 1 rows): white text, black outline, keywords highlighted in black, line height 1.9%; entrance: hard in×3; styled text ×3 (large size, brown fill, tilted, red fill, multi-colour / gradient): "VANDER", "00", "The Red Mesa H"; text label ×150 (3 of them follow an object): "Hesawed", "gaps", "railroad", "every39", "feet.", "two" …; SFX hits on: text label in ×15, cut ×1; Placed by spoken line ×1 (with new wording they follow the line, not the old second): styled text "The Red Mesa H" → 0.0s into "CLACK LINE!" | export `packaging/subtitles.srt` for timeline alignment |
| **Sound** | voice（human recording）, 11 distinct effects (17 hits) | voice: record it yourself; effects: add from a library at the listed times |

## Content and structure

- No narrative line this time (what each shot is doing in the story needs AI image reading); the “Picture” column of the shot list is a start

**Script** (local speech recognition, unchecked; trust on-screen subtitles for names and homophones)

<details class="ref"><summary>all 13 lines</summary>

| Time | Who | Line | Delivery |
|---|---|---|---|
| 0.0–13.3s | narration | He saw gaps into a railroad every 39 feet you see two companies are racing to build a railroad along a canyon so deep you can't see the bottom and whoever finishes first gets the whole country's busin | measured: rate fast (3.4 words/s), wide pitch movement |
| 13.4–16.9s | narration | And when his boss sees a finger wide gap between every single rail, | measured: rate fast (3.6 words/s), wide pitch movement |
| 16.9–21.3s | narration | his face goes purple you're wrecking my railroad, but he won't close a single one, | measured: rate fast (3.4 words/s), wide pitch movement |
| 21.3–25.7s | narration | the other company lays their rails end to end, perfectly smooth and finishes first, | measured: rate normal (3.2 words/s), wide pitch movement |
| 25.7–28.5s | narration | their trains glide across the canyon without a sound. | measured: rate normal (3.2 words/s), flatter than the other lines |
| 28.6–31.0s | narration | While his go click ity clack over every gap, | measured: rate fast (3.8 words/s), wide pitch movement |
| 31.0–36.2s | narration | the newspapers start calling it the clickety cl line and everyone switches to the quiet trains, | measured: rate normal (3.1 words/s), wide pitch movement |
| 36.2–41.9s | narration | then summer comes and something weird happens his gaps start shrinking in May you can fit a coin in them. | measured: rate fast (3.5 words/s), wide pitch movement |
| 42.0–45.4s | narration | By July, barely a sheet of paper and his boss is thrilled see, | measured: rate fast (3.8 words/s), wide pitch movement |
| 45.4–49.1s | narration | even your gaps know you were wrong Meanwhile on the perfect railroad, | measured: rate normal (3.2 words/s), wide pitch movement |
| 49.1–52.0s | narration | the rails have started groaning in the afternoon sun, | measured: rate normal (3.1 words/s), wide pitch movement, lower than this speaker's other lines |
| 52.0–59.2s | narration | pushing against each other like they want to get out on the hottest day anyone can remember his gaps finally close Ra touching rail. | measured: rate normal (3.3 words/s), wide pitch movement |
| 59.3–65.2s | narration | And halfway across the canyon, the perfect railroad kicks sideways like a snake right as a train rolls onto it. | measured: rate fast (3.4 words/s), wide pitch movement |

</details>

## Shot list

| # | Frame | Time | Picture | Camera | Made with |
|---|---|---|---|---|---|
| 1 | ![#1](shots/shot_001_first.jpg) | 0:00.0 · 3.7s | — | smooth move | live action |
| 2 | ![#2](shots/shot_002_first.jpg) | 0:03.7 · 3.9s | — | smooth move | live action |
| 3 | ![#3](shots/shot_003_first.jpg) | 0:07.6 · 0.9s | — | smooth move | 3D render |
| 4 | ![#4](shots/shot_004_first.jpg) | 0:08.5 · 0.7s | — | static (subject moves) | 3D render |
| 5 | ![#5](shots/shot_005_first.jpg) | 0:09.2 · 2.5s | — | smooth move | 3D render |
| 6 | ![#6](shots/shot_006_first.jpg) | 0:11.7 · 16.7s | — | handheld shake | live action |
| 7 | ![#7](shots/shot_007_first.jpg) | 0:28.4 · 2.8s | — | smooth move | 3D render |
| 8 | ![#8](shots/shot_008_first.jpg) | 0:31.2 · 12.8s | — | smooth move | live action |
| 9 | ![#9](shots/shot_009_first.jpg) | 0:44.0 · 4.0s | — | smooth move | live action |
| 10 | ![#10](shots/shot_010_first.jpg) | 0:48.0 · 6.4s | — | smooth move | live action |
| 11 | ![#11](shots/shot_011_first.jpg) | 0:54.4 · 3.6s | — | smooth move | live action |
| 12 | ![#12](shots/shot_012_first.jpg) | 0:57.9 · 1.5s | — | smooth move | live action |
| 13 | ![#13](shots/shot_013_first.jpg) | 0:59.4 · 3.5s | — | smooth move | live action |
| 14 | ![#14](shots/shot_014_first.jpg) | 1:03.0 · 1.3s | — | smooth move | 3D render |
| 15 | ![#15](shots/shot_015_first.jpg) | 1:04.2 · 0.9s | — | smooth move | live action |

## Cast, scenes and props

- No cast extracted this time (needs AI image reading); shots where the face detector saw a face (person or character): #6, #9

## Camera and lighting

- Framing: shot size medium close-up 100%; subject is the in-focus region (no face; shot size is an estimate)
- Camera: moving camera (gimbal / handheld pan) 71%, handheld 29%; typical move push-in
- Lighting: soft frontal light (flat light). Key light frontal (from the camera side; both sides of the subject about equally bright), at subject height; lighting ratio about 1.1:1 (0.1 stops); medium-soft; colour temperature cool (daylight / cool-white LED); background clearly blurred (shallow depth of field / portrait mode)
- Grade: vivid, high saturation; high saturation, normal contrast, lifted blacks (greyish shadows), overall cool
- Format: handheld product shots (unboxing / selling / POV) (face as subject 0%, objects / hands as subject 100%, handheld 100%)

<details class="ref"><summary>Per-item measurements and image readings (6)</summary>

| Aspect | Item | Verdict | Sources |
|---|---|---|---|
| Framing | shot size | medium close-up | measured |
| Camera | camera support | moving camera (gimbal / handheld pan) | measured |
| Lighting | soft / hard | medium-soft | measured |
| Lighting | colour temperature | cool (daylight / cool-white LED) | measured |
| Grade | colour grade | vivid, high saturation | measured |
| Format | video format | handheld product shots (unboxing / selling / POV) | measured |

- Note: lighting ratio, soft / hard, colour temperature and shot size are measured on the subject's pixels (the face when there is one, otherwise the in-focus region, which is an estimate); platform transcodes crush the shadows, so hardness and fill read conservative; camera angle, light source, catchlight and rim light follow the image readers. Where measurement and readers disagree, both are listed.

</details>

## Packaging layer (subtitles / styled text / stickers / sound-effect hits)

- 3 subtitle lines (middle, up to 1 rows): white text, black outline, keywords highlighted in black, line height 1.9%; entrance: hard in×3
- styled text ×3 (large size, brown fill, tilted, red fill, multi-colour / gradient): "VANDER", "00", "The Red Mesa H"
- text label ×150 (3 of them follow an object): "Hesawed", "gaps", "railroad", "every39", "feet.", "two" …
- SFX hits on: text label in ×15, cut ×1
- Placed by spoken line ×1 (with new wording they follow the line, not the old second): styled text "The Red Mesa H" → 0.0s into "CLACK LINE!"

<details class="ref"><summary>text timeline (120 rows)</summary>

| Time | Kind | Text | Style | In / out | SFX |
|---|---|---|---|---|---|
| 0.00–0.10s | text label | Hesawed | white text, black outline, line height 3.8% (about 74px) | hard out | — |
| 0.50–0.60s | text label | gaps | white text, black outline, line height 4.8% (about 92px) | hard in / hard out | click |
| 1.00–1.60s | text label | railroad | white text, black outline, line height 3.6% (about 70px) | fade in / hard out | — |
| 2.00–2.60s | text label | every39 | white text, black outline, line height 4.8% (about 92px) | hard in / hard out | — |
| 3.00–3.20s | text label | feet. | white text, black outline, cyan box, line height 3.8% (about 74px) | hard in / hard out | — |
| 3.50–3.60s | text label | two | white text, black outline, line height 4.2% (about 81px) | hard in / hard out | — |
| 4.00–4.20s | text label | companies | white text, black outline, line height 4.1% (about 78px) | hard in / hard out | — |
| 4.50–4.60s | text label | racing | white text, black outline, line height 5.1% (about 98px) | hard in / hard out | — |
| 5.00–5.10s | text label | build | white text, black outline, line height 4.0% (about 76px) | hard in / hard out | — |
| 5.40–5.90s | text label | railroad | white text, black outline, line height 4.0% (about 76px) | hard in | — |
| 6.00–7.40s | text label | so deep | white text, black outline, line height 4.8% (about 92px) | fade in | — |
| 7.40–7.80s | text label | can't | white text, black outline, line height 4.5% (about 85px) | hard out | — |
| 7.80–8.10s | text label | bottom. | white text, black outline, line height 4.1% (about 79px) | hard in / hard out | — |
| 8.50–8.60s | text label | whoever | white text, black outline, line height 4.3% (about 83px) | hard in / hard out | ding |
| 9.00–9.40s | text label | finishes | white text, black outline, line height 4.5% (about 85px) | hard in / hard out | — |
| 9.40–9.80s | text label | first | white text, black outline, line height 4.8% (about 92px) | hard in / hard out | — |
| 10.00–10.10s | text label | whole | white text, black outline, line height 4.6% (about 89px) | hard in / hard out | — |
| 10.50–10.60s | text label | FIRST LINE IN | blue text, bold, line height 3.9% (about 75px) | hard in / hard out | — |
| 10.50–10.60s | text label | GETSITALL! | pink text, line height 4.0% (about 76px) | hard in / hard out | — |
| 10.50–11.00s | text label | country's | white text, black outline, line height 4.5% (about 85px) | hard in | — |
| 11.00–11.10s | text label | FIRST LINE IN | blue text, blue outline, bold, line height 5.6% (about 108px) | hard in / hard out | — |
| 11.00–11.10s | text label | GETSIT ALL! | pink text, purple box, line height 6.7% (about 129px) | hard in / hard out | — |
| 11.00–11.10s | text label | business. | white text, black outline, line height 3.7% (about 70px) | hard in / hard out | — |
| 11.30–11.60s | text label | He's | white text, black outline, line height 4.4% (about 84px) | hard in / hard out | — |
| 12.00–13.10s | subtitle | 00 | white text, black outline, line height 3.5% (about 67px) | hard in / hard out | — |
| 12.00–13.10s | text label | on the job. | white text, black outline, line height 4.4% (about 84px) | slide in / fade out | — |
| 13.50–13.60s | text label | his boss | white text, black outline, blue box, line height 3.8% (about 74px) | hard in / hard out | — |
| 14.00–14.10s | text label | 60 | white text, black outline, line height 8.4% (about 162px) | hard in / hard out | ding |
| 14.00–14.10s | text label | a finger | white text, black outline, line height 4.1% (about 79px) | hard in / hard out | — |
| 14.40–14.70s | text label | wide | white text, black outline, line height 4.1% (about 79px) | hard in / hard out | — |
| 14.50–14.60s | text label | O ⏎ O | yellow text, brown outline, bold, line height 1.1% (about 22px) | hard in / hard out | — |
| 15.00–15.10s | text label | gap | white text, black outline, line height 4.5% (about 85px) | hard in / hard out | — |
| 15.50–15.60s | text label | every | white text, black outline, line height 4.1% (about 78px) | hard in / hard out | whoosh |
| 16.00–16.30s | text label | single | white text, black outline, line height 4.5% (about 87px) | hard in / hard out | — |
| 16.50–16.60s | text label | his | white text, black outline, line height 4.5% (about 85px) | hard in / hard out | — |
| 17.00–17.10s | text label | goes | white text, black outline, line height 4.9% (about 94px) | hard in / hard out | other |
| 18.00–18.10s | text label | You're | white text, black outline, yellow box, line height 4.5% (about 87px) | hard in / hard out | — |
| 18.30–19.10s | text label | my railroad. | white text, black outline, line height 4.4% (about 85px) | hard in / hard out | — |
| 19.50–19.60s | text label | he won't | white text, black outline, line height 4.1% (about 79px) | hard in / hard out | — |
| 19.80–20.20s | text label | closea | white text, black outline, line height 4.3% (about 83px) | hard in | — |
| 20.40–20.70s | text label | single | white text, black outline, line height 4.7% (about 90px) | hard in | — |
| 20.70–21.10s | text label | one. | white text, black outline, line height 4.0% (about 76px) | hard out | — |
| 21.50–21.60s | text label | The other | white text, black outline, line height 4.3% (about 83px) | hard in / hard out | — |
| 22.00–22.10s | text label | company | white text, black outline, line height 3.9% (about 75px) | hard in / hard out | — |
| 22.50–22.60s | text label | rails | white text, black outline, line height 4.4% (about 84px) | hard in / hard out | — |
| 23.00–23.60s | text label | end | white text, black outline, line height 4.6% (about 89px) | hard in / fade out | — |
| 24.00–24.10s | text label | perfectly | white text, black outline, line height 4.8% (about 92px) | hard in / hard out | ding |
| 24.50–24.60s | text label | smooth | white text, black outline, line height 4.5% (about 87px) | hard in / hard out | — |
| 25.00–25.10s | text label | finishes | white text, black outline, line height 4.1% (about 78px) | hard in / hard out | — |
| 25.50–25.60s | text label | first. | white text, black outline, line height 4.4% (about 84px) | hard in / hard out | ding |
| 26.00–26.10s | text label | trains | white text, black outline, line height 4.1% (about 79px) | hard in / hard out | — |
| 26.50–26.60s | styled text | VANDER | brown text, blue box, line height 13.2% (about 253px) | hard in / hard out | — |
| 26.90–28.50s | text label | without a sound | white text, black outline, line height 3.5% (about 68px) | hard in | — |
| 28.50–28.60s | text label | REDCANYONSHORT | orange text, green outline, line height 2.0% (about 39px) | hard in / hard out | — |
| 28.50–28.60s | text label | LIN | orange text, grey box, line height 1.3% (about 26px) | hard in / hard out | — |
| 28.50–28.60s | text label | while | white text, black outline, pink box, bold, line height 3.6% (about 69px) | hard in / hard out | — |
| 28.90–29.30s | text label | his go | white text, black outline, line height 5.2% (about 99px) | hard in | — |
| 29.50–29.60s | text label | clickety | white text, black outline, yellow box, line height 4.9% (about 94px) | hard in / hard out | — |
| 29.90–30.10s | text label | lover | white text, black outline, line height 4.0% (about 76px) | hard in / hard out | — |
| 30.00–30.20s | styled text | 00 | white text, black outline, line height 7.6% (about 146px) | hard in / fade out | — |
| 30.50–30.60s | text label | every gap. | white text, black outline, blue box, line height 4.1% (about 79px) | hard in / hard out | — |
| 31.00–31.10s | text label | RGOL | brown text, orange outline, bold, line height 1.3% (about 26px) | hard in / hard out | — |
| 31.00–31.80s | text label | newspapers | white text, black outline, grey box, line height 3.4% (about 65px) | fade out | — |
| 31.50–33.10s | text label | THE CLICKETY ⏎ CLACK LINE! | brown text, line height 2.7% (about 52px) | type-on / fade out (bounces / changes colour midway) | — |
| 31.50–32.10s | text label | CLACK LINE! | grey text, line height 2.4% (about 46px) | fade in / hard out | — |
| 32.00–33.30s | text label | callingit | white text, black outline, line height 4.8% (about 93px) | fade in / hard out | — |
| 32.50–33.10s | text label | PRICE TIVEEENTS | yellow text, keywords highlighted in yellow, bold, line height 1.1% (about 20px) | hard in / fade out | — |
| 33.50–33.60s | text label | DERGOLD | brown text, keywords highlighted in orange, line height 1.2% (about 24px) | hard in / hard out | — |
| 33.50–33.60s | text label | FPACIFIC | brown text, line height 1.2% (about 24px) | hard in / hard out | — |
| 33.50–33.60s | text label | The Red Mesa Herald | red text, line height 3.0% (about 59px) | hard in / hard out | — |
| 33.50–33.60s | text label | and | white text, black outline, bold, line height 3.2% (about 61px) | hard in / hard out | — |
| 33.50–33.60s | text label | HE CLICKETY ⏎ CLACK LINE! | brown text, line height 3.2% (about 61px) | hard in / hard out | — |
| 34.00–34.10s | styled text | The Red Mesa Herald ⏎ THE CLICKETY | red text, keywords highlighted in brown, line height 1.9% (about 36px) | hard in / hard out | — |
| 34.00–34.10s | subtitle | CLACK LINE! | red text, keywords highlighted in black, line height 1.9% (about 36px) | hard in / hard out | — |
| 34.00–34.10s | text label | everyone | white text, black outline, line height 3.8% (about 74px) | hard in / hard out | — |
| 34.50–34.60s | text label | switches | white text, black outline, line height 3.9% (about 75px) | hard in / hard out | — |
| 35.00–35.10s | text label | ALLABOARD! | red text, line height 6.3% (about 122px) | hard in / hard out | — |
| 35.00–35.60s | text label · follows an object | RED CANYON SHOMT LINE | orange text, orange box, line height 4.0% (about 77px) | slide in | — |
| 35.00–35.10s | text label | the quiet | white text, black outline, line height 4.5% (about 85px) | hard in / hard out | — |
| 35.50–35.60s | text label | ALLABOARD! | red text, orange outline, line height 5.5% (about 107px) | hard in / hard out | — |
| 35.50–35.60s | text label | X | black text, line height 0.5% (about 11px) | hard in / hard out | — |
| 35.50–35.60s | text label | 00 | white text, black outline, line height 2.0% (about 39px) | hard in / hard out | — |
| 35.50–35.60s | text label | trains. | white text, black outline, keywords highlighted in orange, line height 4.5% (about 87px) | hard in / hard out | — |
| 35.70–36.10s | text label | 1SSO | white text, line height 1.5% (about 28px) | type-on / hard out | — |
| 35.90–36.10s | text label | summer | white text, black outline, bold, line height 3.1% (about 60px) | hard in / hard out | — |
| 36.00–36.10s | text label | CALENDAR ⏎ 1880 | orange text, red outline, line height 2.5% (about 48px) | hard in / hard out | — |
| 36.00–36.10s | text label | for the Year | red text, line height 1.9% (about 36px) | hard in / hard out | — |
| 36.00–36.10s | text label | MAY | red text, white outline, line height 4.4% (about 84px) | hard in / hard out | — |
| 36.00–36.10s | text label | 60 | white text, keywords highlighted in grey, line height 1.0% (about 20px) | hard in / hard out | — |
| 36.00–36.10s | text label | 20 | grey text, keywords highlighted in white, line height 1.0% (about 20px) | hard in / hard out | — |
| 36.20–36.60s | text label | comes | white text, black outline, line height 3.7% (about 70px) | hard in / hard out | — |
| 37.00–37.10s | text label | and | white text, black outline, line height 4.2% (about 81px) | hard in / hard out | — |
| 37.40–37.60s | text label | something | white text, black outline, line height 4.6% (about 89px) | hard in / hard out | — |
| 38.00–38.10s | text label | happens. | white text, black outline, line height 4.5% (about 87px) | hard in / hard out | — |
| 38.40–38.60s | text label | His | white text, black outline, line height 4.3% (about 83px) | hard in / hard out | — |
| 38.90–39.30s | text label | gaps | white text, black outline, line height 4.5% (about 85px) | hard in | — |
| 39.00–40.10s | text label · follows an object | 1880 | orange text, red box, keywords highlighted in orange, line height 1.5% (about 29px) | slide in / fade out (bounces / changes colour midway) | — |
| 39.50–39.60s | text label | shrinking | white text, black outline, line height 4.5% (about 87px) | hard in / hard out | — |
| 39.60–40.10s | text label | n | — | hard in / hard out | — |
| 40.00–40.80s | text label | May. | white text, black outline, line height 4.9% (about 94px) | fade in | — |
| 40.50–40.60s | text label | MAY | white text, keywords highlighted in red, line height 1.6% (about 31px) | hard in / hard out | — |
| 40.80–41.20s | text label | a coin | white text, black outline, line height 4.2% (about 81px) | hard in / hard out | — |
| 41.00–42.10s | text label · follows an object | CALENDAR ⏎ 1880 | orange text, red box, keywords highlighted in orange, line height 1.4% (about 27px) | hard out (bounces / changes colour midway) | — |
| 41.20–41.90s | text label | in them | white text, black outline, line height 4.3% (about 83px) | hard in / hard out | pop |
| 41.50–41.80s | text label | 1880 | orange text, red box, line height 2.4% (about 46px) | hard in / hard out | — |
| 41.90–42.10s | text label | July. | white text, black outline, line height 5.9% (about 113px) | hard out | — |
| 42.00–42.10s | text label | IUNI | white text, line height 1.1% (about 21px) | hard in / hard out | ding |
| 42.40–42.80s | text label | Barely | white text, black outline, line height 5.1% (about 98px) | hard in / fade out | — |
| 42.50–42.70s | text label | 1880 | orange text, red box, line height 1.2% (about 24px) | hard in / hard out | — |
| 42.50–42.70s | text label | JULY | white text, line height 1.8% (about 35px) | hard in / hard out | — |
| 43.00–43.40s | text label | asheet | white text, black outline, line height 4.4% (about 84px) | hard in | — |
| 43.40–43.90s | text label | paper | white text, black outline, line height 4.7% (about 90px) | — | — |
| 44.00–44.10s | text label | JULY | white text, keywords highlighted in grey, line height 1.3% (about 26px) | hard in / hard out | — |
| 44.00–44.60s | text label | bossis | white text, black outline, line height 4.5% (about 85px) | hard out | — |
| 44.80–45.50s | text label | thrilled. | black text, white outline, line height 4.4% (about 84px) | — | ding |
| 45.50–45.60s | subtitle | O | yellow text, brown outline, bold, line height 1.6% (about 30px) | hard in / hard out | — |
| 45.50–45.70s | text label | See, | white text, black outline, line height 5.2% (about 100px) | hard in / hard out | — |
| 46.00–46.30s | text label | even | white text, black outline, line height 3.6% (about 69px) | hard in | — |
| 46.30–46.90s | text label | yourgaps | white text, black outline, line height 4.5% (about 85px) | hard out | — |
| 46.90–47.20s | text label | youwere | white text, black outline, line height 3.7% (about 70px) | hard in / fade out | — |

</details>

| Time | Layer | Spoken line |
|---|---|---|
| 34.00s | styled text "The Red Mesa H" | 0.0s into "CLACK LINE!" |

- Remake: import `packaging/subtitles.srt` into your editor and replace the words; styled version in `packaging/overlays.ass`

## Sound

**Voice**

- Source: human recording
- Remake: record it yourself: phone or lavalier mic close to the mouth, in a quiet room; rewrite the lines from the script table

**Sound effects** (17 hits, 11 distinct sounds)

| Sound | Listen | Type | Times used | At | On screen |
|---|---|---|---|---|---|
| F1 | [listen](sfx/sfx_01.wav) | click | 1 | 0.6s | text label "gaps" appears |
| F2 | [listen](sfx/sfx_02.wav) | ding | 4 | 7.0s, 24.1s, 25.5s, 44.9s | text label "perfectly" appears; text label "first." appears; text label "thrilled." appears |
| F3 | [listen](sfx/sfx_03.wav) | ding | 1 | 8.4s | text label "whoever" appears |
| F4 | [listen](sfx/sfx_04.wav) | click | 1 | 11.6s | cut |
| F5 | [listen](sfx/sfx_05.wav) | ding | 3 | 13.9s, 49.8s, 62.9s | text label "60" appears; text label "started" appears; text label "right" appears |
| F6 | [listen](sfx/sfx_06.wav) | whoosh | 1 | 15.3s | text label "every" appears |
| F7 | [listen](sfx/sfx_07.wav) | other | 1 | 17.0s | text label "goes" appears |
| F8 | [listen](sfx/sfx_08.wav) | pop | 1 | 41.3s | text label "in them" appears |
| F9 | [listen](sfx/sfx_09.wav) | ding | 1 | 42.2s | text label "IUNI" appears |
| F10 | [listen](sfx/sfx_10.wav) | ding | 2 | 50.6s, 52.4s | text label "groaning" appears; text label "against" appears |
| F11 | [listen](sfx/sfx_11.wav) | other | 1 | 58.8s | text label "And" appears |

- Remake: play each sound, find a similar one in your editor's library and place it at the times under “At”

**Listen to the tracks**

- voice: [stems/vocals.wav](stems/vocals.wav)

<details class="ref"><summary>Sound measurements and evidence</summary>

![audio](audio.png)

- Loudness -16.9 dBFS, peak -2.2 dBFS
- sound runs across cuts, laid in post as one bed (background changes 5.6dB at cuts vs 5.8dB within shots)
- Voice on 70% of the duration, pitch about 195.1Hz
- Voice source: human recording (human recording 73%, TTS voice-over 20%, native dialogue from the AI video model 7%)
  - 87% of the picture leans live footage (not yet confirmed by an image reader): the voice is most likely location sound or a human voice-over

</details>

## Open questions

- The VLM did not run (No VLM; live action / AI / 3D are told apart from pixel statistics only, so confidence is limited. An agent that can see images: run rea-video review, look at each shot and merge with apply-review; otherwise configure a VLM: set GEMINI_API_KEY to use Gemini directly; for another multimodal model (GPT-4o, Doubao, Qwen-VL...), set REA_VLM_BASE_URL, REA_VLM_API_KEY and REA_VLM_MODEL. Then rerun with --vlm): live action / AI / 3D is decided by signal forensics alone; configure a multimodal model and rerun with --vlm, or have an agent review the frames
- Shot #1 (0.0–3.7s): Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Shot #2 (3.7–7.6s): Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Shot #4 (8.5–9.2s): 3D render at only 57% confidence, runner-up code / template render
- Shot #5 (9.2–11.7s): 3D render at only 36% confidence, runner-up live action
- Shot #6 (11.7–28.4s): Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Shot #7 (28.4–31.2s): 3D render at only 29% confidence, runner-up live action
- Shot #8 (31.2–44.0s): Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Shot #9 (44.0–48.0s): Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Shot #10 (48.0–54.4s): Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Shot #11 (54.4–57.9s): Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Shot #12 (57.9–59.4s): Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Shot #13 (59.4–63.0s): Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Shot #14 (63.0–64.2s): 3D render at only 38% confidence, runner-up live action
- Shot #15 (64.2–65.2s): Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- No AI listened to the soundtrack: real voice versus TTS is inferred from the waveform; the effects were found on the separated effects track and their types are estimated from the sound. Play the stems and each effect under “Sound” to check

# Part two · Remake plan

Planned for **MiniMax H3 / H3 Max**: ≤15 s per call, several shots per call, takes reference video (3 clips, ≤15 s in all), ≤9 reference images, first / last frame, native sound. Name another model and the split, lengths and prompts are redone for it.

## Remake it yourself: do it in this order

Copy the method and the rhythm, not the pictures: keep what each part does and fill it with your own content and material.

This is a tabletop / unboxing / product. Do the steps in this order; the detail for each is in the matching subsection below.

1. **Write the content**: replace the original's 13 lines with your own (script table under “Sound”); pictures follow the shot list
2. **Shoot**: 4 scenes, shoot each scene in one go; phone held vertical, mostly medium close-up; light: soft frontal light (flat light) — a large source from the camera side, almost no shadow on the subject: facing a window, a ring light, or a big softbox behind the camera, one large soft light straight above the desk / behind the camera (or two, symmetrical at 45°); grade: vivid, high saturation (setups under “Shoot”)
3. **Fill in the prompts**: this run had no image reading, so the shot descriptions in the units are empty; have the agent read the shots first
4. **Generate**: 3 calls (8 s), several shots each. Each shot gets one source frame for composition (subtitles erased, in `remake/refs/`), the swapped-in people, animals and products get reference images, and the prompt lists the shots in order
5. **Adapt the prompts to your model**: each unit's draft is already laid out in MiniMax H3 / H3 Max's shot, tag and audio format; refine it against the model's prompt guide before generating, or have the agent rewrite it against the guide
6. **Voice**: the original is human recording; record it yourself or use TTS; 13 lines with their pace in the script table under “Sound”
7. **Edit**: follow the order and lengths in the shot list; the original has 15 shots at 4.3s each; 9 transitions under “Edit”
8. **Subtitles and styled text**: import `packaging/subtitles.srt` and replace the words; timing and style under “Packaging layer”
9. **Sound effects**: 17; place similar ones from a library at the times under “Sound”
10. **Put it together and compare**: hand the shots you made to the agent; it places them on the original timeline, keeps the original where yours are missing, and renders a side-by-side comparison with the original

### Shoot

Shoot every shot of one scene before moving to the next; within a scene, shoot the wider sizes first and the close-ups last so the lighting is set only once. Leave about 1s of handle at both ends of every take.

**S1**: shots #1, #2, #10 (13.97s on screen)
- Lighting: soft frontal light (flat light), key light frontal, cool (daylight / cool-white LED)
- Setup medium close-up · moving camera (gimbal / handheld pan) · push-in: shots #1, #2, #10, 13.97s on screen, shoot about 20.0s

**S2**: shots #6 (16.73s on screen)
- Lighting: soft frontal light (flat light), key light frontal, cool (daylight / cool-white LED)
- Setup medium close-up · handheld · push-in: shots #6, 16.73s on screen, shoot about 18.7s

**S3**: shots #8, #9, #11–#13 (25.37s on screen)
- Lighting: soft frontal light (flat light), key light frontal, neutral (about 5000K)
- Setup medium close-up · moving camera (gimbal / handheld pan) · pull-out/push-in: shots #8, #9, #11–#13, 25.37s on screen, shoot about 35.4s

**S4**: shots #15 (0.93s on screen)
- Lighting: soft frontal light (flat light), key light frontal, warm (about 3000–4000K)
- Setup medium close-up · moving camera (gimbal / handheld pan) · pull-out: shots #15, 0.93s on screen, shoot about 2.9s

Gear (inferred from the measured light):
- one large soft light straight above the desk / behind the camera (or two, symmetrical at 45°)
- white desk or white cards to bounce; shadows go lighter

### AI generation

**3 generations, 8 s in total**

> ⚠️ G1, G2, G3: the prompts are the tool's drafts, already in MiniMax H3 / H3 Max's layout. Check them against the model's conventions and good prompts for similar shots, then put the finals into `remake/prompts.json` and have the agent check the format.

- **How it is generated**: multi-shot from key frames

| Part | Shots | Time | Length | Prepare |
|---|---|---|---|---|
| G1 | #3–#5 | 7.6–11.7s | generate 5s, trim to 4.1s | reference images |
| G2 | #7 | 28.4–31.2s | generate 4s, trim to 2.8s | reference images |
| G3 | #14 | 63.0–64.2s | generate 4s, trim to 1.3s | reference images |

<details class="ref"><summary>Why it is split this way</summary>

- Grouping: consecutive shots share a call where they fit, ≤10s per call, ≤4 shots; a long stretch is cut at a scene change first
- Inputs: the model also takes reference video, but key frames are used here: one key frame per shot fixes composition and look, swapped-in things get their own images
- Audio: the model can generate action sound effects and ambience along with the picture; the generated stretches have spoken lines: write them into the prompt in the model's format so the model speaks them with the picture, or record them separately and lip-sync afterwards; voice in the live-action stretches is recorded as before
- Packaging: the text label, styled text on the generated shots is post-production packaging: keep it out of the prompts (erased from source references) and lay it back on from the packaging timeline after generation

</details>

<details><summary>Frames to make first (5)</summary>

When swapping people or products, or switching to shot-by-shot image-to-video, prepare each shot's first frame as below:

| Shot | Role | How | Reference images | Save as |
|---|---|---|---|---|
| #3 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_003_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot003.png` |
| #4 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_004_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot004.png` |
| #5 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_005_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot005.png` |
| #7 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_007_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot007.png` |
| #14 | first frame | text-to-image (or low-denoise I2I from source frame) | `shots/shot_014_first.jpg` (source first frame: composition and style reference) | `remake/redrawn/shot014.png` |

- **#3 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject in the lower right of the frame, camera pull-out
- **#4 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium shot, subject in the lower middle of the frame
- **#5 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame, camera push-in
- **#7 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame, camera push-in
- **#14 first frame (text-to-image (or low-denoise I2I from source frame))**
  - Image prompt: Vertical 9:16. medium close-up, subject centred in frame, camera pan / track

</details>

<details><summary>G1 · shots #3–#5 · 4.1s</summary>

- reference images: source frames of shots #3, #4, #5 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; soft frontal light, hard light, cool tones, background clearly blurred.
[Shot 1] (no description: write one in the image review) (composition: <Picture 1>)
[Shot 2] At 00:00.933, the camera cuts to: (no description: write one in the image review) (composition: <Picture 2>)
[Shot 3] At 00:01.600, the camera cuts to: (no description: write one in the image review) (composition: <Picture 3>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

</details>

<details><summary>G2 · shots #7 · 2.8s</summary>

- reference images: source frames of shots #7 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; soft frontal light, hard light, cool tones, background clearly blurred.
[Shot 1] (no description: write one in the image review) (composition: <Picture 1>)
overall_soundscape: Only the natural sounds of the actions on screen.
non_diegetic_music: N/A
```

</details>

<details><summary>G3 · shots #14 · 1.3s</summary>

- reference images: source frames of shots #14 (subtitles erased)

Draft prompt (in MiniMax H3 / H3 Max's layout; check it and put the final into remake/prompts.json before generating):

```text
integrated_multimodal_description: Generate the shots below in order in one go, hard cuts between them; each shot takes composition, size and camera from its source frame image. Vertical 9:16; soft frontal light, hard light, cool tones, background clearly blurred.
[Shot 1] (no description: write one in the image review) (composition: <Picture 1>)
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

### Edit

- Cut in the order and lengths of the shot list
- Rhythm: 12.9 cuts per minute, 5.7s average live-action shot; 4 camera set-up(s) / location(s); 0 jump cut(s) and 0 punch-in(s) within the same set-up; inserts (screenshots / screen recordings / cards / stock) take 12%; 33% of cuts land in pauses of the speech; transitions cut×5, dissolve×3, shake transition×1, slide×1, wipe×2, zoom transition×2

**Transitions**

| Time | Into shot | Transition |
|---|---|---|
| 7.3–7.8s | #3 | wipe, upwards, 0.5s |
| 8.4–8.7s | #4 | wipe, 0.3s |
| 28.4–28.4s | #7 | dissolve |
| 29.8–32.6s | #8 | shake transition, 2.9s |
| 47.9–48.1s | #10 | dissolve, 0.2s |
| 52.9–55.5s | #11 | zoom transition, 2.6s |
| 57.9–58.3s | #12 | zoom transition, 0.3s |
| 59.2–59.6s | #13 | dissolve, 0.4s |
| 62.4–63.5s | #14 | slide, upwards, the new picture slides in over the old one, 1.1s |

## Appendix

### Shot by shot

Each shot has two parts: what is visible on screen, and how the tools infer it was made (with the basis); remake prompts last. Folded by default.

<details class="ref"><summary>#1 00:00.000–00:03.733 · live action + code / editor overlays (subtitles); brings in real material (live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking))</summary>

![shot_001](shots/shot_001.jpg)

**Visible on screen** (check against the frames)
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); soft frontal light (flat light); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.1 stops); soft light (almost no lit / shadow edge)
- Text track (subtitle/bottom): Hesawed / gaps / railroad / every39

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: live action 46%, AI-generated video 37%, 3D render 7% (deterministic)
- ⚠️ To confirm: Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Material: the user's real material (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking): live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking)
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.48, 247 colours, 10% flat blocks
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (98% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence

- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); it can also be remade with AI instead; real material the user must supply: live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking) (whole frame)

</details>

<details class="ref"><summary>#2 00:03.733–00:07.600 · live action + code / editor overlays (subtitles); brings in real material (live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking))</summary>

![shot_002](shots/shot_002.jpg)

**Visible on screen** (check against the frames)
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); soft frontal light (flat light); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.2:1 (0.2 stops); soft light (wide lit-to-shadow ramp)
- Text track (subtitle/bottom): companies / racing / build / railroad

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: live action 35%, AI-generated video 32%, 3D render 21% (deterministic)
- ⚠️ To confirm: Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Material: the user's real material (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking): live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking)
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.16, 301 colours, 19% flat blocks
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (98% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); it can also be remade with AI instead; real material the user must supply: live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking) (whole frame)

</details>

<details class="ref"><summary>#3 00:07.600–00:08.533 · 3D render + code / editor overlays (subtitles)</summary>

![shot_003](shots/shot_003.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; right of centre; camera pull-out; key light frontal (from the camera side; both sides of the subject about equally bright); hard light (sharp shadow edge); cool tone
- Text track (subtitle/bottom): bottom. / whoever

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 63%, code / template render 15%, live action 8% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 38% flat colour blocks, 95% of pixels use only 39 colours, 31% axis-aligned edges
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (98% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#4 00:08.533–00:09.200 · 3D render + code / editor overlays (text labels)</summary>

![shot_004](shots/shot_004.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium shot; centred; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (almost no lit / shadow edge); cool tone
- Text track (text/bottom): finishes

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 57%, code / template render 20%, live action 9% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Rendered texture: 21% flat colour blocks, 95% of pixels use only 36 colours, 54% axis-aligned edges
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (98% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#5 00:09.200–00:11.700 · 3D render + code / editor overlays (subtitles, text labels, title)</summary>

![shot_005](shots/shot_005.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; camera push-in; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (wide lit-to-shadow ramp); cool tone
- Text track (subtitle/bottom): first / whole / country's / business.
- Text track (subtitle/middle): FIRST LINE IN / GETSITALL!
- Text track (text/middle): GETSIT ALL!
- Text track (title/top): FIRST LINE IN

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 36%, live action 26%, AI-generated video 24% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (98% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#6 00:11.700–00:28.433 · live action + code / editor overlays (subtitles, text labels, styled text); brings in real material (live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking))</summary>

![shot_006](shots/shot_006.jpg)

**Visible on screen** (check against the frames)
- Camera / lighting: medium close-up; handheld; soft frontal light (flat light); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.1 stops); soft light (almost no lit / shadow edge)
- Text on objects in the scene (not subtitles): the youngest, on the job., his boss
- Text track (subtitle/bottom): the youngest / on the job. / his boss / a finger
- Text track (subtitle/middle): 00 / 60 / O
- Text track (text/middle): O
- Text track (title/top): VANDER

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: live action 59%, AI-generated video 22%, 3D render 9% (deterministic)
- ⚠️ To confirm: Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Material: the user's real material (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking): live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking)
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.25, 244 colours, 13% flat blocks
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (98% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Temporal noise 1.59, 16% of pixels unchanged frame to frame: sensor noise is present, consistent with live action

- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); it can also be remade with AI instead; real material the user must supply: live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking) (whole frame)

</details>

<details class="ref"><summary>#7 00:28.433–00:31.233 · 3D render + code / editor overlays (subtitles, styled text)</summary>

![shot_007](shots/shot_007.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; camera push-in; key light frontal (from the camera side; both sides of the subject about equally bright); hard light (sharp shadow edge); neutral tone
- Text track (subtitle/bottom): while / his go / clickety / lover
- Text track (subtitle/middle): REDCANYONSHORT / LIN / RGOL
- Text track (text/middle): 00

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 29%, live action 28%, AI-generated video 26% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.15, 99 colours, 13% flat blocks
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (98% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#8 00:31.233–00:44.034 · live action + code / editor overlays (subtitles, styled text); brings in real material (live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking))</summary>

![shot_008](shots/shot_008.jpg)

**Visible on screen** (check against the frames)
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); soft frontal light (flat light); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.1 stops); soft light (almost no lit / shadow edge)
- Text on objects in the scene (not subtitles): The Red Mesa Herald, THE CLICKETY, CLACK LINE!, PRICE TIVEEENTS, PRICE FIVE CENTS,E, DERGOLD
- Text track (subtitle/bottom): newspapers / callingit / clickety / clack
- Text track (subtitle/middle): The Red Mesa Herald / THE CLICKETY / CLACK LINE! / X
- Text track (subtitle/middle): PRICE TIVEEENTS / PRICE FIVE CENTS,E / DERGOLD / FPACIFIC
- Text track (text/middle): The Red Mesa Herald

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: live action 44%, AI-generated video 41%, 3D render 6% (deterministic)
- ⚠️ To confirm: Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Material: the user's real material (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking): live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking)
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.36, 265 colours, 6% flat blocks
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (98% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); it can also be remade with AI instead; real material the user must supply: live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking) (whole frame)

</details>

<details class="ref"><summary>#9 00:44.034–00:48.000 · live action + code / editor overlays (subtitles); brings in real material (live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking))</summary>

![shot_009](shots/shot_009.jpg)

**Visible on screen** (check against the frames)
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); soft frontal light (flat light); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.0:1 (0.1 stops); soft light (almost no lit / shadow edge)
- Text on objects in the scene (not subtitles): O, JULY
- Text track (subtitle/bottom): bossis / thrilled. / See, / even
- Text track (subtitle/middle): O / JULY

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: live action 45%, AI-generated video 42%, 3D render 4% (deterministic)
- ⚠️ To confirm: Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Material: the user's real material (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking): live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking)
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.45, 388 colours, 6% flat blocks
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (98% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); it can also be remade with AI instead; real material the user must supply: live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking) (whole frame)

</details>

<details class="ref"><summary>#10 00:48.000–00:54.367 · live action + code / editor overlays (subtitles); brings in real material (live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking))</summary>

![shot_010](shots/shot_010.jpg)

**Visible on screen** (check against the frames)
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); soft frontal light (flat light); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.2:1 (0.2 stops); medium-soft
- Text track (subtitle/bottom): perfect / railroad, / the rails / started

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: live action 41%, AI-generated video 37%, 3D render 11% (deterministic)
- ⚠️ To confirm: Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Material: the user's real material (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking): live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking)
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.20, 204 colours, 13% flat blocks
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (98% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); it can also be remade with AI instead; real material the user must supply: live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking) (whole frame)

</details>

<details class="ref"><summary>#11 00:54.367–00:57.934 · live action + code / editor overlays (subtitles, title); brings in real material (live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking))</summary>

![shot_011](shots/shot_011.jpg)

**Visible on screen** (check against the frames)
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); soft frontal light (flat light); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.1 stops); medium-soft
- Text track (subtitle/bottom): thehottest / anyone / can / remember.
- Text track (title/top): 00

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: live action 46%, AI-generated video 42%, 3D render 3% (deterministic)
- ⚠️ To confirm: Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Material: the user's real material (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking): live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking)
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.42, 392 colours, 5% flat blocks
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (98% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); it can also be remade with AI instead; real material the user must supply: live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking) (whole frame)

</details>

<details class="ref"><summary>#12 00:57.934–00:59.434 · live action + code / editor overlays (subtitles); brings in real material (live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking))</summary>

![shot_012](shots/shot_012.jpg)

**Visible on screen** (check against the frames)
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); soft frontal light (flat light); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.0:1 (0.0 stops); soft light (almost no lit / shadow edge)
- Text track (subtitle/bottom): Rail / touching / And

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: live action 49%, AI-generated video 35%, 3D render 6% (deterministic)
- ⚠️ To confirm: Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Material: the user's real material (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking): live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking)
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.72, 347 colours, 10% flat blocks
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (98% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence

- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); it can also be remade with AI instead; real material the user must supply: live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking) (whole frame)

</details>

<details class="ref"><summary>#13 00:59.434–01:02.967 · live action + code / editor overlays (subtitles); brings in real material (live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking))</summary>

![shot_013](shots/shot_013.jpg)

**Visible on screen** (check against the frames)
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); backlit / background brighter than subject; key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.1:1 (0.2 stops); soft light (almost no lit / shadow edge)
- Text track (subtitle/bottom): across / canyon, / perfect / railroad

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: live action 43%, AI-generated video 40%, 3D render 7% (deterministic)
- ⚠️ To confirm: Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Material: the user's real material (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking): live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking)
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.34, 312 colours, 10% flat blocks
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (98% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); it can also be remade with AI instead; real material the user must supply: live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking) (whole frame)

</details>

<details class="ref"><summary>#14 01:02.967–01:04.234 · 3D render + code / editor overlays (subtitles)</summary>

![shot_014](shots/shot_014.jpg)

**Visible on screen** (check against the frames)
- Framing / light: medium close-up; centred; camera pan / track; key light frontal (from the camera side; both sides of the subject about equally bright); soft light (almost no lit / shadow edge); neutral tone
- Text track (subtitle/bottom): right / asa / rolls

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: 3D render 38%, live action 24%, AI-generated video 22% (deterministic)
- Material: rendered by the creator
- Basis (tool measurements, not necessarily visible to the eye):
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (98% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: 3D render: a video model gives an approximation (see the generation units); for precise multiple angles, model in 3D and render in Blender

</details>

<details class="ref"><summary>#15 01:04.234–01:05.167 · live action + code / editor overlays (text labels); brings in real material (live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking))</summary>

![shot_015](shots/shot_015.jpg)

**Visible on screen** (check against the frames)
- Camera / lighting: medium close-up; moving camera (gimbal / handheld pan); soft frontal light (flat light); key light frontal (from the camera side; both sides of the subject about equally bright); lighting ratio about 1.2:1 (0.2 stops); soft light (almost no lit / shadow edge)
- Text track (text/bottom): onto

**How it was made, as inferred by the tools** (inferred, not seen)
- Inference: live action 42%, AI-generated video 39%, 3D render 9% (deterministic)
- ⚠️ To confirm: Live action or AI, to confirm by an image model: no VLM or image-reading agent has looked at the frames yet, and frame rate, noise and device tags can all be changed by frame interpolation, re-encodes or a phone export
- Material: the user's real material (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking): live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking)
- Basis (tool measurements, not necessarily visible to the eye):
  - Photographic texture: noise σ=0.19, 183 colours, 11% flat blocks
  - The whole file is native 30fps and photographic shots carry no 24fps-source duplicate frames (98% of the duration): common in straight-from-phone footage, but generators can output 30fps and frame interpolation leaves no duplicates, so this is weak evidence
  - Platform transcode (YouTube) has compressed the sensor noise away, but the file and this shot are native 30fps with no 24fps-source duplicate frames: a slight lean to phone footage (generators can output 30fps too, and frame interpolation leaves no duplicates)

- Remake: Source is live action: reshoot per the shooting plan (shot size / camera setup / lighting); it can also be remade with AI instead; real material the user must supply: live footage (whether it is filmed at all, and own footage or a film / drama clip, confirm by looking) (whole frame)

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
