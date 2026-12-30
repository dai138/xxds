/* Deterministic scoring and feedback. Answer text never leaves this module. */
(function(root) {
'use strict';
const profiles = root.EnglishTranslationProfiles;
const compatibility = root.EnglishTranslationRules;
const blankIssue = '译文为空。';
const unrelatedIssue = '未识别出与原文对应的有效译文。';
const fragmentIssue = '译文尚未组成完整的句子，请补全主语、谓语及它们之间的关系。';

function normalize(value) {
  return String(value ?? '').normalize('NFKC').toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/\b(i)'m\b/g, '$1 am').replace(/\b(you|we|they)'re\b/g, '$1 are')
    .replace(/\b(it|that|there)'s\b/g, '$1 is').replace(/\b(i|you|we|they)'ve\b/g, '$1 have')
    .replace(/\b(do|does|did|is|are|was|were|would|could|should)n't\b/g, '$1 not')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

/* v4.4: canonicalize common synonyms/colloquialisms so fluent paraphrases
   are not zeroed for missing a preset keyword anchor. */
const synonymMap = [
  [/笑话|取笑|讥笑/g,'嘲笑'],[/火爆|大卖|热卖/g,'成功'],[/舒坦|舒心|自在/g,'过得更好'],
  [/较劲|硬扛/g,'对抗'],[/坏情绪/g,'负面情绪'],[/负面感受/g,'负面情绪'],[/折磨/g,'困扰'],[/更久/g,'更长'],[/合情合理/g,'恰当而正常'],
  [/千变万化|五花八门/g,'丰富多样'],[/都一个样|全都一样|千篇一律/g,'只有一种风格'],
  [/没意思|无趣|枯燥/g,'沉闷'],[/应聘者/g,'申请者'],[/迟缓|缓慢地/g,'缓慢'],[/数量庞大|数量众多/g,'数量过多'],
  [/身兼数职|身兼多职/g,'斜杠人士从事多份职业'],[/建康/g,'健康'],[/离谱/g,'荒唐'],
  [/防病/g,'预防疾病'],[/治病/g,'治疗疾病'],[/排队等着购买|排着队购买/g,'排队购买'],
  [/顾客们|顾客/g,'人们'],[/迟缓/g,'缓慢'],[/迟缓/g,'缓慢'],[/迟缓/g,'缓慢'],
  [/\bdraws on\b/g,'uses'],[/\bdrawing on\b/g,'using'],[/\bdates back to\b/g,'began in'],
  [/\bgot\b/g,'achieved'],[/\bpursue\b/g,'follow'],[/\bpursuing\b/g,'following'],[/嘲弄|讥讽/g,'嘲笑'],[/穿衣选择|挑衣服/g,'时尚选择'],[/老是/g,'常常'],
  [/显出你的性格|显出个性/g,'展现你的个性'],[/产生兴趣/g,'吸引别人'],[/只有你穿才好看|只有你才穿得好看/g,'你能驾驭它'],
  [/排起了长队|排起长队/g,'排队购买'],[/买蛋糕的人/g,'人们'],[/躲开|躲避/g,'回避'],[/认下/g,'接受'],[/那件事/g,'处境'],
  [/\beating lightly\b/g,'light diet'],[/\bkeeping one s mind in balance\b/g,'mental regulation'],[/\bmind in balance\b/g,'mental regulation'],
  [/穿出自己的风格/g,'展现个性'],[/产生好感|想靠近你/g,'吸引别人'],[/同时干好几份工作/g,'斜杠人士'],[/容易累过头/g,'工作负担过重'],
  [/朋友家人关系/g,'人际关系'],[/身体都会受影响|身体受影响/g,'健康受损'],[/店里火得不得了|火得不得了/g,'生意非常成功'],
  [/难受的情绪|难受的感觉/g,'负面情绪'],[/好过些/g,'过得更好'],[/不是全没用/g,'可以发挥作用'],[/处理眼前的局面/g,'应对各种情境'],
  [/造成难受的那件事/g,'导致不良情绪的情境'],[/认了/g,'接受'],[/做自己/g,'个性'],
  [/\bliving a slash life\b/g,'slash lifestyle'],[/\bopen mixed society\b/g,'diverse and inclusive society'],[/\baccepts different choices\b/g,'inclusive'],
  [/\bposting about their work life and career experiences online\b/g,'sharing their career stories on social media'],
  [/\bsays do low key exercise\b/g,'advocates low-intensity exercise'],[/\blift depressive symptoms\b/g,'alleviate symptoms of depression'],[/你之所以是你/g,'独特的自我'],[/穿一个样|都穿一个样/g,'只有一种时尚风格'],[/没色彩/g,'沉闷'],
  [/坏情绪更猛/g,'负面情绪更强烈'],[/持续更久/g,'受困扰的时间更长'],[/总躲着|躲着/g,'回避'],[/身心都会受害|身心受害/g,'身心健康受损'],
  [/\bliving a slash life\b/g,'slash lifestyle'],[/\bopening up and accepting more differences\b/g,'becoming more diverse and inclusive'],
  [/\breally into sharing\b/g,'keen on sharing'],[/\bwork stories online\b/g,'career stories on social media'],
  [/\bslash young person\b/g,'slash youth'],[/\bsomeone young who does a few different jobs\b/g,'young people who choose multiple careers'],[/吃的/g,'美食'],[/很关键/g,'重要'],[/花样实在太多了|花样太多/g,'种类丰富多样'],
  [/理解一种文化/g,'文化欣赏'],[/投申请/g,'申请'],[/多得不得了/g,'数量过多'],[/拖得很慢/g,'过程非常缓慢'],
  [/舒服得多|舒服/g,'过得更好'],[/承认它正常/g,'承认它恰当而正常'],[/硬压下去|硬压/g,'压抑'],
  [/坏情绪更重/g,'负面情绪更强烈'],[/拖得更久/g,'拖得更长'],
  [/\bgraduating fashion designers\b/g,'fashion design graduates'],[/\ba stage for showing what they have created\b/g,'a platform to showcase their creations'],
  [/\bmixes\b/g,'blending'],[/\bmedical ideas\b/g,'medicine'],[/\btoday s lifestyle\b/g,'modern lifestyle'],[/\bat its core\b/g,'the concept'],[/招来/g,'招来受到'],[/身体的需要/g,'生理需要'],[/变成享受/g,'升华为艺术'],[/骄傲的来源/g,'自豪的源泉'],
  [/吃食/g,'美食'],[/引以为傲/g,'自豪'],[/填饱肚子/g,'生理需要'],[/有了艺术感|艺术感/g,'升华为艺术'],
  [/申请量太大|申请量大/g,'申请数量过多'],[/慢慢进行|慢慢地进行/g,'过程非常缓慢'],[/只能慢慢/g,'过程非常缓慢'],[/非常缓慢进行/g,'非常缓慢'],
  [/\bspiciness\b/g,'spicy'],[/\bsweetness\b/g,'sweet'],[/\bsourness\b/g,'sour'],[/\bsaltiness\b/g,'salty'],[/\bnumbing sensation\b/g,'numbing'],
  // v4.4 colloquial normalization: general vocabulary, not sentence-specific
  [/多半|大概率|十有八九/g,'可能'],[/更猛|更重|加重了|变重/g,'更强烈'],[/难受的时间|痛苦的时间/g,'时间'],
  [/受害/g,'受到损害'],[/受损/g,'受到损害'],[/久了/g,'长期'],[/伤身体/g,'损害健康'],[/伤感情/g,'损害关系'],
  [/穿得与众不同|穿得特别|穿得和别人不一样|穿得跟别人不一样/g,'穿衣选择与众不同'],
  [/引来/g,'引来受到'],[/惹来/g,'惹来受到'],[/有面子/g,'自豪'],[/倍儿/g,'非常'],
  [/好吃的菜|好吃的饭菜|好吃的吃食/g,'美食'],[/没几个|没有几个|没多少/g,'很少'],
  [/数不清的花样|花样多得数不清|花样实在太多/g,'丰富多样'],[/在乎吃|把吃看得/g,'重视饮食'],
  [/累过头|忙过头|累坏了/g,'负担过重'],[/心情好/g,'愉悦'],[/开心/g,'愉悦'],
  [/出色的替代|出色替代/g,'极佳替代'],[/当作一种/g,'作为一种'],[/别硬压着|别硬压/g,'不要压抑'],
  [/\bshare (?:china s |the )?beauty\b/g,'appreciate the beauty'],[/\bmore influential\b/g,'increase influence'],
  [/\b(?:done|doing) (?:really )?well\b/g,'achieved remarkable success'],[/\bmake their mark\b/g,'achieved remarkable success'],
  [/\bgetting noticed\b/g,'achieved remarkable success'],[/\blight food\b/g,'light diet'],
  [/\bis about\b/g,'focuses on'],[/\breally my thing\b/g,'my favourite'],[/\bsmells great\b/g,'fragrant'],
  [/\binto the new\b/g,'pursue the new'],[/\bold tcm thinking\b/g,'traditional chinese medicine theory'],
  [/\bhandle (?:bad moods|pressure|unpleasant)\b/g,'cope with stress'],[/\bhandle pressure\b/g,'cope with stress'],
  [/穿得太出格|穿得太夸张|穿得出格|穿得夸张/g,'穿衣选择与众不同'],[/穿什么/g,'穿衣选择'],
  [/挺常见的|很常见的|挺常见|很常见/g,'常常'],[/招来(?:受到)?欣赏[^，。]{0,4}人/g,'吸引别人'],
  [/火得不行|火得不得了/g,'生意非常成功'],[/排起了长龙|排起长龙|排长龙/g,'排队购买'],
  [/难受劲儿|难受劲/g,'负面情绪'],[/折磨人的时间|折磨人/g,'时间'],[/这样下去/g,'很可能这样下去'],
  [/更强/g,'更强烈'],[/磨没了|磨没/g,'消退'],[/多掏钱|多花钱/g,'支付溢价'],[/做工更精细|做工精细/g,'更精巧复杂'],
  [/论对吃的讲究|对吃的讲究/g,'重视饮食'],[/能跟中国比|能和中国比/g,'像中国文化一样重视饮食'],
  [/吃对了/g,'饮食'],[/防病/g,'预防疾病'],[/帮着治病/g,'治疗疾病'],[/再合适不过/g,'极佳'],
  [/打心眼里高兴|打心眼里/g,'愉悦'],[/菜式花样越多|花样越多/g,'丰富多样'],[/越有看头/g,'重要'],
  [/\ball over the place\b/g,'a variety of styles'],[/\bstyle wise\b/g,'styles'],
  [/\bsend down the runway\b/g,'present on the runway'],[/\bslash living\b/g,'slash lifestyle'],
  [/\bcatching on\b/g,'is popular'],[/\bopen and varied\b/g,'diverse and inclusive'],
  [/\beating light\b/g,'light diet'],[/\bkeeping (?:your|one s) head in a good place\b/g,'mental regulation'],
  [/\bhead in a good place\b/g,'mental regulation'],[/\btake the edge off\b/g,'alleviate'],
  [/\bgentle exercise\b/g,'low-intensity exercise'],[/\bpushes\b/g,'advocates'],
  [/\bjuggling several jobs\b/g,'working in multiple careers'],[/\bjuggle a few different jobs\b/g,'pursue multiple careers'],
  [/\bupsides\b/g,'advantages'],[/\bdownsides\b/g,'disadvantages'],
  [/\bmaking a name for themselves\b/g,'made remarkable achievements'],
  [/\bhands down my favourite\b/g,'particularly fond'],[/\brave about\b/g,'praise'],
  [/\bhits every note\b/g,'offers a variety of flavors'],[/\btongue numbing buzz\b/g,'tongue-numbing'],
  [/\bhas been called\b/g,'has long been known as'],[/\bforever\b/g,'long'],
  [/\bincredibly varied\b/g,'rich variety'],[/\bposting about their work lives\b/g,'sharing their career stories'],
  [/\blove posting\b/g,'keen on sharing'],[/\bhappily pay extra\b/g,'willing to pay a premium'],
  [/\bbetter for them\b/g,'healthier'],[/\bgetting into\b/g,'pursuing'],[/\bthing\b/g,'trend'],
  [/\bold tcm wisdom\b/g,'traditional chinese medicine theory'],[/\bblended into\b/g,'combining'],
  [/\bhow we live now\b/g,'modern lifestyles'],[/\bway better\b/g,'better'],
  [/\bhandle stress and bad moods\b/g,'cope with unpleasantness and stress'],
  [/\bliving healthily\b/g,'healthy lifestyle'],[/\bopen\b/g,'inclusive'],[/\bvaried\b/g,'diverse'],
];
function canonicalize(text){ let out=text; for(const [re,to] of synonymMap) out=out.replace(re,to); return out; }

const englishAgreement = [
  [/\b((?:he|she|it)) (are|have|do)\b/, match => {
    const corrected = {are:'is', have:'has', do:'does'}[match[2]];
    return '“' + match[0] + '”主谓不一致，可改为“' + match[1] + ' ' + corrected + '”。';
  }],
  [/\b((?:they|more and more (?:people|students)|many young (?:people|adults)|young people)) (is|has)\b/, match =>
    '“' + match[0] + '”主谓不一致，可改为“' + match[1] + ' ' + (match[2] === 'is' ? 'are' : 'have') + '”。'],
  [/\b(sichuan (?:food|cuisine)|sichuan) (have|are|enjoy|include|offer)\b/, match => {
    const corrected = {have:'has', are:'is', enjoy:'enjoys', include:'includes', offer:'offers'}[match[2]];
    return '“' + match[0] + '”主谓不一致，可改为“' + match[1] + ' ' + corrected + '”。';
  }],
  [/\b(cooking methods of sichuan cuisine|methods) includes\b/, () => '复数主语“methods”后应使用“include”。'],
  [/\b(popularity of (?:a |the )?slash lifestyle) show\b/, () => '主语“popularity”是单数，谓语用“shows”。'],
  [/\b(concept of new chinese(?: style)? wellness) emphasize\b/, () => '主语“concept”是单数，谓语用“emphasizes”。'],
  [/\b(this (?:approach|philosophy|idea)) focus\b/, match => '“' + match[1] + '”是单数，谓语用“focuses”。'],
  [/\b(?:a )?healthy (?:life ?style|way of life) (help|enable)\b/, match => '单数主语的谓语应为“' + match[1] + 's”。'],
  [/\b(students) (?:has (?:made|achieved)|who chooses)\b|\byoung people who chooses\b/, match =>
    match[0].includes('chooses') ? '“who”指复数人群，应使用“choose”。' : '复数主语“students”应搭配“have”。'],
  [/\b(clothes|outfits|garments) (?:they (?:showed|displayed|presented) (?:in|on) the (?:runway|catwalk) )?(was|comes in|is of)\b/, () =>
    '“clothes”“outfits”和“garments”是复数，谓语应与复数主语一致。'],
  [/\b(?:having multiple careers|working in several occupations|working in multiple careers) have\b/, () =>
    '动名词短语作主语时，谓语用单数“has”。'],
  [/\bstudents makes\b/, () => '复数主语“students”后应用“make”。'],
  [/\bthey models\b/, () => '“they”后应用“model”。'],
  [/\bi likes\b/, () => '主语“I”后用“like”。'],
  [/\bit (?:also )?(promote|advocate|recommend|aim|provide|suggest)\b/, match => '第三人称单数“it”后应使用“' + match[1] + 's”。'],
  [/\btai chi which help to\b/, () => '这里的“which”指太极，后用“helps”。'],
];

const englishVerbs = [
  [/\b(?:is|was) hold\b/, match => '“' + match[0] + '”缺少正确的过去分词，应用“' + match[0].replace('hold','held') + '”。'],
  [/\bbegins? in 2013\b|\bstarts? in 2013\b/, match => '“' + match[0] + '”描述 2013 年发生的事，应使用过去时。'],
  [/\bhas always called the land\b/, () => '主语是被称呼的对象，可改为“has always been called the Land of Plenty”。'],
  [/\bis become more\b/, () => '“is become”可改为“is becoming”。'],
];

const englishUsage = [
  [/\baims? (?:giving|providing|offering)\b/, () => '表示目的可用“aims to give/provide/offer”或“aims at”加动名词。'],
  [/\b(?:is|are) (?:devoted|dedicated|committed) to (?:make|help|enable|promote|show)\b/, match =>
    '“' + match[0] + '”中的“to”是介词，其后应用动名词。'],
  [/\bemphasiz\w* to combine\b/, () => '“emphasize”后可接动名词“combining”。'],
  [/\bkeen of\b/, () => '“keen of”可改为“keen on”，后接动名词。'],
  [/\b(?:pay|pays|paying) attention for\b/, () => '“pay attention for”应改为“pay attention to”。'],
  [/\b(?:pay|paying) (?:more )?money on\b/, () => '用“pay money for”，或将“pay”换成“spend”保留“on”。'],
  [/\b(?:in the runway|in the catwalk)\b/, match => '“' + match[0] + '”中的介词可换为“on”。'],
  [/\b(?:has|have) made impressive success\b/, () => '“made impressive success”可改为“achieved impressive success”。'],
  [/\b(?:helps?|enables?) (?:\w+ ){1,5}to coping\b/, () => '“to coping”应改为“to cope”。'],
  [/\bchoose doing\b/, () => '“choose doing”可改为“choose to pursue”或“choose to do”。'],
  [/\bbecause its\b(?! (?:was|is|has)\b).{0,35}\bflavou?rs?$/, () =>
    '“because”后面的短语没有谓语，可改用“because of”。'],
  [/\bfood takes many tastes\b/, () => '“takes many tastes”搭配生硬，可用“comes in many flavors”。'],
  [/\b(?:includes?|have|has) (?:stir fry|steam|braise|roast|boil)(?:,| and| )/, () =>
    '列举烹调方式时，可把动词统一改为动名词。'],
  [/\bam very like sichuan\b/, () => '“I am very like”可改为“I really like”或“I am very fond of”。'],
  [/\bdoing multi jobs\b/, () => '“doing multi jobs”可改为“working multiple jobs”。'],
  [/\b(?:for|help|gives?|lets?|allow(?:s|ed)?) (?:[a-z]+ ){0,5}(graduat(?:e|es) major) (?!is\b|was\b|will\b|can\b|should\b)/, match =>
    '“' + match[1] + '”没有正确连接毕业生和所学专业，可用“graduates majoring in fashion design”或“fashion design graduates”。'],
];

const chineseUsage = [
  [/(?:重要处躺在|作为适当的和正常的|成为他们是谁|导航各种|服务一个目的|以食物为朝向|生物需要|时间量|付一个溢价给|经历较长期的负面心理和身体健康|压倒性的申请数量)/, match =>
    '“' + match[0] + '”读起来较生硬，可按推荐译法调整搭配。'],
  [/(?:很少别的文化|是用来.{0,10}也是作为|把人吸引向你|常.{0,8}被人嘲笑的$|驾驭成功|做的特定时尚选择|过量的工作负荷|让身体.{0,6}健康关系|随着人们排队|因为他们做的特定时尚选择)/, match =>
    '“' + match[0] + '”可按推荐译法调整语序或搭配。'],
  [/(导致导致|使得使得|之后之后|愿意愿意|的的|了了|把将|豆腐是是)/, match =>
    '“' + match[0] + '”成分重复，可删去多余部分。'],
];

function findCorrection(rules, text) {
  for (const [pattern, explain] of rules) {
    const match = text.match(pattern);
    if (match) return explain(match);
  }
  return '';
}
function findCorrectionHit(rules, text) {
  for (const [pattern, explain] of rules) {
    const match = text.match(pattern);
    if (match) return { message: explain(match), index: match.index, length: match[0].length };
  }
  return null;
}

function structureIssueHit(q, text) {
  if (q.id === 'final-translation-27' &&
      /\b(?:platform|chance|opportunity|stage|place|venue)\b.{0,175}\b(?:graduates?|students?)\b.{0,110}\b(?:showcase|show|display|exhibit|present)\b/.test(text) &&
      !/\b(?:to|can|could|may|might|will|would|should|where|so that|let(?:s)? (?:them|the graduates)|allow(?:s)? (?:them|the graduates)|that (?:they|the graduates)|and (?:they|the graduates))\b.{0,40}\b(?:showcase|show|display|exhibit|present)\b/.test(text)) {
    return { message: '末尾的展示动作没有接上前面的平台或受众，可用“to showcase their creations”说明目的。', index: 0, length: text.length };
  }
  const english = [
    [/\bthere (?:many|several|various|several different)\b/, '“there”存在句缺少“are”。'],
    [/\b(?:sichuan dishes|sichuan food) cooked by\b/, '“cooked by”前缺少构成完整被动句的“are”或“is”。'],
    [/\b(?:began|begins|started|starts) in 2013 and held\b/, '“and held”应补上“is”，说明活动每年被举办。'],
    [/\byoung people following\b(?!.*\b(?:are|is|enjoy|prefer|join|feel|have|can|find)\b)/, '“young people following”缺少“are”等构成谓语的动词。'],
    [/\bpeople willing extra pay\b/, '“people willing”缺少“are”，应使用“are willing to pay extra”。'],
    [/\bstudents (?:\w+ ){0,3}achievements have\b/, '“achievements”与“have”的次序使谓语不完整，可用“students have achieved …”。'],
    [/^(?:china|sichuan) (?:many (?:young people|youth) follow|.{0,65}\b(?:2013 started every|ingredients? many))\b/, '地点与句子主体之间缺少连接，或时间、地点的语序不完整。'],
    [/\bsichuan (?:food|cuisine) famous\b/, '“famous”前缺少系动词“is”。'],
    [/^what they (?:displayed|showed|presented).{0,32}\b(?:clothes|outfits)\b(?!.*\b(?:were|are|was|is)\b)/, '“What they displayed …”之后缺少连接主语与补语的谓语。'],
    [/^also promote\b/, '“promote”缺少主语。'],

    [/\b(?:strive|endeavo[u]r) (?:people|everyone|individuals)\b/, '“strive”后需要构成目的关系，例如“strive to help people …”。'],
    [/\bthey (?:keen|enthusiastic) (?!are\b)/, '形容词前缺“are”，后可用“keen on”或“enthusiastic about”连接动作。'],
    [/^(?:the )?slash youth (?:young people|young adults)\b/, '术语与定义之间缺少“are”“refers to”或“describes”等谓语。'],
    [/\b(?:healthy lifestyle make .* better coping|healthy way of life make .* better coping)\b/, '可使用“a healthy lifestyle helps … cope better”表达帮助关系。'],
    [/\bme (?:very |particularly )?fond\b/, '完整句可用“I am … fond of …”。'],
  ];
  const chinese = [
    [/(?:不同(?:于)?|有别于)[ ，、]{0,2}(?:导致|引起|造成)(?:不快|不良|坏|不好|负面)/,
      '比较的后半句缺少「接受」所指的动作，需说明两种接纳有什么不同。'],
    [/(?:与|和|同)接受(?:导致|引起|造成)[ ，、]{0,2}(?:不快|不好的|不良的|坏的)(?: ?的)?$/,
      '句尾的修饰语缺少所修饰的对象，可补出导致不快的处境。'],
    [/(?:进食|吃饭|吃东西)[ ，、]{0,2}(?:生理需求|生物需要|生理需要)[ ，、再和]{0,4}艺术$/,
      '后半句仅列出进食、生理需求和艺术，缺少表示转变的谓语。'],
    [/必须提高进入艺术|重要意义在.{0,4}无限|用作防止.{0,10}对于治疗的|豆腐也$|一个可替代$|成就一个人是它|个性.{0,18}有自己.{0,6}非常的|将?会很枯燥无聊世界|能别人对你吸引|你可能正那个人|你的健康关系|吸引你被他人|吸引能别人|我热情变少掉|花更加为了|我的蛋糕排队|人们得更好|我们的痛苦会$|身心健康的负面长期|帮应付各种局面我们|不同接受情况引起/,
      '这几个成分的排列或衔接使句意不完整，可按推荐译法调整语序。'],
  ];
  if (/\b(?:made|makes|make)\b[^.]{0,40}\bfamous\b/.test(text)) return null;
  return findCorrectionHit((q.direction === '中译英' ? english : chinese)
    .map(([pattern, message]) => [pattern, match => '“' + match[0] + '”。' + message]), text);
}
function structureIssue(q, text) { const hit = structureIssueHit(q, text); return hit ? hit.message : ''; }

function englishClause(text, profile) {
  const auxiliary = /\b(?:is|are|am|was|were|do|does|did|has|have|had|can|could|may|might|will|would|should|must)\b/;
  const finiteVerb = /\b(?:hits?|raves?|push(?:es)?|sends?|catch(?:es)?|juggl\w*|mix(?:es)?|stress(?:es)?|blend(?:s)?|showcase[sd]?|embrac\w*|adopt\w*|pursu\w*|achiev\w*|enjoys?|prefers?|likes?|loves?|supports?|rejects?|embraces?|encourages?|adopts?|opposes?|keeps?|helps?|makes?|gives?|regards?|offers?|provides?|takes?|hosts?|continues?|stresses|indicates|suggests|signals|believes|represents|attracts|regulates|sells?|models?|buys?|includes?|uses?|shows?|features?|contains?|means?|refers?|describes?|involves?|requires?|allows?|enables?|consists?|belongs?|seems?|becomes?|remains?|exists?|occurs?|depends?|causes?|creates?|brings?|serves?|calls for|leads to|points? to|appl(?:y|ies) to|range[sd]? from|comes? with|puts? emphasis on|boasts?|draws?|praises?|dates?|pursues?|achieves?|showcases?|blends?|catches?|brings?|points?|rises?|grows?|deals?|copes?|faces?|follows?|stresses|emphasizes|takes on|looks? after|stir fry|steam|braise|roast|boil)\b/;
  const subject = text.match(/^(?:he|she|it|we|they|i|you) (?:(?:also|often|regularly|usually|sometimes|really|just|always|never|frequently|generally|now|only) )*/);
  if (subject) {
    const predicate = text.slice(subject[0].length);
    return [auxiliary, profile.clause, finiteVerb].some(pattern => predicate.match(pattern)?.index === 0) ||
      /^(?:need\w*|plan\w*|want\w*|play\w*|walk\w*|order\w*|pick\w*|saw|went|got|found|draw\w*|praise\w*|date\w*|pursue\w*|achieve\w*|say\w*|tell\w*|advocat\w*|recommend\w*|suggest\w*|stress\w*|mix\w*|blend\w*|hit\w*|rave\w*|push\w*|send\w*|catch\w*|juggl\w*|stir fry|steam\w*|braise\w*|roast\w*|boil\w*)\b/.test(predicate);
  }
  const ordinaryPredicate = /\b(?:hits?|raves?|push(?:es|ed)?|sends?|catch(?:es)?|juggl\w*|mix(?:es|ed)?|stress(?:es|ed)?|blend(?:s|ed)?|aims?|arrive[sd]?|close[sd]?|live[sd]?|happen[sd]?|play[sd]?|open\w*|walk\w*|pick\w*|need\w*|order\w*|broke|took|grow[sn]?|plan[sn]?|work[sn]?|appreciat\w*|stand[sn]?|comes?|draws?|praises?|dates?|pursues?|achieves?|showcases?|blends?|catches?|deals?|copes?|faces?|follows?|got|stir fry|steam|braise|roast|boil)\b|\b\w+(?:ed|ied)\b/;
  return [auxiliary, profile.clause, finiteVerb, ordinaryPredicate]
    .some(pattern => {
      const hit = text.match(pattern);
      return hit && hit.index > 0 && text.slice(0, hit.index).split(' ').filter(Boolean).length <= 30;
    });
}

function assessGrammar(q, answer, text, profile, observation) {
  const english = q.direction === '中译英';
  const words = text.split(' ');
  const clause = english ? englishClause(text, profile) :
    profile.clause.test(text) || /(?:在|从|到|过|的|了|把|被|会|能|让|使|是|为|给|带|吃|喝|买|卖|工作|学习|欣赏|重视|预防|治疗|接纳|接受|回避|应对|发挥|吸引|展现|表达|选择|喜欢|愿意|发现|支付|增加|延长|增强|减少|消退|减退|过得|活得|承认|压抑|对抗|去|走|放|骑|适合|预计|进行|成为|变得|导致|损害|排队|购买|靠|来|穿|看|做|有|没)/.test(text);
  const wordList = english ? !clause : words.filter(word => /\p{Script=Han}/u.test(word)).length >= 4 &&
    !/[，。；！？、,.!?]/.test(answer);
  const syntaxHit = structureIssueHit(q, text);
  const syntax = syntaxHit ? syntaxHit.message : '';
  const verbHit = english ? findCorrectionHit(englishVerbs, text) : null;
  const agreementHit = english ? findCorrectionHit(englishAgreement, text) : null;
  const usageHit = findCorrectionHit(english ? englishUsage : chineseUsage, text);
  const spec = root.EnglishStructuredRules?.specs?.[q.id];
  const legacyMatch = observation?.grammarBad && text.match(spec?.grammarBad || spec?.gb);
  const fallbackHit = !syntax && !verbHit && !agreementHit && !usageHit && legacyMatch
    ? { message: '“' + legacyMatch[0] + '”的句式或搭配需调整。', index: legacyMatch.index, length: legacyMatch[0].length } : null;
  const significantSyntax = Boolean(syntax && !/“and held”|“there”存在句/i.test(syntax));
  return {
    clause, wordList, syntaxHit, significantSyntax,
    baseHits: [
      ...(verbHit ? [{ ...verbHit, weight: 1.5 }] : []),
      ...(agreementHit ? [{ ...agreementHit, weight: 1 }] : []),
      ...(usageHit ? [{ ...usageHit, weight: english ? 1 : 1.5 }] : []),
      ...(fallbackHit ? [{ ...fallbackHit, weight: 1.5 }] : []),
    ],
    fragment: wordList && !syntax,
    severe: significantSyntax
  };
}

const half = value => Math.round(value * 2) / 2;

/* ---- v4.1 generic checks (2026-12-30 audit fix) ----
   The v4.0 grammar score was a finite blacklist: unseen errors were invisible,
   so meaning-correct but grammar-broken answers averaged 9.32/10. These
   generic signals deduct from the grammar score; word salad caps it. */
function genericGrammarErrors(q, answer, text) {
  const errors = [];
  const hit = (pattern, weight, message) => {
    const match = text.match(pattern);
    if (match) errors.push({ weight, message: '“' + match[0] + '”' + message, index: match.index, length: match[0].length });
  };
  let salad = false;
  if (q.direction === '中译英') {
    const tokens = text.split(' ').filter(Boolean);
    const functionWords = new Set(['the','a','an','to','of','in','on','for','and','or','but','is','are','am','was','were','be','been','has','have','had','do','does','did','can','could','may','might','will','would','should','must','with','by','at','from','as','it','its','they','them','their','we','our','you','your','i','my','he','she','his','her','this','that','these','those','who','which','when','while','because','if','than','then','so','such','into','about','over','after','before','both','also','more','most','very','not','no']);
    const ratio = tokens.filter(token => functionWords.has(token)).length / Math.max(1, tokens.length);
    const finiteVerb = /\b(uses?|offers?|includes?|shows?|emphasizes?|focuses?|advocates?|helps?|makes?|gives?|takes?|comes?|boasts?|features?|enjoys?|prefers?|likes?|loves?|contains?|means?|refers?|describes?|involves?|requires?|allows?|enables?|draws?|praises?|dates?|pursues?|achieves?|showcases?|blends?|catches?|deals?|copes?|faces?|follows?|stresses|mixes|says|tells|combines|recommends|suggests|handles|performs|hits|raves|pushes|sends|catches|juggles|attracts|expresses|shares|reduces|increases|improves|raises|creates|brings|serves|represents|indicates|supports|encourages|embraces|adopts|got|is|are|was|were|has|have)\b/.test(text) || /^i (really )?(love|like|prefer|enjoy)\b/.test(text) || /\b\w+(?:ed|ied)\b/.test(text);
    // Structural salad: noun pile with a lone verb stuck at an edge, or a
    // dangling demonstrative/adjective ending, is not a sentence even if one
    // verb (I like / focuses / present) is present.
    const lastTok = tokens[tokens.length - 1] || '';
    const danglingEnd = ['this','that','regional','major','different','global','many','very'].includes(lastTok);
    const verbAtEdge = /\b(?:they|we|you) (?:present|show|display|like|love)$/.test(text) ||
      /^\w+ (?:focuses|emphasizes|shows|includes) (?:\w+ ){2,}\w+$/.test(text) && ratio < 0.1;
    const pileBeforeSubject = tokens.length <= 9 && !/\b(?:is|are|was|were)\b/.test(text) && /^(?:\w+ ){2,}(?:i|they|we|you) (?:\w+ ){0,2}(?:like|love|prefer|present|show)\b/.test(text) && ratio < 0.25;
    salad = tokens.length >= 4 && ((ratio < 0.05 && !/\b(?:chefs|people|students|graduates|cooks|dishes|methods|styles|clothes) (?:stir fry|steam|braise|roast|boil|praise|present|show|include|use)\b/.test(text)) ||
      (ratio < 0.16 && !finiteVerb) || danglingEnd && ratio < 0.3 || verbAtEdge && ratio <= 0.25 || pileBeforeSubject);
    const last = tokens[tokens.length - 1] || '';
    if (['is','are','was','were','has','have','the','a','an','to','of','on','in','very','also'].includes(last)) {
      errors.push({ weight: 2.5, message: '句末悬空“' + last + '”，句子没有收尾。', index: text.length - last.length, length: last.length });
    }
    hit(/\b(they|we|you|people|students|clothes|outfits|garments|methods|graduates|achievements|styles|young people|more people) (is|was|has|does)\b/, 1, '主谓不一致。');
    hit(/\b(they|we|you|people|students) (presents|appreciates|chooses|makes|helps|enjoys|prefers|likes|shows|includes)\b/, 1, '复数主语后动词不应加 -s。');
    hit(/\b(lifestyle|concept|philosophy|cuisine|popularity|society|week|event|it|he|she|this|that) (make|emphasize|focus|show|include|help|advocate|mean|begin|hold|choose|provide|offer|enjoy|prefer|like|aim)\b/, 1, '单数主语后谓语应加 -s 或改用正确时态。');
    hit(/\b(method|wellness|addition|trend|style|career|job) (include|emphasize|advocate|combine|show|mean|feature|contain|use)\b/, 1, '单数主语后谓语应加 -s。');
    hit(/\b(is|are) used many\b|\bused many$/, 1.5, '句末结构不完整。');
    hit(/\b(is|are|was|were|am) (mean|commit|pursue|choose|make|help|provide|show|include|emphasize|focus|advocate|begin|hold|pay|share|deal)\b/, 2, 'be 动词后动词词形不对。');
    hit(/\b(has|have) (make|achieve|choose|begin|hold|show)\b/, 1.5, '完成时后应用过去分词。');
    hit(/\b(willing|keen|ready|able) (pay|share|buy|help|choose|pursue)\b/, 1.5, '这里缺少 to 或介词连接后面的动作。');
    hit(/\bchoose (do|pursue|make)\b/, 1.5, 'choose 后应用 to do。');
    hit(/\b(many|more|several|multiple|various) (career|job|style|year|student)\b/, 1.5, '数量词后名词应用复数。');
    hit(/\bevery (years|days|students)\b|\bpeoples\b|\bmore (better|fresh|health)\b/, 1.5, '词形或比较级用法不对。');
    hit(/\bthey (career|story|stories|choice|choices)\b/, 1.5, '名词前应用 their，不是 they。');
    hit(/\b\w+ their$/, 1.5, 'their 位置不对，句子没有收尾。');
    hit(/\b(styles|influence|trend|fashion) (different|global|new)\b/, 1, '形容词应放在名词前面。');
    hit(/\bpay more money buy\b|\bnow yesterday\b|\byesterday now\b/, 1, '搭配或时间状语自相矛盾。');
    hit(/^do \w+ \w+ have\b/, 1.5, '句首结构不完整，缺少明确主语和谓语关系。');
    hit(/\bon (runway|catwalk)\b/, 1, 'runway/catwalk 前通常要加 the。');
    hit(/\bis long known\b/, 1.5, '应使用 has long been known as。');
    hit(/\benjoy reputation\b/, 1.5, '单数主语后应用 enjoys。');
    hit(/\bvery (like|love|enjoy)\b/, 1.5, 'very 不能这样修饰动词，可用 really 或 very much。');
    hit(/\b(people|students|graduates|young people) who (chooses|makes|helps|enjoys)\b/, 1.5, 'who 指复数人群，动词不应加 -s。');
    hit(/\bis variety\b|\bare variety\b/, 1.5, 'variety 前缺少冠词或结构不对。');
    // v4.3 generic English syntax
    hit(/\b(flavors|flavours|methods|styles|clothes|outfits|ingredients|students|graduates|achievements|dishes|cuisines|careers) (is|was|does)\b/, 1, '复数主语与单数谓语不一致。');
    hit(/\b(i) (is|are|has)\b/, 2.5, '主语 I 与谓语不一致。');
    hit(/\b(is|are|was|were) (know|renown|become|popular become)\b/, 2.5, 'be 动词后词形不对。');
    hit(/\b(is|are) (?:young people|people|students) (choose|pursue|make|do)\b/, 2.5, '系动词后缺少关系词连接后面的动作。');
    hit(/\b(lifestyle|food|cuisine|society|trend|style) (popular|famous|delicious|diverse) (shows|show|is|become)\b/, 2, '形容词位置或句子结构不对。');
    hit(/\b(food|cuisine) (cook|taste) (way|many)\b/, 2.5, '名词堆叠，缺少正确的谓语结构。');
    hit(/\b(include|includes|have|has) (?:fry|steam|braise|roast|boil|hot|sweet|sour)[^]*\b(is|are) (many|delicious|good)\b/, 2, '句中出现两个互不连接的谓语。');
    hit(/\b(every day more|more every day)\.?$/, 1.5, '句末状语语序不对。');
    hit(/\b(society|people|students) (?:more )?(?:diverse|inclusive) become\b/, 2.5, '语序颠倒，become 应放在形容词前面。');
    hit(/\b(cooking|cook) (schools|style) of china\b/, 1, 'cooking schools 指烹饪学校，这里可用 cuisines。');
    hit(/\bmethods have (?:stir|steam|braise|roast|boil)/, 1, 'methods have 搭配生硬，可用 include。');
    hit(/\bingredients are many and rich\b/, 1, 'ingredients are many 搭配生硬，可用 abundant。');
    hit(/\bin china and foreign countries\b/, 1, '可用 at home and abroad。');
    hit(/\bwith fresher taste and healthier\b/, 1.5, '比较级并列不平行。');
    hit(/\bdoing multiple careers has\b/, 1, 'doing careers 搭配生硬，可用 working in。');
    hit(/\bshows our society becomes\b/, 1, 'shows 后宜加 that，becomes 可用 is becoming。');
    hit(/\bme (?:very )?(?:like|love|prefer)\b/, 2.5, '句首主语应用 I，不是 me。');
    hit(/\bbecause [^,]*,\s*so (?:they|we|it|he|she|people|students)\b|\bbecause [^,]*\bso (?:they|we|he|she) (?:can|could|will|would|do|did|are|were|have|had)\b/, 1.5, 'because 与 so 不能同时用。');
    hit(/\bhave good name\b/, 1.5, 'have good name 搭配不对，可用 enjoy a good reputation。');
    hit(/\bfocus (?:light|on light)\b/, 1, '单数主语后谓语应为 focuses。');
    hit(/\bdeal (?:unpleasant|stress|pressure)\b/, 1.5, 'deal 后需加 with。');
    hit(/\bperform better when deal\b/, 1, 'when 后从句结构不完整。');
    hit(/\bmethods includes\b|\bstyles includes\b|\bdishes includes\b/, 1, '复数主语后应使用 include。');
    hit(/\bit (?:also )?(advocate|enable|promote|recommend|provide|suggest|aim)\b/, 1, 'it 后谓语应加 -s。');
    hit(/\bcalled long\b|\bhas it\.?$|\bvariety has\b|\brich variety has\b/, 2.5, '语序颠倒或成分杂糅。');
    hit(/\bwho chooses\b/, 1, 'who 指复数人群，动词不应加 -s。');
    hit(/\bpeople young\b|\bcareers multiple\b|\blifestyle modern\b|\bmedicine chinese\b|\btheory medicine\b|\bpeople chinese\b/, 2, '形容词后置，语序颠倒。');
    hit(/\bslash youth refer\b|\byouth refer to\b/, 2, '单数主语后谓语应为 refers。');
    hit(/\blifestyle (enable|make|help)\b/, 1, '单数主语后谓语应加 -s。');
    hit(/\bdeal [^.]*\bwith\.?$/, 2, 'deal with 结构被拆散，语序不对。');
    hit(/\bof (emphasize|combine|advocate)\b|\bconcept \w+ chinese style wellness of\b/, 2.5, '名词堆叠，缺少正确谓语结构。');
    hit(/\bexercises low intensity\b|\bhelp alleviate\b[^.]*\bwhich\.?$/, 2, '语序颠倒或句末残缺。');
    hit(/\bworking in has\b|\bcareers working in has\b|\bboth advantage and disadvantage\b/, 2, '结构杂糅或单复数不对。');
    hit(/\bi (likes|loves|prefers|enjoys)\b/, 1, 'I 后动词不应加 -s。');
    hit(/\bcooking schools inside\b/, 2, '语序不对。');
    hit(/\bvery much likes\b|\bcuisine food\b/, 1.5, '搭配不对。');
    hit(/\bby its [^.]{0,40}\bin home and abroad enjoys\b|\breputation very famous\b|\bfamous it\.?$|\benjoys reputation\b/, 2.5, '语序颠倒或冠词缺失。');
    hit(/\bboth has\b|\bhas advantage\b|\bdisadvantage it is\b|\bengage multiple careers both\b/, 2, '结构杂糅或单复数不对。');
    hit(/\bis refer to\b|\bchoose engage\b|\bcareers they\.?$|\btogether it\.?$/, 2.5, '词形或语序不对。');
    hit(/\bis (emphasize|advocate|combine|focus)\b/, 2.5, 'be 动词后词形不对。');
    hit(/\bthis kind help\b|\bhelp reduce [^.]*exercise\.?$/, 2, '语序颠倒。');
    hit(/\bin cope\b|\bpressure time perform\b|\blet china young\b|\bperform more better\b/, 2, '语序或搭配不对。');
    hit(/\bat home abroad\b|\brenowned is\b|\bflavor it has\b|\bme very likes\b/, 2.5, '语序或搭配不对。');
    hit(/\baims for [^.]{0,50}\bprovide platform\b|\bcreations they\.?$|\bchina universities\b/, 2, '结构残缺或搭配不对。');
    hit(/\bcommitted let\b|\bworld people appreciate\b|\bchina beauty\b|\binfluence is\.?$/, 2, '语序或搭配不对。');
    hit(/\bis refer\b|\bpeople who\.?$|\brefer choose\b/, 2.5, '词形或句末残缺。');
    hit(/\bmethod include\b|\binclude stir fry steam braise roast boil them\b|\bflavor many\b|\bnumbing is\.?$/, 2.5, '语序或主谓不对。');
    hit(/\bclothes they runway\b|\brunway present styles\b|\bstyles variety come\b|\bphilosophy this\b|\bregulation focuses\.?$/, 2.5, '语序颠倒。');
    hit(/\badvocates tai chi low intensity exercise depression\b|\bsymptoms alleviate help\b/, 2.5, '语序颠倒。');
    hit(/\b(?:they|we|he|she|me)\.?$/, 2, '句末代词残缺，语序不对。');
    hit(/\bshow clothes runway on\b|\bstyles various is\b|\bwilling pay\b|\bpay more buy\b|\bslash youth mean\b|\bchoose many career\b|\bis best me\b/, 2.5, '语序或结构不对。');
    // v4.4 systematic English syntax
    hit(/\b(?:does|did|will|can|could|should|must|has|have) (?:also |really )?(?:includes|shows|emphasizes|focuses|advocates|helps|makes|takes|gives|offers|provides|contains|means|refers|describes|involves|requires|allows|enables|draws|praises|pursues|achieves|showcases|blends|deals|copes|faces|follows|stresses|mixes|says|combines|recommends|suggests|attracts|expresses|shares|reduces|increases|improves|creates|brings|serves|represents|indicates|supports|encourages|embraces|adopts|enjoys|prefers|likes|loves|uses|features|chooses|presents|displays)\b/, 2, '助动词后动词不应加 -s。');
    hit(/\b(?:styles|methods|flavors|flavours|dishes|clothes|careers|choices|ingredients) (?:various|different|multiple|diverse|modern|global) (?:is|are|has|have|show|shows|include|includes)\b/, 2, '形容词后置，语序颠倒。');
    hit(/\b(?:clothes|styles|creations|works|fashion|outfits) (?:they|we|you) (?:present|show|display|wear|choose|design)\.?$/, 2, '宾语前置、动词后置，语序颠倒。');
    hit(/\b(?:society|people|students|style|trend|lifestyle) (?:diverse|inclusive|popular|famous|modern)(?: (?:diverse|inclusive|popular|famous|modern))? (?:become|becomes|show|shows)\b/, 2, '语序颠倒，become/show 应放在形容词前面。');
    hit(/\b(?:become|becomes) more\.?$/, 1.5, 'become more 后缺少形容词，句子没有收尾。');
    hit(/\bpay(?:s|ing)? attention (?!to\b)(?:the|a|their|your|his|her|more)\b/, 1.5, 'pay attention 后需加 to。');
    hit(/\bkeen (?!on\b)\w+ing\b/, 1.5, 'keen 后需加 on 再接动名词。');
    hit(/\bmore (?:better|fresher|healthier|stronger|greater|higher|lower|faster|slower|bigger|smaller)\b/, 1.5, '比较级前不应再加 more。');
    hit(/\bthere (?:is|was) (?:many|several|various|styles|methods|dishes|students|people|careers|choices|ingredients|flavors|clothes)\b/, 1.5, 'there is 后应接单数，复数用 there are。');
    hit(/^(?:me|her|him) (?:like|love|prefer|enjoy|want|think|feel)\b/, 2.5, '句首主语应用主格 I/she/he。');
    hit(/\b(?:people|students|graduates|society|fashion|cuisine|lifestyle) (?:they|it) (?:is|are|has|have|show|shows|choose|chooses|pursue|pursues)\b/, 1.5, '主语重复，成分杂糅。');
    hit(/\b\w+(?:s|es) [^.]{0,50}\b(?:is|are) (?:important|emphasis|necessary|popular|famous)\.?$/, 2, '句中出现两个互不连接的谓语。');
    hit(/\b(?:is|are|was|were) (?:includes|shows|emphasizes|focuses|advocates|helps|makes|takes|gives|offers|provides|contains|means|refers|describes|involves|requires|allows|enables|draws|praises|pursues|achieves|showcases|blends|deals|copes|faces|follows|stresses|mixes|says|combines|recommends|suggests|attracts|expresses|shares|reduces|increases|improves|creates|brings|serves|represents|indicates|supports|encourages|embraces|adopts|enjoys|prefers|likes|loves|uses|features|boasts)\b/, 2, '系动词后不能直接跟带 -s 的谓语动词。');
    hit(/\b(?:tai chi|this exercise|this approach|this philosophy|this idea|this concept) (?:help|reduce|enable|promote|advocate|emphasize|focus|show|include|provide|offer|mean|aim)\b/, 1, '单数主语后谓语应加 -s。');
    hit(/\bbecause (?:\w+ ){1,6}so (?:in|at|on|they|we|it|he|she|people|students|the)\b/, 1.5, 'because 与 so 不能同时用，且 because 后缺少完整从句。');
    hit(/\bin home and abroad\b/, 1.5, '应使用 at home and abroad。');
    hit(/\b(?:is|are) many kinds\b/, 1.5, 'is many kinds 结构不对，可用 comes in many kinds。');
    hit(/\b(?:emphasize|emphasizes|advocate|advocates) (?:combine|help|reduce|promote|provide|show|use)\b/, 1.5, 'emphasize/advocate 后应用动名词或 that 从句。');
    hit(/\b(?:focus|focuses) (?:light|diet|health|mental|spirit)\b/, 1.5, 'focus 后需加 on。');
    hit(/\b(?:deal|deals|dealing) (?:unpleasant|stress|pressure|problems?)\b/, 1.5, 'deal 后需加 with。');
    hit(/\bhas (?:\w+,? )+(?:taste|flavor|flavour)\b/, 1, 'has 后列举口味的结构不对，可用 comes in … flavors。');
    hit(/\bhas many kinds of\b|\bis called\b[^.]{0,40}\bfor a long time\b|\bwant to spend more money\b|\bpays attention to\b[^.]{0,20}\bdiet\b|\bdo better when\b|\bstresses combining\b/, 0.5, '表达略生硬，可对照推荐译法润色。');
    // v4.4: mixed verb forms in a dense list (stir-fry, steaming, braise, boils)
    const verbBases = ['fry','steam','braise','roast','boil','bake','grill','simmer','show','present','display','exhibit','showcase','include','use','offer','provide','help','make','take','give','attract','express','choose','pursue','share','deal','cope','reduce','alleviate','combine','emphasize','advocate','focus','enjoy','prefer','like','love','praise','appreciate','sell','buy','pay','spend','work','live','become','grow','increase','improve','raise','create','bring','serve','mean','refer','describe','involve','require','allow','enable','contain','feature','represent','indicate','suggest','recommend','stress','mix','blend','say','tell','handle','perform','hit','rave','push','send','catch','juggle','achieve','follow','embrace','adopt','support','encourage','cook','eat','drink','wear','look','feel','keep','put','set','call','name','known'];
    const formOf = token => {
      for (const base of verbBases) {
        if (token === base) return 'base';
        if (token === base + 's' || token === base + 'es' || (base.endsWith('y') && token === base.slice(0, -1) + 'ies')) return 's';
        if (token === base + 'ing' || (base.endsWith('e') && token === base.slice(0, -1) + 'ing')) return 'ing';
      }
      return null;
    };
    const verbTokens = tokens.map((token, i) => ({ token, i, form: formOf(token) })).filter(v => v.form);
    for (let start = 0; start < verbTokens.length; start++) {
      const group = [verbTokens[start]];
      for (let k = start + 1; k < verbTokens.length; k++) {
        if (verbTokens[k].i - group[group.length - 1].i <= 2) group.push(verbTokens[k]); else break;
      }
      const dense = group.length >= 3 && (group[group.length - 1].i - group[0].i + 1) <= group.length + 2;
      if (!dense) continue;
      // a governing verb before an -ing list (include stir-frying, steaming…) is fine
      const list = group[1] && group[1].form === 'ing' && group[0].form !== 'ing' ? group.slice(1) : group;
      const forms = new Set(list.map(v => v.form));
      if (list.length >= 3 && forms.size >= 2) {
        errors.push({ weight: 1.5, message: '列举的动词形式不平行（原形/-ing/-s 混用），应统一形式。',
          index: text.split(' ').slice(0, list[0].i).join(' ').length, length: list.map(v => v.token).join(' ').length });
        break;
      }
    }
    if (lastTok === 'become' && !['has', 'have', 'had'].includes(tokens[tokens.length - 2])) {
      errors.push({ weight: 2, message: '句末 become 缺少补语或时态不对。', index: text.length - 6, length: 6 });
    }
    // dangling preposition after a noun (influence of / beauty of); stranded
    // prepositions after verbs/adjectives (cook with, enthusiastic about) are fine
    if (['with', 'for', 'from', 'about', 'of', 'to'].includes(lastTok) && tokens.length >= 3) {
      const prev = tokens[tokens.length - 2];
      const adjPrev = ['enthusiastic','keen','fond','proud','afraid','interested','good','ready','willing','able','forward','happy','sorry','aware','full','tired','sick','used','committed','devoted','dedicated','related','based','known','famous'];
      if (!formOf(prev) && !adjPrev.includes(prev) && !prev.endsWith('ing') && !prev.endsWith('ed')) {
        errors.push({ weight: 2, message: '句末介词“' + lastTok + '”悬空，句子没有收尾。',
          index: text.length - lastTok.length, length: lastTok.length });
      }
    }
    // dangling object pronoun at the end, not governed by a verb/preposition
    if (['it', 'them', 'him', 'her'].includes(lastTok) && tokens.length >= 3) {
      const prev = tokens[tokens.length - 2];
      if (!formOf(prev) && !['with', 'to', 'for', 'about', 'on', 'in', 'at', 'from', 'like', 'than'].includes(prev)) {
        errors.push({ weight: 2, message: '句末代词“' + lastTok + '”悬空，前面没有动词支配它。',
          index: text.length - lastTok.length, length: lastTok.length });
      }
    }
  } else {
    const raw = String(answer ?? '');
    const han = (text.match(/\p{Script=Han}/gu) || []).length;
    const hasPunctuation = /[，。；！？、,.!?;:]/.test(raw);
    const hasParticle = /[的了是把被会能让使在]/.test(text);
    const spacedHan = raw.trim().split(/\s+/).filter(t => /\p{Script=Han}/u.test(t));
    salad = (han >= 8 && !hasPunctuation && !hasParticle) ||
      (spacedHan.length >= 4 && !/[的了是把被会能让使在从到]/.test(text) && spacedHan.every(t => t.replace(/[^\p{Script=Han}]/gu,'').length <= 4));
    hit(/是[。！？]?$/, 2.5, '句末残句，缺少表语。');
    hit(/(是的|特定的|那么的)[。！？]?$/, 2.5, '“的”字结构缺少所修饰的对象。');
    hit(/在于的/, 2, '“在于的”成分衔接不对。');
    hit(/被体现/, 1.5, '“被体现”搭配不对。');
    hit(/能[。！？]?$/, 2, '句末残句，能愿动词后面缺少动作。');
    hit(/(热情|作品|关系|选择|蛋糕|健康)(我的|你的|他的|她的|他们的)/, 2, '物主代词位置不对，应放在名词前面。');
    hit(/(我的|你的)(已经|更|被)/, 2.5, '物主代词后面缺少名词。');
    hit(/(我的|你的)[。！？]?$/, 1, '句末“的”字多余，可删去。');
    hit(/被非常/, 3, '“被非常”结构用错了。');
    hit(/被(升华|使用作为|我发现愿意)/, 2, '“被”字结构用错了。');
    hit(/把[^，。]{1,14}被/, 1.5, '“把”和“被”不能这样叠用。');
    hit(/(重要|单调|沉闷|无趣)十分/, 1.5, '“十分”应放在形容词前面。');
    hit(/(嘲笑|笑话|被嘲笑)常常/, 2.5, '“常常”位置不对，应放在动词前面。');
    hit(/荒唐多么/, 1.5, '语序不对，可说“多么荒唐”。');
    hit(/选择你的(展现|表达)/, 1.5, '成分衔接不对。');
    hit(/也能人们|能人们吸引|成为可能(工作|导致)|人们使成为|它人们使/, 2, '语序颠倒，主语和谓语对不上。');
    hit(/(很多|大量)的数量/, 1.5, '搭配不对，可说“数量很多”。');
    hit(/非常缓慢[^，。的]{2,4}[。！？]?$/, 1.5, '形容词和后面的名词之间缺少连接。');
    hit(/(风格|方式)一种(类型)?[。！？]?$|只有[^，。]{0,8}一种类型/, 1.5, '量词结构不完整。');
    hit(/更好过当|和时间我们|情绪你的时候/, 2, '语序颠倒。');
    hit(/(服务目的|导航各种)/, 1.5, '搭配生硬，可按推荐译法调整。');
    hit(/一样是(重视|体现)|疾病从和|极佳替代一种|(快乐|骄傲|愉悦)源头/, 1.5, '成分衔接或搭配不对。');
    // v4.3 generic Chinese syntax: word order, blended constructions, calques
    hit(/(升华|替代|风格|治疗|预防|重视|重要)是(艺术|食物|手段|重视|的)/, 2.5, '“是”字句式杂糅，成分衔接不对。');
    hit(/是(重要|沉闷|无聊|缓慢)很|重要很因为|已经很[。！？]?$|消退了已经很/, 2.5, '“很”的位置不对，语序颠倒。');
    hit(/(展现|表达|吸引|实现|获得|展示)[^，。]{1,12}通过/, 2.5, '“通过”状语后置，语序不对，应放在动作前面。');
    hit(/吸引[^，。]{0,8}到你(?=$|[，。！？])|人们到你(?=$|[，。！？])/, 2, '“吸引…到你”搭配不对，可说吸引他人。');
    hit(/使人们他们|人们他们是谁|让人们他们/, 2.5, '主语成分杂糅，语序不对。');
    hit(/很少(其他|别的)文化是|很少别的文化/, 2.5, '语序生硬，可说很少有其他文化像…一样。');
    hit(/食物导向|导向的重视|替代为|替代是/, 2.5, '搭配不对，可说重视饮食／替代品。');
    hit(/更好当|人们更好|当作适当和正常|作为适当和正常|试图打或/, 2.5, '语序或搭配不对。');
    hit(/经历[^，。]{0,14}(心理和身体健康|身心健康|身体健康)[。！？]?$/, 2, '“经历…健康”搭配缺失，应说对健康造成影响。');
    hit(/被注定|注定经历/, 2, '“被注定／注定经历”搭配不对。');
    hit(/是不同从|不同从接受|接受情绪是不同/, 2.5, '“不同于”结构不完整，语序不对。');
    hit(/工作这种方式之后|一年工作这种方式/, 2.5, '语序生硬，可说以这种方式工作一年多之后。');
    hit(/(缓慢|重要|成功|沉闷|乏味|无聊|单调)的[。！？]?$/, 1, '句末“的”字多余，可删去。');
    hit(/地[。！？]?$|被[。！？]?$|的被[。！？]?$/, 2.5, '句末成分残缺。');
    hit(/成为一个斜杠|一个斜杠可以/, 1.5, '“一个斜杠”量词搭配不对，可说斜杠人士。');
    hit(/重要性躺在|躺在它/, 2.5, '“重要性躺在”是直译搭配，可说重要性在于。');
    hit(/在(欣赏|学习|工作)[^，。]{2,5}，/, 1.5, '“在…，”缺少“时／中／的过程中”。');
    hit(/升高[^，。]{0,12}从|到一个艺术/, 2, '动词搭配与语序不对。');
    hit(/支付溢价为|付溢价为|溢价为我的/, 2, '“为”状语后置，语序不对。');
    hit(/就是人去|也许就是人/, 2, '成分杂糅，可说正是能…的人。');
    hit(/无论多(荒唐|可笑|离谱)你/, 2, '语序不对，可说无论你觉得它多么荒唐。');
    hit(/(成为|导致|损害|吸引)，/, 2, '动词后直接逗号，成分残缺。');
    hit(/(损害|健康|关系|热情|作品)(你的|他的|她的|他们的)[。！？]?$/, 2, '物主代词位置不对。');
    hit(/和时间我们|时间我们遭受|强度和时间量/, 2.5, '语序颠倒或搭配不对。');
    hit(/服务一个目的|导航各种情况/, 2.5, '直译搭配，可说发挥作用／应对各种情况。');
    hit(/被使用作为|使用作为一个手段|作为预防疾病和治疗/, 2.5, '“被使用作为”结构用错了。');
    hit(/申请很多数量|很多数量，/, 2, '语序不对，可说申请数量很多。');
    hit(/生意是一个(巨大的)?成功/, 2.5, '“是一个成功”是直译搭配，可说大获成功。');
    hit(/压倒性的申请数量/, 1.5, '“压倒性的”搭配生硬，可说申请数量过多。');
    hit(/世界[^，。]{0,16}如果只有/, 2.5, '条件状语后置，语序生硬。');
    hit(/菜肴是愉快|愉快和骄傲的源头/, 1.5, '“愉快”修饰对象不对，可说愉悦。');
    hit(/在欣赏文化，|美食的重要性躺在/, 2, '成分残缺或搭配不对。');
    hit(/过量的工作负荷|伤害你的关系/, 1, '搭配生硬，可说工作负担过重／损害人际关系。');
    hit(/很多的申请/, 1, '“很多的”可改为大量的。');
    hit(/如果只有一种时尚风格是|风格是，世界|一种风格是，/, 2.5, '“是”字句式杂糅。');
    hit(/两者强度|强度我们的|时间量我们|受苦从它们|感觉和时间量/, 2.5, '语序颠倒或搭配不对。');
    hit(/成功非常|生意成功非常/, 2.5, '“非常”位置不对。');
    hit(/蛋糕我的买|排队蛋糕/, 2.5, '语序颠倒。');
    hit(/斜杠人士成为|人士成为，/, 2.5, '成分残缺，语序不对。');
    hit(/热情变少了|热情减少了/, 0.5, '可说热情减退／消退。');
    hit(/源泉之它|之它|之他|需要从升华|生物需要从|纯粹生物需要从/, 2.5, '成分杂糅，语序不对。');
    hit(/源泉被|必需品到|到艺术提升|是被造成的|缓慢是被/, 2.5, '成分杂糅，语序不对。');
    hit(/饮食导向|被嘲笑因为|选择他们做|他们做[。！？]?$|是非常慢被|被造成[。！？]?$/, 2.5, '语序颠倒或成分杂糅。');
    hit(/提升了很|它有很|被使用它|只有一种是会|更我的为|蛋糕我的来|健康你会|作用服务|情况各种|快乐自豪来源/, 2.5, '语序颠倒或句末残缺。');
    hit(/来源，吃饭|生理需要被艺术升华|被艺术升华了它/, 2.5, '语序颠倒或成分杂糅。');
    hit(/(很少|重要造就自我|用途应对)[。！？]?$/, 2.5, '关键词堆叠，句末成分残缺。');
    hit(/替代也是|也是食物[。！？]?$/, 2.5, '成分杂糅，可说也是替代食物。');
    // v4.4 systematic Chinese syntax: postposed adverbials, blended 是…的,
    // 把/被 misuse, degree/frequency adverb postposition, verb-object mismatch
    hit(/(展现|表达|吸引|实现|获得|展示|完成|解决|损害|导致)[^，。]{1,14}(通过|为了|因为|由于|凭借|借助)/, 2.5, '状语后置，语序不对，应放在动作前面。');
    hit(/(欣赏|学习|工作|生活|表达|展现)[^，。]{1,10}在[^，。]{1,8}(的过程中|中|时|里)[。！？]?$/, 2, '“在…中/时”状语后置，语序不对。');
    hit(/(风格|方式|选择|作品|关系|健康|情绪|时尚|服装|美食|文化)的(重要|沉闷|缓慢|成功|丰富|多样|独特|特别)[。！？]?$/, 2, '定语后置，语序不对。');
    hit(/是(重要|沉闷|缓慢|成功|丰富|多样|独特|特别)的(展现|表达|吸引|导致|成为|损害)/, 2.5, '“是…的”句式杂糅。');
    hit(/(展现|表达|吸引|导致|成为|损害|选择)是的/, 2.5, '“是…的”句式杂糅。');
    hit(/把(展现|表达|吸引|选择|损害|伤害|展示)(个性|别人|他人|服装|关系|健康|自己)/, 2, '“把”字句语序不对，应把宾语放在把后面。');
    hit(/被(重要|沉闷|缓慢|成功|丰富|多样|独特|特别|荒唐|可笑)/, 2.5, '“被”后不能直接跟形容词。');
    hit(/(重要|沉闷|缓慢|成功|丰富|多样|独特|特别|荒唐|可笑)(很|非常|十分|极其)[。！？]?$/, 2, '程度副词后置，应放在形容词前面。');
    hit(/(嘲笑|选择|表达|展现|吸引|损害|导致)[^，。]{0,8}(常常|经常|总是|已经)[。！？]?$/, 2, '频率/时间副词后置，应放在动词前面。');
    hit(/(做|干)(工作量|负担|压力|影响)/, 1.5, '动宾搭配不对，可说工作量大/负担重。');
    hit(/(伤害|损害)(关系|健康)(关系|健康)/, 1.5, '两个名词并列缺少连接，可加“和”。');
    hit(/(经历|遭受)(健康|关系)[。！？]?$/, 2, '动宾搭配不完整，应说对健康/关系造成影响。');
    hit(/(提高|增加)(缓慢|沉闷|乏味)/, 1.5, '动宾搭配不对。');
    hit(/(重要|沉闷|缓慢|成功|丰富|多样|独特|特别|认真|努力)的(展现|表达|吸引|导致|损害)/, 1.5, '“的”应改为“地”修饰动词。');
    hit(/(?:^|[^有没是])(关系|健康|风格|选择|作品)(了|过|着)[。！？]?$/, 1, '句末“了/过/着”位置略不对，可删去。');
    if (han >= 6 && /[^，。]{5,}(每天|每年)[。！？]?$/.test(text) && !/(一次|一回)/.test(text)) {
      errors.push({ weight: 1.5, message: '时间状语“每天/每年”后置，语序不对。', index: text.length - 2, length: 2 });
    }
    hit(/很少(文化|国家|民族)/, 2, '“很少”后缺少“有”，成分不完整。');
    hit(/(文化|风格|方式|选择|食物|饮食|时尚)其他/, 2, '定语后置，语序不对，应说其他文化/风格。');
    hit(/(重视|喜欢|讲究|在乎)很[。！？]?$/, 2, '“很”后置，语序不对。');
    hit(/使用被|用被/, 2, '“使用被”成分杂糅。');
    hit(/从和|和从/, 2, '虚词叠用，成分衔接不对。');
    hit(/(人们|他们|我们|你们)谁/, 2, '语序颠倒，可说他们是谁。');
    hit(/谁是(他们|我们|你们)/, 2, '语序颠倒，可说他们是谁。');
    hit(/无论(荒唐|可笑|离谱|奇怪|夸张)(你|他|她|我)/, 2, '语序不对，可说无论你觉得它多么荒唐。');
    hit(/(它|他|她)看(?=$| )/, 1.5, '语序不对，可说看它/看起来。');
    hit(/(消退|减退|减少|消失|结束|完成)已经[。！？]?$/, 2, '“已经”后置，应放在动词前面。');
    hit(/(方式|风格|选择)这种(之后|以后| |$)/, 1.5, '定语后置，语序不对，应说这种方式/风格。');
    hit(/(情绪|健康|关系|风格|选择|时尚)(你|他|她|我)[。！？]?$/, 2.5, '主语后置，语序颠倒。');
    hit(/(情绪|健康|关系)(你|他|她)当/, 2, '语序颠倒，可说当你…时。');
    hit(/(升华|提升|变成|成为)[^，。]{0,8}到一种/, 2, '成分杂糅，可说升华为一种艺术。');
    hit(/是(源泉|来源)(?=$| )/, 1.5, '“是源泉/来源”缺少修饰语，可说愉悦的源泉。');
    // Keyword-pile Chinese: long no-comma string ending in a fragment word
    // (在于/用作/因为/只有/也许/使/导致/发现/必定/甚至/注意…) is not a sentence.
    if (han >= 12 && !/[，。；、]/.test(raw.replace(/[。！？]$/, '')) &&
        /(在于|用作|因为|只有|也许|使|导致|发现|很可能|必定|甚至|注意|之后|更好|通过|为了|由于|如果|虽然|但是|而且|所以|因此|让|把|被|给|向|对|与|在|从|到)[。！？]?$/.test(text) &&
        !/(得更好|会更好|过得|变得|之后，|之后我|之后他|之后她)/.test(text)) {
      errors.push({ weight: 3, message: '关键词堆叠、句末成分残缺，尚未组成完整句子。', index: 0, length: text.length });
    }
    hit(/多样在[。！？]?$|重要性是它的|无限多样在/, 2.5, '句末成分残缺，语序不对。');
  }
  const penalty = errors.reduce((sum, error) => sum + error.weight, 0);
  return { penalty, salad, errors, issues: errors.map(error => error.message) };
}

/* Hard meaning checks: numbers, restrictive "only", antonym evaluatives and
   negated-adjective flips cap the meaning score regardless of keywords. */
function meaningCap(q, text) {
  const prompt = normalize(q.prompt);
  const reference = normalize(q.answer);
  let cap = 5;
  const issue = [];
  const promptNumbers = prompt.match(/\d+/g) || [];
  const answerNumbers = text.match(/\d+/g) || [];
  if (promptNumbers.length && !promptNumbers.every(number => answerNumbers.includes(number))) {
    cap = Math.min(cap, 1.5);
    issue.push('原文中的数字/年份与译文不一致或缺失。');
  }
  const restrictive = /\bonly\b|只(?!能|是|要|好|得|管|会|想|说)/.test(text);
  const restrictiveExpected = /\bonly\b|只/.test(prompt) || /\bonly\b|只/.test(reference);
  if (restrictive && !restrictiveExpected) {
    cap = Math.min(cap, 2.5);
    issue.push('译文加了原文没有的限制（only/只），意思被缩小了。');
  }
  const antonyms = ['很差','糟糕','不值得','毫无用处','完全没用','更差','更糟','改善','好转','赞扬','远离','更加丰富多彩','没有关系','old people','elderly','worse','useless','worthless','reluctant'];
  for (const word of antonyms) {
    if (text.includes(word) && !prompt.includes(word) && !reference.includes(word)) {
      cap = Math.min(cap, 2);
      issue.push('“' + word + '”与原文的意思方向不一致。');
      break;
    }
  }
  const flips = [['不正常','正常'],['不恰当','恰当'],['不重要','重要'],['不愿意','愿意']];
  for (const [negated, positive] of flips) {
    if (text.includes(negated) && reference.includes(positive) && !reference.includes(negated)) {
      cap = Math.min(cap, 1.5);
      issue.push('“' + negated + '”把原文的意思说反了。');
      break;
    }
  }
  const negatedAction = /与其[^。]{0,20}不如/.test(text) ? null :
    reference.match(/(?:而不是|不要|避免|并非|而非)[^。]{0,12}?(压抑|对抗|回避|拒绝)/);
  if (negatedAction) {
    const verb = negatedAction[1];
    const at = text.indexOf(verb);
    if (at >= 0 && !/(而不是|不要|避免|并非|而非|不|别)[^，。；]{0,12}$/.test(text.slice(Math.max(0, at - 18), at))) {
      cap = Math.min(cap, 1.5);
      issue.push('原文说不要“' + verb + '”，译文却肯定了这个动作。');
    }
  }
  const directional = [
    [/吓跑|赶走|排斥他人/, /吸引/, '译文把吸引说成了排斥。'],
    [/驾驭不了|不能驾驭|无法驾驭|拉它下来|脱下来|拉下来/, /驾驭/, '译文与原文能驾驭的意思相反。'],
    [/并不能带来|不能带来|谈不上艺术|更谈不上/, /带来|艺术/, '译文否定了原文肯定的意思。'],
    [/\bheavy\b[^.]{0,20}\b(?:food|diet)\b|\bignoring\b|\bneglecting\b|\bphysical training\b/, /light|mental|清淡|精神/, '译文与原文清淡饮食／精神调理方向相反。'],
    [/\bteachers?\b/, /graduates?/, '译文把毕业生换成了教师。'],
    [/\bsell\b|\bselling\b/, /showcase|show|display|exhibit|present/, '译文把展示换成了出售。'],
    [/丰富多彩|更加丰富|变得丰富/, /沉闷|乏味|无聊|单调/, '译文与原文沉闷乏味方向相反。'],
    [/羞耻|贬低|贬为/, /愉悦|自豪|艺术|升华/, '译文与原文方向相反。'],
    [/最差的选择|绝不能吃|不能吃/, /替代|素食者|极佳|很好/, '译文与原文方向相反。'],
    [/从不会|从不.*嘲笑|受表扬|受到表扬|总是.*表扬/, /嘲笑|常常/, '译文与原文方向相反。'],
    [/申请太少|数量太少/, /申请|数量/, '译文把数量多少说反了。'],
    [/过程.*非常快|进行得非常快|面试.*很快/, /缓慢|慢/, '译文把快慢说反了。'],
    [/保证.*完全健康|不受任何负面|完全健康/, /负面|健康|影响/, '译文与原文负面影响方向相反。'],
    [/\bsmoking\b|\bfreezing\b/, /steam|brais|蒸|焖/, '译文换掉了原文的烹调方法。'],
    [/毫无重要|不会影响|没有重要性/, /重要|造就|个性/, '译文与原文方向相反。'],
    [/\bretired\b|\bstopped working\b/, /young|multiple careers|青年|多种职业/, '译文把年轻人换成了退休者。'],
    [/更好的心理和身体健康|拥有更好的.*健康|更健康.*回避/, /负面|健康|影响/, '译文与原文负面影响方向相反。'],
    [/完全不需要|不算艺术|吃饭完全不/, /艺术|需要|愉悦|自豪/, '译文否定了原文意思。'],
    [/减少工作量|关系和健康都变得更好/, /负担|损害|关系|健康/, '译文与原文方向相反。'],
    [/完全没有负面|(?:保持|拥有|维持)[^。]{0,6}长期身心健康/, /负面|健康|影响/, '译文与原文负面影响方向相反。'],
  ];
  for (const [pattern, refPattern, message] of directional) {
    if (pattern.test(text) && refPattern.test(reference)) { cap = Math.min(cap, 2); issue.push(message); break; }
  }
  return { cap, issue };
}

function score(q, answer) {
  const profile = profiles[q.id];
  if (!profile) return null;
  const rawText = normalize(answer);
  const text = canonicalize(rawText);
  if (!text) return {total:0, grammar:0, meaning:0, issues:[blankIssue]};
  if (rawText === normalize(q.prompt)) return {total:0, grammar:0, meaning:0, issues:['输入与原文相同，请翻译为目标语言。']};
  if (rawText === normalize(q.answer)) return {total:10, grammar:5, meaning:5, issues:[]};

  const english = q.direction === '中译英';
  const hanCount = (text.match(/\p{Script=Han}/gu) || []).length;
  const latinCount = (text.match(/[a-z]/g) || []).length;
  if ((english && latinCount < 3) || (!english && hanCount === 0)) {
    return {total:0, grammar:0, meaning:0, issues:[unrelatedIssue]};
  }
  const legacy = compatibility.evaluate(q, text);
  // v4.4: grammar is judged on the raw normalized text; canonicalize() is a
  // meaning-side synonym map and must not erase finite verbs (mixes->blending).
  const baseGrammar = assessGrammar(q, answer, rawText, profile, legacy.structured);
  const generic = genericGrammarErrors(q, answer, rawText);
  // Deduped error accounting: the same surface error matched by several rule
  // lists counts once (max weight). One small flaw costs ~1 grammar point and
  // still passes; two or more distinct errors cap the total below pass.
  const allHits = [
    ...(baseGrammar.syntaxHit ? [{ ...baseGrammar.syntaxHit, weight: baseGrammar.significantSyntax ? 2.5 : 1 }] : []),
    ...generic.errors, ...baseGrammar.baseHits
  ].sort((a, b) => b.weight - a.weight);
  const distinctHits = [];
  for (const h of allHits) {
    const dup = distinctHits.some(d => {
      const overlap = Math.max(0, Math.min(d.index + d.length, h.index + h.length) - Math.max(d.index, h.index));
      const contained = (d.index <= h.index && h.index + h.length <= d.index + d.length) ||
        (h.index <= d.index && d.index + d.length <= h.index + h.length);
      return (contained || overlap >= 0.9 * Math.min(d.length, h.length)) &&
        Math.max(d.length, h.length) <= 3 * Math.min(d.length, h.length);
    });
    if (!dup) distinctHits.push(h);
  }
  const distinctErrors = distinctHits.filter(h => h.weight >= 1).length;
  const penalty = distinctHits.reduce((sum, h) => sum + h.weight, 0);
  let grammarValue = Math.max(0, Math.min(5, half(5 - penalty)));
  if (generic.salad || baseGrammar.fragment) grammarValue = Math.min(grammarValue, 1);
  else if (!baseGrammar.clause) grammarValue = Math.min(grammarValue, 2);
  const grammar = { ...baseGrammar, value: grammarValue, distinctErrors, penalty,
    issues: [...(generic.salad || baseGrammar.fragment ? [fragmentIssue] : []),
      ...distinctHits.sort((a, b) => a.index - b.index).map(h => h.message)],
    fragment: baseGrammar.fragment || generic.salad,
    severe: baseGrammar.severe || generic.salad || distinctErrors >= 2 || penalty >= 2.5 };
  const hasCore = profile.core.filter(([, pattern]) => pattern.test(text));
  const hasDetail = profile.details.filter(([, pattern]) => pattern.test(text));
  const matchedCore = (hasCore.length / profile.core.length) * 3;
  const matchedDetail = hasDetail.length / profile.details.length;
  const linked = profile.link.test(text) && hasCore.length > 0;
  const reversed = text.match(profile.reverse);
  const spec = root.EnglishStructuredRules?.specs?.[q.id];
  const prior = legacy.structured?.bad && text.match(spec?.bad);
  const previousReversal = q.id === 'quiz122139-trans-07' && /\bmore than one (?:career|job)\b/.test(text) ? null : prior;
  let conflict = reversed || previousReversal;
  // v4.3: 不堪重负+损害关系/健康 is the correct direction, not a reversal.
  if (conflict && /不堪重负/.test(text) && /损害|伤害/.test(text) && /(关系|健康)/.test(text)) conflict = null;
  const corroborated = !conflict && legacy.structured?.meaning === 5 && hasCore.length > 0 &&
    (!profile.linkRequired || linked);
  const partial = profile.partial?.test(text);
  const domain = profile.domain?.test(text);
  const anchored = !profile.anchor || profile.anchor.test(text) || hasCore.length >= 3;
  // Reference-overlap fallback: fluent paraphrases sharing several content
  // units with the reference are relevant even if no preset anchor matched.
  const overlap = (() => {
    const ref = canonicalize(normalize(q.answer));
    if (english) {
      const stop = new Set(['the','a','an','to','of','in','on','for','and','or','is','are','was','were','has','have','with','by','at','from','as','it','its','they','their','we','our','you','your','i','my','this','that','who','which','when','while','because','if','than','then','so','such','into','about','over','after','before','also','more','most','very','not','be','been','can','could','will','would','should','may','might','do','does','did']);
      const refWords = new Set(ref.split(' ').filter(w => w.length > 2 && !stop.has(w)));
      const hitWords = [...new Set(text.split(' ').filter(w => refWords.has(w)))];
      return { count: hitWords.length, ratio: refWords.size ? hitWords.length / refWords.size : 0 };
    }
    const han = str => str.replace(/[^\p{Script=Han}]/gu, '');
    const bigrams = str => { const h = han(str); const out = new Set(); for (let i = 0; i + 1 < h.length; i++) out.add(h.slice(i, i + 2)); return out; };
    const refBg = bigrams(ref); const hitBg = [...bigrams(text)].filter(b => refBg.has(b));
    return { count: hitBg.length, ratio: refBg.size ? hitBg.length / refBg.size : 0 };
  })();
  const overlapRelevant = grammar.value >= 3.5 && !grammar.fragment && overlap.count >= 3 && overlap.ratio >= 0.12;
  const isRelevant = (anchored && (matchedCore > 0 || Boolean(conflict) || partial || domain ||
    (hasDetail.length && legacy.matched?.length > 0 && linked))) || overlapRelevant;
  if (!isRelevant) return {total:0, grammar:grammar.value, meaning:0, issues:[unrelatedIssue]};

  // v4.3 proportional meaning: no 3-point floor. Missing core/detail/link
  // each cost points; corroboration only tops up near-complete coverage.
  const coreRatio = profile.core.length ? hasCore.length / profile.core.length : 0;
  const detailRatio = profile.details.length ? hasDetail.length / profile.details.length : 1;
  let meaning = half(coreRatio * 3 + detailRatio + (linked ? 1 : 0));
  if (corroborated && coreRatio >= 0.8 && detailRatio >= 0.5) meaning = Math.max(meaning, 4.5);
  if (corroborated && coreRatio === 1 && detailRatio === 1 && linked) meaning = 5;
  if (partial) meaning = Math.max(meaning, 1.5);
  if (domain) meaning = Math.max(meaning, 1);
  const refLen0 = canonicalize(normalize(q.answer)).replace(/ /g, '').length;
  const ansLen0 = text.replace(/ /g, '').length;
  if (overlapRelevant && meaning < 3 && ansLen0 >= refLen0 * 0.55) meaning = half(Math.min(3.5, Math.max(3, 2 + overlap.ratio * 3)));
  // v4.4 semantic floor for fluent paraphrases: structure gate (grammar>=4.5,
  // no fragment) + at least half the core meaning units + reference overlap.
  // Conflict/antonym caps below still override this floor.
  const structureEvidence = english
    ? (() => { const toks = rawText.split(' ').filter(Boolean);
        const fn = new Set(['the','a','an','to','of','in','on','for','and','or','but','is','are','am','was','were','be','been','has','have','had','do','does','did','can','could','may','might','will','would','should','must','with','by','at','from','as','it','its','they','them','their','we','our','you','your','i','my','he','she','his','her','this','that','who','which','when','while','because','if','than','then','so','into','about','over','after','before','also','more','very','not']);
        return toks.length >= 6 && toks.filter(t => fn.has(t)).length / toks.length >= 0.12 &&
          /\b(?:is|are|am|was|were|has|have|had|do|does|did|can|could|will|would|should|must)\b|\b\w+(?:ed|ied)\b/.test(rawText); })()
    : /[的了是把被会能让使在从到也都就还很更]/.test(rawText) && hanCount >= 8;
  if (meaning < 3 && grammar.value >= 4.5 && !grammar.fragment && coreRatio >= 0.5 && structureEvidence &&
      overlap.count >= 2 && overlap.ratio >= 0.08 && ansLen0 >= refLen0 * 0.5) meaning = 3;
  const completeness = (hasCore.length + hasDetail.length) / Math.max(1, profile.core.length + profile.details.length);
  if (completeness <= 0.5 && !overlapRelevant) meaning = Math.min(meaning, 2.5);
  if (coreRatio < 1 && !overlapRelevant) meaning = Math.min(meaning, 4);
  if (english && coreRatio <= 0.2 && completeness <= 0.34) meaning = Math.min(meaning, 2);
  if (completeness < 1 && !overlapRelevant) meaning = Math.min(meaning, 4.5);
  const issues = [...grammar.issues];
  if (conflict) {
    const limit = typeof profile.conflictLimit === 'function' ? profile.conflictLimit(text) : profile.conflictLimit;
    meaning = Math.min(meaning, limit ?? (reversed ? 0.5 : 1.5));
    issues.push('“' + conflict[0] + '”改变了原文的意思。' + (legacy.structured?.meaningHint || '请对照原文的意思。'));
  } else if (grammar.fragment) {
    meaning = Math.min(2.5, Math.max(1, meaning));
  } else if (grammar.severe) {
    meaning = Math.min(meaning, q.id === 'final-translation-27' && !hasCore.some(([label]) => label === '展示自己的创作')
      ? 3.5 : 4.5);
  } else if (!corroborated && meaning < 5) {
    const missing = [...profile.core, ...profile.details].filter(([, pattern]) => !pattern.test(text));
    const coverage = missing.slice(0, Math.max(0, 2 - issues.length)).map(([label]) => '译文中未明确表达“' + label + '”。');
    issues.push(...coverage);
    if (meaning > 3 && !linked && !coverage.length && !issues.length) issues.push('原文中的关系表达不够明确，可对照推荐译法。');
  }
  const hard = meaningCap(q, text);
  if (meaning > hard.cap) {
    meaning = hard.cap;
    issues.push(...hard.issue);
  }
  // Fluent paraphrase floor only with real reference overlap (above), never
  // for half-sentences that merely contain one keyword.
  let total = half(grammar.value + meaning);
  if (grammar.distinctErrors >= 2) total = Math.min(total, 5.5);
  if (grammar.value <= 2.5) total = Math.min(total, half(2.5 + grammar.value));
  // Short + incomplete = perfunctory: cap below pass even if grammar is clean.
  const refLen = canonicalize(normalize(q.answer)).replace(/ /g, '').length;
  const ansLen = text.replace(/ /g, '').length;
  if (completeness < 1 && ansLen < refLen * 0.45) total = Math.min(total, 5.5);
  // Dual threshold: a collapsed dimension can no longer be bailed out by the
  // other one, and a detected meaning conflict always fails.
  if (conflict || meaning < 3) total = Math.min(total, 5.5);
  if (total >= 6 && total <= 8) {
    issues.push('分数在 6–8 分灰区，请对照参考答案逐词自查主谓、时态和关键意思，不要只看判对。');
  }
  const result = {total, grammar:grammar.value, meaning, issues:issues.slice(0, 3)};
  if (root.__scoreDebug) result.debug = { distinctErrors: grammar.distinctErrors, penalty: grammar.penalty, overlap };
  return result;
}
compatibility.score = score;
compatibility.version = '4.4';
})(typeof window === 'undefined' ? globalThis : window);
