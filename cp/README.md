# CP LAB / cp.fs.kg

「万物皆可 CP」的轻娱乐关系实验站。零构建、零依赖、零后端：原生 HTML + CSS + JavaScript，多页静态站，可双击打开，也可直接部署到 Vercel。

## 页面

| 文件 | 用途 |
| --- | --- |
| `index.html` | 首页：杂志式首屏 + 随机 CP 实验室 + 热门 / 离谱 / 词典 / 测试 / 更多玩法栏目 |
| `lab.html` | 配对实验台：预设素材库 + 自定义任意两个对象 |
| `result.html` | 结果报告：`?a=咖啡&b=代码` 确定性复现，支持平行宇宙版本 `&v=1..3`、复制、分享、Canvas 海报下载 |
| `play.html` | 游乐场：配对转盘（两个信号轮 + 合成报告）+ 其他玩法入口 |
| `daily.html` | 每日 CP 签：按日期确定性生成 CP、嗑点、宜忌，支持回看任意日期 |
| `match.html` | CP 对对碰：16 张卡片 / 8 组 CP，记录翻牌次数、用时与记忆默契分 |
| `tacit.html` | 默契测试：8 题双人问答、相同 / 分歧列表、公开评分规则 |
| `persona.html` | 人格测试：6 题二选一、四维度计分、16 种人格报告 |
| `lexicon.html` | CP 文化词典：搜索 + 词条展开 |
| `rank.html` | 排行榜：系统预设 / 编辑精选，明确标注非实时投票 |
| `about.html` | 关于 CP LAB |

## 本地预览

```bash
cd cp
python3 -m http.server 8000
# 浏览器访问 http://localhost:8000
```

也可以直接双击 `index.html`；页面不依赖 `fetch`，`file://` 下功能一致。

## 文件结构

```
cp/
├── assets/css/style.css        # 全站设计系统与各页布局
├── assets/js/data.js           # 对象库、模板、词典、题库、榜单、每日签与对对碰数据
├── assets/js/engine.js         # FNV-1a 确定性配对引擎 + 每日签 / 平行宇宙变体
├── assets/js/common.js         # 主题、导航、复制、分享、提示
├── assets/js/poster.js         # Canvas 1080×1440 海报
├── assets/js/quiz.js           # 两套测试流程与评分
├── assets/js/games.js          # 每日签 / 配对转盘 / CP 对对碰
├── assets/js/app.js            # 首页 / 实验台 / 结果 / 词典 / 榜单
├── assets/images/              # 预留原创图形目录
├── favicon.svg / favicon.ico
├── robots.txt / sitemap.xml / vercel.json
└── README.md
```

## 修改内容

- 文案：各页 `<body>` 内；站点常量在 `assets/js/data.js` 的 `SITE`。
- 配对素材与模板：`assets/js/data.js` 的 `OBJECTS` / `FEATURED` / `NAME_TEMPLATES` 等。
- 词典词条：`LEXICON`；题库：`TACIT_QUESTIONS` / `PERSONA_QUESTIONS`；人格类型：`PERSONA_TYPES`。
- 榜单：`RANKS`，每组都有 `note` 字段用于标注数据来源。
- 每日签：`DAILY_HINTS` / `DAILY_YI` / `DAILY_JI`；对对碰牌组：`MATCH_PAIRS`；转盘提示：`SPIN_TWISTS`。
- 配色：CSS 顶部 `:root`、`html[data-theme="dark"]` 与 `prefers-color-scheme` 回退三块需保持一致。

## 设计约定

- 视觉方向：方向二「信号交换台」——钴蓝 / 米白 / 橙红、粗黑体 + 等宽字、实验编号、波形、错位贴纸、硬边阴影。
- 不做粉色爱心背景、居中大标题 + 双 CTA、六张同款圆角卡、SaaS 仪表盘、双人头像配对、Emoji 堆砌。
- 三态主题：跟随系统 / 日间 / 夜间，由顶栏单个图标按钮循环切换（显示器 / 太阳 / 月亮），`localStorage` 键 `cp.theme`；尊重 `prefers-reduced-motion`。
- 无外部字体、图片、图标库或 CDN；所有图形由 CSS / 内联 SVG / Canvas 绘制。

## 数据与隐私

- 所有生成逻辑在本地运行，不上传用户输入，不存储答案，不依赖 AI API Key。
- 结果通过 URL 参数复现；测试报告通过 URL 参数传递答案，不写入服务器。
- 所有 CP 指数为娱乐化评分，非真实科学测量；排行榜非真实投票。

## 验证

- `node --check` 检查全部 JS 文件通过。
- 配对引擎验证：`咖啡 × 代码 → 加班续命组（98%）`、`猫 × 纸箱 → 主子与豪宅（96%）`，交换 A/B 结果一致；自定义组合回退模板正常，指数落在 62–99。
- 无头 Chrome 逐页加载全部 11 个页面：动态渲染出 94 个素材 chip、12 条词典词条、20 行榜单、7 个每日签日期、24 个转盘条目、16 张对对碰卡片；无 JavaScript 运行时错误。
- 模拟交互验证：转盘两次转动后 A/B 均有结果且合成按钮解锁；对对碰按 8 组 CP 全部翻开后弹出 100 分「信号级默契」战绩；`?v=2` 直接打开平行宇宙版本。
- Canvas 海报使用系统字体与纯绘制 API，无外部依赖；下载走 `toBlob` 并在旧浏览器回退 `toDataURL`。

## 部署

Vercel 导入本仓库，Root Directory 设为 `cp`，Framework Preset 选 **Other**，构建命令留空。绑定 `cp.fs.kg` 与 `www.cp.fs.kg`（如需）后按 Vercel 页面实际显示的 DNS 记录配置即可。静态文件无需环境变量。
