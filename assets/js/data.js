/* N × M — nm.fs.kg · 本地静态数据 */
window.NM_SITE = {
  name: 'N × M',
  enName: 'N Times M',
  tagline: '无限组合 · 无限脑洞 · 无限可能',
  enTagline: 'Infinite Combinations. Endless Ideas. Unlimited Possibilities.',
  domain: 'nm.fs.kg',
  url: 'https://nm.fs.kg',
  description: 'N × M 是一个开放式创意内容空间，收集 NM 的中文谐音、英文缩写、网络用语与趣味解释。不定义唯一答案，让两个字母产生无限可能。',
  email: 'lukc@v.cd',
  submitUrl: 'mailto:lukc@v.cd?subject=N%20%C3%97%20M%20%E8%84%91%E6%B4%9E%E6%8A%95%E7%A8%BF',
  year: 2026
};

window.NM_CATEGORIES = [
  { key: 'pinyin', label: '拼音梗', en: 'Pinyin Meme' },
  { key: 'homophone', label: '谐音梗', en: 'Homophone' },
  { key: 'english', label: '英文梗', en: 'English Phrase' },
  { key: 'workplace', label: '职场梗', en: 'Workplace' },
  { key: 'abstract', label: '抽象创作', en: 'Abstract Take' },
  { key: 'reverse', label: '反向解读', en: 'Reverse Take' }
];

window.NM_TYPES = [
  { key: 'common', label: '常见释义' },
  { key: 'meme', label: '网络梗' },
  { key: 'creative', label: '创意解释' },
  { key: 'combo', label: '趣味组合' }
];

/* 来源标记：常见用法 / 网络改写 / 原创脑洞 */
window.NM_ORIGINS = [
  { key: 'common', label: '常见用法', desc: '已有较广泛使用的解释。' },
  { key: 'rewrite', label: '网络改写', desc: '已出现的趣味改写或二次解读。' },
  { key: 'original', label: '原创脑洞', desc: '用户或编辑创作的新解释。' }
];

/* 分类说明：
   category = 主分类（pinyin/homophone/english/workplace/abstract/reverse）
   categories = 可跨多个分类（一个词条可同时属于拼音梗与职场梗等）
   type = common/meme/creative/combo
   verified=true 表示英文原文真实存在；false 表示为网友创意解释，非标准缩写
   origin = common(常见用法)/rewrite(网络改写)/original(原创脑洞) */
