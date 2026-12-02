# Dots — Discover the AI universe

`dots.nastu.net` — 独立 AI 产品发现与目录站。Vue 3 + TypeScript + Vite + Vue Router，纯静态、无后端、无数据库、无运行时外部请求。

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

- `/`：Hero 搜索、热门搜索、8 个精选产品、8 个分类入口、可搜索 / 筛选 / 排序的全量目录（先显示 9 个，可展开）
- `/product/:slug`：产品详情（图标、简介、特性、分类、平台、官网、相关推荐）
- `/about`、`/submit`、`/contact`、`/privacy`：信息页
- 404：未知路由与未知产品
- 搜索、分类筛选写入 URL query（`/?q=…&category=…#explore`），链接可分享
- 三态主题（跟随系统 / 浅色 / 深色），选择存于 `localStorage` 的 `dots.theme`，首屏脚本防闪

## 修改内容

- 产品数据：`src/data/products.ts`。新增产品后同步更新 `public/sitemap.xml` 中的 URL 与日期。
- 分类：`src/data/categories.ts`；分类卡片与筛选芯片的数量自动统计。
- 信息页文案：`src/data/pages.ts`。
- 设计系统：`src/styles/main.css`（颜色变量、排版、卡片、响应式、动效降级）。
- 组件：`src/components/`（Header / Footer / Hero 星图 / Search / ProductCard / ProductGrid / CategoryGrid / CategoryFilter / ProductMark）。
- SEO：标题、描述、OG、canonical 在 `index.html` 与 `src/utils/seo.ts`；favicon、OG 图、`robots.txt`、`sitemap.xml` 在 `public/`。
- 图片资源：`python3 tools/generate-assets.py` 重新生成 `favicon-32.png`、`apple-touch-icon.png` 与 `og.png`（需要 Pillow）。

## 部署

Vercel 导入仓库，Root Directory 设为 `dots`；`vercel.json` 已配置 Vite 构建、SPA 路由回退与静态资源长缓存。域名绑定 `dots.nastu.net`。产品描述与链接为人工整理的静态快照，均指向官方站点，不含价格或未经证实的平台信息。
