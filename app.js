/* ============================================================
 * 综合刷题系统：线性代数 + 数据库原理及应用 + 马克思主义基本原理 + C语言
 * 功能：选课切换、按部分/顺序/随机练习、错题记忆与强化、知识点加权、
 *       逐选项解析、大题自评、模拟考试（随机20题·限时30分钟）、
 *       统计与进度导出、Supabase 账号云同步（各科进度统一存档）
 * 数据保存在浏览器 localStorage；登录后同步到云端 hub_progress 表
 * ============================================================ */
'use strict';

// ---------------- 课程注册表 ----------------
const COURSES = {
  la: {
    key: 'la', name: '线性代数', emoji: '📐',
    title: '线性代数 · 智能刷题系统',
    sub: '错题记忆 · 知识点加权强化',
    chapters: [
      '第一部分 矩阵与行列式基础',
      '第二部分 逆矩阵与初等变换',
      '第三部分 分块矩阵与线性方程组',
      '第四部分 向量乘法与综合应用',
      '第五部分 相似矩阵与二次型',
    ],
    bank: () => window.BANK_LA, essays: () => window.ESSAYS_LA,
    tip: '答错时立即显示正确答案和每个选项的解析；错题自动记入错题本，并按"错题 + 知识点"双重加权提高后续出现频率。📝 模拟考试：从单选题中随机抽 20 题、限时 30 分钟倒计时，时间一到自动交卷。✍️ 填空题：大小写、首尾空格不影响判分。矩阵写法约定：[1 0; 2 3] 表示第 1 行为 1、0，第 2 行为 2、3（分号分隔行）。',
  },
  db: {
    key: 'db', name: '数据库原理及应用', emoji: '🗄️',
    title: '数据库原理及应用 · 智能刷题系统',
    sub: '错题记忆 · 知识点加权强化',
    chapters: [
      '第1章 数据库系统概述', '第2章 关系数据库', '第3章 SQL基本概念和MySQL简介',
      '第4章 数据库的创建和管理', '第5章 数据表的管理和表中数据操纵', '第6章 数据表中的数据查询',
      '第7章 视图和索引', '第8章 数据库安全性管理', '第9章 数据库并发控制与封锁',
      '第10章 数据库备份还原和日志管理', '第11章 数据库设计概述及需求分析', '第12章 关系模式的规范化理论',
      '第13章 数据库概念结构设计和逻辑结构设计', '第14章 数据库物理结构设计、实施和运行维护',
      '第15章 存储过程与函数', '第16章 触发器和事件',
    ],
    bank: () => window.BANK_DB, essays: () => window.ESSAYS_DB,
    tip: '⚠️ 本次期末不考选填，共 12 道大题：案例分析 7 题(44%) + 数据库设计 3 题(40%) + 编程 2 题(16%)。客观题仅作概念速查；复习核心是 ✍️ 大题自评：已按老师群发考纲补齐 31 道——例9-5封锁案例、并发不一致与封锁协议、码与完整性、模式分解、关系代数原理、ER图转换、三级模式案例分析、SQL 设计题、存储过程/函数/触发器编程题，先做后对照参考答案自评。',
  },
  my: {
    key: 'my', name: '马克思主义基本原理', emoji: '📕',
    title: '马克思主义基本原理 · 智能刷题系统',
    sub: '错题记忆 · 知识点加权强化',
    chapters: [
      '导论',
      '第一章 世界的物质性及发展规律',
      '第二章 实践与认识及其发展规律',
      '第三章 人类社会及其发展规律',
      '第四章 资本主义的本质及规律',
      '第五章 资本主义的发展及其趋势',
      '第六章 社会主义的发展及其规律',
      '第七章 共产主义崇高理想及其最终实现',
      '综合（判断 · 简答 · 材料分析）',
    ],
    bank: () => window.BANK_MY, essays: () => window.ESSAYS_MY,
    tip: '答错时立即显示正确答案和每个选项的解析；错题自动记入错题本，并按"错题 + 知识点"双重加权提高后续出现频率。📝 模拟考试：从单选题中随机抽 20 题、限时 30 分钟倒计时。✍️ 大题自评：19 道简答题 + 2 道材料分析题，附 AI 编写的要点式参考答案（原理阐述 + 结合材料 + 联系自身）。',
  },
  c: {
    key: 'c', name: 'C语言', emoji: '💻',
    title: 'C语言 · 智能刷题系统', sub: '程序阅读 · 程序填空 · 程序改错',
    chapters: ['前4章', '循环结构', '数组', '函数'],
    bank: () => window.BANK_C, essays: () => [], examType: 'blank',
    tip: '按顺序逐空填写，改错题按题意输入改正后的整行代码。区分大小写，使用英文标点。答案按常见写法匹配，部分等价写法可能未收录。多空全对才算答对该题。',
  },
};
const COURSE_ORDER = Object.keys(COURSES);
const LS_KEY = 'quizhub_state_v2';

function courseDefault() {
  return { q: {}, e: {}, t: {}, examHist: [], settings: { mode: 'adaptive', chapter: 0, count: 10 } };
}
function defaultState() {
  return { v: 2, courses: { la: courseDefault(), db: courseDefault(), my: courseDefault(), c: courseDefault() }, ui: { cur: 'la' } };
}
function normalizeCourse(s) {
  s.q = s.q || {}; s.e = s.e || {}; s.t = s.t || {};
  s.examHist = s.examHist || [];
  s.settings = s.settings || { mode: 'adaptive', chapter: 0, count: 10 };
  return s;
}
function normalizeState(s) {
  s = s || {};
  s.courses = s.courses || {};
  COURSE_ORDER.forEach(k => { s.courses[k] = normalizeCourse(s.courses[k] || {}); });
  s.ui = s.ui || {}; s.ui.cur = COURSE_ORDER.includes(s.ui.cur) ? s.ui.cur : 'la';
  return s;
}

// 从旧版两个网站迁移本机进度（只合并，不清除旧数据）
function migrateLegacyLocal() {
  try {
    const oldLa = JSON.parse(localStorage.getItem('laquiz_state_v1'));
    if (oldLa && oldLa.q) {
      state.courses.la = mergeCourse(state.courses.la, {
        q: oldLa.q || {}, e: oldLa.e || {}, t: oldLa.t || {},
        examHist: oldLa.examHist || [], settings: oldLa.settings || state.courses.la.settings,
      });
      state.migrated = true;
    }
  } catch (e) {}
  try {
    const oldDb = JSON.parse(localStorage.getItem('dbquiz_state_v1'));
    if (oldDb && oldDb.q) {
      state.courses.db = mergeCourse(state.courses.db, {
        q: oldDb.q || {}, e: oldDb.e || {}, t: oldDb.t || {},
        examHist: [], settings: oldDb.settings || state.courses.db.settings,
      });
      state.migrated = true;
    }
  } catch (e) {}
  if (state.migrated) {
    state.updatedAt = Date.now();
    localStorage.setItem(LS_KEY, JSON.stringify(state));
  }
}

const hadState = !!localStorage.getItem(LS_KEY);
let state;
try {
  state = JSON.parse(localStorage.getItem(LS_KEY)) || defaultState();
  state = normalizeState(state);
} catch (e) { state = defaultState(); }
if (!hadState) {
  // 首次使用新站点时尝试从旧版两个网站迁移本机进度
  migrateLegacyLocal();
}
function save() {
  state.updatedAt = Date.now();
  localStorage.setItem(LS_KEY, JSON.stringify(state));
  scheduleSync();
}