window.NM_ENTRIES = [
  {
    id: 'niu-ma', name: '牛马', en: '', category: 'pinyin', categories: ['pinyin', 'workplace'], type: 'meme', verified: true, origin: 'common',
    meaning: '网络用语，打工人用来自嘲：像牛一样埋头干活，像马一样四处奔波。',
    fun: '最早是方言里真实的动物组合，后来被网友拿来形容高强度、低话语权的工作状态。带着苦笑，也带着默契。',
    tags: ['打工人', '自嘲', '职场'], date: '2026-11-01', featured: true
  },
  {
    id: 'ni-ma', name: '尼玛', en: '', category: 'pinyin', categories: ['pinyin'], type: 'meme', verified: true, origin: 'common',
    meaning: '网络口语，常作情绪表达，用来表示惊讶、吐槽或轻微不满。',
    fun: '属于拼音梗里"读音先行"的典型：大家记住的是那个语气，而不是字本身。',
    tags: ['网络口语', '情绪表达'], date: '2026-11-02', featured: true
  },
  {
    id: 'ni-ma-2', name: '你妈', en: '', category: 'pinyin', categories: ['pinyin'], type: 'meme', verified: true, origin: 'common',
    meaning: '拼音 Nǐ Mā 的缩写，口语中常作情绪化表达。',
    fun: '和"尼玛"同源，都是拼音首字母撞上 NM 的结果。写法不同，语气相近。',
    tags: ['拼音', '口语', '情绪'], date: '2026-11-23', featured: false
  },
  {
    id: 'ni-mei', name: '你妹', en: '', category: 'pinyin', categories: ['pinyin'], type: 'meme', verified: true, origin: 'common',
    meaning: '拼音 Nǐ Mèi 的缩写，网络口语中的玩笑式吐槽。',
    fun: '同样是拼音首字母梗，语气比"你妈"轻，更多是熟人之间的打趣。',
    tags: ['拼音', '口语', '吐槽'], date: '2026-11-24', featured: false
  },
  {
    id: 'na-men', name: '纳闷', en: '', category: 'homophone', categories: ['homophone'], type: 'common', verified: true, origin: 'common',
    meaning: '疑惑、想不通，对某件事感到好奇又不得其解。',
    fun: '一个再普通不过的中文词，换成 NM 却刚好成立——原来"想不通"也可以是一种组合。',
    tags: ['疑惑', '好奇', '日常'], date: '2026-11-03', featured: false
  },
  {
    id: 'nai-ma', name: '奶妈', en: '', category: 'homophone', categories: ['homophone'], type: 'meme', verified: true, origin: 'common',
    meaning: '游戏里负责治疗与保护的辅助角色，也用来形容现实中照顾别人的人。',
    fun: '从游戏术语走进日常对话，已经成了"可靠后盾"的代名词。辅助不是配角，是团队的地基。',
    tags: ['游戏', '辅助', '角色'], date: '2026-11-04', featured: false
  },
  {
    id: 'nian-mo', name: '年末', en: '', category: 'homophone', categories: ['homophone', 'workplace'], type: 'common', verified: true, origin: 'common',
    meaning: '一年将尽的时节，常伴随总结、盘点与各种截止日期。',
    fun: '拼音 nián mò 首字母是 NM。每到年末，这个词的分量都会突然变重。',
    tags: ['时间', '总结', '年末'], date: '2026-11-25', featured: false
  },
  {
    id: 'nan-mian', name: '难眠', en: '', category: 'homophone', categories: ['homophone'], type: 'common', verified: true, origin: 'common',
    meaning: '难以入睡，夜里辗转反侧。',
    fun: '拼音 nán mián 的缩写。想不通的事多了，就变成了"纳闷"；睡不着的时候，就是"难眠"。',
    tags: ['睡眠', '夜晚', '情绪'], date: '2026-11-26', featured: false
  },
  {
    id: 'never-mind', name: 'Never Mind', en: 'Never Mind', category: 'english', categories: ['english'], type: 'common', verified: true, origin: 'common',
    meaning: '算了、没关系、别在意。表示这件事不必再追究。',
    fun: '最经典的一句 NM。当人说出口时，往往不是真的没事，而是不想再解释了。',
    tags: ['经典', '口语', '释怀'], date: '2026-11-07', featured: true
  },
  {
    id: 'new-mind', name: 'New Mind', en: 'New Mind', category: 'english', categories: ['english'], type: 'common', verified: true, origin: 'common',
    meaning: '新思维、换个脑子，新的思考方式。',
    fun: '把 Mind 从"已有的想法"换成"重新打开的思路"，NM 就从"算了"变成了"重新开始"。',
    tags: ['思维', '创新', '积极'], date: '2026-11-08', featured: true
  },
  {
    id: 'no-more', name: 'No More', en: 'No More', category: 'english', categories: ['english'], type: 'common', verified: true, origin: 'common',
    meaning: '不再、到此为止。常用来表示结束或拒绝。',
    fun: '一句很干脆的 NM：忍无可忍，到此为止，不再续杯，也不再纠结。',
    tags: ['结束', '拒绝', '干脆'], date: '2026-11-13', featured: true
  },
  {
    id: 'not-me', name: 'Not Me', en: 'Not Me', category: 'english', categories: ['english'], type: 'common', verified: true, origin: 'common',
    meaning: '不是我。用来否认或先撇清关系。',
    fun: '出事第一时间的标准回应，NM 在这里是一句自我保护。',
    tags: ['否认', '撇清', '口语'], date: '2026-11-27', featured: false
  },
  {
    id: 'no-money', name: 'No Money', en: 'No Money', category: 'english', categories: ['english', 'workplace'], type: 'common', verified: true, origin: 'common',
    meaning: '没钱。月底真实写照。',
    fun: '工资还没发，午饭先省省。NM 在这里是钱包的无声抗议。',
    tags: ['没钱', '月底', '职场'], date: '2026-11-28', featured: true
  },
  {
    id: 'no-mood', name: 'No Mood', en: 'No Mood', category: 'english', categories: ['english'], type: 'common', verified: true, origin: 'common',
    meaning: '没心情。今天不想营业。',
    fun: '下班了，但不想说话。NM 在这里是一种低电量状态的播报。',
    tags: ['情绪', '下班', '低电量'], date: '2026-11-29', featured: false
  },
  {
    id: 'no-motivation', name: 'No Motivation', en: 'No Motivation', category: 'english', categories: ['english', 'workplace'], type: 'common', verified: true, origin: 'common',
    meaning: '没动力。周一综合征。',
    fun: '不是不想做，是发动机还没点火。NM 在这里是一句给自己听的免责声明。',
    tags: ['动力', '周一', '职场'], date: '2026-11-30', featured: false
  },
  {
    id: 'nice-move', name: 'Nice Move', en: 'Nice Move', category: 'english', categories: ['english'], type: 'common', verified: true, origin: 'common',
    meaning: '漂亮操作。也常用来反讽。',
    fun: '真诚赞美和阴阳怪气只差一个语气。NM 在这里是全语境通用的一句。',
    tags: ['操作', '反讽', '口语'], date: '2026-12-01', featured: false
  },
  {
    id: 'my-name', name: 'My Name', en: 'My Name', category: 'english', categories: ['english'], type: 'common', verified: true, origin: 'common',
    meaning: '我的名字。身份表达。',
    fun: '最朴素的一种 NM：当别人问起，你把自己的名字说出来，就是一句完整的自我介绍。',
    tags: ['名字', '身份', '表达'], date: '2026-12-02', featured: false
  },
  {
    id: 'no-meaning', name: 'No Meaning', en: 'No Meaning', category: 'english', categories: ['english', 'abstract'], type: 'creative', verified: false, origin: 'original',
    meaning: '没有意义、人生哲学（创意解释，非标准缩写）。',
    fun: '有时候不必追问意义。NM 也可以只是两个字母靠在一起，刚好被你看见，刚好让你停了一下。',
    tags: ['创意解释', '意义', '留白'], date: '2026-11-16', featured: true
  },
  {
    id: 'next-move', name: 'Next Move', en: 'Next Move', category: 'english', categories: ['english'], type: 'common', verified: true, origin: 'common',
    meaning: '下一步行动、下一步棋。',
    fun: '棋局里最重要的往往是"下一手"。NM 在这里是一句提醒：先动起来，答案会出现在路上。',
    tags: ['行动', '策略', '棋局'], date: '2026-11-09', featured: true
  },
  {
    id: 'night-mode', name: 'Night Mode', en: 'Night Mode', category: 'english', categories: ['english'], type: 'common', verified: true, origin: 'common',
    meaning: '夜间模式，降低亮度与蓝光，让夜晚看屏幕更舒服。',
    fun: '每个深夜还亮着屏的人都和 NM 有过默契：界面暗一点，眼睛就松弛一点。',
    tags: ['科技', '夜间', '屏幕'], date: '2026-11-10', featured: false
  },
  {
    id: 'nice-moment', name: 'Nice Moment', en: 'Nice Moment', category: 'english', categories: ['english'], type: 'common', verified: true, origin: 'common',
    meaning: '美好时刻，值得被记住的一瞬间。',
    fun: '不一定是大事件。一杯温度刚好的咖啡、一场刚好赶上的日落，都是 Nice Moment。',
    tags: ['美好', '瞬间', '记录'], date: '2026-11-11', featured: false
  },
  {
    id: 'new-media', name: 'New Media', en: 'New Media', category: 'english', categories: ['english'], type: 'common', verified: true, origin: 'common',
    meaning: '新媒体，相对于传统媒体而言的数字内容形态。',
    fun: '从博客到短视频，NM 的定义一直在变，唯一不变的是"新"这个字。',
    tags: ['媒体', '数字', '传播'], date: '2026-11-12', featured: false
  },
  {
    id: 'no-name', name: 'No Name', en: 'No Name', category: 'english', categories: ['english'], type: 'common', verified: true, origin: 'common',
    meaning: '匿名、无名、不署名。',
    fun: '没有名字，反而留下最大的想象空间。很多好故事都是从"无名"开始的。',
    tags: ['匿名', '无名', '神秘'], date: '2026-11-14', featured: false
  },
  {
    id: 'nice-mess', name: 'Nice Mess', en: 'Nice Mess', category: 'abstract', categories: ['abstract'], type: 'creative', verified: false, origin: 'original',
    meaning: '美好的混乱（网友自创解释，非标准缩写）。',
    fun: '桌面有点乱但灵感都在，生活有点忙但每天都算数。混乱也可以是好的，关键是你在其中是否自在。',
    tags: ['抽象创作', '混乱', '生活'], date: '2026-11-15', featured: false
  },
  {
    id: 'new-mistake', name: 'New Mistake', en: 'New Mistake', category: 'abstract', categories: ['abstract'], type: 'creative', verified: false, origin: 'original',
    meaning: '新的错误（网友自创解释，非标准缩写）。',
    fun: '每犯一个新错误，就排除一条错路。NM 在这里是试错，也是进步的另一面。',
    tags: ['抽象创作', '试错', '成长'], date: '2026-11-17', featured: false
  },
  {
    id: 'night-market', name: 'Night Market', en: 'Night Market', category: 'english', categories: ['english'], type: 'common', verified: true, origin: 'common',
    meaning: '夜市，夜间营业的集市。',
    fun: '真实存在的英文短语。烟火气、人挤人、边走边吃，是 NM 最有生活味的一种解释。',
    tags: ['夜市', '生活', '烟火气'], date: '2026-11-18', featured: false
  },
  {
    id: 'noodle-magic', name: 'Noodle Magic', en: 'Noodle Magic', category: 'abstract', categories: ['abstract'], type: 'creative', verified: false, origin: 'original',
    meaning: '面条魔法（网友自创解释，非标准缩写）。',
    fun: '一碗面能解决的事，就不算大事。NM 是深夜那碗热汤面带来的、说不清的安慰。',
    tags: ['抽象创作', '食物', '治愈'], date: '2026-11-19', featured: false
  },
  {
    id: 'nothing-matters', name: 'Nothing Matters', en: 'Nothing Matters', category: 'abstract', categories: ['abstract'], type: 'creative', verified: false, origin: 'original',
    meaning: '无所谓、都不重要（网友自创解释，非标准缩写）。',
    fun: '和 Never Mind 很像，但更彻底。一句 NM，把整个世界的重量暂时放下。',
    tags: ['抽象创作', '放下', '释然'], date: '2026-11-20', featured: false
  },
  {
    id: 'null-meaning', name: 'Null Meaning', en: 'Null Meaning', category: 'abstract', categories: ['abstract'], type: 'creative', verified: false, origin: 'original',
    meaning: '空值、暂无含义（网友自创解释，非标准缩写）。',
    fun: '借用了编程里 null 的概念：不是零，也不是没有，而是"还没被定义"。NM 欢迎这种状态。',
    tags: ['抽象创作', '编程', '空值'], date: '2026-11-21', featured: false
  },
  {
    id: 'new-moon', name: 'New Moon', en: 'New Moon', category: 'english', categories: ['english'], type: 'common', verified: true, origin: 'common',
    meaning: '新月，月相之一，也指月亮完全不可见的时刻。',
    fun: '真实存在的英文短语。看不见并不代表不存在——NM 有时候就是这种"正在酝酿"的状态。',
    tags: ['月相', '自然', '酝酿'], date: '2026-11-22', featured: false
  },
  {
    id: 'nmsl-na-mei-shi', name: '那没事了', en: 'NMSL', category: 'reverse', categories: ['reverse'], type: 'meme', verified: false, origin: 'rewrite', family: 'NMSL',
    meaning: '把 NMSL 反向解读成「那没事了」，用一句轻描淡写把尖锐变成释怀。',
    fun: '反向解读的精髓：不按原意走，而是把它读成完全无害甚至温柔的样子。气氛忽然就松了下来。',
    tags: ['反向解读', 'NMSL', '改写'], date: '2026-12-03', featured: true
  },
  {
    id: 'nmsl-ni-mei-shi', name: '你没事了', en: 'NMSL', category: 'reverse', categories: ['reverse'], type: 'creative', verified: false, origin: 'rewrite', family: 'NMSL',
    meaning: '把 NMSL 谐音改写成「你没事了」，从攻击变成关心。',
    fun: '同样的字母，换一种读法就成了另一句话。网络语言的幽默，常常就藏在这种声音的错位里。',
    tags: ['谐音改写', 'NMSL', '改写'], date: '2026-12-04', featured: false
  },
  {
    id: 'nmsl-ni-men-shang-liang', name: '你们商量', en: 'NMSL', category: 'reverse', categories: ['reverse'], type: 'creative', verified: false, origin: 'rewrite', family: 'NMSL',
    meaning: '把 NMSL 创意改写成「你们商量」，把对抗变成协商。',
    fun: '一个天马行空的重新断句：既然说不清，那就坐下来慢慢聊。字母被想象力重新安排了。',
    tags: ['创意改写', 'NMSL', '改写'], date: '2026-12-05', featured: false
  },
  {
    id: 'nmsl-neng-mai-sha', name: '能买啥了', en: 'NMSL', category: 'reverse', categories: ['reverse'], type: 'combo', verified: false, origin: 'rewrite', family: 'NMSL',
    meaning: '把 NMSL 趣味改写成「能买啥了」，变成月底钱包的自嘲。',
    fun: '从情绪表达一路拐到消费现实，NMSL 在这里成了「余额不足」的另一种说法。',
    tags: ['趣味改写', 'NMSL', '改写'], date: '2026-12-06', featured: false
  },
  {
    id: 'nmsl-nian-mo-suan-le', name: '年末算了', en: 'NMSL', category: 'reverse', categories: ['reverse'], type: 'combo', verified: false, origin: 'rewrite', family: 'NMSL',
    meaning: '把 NMSL 趣味改写成「年末算了」，年底一到，什么都可以先放放。',
    fun: '和 Never Mind 有异曲同工之妙：一句「算了」，给一年的疲惫按下暂停键。',
    tags: ['趣味改写', 'NMSL', '改写'], date: '2026-12-07', featured: false
  }
];

