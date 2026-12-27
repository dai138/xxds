/* Load after english-structured-rules.js and before english-rules.js. Local checks only. */
(function(root){
'use strict';
const S = root.EnglishStructuredRules;
if (!S) throw new Error('Load english-structured-rules.js first');
// Each array entry is an independent necessary semantic cue, not a whole-sentence match.
const entries = {
'quiz122139-trans-02':{parts:[/\bslash\b/,/\b(?:popular\w*|widespread|prevalen\w*)\b/,/\bsociet\w*\b/,/\b(?:diverse|diversity|varied)\b/,/\b(?:inclusive|inclusion|accepting)\b/,/\b(?:shows?|indicates?|suggests?|reflects?|sign(?:als?)?)\b/,/\b(?:becoming|growing|getting|more|increasingly)\b/],bad:/\b(?:less|not|never)\s+(?:more\s+)?(?:diverse|inclusive)\b|\b(?:excludes?|rejects?)\s+(?:diversity|inclusion)\b/,ok:/\b(?:shows?|indicates?|suggests?|reflects?)\b.{0,65}\b(?:is|has been|keeps?)\s+(?:becoming|getting|growing)\b|\b(?:shows?|indicates?|suggests?|reflects?)\b.{0,65}\b(?:is|becomes?)\s+(?:more|increasingly)\b/,gb:/\bsociety\s+(?:are|were)\b|\bpopularity(?:\s+of\s+(?:the\s+)?(?:slash\s+)?lifestyle)?\s+(?:show|indicate|suggest)\b/,hint:'流行表明社会正变得更加多元且包容。'},
'quiz122139-trans-03':{parts:[/\b(?:more and more|increasing(?:ly)?|growing number)\b/,/\bpeople\b/,/\b(?:willing|ready|happy)\b/,/\b(?:pay|spend|paying)\b/,/\b(?:premium|more|extra)\b/,/\b(?:premium|high end|higher end|luxury)\b/,/\borganic\b/,/\bfruits?\b/,/\b(?:fresher|more fresh)\b/,/\b(?:healthier|more healthy)\b/],bad:/\b(?:less fresh|less healthy|unhealthy|inorganic|unwilling)\b|\b(?:do not|don t|refuse to)\s+(?:pay|spend)\b/,ok:/\b(?:people|consumers)\s+(?:are|seem)\s+(?:increasingly\s+)?(?:willing|ready|happy)\s+to\s+(?:pay|spend)\b/,gb:/\bpeople\s+is\b|\bwilling\s+(?:pay|pays)\b/,hint:'越来越多人愿多花钱买更新鲜、更健康的高端有机水果。'},
'quiz122139-trans-04':{parts:[/\b(?:multiple|many|several|various|more than one)\b/,/\b(?:careers?|jobs?|occupations?)\b/,/\b(?:advantages?|benefits?|pros?|upsides?)\b/,/\b(?:disadvantages?|drawbacks?|cons?|downsides?)\b/],bad:/\b(?:only|solely)\s+(?:has\s+)?(?:advantages?|benefits?|pros?|disadvantages?|drawbacks?|cons?)\b|\bno\s+(?:disadvantages?|drawbacks?|advantages?|benefits?)\b/,ok:/\b(?:has|have|offers?|brings?|involves?)\b.{0,50}\b(?:and|as well as)\b|\b(?:pros|advantages|benefits)\s+and\s+(?:cons|disadvantages|drawbacks)\b/,gb:/\b(?:working|pursuing)\b.{0,45}\bhave\b/,hint:'从事多种职业既有优点，也有缺点。'},
'quiz122139-trans-05':{parts:[/\b(?:they|their)\b/,/\b(?:keen|eager|enthusiastic|love|enjoy|like)\b/,/\bshar\w*\b/,/\b(?:career|job|professional)\b/,/\bstor\w*\b/,/\bsocial media\b/],bad:/\b(?:dislike|hate|avoid)\s+sharing\b|\b(?:not|never)\s+(?:keen|eager|interested)\b|\b(?:do not|don t)\s+(?:like|enjoy|share)\b/,ok:/\bthey\s+(?:are\s+(?:very\s+)?(?:keen|eager|enthusiastic)\s+(?:on|about|to)|(?:really\s+)?(?:love|enjoy|like))\s+shar\w*\b/,gb:/\bthey\s+is\b|\bkeen\s+on\s+share\b|\benjoy\s+share\b/,hint:'他们热衷于在社交媒体上分享自己的职业故事。'},
'quiz122139-trans-06':{parts:[/申请/,/大量|众多|之多|太多|数目庞大|数量庞大/,/面试/,/缓慢|慢|迟缓/,/使|导致|造成|让|因|由于/],bad:/申请.{0,15}(?:很少|稀少|寥寥)|面试.{0,12}(?:迅速|很快|加快)|(?:面试.{0,12}(?:导致|使).{0,12}申请)/,ok:/(?:申请.{0,25}(?:使|导致|造成|让).{0,25}面试)|(?:(?:因|由于).{0,20}申请.{0,30}面试)/,gb:/因为.{0,20}所以因为|申请数量使得使得/,hint:'大量申请使面试过程非常缓慢。'},
'quiz122139-trans-07':{parts:[/\bslash(?:er|ers)?\b/,/\b(?:youth|young people|young adults|youngsters)\b/,/\b(?:choose|chooses|choosing|opt|decide)\w*\b/,/\b(?:multiple|several|many|various|more than one)\b/,/\b(?:careers?|jobs?|occupations?)\b/,/\b(?:refers? to|means?|describes?|are|is)\b/],bad:/\b(?:one|single|only one)\s+(?:career|job|occupation)\b|\b(?:forced|compelled)\s+to\b/,ok:/\b(?:refers? to|means?|describes?)\s+young\s+(?:people|adults)\s+who\s+(?:choose|decide|opt)\b|\b(?:are|is)\s+young\s+(?:people|adults)\s+who\s+choose\b/,gb:/\brefers\s+young\b|\byoung people who chooses\b/,hint:'斜杠青年指选择从事多种职业的年轻人。'},
'quiz122139-trans-08':{parts:[/斜杠/,/可能|也许|或许/,/工作/,/过重|过量|繁重|过多/,/关系|人际/,/健康/,/损害|伤害|影响|危害/,/导致|造成|引起|带来|使/],bad:/不会.{0,12}(?:损害|影响|伤害)|(?:改善|促进).{0,12}(?:关系|健康)|工作.{0,10}(?:轻松|轻微)/,ok:/斜杠.{0,25}(?:导致|造成|引起|带来|使).{0,35}(?:工作|负担)/,gb:/导致导致|可能可能/,hint:'斜杠人士可能工作负担过重，进而损害人际关系和健康。'},
'quiz122139-trans-09':{parts:[/这种方式|这样|如此/,/工作/,/一年多|一年以上|超过一年|一年有余/,/之后|以后|后/,/热情|激情/,/消退|减退|减少|减弱|消失|下降/],bad:/不到一年|不足一年|热情.{0,10}(?:高涨|增加|增强|上升)|(?:工作之前|工作以前)/,ok:/(?:工作.{0,15}(?:之后|以后|后)|(?:之后|以后).{0,15}工作|工作.{0,12}后).{0,25}(?:热情|激情)/,gb:/之后之后|热情已经已经/,hint:'以这种方式工作一年多之后，热情已经减退。'},
'quiz122139-trans-10':{parts:[/我/,/发现|注意到|察觉/,/客户|顾客/,/愿意|乐意/,/溢价|高价|多付|额外|更高的价格/,/作品|创作/,/精巧|复杂|精细|精致/,/更|更加|较/],bad:/(?:不愿意|拒绝).{0,12}(?:付|支付)|(?:便宜|低价|更少).{0,12}(?:作品|购买)|(?:简单|粗糙).{0,8}作品/,ok:/(?:发现|注意到|察觉).{0,20}(?:客户|顾客).{0,15}(?:愿意|乐意)/,gb:/愿意愿意|发现发现/,hint:'客户愿意为我更精巧复杂的作品支付溢价。'},
'quiz122139-trans-11':{parts:[/生意|业务|事业/,/成功|兴隆|火爆/,/人们|顾客|客户|大家/,/排队|排着队|排起(?:了)?长队/,/买|购买/,/蛋糕/],bad:/(?:生意|业务|事业).{0,10}(?:失败|惨淡|亏损)|(?:没人|无人).{0,10}(?:排队|购买)|(?:卖|出售).{0,8}蛋糕/,ok:/(?:生意|业务|事业).{0,15}(?:成功|兴隆|火爆).{0,35}(?:排队|排着队|排起)/,gb:/生意是很成功了|人们排队排队/,hint:'生意十分成功，人们排队购买我的蛋糕。'}
};
for(const id of Object.keys(entries)) if(Object.hasOwn(S.specs,id)) throw new Error('Duplicate English translation rule: '+id);
Object.assign(S.specs,entries);
const previous=S.check;
S.check=function(q,text,matched,review){
 const e=entries[q.id]; if(!e) return previous(q,text,matched,review);
 const bad=e.bad.test(text), grammarBad=e.gb.test(text);
 // Unrecognized negations and incomplete evidence are explicitly left for review.
 const negative=/(?:\b(?:not|never|no|neither|without|cannot|can t|don t|doesn t)\b|不是|没有|不能|不会|不愿)/.test(text);
 const covered=e.parts.every(p=>p.test(text));
 return {meaning:bad?4:covered&&!negative?5:null,grammar:grammarBad?4:e.ok.test(text)?5:null,meaningHint:e.hint,grammarHint:grammarBad?'检查主谓搭配或句子结构。':'请检查主谓搭配和句子结构；无法确认时请人工复核。',bad,grammarBad};
};
S.group21to30=entries;
})(typeof window==='undefined'?globalThis:window);