// ---------------- 当前课程访问器 ----------------
function curCourse() { return COURSES[state.ui.cur]; }
function curState() { return state.courses[state.ui.cur]; }
function BANK() { return curCourse().bank(); }
function ESSAYS() { return curCourse().essays(); }
function CHAPTERS() { return curCourse().chapters; }

// ---------------- 状态与加权 ----------------
const topicKey = q => q.ch + '|' + q.topic;

function topicW(q) {          // 知识点错题加权：错得多 → 该知识点下所有题权重升高
  const t = curState().t[topicKey(q)] || { r: 0, w: 0 };
  return Math.max(0, Math.min(4, t.w - t.r * 0.5));
}
function questionWeight(q, id) {
  const s = (id === undefined ? curState().q[q.id] : id) || {};
  let w = 1;
  if (s.seen === undefined) w += 3;      // 新题优先出现
  if (s.last === 'w') w += 4;            // 上次错了 → 本次马上再考
  w += 3 * Math.min(s.w || 0, 5);        // 累计错得越多权重越高
  w += 2 * topicW(q);                    // 知识点加权
  return w;
}

// ---------------- 通用组件 ----------------
const $ = sel => document.querySelector(sel);
const $$ = sel => Array.from(document.querySelectorAll(sel));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function questionStem(q) {
  if (!/^c-[1-4]-[0-9]+$/.test(q.id)) return fmt(q.stem);
  const url = 'assets/c/' + q.id + '.webp';
  return `<small>${esc(q.stem)} · 点击放大</small><a href="${url}" target="_blank" rel="noopener"><img style="display:block;max-width:100%;margin:8px auto" src="${url}" alt="${esc(q.stem)}，点击查看原图"></a><small>答案与解析由 AI 提供，仅供参考</small>`;
}
const fmt = s => esc(s).replace(/\n/g, '<br>');
function fmtTime(s) {
  s = Math.max(0, Math.floor(s));
  const m = Math.floor(s / 60), ss = s % 60;
  return (m < 10 ? '0' + m : m) + ':' + (ss < 10 ? '0' + ss : ss);
}

function chapterOptions(selEl, chosen) {
  selEl.innerHTML = '';
  const all = document.createElement('option');
  all.value = 0; all.textContent = '全部部分';
  selEl.appendChild(all);
  const existing = new Set(BANK().map(q => q.ch));
  CHAPTERS().forEach((name, i) => {
    if (!existing.has(i + 1)) return;   // 只列出题库中实际存在的章节
    const o = document.createElement('option');
    o.value = i + 1; o.textContent = name + ' ' + chapterAcc(i + 1);
    selEl.appendChild(o);
  });
  selEl.value = chosen || 0;
}
function chapterAcc(ch) {
  let r = 0, w = 0;
  BANK().filter(q => q.ch === ch).forEach(q => {
    const s = curState().q[q.id];
    if (s) { r += s.r; w += s.w; }
  });
  if (r + w === 0) return '';
  return `（对${r}/错${w} ${Math.round(100 * r / (r + w))}%）`;
}
function topicAcc(key) {
  const t = curState().t[key] || { r: 0, w: 0 };
  if (t.r + t.w === 0) return null;
  return Math.round(100 * t.r / (t.r + t.w));
}

// ---------------- 页面切换 ----------------
function show(page) {
  if (exam.running && page !== 'exam') {
    if (!confirm('模拟考试正在进行中，离开将终止本次考试（不计成绩），确定离开？')) return;
    exam.abort();
  }
  $$('.page').forEach(p => p.classList.add('hidden'));
  $('#page-' + page).classList.remove('hidden');
  $$('nav button').forEach(b => b.classList.toggle('active', b.dataset.page === page));
  if (page === 'courses') renderCourses();
  if (page === 'home') renderHome();
  if (page === 'wrong') renderWrong();
  if (page === 'stats') renderStats();
}

// ---------------- 选课 ----------------
function selectCourse(key) {
  state.ui.cur = key;
  save();
  updateHeader();
  chapterOptions($('#chapter-select'), curState().settings.chapter);
  $('#count-select').value = curState().settings.count ?? 10;
  show('home');
}
function updateHeader() {
  const c = curCourse();
  document.body.dataset.course = c.key;
  document.title = c.title;
  $('#logo-text').textContent = c.title;
  $('#logo-sub').textContent = c.sub;
}
function renderCourses() {
  const c = curCourse();
  $('#courses-summary').innerHTML =
    `四科题库 · 一套账号：登录后各科进度统一云端同步，换设备继续。当前课程：<b>${c.emoji} ${c.name}</b>`;
  let html = '';
  COURSE_ORDER.forEach(key => {
    const cc = COURSES[key];
    const s = state.courses[key];
    const total = cc.bank().length;
    const done = Object.values(s.q).filter(x => (x.r || x.w)).length;
    const wCnt = Object.values(s.q).filter(x => x.w > 0).length;
    const eDone = Object.values(s.e).filter(x => (x.r || x.w)).length;
    const cur = key === state.ui.cur;
    html += `<div class="course-card${cur ? ' current' : ''}" onclick="selectCourse('${key}')">
      <div class="course-emoji">${cc.emoji}</div>
      <div class="course-info">
        <div class="course-name">${cc.name}${cur ? '<span class="badge">当前课程</span>' : ''}</div>
        <div class="course-desc">${key === 'c' ? '填空题 '+total+' 题 · 程序阅读、填空与改错' : `客观题 ${total} 题 · 大题 ${cc.essays().length} 项`}</div>
        <div class="course-stat">已作答 <b>${done}</b> 题 · 错题 <b>${wCnt}</b> 题${cc.essays().length ? ` · 大题自评 <b>${eDone}</b> 项` : ''} · 模拟考试 <b>${s.examHist.length}</b> 次</div>
      </div>
      <div class="course-go">进入 →</div>
    </div>`;
  });
  $('#course-grid').innerHTML = html;
}

// ---------------- 首页 ----------------
function renderHome() {
  $('#essay-mode').classList.toggle('hidden', !ESSAYS().length);
  $('#exam-type').textContent = curCourse().examType === 'blank' ? '填空题' : '单选题';
  const total = BANK().length;
  const done = Object.values(curState().q).filter(s => (s.r || s.w)).length;
  const wCnt = Object.values(curState().q).filter(s => s.w > 0).length;
  $('#home-summary').innerHTML =
    `${curCourse().key === 'c' ? '填空题' : '客观题'}共 <b>${total}</b> 题 · 已作答 <b>${done}</b> 题 · 错题本 <b>${wCnt}</b> 题${ESSAYS().length ? ` · 大题 <b>${ESSAYS().length}</b> 项` : ''} · 模拟考试 <b>${curState().examHist.length}</b> 次`;
  $('#home-tip').innerHTML = `💡 <b>使用说明</b>：${curCourse().tip} ☁️ <b>账号同步</b>：右上角登录/注册后，进度自动同步到云端，换设备登录同一账号即可继续；「选课」可切换其他科目，各科进度独立。未登录时进度只存在本机浏览器。`;
}
function startQuiz(mode) {
  const ch = mode === 'chapter' ? parseInt($('#chapter-select').value, 10) : 0;
  const count = parseInt($('#count-select').value, 10) || 0;
  quiz.init(mode, ch, count);
  show('quiz');
}
function startEssay() {
  essay.init();
  show('quiz');
}
function startExam() {
  exam.init();
}

