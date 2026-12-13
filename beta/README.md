# BETA. — beta.fs.kg

产品测试与体验中心：放已经开发出来、还没正式发布的项目。可以试用，可以挑刺，反馈会直接决定它们什么时候毕业。

零依赖、零构建的单页静态站，可直接双击 `index.html` 打开，也可部署到 Vercel。

## 与 idea.fs.kg 的关系

`idea.fs.kg` 收集还没开始做的想法；想法长大后来到 `beta.fs.kg` 接受第一次检验；正式发布后离开这里，去自己的域名下生活。两站风格同源但各自独立，不共享代码。

## 文件

- `index.html`：页面结构、SEO / OG 元数据、首屏防闪主题脚本
- `styles.css`：全部样式（蓝调「测试实验室」，浅 / 深主题）
- `app.js`：渲染、筛选、排序、详情弹窗、主题切换、移动菜单
- `data.js`：站点信息与全部在测项目数据
- `favicon.svg` / `favicon.ico`：矢量 + 多尺寸位图图标
- `robots.txt` / `sitemap.xml` / `vercel.json`：SEO 与部署配置

## 修改内容

- **文案**：`index.html` 的 `<body>`（hero、测试流程、参与反馈、关于、页脚）。
- **在测项目**：`data.js` 的 `window.BETA_DATA`。复制一条对象改字段即可，`order` 决定默认排序；`status` 取值需与 `BETA_STATUSES` 的 `key` 一致（`internal` / `closed` / `open` / `soon`）。`progress` 是 0–100 的数字，卡片与详情里的进度条都读它。分类筛选芯片自动生成，新增分类无需改代码。
- **试用链接**：每条数据的 `preview`，留空则详情页只显示反馈按钮、不显示「打开试用」。
- **状态说明**：`data.js` 的 `window.BETA_STATUSES`。
- **站点信息 / 反馈邮箱**：`data.js` 的 `window.BETA_SITE`（`email` 用于反馈按钮与详情弹窗的 mailto 链接）。
- **配色**：`styles.css` 顶部 `:root` 与 `[data-theme="dark"]` 两组变量（强调色 `--accent` 为蓝色）。

## 主题

三态按钮按「系统 → 日间 → 夜间」循环，选择存入 `localStorage` 的 `beta.theme`。首屏脚本在样式加载前写入 `data-theme`，避免闪白。

## 本地预览

```bash
cd beta
python3 -m http.server 8000
# http://localhost:8000
```

## 部署

Vercel 导入仓库，Root Directory 设为 `beta`，其余留空（已内置 `vercel.json`）。域名 `beta.fs.kg` 在项目 Settings → Domains 添加，按 Vercel 给出的 DNS 记录配置解析。
