# IDEA. — idea.fs.kg

创意与想法的收集中心：记录还没开始做、正在构思的项目。灵感从这里萌芽，长成产品后会去 `beta.fs.kg` 接受检验。

零依赖、零构建的单页静态站，可直接双击 `index.html` 打开，也可部署到 Vercel。

## 文件

- `index.html`：页面结构、SEO / OG 元数据、首屏防闪主题脚本
- `styles.css`：全部样式（橙调「想法仓库」，浅 / 深主题）
- `app.js`：渲染、筛选、排序、详情弹窗、主题切换、移动菜单
- `data.js`：站点信息与全部想法数据
- `favicon.svg` / `favicon.ico`：矢量 + 多尺寸位图图标
- `robots.txt` / `sitemap.xml` / `vercel.json`：SEO 与部署配置

## 修改内容

- **文案**：`index.html` 的 `<body>`（hero、流程、关于、页脚）。
- **想法清单**：`data.js` 的 `window.IDEA_DATA`。复制一条对象改字段即可，`order` 决定默认排序，`stage` 取值需与 `IDEA_STAGES` 的 `key` 一致（`spark` / `concept` / `validating` / `queued`）。新增分类无需改代码，筛选芯片会自动生成。
- **阶段说明**：`data.js` 的 `window.IDEA_STAGES`。
- **站点信息 / 反馈邮箱**：`data.js` 的 `window.IDEA_SITE`（`email` 用于页脚与详情弹窗的 mailto 链接）。
- **配色**：`styles.css` 顶部 `:root` 与 `[data-theme="dark"]` 两组变量（强调色 `--accent` 为橙色）。

## 主题

三态按钮按「系统 → 日间 → 夜间」循环，选择存入 `localStorage` 的 `idea.theme`。首屏脚本在样式加载前写入 `data-theme`，避免闪白。

## 本地预览

```bash
cd idea
python3 -m http.server 8000
# http://localhost:8000
```

## 部署

Vercel 导入仓库，Root Directory 设为 `idea`，其余留空（已内置 `vercel.json`）。域名 `idea.fs.kg` 在项目 Settings → Domains 添加，按 Vercel 给出的 DNS 记录配置解析。
