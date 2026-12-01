# 图片来源与提示词

人物为本次样板生成素材，供方案审阅。成杯以 SPC（PDP 2103）用户已审锚图为基准，另对照供应商实物图和合格的 Desk Pause 场景。两张人物图由内置 imagegen 生成，输出 WebP 保留透明通道。两档尺寸为 720w 和 1280w。

| 文件 | 来源 |
| --- | --- |
| `poster-out-*.webp` | 新生成伸手照。A 与 B 出框态共享同一素材。 |
| `poster-in-*.webp` | 以上一张生成图作人物参照，保持身份和衣着，改为胸前持杯。B 默认态用。 |
| `serving.webp`、`cup-detail.webp` | SPC 用户已审成杯锚图 `spc-sachet-and-cup-user-20260930-1024.png`。对应 PDP 图库 `2090.jpeg`。 |
| `scene.webp`、`desk-pause.webp` | 已审 SPC Desk Pause 场景 `hero-candidate-c2.png`，分别取宽景和近景。 |
| `pineapple.webp`、`lemon.webp`、`coconut.webp` | SPC 配料图 `spc-ingredients-fix1-4346.jpg` 的局部。 |
| `strawberry.webp` | SPC 供应商实物照 `spc-supplier-original-20261111.png` 的冻干草莓局部。 |
| `wordmark.webp` | 绿色横版 `brand-logo-baseline-20261118/logo-horizontal-master.png`，裁掉透明边距。 |

## 出框照提示词

```text
Use case: compositing for a premium fruit tea editorial web poster. Create one photorealistic waist-up cutout with a genuinely TRANSPARENT alpha background, ideally landscape 3:2. Reference 1 is the approved product photo. Copy only the glass and contents, ignoring its sachet and surroundings. Reference 2 informs the relaxed Desk Pause afternoon light and understated natural styling, not the pose or props.

Composition is essential for web masking: the woman will be inside a webpage rectangle whose right edge is vertically at 68% of the image width. Her arm alone must BRIDGE that invisible line, with the ENTIRE CUP to the right, its leftmost glass pixel at approx 75%, rightmost at 93%. Woman's head is centered around 38–42% x and 24% y, shoulders and upper torso take up the left/central half, torso extends THROUGH bottom (no floating cut-off waist). Woman is a young adult East Asian woman with dark slightly wavy shoulder-length hair, oatmeal ivory knit sweater, no jewelry, looking toward the camera with a gentle authentic smile. Show her lifting the glass to her screen-right, a slightly bent arm lifts outwards and slightly upwards from her shoulder across the invisible line, as if showing this cup of tea to a friend just beside her. Elbow bent and visible at approx 55–59% x and 71% y, angled forearm then connects from elbow to wrist outside the frame, glass center around 84% x and 47% y, near upright. Keep shoulder → elbow → naturally straight wrist → hand continuous and anatomically right, palm flush around the rounded glass, relaxed fingers loosely wrapping the lower side and a realistic contact shadow. Her other arm can simply rest low. No extra hands/fingers, and no foreshortening that makes the extended forearm disappear. Slight three-quarter view with candid warm window light from upper left.

The reference SPC drink is a normal-sized rounded stemless clear glass with transparent pale straw-gold tea, one prominent thin hydrated pineapple ring, smaller textured red rehydrated freeze-dried strawberry half, slender lemon wheel at liquid surface, and white coconut shavings clearly inside. Preserve the four ingredients and clarity realistically. No ice, straw, tea bag or undissolved sugar. No unrelated scenery, labels, text, broken glass, poster frame, diffuse exterior shadow, borders, or white matte. Return one photograph of the woman HOLDING the cup as a single uninterrupted silhouette with genuine alpha outside.
```

## 框内照提示词

```text
This is the second photograph in a web poster interaction. Use case: identity-preserve compositing. Image 1 is the extended-pose generated reference and image 2 is the approved drink reference. Show exactly the same young adult East Asian woman, face, hair, gentle smile, oatmeal sweater and soft window light as image 1. Change the pose to the relaxed resting position: she holds exactly the same glass CLOSE TO HER BODY at chest height, forearm coming up naturally from a bent elbow at her side, with the same relaxed closed grip around the glass midsection. The hand and wrist line has no sharp kink, and the arm reads as attached to the shoulder. Same tasting glass, transparent pale golden tea, thin real pineapple ring, textured red rehydrated freeze-dried strawberry half, lemon wheel and thin white coconut shavings, clear and full like image 2. Leave no unrelated objects. No ice or tea bag. Use the same 1536 × 1024 landscape frame, direct gentle look, and keep the head at about x=37% y=29% so only her arm and glass change in a photo swap. The glass center is x=49%, y=65% so the full cup is inside the LEFT 65% of the frame and does not cover her face. All shoulders, inboard arm and hair within the left 68%. Match head scale. Maintain waist-up cropping with torso extending through the BOTTOM so it can align to a rectangular poster edge. Transparent empty space, including the whole right third for the art director to trim off. Use real transparent alpha outside the outline, including between forearm and torso if they separate, with crisp natural edges. No scenic backdrop, no halo or baked-in cast shadow, no text or graphics.
```
