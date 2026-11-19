/* issue.fs.kg — 问题数据。新增条目：复制一条对象改字段即可，无需构建。 */
window.ISSUE_SITE = {
  name: 'ISSUE.',
  domain: 'issue.fs.kg',
  title: '统一问题管理入口',
  description: 'Bug、功能建议、改进需求与用户反馈，收在同一个地方。看状态、看优先级，然后决定下一步去哪。',
  email: 'lukc@v.cd'
};

window.ISSUE_TYPES = [
  { key: 'bug', label: 'Bug', note: '哪里坏了', desc: '复现得出来的问题' },
  { key: 'feature', label: '功能建议', note: '想要什么', desc: '还没有的能力' },
  { key: 'improvement', label: '改进需求', note: '怎么更好', desc: '已有但不够顺手' },
  { key: 'feedback', label: '用户反馈', note: '真实感受', desc: '使用中的想法与感受' }
];

window.ISSUE_STATES = [
  { key: 'open', label: '待处理', note: '刚收到', desc: '还没开始看' },
  { key: 'triaged', label: '已分类', note: '判断过了', desc: '确认类型与优先级' },
  { key: 'progress', label: '处理中', note: '正在做', desc: '已经有明确动作' },
  { key: 'resolved', label: '已解决', note: '做完了', desc: '等待使用确认' },
  { key: 'closed', label: '已关闭', note: '收尾了', desc: '不再需要跟进' }
];

window.ISSUE_PRIORITIES = [
  { key: 'p0', label: 'P0 紧急', note: '立刻处理' },
  { key: 'p1', label: 'P1 高', note: '优先排期' },
  { key: 'p2', label: 'P2 普通', note: '正常队列' },
  { key: 'p3', label: 'P3 低', note: '有空再看' }
];

