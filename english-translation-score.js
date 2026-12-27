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
  [/\b(?:stir fry steam braise roast and boil|include stir fry steam braise roast and boil)\b/, () =>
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

function structureIssue(q, text) {
  if (q.id === 'final-translation-27' &&
      /\b(?:platform|chance|opportunity|stage|place|venue)\b.{0,175}\b(?:graduates?|students?)\b.{0,110}\b(?:showcase|show|display|exhibit|present)\b/.test(text) &&
      !/\b(?:to|can|could|may|might|will|would|should|where|so that|let(?:s)? (?:them|the graduates)|allow(?:s)? (?:them|the graduates)|that (?:they|the graduates)|and (?:they|the graduates))\b.{0,40}\b(?:showcase|show|display|exhibit|present)\b/.test(text)) {
    return '末尾的展示动作没有接上前面的平台或受众，可用“to showcase their creations”说明目的。';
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
  return findCorrection((q.direction === '中译英' ? english : chinese)
    .map(([pattern, message]) => [pattern, match => '“' + match[0] + '”。' + message]), text);
}

function englishClause(text, profile) {
  const auxiliary = /\b(?:is|are|am|was|were|do|does|did|has|have|had|can|could|may|might|will|would|should|must)\b/;
  const finiteVerb = /\b(?:enjoys?|prefers?|likes?|loves?|supports?|rejects?|embraces?|encourages?|adopts?|opposes?|keeps?|helps?|makes?|gives?|regards?|offers?|provides?|takes?|hosts?|continues?|stresses|indicates|suggests|signals|believes|represents|attracts|regulates|sells?|models?|buys?|calls for|leads to|points? to|appl(?:y|ies) to|range[sd]? from|comes? with|puts? emphasis on|boasts?)\b/;
  const subject = text.match(/^(?:he|she|it|we|they|i|you) (?:(?:also|often|regularly|usually|sometimes|really|just|always|never|frequently|generally|now|only) )*/);
  if (subject) {
    const predicate = text.slice(subject[0].length);
    return [auxiliary, profile.clause, finiteVerb].some(pattern => predicate.match(pattern)?.index === 0) ||
      /^(?:need\w*|plan\w*|want\w*|play\w*|walk\w*|order\w*|pick\w*|saw|went|got|found)\b/.test(predicate);
  }
  const ordinaryPredicate = /\b(?:aims?|arrive[sd]?|close[sd]?|live[sd]?|happen[sd]?|play[sd]?|open\w*|walk\w*|pick\w*|need\w*|order\w*|broke|took|grow[sn]?|plan[sn]?|work[sn]?|appreciat\w*|stand[sn]?|comes?)\b/;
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
    profile.clause.test(text) || /(?:在|从|到|过|的|了|把|被|有|没|去|走|放|骑|适合|预计).{1,12}/.test(text);
  const wordList = english ? !clause : words.filter(word => /\p{Script=Han}/u.test(word)).length >= 4 &&
    !/[，。；！？、,.!?]/.test(answer);
  const syntax = structureIssue(q, text);
  const verbs = english ? findCorrection(englishVerbs, text) : '';
  const agreement = english ? findCorrection(englishAgreement, text) : '';
  const usage = findCorrection(english ? englishUsage : chineseUsage, text);
  const spec = root.EnglishStructuredRules?.specs?.[q.id];
  const legacyMatch = observation?.grammarBad && text.match(spec?.grammarBad || spec?.gb);
  const fallback = !syntax && !verbs && !agreement && !usage && legacyMatch
    ? '“' + legacyMatch[0] + '”的句式或搭配需调整。' : '';
  if (wordList && !syntax) {
    return { value: 0.5, issues: [fragmentIssue], fragment: true, severe: false };
  }

  // Positive sentence evidence is required before awarding points in any category.
  const structure = syntax ? (clause ? 1 : 0) : clause ? 2 : 0.5;
  const badVerbForm = verbs || syntax.includes('“and held”');
  const verbScore = clause && !badVerbForm ? 1 : 0;
  const usageScore = clause && !usage && !fallback ? 1 : usage && !english ? 0.5 : 0;
  const agreementScore = clause && !agreement ? 1 : 0;
  const significantSyntax = Boolean(syntax && !/“and held”|“there”存在句/i.test(syntax));
  const value = significantSyntax ? Math.min(2.5, structure + verbScore + usageScore + agreementScore)
    : structure + verbScore + usageScore + agreementScore;
  return {
    value: significantSyntax && usage ? Math.min(1.5, value) : value,
    issues: [syntax, verbs, usage || fallback, agreement].filter(Boolean),
    fragment: false, severe: significantSyntax
  };
}

const half = value => Math.round(value * 2) / 2;

function score(q, answer) {
  const profile = profiles[q.id];
  if (!profile) return null;
  const text = normalize(answer);
  if (!text) return {total:0, grammar:0, meaning:0, issues:[blankIssue]};
  if (text === normalize(q.prompt)) return {total:0, grammar:0, meaning:0, issues:['输入与原文相同，请翻译为目标语言。']};
  if (text === normalize(q.answer)) return {total:10, grammar:5, meaning:5, issues:[]};

  const english = q.direction === '中译英';
  const hanCount = (text.match(/\p{Script=Han}/gu) || []).length;
  const latinCount = (text.match(/[a-z]/g) || []).length;
  if ((english && latinCount < 3) || (!english && hanCount === 0)) {
    return {total:0, grammar:0, meaning:0, issues:[unrelatedIssue]};
  }
  const legacy = compatibility.evaluate(q, text);
  const grammar = assessGrammar(q, answer, text, profile, legacy.structured);
  const hasCore = profile.core.filter(([, pattern]) => pattern.test(text));
  const hasDetail = profile.details.filter(([, pattern]) => pattern.test(text));
  const matchedCore = (hasCore.length / profile.core.length) * 3;
  const matchedDetail = hasDetail.length / profile.details.length;
  const linked = profile.link.test(text) && hasCore.length > 0;
  const reversed = text.match(profile.reverse);
  const spec = root.EnglishStructuredRules?.specs?.[q.id];
  const prior = legacy.structured?.bad && text.match(spec?.bad);
  const previousReversal = q.id === 'quiz122139-trans-07' && /\bmore than one (?:career|job)\b/.test(text) ? null : prior;
  const conflict = reversed || previousReversal;
  const corroborated = !conflict && legacy.structured?.meaning === 5 && hasCore.length > 0 &&
    (!profile.linkRequired || linked);
  const partial = profile.partial?.test(text);
  const domain = profile.domain?.test(text);
  const anchored = !profile.anchor || profile.anchor.test(text) || hasCore.length >= 3;
  const isRelevant = anchored && (matchedCore > 0 || Boolean(conflict) || partial || domain ||
    (hasDetail.length && legacy.matched?.length > 0 && linked));
  if (!isRelevant) return {total:0, grammar:grammar.value, meaning:0, issues:[unrelatedIssue]};

  let meaning = corroborated ? 5 : half(Math.max(partial ? 1.5 : domain ? 1 : 0, matchedCore) + matchedDetail + (linked ? 1 : 0));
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
  const total = Math.min(grammar.severe ? 5 : 10, half(grammar.value + meaning));
  return {total, grammar:grammar.value, meaning, issues:issues.slice(0, 2)};
}
compatibility.score = score;
compatibility.version = '4.0';
})(typeof window === 'undefined' ? globalThis : window);
