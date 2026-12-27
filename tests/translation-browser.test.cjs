'use strict';
const assert = require('node:assert/strict');
const { mkdirSync, readFileSync } = require('node:fs');
const path = require('node:path');
const { randomBytes } = require('node:crypto');
const { chromium, devices } = require(process.env.PLAYWRIGHT_PATH || 'playwright');

const url = process.env.TEST_URL || 'http://127.0.0.1:8876/';
const evidence = process.env.TRANSLATION_EVIDENCE;
const live = process.env.TRANSLATION_LIVE_SYNC === '1';
const id = 'final-translation-27';
const synthetic = 'This program aims to offer a stage for graduates major in fashion design showcase their own work.';
const original = process.env.TRANSLATION_ORIGINAL_FILE
  ? readFileSync(process.env.TRANSLATION_ORIGINAL_FILE, 'utf8').trim()
  : synthetic;
const rewrite = 'The event gives fashion design graduates from universities across China a space in which to display their creations.';

const attempt = (page, qid) => page.evaluate(q => {
  const {r = 0, w = 0} = curState().q[q] || {};
  return {r, w};
}, qid);
const choose = (page, qid = id) => page.evaluate(q => {
  selectCourse('en');
  EN.start('translation', false, q);
}, qid);
const points = page => page.locator('.en-total-score').innerText();
const sync = async page => {
  await page.evaluate(() => syncNow());
  await page.waitForFunction(() => document.querySelector('#sync-chip')?.textContent === '已同步');
};

async function evidenceShot(page, file) {
  if (evidence) await page.screenshot({path:path.join(evidence, file), fullPage:true});
}

async function localPractice(page, name) {
  const errors = [];
  const posted = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('request', request => { if (request.method() !== 'GET') posted.push(request.url()); });
  await page.goto(url);
  await page.waitForFunction(() => window.EnglishTranslationRules?.version === '4.0');
  await page.context().setOffline(true);
  await choose(page);
  await page.locator('.en-text').fill(original);
  await page.locator('#en-submit').click();
  assert.equal(await points(page), '5 / 10');
  assert.match(await page.locator('#en-rule-feedback').innerText(), /graduates major/);
  assert.match(await page.locator('#en-rule-feedback').innerText(), /to showcase/);
  assert.match(await page.locator('.essay-ans').innerText(), /推荐译法/);
  assert(!/语法|语义|及格/.test(await page.locator('#en-rule-feedback').innerText().then(text =>
    text.replace('所学专业', ''))));
  await evidenceShot(page, name + '-original.png');
  assert.deepEqual(await attempt(page, id), {r:0, w:1});
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  await page.context().setOffline(false);
  await page.reload();
  await page.evaluate(() => { selectCourse('en'); show('quiz'); EN.render(); });
  assert.equal(await points(page), '5 / 10');
  assert.equal(await page.locator('.en-text').inputValue(), original);
  assert.deepEqual(await attempt(page, id), {r:0, w:1});
  await page.evaluate(() => show('wrong'));
  assert.equal(await page.locator('[data-question-id="' + id + '"]').count(), 1);

  await page.evaluate(() => EN.start('all', true));
  await page.locator('.en-text').fill(rewrite);
  await page.locator('#en-submit').click();
  assert.equal(await points(page), '10 / 10');
  assert.equal(await page.locator('.en-rule-warning').count(), 0);
  await evidenceShot(page, name + '-rewrite.png');
  assert.deepEqual(await attempt(page, id), {r:1, w:1});
  await page.evaluate(() => show('wrong'));
  assert.equal(await page.locator('[data-question-id="' + id + '"]').count(), 0);

  await choose(page);
  await page.locator('#en-skip').click();
  assert.match(await page.locator('#feedback').innerText(), /跳过/);
  assert.deepEqual(await attempt(page, id), {r:1, w:1});
  await choose(page);
  await page.locator('#en-submit').click();
  assert.equal(await points(page), '0 / 10');
  assert.deepEqual(await attempt(page, id), {r:1, w:2});

  await page.evaluate(() => show('home'));
  await page.selectOption('#special-type','translation');
  for (const [setting, length] of [['10', 10], ['20', 20], ['0', 39]]) {
    await page.selectOption('#special-type','translation');
    await page.selectOption('#special-count', setting);
    await page.getByRole('button', {name:/只刷未做题/}).click();
    const ids = await page.evaluate(() => EN.session().ids);
    assert.equal(ids.length, length);
    assert.equal(new Set(ids).size, length);
    await page.evaluate(() => show('home'));
  }
  await page.selectOption('#special-type','translation');
  await page.getByRole('button', {name:/少做题优先/}).click();
  assert.deepEqual(await page.evaluate(() => EN.session().ids), [id]);
  await page.evaluate(() => EN.start('translation'));
  const directions = await page.evaluate(() => EN.session().ids.map(qid => EN.bank().find(q => q.id === qid).direction));
  assert.equal(directions.length, 5);
  assert.equal(new Set(directions).size, 2);
  assert.deepEqual(errors, []);
  assert.deepEqual(posted, []);
  console.log(name + ': offline 5/10, 10/10 rewrite, refresh, wrong book, blank, skip and variable round sizes passed');
}

