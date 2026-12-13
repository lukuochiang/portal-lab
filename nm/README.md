# N × M（nm.fs.kg）

**无限组合 · 无限脑洞 · 无限可能**

N × M 是一个开放式创意内容空间。N 和 M 代表未知变量，乘号代表组合、碰撞与创造。网站收集 NM 的中文谐音、英文缩写、网络用语、趣味解释与创意组合，不规定唯一官方解释。

零构建静态站：HTML + CSS + 原生 JS + 本地数据，共 6 个页面，可直接部署到 Vercel（Root Directory 设为 `nm`，其余留空）。词条详情不生成独立页面，统一在解读列表页内以弹层展开（hash 路由）。

## 页面

| 页面 | 路径 |
| --- | --- |
| 首页 | `index.html` |
| NM 解读（含词条详情弹层） | `interpretations/index.html#<id>` |
| 脑洞组合 | `ideas/index.html` |
| 灵感实验室 | `lab/index.html` |
| 随机发现 | `random/index.html` |
| 关于 / 投稿 | `about/index.html#submit` |

## 功能

- 词条列表：关键词搜索（名称 / 英文 / 释义 / 标签 / 分类 / 来源标记）、按分类与来源标记筛选、我的收藏筛选、结果计数、空状态
- 今日一梗：首页按日期确定性推荐（`YYYY-MM-DD` 字符串 hash），同一天所有访客看到同一个词条，次日自动更换
- 随机发现：从现有词条随机抽取，支持连续切换、查看释义、复制词条与链接
- 词条详情：解读列表页内点击卡片或访问 `interpretations/#<id>` 以弹层展开，展示梗图解读卡（缩写大字 + 中文 + 趣味金句）、中文解释、趣味说明、标签、相关词条与复制；支持浏览器前进/后退、Esc 关闭
- 多重释义：`family` 相同的词条（如 NMSL 五条改写）在弹层内聚合为「同一缩写的不同解释」，可点击切换
- 相似梗推荐：弹层侧栏展示 `NM_RELATED_MEMES` 中的常见网络缩写（NSDD / YYDS / AWSL 等）
- 梗收藏：卡片右上角 ♥ 收藏，存 `localStorage` 键 `nm.favs`，解读页可切「我的收藏」只看已收藏词条
- 真实性标注：`verified: false` 的词条在详情弹层内明确提示为创意解释，非标准缩写
- 提交脑洞：关于页表单收集缩写 / 中文意思 / 英文 / 昵称 / 趣味说明，一键生成邮件（mailto）投稿，无需后端，提示不自动公开
- 三态主题（跟随系统 / 日间 / 夜间）：页脚右下角**单个按钮循环切换**（system → light → dark → system），按钮图标随当前选择变化；`localStorage` 键 `nm.theme`，`data-theme-choice` 存选择、`data-theme` 存实际生效；跟随系统走 `prefers-color-scheme`，首屏防闪脚本内联在 `<head>`，切换同步 `theme-color`
- 移动端菜单、滚动淡入、尊重 `prefers-reduced-motion`
- 每页独立 title / description / Open Graph / canonical；`sitemap.xml` + `robots.txt`

## 数据与维护

- `assets/js/data.js`：`NM_SITE`（站点 / 邮箱 / 标语）、`NM_CATEGORIES`、`NM_TYPES`、`NM_ORIGINS`（来源标记）、`NM_ENTRIES`、`NM_RELATED_MEMES`（相似梗池）、`NM_DAY`（NM 的一天时间线）、`NM_IDEAS`、`NM_LAB`
- 新增词条：在 `NM_ENTRIES` 追加一项，字段为 `id`（hash 用，小写连字符）、`name`、`en`（可空）、`category`（主分类）、`categories`（可跨多分类）、`origin`（来源标记）、`family`（多重释义分组，如 NMSL）、`type`、`verified`、`meaning`、`fun`、`tags`、`date`、`featured`；列表、首页精选、随机发现与详情弹层会即时读取，无需生成任何页面
- 分类 `key`：`pinyin` / `homophone` / `english` / `workplace` / `abstract` / `reverse`（反向解读）；类型 `key`：`common` / `meme` / `creative` / `combo`，需与 CSS 里的 `.badge-*` 后缀一致
- 来源标记 `origin`：`common`（常见用法，广泛使用的解释）/ `rewrite`（网络改写，趣味改写或二次解读）/ `original`（原创脑洞，用户或编辑创作）；卡片主徽章与详情弹层均展示，解读页可按标记筛选，关于页有说明卡
- 样式：`assets/css/style.css`（中性色 + 紫色强调，Space Grotesk / Inter / Noto Sans SC 系统字体栈，无外部字体）
- 交互：`assets/js/app.js`（导航高亮、移动菜单、卡片模板、搜索筛选、随机、复制、词条详情弹层、滚动淡入）
- 投稿邮箱改 `NM_SITE.email` 与 `NM_SITE.submitUrl`

## 词条详情与 URL

词条详情在解读列表页内展开，通过 URL hash 定位：`interpretations/#<id>`（例如 `interpretations/#niu-ma`）。首页精选卡片、随机发现「查看释义」会跳转到该 hash，页面加载后自动展开对应弹层；在解读页内点击卡片只切换 hash、不重载页面，可用浏览器前进/后退与 Esc 关闭。因为词条无独立页面，`sitemap.xml` 只收录 6 个真实页面。

## 设计

极简实验性设计（Minimalist Experimental Design）：黑白灰为主，紫色 `#b9a7f5` 只用于强调；N × M 字母与乘号是核心视觉；几何边框、细线、轻量动态效果；不做传统百科 / 博客模板风格。

## 本地预览

```bash
cd nm
python3 -m http.server 8000
# http://localhost:8000
```

直接双击 `index.html` 也可以，交互均可用，只是域名相关分享链接按 `NM_SITE.url` 写死为 `https://nm.fs.kg`。