window.ISSUE_DATA = [
  {
    id: 'IS-014', order: 14,
    title: '手机深色模式下卡片边框对比度偏低',
    en: 'Low border contrast in mobile dark mode',
    type: 'bug', status: 'progress', priority: 'p1', target: 'idea.fs.kg',
    summary: '深色主题下卡片与背景的边界几乎看不出来，尤其在 OLED 屏上。',
    detail: '收到两处相同反馈。问题出在深色变量 --line-strong 与 --surface 太接近。已经在本地把 --line-strong 提亮一档，下一步会覆盖三页统一确认，再发新版。',
    steps: ['打开 idea.fs.kg', '切到夜间主题', '用手机看卡片列表'],
    tags: ['深色模式', '移动端', '对比度'],
    opened: '2026-11-14', updated: '2026-11-17'
  },
  {
    id: 'IS-013', order: 13,
    title: '希望目录支持按域名复制',
    en: 'Copy domain from the directory',
    type: 'feature', status: 'triaged', priority: 'p2', target: 'dock · my-hub.loc.cc',
    summary: '点一下域名就复制，不用先选中文本。',
    detail: '这是使用频率很高的小动作，实现成本低。倾向在每张站点卡片的域名旁加一个复制按钮，复制后给一行即时反馈，不弹 toast。已归类为 P2，等当前一轮视觉调整结束再排。',
    steps: [],
    tags: ['目录', '复制', '小工具'],
    opened: '2026-11-11', updated: '2026-11-13'
  },
  {
    id: 'IS-012', order: 12,
    title: '筛选后结果计数与实际卡片数不一致',
    en: 'Result count mismatch after filtering',
    type: 'bug', status: 'resolved', priority: 'p1', target: 'beta.fs.kg',
    summary: '分类筛选后顶部计数没跟着变，容易误判筛选是否生效。',
    detail: '渲染函数里计数读取的是原始数组长度而不是筛选结果。已改为在 render() 中取当前列表长度，并补上单复数处理。等待线上再确认一次。',
    steps: ['打开在测项目', '点任意状态筛选', '比对计数与卡片数'],
    tags: ['筛选', '计数', '已修复'],
    opened: '2026-11-06', updated: '2026-11-09'
  },
  {
    id: 'IS-011', order: 11,
    title: '反馈邮件希望自动带上项目名与版本',
    en: 'Prefill feedback subject with project and version',
    type: 'improvement', status: 'resolved', priority: 'p2', target: 'beta.fs.kg',
    summary: '详情弹窗里的反馈按钮，标题应自动写清楚是在说哪个项目。',
    detail: '已在 mailto 的 subject 里带上项目名与版本号，正文留空让人自由写。这样收件时不用再追问来源。',
    steps: [],
    tags: ['mailto', '反馈体验'],
    opened: '2026-11-03', updated: '2026-11-05'
  },
  {
    id: 'IS-010', order: 10,
    title: '计时器后台标签页里进度会漂移',
    en: 'Timer drifts in background tabs',
    type: 'bug', status: 'progress', priority: 'p0', target: 'on.fs.kg / off.fs.kg',
    summary: '切到后台二十分钟再回来，倒计时比实际时间少了几十秒。',
    detail: '原因是基于 setInterval 累加而不是用真实时间戳重算。已改成每次 tick 用 Date.now() 与起始时间求差，后台恢复后会自动对齐。正在观察多标签同时打开的情况。',
    steps: ['打开计时器', '切到其他标签页', '等待后再切回', '比对倒计时'],
    tags: ['计时', '后台', '准确性'],
    opened: '2026-10-29', updated: '2026-11-02'
  },
  {
    id: 'IS-009', order: 9,
    title: '希望故事机可以选「今天不想当恐龙」',
    en: 'Let the story pick a non-dino hero',
    type: 'feedback', status: 'open', priority: 'p3', target: 'leo.fs.kg',
    summary: '小朋友有时想听小英雄的故事，不一定要恐龙。',
    detail: '来自真实使用中的一句话。角色本来就有小英雄，只是默认入口被恐龙占了。考虑在主角选择里加一个平级选项，不改现有故事结构。先记下来，不急着做。',
    steps: [],
    tags: ['儿童', '故事', '角色'],
    opened: '2026-10-25', updated: '2026-10-25'
  },
  {
    id: 'IS-008', order: 8,
    title: '账单翻译器导出 PNG 在手机上被裁掉右边',
    en: 'Exported PNG cropped on phones',
    type: 'bug', status: 'closed', priority: 'p2', target: 'icp.fs.kg',
    summary: '手机上导出对比图时，最右侧一列没有画进画布。',
    detail: 'Canvas 宽度按 CSS 像素算，没乘设备像素比。已改用 devicePixelRatio 重设画布尺寸并同步缩放绘制上下文。关闭，如再出现请重新打开。',
    steps: ['手机打开价格对比', '导出 PNG', '查看最右一列'],
    tags: ['Canvas', '导出', '移动端'],
    opened: '2026-10-18', updated: '2026-10-22'
  },
  {
    id: 'IS-007', order: 7,
    title: '域名观察站想要「只看快到期」的开关',
    en: 'A switch for expiring domains only',
    type: 'feature', status: 'open', priority: 'p2', target: 'idea.fs.kg',
    summary: '现在所有候选混在一起，想优先看快到期的那批。',
    detail: '这个想法本身也还在 idea 站里（I-012）。等它真的开始做时，把这条并进去当第一版需求，不在当前站单独实现。',
    steps: [],
    tags: ['域名', '筛选', '待启动'],
    opened: '2026-10-12', updated: '2026-10-12'
  },
  {
    id: 'IS-006', order: 6,
    title: '移动端导航展开后点链接有时不关闭',
    en: 'Mobile menu sometimes stays open after navigation',
    type: 'bug', status: 'closed', priority: 'p3', target: 'dock · my-hub.loc.cc',
    summary: '点锚点链接时菜单偶尔留在屏幕上挡住内容。',
    detail: '之前只监听了导航里的普通链接点击，锚点跳转没走到关闭逻辑。已统一在 nav 的 click 事件里处理，并同步 aria-expanded。关闭。',
    steps: ['手机宽度打开菜单', '点任意导航项'],
    tags: ['移动端', '导航'],
    opened: '2026-10-04', updated: '2026-10-08'
  },
  {
    id: 'IS-005', order: 5,
    title: '希望表情包导出时能自动命名文件',
    en: 'Auto-name sticker files on export',
    type: 'improvement', status: 'triaged', priority: 'p1', target: 'gif.fs.kg',
    summary: '现在导出后还要手动改 32 个文件名，最容易出错的一步。',
    detail: '已经把命名规则定下来：序号 + 中文短名 + .gif。下一步接进导出流程，导出完给一份清单让人核对。优先级调高，因为这是当前最想干掉的手工步骤。',
    steps: [],
    tags: ['表情', '导出', '命名'],
    opened: '2026-09-27', updated: '2026-10-01'
  }
];
