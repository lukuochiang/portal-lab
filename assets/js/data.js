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
  { key: 'homophone', label: '中文谐音', en: 'Homophone' },
  { key: 'internet', label: '网络用语', en: 'Internet Slang' },
  { key: 'abbr', label: '英文缩写', en: 'Abbreviation' },
  { key: 'creative', label: '创意解释', en: 'Creative Take' },
  { key: 'combo', label: '趣味组合', en: 'Wordplay' }
];

window.NM_TYPES = [
  { key: 'common', label: '常见释义' },
  { key: 'meme', label: '网络梗' },
  { key: 'creative', label: '创意解释' },
  { key: 'combo', label: '趣味组合' }
];

/* 分类说明：category=homophone/internet/abbr/creative/combo；type=common/meme/creative/combo
   verified=true 表示英文原文是真实存在的短语；false 表示为创意解释，非标准缩写 */
window.NM_ENTRIES = [
  {
    id: 'niu-ma', name: '牛马', en: '', category: 'homophone', type: 'meme', verified: true,
    meaning: '网络用语，打工人用来自嘲：像牛一样埋头干活，像马一样四处奔波。',
    fun: '最早是方言里真实的动物组合，后来被网友拿来形容高强度、低话语权的工作状态。带着苦笑，也带着默契。',
    tags: ['打工人', '自嘲', '职场'], date: '2026-11-01', featured: true
  },
  {
    id: 'ni-ma', name: '尼玛', en: '', category: 'homophone', type: 'meme', verified: true,
    meaning: '网络口语，常作情绪表达，用来表示惊讶、吐槽或轻微不满。',
    fun: '属于中文谐音里"读音先行"的典型：大家记住的是那个语气，而不是字本身。',
    tags: ['网络口语', '情绪表达'], date: '2026-11-02', featured: true
  },
  {
    id: 'na-men', name: '纳闷', en: '', category: 'homophone', type: 'common', verified: true,
    meaning: '疑惑、想不通，对某件事感到好奇又不得其解。',
    fun: '一个再普通不过的中文词，换成 NM 却刚好成立——原来"想不通"也可以是一种组合。',
    tags: ['疑惑', '好奇', '日常'], date: '2026-11-03', featured: false
  },
  {
    id: 'nai-ma', name: '奶妈', en: '', category: 'homophone', type: 'meme', verified: true,
    meaning: '游戏里负责治疗与保护的辅助角色，也用来形容现实中照顾别人的人。',
    fun: '从游戏术语走进日常对话，已经成了"可靠后盾"的代名词。辅助不是配角，是团队的地基。',
    tags: ['游戏', '辅助', '角色'], date: '2026-11-04', featured: false
  },
  {
    id: 'nan-men', name: '南门', en: '', category: 'homophone', type: 'common', verified: true,
    meaning: '南侧的大门或入口，也常见于地名与建筑命名。',
    fun: '纯粹的方位词，却因为读音成了 NM 的一种解释。有时候最平常的词反而最容易被忽略。',
    tags: ['方位', '入口', '地名'], date: '2026-11-05', featured: false
  },
  {
    id: 'nei-mu', name: '内幕', en: '', category: 'homophone', type: 'common', verified: true,
    meaning: '内部的、不对外公开的情况或消息。',
    fun: '大家都想看内幕，但"内幕"常常只是别人整理得更清楚的信息。观察角度不同，结论就不同。',
    tags: ['消息', '观察', '揭秘'], date: '2026-11-06', featured: false
  },
  {
    id: 'never-mind', name: 'Never Mind', en: 'Never Mind', category: 'abbr', type: 'common', verified: true,
    meaning: '算了、没关系、别在意。表示这件事不必再追究。',
    fun: '最经典的一句 NM。当人说出口时，往往不是真的没事，而是不想再解释了。',
    tags: ['经典', '口语', '释怀'], date: '2026-11-07', featured: true
  },
  {
    id: 'new-mind', name: 'New Mind', en: 'New Mind', category: 'abbr', type: 'common', verified: true,
    meaning: '新思维、新的思考方式。',
    fun: '把 Mind 从"已有的想法"换成"重新打开的思路"，NM 就从"算了"变成了"重新开始"。',
    tags: ['思维', '创新', '积极'], date: '2026-11-08', featured: true
  },
  {
    id: 'next-move', name: 'Next Move', en: 'Next Move', category: 'abbr', type: 'common', verified: true,
    meaning: '下一步行动、下一步棋。',
    fun: '棋局里最重要的往往是"下一手"。NM 在这里是一句提醒：先动起来，答案会出现在路上。',
    tags: ['行动', '策略', '棋局'], date: '2026-11-09', featured: true
  },
  {
    id: 'night-mode', name: 'Night Mode', en: 'Night Mode', category: 'abbr', type: 'common', verified: true,
    meaning: '夜间模式，降低亮度与蓝光，让夜晚看屏幕更舒服。',
    fun: '每个深夜还亮着屏的人都和 NM 有过默契：界面暗一点，眼睛就松弛一点。',
    tags: ['科技', '夜间', '屏幕'], date: '2026-11-10', featured: false
  },
  {
    id: 'nice-moment', name: 'Nice Moment', en: 'Nice Moment', category: 'abbr', type: 'common', verified: true,
    meaning: '美好时刻，值得被记住的一瞬间。',
    fun: '不一定是大事件。一杯温度刚好的咖啡、一场刚好赶上的日落，都是 Nice Moment。',
    tags: ['美好', '瞬间', '记录'], date: '2026-11-11', featured: false
  },
  {
    id: 'new-media', name: 'New Media', en: 'New Media', category: 'abbr', type: 'common', verified: true,
    meaning: '新媒体，相对于传统媒体而言的数字内容形态。',
    fun: '从博客到短视频，NM 的定义一直在变，唯一不变的是"新"这个字。',
    tags: ['媒体', '数字', '传播'], date: '2026-11-12', featured: false
  },
  {
    id: 'no-more', name: 'No More', en: 'No More', category: 'abbr', type: 'common', verified: true,
    meaning: '不再、没有更多了。常用来表示结束或拒绝。',
    fun: '一句很干脆的 NM：到此为止，不再续杯，也不再纠结。',
    tags: ['结束', '拒绝', '干脆'], date: '2026-11-13', featured: true
  },
  {
    id: 'no-name', name: 'No Name', en: 'No Name', category: 'abbr', type: 'common', verified: true,
    meaning: '匿名、无名、不署名。',
    fun: '没有名字，反而留下最大的想象空间。很多好故事都是从"无名"开始的。',
    tags: ['匿名', '无名', '神秘'], date: '2026-11-14', featured: false
  },
  {
    id: 'nice-mess', name: 'Nice Mess', en: 'Nice Mess', category: 'creative', type: 'creative', verified: false,
    meaning: '美好的混乱（创意解释，非标准缩写）。',
    fun: '桌面有点乱但灵感都在，生活有点忙但每天都算数。混乱也可以是好的，关键是你在其中是否自在。',
    tags: ['创意解释', '混乱', '生活'], date: '2026-11-15', featured: false
  },
  {
    id: 'no-meaning', name: 'No Meaning', en: 'No Meaning', category: 'creative', type: 'creative', verified: false,
    meaning: '没有意义（创意解释，非标准缩写）。',
    fun: '有时候不必追问意义。NM 也可以只是两个字母靠在一起，刚好被你看见，刚好让你停了一下。',
    tags: ['创意解释', '意义', '留白'], date: '2026-11-16', featured: true
  },
  {
    id: 'new-mistake', name: 'New Mistake', en: 'New Mistake', category: 'creative', type: 'creative', verified: false,
    meaning: '新的错误（创意解释，非标准缩写）。',
    fun: '每犯一个新错误，就排除一条错路。NM 在这里是试错，也是进步的另一面。',
    tags: ['创意解释', '试错', '成长'], date: '2026-11-17', featured: false
  },
  {
    id: 'night-market', name: 'Night Market', en: 'Night Market', category: 'creative', type: 'common', verified: true,
    meaning: '夜市，夜间营业的集市。',
    fun: '真实存在的英文短语。烟火气、人挤人、边走边吃，是 NM 最有生活味的一种解释。',
    tags: ['夜市', '生活', '烟火气'], date: '2026-11-18', featured: false
  },
  {
    id: 'noodle-magic', name: 'Noodle Magic', en: 'Noodle Magic', category: 'creative', type: 'creative', verified: false,
    meaning: '面条魔法（创意解释，非标准缩写）。',
    fun: '一碗面能解决的事，就不算大事。NM 是深夜那碗热汤面带来的、说不清的安慰。',
    tags: ['创意解释', '食物', '治愈'], date: '2026-11-19', featured: false
  },
  {
    id: 'nothing-matters', name: 'Nothing Matters', en: 'Nothing Matters', category: 'creative', type: 'creative', verified: false,
    meaning: '无所谓、都不重要（创意解释，非标准缩写）。',
    fun: '和 Never Mind 很像，但更彻底。一句 NM，把整个世界的重量暂时放下。',
    tags: ['创意解释', '放下', '释然'], date: '2026-11-20', featured: false
  },
  {
    id: 'null-meaning', name: 'Null Meaning', en: 'Null Meaning', category: 'creative', type: 'creative', verified: false,
    meaning: '空值、暂无含义（创意解释，非标准缩写）。',
    fun: '借用了编程里 null 的概念：不是零，也不是没有，而是"还没被定义"。NM 欢迎这种状态。',
    tags: ['创意解释', '编程', '空值'], date: '2026-11-21', featured: false
  },
  {
    id: 'new-moon', name: 'New Moon', en: 'New Moon', category: 'creative', type: 'common', verified: true,
    meaning: '新月，月相之一，也指月亮完全不可见的时刻。',
    fun: '真实存在的英文短语。看不见并不代表不存在——NM 有时候就是这种"正在酝酿"的状态。',
    tags: ['月相', '自然', '酝酿'], date: '2026-11-22', featured: false
  }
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
    tags: ['创意解释', '留白', '编程'], date: '2026-11-07'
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
