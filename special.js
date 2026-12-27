/* 专项练习只读取现有答题记录，不修改或迁移旧进度。 */
'use strict';
const SPECIAL = {
  count(q, kind) {
    if (state.ui.cur === 'en' && q.type === 'banked_cloze') {
      // 旧版只记录每空的作答，无法还原整篇提交次数。
      return Math.max(0, ...q.blanks.map(b => this.recordCount(curState().q[q.id + ':' + b.number])));
    }
    return this.recordCount(curState()[kind][q.id]);
  },
  recordCount(r) { return Math.max(0, Number(r?.r) || 0) + Math.max(0, Number(r?.w) || 0); },
  types() {
    if (state.ui.cur === 'en') return [['single','单选题'],['banked_cloze','选词填空（按篇）'],['translation','翻译自评']];
    const result = [...new Set(BANK().map(q => q.type))].map(type => [type, ({single:'单选题',multi:'多选题',judge:'判断题',blank:'填空题'})[type] || type]);
    if (ESSAYS().length) result.push(['essay', state.ui.cur === 'c' ? '程序设计自评' : '大题自评']);
    return result;
  },
  list() {
    const type = $('#special-type').value, ch = Number($('#special-chapter').value);
    const isEnglish = state.ui.cur === 'en';
    const kind = type === 'essay' ? 'e' : 'q';
    const bank = isEnglish ? EN.bank().filter(q => !q.review_reason && q.type === type) : type === 'essay' ? ESSAYS() : BANK().filter(q => q.type === type);
    return {kind, items: bank.filter(q => !ch || q.ch === ch)};
  },
  update() {
    const {items,kind} = this.list();
    const unseen = items.filter(q => this.count(q,kind) === 0).length;
    const seen = items.length - unseen;
    $('#special-unseen-count').textContent = unseen;
    $('#special-less-count').textContent = seen;
    $('#special-empty').textContent = items.length ? '' : '当前筛选下没有可练习的题目。';
  },
  start(mode) {
    const {items,kind} = this.list();
    // 先打乱，再稳定排序，让同次数的题随机排列。
    for (let i=items.length-1;i>0;i--) { const j=Math.floor(Math.random()*(i+1)); [items[i],items[j]]=[items[j],items[i]]; }
    const selected = items.filter(q => mode === 'unseen' ? this.count(q,kind) === 0 : this.count(q,kind) > 0);
    if (mode === 'less') selected.sort((a,b) => this.count(a,kind)-this.count(b,kind));
    const limit = Number($('#special-count').value);
    const ids = (limit ? selected.slice(0,limit) : selected).map(q=>q.id);
    if (!ids.length) { $('#special-empty').textContent = mode === 'unseen' ? '当前筛选下没有未做题。' : '当前筛选下没有已做题。'; return; }
    if (state.ui.cur === 'en') {
      EN.put('session',{ids,index:0,wrong:false,draft:{},results:{},submitted:false,revealed:false});
      show('quiz'); EN.render();
    } else if (kind === 'e' && state.ui.cur === 'c') {
      CPROG.writeSession({ids,idx:0,mode:'special',results:{},revealed:{},done:false});
      show('quiz'); CPROG.render();
    } else if (kind === 'e') {
      essay.idx=0; essay.used=new Set(); essay.showAns=false; essay.specialIds=ids;
      show('quiz'); essay.pick();
    } else {
      quiz.mode='special'; quiz.ch=0; quiz.count=ids.length; quiz.specialIds=ids;
      quiz.session=[]; quiz.used=new Set(); quiz.idx=0; quiz.sessionR=0; quiz.sessionW=0;
      show('quiz'); quiz.next();
    }
  }
};
function renderSpecialHome() {
  const el=$('#special-home'), types=SPECIAL.types();
  const chapters = state.ui.cur === 'en' ? [] : CHAPTERS().map((name,i)=>[i+1,name]);
  el.innerHTML=`<div class="home-tip"><b>专项练习</b><div class="settings-row"><label>题型：</label><select id="special-type">${types.map(([v,t])=>`<option value="${esc(v)}">${esc(t)}</option>`).join('')}</select>${chapters.length ? `<label>部分：</label><select id="special-chapter"><option value="0">全部部分</option>${chapters.map(([v,t])=>`<option value="${v}">${esc(t)}</option>`).join('')}</select>` : '<select id="special-chapter" class="hidden"><option value="0">全部</option></select>'}<label>每轮：</label><select id="special-count"><option value="0">全部</option><option value="10">10 题</option><option value="20">20 题</option><option value="30">30 题</option></select></div><div class="finish-btns"><button class="btn btn-primary" onclick="SPECIAL.start('unseen')">只刷未做题（<span id="special-unseen-count">0</span>）</button><button class="btn" onclick="SPECIAL.start('less')">少做题优先（<span id="special-less-count">0</span>）</button></div><div id="special-empty" role="status"></div><p>未做题为现有记录作答 0 次；少做题只包含已做题，按累计次数从少到多，同次数随机、本轮不重复。仅提交答案或完成自评计次。旧版跨设备记录可能不完整，旧版模拟考试未答题也可能被计入，次数以现存记录为准。${state.ui.cur === 'en' ? '英语选词填空按篇练习：旧记录只有逐空次数，整篇次数取各空次数最大值，可能低估实际提交次数。' : ''}</p></div>`;
  $('#special-type').onchange=()=>SPECIAL.update(); $('#special-chapter').onchange=()=>SPECIAL.update(); SPECIAL.update();
}
