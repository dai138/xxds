# wasm-c · 浏览器本地 C 编译判题工具链（随站静态托管）

本目录是综合刷题系统「C 程序设计大题自动判题」使用的浏览器本地编译工具链，全部为静态文件，
不需要服务端、不需要 COOP/COEP 跨源隔离，可直接放在 GitHub Pages 的任意子路径下按需加载。
页面初次打开不会加载这里的任何文件；只有学生点击「运行」或「提交自动判题」时才会加载。

## 来源与许可

- 编译器与运行资产：`@live-codes/clang-wasm@0.3.0`（MIT，版权归 the clang-wasm authors）
  - `clang-wasm-toolchain.global.js`：该包发布的原样 IIFE 构建（`dist/clang-wasm-toolchain.global.js`）
  - `runtime-manifest.v1.json`、`bin/clang.wasm.gz`、`bin/lld.wasm.gz`、`bin/memfs.wasm.gz`、`bin/sysroot.tar.gz`：该包 `assets/` 原样文件（未使用其 Objective-C 资产）
- 编译器主体：`@wasm-idle/llvm-core@1.8.0`（MIT AND Apache-2.0 WITH LLVM-exception）
  - Clang 22.1.8 与 wasm-ld（LLVM，Apache-2.0 WITH LLVM-exception），目标 `wasm32-wasi`（WASI preview 1）
  - 系统头与库来自 wasi-libc / libc++（Apache-2.0 WITH LLVM-exception、Apache-2.0、MIT、BSD、CC0 等，详见 `THIRD-PARTY-NOTICES.md`）
- WASI 宿主：`@bjorn3/browser_wasi_shim@0.4.2`（MIT OR Apache-2.0）
- 日志解压：`fflate`（MIT）
- 以上均为宽松许可（无 GPL/LGPL 义务）；许可与第三方声明原文见 `licenses/` 与 `THIRD-PARTY-NOTICES.md`。

## cprog-exec.global.js 的生成方式

`cprog-exec.global.js` 是从 `@wasm-idle/llvm-core@1.8.0` 的 `executeBrowserClangArtifact`
（`dist/clang/src/browser-execution.js` 入口）用 esbuild 0.25.0 打成的 37 KB 经典 Worker IIFE，
只暴露 `self.cprogExec.executeBrowserClangArtifact`，不包含 Clang 编译器资产，
供 `cprog-run-worker.js` 在独立 Worker 中执行编译产物（内存文件系统 + WASI preview 1，无网络/真实文件权限）。
重新生成等价于：

```js
// entry.js
import { executeBrowserClangArtifact } from '@wasm-idle/llvm-core/clang';
export { executeBrowserClangArtifact };
// esbuild entry.js --bundle --format=iife --global-name=cprogExec --minify --target=es2020 --outfile=cprog-exec.global.js
```

## 文件校验（SHA-256）

```
dfc2459e4e99d2b3e57485c68a129b4ebb1e7e24c0f8d15a070e114a029831f5  clang-wasm-toolchain.global.js
32ba32801b7d43b987d8f4d319fcf938307e020e4bbe8d2c2be31a01b9c5302b  cprog-exec.global.js
1420808d0391ff2d8a2fdf2a9f6bbce8f728e06b1ed1651029ed80b226101444  runtime-manifest.v1.json
b1174438d9a67b7ff11e623541b9a0572c024a9e798084b9b021dd9da2da0874  bin/clang.wasm.gz
f842a9b5df3c6d326f0260bfd313c11c2e22bc8b8ae0387deede9a4af55779cd  bin/lld.wasm.gz
cbca9e27ceafbca840603a39fc71e4f83bfb085237c8eab84fd0401ac76806c7  bin/memfs.wasm.gz
195e8083bace1baf86014f134a210db354cd77825988eaac7d262161cf496c4f  bin/sysroot.tar.gz
```

## 运行隔离约定

- 编译在 `cprog-compile-worker.js` 中完成，只把 wasm 字节交给主线程；主线程不把账号、同步数据或页面存储传给 Worker。
- 执行在 `cprog-run-worker.js` 中完成，每个测试点新建 Worker，只注入 WASI 的 stdin/stdout/stderr 与内存文件系统；
  C 代码只能调用 WASI preview 1，没有 fetch/XHR/WebSocket、没有 IndexedDB/localStorage、没有真实磁盘与账号权限。
- 主线程对单次执行计时：超过 2 秒直接 `terminate()` Worker；输出上限 64 KiB（WASI 宿主计数并抛错）；
  编译后验证并修改 wasm 唯一的 memory 声明，设置最大值为 64 MiB；执行前再次校验 memory 上限。
- 判题全部在浏览器本地完成，不调用任何判题 API、不向服务器上传代码。