/* 相似梗：常见的网络缩写，用于「相似梗推荐」，不进入主词条列表 */
window.NM_RELATED_MEMES = [
  { abbr: 'NSDD', name: '你说得对', meaning: '表示赞同、认同对方的说法。', note: '同样是 N 开头四字母缩写，和 NMSL 长得像，语气却温和得多。' },
  { abbr: 'YYDS', name: '永远的神', meaning: '用来夸赞某人或某事物无可替代。', note: '四个字母的极致赞美，缩写圈里的常青树。' },
  { abbr: 'AWSL', name: '啊我死了', meaning: '形容被可爱或美好事物击中。', note: '情绪拉满的四字母缩写，和 NM 一样靠首字母组合出情绪。' },
  { abbr: 'XSWL', name: '笑死我了', meaning: '表示非常好笑。', note: '聊天里高频出现，缩写里的「笑点担当」。' },
  { abbr: 'DBQ', name: '对不起', meaning: '道歉的缩写写法。', note: '三字母的轻量道歉，语气比正式道歉更随意。' },
  { abbr: 'ZQSG', name: '真情实感', meaning: '形容投入了真实情感。', note: '追星和评论区常见，强调「这次是真的」。' },
  { abbr: 'SSFD', name: '瑟瑟发抖', meaning: '形容害怕或紧张的样子。', note: '画面感极强的缩写，一眼就能脑补出表情包。' },
  { abbr: 'JRs', name: '家人们', meaning: '网络称呼，拉近与听众的距离。', note: '直播间和评论区高频出现，缩写里最有亲切感的一个。' }
];