// ---------------- 客观题练习 ----------------
function blankMatches(q, index, value) {
  if (curCourse().key !== 'c') {
    return q.accepts[index].some(v => v.toLowerCase() === value.trim().toLowerCase());
  }
  // 保留字面量及相邻数字之间的空格，避免将 "2 0" 判成 "20"。
  const normalize = s => s.trim().replace(/"[^"]*"|'[^']*'|\s+/g, (part, pos, str) => {
    if (!part.trim()) return /\w/.test(str[pos-1]) && /\w/.test(str[pos+part.length]) ? ' ' : '';
    return part;
  });
  const input = normalize(value);
  return q.accepts[index].some(v => {
    const ref = normalize(v);
    return input === ref || (ref.endsWith(';') && input === ref.slice(0,-1));
  });
}
function blanksCorrect(q, values) {
  return q.accepts.every((_, i) => blankMatches(q, i, values[i] || ''));
}
function blankFeedback(q, values) {
  return q.accepts.map((a,i) => {
    const value = values[i] || '';
    const mark = blankMatches(q,i,value) ? '✓' : '✗';
    return `<div class="fb-line">${mark} 第 ${i+1} 空　你的答案：${esc(value || '未填')}　参考答案：${esc(a[0])}</div>`;
  }).join('');
}
function blankInput(i) {
  return `<input class="blank-input" type="text" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="第${i+1}空" aria-label="第${i+1}空" data-i="${i}">`;
}
const quiz = {
  mode: 'adaptive', ch: 0, count: 0,
  session: [], used: new Set(), idx: 0,
  sessionR: 0, sessionW: 0, selections: [], blankVals: [],

  init(mode, ch, count) {
    this.mode = mode; this.ch = ch; this.count = count;
    this.session = []; this.used = new Set(); this.idx = 0;
    this.sessionR = 0; this.sessionW = 0;
    this.next();
  },

  pool() {
    let p = BANK().filter(q => !this.ch || q.ch === this.ch);
    if (this.mode === 'wrong') p = p.filter(q => (curState().q[q.id] || {}).w > 0);
    return p;
  },

  next() {
    if (this.count && this.used.size >= this.count) { this.finish(); return; }
    const pool = this.pool();
    let q = null;
    if (this.mode === 'order') {
      q = pool.find(x => !this.used.has(x.id));
    } else {
      const unused = pool.filter(x => !this.used.has(x.id));
      if (unused.length) {
        const ws = unused.map(x => questionWeight(x));
        let total = ws.reduce((a, b) => a + b, 0), r = Math.random() * total;
        for (let i = 0; i < unused.length; i++) { r -= ws[i]; if (r <= 0) { q = unused[i]; break; } }
        if (!q) q = unused[unused.length - 1];
      }
    }
    if (q) this.used.add(q.id);
    this.render(q);
  },

  render(q) {
    if (!q) { this.finish(); return; }
    this.q = q;
    this.selections = []; this.blankVals = (q.type === 'blank' ? q.blanks.map(() => '') : []);
    const poolLen = this.pool().length;
    const done = this.idx, totalN = this.count ? Math.min(this.count, poolLen) : poolLen;
    $('#quiz-title').textContent =
      `${this.mode === 'wrong' ? '错题强化 · ' : ''}第 ${done + 1} / ${totalN} 题`;
    $('#quiz-progress').style.width = (done / Math.max(1, totalN) * 100) + '%';
    $('#quiz-score').textContent = `本次：对 ${this.sessionR} · 错 ${this.sessionW}`;

    let html = `<div class="q-meta"><span class="chip">${CHAPTERS()[q.ch - 1]}</span><span class="chip chip-topic">${esc(q.topic)}</span>${q.type === 'multi' ? '<span class="chip chip-multi">多选题</span>' : q.type === 'judge' ? '<span class="chip chip-judge">判断题</span>' : q.type === 'blank' ? '<span class="chip chip-blank">填空题</span>' : ''}</div>`;
    html += `<div class="q-stem">${questionStem(q)}</div>`;
    if (q.img) html += `<div class="q-img"><img src="${q.img}" alt="题目示意图" onerror="this.parentElement.style.display='none'"></div>`;

    if (q.type === 'blank') {
      html += `<div class="blank-wrap">`;
      q.blanks.forEach((b, i) => {
        html += `<div class="blank-item">${blankInput(i)}</div>`;
      });
      html += `</div><button class="btn btn-primary btn-block" id="btn-submit">提交答案（Enter）</button>`;
    } else {
      html += `<div class="options">`;
      q.options.forEach((op, i) => {
        html += `<button class="option" data-i="${i}"><span class="opt-tag">${'ABCDEFGH'[i]}</span><span>${esc(op)}</span></button>`;
      });
      html += `</div>`;
      if (q.type === 'multi') html += `<button class="btn btn-primary btn-block" id="btn-submit">提交所选（Enter）</button>`;
    }

    html += `<div id="feedback"></div>
      <div id="next-area" class="hidden"><button class="btn btn-primary btn-block" id="btn-next">下一题（Enter）</button></div>`;
    $('#quiz-body').innerHTML = html;

    $$('#quiz-body .option').forEach(btn => btn.addEventListener('click', () => this.onOption(btn)));
    $$('#quiz-body .blank-input').forEach(inp => inp.addEventListener('input', e => {
      this.blankVals[parseInt(e.target.dataset.i, 10)] = e.target.value;
    }));
    const sb = $('#btn-submit');
    if (sb) sb.addEventListener('click', () => this.submit());
    const nb = $('#btn-next');
    if (nb) nb.addEventListener('click', () => { this.idx++; this.next(); });
    $('#quiz-body').scrollIntoView({ block: 'start' });
    if (!this.enterBound) {
      this.enterBound = true;
      document.addEventListener('keydown', e => this.onKey(e));
    }
  },

  onKey(e) {
    if (e.isComposing || $('#page-quiz').classList.contains('hidden') || !$('#auth-modal').classList.contains('hidden')) return;
    const fb = $('#feedback');
    const answered = fb && fb.classList.contains('done');
    if (e.key === 'Enter') {
      if (answered) { const n = $('#btn-next'); if (n) n.click(); }
      else { const s = $('#btn-submit'); if (s) s.click(); }
    }
    const optN = parseInt(e.key, 10);
    if (!answered && optN >= 1 && optN <= 4) {
      const btns = $$('#quiz-body .option');
      if (btns.length) this.onOption(btns[optN - 1]);
    }
  },

  onOption(btn) {
    const i = parseInt(btn.dataset.i, 10);
    if (this.q.type === 'multi') {
      const p = this.selections.indexOf(i);
      if (p >= 0) this.selections.splice(p, 1); else this.selections.push(i);
      btn.classList.toggle('selected');
    } else {
      this.selections = [i];
      this.submit();
    }
  },

  correct() {
    const a = this.q.answer;
    if (this.q.type === 'multi') {
      const arr = this.selections.slice().sort();
      return arr.length === a.length && arr.every((v, i) => v === a[i]);
    }
    if (this.q.type === 'blank') {
      return blanksCorrect(this.q, this.blankVals);
    }
    return this.selections[0] === a;
  },

  submit() {
    if (this.q.type === 'blank' && this.blankVals.some(v => !v.trim())) {
      $('#feedback').innerHTML = '<div class="fb-warn">请填写所有空格后再提交</div>';
      return;
    }
    if (this.q.type === 'multi' && !this.selections.length) {
      $('#feedback').innerHTML = '<div class="fb-warn">请至少选择一个选项</div>';
      return;
    }
    const ok = this.correct();
    this.record(ok);
    const fb = $('#feedback');
    fb.classList.add('done');
    $('#next-area').classList.remove('hidden');
    const sb = $('#btn-submit'); if (sb) sb.classList.add('hidden');
    const exps = this.q.exp || [];

    let html = `<div class="fb-result ${ok ? 'fb-ok' : 'fb-bad'}">${ok ? '✓ 回答正确！' : '✗ 回答错误'}</div>`;
    if (this.q.type === 'blank') {
      html += blankFeedback(this.q, this.blankVals);
      $$('#quiz-body .blank-input').forEach(input => { input.readOnly = true; });
    } else {
      const isCorrectOpt = i => this.q.type === 'multi' ? this.q.answer.includes(i) : this.q.answer === i;
      const isPicked = i => this.selections.includes(i);
      html += `<div class="fb-options">`;
      this.q.options.forEach((op, i) => {
        let cls = '', mark = '';
        if (isCorrectOpt(i)) { cls = 'opt-right'; mark = '✓'; }
        else if (isPicked(i)) { cls = 'opt-wrong'; mark = '✗'; }
        html += `<div class="fb-opt ${cls}"><span class="opt-tag">${'ABCDEFGH'[i]}${mark}</span>
          <div><div class="fb-opt-text">${esc(op)}</div>
          ${(isCorrectOpt(i) || isPicked(i)) && exps[i] ? `<div class="fb-opt-exp">${esc(exps[i])}</div>` : ''}</div></div>`;
      });
      html += `</div>`;
      // 未选的选项解析折叠显示
      const rest = exps.filter((_, i) => !isCorrectOpt(i) && !isPicked(i)).join('　');
      if (rest && exps.length >= 3) html += `<details class="fb-rest"><summary>查看其余选项解析</summary><div class="fb-opt-exp">${esc(rest)}</div></details>`;
    }
    if (this.q.note) html += `<div class="fb-note">📌 ${esc(this.q.note)}</div>`;
    if (ok) this.sessionR++; else this.sessionW++;
    $('#quiz-score').textContent = `本次：对 ${this.sessionR} · 错 ${this.sessionW}`;
    fb.innerHTML = html;
  },

  record(ok) {
    const q = this.q;
    const cs = curState();
    const s = cs.q[q.id] = cs.q[q.id] || { r: 0, w: 0, seen: true };
    const t = cs.t[topicKey(q)] = cs.t[topicKey(q)] || { r: 0, w: 0 };
    s.seen = true; s.last = ok ? 'r' : 'w';
    if (ok) { s.r++; t.r++; } else { s.w++; t.w++; }
    save();
  },

  finish() {
    $('#quiz-title').textContent = '本组练习完成';
    $('#quiz-progress').style.width = '100%';
    $('#quiz-score').textContent = `本次：对 ${this.sessionR} · 错 ${this.sessionW}`;
    const wrongInSession = [...this.used].filter(id => {
      const s = curState().q[id];
      return s && s.last === 'w';
    });
    $('#quiz-body').innerHTML = `
      <div class="finish-box">
        <div class="finish-emoji">🎉</div>
        <div class="finish-title">本组完成</div>
        <div class="finish-line">正确 <b>${this.sessionR}</b> · 错误 <b>${this.sessionW}</b>${this.sessionR + this.sessionW ? ` · 正确率 <b>${Math.round(100 * this.sessionR / (this.sessionR + this.sessionW))}%</b>` : ''}</div>
        ${wrongInSession.length ? `<div class="finish-tip">💡 本组有 <b>${wrongInSession.length}</b> 题答错，已自动记入错题本，下次练习会优先出现并连带强化对应知识点。</div>` : ''}
        <div class="finish-btns">
          <button class="btn btn-primary" onclick="startQuiz(quiz.mode==='chapter'?'chapter':quiz.mode)">再练一组</button>
          <button class="btn" onclick="show('wrong')">查看错题本</button>
          <button class="btn" onclick="show('home')">返回首页</button>
        </div>
      </div>`;
  }
};

