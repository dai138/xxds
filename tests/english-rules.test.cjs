const assert=require('node:assert/strict');
global.window={};require('../bank-en.js');require('../english-rules.js');
const {evaluate,rules}=window.EnglishTranslationRules;
const qs=window.ENGLISH_BANK.filter(q=>q.type==='translation');
const replacements=[['愉悦','快乐'],['steaming','steamed'],['spicy','hot'],['rich','abundant'],['renowned','famous'],['fond','like'],['欣赏','鉴赏'],['很少','鲜有'],['预防','防病'],['极佳','绝佳'],['嘲笑','取笑'],['个性','独特性'],['沉闷','乏味'],['展现','表达'],['荒唐','荒谬'],['began','started'],['showcase','display'],['event','activity'],['runway','catwalk'],['committed','dedicated'],['popularity','popular'],['healthier','more healthy'],['advantages','benefits'],['keen','eager'],['缓慢','慢'],['multiple','several'],['损害','伤害'],['消退','减退'],['客户','顾客'],['非常','十分'],['接纳','接受'],['延长','增加'],['回避','逃避'],['应对','处理'],['导致','引起'],['wellness','health'],['combining','integrating'],['regulation','adjustment'],['alleviate','reduce'],['stress','pressure']];
assert.equal(qs.length,40);assert.equal(Object.keys(rules).length,40);
for(const [i,q] of qs.entries()){
 const base=evaluate(q,q.answer);assert.equal(base.score,undefined,q.id+' no invented score'); assert.equal(base.grammar.length,0,q.id+' reference grammar');
 assert.equal(evaluate(q,' \n ').empty,true,q.id+' blank');assert.equal(evaluate(q,q.prompt).copied,true,q.id+' source copy');
 const [from,to]=replacements[i];assert.ok(q.answer.includes(from),q.id+' variant source');
 const variant=q.answer.replace(from,to).toUpperCase()+'！';
 assert.equal(evaluate(q,variant).score,undefined,q.id+' variant'); assert.equal(evaluate(q,variant).grammar.length,0,q.id+' variant grammar');
 // Removing the entire answer is not a meaningful omission test: remove one lexical cue.
 const tokens=q.direction==='英译中' ? [...q.answer.matchAll(/[\u3400-\u9fff]{2,}/g)].flatMap(m=>Array.from({length:m[0].length-1},(_,j)=>m[0].slice(j,j+2))) : q.answer.match(/[A-Za-z]+/g)||[];
 assert.ok(tokens.some(t=>evaluate(q,q.answer.replaceAll(t,'')).review?.length),q.id+' omission');
}
const by=id=>qs.find(q=>q.id===id);
assert.ok(evaluate(by('final-translation-26'),by('final-translation-26').answer.replace('2013','2014')).warnings.length);
assert.ok(evaluate(by('en-hw1216-48'),by('en-hw1216-48').answer.replace('eight','seven')).warnings.length);
assert.ok(evaluate(by('final-translation-23'),by('final-translation-23').answer.replace('一种','两种')).warnings.length);
assert.ok(evaluate(by('en-hw1216-47'),'Sichuan cuisine is not famous at home and abroad for its spicy flavors').warnings.length);
assert.ok(evaluate(by('final-translation-26'),'The fashion week begins in 2013 and is held in Beijing every year').grammar.length);
assert.ok(evaluate(by('final-translation-26'),'It are held in Beijing every year').grammar.length);
assert.ok(evaluate(by('final-translation-26'),'It is hold in Beijing every year').grammar.length);
console.log('40 references and lexical variants yield no invented score; 40 omissions, blanks and copies; four semantic and three grammar alerts passed.');
