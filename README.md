# trip — 旅行规划

一个**旅行规划站**：选目的地、排每日行程、边走边记，把每段旅程规划成一条清晰的时间线。

## 特性

- **旅行主题视觉**：渐变天空背景 + 漂浮的太阳、虚线航线，以及 5 架不同高度 / 速度 / 方向巡航的飞机（尊重 `prefers-reduced-motion`）。
- **三步开始**：选目的地 → 排每日行程 → 边走边记，流程引导。
- **示例行程**：京都 3 天示例，点击 Day 1 / 2 / 3 切换对应行程（带淡入动效），逐条展示时间、地点、备注与类型标签（景点 / 餐饮为橙色，交通为蓝色）。
- **精选目的地**：四张渐变封面的目的地卡（京都 / 冰岛 / 清迈 / 大理）。
- **功能模块**：目的地 / 行程（已上线）、相册 / 日记（即将上线）四张功能卡。
- **三态主题**：跟随系统 / 日间 / 夜间，选择存 `localStorage`，联动 `theme-color`。
- **当前域名显示**：页脚展示当前访问域名（`window.location.hostname`），并以弹性布局贴到页面底部。
- **图标**：`favicon.ico`（16/24/32/48/64/128/256 多尺寸）+ `favicon.svg`（矢量），页面以两条 `<link rel="icon">` 声明。
- 零依赖、零构建，直接双击 `index.html` 即可打开（此时域名显示 `localhost`，属预期）。

## 文件

```
trip/
├── index.html     # 单文件页面（内联 CSS / JS）
├── favicon.ico    # 16/24/32/48/64/128/256 多尺寸
├── favicon.svg
└── README.md
```

## 本地预览

```bash
cd trip
python3 -m http.server 8000
# 浏览器访问 http://localhost:8000
```

## 修改

- 文案：`<body>` 内的标题、副标题、三步、示例行程、目的地与功能卡文字。
- 配色：`index.html` 顶部 `:root` 与 `[data-theme="dark"]`（主色蓝 `#2F80ED`、日出橙 `#FF8A4C`）。
- 背景装饰：`.sky`（太阳 `.sun`、航线 `.route`、飞机 `.plane` 的动画）。
- 行程时间线：`.planner` / `.timeline` 及其子元素。

## 部署

Vercel：Framework Preset 选 `Other`，Root Directory 设为 `trip`，Build / Output 留空。
