const assert=require('node:assert/strict');
global.window=global; require('../bank-en.js'); require('../english-structured-rules.js'); require('../english-structured-21-30.js'); require('../english-structured-31-40.js'); require('../english-rules.js');
const bank=ENGLISH_BANK.filter(q=>q.type==='translation'); assert.equal(bank.length,40);
for(const q of bank) {const score=EnglishTranslationRules.score(q,q.answer); assert.equal(score.total,10,q.id); assert.deepEqual(score.issues,[],q.id); assert.equal(EnglishTranslationRules.score(q,q.prompt).total,0,q.id); assert.equal(EnglishTranslationRules.score(q,''),null,q.id); assert.equal(EnglishTranslationRules.score(q,'xyzzy unrelated').total,0,q.id); assert(EnglishTranslationRules.score(q,'xyzzy unrelated').issues.some(x=>x.includes('未识别')),q.id);}
const q=bank.find(q=>q.id==='final-translation-26');
const full=EnglishTranslationRules.score(q,q.answer);
const omission=EnglishTranslationRules.score(q,'China fashion week began in 2013.'); assert(omission.total<full.total);
const typo=EnglishTranslationRules.score(q,q.answer.replace(/is held/i,'is hold')); assert(typo.total<10); assert(typo.issues.some(x=>x.includes('is held')));
const other=EnglishTranslationRules.score(q,'China International College Students Fashion Week started in 2013 and takes place every year in Beijing.'); assert(other.total>=8);
console.log('40 references, copies, blanks, unrelated answers, synonym, omission and grammar passed');
const rules=EnglishTranslationRules.rules, fragments=EnglishTranslationRules.diagnosticFragments;
for(const q of bank){
 const entries=fragments[q.id]; assert.equal(entries.length,rules[q.id].length,q.id);
 for(const [source,translation] of entries){assert(q.prompt.includes(source),q.id+' source '+source);assert(translation,q.id+' translation');}
 const tokens=q.direction==='英译中'?[...q.answer.matchAll(/[\u3400-\u9fff]{2,}/g)].flatMap(m=>Array.from({length:m[0].length-1},(_,j)=>m[0].slice(j,j+2))):q.answer.match(/[A-Za-z]+/g)||[];
 const partial=tokens.map(t=>q.answer.replaceAll(t,'')).find(a=>{const r=EnglishTranslationRules.evaluate(q,a);return r.review?.length && EnglishTranslationRules.score(q,a)?.meaning<5;});
 assert(partial,q.id+' omission fixture'); const score=EnglishTranslationRules.score(q,partial);assert(score.issues.some(x=>x.includes('可能漏译')&&entries.some(([src,tr])=>x.includes(src)&&x.includes(tr))),q.id+' missing concrete feedback');
}
const samples=[
 ['quiz122139-trans-04','Having several jobs offers both benefits and drawbacks.'],
 ['quiz122139-trans-06','由于申请数量庞大，面试进行得很慢。'],
 ['final-translation-26','China International College Students Fashion Week started in 2013 and takes place in Beijing annually.'],
 ['final-translation-25','不管你觉得它多么可笑，你或许能够驾驭它。']
];
for(const [id,answer] of samples){const q=bank.find(q=>q.id===id);const result=EnglishTranslationRules.score(q,answer);assert.equal(result.total,10,id+' synonym');assert.deepEqual(result.issues,[],id+' synonym');}
const neg=bank.find(q=>q.id==='quiz122139-trans-04');const negScore=EnglishTranslationRules.score(neg,'Working in multiple careers has only advantages and no disadvantages.');assert(negScore.total<10);assert(negScore.issues.some(x=>x.includes('不符')));
const syntax=bank.find(q=>q.id==='final-translation-26');const broken=EnglishTranslationRules.score(syntax,'China International College Students Fashion Week begins in 2013 and is held in Beijing every year.');assert(broken.total<10);assert(broken.issues.some(x=>x.includes('过去时')));
console.log('40 aligned source fragments and omission diagnostics; synonyms, negation and grammar passed');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');let checked=0;
for(const file of ['english-structured.test.cjs','english-structured-11-20.test.cjs','english-structured-21-30.test.cjs','english-structured-31-40.test.cjs']){
 const source=fs.readFileSync(path.join(__dirname,file),'utf8');const block=source.match(/const cases\s*=\s*(\[[\s\S]*?\n\]);/);const examples=vm.runInNewContext(block[1]);
 for(const [id,synonym,contradiction,grammarError] of examples){const q=bank.find(x=>x.id===id);const good=EnglishTranslationRules.score(q,synonym);assert.equal(good.total,10,id+' synonymous wording');assert.deepEqual(good.issues,[],id+' synonymous feedback');for(const sample of [contradiction,grammarError]){const result=EnglishTranslationRules.score(q,sample);assert(result.total<10,id+' error deduction');assert(result.issues.length,id+' error feedback');}checked++;}
}assert.equal(checked,40);console.log('40 synonyms, 40 contradictions and 40 grammar samples passed');
// The screenshot shows this question's previous feedback, but no learner answer.
const screenshotQ=bank.find(q=>q.id==='quiz121731-trans-26');
const incomplete=EnglishTranslationRules.score(screenshotQ,'In China, many young people are following wellness.');
assert(incomplete.issues.some(x=>x.includes('追求“新中式养生”的潮流')&&x.includes('pursuing the trend of new Chinese-style wellness')));
const agreement=EnglishTranslationRules.score(screenshotQ,'In China, many young people is pursuing the trend of new Chinese-style wellness.');
assert(agreement.issues.some(x=>x.includes('young people is')&&x.includes('are')));
assert.deepEqual(EnglishTranslationRules.score(screenshotQ,screenshotQ.answer).issues,[]);
console.log('Screenshot question: constructed omission, agreement error and reference passed');
