# Cozyslip 四时刻展开带

四条带按一天的时刻排列，每条展开后露出对应茶款的照片和名称。双击 [index.html](index.html) 即可离线打开。移动文件时请保留 `output/` 里的目录结构，照片、字标、字体和脚本均随页提供。

## 展开与轮转

首次打开时展开 Morning Reset，随后按页面顺序每 3 秒切换一带。鼠标进入某条带、键盘 Tab 聚焦带标题，或点击／点按带面都可展开。换带时上一条折叠。点击已由轮转或点按展开的带可将它折叠。通过悬停或聚焦展开的带，第一次点击会保持展开，再点一次才折叠。Enter／Space 切换焦点所在带的展开状态，Esc 收起所有带。

指针停在组件内、键盘焦点在组件内、页面切到后台或带组离开视口时，计时暂停。恢复轮转 3 秒后，打开最近一次展开过的那条带的下一带。右上角 **Auto-rotate** 可关闭或重新启用轮转，设置在本次打开期间有效。系统设为减弱动态时，轮转开关关闭并禁用，手动换带即时完成。

| 参数 | 桌面和平板 ≥768px | 窄屏 ≤767px |
| --- | --- | --- |
| 带高 · 展开／折叠 | 220 / 116px | 184 / 80px |
| 四带合计高度（除外框） · 一带展开／全折叠 | 568 / 464px | 424 / 320px |
| 带高过渡 | `520ms cubic-bezier(.22,1,.36,1)` | 同左 |
| 产品图与品名淡入 | `500ms ease` | 同左 |
| 自动切换 | 3000ms，末带回到首带 | 同左 |
| `prefers-reduced-motion: reduce` | 停止自动轮转，带高、内容即时切换 | 同左 |

## 时刻与配色

文案从一天里的具体动作入手。时刻名用 Noto Serif Display，短句与开关用 Barlow。底色从奶油纸过渡到深绿，中间两档均由 DESIGN v1 现有色值混合。照片用完整方幅呈现，保留官网主图的构图与颜色。

| 时刻 | 页面短句 | 情绪与底色 | 产品 |
| --- | --- | --- | --- |
| Morning Reset | A first sip at the kitchen table. | 晨光刚落到餐桌，奶油纸 `#F7F2E8` | Grapefruit Mint Lift |
| Desk Pause | A cold sip between tabs. | 在工位切换任务时留一点空档。`#D5D9D0` 由 `#F7F6EF` 85% ＋ `#163322` 15% 调成 | Strawberry Pineapple Coconut Breeze |
| After Hours | Keys down, kettle on. | 回家放下钥匙。`#465B4A` 由 `#163322` 77% ＋ `#E7E0D0` 23% 调成 | Apple Orange Ember（占位） |
| Lights Down | One last sip by lamplight. | 台灯下的一口收尾，深绿 `#163322` | Rose Citrus Bloom |

### After Hours 单列呈审

**配对待主聊天定。** After Hours 暂用 Apple Orange Ember 官网主图演示，最终配对待确认。 [After Hours 展开图](screenshots/1440-after-hours-review.png)

## 截图

| 浏览器宽度 | 四带全折叠 | Morning Reset 展开 |
| --- | --- | --- |
| 1440px | [全折叠](screenshots/1440-collapsed.png) | [一带展开](screenshots/1440-expanded.png) |
| 768px | [全折叠](screenshots/768-collapsed.png) | [一带展开](screenshots/768-expanded.png) |
| 390px | [全折叠](screenshots/390-collapsed.png) | [一带展开](screenshots/390-expanded.png) |

截图均固定在相应状态，拍摄时关闭了自动轮转。

## 素材与规范

四张 WebP 取自官网产品页主图。离线版等比转为 640 × 640，完整保留杯和透明单份袋。绿字标由已定版 Canva 母版等比转为 WebP。中文审阅标注使用随包的 Noto Sans CJK 子集，字体授权文件在 `assets/`。

- Grapefruit Mint Lift，[产品页](https://thecozyslip.com/product/grapefruit-mint-lift-fruit-tea/) · [主图原件](https://thecozyslip.com/wp-content/uploads/2026/07/cozyslip-grapefruit-mint-lift-pouch-and-glass.jpg)
- Strawberry Pineapple Coconut Breeze，[产品页](https://thecozyslip.com/product/strawberry-pineapple-coconut-fruit-tea/) · [主图原件](https://thecozyslip.com/wp-content/uploads/2026/07/cozyslip-strawberry-pineapple-coconut-fruit-tea.jpeg)
- Apple Orange Ember，[产品页](https://thecozyslip.com/product/apple-orange-black-tea/) · [主图原件](https://thecozyslip.com/wp-content/uploads/2026/07/apple-orange-ember-fruit-tea-main-image.jpg)
- Rose Citrus Bloom，[产品页](https://thecozyslip.com/product/rose-citrus-bloom-fruit-tea/) · [主图原件](https://thecozyslip.com/wp-content/uploads/2026/07/cozyslip-rose-citrus-bloom-fruit-tea-main.jpeg)

Ghia 的口味带提供了展开机制。本样板保留指定的时长、缓动和高度，直接过渡每条带的高度。产品图与名称按 Cozyslip DESIGN v1 淡入。 [Ghia 首页](https://drinkghia.com/) · [Ghia 口味带源码](https://drinkghia.com/cdn/shop/t/243/assets/web-components-home.js?v=47254308036577886051795564389)

版心、字体和色值取自 DESIGN v1 §2–§5、§10，产品图与淡入分别对应 §7、§8。字标、产品形态和排字按《视觉规范与规则》§2、§5、§10。统一图位和实际渲染验收参考《审美规范 v1》A02、A03、A06、A13、A21。 [DESIGN v1](/home/hatch/workspace/your_files/Cozyslip-DESIGN-v1-20261123.md) · [视觉规范与规则](/home/hatch/workspace/your_files/Cozyslip-视觉规范与规则.md) · [审美规范 v1](/home/hatch/workspace/your_files/Cozyslip-审美规范-v1-20261111.md)
