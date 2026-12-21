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
    title: '经文段落分析：句法、语境与结构',
    subtitle: '文本观察 · 语境 · 结构',
    description: '本单元旨在训练学习者从句子、句群及段落层面文本观察文本，辨识作者组织思想与展开论述的方式。',
    lessons: [
      {
        title: '为什么不能把每节经文当成独立句子',
        focus: '上下文与段落意识',
        time: '20 分钟',
        objective: '识别经文中的连接词、指代关系、重复词语及论证层次，说明各句之间的语义联系与段落发展。',
        content: [
          '圣经的章、节编号主要用于检索与定位，并非原始文本固有的思想分界。语境解释经文时，应优先考察作者论述的连续性。若将每节经文孤立处理，容易忽略作者论述的连贯性，并导致对段落主旨的片面理解。',
          '阅通读时应考察：段落的起止范围为何？作者正在回应什么问题？前后句之间存在怎样的承接、补充或转折关系？“所以”“因为”“但是”“如今”“这样”等连接表达，通常标示因果、转折、递进或总结等逻辑关系。',
          '还应明确代词及指示语的具体所指。“他、他们、这事、这些、那日”分别指谁或什么？若指代对象没有找准，整段意思就可能偏离。',
          '重复出现的词语可能承担强调主题、组织段落或建立前后联系的功能，应结合上下文加以分析。可标记重复词语，并考察其出现位置及其对主题发展的作用。'
        ],
        practice: '练习：阅通读腓立比书 2:1–4，标记“若”“就”“只要”“各人”等连接或限定表达，并以简要文字说明本段如何从共同的属灵领受推进至谦卑待人的劝勉。',
        reflection: '我是否曾因关注单节经文而忽略其在段落论述中的功能及作者表达该内容的原因？'
      },
      {
        title: '段落边界：作者何时开始、何时结束一个意思',
        focus: '段落结构与主题句',
        time: '20 分钟',
        objective: '依据主题转换、时空变化、叙述对象及论证结构，判断段落的起止范围。',
        content: [
          '圣经原稿没有现代排版的段落标题。现代译本的分段是编辑帮助阅通读的建议，应当参考，但不能代替文本观察。',
          '留意人物、场景、时间、说话对象是否改变；也留意作者是否从叙事转入语境解释、从命令转入理由，或从一个论点转向另一个论点。',
          '为段落写一个临时标题。标题必须概括整段，而不是只摘录其中最熟悉的一节。若标题只能覆盖一节，可能还没有通读完整段。'
        ],
        practice: '阅通读路加福音 15:1–7，为整段拟定一个不超过 15 字的主题标题，并说明第 1–2 节如何构成后续比喻的叙事背景。',
        reflection: '所拟标题是否准确概括了段落的主要内容，而非仅突出其中某一细节？'
      },
      {
        title: '连接词与论证：因为、所以、但是',
        focus: '因果、对比、目的与结果',
        time: '25 分钟',
        objective: '辨识文本中的事实陈述、理由说明、逻辑结论与伦理劝勉，并分析其相互关系。',
        content: [
          '“因为”通常引出理由，“所以”常引出结论或行动，“但是”标记对比或转折，“为要”提示目的，“若”引入条件。它们不是可以忽略的小词。',
          '通读保罗书信尤其要追踪论证链：他先陈述什么福音事实？根据这个事实推出什么结论？最后要求通读者怎样生活？',
          '不要把自己的神学结论先塞进经文。先把作者实际写出的逻辑关系画出来，再判断它支持什么结论。'
        ],
        practice: '阅通读以弗所书 2:8–10，分别标出恩典、信心、行为之间的关系，并语境解释第 10 节怎样承接前两节。',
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
        title: '文学体裁的辨识与语境解释原则',
        focus: '叙事、诗歌、书信与启示文学',
        time: '25 分钟',
        objective: '说明不同文学体裁的表达特征及相应的阅通读原则，避免以不恰当的文体预设语境解释经文。',
        content: [
          '叙事文学借人物、冲突、场景和情节推进表达；诗歌常借平行句、意象和情感浓缩表达；智慧文学以格言和人生文本观察引导敬虔生活。',
          '先知文学常把审判、悔改与盼望放在盟约历史中宣告；福音书以耶稣的言行、受死和复活见证祂的身份与使命；书信则针对真实教会处境展开教导与劝勉。',
          '启示文学大量使用象征、异象和旧约意象。语境解释时要先寻找圣经内部的背景，不要急着把每个图像对应到当代新闻。'
        ],
        practice: '比较诗篇 23 篇与罗马书 8:1–4：指出两段经文各自主要使用什么表达方式，以及通读者应当怎样调整阅通读方法。',
        reflection: '我是否用同一种阅通读方式处理所有经文？'
      },
      {
        title: '诗歌平行结构、比喻与意象',
        focus: '诗歌语言和修辞',
        time: '25 分钟',
        objective: '识别希伯来诗歌中的同义平行、反义平行与递进平行，并分析比喻及象征性意象的表达功能。',
        content: [
          '希伯来诗歌常用平行句表达思想。第二行可能重复第一行、与第一行形成对照，或把第一行的意思向前推进。',
          '比喻不是装饰。它借熟悉的事物帮助通读者理解属灵真理，但语境解释时要问：这个比喻在当前段落中强调哪一个相似点？不要把比喻的每个细节都无限延伸。',
          '意象会在整本圣经中形成呼应，例如牧人、旷野、出埃及、光与黑暗。要从上下文和圣经整体使用方式判断其意义。'
        ],
        practice: '阅通读诗篇 1:1–3，找出义人与树的对应关系，并区分经文明说的内容和你自己推想的细节。',
        reflection: '我语境解释意象时，有没有超出经文本身提供的线索？'
      },
      {
        title: '和合本译文的语言特征与句法分析',
        focus: '译文阅通读与语言文本观察',
        time: '20 分钟',
        objective: '分析和合本译文中的句法结构与历史语言特征，辨识关键词义，并在不改变原意的前提下进行现代汉语释义。',
        content: [
          '和合本的语言带有文言和早期现代汉语的痕迹，庄重、凝练，也常保留原文的句法结构。因此，通读者可能认识每个词，却没有立即听见整句话的关系。',
          '遇到长句时，先找主语、谓语和宾语，再找修饰语、条件、原因和结果。把句子暂时改写成现代汉语，是为了理解结构，不是要取代经文。',
          '遇到“故此、既是、岂不、惟独、然而”等表达，先确认它在句子中的逻辑作用。对关键词可对照可靠的现代译本，但最终仍要回到原段落。',
          '建立个人词语卡：原词、上下文含义、现代汉语表达、经文出处。不要只背词典释义。'
        ],
        practice: '选通读希伯来书 6:4–6。先结构分析句子层次，找出主句、条件表达和结果，再用现代汉语复述，不急着先给整段下结论。',
        reflection: '我通读不懂时，是词语不熟，还是句子之间的关系没有理清？'
      }
    ]
  },
  {
    number: '03',
    title: '释经方法与文本分析',
    subtitle: '历史背景 · 文法 · 正典脉络',
    description: '建立结构清晰、证据充分且可重复运用的释经程序，并在具体经文语境与整本圣经的启示脉络之间建立恰当联系。',
    lessons: [
      {
        title: '历史文化背景与原初受众',
        focus: '作者、通读者、处境与目的',
        time: '30 分钟',
        objective: '从作者、受众、写作年代及历史处境等方面提出背景问题，并严格区分经文陈述、史料证据与语境解释性推论。',
        content: [
          '先问作者是谁、最初通读者是谁、他们处在怎样的历史处境、作者为何写这段话。背景的作用是照亮经文，不是取代经文。',
          '背景资料必须与具体经文有关。知道一个时代的风俗，不代表这个风俗就是某段经文的中心。',
          '将信息分为三层：经文直接说明的事实；有可靠资料支持的历史背景；仍然存在不确定性的推论。不要把第三层讲成第一层。'
        ],
        practice: '以腓立比书为例，整理作者、收信对象、写作处境和书信目的，并为每一项标注证据来源。',
        reflection: '我是否把某个背景知识当成了经文本身明确说过的话？'
      },
      {
        title: '词义、句法与语境判定',
        focus: '句法、语义与上下文',
        time: '30 分钟',
        objective: '结合上下文、句法结构及作者用语习惯判断关键词在具体语境中的意义，避免词义误用。',
        content: [
          '一个词可能有多个词义，但它在具体句子中通常只承担其中一个意义。上下文、搭配、句法和作者用词习惯共同决定判断。',
          '文本观察动词的时态、语态、语气和主从句关系时，要避免把语法术语当成自动得出神学结论的捷径。',
          '查原文工具可以帮助核对，却不能代替阅通读。没有必要一开始就掌握希腊文或希伯来文；先学会提出准确的问题。'
        ],
        practice: '在约翰福音 15:1–8 中文本观察“住在”反复出现的作用，列出它与结果、命令和门徒身份之间的关系。',
        reflection: '我对关键词的语境解释，是否受到整段经文的约束？'
      },
      {
        title: '互文关系与旧约引用',
        focus: '引用、回声与救赎历史',
        time: '30 分钟',
        objective: '辨识新约对旧约的直接引用、间接呼应及主题承接，并在旧约原有语境中考察其意义。',
        content: [
          '新约作者引用旧约时，可能直接引用一句话，也可能借用旧约的主题、人物、事件或意象。引用的意义不能脱离旧约原段落。',
          '阅通读引用时，先找出旧约出处，再通读它前后文，问它在原处境中表达什么；然后文本观察新约作者怎样使用它。',
          '把经文放进救赎历史中：创造、堕落、以色列、应许、基督、教会与新创造。注意基督如何成全应许，但不要跳过经文本身的历史意义。'
        ],
        practice: '阅通读路加福音 4:16–21，并回到以赛亚书 61:1–2，比较耶稣宣通读的经文与路加叙事中的应验宣告。',
        reflection: '我有没有先通读旧约原文，再语境解释新约作者为什么引用它？'
      }
    ]
  },
  {
    number: '04',
    title: '神学综合与释经实践',
    subtitle: '神学 · 当代应用 · 表达',
    description: '在忠于经文原意的基础上进行神学综合与当代当代应用，并以清晰、审慎且符合证据的方式表达释经结论。',
    lessons: [
      {
        title: '从具体经文到正典神学',
        focus: '系统神学与圣经神学',
        time: '30 分钟',
        objective: '区分具体经文的历史语境与原意、圣经正典中的主题发展，以及系统神学对相关教义的综合归纳。',
        content: [
          '释经先处理这段经文在原处境中的意思，再文本观察它与整本圣经的关系。不能用一个神学标签跳过经文本身。',
          '圣经神学追踪启示在历史中的展开；系统神学则综合全本圣经关于某个教义的教导。两者相互帮助，却不是同一件事。',
          '遇到看似矛盾的经文，先确认各自语境、对象和论题，再寻找更完整的神学综合，不要急着抹平张力。'
        ],
        practice: '比较以弗所书 2:8–10 与雅各书 2:14–26，先分别概括两段论证，再说明它们讨论的“信心与行为”是否完全处于同一个问题框架。',
        reflection: '我是在让经文修正自己的神学表达，还是只寻找支持既有观点的句子？'
      },
      {
        title: '经文当代应用：原初处境与当代实践',
        focus: '原意、原则与当代当代应用',
        time: '25 分钟',
        objective: '建立从原初受众及其历史处境到当代信仰实践的语境解释与当代应用路径。',
        content: [
          '当代应用不能只问“这节经文让我想到什么”，还要问“作者要原始通读者相信什么、悔改什么、盼望什么、实践什么”。',
          '先找出跨越时代仍然成立的圣经原则，再考虑今日处境与原处境有哪些相同和不同。',
          '福音当代应用不是把经文变成道德口号。要留意神的作为、基督的救赎、圣灵的工作，以及信徒回应恩典的生活。'
        ],
        practice: '阅通读路加福音 10:25–37，分别写出经文对当时听众的挑战、段落揭示的邻舍原则，以及今天一个具体而不过度延伸的当代应用。',
        reflection: '我的当代应用是否从经文的中心自然生长出来？'
      },
      {
        title: '释经摘要的撰写与论证',
        focus: '论点、证据、语境解释与表达',
        time: '35 分钟',
        objective: '按照规范的释经结构陈述经文主旨，并为主要判断提供明确、可核查的文本依据。',
        content: [
          '一份简明释经摘要可以包括：段落主旨、上下文、结构文本观察、关键词或修辞、历史背景、旧约或新约关联、神学意义和当代应用。',
          '每个判断都要能回答“你从哪里看出来”。引用经文时给出具体范围；使用背景资料时注明来源；有不确定性时诚实说明。',
          '释经表达应以准确、清晰为原则。专业术语须使用得当，并对必要概念作出说明，使论证能够被不同知识背景的通读者理解。'
        ],
        practice: '选择一段 5–10 节的经文，按本课结构写 300–500 字释经摘要。至少列出三处文本证据，并标明一项你仍不确定的问题。',
        reflection: '通读者能否沿着我的证据，理解我为什么得出这个结论？'
      }
    ]
  }
]