// ---------------- 大题自评 ----------------
const essay = {
  idx: 0, session: [], used: new Set(), showAns: false,

  init() {
    this.idx = 0; this.used = new Set(); this.showAns = false;
    this.pick();
  },

  pick() {
    const unused = ESSAYS().filter(x => !this.used.has(x.id));
    let item = null;
    if (unused.length) {
      const ws = unused.map(x => questionWeight(x, curState().e[x.id]));
      let total = ws.reduce((a, b) => a + b, 0), r = Math.random() * total;
      for (let i = 0; i < unused.length; i++) { r -= ws[i]; if (r <= 0) { item = unused[i]; break; } }
      if (!item) item = unused[unused.length - 1];
      this.used.add(item.id);
    }
    if (item) this.render(item); else {
      $('#quiz-body').innerHTML = `<div class="finish-box"><div class="finish-emoji">🎉</div><div class="finish-title">本轮自评完成</div><div class="finish-btns"><button class="btn btn-primary" onclick="essay.init()">再来一轮</button><button class="btn" onclick="show('home')">返回首页</button></div></div>`;
    }
  },

  render(item) {
    this.item = item; this.showAns = false;
    $('#quiz-title').textContent = `大题自评 · ${this.used.size} / ${ESSAYS().length}`;
    $('#quiz-progress').style.width = (this.used.size / ESSAYS().length * 100) + '%';
    $('#quiz-score').textContent = '';
    let html = `<div class="q-meta"><span class="chip">${CHAPTERS()[item.ch - 1]}</span><span class="chip chip-topic">${esc(item.topic)}</span><span class="chip chip-judge">自评模式</span></div>`;
    html += `<div class="q-stem essay-title">${esc(item.title)}</div>`;
    if (item.stem) html += `<div class="q-stem stem-box">${fmt(item.stem)}</div>`;
    html += `<div class="essay-hint">先在心里/纸上作答，再对照参考答案自评 ↓</div>
      <button class="btn btn-primary btn-block" id="btn-show-ans">显示参考答案</button>
      <div id="essay-ans" class="essay-ans hidden"><pre>${esc(item.answer)}</pre></div>
      <div id="essay-grade" class="hidden">
        <div class="essay-grade-tip">这道题你掌握了吗？（点"没掌握"会记入错题本并加强考查）</div>
        <div class="finish-btns">
          <button class="btn btn-bad" id="btn-grade-no">✗ 没掌握</button>
          <button class="btn btn-ok" id="btn-grade-yes">✓ 掌握了</button>
        </div>
      </div>`;
    $('#quiz-body').innerHTML = html;
    $('#btn-show-ans').addEventListener('click', () => {
      this.showAns = true;
      $('#essay-ans').classList.remove('hidden');
      $('#essay-grade').classList.remove('hidden');
      $('#btn-show-ans').classList.add('hidden');
    });
    $('#btn-grade-no').addEventListener('click', () => this.grade(false));
    $('#btn-grade-yes').addEventListener('click', () => this.grade(true));
  },

  grade(ok) {
    const cs = curState();
    const s = cs.e[this.item.id] = cs.e[this.item.id] || { r: 0, w: 0 };
    const t = cs.t[topicKey(this.item)] = cs.t[topicKey(this.item)] || { r: 0, w: 0 };
    s.seen = true; s.last = ok ? 'r' : 'w';
    if (ok) { s.r++; t.r++; } else { s.w++; t.w++; }
    save();
    this.pick();
  }
};

