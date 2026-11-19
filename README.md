# sticker — 微信动态表情包

> 域名：`gif.fs.kg`

两套共 **32 张**原创动态 GIF 表情的展示页，主打「眼镜仔」职场打工人系列。手机长按任意表情即可添加到微信表情。

## 两套表情

| 套 | 名称 | 数量 |
| --- | --- | --- |
| 1 | 软萌的眼镜仔 | 16 张 |
| 2 | 做牛马的眼镜仔 | 16 张 |

涵盖：收到 / 谢谢 / 加油 / 冲鸭 / 爱你哟 …（套一，软萌向）；安排上了 / 收到需求 / 已交付 / 改需求了 / 加个班 / 下班啦 …（套二，牛马向）。

> 原名「动态表情合集」「动态表情合集 2」，已分别更名如上。
>
> 页面已做强视觉升级：炫光玻璃拟态界面，每套表情可点「预览场景」查看在微信内的 **表情专辑 / 我的表情 / 聊天页** 三种真实效果；页脚版权为 **Copyright © 2026 Dakmang.Qin**。

## 特性

- **响应式网格**：两套分栏，每卡显示 GIF + 中文名 +「长按添加」提示。
- **大图预览**：点任意表情弹出灯箱（240px 大图 + 文案），遮罩 / 关闭按钮 / `Esc` 关闭。
- **添加到微信**：手机浏览器长按图片 →「添加到表情」；电脑端右键「图片另存为」。
- **三态主题**：跟随系统 / 日间 / 夜间（复用 OPC 页逻辑）。
- 零依赖、零构建；清单用 `<script src="data.js">` 注入（非 `fetch`），双击 `index.html` 也能跑。

## 文件

```
sticker/
├── index.html   # 展示页（内联 CSS / JS）
├── data.js      # 表情清单（自动生成，勿手改）
└── assets/
    ├── set1/    # 软萌的眼镜仔（16 张 GIF）
    └── set2/    # 做牛马的眼镜仔（16 张 GIF）
```

## 本地预览

```bash
cd sticker
python3 -m http.server 8000
# 浏览器访问 http://localhost:8000
```

## 重新生成 data.js

`data.js` 由目录下 GIF 文件名自动生成（`name` 为套名，`cap` 由文件名去掉 `NN-` 前缀得到）。新增 / 替换表情后，把 GIF 放进 `assets/set1/` 或 `assets/set2/`，再从 `sticker/` 目录执行：

```bash
node -e 'const fs=require("fs");const base="sticker/assets";const sets=[{name:"软萌的眼镜仔",dir:"set1"},{name:"做牛马的眼镜仔",dir:"set2"}];const out=sets.map(s=>{const dir=base+"/"+s.dir;const files=fs.readdirSync(dir).filter(f=>/\.gif$/i.test(f)).sort();const items=files.map(f=>({src:"assets/"+s.dir+"/"+encodeURIComponent(f),cap:f.replace(/^\d+-/,"").replace(/\.gif$/i,"")}));return{name:s.name,items};});fs.writeFileSync("sticker/data.js","/* 自动生成：微信表情清单 */\nconst STICKER_SETS = "+JSON.stringify(out,null,2)+";\n");'
```

## 修改

- 套名 / 文案：`data.js` 的 `STICKER_SETS[].name`，或 `index.html` 的 `<body>` 文案。
- 配色：`index.html` 顶部 `:root` 与 `[data-theme="dark"]`（主色橙 `#F97316`）。

## 部署

Vercel：Framework Preset 选 `Other`，Root Directory 设为 `sticker`，Build / Output 留空。
