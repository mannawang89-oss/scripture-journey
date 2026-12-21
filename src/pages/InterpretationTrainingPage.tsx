import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, ChevronDown, Clock3, GraduationCap, Lightbulb, PenLine } from 'lucide-react'
import { Link } from 'react-router-dom'
import './InterpretationTrainingPage.css'

type Lesson = {
  title: string
  focus: string
  time: string
  objective: string
  content: string[]
  practice: string
  practiceCoveredInLab?: boolean
  reflection: string
}

type Module = {
  number: string
  title: string
  subtitle: string
  description: string
  lessons: Lesson[]
}

const modules: Module[] = [
  {
    number: '01',
    title: '经文段落分析：句法、语境与结构',
    subtitle: '观察 · 语境 · 结构',
    description: '本单元旨在训练学习者从句子、句群及段落层面观察文本，辨识作者组织思想与展开论述的方式。',
    lessons: [
      {
        title: '经文的上下文与段落连贯性',
        focus: '上下文与段落意识',
        time: '20 分钟',
        objective: '识别经文中的连接词、指代关系、重复词语及论证层次，说明各句之间的语义联系与段落发展。',
        content: [
          '圣经的章、节编号主要用于检索与定位，并非原始文本固有的思想分界。解释经文时，应优先考察作者论述的连续性。若将每节经文孤立处理，容易忽略作者论述的连贯性，并导致对段落主旨的片面理解。',
          '阅读时应考察：段落的起止范围为何？作者正在回应什么问题？前后句之间存在怎样的承接、补充或转折关系？“所以”“因为”“但是”“如今”“这样”等连接表达，通常标示因果、转折、递进或总结等逻辑关系。',
          '还应明确代词及指示语的具体所指。“他、他们、这事、这些、那日”分别指谁或什么？若指代对象没有找准，整段意思就可能偏离。',
          '重复出现的词语可能承担强调主题、组织段落或建立前后联系的功能，应结合上下文加以分析。可标记重复词语，并考察其出现位置及其对主题发展的作用。'
        ],
        practice: '阅读腓立比书 2:1–4，辨析“若”“就”“只要”“各人”的语言功能，并说明本段如何从共同领受的恩典推进至教会合一与谦卑待人的劝勉。',
        reflection: '我是否曾因关注单节经文而忽略其在段落论述中的功能及作者表达该内容的原因？'
      },
      {
        title: '段落边界与主题识别',
        focus: '段落结构与主题句',
        time: '20 分钟',
        objective: '依据主题转换、时空变化、叙述对象及论证结构，判断段落的起止范围。',
        content: [
          '圣经原稿没有现代排版的段落标题。现代译本的分段是编辑帮助阅读的建议，应当参考，但不能代替观察。',
          '留意人物、场景、时间、说话对象是否改变；也留意作者是否从叙事转入解释、从命令转入理由，或从一个论点转向另一个论点。',
          '为段落写一个临时标题。标题必须概括整段，而不是只摘录其中最熟悉的一节。若标题只能覆盖一节，可能还没有读完整段。'
        ],
        practice: '阅读路加福音 15:1–7，为整段拟定一个不超过 15 字的主题标题，并说明第 1–2 节如何构成后续比喻的叙事背景。',
        reflection: '所拟标题是否准确概括了段落的主要内容，而非仅突出其中某一细节？'
      },
      {
        title: '连接词与论证结构',
        focus: '因果、对比、目的与结果',
        time: '25 分钟',
        objective: '辨识文本中的事实陈述、理由说明、逻辑结论与伦理劝勉，并分析其相互关系。',
        content: [
          '“因为”通常引出理由，“所以”常引出结论或行动，“但是”标记对比或转折，“为要”提示目的，“若”引入条件。它们不是可以忽略的小词。',
          '读保罗书信尤其要追踪论证链：他先陈述什么福音事实？根据这个事实推出什么结论？最后要求读者怎样生活？',
          '不要把自己的神学结论先塞进经文。先把作者实际写出的逻辑关系画出来，再判断它支持什么结论。'
        ],
        practice: '阅读以弗所书 2:8–10，分别标出恩典、信心、行为之间的关系，并解释第 10 节怎样承接前两节。',
        reflection: '我能否用“因为……所以……”准确复述作者的推理？'
      }
    ]
  },
  {
    number: '02',
    title: '圣经语言与文学体裁',
    subtitle: '文体 · 修辞 · 语感',
    description: '系统认识叙事、诗歌、智慧文学、先知文学、福音书、书信及启示文学的体裁特征与表达规律。',
    lessons: [
      {
        title: '文学体裁的辨识与解释原则',
        focus: '叙事、诗歌、书信与启示文学',
        time: '25 分钟',
        objective: '说明不同文学体裁的表达特征及相应的阅读原则，避免以不恰当的文体预设解释经文。',
        content: [
          '叙事文学借人物、冲突、场景和情节推进表达；诗歌常借平行句、意象和情感浓缩表达；智慧文学以格言和人生观察引导敬虔生活。',
          '先知文学常把审判、悔改与盼望放在盟约历史中宣告；福音书以耶稣的言行、受死和复活见证祂的身份与使命；书信则针对真实教会处境展开教导与劝勉。',
          '启示文学大量使用象征、异象和旧约意象。解释时要先寻找圣经内部的背景，不要急着把每个图像对应到当代新闻。'
        ],
        practice: '比较诗篇 23 篇与罗马书 8:1–4：指出两段经文各自主要使用什么表达方式，以及读者应当怎样调整阅读方法。',
        practiceCoveredInLab: true,
        reflection: '我是否用同一种阅读方式处理所有经文？'
      },
      {
        title: '诗歌平行结构、比喻与意象',
        focus: '诗歌语言和修辞',
        time: '25 分钟',
        objective: '识别希伯来诗歌中的同义平行、反义平行与递进平行，并分析比喻及象征性意象的表达功能。',
        content: [
          '希伯来诗歌常用平行句表达思想。第二行可能重复第一行、与第一行形成对照，或把第一行的意思向前推进。',
          '比喻不是装饰。它借熟悉的事物帮助读者理解属灵真理，但解释时要问：这个比喻在当前段落中强调哪一个相似点？不要把比喻的每个细节都无限延伸。',
          '意象会在整本圣经中形成呼应，例如牧人、旷野、出埃及、光与黑暗。要从上下文和圣经整体使用方式判断其意义。'
        ],
        practice: '阅读诗篇 1:1–3，找出义人与树的对应关系，并区分经文明说的内容和你自己推想的细节。',
        reflection: '我解释意象时，有没有超出经文本身提供的线索？'
      },
      {
        title: '和合本译文的语言特征与句法分析',
        focus: '译文阅读与语言观察',
        time: '20 分钟',
        objective: '分析和合本译文中的句法结构与历史语言特征，辨识关键词义，并在不改变原意的前提下进行现代汉语释义。',
        content: [
          '和合本的语言带有文言和早期现代汉语的痕迹，庄重、凝练，也常保留原文的句法结构。因此，读者可能认识每个词，却没有立即听见整句话的关系。',
          '遇到长句时，先找主语、谓语和宾语，再找修饰语、条件、原因和结果。把句子暂时改写成现代汉语，是为了理解结构，不是要取代经文。',
          '遇到“故此、既是、岂不、惟独、然而”等表达，先确认它在句子中的逻辑作用。对关键词可对照可靠的现代译本，但最终仍要回到原段落。',
          '建立个人词语卡：原词、上下文含义、现代汉语表达、经文出处。不要只背词典释义。'
        ],
        practice: '选读希伯来书 6:4–6。先划分句子层次，找出主句、条件表达和结果，再用现代汉语复述，不急着先给整段下结论。',
        reflection: '我读不懂时，是词语不熟，还是句子之间的关系没有理清？'
      }
    ]
  },
  {
    number: '03',
    title: '释经方法：历史、文法与正典',
    subtitle: '历史背景 · 文法 · 正典脉络',
    description: '建立结构清晰、证据充分且可重复运用的释经程序，并在具体经文语境与整本圣经的启示脉络之间建立恰当联系。',
    lessons: [
      {
        title: '历史文化背景与原初受众',
        focus: '作者、读者、处境与目的',
        time: '30 分钟',
        objective: '从作者、受众、写作年代及历史处境等方面提出背景问题，并严格区分经文陈述、史料证据与解释性推论。',
        content: [
          '先问作者是谁、最初读者是谁、他们处在怎样的历史处境、作者为何写这段话。背景的作用是照亮经文，不是取代经文。',
          '背景资料必须与具体经文有关。知道一个时代的风俗，不代表这个风俗就是某段经文的中心。',
          '将信息分为三层：经文直接说明的事实；有可靠资料支持的历史背景；仍然存在不确定性的推论。不要把第三层讲成第一层。'
        ],
        practice: '以腓立比书为例，整理作者、收信对象、写作处境和书信目的，并为每一项标注证据来源。',
        reflection: '我是否把某个背景知识当成了经文本身明确说过的话？'
      },
      {
        title: '词义、句法与语境',
        focus: '句法、语义与上下文',
        time: '30 分钟',
        objective: '结合上下文、句法结构及作者用语习惯判断关键词在具体语境中的意义，避免词义误用。',
        content: [
          '一个词可能有多个词义，但它在具体句子中通常只承担其中一个意义。上下文、搭配、句法和作者用词习惯共同决定判断。',
          '观察动词的时态、语态、语气和主从句关系时，要避免把语法术语当成自动得出神学结论的捷径。',
          '查原文工具可以帮助核对，却不能代替阅读。没有必要一开始就掌握希腊文或希伯来文；先学会提出准确的问题。'
        ],
        practice: '在约翰福音 15:1–8 中观察“常在”反复出现的作用，列出它与结果、命令和门徒身份之间的关系。',
        reflection: '我对关键词的解释，是否受到整段经文的约束？'
      },
      {
        title: '互文关系与旧约引用',
        focus: '引用、回声与救赎历史',
        time: '30 分钟',
        objective: '辨识新约对旧约的直接引用、间接呼应及主题承接，并在旧约原有语境中考察其意义。',
        content: [
          '新约作者引用旧约时，可能直接引用一句话，也可能借用旧约的主题、人物、事件或意象。引用的意义不能脱离旧约原段落。',
          '阅读引用时，先找出旧约出处，再读它前后文，问它在原处境中表达什么；然后观察新约作者怎样使用它。',
          '把经文放进救赎历史中：创造、堕落、以色列、应许、基督、教会与新创造。注意基督如何成全应许，但不要跳过经文本身的历史意义。'
        ],
        practice: '阅读路加福音 4:16–21，并回到以赛亚书 61:1–2，比较耶稣宣读的经文与路加叙事中的应验宣告。',
        reflection: '我有没有先读旧约原文，再解释新约作者为什么引用它？'
      }
    ]
  },
  {
    number: '04',
    title: '神学综合与当代应用',
    subtitle: '神学 · 应用 · 表达',
    description: '在忠于经文原意的基础上进行神学综合与当代应用，并以清晰、审慎且符合证据的方式表达释经结论。',
    lessons: [
      {
        title: '释经、圣经神学与系统神学',
        focus: '系统神学与圣经神学',
        time: '30 分钟',
        objective: '区分具体经文的历史语境与原意、圣经正典中的主题发展，以及系统神学对相关教义的综合归纳。',
        content: [
          '释经先处理这段经文在原处境中的意思，再观察它与整本圣经的关系。不能用一个神学标签跳过经文本身。',
          '圣经神学追踪启示在历史中的展开；系统神学则综合全本圣经关于某个教义的教导。两者相互帮助，却不是同一件事。',
          '遇到看似矛盾的经文，先确认各自语境、对象和论题，再寻找更完整的整合，不要急着抹平张力。'
        ],
        practice: '比较以弗所书 2:8–10 与雅各书 2:14–26，先分别概括两段论证，再说明它们讨论的“信心与行为”是否完全处于同一个问题框架。',
        reflection: '我是在让经文修正自己的神学表达，还是只寻找支持既有观点的句子？'
      },
      {
        title: '经文原意与当代应用',
        focus: '原意、原则与当代应用',
        time: '25 分钟',
        objective: '建立从原初受众及其历史处境到当代信仰实践的解释与应用路径。',
        content: [
          '应用不能只问“这节经文让我想到什么”，还要问“作者要原始读者相信什么、悔改什么、盼望什么、实践什么”。',
          '先找出跨越时代仍然成立的圣经原则，再考虑今日处境与原处境有哪些相同和不同。',
          '福音应用不是把经文变成道德口号。要留意神的作为、基督的救赎、圣灵的工作，以及信徒回应恩典的生活。'
        ],
        practice: '阅读路加福音 10:25–37，分别写出经文对当时听众的挑战、段落揭示的邻舍原则，以及今天一个具体而不过度延伸的应用。',
        reflection: '我的应用是否从经文的中心自然生长出来？'
      },
      {
        title: '释经摘要的撰写与论证',
        focus: '论点、证据、解释与表达',
        time: '35 分钟',
        objective: '按照规范的释经结构陈述经文主旨，并为主要判断提供明确、可核查的文本依据。',
        content: [
          '一份简明释经摘要可以包括：段落主旨、上下文、结构观察、关键词或修辞、历史背景、旧约或新约关联、神学意义和应用。',
          '每个判断都要能回答“你从哪里看出来”。引用经文时给出具体范围；使用背景资料时注明来源；有不确定性时诚实说明。',
          '释经表达应以准确、清晰为原则。专业术语须使用得当，并对必要概念作出说明，使论证能够被不同知识背景的读者理解。'
        ],
        practice: '选择一段 5–10 节的经文，按本课结构写 300–500 字释经摘要。至少列出三处文本证据，并标明一项你仍不确定的问题。',
        reflection: '读者能否沿着我的证据，理解我为什么得出这个结论？'
      }
    ]
  }
]