async function submitAuth(page, username, password, register) {
  await page.locator('#btn-auth-open').click();
  if (register) await page.locator('#tab-reg').click();
  await page.locator('#auth-account').fill(username);
  await page.locator('#auth-password').fill(password);
  await page.locator('#auth-submit').click();
  const authOutcome = await page.waitForFunction(() => {
    if (document.querySelector('#btn-logout')) return 'active';
    return document.querySelector('#auth-msg')?.textContent;
  });
  assert.equal(await authOutcome.jsonValue(), 'active');
  await sync(page);
}

async function verifySync(browser) {
  const desktop = await browser.newContext({viewport:{width:1440, height:900}});
  const phone = await browser.newContext(devices['iPhone 13']);
  const a = await desktop.newPage();
  const b = await phone.newPage();
  const writes = [];
  const username = 'qa_trans_' + randomBytes(6).toString('hex');
  const password = 'Review-' + randomBytes(15).toString('hex') + '!';
  const userId = '361432a7-598c-4534-a70e-5835b839c50f';
  let row = null;
  for (const context of [desktop, phone]) await context.route('**/rest/v1/**', async route => {
    const request = route.request();
    if (request.method() === 'POST' || request.method() === 'PATCH') {
      writes.push(request.postDataJSON());
    }
    if (live) return route.continue();
    const response = (json, status = 200) => route.fulfill({
      status, json, headers:{'access-control-allow-origin':'*', 'access-control-allow-headers':'*'}
    });
    if (request.method() === 'GET') {
      if (new URL(request.url()).pathname.endsWith('/progress')) return response([]);
      return response(row ? [row] : []);
    }
    row = writes.at(-1);
    return response(request.method() === 'POST' ? {user_id:userId} : [{user_id:userId}]);
  });
  await Promise.all([a.goto(url), b.goto(url)]);
  if (live) {
    await submitAuth(a, username, password, true);
  } else {
    const setup = await a.evaluate(() => {
      const snapshot = defaultState();
      snapshot.courses.en.english = {session:{at:1,value:{
        ids:['final-translation-27'], index:0, submitted:true, draft:{text:'OLD_LOCAL_TRANSLATION_MARKER'},
        results:{'final-translation-27':{type:'translation', ok:false, score:{total:4, issues:['OLD_LOCAL_TRANSLATION_MARKER']}}}
      }}};
      return snapshot;
    });
    row = {state:setup, updated_at:'2026-01-01T00:00:00.000Z'};
    await a.evaluate(uid => changeAccount({id:uid, email:'syncprobe@xdsz.local'}, false), userId);
    await sync(a);
    assert(writes.length, 'old plaintext state must trigger sanitization');
    assert(!JSON.stringify(writes.at(-1)).includes('OLD_LOCAL_TRANSLATION_MARKER'));
  }

  await choose(a);
  await a.locator('.en-text').fill(synthetic);
  await a.locator('#en-submit').click();
  await sync(a);
  assert.equal(await points(a), '5 / 10');
  assert.equal(await a.locator('.en-text').inputValue(), synthetic);
  assert(writes.length > 0);
  assert(!writes.some(body => JSON.stringify(body).includes(synthetic) || JSON.stringify(body).includes('graduates major')));
  assert.equal(writes.at(-1).state.courses.en.english.session.value.results[id].score.total, 5);

  if (live) await submitAuth(b, username, password, false);
  else {
    await b.evaluate(uid => changeAccount({id:uid, email:'syncprobe@xdsz.local'}, false), userId);
    await sync(b);
  }
  await b.evaluate(() => { selectCourse('en'); show('quiz'); EN.render(); });
  assert.deepEqual(await attempt(b, id), {r:0, w:1});
  assert.equal(await points(b), '5 / 10');
  assert.equal(await b.locator('.en-text').inputValue(), '');
  assert.equal(await b.locator('.en-rule-warning').count(), 0);
  await b.evaluate(() => show('wrong'));
  assert.equal(await b.locator('[data-question-id="' + id + '"]').count(), 1);
  await b.evaluate(() => EN.start('all', true));
  await b.locator('.en-text').fill(rewrite);
  await b.locator('#en-submit').click();
  await sync(b);
  assert.equal(await points(b), '10 / 10');
  await sync(a);
  assert.deepEqual(await attempt(a, id), {r:1, w:1});
  assert(!writes.some(body => JSON.stringify(body).includes(rewrite)));
  if (live) console.log('Live QA account used: ' + username);
  console.log((live ? 'Live Supabase' : 'Mock Supabase') + ': desktop → phone → desktop merged progress, local-only text and diagnostics passed');
  await Promise.all([desktop.close(), phone.close()]);
}

(async () => {
  if (evidence) mkdirSync(evidence, {recursive:true});
  const browser = await chromium.launch({headless:true, executablePath:process.env.EDGE_PATH});
  try {
    for (const [name, options] of [['desktop', {viewport:{width:1440,height:900}}], ['phone', devices['iPhone 13']]]) {
      const context = await browser.newContext(options);
      await localPractice(await context.newPage(), name);
      await context.close();
    }
    await verifySync(browser);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
