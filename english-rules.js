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
// Automatic estimates use the same local cues. Missing cues lower the estimate but
// are not asserted as errors: equivalent wording may not be recognized.
function score(q, answer) {
 const result=evaluate(q,answer), text=norm(answer);
 if(result.empty) return null;
 if(result.copied) return {total:0,grammar:0,meaning:0,issues:['输入与原文相同；请将句子翻译成目标语言。']};
 if(result.unavailable) return null;
 const exact=text===norm(q.answer);
 const ratio=result.matched.length/result.total;
 let meaning=(exact || result.structured?.meaning===5)?5:Math.round(5*ratio);
 let grammar=ratio===0&&!exact?0:5;
 const issues=[];
 const corrections=[
  [/\b(he|she|it) are\b/, m=>`“${m[0]}”主谓不一致，可改为“${m[1]} is”。`],
  [/\b(he|she|it) have\b/, m=>`“${m[0]}”主谓不一致，可改为“${m[1]} has”。`],
  [/\b(he|she|it) do\b/, m=>`“${m[0]}”主谓不一致，可改为“${m[1]} does”。`],
  [/\bis hold\b/, ()=> '“is hold”被动语态形式有误，应改为“is held”。'],
  [/\b(?:begins|starts) in 2013\b/, m=>`“${m[0]}”描述 2013 年发生的事，应使用过去时。`]
 ];
 if(q.direction==='中译英') for(const [re,format] of corrections) {const m=text.match(re); if(m) issues.push(format(m));}
 if(!exact && (issues.length || result.structured?.grammarBad)) grammar=Math.min(grammar,4);
 if(!exact && result.structured?.bad) meaning=Math.min(meaning,4);
 if(q.id==='final-translation-26') {const year=text.match(/\b(?:19|20)\d{2}\b/); if(year && year[0]!=='2013') issues.push(`“${year[0]}”与原文年份不符，应改为“2013”。`);}
 return {total:grammar+meaning,grammar,meaning,issues};
}
root.EnglishTranslationRules={version:'3.0',evaluate,score,rules};
})(typeof window==='undefined'?globalThis:window);
