/* Meaning units are grouped as core (3 points), details (1) and relationships (1). */
(function(root) {
'use strict';
const acceptance = '(?:接纳|接受|承认|认可|认同)';
const emotion = '(?:情绪|情感|感受|心情)';
const situation = '(?:情境|情况|处境|环境|事情|情形|现实|现状|境遇)';
const difference = '(?:不同(?:于|的事)?|有别(?:于)?|不(?:相)?等于|区分|分清|区别|两回事|两码事|不能.{0,8}(?:混为一谈|等同)|不代表)';
const feelingPhrase = acceptance + '.{0,12}' + emotion;
const situationPhrase = acceptance + '.{0,28}' + situation;
const acceptanceComparison = new RegExp(
  feelingPhrase + '.{0,18}' + difference + '.{0,10}' + situationPhrase + '|' +
  feelingPhrase + '.{0,15}(?:与|和|同|跟|及).{0,10}' + situationPhrase + '.{0,15}' + difference + '|' +
  '(?:区分|分清|区别)' + '.{0,12}' + feelingPhrase + '.{0,12}' + situationPhrase + '|' +
  feelingPhrase + '.{0,15}(?:与|和|同|跟).{0,24}' + situation + '.{0,14}(?:是两回事|是两码事)'
);
const profiles = {
  'en-hw1216-21': {
    core: [['进食从生理需要升为艺术', /(?:吃|进餐|进食|饮食).*(?:升|变|转|成|提高).*艺术|(?:升|变|转).*(?:吃|进餐|进食).*艺术/], ['美食带来的愉悦和自豪', /(?:快乐|乐趣|愉悦|愉快|享受|欣慰|欢喜).*(?:自豪|骄傲)|(?:自豪|骄傲).*(?:快乐|乐趣|愉悦|愉快)/]],
    partial: /(?:生理|生物).{0,14}(?:吃|进食).{0,14}艺术|(?:美食|饮食|烹饪).{0,12}(?:快乐|乐趣|愉悦|欣慰|享受)/,
    details: [['原本只是生理需要', /生理|生物|身体需要|生存|维持生命|填饱肚子/]],
    link: /(?:从|由|原本|本来|原先|原来|本是|单纯|仅为|只为).{0,35}(?:变|升|化|成|提高).{0,12}艺术/,
    reverse: /(?:源于|来自)艺术.*(?:变|成).*需求|(?:只|仅)(?:是|为).*生理需求(?!.*艺术)/,
    clause: /给|带来|源自|源于|需要|是|变|升|提高|令人|让|值得/,
  },
  'en-hw1216-44': {
    core: [['炒', /\b(?:stir (?:fry|fries|frying|fried)|fry(?:ing)?)\b/], ['蒸', /\bsteam\w*\b/], ['焖', /\b(?:brais\w*|(?:slow )?cook\w* in a covered (?:pot|pan)|simmer\w* in a covered (?:pot|pan))\b/], ['烤', /\b(?:roast\w*|bak\w*|grill\w*)\b/], ['煮', /\bboil\w*\b/]],
    details: [['川菜的烹调方法', /\b(?:sichuan|szechuan)\b.*\b(?:cuisine|food|dishes|cooks?|cookery|cooking)\b/]],
    link: /\b(?:includes?|use[sd]?|such as|method\w* are|be|are|is|can|by)\b/,
    reverse: /\b(?:avoid\w*|exclud\w*|(?:not|never) (?:include|use|steam\w*|brais\w*|roast\w*|boil\w*|stir fry))\b/,
    clause: /\b(?:uses?|includes?|involve[sd]?|may be|can be|are|is|cook|employs?|avoid\w*|exclud\w*)\b/,
  },
  'en-hw1216-45': {
    anchor: /\b(?:sichuan|szechuan)\b/,
    core: [['辣', /\b(?:spicy|hot|heat|peppery)\b/], ['甜', /\b(?:sweet\w*|sugary)\b/], ['酸', /\b(?:sour|tart)\b/], ['咸', /\b(?:salt|salty|saline)\b/], ['麻', /\b(?:numb\w*|tingl\w*)\b/]],
    details: [['川菜的口味', /\b(?:sichuan|szechuan)\b.*\b(?:cuisine|food|dishes|cooking|flavou?rs?|tastes?)\b/]],
    link: /\b(?:wide range|variet\w*|various|many|divers\w*|different|include\w*|such as|like|can be|some dishes)\b/,
    reverse: /\b(?:only spicy|never (?:sweet|salty)|(?:no|nothing) (?:sweet|sour|salty|spicy|numbing)|(?:exclud\w*|not include) (?:spicy|sweet|sour|salty))\b/,
    clause: /\b(?:are|is|offers?|has|have|takes?|include[sd]?|come[sd]?|can be|range[sd]?)\b|\b(?:they|others|dishes|which) numb\b/,
  },
  'en-hw1216-46': {
    core: [['四川称为天府之国', /\b(?:sichuan|szechuan)\b.*\b(?:land of plenty|land of abundance)\b|\b(?:land of plenty|land of abundance)\b.*\b(?:sichuan|szechuan)\b/], ['食材丰富', /\b(?:ingredients?|produce|foodstuffs?)\b.*\b(?:many|rich|abundan\w*|plent\w*|divers\w*|variet\w*)\b|\b(?:many|rich|abundan\w*|plentiful|plenty of|divers\w*|variet\w*|wealth)\b.*\b(?:ingredients?|produce|foodstuffs?)\b/]],
    details: [['素有的称号', /\b(?:long|always|tradition\w*|historic\w*|for (?:centuries|years))\b/], ['食材种类多样', /\b(?:divers\w*|variet\w*|different|wide range)\b/]],
    link: /\b(?:known|called|named|dubbed|nicknamed|reputation)\b/,
    reverse: /\b(?:no|few|scarce) (?:ingredients|foods)\b|\b(?:not|never) (?:been )?(?:known|called|named)\b/,
    clause: /\b(?:has|have|are|is|offers?|boasts?|comes?|was|called)\b/,
  },
  'en-hw1216-47': {
    core: [['川菜享有盛誉', /\b(?:sichuan|szechuan)\b.*\b(?:renown\w*|famous|celebrat\w*|known|reputation|acclaim|well regarded|popular)\b|\b(?:reputation|acclaim|fame|renown)\b.*\b(?:sichuan|szechuan)\b/], ['香辣可口的风味', /\b(?:spicy|spiciness|heat|hot|piquant)\b/]],
    details: [['享誉国内外', /\b(?:home and abroad|china and (?:abroad|overseas)|domestic\w* and international\w*|worldwide|around the world|within and outside china|in china and beyond|both domestically and abroad)\b/], ['香气和可口的味道', /\b(?:fragrant|aromatic|fragrance|delicious|mouthwatering|tasty|savou?ry|flavou?rful|delectable)\b/]],
    link: /\b(?:for|because|owing to|thanks to|earned|made|due to)\b/,
    reverse: /\b(?:little known|unpopular|unknown|not (?:famous|renowned)|never (?:famous|renowned))\b/,
    clause: /\b(?:is|are|has|enjoys?|earned|made|became|commands?)\b/,
  },
  'en-hw1216-48': {
    core: [['非常喜欢川菜', /\b(?:i|me|my)\b.*\b(?:like[sd]?|fond|love[sd]?|favou?r\w*|fan|prefer\w*|admir\w*)\b.*\b(?:sichuan|szechuan)\b|\b(?:sichuan|szechuan)\b.*\b(?:like[sd]?|fond|love[sd]?|favou?r\w*|fan|prefer\w*|admir\w*)\b/]],
    domain: /\b(?:chinese food|sichuan|szechuan)\b.{0,45}\b(?:cook\w*|cuisine|like|love|prefer\w*)\b|\b(?:enjoy|prefer|like|love)\b.{0,30}\b(?:sichuan|szechuan|chinese food)\b/,
    details: [['中国八大烹饪流派', /\b(?:eight|8)\b.*\b(?:cuisines?|cook\w*|culinary|style\w*|traditions?|regional)\b/]],
    link: /\b(?:among|of the|of china|one of|in the|within|out of|especially|particularly|very much|really)\b/,
    reverse: /\b(?:least favou?rite|(?:do not|don t) like|dislike|hate|not fond of)\b/,
    clause: /\b(?:i (?:very |really )?(?:like[sd]?|love|favou?r|prefer|am)|i m|is (?:my|one)|cuisine is)\b/,
  },
  'en-hw1216-49': {
    core: [['饮食在文化中具有重要性', /(?:美食|饮食|烹饪|菜肴|菜品).{0,12}(?:重要|意义|价值)|(?:重要|意义|价值).{0,12}(?:美食|饮食|烹饪|菜肴|菜品)/], ['种类丰富多样', /多样|种类|多元|变化|品种|各式各样|各种美食/]],
    details: [['文化鉴赏的角度', /文化/], ['多样性无穷', /无限|无穷|无数|丰富|繁多|多种多样|不尽/]],
    link: /在于|因为|源于|体现在|之所以|重要的是|的重要.{0,14}(?:种类|多样)|(?:种类|多样).{0,14}(?:重要|价值)/,
    reverse: /种类.{0,3}(?:很少|单一|有限)|不重要|并不重要|毫无重要性|不在于|只有.{0,15}(?:品尝|吃).{0,15}才(?:能|可).{0,10}(?:欣赏|了解)文化?/,
    clause: /重要|在于|躺在|因为|值得|欣赏|品尝|才能|有无数|了解/,
  },
  'en-hw1216-50': {
    core: [['中国文化重视饮食', /(?:中国|中华).*(?:饮食|食物|美食|吃)|(?:饮食|食物|美食|吃).*(?:中国|中华)/], ['其他文化鲜有同等重视', /(?:很少|少有|鲜有|不多|极少|几乎没有|少数|屈指可数).*(?:文化|民族)|(?:文化|民族).*(?:很少|少有|鲜有|不多|极少|几乎没有|少数|屈指可数)/]],
    details: [['对饮食的重视程度', /重视|注重|看重|讲究|在意|关注|以食.*为|饮食为中心|食物为朝向/]],
    link: /一样|同样|相比|相提并论|相近|相当|比得上|媲美|比.{0,15}更/,
    reverse: /(?:都|并)不(?:重视|看重|注重)|(?:大多数|多数).{0,12}(?:也|同样).{0,8}(?:注重|重视|看重)|(?:许多|大多数|所有|多数).{0,8}文化.{0,8}比.{0,8}(?:中国|中华).{0,8}更/,
    clause: /像|是|重视|注重|看重|有|喜欢|相比|朝向/,
  },
  'en-hw1216-51': {
    core: [['用于预防疾病', /预防|防治|防病|防生病|防止.{0,4}(?:病|患病)/], ['用于治疗疾病', /治疗|治病|防治|疗法|医治|疗愈/]],
    details: [['通过饮食', /饮食|膳食|进食|吃|食疗|食物/]],
    link: /既|也|还|和|与|并|以及|防治|防病.{0,5}治病/,
    reverse: /(?:不能|无法|不会).{0,6}(?:预防|治疗|治病)|饮食.{0,4}(?:导致|引发)疾病/,
    clause: /是|可|能|用|有助|帮助|导致|作(?:为)?/,
  },
  'en-hw1216-52': {
    core: [['素食者的替代选择', /(?:素食|吃素|食素).*(?:替代|代替|替换|替身|选择)|(?:替代|代替|替换|选择).*(?:素食|吃素|食素)/], ['豆腐', /豆腐/]],
    details: [['也是一种很好的选择', /极佳|很好|很棒|优秀|绝佳|不错|理想|极其好|优质/]],
    link: /也(?:是|可|能|适合)|对于|对.*来说|给|为.*提供|适合/,
    reverse: /(?:不适合|不宜).{0,8}素食|(?:绝不是|并非|不是|算不上).{0,12}(?:替代|选择)|替代素食者/,
    clause: /是|适合|可以|代替|选择|能|可食|有/,
  },
  'final-translation-21': {
    core: [['人们受到嘲笑', /(?:被|受|遭|让|受到|遭到).{0,16}(?:嘲笑|嘲讽|取笑|讥笑)|(?:嘲笑|取笑).{0,6}(?:因为|由于)/], ['某些时尚或穿衣选择', /时尚|穿着|服装|穿衣|穿搭|着装|衣着|服饰/]],
    details: [['常常发生', /常|往往|屡|时常/]],
    link: /因为|由于|因.{0,20}而|让|招来|引来|导致/,
    reverse: /得到.{0,4}(?:赞赏|称赞)|获.{0,4}表扬|赢得.{0,8}(?:尊敬|赞扬)|(?:从不|从未|不会).{0,6}(?:嘲笑|取笑)|(?:人们|有人).{0,8}(?:去|主动)嘲笑/,
    clause: /被|受|遭|让|去嘲笑|得到|因为|招来|导致/,
  },
  'final-translation-22': {
    core: [['个性十分重要', /(?:个性|独特性|个人特质).{0,12}(?:重要|关键|价值)|(?:重要|关键).{0,12}(?:个性|独特性)/], ['个性造就独特的自我', /(?:造就|塑造|成就|成为|活出|决定|定义|成为|是).{0,20}(?:谁|自我|自己|独特|一个人)|独一无二|使.{0,12}与众不同/]],
    domain: /(?:个性|个人特质|独特性)/,
    details: [['谈的是人的独特性', /个性|独特性|个人特质/]],
    link: /因为|由于|才|所以|使|让|塑造|造就|成就|决定/,
    reverse: /无关紧要|毫无价值|不重要|失去自我|抹杀.{0,4}个性/,
    clause: /重要|让|是|会|造就|成就|毫无|塑造|应该/,
  },
  'final-translation-23': {
    core: [['只有一种穿衣或时尚风格', /(?:一种|一副|一个样子|单一|唯一|同一种|风格都一样|风格一致).{0,15}(?:时尚|风格|穿着|着装|穿衣|打扮|装扮)|(?:时尚|风格|穿着|着装|穿衣|打扮|装扮).{0,10}(?:只有一种|只有一个样子|只有一副|一样|单一|一致)/], ['世界沉闷乏味', /(?:世界|世上|生活|天下).{0,14}(?:沉闷|无趣|单调|乏味|枯燥|无聊|没趣|没意思|索然无味|缺少色彩)|(?:沉闷|无趣|单调|乏味|枯燥|无聊|没趣|没意思|索然无味).{0,15}(?:世界|世上|生活|天下)/]],
    details: [['乏味的程度很深', /十分|非常|多么|很|极其|何等|真是|透了|单调.{0,8}(?:无趣|无聊|乏味)|乏味.{0,7}(?:单调|无聊)/]],
    link: /如果|假如|倘若|若|只要|要是|那么|就会|将会/,
    reverse: /(?:世界|世上).{0,15}(?:很精彩|丰富多彩|充满乐趣|最有意思)|(?:只有|仅有)(?:两|二|三|多)种.{0,8}(?:时尚|风格)|(?:乏味|无聊).{0,10}所以.{0,6}(?:只能有|只有)/,
    clause: /只有|存在|精彩|是|有点|会|变|觉得|多么/,
  },
  'final-translation-24': {
    core: [['用服饰呈现个性', /(?:衣服|服饰|服装|穿着|穿衣|装扮|着装|衣着).{0,20}(?:个性|性格|人格|自己|自我)|(?:个性|性格|人格|自己|自我).{0,20}(?:衣服|服饰|服装|穿着|穿衣|装扮|着装|衣着)/], ['吸引别人', /吸引|亲近|引来关注|让.{0,8}(?:他人|别人).{0,5}(?:感兴趣|喜欢你)/]],
    details: [['也能或可能', /也|可能|也许|同样|还能|还会/]],
    link: /通过|借助|用|因为|利用|以|会.{0,10}吸引|能.{0,10}吸引/,
    reverse: /让.{0,8}(?:远离|疏远)|(?:不能|不会|无法).{0,4}吸引|别人喜欢你.{0,4}就会/,
    clause: /可以|能|会|让|被|也许|喜欢|吸引|表达/,
  },
  'final-translation-25': {
    core: [['看上去多么荒唐', /荒唐|可笑|滑稽|荒谬|离谱|奇怪|古怪|夸张|挺怪|怪异/], ['你或许能驾驭它', /驾驭|穿出|撑起|穿好|穿得.{0,6}(?:好看|合适)|穿得来|适合穿|搭得好|把.{0,8}穿出/]],
    details: [['说不定正是你', /可能|也许|或许|说不定|没准|或能|没准儿/]],
    link: /无论|无关|不管|哪怕|尽管|即便|即使|就算|纵使|再.{0,10}(?:也|或许)/,
    reverse: /绝不|永远不能|不可能|无法.{0,4}(?:驾驭|穿)|穿不出|未必喜欢穿|脱下来/,
    clause: /觉得|看上去|看起来|看着|是|可能|会|能|不妨|驾驭|好看|穿/,
  },
  'final-translation-26': {
    core: [['活动创始于2013年', /\b2013\b.*\b(?:begin\w*|start\w*|foun\w*|launch\w*|held|debut\w*|first|inaugurat\w*)\b|\b(?:begin\w*|began|start\w*|foun\w*|launch\w*|held|debut\w*|first|inaugurat\w*|took place)\b.*\b2013\b/], ['每年在北京举行', /\bbeijing\b.*\b(?:every year|each year|annual\w*|yearly)\b|\b(?:every year|each year|annual\w*|yearly)\b.*\bbeijing\b/]],
    domain: /\b(?:college|student\w*|universit\w*)\b.{0,25}\b(?:fashion week|fashion event)\b/,
    details: [['中国国际大学生时装周', /\b(?:china\w*|chinese)\b.*\b(?:fashion week|fashion show)\b.*\b(?:college|universit\w*|student\w*)\b|\b(?:china\w*|chinese)\b.*\b(?:college|universit\w*|student\w*)\b.*\bfashion week\b/]],
    link: /\b(?:since|held|takes? place|occurs?|runs?|host\w*|and|now|annual\w*|staged)\b/,
    reverse: /\b(?:ended|ceased|closed) in 2013\b|\b(?:never|doesn t) (?:held|take|took)|\b(?:every two years|biennial\w*)\b|\b(?:shanghai|guangzhou|shenzhen)\b|\b(?:19|20)(?!13)\d{2}\b/,
    clause: /\b(?:began|begin[sn]?|start\w*|is|was|has been|takes? place|took place|ended)\b/,
  },
  'final-translation-27': {
    core: [['为时装设计毕业生提供机会', /\b(?:graduates?|graduat\w*).*\b(?:fashion|apparel)\b|\b(?:fashion|apparel)\b.*\bgraduat\w*\b/], ['展示自己的创作', /\b(?:showcase|show|display|exhibit|present|demonstrate)\w*\b.{0,45}\b(?:work\w*|design\w*|creation\w*|collection\w*|project\w*)\b/]],
    details: [['来自中国高校', /\b(?:china\w*|chinese)\b.*\b(?:universit\w*|colleges?)\b|\b(?:universit\w*|colleges?)\b.*\b(?:china\w*|chinese)\b/], ['为他们提供平台或机会', /\b(?:platform|venue|place|space|somewhere|chance|opportunit\w*|stage|forum|outlet|let|allow\w*|enabl\w*)\b/]],
    link: /\b(?:to|where|for)\s+(?:(?:them|graduates?|designers?) (?:to )?)?(?:showcase|show|display|exhibit|present)\b|\b(?:designed|goal|aim\w*|purpose|seek\w*)\b.{0,115}\b(?:showcase|show|display|exhibit|present)\b/,
    reverse: /\b(?:prevent\w*|stop\w*|keep\w*|prohibit\w*)\b.{0,120}\bfrom (?:display|exhibit|show|present)\w*\b|\b(?:high school|secondary school|foreign universities|overseas universities)\b/,
    clause: /\b(?:aims?|give[sn]?|offer[sd]?|provides?|has|is|was|lets?|allows?|enable[sd]?|seeks?)\b/,
  },
  'final-translation-28': {
    core: [['越来越多学生', /\b(?:growing|increas\w*|rising|more(?: and more)?)\b.{0,35}\bstudents?\b/], ['在时尚界取得突出成就', /\b(?:fashion|apparel)\b.*\b(?:achiev\w*|success\w*|accomplish\w*|excel\w*|recognition|strides?|thriv\w*)\b|\b(?:achiev\w*|success\w*|accomplish\w*|excel\w*|recognition|strides?|thriv\w*)\b.*\b(?:fashion|apparel)\b/]],
    partial: /\b(?:event|activit\w*|occasion)\b.{0,22}\bhelp\w*\b.{0,15}\bstudents?\b.{0,12}\bsucceed\w*\b/,
    details: [['通过这项活动', /\b(?:event|activit\w*|occasion|program\w*|initiative)\b/], ['成就令人瞩目', /\b(?:remarkabl\w*|impress\w*|notabl\w*|outstanding|great|significant|recognition|striking|substantial)\b/]],
    link: /\b(?:through|thanks to|via|with|because of|enable\w*|help\w*|allow\w*|used|as a result of)\b/,
    reverse: /\b(?:fewer|declining number|decreasing number|failed|achieved nothing|no great success)\b/,
    clause: /\b(?:have|has|help(?:s|ed)?|achieve[sd]?|made|gain(?:s|ed)?|enable[sd]?|used|found|allow(?:s|ed)?)\b/,
  },
  'final-translation-29': {
    core: [['展示服装', /\b(?:show\w*|display\w*|present\w*|exhibit\w*|model\w*|showcas\w*)\b.*\b(?:clothes|clothing|garments?|outfits?|attire|looks?)\b|\b(?:clothes|clothing|garments?|outfits?|attire|looks?)\b.*\b(?:show\w*|display\w*|present\w*|exhibit\w*|model\w*|showcas\w*)\b/], ['服装风格各异', /\b(?:varied|variet\w*|various|different|divers\w*|assortment|many kinds|range|mixed|distinct)\b/]],
    partial: /\b(?:runway|catwalk)\b.{0,30}\b(?:identical|uniform|the same)\b/,
    details: [['在T台展示', /\b(?:runway|catwalk)\b/]],
    link: /\b(?:in|on|at|across|came|come|feature\w*|present\w*|were|was|show\w*)\b/,
    reverse: /\b(?:same|identical|single|one) (?:style|fashion|look|kind of outfit)\b|\ball (?:identical|alike|the same)\b/,
    clause: /\b(?:show\w*|display\w*|present\w*|model\w*|is|are|was|were|came|come|feature\w*)\b/,
  },
  'final-translation-30': {
    core: [['让人们欣赏中国之美', /\b(?:beauty|beautiful|splendou?r|charm)\b.{0,25}\b(?:china|chinese)\b|\b(?:china|chinese)\b.{0,25}\b(?:beauty|beautiful|splendou?r|charm)\b/], ['提升中国时尚的影响力', /\b(?:fashion|style)\b.*\b(?:influence|impact|reach|profile|reputation|spread\w*|promot\w*|prominence|standing)\b|\b(?:influence|impact|reach|profile|reputation|spread\w*|promot\w*|prominence|standing)\b.*\b(?:fashion|style)\b/]],
    details: [['面向世界各地', /\b(?:world\w*|global\w*|international\w*|overseas|abroad|across the globe|foreign)\b/], ['他们为此努力', /\b(?:commit\w*|dedicat\w*|devot\w*|seek\w*|work\w*|strive\w*|aim\w*|effort\w*|want\w*|intend\w*)\b/]],
    link: /\b(?:and|while|as well as|also|both)\b.*\b(?:influenc\w*|impact|reach|profil\w*|promot\w*|spread\w*|fashion|style)\b/,
    reverse: /\b(?:reduc\w*|decreas\w*|weaken\w*|diminish\w*)\b.{0,35}\b(?:influence|impact|reach|profile)\b|\b(?:keep|hide)\b.{0,40}\b(?:hidden|beauty)\b/,
    clause: /\b(?:are|is|seek\w*|work\w*|strive\w*|aim\w*|want\w*|devot\w*|commit\w*|plan\w*)\b(?!$)/,
  },
  'quiz122139-trans-02': {
    core: [['斜杠生活方式流行', /\b(?:slash\w*|multi career|portfolio careers?|several careers)\b.*\b(?:popular\w*|widespread|rise|trend|catches on|grow\w*|gain\w* ground|enthusiasm)\b|\b(?:popular\w*|widespread|rise|trend|grow\w*|enthusiasm)\b.*\b(?:slash\w*|multi career|portfolio careers?|several careers)\b/], ['社会更具多样性', /\b(?:divers\w*|variety|varied|different ways of life|plural\w*)\b/]],
    details: [['社会更加包容', /\b(?:inclus\w*|accepting|welcom\w*|toleran\w*|open minded|open to)\b/]],
    link: /\b(?:shows?|indicat\w*|sign\w*|reflect\w*|suggest\w*|demonstrat\w*|evidence|signal\w*|points? to|tells? us)\b/,
    reverse: /\b(?:less|decreas\w*) (?:divers\w*|inclus\w*|accepting|welcom\w*)\b|\b(?:choose|pursue)\b.{0,35}\bbecause society\b/,
    clause: /\b(?:show\w*|indicat\w*|is|are|reflect\w*|suggest\w*|catches on|has|choose)\b/,
  },
  'quiz122139-trans-03': {
    core: [['越来越多人愿意多付钱', /\b(?:pay\w*|spend\w*)\b.{0,35}\b(?:extra|more|additional|premium|higher)\b|\b(?:extra|more|higher)\b.{0,15}\b(?:spend\w*|pay\w*)\b/], ['高端有机水果', /\borganic fruits?\b|\bfruits?\b.{0,12}\borganic\b/]],
    details: [['更高品质或高端', /\b(?:premium|high end|high quality|top grade|top quality|luxury|upmarket)\b/], ['口感更新鲜', /\b(?:fresh\w*|crisper)\b/], ['更健康', /\b(?:health\w*|nutritio\w*)\b/]],
    link: /\b(?:more and more|more people|growing|increas\w*|rising|greater number)\b.{0,55}\b(?:will|willing|prepared|ready|eager|pay|spend)\b/,
    reverse: /\b(?:fewer|declin\w*|unwilling|not willing|not prepared|refus\w*)\b/,
    clause: /\b(?:are|is|will|have|choose|would|prefer|pay|spend)\b/,
  },
  'quiz122139-trans-04': {
    core: [['从事多项职业', /\b(?:multiple|multi|many|more than one|several|different|two or more)\b.{0,15}\b(?:careers?|jobs?|occupation\w*|profession\w*|roles?)\b/], ['有利和有弊', /\b(?:advantages?|benefits?|merits?|pros|upsides?|positives?|rewards?|perks?)\b.*\b(?:disadvantages?|drawbacks?|downsides?|cons|negatives?|pitfalls?)\b|\b(?:disadvantages?|drawbacks?|downsides?|cons|negatives?|pitfalls?)\b.*\b(?:advantages?|benefits?|merits?|pros|upsides?|positives?|rewards?|perks?)\b|\bdouble edged sword\b/]],
    details: [['谈的是持有或从事工作', /\b(?:work\w*|hold\w*|hav\w*|tak\w*|pursu\w*|do\w*|jugg\w*|engag\w*|multiple careers?)\b/]],
    link: /\b(?:both|and|as well as|has|comes with|carries|offers?|double edged)\b/,
    reverse: /\b(?:only (?:advantages?|benefits?|drawbacks?|disadvantages?)|no (?:advantages?|benefits?|disadvantages?|drawbacks?|cons)|without (?:drawbacks|benefits|any disadvantages))\b/,
    clause: /\b(?:is|are|has|have|offers?|come[sd]?|carries|brings?|entails?)\b/,
  },
  'quiz122139-trans-05': {
    core: [['乐于分享经历', /\b(?:shar\w*|post\w*|tell\w*|publish\w*)\b.*\b(?:stor\w*|account\w*|experienc\w*|career\w*|professional|work\w*)\b/], ['在社交媒体上', /\b(?:social media|social network\w*|social platform\w*|online social\w*)\b/]],
    details: [['热衷于分享', /\b(?:love\w*|keen|eager|enthusia\w*|passionat\w*|enjoy\w*|like[sd]?|fond of)\b/]],
    link: /\b(?:career\w*|work\w*|professional|job\w*|occupation\w*)\b.{0,55}\bsocial\b|\bsocial\b.{0,55}\b(?:career\w*|work\w*|professional|job\w*)\b/,
    reverse: /\b(?:avoid\w*|dislike\w*|hate\w*|reluctant)\b|\b(?:do not|don t|never) (?:like to |want to )?(?:share|post)\b/,
    clause: /\b(?:are|is|love\w*|enjoy\w*|share|post|avoid|dislike|tell)\b/,
  },
  'quiz122139-trans-06': {
    core: [['申请数量过多', /(?:申请|报名).*(?:大量|太多|之多|很多|数量|惊人|众多|铺天盖地|纷至沓来|不计其数)|(?:大量|太多|之多|很多|惊人|众多|铺天盖地).{0,12}(?:申请|报名)/], ['面试流程非常慢', /(?:面试|招聘|面谈).{0,20}(?:慢|迟缓|拖延|拖长|迟滞)|(?:拖慢|拖延).{0,10}(?:面试|招聘|面谈)/]],
    partial: /(?:申请|报名).{0,12}(?:使|让|导致).{0,20}(?:审核|招聘).{0,12}(?:慢|延迟)/,
    details: [['指面试而非泛指招聘', /面试|面谈/]],
    link: /导致|拖慢|由于|因为|使|让|被|以致|因此/,
    reverse: /(?:面试|招聘).{0,10}(?:很快|加快|迅速)|申请.{0,10}(?:寥寥|很少|过少)/,
    clause: /是|多|导致|让|使|快|慢|变得|加快/,
  },
  'quiz122139-trans-07': {
    core: [['定义斜杠青年', /\b(?:slash youth|slash generation|young slasher\w*|slash youngsters?|young slash\w*|slash young people|slashers?)\b/], ['青年从事多种职业', /\b(?:multiple|multi|several|more than one|different|many|various|two or more)\b.{0,16}\b(?:careers?|jobs?|occupation\w*|profession\w*|roles?)\b/]],
    details: [['年轻人自主选择', /\byoung\b.{0,40}\b(?:choos\w*|chose|opt\w*|select\w*|decid\w*)\b/]],
    link: /\b(?:means?|refers?|describes?|denotes?|defines?|are|is|called|known as)\b/,
    reverse: /\b(?:only one|single|one single)\b.{0,10}\b(?:career|job|occupation|profession)\b/,
    clause: /\b(?:is|are|means?|refers?|defines?|describes?|denotes?|choos\w*|opt\w*)\b/,
  },
  'quiz122139-trans-08': {
    core: [['多职业可能造成工作过量', /(?:斜杠|多职|多份职业|多重职业|几份工作).{0,20}(?:过量|过重|过大|繁重|过多|过劳|超负荷|不堪重负|太多|负担)/], ['损害人际关系和健康', /(?:关系|交往|感情).{0,12}(?:健康|身体)|(?:健康|身体).{0,12}(?:关系|交往|感情)/]],
    partial: /(?:多职|多份职业|多重职业|斜杠).{0,15}(?:损害|伤害|影响).{0,10}(?:健康|关系)/,
    details: [['后果可以发生', /可能|会|能|或许/], ['有不良影响', /伤害|损害|危害|影响|有害|恶化|受损/]],
    link: /进而|从而|因此|导致|造成|让|当.{0,28}(?:时|就)|那可能|甚至|以致|继而/,
    reverse: /减轻.{0,5}(?:负担|工作量)|(?:改善|增进).{0,10}(?:健康|关系)|(?:不会|并不|不).{0,4}(?:损害|伤害)/,
    clause: /可能|会|能|让|导致|影响|造成|很|不堪/,
  },
  'quiz122139-trans-09': {
    core: [['这样工作了一年多', /一年多|一年以上|超过一年|一年有余|一年还多|一年零|一年出头/], ['我的热情已经消退', /(?:热情|激情|干劲|兴趣).{0,14}(?:消退|减退|减少|减弱|消失|淡|低|变少|下降)|(?:没有|少了|失去).{0,20}(?:热情|激情|干劲|兴趣)/]],
    partial: /(?:工作|干).{0,18}一年.{0,20}(?:不再|没那么|少|淡|减|消)/,
    details: [['以这种方式工作', /这样|这么|此方式|这种方式|这种方法|这个方式|这种模式|如此|按此/]],
    link: /之后|以后|后|过去|工作.{0,10}(?:一年|超过)|干.{0,10}一年/,
    reverse: /不到一年|不足一年|(?:热情|激情|干劲).{0,8}(?:增强|更强|增加|高涨)/,
    clause: /消退|已经|减少|减弱|失去|没有|干了|变少|强烈|下降|淡/,
  },
  'quiz122139-trans-10': {
    core: [['客户愿意付更高价', /(?:顾客|客户|客人|买家).{0,12}(?:愿意|乐意|肯).{0,15}(?:溢价|高价|多付|多花|多掏|额外|更高|加价)/], ['我的更精细或复杂的作品', /(?:精巧|复杂|精细|精致|细致|讲究|考究).{0,12}(?:作品|创作|制作)|(?:作品|创作|制作).{0,12}(?:精巧|复杂|精细|精致|细致|讲究|考究)/]],
    partial: /(?:顾客|客户|客人|买家).{0,16}(?:愿意|乐意|肯).{0,18}(?:付款|付钱|买|付费)/,
    domain: /(?:客户|顾客|客人|买家).{0,18}(?:付|钱|买|作品)|(?:作品|创作).{0,18}(?:客户|顾客|客人)/,
    details: [['我发现这一点', /我.{0,5}(?:发现|发觉|意识到|注意到|看出)/]],
    link: /(?:为|为了|给|购买|买|[越愈]).{0,22}(?:作品|创作|精巧|复杂|精细|精致)|(?:作品|创作).{0,22}(?:肯|付|花钱)/,
    reverse: /(?:不肯|不愿|拒绝).{0,18}(?:多付|多花|付|加价)|发奖金/,
    clause: /我发现|我注意|愿意|乐意|不愿|不肯|肯|我找到/,
  },
  'quiz122139-trans-11': {
    core: [['生意非常成功', /(?:生意|事业|业务|店|买卖).{0,14}(?:成功|红火|兴隆|火爆|不错|很好|旺|好极)/], ['排队购买我做的蛋糕', /(?:排(?:着|起了)?队|排起.{0,8}队|排成长队).{0,25}(?:买|购).{0,8}蛋糕/]],
    details: [['是我的蛋糕', /我.{0,8}蛋糕|我做的/]],
    link: /排(?:着|起了)?队|排起.{0,8}队|排成长队|顾客|人们|客人/,
    reverse: /(?:失败|不成功|一塌糊涂|没人.{0,4}买)|卖蛋糕给我/,
    clause: /成功|失败|生意很好|生意不错|生意.{0,5}红火|排队|排起|来买|卖|购/,
  },
  'quiz121731-trans-21': {
    core: [['视为合理正常并接纳不快情绪', /(?:接纳|接受|承认|坦然|认可|看作|视为|当作).{0,25}(?:负面|不快|不愉快|难受|负性|不好|不适|负面的|情绪|情感|正常)/], ['状态会好一些', /更好|好过|好些|更有(?:益|利)|益处|更顺利|表现更佳|有益|更健康|状态较好/]],
    details: [['当作合适、正常的感受', /正常|合理|适当|合情|恰当/], ['对照对抗或压抑', /对抗|抵抗|抗拒|压抑|压制|压下|抑制|摆脱/]],
    link: /而(?:不是|非|不)|不去|比.{0,30}更|当.{0,55}(?:时|就)|好于|胜过/,
    reverse: /越.{0,12}(?:抗拒|压抑).{0,20}越.{0,9}好|应该.{0,5}对抗情绪|(?:有义务|应该|必须).{0,6}(?:压抑|压制).{0,5}情绪/,
    clause: /接纳|接受|会|使|得|视为|看作|承认/,
  },
  'quiz121731-trans-22': {
    core: [['负面情绪强度加剧', /(?:消极|负面|痛苦|不良).{0,20}(?:强|加剧|加重|加深|程度|恶化)|(?:强|加剧|加重|加深|恶化).{0,20}(?:消极|负面|痛苦|不良)|(?:强度|剧烈|难受程度)/], ['受困扰时间延长', /(?:时间|更久|持续|时长).{0,12}(?:更久|变长|延长|增加|更长)|(?:延长|增加|更长|更久).{0,20}(?:时间|受影响|折磨|难受|困扰)|(?:难受|持续|受影响|困扰).{0,20}(?:很久|更久)/]],
    details: [['这种变化是可能的', /可能|或许|也许|有望|有几率|有机会|有时会/]],
    link: /既|又|也|同时|以及|而且|并|和/,
    reverse: /(?:减轻|降低|减弱).{0,15}(?:情绪|负面|强度)|(?:情绪|强度).{0,12}(?:减轻|降低|减弱)|缩短/,
    clause: /会|可能|使|让|延长|降低|增加|加剧|加深/,
  },
  'quiz121731-trans-23': {
    core: [['回避自己的情绪', /(?:回避|逃避|避免|躲避|不敢面对|不面对|忽视|压抑).{0,12}(?:情绪|感觉|感受)|(?:情绪|感觉|感受).{0,12}(?:回避|逃避|避免|躲避)/], ['身心健康受损', /(?:身心|心理和身体|心理和生理|精神和身体|心理与身体|心理及生理|心理和体能).{0,14}(?:负面|不良|损害|伤害|问题|影响)|(?:负面|不良|损害|伤害|影响).{0,20}(?:身心|心理.{0,8}(?:身体|生理)|精神.{0,8}身体)/]],
    partial: /(?:情绪|感受).{0,16}(?:身心|身体|心理).{0,12}(?:不适|难受|不好|受损)/,
    details: [['影响长期存在', /长期|长久|长远|持久|时间更长/], ['后果是必然的', /必定|一定|必然|势必|迟早|注定|难免/]],
    link: /当|如果|会|便|就|将|导致|造成|带来|必然|势必|承受/,
    reverse: /(?:改善|保护|有益于).{0,12}(?:身心|健康)|(?:保持|维持).{0,6}健康|(?:不会|不能|并不).{0,6}影响.{0,8}身心健康/,
    clause: /回避|逃避|会|能|经历|遭受|导致|有|造成|承受/,
  },
  'quiz121731-trans-24': {
    core: [['负面情绪有作用', /(?:负面|消极|负性|不良).{0,8}(?:情绪|情感|感受).{0,24}(?:作用|用途|用处|价值|有用|目的|意义|派上用场|帮助|帮|助于)|(?:作用|用途|用处|价值).{0,16}(?:负面|消极).{0,8}(?:情绪|情感)/], ['帮人应对情况', /(?:帮助|帮|有助|用来|让).{0,15}(?:应对|处理|应付|应变|驾驭|导航|面对|解决)|(?:应对|处理|应付).{0,10}(?:情境|情况|处境|局面|形势)/]],
    partial: /(?:坏|不快|负面|消极)(?:的)?情绪.{0,14}(?:帮助|帮忙|有用|派上用场|用处)/,
    details: [['各种情况', /各种|各类|种种|形形色色|不同|多种/]],
    link: /甚至|也|可|能|会|助于|帮助/,
    reverse: /毫无.{0,6}(?:作用|用途|价值)|(?:不能|无法).{0,5}帮助|妨碍.{0,8}应对/,
    clause: /可以|能|帮助|助于|有用|有其|应对|有价值|会|毫无/,
  },
  'quiz121731-trans-25': {
    core: [['接纳情绪与接受处境不同', acceptanceComparison], ['处境引起负面情绪', /(?:导致|引起|造成|引发|带来|让|使).{0,12}(?:负面|坏|不良|不好|难受|痛苦|不快|情绪).{0,10}(?:情境|情况|处境|环境|事情)|(?:情境|情况|处境|环境|事情).{0,12}(?:导致|引起|造成|引发|带来).{0,10}(?:负面|坏|不良|不好|不快|难受|情绪)/]],
    partial: /(?:接纳|接受|承认|认可).{0,8}(?:情绪|情感|感受)/,
    details: [['接纳自己的情绪或感受', /(?:接纳|接受|承认|认可).{0,8}(?:情绪|情感|感受)/]],
    link: acceptanceComparison,
    linkRequired: true,
    reverse: /(?:就|完全|也|必然)(?:等于|意味着.{0,12}认同)|没(?:有)?(?:什么)?区别|是同一回事/,
    clause: /是|等于|不同|接纳|接受|分清|注意|明白|有区别/,
  },
  'quiz121731-trans-26': {
    core: [['中国年轻人', /\b(?:china|chinese)\b.{0,36}\b(?:young|youth)\b|\b(?:young|youth)\b.{0,36}\b(?:china|chinese)\b/], ['新中式养生潮流', /\b(?:new (?:take on )?chinese|modern chinese|neo chinese|contemporary chinese)\b.{0,30}\b(?:wellness|health\w*|well being|staying well)\b/]],
    details: [['许多年轻人', /\b(?:many|a lot of|a great number of|a growing number of|numerous|lots of|plenty of)\b/], ['追随一种潮流', /\b(?:trend|movement|fashion|fad|approach\w*|popular\w*)\b/]],
    link: /\b(?:embrac\w*|pursu\w*|follow\w*|chasing|adopt\w*|seek\w*|getting into|turning to|taking up|interested in|popular\w*|drawn to)\b/,
    reverse: /\b(?:reject\w*|aband\w*|few young|no young|ignore\w*)\b/,
    clause: /\b(?:is|are|was|have|embrac\w*|follow\w*|pursu\w*|turn\w*|reject\w*|adopt\w*)\b/,
  },
  'quiz121731-trans-27': {
    core: [['结合传统中医与现代生活', /\b(?:traditional chinese medicine|traditional chinese medic\w*|tcm)\b.{0,85}\b(?:modern|contemporary|daily|today s)\b|\b(?:modern|contemporary|daily|today s)\b.{0,85}\b(?:traditional chinese medicine|traditional chinese medic\w*|tcm)\b/], ['谈的是新中式养生', /\b(?:new (?:take on )?chinese|modern chinese|neo chinese|contemporary chinese)\b.{0,25}\b(?:wellness|health\w*|well being)\b/]],
    details: [['中医的理论或原则', /\b(?:theor\w*|principl\w*|ideas?)\b/], ['生活方式', /\b(?:lifestyles?|life styles?|life|living|ways? of life)\b/]],
    link: /\b(?:combin\w*|integrat\w*|blend\w*|merg\w*|unit\w*|adapt\w*|bring\w*|marry\w*|incorporat\w*|mix\w*|fus\w*)\b/,
    reverse: /\b(?:separat\w*|isolat\w*|exclud\w*|instead of)\b|\b(?:not|never) (?:combin\w*|blend\w*)\b/,
    clause: /\b(?:is|are|emphasiz\w*|emphasis\w*|stress\w*|draws on|combines|integrates|promotes)\b/,
  },
  'quiz121731-trans-28': {
    core: [['清淡饮食', /\b(?:light|mild|plain|bland|simple)\b.{0,15}\b(?:diet|food|meals?|eating)\b|\b(?:eating|eat\w*) light(?:ly)?\b/], ['精神调理', /\b(?:mental|psychological|emotional)\b.{0,18}\b(?:regulat\w*|care|health|wellness|well being|wellbeing|adjust\w*|balance)\b|\b(?:state of mind|look\w* after (?:one s|your) mind|manag\w* stress)\b/]],
    details: [['这种理念', /\b(?:idea|principle|approach|philosophy|concept)\b/]],
    link: /\b(?:focus\w*|emphas\w*|stress\w*|values?|prioritiz\w*|attention|encourag\w*|importance|highlights?)\b/,
    reverse: /\b(?:heavy meals?|reject\w*|ignore\w*|less attention)\b/,
    clause: /\b(?:is|are|focus\w*|emphas\w*|stress\w*|values?|prioritiz\w*|calls?|pay(?:s|ed)?|encourag\w*|puts?)\b/,
  },
  'quiz121731-trans-29': {
    core: [['提倡低强度活动，例如太极', /\b(?:tai chi|taichi|tai ji|taiji|taijiquan)\b|\b(?:gentl\w*|low intensity|light|mild|low impact)\b.{0,20}\b(?:exercis\w*|activit\w*|workouts?)\b/], ['缓解抑郁症状', /\b(?:alleviat\w*|reliev\w*|reduc\w*|eas\w*|lessen\w*|mitigat\w*)\b.{0,20}\b(?:depress\w*|symptom\w*)\b/]],
    details: [['点出运动强度', /\b(?:gentl\w*|low intensity|light|mild|low impact)\b/], ['点出举例太极', /\b(?:tai chi|taichi|tai ji|taiji|taijiquan)\b/]],
    link: /\b(?:recommend\w*|encourag\w*|promot\w*|advocat\w*|suggest\w*)\b.*\b(?:help\w*|which|to|can)\b/,
    reverse: /\b(?:high intensity|intense exercise|strenuous exercise|(?:worsen\w*|aggravat\w*) (?:symptoms? of )?depress\w*|makes? depression worse)\b/,
    clause: /\b(?:is|are|recommend\w*|encourag\w*|promot\w*|advocat\w*|suggest\w*|help\w*|can)\b/,
  },
  'quiz121731-trans-30': {
    core: [['健康生活方式', /\b(?:healthy|healthily|healthful)\b.{0,23}\b(?:lifestyle|life style|living|life|habit\w*|way of life)\b|\b(?:living|lives?|live|habits?|lifestyle)\b.{0,22}\b(?:healthy|healthily|healthful)\b/], ['应对不快和压力', /\b(?:unpleasant\w*|negative emotions?|distress|unhapp\w*|negative feelings?|discomfort)\b.{0,18}\b(?:stress|pressure|strain)\b|\b(?:stress|pressure|strain)\b.{0,18}\b(?:unpleasant\w*|negative emotions?|distress|unhapp\w*|negative feelings?|discomfort)\b/]],
    details: [['中国年轻人', /\b(?:china|chinese)\b.{0,30}\b(?:young|youth)\b|\b(?:young|youth)\b.{0,35}\b(?:china|chinese)\b/]],
    link: /\b(?:help\w*|enabl\w*|mak\w*|by)\b.*\b(?:better|more effectively|more successfully|more adept\w*|improv\w*)\b|\b(?:better|more effectively)\b.*\b(?:cope|coping|deal\w*|manag\w*|handl\w*)\b/,
    reverse: /\b(?:worse|less able|more difficult|harder to cope|poorly)\b/,
    clause: /\b(?:is|are|helps?|enable[sd]?|make[sd]?|can|improve[sd]?|cope[sd]?|manage[sd]?|deal[sd]?|handle[sd]?)\b/,
  }
};
for (const id of [
  'en-hw1216-46', 'en-hw1216-47', 'final-translation-21', 'final-translation-23',
  'final-translation-24', 'quiz122139-trans-03', 'quiz122139-trans-04', 'quiz122139-trans-09'
]) profiles[id].conflictLimit = 1;
profiles['en-hw1216-21'].conflictLimit = text => /(?:乐趣|快乐|愉悦).{0,10}(?:自豪|骄傲)/.test(text) ? 2 : 0;
profiles['final-translation-23'].conflictLimit = text => /精彩|丰富多彩|充满乐趣/.test(text) ? 0.5 : 1;
profiles['quiz122139-trans-06'].conflictLimit = text => /(?:寥寥|很少|过少)/.test(text) ? 0 : 1;
profiles['quiz121731-trans-23'].conflictLimit = 0.5;
profiles['quiz122139-trans-11'].conflictLimit = text => /卖蛋糕给我/.test(text) ? 1.5 : 0;
profiles['final-translation-21'].conflictLimit = text => /赞赏|称赞|表扬/.test(text) ? 0.5 : 1;
profiles['final-translation-25'].conflictLimit = text => /脱下来/.test(text) ? 2 : 0;
profiles['quiz122139-trans-02'].conflictLimit = text => /because society/.test(text) ? 2.5 : 0.5;
profiles['quiz122139-trans-10'].conflictLimit = text => /发奖金/.test(text) ? 2 : 0.5;
root.EnglishTranslationProfiles = profiles;
})(typeof window === 'undefined' ? globalThis : window);