// ---------------- 模拟考试 ----------------
const exam = {
  DURATION: 30 * 60,   // 限时（秒）
  TOTAL: 20,           // 题量
  running: false, submitted: false,
  items: [], picks: [], startTime: 0, endTime: 0, timerId: null, lastResult: null, bound: false,

  init() {
    const pool = BANK().filter(q => q.type === (curCourse().examType || 'single'));
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    this.items = pool.slice(0, Math.min(this.TOTAL, pool.length));
    this.picks = this.items.map(() => null);
    this.running = true; this.submitted = false; this.lastResult = null;
    this.startTime = Date.now();
    this.endTime = this.startTime + this.DURATION * 1000;
    clearInterval(this.timerId);
    this.timerId = setInterval(() => this.tick(), 1000);
    show('exam');
    this.render();
    if (!this.bound) {
      this.bound = true;
      $('#btn-handin').addEventListener('click', () => this.handin());
    }
    this.tick();
  },

  tick() {
    if (!this.running) return;
    const remain = Math.max(0, Math.ceil((this.endTime - Date.now()) / 1000));
    $('#exam-timer').textContent = fmtTime(remain);
    $('#exam-timer').classList.toggle('urgent', remain <= 300 && remain > 0);
    document.title = '⏱ ' + fmtTime(remain) + ' · ' + curCourse().name + '模拟考试';
    if (remain === 0) this.submit(true);   // 时间到 → 自动交卷
  },

  render() {
    $('#exam-bar').classList.remove('hidden');
    $('#exam-answered').textContent = `已答 ${this.answeredCount()} / ${this.items.length}`;
    let html = '';
    this.items.forEach((q, i) => {
      html += `<div class="exam-q">
        <div class="exam-q-head"><span class="exam-q-num">第 ${i + 1} 题</span><span class="chip">${CHAPTERS()[q.ch - 1]}</span><span class="chip chip-topic">${esc(q.topic)}</span></div>
        <div class="exam-stem">${questionStem(q)}</div>
        ${q.img ? `<div class="q-img"><img src="${q.img}" alt="题目示意图" onerror="this.parentElement.style.display='none'"></div>` : ''}
        <div class="options">`;
      if (q.type === 'blank') {
        html += `<div class="blank-wrap" data-q="${i}">${q.blanks.map((_,j) => blankInput(j)).join('')}</div></div></div>`;
        return;
      }
      q.options.forEach((op, j) => {
        html += `<button class="option exam-opt${this.picks[i] === j ? ' selected' : ''}" data-q="${i}" data-i="${j}"><span class="opt-tag">${'ABCDEFGH'[j]}</span><span>${esc(op)}</span></button>`;
      });
      html += `</div></div>`;
    });
    $('#exam-body').innerHTML = html;
    $$('#exam-body .blank-wrap').forEach(group => group.addEventListener('input', () => {
      const values = Array.from(group.querySelectorAll('input'), el => el.value.trim());
      this.pick(Number(group.dataset.q), values.some(Boolean) ? values : null);
    }));
    $$('.exam-opt').forEach(b => b.addEventListener('click', () =>
      this.pick(parseInt(b.dataset.q, 10), parseInt(b.dataset.i, 10))));
  },

  pick(qIdx, i) {
    if (!this.running) return;
    this.picks[qIdx] = i;
    $('#exam-answered').textContent = `已答 ${this.answeredCount()} / ${this.items.length}`;
    $$('.exam-opt').forEach(b => {
      if (parseInt(b.dataset.q, 10) === qIdx) b.classList.toggle('selected', parseInt(b.dataset.i, 10) === i);
    });
  },

  correct(q, picked) {
    return q.type === 'blank' ? picked !== null && blanksCorrect(q, picked) : picked === q.answer;
  },

  answeredCount() {
    return this.picks.filter(p => Array.isArray(p) ? p.every(Boolean) : p !== null).length;
  },

  handin() {
    const n = this.items.length - this.answeredCount();
    if (n && !confirm(`还有 ${n} 题尚未答完，确定交卷吗？`)) return;
    this.submit(false);
  },

  submit(auto) {
    if (this.submitted || !this.running) return;
    clearInterval(this.timerId);
    this.running = false; this.submitted = true;
    let right = 0, wrong = 0, blank = 0;
    this.items.forEach((q, i) => {
      const picked = this.picks[i];
      if (picked === null) { blank++; this.record(q, false); }
      else if (this.correct(q, picked)) { right++; this.record(q, true); }
      else { wrong++; this.record(q, false); }
    });
    const score = Math.round(100 * right / this.items.length);
    const used = Math.min(this.DURATION, Math.max(0, Math.round((Date.now() - this.startTime) / 1000)));
    const cs = curState();
    cs.examHist.push({ ts: Date.now(), score, right, wrong, blank, total: this.items.length, used });
    if (cs.examHist.length > 30) cs.examHist = cs.examHist.slice(-30);
    save();
    updateHeader();
    this.lastResult = { score, right, wrong, blank, total: this.items.length, used, auto: !!auto };
    this.resultView(this.lastResult);
  },

  record(q, ok) {
    const cs = curState();
    const s = cs.q[q.id] = cs.q[q.id] || { r: 0, w: 0, seen: true };
    const t = cs.t[topicKey(q)] = cs.t[topicKey(q)] || { r: 0, w: 0 };
    s.seen = true; s.last = ok ? 'r' : 'w';
    if (ok) { s.r++; t.r++; } else { s.w++; t.w++; }
  },

  resultView(r) {
    const cls = r.score >= 85 ? 'good' : r.score >= 60 ? 'mid' : 'bad';
    const emoji = r.score >= 85 ? '🏆' : r.score >= 60 ? '✅' : '📚';
    let html = `<div class="finish-box">
      <div class="finish-emoji">${emoji}</div>
      <div class="exam-score ${cls}">${r.score}<span class="exam-score-unit">分</span></div>
      <div class="finish-line">共 <b>${r.total}</b> 题 · 答对 <b>${r.right}</b>${r.wrong ? ` · 答错 <b>${r.wrong}</b>` : ''}${r.blank ? ` · 未答 <b>${r.blank}</b>` : ''} · 用时 <b>${fmtTime(r.used)}</b>${r.auto ? '（时间到，自动交卷）' : ''}</div>
      ${r.wrong + r.blank
        ? `<div class="finish-tip">💡 答错与未答共 <b>${r.wrong + r.blank}</b> 题，已自动记入错题本，之后练习会优先出现并连带强化对应知识点。</div>`
        : `<div class="finish-tip">🎉 全部答对，继续保持！</div>`}
      <div class="finish-btns">
        <button class="btn btn-primary" onclick="exam.init()">再考一次</button>
        <button class="btn" onclick="show('wrong')">查看错题本</button>
        <button class="btn" onclick="show('home')">返回首页</button>
      </div>
    </div>
    <h3>📋 逐题复盘</h3>`;
    this.items.forEach((q, i) => {
      const picked = this.picks[i];
      const okk = this.correct(q, picked);
      const exps = q.exp || [];
      const verdict = picked === null
        ? `<span class="chip chip-miss">未作答</span>`
        : okk ? `<span class="chip chip-ok">✓ 答对</span>` : `<span class="chip chip-no">✗ 答错</span>`;
      html += `<div class="exam-q"><div class="exam-q-head"><span class="exam-q-num">第 ${i + 1} 题</span><span class="chip">${CHAPTERS()[q.ch - 1]}</span><span class="chip chip-topic">${esc(q.topic)}</span>${verdict}</div>`;
      html += `<div class="exam-stem">${questionStem(q)}</div><div class="fb-options">`;
      if (q.type === 'blank') {
        html += blankFeedback(q, picked || []) + `</div><div class="fb-note">📌 ${esc(q.note)}</div></div>`;
        return;
      }
      q.options.forEach((op, j) => {
        const isAns = q.answer === j, isPk = picked === j;
        html += `<div class="fb-opt ${isAns ? 'opt-right' : isPk ? 'opt-wrong' : ''}"><span class="opt-tag">${'ABCDEFGH'[j]}${isAns ? '✓' : isPk ? '✗' : ''}</span>
          <div><div class="fb-opt-text">${esc(op)}</div>
          ${(isAns || isPk) && exps[j] ? `<div class="fb-opt-exp">${esc(exps[j])}</div>` : ''}</div></div>`;
      });
      html += `</div>`;
      const rest = exps.filter((_, j) => q.answer !== j && picked !== j).join('　');
      if (rest) html += `<details class="fb-rest"><summary>查看其余选项解析</summary><div class="fb-opt-exp">${esc(rest)}</div></details>`;
      if (q.note) html += `<div class="fb-note">📌 ${esc(q.note)}</div>`;
      html += `</div>`;
    });
    $('#exam-body').innerHTML = html;
    $('#exam-bar').classList.add('hidden');
  },

  abort() {
    if (!this.running) return;
    clearInterval(this.timerId);
    this.running = false; this.submitted = true;
    updateHeader();
  }
};