type WritingReference = { answer: string; points: string[] }
const writingReferences: Record<string, WritingReference> = {
  "0-0": {
    "answer": "第1节以“所以”承接前文，并列举在基督里的劝勉、爱心的安慰、圣灵的交通及慈悲怜悯，构成劝勉的基础。“若”引出这一连串共同领受，并非表示保罗怀疑这些属灵实际。第2节的“就”引出相应的劝勉：信徒应当同心同爱。第3节先禁止结党和贪图虚荣，再以“只要”转向积极要求，即存心谦卑；“各人”强调每位信徒的责任。第4节以“不单……也要……”说明谦卑在行动中的体现：顾念他人的需要。因此，本段由共同领受的恩典推进至教会合一，再落实为谦卑与彼此关怀。",
    "points": [
      "第1–2节：辨识“若……就……”的逻辑关系，并区分劝勉的依据与要求。",
      "第3节：“只要”引出正面要求；“各人”指明劝勉的适用对象，并非连接词。",
      "第4节：从对比结构说明谦卑如何体现于实际行动。"
    ]
  },
  "0-1": {
    "answer": "标题：寻回失丧者的喜乐。第1–2节说明税吏和罪人前来听道，却引起法利赛人和文士对耶稣接待罪人的批评。第3–6节的失羊比喻呈现牧人主动寻找、寻回并邀请邻舍一同欢喜的过程。第7节揭示比喻的指向：天上为一个罪人的悔改而欢喜。耶稣借此回应开头的批评，表明接待失丧者与神对罪人悔改的喜乐相符。",
    "points": [
      "标题不超过15字，并涵盖寻找、寻回与喜乐。",
      "第1–2节的争议是比喻的直接叙事背景。",
      "第7节为比喻提供解释，不宜仅停留在牧羊的故事层面。"
    ]
  },
  "0-2": {
    "answer": "第8节说明救恩的根基是神的恩典，人借着信领受救恩；救恩不是出于自己，而是神的赐予。第9节进一步排除行为作为得救的根据，从而排除人的自夸。第10节以“为要”说明神在基督里更新人的目的：使蒙恩者行祂所预备的善事。因此，善行不是获得救恩的功劳，而是神施恩、重造生命所产生的果子与目的。",
    "points": [
      "第8节：区分恩典的根基与信心的领受途径。",
      "第9节：说明行为不能成为夸口的依据。",
      "第10节：辨认“为要”所标示的目的，并连接前两节。"
    ]
  },
  "1-0": {
    "answer": "诗篇23篇属于诗歌，以牧人、青草地、水边、幽谷等意象描绘耶和华的看顾与同在。阅读时应留意意象、平行结构及诗人的情感转折，不将每个细节机械地对应为独立教义。罗马书8:1–4属于书信中的神学论证，第1节提出在基督里不被定罪的结论，第2节以“因为”说明圣灵释放人的依据，第3–4节进一步阐明神借其子处理罪的问题及律法要求的成全。阅读时应追踪论点、因果及目的关系。两种文体均表达真实的信仰内容，但论证与表达方式不同。",
    "points": [
      "辨认诗歌与书信两种体裁。",
      "诗篇23篇：结合具体意象解释神的看顾与同在。",
      "罗马书8:1–4：说明论点、理由与目的的关系。"
    ]
  },
  "1-1": {
    "answer": "诗篇1:1–2先以否定与肯定的对照描绘有福之人的生活取向：拒绝恶人的道路，喜爱并昼夜思想耶和华的律法。第3节以栽在溪水旁的树比喻此人的生命状态。树有稳定的水源，按时结果、叶不枯干，对应受神话语滋养、生命稳固而有果效的人。经文并没有说明每一根树枝分别代表某种属灵经历，也不能由此推论敬虔的人必定免受疾病、困苦或经济损失。",
    "points": [
      "第1–2节：先观察比喻所描述的人物及其生活取向。",
      "第3节：逐一辨认水源、结果与叶不枯干等明示特征。",
      "区分文本支持的解释与个人附加的联想。"
    ]
  },
  "1-2": {
    "answer": "就和合本译文而言，第4–5节以“论到那些……的人”引出讨论对象，并列举蒙光照、尝过天恩、与圣灵有分等经历。第6节的“若是离弃道理”引入警告所涉及的情形；“就不能叫他们从新懊悔了”是核心判断。随后“因为”引出解释：这种离弃与重钉神的儿子、公开羞辱祂有关。现代汉语可复述为：对于经历了上述属灵恩惠的人，如果离弃所领受的道，就不能再使他们重新悔改，因为这种离弃意味着对神儿子的公开拒绝与羞辱。此处首先说明译文句法；原文结构和警告经文涉及的神学争议仍须结合上下文深入研究。",
    "points": [
      "第4–5节：区分讨论对象与一系列修饰性描述。",
      "第6节：识别所涉及的情形、核心判断及理由。",
      "不在句法分析阶段直接断言失落救恩或排除警告的严肃性。"
    ]
  },
  "2-0": {
    "answer": "作者：腓立比书1:1的署名为保罗和提摩太；书信主要由保罗以第一人称展开。受众：1:1明确指出收信人为腓立比在基督里的众圣徒，以及监督和执事。处境：1:7、12–14提及保罗的捆锁和福音的进展，表明他在受囚期间写作；具体囚禁地点和年代并未在书信中明确交代。目的：1:3–6及4:10–18显示保罗感谢教会在福音事工中的参与与支持，1:27–2:4又劝勉他们同心、谦卑并为福音而活。可以据此归纳书信兼有感谢、报告处境、坚固信徒及伦理劝勉等目的。",
    "points": [
      "分别标注作者、受众、处境与目的的经文出处。",
      "区分书信明示的信息与从内容归纳出的写作目的。",
      "囚禁地点及年代属于需借助可靠史料进一步考察的问题。"
    ]
  },
  "2-1": {
    "answer": "约翰福音15:4–8的和合本译文反复使用“常在……里面”。第4节以枝子不能脱离葡萄树结果子的形象，呈现持续依赖基督的必要性；第5节把常在基督里与多结果子联系起来，并说明离开祂便不能做什么。第6节以枯干的枝子呈现不常在祂里面的严肃后果。第7节把常在基督里与祂的话常在门徒里面、祈求联系起来。第8节说明结果子使父得荣耀，并显明门徒身份。因此，这里的“常在”不是地理位置，而是与基督持续相连、受祂的话引导的生命关系。",
    "points": [
      "第4–5节：结合葡萄树与枝子的比喻解释词义。",
      "第6–7节：说明该词与警告、基督的话及祈求的关系。",
      "第8节：辨明结果子与荣耀父、门徒身份之间的联系。"
    ]
  },
  "2-2": {
    "answer": "以赛亚书61:1–2描绘受膏者奉耶和华差遣，向贫苦、被掳、伤心的人宣告释放和安慰，并宣告耶和华的恩年。路加福音4:18–19保留受膏、传好信息、释放与恩年等主题，同时包含瞎眼得看见和受压制者得自由的表述。路加记载耶稣读毕宣告这经今日应验（4:21），将以赛亚所宣告的盼望与耶稣当下的使命联系起来。路加的引用未延续至以赛亚书61:2关于报仇之日的表述；其引用形式与旧约文本的关系值得进一步考察，不宜据此断言审判主题已被取消。",
    "points": [
      "以赛亚书61:1–2：先概括旧约原段落的盼望。",
      "路加福音4:18–21：比较共同主题与引用差异。",
      "区分耶稣明确的应验宣告与尚须论证的解释性推论。"
    ]
  },
  "3-0": {
    "answer": "以弗所书2:8–10讨论救恩的来源及蒙恩生命的目的：得救出于恩典、借着信，并非出于行为；善行是神在基督里更新信徒的目的。雅各书2:14–26则质问人若自称有信心却没有行为，这样的信心有何益处，并以实际怜悯、亚伯拉罕与喇合为例，说明活的信心与行动不可分割。两段经文的论证焦点不同：保罗排除行为作为救恩的功劳，雅各反驳徒有信仰声明而没有生命果效的信心。综合而言，人并非靠善行赚取救恩，但真正的信心不能被理解为与顺服和善行毫无关系。",
    "points": [
      "分别概括两段经文，不以一段的术语直接替换另一段。",
      "依据以弗所书2:8–10和雅各书2:14–18、21–26说明各自论题。",
      "区分救恩的根据与信心在生命中所显明的果子。"
    ]
  },
  "3-1": {
    "answer": "当时的挑战：律法师询问谁是自己的邻舍（10:29）；耶稣以祭司、利未人和撒马利亚人的不同反应，揭示仅凭身份或宗教地位并不能体现爱邻舍的要求。第36–37节将问题转向谁实际成为伤者的邻舍，答案是施怜悯的人。跨时代原则：爱邻舍应在具体的怜悯行动中体现，而不应受族群、社会身份或个人好恶限制。今日应用：若遇到有实际困难、与自己背景不同的同事，可在合理能力与安全边界内了解其需要、提供必要协助或联系适当资源，而非因身份差异漠视其处境。",
    "points": [
      "第25–29节：明确律法师的提问及自我辩护的背景。",
      "第30–37节：从人物行动与耶稣的结论归纳邻舍原则。",
      "应用须具体可行，并尊重实际能力与责任边界。"
    ]
  },
  "3-2": {
    "answer": "示范经文：诗篇23篇（6节）。\n\n主旨与语境：本篇借牧人与羊、主人与宾客的意象，表达诗人对耶和华看顾、引导和同在的信靠。诗人并非宣称人生没有危险，而是在危险中认识神的可信与恩惠。\n\n结构与证据：第1–3节以牧者的供养和引导展开主题，第1节表明信靠的对象，第2–3节描绘安歇、复苏与义路。第4节由描述神的作为转为直接向神说话，并以神的同在解释为何不惧怕幽谷。第5–6节转向筵席及居住在耶和华殿中的意象，表现恩惠、慈爱与持续的亲近。\n\n神学意义与应用：神的看顾并不意味着信徒不遭患难，第4节的幽谷和第5节的敌人正说明这一点。信徒可以在困境中寻求神的引导，根据祂的信实而非环境的顺利建立信心。应用时不应把本篇理解为物质成功的保证。\n\n待查问题：第6节关于居住在耶和华殿中的表达，与诗篇中圣所、敬拜及生命盼望的主题有何关联，尚需查考相关经文及译文。",
    "points": [
      "选择5–10节的完整段落，并用300–500字呈现分析。",
      "至少三处具体文本证据，并说明它们如何支持主旨。",
      "体现上下文、结构、神学意义与当代应用，明确一项尚待查证的问题。"
    ]
  }
}

