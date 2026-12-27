'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');

const repo = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const split = process.argv[3] || 'development';
assert(['development', 'validation', 'release', 'final', 'repair'].includes(split));
global.window = global;
for (const file of ['bank-en', 'english-structured-rules', 'english-structured-21-30', 'english-structured-31-40', 'english-rules', 'english-translation-profiles', 'english-translation-score']) {
  const resolved = path.join(repo, file + '.js');
  if (fs.existsSync(resolved)) require(resolved);
}

const dir = path.join(__dirname, '..', 'benchmark');
function readLocked(name) {
  const bytes = fs.readFileSync(path.join(dir, name + '.jsonl'));
  const checksum = fs.readFileSync(path.join(dir, name + '.sha256'), 'utf8').split(/\s/)[0];
  assert.equal(createHash('sha256').update(bytes).digest('hex'), checksum);
  return bytes.toString('utf8').trim().split('\n').map(JSON.parse);
}
// The user supplied the screenshot answer up front, so it is a separate regression check.
const rows = readLocked('translation-sol-baseline').filter(row => row.sample !== '17-03')
  .concat(readLocked('translation-sol-validation-supplement'));
const questions = new Map(ENGLISH_BANK.filter(q => q.type === 'translation').map(q => [q.id, q]));
assert.equal(questions.size, 40);
assert.equal(rows.length, 400);
assert.equal(new Set(rows.map(row => row.sample)).size, 400);
for (const id of questions.keys()) {
  const examples = rows.filter(row => row.questionId === id);
  assert.equal(examples.filter(row => row.split === 'development').length, 8, id);
  assert.equal(examples.filter(row => row.split === 'validation').length, 2, id);
  assert.equal(new Set(examples.map(row => row.answer)).size, 10, id);
}
const extraSets = {release:'translation-sol-release-validation', final:'translation-sol-final-validation', repair:'translation-sol-repair-validation'};
const examples = extraSets[split] ? readLocked(extraSets[split]) : rows.filter(row => row.split === split);
if (extraSets[split]) {
  assert.equal(examples.length, 80);
  assert.equal(new Set(examples.map(row => row.sample)).size, 80);
  for (const id of questions.keys()) {
    assert.equal(examples.filter(row => row.questionId === id).length, 2);
    assert(examples.filter(row => row.questionId === id).every(row =>
      !rows.some(old => old.questionId === id && old.answer === row.answer)), id);
  }
}
const predictions = examples.map(row => {
  const score = EnglishTranslationRules.score(questions.get(row.questionId), row.answer);
  assert(score, row.sample);
  return {
    ...row, predicted: score.total, predictedGrammar: score.grammar, predictedMeaning: score.meaning,
    error: score.total - row.total, samePass: (score.total >= 6) === (row.total >= 6), issues: score.issues
  };
});
const mean = values => values.reduce((a, b) => a + b, 0) / values.length;
const summary = {
  split, size: predictions.length,
  mae: mean(predictions.map(row => Math.abs(row.error))),
  grammarMae: mean(predictions.map(row => Math.abs(row.grammar - row.predictedGrammar))),
  meaningMae: mean(predictions.map(row => Math.abs(row.meaning - row.predictedMeaning))),
  passAgreement: mean(predictions.map(row => +row.samePass)),
  falsePass: predictions.filter(row => !row.samePass && row.predicted >= 6).length,
  falseFail: predictions.filter(row => !row.samePass && row.predicted < 6).length,
  largeErrors: predictions.filter(row => Math.abs(row.error) >= 3).length
};
console.log(JSON.stringify(summary));
if (process.argv.includes('--details')) {
  for (const row of predictions) console.log(JSON.stringify(row));
}