/* NM 的一天：时间线形式呈现不同时段的 NM 状态 */
window.NM_DAY = [
  { time: '08:00', name: '牛马', text: '起床上班，开始搬砖。', tone: 'morning' },
  { time: '12:00', name: 'No Money', text: '工资还没发，午饭先省省。', tone: 'noon' },
  { time: '18:00', name: 'No Mood', text: '下班了，但不想说话。', tone: 'evening' },
  { time: '23:00', name: 'Never Mind', text: '算了，明天再说。', tone: 'night' },
  { time: '23:59', name: '尼玛', text: '怎么又要上班了？', tone: 'late' }
];

window.NM_IDEAS = [
  {
    id: 'idea-01', title: '一个缩写，多种中文', en: 'One Abbreviation, Many Meanings',
    text: 'NM 同时指向牛马、纳闷、内幕。同一组字母，落进不同语境就长出不同的故事——这正是语言最迷人的地方。',
    tags: ['谐音', '多义', '语言'], date: '2026-11-01'
  },
  {
    id: 'idea-02', title: '从"算了"到"重新开始"', en: 'From Never Mind to New Mind',
    text: '只换一个词，语气就从释怀变成出发。解释权从来不在字母手里，而在使用它的人手里。',
    tags: ['英文缩写', '语气', '转换'], date: '2026-11-03'
  },
  {
    id: 'idea-03', title: '英文短语的中文温度', en: 'English Words, Chinese Warmth',
    text: 'Night Market 是夜市，Nice Moment 是好时刻。当英文短语被放进中文生活，它就有了烟火气。',
    tags: ['文化碰撞', '短语', '生活'], date: '2026-11-05'
  },
  {
    id: 'idea-04', title: '给自己留一个 Null', en: 'Leave a Null for Yourself',
    text: '不是每个组合都要立刻有答案。Null Meaning 提醒我们：未定义，也是一种自由。',
    tags: ['抽象创作', '留白', '编程'], date: '2026-11-07'
  },
  {
    id: 'idea-05', title: '打工人双语词典', en: 'A Bilingual Worker’s Dictionary',
    text: '白天当牛马，心里默念 Never Mind。中文谐音和英文缩写撞在一起，刚好说清一种当代情绪。',
    tags: ['网络梗', '双语', '职场'], date: '2026-11-09'
  },
  {
    id: 'idea-06', title: '字母的形状也是内容', en: 'The Shape of Letters',
    text: 'N 的两条竖线像两条路，M 的谷底像一次选择，× 是它们相遇的那个点。排版不只是装饰，也可以是解释。',
    tags: ['视觉', '字母', '排版'], date: '2026-11-11'
  }
];

