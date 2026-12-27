/* C 自动判题 · 运行 Worker
   - 每个测试点/每次「运行」都由主线程新建一个本 Worker，只执行一个已编译的 wasm32-wasi 程序；
   - 运行环境只有内存文件系统（/ 与 /tmp）和 stdin/stdout/stderr，没有网络、真实文件、账号或存储访问；
   - 输出超过 maxOutputBytes 时由 WASI 宿主抛 OutputLimitError；内存上限由 wasm 模块的 memory 声明限制；
   - 死循环/超时由主线程直接 terminate() 本 Worker（约 2 秒），不会阻塞页面。 */
'use strict';

importScripts('wasm-c/cprog-exec.global.js');

function makeStdin(input) {
  if (input == null || input.length === 0) return function () { return null; };
  var sent = false;
  return function () {
    if (sent) return null;
    sent = true;
    return input;
  };
}

function classify(err) {
  var name = String((err && err.name) || '');
  var message = String((err && err.message) || err || '未知错误');
  if (name === 'OutputLimitError' || /output exceeded/i.test(message)) {
    return { kind: 'output_limit', message: message };
  }
  if (name === 'RangeError' && /call stack/i.test(message)) {
    return { kind: 'runtime_error', message: '调用栈溢出（递归过深或栈空间不足）：' + message };
  }
  if (name === 'RuntimeConfigurationError' || /memory declaration exceeds|memory limit/i.test(message)) {
    return { kind: 'memory_limit', message: message };
  }
  if (name === 'WebAssembly.RuntimeError' || /unreachable|out of bounds|abort|stack/i.test(message)) {
    return { kind: 'runtime_error', message: '运行时异常（如数组越界、空指针、abort 或栈溢出）：' + message };
  }
  return { kind: 'runtime_error', message: message };
}

self.onmessage = async function (event) {
  var msg = event.data || {};
  var started = performance.now();
  try {
    var artifact = {
      bytes: new Uint8Array(msg.bytes),
      target: 'wasm32-wasi',
      format: 'wasi-core-wasm',
      fileName: msg.fileName || 'main.wasm'
    };
    var result = await self.cprogExec.executeBrowserClangArtifact(artifact, {
      stdin: makeStdin(msg.stdin == null ? '' : String(msg.stdin)),
      captureOutput: true,
      maxOutputBytes: msg.maxOutputBytes,
      maxWasmMemoryBytes: msg.maxWasmMemoryBytes,
      programName: 'main.wasm'
    });
    self.postMessage({
      id: msg.id,
      ok: true,
      exitCode: result.exitCode,
      stdout: result.stdout,
      stderr: result.stderr,
      runMs: Math.round(performance.now() - started)
    });
  } catch (err) {
    var info = classify(err);
    self.postMessage({
      id: msg.id,
      ok: false,
      kind: info.kind,
      message: info.message,
      runMs: Math.round(performance.now() - started)
    });
  }
};
