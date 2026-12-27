const assert=require('node:assert/strict');
global.window=global; require('../bank-en.js'); require('../english-structured-rules.js'); require('../english-structured-21-30.js'); require('../english-structured-31-40.js'); require('../english-rules.js');
const bank=ENGLISH_BANK.filter(q=>q.type==='translation'); assert.equal(bank.length,40);
for(const q of bank) {const score=EnglishTranslationRules.score(q,q.answer); assert.equal(score.total,10,q.id); assert.deepEqual(score.issues,[],q.id); assert.equal(EnglishTranslationRules.score(q,q.prompt).total,0,q.id); assert.equal(EnglishTranslationRules.score(q,''),null,q.id); assert.equal(EnglishTranslationRules.score(q,'xyzzy unrelated').total,0,q.id);}
const q=bank.find(q=>q.id==='final-translation-26');
const full=EnglishTranslationRules.score(q,q.answer);
const omission=EnglishTranslationRules.score(q,'China fashion week began in 2013.'); assert(omission.total<full.total);
const typo=EnglishTranslationRules.score(q,q.answer.replace(/is held/i,'is hold')); assert(typo.total<10); assert(typo.issues.some(x=>x.includes('is held')));
const other=EnglishTranslationRules.score(q,'China International College Students Fashion Week started in 2013 and takes place every year in Beijing.'); assert(other.total>=8);
console.log('40 references, copies, blanks, unrelated answers, synonym, omission and grammar passed');