type LessonScripture = { reference: string; context: string; text: string }
const lessonScriptures: Record<string, LessonScripture> = {
  '0-0': { reference:'腓立比书 2:1–4', context:'指定阅通读经文 · 和合本', text:'所以在基督里若有什么劝勉，爱心有什么安慰，圣灵有什么交通，心中有什么慈悲怜悯，你们就要意念相同，爱心相同，有一样的心思，有一样的意念。凡事不可结党，不可贪图虚浮的荣耀；只要存心谦卑，各人看别人比自己强。各人不要单顾自己的事，也要顾别人的事。' },
  '0-1': { reference:'路加福音 15:1–7', context:'指定阅通读经文 · 和合本', text:'众税吏和罪人都挨近耶稣，要听他讲道。法利赛人和文士私下议论说：“这个人接待罪人，又同他们吃饭。”耶稣就用比喻说：“你们中间谁有一百只羊失去一只，不把这九十九只撇在旷野，去找那失去的羊，直到找着呢？找着了，就欢欢喜喜地扛在肩上，回到家里，就请朋友邻舍来，对他们说：‘我失去的羊已经找着了，你们和我一同欢喜吧！’我告诉你们，一个罪人悔改，在天上也要这样为他欢喜，较比为九十九个不用悔改的义人欢喜更大。”' },
  '0-2': { reference:'以弗所书 2:8–10', context:'指定阅通读经文 · 和合本', text:'你们得救是本乎恩，也因着信；这并不是出于自己，乃是神所赐的；也不是出于行为，免得有人自夸。我们原是他的工作，在基督耶稣里造成的，为要叫我们行善，就是神所预备叫我们行的。' },
  '1-0': { reference:'诗篇 23:1–4；罗马书 8:1–4', context:'指定阅通读经文 · 和合本', text:'耶和华是我的牧者，我必不至缺乏。他使我躺卧在青草地上，领我在可安歇的水边。他使我的灵魂苏醒，为自己的名引导我走义路。我虽然行过死荫的幽谷，也不怕遭害，因为你与我同在；你的杖，你的竿，都安慰我。\n\n如今，那些在基督耶稣里的就不定罪了。因为赐生命圣灵的律，在基督耶稣里释放了我，使我脱离罪和死的律了。' },
  '1-1': { reference:'诗篇 1:1–3', context:'指定阅通读经文 · 和合本', text:'不从恶人的计谋，不站罪人的道路，不坐亵慢人的座位，惟喜爱耶和华的律法，昼夜思想，这人便为有福！他要像一棵树栽在溪水旁，按时候结果子，叶子也不枯干。凡他所做的尽都顺利。' },
  '1-2': { reference:'希伯来书 6:4–6', context:'指定阅通读经文 · 和合本', text:'论到那些已经蒙了光照、尝过天恩的滋味、又于圣灵有分，并尝过神善道的滋味、觉悟来世权能的人，若是离弃道理，就不能叫他们从新懊悔了。因为他们把神的儿子重钉十字架，明明地羞辱他。' },
  '2-0': { reference:'腓立比书 1:3–6', context:'指定阅通读经文 · 和合本', text:'我每逢想念你们，就感谢我的神；每逢为你们众人祈求的时候，常是欢欢喜喜地祈求。因为从头一天直到如今，你们是同心合意地兴旺福音。我深信那在你们心里动了善工的，必成全这工，直到耶稣基督的日子。' },
  '2-1': { reference:'约翰福音 15:4–8', context:'指定阅通读经文 · 和合本', text:'你们要常在我里面，我也常在你们里面。枝子若不常在葡萄树上，自己就不能结果子；你们若不常在我里面，也是这样。我是葡萄树，你们是枝子。常在我里面的，我也常在他里面，这人就多结果子；因为离了我，你们就不能做什么。人若不常在我里面，就像枝子丢在外面枯干，人拾起来，扔在火里烧了。你们若常在我里面，我的话也常在你们里面；凡你们所愿意的，祈求，就给你们成就。你们多结果子，我父就因此得荣耀，你们也就是我的门徒了。' },
  '2-2': { reference:'路加福音 4:18–21；以赛亚书 61:1–2', context:'新约引用旧约 · 和合本', text:'主的灵在我身上，因为他用膏膏我，叫我传福音给贫穷的人；差遣我报告：被掳的得释放，瞎眼的得看见，叫那受压制的得自由，报告神悦纳人的禧年。于是把书卷起来，交还执事，就坐下。会堂里的人都定睛看他。他就对他们说：“今天这经应验在你们耳中了。”\n\n主耶和华的灵在我身上；因为耶和华用膏膏我，叫我传好信息给谦卑的人，差遣我医好伤心的人，报告被掳的得释放，被囚的出监牢；报告耶和华的恩年，和我们神报仇的日子；安慰一切悲哀的人。' },
  '3-0': { reference:'以弗所书 2:8–10；雅各书 2:17–18', context:'神学神学综合 · 和合本', text:'你们得救是本乎恩，也因着信；这并不是出于自己，乃是神所赐的；也不是出于行为，免得有人自夸。我们原是他的工作，在基督耶稣里造成的，为要叫我们行善，就是神所预备叫我们行的。\n\n这样，信心若没有行为就是死的。必有人说：“你有信心，我有行为；你将你没有行为的信心指给我看，我便借着我的行为，将我的信心指给你看。”' },
  '3-1': { reference:'路加福音 10:30–37', context:'指定阅通读经文 · 和合本', text:'耶稣回答说：“有一个人从耶路撒冷下耶利哥去，落在强盗手中。他们剥去他的衣裳，把他打个半死，就丢下他走了。偶然有一个祭司从这条路下来，看见他就从那边过去了。又有一个利未人来到这地方，看见他，也照样从那边过去了。惟有一个撒马利亚人行路来到那里，看见他就动了慈心，上前用油和酒倒在他的伤处，包裹好了，扶他骑上自己的牲口，带到店里去照应他。第二天拿出二钱银子来，交给店主说：‘你且照应他；此外所费用的，我回来必还你。’你想，这三个人哪一个是落在强盗手中的邻舍呢？”他说：“是怜悯他的。”耶稣说：“你去照样行吧。”' },
  '3-2': { reference:'提摩太后书 3:16–17', context:'指定阅通读经文 · 和合本', text:'圣经都是神所默示的（或作“凡神所默示的圣经”），于教训、督责、使人归正、教导人学义都是有益的，叫属神的人得以完全，预备行各样的善事。' }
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
    { id:'b', type:'short', title:'简答：语境解释指代', prompt:'请用自己的话说明：阅通读一段经文时，为什么必须确认“他、他们、这事”等指代对象？', placeholder:'写出可能造成的误通读，并举一个阅通读步骤……', reference:'指代对象若找错，通读者可能把行动者、对象或前文事件弄混，从而改变整段意思。应回看前后句，确认代词所指。', explanation:'重点不是术语，而是说明指代如何影响整段意思，并提出回看上下文的办法。' },
    { id:'c', type:'select', title:'判断：先看什么证据', prompt:'你要语境解释腓立比书 2:1–4 的中心思想，哪项做法最稳妥？', options:['只引用第 4 节作为整段主题','文本观察 1–4 节重复表达、连接关系和思想推进','先用自己的经历决定经文意思'], answer:'文本观察 1–4 节重复表达、连接关系和思想推进', reference:'先整体文本观察段落，再归纳中心。', explanation:'整段的主旨必须能够语境解释段落内各句之间的关系。' }
  ],
  '0-1': [
    { id:'a', type:'fill', title:'填空：段落边界', prompt:'判断段落边界时，要文本观察人物、场景、主题和论证是否发生____。', answer:'转换', reference:'转换', explanation:'段落边界通常由多项线索共同显示，不只看现代排版。' },
    { id:'b', type:'short', title:'实战：拟定标题', prompt:'为路加福音 15:1–7 写一个不超过 15 字的段落标题，并说明 1–2 节如何引出比喻。', placeholder:'标题：……；引言作用：……', reference:'标题应概括整段寻找并欢喜接纳失丧者的主题；1–2 节交代税吏和罪人亲近耶稣、法利赛人和文士议论的处境，构成比喻的回应背景。', explanation:'标题应覆盖整段；语境解释应把比喻与开头的场景、争议连接起来。' },
    { id:'c', type:'select', title:'判断：标题是否合格', prompt:'“耶稣寻找一只迷失的羊”作为路加福音 15:1–7 的标题，最需要补充考虑什么？', options:['它只描述比喻画面，还要涵盖耶稣回应批评、天上为罪人悔改欢喜的重点','标题必须逐字复制第 4 节','标题不能出现耶稣'], answer:'它只描述比喻画面，还要涵盖耶稣回应批评、天上为罪人悔改欢喜的重点', reference:'标题要概括整段，不只是其中一个画面。', explanation:'比喻的叙事细节服务于耶稣对当时批评的回应。' }
  ],
  '0-2': [
    { id:'a', type:'fill', title:'填空：因果关系', prompt:'以弗所书 2:8–9 强调救恩本乎____，不是出于行为。', answer:'恩', reference:'恩', explanation:'经文强调救恩是恩典，不是人可以夸口的行为功劳。' },
    { id:'b', type:'short', title:'实战：画出论证链', prompt:'用“因为／所以／为要”三个连接词，概括以弗所书 2:8–10 的论证关系。', placeholder:'因为……所以……为要……', reference:'因为救恩本乎恩、借着信，不是出于行为；所以人不能夸口；蒙恩的人在基督里被造，为要行善。', explanation:'要同时保留 8–9 节的恩典根基，以及第 10 节行善的目的，不能把行为说成赚取救恩的条件。' },
    { id:'c', type:'select', title:'判断：区分根基与结果', prompt:'在以弗所书 2:8–10 中，善行最适合被理解为：', options:['获得救恩的交换条件','神在基督里拯救并更新人的结果与目的','与信仰毫无关系的附加项目'], answer:'神在基督里拯救并更新人的结果与目的', reference:'善行不是救恩的根基，而是蒙恩生命的目的与果子。', explanation:'第 10 节承接 8–9 节，不能割裂阅通读。' }
  ],
  '1-0': [
    { id:'a', type:'fill', title:'填空：文体辨认', prompt:'启示文学常使用象征、异象和旧约____来表达信息。', answer:'意象', reference:'意象', explanation:'语境解释启示文学时要留意其象征表达及圣经内部的意象关联。' },
    { id:'b', type:'short', title:'实战：选择阅通读方法', prompt:'比较诗篇 23 篇与罗马书 8:1–4：各自主要是什么文体表达？阅通读方法应有什么不同？', placeholder:'诗篇 23：……；罗马书 8:……', reference:'诗篇 23 是诗歌，以牧人等意象表达信靠与引导；罗马书 8:1–4 是书信论证，需文本观察论点、因果和在基督里的新生命。', explanation:'说明文体差异如何改变文本观察重点，而不只是给文体贴标签。' },
    { id:'c', type:'select', title:'判断：避免文体误通读', prompt:'通读启示录中的异象时，哪种做法更可靠？', options:['把每个图像直接对应现代新闻','先查上下文、旧约背景和象征在全书中的作用','完全忽略象征，只按字面新闻报道理解'], answer:'先查上下文、旧约背景和象征在全书中的作用', reference:'先让经文和圣经内部的意象语境解释经文。', explanation:'文体意识能避免把异象简单新闻化或任意寓意化。' }
  ],
  '1-1': [
    { id:'a', type:'fill', title:'填空：平行句', prompt:'诗歌中的反义平行，常借两行之间的____来突出思想。', answer:'对比', reference:'对比', explanation:'反义平行通过对照强化表达。' },
    { id:'b', type:'short', title:'实战：分辨经文与推想', prompt:'阅通读诗篇 1:1–3，写出一个经文明说的“树”的特征，以及一个不应擅自加入的推论。', placeholder:'经文明说：……；不应擅自推论：……', reference:'经文明说树栽在溪水旁、按时结果子、叶子不枯干；不应将树的每个生物细节都强行语境解释为独立教义。', explanation:'练习把文本证据与个人联想分开。' },
    { id:'c', type:'select', title:'判断：比喻语境解释边界', prompt:'语境解释“义人像一棵树”时，最重要的限制是：', options:['把树的每个细节都转成教义','根据诗篇上下文判断比喻强调的相似点','认为比喻没有真实意义'], answer:'根据诗篇上下文判断比喻强调的相似点', reference:'比喻要按上下文确定重点。', explanation:'不要把比喻无限细节化，也不要抹去它真实的表达功能。' }
  ],
  '1-2': [
    { id:'a', type:'fill', title:'填空：拆解句子', prompt:'通读长句时，先找主语、谓语和宾语，再辨认修饰、条件、原因和____。', answer:'结果', reference:'结果', explanation:'句法关系帮助通读者听清整句话的逻辑。' },
    { id:'b', type:'short', title:'实战：现代汉语复述', prompt:'阅通读希伯来书 6:4–6，先不语境解释整段神学争议。请描述你会怎样结构分析句子主干、条件表达和结果。', placeholder:'主干：……；条件或修饰：……；结果：……', reference:'应辨认“论到……的人”“若……就……”等结构，注意分词修饰、条件关系和后续结果，并避免在句法尚未理清前直接下结论。', explanation:'本题考查句法文本观察过程，不要求在本课解决整段神学争议。' },
    { id:'c', type:'select', title:'判断：关键词的作用', prompt:'遇到“故此、然而、惟独”等词语，首先应当：', options:['确认它在句子中的逻辑作用','只背词典释义','忽略它们直接通读下一节'], answer:'确认它在句子中的逻辑作用', reference:'先确认连接词在句中的作用。', explanation:'这些词常标记转折、推论、限定等逻辑关系。' }
  ],
  '2-0': [
    { id:'a', type:'fill', title:'填空：证据层级', prompt:'背景研究要区分经文明说、可靠历史资料和仍不确定的____。', answer:'推论', reference:'推论', explanation:'推论不能被表述成经文明确陈述的事实。' },
    { id:'b', type:'short', title:'实战：建立背景档案', prompt:'以腓立比书为例，列出你要调查的四项背景问题，并说明你会如何标记资料可信度。', placeholder:'作者／通读者／处境／目的……', reference:'可调查作者、收信对象、写作处境、书信目的；分别标记经文直接信息、可靠历史资料和仍有争议的推断。', explanation:'好的背景档案不仅收集信息，也标明证据来源和确定程度。' },
    { id:'c', type:'select', title:'判断：资料使用', prompt:'某背景资料很有趣，但无法语境解释当前段落。你应该：', options:['仍然把它作为本段中心','暂时搁置，优先语境解释与文本直接相关的资料','把它写成经文明确说过的事实'], answer:'暂时搁置，优先语境解释与文本直接相关的资料', reference:'背景资料必须服务于经文语境解释。', explanation:'资料丰富不等于语境解释准确，相关性和证据质量更重要。' }
  ],
  '2-1': [
    { id:'a', type:'fill', title:'填空：词义判断', prompt:'词典提供词义的可能性，具体的____决定本处含义。', answer:'语境', reference:'语境', explanation:'上下文、搭配、句法和作者用法共同限定词义。' },
    { id:'b', type:'short', title:'实战：研究重复词', prompt:'约翰福音 15:1–8 中“住在”反复出现。请写出你会文本观察的两个上下文线索，以及它们怎样帮助确定词义。', placeholder:'线索一：……；线索二：……', reference:'可文本观察命令与应许的关系、枝子与葡萄树的比喻、结果子与离开基督的对照，从而理解“住在”与持续连结、门徒生命及结果子的关系。', explanation:'不能只查词典，要让重复用法和段落论证彼此语境解释。' },
    { id:'c', type:'select', title:'判断：原文工具', prompt:'一个原文字词有多个词义，最稳妥的选择是：', options:['把所有词义都放进语境解释','选最少见的词义以显得深入','结合上下文、搭配和句法判断'], answer:'结合上下文、搭配和句法判断', reference:'词义必须由语境限定。', explanation:'原文工具是辅助，不是脱离上下文的捷径。' }
  ],
  '2-2': [
    { id:'a', type:'fill', title:'填空：互文阅通读', prompt:'研究新约引用旧约时，先回到旧约出处，阅通读原段落及其____。', answer:'上下文', reference:'上下文', explanation:'旧约原处境是理解新约引用的重要基础。' },
    { id:'b', type:'short', title:'实战：比较引用', prompt:'比较路加福音 4:16–21 与以赛亚书 61:1–2：请列出一项连续之处和一项需要进一步研究的差异。', placeholder:'连续之处：……；需要研究的差异：……', reference:'两处都涉及受膏者、传好信息、释放被掳等盼望；路加记载耶稣宣告经文今日应验，且引用范围与以赛亚文本的完整段落存在值得文本观察的差异。', explanation:'先准确指出文本现象，再谨慎讨论作者为何这样引用。' },
    { id:'c', type:'select', title:'判断：引用的第一步', prompt:'看到新约引用旧约，第一步最适合做什么？', options:['只看新约经节，不通读旧约','回到旧约原段落，理解其历史和文学上下文','先把它套入当代新闻'], answer:'回到旧约原段落，理解其历史和文学上下文', reference:'先通读旧约原处境，再看新约如何使用。', explanation:'这能避免断章取义，也帮助看见救赎历史中的发展。' }
  ],
  '3-0': [
    { id:'a', type:'fill', title:'填空：神学方法', prompt:'圣经神学追踪启示在历史中的____；系统神学综合全本圣经的教义教导。', answer:'展开', reference:'展开', explanation:'两者关注角度不同，却能彼此帮助。' },
    { id:'b', type:'short', title:'实战：并通读两段经文', prompt:'比较以弗所书 2:8–10 与雅各书 2:14–26。分别写出两段在回应什么问题，再说明如何避免让一段取消另一段。', placeholder:'以弗所书关注：……；雅各书关注：……；神学综合：……', reference:'以弗所书强调救恩不是靠行为赚取；雅各书反对没有行为、没有实际表现的空洞信心。应先分别通读清论题，再综合理解信心与行为的关系。', explanation:'不要只用一句口号抹平两段的论证重点。' },
    { id:'c', type:'select', title:'判断：神学神学综合', prompt:'两段经文看起来有张力时，首先应该：', options:['删去其中一段的意义','分别确认语境、对象和论题，再寻求神学综合','只保留自己最熟悉的语境解释'], answer:'分别确认语境、对象和论题，再寻求神学综合', reference:'先正确语境解释局部，再进行整本圣经的神学综合。', explanation:'神学神学综合不能代替具体释经。' }
  ],
  '3-1': [
    { id:'a', type:'fill', title:'填空：当代应用路径', prompt:'从经文走向今天，先确认原意，再提炼跨时代的____，最后考虑今日处境。', answer:'原则', reference:'原则', explanation:'当代应用应当从经文原意生长出来。' },
    { id:'b', type:'short', title:'实战：当代应用桥梁', prompt:'阅通读路加福音 10:25–37。分别写出当时听众面对的挑战、段落揭示的邻舍原则，以及今天一个具体当代应用。', placeholder:'当时挑战：……；原则：……；今天当代应用：……', reference:'耶稣挑战听众对“谁是我的邻舍”的边界设定；邻舍是以怜悯行动接近有需要的人；今日当代应用应具体表现为跨越身份边界的怜悯行动，而非泛泛说“要做好人”。', explanation:'当代应用需要经过原意和原则的桥梁，不能只写个人联想。' },
    { id:'c', type:'select', title:'判断：福音当代应用', prompt:'合乎福音的当代应用应当：', options:['只给出道德命令，不提神的作为','从经文原意出发，留意神的作为、基督救赎和信徒回应','只讲个人感受'], answer:'从经文原意出发，留意神的作为、基督救赎和信徒回应', reference:'福音当代应用不是脱离救赎的道德口号。', explanation:'当代应用既认真对待经文命令，也要放在神恩典的作为中理解。' }
  ],
  '3-2': [
    { id:'a', type:'fill', title:'填空：释经摘要', prompt:'一份可靠的释经摘要，每个重要判断都应有具体的经文____。', answer:'证据', reference:'证据', explanation:'通读者应能沿着证据理解结论如何得出。' },
    { id:'b', type:'short', title:'实战：写作提纲', prompt:'选一段 5–10 节经文，为 300–500 字释经摘要拟定四个小标题，并指出至少三处要引用的文本证据。', placeholder:'一、段落主旨……\n二、结构文本观察……\n三、神学意义……\n四、当代应用……', reference:'提纲可包括段落主旨、上下文与结构、关键词或背景、神学意义和当代应用；证据应标明具体节数，并注明仍不确定的问题。', explanation:'评分重点是结构清楚、证据具体、推论边界诚实，而不是术语数量。' },
    { id:'c', type:'select', title:'判断：表达质量', prompt:'释经摘要中遇到学界或教会传统存在争议的问题，最恰当的写法是：', options:['隐藏争议，写成没有疑问的事实','说明主要观点与证据，并标明自己的判断及其限度','只列出个人结论，不提供证据'], answer:'说明主要观点与证据，并标明自己的判断及其限度', reference:'有争议处应谨慎表述，清楚区分事实、语境解释和判断。', explanation:'严谨不等于假装没有争议，而是诚实说明证据和语境解释边界。' }
  ]
}

