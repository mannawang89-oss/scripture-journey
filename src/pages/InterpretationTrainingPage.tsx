import { useEffect, useState } from 'react'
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
    title: '读懂一段经文：从句子到段落',
    subtitle: '观察 · 语境 · 结构',
    description: '先不急着解释单句，学习看见作者怎样把一句、几句和整段连成一个完整意思。',
    lessons: [
      {
        title: '为什么不能把每节经文当成独立句子',
        focus: '上下文与段落意识',
        time: '20 分钟',
        objective: '辨认经文中的连接词、指代词、重复词和论证推进，初步恢复段落的连续语感。',
        content: [
          '圣经的章节和节数是帮助定位的标记，不是作者原本写作时每一句之间的墙。读经时若每读完一节就停下来解释，很容易把作者连续推进的思想切碎。',
          '阅读时先问：这一段从哪里开始？作者正在回应什么问题？前一句提出了什么，后一句又怎样承接？“所以、因为、但是、如今、这样”等词，常常是思想转折或因果关系的路标。',
          '代词也要追踪。“他、他们、这事、这些、那日”分别指谁或什么？若指代对象没有找准，整段意思就可能偏离。',
          '重复出现的词语通常不是赘词，而是作者刻意放置的线索。把重复词圈出来，再观察它们如何推动主题。'
        ],
        practice: '练习：阅读腓立比书 2:1–4。暂时不要逐节解释，先圈出“若、就、只、各人”等连接或限定表达，再用两三句话说明 1–4 节怎样从共同领受推进到彼此谦卑。',
        reflection: '我是否常常只记住一句很有力量的话，却没有看见作者为什么在这里说这句话？'
      },
      {
        title: '段落边界：作者何时开始、何时结束一个意思',
        focus: '段落结构与主题句',
        time: '20 分钟',
        objective: '借助主题转换、时间地点变化、称呼变化和论证完成度，判断段落边界。',
        content: [
          '圣经原稿没有现代排版的段落标题。现代译本的分段是编辑帮助阅读的建议，应当参考，但不能代替观察。',
          '留意人物、场景、时间、说话对象是否改变；也留意作者是否从叙事转入解释、从命令转入理由，或从一个论点转向另一个论点。',
          '为段落写一个临时标题。标题必须概括整段，而不是只摘录其中最熟悉的一节。若标题只能覆盖一节，可能还没有读完整段。'
        ],
        practice: '阅读路加福音 15:1–7，为整段写一个不超过 15 字的标题，并指出 1–2 节如何引出耶稣接下来的比喻。',
        reflection: '我的段落标题有没有把整段的重点说出来？'
      },
      {
        title: '连接词与论证：因为、所以、但是',
        focus: '因果、对比、目的与结果',
        time: '25 分钟',
        objective: '区分作者陈述的事实、提出的理由、作出的结论和发出的劝勉。',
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
    title: '圣经语言与文学：听见作者的表达',
    subtitle: '文体 · 修辞 · 语感',
    description: '认识叙事、诗歌、智慧文学、先知文学、福音书和书信的不同表达方式。',
    lessons: [
      {
        title: '先辨认文体，再决定怎样读',
        focus: '叙事、诗歌、书信与启示文学',
        time: '25 分钟',
        objective: '知道不同文体使用不同表达方式，避免把诗歌当说明书、把异象当普通新闻报道。',
        content: [
          '叙事文学借人物、冲突、场景和情节推进表达；诗歌常借平行句、意象和情感浓缩表达；智慧文学以格言和人生观察引导敬虔生活。',
          '先知文学常把审判、悔改与盼望放在盟约历史中宣告；福音书以耶稣的言行、受死和复活见证祂的身份与使命；书信则针对真实教会处境展开教导与劝勉。',
          '启示文学大量使用象征、异象和旧约意象。解释时要先寻找圣经内部的背景，不要急着把每个图像对应到当代新闻。'
        ],
        practice: '比较诗篇 23 篇与罗马书 8:1–4：指出两段经文各自主要使用什么表达方式，以及读者应当怎样调整阅读方法。',
        reflection: '我是否用同一种阅读方式处理所有经文？'
      },
      {
        title: '平行句、比喻与意象',
        focus: '诗歌语言和修辞',
        time: '25 分钟',
        objective: '识别同义、反义、递进平行，以及比喻和象征表达。',
        content: [
          '希伯来诗歌常用平行句表达思想。第二行可能重复第一行、与第一行形成对照，或把第一行的意思向前推进。',
          '比喻不是装饰。它借熟悉的事物帮助读者理解属灵真理，但解释时要问：这个比喻在当前段落中强调哪一个相似点？不要把比喻的每个细节都无限延伸。',
          '意象会在整本圣经中形成呼应，例如牧人、旷野、出埃及、光与黑暗。要从上下文和圣经整体使用方式判断其意义。'
        ],
        practice: '阅读诗篇 1:1–3，找出义人与树的对应关系，并区分经文明说的内容和你自己推想的细节。',
        reflection: '我解释意象时，有没有超出经文本身提供的线索？'
      },
      {
        title: '和合本语感：关键词、句法与旧式表达',
        focus: '译文阅读与语言观察',
        time: '20 分钟',
        objective: '学习拆解长句、辨认古典词汇，并把译文转换成清晰的现代汉语而不丢失原意。',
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
    title: '释经方法：从观察走向解释',
    subtitle: '历史背景 · 文法 · 正典脉络',
    description: '建立可重复的释经步骤，让解释有证据、有边界，也能与整本圣经对话。',
    lessons: [
      {
        title: '历史与文化背景：经文最初对谁说',
        focus: '作者、读者、处境与目的',
        time: '30 分钟',
        objective: '提出背景问题，并区分经文明说、历史资料和合理推断。',
        content: [
          '先问作者是谁、最初读者是谁、他们处在怎样的历史处境、作者为何写这段话。背景的作用是照亮经文，不是取代经文。',
          '背景资料必须与具体经文有关。知道一个时代的风俗，不代表这个风俗就是某段经文的中心。',
          '将信息分为三层：经文直接说明的事实；有可靠资料支持的历史背景；仍然存在不确定性的推论。不要把第三层讲成第一层。'
        ],
        practice: '以腓立比书为例，整理作者、收信对象、写作处境和书信目的，并为每一项标注证据来源。',
        reflection: '我是否把某个背景知识当成了经文本身明确说过的话？'
      },
      {
        title: '文法与关键词：一个词在这里是什么意思',
        focus: '句法、语义与上下文',
        time: '30 分钟',
        objective: '在上下文中判断词义，不把词典中的所有含义同时带进经文。',
        content: [
          '一个词可能有多个词义，但它在具体句子中通常只承担其中一个意义。上下文、搭配、句法和作者用词习惯共同决定判断。',
          '观察动词的时态、语态、语气和主从句关系时，要避免把语法术语当成自动得出神学结论的捷径。',
          '查原文工具可以帮助核对，却不能代替阅读。没有必要一开始就掌握希腊文或希伯来文；先学会提出准确的问题。'
        ],
        practice: '在约翰福音 15:1–8 中观察“住在”反复出现的作用，列出它与结果、命令和门徒身份之间的关系。',
        reflection: '我对关键词的解释，是否受到整段经文的约束？'
      },
      {
        title: '互文与旧约引用：让圣经解释圣经',
        focus: '引用、回声与救赎历史',
        time: '30 分钟',
        objective: '识别新约引用旧约的方式，并回到旧约原始语境阅读。',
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
    title: '神学整合与实际操练',
    subtitle: '神学 · 应用 · 表达',
    description: '从正确解释走向合乎福音的应用，并练习清楚、谦卑地表达释经结论。',
    lessons: [
      {
        title: '从经文到神学：局部与整本圣经',
        focus: '系统神学与圣经神学',
        time: '30 分钟',
        objective: '区分经文原意、圣经整体主题和系统神学归纳。',
        content: [
          '释经先处理这段经文在原处境中的意思，再观察它与整本圣经的关系。不能用一个神学标签跳过经文本身。',
          '圣经神学追踪启示在历史中的展开；系统神学则综合全本圣经关于某个教义的教导。两者相互帮助，却不是同一件事。',
          '遇到看似矛盾的经文，先确认各自语境、对象和论题，再寻找更完整的整合，不要急着抹平张力。'
        ],
        practice: '比较以弗所书 2:8–10 与雅各书 2:14–26，先分别概括两段论证，再说明它们讨论的“信心与行为”是否完全处于同一个问题框架。',
        reflection: '我是在让经文修正自己的神学表达，还是只寻找支持既有观点的句子？'
      },
      {
        title: '应用不是随意联想：从当时处境到今天',
        focus: '原意、原则与当代应用',
        time: '25 分钟',
        objective: '建立从原始读者到今日读者的应用桥梁。',
        content: [
          '应用不能只问“这节经文让我想到什么”，还要问“作者要原始读者相信什么、悔改什么、盼望什么、实践什么”。',
          '先找出跨越时代仍然成立的圣经原则，再考虑今日处境与原处境有哪些相同和不同。',
          '福音应用不是把经文变成道德口号。要留意神的作为、基督的救赎、圣灵的工作，以及信徒回应恩典的生活。'
        ],
        practice: '阅读路加福音 10:25–37，分别写出经文对当时听众的挑战、段落揭示的邻舍原则，以及今天一个具体而不过度延伸的应用。',
        reflection: '我的应用是否从经文的中心自然生长出来？'
      },
      {
        title: '写出一份有证据的释经摘要',
        focus: '论点、证据、解释与表达',
        time: '35 分钟',
        objective: '用清晰结构表达经文主旨，并让每个结论都有文本依据。',
        content: [
          '一份简明释经摘要可以包括：段落主旨、上下文、结构观察、关键词或修辞、历史背景、旧约或新约关联、神学意义和应用。',
          '每个判断都要能回答“你从哪里看出来”。引用经文时给出具体范围；使用背景资料时注明来源；有不确定性时诚实说明。',
          '好的释经表达不等于术语越多越好。要让没有受过神学训练的读者也能听懂你的论证。'
        ],
        practice: '选择一段 5–10 节的经文，按本课结构写 300–500 字释经摘要。至少列出三处文本证据，并标明一项你仍不确定的问题。',
        reflection: '读者能否沿着我的证据，理解我为什么得出这个结论？'
      }
    ]
  }
]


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

export default function InterpretationTrainingPage() {
  const [activeModule, setActiveModule] = useState(0)
  const [activeLesson, setActiveLesson] = useState(0)
  const [showLesson, setShowLesson] = useState(false)
  const [completed, setCompleted] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem('scripture-journey:training:completed') || '[]') as string[] } catch { return [] }
  })
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>(() => {
    try { return JSON.parse(localStorage.getItem('scripture-journey:training:quiz-answers') || '{}') as Record<string, number> } catch { return {} }
  })
  const [quizSubmitted, setQuizSubmitted] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem('scripture-journey:training:quiz-submitted') || '[]') as string[] } catch { return [] }
  })

  const [practiceDrafts, setPracticeDrafts] = useState<Record<string, string>>(() => {
    try { return JSON.parse(localStorage.getItem('scripture-journey:training:practice-drafts') || '{}') as Record<string, string> } catch { return {} }
  })
  const [practiceSaved, setPracticeSaved] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem('scripture-journey:training:practice-saved') || '[]') as string[] } catch { return [] }
  })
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


  useEffect(() => { localStorage.setItem('scripture-journey:training:completed', JSON.stringify(completed)) }, [completed])
  useEffect(() => { localStorage.setItem('scripture-journey:training:quiz-answers', JSON.stringify(quizAnswers)) }, [quizAnswers])
  useEffect(() => { localStorage.setItem('scripture-journey:training:quiz-submitted', JSON.stringify(quizSubmitted)) }, [quizSubmitted])
  useEffect(() => { localStorage.setItem('scripture-journey:training:practice-drafts', JSON.stringify(practiceDrafts)) }, [practiceDrafts])
  useEffect(() => { localStorage.setItem('scripture-journey:training:practice-saved', JSON.stringify(practiceSaved)) }, [practiceSaved])
  useEffect(() => { localStorage.setItem('scripture-journey:training:reflection-notes', JSON.stringify(reflectionNotes)) }, [reflectionNotes])
  useEffect(() => { localStorage.setItem('scripture-journey:training:error-notebook', JSON.stringify(errorNotebook)) }, [errorNotebook])
  useEffect(() => { localStorage.setItem('scripture-journey:training:exam-answers', JSON.stringify(examAnswers)) }, [examAnswers])
  useEffect(() => { localStorage.setItem('scripture-journey:training:exam-results', JSON.stringify(examResults)) }, [examResults])
  const currentModule = modules[activeModule]
  const currentLesson = currentModule.lessons[activeLesson]
  const lessonKey = `${activeModule}-${activeLesson}`
  const isComplete = completed.includes(lessonKey)
  const currentQuiz = lessonQuizzes[lessonKey]
  const quizWasSubmitted = quizSubmitted.includes(lessonKey)
  const quizIsCorrect = quizAnswers[lessonKey] === currentQuiz.answer

  const submitQuiz = () => {
    if (quizAnswers[lessonKey] === undefined) return
    setQuizSubmitted((items) => items.includes(lessonKey) ? items : [...items, lessonKey])
  }

  const savePractice = () => {
    if (!practiceDrafts[lessonKey]?.trim()) return
    setPracticeSaved((items) => items.includes(lessonKey) ? items : [...items, lessonKey])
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
    setCompleted((items) => isComplete ? items.filter((item) => item !== lessonKey) : [...items, lessonKey])
  }

  return (
    <div className="training-page">
      <section className="training-hero">
        <div className="container">
          <Link to="/" className="training-back"><ArrowLeft size={15} /> 返回首页</Link>
          <div className="training-kicker"><GraduationCap size={16} /> SCRIPTURE JOURNEY · DIGITAL SEMINARY</div>
          <h1>圣经语言、文学与释经方法</h1>
          <p className="training-lead">从读懂一句话，到读懂一整段经文；从观察作者的表达，到有根据地解释、整合与应用。</p>
          <div className="training-meta">
            <span><BookOpen size={15} /> 4 个单元 · 12 课</span>
            <span><Clock3 size={15} /> 每课约 20–35 分钟</span>
            <span><PenLine size={15} /> 阅读、观察、练习、反思</span>
          </div>
        </div>
      </section>

      <section className="training-intro">
        <div className="container training-intro-grid">
          <div>
            <span className="training-overline">LEARNING PATH</span>
            <h2>训练目标</h2>
            <p>这不是要你重新从零读圣经，也不是要用学术术语取代灵修。十几年的阅读积累仍然是基础；现在要做的是补上语言、文学和释经方法的工具，让你已经读过的经文逐渐呈现出前后连贯的声音。</p>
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
                <button className="lesson-close" onClick={() => setShowLesson(false)}><ChevronDown size={17} /> 收起课程</button>
              </div>
              <div className="lesson-objective"><Lightbulb size={19} /><div><strong>本课目标</strong><p>{currentLesson.objective}</p></div></div>
              <div className="lesson-content">
                {currentLesson.content.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
              </div>
              <div className="lesson-practice"><span>练习 · TRY IT</span><p>{currentLesson.practice}</p></div>
              <section className="lesson-quiz" aria-labelledby="lesson-quiz-title">
                <div className="lesson-quiz-heading"><span>随堂测验 · QUICK CHECK</span><small>单选题 · 检验本课核心概念</small></div>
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
                    <strong>{quizIsCorrect ? '回答正确' : '再理解一下'}</strong>
                    <p>{currentQuiz.explanation}</p>
                    {!quizIsCorrect && <button onClick={() => toggleError(lessonKey)}>{errorNotebook.includes(lessonKey) ? '已加入复习本 · 移除' : '加入错题复习本'}</button>}
                    <button onClick={() => setQuizSubmitted((items) => items.filter((item) => item !== lessonKey))}>重新作答</button>
                  </div>
                )}
              </section>
              <div className="lesson-reflection"><span>反思 · REFLECT</span><p>{currentLesson.reflection}</p></div>
              <div className="lesson-actions">
                <button className={isComplete ? 'lesson-complete done' : 'lesson-complete'} onClick={toggleComplete}>{isComplete ? <CheckCircle2 size={17} /> : <BookOpen size={17} />}{isComplete ? '已标记完成' : '标记本课完成'}</button>
                <button className="lesson-next" onClick={() => { if (activeLesson < currentModule.lessons.length - 1) setActiveLesson(activeLesson + 1); else if (activeModule < modules.length - 1) { setActiveModule(activeModule + 1); setActiveLesson(0) } else setShowLesson(false) }}>下一课 <ArrowRight size={16} /></button>
              </div>
            </article>
          )}

          <section className="training-workbench">
            <div className="workbench-heading">
              <div><span className="training-overline">YOUR STUDY RECORD</span><h2>学习档案</h2><p>学习进度、练习草稿和复习记录保存在当前浏览器中。</p></div>
              <div className="learning-score"><strong>{learningScore}</strong><span>学习指数 / 100</span></div>
            </div>
            <div className="learning-stats">
              <div><strong>{completed.length}<small>/12</small></strong><span>已完成课程</span></div>
              <div><strong>{practiceSaved.length}</strong><span>已保存释经练习</span></div>
              <div><strong>{quizCorrect}<small>/{quizSubmitted.length}</small></strong><span>随堂测验答对</span></div>
              <div><strong>{totalExamAttempts}<small>/4</small></strong><span>已完成单元考试</span></div>
            </div>
            <div className="workbench-columns">
              <div className="workbench-card">
                <div className="workbench-card-title"><PenLine size={18}/><div><strong>释经写作练习</strong><small>LESSON {currentModule.number}.{String(activeLesson + 1).padStart(2, '0')}</small></div></div>
                <p className="workbench-prompt">{currentLesson.practice}</p>
                <label className="practice-label" htmlFor="practice-answer">你的观察与释经分析</label>
                <textarea id="practice-answer" value={practiceDrafts[lessonKey] || ''} onChange={(event) => setPracticeDrafts((items) => ({ ...items, [lessonKey]: event.target.value }))} placeholder="写下你的观察：段落结构、文本证据、解释过程、仍然不确定的问题……" rows={7}/>
                <div className="practice-footer"><span>{(practiceDrafts[lessonKey] || '').trim().length} 字符 · 自动保存草稿</span><button onClick={savePractice} disabled={!(practiceDrafts[lessonKey] || '').trim()}>保存练习</button></div>
                <div className="ai-grading-notice"><strong>AI 释经批改 · 安全接入准备中</strong><p>目前先保存你的原始分析。AI 批改需要先接入个人登录与服务端身份验证，避免把模型密钥暴露在浏览器或让公开接口被滥用。完成安全接入后，会按文本证据、上下文、推理逻辑、神学准确性四项反馈。</p></div>
              </div>
              <div className="workbench-card">
                <div className="workbench-card-title"><BookOpen size={18}/><div><strong>错题与反思本</strong><small>REVIEW NOTEBOOK</small></div></div>
                <p className="workbench-hint">答错的题目可以加入复习本；也可以为当前课程记录自己的疑问。</p>
                {errorNotebook.length ? <div className="error-list">{errorNotebook.map((key) => {
                  const q = lessonQuizzes[key]
                  return q ? <div className="error-item" key={key}><span>{modules[Number(key.split('-')[0])]?.lessons[Number(key.split('-')[1])]?.title}</span><p>{q.question}</p><button onClick={() => toggleError(key)}>移出复习本</button></div> : null
                })}</div> : <div className="empty-notebook">尚未添加错题。测验答错后可将题目加入这里。</div>}
                <label className="practice-label" htmlFor="reflection-note">本课疑问 / 反思</label>
                <textarea id="reflection-note" rows={4} value={reflectionNotes[lessonKey] || ''} onChange={(event) => setReflectionNotes((items) => ({ ...items, [lessonKey]: event.target.value }))} placeholder="记录你还没有想通的地方，或下次需要查考的经文……"/>
                <span className="autosave-note">反思内容自动保存在当前浏览器</span>
              </div>
            </div>
            <div className="unit-exams">
              <div className="unit-exams-heading"><div><span className="training-overline">UNIT ASSESSMENT</span><h3>单元综合考试</h3><p>每个单元三道综合题，检验你是否能把方法运用到新的问题上。</p></div><span className="exam-progress">{totalExamAttempts} / 4 已完成</span></div>
              <div className="exam-tabs">{unitExams.map((_, index) => <button key={index} className={activeExam === index ? 'exam-tab active' : 'exam-tab'} onClick={() => setActiveExam(activeExam === index ? null : index)}>单元 {index + 1}{examResults[String(index)] ? <CheckCircle2 size={14}/> : null}</button>)}</div>
              {activeExam !== null && <div className="exam-panel">
                {unitExams[activeExam].map((question, questionIndex) => <div className="exam-question" key={question.question}>
                  <h4>{questionIndex + 1}. {question.question}</h4>
                  <div className="exam-options">{question.options.map((option, optionIndex) => <label key={option} className="exam-option"><input type="radio" name={`exam-${activeExam}-${questionIndex}`} checked={examAnswers[String(activeExam)]?.[questionIndex] === optionIndex} disabled={Boolean(examResults[String(activeExam)])} onChange={() => setExamAnswers((items) => ({ ...items, [String(activeExam)]: { ...(items[String(activeExam)] || {}), [questionIndex]: optionIndex } }))}/>{String.fromCharCode(65 + optionIndex)}. {option}</label>)}</div>
                  {examResults[String(activeExam)] && <p className={examAnswers[String(activeExam)]?.[questionIndex] === question.answer ? 'exam-explanation good' : 'exam-explanation'}>{examAnswers[String(activeExam)]?.[questionIndex] === question.answer ? '回答正确。' : `正确答案：${String.fromCharCode(65 + question.answer)}。 `}{question.explanation}</p>}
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
          <h2>每次读经，都练习这六步</h2>
          <div className="method-grid">
            {[
              ['01', '读', '先完整读一遍，不急着查资料。'],
              ['02', '观察', '标记重复词、连接词、人物与转折。'],
              ['03', '划分', '找出段落边界和思想结构。'],
              ['04', '解释', '结合上下文、文体和历史处境。'],
              ['05', '整合', '联系整本圣经与福音核心。'],
              ['06', '应用', '从原意出发，回应今天的信仰生活。']
            ].map(([number, title, description]) => <div className="method-card" key={number}><span>{number}</span><strong>{title}</strong><p>{description}</p></div>)}
          </div>
        </div>
      </section>
    </div>
  )
}
