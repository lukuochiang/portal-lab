# trip — 旅行规划

> 域名：`trip.fs.kg`

一个**旅行规划站**：选目的地、排每日行程、边走边记，把每段旅程规划成一条清晰的时间线。

## 特性

- **旅行主题视觉**：渐变天空背景 + 漂浮的太阳、虚线航线，以及 5 架不同高度 / 速度 / 方向巡航的飞机；每架飞机拖着渐隐的蓝色虚线航迹与一小团航迹云，长度和节奏随机身大小错开，反向飞行的那架尾迹自动翻到另一侧，全部随飞行节奏伸缩 / 消散（尊重 `prefers-reduced-motion`）。
- **三步开始**：选目的地 → 排每日行程 → 边走边记，流程引导。
- **可编辑行程规划器**：京都 3 天示例开箱即用，可添加 / 编辑 / 删除 / 上移下移每日行程，也支持直接**拖拽排序**与**拖到 Day 标签跨天移动**；可新增与删除「Day」；标签按类型配色（景点 / 餐饮橙、交通蓝、住宿紫、其他灰），空日程有占位提示。
- **时间排序**：默认开启「自动排序」，新增 / 编辑条目自动按时间归位；也可一键整理全部日期。关闭后可自由拖动，开始拖拽会自动关闭，避免两种排序冲突。
- **多套行程方案**：方案下拉可切换，支持新建、直接改名（方案名输入框）、删除（至少保留一套）；每套方案的行程、Day 与排序设置独立保存，下拉显示「N 天 · M 项」摘要。每套方案还有独立的**封面色**（6 色色板）与**短标签**（≤ 12 字）：标题旁显示标签徽标，规划器左边框、方案下拉、当前 Day、日历行程格与圆点会一起换成该方案的颜色，切换方案即时生效。
- **相册 / 日记（按方案隔离）**：相册可上传本地图片（最多 9 张、单张 ≤ 200KB）并按地点分组展示、可删除；日记可记录日期 / 天气 / 地点 / 正文，按时间倒序展示、可删除。两者归属当前方案，切换方案互不影响，区块标题标注所属方案名；功能卡均可跳转到对应区块。
- **行程总览日历**：每套方案可设「出发日期」，Day N 自动映射到第 N 天；月历支持上/下月翻页，格内显示前两条行程并以圆点标记行程 / 日记 / 照片；**点日期格右上角的「＋」**可直接为当天新增行程——日期超出已有天数时自动补齐空白 Day、切到该天并聚焦行程输入框；点击有行程的日期可跳回对应 Day。移动端自动收紧为紧凑网格。
- **导出 / 导入 / 分享**：一键导出 `trip-plan.json`、导入 JSON 文件（自动校验并规范化），或生成带 `#plan=` 的分享链接（URL-safe Base64）；载荷 `v5` 含整套方案库（各方案自带相册 / 日记 / 出发日期 / 封面色 / 标签）与收藏，兼容旧版顶层相册 / 日记格式与缺色 / 缺标签的旧方案库。打开链接自动载入，载入后清除 hash 以免覆盖后续编辑；重置可回到示例（保留相册与日记）。所有操作有 toast 反馈。
- **精选目的地**：四张渐变封面的目的地卡（京都 / 冰岛 / 清迈 / 大理），点击「收藏」可加入清单，状态本地保存且卡片高亮。
- **功能模块**：目的地 / 行程 / 相册 / 日记四张卡片，全部已上线。
- **三态主题**：跟随系统 / 日间 / 夜间，选择存 `localStorage`，联动 `theme-color`。
- **当前域名显示**：页脚展示当前访问域名（`window.location.hostname`），并以弹性布局贴到页面底部。
- **图标**：`favicon.ico`（16/24/32/48/64/128/256 多尺寸）+ `favicon.svg`（矢量），页面以两条 `<link rel="icon">` 声明。
- 零依赖、零构建、零打包：页面拆成 `index.html` / `style.css` / `app.js` 三个平级文件，直接双击 `index.html` 即可打开（`file://` 下相对路径同样生效，此时域名显示 `localhost`，属预期）。

## 文件

```
trip/
├── index.html     # 页面结构；head 内仅保留防主题闪烁的小脚本
├── style.css      # 全部样式（:root / 暗色主题 / 日历 / 方案色变量）
├── app.js         # 全部交互：行程、方案、相册、日记、日历、导入导出与分享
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

- 文案：`index.html` 的 `<body>` 内标题、副标题、三步、行程方案、目的地、功能卡、相册与日记区块文字。
- 配色：`style.css` 顶部 `:root` 与 `[data-theme="dark"]`（主色蓝 `#2F80ED`、日出橙 `#FF8A4C`）；`--plan-color` 由 `app.js` 按当前方案色板动态写入，默认 `#2F80ED`。`--bg1/2/3` 的渐变**画在 `html` 根画布**上（`background-attachment: fixed`），`body` 不再设背景或 `overflow-x: hidden`，避免 body 成为滚动容器后固定背景按 body 盒模型重采样、在顶部 / 右侧切出与页面不连续的色带；横向溢出由 `html` 的 `overflow-x: clip` 与 `.sky` 的 `overflow: hidden` 兜住。
- 背景装饰：`style.css` 的 `.sky`（太阳 `.sun`、航线 `.route`、飞机 `.plane` 的动画）；飞行痕迹是 `.plane::before`（渐隐虚线航迹）与 `.plane::after`（航迹云），由 `@keyframes contrail` 驱动，方向 / 长度 / 节奏走 `.plane` 上的 `--trail-*` 变量，`.plane--4` 翻转为反向飞行。
- 行程时间线：`style.css` 的 `.planner` / `.timeline` 及其子元素；日历格与「＋」按钮在 `.cal__*` / `.cal__add`。
- 数据持久化：方案库存 `trip.library.v4`（每套方案含行程 / Day / 排序设置 / 出发日期 / 相册 / 日记 / `color` / `tag`），收藏 `trip.dests.v3`；`trip.planner.v3` 为兼容旧版保留（并用于迁移），旧版全局相册 / 日记键 `trip.gallery.v4` / `trip.journal.v4` 在首次加载时自动迁入当前方案后清除。首屏无数据时使用内置示例（京都 3 天 + 空白方案）。旧方案库缺 `color` / `tag` 时回退到海蓝与空标签。
- 交互逻辑（`app.js`）：方案条（`#planSelect` / `#planNameInput` / `#planTagInput` / `#planColors` / `#planAddBtn` / `#planDelBtn`）、排序与工具按钮（`#sortBtn` / `#autoSortBtn` / `#exportBtn` / `#importBtn` / `#shareBtn` / `#resetBtn`）、`#timeline` / `#dayTabs` 的拖拽事件委托；相册 / 日记表单在 `#galleryForm` / `#journalForm`；日历在 `#calGrid` / `#calStart` / `#calPrev` / `#calNext`（`renderCalendar()`，格子「＋」走 `addOnDate()`）；方案外观在 `PLAN_COLORS` / `applyPlanTheme()` / `renderPlanColors()`；数据规范化在 `normalizePlan()` / `normalizeLib()` / `normalizeGallery()` / `normalizeJournal()`，旧数据迁移在 `migrateMedia()`，分享编解码在 `toB64()` / `fromB64()`。
- 行程增删改、排序、Day 增删、相册 / 日记增删都会同步刷新日历格内的摘要与圆点（`renderTimeline()` 末尾调用 `renderCalendar()`）。

## 部署

Vercel：Framework Preset 选 `Other`，Root Directory 设为 `trip`，Build / Output 留空。
