/* Local, explainable translation cues, version 1.0. No network requests. */
(function(root) {
'use strict';
// Each item is a key idea and alternative surface forms. Absence means review, not an error.
const rules = {
'en-hw1216-21': [['美食','美食|饮食|烹饪'],['愉悦和自豪','愉悦|快乐|乐趣|愉快','自豪|骄傲'],['吃饭是生理需要','吃|进食|饮食','生理|生物'],['升华为艺术','艺术']],
'en-hw1216-44': [['川菜','sichuan|szechuan'],['炒','stir fry|stir frying|stir fried'],['蒸','steam'],['焖','brais'],['烤','roast|bak|grill'],['煮','boil']],
'en-hw1216-45': [['川菜','sichuan|szechuan'],['多种口味','variety|various|diverse|different|many'],['辣','spicy|hot'],['甜','sweet'],['酸','sour'],['咸','salty|salt'],['麻','numbing|numb']],
'en-hw1216-46': [['四川','sichuan|szechuan'],['素有天府之国之称','land of plenty|land of abundance'],['食材丰富多样','ingredient|food','rich|abundant|variety|plenty|diverse']],
'en-hw1216-47': [['川菜','sichuan|szechuan'],['国内外享有盛誉','renowned|famous|known|reputation','home and abroad|china and abroad|domestic and international|worldwide'],['香辣可口','fragrant|aromatic|flavorful','spicy|hot']],
'en-hw1216-48': [['中国八大菜系','eight|8','cuisine|cooking'],['我非常喜欢川菜','sichuan|szechuan','fond|like|love|favorite|favourite']],
'en-hw1216-49': [['文化欣赏','文化','欣赏|品味|鉴赏'],['美食的重要性','美食|饮食|烹饪','重要'],['多样性','多样|丰富|多元']],
'en-hw1216-50': [['中国文化','中国'],['重视饮食','饮食|食物|美食|吃','重视|注重|关注'],['其他文化很少能相比','很少|少有|鲜有|不多|几乎没有']],
'en-hw1216-51': [['饮食','饮食|食疗|食物'],['预防疾病','预防|防治|防病'],['治疗疾病','治疗|治病|防治|疗']],
'en-hw1216-52': [['豆腐','豆腐'],['素食者','素食'],['极佳替代食物','替代|代替|替换','极佳|很好|优秀|绝佳|良好']],
'final-translation-21': [['人们','人们|有人'],['时尚选择','时尚|穿着|服装|穿衣'],['常受嘲笑','常|经常|往往','嘲笑|嘲讽|取笑|讥笑']],
'final-translation-22': [['个性','个性|独特性'],['十分重要','重要'],['造就独特自我','自我|自己|独特|成为|造就']],
'final-translation-23': [['只有一种时尚风格','一种|单一','时尚|风格'],['世界沉闷单调','世界','沉闷|无趣|单调|乏味|枯燥']],
'final-translation-24': [['选择服装','服装|衣服|穿着|穿衣'],['展现个性','个性|性格|人格','展现|展示|表达|体现'],['吸引他人','吸引']],
'final-translation-25': [['无论看起来多荒唐','无论|不管','荒唐|可笑|滑稽|荒谬'],['你也许能驾驭','也许|可能|或许','驾驭|穿出|撑起|穿好']],
'final-translation-26': [['中国国际大学生时装周','china|chinese','fashion week'],['始于2013年','2013','began|started|begin|start'],['每年在北京举行','beijing','every year|annually|annual|each year']],
'final-translation-27': [['旨在提供平台','aim|purpose|designed','platform'],['中国高校时装设计毕业生','china|chinese','university|universities|college','fashion','graduate'],['展示作品','showcase|show|display|exhibit','creation|work|design']],
'final-translation-28': [['通过活动','event|activity'],['越来越多学生','more and more|increasing','student'],['时尚界显著成就','fashion','achievement|success|accomplishment']],
'final-translation-29': [['他们展示服装','clothes|clothing|garments|outfits'],['T台','runway|catwalk'],['风格各异','variety|various|different|diverse']],
'final-translation-30': [['致力于','committed|dedicated|devoted'],['世界各地欣赏中国之美','world|global','beauty|beautiful','china|chinese'],['提升中国时尚全球影响力','increas|enhanc|promot|boost|improv','influence|impact','fashion']],
'quiz122139-trans-02': [['斜杠生活方式流行','slash','popular|popularity'],['社会更加多元包容','society','diverse|diversity','inclusive|inclusion']],
'quiz122139-trans-03': [['越来越多人愿多花钱','more and more|increasing','willing','premium|pay more|extra'],['高端有机水果','organic','fruit'],['更新鲜更健康','fresher|more fresh','healthier|more healthy']],
'quiz122139-trans-04': [['多重职业','multiple|many|several|more than one','career|job|occupation'],['有利有弊','advantage|benefit|merit','disadvantage|drawback|downside']],
'quiz122139-trans-05': [['热衷分享','keen|eager|enthusiastic|love|like','shar'],['社交媒体上的职业故事','social media','career|job','stor']],
'quiz122139-trans-06': [['大量申请','申请','大量|众多|之多|太多|数目'],['面试过程缓慢','面试','缓慢|慢']],
'quiz122139-trans-07': [['斜杠青年','slash'],['选择多种职业的年轻人','young','choose|select','multiple|several|many|various','career|job|occupation']],
'quiz122139-trans-08': [['斜杠人士','斜杠'],['可能工作负担过重','可能|会','工作','过重|过量|繁重|过多'],['损害关系和健康','损害|伤害|影响','关系|人际','健康']],
'quiz122139-trans-09': [['以这种方式工作一年多','这种方式|这样|如此','一年多|一年以上|超过一年|一年有余'],['热情消退','热情|激情','消退|减退|减少|减弱|消失']],
'quiz122139-trans-10': [['客户愿付溢价','客户|顾客','愿意','溢价|高价|多付|额外'],['我更精巧复杂的作品','作品|创作','精巧|复杂|精细|精致']],
'quiz122139-trans-11': [['生意大获成功','生意|业务|事业','成功'],['人们排队买蛋糕','排队|排着队','蛋糕']],
'quiz121731-trans-21': [['接纳不愉快情绪为正常恰当','接纳|接受','情绪','正常','恰当|合适|合理'],['而非对抗或压抑','不是|而非|而不|不去','对抗|抵抗|抗拒','压抑|抑制'],['会过得更好','更好']],
'quiz121731-trans-22': [['负面情绪强度增加','负面|消极','情绪|感受','强度'],['困扰时间延长','时间','延长|增加|更长|变长']],
'quiz121731-trans-23': [['回避情绪','回避|逃避|避免','情绪'],['必定长期损害身心健康','必定|一定|必然','长期|长久|长远','心理|精神','身体|生理','健康']],
'quiz121731-trans-24': [['负面情绪也有作用','负面|消极','情绪','作用|目的|用处'],['帮助应对各种情况','帮助','应对|处理|应付','情境|情况|处境|局面']],
'quiz121731-trans-25': [['接纳情绪','接纳|接受','情绪'],['不同于接受导致坏情绪的情境','不同|区别|不等于','导致|引起|造成','情境|情况|处境|事情']],
'quiz121731-trans-26': [['中国许多年轻人','china|chinese','young','many|a lot of'],['追求新中式养生潮流','new chinese','wellness|health','trend|fashion']],
'quiz121731-trans-27': [['新中式养生理念','new chinese','wellness|health'],['传统中医理论与现代生活方式结合','traditional','chinese medicine','modern','lifestyle|life style','combin|integrat|blend']],
'quiz121731-trans-28': [['注重清淡饮食','focus|emphas|stress','light','diet|food'],['精神调理','mental|psychological','regulation|adjustment|wellbeing|well being|health']],
'quiz121731-trans-29': [['提倡低强度运动如太极','advocate|promote|recommend','low intensity|gentle','tai chi|taichi'],['减轻抑郁症状','alleviat|reliev|reduc|eas','depression|depressive']],
'quiz121731-trans-30': [['健康生活方式和中国年轻人','healthy','lifestyle|life style','chinese','young'],['更好应对不快与压力','better','unpleasant|negative|unhappiness','stress|pressure']]
};
function norm(s){return String(s||'').normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/[^\p{L}\p{N}]+/gu,' ').trim().replace(/\s+/g,' ');}
function contains(text, alternatives){return alternatives.split('|').some(x=>{const v=norm(x); if(!v)return false; return /[\u3400-\u9fff]/u.test(v) ? text.includes(v) : new RegExp('(?:^| )'+v.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'[a-z]*(?= |$)').test(text);});}
function evaluate(q, answer) {
 const text=norm(answer), source=norm(q.prompt), list=rules[q.id];
 if(!text) return {empty:true};
 if(text===source) return {copied:true};
 if(!list) return {unavailable:true};
 const matched=[], review=[];
 for(const [label,...tests] of list) (tests.every(t=>contains(text,t))?matched:review).push(label);
 const warnings=[];
 if(q.id==='final-translation-26' && /\b(?:19|20)\d{2}\b/.test(text) && !/\b2013\b/.test(text)) warnings.push('年份与原文的 2013 年不一致，请核对。');
 if(q.id==='en-hw1216-48' && /\b(?:[1-7]|9|10|one|two|three|four|five|six|seven|nine|ten)\b/.test(text) && !contains(text,'eight|8')) warnings.push('菜系数量请核对：原文是八大菜系。');
 if(q.id==='final-translation-23' && /(?:两种|二种|三种|多种)/.test(text) && !/一种/.test(text)) warnings.push('风格数量请核对：原文假设只有一种。');
 // A potential polarity change is flagged for review, never declared automatically wrong.
 if(q.direction==='中译英' && /\b(?:not|never|no|neither|cannot|can t|isn t|doesn t|don t)\b/.test(text) && !/不|没有|无/.test(q.prompt)) warnings.push('发现否定表达，请检查是否改变原文意思。');
 if(q.direction==='英译中' && /不(?:是|能|会|重要|正常|健康|成功|喜欢|应|再)|没有|无法|并非/.test(text) && !/不(?:是|能|会|重要|正常|健康|成功|喜欢|应|再)|没有|无法|并非/.test(q.answer)) warnings.push('发现否定表达，请检查是否改变原文意思。');
 const grammar=[];
 if(q.direction==='中译英') {
   if(/\b(?:he|she|it) (?:are|were)\b/.test(text)) grammar.push('主语与 be 动词的单复数可能不一致，请检查。');
   if(/\b(?:he|she|it) (?:have|do)\b/.test(text)) grammar.push('第三人称单数后的动词形式可能有误，请检查。');
   if(/\b(?:is|are|was|were) (?:hold|make|use|show)\b/.test(text)) grammar.push('be 动词后的被动形式可能有误，请检查过去分词。');
   if(q.id==='final-translation-26' && /\b(?:in 2013|2013)\b/.test(text) && /\b(?:begins|starts)\b/.test(text)) grammar.push('2013 年发生的动作请检查过去时。');
 } else {
   if(/因为.{0,30}所以因为/.test(text)) grammar.push('因果连接词可能重复，请检查句子结构。');
 }
 const structured=root.EnglishStructuredRules?.check(q,text,matched,review)||null;
 return {matched,review,warnings,grammar,total:list.length,structured};
}
// Each pair is an exact source fragment and one possible translation, aligned
// with the question's semantic cues. Missing matches are only tentative.
const diagnosticFragments = {
  "en-hw1216-21": [["Cuisine","美食"],["pleasure and pride","愉悦与自豪"],["purely biological necessity","纯粹的生理需要"],["an art","一门艺术"]],
  "en-hw1216-44": [["川菜","Sichuan cuisine"],["炒","stir-frying"],["蒸","steaming"],["焖","braising"],["烤","roasting"],["煮","boiling"]],
  "en-hw1216-45": [["川菜","Sichuan cuisine"],["口味多样","a variety of flavors"],["辣","spicy"],["甜","sweet"],["酸","sour"],["咸","salty"],["麻","tongue-numbing"]],
  "en-hw1216-46": [["四川","Sichuan"],["素有“天府之国”","has long been known as the Land of Plenty"],["食材多样、丰富","a rich variety of ingredients"]],
  "en-hw1216-47": [["川菜","Sichuan cuisine"],["在国内外享有盛誉","is renowned both at home and abroad"],["香辣可口","fragrant, spicy and delicious"]],
  "en-hw1216-48": [["中国八大烹饪流派","the eight major regional cuisines of China"],["我非常喜欢川菜","I am particularly fond of Sichuan cuisine"]],
  "en-hw1216-49": [["the appreciation of culture","欣赏文化"],["the importance of cuisine","美食的重要性"],["unlimited variety","丰富多样"]],
  "en-hw1216-50": [["the Chinese","中国文化"],["food-oriented","重视饮食"],["Few other cultures","很少有其他文化"]],
  "en-hw1216-51": [["Diet","饮食"],["prevention from illness","预防疾病"],["a cure","治疗疾病"]],
  "en-hw1216-52": [["Tofu","豆腐"],["vegetarians","素食者"],["an excellent alternative","极佳的替代食物"]],
  "final-translation-21": [["People","人们"],["fashion choices","时尚选择"],["often mocked","常常受到嘲笑"]],
  "final-translation-22": [["Individuality","个性"],["very important","十分重要"],["makes people who they are","造就每个人独特的自我"]],
  "final-translation-23": [["only one type of fashion style","只有一种时尚风格"],["dull, boring and drab world","世界沉闷、无趣、单调"]],
  "final-translation-24": [["your choice of clothing","服装选择"],["Showing your personality","展现个性"],["attract people","吸引他人"]],
  "final-translation-25": [["No matter how ridiculous you think it looks","无论你认为它看起来多么荒唐"],["you might just be the person to pull it off","你也许正是能驾驭它的人"]],
  "final-translation-26": [["中国国际大学生时装周","China International College Students Fashion Week"],["始于2013年","began in 2013"],["每年在北京举行","is held in Beijing every year"]],
  "final-translation-27": [["旨在","aims to provide a platform"],["来自中国各大高校的时装设计毕业生","fashion design graduates from universities across China"],["展示创作","showcase their creations"]],
  "final-translation-28": [["通过这一活动","through this event"],["越来越多的学生","more and more students"],["在时尚界取得了令人瞩目的成就","made remarkable achievements in the fashion industry"]],
  "final-translation-29": [["展示的服装","the clothes they present"],["T台","the runway"],["风格各异","a variety of styles"]],
  "final-translation-30": [["致力于","are committed to"],["让世界各地的人们欣赏中国之美","helping people around the world appreciate the beauty of China"],["提升中国时尚在全球的影响力","increasing the global influence of Chinese fashion"]],
  "quiz122139-trans-02": [["“斜杠生活方式”的流行","the popularity of the slash lifestyle"],["社会正变得更加多元和包容","society is becoming more diverse and inclusive"]],
  "quiz122139-trans-03": [["越来越多的人愿意多花钱","more and more people are willing to pay a premium"],["高端有机水果","high-end organic fruit"],["更新鲜、更健康","fresher and healthier"]],
  "quiz122139-trans-04": [["多重职业","multiple careers"],["既有利，也有弊","both advantages and disadvantages"]],
  "quiz122139-trans-05": [["热衷于","are keen on sharing"],["在社交媒体上分享自己的职业故事","sharing their career stories on social media"]],
  "quiz122139-trans-06": [["overwhelming number of applications","大量申请"],["interview process very slow","面试过程非常缓慢"]],
  "quiz122139-trans-07": [["“斜杠青年”","slash youth"],["选择从事多种职业的年轻人","young people who choose to pursue multiple careers"]],
  "quiz122139-trans-08": [["a slasher","斜杠人士"],["can lead to an excessive workload","可能导致工作负担过重"],["harm your relationships and health","损害人际关系和健康"]],
  "quiz122139-trans-09": [["After more than a year of working in this manner","以这种方式工作了一年多之后"],["my passion had diminished","我的热情已经消退"]],
  "quiz122139-trans-10": [["clients were willing to pay a premium","客户愿意支付溢价"],["my more intricate creations","我更精巧复杂的作品"]],
  "quiz122139-trans-11": [["business was a huge success","生意非常成功"],["people lining up to buy my cakes","人们排队买我的蛋糕"]],
  "quiz121731-trans-21": [["accept their unpleasant emotions as appropriate and normal","接纳不愉快情绪，认为它们恰当且正常"],["rather than try to fight or suppress them","而不是对抗或压抑它们"],["People fare better","人们会过得更好"]],
  "quiz121731-trans-22": [["increase both the intensity of our negative feelings","增加负面情绪的强度"],["the amount of time we suffer from them","受情绪困扰的时间延长"]],
  "quiz121731-trans-23": [["avoid your emotions","回避自己的情绪"],["bound to experience longer-term negative mental and physical health","必定遭受更长期的负面心理和身体健康影响"]],
  "quiz121731-trans-24": [["Negative emotions can even serve a purpose","负面情绪也有作用"],["helping us navigate various situations","帮助我们应对各种情境"]],
  "quiz121731-trans-25": [["accepting emotions","接纳情绪"],["different from accepting the situations that cause bad emotions","不同于接受导致不良情绪的情境"]],
  "quiz121731-trans-26": [["在中国，许多年轻人","in China, many young people"],["追求“新中式养生”的潮流","pursuing the trend of new Chinese-style wellness"]],
  "quiz121731-trans-27": [["“新中式养生”的概念","the concept of new Chinese-style wellness"],["传统中医理论与现代生活方式相结合","combining traditional Chinese medicine theory with modern lifestyles"]],
  "quiz121731-trans-28": [["注重清淡饮食","focuses on a light diet"],["精神调理","mental regulation"]],
  "quiz121731-trans-29": [["提倡太极这类","advocates low-intensity exercises such as Tai Chi"],["减轻抑郁症状","help alleviate symptoms of depression"]],
  "quiz121731-trans-30": [["健康的生活方式让中国年轻人","a healthy lifestyle enables Chinese young people"],["在应对不快和压力时表现得更好","perform better when dealing with unpleasantness and stress"]],
};
function score(q, answer) {
 const result=evaluate(q,answer), text=norm(answer);
 if(result.empty) return null;
 if(result.copied) return {total:0,grammar:0,meaning:0,issues:['输入与原文相同；请将句子翻译成目标语言。']};
 if(result.unavailable || !diagnosticFragments[q.id]) return null;
 const exact=text===norm(q.answer);
 const ratio=result.matched.length/result.total;
 let meaning=(exact || result.structured?.meaning===5)?5:Math.round(5*ratio);
 let grammar=ratio===0&&!exact&&result.structured?.meaning!==5?0:5;
 const issues=[];
 if(grammar===0) issues.push('未识别出与原文对应的有效译文，请结合原文重新翻译。');
 const corrections=[
  [/\b(he|she|it) are\b/, m=>`“${m[0]}”主谓不一致，可改为“${m[1]} is”。`],
  [/\b(he|she|it) have\b/, m=>`“${m[0]}”主谓不一致，可改为“${m[1]} has”。`],
  [/\b(he|she|it) do\b/, m=>`“${m[0]}”主谓不一致，可改为“${m[1]} does”。`],
  [/\bis hold\b/, ()=> '“is hold”被动语态形式有误，应改为“is held”。'],
  [/\b(?:begins|starts) in 2013\b/, m=>`“${m[0]}”描述 2013 年发生的事，应使用过去时。`]
 ];
 if(q.direction==='中译英' && !exact) for(const [re,format] of corrections) {const m=text.match(re); if(m) issues.push(format(m));}
 const spec=root.EnglishStructuredRules?.specs?.[q.id];
 if(!exact && result.structured?.grammarBad) {
   const match=text.match(spec?.grammarBad || spec?.gb);
   if(match && !issues.length) {
     const hint=spec.grammarHint || spec.gh || '';
     const advice=!hint || /^(?:请)?检查/.test(hint) ? `可参考“${q.answer}”。` : hint;
     issues.push(`“${match[0]}”句式可能有误。${advice}`);
   }
 }
 if(issues.length) grammar=Math.min(grammar,4);
 if(!exact && result.structured?.bad) {
   const match=text.match(spec?.bad);
   if(match) {
     meaning=Math.min(meaning,4);
     const advice=spec.meaningHint || spec.mh || result.structured.meaningHint;
     issues.push(`“${match[0]}”可能与原意不符；${advice || `可参考“${q.answer}”。`}`);
   }
 }
 if(!exact && meaning<5) {
   const missing=new Set(result.review);
   rules[q.id].forEach(([label],i)=>{
     if(missing.has(label)) {
       const [source,suggestion]=diagnosticFragments[q.id][i];
       issues.push(`可能漏译“${source}”，可译为“${suggestion}”。`);
     }
   });
 }
 return {total:grammar+meaning,grammar,meaning,issues};
}
root.EnglishTranslationRules={version:'3.1',evaluate,score,rules,diagnosticFragments};
})(typeof window==='undefined'?globalThis:window);
