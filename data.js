/* beta.fs.kg — 项目数据。新增在测项目：复制一条对象，改字段即可，无需构建。 */
window.BETA_SITE = {
  name: 'BETA.',
  domain: 'beta.fs.kg',
  title: '产品测试与体验中心',
  description: '已经开发出来、还没正式发布的项目都在这里。可以试用，可以挑刺，反馈会直接决定它们什么时候毕业。',
  email: 'lukc@v.cd'
};

window.BETA_STATUSES = [
  { key: 'internal', label: '内部试用', note: '先自己用', desc: '还在自己手里反复试' },
  { key: 'closed', label: '定向内测', note: '发给熟人', desc: '小范围请人帮忙挑刺' },
  { key: 'open', label: '公开测试', note: '谁都可以来', desc: '功能齐了，还在磨细节' },
  { key: 'soon', label: '准备发布', note: '最后一 mile', desc: '收尾中，就差一个句号' }
];

window.BETA_DATA = [
  {
    id: 'B-008', order: 8,
    name: '旅行规划器', en: 'Trip Planner', version: 'v0.8.2',
    category: '工具', status: 'open', progress: 86, since: '2026-10-02',
    summary: '把行程、日历与相册收进一张可以分享的方案里。',
    detail: '支持多套方案切换、跨天拖拽、日历直接加行程，以及按方案隔离的相册与日记。目前最想听到的是「分享给朋友那一步」是否够顺——链接打开后的阅读体验还在改。',
    changelog: ['新增方案封面色与标签', '日历格「＋」可直接加当天行程', '修复跨天移动后时间乱序'],
    platforms: ['Web', '本地存储'], preview: 'https://trip.fs.kg/',
    tags: ['旅行', '规划', '分享']
  },
  {
    id: 'B-007', order: 7,
    name: '云价格观察', en: 'Cloud Price Watch', version: 'v0.5.1',
    category: '工具', status: 'closed', progress: 62, since: '2026-09-18',
    summary: '67 个地区、5 档容量，把云存储月费摊平给你看。',
    detail: '纯本地解析一份公开定价快照，按自选币种实时换算，列头点选排序，每档挂出最低价。正在验证「导出带水印 PNG」在手机上的排版，以及币种切换后小数位的处理。',
    changelog: ['换成运行时 fetch 本地 JSON', '导出图补上水印', '排序状态在刷新后保留'],
    platforms: ['Web', 'JSON'], preview: 'https://icp.fs.kg/',
    tags: ['比价', '数据', '导出']
  },
  {
    id: 'B-006', order: 6,
    name: '上下班计时器', en: 'Shift Timer', version: 'v0.9.0',
    category: '工具', status: 'soon', progress: 94, since: '2026-08-30',
    summary: '按排班实时算今天已经赚了多少，顺便盯着下班倒计时。',
    detail: '双域名共用一套代码：on 是上班、off 是下班。时薪支持月薪 / 日薪 / 周薪折算，午休不计薪，设置存在本地。发布前最后在查的是后台标签页里计时是否会漂移。',
    changelog: ['时薪新增四种计算方式', '设置抽屉支持 Esc 关闭', '蚂蚁搬家动效适配弱动效偏好'],
    platforms: ['Web', 'Service Worker'], preview: '',
    tags: ['计时', '双域名', '本地设置']
  },
  {
    id: 'B-005', order: 5,
    name: '表情包工坊', en: 'Sticker Lab', version: 'v0.4.3',
    category: '创意', status: 'internal', progress: 48, since: '2026-09-06',
    summary: '给自画的表情做一条从切图到导入微信的流水线。',
    detail: '两套共 32 张原创 GIF 已归好类，正在打磨「一键导出」：自动命名、生成封面与说明页，输出微信认得出的文件组。现在还需要手动改文件名，这是最想干掉的一步。',
    changelog: ['三场景预览：专辑 / 我的表情 / 聊天页', '点大图查看原动效', '长按复制提示文案'],
    platforms: ['Web', 'GIF'], preview: '',
    tags: ['表情', 'GIF', '导入']
  },
  {
    id: 'B-004', order: 4,
    name: '链接中转站', en: 'Link Router', version: 'v0.3.0',
    category: '工具', status: 'internal', progress: 41, since: '2026-08-21',
    summary: '一张纸感的个人中转页，把混乱的入口收成一个方向。',
    detail: '按访问域名显示当前地址，并给出通往主站的一条清晰路线。正在试三种版式：凭证式、路线式、票券式，看看哪一种最不像导航站。',
    changelog: ['域名运行时注入，不再写死', '三态主题首屏防闪', '去掉复制后的多余 toast'],
    platforms: ['Web', '单文件'], preview: '',
    tags: ['导航', '域名', '极简']
  },
  {
    id: 'B-003', order: 3,
    name: '终端速查', en: 'Terminal Cheats', version: 'v0.6.1',
    category: '工具', status: 'open', progress: 78, since: '2026-07-27',
    summary: '复古 CRT 风格的 SSH 服务门户，顺手把常用命令写在旁边。',
    detail: '统一展示两个外部 SSH 服务，并带一个前端模拟终端——能敲 help、about、services、clear，但不会真的执行任何命令。最近在补命令速查的复制体验。',
    changelog: ['模拟终端支持 7 条命令', '按域名切换站名', '修复深色下的扫描线对比度'],
    platforms: ['Web', '原生 JS'], preview: '',
    tags: ['SSH', '终端', '速查']
  },
  {
    id: 'B-002', order: 2,
    name: '小恐龙故事机', en: 'Dino Tales', version: 'v0.2.0',
    category: '创意', status: 'closed', progress: 35, since: '2026-07-09',
    summary: '输入主角、地点和小目标，拼一个三分钟的睡前冒险。',
    detail: '给五岁小孩用的离线故事机，插图全是本地 SVG。目前故事结构能跑通，但结尾的「安睡收束」还太套路，正在请几位家长帮忙听真实反应。',
    changelog: ['三种恐龙配色', '故事段落可重新生成', '插图改为内联 SVG 联动主题'],
    platforms: ['Web', 'SVG'], preview: '',
    tags: ['儿童', '故事', '离线']
  },
  {
    id: 'B-001', order: 1,
    name: '状态小站', en: 'Status Bits', version: 'v0.1.0',
    category: '实验', status: 'internal', progress: 22, since: '2026-06-24',
    summary: '一个只有一行的页面，告诉别人我现在在做什么。',
    detail: '不登录、不存数据库，改一行 JSON 就换状态。想验证的是：一个「什么都不做」的页面，多久会有人愿意偶尔来看一眼。',
    changelog: ['一行状态 + 时间戳', '可选外链', '深浅色自适应'],
    platforms: ['Web', '单页'], preview: '',
    tags: ['状态', '实验', '极简']
  }
];
