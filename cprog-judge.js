/* Browser-local Clang/WASI runner. Results are output checks, never proof of structure. */
(function () {
  'use strict';
  const MAX_MEMORY = 64 * 1024 * 1024, MAX_OUTPUT = 64 * 1024;
  let compiler = null, sequence = 0, cancelCompile = null;
  function compile(code, status) {
    return new Promise((resolve, reject) => {
      if (cancelCompile) cancelCompile();
      const w = compiler || (compiler = new Worker('cprog-compile-worker.js?v=2'));
      const id = ++sequence;
      const timer = setTimeout(() => finish(new Error('编译或工具链加载超过 120 秒，请检查网络后重试。')), 120000);
      function finish(err, data) { clearTimeout(timer); cancelCompile = null; w.onmessage = null; w.onerror = null; if (err && compiler === w) { w.terminate(); compiler = null; } err ? reject(err) : resolve(data); }
      cancelCompile = () => finish(new Error('已取消上一次编译。'));
      w.onerror = e => finish(new Error('编译器加载失败：' + e.message));
      w.onmessage = e => {
        const m = e.data;
        if (m.type === 'starting' || m.type === 'loading') status('正在加载本地编译器，首次加载约 28 MB…');
        if (m.type === 'compiling') status('正在编译…');
        if (m.type === 'failed') finish(new Error('编译失败：\n' + (m.errors || []).join('\n')));
        if (m.type === 'compiled') finish(null, m.bytes);
      };
      w.postMessage({type:'compile', id, code, baseUrl:new URL('wasm-c/', location.href).href, maxWasmMemoryBytes:MAX_MEMORY});
    });
  }
  function run(bytes, stdin) {
    return new Promise(resolve => {
      const w = new Worker('cprog-run-worker.js?v=2');
      const timer = setTimeout(() => finish({ok:false, message:'运行超时（超过 2 秒）'}), 2000);
      function finish(result) { clearTimeout(timer); w.terminate(); resolve(result); }
      w.onmessage = e => { const r = e.data; if (!r.ok && r.kind === 'output_limit') r.message = '输出超过 64 KiB 限制。'; if (!r.ok && r.kind === 'memory_limit') r.message = '超出 64 MiB 内存限制：' + r.message; finish(r); };
      w.onerror = e => finish({ok:false, message:'运行环境错误：' + e.message});
      w.postMessage({bytes, stdin, maxOutputBytes:MAX_OUTPUT, maxWasmMemoryBytes:MAX_MEMORY});
    });
  }
  const normalize = s => String(s).replace(/\r\n/g, '\n').trim().replace(/\s+/g, ' ');
  const excerpt = s => String(s).length > 1200 ? String(s).slice(0, 1200) + '\n…（已截断）' : String(s);
  async function execute(submit, item, box) {
    const codeEl = document.getElementById('cprog-code'), input = box.querySelector('textarea'), output = box.querySelector('pre');
    if (!codeEl || !input || !output) return;
    const code = codeEl.value, stdin = input.value;
    if (!code.trim()) { output.textContent = '请先输入 C 代码。'; return; }
    if (new TextEncoder().encode(code).length > 128 * 1024 || new TextEncoder().encode(stdin).length > 128 * 1024) { output.textContent = '代码或自定义输入不能超过 128 KiB。'; return; }
    const buttons = box.querySelectorAll('button'); buttons.forEach(b => b.disabled = true);
    const status = text => { if (box.isConnected) output.textContent = text; };
    try {
      const bytes = await compile(code, status);
      if (!box.isConnected) return;
      if (!submit) {
        status('正在运行…'); const r = await run(bytes, stdin);
        status(r.ok ? `退出码：${r.exitCode}\n标准输出：\n${r.stdout || '（无输出）'}${r.stderr ? '\n标准错误：\n' + r.stderr : ''}` : '运行失败：' + r.message);
      } else {
        const cases = (window.CPROG_CASES || {})[item.no] || [];
        if (!cases.length) {
          const r = await run(bytes, stdin);
          status((r.ok ? `运行输出：\n${r.stdout || '（无输出）'}` : '运行失败：' + r.message) + '\n\n本题数组由你自行初始化，无法推断预期值；请根据自己的数组检查主对角线并自评。');
          return;
        }
        for (let i = 0; i < cases.length; i++) {
          status(`正在运行测试 ${i + 1}/${cases.length}…`);
          const t = cases[i], r = await run(bytes, t.input);
          if (!box.isConnected) return;
          if (!r.ok || r.exitCode !== 0 || normalize(r.stdout) !== normalize(t.expected)) {
            status(`测试 ${i + 1}/${cases.length} 未匹配参考约定。\n输入：\n${excerpt(t.input) || '（无）'}\n预期输出：\n${excerpt(t.expected)}\n实际输出：\n${r.ok ? excerpt(r.stdout || '（无输出）') : r.message}${r.ok && r.exitCode !== 0 ? '\n退出码：' + r.exitCode : ''}${r.ok && r.stderr ? '\n标准错误：\n' + excerpt(r.stderr) : ''}\n\n题目未规定的格式或不同合法解法可能造成不匹配，请结合题意自评。`);
            return;
          }
        }
        status(`通过 ${cases.length}/${cases.length} 个输出测试。测试不能证明算法、函数、递归或结构体等题目要求，请继续查看代码并自评。`);
      }
    } catch (e) { status(String(e.message || e)); }
    finally { if (box.isConnected) buttons.forEach(b => b.disabled = false); }
  }
  window.CPROG_JUDGE = { bind(item) {
    const box = document.getElementById('cprog-judge'); if (!box) return;
    box.querySelector('[data-run]').onclick = () => execute(false, item, box);
    box.querySelector('[data-submit]').onclick = () => execute(true, item, box);
  }};
})();
