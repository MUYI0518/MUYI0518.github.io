# Cozyslip 动效样板验收说明

解压 [motion-samples.zip](motion-samples.zip)，用现代浏览器打开 `index.html`。也可以直接打开本目录的 [index.html](index.html)。页面、字体、图片和 GSAP 均在本地。此次交付用于审阅，线上页面未改动。

## A / B 海报

- **A · 循环海报**　浅橄榄色矩形留在页面上，女孩、手臂和杯子共用一张带透明通道的前景。右侧矩形边穿过前臂，整只杯子落在奶油纸留白上。前景投影提供纸面深度。CSS 循环 4.8 秒，桌面和平板最大平移右 4px、上 11px，手机右 3px、上 7px。往返各半个周期，使用 `cubic-bezier(0.4, 0, 0.2, 1)`。
- **B · 瞬切**　默认胸前持杯，整个主体在框内。鼠标进入海报时直接预览伸手照，移开时结束悬停预览。触屏点按或键盘 Enter / Space 可固定出框态，再次操作解除固定。两张图在同一尺寸的画幅内切换，过渡时长 0ms。

| 浏览器宽度 | A 循环关键帧与 B 默认态 | A 循环关键帧与 B 出框态 | A 杯身到右框最小间距 |
| --- | --- | --- | ---: |
| 390px | [框内](screenshots/390-b-in-frame.png) | [框外](screenshots/390-b-out-of-frame.png) | 12.1px |
| 768px | [框内](screenshots/768-b-in-frame.png) | [框外](screenshots/768-b-out-of-frame.png) | 11.9px |
| 1440px | [框内](screenshots/1440-b-in-frame.png) | [框外](screenshots/1440-b-out-of-frame.png) | 21.2px |

六张图均为全页浏览器截图。每组把 A 固定在 2.4 秒，以便比较 B。A 的 [8 帧总览](a-loop/contact-sheet.jpg) 来自 1440px 浏览器，按 0.6 秒等间隔采样，原图在 `a-loop/01.png` 到 `a-loop/08.png`。

## 基础四件

| 效果 | 实现和参数 |
| --- | --- |
| 跑马灯 | CSS 22 秒匀速循环。连续等长内容组以 `transform` 移动一组宽度后无缝接续。 |
| 淡入淡出 | GSAP 3.13.0 + ScrollTrigger，图上缘到视口 72% 触发。照片和三段文字从下方 40px 淡入，回滚越过同一触发线时反向淡出。每项 500ms，错峰 60ms，CustomEase 使用 `cubic-bezier(0.4, 0, 0.2, 1)`。 |
| 图片淡变轮换 | 同一画幅内三张图做 500ms 透明度叠化，沿用同一缓动。进入视口后每 5.2 秒轮换，可按箭头换图。鼠标在区内、焦点停在控件或切到其他标签时暂缓自动播放。 |
| 横滑卡片 | 原生横向溢出和 CSS Scroll Snap。触屏可滑动，也可按方向按钮或聚焦轨道后用左右键操作。 |

首屏始终有静态构图。页面的暂停按钮停止自动动效。系统开启减弱动态时显示静态 A、完整淡入区，B 和图库仍可直接切换。关闭 JavaScript 时保留静态海报、首张图库图和可原生横滑的卡片。

## 设计与素材

| 技能或规范 | 应用 |
| --- | --- |
| taste | 用接触印样式的同高画幅并排对照 A、B，窄屏纵向排列，给伸出框外的手和杯子保留同样比例的纸面。 |
| impeccable | 用实际截图核对三档宽度和 B 的两态，检查 44px 控件、键盘焦点和减弱动态。 |
| brand-visual-director | 用已审成杯锚图约束杯型、茶色和果片，用 Desk Pause 参考统一窗光，并沿用绿色横版字标。 |
| cozyslip-creative-validation | 按 SPC 实物核对菠萝、柠檬轮、椰子片及冻干草莓。两张人物图保持淡金黄茶汤、四种果料可辨，并核对手掌贴杯、手指环握和肩肘腕的连续性。生成图用于方案审阅。 |
| DESIGN v1 | 奶油纸 `#F7F6EF`、图库纸底 `#F7F2E8`、深绿 `#163322`、暖细线 `#E7E0D0`，标题用 Noto Serif Display，操作用 Barlow。桌面、平板、手机边距分别为 80、24、18px，最大版心 1280px。矩形海报保留直角以明确出框边，照片与控件沿用 14px、白卡用 16px 圆角。 |
| 动效口径 | 以 40px、500ms、60ms 错峰落实基础淡入淡出。A 和跑马灯用 CSS，滚动触发用 GSAP + ScrollTrigger，图库用透明度，横滑走原生滚动。图框预留尺寸，首张海报优先加载，折下图延后加载。 |

