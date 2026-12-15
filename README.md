# Block Puzzle Torture

> **Fill the tray. Betray the leftovers.**

一个受 [Block Puzzle Torture 官方网站](https://blockpuzzletorture.io) 启发的深色街机风项目页面与攻略中心。它把“活着的方块被放进托盘、被剪开、最后被丢进垃圾桶”的荒诞设定，转译成一个可滚动、可互动、移动端友好的单页体验。

**Official site / 官网：** [https://blockpuzzletorture.io](https://blockpuzzletorture.io)

## Preview

页面的视觉核心是一个“深夜桌游工作台”：近黑色背景像街机房，木质托盘提供触感，Torture Lime（`#d7ff3f`）负责品牌识别，珊瑚红、钴蓝、奶油黄和薄荷绿则成为拥有表情的“活方块”。页面没有依赖图片素材，hero 中的托盘、方块、剪刀和金属垃圾桶全部由 CSS 形状构成，因此在 GitHub Pages 或静态托管中也能保持轻量。

```text
┌──────────────────────────────────────────────────────────────┐
│ BLOCK PUZZLE TORTURE                         PLAY THE ORIGINAL│
│                                                              │
│  FILL THE TRAY.            ┌──────────────┐  ● living pieces │
│  BETRAY THE                │ 4 × 4 board  │  ✂ cut once      │
│  LEFTOVERS.                └──────────────┘  ▥ bin them      │
│                                                              │
│  PLACE → FILL → CUT → BIN       4×4 → 5×5 → 6×6 → ∞ MODE     │
└──────────────────────────────────────────────────────────────┘
```

## What is included

| 区块 | 内容 |
| --- | --- |
| Hero workbench | 木质拼图托盘、彩色活方块、剪刀、垃圾桶 CSS 插画；导航、首屏和页尾都链接官方站。 |
| The loop | 用 Place / Fill / Cut / Bin 四步解释玩法，并强调不可旋转与切割不可撤销。 |
| Hands-on demo | 点击蓝、红、黄方块，把它们填入 4×4 棋盘；点击 `BIN` 处理剩余方块，`RESET BOARD` 恢复初始状态。 |
| The climb | 4×4、5×5、6×6、7×7 和无尽模式的阶段时间线。 |
| The ethics | 以“先放难形状、晚点剪、最后再进 bin”的策略规则解释关卡思路。 |
| Further reading | 连接官方站的 Level Lookup、Cut Patterns 和 Solutions 指南。 |
| FAQ | 覆盖免费、移动端、进度保存、开发者和加载问题。 |

## Run locally

项目是零依赖 Node 静态站点，不需要安装框架或数据库。使用 Node.js 18+ 即可：

```bash
git clone <your-public-repository-url>
cd blocktorture
npm run dev
```

打开 `http://localhost:3000`。生产式静态复制可以运行：

```bash
npm run build
```

构建会把入口页面、样式、脚本和路由清单复制到 `dist/`。本地服务器也可以直接读取根目录文件，便于快速预览和修改。

## Interaction notes

页面中的 demo 不是完整游戏，而是一个低成本的“触感预告”：点击一个 piece 会把对应数量的格子染成 Torture Lime；点击 `BIN` 会清空剩余 piece 的行动资格并给出状态反馈；点击 `RESET BOARD` 会重新生成 16 个空格。所有交互通过原生 DOM 事件完成，没有额外依赖，键盘与触控设备可以正常操作按钮。

动画遵循 `prefers-reduced-motion`：开启减少动画后，漂浮方块和过渡会被关闭，但信息层级和功能不受影响。布局在 900px 和 560px 处切换为移动结构，导航缩减，卡片改为单列，demo 与 FAQ 变成纵向阅读。

## Project structure

```text
.
├── index.html          # 页面结构、文案与外部指南链接
├── styles.css          # 视觉系统、响应式规则与 CSS 插画
├── script.js           # demo board、导航和状态反馈
├── server.js           # 零依赖静态服务器
├── manus-routes.json   # Webdev 页面路由清单
├── app.config.ts       # 项目标识配置
├── assets/logo.png     # 项目 logo
├── architecture.md     # 设计与技术架构记录
└── requirements.md     # 产品需求与验收标准
```

## Content reference

页面信息结构参考官方站点公开内容：游戏是一个免费的浏览器 3D 拼图体验；初始托盘为 4×4，后续扩展到 5×5、6×6、7×7，并在更高阶段进入无尽池；从 Level 2 起可使用剪刀处理部分形状。详细关卡和规则请以官方站点为准：

- [Official homepage](https://blockpuzzletorture.io)
- [Levels guide](https://blockpuzzletorture.io/levels)
- [Cut guide](https://blockpuzzletorture.io/cut)
- [Solutions guide](https://blockpuzzletorture.io/solutions)

## License / attribution

This is an independent fan-made interface concept and guide landing page. It is not the original game and does not claim ownership of the original game, characters, or branding. Please visit the [official website](https://blockpuzzletorture.io) for the original playable experience and creator information.
