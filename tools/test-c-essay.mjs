#!/usr/bin/env node
// 逐题编译并测试 essay-c.js 中 20 份 C 参考解答（gcc -std=c11 -O2 -Wall -Wextra -Werror）
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const GCC = '/usr/bin/gcc';

function loadItems() {
  const code = fs.readFileSync(path.join(ROOT, 'essay-c.js'), 'utf8');
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox, { filename: 'essay-c.js' });
  return sandbox.window.ESSAYS_C;
}

function mulTable() {
  const lines = [];
  for (let i = 1; i <= 9; i++) {
    const cells = [];
    for (let j = 1; j <= i; j++) cells.push(`${i}*${j} = ${i * j}`);
    lines.push(cells.join('  '));
  }
  return lines.join('\n') + '\n';
}

function fibs(n) {
  const a = [];
  for (let i = 1; i <= n; i++) {
    if (i <= 2) a.push(1n);
    else a.push(a[i - 2] + a[i - 3]);
  }
  return a;
}

function fibExpected(n) {
  const seq = fibs(n);
  let out = `第${n}项=${seq[n - 1]}\n`;
  for (let i = 0; i < seq.length; i++) {
    out += seq[i].toString();
    if ((i + 1) % 5 === 0 || i === seq.length - 1) out += '\n';
    else out += ' ';
  }
  return out;
}

function ballots(...counts) {
  const parts = [];
  counts.forEach((n, i) => {
    for (let k = 0; k < n; k++) parts.push(String(i + 1));
  });
  return parts.join('\n') + '\n';
}

const CANDS = '1 A 计科1\n2 B 计科2\n3 C 计科3\n4 D 计科4\n';