type LessonQuiz = {
  question: string
  options: string[]
  answer: number
  explanation: string
}

const lessonQuizzes: Record<string, LessonQuiz> = {
  '0-0': { question: '通读腓立比书 2:1–4 时，最稳妥的第一步是什么？', options: ['先挑出最喜欢的一节作为主题', '文本观察连接词、重复表达，并通读完整段落', '先查每个词的希腊文词根', '直接把经文当代应用到某个具体的人身上'], answer: 1, explanation: '先文本观察段落整体与文本线索，再语境解释单句；原文工具不能取代上下文阅通读。' },
  '0-1': { question: '判断一个段落是否结束，哪项证据最有帮助？', options: ['页面刚好换页', '现代译本出现了小标题', '人物、场景或主题发生转换，且前一论述已完成', '这一节刚好是熟悉的金句'], answer: 2, explanation: '段落边界应综合主题、场景、说话对象和论证完整度判断；排版标题只能作为参考。' },
  '0-2': { question: '在以弗所书 2:8–10 中，第 10 节与前文最适合怎样理解？', options: ['行为是赚取救恩的条件', '行为与恩典完全无关', '善行是神在基督里拯救并更新人的结果与目的', '第 10 节开启了一个毫无关联的新主题'], answer: 2, explanation: '8–9 节强调救恩本乎恩、借着信，不出于行为；10 节说明蒙恩的人在基督里被造，为要行善。' },
  '1-0': { question: '为什么语境解释启示文学时要特别留意文体？', options: ['因为其中每个图像都对应一条现代新闻', '因为象征、异象和旧约意象需要按文学语境语境解释', '因为启示文学不需要上下文', '因为它只表达作者个人情绪'], answer: 1, explanation: '文体影响表达方式。启示文学使用象征和异象，应先查考段落及圣经内部的意象脉络。' },
  '1-1': { question: '语境解释诗篇 1:1–3 的“像一棵树”，最重要的限制是什么？', options: ['把树的每个生物特征都变成教义', '只查树木百科全书', '根据诗篇上下文判断比喻强调的相似点', '认为比喻没有真实意义'], answer: 2, explanation: '比喻通常强调特定相似点。这里要文本观察栽在溪水旁、按时结果子等如何描绘义人的生命状态。' },
  '1-2': { question: '遇到和合本长句通读不懂，哪种方法最合理？', options: ['只背每个生僻词的词典释义', '先找主谓宾，再辨认修饰、条件、原因和结果', '跳过整段，只通读小标题', '立即用自己的观点替换原句'], answer: 1, explanation: '先拆解句法关系，再用现代汉语复述，有助于理解而不取代经文。' },
  '2-0': { question: '使用历史背景资料时，以下哪种做法最严谨？', options: ['把所有背景推测当作经文明说', '背景知识越多，语境解释就一定越准确', '区分经文明说、可靠历史资料与仍不确定的推论', '用背景资料取代经文上下文'], answer: 2, explanation: '释经需要标明证据层级。合理推论不能冒充经文本身明确陈述的事实。' },
  '2-1': { question: '一个希腊文或希伯来文词有多个词义时，如何判断它在本节的意思？', options: ['把词典列出的所有意思都放进去', '只选择最神秘的意思', '结合上下文、搭配、句法和作者用法判断', '完全忽略句子结构'], answer: 2, explanation: '词义由具体语境限定。词典提供可能性，不能代替对当前句子的分析。' },
  '2-2': { question: '研究路加福音 4:16–21 对以赛亚书的引用，第一步应当做什么？', options: ['只看网络上的一句语境解释', '回到以赛亚书原段落及其上下文', '先把经文套进今天的政治事件', '只比较两个译本的标点'], answer: 1, explanation: '先理解旧约原处境，再文本观察路加如何引用和呈现应验，才能看清互文关系。' },
  '3-0': { question: '圣经神学与系统神学的关系，哪项表述正确？', options: ['两者完全相同', '圣经神学追踪启示在历史中的展开，系统神学综合全本圣经的教义教导', '系统神学可以跳过经文原意', '圣经神学只研究旧约'], answer: 1, explanation: '两者关注角度不同、彼此帮助；都不能用教义标签取代具体经文的语境解释。' },
  '3-1': { question: '从经文走向今天的当代应用，最合理的路径是什么？', options: ['先想到一个生活建议，再找经文支持', '只重复当时文化细节', '先确认原意，再找跨时代原则并考虑今日处境', '把经文变成不带福音的道德口号'], answer: 2, explanation: '当代应用应从经文原意与中心原则生长出来，同时考虑原处境和今日处境的异同。' },
  '3-2': { question: '一份有证据的释经摘要，最重要的质量标准是什么？', options: ['使用尽可能多的神学术语', '结论能由清楚的经文证据支持，并诚实标出不确定处', '只写个人感受', '不需要说明上下文'], answer: 1, explanation: '释经表达要让通读者看见论点如何从文本证据得出；不确定之处应明确标注。' }
}


