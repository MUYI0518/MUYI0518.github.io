# Cozyslip CTA 按钮下压

打开 [index.html](index.html) 离线查看。点击价格下方的 Add to cart，或用 Tab 聚焦后按 Enter／空格。每次触发会增加页面内的演示购物车数量。静态对照区横排展示常态、悬停、按下和聚焦。样板随同批动效提交，单独评审。线上页面未改动。

## 设计复核

- 深绿按钮 `#163322` 配奶油底 `#F7F6EF`。阴影取 Papaya PDP 已有的深绿变量 `--deep: #0F2417`。它比按钮面暗一阶，露出的右边和底边在奶油底上都清楚。下压时让纵向位移与纵向阴影偏移始终合计 5px，阴影的底边留在原位，按钮面逐步贴合。
- 现行 Papaya PDP 的 Add to cart 高 50px、圆角 14px，用 Barlow 15px / 600。按钮常态平面无阴影，桌面悬停改为 `#234732` 并上移 2px，按下设有 `scale(.98)`，过渡为 200ms。样板沿用尺寸、圆角、字阶及深绿底，按简报用纯白字，主按钮占满买区。三态固定底色，用下压和缩影表达反馈。硬阴影是本次样板对 DESIGN v1 §6 的指定例外。
- 参考 Cozyslip DESIGN v1（2026-11-23）§2–6、《Cozyslip-视觉规范与规则》§1、§10 的色彩和字阶，以及《Cozyslip-审美规范 v1》A20、A21 的动作辨识和成品检查。用 impeccable 与 brand-visual-director 复核。Graza 仅作压感参考，偏移量采用简报的目测值。Papaya 名称、时刻句及样例价取自当日直读页面。 [Cozyslip Papaya PDP](https://thecozyslip.com/product/papaya-dragonfruit-glow-fruit-tea/)

## 参数

| 状态 | 按钮面位移 | 硬阴影 `box-shadow` |
| --- | --- | --- |
| 常态 | `translateY(0)` | `5px 5px 0 #0F2417` |
| Hover | `translateY(2px)` | `3px 3px 0 #0F2417` |
| Active | `translateY(5px)` | `0 0 0 #0F2417` |

位移和阴影同用 140ms `ease-out`，模糊始终为 0。键盘聚焦显示 2px 深绿描边，距按钮面边缘 7px。禁用时去掉阴影和位移。开启减少动态效果时，状态即时切换。触屏从 `pointerdown` 开始下压，短点按保留 140ms 下压窗口。取消手势立即撤销按下态，按钮开始回弹。

Papaya 主图使用官网原图，保留完整构图。字标与字体沿用本批《Cozyslip 产品卡悬浮升起》样板里的本地资源，字体许可附于 `assets/`。 [Papaya 官网主图](https://thecozyslip.com/wp-content/uploads/2026/07/cozyslip-papaya-dragonfruit-glow-fruit-tea-main.jpg) · [Graza 参考买区](https://www.graza.co/products/sizzle-drizzle-combo-pack)

## 截图与验收

| 全景宽度 | 买区与四态 |
| --- | --- |
| 390px | [手机](screenshots/pdp-390.png) |
| 768px | [平板](screenshots/pdp-768.png) |
| 1440px | [桌面](screenshots/pdp-1440.png) |

- **390px 点按** · [按前](screenshots/tap-390-01-before.png) → [指尖仍按住](screenshots/tap-390-02-down.png) → [松手复位](screenshots/tap-390-03-after.png)。Chromium 触屏模拟发送 touchStart／touchEnd，画面分别读到 0、5、0px 位移。松手后演示购物车新增 1 件。另以一次快速 tap 验证，按钮面同样到达 5px。
- **下压连续六帧** · [连续帧总览](frames/press-sequence.png)。同一条触屏输入触发的浏览器 CSS 过渡按 0、28、56、84、112、140ms 取样，原始帧在 `frames/`。按钮面位移从 0 到 5px，阴影从 5 到 0px。每帧两者相加均为 5px。
- Chromium 离线检查覆盖鼠标悬停和点击、Tab 聚焦、Enter／空格、禁用、触屏取消及减少动态效果。另检查了 320／360px 视口和布局断点两侧。手机截图缩至 360／168px 并转为灰度后，标题与按钮层级仍可分辨。Impeccable 提示的奶油底与硬偏移阴影均有明确设计依据。
