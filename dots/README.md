# Dots — Discover the AI universe

`dots.nastu.net` — 独立 AI 产品发现与技能站。Vue 3 + TypeScript + Vite + Vue Router，纯静态、无后端、无数据库、无运行时外部请求。原 `skill.nastu.net` 的内容已作为 Skills 板块完整吸纳：13 条技能指南、5 个目标专题、6 个技能分类与浏览器内 JSON 提交表单。

## 本地开发

```bash
cd dots
pnpm install          # 或 npm install
pnpm dev              # http://localhost:5173
pnpm typecheck
pnpm build            # 产物在 dist/
pnpm preview
```

## 页面与交互

- `/`：Hero 搜索、热门搜索、8 个精选产品、8 个分类入口、Skills 预览、可搜索 / 筛选 / 排序的全量产品目录（先显示 9 个，可展开）
- `/product/:slug`：产品详情（图标、简介、特性、分类、平台、官网、相关推荐）
- `/skills`：技能目录（搜索、热门查找、精选索引、分类 / 场景 / 工具 / 难度 / 类型筛选、排序）
- `/skills/:slug`：技能详情（概述、准备、操作步骤、可复制代码块、示例、注意、问答、来源、相关技能）
- `/collections`、`/collections/:slug`：5 个目标专题与专题详情
- `/submit-skill`：浏览器内填写表单并生成 / 下载技能 JSON，不上传数据
- `/about`、`/submit`、`/contact`、`/privacy`：信息页；产品提交页含技能提交入口
- 404：未知路由、未知产品或未知技能
- 搜索与分类筛选写入 URL query（`/?q=…&category=…#explore`、`/skills?q=…&category=…`），链接可分享
- 三态主题（跟随系统 / 浅色 / 深色），选择存于 `localStorage` 的 `dots.theme`，首屏脚本防闪

## 修改内容

- 产品数据：`src/data/products.ts`。新增产品后同步更新 `public/sitemap.xml` 中的 URL 与日期。
- 分类：`src/data/categories.ts`；分类卡片与筛选芯片的数量自动统计。
- 技能数据：`src/data/skills.ts`（含 `skillCategories`、`skills`、`skillCollections`）。技能条目均标注为示例内容，资料来源指向官方文档；新增后同步 `public/sitemap.xml`。
- 信息页文案：`src/data/pages.ts`。
- 设计系统：`src/styles/main.css`（颜色变量、排版、卡片、响应式、动效降级）。
- 组件：`src/components/`（Header / Footer / Hero 星图 / Search / ProductCard / ProductGrid / CategoryGrid / CategoryFilter / ProductMark / SkillCard / SkillGrid / CodeBlock）。
- SEO：标题、描述、OG、canonical 在 `index.html` 与 `src/utils/seo.ts`；favicon、OG 图、`robots.txt`、`sitemap.xml` 在 `public/`。
- 图片资源：`python3 tools/generate-assets.py` 重新生成 `favicon-32.png`、`apple-touch-icon.png` 与 `og.png`（需要 Pillow）。

## 部署

Vercel 导入仓库，Root Directory 设为 `dots`；`vercel.json` 已配置 Vite 构建、SPA 路由回退与静态资源长缓存。域名绑定 `dots.nastu.net`。产品描述与链接为人工整理的静态快照，均指向官方站点，不含价格或未经证实的平台信息；技能条目为编辑整理的示例内容，正式发布前请逐条核实并替换。
