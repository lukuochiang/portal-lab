import type { Skill, SkillCollection, SkillCategory } from '@/types'

export const skillCategories: SkillCategory[] = [
  { id: "ai", label: "AI 与提示词", en: "AI & Prompts", description: "把大模型用在具体任务上：抽取、总结、整理与协作。" },
  { id: "productivity", label: "效率与组织", en: "Productivity", description: "用更少的重复动作，把信息、任务和笔记安排清楚。" },
  { id: "development", label: "编程与开发", en: "Development", description: "面向日常开发的命令、调试与代码实践。" },
  { id: "design", label: "设计与内容", en: "Design & Content", description: "从布局到组件，让内容更清晰、界面更一致。" },
  { id: "automation", label: "自动化与脚本", en: "Automation", description: "把批量、重复、易出错的操作交给脚本和规则。" },
  { id: "research", label: "研究与学习", en: "Research", description: "阅读、记录与查找资料的可复用方法。" },
]

export const skills: Skill[] = [
  {
    id: "ai-longform-summary",
    slug: "ai-longform-summary",
    title: "用 AI 读懂长文，并保留可核查的出处",
    tagline: "读得更快，但不丢掉原文的证据和细节。",
    type: "提示词",
    category: "research",
    difficulty: "入门",
    scenarios: ["文献阅读", "资料调研"],
    tools: ["ChatGPT", "Claude", "浏览器阅读模式"],
    prerequisites: ["能获取可复制的文章文本"],
    overview: "摘要容易，可信的摘要难。这个提示词要求模型按“结论—证据—未解决问题”组织答案，并在每条结论后标出原文句子，方便你快速回查。",
    featured: true,
    steps: [
      {
        title: "准备文本并分段",
        text: `用浏览器阅读模式去掉广告和导航，保留标题、小标题与段落顺序。超过上下文长度时，按章节分批输入。`,
      },
      {
        title: "要求带出处的摘要",
        text: `明确要求每条结论后面附原文短句，禁止改写引文；找不到的内容写“原文未提及”。`,
        code: `请基于下面这篇文章回答，不要使用文章之外的知识。

输出三部分：
1. 核心结论：最多 5 条，每条一行。
2. 证据：每条结论后附一句原文引文，用引号括起来。
3. 未解决问题：文章提出但没有回答的问题。

规则：如果文章没有依据，写“原文未提及”，不要推测。

文章：
<在这里粘贴文本>`,
      },
      {
        title: "回查关键引文",
        text: `点击或搜索引文在原文中的位置，确认没有被断章取义。对决策有影响的结论，一定回到原文完整读一遍上下文。`,
        tip: "把“未解决问题”单独保存，它们往往是下一篇资料的检索关键词。",
      },
    ],
    example: "读行业报告时，先用这个提示词得到结论清单，再只精读与你的判断直接相关的两三节；其余部分保留引文位置备查。",
    notes: ["模型生成的引文也可能出错，正式引用前必须核对原文。", "受版权保护的文本请遵守本地法律与平台条款。"],
    faq: [
      { q: "可以一次读很多篇吗？", a: "可以，但先逐篇生成带出处的摘要，再做跨文档比较，否则很难追溯某条结论来自哪篇。" },
    ],
    sources: [
      { label: "Mozilla — Readability", url: "https://github.com/mozilla/readability" },
      { label: "Anthropic — Documentation", url: "https://docs.anthropic.com/" },
    ],
  },
  {
    id: "ai-structured-extraction-prompt",
    slug: "ai-structured-extraction-prompt",
    title: "让 AI 稳定输出结构化 JSON",
    tagline: "把网页、邮件或表格里的信息抽成固定字段，直接交给程序使用。",
    type: "提示词",
    category: "ai",
    difficulty: "进阶",
    scenarios: ["数据整理", "表单录入"],
    tools: ["ChatGPT", "Claude", "任意大语言模型"],
    prerequisites: ["了解基本的 JSON 字段与类型"],
    overview: "自由文本变成结构化数据，难点不是模型会不会抽，而是字段是否稳定。先把目标 schema 写清楚，再用示例和校验约束输出，才能让结果直接进入表格或脚本。",
    featured: true,
    steps: [
      {
        title: "先定义字段，不要先写提示词",
        text: `列出你真正需要的字段、类型和为空时的表示方式。字段越少越稳定；暂时用不到的信息不要放进去。`,
      },
      {
        title: "写清抽取规则和边界",
        text: `说明遇到缺失、歧义、多种写法时如何处理。规则要能逐条检查，避免“尽量准确”这类无法验证的要求。`,
      },
      {
        title: "加入一个完整示例",
        text: `给一组输入与期望输出，让模型按例子的格式和粒度回答。示例中的字段必须与规则一致。`,
        code: `任务：从文本中抽取联系人信息。

只输出一个 JSON 对象，不要解释。
字段：
- name: 字符串，找不到填 null
- role: 字符串，找不到填 null
- email: 字符串，必须是原文出现的邮箱，否则填 null

示例输入：
联系王敏，产品负责人，邮箱 min.wang@example.com
示例输出：
{"name":"王敏","role":"产品负责人","email":"min.wang@example.com"}

待抽取文本：
<在这里粘贴文本>`,
      },
      {
        title: "程序侧做一次校验",
        text: `即使模型承诺只输出 JSON，也要在代码里解析并检查字段类型。解析失败时保留原文并重试一次，不要让坏数据进入下游。`,
      },
    ],
    example: "把邮件签名、商品描述或招聘信息放进同一提示词模板，就能得到统一字段的记录。若需要数据库入库，优先使用服务商提供的结构化输出或 JSON schema 模式。",
    notes: ["提示词中的示例不要包含真实隐私数据。", "“原文没有”与“抽取失败”是两件事，建议用不同字段或值区分。"],
    faq: [
      { q: "模型会编造邮箱怎么办？", a: "在规则里写明 email 必须是原文逐字出现的字符串，并在校验阶段用正则检查格式。" },
      { q: "中文和英文输出不一致？", a: "把字段名和枚举值固定为英文，只让值保持原文语言，能显著减少格式漂移。" },
    ],
    sources: [
      { label: "OpenAI — Structured outputs", url: "https://platform.openai.com/docs/guides/structured-outputs" },
      { label: "JSON Schema", url: "https://json-schema.org/" },
    ],
  },
  {
    id: "batch-rename-files-with-regex",
    slug: "batch-rename-files-with-regex",
    title: "用正则批量重命名文件",
    tagline: "把一文件夹乱命名照片或资料，按统一规则改成可读的名字。",
    type: "工具指南",
    category: "automation",
    difficulty: "进阶",
    scenarios: ["整理照片", "归档资料"],
    tools: ["Python", "macOS 终端"],
    prerequisites: ["本机可用 Python 3", "先备份原文件夹"],
    overview: "批量重命名最安全的做法是先“预览改名前后的对照”，确认无误后再真正执行。下面的脚本只依赖 Python 标准库，适用于 macOS 和 Linux。",
    featured: true,
    steps: [
      {
        title: "先列出文件名规律",
        text: `在终端进入目标文件夹，用 ls 查看若干文件名，找出共同结构，例如 IMG_20240512_001.jpg。正则应匹配你实际看到的格式，而不是想象中的格式。`,
      },
      {
        title: "写脚本，只打印不修改",
        text: `把匹配与替换规则写进脚本，先运行预览版本。此时脚本不会改动任何文件。`,
        code: `from pathlib import Path
import re

folder = Path("./photos")
pattern = re.compile(r"IMG_(\\d{4})(\\d{2})(\\d{2})_(\\d+)")

for path in sorted(folder.iterdir()):
    match = pattern.match(path.name)
    if not match:
        continue
    year, month, day, seq = match.groups()
    new_name = f"{year}-{month}-{day}-IMG_{seq}{path.suffix.lower()}"
    print(f"{path.name}  ->  {new_name}")`,
      },
      {
        title: "检查冲突再执行",
        text: `确认预览结果里没有两条映射到同一个名字。检查无误后，把 print 那一行替换为重命名调用。`,
        code: `target = path.with_name(new_name)
if target.exists():
    print("跳过，目标已存在:", target.name)
    continue
path.rename(target)`,
      },
      {
        title: "抽查结果",
        text: `再次列出文件，确认命名和数量符合预期。若发现问题，从备份恢复，不要在同一批文件上叠加第二次规则。`,
      },
    ],
    example: "IMG_20240512_003.JPG 会变成 2024-05-12-IMG_003.jpg。后缀统一转小写，便于后续按日期排序和检索。",
    notes: ["macOS 默认文件系统通常不区分大小写，仅大小写不同的两个文件名会引发冲突。", "不要在包含系统文件的目录里批量测试，先复制一小部分样本。"],
    faq: [
      { q: "Windows 上能用吗？", a: "脚本逻辑通用，只需把路径改成对应目录；注意 Windows 对部分字符的文件名有限制。" },
      { q: "规则写错了怎么办？", a: "从备份恢复。执行前保留备份比事后找撤销方法更可靠。" },
    ],
    sources: [
      { label: "Python — pathlib", url: "https://docs.python.org/3/library/pathlib.html" },
      { label: "Python — re", url: "https://docs.python.org/3/library/re.html" },
    ],
  },
  {
    id: "css-grid-responsive-cards",
    slug: "css-grid-responsive-cards",
    title: "用 CSS Grid 做自适应卡片布局",
    tagline: "不写断点，也能让卡片从三列自然变成一列。",
    type: "技能",
    category: "design",
    difficulty: "入门",
    scenarios: ["网页布局", "内容展示"],
    tools: ["CSS", "现代浏览器"],
    prerequisites: ["了解 HTML 元素与 class 的基本用法"],
    overview: "auto-fit 与 minmax 组合，可以让网格根据容器宽度自动决定列数。卡片不会在窄屏被压得太窄，也不需要为每个设备单独写断点。",
    steps: [
      {
        title: "写好卡片结构",
        text: `让卡片直接作为网格容器的子元素，避免在中间插入额外包装层。`,
        code: `<div class="card-grid">
  <article class="card">…</article>
  <article class="card">…</article>
</div>`,
      },
      {
        title: "设置自适应网格",
        text: `minmax(240px, 1fr) 表示每列至少 240px，剩余空间平均分配；auto-fit 会在空间不足时减少列数。`,
        code: `.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1rem;
}`,
      },
      {
        title: "在真实视口里检查",
        text: `拖动浏览器窗口，观察列数变化。若卡片内容被撑破，检查内部图片是否设置了 max-width: 100%，以及长单词是否需要 overflow-wrap。`,
        tip: "想让最后一行卡片占满宽度，用 auto-fit；想保留列宽并靠左排列，用 auto-fill。",
      },
    ],
    example: "把这段样式用在技能目录卡片上，桌面端会显示三到四列，手机上自然变成单列，中间不需要任何媒体查询。",
    notes: ["容器很窄而 minmax 的最小值大于容器宽度时，卡片仍可能溢出，必要时配合媒体查询下调最小值。", "gap 不会被 margin 替代：混用两者会让间距难以预测。"],
    faq: [
      { q: "auto-fit 和 auto-fill 选哪个？", a: "内容卡片通常用 auto-fit；需要固定列数骨架或日历格时用 auto-fill。" },
    ],
    sources: [
      { label: "MDN — CSS Grid Layout", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout" },
      { label: "MDN — minmax()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/minmax" },
    ],
  },
  {
    id: "devtools-layout-debugging",
    slug: "devtools-layout-debugging",
    title: "用 DevTools 定位布局溢出",
    tagline: "页面被撑出横向滚动条时，快速找到是哪个元素在作怪。",
    type: "教程",
    category: "development",
    difficulty: "进阶",
    scenarios: ["前端调试", "响应式适配"],
    tools: ["Chrome DevTools", "Edge DevTools"],
    prerequisites: ["熟悉浏览器的元素检查面板"],
    overview: "布局问题通常不是“样式写错”，而是某个元素的实际宽度超出了容器。用盒模型、维度标注和视口模拟，可以从结果倒推出原因。",
    steps: [
      {
        title: "复现并缩小视口",
        text: `打开开发者工具，切换到设备工具栏，把宽度调到问题出现的临界值。先确定是某个断点附近，还是所有宽度都有问题。`,
      },
      {
        title: "选中可疑元素",
        text: `用元素选择器点击溢出区域，在 Styles 面板查看 width、min-width、padding 与 box-sizing。注意 min-width 经常是隐藏原因。`,
      },
      {
        title: "查看盒模型标注",
        text: `在 Elements 面板的盒模型图中对照 content、padding、border、margin。若宽度总和大于父容器，检查是否缺少 box-sizing: border-box。`,
        code: `*,
*::before,
*::after {
  box-sizing: border-box;
}`,
      },
      {
        title: "逐项禁用样式验证",
        text: `在 Styles 面板里临时取消勾选可疑声明，观察布局是否恢复。恢复后再决定改哪一条规则，而不是一次性重写整段样式。`,
        tip: "截图或记录下复现宽度，修复后回到同一宽度再测一次。",
      },
    ],
    example: "一张未限制宽度的表格把页面撑宽。选中表格后发现 min-width: 800px，改为在小屏允许横向滚动的容器后，页面恢复正常。",
    notes: ["第三方组件也可能注入最小宽度，检查元素面板里的样式来源链接。", "移动端出现的问题优先在真实设备上确认，模拟视口不能完全代替真机。"],
    faq: [
      { q: "找不到溢出元素？", a: "在控制台临时执行 document.querySelectorAll(\"*\").filter(el => el.scrollWidth > document.documentElement.clientWidth) 列出候选元素。" },
    ],
    sources: [
      { label: "Chrome DevTools", url: "https://developer.chrome.com/docs/devtools/" },
      { label: "MDN — CSS", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
    ],
  },
  {
    id: "excel-cleanup-with-pandas",
    slug: "excel-cleanup-with-pandas",
    title: "用 pandas 批量清洗表格",
    tagline: "把重复、空值和格式混乱的表格，整理成可分析的数据。",
    type: "教程",
    category: "automation",
    difficulty: "进阶",
    scenarios: ["报表整理", "数据准备"],
    tools: ["Python", "pandas"],
    prerequisites: ["本机可用 Python 3", "安装 pandas：pip install pandas openpyxl"],
    overview: "手工删重和改格式容易漏。把规则写成脚本，每次拿到新表格都能重复执行，也方便把处理过程交给别人复核。",
    featured: true,
    steps: [
      {
        title: "确认字段与异常类型",
        text: `先用表格工具扫一眼：哪些列有重复、日期有几种写法、空值代表什么。规则要基于真实数据，不要凭字段名猜测。`,
      },
      {
        title: "写出清洗脚本",
        text: `读取时把订单号当作字符串，避免长数字被转成科学计数法；日期和金额用 errors=coerce 让错误值变成可识别的空值。`,
        code: `import pandas as pd

df = pd.read_csv("orders.csv", dtype={"订单号": str})
df = df.drop_duplicates(subset=["订单号"])
df["日期"] = pd.to_datetime(df["日期"], errors="coerce")
df["金额"] = pd.to_numeric(df["金额"], errors="coerce").fillna(0)
df = df.dropna(subset=["日期"])
df.to_excel("orders-clean.xlsx", index=False)
print(len(df), "条记录已导出")`,
      },
      {
        title: "核对清洗结果",
        text: `对比清洗前后的行数与金额合计。差异较大时回到原始表格检查，不要直接把脚本输出当成最终答案。`,
      },
    ],
    example: "把 orders.csv 换成新导出的文件名即可复用脚本。需要按月份汇总时，可再增加 df.groupby(df[\"日期\"].dt.to_period(\"M\"))[\"金额\"].sum()。",
    notes: ["空值不总是应该删除：先弄清楚它代表“未填写”还是“不适用”。", "读取 Excel 需要 openpyxl，读取 CSV 通常不需额外依赖。"],
    faq: [
      { q: "中文列名读取失败？", a: "确认文件编码。常见情况是 UTF-8 BOM，可尝试 pd.read_csv(\"orders.csv\", encoding=\"utf-8-sig\")。" },
    ],
    sources: [
      { label: "pandas — Documentation", url: "https://pandas.pydata.org/docs/" },
      { label: "openpyxl — Documentation", url: "https://openpyxl.readthedocs.io/" },
    ],
  },
  {
    id: "figma-components-variants",
    slug: "figma-components-variants",
    title: "用 Figma 组件与变体搭起设计系统",
    tagline: "让按钮、标签和输入框在不同页面里保持一致。",
    type: "技能",
    category: "design",
    difficulty: "进阶",
    scenarios: ["界面设计", "设计协作"],
    tools: ["Figma"],
    prerequisites: ["了解 Figma 的画板与自动布局"],
    overview: "组件的价值不在于复用一个图形，而在于把“这个东西应该如何变化”说清楚。用属性与变体描述状态，可以减少大量重复frame和沟通成本。",
    steps: [
      {
        title: "先找出重复元素",
        text: `在已有设计里圈出反复出现的元素：按钮、状态标签、输入框。先选一个高频元素开始，不要一次抽象整个界面。`,
      },
      {
        title: "创建主组件",
        text: `选中图层，用 Ctrl/Cmd + K 创建组件。给组件起一个以用途命名的名字，例如 Button / Primary。`,
      },
      {
        title: "用变体组织状态",
        text: `把不同状态（default、hover、disabled）放进同一个变体集，添加属性如 Size、State。属性名保持简短、可枚举。`,
      },
      {
        title: "发布并写清用法",
        text: `发布库后，在使用说明里写清什么时候使用组件、什么时候可以脱离实例。更新主组件时检查所有引用页面。`,
      },
    ],
    example: "一个按钮组件包含 Size（sm / md）和 State（default / disabled）两个属性，覆盖大多数页面需求，新成员只需拖拽并选属性。",
    notes: ["过度拆分变体会让选择器变复杂；属性组合应以真实页面需求为依据。", "组件命名一旦被其他文件引用，改名会影响库的使用者。"],
    faq: [
      { q: "什么时候该脱离实例？", a: "当某个页面确实需要独特的、不会复用的视觉处理时。仍有共用可能时，优先给组件增加属性。" },
    ],
    sources: [
      { label: "Figma — Help center", url: "https://help.figma.com/" },
    ],
  },
  {
    id: "git-tidy-commits-with-rebase",
    slug: "git-tidy-commits-with-rebase",
    title: "用 rebase 整理提交历史",
    tagline: "在合并前把零散提交整理成一组容易审阅的改动。",
    type: "教程",
    category: "development",
    difficulty: "进阶",
    scenarios: ["代码评审", "分支整理"],
    tools: ["Git"],
    prerequisites: ["了解 commit、branch 与远程推送的基本概念"],
    overview: "交互式 rebase 可以合并、改写和重排本地提交。它只应作用于尚未与他人共享的提交；整理完成后用 --force-with-lease 推送，避免覆盖别人的工作。",
    featured: true,
    steps: [
      {
        title: "确认整理范围",
        text: `用 git status 确认工作区干净，再用 git log --oneline 找到要整理的提交范围。只挑选你自己且尚未推送给他人使用的提交。`,
        code: `git status
git log --oneline -8`,
      },
      {
        title: "进入交互式 rebase",
        text: `HEAD~3 表示最近三条提交，可按实际数量调整。编辑器打开后，每一行是一个提交，最旧的在最上面。`,
        code: `git rebase -i HEAD~3`,
      },
      {
        title: "安排每个提交",
        text: `把需要合并的提交改为 squash，把需要改标题的改为 reword，其余保留 pick。保存退出后按提示编辑提交信息。`,
        code: `pick abc1234 添加登录接口
squash def5678 修复登录接口的拼写
reword fedcba9 补充测试用例`,
      },
      {
        title: "检查并推送",
        text: `用 git log 与 git diff 检查结果，确认没有丢失改动。若该分支已经推送过，使用更安全的 --force-with-lease 更新远程分支。`,
        code: `git log --oneline -3
git push --force-with-lease`,
        tip: "不要在多人共同使用的主干分支上改写已发布的提交。",
      },
    ],
    example: "把“添加功能”“修个 typo”“再修一下”三条提交合成一条语义完整的提交，评审者能更快看懂改动目的。",
    notes: ["rebase 会生成新的提交哈希，任何引用旧哈希的链接都会失效。", "中途发生冲突时先解决冲突、git add，再执行 git rebase --continue；不确定时可用 git rebase --abort 回到开始前的状态。"],
    faq: [
      { q: "和 merge 有什么区别？", a: "merge 保留原有历史分叉，rebase 把提交移到新的基线上形成线性历史。两者适用于不同协作方式，没有绝对优劣。" },
      { q: "--force-with-lease 更安全在哪里？", a: "它会在远程分支被他人更新时拒绝推送，减少直接覆盖别人提交的风险。" },
    ],
    sources: [
      { label: "Git — git-rebase", url: "https://git-scm.com/docs/git-rebase" },
      { label: "Git — git-push", url: "https://git-scm.com/docs/git-push" },
    ],
  },
  {
    id: "macos-text-shortcuts",
    slug: "macos-text-shortcuts",
    title: "用 macOS 文本替换提速日常输入",
    tagline: "把常用邮箱、地址、回复语和参数，变成几个字符的快捷输入。",
    type: "工具指南",
    category: "productivity",
    difficulty: "入门",
    scenarios: ["日常沟通", "重复输入"],
    tools: ["macOS"],
    prerequisites: ["使用 macOS 系统"],
    overview: "系统自带的文本替换能在几乎所有输入框里工作，不需要额外软件。适合处理固定邮箱、工单模板、命令行参数这类重复内容。",
    steps: [
      {
        title: "打开文本替换设置",
        text: `打开“系统设置 → 键盘 → 文本输入”，点击“文本替换”。不同 macOS 版本入口名称略有差异。`,
      },
      {
        title: "添加常用短语",
        text: `点击加号，在“替换”里填简短缩写，在“替换文本”里填完整内容。例如 ;mail 替换为你的常用邮箱。`,
      },
      {
        title: "在输入框中测试",
        text: `在备忘录或浏览器输入框里敲入缩写，候选栏出现后按回车确认。部分应用需要在“编辑 → 替换”中开启自动替换。`,
        tip: "缩写建议用分号或分号加字母开头，减少与正常单词冲突。",
      },
      {
        title: "定期清理",
        text: `只保留确实高频使用的条目。规则太多时，候选栏反而会打断输入节奏。`,
      },
    ],
    example: "输入 ;sig 自动展开为固定邮件签名，输入 ;ip 展开为常用测试地址。敏感信息（如证件号）不建议放在全局文本替换里。",
    notes: ["文本替换会同步到使用同一 Apple 账户的其他 Mac，请确认账号环境。", "密码和验证码请使用密码管理器，不要放在文本替换中。"],
    faq: [
      { q: "在浏览器里不生效？", a: "检查“编辑 → 替换 → 自动替换文本”是否开启；某些网页应用自行处理键盘事件，可能不支持系统替换。" },
    ],
    sources: [
      { label: "Apple Support", url: "https://support.apple.com/guide/mac-help/" },
    ],
  },
  {
    id: "meeting-notes-to-action-items",
    slug: "meeting-notes-to-action-items",
    title: "把会议记录整理成可执行待办",
    tagline: "从一段散乱的会议记录里，得到带负责人和下一步的动作清单。",
    type: "工作流",
    category: "ai",
    difficulty: "入门",
    scenarios: ["会议复盘", "项目跟进"],
    tools: ["ChatGPT", "Claude", "任意大语言模型"],
    prerequisites: ["一份文字会议记录或转写稿"],
    overview: "会议记录通常把结论、讨论和临时想法混在一起。这个工作流先用固定提示词做结构化抽取，再由你核对负责人和时间，最后输出可以直接粘贴进任务工具的清单。模型负责整理，判断仍由你完成。",
    featured: true,
    steps: [
      {
        title: "准备可追溯的原始文本",
        text: `使用转写工具或速记整理出文字，保留发言人标识和原文措辞。不要先自行润色，否则后续无法核对抽取结果是否忠实于原话。`,
      },
      {
        title: "用固定提示词抽取",
        text: `把记录粘贴在提示词末尾。明确要求只输出 JSON，字段缺失时填 null，不推测未提到的负责人或日期。`,
        code: `你是一名会议秘书。只根据给定文本抽取信息，不要补充文本中没有的内容。

输出 JSON，格式如下：
[
  {"action": "要做的具体动作", "owner": "负责人或 null", "deadline": "日期或 null", "status": "decided | pending"}
]

规则：
- action 必须是动词开头，能独立执行。
- owner 只在文本明确点名时填写。
- 讨论中尚未确定的事项，status 填 pending。

会议记录：
<在这里粘贴文本>`,
      },
      {
        title: "逐条核对原文",
        text: `对照记录检查每个 action、owner 和 deadline。常见错误是把提议误判为已决定事项，或把A的发言归到B名下。核对后删掉不确定且无法追问的条目。`,
        tip: "长会议按议题分段抽取，再合并结果，准确率通常比一次性输入全文更高。",
      },
      {
        title: "转成待办",
        text: `把核对后的条目复制到你的任务工具。每条至少包含动作、负责人、截止时间；信息不完整的条目标记为“待确认”，不要在清单里假装它已经明确。`,
      },
    ],
    example: "例如记录里出现“下周之前把定价页文案给到设计，Alex 来跟进”，核对后可写成：action=「完成定价页文案并交付设计」，owner=「Alex」，deadline=「下周之前」。如果原文没有具体日期，就保留“下周之前”，不要换算成某个具体日子。",
    notes: ["不要让模型补全“合理的截止时间”；缺失信息应原样保留为 null。", "含敏感信息的会议记录，先确认所用工具的隐私与数据保留政策。"],
    faq: [
      { q: "语音转写不准怎么办？", a: "先只修正人名、产品名和数字，再用修正后的文本抽取。整段重写会引入新的主观判断。" },
      { q: "输出格式总是跑偏？", a: "减少字段、给出完整示例，并明确“只输出 JSON、不加解释”。仍不稳定时，改用提供结构化输出能力的服务。" },
    ],
    sources: [
      { label: "OpenAI — Prompt engineering guide", url: "https://platform.openai.com/docs/guides/prompt-engineering" },
      { label: "Anthropic — Documentation", url: "https://docs.anthropic.com/" },
    ],
  },
  {
    id: "notion-task-database",
    slug: "notion-task-database",
    title: "用 Notion 数据库搭一个任务看板",
    tagline: "把待办、状态和负责人放在同一张可按视图切换的表里。",
    type: "工具指南",
    category: "productivity",
    difficulty: "入门",
    scenarios: ["团队协作", "个人任务管理"],
    tools: ["Notion"],
    prerequisites: ["一个可用的 Notion 账号"],
    overview: "Notion 的数据库既能当表格，也能当看板和日历。关键是先定义少量必要属性，再为不同场景建立视图，而不是在一个页面里塞进所有信息。",
    steps: [
      {
        title: "新建数据库",
        text: `在页面中输入 /database，选择“内联数据库”或“全页数据库”。先只保留标题字段。`,
      },
      {
        title: "添加必要属性",
        text: `建议加入状态（Select）、负责人（Person）、截止日期（Date）三个属性。属性超过五个时，先问问是否真的会用它筛选。`,
      },
      {
        title: "建立视图",
        text: `添加“看板”视图并按状态分组，添加“日历”视图按截止日期排列，保留一个表格视图用于快速录入。`,
      },
      {
        title: "设置筛选与分享",
        text: `为个人视图设置只显示自己负责的任务；需要协作时，再在页面右上角分享给成员并明确权限。`,
      },
    ],
    example: "早会前打开看板视图按状态过一遍，周三打开日历视图检查未来七天的截止任务，两者看到的是同一批数据。",
    notes: ["视图只改变呈现方式，不会复制数据；修改任一视图里的任务会影响其他视图。", "分享权限请按最小必要原则设置。"],
    faq: [
      { q: "可以和日历同步吗？", a: "Notion 提供部分日历同步能力，具体可用范围取决于账号方案，请以官方帮助文档为准。" },
    ],
    sources: [
      { label: "Notion — Help center", url: "https://www.notion.com/help" },
    ],
  },
  {
    id: "obsidian-atomic-notes",
    slug: "obsidian-atomic-notes",
    title: "用 Obsidian 建立可回看的笔记网络",
    tagline: "把一次性的笔记，变成以后还能找到的知识和线索。",
    type: "工作流",
    category: "research",
    difficulty: "入门",
    scenarios: ["读书笔记", "项目复盘"],
    tools: ["Obsidian", "Markdown"],
    prerequisites: ["安装 Obsidian，并新建一个本地仓库"],
    overview: "不必从复杂的分类体系开始。先做到“一条笔记只记一件事、笔记之间用链接连接”，再定期整理入口页，就已经能解决大部分“记过但找不到”的问题。",
    steps: [
      {
        title: "设一个收件箱",
        text: `所有临时想法先写进同一个 Inbox 笔记，不急着分类。每天或每周清空一次。`,
      },
      {
        title: "拆成原子笔记",
        text: `每个文件只写一个概念或一个结论，标题写成完整句子。以后链接时，标题本身就能说明关系。`,
      },
      {
        title: "用双向链接连接",
        text: `在正文里用 [[笔记标题]] 引用相关笔记。链接不是分类，不必追求层级完整；能看到关系就够了。`,
        code: `## 2026-05-12 会议结论

- 下周交付定价页文案 → [[完成定价页文案]]
- 相关背景：[[定价策略笔记]]`,
      },
      {
        title: "做一张索引页",
        text: `新建一张“首页”或“索引”笔记，手动列出当前最重要的入口。每次回看从这里开始，比依赖搜索更稳定。`,
      },
    ],
    example: "读完一本书后，不要只写一篇长摘要。把最有用的三个观点各写成一条笔记，再在索引页里链接它们，之后写文章时可以直接引用。",
    notes: ["不要一开始照搬别人的复杂模板，维护成本会超过收益。", "本地 Markdown 文件便于迁移；同步工具同时写入时可能产生冲突。"],
    faq: [
      { q: "标签和链接怎么选？", a: "标签用于跨主题的宽泛归类，链接用于表达具体关系。先从链接开始，标签少量使用。" },
    ],
    sources: [
      { label: "Obsidian — Help", url: "https://help.obsidian.md/" },
      { label: "Markdown Guide", url: "https://www.markdownguide.org/" },
    ],
  },
  {
    id: "zapier-attachments-to-drive",
    slug: "zapier-attachments-to-drive",
    title: "自动把邮件附件归档到云盘",
    tagline: "让指定发件人的附件自动进入对应文件夹，不再手动下载。",
    type: "工作流",
    category: "automation",
    difficulty: "入门",
    scenarios: ["邮件处理", "文件归档"],
    tools: ["Zapier", "Gmail", "Google Drive"],
    prerequisites: ["拥有相关应用的账号，并确认允许第三方应用授权"],
    overview: "用自动化平台把“收到特定邮件 → 提取附件 → 保存到云盘 → 通知我”串起来。关键是把触发条件设窄，避免把普通邮件里的附件也一并归档。",
    steps: [
      {
        title: "定义触发条件",
        text: `选择邮箱的“新邮件”触发器，按发件人和主题关键词过滤。先用过去的一封真实邮件测试匹配是否准确。`,
      },
      {
        title: "设置上传动作",
        text: `选择云盘的“上传文件”动作，把附件字段映射到文件内容，并指定目标文件夹。文件名建议包含日期，便于排序。`,
      },
      {
        title: "加一道确认",
        text: `在正式启用前，用测试邮件跑一遍，检查文件是否落在正确目录、命名是否符合预期。`,
      },
      {
        title: "启用并记录",
        text: `打开自动化后，在团队文档里记下触发条件与维护人。后续收到异常归档时，能从记录里快速定位。`,
      },
    ],
    example: "把账单邮件限定为 from:billing@example.com，附件自动存进“财务/2026”文件夹，文件名加上邮件日期。",
    notes: ["第三方自动化会请求邮箱和云盘权限，请先确认组织政策。", "免费套餐的运行次数可能有上限，请以服务商当前说明为准。"],
    faq: [
      { q: "一封邮件有多个附件怎么办？", a: "大多数平台默认只处理第一个附件，需要在动作设置中确认是否支持遍历全部附件。" },
    ],
    sources: [
      { label: "Zapier — Help", url: "https://help.zapier.com/" },
    ],
  },
]

export const skillCollections: SkillCollection[] = [
  {
    slug: "daily-efficiency",
    title: "提升日常工作效率",
    en: "Work smarter, not louder.",
    description: "从会议记录到任务清单，把每天反复出现的小事整理成可靠流程。",
    skills: ["meeting-notes-to-action-items", "macos-text-shortcuts", "notion-task-database", "zapier-attachments-to-drive"],
  },
  {
    slug: "ai-writing-research",
    title: "AI 辅助写作与研究",
    en: "Read more, guess less.",
    description: "用可核查的提示词流程完成摘要、抽取与整理，保留判断权。",
    skills: ["ai-longform-summary", "ai-structured-extraction-prompt", "meeting-notes-to-action-items", "obsidian-atomic-notes"],
  },
  {
    slug: "automate-the-boring-parts",
    title: "自动化重复任务",
    en: "Do it once, then never again.",
    description: "把批量改名、表格清洗和邮件归档交给规则与脚本。",
    skills: ["batch-rename-files-with-regex", "excel-cleanup-with-pandas", "zapier-attachments-to-drive", "ai-structured-extraction-prompt"],
  },
  {
    slug: "developer-toolkit",
    title: "编程与开发工具",
    en: "Fewer mysteries, better diffs.",
    description: "整理提交、定位布局问题，并让数据处理过程可重复。",
    skills: ["git-tidy-commits-with-rebase", "devtools-layout-debugging", "excel-cleanup-with-pandas", "css-grid-responsive-cards"],
  },
  {
    slug: "design-and-content",
    title: "设计与内容创作",
    en: "Consistency is a feature.",
    description: "从组件规范到响应式布局，让内容在不同屏幕上都清楚。",
    skills: ["figma-components-variants", "css-grid-responsive-cards", "obsidian-atomic-notes", "notion-task-database"],
  },
]

export const skillCategoryLabel = (id: string): string =>
  skillCategories.find((category) => category.id === id)?.label ?? id

export const findSkill = (slug: string): Skill | undefined => skills.find((skill) => skill.slug === slug)

export const findSkillCollection = (slug: string): SkillCollection | undefined =>
  skillCollections.find((collection) => collection.slug === slug)