type LessonScripture = { reference: string; context: string; text: string }
const lessonScriptures: Record<string, LessonScripture> = {
  '0-0': { reference:'腓立比书 2:1–4', context:'指定阅读经文 · 和合本', text:'所以在基督里若有什么劝勉，爱心有什么安慰，圣灵有什么交通，心中有什么慈悲怜悯，你们就要意念相同，爱心相同，有一样的心思，有一样的意念。凡事不可结党，不可贪图虚浮的荣耀；只要存心谦卑，各人看别人比自己强。各人不要单顾自己的事，也要顾别人的事。' },
  '0-1': { reference:'路加福音 15:1–7', context:'指定阅读经文 · 和合本', text:'众税吏和罪人都挨近耶稣，要听他讲道。法利赛人和文士私下议论说：“这个人接待罪人，又同他们吃饭。”耶稣就用比喻说：“你们中间谁有一百只羊失去一只，不把这九十九只撇在旷野，去找那失去的羊，直到找着呢？找着了，就欢欢喜喜地扛在肩上，回到家里，就请朋友邻舍来，对他们说：‘我失去的羊已经找着了，你们和我一同欢喜吧！’我告诉你们，一个罪人悔改，在天上也要这样为他欢喜，较比为九十九个不用悔改的义人欢喜更大。”' },
  '0-2': { reference:'以弗所书 2:8–10', context:'指定阅读经文 · 和合本', text:'你们得救是本乎恩，也因着信；这并不是出于自己，乃是神所赐的；也不是出于行为，免得有人自夸。我们原是他的工作，在基督耶稣里造成的，为要叫我们行善，就是神所预备叫我们行的。' },
  '1-0': { reference:'诗篇 23:1–4；罗马书 8:1–4', context:'指定阅读经文 · 和合本', text:'耶和华是我的牧者，我必不至缺乏。他使我躺卧在青草地上，领我在可安歇的水边。他使我的灵魂苏醒，为自己的名引导我走义路。我虽然行过死荫的幽谷，也不怕遭害，因为你与我同在；你的杖，你的竿，都安慰我。\n\n如今，那些在基督耶稣里的就不定罪了。因为赐生命圣灵的律，在基督耶稣里释放了我，使我脱离罪和死的律了。' },
  '1-1': { reference:'诗篇 1:1–3', context:'指定阅读经文 · 和合本', text:'不从恶人的计谋，不站罪人的道路，不坐亵慢人的座位，惟喜爱耶和华的律法，昼夜思想，这人便为有福！他要像一棵树栽在溪水旁，按时候结果子，叶子也不枯干。凡他所做的尽都顺利。' },
  '1-2': { reference:'希伯来书 6:4–6', context:'指定阅读经文 · 和合本', text:'论到那些已经蒙了光照、尝过天恩的滋味、又于圣灵有分，并尝过神善道的滋味、觉悟来世权能的人，若是离弃道理，就不能叫他们从新懊悔了。因为他们把神的儿子重钉十字架，明明地羞辱他。' },
  '2-0': { reference:'腓立比书 1:3–6', context:'指定阅读经文 · 和合本', text:'我每逢想念你们，就感谢我的神；每逢为你们众人祈求的时候，常是欢欢喜喜地祈求。因为从头一天直到如今，你们是同心合意地兴旺福音。我深信那在你们心里动了善工的，必成全这工，直到耶稣基督的日子。' },
  '2-1': { reference:'约翰福音 15:4–8', context:'指定阅读经文 · 和合本', text:'你们要常在我里面，我也常在你们里面。枝子若不常在葡萄树上，自己就不能结果子；你们若不常在我里面，也是这样。我是葡萄树，你们是枝子。常在我里面的，我也常在他里面，这人就多结果子；因为离了我，你们就不能做什么。人若不常在我里面，就像枝子丢在外面枯干，人拾起来，扔在火里烧了。你们若常在我里面，我的话也常在你们里面；凡你们所愿意的，祈求，就给你们成就。你们多结果子，我父就因此得荣耀，你们也就是我的门徒了。' },
  '2-2': { reference:'路加福音 4:18–21；以赛亚书 61:1–2', context:'新约引用旧约 · 和合本', text:'主的灵在我身上，因为他用膏膏我，叫我传福音给贫穷的人；差遣我报告：被掳的得释放，瞎眼的得看见，叫那受压制的得自由，报告神悦纳人的禧年。于是把书卷起来，交还执事，就坐下。会堂里的人都定睛看他。他就对他们说：“今天这经应验在你们耳中了。”\n\n主耶和华的灵在我身上；因为耶和华用膏膏我，叫我传好信息给谦卑的人，差遣我医好伤心的人，报告被掳的得释放，被囚的出监牢；报告耶和华的恩年，和我们神报仇的日子；安慰一切悲哀的人。' },
  '3-0': { reference:'以弗所书 2:8–10；雅各书 2:17–18', context:'神学整合 · 和合本', text:'你们得救是本乎恩，也因着信；这并不是出于自己，乃是神所赐的；也不是出于行为，免得有人自夸。我们原是他的工作，在基督耶稣里造成的，为要叫我们行善，就是神所预备叫我们行的。\n\n这样，信心若没有行为就是死的。必有人说：“你有信心，我有行为；你将你没有行为的信心指给我看，我便借着我的行为，将我的信心指给你看。”' },
  '3-1': { reference:'路加福音 10:30–37', context:'指定阅读经文 · 和合本', text:'耶稣回答说：“有一个人从耶路撒冷下耶利哥去，落在强盗手中。他们剥去他的衣裳，把他打个半死，就丢下他走了。偶然有一个祭司从这条路下来，看见他就从那边过去了。又有一个利未人来到这地方，看见他，也照样从那边过去了。惟有一个撒马利亚人行路来到那里，看见他就动了慈心，上前用油和酒倒在他的伤处，包裹好了，扶他骑上自己的牲口，带到店里去照应他。第二天拿出二钱银子来，交给店主说：‘你且照应他；此外所费用的，我回来必还你。’你想，这三个人哪一个是落在强盗手中的邻舍呢？”他说：“是怜悯他的。”耶稣说：“你去照样行吧。”' },
  '3-2': { reference:'提摩太后书 3:16–17', context:'指定阅读经文 · 和合本', text:'圣经都是神所默示的（或作“凡神所默示的圣经”），于教训、督责、使人归正、教导人学义都是有益的，叫属神的人得以完全，预备行各样的善事。' }
}