图片源文件名、输出文件和两条原始生成提示词见 [素材来源](assets/PROVENANCE.md)。滚动触发使用 [GSAP ScrollTrigger 文档](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) 所述的触发线和反向播放配置。

## 浏览器验收

从 ZIP 解压后以断网模式打开，图片、动效暂停与恢复、触屏横滑均通过，外部请求为零。三档均检查了出框间距、B 换态、正反向淡变、图集切换及卡片横滑。出框按源图杯身边界，每 100ms 测一次完整周期。以下为本地 HTTP、禁用缓存、1.6 Mbps 下载、150ms 延迟和 4× CPU 降速下，每档三次测试的最大值。

| 宽度 | LCP 最大值 | CLS 最大值 |
| --- | ---: | ---: |
| 390px | 2.27s | 0.0005 |
| 768px | 2.30s | 0.0064 |
| 1440px | 2.26s | 0.0104 |

三档均达到样板预算 LCP ≤ 2.5s、CLS ≤ 0.1。数据来自本地 Chromium 实验室测试。

## 评价区慢速跑马灯

本节接在基础动效之后。每组八张卡，四张竖版视频封面与四张深绿文字卡交替。桌面、平板卡宽 340px，390px 手机卡宽 312px，卡间距 16px。沿用 DESIGN v1 的奶油纸底、深绿、Noto Serif Display、Barlow 和 16px 卡片圆角。右上角圆形暂停键按本次简报定制。

评价轨道按 Ghia 源码实参 **30px/s** 匀速循环，旧参数 **48s/圈（约 60px/s）作废**。一圈平移一组卡片的宽度（含组尾 16px），时长按实测宽度 ÷ 30 计算。390px 下每组 2624px，约 87.47 秒一圈。768px 和 1440px 下每组 2848px，约 94.93 秒一圈。视口宽度改变时会重算时长。右上角按钮以 `aria-pressed` 标记手动暂停，鼠标悬停也会暂时停住。全局暂停同样生效。系统开启减弱动态时，本节默认静止，仍可横向滚动浏览八张卡。

**上线前必须把占位短评、星级和署名替换成真实评价，并将静态封面替换为已获授权的真实创作者视频。** 样板里的短评是创作者试拍口径示例，Creator A 至 H 是占位署名。视频封面上的播放符号用于示意。

| 视频占位卡 | 样板文件 | 原始来源 |
| --- | --- | --- |
| Creator A | [scene.webp](assets/scene.webp) | 已审 SPC Desk Pause 场景 `hero-candidate-c2.png` 的宽景 |
| Creator C | [serving.webp](assets/serving.webp) | SPC 用户已审成杯锚图 `spc-sachet-and-cup-user-20260930-1024.png`，对应 PDP 图库 `2090.jpeg` |
| Creator E | [desk-pause.webp](assets/desk-pause.webp) | 已审 SPC Desk Pause 场景 `hero-candidate-c2.png` 的近景 |
| Creator G | [cup-detail.webp](assets/cup-detail.webp) | SPC 用户已审成杯锚图 `spc-sachet-and-cup-user-20260930-1024.png` 的杯身局部，对应 PDP 图库 `2090.jpeg` |

| 浏览器宽度 | 本节截图 |
| --- | --- |
| 390px | [手机](screenshots/390-reviews.png) |
| 768px | [平板](screenshots/768-reviews.png) |
| 1440px | [桌面](screenshots/1440-reviews.png) |

1440px 下相隔 3 秒的两帧中，卡轨左移 **90px**，标题和按钮位置固定。[0.0 秒](screenshots/1440-reviews-0s.png) · [3.0 秒](screenshots/1440-reviews-3s.png)

Chromium 在三档宽度均测得动画每 3 秒左移 90px，循环接缝处卡片坐标重合。触屏点按、键盘操作、悬停暂停、全局暂停和减弱动态均通过验证。