// 考试进行中刷新/关闭页面时提醒
if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
  window.addEventListener('beforeunload', e => {
    if (exam.running) { e.preventDefault(); e.returnValue = ''; }
  });
}

// ---------------- 错题本 ----------------
function renderWrong() {
  const cs = curState();
  const wrongQ = BANK().filter(q => (cs.q[q.id] || {}).w > 0)
    .sort((a, b) => cs.q[b.id].w - cs.q[a.id].w);
  const wrongE = ESSAYS().filter(x => (cs.e[x.id] || {}).w > 0)
    .sort((a, b) => cs.e[b.id].w - cs.e[a.id].w);
  const el = $('#wrong-body');
  if (!wrongQ.length && !wrongE.length) {
    el.innerHTML = `<div class="empty">暂无错题。答错的题目会自动出现在这里，并提高后续考查频率。</div>`;
    return;
  }
  let html = '';
  if (wrongQ.length) {
    html += `<h3>客观题错题（${wrongQ.length}）</h3>`;
    wrongQ.forEach(q => {
      const s = cs.q[q.id];
      html += `<div class="wrong-item">
        <div class="wrong-head"><span class="chip">${CHAPTERS()[q.ch - 1]}</span><span class="chip chip-topic">${esc(q.topic)}</span><span class="wrong-cnt">错 ${s.w} 次</span></div>
        <div class="wrong-stem">${questionStem(q)}</div>
      </div>`;
    });
  }
  if (wrongE.length) {
    html += `<h3>大题错题（${wrongE.length}）</h3>`;
    wrongE.forEach(x => {
      const s = cs.e[x.id];
      html += `<div class="wrong-item">
        <div class="wrong-head"><span class="chip">${CHAPTERS()[x.ch - 1]}</span><span class="chip chip-topic">${esc(x.topic)}</span><span class="wrong-cnt">错 ${s.w} 次</span></div>
        <div class="wrong-stem">${esc(x.title)}</div>
      </div>`;
    });
  }
  html += `<div class="finish-btns">
    <button class="btn btn-primary" onclick="quiz.init('wrong',0,0);show('quiz')">开始错题强化</button>
    <button class="btn btn-bad" id="btn-clear-wrong">清空错题记录</button>
  </div>`;
  el.innerHTML = html;
  $('#btn-clear-wrong').addEventListener('click', () => {
    if (!confirm('确定清空所有错题记录？（不影响已答对/错的历史统计）')) return;
    Object.values(cs.q).forEach(s => s.w = 0);
    Object.values(cs.e).forEach(s => s.w = 0);
    Object.values(cs.t).forEach(s => s.w = 0);
    save(); renderWrong();
  });
}

// ---------------- 统计 ----------------
function renderStats() {
  const cs = curState();
  const el = $('#stats-body');
  let html = '';
  const totalQ = Object.values(cs.q).reduce((a, s) => a + s.r + s.w, 0);
  const totalE = Object.values(cs.e).reduce((a, s) => a + s.r + s.w, 0);
  const right = Object.values(cs.q).reduce((a, s) => a + s.r, 0) + Object.values(cs.e).reduce((a, s) => a + s.r, 0);
  html += `<div class="stat-cards">
    <div class="stat-card"><div class="stat-num">${totalQ + totalE}</div><div>累计答题</div></div>
    <div class="stat-card"><div class="stat-num">${totalQ + totalE ? Math.round(100 * right / (totalQ + totalE)) : '-'}%</div><div>总正确率</div></div>
    <div class="stat-card"><div class="stat-num">${Object.values(cs.q).filter(s => s.w > 0).length + Object.values(cs.e).filter(s => s.w > 0).length}</div><div>错题数</div></div>
  </div>`;

  html += `<h3>各部分正确率</h3><div class="stat-list">`;
  CHAPTERS().forEach((name, i) => {
    if (!BANK().some(q => q.ch === i + 1) && !ESSAYS().some(x => x.ch === i + 1)) return;
    let r = 0, w = 0;
    BANK().filter(q => q.ch === i + 1).forEach(q => { const s = cs.q[q.id]; if (s) { r += s.r; w += s.w; } });
    ESSAYS().filter(x => x.ch === i + 1).forEach(x => { const s = cs.e[x.id]; if (s) { r += s.r; w += s.w; } });
    const pct = r + w ? Math.round(100 * r / (r + w)) : null;
    html += `<div class="stat-row">
      <span class="stat-label">${esc(name)}</span>
      <span class="stat-bar-wrap"><span class="stat-bar ${pct === null ? 'bar-empty' : pct < 60 ? 'bar-red' : pct < 85 ? 'bar-yellow' : 'bar-green'}" style="width:${pct === null ? 0 : pct}%"></span></span>
      <span class="stat-val">${pct === null ? '未作答' : pct + '%（' + r + '/' + (r + w) + '）'}</span>
    </div>`;
  });
  html += `</div>`;

  const topics = Object.entries(cs.t).filter(([, v]) => v.r + v.w >= 2 && v.w > 0)
    .sort((a, b) => (b[1].w / (b[1].r + b[1].w)) - (a[1].w / (a[1].r + a[1].w))).slice(0, 8);
  if (topics.length) {
    html += `<h3>薄弱知识点 TOP ${topics.length}</h3><div class="stat-list">`;
    topics.forEach(([key, v]) => {
      const [ch, topic] = key.split('|');
      const pct = Math.round(100 * v.w / (v.r + v.w));
      html += `<div class="stat-row">
        <span class="stat-label">${CHAPTERS()[parseInt(ch, 10) - 1]} · ${esc(topic)}</span>
        <span class="stat-bar-wrap"><span class="stat-bar bar-red" style="width:${pct}%"></span></span>
        <span class="stat-val">错 ${v.w} / 共 ${v.r + v.w}</span>
      </div>`;
    });
    html += `</div>`;
  }

  if (cs.examHist.length) {
    html += `<h3>模拟考试记录（最近 ${Math.min(10, cs.examHist.length)} 次）</h3><div class="stat-list">`;
    cs.examHist.slice().reverse().slice(0, 10).forEach(h => {
      const d = new Date(h.ts);
      const pad = n => String(n).padStart(2, '0');
      html += `<div class="stat-row">
        <span class="stat-label">${d.getMonth() + 1}月${d.getDate()}日 ${pad(d.getHours())}:${pad(d.getMinutes())} · 用时 ${fmtTime(h.used)}</span>
        <span class="stat-bar-wrap"><span class="stat-bar ${h.score < 60 ? 'bar-red' : h.score < 85 ? 'bar-yellow' : 'bar-green'}" style="width:${h.score}%"></span></span>
        <span class="stat-val">${h.score} 分（${h.right}/${h.total}）</span>
      </div>`;
    });
    html += `</div>`;
  }

  html += `<h3>数据管理</h3><div class="finish-btns">
    <button class="btn" id="btn-export">导出进度（备份）</button>
    <button class="btn" id="btn-import">导入进度</button>
    <button class="btn btn-bad" id="btn-reset">清空本课程全部记录</button>
    <input type="file" id="import-file" accept=".json" class="hidden">
  </div><div class="stat-note">${user
    ? `已登录 <b>${esc(displayName(user.email))}</b>：每次答题后自动同步到账号云端，换设备登录同一账号即可继续；导出/导入仅作为离线备份手段。`
    : '未登录：进度仅保存在本浏览器 localStorage 中，换设备或清理浏览器前请先导出备份；点击右上角「登录 / 注册」可开启云端同步。'}</div>`;
  el.innerHTML = html;

  $('#btn-export').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = curCourse().name + '刷题进度备份.json';
    a.click(); URL.revokeObjectURL(a.href);
  });
  $('#btn-import').addEventListener('click', () => $('#import-file').click());
  $('#import-file').addEventListener('change', e => {
    const f = e.target.files[0]; if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        const key = curCourse().key;
        if (data.courses) {
          state = normalizeState(data);
          state.ui.cur = key;
          save(); alert('导入成功'); show('stats'); renderStats();
        } else if (data.q) {
          // 旧版单科备份：并入当前课程
          state.courses[curCourse().key] = mergeCourse(curState(), data);
          save(); alert('导入成功（已并入当前课程）'); renderStats();
        } else alert('文件格式不正确');
      } catch (err) { alert('解析失败：' + err.message); }
    };
    reader.readAsText(f);
  });
  $('#btn-reset').addEventListener('click', () => {
    if (!confirm('确定清空当前课程的全部答题记录？此操作不可恢复（建议先导出备份）')) return;
    state.courses[curCourse().key] = courseDefault();
    save(); renderStats();
  });
}