type PracticeTask = {
  id: string
  type: 'short' | 'fill' | 'select'
  title: string
  prompt: string
  placeholder?: string
  options?: string[]
  answer?: string
  reference: string
  explanation: string
}
const practiceTasks: Record<string, PracticeTask[]> = {
  '0-0': [
    { id:'a', type:'fill', title:'填空：追踪逻辑', prompt:'腓立比书 2:1–4 从共同领受的恩典，推进到彼此____，并且不单顾自己的事。', answer:'谦卑', reference:'谦卑', explanation:'保罗从共同在基督里的劝勉，推进到同心、谦卑与顾念别人。' },
    { id:'b', type:'short', title:'简答：解释指代', prompt:'请用自己的话说明：阅读一段经文时，为什么必须确认“他、他们、这事”等指代对象？', placeholder:'写出可能造成的误读，并举一个阅读步骤……', reference:'指代对象若找错，读者可能把行动者、对象或前文事件弄混，从而改变整段意思。应回看前后句，确认代词所指。', explanation:'重点不是术语，而是说明指代如何影响整段意思，并提出回看上下文的办法。' },
    { id:'c', type:'select', title:'判断：先看什么证据', prompt:'你要解释腓立比书 2:1–4 的中心思想，哪项做法最稳妥？', options:['只引用第 4 节作为整段主题','观察 1–4 节重复表达、连接关系和思想推进','先用自己的经历决定经文意思'], answer:'观察 1–4 节重复表达、连接关系和思想推进', reference:'先整体观察段落，再归纳中心。', explanation:'整段的主旨必须能够解释段落内各句之间的关系。' }
  ],
  '0-1': [
    { id:'a', type:'fill', title:'填空：段落边界', prompt:'判断段落边界时，要观察人物、场景、主题和论证是否发生____。', answer:'转换', reference:'转换', explanation:'段落边界通常由多项线索共同显示，不只看现代排版。' },
    { id:'b', type:'short', title:'实战：拟定标题', prompt:'为路加福音 15:1–7 写一个不超过 15 字的段落标题，并说明 1–2 节如何引出比喻。', placeholder:'标题：……；引言作用：……', reference:'标题应概括整段寻找并欢喜接纳失丧者的主题；1–2 节交代税吏和罪人亲近耶稣、法利赛人和文士议论的处境，构成比喻的回应背景。', explanation:'标题应覆盖整段；解释应把比喻与开头的场景、争议连接起来。' },
    { id:'c', type:'select', title:'判断：标题是否合格', prompt:'“耶稣寻找一只迷失的羊”作为路加福音 15:1–7 的标题，最需要补充考虑什么？', options:['它只描述比喻画面，还要涵盖耶稣回应批评、天上为罪人悔改欢喜的重点','标题必须逐字复制第 4 节','标题不能出现耶稣'], answer:'它只描述比喻画面，还要涵盖耶稣回应批评、天上为罪人悔改欢喜的重点', reference:'标题要概括整段，不只是其中一个画面。', explanation:'比喻的叙事细节服务于耶稣对当时批评的回应。' }
  ],
  '0-2': [
    { id:'a', type:'fill', title:'填空：因果关系', prompt:'以弗所书 2:8–9 强调救恩本乎____，不是出于行为。', answer:'恩', reference:'恩', explanation:'经文强调救恩是恩典，不是人可以夸口的行为功劳。' },
    { id:'b', type:'short', title:'实战：画出论证链', prompt:'用“因为／所以／为要”三个连接词，概括以弗所书 2:8–10 的论证关系。', placeholder:'因为……所以……为要……', reference:'因为救恩本乎恩、借着信，不是出于行为；所以人不能夸口；蒙恩的人在基督里被造，为要行善。', explanation:'要同时保留 8–9 节的恩典根基，以及第 10 节行善的目的，不能把行为说成赚取救恩的条件。' },
    { id:'c', type:'select', title:'判断：区分根基与结果', prompt:'在以弗所书 2:8–10 中，善行最适合被理解为：', options:['获得救恩的交换条件','神在基督里拯救并更新人的结果与目的','与信仰毫无关系的附加项目'], answer:'神在基督里拯救并更新人的结果与目的', reference:'善行不是救恩的根基，而是蒙恩生命的目的与果子。', explanation:'第 10 节承接 8–9 节，不能割裂阅读。' }
  ],
  '1-0': [
    { id:'a', type:'fill', title:'填空：文体辨认', prompt:'启示文学常使用象征、异象和旧约____来表达信息。', answer:'意象', reference:'意象', explanation:'解释启示文学时要留意其象征表达及圣经内部的意象关联。' },
    { id:'b', type:'short', title:'实战：选择阅读方法', prompt:'比较诗篇 23 篇与罗马书 8:1–4：各自主要是什么文体表达？阅读方法应有什么不同？', placeholder:'诗篇 23：……；罗马书 8:……', reference:'诗篇 23 是诗歌，以牧人等意象表达信靠与引导；罗马书 8:1–4 是书信论证，需观察论点、因果和在基督里的新生命。', explanation:'说明文体差异如何改变观察重点，而不只是给文体贴标签。' },
    { id:'c', type:'select', title:'判断：避免文体误读', prompt:'读启示录中的异象时，哪种做法更可靠？', options:['把每个图像直接对应现代新闻','先查上下文、旧约背景和象征在全书中的作用','完全忽略象征，只按字面新闻报道理解'], answer:'先查上下文、旧约背景和象征在全书中的作用', reference:'先让经文和圣经内部的意象解释经文。', explanation:'文体意识能避免把异象简单新闻化或任意寓意化。' }
  ],
  '1-1': [
    { id:'a', type:'fill', title:'填空：平行句', prompt:'诗歌中的反义平行，常借两行之间的____来突出思想。', answer:'对比', reference:'对比', explanation:'反义平行通过对照强化表达。' },
    { id:'b', type:'short', title:'实战：分辨经文与推想', prompt:'阅读诗篇 1:1–3，写出一个经文明说的“树”的特征，以及一个不应擅自加入的推论。', placeholder:'经文明说：……；不应擅自推论：……', reference:'经文明说树栽在溪水旁、按时结果子、叶子不枯干；不应将树的每个生物细节都强行解释为独立教义。', explanation:'练习把文本证据与个人联想分开。' },
    { id:'c', type:'select', title:'判断：比喻解释边界', prompt:'解释“义人像一棵树”时，最重要的限制是：', options:['把树的每个细节都转成教义','根据诗篇上下文判断比喻强调的相似点','认为比喻没有真实意义'], answer:'根据诗篇上下文判断比喻强调的相似点', reference:'比喻要按上下文确定重点。', explanation:'不要把比喻无限细节化，也不要抹去它真实的表达功能。' }
  ],
  '1-2': [
    { id:'a', type:'fill', title:'填空：拆解句子', prompt:'读长句时，先找主语、谓语和宾语，再辨认修饰、条件、原因和____。', answer:'结果', reference:'结果', explanation:'句法关系帮助读者听清整句话的逻辑。' },
    { id:'b', type:'short', title:'实战：现代汉语复述', prompt:'阅读希伯来书 6:4–6，先不解释整段神学争议。请描述你会怎样划分句子主干、条件表达和结果。', placeholder:'主干：……；条件或修饰：……；结果：……', reference:'应辨认“论到……的人”“若……就……”等结构，注意分词修饰、条件关系和后续结果，并避免在句法尚未理清前直接下结论。', explanation:'本题考查句法观察过程，不要求在本课解决整段神学争议。' },
    { id:'c', type:'select', title:'判断：关键词的作用', prompt:'遇到“故此、然而、惟独”等词语，首先应当：', options:['确认它在句子中的逻辑作用','只背词典释义','忽略它们直接读下一节'], answer:'确认它在句子中的逻辑作用', reference:'先确认连接词在句中的作用。', explanation:'这些词常标记转折、推论、限定等逻辑关系。' }
  ],
  '2-0': [
    { id:'a', type:'fill', title:'填空：证据层级', prompt:'背景研究要区分经文明说、可靠历史资料和仍不确定的____。', answer:'推论', reference:'推论', explanation:'推论不能被表述成经文明确陈述的事实。' },
    { id:'b', type:'short', title:'实战：建立背景档案', prompt:'以腓立比书为例，列出你要调查的四项背景问题，并说明你会如何标记资料可信度。', placeholder:'作者／读者／处境／目的……', reference:'可调查作者、收信对象、写作处境、书信目的；分别标记经文直接信息、可靠历史资料和仍有争议的推断。', explanation:'好的背景档案不仅收集信息，也标明证据来源和确定程度。' },
    { id:'c', type:'select', title:'判断：资料使用', prompt:'某背景资料很有趣，但无法解释当前段落。你应该：', options:['仍然把它作为本段中心','暂时搁置，优先解释与文本直接相关的资料','把它写成经文明确说过的事实'], answer:'暂时搁置，优先解释与文本直接相关的资料', reference:'背景资料必须服务于经文解释。', explanation:'资料丰富不等于解释准确，相关性和证据质量更重要。' }
  ],
  '2-1': [
    { id:'a', type:'fill', title:'填空：词义判断', prompt:'词典提供词义的可能性，具体的____决定本处含义。', answer:'语境', reference:'语境', explanation:'上下文、搭配、句法和作者用法共同限定词义。' },
    { id:'b', type:'short', title:'实战：研究重复词', prompt:'约翰福音 15:1–8 中“常在”反复出现。请写出你会观察的两个上下文线索，以及它们怎样帮助确定词义。', placeholder:'线索一：……；线索二：……', reference:'可观察命令与应许的关系、枝子与葡萄树的比喻、结果子与离开基督的对照，从而理解“常在”与持续连结、门徒生命及结果子的关系。', explanation:'不能只查词典，要让重复用法和段落论证彼此解释。' },
    { id:'c', type:'select', title:'判断：原文工具', prompt:'一个原文字词有多个词义，最稳妥的选择是：', options:['把所有词义都放进解释','选最少见的词义以显得深入','结合上下文、搭配和句法判断'], answer:'结合上下文、搭配和句法判断', reference:'词义必须由语境限定。', explanation:'原文工具是辅助，不是脱离上下文的捷径。' }
  ],
  '2-2': [
    { id:'a', type:'fill', title:'填空：互文阅读', prompt:'研究新约引用旧约时，先回到旧约出处，阅读原段落及其____。', answer:'上下文', reference:'上下文', explanation:'旧约原处境是理解新约引用的重要基础。' },
    { id:'b', type:'short', title:'实战：比较引用', prompt:'比较路加福音 4:16–21 与以赛亚书 61:1–2：请列出一项连续之处和一项需要进一步研究的差异。', placeholder:'连续之处：……；需要研究的差异：……', reference:'两处都涉及受膏者、传好信息、释放被掳等盼望；路加记载耶稣宣告经文今日应验，且引用范围与以赛亚文本的完整段落存在值得观察的差异。', explanation:'先准确指出文本现象，再谨慎讨论作者为何这样引用。' },
    { id:'c', type:'select', title:'判断：引用的第一步', prompt:'看到新约引用旧约，第一步最适合做什么？', options:['只看新约经节，不读旧约','回到旧约原段落，理解其历史和文学上下文','先把它套入当代新闻'], answer:'回到旧约原段落，理解其历史和文学上下文', reference:'先读旧约原处境，再看新约如何使用。', explanation:'这能避免断章取义，也帮助看见救赎历史中的发展。' }
  ],
  '3-0': [
    { id:'a', type:'fill', title:'填空：神学方法', prompt:'圣经神学追踪启示在历史中的____；系统神学综合全本圣经的教义教导。', answer:'展开', reference:'展开', explanation:'两者关注角度不同，却能彼此帮助。' },
    { id:'b', type:'short', title:'实战：并读两段经文', prompt:'比较以弗所书 2:8–10 与雅各书 2:14–26。分别写出两段在回应什么问题，再说明如何避免让一段取消另一段。', placeholder:'以弗所书关注：……；雅各书关注：……；整合：……', reference:'以弗所书强调救恩不是靠行为赚取；雅各书反对没有行为、没有实际表现的空洞信心。应先分别读清论题，再综合理解信心与行为的关系。', explanation:'不要只用一句口号抹平两段的论证重点。' },
    { id:'c', type:'select', title:'判断：神学整合', prompt:'两段经文看起来有张力时，首先应该：', options:['删去其中一段的意义','分别确认语境、对象和论题，再寻求整合','只保留自己最熟悉的解释'], answer:'分别确认语境、对象和论题，再寻求整合', reference:'先正确解释局部，再进行整本圣经的整合。', explanation:'神学整合不能代替具体释经。' }
  ],
  '3-1': [
    { id:'a', type:'fill', title:'填空：应用路径', prompt:'从经文走向今天，先确认原意，再提炼跨时代的____，最后考虑今日处境。', answer:'原则', reference:'原则', explanation:'应用应当从经文原意生长出来。' },
    { id:'b', type:'short', title:'实战：应用桥梁', prompt:'阅读路加福音 10:25–37。分别写出当时听众面对的挑战、段落揭示的邻舍原则，以及今天一个具体应用。', placeholder:'当时挑战：……；原则：……；今天应用：……', reference:'耶稣挑战听众对“谁是我的邻舍”的边界设定；邻舍是以怜悯行动接近有需要的人；今日应用应具体表现为跨越身份边界的怜悯行动，而非泛泛说“要做好人”。', explanation:'应用需要经过原意和原则的桥梁，不能只写个人联想。' },
    { id:'c', type:'select', title:'判断：福音应用', prompt:'合乎福音的应用应当：', options:['只给出道德命令，不提神的作为','从经文原意出发，留意神的作为、基督救赎和信徒回应','只讲个人感受'], answer:'从经文原意出发，留意神的作为、基督救赎和信徒回应', reference:'福音应用不是脱离救赎的道德口号。', explanation:'应用既认真对待经文命令，也要放在神恩典的作为中理解。' }
  ],
  '3-2': [
    { id:'a', type:'fill', title:'填空：释经摘要', prompt:'一份可靠的释经摘要，每个重要判断都应有具体的经文____。', answer:'证据', reference:'证据', explanation:'读者应能沿着证据理解结论如何得出。' },
    { id:'b', type:'short', title:'实战：写作提纲', prompt:'选一段 5–10 节经文，为 300–500 字释经摘要拟定四个小标题，并指出至少三处要引用的文本证据。', placeholder:'一、段落主旨……\n二、结构观察……\n三、神学意义……\n四、应用……', reference:'提纲可包括段落主旨、上下文与结构、关键词或背景、神学意义和应用；证据应标明具体节数，并注明仍不确定的问题。', explanation:'评分重点是结构清楚、证据具体、推论边界诚实，而不是术语数量。' },
    { id:'c', type:'select', title:'判断：表达质量', prompt:'释经摘要中遇到学界或教会传统存在争议的问题，最恰当的写法是：', options:['隐藏争议，写成没有疑问的事实','说明主要观点与证据，并标明自己的判断及其限度','只列出个人结论，不提供证据'], answer:'说明主要观点与证据，并标明自己的判断及其限度', reference:'有争议处应谨慎表述，清楚区分事实、解释和判断。', explanation:'严谨不等于假装没有争议，而是诚实说明证据和解释边界。' }
  ]
}

