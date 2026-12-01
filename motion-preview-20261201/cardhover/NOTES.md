# Cozyslip 产品卡悬浮升起

动效样板批次 `motion-samples-codex-20261129` 增项，单列呈审。

## Codex 设计复核

- 常态先看商品图，再读白底信息区的名称和价格。展开后，奶油色 `#F7F2E8` 覆盖层接管整张卡，名称、价格、Add to Cart 在层内依次排列。下方原有信息随覆盖逐渐退出画面，两态共用同一张卡的边界。
- 奶油纸底让深绿 `#163322` 按钮沿用 DESIGN v1 的主按钮样式。覆盖层内的三项共用左轴，按钮放在价格下方，随着同一平面一起升起。默认态的产品图保留原有颜色和完整方幅。
- 网格只放两款。桌面和平板并排比较，手机逐张阅读，图位和信息区按同一结构排。产品名用 Noto Serif Display，价格和操作用 Barlow。
- 本次采用 DESIGN v1 §2–§5、§8、§10，《Cozyslip-视觉规范与规则》§2、§5、§10，《Cozyslip-审美规范 v1》A03、A06、A20、A21，以及《Cozyslip 页面设计规则沉淀》3–6、10–12、14。参考 [OLIPOP collections](https://drinkolipop.com/collections/all) 的底部覆盖式动效，视觉沿用 Cozyslip。

## PDP 主图

两图均从官网取 1024 × 1024 原图，保留原色、原构图。图片 URL 同时出现在各 PDP 首图和 `og:image`，并与 2026-11-19 上架资料包中的附件记录一致。2026-11-30 读取的 [Shop](https://thecozyslip.com/shop/) 和两个 PDP 均显示 $29.99。

| 产品 | 本地文件 | 官网来源 |
| --- | --- | --- |
| Papaya Dragonfruit Glow | [papaya-main.jpg](assets/papaya-main.jpg) | 附件 2016，[PDP](https://thecozyslip.com/product/papaya-dragonfruit-glow-fruit-tea/)，[主图原件](https://thecozyslip.com/wp-content/uploads/2026/07/cozyslip-papaya-dragonfruit-glow-fruit-tea-main.jpg) |
| Strawberry Pineapple Coconut Breeze | [strawberry-main.jpeg](assets/strawberry-main.jpeg) | 附件 2090，[PDP](https://thecozyslip.com/product/strawberry-pineapple-coconut-fruit-tea/)，[主图原件](https://thecozyslip.com/wp-content/uploads/2026/07/cozyslip-strawberry-pineapple-coconut-fruit-tea.jpeg) |

绿字标和本地字体沿用同批样板。字标来自 `brand-logo-baseline-20261118/logo-horizontal-master.png`，沿用已裁去透明边的 WebP。两款字体的 OFL 文本随包附上。

## 打开与操作

用现代浏览器直接打开 [index.html](index.html)。解压 ZIP 后也可离线打开。加购在页面内更新演示购物车计数，并在按钮下显示确认文字。刷新清空计数。样板用于呈审，线上页面未改动。

- **鼠标**悬停展开，移开收回。面板到位后可点击 Add to Cart。
- **键盘**Tab 聚焦卡片时展开，再按 Tab 到 Add to Cart，用 Enter 或 Space 加购。Esc 收回并将焦点留在卡片上。继续 Tab 可进入下一张卡。
- **触屏**首击卡片展开，第二击 Add to Cart 才加购。再点卡片的空白处或点卡片外可收回，也可直接打开另一张卡。分两步操作让手机首屏保留完整图、名称和价格，同时仍能看到整段升起动作。加购按钮高 50px。

## 动效参数与验收图

覆盖层从整卡下方的 `translateY(100%)` 升至 `translateY(0)`。完整升降各 720ms，均用 `cubic-bezier(0.4, 0, 0.2, 1)`。名称、价格和按钮共用覆盖层的位移。卡片与照片尺寸在换态时固定。系统启用 `prefers-reduced-motion: reduce` 时直接换态。

| 宽度 | 常态 | 升起 | 实测行程与到位覆盖 |
| --- | --- | --- | --- |
| 390px | [常态](screenshots/390-rest.png) | [首击展开](screenshots/390-raised.png) · [第二击加购](screenshots/390-touch-added.png) | 454px · 整卡 100% |
| 768px | [常态](screenshots/768-rest.png) | [悬停升起](screenshots/768-raised.png) | 448px · 整卡 100% |
| 1440px | [常态](screenshots/1440-rest.png) | [悬停升起](screenshots/1440-raised.png) | 600px · 整卡 100% |

[升起过程八帧总览](frames/rise-contact-sheet.png)从 1440px 的实际 CSS 过渡取样，涵盖 0、100、200、300、400、500、600、720ms。0–200ms 可看清纸面从底边进入，300ms 按钮从卡片底部露出，随后与名称、价格一同到位。各时间点原始截图在 `frames/`。

离线 Chromium 实测了三档换态、桌面移出回落、触屏两次点击、键盘焦点与 Esc、减弱动态瞬切。另检查 320px、360px 和布局断点两侧，长产品名与按钮均在卡内。Impeccable 检出的奶油纸底是 DESIGN v1 指定的页面色，按规范保留。