// ---------------- 用户系统（Supabase 云同步） ----------------
const sb = (window.SUPABASE_URL && window.SUPABASE_ANON_KEY && window.supabase)
  ? window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY)
  : null;
let user = null;
let syncTimer = null;

function pickRich(a, b) {   // 同一题取答题次数多的一条记录（合并时防丢数据）
  if (!a) return b;
  if (!b) return a;
  return (a.r + a.w) >= (b.r + b.w) ? a : b;
}
function mergeCourse(base, add) {   // 单科状态合并（逐题取较丰富记录）
  const out = normalizeCourse(JSON.parse(JSON.stringify(base || {})));
  for (const k of new Set([...Object.keys((add && add.q) || {}), ...Object.keys(out.q)])) {
    const v = pickRich(out.q[k], add.q && add.q[k]); if (v) out.q[k] = v;
  }
  for (const k of new Set([...Object.keys((add && add.e) || {}), ...Object.keys(out.e)])) {
    const v = pickRich(out.e[k], add.e && add.e[k]); if (v) out.e[k] = v;
  }
  for (const k of new Set([...Object.keys((add && add.t) || {}), ...Object.keys(out.t)])) {
    const v = pickRich(out.t[k], add.t && add.t[k]); if (v) out.t[k] = v;
  }
  const seen = new Set(out.examHist.map(h => h.ts));
  out.examHist = out.examHist.concat(((add && add.examHist) || []).filter(h => !seen.has(h.ts)))
    .sort((a, b) => a.ts - b.ts).slice(-30);
  return out;
}
function mergeStates(base, add) {   // 整站状态合并：逐科 mergeCourse；settings 取较新一方
  const out = normalizeState(JSON.parse(JSON.stringify(base || {})));
  const addN = normalizeState(JSON.parse(JSON.stringify(add || {})));
  const baseT = (base && base.updatedAt) || 0, addT = (add && add.updatedAt) || 0;
  COURSE_ORDER.forEach(k => {
    out.courses[k] = mergeCourse(out.courses[k], addN.courses[k]);
    if (addT > baseT) out.courses[k].settings = JSON.parse(JSON.stringify(addN.courses[k].settings));
  });
  out.updatedAt = Math.max(baseT, addT);
  return out;
}
// 旧版「线性代数刷题系统」云端进度 → 并入本课程
function legacyCloudToLa(legacy) {
  if (!legacy || !legacy.q) return null;
  return { q: legacy.q || {}, e: legacy.e || {}, t: legacy.t || {}, examHist: legacy.examHist || [], settings: legacy.settings || state.courses.la.settings };
}
function setSyncStatus(text, cls) {
  const el = $('#sync-chip');
  if (!el) return;
  el.textContent = text;
  el.className = 'sync-chip ' + (cls || 'sync-ing');
}
function scheduleSync() {
  if (!sb || !user) return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(syncNow, 800);
}
async function syncNow() {
  if (!sb || !user) return;
  clearTimeout(syncTimer);
  try {
    setSyncStatus('同步中…', 'sync-ing');
    // 推送前先读云端并逐题合并（读-改-写），防止把其他设备刚推送的进度整站覆盖
    // 逐题合并采用 pickRich（取答题次数多的一条）而非按次累加：
    // 两设备各自持有同一历史快照，累加会把共同历史重复计数
    const { data, error: rerr } = await sb.from('hub_progress')
      .select('state').eq('user_id', user.id).maybeSingle();
    if (rerr) { setSyncStatus('同步失败', 'sync-err'); return; }
    let pushState = state;
    const cloud = data && data.state && Object.keys(data.state).length ? data.state : null;
    if (cloud) {
      pushState = cloud.courses ? mergeStates(state, cloud) : mergeStates(state, {});
      if (!cloud.courses) {
        const la = legacyCloudToLa(cloud);
        if (la) pushState.courses.la = mergeCourse(pushState.courses.la, la);
      }
    }
    pushState.updatedAt = Date.now();
    const { error } = await sb.from('hub_progress').upsert(
      { user_id: user.id, state: pushState, updated_at: new Date().toISOString() },
      { onConflict: 'user_id' }
    );
    if (!error && pushState !== state) {
      state = normalizeState(pushState);
      localStorage.setItem(LS_KEY, JSON.stringify(state));
    }
    setSyncStatus(error ? '同步失败' : '已同步', error ? 'sync-err' : 'sync-ok');
  } catch (e) { setSyncStatus('同步失败', 'sync-err'); }
}
async function pullCloud() {   // 登录/刷新后：本地与云端合并（逐题取较丰富记录，防丢数据）
  if (!sb || !user) return;
  try {
    const { data, error } = await sb.from('hub_progress')
      .select('state').eq('user_id', user.id).maybeSingle();
    if (error) { setSyncStatus('读取云端失败', 'sync-err'); return; }
    const cloud = data && data.state && Object.keys(data.state).length ? data.state : null;
    if (!cloud) {
      // 云端无存档：尝试从旧版线代站的 progress 表迁移一次
      try {
        const { data: legacy } = await sb.from('progress')
          .select('state').eq('user_id', user.id).maybeSingle();
        const la = legacyCloudToLa(legacy && legacy.state);
        if (la) {
          state.courses.la = mergeCourse(state.courses.la, la);
          setSyncStatus('已迁移旧站进度', 'sync-ok');
        }
      } catch (e) {}
      await syncNow(); return;
    }
    if (cloud.courses) {
      state = mergeStates(state, cloud);
      state.updatedAt = Date.now();
      localStorage.setItem(LS_KEY, JSON.stringify(state));
      await syncNow();
      setSyncStatus('已同步', 'sync-ok');
    } else {
      // 云端存的是旧版线代单科格式 → 并入线代科
      const la = legacyCloudToLa(cloud);
      if (la) state.courses.la = mergeCourse(state.courses.la, la);
      state.updatedAt = Date.now();
      localStorage.setItem(LS_KEY, JSON.stringify(state));
      await syncNow();
      setSyncStatus('已合并旧站数据', 'sync-ok');
    }
  } catch (e) { setSyncStatus('读取云端失败', 'sync-err'); }
}
function displayName(email) {   // 用户名注册的账号显示用户名部分，邮箱注册的显示邮箱
  const m = /^(.+)@xdsz\.local$/.exec(email || '');
  return m ? m[1] : email;
}
function renderAccount() {
  const el = $('#account-area');
  if (!sb) {
    el.innerHTML = '<span class="sync-chip sync-err" title="config.js 未配置 Supabase">云同步未配置</span>';
    return;
  }
  if (user) {
    el.innerHTML = `<span class="user-chip" title="${esc(user.email)}">👤 ${esc(displayName(user.email))}</span>
      <span class="sync-chip sync-ing" id="sync-chip">…</span>
      <button class="btn btn-sm" id="btn-logout">退出</button>`;
    $('#btn-logout').addEventListener('click', logout);
  } else {
    el.innerHTML = `<button class="btn btn-sm btn-primary" id="btn-auth-open">登录 / 注册</button>`;
    $('#btn-auth-open').addEventListener('click', openAuth);
  }
}
function openAuth() {
  $('#auth-msg').textContent = ''; $('#auth-msg').className = 'auth-msg';
  $('#auth-modal').classList.remove('hidden');
  $('#auth-email').focus();
}
function closeAuth() { $('#auth-modal').classList.add('hidden'); }
function switchAuthTab(reg) {
  $('#tab-login').classList.toggle('active', !reg);
  $('#tab-reg').classList.toggle('active', reg);
  $('#auth-submit').textContent = reg ? '注册' : '登录';
  $('#auth-password').autocomplete = reg ? 'new-password' : 'current-password';
  $('#auth-msg').textContent = ''; $('#auth-msg').className = 'auth-msg';
}
async function submitAuth() {
  if (!sb) { $('#auth-msg').textContent = '云同步未配置，请先在 config.js 填入 Supabase 信息'; $('#auth-msg').className = 'auth-msg err'; return; }
  let raw = $('#auth-email').value.trim();
  const password = $('#auth-password').value;
  const isReg = $('#tab-reg').classList.contains('active');
  // 支持用户名注册：不含 @ 的输入自动转成内部账号 xxx@xdsz.local（不发任何邮件）
  let email;
  if (raw.includes('@')) {
    email = raw;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { $('#auth-msg').textContent = '邮箱格式不正确'; $('#auth-msg').className = 'auth-msg err'; return; }
  } else {
    if (!/^[\w一-龥-]{2,20}$/.test(raw)) { $('#auth-msg').textContent = '用户名需 2-20 位，仅限中英文、数字、下划线、连字符'; $('#auth-msg').className = 'auth-msg err'; return; }
    email = raw.toLowerCase() + '@xdsz.local';
  }
  if (password.length < 6) { $('#auth-msg').textContent = '密码至少 6 位'; $('#auth-msg').className = 'auth-msg err'; return; }
  const btn = $('#auth-submit');
  btn.disabled = true; btn.textContent = isReg ? '注册中…' : '登录中…';
  try {
    const { data, error } = isReg
      ? await sb.auth.signUp({ email, password })
      : await sb.auth.signInWithPassword({ email, password });
    if (error) {
      $('#auth-msg').textContent = (isReg && error.message.includes('already registered') ? '该邮箱已注册，请切换到登录' : error.message);
      $('#auth-msg').className = 'auth-msg err';
    } else if (data.session) {
      user = data.session.user;
      closeAuth();
      renderAccount();
      await pullCloud();
      renderCourses();
      renderHome();
    } else {
      $('#auth-msg').textContent = '注册成功！请在邮箱中点击确认链接后再登录';
      $('#auth-msg').className = 'auth-msg ok';
    }
  } catch (e) {
    $('#auth-msg').textContent = '网络错误：' + e.message;
    $('#auth-msg').className = 'auth-msg err';
  }
  btn.disabled = false;
  btn.textContent = isReg ? '注册' : '登录';
}
async function logout() {
  // 先冲刷未同步的进度，再退出登录（signOut 会触发 onAuthStateChange 置空 user）
  if (sb && user) { try { await syncNow(); } catch (e) {} }
  if (sb) { try { await sb.auth.signOut(); } catch (e) {} }
  user = null;
  renderAccount();
  renderCourses();
  renderHome();
}