type LessonQuiz = {
  question: string
  options: string[]
  answer: number
  explanation: string
}

const lessonQuizzes: Record<string, LessonQuiz> = {
  '0-0': { question: '读腓立比书 2:1–4 时，最稳妥的第一步是什么？', options: ['先挑出最喜欢的一节作为主题', '观察连接词、重复表达，并读完整段落', '先查每个词的希腊文词根', '直接把经文应用到某个具体的人身上'], answer: 1, explanation: '先观察段落整体与文本线索，再解释单句；原文工具不能取代上下文阅读。' },
  '0-1': { question: '判断一个段落是否结束，哪项证据最有帮助？', options: ['页面刚好换页', '现代译本出现了小标题', '人物、场景或主题发生转换，且前一论述已完成', '这一节刚好是熟悉的金句'], answer: 2, explanation: '段落边界应综合主题、场景、说话对象和论证完整度判断；排版标题只能作为参考。' },
  '0-2': { question: '在以弗所书 2:8–10 中，第 10 节与前文最适合怎样理解？', options: ['行为是赚取救恩的条件', '行为与恩典完全无关', '善行是神在基督里拯救并更新人的结果与目的', '第 10 节开启了一个毫无关联的新主题'], answer: 2, explanation: '8–9 节强调救恩本乎恩、借着信，不出于行为；10 节说明蒙恩的人在基督里被造，为要行善。' },
  '1-0': { question: '为什么解释启示文学时要特别留意文体？', options: ['因为其中每个图像都对应一条现代新闻', '因为象征、异象和旧约意象需要按文学语境解释', '因为启示文学不需要上下文', '因为它只表达作者个人情绪'], answer: 1, explanation: '文体影响表达方式。启示文学使用象征和异象，应先查考段落及圣经内部的意象脉络。' },
  '1-1': { question: '解释诗篇 1:1–3 的“像一棵树”，最重要的限制是什么？', options: ['把树的每个生物特征都变成教义', '只查树木百科全书', '根据诗篇上下文判断比喻强调的相似点', '认为比喻没有真实意义'], answer: 2, explanation: '比喻通常强调特定相似点。这里要观察栽在溪水旁、按时结果子等如何描绘义人的生命状态。' },
  '1-2': { question: '遇到和合本长句读不懂，哪种方法最合理？', options: ['只背每个生僻词的词典释义', '先找主谓宾，再辨认修饰、条件、原因和结果', '跳过整段，只读小标题', '立即用自己的观点替换原句'], answer: 1, explanation: '先拆解句法关系，再用现代汉语复述，有助于理解而不取代经文。' },
  '2-0': { question: '使用历史背景资料时，以下哪种做法最严谨？', options: ['把所有背景推测当作经文明说', '背景知识越多，解释就一定越准确', '区分经文明说、可靠历史资料与仍不确定的推论', '用背景资料取代经文上下文'], answer: 2, explanation: '释经需要标明证据层级。合理推论不能冒充经文本身明确陈述的事实。' },
  '2-1': { question: '一个希腊文或希伯来文词有多个词义时，如何判断它在本节的意思？', options: ['把词典列出的所有意思都放进去', '只选择最神秘的意思', '结合上下文、搭配、句法和作者用法判断', '完全忽略句子结构'], answer: 2, explanation: '词义由具体语境限定。词典提供可能性，不能代替对当前句子的分析。' },
  '2-2': { question: '研究路加福音 4:16–21 对以赛亚书的引用，第一步应当做什么？', options: ['只看网络上的一句解释', '回到以赛亚书原段落及其上下文', '先把经文套进今天的政治事件', '只比较两个译本的标点'], answer: 1, explanation: '先理解旧约原处境，再观察路加如何引用和呈现应验，才能看清互文关系。' },
  '3-0': { question: '圣经神学与系统神学的关系，哪项表述正确？', options: ['两者完全相同', '圣经神学追踪启示在历史中的展开，系统神学综合全本圣经的教义教导', '系统神学可以跳过经文原意', '圣经神学只研究旧约'], answer: 1, explanation: '两者关注角度不同、彼此帮助；都不能用教义标签取代具体经文的解释。' },
  '3-1': { question: '从经文走向今天的应用，最合理的路径是什么？', options: ['先想到一个生活建议，再找经文支持', '只重复当时文化细节', '先确认原意，再找跨时代原则并考虑今日处境', '把经文变成不带福音的道德口号'], answer: 2, explanation: '应用应从经文原意与中心原则生长出来，同时考虑原处境和今日处境的异同。' },
  '3-2': { question: '一份有证据的释经摘要，最重要的质量标准是什么？', options: ['使用尽可能多的神学术语', '结论能由清楚的经文证据支持，并诚实标出不确定处', '只写个人感受', '不需要说明上下文'], answer: 1, explanation: '释经表达要让读者看见论点如何从文本证据得出；不确定之处应明确标注。' }
}


type ExamQuestion = { question: string; options: string[]; answer: number; explanation: string }
const unitExams: ExamQuestion[][] = [
  [
    { question: '一段经文的主旨应当怎样确定？', options: ['选最熟悉的一节', '综合段落结构、重复词和论证推进', '先决定应用再找证据', '只看现代小标题'], answer: 1, explanation: '主旨应覆盖整段，并能解释文本中的主要线索。' },
    { question: '“所以”在书信论证中通常提示什么？', options: ['新的作者', '结论或行动回应', '时间地点变化', '诗歌平行句'], answer: 1, explanation: '“所以”常把前面的事实或理由连接到结论、劝勉。' },
    { question: '如果一个段落标题只能概括其中一节，最可能说明什么？', options: ['标题一定正确', '还没有充分观察整段', '经文不需要分段', '每节经文都互不相关'], answer: 1, explanation: '段落标题应尽量覆盖整段的中心，而不是只抓住一句。' }
  ],
  [
    { question: '读启示文学中的象征，最可靠的起点是什么？', options: ['猜测现代事件', '查看上下文及圣经内部意象', '把所有细节逐一寓意化', '忽略文体'], answer: 1, explanation: '象征需要在文学语境和圣经内部脉络中解释。' },
    { question: '解释比喻时应当避免什么？', options: ['寻找主要相似点', '观察上下文', '把每个细节都无限延伸成教义', '比较段落主题'], answer: 2, explanation: '比喻通常强调特定相似点，不能任意扩展。' },
    { question: '和合本长句难懂时，第一步适合做什么？', options: ['直接跳过', '先拆句法和逻辑关系', '先写个人感受', '只查单个词典'], answer: 1, explanation: '先辨认主干、修饰、条件、原因和结果，再复述整句。' }
  ],
  [
    { question: '历史背景资料在释经中的作用是什么？', options: ['取代经文本身', '帮助照亮原始处境，但不能凌驾经文', '把推测变成事实', '只用于增加术语'], answer: 1, explanation: '背景是辅助证据，应区分经文明说、可靠资料和推论。' },
    { question: '一个原文词有多个词义，如何判断当前含义？', options: ['全部含义都放进去', '选择最少见的含义', '结合上下文、搭配和句法', '只看词根'], answer: 2, explanation: '词典列出可能性，具体语境决定本处含义。' },
    { question: '研究新约引用旧约，应该先做什么？', options: ['先套用今天的事件', '回到旧约引用原段落及上下文', '只看新约小标题', '只比较标点'], answer: 1, explanation: '先理解旧约原处境，再观察新约作者如何引用和应用。' }
  ],
  [
    { question: '圣经神学主要关注什么？', options: ['只整理主题词', '追踪启示在救赎历史中的展开', '取代释经', '只研究新约'], answer: 1, explanation: '圣经神学追踪圣经启示在历史中的发展与关联。' },
    { question: '从经文走向应用的正确次序是什么？', options: ['先想应用再找经文', '确认原意、提炼原则、考虑今日处境', '只复述古代文化', '只讲道德要求'], answer: 1, explanation: '应用应从文本原意生长出来，并谨慎处理处境差异。' },
    { question: '一份可靠的释经摘要必须具备什么？', options: ['大量术语', '清楚论点、具体经文证据及诚实的不确定性', '只有个人感受', '无需上下文'], answer: 1, explanation: '读者应能沿着文本证据理解结论如何得出。' }
  ]
]

