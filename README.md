# N × M（nm.fs.kg）

**无限组合 · 无限脑洞 · 无限可能**

N × M 是一个开放式创意内容空间。N 和 M 代表未知变量，乘号代表组合、碰撞与创造。网站收集 NM 的中文谐音、英文缩写、网络用语、趣味解释与创意组合，不规定唯一官方解释。

零构建静态站：HTML + CSS + 原生 JS + 本地数据，共 28 个页面（首页 + 6 个内容页 + 21 个词条详情页），可直接部署到 Vercel（Root Directory 设为 `nm`，其余留空）。

## 页面

| 页面 | 路径 |
| --- | --- |
| 首页 | `index.html` |
| NM 解读 | `interpretations/index.html` |
| 词条详情 | `interpretations/<id>/index.html` |
| 脑洞组合 | `ideas/index.html` |
| 灵感实验室 | `lab/index.html` |
| 随机发现 | `random/index.html` |
| 关于 / 投稿 | `about/index.html#submit` |

## 功能

- 词条列表：关键词搜索（名称 / 英文 / 释义 / 标签 / 分类）、按分类筛选、结果计数、空状态
- 随机发现：从现有词条随机抽取，支持连续切换、查看释义、复制词条与链接、Web Share / 复制链接兜底
- 词条详情：中文解释、趣味说明、标签、相关词条、复制与分享
- 真实性标注：`verified: false` 的词条在详情页明确提示为创意解释，非标准缩写
- 提交脑洞：邮件投稿入口（`NM_SITE.submitUrl`），提示不自动公开
- 三态主题（跟随系统 / 日间 / 夜间）：页头右侧**单个按钮循环切换**（system → light → dark → system），按钮图标随当前选择变化；`localStorage` 键 `nm.theme`，`data-theme-choice` 存选择、`data-theme` 存实际生效；跟随系统走 `prefers-color-scheme`，首屏防闪脚本内联在 `<head>`，切换同步 `theme-color`
- 移动端菜单、滚动淡入、尊重 `prefers-reduced-motion`
- 每页独立 title / description / Open Graph / canonical；`sitemap.xml` + `robots.txt`

## 数据与维护

- `assets/js/data.js`：`NM_SITE`（站点 / 邮箱 / 标语）、`NM_CATEGORIES`、`NM_TYPES`、`NM_ENTRIES`、`NM_IDEAS`、`NM_LAB`
- 新增词条：在 `NM_ENTRIES` 追加一项，字段为 `id`（URL 用，小写连字符）、`name`、`en`（可空）、`category`、`type`、`verified`、`meaning`、`fun`、`tags`、`date`、`featured`；然后重新运行详情页生成脚本（见下）
- 分类 `key`：`homophone` / `internet` / `abbr` / `creative` / `combo`；类型 `key`：`common` / `meme` / `creative` / `combo`，需与 CSS 里的 `.badge-*` 后缀一致
- 样式：`assets/css/style.css`（中性色 + 紫色强调，Space Grotesk / Inter / Noto Sans SC 系统字体栈，无外部字体）
- 交互：`assets/js/app.js`（导航高亮、移动菜单、卡片模板、搜索筛选、随机、复制分享、滚动淡入）
- 投稿邮箱改 `NM_SITE.email` 与 `NM_SITE.submitUrl`

## 生成详情页 / sitemap

数据源是 `data.js`，详情页与 `sitemap.xml` 由脚本从数据生成。新增或修改词条后执行：

```bash
node -e "global.window={};require('./assets/js/data.js');console.log(window.NM_ENTRIES.length)"  # 确认数据可读
python3 /tmp/gen_nm_details.py   # 重新生成详情页与 sitemap（生成脚本不随站交付，必要时按同样逻辑重建）
```

> 说明：当前交付中详情页已生成完毕，日常只改文案/标签可直接在 `data.js` 更新（列表与首页即时生效）；若要让详情页正文同步，需要同步重生成对应 `interpretations/<id>/index.html`。

## 设计

极简实验性设计（Minimalist Experimental Design）：黑白灰为主，紫色 `#b9a7f5` 只用于强调；N × M 字母与乘号是核心视觉；几何边框、细线、轻量动态效果；不做传统百科 / 博客模板风格。

## 本地预览

```bash
cd nm
python3 -m http.server 8000
# http://localhost:8000
```

直接双击 `index.html` 也可以，交互均可用，只是域名相关分享链接按 `NM_SITE.url` 写死为 `https://nm.fs.kg`。
