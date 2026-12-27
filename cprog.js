/* C 程序设计大题练习：原题先展示、多行代码草稿、AI 参考解答自评、错题复练。
   进度沿用 state.courses.c.e（大题自评记录），草稿存 state.courses.c.cprog，会话存 cprogSession。 */
(function () {
  'use strict';

  const CPROG = {
    autoTimer: null,
    dirtySince: 0,
    editId: null,
    editText: '',
    scrollKey: null,

    items() { return Array.isArray(window.ESSAYS_C) ? window.ESSAYS_C : []; },
    item(id) { return this.items().find(x => x.id === id) || null; },
    cs() { return state.courses.c; },
    drafts() {
      const cs = this.cs();
      if (!cs.cprog || typeof cs.cprog !== 'object' || Array.isArray(cs.cprog)) cs.cprog = {};
      return cs.cprog;
    },
    session() {
      const s = this.cs().cprogSession;
      return s && typeof s === 'object' && !Array.isArray(s) ? s : null;
    },
    activeSession() {
      const s = this.session();
      if (!s || !Array.isArray(s.ids) || !s.ids.length || s.done) return null;
      const idx = Number(s.idx) || 0;
      if (idx < 0 || idx >= s.ids.length || !this.item(s.ids[idx])) return null;
      return s;
    },
    wrongItems() {
      const e = this.cs().e || {};
      return this.items().filter(it => wrongCount(e[it.id]) > 0)
        .sort((a, b) => wrongCount(e[b.id]) - wrongCount(e[a.id]) || a.no - b.no);
    },

    pad(n) { return String(n).padStart(2, '0'); },
    clock(ts) {
      const d = new Date(ts || Date.now());
      return `${this.pad(d.getHours())}:${this.pad(d.getMinutes())}:${this.pad(d.getSeconds())}`;
    },
    stamp(ts) {
      if (!ts) return '';
      const d = new Date(ts);
      return `${d.getMonth() + 1}月${d.getDate()}日 ${this.pad(d.getHours())}:${this.pad(d.getMinutes())}`;
    },
    currentDraftText(id) {
      const d = this.drafts()[id];
      return d && typeof d.text === 'string' ? d.text : '';
    },

    writeSession(s) {
      const prev = this.session()?.at || 0;
      s.at = Math.max(Date.now(), prev + 1);
      this.cs().cprogSession = s;
      save();
    },

    // ---------- 首页独立入口 ----------
    homeStatus(it, rec, draft) {
      if (rec && (rec.seen || rec.r || rec.w)) {
        const wc = wrongCount(rec);
        if (wc > 0) return { cls: 'chip-no', label: `错 ${wc} 次` };
        if (rec.last === 'r') return { cls: 'chip-ok', label: '已掌握' };
        if (rec.last === 'w') return { cls: 'chip-miss', label: '已自评' };
        return { cls: 'chip-ok', label: '已自评' };
      }
      if (draft && typeof draft.text === 'string' && draft.text.trim()) return { cls: 'chip-topic', label: '有草稿' };
      return { cls: 'chip-miss', label: '未练' };
    },

    renderHome() {
      const el = document.getElementById('cprog-home');
      if (!el) return;
      if (state.ui.cur !== 'c') { el.classList.add('hidden'); return; }
      const items = this.items();
      if (!items.length) { el.classList.add('hidden'); el.innerHTML = ''; return; }
      const cs = this.cs();
      const e = cs.e || {};
      const drafts = cs.cprog || {};
      let done = 0, mastered = 0, wrong = 0, draftN = 0;
      items.forEach(it => {
        const rec = e[it.id];
        if (rec && (rec.seen || rec.r || rec.w)) done++;
        if (rec && rec.last === 'r' && wrongCount(rec) === 0) mastered++;
        if (rec && wrongCount(rec) > 0) wrong++;
        const d = drafts[it.id];
        if (d && typeof d.text === 'string' && d.text.trim()) draftN++;
      });
      const sess = this.activeSession();
      const idx = sess ? (Number(sess.idx) || 0) : 0;
      const sessLabel = sess ? (sess.mode === 'wrong' ? '错题复练' : sess.mode === 'one' ? '单题练习' : '逐题练习') : '';
      let actions = '';
      if (sess) {
        actions += `<button type="button" class="btn btn-primary" id="cprog-continue" onclick="CPROG.openSession()">继续练习</button>`;
        actions += `<button type="button" class="btn" id="cprog-start-seq" onclick="CPROG.startSeq()">从头练</button>`;
      } else {
        actions += `<button type="button" class="btn btn-primary" id="cprog-start-seq" onclick="CPROG.startSeq()">开始练习</button>`;
      }
      if (sess) actions += `<span class="cprog-session">${sessLabel} · 第 ${idx + 1} / ${sess.ids.length} 题</span>`;
      if (wrong > 0) {
        actions += `<button type="button" class="btn${sess ? '' : ' btn-primary'}" id="cprog-start-wrong" onclick="CPROG.startWrong()">错题复练（${wrong} 题）</button>`;
      }
      const list = items.map(it => {
        const st = this.homeStatus(it, e[it.id], drafts[it.id]);
        return `<button type="button" class="cprog-item" data-id="${it.id}" onclick="CPROG.startOne('${it.id}')" title="第 ${it.no} 题：${esc(it.stem)}">
          <span class="cprog-no">${this.pad(it.no)}</span>
          <span class="cprog-item-name">${esc(it.short)}</span>
          <span class="cprog-item-status"><span class="chip ${st.cls}">${st.label}</span>${drafts[it.id] && typeof drafts[it.id].text === 'string' && drafts[it.id].text.trim() && st.label !== '有草稿' ? '<span class="chip chip-topic">有草稿</span>' : ''}</span>
        </button>`;
      }).join('');
      el.innerHTML = `<div class="cprog-panel" id="cprog-panel">
        <div class="cprog-head">
          <h3>⌨️ C 程序设计大题（${items.length} 题）</h3>
          <span class="cprog-badge">AI 参考解答 · 非教师答案</span>
        </div>
        <div class="cprog-sub">原题来自老师复习题；参考代码由 AI 编写并编译测试，仅供自评，未经老师核验。</div>
        <div class="cprog-stat">已自评 <b>${done}</b> / ${items.length} 题 · 已掌握 <b>${mastered}</b> 题 · 错题 <b>${wrong}</b> 题 · 有草稿 <b>${draftN}</b> 题</div>
        <div class="cprog-actions">${actions}</div>
        <details class="cprog-picker" id="cprog-picker" onkeydown="if(event.key==='Escape'){this.open=false;this.querySelector('summary').focus();event.preventDefault()}">
          <summary class="btn">选题 <span aria-hidden="true">▾</span></summary>
          <div class="cprog-list-label">点击题目开始单题练习，按 Esc 可收起</div>
          <div class="cprog-list">${list}</div>
        </details>
      </div>`;
      el.classList.remove('hidden');
    },

    // ---------- 会话开始 ----------
    startSeq() {
      if (state.ui.cur !== 'c') return;
      const ids = this.items().map(x => x.id);
      if (!ids.length) return;
      this.writeSession({ ids, idx: 0, mode: 'seq', results: {}, revealed: {}, done: false });
      show('quiz');
      this.render();
    },
    startOne(id) {
      if (state.ui.cur !== 'c' || !this.item(id)) return;
      this.writeSession({ ids: [id], idx: 0, mode: 'one', results: {}, revealed: {}, done: false });
      show('quiz');
      this.render();
    },
    startWrong() {
      if (state.ui.cur !== 'c') return;
      const wrong = this.wrongItems();
      if (!wrong.length) { alert('当前没有程序设计错题。'); return; }
      const ids = wrong.map(x => x.id);
      this.writeSession({ ids, idx: 0, mode: 'wrong', results: {}, revealed: {}, done: false });
      show('quiz');
      this.render();
    },
    openSession() {
      if (state.ui.cur !== 'c') return;
      if (!this.activeSession()) { this.startSeq(); return; }
      show('quiz');
      this.render();
    },

    // ---------- 草稿保存（不重渲染输入区） ----------
    setStatus(text, saved) {
      const el = document.getElementById('cprog-save-status');
      if (!el) return;
      el.textContent = text;
      el.classList.toggle('saved', !!saved);
    },
    onInput(value) {
      this.editText = value;
      this.setStatus('正在输入…草稿将自动保存', false);
      if (!this.dirtySince) this.dirtySince = Date.now();
      clearTimeout(this.autoTimer);
      const wait = Math.max(0, Math.min(400, 1200 - (Date.now() - this.dirtySince)));
      this.autoTimer = setTimeout(() => { this.autoTimer = null; this.flushDraft(); }, wait);
    },
    flushDraft(force) {
      clearTimeout(this.autoTimer);
      this.autoTimer = null;
      const id = this.editId;
      if (!id) return;
      const ta = document.getElementById('cprog-code');
      let text = this.editText;
      if (ta && document.getElementById('cprog-view')) text = ta.value;
      this.editText = text;
      const store = this.drafts();
      const prev = store[id];
      const prevText = prev && typeof prev.text === 'string' ? prev.text : '';
      const changed = prev ? prevText !== text : text !== '';
      this.dirtySince = 0;
      if (!changed) {
        if (force) this.setStatus('草稿已保存 ' + this.clock(Date.now()), true);
        return;
      }
      store[id] = { text, at: Math.max(Date.now(), (prev && prev.at) || 0) + 1 };
      this.setStatus('草稿已保存 ' + this.clock(Date.now()), true);
      save();
    },
    resetEditing() {
      clearTimeout(this.autoTimer);
      this.autoTimer = null;
      this.dirtySince = 0;
      this.editId = null;
      this.editText = '';
      this.scrollKey = null;
    },
    leave() {
      this.flushDraft();
      this.resetEditing();
    },

    // ---------- 答题页 ----------
    reveal() {
      if (state.ui.cur !== 'c') return;
      const s = this.session();
      if (!s || !Array.isArray(s.ids) || s.done) return;
      const id = s.ids[s.idx];
      const item = this.item(id);
      if (!item) return;
      this.flushDraft();
      s.revealed = s.revealed && typeof s.revealed === 'object' ? s.revealed : {};
      s.revealed[id] = true;
      this.writeSession(s);
      this.render();
    },
    next() {
      if (state.ui.cur !== 'c') return;
      const s = this.session();
      if (!s || !Array.isArray(s.ids) || !s.ids.length) { this.render(); return; }
      this.flushDraft();
      const idx = Number(s.idx) || 0;
      if (s.done || idx >= s.ids.length - 1) {
        s.idx = s.ids.length;
        s.done = true;
      } else {
        s.idx = idx + 1;
      }
      this.writeSession(s);
      this.render();
    },
    grade(ok) {
      if (state.ui.cur !== 'c') return;
      const s = this.session();
      if (!s || !Array.isArray(s.ids) || s.done) return;
      const id = s.ids[s.idx];
      const item = this.item(id);
      if (!item) return;
      if (!(s.revealed && s.revealed[id])) return;
      s.results = s.results && typeof s.results === 'object' ? s.results : {};
      if (s.results[id]) return;
      this.flushDraft();
      recordAnswer(item, ok, 'e');
      const rec = (this.cs().e || {})[item.id];
      if (ok && rec && wrongCount(rec) > 0) rec.clearedWrong = rec.w;
      s.results[id] = ok ? 'r' : 'w';
      this.writeSession(s);
      this.render();
    },

    render() {
      if (this.editId) this.flushDraft();
      const s = this.session();
      const valid = s && Array.isArray(s.ids) && s.ids.length && !s.done &&
        Number.isInteger(s.idx) && s.idx >= 0 && s.idx < s.ids.length && this.item(s.ids[s.idx]);
      if (!valid) { this.renderDone(s); return; }
      const item = this.item(s.ids[s.idx]);
      const cs = this.cs();
      const rec = (cs.e || {})[item.id];
      const draftRec = (cs.cprog || {})[item.id];
      const savedText = draftRec && typeof draftRec.text === 'string' ? draftRec.text : '';
      const results = s.results || {};
      const r = Object.values(results).filter(v => v === 'r').length;
      const w = Object.values(results).filter(v => v === 'w').length;
      const isRevealed = !!(s.revealed && s.revealed[item.id]);
      const graded = results[item.id];
      const idx = s.idx;
      const total = s.ids.length;
      const isLast = idx + 1 >= total;

      let title;
      if (s.mode === 'wrong') title = `错题复练 · 第 ${idx + 1} / ${total} 题 · 原题第 ${item.no} 题`;
      else if (s.mode === 'one') title = `程序设计单题练习 · 第 ${item.no} 题 / 共 ${this.items().length} 题`;
      else title = `C 程序设计逐题练习 · 第 ${idx + 1} / ${total} 题`;
      document.getElementById('quiz-title').textContent = title;
      document.getElementById('quiz-progress').style.width = (total ? Math.round(100 * idx / total) : 0) + '%';
      document.getElementById('quiz-score').textContent = `本次自评：掌握 ${r} · 没掌握 ${w}`;

      const modeChip = s.mode === 'wrong'
        ? '<span class="chip chip-no">错题复练</span>'
        : s.mode === 'one' ? '<span class="chip chip-topic">单题选练</span>' : '<span class="chip chip-blank">逐题练习</span>';
      let prevChip;
      if (rec && (rec.seen || rec.r || rec.w)) {
        const wc = wrongCount(rec);
        if (wc > 0) prevChip = `<span class="chip chip-no">错题本 · 错 ${wc} 次</span>`;
        else if (rec.last === 'r') prevChip = '<span class="chip chip-ok">上次自评：掌握了</span>';
        else if (rec.last === 'w') prevChip = '<span class="chip chip-miss">上次自评：没掌握</span>';
        else prevChip = '<span class="chip chip-miss">已自评</span>';
      } else {
        prevChip = '<span class="chip chip-miss">未自评</span>';
      }
      const meta = `<div class="q-meta"><span class="chip">${esc(CHAPTERS()[item.ch - 1])}</span><span class="chip chip-topic">${esc(item.topic)}</span>${modeChip}${prevChip}<span class="chip">原题第 ${item.no} 题</span></div>`;

      const statusText = savedText
        ? `已恢复上次草稿（${this.stamp(draftRec.at)}）`
        : '草稿会自动保存；切换题目或刷新后可恢复';
      const statusCls = savedText ? 'cprog-save-status saved' : 'cprog-save-status';

      let html = `<div class="cprog-view" id="cprog-view">
        ${meta}
        <div class="cprog-prompt-box">
          <div class="cprog-prompt-label">老师原题 · 先读题再写代码</div>
          <div class="cprog-prompt">${esc(item.stem)}</div>
          <div class="cprog-source">来源：${esc(item.source)}</div>
        </div>
        <div class="cprog-editor-label"><label for="cprog-code">我的代码（支持多行输入）</label><span>草稿自动保存，保存后本机/登录账号同步</span></div>
        <textarea id="cprog-code" class="cprog-code" spellcheck="false" autocapitalize="off" autocorrect="off" autocomplete="off" aria-label="我的代码" placeholder="在这里输入 C 代码或解题思路（支持多行）…">${esc(savedText)}</textarea>
        <div class="cprog-save-row">
          <span id="cprog-save-status" class="${statusCls}" role="status" aria-live="polite">${esc(statusText)}</span>
          <button type="button" class="btn btn-sm" id="cprog-save">保存草稿</button>
        </div>`;

      html += `<div id="cprog-judge" class="cprog-ref"><div class="cprog-editor-label"><b>本机编译与运行</b><span>代码不会上传；首次加载编译器约 28 MB</span></div><p>输入输出测试按参考解答的约定比较；格式、算法及结构要求请结合题意自行核对。第 8 题数组自行定义，需要自评。</p><label for="cprog-stdin">自定义输入（运行时使用）</label><textarea id="cprog-stdin" class="cprog-code" style="min-height:5em" spellcheck="false"></textarea><div class="cprog-actions"><button type="button" class="btn" data-run>运行代码</button><button type="button" class="btn btn-primary" data-submit>提交输出测试</button></div><pre role="status" aria-live="polite" style="white-space:pre-wrap;overflow-wrap:anywhere">运行前请先编写代码。</pre></div>`;
      if (!isRevealed) {
        html += `<div class="cprog-actions"><button type="button" class="btn btn-primary btn-block" id="cprog-reveal">查看参考解答（AI）</button></div>`;
      } else {
        html += `<div id="cprog-ref" class="cprog-ref essay-ans">
          <div class="cprog-ai-banner">⚠️ AI 参考解答（非教师答案，未经老师核验）</div>
          <div class="cprog-ai-sub">老师《C 语言期末复习题2026》未附参考答案；以下代码由 AI 编写，已逐题编译并运行测试，仅供自评对照。标注：${esc(item.answer_source)}</div>
          <pre><code>${esc(item.answer)}</code></pre>
          <div class="cprog-test-note">✅ 编译测试记录：${esc(item.test_note)}</div>
          <div class="cprog-ambiguity">📌 输出格式/题意假设：${esc(item.ambiguity)}</div>
        </div>`;
        if (graded) {
          const ok = graded === 'r';
          html += `<div class="cprog-feedback ${ok ? 'ok' : 'no'}" id="cprog-feedback" role="status">${ok ? '✓ 已自评：掌握了' : '✗ 已自评：没掌握（已记入错题本）'}<span class="cprog-feedback-sub">本次自评已保存，可点下方「${isLast ? '完成本轮' : '下一题'}」继续。</span></div>`;
        } else {
          html += `<div class="cprog-grade" id="cprog-grade">
            <div class="essay-grade-tip">对照参考解答自评（AI 参考解答，仅供核对，不代表老师评分标准）</div>
            <div class="finish-btns">
              <button type="button" class="btn btn-bad" id="cprog-no">✗ 没掌握</button>
              <button type="button" class="btn btn-ok" id="cprog-yes">✓ 掌握了</button>
            </div>
          </div>`;
        }
      }
      html += `<div class="cprog-next-row"><button type="button" class="btn ${isRevealed ? 'btn-primary' : ''} btn-block" id="cprog-next">${isLast ? '完成本轮 →' : '下一题 →'}</button></div></div>`;
      document.getElementById('quiz-body').innerHTML = html;

      const ta = document.getElementById('cprog-code');
      if (ta) {
        ta.value = savedText;
        this.editId = item.id;
        this.editText = ta.value;
        this.dirtySince = 0;
        ta.addEventListener('input', () => this.onInput(ta.value));
        ta.addEventListener('blur', () => this.flushDraft());
        document.getElementById('cprog-save').addEventListener('click', () => this.flushDraft(true));
      }
      const bind = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener('click', fn); };
      if (window.CPROG_JUDGE) window.CPROG_JUDGE.bind(item);
      bind('cprog-reveal', () => this.reveal());
      bind('cprog-next', () => this.next());
      bind('cprog-no', () => this.grade(false));
      bind('cprog-yes', () => this.grade(true));

      const scrollKey = `${s.mode}:${idx}:${item.id}`;
      if (this.scrollKey !== scrollKey) {
        this.scrollKey = scrollKey;
        document.getElementById('quiz-body').scrollIntoView({ block: 'start' });
      }
    },

    renderDone(s) {
      this.resetEditing();
      document.getElementById('quiz-progress').style.width = '100%';
      const ids = s && Array.isArray(s.ids) ? s.ids.filter(id => this.item(id)) : [];
      if (!ids.length) {
        document.getElementById('quiz-title').textContent = 'C 程序设计大题';
        document.getElementById('quiz-progress').style.width = '0%';
        document.getElementById('quiz-score').textContent = '';
        document.getElementById('quiz-body').innerHTML = `<div class="finish-box">
          <div class="finish-emoji">⌨️</div>
          <div class="finish-title">还没有进行中的练习</div>
          <div class="finish-line">从 C 语言首页进入「C 程序设计大题」，可按题选练或逐题练习。</div>
          <div class="finish-btns"><button class="btn btn-primary" onclick="CPROG.startSeq()">开始逐题练习</button><button class="btn" onclick="show('home')">返回 C 首页</button></div>
        </div>`;
        return;
      }
      const n = ids.length;
      const results = s.results || {};
      const r = Object.values(results).filter(v => v === 'r').length;
      const w = Object.values(results).filter(v => v === 'w').length;
      const skipped = Math.max(0, n - r - w);
      const wrongNow = this.wrongItems().length;
      const title = s.mode === 'wrong' ? '错题复练完成' : s.mode === 'one' ? '单题练习完成' : '逐题练习完成';
      document.getElementById('quiz-title').textContent = title;
      document.getElementById('quiz-score').textContent = `本次自评：掌握 ${r} · 没掌握 ${w}`;
      let btns = '';
      if (s.mode === 'one' && s.ids[0] && this.item(s.ids[0])) {
        const oneId = this.item(s.ids[0]).id;
        btns += `<button class="btn btn-primary" id="cprog-finish-again" onclick="CPROG.startOne('${oneId}')">再练这题</button>`;
        if (wrongNow > 0) btns += `<button class="btn" onclick="CPROG.startWrong()">错题复练（${wrongNow} 题）</button>`;
      } else if (wrongNow > 0) {
        btns += `<button class="btn btn-primary" id="cprog-finish-wrong" onclick="CPROG.startWrong()">错题复练（${wrongNow} 题）</button>`;
        btns += `<button class="btn" id="cprog-finish-seq" onclick="CPROG.startSeq()">重新逐题练习</button>`;
      } else {
        btns += `<button class="btn btn-primary" id="cprog-finish-seq" onclick="CPROG.startSeq()">重新逐题练习</button>`;
      }
      btns += `<button class="btn" onclick="show('wrong')">查看错题本</button><button class="btn" id="cprog-finish-home" onclick="show('home')">返回 C 首页</button>`;
      let tip;
      if (w > 0) tip = `💡 没掌握的 <b>${w}</b> 题已记入错题本；可点击「错题复练」再练一遍，之后自评掌握会自动移出错题本。`;
      else if (r > 0) tip = '✅ 本轮已自评的题都掌握了；还可以继续按题选练或错题复练。';
      else tip = '💡 本轮尚未自评；可在 C 首页按题选练，或重新逐题练习。';
      document.getElementById('quiz-body').innerHTML = `<div class="finish-box" id="cprog-finish">
        <div class="finish-emoji">🎉</div>
        <div class="finish-title">本轮程序设计练习完成</div>
        <div class="finish-line">共 <b>${n}</b> 题 · 已自评 <b>${r + w}</b> 题 · 掌握 <b>${r}</b> · 没掌握 <b>${w}</b>${skipped ? ` · 未自评 <b>${skipped}</b>` : ''}</div>
        <div class="finish-tip">${tip}</div>
        <div class="finish-btns">${btns}</div>
      </div>`;
    }
  };

  window.CPROG = CPROG;

  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') CPROG.flushDraft();
    });
  }
  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('pagehide', () => CPROG.flushDraft());
  }
})();