// 每题的输入/预期输出；Q3、Q17 用独立 JS oracle 生成完整预期串
const TESTS = {
  1: [
    { input: '1 1\n', expected: '1 4\n' },
    { input: '3 4\n', expected: '12 14\n' },
    { input: '100000 200000\n', expected: '20000000000 600000\n' }
  ],
  2: [
    { input: 'A\n', expected: '90 分以上\n' },
    { input: 'B\n', expected: '80~89 分\n' },
    { input: 'C\n', expected: '70~79 分\n' },
    { input: 'D\n', expected: '60~69 分\n' },
    { input: 'x\n', expected: '无效等级\n' },
    { input: 'a\n', expected: '无效等级\n' }
  ],
  3: [{ input: '', expected: mulTable() }],
  4: [
    { input: '6\n', expected: 'Yes\n' },
    { input: '28\n', expected: 'Yes\n' },
    { input: '496\n', expected: 'Yes\n' },
    { input: '12\n', expected: 'No\n' },
    { input: '1\n', expected: 'No\n' }
  ],
  5: [
    { input: '153\n', expected: 'Yes\n' },
    { input: '370\n', expected: 'Yes\n' },
    { input: '371\n', expected: 'Yes\n' },
    { input: '407\n', expected: 'Yes\n' },
    { input: '100\n', expected: 'No\n' },
    { input: '999\n', expected: 'No\n' }
  ],
  6: [
    { input: '1234\n', expected: '4321\n' },
    { input: '100\n', expected: '001\n' },
    { input: '7\n', expected: '7\n' },
    { input: '12030\n', expected: '03021\n' },
    { input: '123456789012\n', expected: '210987654321\n' }
  ],
  7: [
    { input: '1\n', expected: '1.000000\n' },
    { input: '3\n', expected: '1.833333\n' },
    { input: '5\n', expected: '2.283333\n' },
    { input: '10\n', expected: '2.928968\n' },
    { input: '100\n', expected: '5.187378\n' }
  ],
  8: [{ input: '', expected: '15\n' }],
  9: [
    { input: 'hello\n', expected: 'olleh\n' },
    { input: 'ab cd\n', expected: 'dc ba\n' },
    { input: 'a\n', expected: 'a\n' },
    { input: '\n', expected: '\n' },
    { input: 'no-newline', expected: 'enilwen-on\n' },
    { input: 'abcdefghijklmnopqrstuvwxyz1234\n', expected: '4321zyxwvutsrqponmlkjihgfedcba\n' },
    { input: `${'0123456789'.repeat(90)}\n`, expected: `${'9876543210'.repeat(90)}\n` },
    { input: `${'x'.repeat(998)}y\n`, expected: `${'y'}${'x'.repeat(998)}\n` }
  ],
  10: [
    { input: 'Ab C9z\n', expected: '2 2\n' },
    { input: '\n', expected: '0 0\n' },
    { input: 'Ab', expected: '1 1\n' },
    { input: 'Hello World 123\n', expected: '2 8\n' },
    { input: '中文ABCabc!@#\n', expected: '3 3\n' }
  ],
  11: [
    { input: '10 9 8 7 6\n', expected: '10 9 8 7 6\n' },
    { input: '3 1 4 1 5\n', expected: '5 4 3 1 1\n' },
    { input: '-2 0 9 -7 3\n', expected: '9 3 0 -2 -7\n' },
    { input: '5 5 5 5 5\n', expected: '5 5 5 5 5\n' }
  ],
  12: [
    { input: '10 9 8 7 6 5 4 3\n', expected: '10 9 8 7 6 5 4 3\n' },
    { input: '1 2 3 4 5 6 7 8\n', expected: '8 7 6 5 4 3 2 1\n' },
    { input: '3 -1 3 0 -5 8 8 2\n', expected: '8 8 3 3 2 0 -1 -5\n' }
  ],
  13: [
    { input: '6 4\n', expected: '2 12\n' },
    { input: '6 3\n', expected: '3 6\n' },
    { input: '12 18\n', expected: '6 36\n' },
    { input: '7 7\n', expected: '7 7\n' },
    { input: '17 13\n', expected: '1 221\n' },
    { input: '100000 99999\n', expected: '1 9999900000\n' }
  ],
  14: [
    { input: '', expected: '211 223 227 229 233 239 241 251 257 263 269 271 277 281 283 293\n' }
  ],
  15: [{ input: '', expected: '2000 2004 2008 2012 2016 2020\n' }],
  16: [
    { input: '0\n', expected: '1\n' },
    { input: '1\n', expected: '1\n' },
    { input: '5\n', expected: '120\n' },
    { input: '13\n', expected: '6227020800\n' },
    { input: '20\n', expected: '2432902008176640000\n' },
    { input: '-1\n', expected: '输入超出范围（0 <= n <= 20）\n' },
    { input: '21\n', expected: '输入超出范围（0 <= n <= 20）\n' }
  ],
  17: [
    { input: '1\n', expected: fibExpected(1) },
    { input: '2\n', expected: fibExpected(2) },
    { input: '5\n', expected: fibExpected(5) },
    { input: '6\n', expected: fibExpected(6) },
    { input: '10\n', expected: fibExpected(10) },
    { input: '92\n', expected: fibExpected(92) },
    { input: '0\n', expected: '输入超出范围（1 <= n <= 92）\n' }
  ],
  18: [
    { input: '1 Tom 90 80 70\n', expected: '80.00\n' },
    { input: '2 李雷 80 80 81\n', expected: '80.33\n' },
    { input: '1001 Alice 90.5 85 77.5\n', expected: '84.33\n' }
  ],
  19: [
    { input: '1 A 90\n2 B 80\n3 C 70\n', expected: '1 A 90\n' },
    { input: '1 A 70\n2 B 95\n3 C 80\n', expected: '2 B 95\n' },
    { input: '1 A 88\n2 B 88\n3 C 70\n', expected: '1 A 88\n' }
  ],
  20: [
    { input: `${CANDS}${ballots(2026, 0, 0, 0)}`, expected: 'A 2026\n' },
    { input: `${CANDS}${ballots(500, 526, 500, 500)}`, expected: 'B 526\n' },
    { input: `${CANDS}${ballots(300, 300, 300, 1126)}`, expected: 'D 1126\n' },
    { input: `${CANDS}${ballots(507, 507, 506, 506)}`, expected: 'A 507\n' },
    { input: `${CANDS}9\n${ballots(1, 2024, 0, 0)}`, expected: 'B 2024\n' }
  ]
};

