/* C 自动判题 · 编译 Worker
   - 按需加载 wasm-c/ 下的本地 Clang 22（wasm32-wasi），把学生代码编译链接成 wasm 字节；
   - 只编译，不执行；用户程序在独立的 cprog-run-worker.js 中运行；
   - 主线程在加载/编译超时时会直接 terminate() 本 Worker。 */
'use strict';

importScripts('wasm-c/clang-wasm-toolchain.global.js');

var toolchain = null;
var toolchainPromise = null;
var busy = false;

function post(msg) {
  self.postMessage(msg);
}

function ensureToolchain(baseUrl) {
  if (toolchain) return Promise.resolve(toolchain);
  if (!toolchainPromise) {
    var lib = self.clangWasmToolchain;
    toolchainPromise = lib.createToolchain({
      baseUrl: baseUrl,
      maxAssetBytes: 128 * 1024 * 1024,
      onProgress: function (value) {
        var p = Number(value);
        post({ type: 'loading', progress: Number.isFinite(p) ? p : 0 });
      }
    }).then(function (tc) {
      toolchain = tc;
      post({ type: 'ready' });
      return tc;
    }).catch(function (err) {
      toolchainPromise = null;
      throw err;
    });
  }
  return toolchainPromise;
}

// The toolchain links without a memory maximum. Add one to the single defined
// wasm32 memory before the artifact leaves this worker; execution independently
// validates the bound. Reject unexpected memory formats rather than guessing.
function boundMemory(bytes, maxBytes) {
  var a = new Uint8Array(bytes), pos = 8, limitPages = Math.floor(maxBytes / 65536);
  function read() { var value = 0, shift = 0, b; do { if (pos >= a.length || shift > 28) throw Error('无效的 WASM 内存声明'); b = a[pos++]; value += (b & 127) * Math.pow(2, shift); shift += 7; } while (b & 128); return value; }
  function enc(n) { var out = []; do { var b = n % 128; n = Math.floor(n / 128); out.push(b | (n ? 128 : 0)); } while (n); return out; }
  while (pos < a.length) {
    var section = pos, id = a[pos++], length = read(), start = pos, end = start + length;
    if (end > a.length) throw Error('WASM 段长度无效');
    if (id === 5) {
      var count = read(), flags = read(), min = read(), oldMax = flags === 1 ? read() : limitPages;
      if (count !== 1 || (flags !== 0 && flags !== 1) || pos !== end || min > limitPages || oldMax < min) throw Error('程序内存声明不受支持或超过 64 MiB');
      var body = [1, 1].concat(enc(min), enc(Math.min(oldMax, limitPages)));
      var header = [5].concat(enc(body.length));
      var out = new Uint8Array(section + header.length + body.length + a.length - end);
      out.set(a.subarray(0, section)); out.set(header, section); out.set(body, section + header.length); out.set(a.subarray(end), section + header.length + body.length);
      return out;
    }
    pos = end;
  }
  throw Error('程序缺少可限制的 WASM 内存');
}

self.onmessage = async function (event) {
  var msg = event.data || {};
  if (msg.type !== 'compile') return;
  var id = msg.id;
  try {
    post({ type: 'starting', id: id });
    var tc = await ensureToolchain(msg.baseUrl);
    if (busy) {
      post({ type: 'failed', id: id, errors: ['编译器正忙，请稍后重试。'] });
      return;
    }
    busy = true;
    try {
      post({ type: 'compiling', id: id });
      var lib = self.clangWasmToolchain;
      var compileArgs = ['-std=' + String(msg.std || 'gnu11')].concat(lib.CLANG_DRIVER_DEFAULT_ARGS || []);
      if (Array.isArray(msg.compileArgs)) compileArgs = compileArgs.concat(msg.compileArgs);
      var started = performance.now();
      var compiled = await tc.lock(function () {
        return tc.captureCompilerOutput(function () {
          return tc.runtime.compileArtifact(String(msg.code || ''), {
            language: 'C',
            fileName: 'main.c',
            compileArgs: compileArgs,
            maxWasmMemoryBytes: msg.maxWasmMemoryBytes
          });
        });
      });
      var compileMs = Math.round(performance.now() - started);
      if (compiled.error || !compiled.result) {
        var errors = lib.compilerDiagnostics(compiled.raw || '');
        if (!errors.length) {
          errors = [String((compiled.error && compiled.error.message) || compiled.error || '编译失败。')];
        }
        post({ type: 'failed', id: id, errors: errors, compileMs: compileMs });
        return;
      }
      var bytes = boundMemory(compiled.result.bytes, msg.maxWasmMemoryBytes || 64 * 1024 * 1024);
      post({
        type: 'compiled',
        id: id,
        bytes: bytes,
        fileName: compiled.result.fileName || 'main.wasm',
        compileMs: compileMs
      }, [bytes.buffer]);
    } finally {
      busy = false;
    }
  } catch (err) {
    post({
      type: 'failed',
      id: id,
      errors: [String((err && err.message) || err || '编译环境加载失败。')],
      fatal: !toolchain
    });
  }
};