window.NM_LAB = [
  {
    id: 'lab-01', title: '变量实验 #01', formula: 'N + M = ?',
    text: '把 N 和 M 当作两个未知数相加，结果取决于你带进来的经历。同一个式子，每个人算出的答案都不同。',
    tone: 'math'
  },
  {
    id: 'lab-02', title: '谐音实验 #02', formula: 'NM ≈ 纳闷',
    text: '读音相同，意义却完全独立。中文的谐音让两个字母拥有了声音层面的第二层皮肤。',
    tone: 'sound'
  },
  {
    id: 'lab-03', title: '缩写实验 #03', formula: 'Never Mind → New Mind',
    text: '一个字母的差别，情绪从"放下"翻到"出发"。缩写不是捷径，而是一次态度选择。',
    tone: 'word'
  },
  {
    id: 'lab-04', title: '组合实验 #04', formula: '牛马 × Never Mind',
    text: '中文梗与英文短语相乘，得到一种只属于网络的复杂情绪：自嘲里带着松弛。',
    tone: 'mix'
  },
  {
    id: 'lab-05', title: '空值实验 #05', formula: 'NM = null',
    text: '给 NM 一个空值，反而腾出了最多的空间。不是所有变量都需要被赋值。',
    tone: 'code'
  },
  {
    id: 'lab-06', title: '字形实验 #06', formula: 'N × M',
    text: '把乘号放进两个字母之间，视觉上像一次碰撞。符号本身也在参与叙事。',
    tone: 'form'
  }
];
