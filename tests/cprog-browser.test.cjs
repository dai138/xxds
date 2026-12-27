// PLAYWRIGHT_PATH and EDGE_PATH point to locally installed Playwright and Chromium.
const {chromium, devices} = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const assert = require('node:assert/strict');
(async () => {
  const browser = await chromium.launch({headless:true, executablePath:process.env.EDGE_PATH, args:['--no-sandbox']});
  for (const device of ['desktop', 'mobile']) {
    const context = await browser.newContext(device === 'mobile' ? devices['iPhone 13'] : {viewport:{width:1280,height:800}});
    const p = await context.newPage(); const errors=[]; p.on('pageerror', e=>errors.push(e.message));
    await p.goto(process.env.TEST_URL || 'http://127.0.0.1:8877/?course=c');
    await p.evaluate(()=>CPROG.startOne('cprog-01'));
    const area=p.locator('#cprog-code'); await area.focus();
    for(const char of 'int x;\nint y;') { await p.keyboard.insertText(char); await p.evaluate(()=>refreshViews(true)); assert.equal(await area.evaluate(e=>document.activeElement===e),true); }
    await p.waitForTimeout(800); await p.evaluate(()=>{const cloud=defaultState();cloud.courses.c.cprog['cprog-02']={text:'remote draft',at:Date.now()};state=mergeStates(state,cloud);refreshViews(true)});assert.equal(await area.evaluate(e=>document.activeElement===e),true);assert.equal(await p.evaluate(()=>state.courses.c.cprog['cprog-02'].text),'remote draft'); await p.reload();
    await p.evaluate(()=>CPROG.openSession()); assert.equal(await p.locator('#cprog-code').inputValue(),'int x;\nint y;');
    await p.locator('#cprog-reveal').click(); await p.locator('#cprog-no').click();
    assert.equal(await p.evaluate(()=>CPROG.wrongItems().some(x=>x.id==='cprog-01')),true);
    await p.evaluate(()=>CPROG.startWrong()); await p.locator('#cprog-reveal').click(); await p.locator('#cprog-yes').click();
    assert.equal(await p.evaluate(()=>CPROG.wrongItems().some(x=>x.id==='cprog-01')),false);
    await p.evaluate(()=>{selectCourse('en');EN.start('translation',false,'final-translation-21')});
    const en=p.locator('.en-text'); await en.focus();
    for (const c of 'people testing') { await p.keyboard.insertText(c); await p.evaluate(()=>refreshViews(true)); assert.equal(await en.evaluate(e=>document.activeElement===e),true); }
    await p.evaluate(()=>{const cloud=defaultState();cloud.courses.en.english={'remote-test':{at:Date.now(),value:'cloud'}};state=mergeStates(state,cloud);refreshViews(true)});assert.equal(await en.evaluate(e=>document.activeElement===e),true);assert.equal(await p.evaluate(()=>state.courses.en.english['remote-test'].value),'cloud'); await p.reload(); await p.evaluate(()=>{selectCourse('en');show('quiz');EN.render()});
    assert.equal(await p.locator('.en-text').inputValue(),'people testing');
    await p.locator('#en-reveal').click(); assert.ok(await p.locator('#en-rule-feedback').count()); await p.locator('#en-wrong').click();
    assert.equal(await p.evaluate(()=>EN.wrong(EN.bank().find(q=>q.id==='final-translation-21'))),true);
    for (const course of ['la','db','my','c','en']) {await p.evaluate(c=>selectCourse(c),course);assert.equal(await p.evaluate(()=>state.ui.cur),course);}
    assert.deepEqual(errors,[]);console.log(device+' draft, focus during sync refresh, wrong review and course navigation passed');await context.close();
  }
  const p=await browser.newPage();await p.goto(process.env.TEST_URL || 'http://127.0.0.1:8877/?course=c');
  async function submit(code, mode='submit',input='') {
    await p.evaluate(()=>CPROG.startOne('cprog-01'));await p.locator('#cprog-code').fill(code);await p.locator('#cprog-stdin').fill(input);await p.locator('[data-'+mode+']').click();await p.waitForFunction(()=>!document.querySelector('[data-'+(window.testMode||'submit')+']').disabled, null, {timeout:120000});return p.locator('#cprog-judge pre').innerText();
  }
  let out=await submit('int main( {');assert.match(out,/编译失败/);
  out=await submit('#include <stdio.h>\nint main(){puts("0 0");}');assert.match(out,/未匹配参考约定/);assert.match(out,/预期输出/);
  out=await submit('int main(){for(;;){}}');assert.match(out,/运行超时/);
  out=await submit('#include <stdio.h>\nint main(){for(;;) putchar(65);}');assert.match(out,/输出超过 64 KiB/);
  out=await submit('#include <stdlib.h>\n#include <stdio.h>\nint main(){volatile char*p=malloc(70*1024*1024);if(!p){puts("limited");return 0;}for(int i=0;i<70*1024*1024;i+=4096)p[i]=42;puts("allocated");}');assert.match(out,/limited/);
  console.log('compile error, wrong output, timeout, output limit, memory limit passed');await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
