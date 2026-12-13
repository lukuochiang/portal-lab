# portal-lab

个人静态站点实验室：把一个个小想法做成可以直接访问的网站。所有项目集中在各自的子目录，彼此独立、可单独部署到 Vercel。

## 项目一览

| 目录 | 域名 | 简介 | 技术栈 |
| --- | --- | --- | --- |
| [`beta/`](beta/) | beta.fs.kg | 产品测试与体验中心：已开发、未正式发布的项目在这里接受检验 | 原生 HTML / CSS / JS |
| [`cp/`](cp/) | cp.fs.kg | 「万物皆可 CP」的轻娱乐关系实验站，共 11 个页面 | 原生 HTML / CSS / JS |
| [`dots/`](dots/) | dots.nastu.net | AI 产品发现与技能站（原 skill.nastu.net 已并入） | Vue 3 + TS + Vite |
| [`idea/`](idea/) | idea.fs.kg | 创意与想法收集中心，灵感的起点 | 原生 HTML / CSS / JS |
| [`issue/`](issue/) | issue.fs.kg | 统一的问题管理入口：Bug、建议、改进与反馈 | 原生 HTML / CSS / JS |
| [`nm/`](nm/) | nm.fs.kg | N × M 开放式创意内容空间，共 6 个页面 | 原生 HTML / CSS / JS |
| [`sticker/`](sticker/) | gif.fs.kg | 两套共 32 张原创微信动态表情（眼镜仔系列） | 原生 HTML / CSS / JS |
| [`trip/`](trip/) | trip.fs.kg | 旅行规划站：行程、方案、相册、日记与日历 | 原生 HTML / CSS / JS |

每个子目录都有自己的 `README.md`，包含页面结构、数据位置、修改方式与部署细节。

## 项目生命周期

几个站点共享一套「想法 → 测试 → 反馈 → 发布」的流程：

```
idea.fs.kg  →  beta.fs.kg  →  issue.fs.kg  →  独立域名
  收集想法       测试体验        问题反馈        正式发布
```

## 本地预览

除 `dots/` 外，其余站点均为零依赖、零构建的静态页面，可直接双击 `index.html`，或在对应目录下启动本地服务：

```bash
cd trip                         # 换成任意站点目录
python3 -m http.server 8000
# 浏览器访问 http://localhost:8000
```

`dots/` 需要安装依赖并构建（使用 pnpm，锁文件为 `pnpm-lock.yaml`）：

```bash
cd dots
pnpm install
pnpm dev        # http://localhost:5173
pnpm typecheck
pnpm build      # 产物在 dist/
```

## 部署

所有站点都部署在 Vercel：导入本仓库后，把 **Root Directory** 设为上表中的目录名，其余保持默认（各目录已自带 `vercel.json` 或 Vite 配置）。域名在项目 Settings → Domains 中绑定。

## 维护约定

- 静态站的数据写在各自目录的 `data.js` 或 `src/data/*.ts`，无后端、无数据库，用户输入不上传服务器。
- 主题统一为三态：跟随系统 / 日间 / 夜间，选择存于 `localStorage`，首屏脚本防闪。
- 优先使用系统字体栈与本地资源，图形由 CSS / 内联 SVG / Canvas 绘制，不依赖外部字体或 CDN。