function main() {
  const items = loadItems();
  const problems = [];
  if (!Array.isArray(items) || items.length !== 20) {
    problems.push(`ESSAYS_C 应为 20 题，实际 ${items && items.length}`);
  }
  const seen = new Set();
  items.forEach((it, i) => {
    const no = i + 1;
    if (it.no !== no) problems.push(`第 ${no} 项 no=${it.no}`);
    if (it.id !== `cprog-${String(no).padStart(2, '0')}`) problems.push(`第 ${no} 题 id=${it.id}`);
    if (seen.has(it.id)) problems.push(`重复 id ${it.id}`);
    seen.add(it.id);
    if (it.ch !== 5) problems.push(`第 ${no} 题 ch=${it.ch}`);
    for (const k of ['stem', 'answer', 'source', 'answer_source', 'ambiguity', 'test_note', 'title', 'short', 'topic']) {
      if (!it[k] || !String(it[k]).trim()) problems.push(`第 ${no} 题缺字段 ${k}`);
    }
    if (!String(it.source).includes('C 语言期末复习题2026') || !String(it.source).includes('第')) {
      problems.push(`第 ${no} 题 source 未标老师原题来源`);
    }
    if (!String(it.answer_source).includes('AI 参考解答') || !String(it.answer_source).includes('非教师答案')) {
      problems.push(`第 ${no} 题 answer_source 未明确标注 AI 参考解答/非教师答案`);
    }
    if (!TESTS[no] || !TESTS[no].length) problems.push(`第 ${no} 题缺测试用例`);
  });

  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'c-essay-test-'));
  let totalTests = 0;
  let totalPass = 0;
  let compiled = 0;
  const rows = [];

  try {
    for (const it of items) {
      const no = it.no;
      const dir = path.join(tmpRoot, `q${String(no).padStart(2, '0')}`);
      fs.mkdirSync(dir, { recursive: true });
      const src = path.join(dir, 'main.c');
      const bin = path.join(dir, 'main');
      fs.writeFileSync(src, it.answer + '\n', 'utf8');
      const cc = spawnSync(GCC, ['-std=c11', '-O2', '-Wall', '-Wextra', '-Werror', '-o', bin, src], {
        encoding: 'utf8',
        timeout: 30000
      });
      if (cc.status !== 0) {
        const msg = (cc.stderr || cc.stdout || String(cc.error || '')).trim();
        problems.push(`第 ${no} 题编译失败: ${msg}`);
        rows.push({ no, compiled: false, pass: 0, total: TESTS[no].length, note: '编译失败' });
        totalTests += TESTS[no].length;
        continue;
      }
      compiled++;
      let pass = 0;
      const failures = [];
      for (const tc of TESTS[no]) {
        totalTests++;
        const run = spawnSync(bin, [], { input: tc.input, encoding: 'utf8', timeout: 5000 });
        const ok = !run.error && run.status === 0 && run.stdout === tc.expected;
        if (ok) {
          pass++;
          totalPass++;
        } else {
          const got = run.error ? `ERROR(${run.error.code || run.error.message})` : `status=${run.status} stdout=${JSON.stringify(run.stdout)}`;
          const want = `stdout=${JSON.stringify(tc.expected)} input=${JSON.stringify(tc.input.slice(0, 80))}`;
          failures.push(`${got} != ${want}`);
        }
      }
      if (failures.length) problems.push(`第 ${no} 题测试失败: ${failures.join(' | ')}`);
      rows.push({ no, compiled: true, pass, total: TESTS[no].length, note: it.short });
    }
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }

  console.log('=== C 程序设计 20 题参考解答编译与运行测试 ===');
  for (const r of rows) {
    console.log(`第 ${String(r.no).padStart(2, ' ')} 题  ${r.compiled ? '编译通过' : '编译失败'}  ${r.pass}/${r.total} 通过  ${r.note}`);
  }
  console.log(`汇总: 编译通过 ${compiled}/${items.length}，测试用例 ${totalPass}/${totalTests} 通过，数据检查问题 ${problems.filter(p => !p.includes('编译失败') && !p.includes('测试失败')).length} 项`);
  if (problems.length) {
    console.log('\n失败明细:');
    for (const p of problems) console.log(' - ' + p);
    process.exitCode = 1;
  } else {
    console.log('结果: 全部通过');
  }
}

main();
