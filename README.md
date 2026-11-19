# ISSUE. — issue.fs.kg

统一的问题管理入口：Bug、功能建议、改进需求与用户反馈，收在同一个地方。看类型、看状态、看优先级，然后决定下一步去哪。

零依赖、零构建的单页静态站，可直接双击 `index.html` 打开，也可部署到 Vercel。

## 在流程中的位置

- `idea.fs.kg` 收集还没开始做的想法
- `beta.fs.kg` 放已经做出来、还在测试的项目
- `issue.fs.kg` 记录使用中出现的 Bug、建议与反馈，跟踪到关闭
- 正式发布后，项目回到自己的域名下生活

## 文件

- `index.html`：页面结构、SEO / OG 元数据、首屏防闪主题脚本
- `styles.css`：全部样式（珊瑚红「问题台」，浅 / 深主题）
- `app.js`：渲染、筛选、排序、详情弹窗、主题切换、移动菜单
- `data.js`：站点信息、类型 / 状态 / 优先级定义与全部问题条目
- `favicon.svg` / `favicon.ico`：矢量 + 多尺寸位图图标
- `robots.txt` / `sitemap.xml` / `vercel.json`：SEO 与部署配置

## 修改内容

- **文案**：`index.html` 的 `<body>`（hero、四类问题、怎么提、关于、页脚）。
- **问题清单**：`data.js` 的 `window.ISSUE_DATA`。复制一条对象改字段即可，`order` 决定默认排序（按更新时间）。
  - `type` 取值需与 `ISSUE_TYPES` 的 `key` 一致：`bug` / `feature` / `improvement` / `feedback`
  - `status` 取值需与 `ISSUE_STATES` 的 `key` 一致：`open` / `triaged` / `progress` / `resolved` / `closed`
  - `priority` 取值需与 `ISSUE_PRIORITIES` 的 `key` 一致：`p0` / `p1` / `p2` / `p3`
  - `target` 是问题所属站点（纯文本，如 `beta.fs.kg`）；`steps` 是复现或相关步骤数组，留空则详情不显示该区块
  - `opened` / `updated` 均为 `YYYY-MM-DD` 字符串，用于排序与展示
- **类型 / 状态 / 优先级定义**：`data.js` 的 `window.ISSUE_TYPES` / `ISSUE_STATES` / `ISSUE_PRIORITIES`。筛选芯片自动生成，新增选项需同时更新对应数组与 CSS 中的 `.st-*` / `.pri-*` 样式类。
- **站点信息 / 反馈邮箱**：`data.js` 的 `window.ISSUE_SITE`（`email` 用于「写一封问题邮件」与详情弹窗的 mailto 链接）。
- **配色**：`styles.css` 顶部 `:root` 与 `[data-theme="dark"]` 两组变量（强调色 `--accent` 为珊瑚红）。

## 主题

三态按钮按「跟随系统 → 日间 → 夜间」循环，分别用显示器 / 太阳 / 月亮图标，选择存入 `localStorage` 的 `issue.theme`。三页脚本在样式加载前写入 `data-theme`，避免闪白。

## 关于提交

这是静态站，没有后端提交接口：清单由 `data.js` 维护，提交通过 `mailto:lukc@v.cd` 完成，建议标题格式 `[类型] 站点 — 一句话说明`。收到后在本文件新增条目并更新状态即可。

## 本地预览

```bash
cd issue
python3 -m http.server 8000
# http://localhost:8000
```

## 部署

Vercel 导入仓库，Root Directory 设为 `issue`，其余留空（已内置 `vercel.json`）。域名 `issue.fs.kg` 在项目 Settings → Domains 添加，按 Vercel 给出的 DNS 记录配置解析。
