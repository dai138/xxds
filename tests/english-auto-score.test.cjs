'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

global.window = global;
for (const file of ['bank-en', 'english-structured-rules', 'english-structured-21-30', 'english-structured-31-40',
  'english-rules', 'english-translation-profiles', 'english-translation-score']) require('../' + file);
const bank = ENGLISH_BANK.filter(q => q.type === 'translation');
const byId = id => bank.find(q => q.id === id);
const score = (id, answer) => EnglishTranslationRules.score(byId(id), answer);

assert.equal(bank.length, 40);
assert.deepEqual(Object.keys(EnglishTranslationProfiles).sort(), bank.map(q => q.id).sort());
for (const question of bank) {
  const { id, answer, prompt } = question;
  assert.deepEqual(score(id, answer), {total:10, grammar:5, meaning:5, issues:[]}, id);
  for (const sample of [prompt, '   ', '28?!!', 'xyzzy unrelated']) assert.equal(score(id, sample).total, 0, id);
  for (const [source] of EnglishTranslationRules.diagnosticFragments[id]) assert(prompt.includes(source), id);
}

let checked = 0;
for (const file of ['english-structured.test.cjs', 'english-structured-11-20.test.cjs',
  'english-structured-21-30.test.cjs', 'english-structured-31-40.test.cjs']) {
  const source = fs.readFileSync(path.join(__dirname, file), 'utf8');
  const cases = vm.runInNewContext(source.match(/const cases\s*=\s*(\[[\s\S]*?\n\]);/)[1]);
  for (const [id, paraphrase, reversed, ungrammatical] of cases) {
    const good = score(id, paraphrase);
    const badMeaning = score(id, reversed);
    const badGrammar = score(id, ungrammatical);
    assert(good.total >= 9 && good.issues.length === 0, id + ' paraphrase ' + JSON.stringify(good));
    assert(badMeaning.meaning < good.meaning && badMeaning.issues.length, id + ' meaning deduction');
    assert(badGrammar.grammar < good.grammar && badGrammar.issues.length, id + ' grammar deduction');
    checked++;
  }
}
assert.equal(checked, 40);

const screenshotId = 'final-translation-27';
const screenshot = process.env.TRANSLATION_ORIGINAL_FILE
  ? fs.readFileSync(process.env.TRANSLATION_ORIGINAL_FILE, 'utf8').trim()
  : 'This program aims to offer a stage for graduates major in fashion design showcase their own work.';
const regression = score(screenshotId, screenshot);
assert(regression.total >= 4 && regression.total <= 5);
assert(regression.issues.some(issue => issue.includes('graduates major')));
assert(regression.issues.some(issue => issue.includes('to showcase')));
const rewrite = 'The event gives fashion design graduates from universities across China a space in which to display their creations.';
assert.deepEqual(score(screenshotId, rewrite), {total:10, grammar:5, meaning:5, issues:[]});
assert(score(screenshotId, 'It aims to offer a venue for design graduates major in fashion showcase their work.').total <= 5);
assert(score(screenshotId, 'Chinese fashion graduates platform China universities showcase designs.').total <= 3);
assert(!score(screenshotId, 'Graduates major in fashion design at universities across China.').issues.some(issue => issue.includes('graduates major')));
assert(score(screenshotId, 'The organizers give fashion design graduates from Chinese universities a place to present their designs.').total >= 9);
const timeId = 'final-translation-26';
assert(score(timeId, 'China fashion week began in 2013.').total < 10);
assert(score(timeId, byId(timeId).answer.replace(/is held/i,'is hold')).issues.some(issue => issue.includes('is held')));

const condition = score('final-translation-23', '假若大家穿衣都只有一个样子，生活会无聊透了。');
assert(condition.total >= 9, JSON.stringify(condition));
const comparison = score('quiz121731-trans-25', '接受情绪，不同造成不良的处境。');
assert(comparison.total <= 5, JSON.stringify(comparison));
assert(comparison.issues.some(issue => issue.includes('后半句')));
const lifestyle = score('quiz122139-trans-02',
  "People's enthusiasm for several careers points to a society becoming more varied and welcoming.");
assert(lifestyle.total >= 9, JSON.stringify(lifestyle));
assert.equal(score('en-hw1216-45', 'Sweet desserts are best for children.').total, 0);

console.log('40 references, paraphrases, contradictions and grammar errors passed; screenshot, rewrite, blanks, unrelated and fragments passed.');
