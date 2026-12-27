/* Place in tests/; load the accompanying extension before evaluating. */
const assert=require('node:assert/strict');
global.window={};require('../bank-en');require('../english-structured-rules');require('../english-structured-31-40');require('../english-rules');
const qs=window.ENGLISH_BANK.filter(q=>q.type==='translation'), evaluate=window.EnglishTranslationRules.evaluate;
const cases=[
['quiz121731-trans-21','当人们接受不快的情绪是合理正常的，而不去抵抗或压制它们，生活会更好。','人们应该对抗情绪并压抑它们。','人们把将不愉快情绪视为正常合理并接受，而不是对抗或压抑它们，会过得更好。'],
['quiz121731-trans-22','这或许会加剧情绪的消极程度，并使受困扰的时间变长。','负面情绪的强度降低，困扰时间变长，这很可能发生。','这很可能会增加了了负面情绪的强度，并延长困扰时间。'],
['quiz121731-trans-23','逃避情绪必然会对心理和生理健康造成长久的损害。','回避情绪会改善身心健康。','当你回避自己的情绪时，你必定会遭受更长期的负面心理与身体健康的的影响。'],
['quiz121731-trans-24','消极情感也有意义，有助于处理各类处境。','负面情绪毫无作用，不能帮助我们应对各种情况。','负面情绪的的作用甚至可以帮助我们应对各种情况。'],
['quiz121731-trans-25','接受情感不等于接受引发不好情绪的事情。','接纳情绪就等于接受导致不良情绪的情境。','接纳情绪的的不同于接受那些导致不良情绪的情境。'],
['quiz121731-trans-26','Many young adults in China are embracing the new Chinese wellness movement.','In China, few young people follow the new Chinese wellness trend.','In China, many young people is pursuing the new Chinese wellness trend.'],
['quiz121731-trans-27','The idea of new Chinese wellness stresses blending traditional Chinese medicine principles with modern ways of life.','The concept of new Chinese wellness emphasizes separating traditional Chinese medicine from modern lifestyles.','The concept of new Chinese wellness emphasize combining traditional Chinese medicine theory with modern lifestyles.'],
['quiz121731-trans-28','This approach emphasizes mild food and psychological well-being.','This philosophy rejects a light diet and mental health.','This philosophy focus on a light diet and mental regulation.'],
['quiz121731-trans-29','It recommends gentle exercise like tai chi to ease symptoms of depression.','It advocates high intensity exercise such as tai chi to worsen symptoms of depression.','It advocate low intensity exercises such as tai chi, which help alleviate symptoms of depression.'],
['quiz121731-trans-30','A healthy way of life helps young Chinese adults cope more effectively with negative emotions and pressure.','A healthy lifestyle makes young Chinese people cope worse with unpleasantness and stress.','A healthy lifestyle enable Chinese young people to perform better when dealing with unpleasantness and stress.']
];
for(const [i,[id,variant,wrong,broken]] of cases.entries()){
 const q=qs[30+i];assert.equal(q.id,id,'original order');
 const ref=evaluate(q,q.answer).structured, good=evaluate(q,variant).structured, bad=evaluate(q,wrong).structured, grammar=evaluate(q,broken).structured;
 assert.deepEqual([ref.meaning,ref.grammar],[5,5],id+' reference '+JSON.stringify(ref));
 assert.deepEqual([good.meaning,good.grammar],[5,5],id+' paraphrase '+JSON.stringify(good));
 assert.equal(bad.bad,true,id+' contradiction '+JSON.stringify(bad));assert.equal(bad.meaning,4);assert.ok(bad.meaningHint);
 assert.equal(grammar.grammarBad,true,id+' grammar '+JSON.stringify(grammar));assert.equal(grammar.grammar,4);assert.ok(grammar.grammarHint);
 const incomplete=evaluate(q, q.direction==='中译英'?'people':'情绪').structured;assert.equal(incomplete.meaning,null,id+' incomplete meaning');assert.equal(incomplete.grammar,null,id+' incomplete grammar');
 console.log(id+' reference, paraphrase, contradiction, grammar, uncertainty passed');
}
