/* Add after english-structured-rules.js; runs entirely locally. */
(function(root){
'use strict';
const api=root.EnglishStructuredRules;
if(!api) throw new Error('Load english-structured-rules.js first');
const specs={
'quiz121731-trans-21':{
 parts:[/情绪|情感|心情/,/不愉快|不快|负面|消极|不好|难受/,/接纳|接受/,/正常/,/恰当|合适|合理/,/对抗|抵抗|抗拒/,/压抑|抑制|压制/,/更好|好一些/],
 rel:/(?:接纳|接受).{0,20}(?:正常|合理|恰当|合适)|(?:正常|合理|恰当|合适).{0,20}(?:接纳|接受)/,
 bad:/(?:应该|应当|要|必须).{0,8}(?:对抗|压抑|压制|抑制).{0,8}(?:情绪|情感)|(?:不要|不应|不应该|不能).{0,5}(?:接纳|接受).{0,10}(?:情绪|情感)/,
 gb:/把(?:将|被)|(?:情绪|情感)是是/, gh:'“把……视为……”应搭配完整，避免重复介词。', mh:'接纳不愉快情绪为正常、恰当，而非对抗或压抑，会让人过得更好。'},
'quiz121731-trans-22':{
 parts:[/负面|消极|不良/,/情绪|感受|情感/,/强度|程度/,/增加|增强|加剧|更强|提高/,/时间|时长/,/延长|更长|增加|变长|持续更久/,/可能|或许|也许/],
 rel:/(?:强度|程度).{0,12}(?:增加|增强|加剧|更强|提高)|(?:增加|增强|加剧|提高).{0,12}(?:强度|程度)/,
 bad:/(?:强度|程度).{0,8}(?:降低|减弱|减少)|(?:缩短|减少).{0,10}(?:困扰|痛苦|受苦|遭受|情绪).{0,6}(?:时间|时长)|(?:困扰|受苦).{0,10}(?:时间|时长).{0,5}(?:缩短|减少)/,
 gb:/(?:强度|时间)的的|(?:增加|延长)了了/,gh:'检查动词及助词搭配，避免重复。',mh:'这可能既增强负面情绪，又延长受其困扰的时间。'},
'quiz121731-trans-23':{
 parts:[/回避|逃避|躲避/,/情绪|情感/,/必定|一定|必然|注定|势必/,/长期|长久|长远|更久/,/心理|精神/,/身体|生理/,/健康/,/不良|负面|消极|损害|伤害|影响/],
 rel:/(?:回避|逃避|躲避).{0,20}(?:情绪|情感).{0,50}(?:健康|身心)/,
 bad:/(?:回避|逃避).{0,15}(?:情绪|情感).{0,30}(?:改善|促进|有益于).{0,15}(?:健康|身心)|(?:不会|不可能).{0,12}(?:影响|损害|伤害).{0,10}(?:健康|身心)/,
 gb:/(?:健康|情绪)的的|(?:会|必定)会会/,gh:'注意句子成分完整，避免重复助词。',mh:'回避情绪必然带来更长期的不良身心健康影响。'},
'quiz121731-trans-24':{
 parts:[/负面|消极|不良/,/情绪|情感/,/甚至|也/,/作用|用处|意义|功能/,/帮助|有助于/,/应对|处理|应付|面对/,/各种|不同|各类/,/情况|情境|处境|局面|场景/],
 rel:/(?:情绪|情感).{0,25}(?:作用|用处|意义|功能).{0,25}(?:帮助|有助于)|(?:情绪|情感).{0,25}(?:帮助|有助于)/,
 bad:/(?:负面|消极|不良).{0,8}(?:情绪|情感).{0,12}(?:毫无|没有|无任何|不能发挥).{0,8}(?:作用|用处|意义|功能)|(?:妨碍|阻碍).{0,10}(?:应对|处理)/,
 gb:/(?:情绪|作用)的的|(?:帮助|应对)了了/,gh:'检查修饰语和动词搭配，避免重复。',mh:'负面情绪甚至有其作用，能帮助应对各种情境。'},
'quiz121731-trans-25':{
 parts:[/接纳|接受/,/情绪|情感/,/不同|不等于|区别|不是一回事|两回事/,/导致|引起|造成|引发|产生/,/不良|不好|负面|消极|坏/,/情境|情况|处境|环境|事情|状况/],
 rel:/(?:接纳|接受).{0,12}(?:情绪|情感).{0,18}(?:不同|不等于|区别|不是一回事|两回事)/,
 bad:/(?:接纳|接受).{0,8}(?:情绪|情感).{0,8}(?:就等于|就是|意味着).{0,8}(?:接纳|接受).{0,15}(?:情境|情况|处境|事情|环境)/,
 gb:/(?:情绪|情境)的的|(?:接受|接纳)了了/,gh:'注意两个“接纳”的宾语分别是情绪和情境。',mh:'接纳情绪不同于接受引起坏情绪的情境。'},
'quiz121731-trans-26':{
 parts:[/\b(?:china|chinese)\b/,/\b(?:many|numerous|a lot of)\b/,/\byoung\b/,/\b(?:people|persons|adults)\b/,/\b(?:new|modern) chinese(?: style)?\b/,/\b(?:wellness|health|well being)\b/,/\b(?:trend|fashion|movement)\b/,/\b(?:pursu\w*|follow\w*|embrac\w*|adopt\w*|tak\w* up)\b/],
 rel:/\b(?:people|adults)\b.{0,40}\b(?:pursu\w*|follow\w*|embrac\w*|adopt\w*|tak\w* up)\b/,
 bad:/\b(?:few|no) young people\b|\byoung people\b.{0,20}\b(?:reject|avoid|oppose)\w*\b/,
 gb:/\byoung people (?:is|was|pursues|follows|embraces)\b/,gh:'复数 young people 与 are、follow 等形式搭配。',mh:'中国许多年轻人正在追随新中式养生潮流。'},
'quiz121731-trans-27':{
 parts:[/\bnew chinese(?: style)?\b/,/\b(?:wellness|health|well being)\b/,/\b(?:concept|idea|philosophy)\b/,/\b(?:emphasiz\w*|emphasis|focus\w*|stress\w*)\b/,/\b(?:combin\w*|integrat\w*|blend\w*|bring\w* together)\b/,/\btraditional\b/,/\bchinese medicine\b/,/\b(?:theory|theories|principles?)\b/,/\bmodern\b/,/\b(?:lifestyles?|life styles?|ways? of life)\b/],
 rel:/\b(?:combin\w*|integrat\w*|blend\w*)\b.{0,80}\b(?:with|and|into)\b|\bbring\b.{0,80}\btogether\b/,
 bad:/\b(?:separat\w*|disconnect\w*)\b.{0,80}\b(?:medicine|lifestyle|life style)\b|\b(?:reject\w*|discard\w*)\b.{0,30}\btraditional chinese medicine\b/,
 gb:/\b(?:concept|idea|philosophy)(?: of [a-z ]{1,40})? (?:emphasize|focus|stress)\b|\bemphasizes combine\b/,gh:'单数 concept 可接 emphasizes；emphasizes 后可接 combining。',mh:'该理念强调结合传统中医理论和现代生活方式。'},
'quiz121731-trans-28':{
 parts:[/\b(?:philosophy|concept|idea|approach)\b/,/\b(?:focus\w*|emphasiz\w*|prioritiz\w*|stress\w*)\b/,/\b(?:light|mild)\b/,/\b(?:diet|food|eating)\b/,/\b(?:mental|psychological|emotional)\b/,/\b(?:regulation|adjustment|well being|wellbeing|health|balance|care)\b/],
 rel:/\b(?:focus\w* on|emphasiz\w*|prioritiz\w*|stress\w*)\b/,
 bad:/\b(?:reject\w*|avoid\w*|discourag\w*)\b.{0,30}\b(?:light diet|mental health|mental regulation)\b/,
 gb:/\b(?:philosophy|concept|idea|approach) (?:focus|emphasize|prioritize|stress)\b|\bfocuses in\b/,gh:'单数 philosophy 可用 focuses on 或 emphasizes。',mh:'该理念注重清淡饮食和精神调理。'},
'quiz121731-trans-29':{
 parts:[/\b(?:advocat\w*|promot\w*|recommend\w*|encourag\w*)\b/,/\b(?:low intensity|gentle|light)\b/,/\b(?:exercise\w*|activit\w*|workouts?)\b/,/\b(?:tai chi|taichi)\b/,/\b(?:alleviat\w*|reliev\w*|reduc\w*|eas\w*|lessen\w*)\b/,/\b(?:symptoms?|signs?)\b/,/\b(?:depression|depressive)\b/],
 rel:/\b(?:such as|like|including|for example)\b.{0,20}\b(?:tai chi|taichi)\b/,
 bad:/\b(?:increase\w*|worsen\w*|aggravat\w*)\b.{0,30}\b(?:depression|depressive)\b|\b(?:high intensity|strenuous)\b.{0,15}\bexercise\w*\b/,
 gb:/\bit (?:advocate|promote|recommend|encourage)\b|\bexercises (?:helps|reduces|relieves)\b/,gh:'单数 it 与 advocates 搭配，复数 exercises 与 help 搭配。',mh:'提倡太极等低强度运动，有助于减轻抑郁症状。'},
'quiz121731-trans-30':{
 parts:[/\bhealthy\b/,/\b(?:lifestyle|life style|way of life)\b/,/\bchinese\b/,/\byoung\b/,/\b(?:people|adults)\b/,/\b(?:better|more effectively)\b/,/\b(?:deal\w* with|cop\w*(?: more effectively| better| worse)? with|handl\w*|manag\w*)\b/,/\b(?:unpleasantness|unpleasant emotions?|negative emotions?|unhappiness|distress|upset)\b/,/\b(?:stress|pressure)\b/],
 rel:/\b(?:enables?|helps?|allows?|empowers?|lets?)\b.{0,75}\b(?:better|more effectively)\b|\b(?:better|more effectively)\b.{0,45}\b(?:deal\w* with|cop\w*(?: more effectively| better| worse)? with|handl\w*|manag\w*)\b/,
 bad:/\b(?:cop\w*|deal\w*) (?:worse|less effectively) with\b|\b(?:worse|less effectively)\b.{0,35}\b(?:deal\w* with|cop\w*(?: more effectively| better| worse)? with|handl\w*|manag\w*)\b|\b(?:increases?|worsens?)\b.{0,25}\b(?:stress|pressure)\b/,
 gb:/\b(?:lifestyle|life style) (?:enable|help|allow)\b|\benables?\b.{0,30}\bto coping\b/,gh:'单数 lifestyle 与 enables 搭配，enable somebody to do 后接动词原形。',mh:'健康生活方式帮助中国年轻人更好应对不快与压力。'}
};
const previous=api.check;
for(const id of Object.keys(specs)) if(Object.hasOwn(api.specs,id)) throw new Error('Duplicate English translation rule: '+id);
Object.assign(api.specs,specs);
api.check=function(q,text,matched,review){
 const s=specs[q.id]; if(!s)return previous(q,text,matched,review);
 const bad=s.bad.test(text), grammarBad=s.gb.test(text);
 const covered=s.parts.every(p=>p.test(text))&&s.rel.test(text);
 // Negative wording and missing evidence require human review unless a specific contradiction is detected.
 const neg=/(?:\b(?:not|never|no|neither|without|cannot|can t|don t|doesn t)\b|没有|不能|无法|并非)/.test(text);
 return {meaning:bad?4:covered&&!neg?5:null,grammar:grammarBad?4:covered?5:null,meaningHint:s.mh,grammarHint:s.gh,bad,grammarBad};
};
})(typeof window==='undefined'?globalThis:window);
