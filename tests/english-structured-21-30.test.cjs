const assert=require('node:assert/strict');
global.window={};require('../bank-en');require('../english-structured-rules');require('../english-structured-21-30');require('../english-rules');
const qs=window.ENGLISH_BANK.filter(q=>q.type==='translation').slice(20,30), evaluate=window.EnglishTranslationRules.evaluate;
const cases=[
['quiz122139-trans-02','The widespread slash lifestyle indicates that society is getting more diverse and inclusive.','The popularity of slash lifestyle shows that society is becoming less diverse and inclusive.','The popularity of the slash lifestyle show that our society is becoming more diverse and inclusive.'],
['quiz122139-trans-03','An increasing number of people are willing to spend extra on premium organic fruit that is fresher and healthier.','More and more people are unwilling to pay a premium for high end organic fruit that is fresher and healthier.','More and more people is willing to pay a premium for high end organic fruit that is fresher and healthier.'],
['quiz122139-trans-04','Having several jobs offers both benefits and drawbacks.','Working in multiple careers has only advantages and no disadvantages.','Working in multiple careers have both advantages and disadvantages.'],
['quiz122139-trans-05','They enjoy sharing their professional stories on social media.','They dislike sharing their career stories on social media.','They is keen on sharing their career stories on social media.'],
['quiz122139-trans-06','由于申请数量庞大，面试进行得很慢。','大量申请使面试过程很快。','申请数量使得使得面试过程非常缓慢。'],
['quiz122139-trans-07','Slash youth means young people who choose several jobs.','Slash youth refers to young people who choose only one career.','Slash youth refers young people who choose multiple careers.'],
['quiz122139-trans-08','斜杠人士可能带来过重的工作负担，进而伤害人际关系和健康。','成为斜杠人士可能导致工作负担过重，不会损害人际关系和健康。','成为斜杠人士可能导致导致工作负担过重，进而损害人际关系和健康。'],
['quiz122139-trans-09','这样工作超过一年以后，我的激情减弱了。','这样工作一年多之后，我的热情增强了。','以这种方式工作了一年多之后之后，我的热情已经消退了。'],
['quiz122139-trans-10','我注意到顾客乐意为我更加精致的作品多付钱。','我发现客户不愿意为我更精巧复杂的作品支付溢价。','我发现客户愿意愿意为我更精巧复杂的作品支付溢价。'],
['quiz122139-trans-11','生意很兴隆，顾客排队购买我的蛋糕。','生意失败，人们排队来买我的蛋糕。','生意是很成功了，人们排队来买我的蛋糕。']
];
for(let i=0;i<cases.length;i++){
 const [id,variant,wrong,ungrammatical]=cases[i],q=qs[i];assert.equal(q.id,id);
 const ref=evaluate(q,q.answer).structured,good=evaluate(q,variant).structured,bad=evaluate(q,wrong).structured,grammar=evaluate(q,ungrammatical).structured;
 assert.deepEqual([ref.grammar,ref.meaning],[5,5],id+' reference '+JSON.stringify(ref));
 assert.deepEqual([good.grammar,good.meaning],[5,5],id+' paraphrase '+JSON.stringify(good));
 assert.equal(bad.bad,true,id+' factual error');assert.equal(bad.meaning,4,id+' factual score');assert.ok(bad.meaningHint);
 assert.equal(grammar.grammarBad,true,id+' grammar error');assert.equal(grammar.grammar,4,id+' grammar score');assert.ok(grammar.grammarHint);
 assert.notEqual(evaluate(q,id.includes('trans-0')&&q.direction==='中译英'?'People have careers.':'这是一句话。').structured.meaning,5,id+' incomplete');
 console.log(id+' reference, paraphrase, factual error, grammar, incomplete passed');
}