// ---------------- 启动 ----------------
document.addEventListener('DOMContentLoaded', async () => {
  $$('nav button').forEach(b => b.addEventListener('click', () => show(b.dataset.page)));
  updateHeader();
  chapterOptions($('#chapter-select'), curState().settings.chapter);
  $('#count-select').value = curState().settings.count ?? 10;
  $('#chapter-select').addEventListener('change', e => { curState().settings.chapter = parseInt(e.target.value, 10); save(); });
  $('#count-select').addEventListener('change', e => { curState().settings.count = parseInt(e.target.value, 10); save(); });
  renderAccount();
  $('#tab-login').addEventListener('click', () => switchAuthTab(false));
  $('#tab-reg').addEventListener('click', () => switchAuthTab(true));
  $('#auth-submit').addEventListener('click', submitAuth);
  $('#auth-close').addEventListener('click', closeAuth);
  $('#auth-modal').addEventListener('click', e => { if (e.target.id === 'auth-modal') closeAuth(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !$('#auth-modal').classList.contains('hidden')) submitAuth();
  });
  if (sb) {
    const { data } = await sb.auth.getSession();
    if (data.session) {
      user = data.session.user;
      renderAccount();
      await pullCloud();
    }
    sb.auth.onAuthStateChange((event, session) => {
      user = session ? session.user : null;
      renderAccount();
      if (session) pullCloud().then(() => { renderCourses(); renderHome(); });
      else { renderCourses(); renderHome(); }
    });
    // 页面隐藏/关闭时立即把改动同步到云端
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden' && sb && user) syncNow();
    });
    window.addEventListener('beforeunload', () => { if (sb && user) syncNow(); });
  }
  if (new URLSearchParams(location.search).get('course') === 'c') selectCourse('c');
  else show('courses');
});
