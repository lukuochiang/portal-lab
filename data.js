/* idea.fs.kg — 想法数据。新增想法：复制一条对象，改字段即可，无需构建。 */
window.IDEA_SITE = {
  name: 'IDEA.',
  domain: 'idea.fs.kg',
  title: '创意与想法的收集中心',
  description: '还没开始做、正在构思的项目都在这里。记录灵感的火花，追踪它们从萌芽到待启动。',
  email: 'lukc@v.cd'
};

window.IDEA_STAGES = [
  { key: 'spark', label: '灵感', note: '一句话记下', desc: '刚冒头，还没有形状' },
  { key: 'concept', label: '构思中', note: '想清楚要做什么', desc: '在琢磨做法与边界' },
  { key: 'validating', label: '验证中', note: '试试看行不行', desc: '最小成本确认价值' },
  { key: 'queued', label: '待启动', note: '排进队列', desc: '想清楚了，等一个开始' }
];

window.IDEA_DATA = [
  {
    id: 'I-012', order: 12,
    title: '域名观察站', en: 'Domain Watchtower',
    pitch: '盯着那些快到期的优质域名，替我做第一次筛选。',
    detail: '把候选域名集中在一张表里，记录到期日、历史权重与估价区间。只推送真正值得看的那一小撮，其余 quietly 归档。数据源只用公开 WHOIS 与竞价页，不碰任何自动化抢注。',
    category: '工具', stage: 'concept', effort: 'M',
    tags: ['域名', '数据', '自动化'],
    added: '2026-10-28'
  },
  {
    id: 'I-011', order: 11,
    title: '一张纸名片', en: 'One-Page Card',
    pitch: '把散落各处的链接，折成一张能打印的卡片。',
    detail: '正面是名字与一句话，背面是二维码和六个最重要的入口。生成 A4 双面 PDF，也能导出成竖屏图片发在消息签名里。解决「链接太多，别人不知道先看哪个」的老问题。',
    category: '工具', stage: 'queued', effort: 'S',
    tags: ['名片', 'PDF', '极简'],
    added: '2026-10-16'
  },
  {
    id: 'I-010', order: 10,
    title: '小恐龙睡前故事', en: 'Dino Bedtime',
    pitch: '输入今晚的主角，生成一只小恐龙的三分钟冒险。',
    detail: '给五岁小孩用的离线故事机。选恐龙颜色、一个地点和一个小目标，就能拼出有开头、有波折、有安睡结尾的故事。所有插图是本地 SVG，不联任何生成接口。',
    category: '创意', stage: 'validating', effort: 'M',
    tags: ['儿童', '故事', 'SVG'],
    added: '2026-10-09'
  },
  {
    id: 'I-009', order: 9,
    title: '城市声音地图', en: 'City Sound Map',
    pitch: '把一座城市的声音，钉在它发生的坐标上。',
    detail: '路边摊的吆喝、清晨的鸽哨、雨落在铁皮棚上的声音。随手录十秒，自动定位、打标签，慢慢攒成一张可以戴着耳机漫游的地图。先做单城，只存本地。',
    category: '创意', stage: 'spark', effort: 'L',
    tags: ['声音', '地图', '记录'],
    added: '2026-09-30'
  },
  {
    id: 'I-008', order: 8,
    title: '时区便签', en: 'Timezone Notes',
    pitch: '给每个远方的人，留一张按他当地时间显示的便签。',
    detail: '不用心算时差。写一句话，选一个城市，对方打开链接时看到的永远是「他那里」的今天。适合给出差、留学和夜班的朋友留一句不打扰的提醒。',
    category: '工具', stage: 'concept', effort: 'S',
    tags: ['时区', '分享', '小工具'],
    added: '2026-09-22'
  },
  {
    id: 'I-007', order: 7,
    title: '表情包工坊', en: 'Sticker Workshop',
    pitch: '给自己画的表情，做一套能直接导入微信的包。',
    detail: '把已有的 GIF 按套归好，自动切图、命名、生成封面和说明页。重点是「导出」这一步要傻瓜：点一下就得到微信认得出的一组文件，不用再翻规范文档。',
    category: '创意', stage: 'queued', effort: 'M',
    tags: ['表情', '工具', 'GIF'],
    added: '2026-09-14'
  },
  {
    id: 'I-006', order: 6,
    title: '旅行邮票', en: 'Travel Stamps',
    pitch: '每去一个地方，就给自己盖一枚电子邮戳。',
    detail: '把行程和邮票绑定：地点、日期、当天走的距离，自动生成一枚有齿孔的小邮票。攒够一页就打印出来贴进本子，做成真正属于自己的旅行护照。',
    category: '创意', stage: 'spark', effort: 'S',
    tags: ['旅行', '收藏', '排版'],
    added: '2026-09-03'
  },
  {
    id: 'I-005', order: 5,
    title: '云账单翻译器', en: 'Cloud Bill Decoder',
    pitch: '把一页看不懂的云账单，翻成三句人话。',
    detail: '上传 CSV，自动归类到计算、存储、流量、支持四桶，指出这个月最反常的一项，并给出一条可执行的省钱建议。不接任何云厂商 API，纯本地解析。',
    category: '工具', stage: 'concept', effort: 'M',
    tags: ['成本', 'CSV', '本地'],
    added: '2026-08-26'
  },
  {
    id: 'I-004', order: 4,
    title: '年度回顾生成器', en: 'Year in Review',
    pitch: '不用等平台推送，自己给自己做一份年终总结。',
    detail: '把一整年的笔记、提交和照片丢进去，挑出十二个瞬间，排成一张可以打印的长图。模板只有三套，克制比花哨重要。数据全部留在浏览器里。',
    category: '工具', stage: 'spark', effort: 'M',
    tags: ['回顾', '排版', '隐私'],
    added: '2026-08-12'
  },
  {
    id: 'I-003', order: 3,
    title: '离线优先书签', en: 'Offline Bookmarks',
    pitch: '收藏的链接，抓一份正文下来，断网也能读。',
    detail: '保存链接时顺手抽出正文和一张封面，存成本地可读的快照。之后不管原站改版还是下线，那条「当时为什么收藏」的理由都还在。支持全文检索。',
    category: '工具', stage: 'validating', effort: 'M',
    tags: ['书签', '离线', '检索'],
    added: '2026-07-29'
  },
  {
    id: 'I-002', order: 2,
    title: '小英雄绘本计划', en: 'Little Hero Books',
    pitch: '做一套原创的口袋绘本，主角是普通小孩和一只恐龙。',
    detail: '每本只讲一件小事：分享、摔倒、等待、说对不起。插图全部本地 SVG，文字短到可以念完就睡。先做四本，印成手感好的小册子。',
    category: '创意', stage: 'queued', effort: 'L',
    tags: ['绘本', '儿童', '原创'],
    added: '2026-07-11'
  },
  {
    id: 'I-001', order: 1,
    title: '状态小站', en: 'Status Bits',
    pitch: '一个只有一行的页面，告诉别人我现在在做什么。',
    detail: '极简到极致：一行状态、一个时间戳、一个可选链接。不用登录，不用数据库，自己改一行 JSON 就能换状态。给那些不需要社交网络的轻状态分享。',
    category: '工具', stage: 'concept', effort: 'S',
    tags: ['状态', '极简', '单页'],
    added: '2026-06-20'
  }
];