type ExamQuestion = { question: string; options: string[]; answer: number; explanation: string }
const unitExams: ExamQuestion[][] = [
  [
    { question: '一段经文的主旨应当怎样确定？', options: ['选最熟悉的一节', '综合段落结构、重复词和论证推进', '先决定当代应用再找证据', '只看现代小标题'], answer: 1, explanation: '主旨应覆盖整段，并能语境解释文本中的主要线索。' },
    { question: '“所以”在书信论证中通常提示什么？', options: ['新的作者', '结论或行动回应', '时间地点变化', '诗歌平行句'], answer: 1, explanation: '“所以”常把前面的事实或理由连接到结论、劝勉。' },
    { question: '如果一个段落标题只能概括其中一节，最可能说明什么？', options: ['标题一定正确', '还没有充分文本观察整段', '经文不需要分段', '每节经文都互不相关'], answer: 1, explanation: '段落标题应尽量覆盖整段的中心，而不是只抓住一句。' }
  ],
  [
    { question: '通读启示文学中的象征，最可靠的起点是什么？', options: ['猜测现代事件', '查看上下文及圣经内部意象', '把所有细节逐一寓意化', '忽略文体'], answer: 1, explanation: '象征需要在文学语境和圣经内部脉络中语境解释。' },
    { question: '语境解释比喻时应当避免什么？', options: ['寻找主要相似点', '文本观察上下文', '把每个细节都无限延伸成教义', '比较段落主题'], answer: 2, explanation: '比喻通常强调特定相似点，不能任意扩展。' },
    { question: '和合本长句难懂时，第一步适合做什么？', options: ['直接跳过', '先拆句法和逻辑关系', '先写个人感受', '只查单个词典'], answer: 1, explanation: '先辨认主干、修饰、条件、原因和结果，再复述整句。' }
  ],
  [
    { question: '历史背景资料在释经中的作用是什么？', options: ['取代经文本身', '帮助照亮原始处境，但不能凌驾经文', '把推测变成事实', '只用于增加术语'], answer: 1, explanation: '背景是辅助证据，应区分经文明说、可靠资料和推论。' },
    { question: '一个原文词有多个词义，如何判断当前含义？', options: ['全部含义都放进去', '选择最少见的含义', '结合上下文、搭配和句法', '只看词根'], answer: 2, explanation: '词典列出可能性，具体语境决定本处含义。' },
    { question: '研究新约引用旧约，应该先做什么？', options: ['先套用今天的事件', '回到旧约引用原段落及上下文', '只看新约小标题', '只比较标点'], answer: 1, explanation: '先理解旧约原处境，再文本观察新约作者如何引用和当代应用。' }
  ],
  [
    { question: '圣经神学主要关注什么？', options: ['只整理主题词', '追踪启示在救赎历史中的展开', '取代释经', '只研究新约'], answer: 1, explanation: '圣经神学追踪圣经启示在历史中的发展与关联。' },
    { question: '从经文走向当代应用的正确次序是什么？', options: ['先想当代应用再找经文', '确认原意、提炼原则、考虑今日处境', '只复述古代文化', '只讲道德要求'], answer: 1, explanation: '当代应用应从文本原意生长出来，并谨慎处理处境差异。' },
    { question: '一份可靠的释经摘要必须具备什么？', options: ['大量术语', '清楚论点、具体经文证据及诚实的不确定性', '只有个人感受', '无需上下文'], answer: 1, explanation: '通读者应能沿着文本证据理解结论如何得出。' }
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

  const [taskAnswers, setTaskAnswers] = useState<Record<string, string>>(() => {
    try { return JSON.parse(localStorage.getItem('scripture-journey:training:task-answers') || '{}') as Record<string, string> } catch { return {} }
  })
  const [taskSubmitted, setTaskSubmitted] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem('scripture-journey:training:task-submitted') || '[]') as string[] } catch { return [] }
  })



  useEffect(() => { localStorage.setItem('scripture-journey:training:completed', JSON.stringify(completed)) }, [completed])
  useEffect(() => { localStorage.setItem('scripture-journey:training:quiz-answers', JSON.stringify(quizAnswers)) }, [quizAnswers])
  useEffect(() => { localStorage.setItem('scripture-journey:training:quiz-submitted', JSON.stringify(quizSubmitted)) }, [quizSubmitted])
  useEffect(() => { localStorage.setItem('scripture-journey:training:practice-drafts', JSON.stringify(practiceDrafts)) }, [practiceDrafts])
  useEffect(() => { localStorage.setItem('scripture-journey:training:practice-saved', JSON.stringify(practiceSaved)) }, [practiceSaved])
  useEffect(() => { localStorage.setItem('scripture-journey:training:reflection-notes', JSON.stringify(reflectionNotes)) }, [reflectionNotes])
  useEffect(() => { localStorage.setItem('scripture-journey:training:error-notebook', JSON.stringify(errorNotebook)) }, [errorNotebook])
  useEffect(() => { localStorage.setItem('scripture-journey:training:exam-answers', JSON.stringify(examAnswers)) }, [examAnswers])
  useEffect(() => { localStorage.setItem('scripture-journey:training:exam-results', JSON.stringify(examResults)) }, [examResults])
  useEffect(() => { localStorage.setItem('scripture-journey:training:task-answers', JSON.stringify(taskAnswers)) }, [taskAnswers])
  useEffect(() => { localStorage.setItem('scripture-journey:training:task-submitted', JSON.stringify(taskSubmitted)) }, [taskSubmitted])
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
          <p className="training-lead">从通读懂一句话，到通读懂一整段经文；本课程围绕圣经文本的语言特征、文学体裁与释经原则展开，依次训练文本文本观察、语境分析、历史背景考察、正典关联、神学综合及当代当代应用等基本能力。</p>
          <div className="training-meta">
            <span><BookOpen size={15} /> 4 个单元 · 12 课</span>
            <span><Clock3 size={15} /> 每课约 20–35 分钟</span>
            <span><PenLine size={15} /> 文本研通读、结构分析、方法训练与学习评估</span>
          </div>
        </div>
      </section>

      <section className="training-intro">
        <div className="container training-intro-grid">
          <div>
            <span className="training-overline">LEARNING PATH</span>
            <h2>课程目标与学习成果</h2>
            <p>本课程旨在帮助学习者在既有圣经阅通读与属灵操练的基础上，系统建立圣经语言、文学与释经方法方面的基础知识。课程不以重新学习圣经基础内容为主要目标，也不以学术理论取代信仰实践，而是通过对文本语言、文学体裁、历史文化背景及释经原则的研习，提升对经文语境、文本结构与核心信息的理解能力。学习者将循序掌握文本文本观察、语境分析、释经论证与神学综合等基本方法，并在尊重经文原意的前提下，建立具体经文与整本圣经信息之间的联系。</p>
          </div>
          <div className="training-principles">
            <div><strong>01</strong><span>先文本观察，再语境解释</span></div>
            <div><strong>02</strong><span>先通读上下文，再查资料</span></div>
            <div><strong>03</strong><span>结论必须有经文证据</span></div>
            <div><strong>04</strong><span>从原意走向神学与当代应用</span></div>
          </div>
        </div>
      </section>

      <section className="training-curriculum">
        <div className="container">
          <div className="training-section-heading">
            <div><span className="training-overline">THE CURRICULUM</span><h2>课程架构</h2></div>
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
                <small>{lessonScriptures[lessonKey].context} · 建议先通通读经文，再进行文本文本观察与释经练习。</small>
              </section>
              <div className="lesson-content">
                {currentLesson.content.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
              </div>
              <div className="lesson-practice"><span>应用练习</span><p>{currentLesson.practice}</p></div>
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
                  <div><span className="training-overline">FIELD PRACTICE · APPLY</span><h4>本课练习与评估</h4><p>每课设置多种题型，包括概念填空、文本文本观察、简答分析及释经情境判断，以评估概念理解、证据辨识与方法运用能力。全课程共设 36 道练习。</p></div>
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
              <div className="lesson-reflection"><span>课后反思</span><p>{currentLesson.reflection}</p></div>
              <div className="lesson-actions">
                <button className={isComplete ? 'lesson-complete done' : 'lesson-complete'} onClick={toggleComplete}>{isComplete ? <CheckCircle2 size={17} /> : <BookOpen size={17} />}{isComplete ? '已完成' : '标记课程完成'}</button>
                <button className="lesson-next" onClick={() => { if (activeLesson < currentModule.lessons.length - 1) setActiveLesson(activeLesson + 1); else if (activeModule < modules.length - 1) { setActiveModule(activeModule + 1); setActiveLesson(0) } else setShowLesson(false) }}>下一课 <ArrowRight size={16} /></button>
              </div>
            </article>
          )}

          <section className="training-workbench">
            <div className="workbench-heading">
              <div><span className="training-overline">YOUR STUDY RECORD</span><h2>学习档案</h2><p>课程进度、练习草稿及复习记录保存在当前浏览器。</p></div>
              <div className="learning-score"><strong>{learningScore}</strong><span>综合学习得分 / 100</span></div>
            </div>
            <div className="learning-stats">
              <div><strong>{completed.length}<small>/12</small></strong><span>已完成课次</span></div>
              <div><strong>{practiceSaved.length}</strong><span>已保存练习</span></div>
              <div><strong>{quizCorrect}<small>/{quizSubmitted.length}</small></strong><span>测验正确题数</span></div>
              <div><strong>{totalExamAttempts}<small>/4</small></strong><span>已完成评估</span></div>
            </div>
            <div className="workbench-columns">
              <div className="workbench-card">
                <div className="workbench-card-title"><PenLine size={18}/><div><strong>释经分析写作</strong><small>LESSON {currentModule.number}.{String(activeLesson + 1).padStart(2, '0')}</small></div></div>
                <p className="workbench-prompt">{currentLesson.practice}</p>
                <label className="practice-label" htmlFor="practice-answer">文本文本观察与释经分析</label>
                <textarea id="practice-answer" value={practiceDrafts[lessonKey] || ''} onChange={(event) => setPracticeDrafts((items) => ({ ...items, [lessonKey]: event.target.value }))} placeholder="请记录段落结构、文本证据、语境解释过程及尚待查证的问题。" rows={7}/>
                <div className="practice-footer"><span>{(practiceDrafts[lessonKey] || '').trim().length} 字符 · 草稿自动保存</span><button onClick={savePractice} disabled={!(practiceDrafts[lessonKey] || '').trim()}>保存练习</button></div>
                <div className="ai-grading-notice"><strong>AI 释经评阅 · 功能接入准备中</strong><p>现阶段系统仅提供释经分析草稿的保存功能。AI 评阅功能须在完成用户身份验证及服务端密钥管理后启用，以确保接口与凭证安全。功能启用后，将从文本证据、上下文处理、推理过程及神学准确性等维度提供反馈。</p></div>
              </div>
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
              ['01', '通读', '通通读完整段经文，初步掌握文本内容与整体脉络。'],
              ['02', '文本观察', '标记重复词语、连接表达、人物关系及情节或论述转折。'],
              ['03', '结构分析', '判断段落范围，分析文本结构与论述层次。'],
              ['04', '语境解释', '结合上下文、文学体裁及相关历史文化背景进行语境解释。'],
              ['05', '神学综合', '考察经文与正典整体主题及福音信息之间的关系。'],
              ['06', '当代应用', '在尊重经文原意的基础上，提出合宜的当代信仰实践。']
            ].map(([number, title, description]) => <div className="method-card" key={number}><span>{number}</span><strong>{title}</strong><p>{description}</p></div>)}
          </div>
        </div>
      </section>
    </div>
  )
}