const completionStorageKey = 'scripture-journey:training:completed'
const completionBackupFormat = 'scripture-journey:training-completion:v1'
const validCompletionKeys = new Set(modules.flatMap((module, moduleIndex) =>
  module.lessons.map((_, lessonIndex) => `${moduleIndex}-${lessonIndex}`)
))

function parseCompletionKeys(value: unknown): string[] {
  if (!Array.isArray(value) || !value.every(key => typeof key === 'string' && validCompletionKeys.has(key))) {
    throw new Error('Invalid course completion data')
  }
  return [...new Set(value)]
}

function readCourseCompletion() {
  const value = localStorage.getItem(completionStorageKey)
  return value === null ? [] : parseCompletionKeys(JSON.parse(value))
}

export default function InterpretationTrainingPage() {
  const [activeModule, setActiveModule] = useState(0)
  const [activeLesson, setActiveLesson] = useState(0)
  const [showLesson, setShowLesson] = useState(false)
  const [initialCompletion] = useState(() => {
    try { return { items: readCourseCompletion(), issue: '' } }
    catch { return { items: [], issue: '暂时无法读取此浏览器的完成记录。原有数据未被覆盖。' } }
  })
  const [completed, setCompleted] = useState(initialCompletion.items)
  const [completionMessage, setCompletionMessage] = useState(initialCompletion.issue)
  const [backupMessage, setBackupMessage] = useState('')
  const completionImport = useRef<HTMLInputElement>(null)
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>(() => {
    try { return JSON.parse(localStorage.getItem('scripture-journey:training:quiz-answers') || '{}') as Record<string, number> } catch { return {} }
  })
  const [quizSubmitted, setQuizSubmitted] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem('scripture-journey:training:quiz-submitted') || '[]') as string[] } catch { return [] }
  })

  const [practiceDrafts, setPracticeDrafts] = useState<Record<string, string>>(() => {
    try { return JSON.parse(localStorage.getItem('scripture-journey:training:practice-drafts') || '{}') as Record<string, string> } catch { return {} }
  })
  const [legacyPracticeSaved] = useState<string[]>(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('scripture-journey:training:practice-saved') || '[]')
      return Array.isArray(stored) ? stored.filter((key): key is string => typeof key === 'string') : []
    } catch { return [] }
  })
  const [savedPracticeVersions, setSavedPracticeVersions] = useState<Record<string, { text: string; savedAt: string }>>(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('scripture-journey:training:practice-versions') || '{}')
      return stored && typeof stored === 'object' && !Array.isArray(stored) ? stored : {}
    } catch { return {} }
  })
  const [practiceSaveError, setPracticeSaveError] = useState<{ key: string; message: string } | null>(null)
  const [draftStorageError, setDraftStorageError] = useState(false)
  const [reflectionNotes, setReflectionNotes] = useState<Record<string, string>>(() => {
    try { return JSON.parse(localStorage.getItem('scripture-journey:training:reflection-notes') || '{}') as Record<string, string> } catch { return {} }
  })
  const [errorNotebook, setErrorNotebook] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem('scripture-journey:training:error-notebook') || '[]') as string[] } catch { return [] }
  })
  const [examAnswers, setExamAnswers] = useState<Record<string, Record<number, number>>>(() => {
    try { return JSON.parse(localStorage.getItem('scripture-journey:training:exam-answers') || '{}') as Record<string, Record<number, number>> } catch { return {} }
  })
  const [examResults, setExamResults] = useState<Record<string, { score: number; submittedAt: string }>>(() => {
    try { return JSON.parse(localStorage.getItem('scripture-journey:training:exam-results') || '{}') as Record<string, { score: number; submittedAt: string }> } catch { return {} }
  })
  const [activeExam, setActiveExam] = useState<number | null>(null)

  const [taskAnswers, setTaskAnswers] = useState<Record<string, string>>(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('scripture-journey:training:task-answers') || '{}') as Record<string, string>
      const legacyOptions: Record<string, Record<string, string>> = {"0-0-c":{"文本观察 1–4 节重复表达、连接关系和思想推进":"观察 1–4 节重复表达、连接关系和思想推进"},"1-2-c":{"忽略它们直接通读下一节":"忽略它们直接读下一节"},"2-0-c":{"暂时搁置，优先语境解释与文本直接相关的资料":"暂时搁置，优先解释与文本直接相关的资料"},"2-1-c":{"把所有词义都放进语境解释":"把所有词义都放进解释"},"2-2-c":{"只看新约经节，不通读旧约":"只看新约经节，不读旧约"},"3-0-c":{"分别确认语境、对象和论题，再寻求神学综合":"分别确认语境、对象和论题，再寻求整合","只保留自己最熟悉的语境解释":"只保留自己最熟悉的解释"}}
      return Object.fromEntries(Object.entries(stored).map(([key, value]) => [key, legacyOptions[key]?.[value] ?? value]))
    } catch { return {} }
  })
  const [taskSubmitted, setTaskSubmitted] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem('scripture-journey:training:task-submitted') || '[]') as string[] } catch { return [] }
  })



  useEffect(() => {
    const syncCompletion = (event: StorageEvent) => {
      if (event.key !== completionStorageKey) return
      try { setCompleted(readCourseCompletion()) }
      catch { setCompletionMessage('暂时无法读取此浏览器的完成记录。原有数据未被覆盖。') }
    }
    window.addEventListener('storage', syncCompletion)
    return () => window.removeEventListener('storage', syncCompletion)
  }, [])
  useEffect(() => { localStorage.setItem('scripture-journey:training:quiz-answers', JSON.stringify(quizAnswers)) }, [quizAnswers])
  useEffect(() => { localStorage.setItem('scripture-journey:training:quiz-submitted', JSON.stringify(quizSubmitted)) }, [quizSubmitted])
  useEffect(() => {
    try {
      localStorage.setItem('scripture-journey:training:practice-drafts', JSON.stringify(practiceDrafts))
      setDraftStorageError(false)
    } catch { setDraftStorageError(true) }
  }, [practiceDrafts])
  useEffect(() => { localStorage.setItem('scripture-journey:training:reflection-notes', JSON.stringify(reflectionNotes)) }, [reflectionNotes])
  useEffect(() => { localStorage.setItem('scripture-journey:training:error-notebook', JSON.stringify(errorNotebook)) }, [errorNotebook])
  useEffect(() => { localStorage.setItem('scripture-journey:training:exam-answers', JSON.stringify(examAnswers)) }, [examAnswers])
  useEffect(() => { localStorage.setItem('scripture-journey:training:exam-results', JSON.stringify(examResults)) }, [examResults])
  useEffect(() => { localStorage.setItem('scripture-journey:training:task-answers', JSON.stringify(taskAnswers)) }, [taskAnswers])
  useEffect(() => { localStorage.setItem('scripture-journey:training:task-submitted', JSON.stringify(taskSubmitted)) }, [taskSubmitted])
  const currentModule = modules[activeModule]
  const currentLesson = currentModule.lessons[activeLesson]
  const lessonKey = `${activeModule}-${activeLesson}`
  const showStandalonePractice = !currentLesson.practiceCoveredInLab
  const currentPracticeDraft = practiceDrafts[lessonKey] || ''
  const savedPracticeVersion = savedPracticeVersions[lessonKey]
  const practiceIsSaved = Boolean(savedPracticeVersion && currentPracticeDraft.trim() && savedPracticeVersion.text === currentPracticeDraft)
  const practiceSavedCount = new Set([...legacyPracticeSaved, ...Object.keys(savedPracticeVersions)]).size
  const isComplete = completed.includes(lessonKey)
  const currentQuiz = lessonQuizzes[lessonKey]
  const quizWasSubmitted = quizSubmitted.includes(lessonKey)
  const quizIsCorrect = quizAnswers[lessonKey] === currentQuiz.answer

  const submitQuiz = () => {
    if (quizAnswers[lessonKey] === undefined) return
    setQuizSubmitted((items) => items.includes(lessonKey) ? items : [...items, lessonKey])
  }

  const savePractice = () => {
    if (!currentPracticeDraft.trim()) return
    const nextVersions = { ...savedPracticeVersions, [lessonKey]: { text: currentPracticeDraft, savedAt: new Date().toISOString() } }
    try {
      // Persist the draft and explicitly saved version before showing success.
      localStorage.setItem('scripture-journey:training:practice-drafts', JSON.stringify(practiceDrafts))
      localStorage.setItem('scripture-journey:training:practice-versions', JSON.stringify(nextVersions))
      setSavedPracticeVersions(nextVersions)
      setPracticeSaveError(null)
      setDraftStorageError(false)
    } catch {
      setPracticeSaveError({ key: lessonKey, message: '保存未成功：浏览器存储不可用或空间不足。请先复制保留答案，再重试。' })
    }
  }

  const toggleError = (key: string) => {
    setErrorNotebook((items) => items.includes(key) ? items.filter((item) => item !== key) : [...items, key])
  }

  const submitExam = (moduleIndex: number) => {
    const key = String(moduleIndex)
    const answers = examAnswers[key] || {}
    if (Object.keys(answers).length !== unitExams[moduleIndex].length) return
    const score = unitExams[moduleIndex].filter((question, index) => answers[index] === question.answer).length
    setExamResults((items) => ({ ...items, [key]: { score, submittedAt: new Date().toISOString() } }))
  }

  const totalExamAttempts = Object.keys(examResults).length
  const examCorrect = Object.values(examResults).reduce((sum, result) => sum + result.score, 0)
  const examQuestionCount = totalExamAttempts * 3
  const quizCorrect = quizSubmitted.filter((key) => {
    const [moduleIndex, lessonIndex] = key.split('-').map(Number)
    return quizAnswers[key] === lessonQuizzes[key]?.answer && Number.isFinite(moduleIndex) && Number.isFinite(lessonIndex)
  }).length
  const learningScore = Math.round((completed.length / 12 * 40) + (quizSubmitted.length ? quizCorrect / quizSubmitted.length * 30 : 0) + (totalExamAttempts ? examCorrect / examQuestionCount * 30 : 0))

  const selectModule = (index: number) => {
    setActiveModule(index)
    setActiveLesson(0)
    setShowLesson(false)
  }

  const toggleComplete = () => {
    try {
      const next = new Set(readCourseCompletion())
      if (isComplete) next.delete(lessonKey)
      else next.add(lessonKey)
      const items = [...next]
      localStorage.setItem(completionStorageKey, JSON.stringify(items))
      setCompleted(items)
      setCompletionMessage(isComplete ? '已取消标记，并保存到此浏览器。' : '完成记录已保存到此浏览器。')
    } catch {
      setCompletionMessage('保存失败，原记录未更改。请确认浏览器允许此网站保存数据。')
    }
  }

  const exportCompletion = () => {
    try {
      const items = readCourseCompletion()
      const file = new Blob([JSON.stringify({ format: completionBackupFormat, completed: items }, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(file)
      const link = document.createElement('a')
      link.href = url
      link.download = `scripture-journey-progress-${new Date().toISOString().slice(0, 10)}.json`
      document.body.append(link)
      link.click()
      link.remove()
      window.setTimeout(() => URL.revokeObjectURL(url), 1000)
      setBackupMessage(`已导出 ${items.length} 课的完成记录。`)
    } catch {
      setBackupMessage('导出失败，暂时无法读取此浏览器的完成记录。')
    }
  }

  const importCompletion = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0]
    event.currentTarget.value = ''
    if (!file) return

    let imported: string[]
    try {
      if (file.size > 64 * 1024) throw new Error('Unexpected backup size')
      const data: unknown = JSON.parse(await file.text())
      if (typeof data !== 'object' || data === null || !('format' in data) || data.format !== completionBackupFormat || !('completed' in data)) {
        throw new Error('Unexpected backup format')
      }
      imported = parseCompletionKeys(data.completed)
    } catch {
      setBackupMessage('不是有效的完成记录备份。现有进度未更改。')
      return
    }

    try {
      const existing = readCourseCompletion()
      const merged = [...new Set([...existing, ...imported])]
      localStorage.setItem(completionStorageKey, JSON.stringify(merged))
      setCompleted(merged)
      setCompletionMessage('')
      setBackupMessage(`导入成功，新增 ${merged.length - existing.length} 课，现有完成记录已保留。`)
    } catch {
      setBackupMessage('保存失败，现有进度未更改。请检查浏览器的网站数据设置。')
    }
  }

  return (
    <div className="training-page">
      <section className="training-hero">
        <div className="container">
          <Link to="/" className="training-back"><ArrowLeft size={15} /> 返回首页</Link>
          <div className="training-kicker"><GraduationCap size={16} /> SCRIPTURE JOURNEY · DIGITAL SEMINARY</div>
          <h1>圣经语言、文学与释经方法</h1>
          <p className="training-lead">本课程围绕圣经文本的语言特征、文学体裁与释经原则展开，依次训练文本观察、语境分析、历史背景考察、正典关联、神学综合及当代应用等基本能力。</p>
          <div className="training-meta">
            <span><BookOpen size={15} /> 4 个单元 · 12 课</span>
            <span><Clock3 size={15} /> 每课约 20–35 分钟</span>
            <span><PenLine size={15} /> 文本研读、结构分析、方法训练与学习评估</span>
          </div>
        </div>
      </section>

      <section className="training-intro">
        <div className="container training-intro-grid">
          <div>
            <span className="training-overline">LEARNING PATH</span>
            <h2>训练目标</h2>
            <p>本课程旨在帮助学习者在既有圣经阅读与属灵操练的基础上，系统建立圣经语言、文学与释经方法方面的基础知识。课程不以重新学习圣经基础内容为主要目标，也不以学术理论取代信仰实践，而是通过对文本语言、文学体裁、历史文化背景及释经原则的研习，提升对经文语境、文本结构与核心信息的理解能力。学习者将循序掌握文本观察、语境分析、释经论证与神学综合等基本方法，并在尊重经文原意的前提下，建立具体经文与整本圣经信息之间的联系。</p>
          </div>
          <div className="training-principles">
            <div><strong>01</strong><span>先观察，再解释</span></div>
            <div><strong>02</strong><span>先读上下文，再查资料</span></div>
            <div><strong>03</strong><span>结论必须有经文证据</span></div>
            <div><strong>04</strong><span>从原意走向神学与应用</span></div>
          </div>
        </div>
      </section>

      <section className="training-curriculum">
        <div className="container">
          <div className="training-section-heading">
            <div><span className="training-overline">THE CURRICULUM</span><h2>课程路径</h2></div>
            <span>{completed.length} / 12 课已完成</span>
          </div>
          <div className="training-progress"><span style={{ width: `${completed.length / 12 * 100}%` }} /></div>
          <div className="training-layout">
            <aside className="training-module-list" aria-label="课程单元">
              {modules.map((module, index) => (
                <button key={module.number} className={activeModule === index ? 'training-module active' : 'training-module'} onClick={() => selectModule(index)}>
                  <span className="module-number">{module.number}</span>
                  <span className="module-copy"><strong>{module.title}</strong><small>{module.subtitle}</small><em>{module.lessons.filter((_, lessonIndex) => completed.includes(`${index}-${lessonIndex}`)).length} / {module.lessons.length} 课完成</em></span>
                  <ArrowRight size={16} />
                </button>
              ))}
            </aside>

            <div className="training-module-detail">
              <span className="training-overline">MODULE {currentModule.number}</span>
              <h3>{currentModule.title}</h3>
              <p className="module-description">{currentModule.description}</p>
              <div className="training-lesson-list">
                {currentModule.lessons.map((lesson, index) => (
                  <button key={lesson.title} className={activeLesson === index && showLesson ? 'training-lesson selected' : 'training-lesson'} onClick={() => { setActiveLesson(index); setShowLesson(true) }}>
                    <span className="lesson-index">{String(index + 1).padStart(2, '0')}</span>
                    <span className="lesson-copy"><strong>{lesson.title}</strong><small>{lesson.focus} · {lesson.time}</small></span>
                    {completed.includes(`${activeModule}-${index}`) ? <CheckCircle2 size={18} className="lesson-check" /> : <ArrowRight size={17} />}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {showLesson && (
            <article className="training-lesson-panel">
              <div className="lesson-panel-heading">
                <div><span className="training-overline">LESSON {currentModule.number}.{String(activeLesson + 1).padStart(2, '0')}</span><h3>{currentLesson.title}</h3></div>
                <button className="lesson-close" onClick={() => setShowLesson(false)}><ChevronDown size={17} /> 收起本课内容</button>
              </div>
              <div className="lesson-objective"><Lightbulb size={19} /><div><strong>学习目标</strong><p>{currentLesson.objective}</p></div></div>
              <section className="lesson-scripture" aria-label="本课和合本经文">
                <div className="lesson-scripture-heading"><BookOpen size={17}/><div><span>READ THE SCRIPTURE · 和合本</span><strong>{lessonScriptures[lessonKey].reference}</strong></div></div>
                <p>{lessonScriptures[lessonKey].text}</p>
                <small>{lessonScriptures[lessonKey].context} · 建议先通读经文，再进行文本观察与释经练习。</small>
              </section>
              <div className="lesson-content">
                {currentLesson.content.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
              </div>
              {showStandalonePractice && <div className="lesson-practice"><span>课后练习</span><p>{currentLesson.practice}</p></div>}
              <section className="lesson-quiz" aria-labelledby="lesson-quiz-title">
                <div className="lesson-quiz-heading"><span>随堂测验</span><small>单项选择 · 检验本课核心知识与方法</small></div>
                <h4 id="lesson-quiz-title">{currentQuiz.question}</h4>
                <div className="lesson-quiz-options">
                  {currentQuiz.options.map((option, index) => (
                    <label key={option} className={quizWasSubmitted && index === currentQuiz.answer ? 'quiz-option correct' : quizWasSubmitted && quizAnswers[lessonKey] === index ? 'quiz-option incorrect' : quizAnswers[lessonKey] === index ? 'quiz-option chosen' : 'quiz-option'}>
                      <input type="radio" name={lessonKey} value={index} checked={quizAnswers[lessonKey] === index} disabled={quizWasSubmitted} onChange={() => setQuizAnswers((answers) => ({ ...answers, [lessonKey]: index }))} />
                      <span>{String.fromCharCode(65 + index)}.</span>{option}
                    </label>
                  ))}
                </div>
                {!quizWasSubmitted ? (
                  <button className="quiz-submit" onClick={submitQuiz} disabled={quizAnswers[lessonKey] === undefined}>提交答案</button>
                ) : (
                  <div className={quizIsCorrect ? 'quiz-feedback correct' : 'quiz-feedback incorrect'}>
                    <strong>{quizIsCorrect ? '回答正确' : '请重新核对相关概念'}</strong>
                    <p>{currentQuiz.explanation}</p>
                    {!quizIsCorrect && <button onClick={() => toggleError(lessonKey)}>{errorNotebook.includes(lessonKey) ? '已加入复习本 · 移除' : '加入错题复习本'}</button>}
                    <button onClick={() => setQuizSubmitted((items) => items.filter((item) => item !== lessonKey))}>重新作答</button>
                  </div>
                )}
              </section>

              <section className="lesson-practice-lab">
                <div className="practice-lab-heading">
                  <div><span className="training-overline">FIELD PRACTICE · APPLY</span><h4>本课综合练习</h4><p>每课设置多种题型，包括概念填空、文本观察、简答分析及释经情境判断，以评估概念理解、证据辨识与方法运用能力。全课程共设 36 道练习。</p></div>
                  <span className="practice-count">{practiceTasks[lessonKey].filter(task => taskSubmitted.includes(`${lessonKey}-${task.id}`)).length} / 3 已完成</span>
                </div>
                <div className="practice-task-list">
                  {practiceTasks[lessonKey].map((task, taskIndex) => {
                    const taskKey = `${lessonKey}-${task.id}`
                    const submitted = taskSubmitted.includes(taskKey)
                    const value = taskAnswers[taskKey] || ''
                    const isCorrect = task.type === 'short' ? null : value.trim().toLowerCase().replace(/[。！？\s]/g, '') === (task.answer || '').toLowerCase().replace(/[。！？\s]/g, '')
                    return <article className="practice-task" key={task.id}>
                      <div className="practice-task-top"><span>练习 {taskIndex + 1} · {task.type === 'fill' ? '填空题' : task.type === 'short' ? '简答题' : '情境判断'}</span><span>{submitted ? '已提交' : '尚未提交'}</span></div>
                      <h5>{task.title}</h5>
                      <p>{task.prompt}</p>
                      {task.type === 'select' ? <div className="practice-select-options">{task.options?.map(option => <label key={option} className={value === option ? 'practice-select-option selected' : 'practice-select-option'}><input type="radio" name={taskKey} value={option} checked={value === option} disabled={submitted} onChange={() => setTaskAnswers(items => ({...items, [taskKey]: option}))}/>{option}</label>)}</div> :
                        <input className="practice-task-input" value={value} disabled={submitted} placeholder={task.placeholder || '请输入答案'} onChange={event => setTaskAnswers(items => ({...items, [taskKey]: event.target.value}))} />}
                      {!submitted ? <button className="practice-task-submit" disabled={!value.trim()} onClick={() => setTaskSubmitted(items => [...items, taskKey])}>提交答案</button> :
                        <div className={isCorrect === null ? 'practice-task-feedback open' : isCorrect ? 'practice-task-feedback good' : 'practice-task-feedback review'}>
                          <strong>{isCorrect === null ? '参考分析' : isCorrect ? '回答正确' : '建议复核'}</strong>
                          <p><b>参考答案：</b>{task.reference}</p><p>{task.explanation}</p>
                        </div>}
                    </article>
                  })}
                </div>
              </section>
              <div className="lesson-reflection"><span>学习反思</span><p>{currentLesson.reflection}</p></div>
              <div className="lesson-actions">
                <button className={isComplete ? 'lesson-complete done' : 'lesson-complete'} onClick={toggleComplete}>{isComplete ? <CheckCircle2 size={17} /> : <BookOpen size={17} />}{isComplete ? '已完成' : '标记课程完成'}</button>
                <button className="lesson-next" onClick={() => { if (activeLesson < currentModule.lessons.length - 1) setActiveLesson(activeLesson + 1); else if (activeModule < modules.length - 1) { setActiveModule(activeModule + 1); setActiveLesson(0) } else setShowLesson(false) }}>下一课 <ArrowRight size={16} /></button>
              </div>
              {completionMessage && <p className="autosave-note" role="status">{completionMessage}</p>}
            </article>
          )}

          <section className="training-workbench">
            <div className="workbench-heading">
              <div><span className="training-overline">YOUR STUDY RECORD</span><h2>学习档案</h2><p>课程进度、练习草稿及复习记录保存在当前浏览器。</p></div>
              <div className="learning-score"><strong>{learningScore}</strong><span>综合学习得分 / 100</span></div>
            </div>
            <div className="learning-stats">
              <div><strong>{completed.length}<small>/12</small></strong><span>已完成课程</span></div>
              <div><strong>{practiceSavedCount}</strong><span>已保存释经练习</span></div>
              <div><strong>{quizCorrect}<small>/{quizSubmitted.length}</small></strong><span>随堂测验答对</span></div>
              <div><strong>{totalExamAttempts}<small>/4</small></strong><span>已完成单元考试</span></div>
            </div>
            <div className="workbench-card" style={{ marginBottom: '18px' }}>
              <div className="practice-footer" style={{ flexWrap: 'wrap', justifyContent: 'flex-start', gap: '8px' }}>
                <button type="button" onClick={exportCompletion}>导出完成记录</button>
                <button type="button" onClick={() => completionImport.current?.click()}>导入完成记录</button>
                <input ref={completionImport} type="file" accept=".json,application/json" hidden onChange={importCompletion} />
              </div>
              <p className="workbench-hint">换网址、浏览器或设备前，可先导出再导入。导入只合并已完成课程，不覆盖现有记录，不包含答题内容。</p>
              <p className="autosave-note" role="status">{backupMessage || initialCompletion.issue}</p>
            </div>
            <div className="workbench-columns" style={showStandalonePractice ? undefined : { gridTemplateColumns: 'minmax(0, 1fr)' }}>
              {showStandalonePractice && (
                <div className="workbench-card">
                  <div className="workbench-card-title"><PenLine size={18}/><div><strong>释经分析写作</strong><small>LESSON {currentModule.number}.{String(activeLesson + 1).padStart(2, '0')}</small></div></div>
                  <p className="workbench-prompt">{currentLesson.practice}</p>
                  <label className="practice-label" htmlFor="practice-answer">文本观察与释经分析</label>
                  <textarea id="practice-answer" value={currentPracticeDraft} onChange={(event) => {
                    const value = event.target.value
                    setPracticeDrafts((items) => ({ ...items, [lessonKey]: value }))
                    setPracticeSaveError(null)
                  }} placeholder="请记录段落结构、文本证据、解释过程及尚待查证的问题。" rows={7}/>
                  <div className="practice-footer">
                    <span>{currentPracticeDraft.trim().length} 字符 · {draftStorageError ? '草稿自动保存失败' : '草稿自动保存'}</span>
                    <button type="button" onClick={savePractice} disabled={!currentPracticeDraft.trim()} style={practiceIsSaved ? { background: '#526649', display: 'inline-flex', alignItems: 'center', gap: '6px' } : undefined}>
                      {practiceIsSaved && <CheckCircle2 size={14} />}{practiceIsSaved ? '已保存' : '保存练习'}
                    </button>
                  </div>
                  <div role="status" aria-live="polite" style={{ marginTop: '10px', minHeight: '1.5em', fontSize: '12px', lineHeight: 1.7, color: practiceIsSaved && practiceSaveError?.key !== lessonKey ? '#526649' : '#85613b' }}>
                    {practiceSaveError?.key === lessonKey ? practiceSaveError.message :
                      practiceIsSaved ? `练习已保存 · ${new Date(savedPracticeVersion.savedAt).toLocaleString('zh-CN', { hour12: false })} · 刷新后可继续查看` :
                      savedPracticeVersion ? '内容已修改，点击「保存练习」确认最新版本。' :
                      legacyPracticeSaved.includes(lessonKey) ? '本课曾保存，点击「保存练习」确认当前版本。' :
                      currentPracticeDraft.trim() ? '草稿尚未正式保存。' : ''}
                  </div>
                  <details key={lessonKey} className="practice-task-feedback open" style={{ padding: '16px', marginTop: '18px' }}>
                    <summary style={{ cursor: 'pointer', fontWeight: 700, fontSize: '14px' }}>查看参考答案与解析</summary>
                    <p style={{ fontSize: '13px' }}>建议独立完成写作后再查看。以下为示范分析，并非唯一正确的表述。</p>
                    <h4 style={{ margin: '16px 0 8px', fontSize: '14px' }}>参考答案</h4>
                    <p style={{ whiteSpace: 'pre-line', fontSize: '14px', lineHeight: 1.9 }}>{writingReferences[lessonKey].answer}</p>
                    <h4 style={{ margin: '16px 0 8px', fontSize: '14px' }}>经文依据与自查要点</h4>
                    <ul style={{ margin: '0', paddingLeft: '1.4em', fontSize: '13px', lineHeight: 1.9 }}>
                      {writingReferences[lessonKey].points.map(point => <li key={point}>{point}</li>)}
                    </ul>
                    <p style={{ fontSize: '12px' }}>请依据经文核对自己的论证。本功能提供参考分析，不作自动评分。</p>
                  </details>
                </div>
              )}
              <div className="workbench-card">
                <div className="workbench-card-title"><BookOpen size={18}/><div><strong>错题与学习记录</strong><small>REVIEW NOTEBOOK</small></div></div>
                <p className="workbench-hint">可将答错题目加入复习清单，并记录本课尚待澄清的问题及后续查考事项。</p>
                {errorNotebook.length ? <div className="error-list">{errorNotebook.map((key) => {
                  const q = lessonQuizzes[key]
                  return q ? <div className="error-item" key={key}><span>{modules[Number(key.split('-')[0])]?.lessons[Number(key.split('-')[1])]?.title}</span><p>{q.question}</p><button onClick={() => toggleError(key)}>移出复习本</button></div> : null
                })}</div> : <div className="empty-notebook">当前尚无待复习题目。测验作答后，可将需要进一步理解的题目加入此处。</div>}
                <label className="practice-label" htmlFor="reflection-note">学习问题与反思记录</label>
                <textarea id="reflection-note" rows={4} value={reflectionNotes[lessonKey] || ''} onChange={(event) => setReflectionNotes((items) => ({ ...items, [lessonKey]: event.target.value }))} placeholder="记录尚待解决的问题，或列出后续需要查考的经文与资料。"/>
                <span className="autosave-note">反思记录自动保存在当前浏览器</span>
              </div>
            </div>
            <div className="unit-exams">
              <div className="unit-exams-heading"><div><span className="training-overline">UNIT ASSESSMENT</span><h3>单元综合评估</h3><p>每个单元设有三道综合评估题，重点考查释经原则的理解程度及其在新文本情境中的迁移运用能力。</p></div><span className="exam-progress">{totalExamAttempts} / 4 已完成</span></div>
              <div className="exam-tabs">{unitExams.map((_, index) => <button key={index} className={activeExam === index ? 'exam-tab active' : 'exam-tab'} onClick={() => setActiveExam(activeExam === index ? null : index)}>单元 {index + 1}{examResults[String(index)] ? <CheckCircle2 size={14}/> : null}</button>)}</div>
              {activeExam !== null && <div className="exam-panel">
                {unitExams[activeExam].map((question, questionIndex) => <div className="exam-question" key={question.question}>
                  <h4>{questionIndex + 1}. {question.question}</h4>
                  <div className="exam-options">{question.options.map((option, optionIndex) => <label key={option} className="exam-option"><input type="radio" name={`exam-${activeExam}-${questionIndex}`} checked={examAnswers[String(activeExam)]?.[questionIndex] === optionIndex} disabled={Boolean(examResults[String(activeExam)])} onChange={() => setExamAnswers((items) => ({ ...items, [String(activeExam)]: { ...(items[String(activeExam)] || {}), [questionIndex]: optionIndex } }))}/>{String.fromCharCode(65 + optionIndex)}. {option}</label>)}</div>
                  {examResults[String(activeExam)] && <p className={examAnswers[String(activeExam)]?.[questionIndex] === question.answer ? 'exam-explanation good' : 'exam-explanation'}>{examAnswers[String(activeExam)]?.[questionIndex] === question.answer ? '答案正确。' : `正确答案：${String.fromCharCode(65 + question.answer)}。 `}{question.explanation}</p>}
                </div>)}
                {!examResults[String(activeExam)] ? <button className="exam-submit" disabled={Object.keys(examAnswers[String(activeExam)] || {}).length !== 3} onClick={() => submitExam(activeExam)}>提交单元考试</button> : <div className="exam-result">本单元成绩：{examResults[String(activeExam)].score} / 3 · {examResults[String(activeExam)].score >= 2 ? '达标' : '建议复习后再做'}</div>}
              </div>}
            </div>
          </section>
        </div>
      </section>

      <section className="training-method">
        <div className="container">
          <span className="training-overline">A REPEATABLE METHOD</span>
          <h2>释经的基本程序</h2>
          <div className="method-grid">
            {[
              ['01', '读', '通读完整段经文，初步掌握文本内容与整体脉络。'],
              ['02', '观察', '标记重复词语、连接表达、人物关系及情节或论述转折。'],
              ['03', '划分', '判断段落范围，分析文本结构与论述层次。'],
              ['04', '解释', '结合上下文、文学体裁及相关历史文化背景进行解释。'],
              ['05', '整合', '考察经文与正典整体主题及福音信息之间的关系。'],
              ['06', '应用', '在尊重经文原意的基础上，提出合宜的当代信仰实践。']
            ].map(([number, title, description]) => <div className="method-card" key={number}><span>{number}</span><strong>{title}</strong><p>{description}</p></div>)}
          </div>
        </div>
      </section>
    </div>
  )
}
