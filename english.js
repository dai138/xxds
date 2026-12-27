/* English exercises use the hub's account, storage and sync engine. */
'use strict';
const EN = {
  bank: () => window.ENGLISH_BANK,
  store() { return state.courses.en.english ||= {}; },
  get(id) { return this.store()[id]?.value; },
  put(id, value) { const previous = this.store()[id]?.at || 0; this.store()[id] = { at: Math.max(Date.now(), previous + 1), value }; save(); },
  session() { return this.get('session'); },
  source(q) { return (q.sources || []).map(s => `${s.homework} 第${s.numbers.join('、')}题`).join('；'); },
  sourceText(obj) { return obj?.answer_source || '答案来源未标注'; },
  optionLabel(q, value) {
    if (!value) return '未记录';
    const i = (q.options || []).indexOf(value);
    return i >= 0 ? `${String.fromCharCode(65 + i)}. ${value}` : value;
  },
  lockedBlank(n, status, val) {
    if (status === 'right' && val) {
      return `<span class="en-blank-locked is-right" data-blank="${n}" data-blank-result="right">（${n} <span class="en-locked-answer">${esc(val)}</span><span class="chip chip-ok">✓ 已答对</span>）</span>`;
    }
    return `<span class="en-blank-locked is-pending" data-blank="${n}" data-blank-result="pending">（${n} 待练）</span>`;
  },
  stat(direction) {
    let r=0,w=0;
    this.bank().filter(q => q.type==='translation' && q.direction===direction).forEach(q => { const s=state.courses.en.q[q.id] || {}; r+=s.r||0; w+=s.w||0; });
    return {r,w,n:r+w,rate:r+w?r/(r+w):null};
  },
  wrong(q) {
    if (q.type==='banked_cloze') return Object.values(this.get('item:'+q.id)?.status || {}).includes('wrong');
    return state.courses.en.q[q.id]?.last === 'w';
  },
  rotate(items, key) {
    if(!items.length) return [];
    const offset=(this.get('rotation:'+key)||0) % items.length;
    return items.slice(offset).concat(items.slice(0,offset));
  },
  orderTranslation(questions, count=5) {
    const a=this.rotate(questions.filter(q=>q.direction==='中译英'), '中译英');
    const b=this.rotate(questions.filter(q=>q.direction==='英译中'), '英译中');
    const sa=this.stat('中译英'), sb=this.stat('英译中');
    const balanced=Math.ceil(count/2);
    const tilted=Math.max(balanced, Math.floor(count*2/3));
    let first=a, second=b, firstCount=Math.min(count, tilted);
    if(sa.n>=3 && sb.n>=3) {
      if(Math.abs(sa.rate-sb.rate)>=0.1) {
        if(sa.rate<sb.rate) { first=a; second=b; } else { first=b; second=a; }
        firstCount=Math.min(count, tilted);
      } else {
        first=a; second=b; firstCount=Math.min(count, balanced);
      }
    }
    const selected=first.slice(0, firstCount).concat(second.slice(0, count-firstCount));
    for(const q of first.concat(second)) if(selected.length<count && !selected.includes(q)) selected.push(q);
    return selected;
  },
  start(type, wrong=false, onlyId=null) {
    let list=this.bank().filter(q => !q.review_reason && (type==='all' || q.type===type) && (!wrong || this.wrong(q)));
    if(onlyId) list=list.filter(q=>q.id===onlyId);
    if(!wrong && !onlyId) {
      if(type==='banked_cloze') {
        const total=list.length;
        list=this.rotate(list, 'banked_cloze').slice(0, 1);
        if(total && list.length) this.put('rotation:banked_cloze', ((this.get('rotation:banked_cloze')||0)+list.length)%total);
      } else if(type==='single') {
        const total=list.length;
        list=this.rotate(list, 'single').slice(0, 10);
        if(total && list.length) this.put('rotation:single', ((this.get('rotation:single')||0)+list.length)%total);
      } else if(type==='translation') {
        const all=this.bank().filter(q=>q.type==='translation' && !q.review_reason);
        list=this.orderTranslation(all, 5);
        for(const direction of ['中译英','英译中']) {
          const total=all.filter(q=>q.direction===direction).length;
          const count=list.filter(q=>q.direction===direction).length;
          if(total) this.put('rotation:'+direction, ((this.get('rotation:'+direction)||0)+count)%total);
        }
      }
    }
    if(!list.length) { alert('暂无可练习的题目。'); return; }
    this.put('session',{ ids:list.map(q=>q.id), index:0, wrong, draft:{}, results:{}, submitted:false, revealed:false });
    show('quiz'); this.render();
  },
  updateDraft(key,value) { const s=this.session(); s.draft[key]=value; this.put('session',s); },
  sessionScore(s) {
    let r=0,w=0;
    Object.values(s.results || {}).forEach(res=>{
      if(!res) return;
      if(res.type==='banked_cloze') {
        Object.values(res.outcomes || {}).forEach(o=>{ if(o.status==='right') r++; else if(o.status==='wrong') w++; });
      } else if(res.type==='single' || res.type==='translation') {
        if(!res.skipped) { if(res.ok) r++; else w++; }
      }
    });
    return {r,w};
  },
  clozeAttempt(q, s, saved) {
    const r=s.results?.[q.id];
    if(r && r.type==='banked_cloze' && r.outcomes && Array.isArray(r.scope)) {
      return { mode: r.mode==='retry'?'retry':'normal', scope: r.scope.map(String), outcomes: r.outcomes };
    }
    // 兼容升级前已保存的会话：从 item 记录与会话草稿还原逐空结果。
    const mode=s.wrong?'retry':'normal';
    const scope=[]; const outcomes={};
    q.blanks.forEach(b=>{
      const n=String(b.number);
      const st=saved.status?.[n];
      const user=saved.values?.[n] || '';
      if(mode==='retry' && st!=='wrong' && !s.draft?.[n]) return;
      scope.push(n);
      outcomes[n]={ answer:user, status: st==='right'?'right': st==='wrong'?'wrong':'pending' };
    });
    if(!scope.length) {
      q.blanks.forEach(b=>{
        const n=String(b.number), st=saved.status?.[n];
        scope.push(n);
        outcomes[n]={ answer:saved.values?.[n] || '', status: st==='right'?'right': st==='wrong'?'wrong':'pending' };
      });
    }
    return { mode, scope, outcomes };
  },
  blankLine(b, outcome, mode='normal', wrongbook=false) {
    const n=String(b.number);
    const status=outcome.status==='right'?'right':outcome.status==='wrong'?'wrong':'pending';
    const userText=outcome.answer || (wrongbook?'未记录（旧版记录）':'未选');
    let mark;
    if(wrongbook) mark='<span class="chip chip-no">✗ 上次答错</span>';
    else if(status==='right') mark='<span class="chip chip-ok">✓ 答对</span>';
    else if(status==='wrong') mark='<span class="chip chip-no">✗ 答错</span>';
    else mark=`<span class="chip chip-miss">${mode==='retry'?'— 未作答（仍待练）':'— 跳过（不计分）'}</span>`;
    const meta=`<div class="fb-opt-exp">${esc(this.sourceText(b))}${b.explanation?' · '+esc(b.explanation):''}</div>`;
    return `<div class="fb-line en-blank-line" data-blank="${n}" data-result="${status}">${mark} 第 ${n} 空　你的答案：<b>${esc(userText)}</b>　正确答案：<b>${esc(b.answer || '')}</b>${meta}</div>`;
  },
  clozeFeedbackHtml(q, attempt, saved) {
    const mode=attempt.mode, scope=attempt.scope, outcomes=attempt.outcomes;
    let right=0, wrong=0, skipped=0;
    const wrongNums=[];
    scope.forEach(n=>{
      const o=outcomes[n]; if(!o) return;
      if(o.status==='right') right++;
      else if(o.status==='wrong') { wrong++; wrongNums.push(n); }
      else skipped++;
    });
    const remaining=q.blanks.map(b=>String(b.number)).filter(n=>saved.status?.[n]==='wrong');
    const extraHeld=mode==='normal'?remaining.filter(n=>!wrongNums.includes(n)):[];
    let line=`答对 <b>${right}/${scope.length}</b> 空`;
    if(mode==='retry') {
      if(wrong) line+=`，答错 ${wrong} 空`;
      if(skipped) line+=`，未作答 ${skipped} 空`;
      if(remaining.length) line+=`，<b>仍错第 ${esc(remaining.join('、'))} 空</b>`;
      else if(scope.length) line+='，错空已全部订正 ✓';
    } else {
      if(wrongNums.length) line+=`，<b>错第 ${esc(wrongNums.join('、'))} 空</b>`;
      if(skipped) line+=`，跳过 ${skipped} 空`;
      if(!wrongNums.length && !skipped && scope.length) line+='，全部答对 ✓';
    }
    const bad=wrongNums.length>0 || (mode==='retry' && remaining.length>0);
    const warn=!bad && (skipped>0 || (mode==='normal' && remaining.length>0));
    const verdict=bad
      ? `<div class="fb-result fb-bad">${mode==='retry'?'✗ 仍有错空':'✗ 回答错误'}</div>`
      : warn
        ? '<div class="fb-result fb-warn">— 未全部作答（跳过不计分）</div>'
        : `<div class="fb-result fb-ok">${mode==='retry'?'✓ 错空已全部订正！':'✓ 回答正确！'}</div>`;
    const skipLabel=mode==='retry'?'未作答':'跳过';
    let html=verdict;
    html+=`<div class="fb-line" id="en-result-summary"><span class="chip chip-ok">✓ 答对 ${right}</span> <span class="chip chip-no">✗ 答错 ${wrong}</span> <span class="chip chip-miss">— ${skipLabel} ${skipped}</span>　${line}</div>`;
    if(extraHeld.length) html+=`<div class="fb-note">📌 错题本仍保留第 ${esc(extraHeld.join('、'))} 空（此前答错、本次跳过未订正）。</div>`;
    if(remaining.length) {
      const label=mode==='retry'?`继续复练错空（${remaining.length} 空）`:`一键复练错空（${remaining.length} 空）`;
      html+=`<button class="btn btn-primary btn-block" id="en-retry-wrong" type="button">${label}</button>`;
    }
    const blankByNo=Object.fromEntries(q.blanks.map(b=>[String(b.number), b]));
    html+='<div class="en-blank-lines">'+scope.map(n=>outcomes[n]&&blankByNo[n]?this.blankLine(blankByNo[n], outcomes[n], mode):'').join('')+'</div>';
    html+='<div class="fb-note">📌 正确答案按题内标注的答案来源（'+esc(q.answer_source || '答案来源未标注')+'）判定，未经老师核验。</div>';
    return html;
  },
  singleOutcome(q, s) {
    const r=s.results?.[q.id];
    if(r && r.type==='single') return { type:'single', choice:r.choice||'', ok:!!r.ok, skipped:!!r.skipped };
    const choice=s.draft?.choice || '';
    if(choice) return { type:'single', choice, ok:choice===q.answer, skipped:false };
    return { type:'single', choice:'', ok:false, skipped:true };
  },
  singleFeedbackHtml(q, outcome) {
    const chosen=outcome.choice || '';
    const skipped=!!outcome.skipped;
    const ok=!skipped && chosen===q.answer;
    const correctIdx=q.options.indexOf(q.answer);
    const chosenIdx=chosen?q.options.indexOf(chosen):-1;
    let html;
    if(skipped) html='<div class="fb-result fb-warn">— 已跳过（不计分）</div>';
    else if(ok) html='<div class="fb-result fb-ok">✓ 回答正确！</div>';
    else html='<div class="fb-result fb-bad">✗ 回答错误</div>';
    html+=`<div class="fb-line" id="en-result-summary">你的答案：<b>${esc(chosen?this.optionLabel(q,chosen):'未选')}</b>${skipped?'':(ok?' ✓':' ✗')}　正确答案：<b>${esc(this.optionLabel(q,q.answer))}</b> ✓（${esc(this.sourceText(q))}）</div>`;
    html+='<div class="fb-options">';
    q.options.forEach((op,i)=>{
      const isCorrect=i===correctIdx, isPicked=i===chosenIdx;
      let cls='', mark='', chip='';
      if(isCorrect) {
        cls='opt-right'; mark='✓';
        chip=isPicked&&ok?'<span class="chip chip-ok">✓ 正确答案 · 你的选择</span>':'<span class="chip chip-ok">✓ 正确答案</span>';
      } else if(isPicked) {
        cls='opt-wrong'; mark='✗';
        chip='<span class="chip chip-no">✗ 你的选择（答错）</span>';
      }
      const exp=isCorrect?`<div class="fb-opt-exp">${esc(q.explanation || '')}</div>`:'';
      html+=`<div class="fb-opt ${cls}"><span class="opt-tag">${String.fromCharCode(65+i)}${mark}</span><div><div class="fb-opt-text">${esc(op)}${chip?' '+chip:''}</div>${exp}</div></div>`;
    });
    html+='</div>';
    html+=`<div class="fb-note">📌 答案来源：${esc(this.sourceText(q))}；正确答案按题内标注的来源判定，未经老师核验。</div>`;
    return html;
  },
  translationHint(q, text) {
    const engine=window.EnglishTranslationRules;
    if(!engine) return '<div class="en-rule-note">本地辅助评分暂不可用，请对照原文和参考译文自行判断。</div>';
    const result=engine.evaluate(q,text);
    if(result.empty) return '<div class="en-rule-note">请先输入译文，再查看信息点提示。</div>';
    if(result.copied) return '<div class="en-rule-note">输入内容与原文相同，请尝试翻译后再自评。</div>';
    if(result.unavailable) return '<div class="en-rule-note">本题暂无本地规则，请自行对照原文与参考译文。</div>';
    const items=xs=>xs.length?xs.map(x=>esc(x)).join('；'):'无';
    const draft=this.session()?.draft || {};
    const structured=result.structured;
    const suggestion=(value,hint)=>`<div class="en-rule-note">${value === null || value === undefined ? '建议分：待确认' : `建议分：${value} / 5`} · ${esc(hint || '此题暂缺可靠规则，请自行判断。')}</div>`;
    const pick=(key,label)=>`<label>${label}自评分 <select data-en-self-score="${key}"><option value="">待确认</option>${[0,1,2,3,4,5].map(n=>`<option value="${n}" ${String(draft[key] ?? '')===String(n)?'selected':''}>${n}</option>`).join('')}</select> / 5</label>`;
    const complete=draft.grammarScore !== undefined && draft.grammarScore !== '' && draft.meaningScore !== undefined && draft.meaningScore !== '';
    return `<div class="en-rule-title">语法（5 分）</div><div class="en-rule-note">${q.direction==='中译英'?'检查时态、主谓一致、语态和句子结构；等义句式可接受。':'检查中文语序、搭配和表达是否通顺；自然改写可接受。'}本地规则不能完整判断语法。</div>${suggestion(structured?.grammar, structured?.grammarHint)}${structured?.grammarBad?'<div class="en-rule-warning">句式可能存在语法错误，请核对。</div>':''}${result.grammar.map(w=>`<div class="en-rule-warning">${esc(w)}</div>`).join('')}${pick('grammarScore','语法')}<div class="en-rule-title">语义（5 分）</div><div class="en-rule-note">请对照原文核对事实关系、时间、数量和否定，未匹配不代表遗漏或错误。</div>${suggestion(structured?.meaning, structured?.meaningHint)}${structured?.bad?'<div class="en-rule-warning">发现可能与原文矛盾的表达，请核对。</div>':''}<div><b>可参考的词语线索：</b>${items(result.matched)}</div><div><b>建议自行核对的信息点：</b>${items(result.review)}</div>${result.warnings.map(w=>`<div class="en-rule-warning">${esc(w)}</div>`).join('')}${pick('meaningScore','语义')}<div class="en-rule-note">${complete?`自评合计 ${Number(draft.grammarScore)+Number(draft.meaningScore)} / 10`:'合计待确认：请自行填写两个分项。'} 分项分数仅供参考，不计入正确率或错题；请结合参考译文决定是否掌握。</div>`;
  },
  render() {
    const s=this.session(); if(!s) return;
    const q=this.bank().find(x=>x.id===s.ids[s.index]);
    $('#quiz-progress').style.width = (100*s.index/s.ids.length)+'%';
    const score=this.sessionScore(s);
    $('#quiz-score').textContent=`本次：对 ${score.r} · 错 ${score.w}`;
    if(!q) {
      $('#quiz-title').textContent='本轮练习完成';
      $('#quiz-progress').style.width='100%';
      const rate=score.r+score.w?Math.round(100*score.r/(score.r+score.w)):0;
      $('#quiz-body').innerHTML=`<div class="finish-box"><div class="finish-emoji">🎉</div><div class="finish-title">本轮完成</div><div class="finish-line">正确 <b>${score.r}</b> · 错误 <b>${score.w}</b>${score.r+score.w?` · 正确率 <b>${rate}%</b>`:''}</div>${score.w?`<div class="finish-tip">💡 答错的题或错空已记入错题本，可点击「查看错题本」复练。</div>`:''}<div class="finish-btns"><button class="btn btn-primary" onclick="show('home')">返回题型</button><button class="btn" onclick="show('wrong')">查看错题本</button></div></div>`;
      return;
    }
    $('#quiz-title').textContent=`${s.wrong?'错题复练 · ':''}第 ${s.index+1} / ${s.ids.length} 题`;
    const saved=this.get('item:'+q.id) || {status:{},values:{}};
    const meta=q.type==='banked_cloze'
      ? '<span class="chip">英语</span><span class="chip chip-blank">选词填空</span>'
      : q.type==='single'
        ? '<span class="chip">英语</span><span class="chip chip-topic">单选题</span>'
        : `<span class="chip">英语</span><span class="chip chip-topic">翻译 · ${esc(q.direction || '')}</span>`;
    let html=`<div class="q-meta">${meta}</div><div class="en-source">原题来源：${esc(this.source(q))}</div>`;
    if(q.type==='banked_cloze') {
      const attempt=s.submitted?this.clozeAttempt(q, s, saved):null;
      const outcomes=attempt?.outcomes || {};
      const mode=attempt?.mode || (s.wrong?'retry':'normal');
      const blankByNo=Object.fromEntries(q.blanks.map(b=>[String(b.number), b]));
      html+=`<div class="en-passage">${esc(q.directions)}</div><div class="en-bank">${q.options.map(o=>`${esc(o.label)}. ${esc(o.text)}`).join('　')}</div><div class="en-passage">`;
      html+=esc(q.passage).replace(/\{(\d+)\}/g,(_,n)=>{
        const b=blankByNo[n] || {answer:''};
        if(s.submitted && attempt) {
          const o=outcomes[n];
          if(o) {
            const status=o.status==='right'?'right':o.status==='wrong'?'wrong':'pending';
            const chosen=o.answer || '';
            const chip=status==='right'?'<span class="chip chip-ok">✓ 答对</span>':status==='wrong'?'<span class="chip chip-no">✗ 答错</span>':`<span class="chip chip-miss">${mode==='retry'?'— 未作答':'— 跳过'}</span>`;
            const stateWord=status==='right'?'答对':status==='wrong'?'答错':(mode==='retry'?'未作答，仍待练':'跳过，不计分');
            const aria=`第${n}空，${stateWord}，你的答案 ${chosen||'未选'}，正确答案 ${b.answer||''}`;
            const opts=`<option value="">跳过</option>${q.options.map(opt=>`<option value="${esc(opt.text)}" ${chosen===opt.text?'selected':''}>${esc(opt.text)}</option>`).join('')}`;
            return `<label class="en-blank-result is-${status}" data-blank="${n}" data-blank-result="${status}">（${n}<select class="en-select-${status}" data-blank="${n}" aria-label="${esc(aria)}"${status==='wrong'?' aria-invalid="true"':''} disabled>${opts}</select>${chip}）</label>`;
          }
          return this.lockedBlank(n, saved.status?.[n], saved.values?.[n] || '');
        }
        const locked=s.wrong && saved.status?.[n]!=='wrong';
        const val=locked?(saved.values?.[n]||''):(s.draft?.[n]||'');
        if(locked) return this.lockedBlank(n, saved.status?.[n], val);
        return `<label>（${n}<select aria-label="第${n}空" data-blank="${n}" ${s.submitted?'disabled':''}><option value="">跳过</option>${q.options.map(o=>`<option value="${esc(o.text)}" ${val===o.text?'selected':''}>${esc(o.text)}</option>`).join('')}</select>）</label>`;
      });
      html+='</div>';
      if(s.submitted && attempt) {
        html+=`<div id="feedback" class="done en-feedback" role="status" aria-live="polite">${this.clozeFeedbackHtml(q, attempt, saved)}</div>`;
        html+='<div id="next-area"><button class="btn btn-primary btn-block" id="en-next">下一题（Enter）</button></div>';
      } else {
        html+='<button class="btn btn-primary btn-block" id="en-submit">提交答案（Enter）</button>';
      }
    } else if(q.type==='single') {
      html+=`<div class="q-stem">${esc(q.stem)}</div><div class="options" role="group" aria-label="题目选项">`;
      html+=q.options.map((v,i)=>`<button type="button" class="option" data-en-index="${i}"><span class="opt-tag">${String.fromCharCode(65+i)}</span><span>${esc(v)}</span></button>`).join('');
      html+='</div>';
      if(!s.submitted) html+='<div class="en-actions"><button class="btn" id="en-skip" type="button">跳过（不计分）</button></div>';
      if(s.submitted) {
        html+=`<div id="feedback" class="done en-feedback" role="status" aria-live="polite">${this.singleFeedbackHtml(q, this.singleOutcome(q,s))}</div>`;
        html+='<div id="next-area"><button class="btn btn-primary btn-block" id="en-next">下一题（Enter）</button></div>';
      } else {
        html+='<div id="feedback" class="en-feedback"></div>';
      }
    } else {
      html+=`<div class="en-passage">${esc(q.prompt)}</div><textarea class="en-text" placeholder="先写下你的译文" ${s.submitted?'disabled':''}>${esc(s.draft.text||'')}</textarea>`;
      const res=s.results?.[q.id];
      const showRef=s.revealed || (s.submitted && res && res.type==='translation' && !res.skipped);
      if(showRef) {
        html+=`<div id="en-rule-feedback" class="en-rule-feedback" aria-live="polite">${this.translationHint(q,s.draft?.text||'')}</div>`;
        html+=`<div class="essay-ans"><pre>参考译文（${esc(q.answer_source || '来源未标注')}）：${esc(q.answer)}\n${esc(q.explanation || '')}\n请结合原意、题目给定词语和关键语法自评，等义译法可接受。</pre></div>`;
      }
      if(!s.submitted && !s.revealed) {
        html+='<div class="en-actions"><button class="btn btn-primary" id="en-reveal">查看参考译文</button><button class="btn" id="en-skip">跳过（不计分）</button></div>';
      } else if(!s.submitted && s.revealed) {
        html+='<div class="essay-grade-tip">对照参考译文自评（AI 参考答案，等义译法可接受）</div><div class="finish-btns"><button class="btn btn-bad" id="en-wrong">✗ 还需练习</button><button class="btn btn-ok" id="en-right">✓ 答对了</button></div><div class="en-actions"><button class="btn" id="en-skip">跳过（不计分）</button></div>';
      }
      if(s.submitted) {
        let fb;
        if(res && res.type==='translation' && res.skipped) {
          fb='<div class="fb-result fb-warn">— 已跳过（不计分）</div>';
        } else if(res && res.type==='translation') {
          fb=`<div class="fb-result ${res.ok?'fb-ok':'fb-bad'}">${res.ok?'✓ 已自评：掌握了':'✗ 已自评：还需练习（已记入错题本）'}</div>`;
        } else {
          fb=`<div class="fb-result fb-warn">${s.revealed?'— 已查看参考译文（旧版记录，未保存自评结果）':'— 已跳过（不计分）'}</div>`;
        }
        fb+=`<div class="fb-note">📌 ${esc(this.sourceText(q))}：参考译文与解析仅供自评参考，未经老师核验。</div>`;
        html+=`<div id="feedback" class="done en-feedback" role="status" aria-live="polite">${fb}</div>`;
        html+='<div id="next-area"><button class="btn btn-primary btn-block" id="en-next">下一题（Enter）</button></div>';
      }
    }
    $('#quiz-body').innerHTML=html;
    document.querySelectorAll('#quiz-body .option[data-en-index]').forEach(el=>el.onclick=()=>{
      if(this.session()?.submitted) return;
      this.submit(q, q.options[parseInt(el.dataset.enIndex, 10)]);
    });
    document.querySelectorAll('select[data-blank]').forEach(el=>el.onchange=()=>{
      const cur=this.session(); if(!cur) return;
      const curSaved=this.get('item:'+q.id) || saved;
      const vals=Object.entries(cur.draft).filter(([k,v])=>k!==el.dataset.blank && v).map(([,v])=>v);
      if(cur.wrong) Object.entries(curSaved.values||{}).forEach(([k,v])=>{if(curSaved.status?.[k]==='right') vals.push(v)});
      if(el.value && vals.includes(el.value)) { alert('每个词在本篇中最多使用一次。'); el.value=cur.draft[el.dataset.blank]||''; return; }
      this.updateDraft(el.dataset.blank,el.value);
    });
    const area=document.querySelector('.en-text'); if(area) area.oninput=()=>{const cur=this.session(); if(!cur)return; cur.draft ||= {}; cur.draft.text=area.value; delete cur.draft.grammarScore; delete cur.draft.meaningScore; this.put('session',cur); const panel=document.getElementById('en-rule-feedback'); if(panel) panel.innerHTML=this.translationHint(q,area.value);};
    const scorePanel=document.getElementById('en-rule-feedback');
    if(scorePanel) scorePanel.onchange=e=>{const key=e.target.dataset.enSelfScore; if(!key)return; this.updateDraft(key,e.target.value); scorePanel.innerHTML=this.translationHint(q,area?.value||'');};
    const bind=(id,fn)=>{const e=document.getElementById(id); if(e)e.onclick=fn};
    bind('en-submit',()=>this.submit(q));
    bind('en-reveal',()=>{const cur=this.session(); if(!cur) return; if(!(cur.draft?.text||'').trim()){alert('请先写下译文，或选择跳过。');return;} cur.revealed=true; this.put('session',cur); this.render();});
    bind('en-right',()=>this.grade(q,true)); bind('en-wrong',()=>this.grade(q,false));
    bind('en-skip',()=>{
      const cur=this.session(); if(!cur) return;
      cur.submitted=true;
      cur.results ||= {};
      if(q.type==='single') cur.results[q.id]={ type:'single', choice:'', ok:false, skipped:true };
      else if(q.type==='translation') cur.results[q.id]={ type:'translation', ok:false, skipped:true };
      this.put('session',cur); this.render();
    });
    bind('en-next',()=>{const cur=this.session(); if(!cur) return; cur.index++; cur.draft={}; cur.submitted=false; cur.revealed=false; this.put('session',cur); this.render();});
    bind('en-retry-wrong',()=>this.start('all', true, q.id));
  },
  submit(q, picked=null) {
    const s=this.session(); if(!s || s.submitted || q.review_reason) return;
    s.results ||= {};
    if(q.type==='single') {
      const choice=typeof picked==='string'?picked:(s.draft?.choice||'');
      if(!choice) {alert('请选择答案，或选择跳过。');return;}
      const ok=choice===q.answer;
      recordAnswer({id:q.id,ch:1,topic:'单选'},ok);
      const rec=state.courses.en.q[q.id]; if(rec) rec.chosen=choice;
      s.draft ||= {}; s.draft.choice=choice;
      s.results[q.id]={ type:'single', choice, ok, skipped:false };
    } else {
      const item=this.get('item:'+q.id) || {status:{},values:{}};
      const scope=q.blanks.map(b=>String(b.number)).filter(n=>!s.wrong || item.status[n]==='wrong');
      const outcomes={};
      for(const b of q.blanks) {
        const n=String(b.number); if(!scope.includes(n)) continue;
        const val=s.draft[n] || '';
        if(!val) {
          if(!s.wrong && item.status[n]!=='wrong') {item.status[n]='pending';delete item.values[n];}
          outcomes[n]={ answer:'', status:'pending' };
          continue;
        }
        const ok=val===b.answer; recordAnswer({id:q.id+':'+n,ch:1,topic:'选词填空'},ok);
        item.status[n]=ok?'right':'wrong'; item.values[n]=val;
        outcomes[n]={ answer:val, status:ok?'right':'wrong' };
      }
      this.put('item:'+q.id,item);
      s.results[q.id]={ type:'banked_cloze', mode:s.wrong?'retry':'normal', scope, outcomes };
    }
    s.submitted=true;this.put('session',s);this.render();
  },
  grade(q,ok) {
    const s=this.session(); if(s.submitted || !s.revealed)return;
    recordAnswer({id:q.id,ch:1,topic:q.direction},ok);
    s.results ||= {};
    s.results[q.id]={ type:'translation', ok:!!ok, skipped:false };
    s.submitted=true;this.put('session',s);this.render();
  }
};
function renderEnglishHome() {
  $('#standard-home').classList.add('hidden'); $('#english-home').classList.remove('hidden');
  const all=EN.bank(), qs=all.filter(q=>!q.review_reason), review=all.filter(q=>q.review_reason), session=EN.session();
  $('#english-home').innerHTML=`<h3>英语 · 选择题型</h3><p>目前接入 ${qs.filter(q=>q.type==='banked_cloze').length} 篇选词填空、${qs.filter(q=>q.type==='single').length} 道单选、${qs.filter(q=>q.type==='translation').length} 道翻译。九份作业均已收齐，答案来源见题目。</p><div class="mode-grid"><div class="mode-card" onclick="EN.start('banked_cloze')"><div class="mc-title">选词填空</div><div class="mc-desc">每轮 1 篇（10 空），逐空判分，交卷后标出错空</div></div><div class="mode-card" onclick="EN.start('single')"><div class="mc-title">单选题</div><div class="mc-desc">每轮 10 题，点选项立即判分，标出正确项与错选项</div></div><div class="mode-card" onclick="EN.start('translation')"><div class="mc-title">翻译混练</div><div class="mc-desc">每轮 5 题，对照参考译文自评，按方向正确率调配</div></div></div>${session && session.index<session.ids.length?'<div class="en-actions"><button class="btn btn-primary" onclick="show(\'quiz\');EN.render()">继续上次练习</button></div>':''}<div class="home-tip">草稿自动保存；跳过不计分。登录后与其他科目一起同步。</div>${review.length?`<details><summary>待核验原题（${review.length} 题，不计入可练数量）</summary>${review.map(q=>`<div class="wrong-item"><div class="en-source">${esc(EN.source(q))} · ${esc(q.review_reason)}</div><div>${esc(q.stem)}</div><div>${q.options.map((x,i)=>`${'ABCD'[i]}. ${esc(x)}`).join('　')}</div><div class="en-source">待核验参考：${esc(q.answer)}（${esc(q.answer_source)}，不能据此判分）</div></div>`).join('')}</details>`:''}`;
}
function renderEnglishWrong() {
 const all=EN.bank().filter(q=>EN.wrong(q)), qs=all.filter(q=>!q.review_reason), review=all.filter(q=>q.review_reason);
 const items=qs.length?`<h3>英语错题（${qs.length}）</h3><p>共 ${qs.length} 道题有待复练；选词填空只重做错空，已答对的词保留。</p>${qs.map(q=>{
   if(q.type==='banked_cloze') {
     const item=EN.get('item:'+q.id) || {status:{},values:{}};
     const wrongBlanks=q.blanks.filter(b=>item.status?.[String(b.number)]==='wrong');
     const rows=wrongBlanks.map(b=>EN.blankLine(b,{answer:item.values?.[String(b.number)]||'',status:'wrong'},'wrongbook',true)).join('');
     return `<div class="wrong-item en-wrong-item" data-type="banked_cloze" data-question-id="${esc(q.id)}">
       <div class="wrong-head"><span class="chip">选词填空</span><span class="wrong-cnt">错 ${wrongBlanks.length} 空</span></div>
       <div class="wrong-stem">${esc(q.passage.slice(0,100))}…</div>
       ${rows}
     </div>`;
   }
   if(q.type==='single') {
     const rec=state.courses.en.q[q.id] || {};
     const chosen=rec.chosen || '';
     const source=EN.sourceText(q);
     const times=wrongCount(rec);
     const your=chosen?EN.optionLabel(q,chosen):'未记录（旧版记录）';
     return `<div class="wrong-item en-wrong-item" data-type="single" data-question-id="${esc(q.id)}">
       <div class="wrong-head"><span class="chip">单选题</span><span class="wrong-cnt">上次答错${times?` · 错 ${times} 次`:''}</span></div>
       <div class="wrong-stem">${esc(q.stem)}</div>
       <div class="fb-line"><span class="chip chip-no">✗ 答错</span> 你的答案：<b>${esc(your)}</b>　正确答案：<b>${esc(EN.optionLabel(q, q.answer))}</b><div class="fb-opt-exp">${esc(source)}${q.explanation?' · '+esc(q.explanation):''}</div></div>
     </div>`;
   }
   const source=EN.sourceText(q);
   return `<div class="wrong-item en-wrong-item" data-type="translation" data-question-id="${esc(q.id)}">
     <div class="wrong-head"><span class="chip">${esc(q.direction || '翻译')}</span><span class="wrong-cnt">上次自评：还需练习</span></div>
     <div class="wrong-stem">${esc(q.prompt)}</div>
     <div class="fb-line"><span class="chip chip-no">✗ 需练习</span> 参考译文：<b>${esc(q.answer)}</b><div class="fb-opt-exp">${esc(source)}${q.explanation?' · '+esc(q.explanation):''}</div></div>
   </div>`;
 }).join('')}<div class="finish-btns"><button class="btn btn-primary" onclick="EN.start('all',true)">开始错题复练</button></div>`:'<div class="empty">暂无可复练错题。</div>';
 const flagged=review.length?`<h3>待核验的原有错题（${review.length}）</h3><p>原有记录保留，待核验完成前不参与判分和复练。</p>${review.map(q=>`<div class="wrong-item">${esc(q.stem||q.prompt)}<div class="en-source">${esc(q.review_reason)} · ${esc(EN.source(q))}</div></div>`).join('')}`:'';
 $('#wrong-body').innerHTML=items+flagged;
}
function renderEnglishStats() {
 const rows=['中译英','英译中'].map(d=>{const s=EN.stat(d);return `<div class="wrong-item">${d}：${s.n?`答对 ${s.r}，答错 ${s.w}，正确率 ${Math.round(s.rate*100)}%`:'暂无数据'}</div>`}).join('');
 const singles=EN.bank().filter(q=>q.type==='single' && !q.review_reason);let sr=0,sw=0;
 singles.forEach(q=>{const rec=state.courses.en.q[q.id]||{};sr+=rec.r||0;sw+=rec.w||0;});
 const singleRow=`<div class="wrong-item">单选题：${sr+sw?`答对 ${sr} 题次，答错 ${sw} 题次，正确率 ${Math.round(sr/(sr+sw)*100)}%`:'暂无数据'}</div>`;
 const cloze=EN.bank().filter(q=>q.type==='banked_cloze');let r=0,w=0,pending=0;
 cloze.forEach(q=>{q.blanks.forEach(b=>{const rec=state.courses.en.q[q.id+':'+b.number]||{};r+=rec.r||0;w+=rec.w||0; if(EN.get('item:'+q.id)?.status?.[b.number]==='pending')pending++;})});
 $('#stats-body').innerHTML=`<h3>英语练习统计</h3>${singleRow}${rows}<div class="wrong-item">选词填空：答对 ${r} 空次，答错 ${w} 空次，${r+w?'正确率 '+Math.round(r/(r+w)*100)+'%':'暂无正确率'}；已跳过 ${pending} 空待练。</div><p>翻译每轮 5 题；至少两方向各自评 3 次后按正确率调整；差距小于 10 个百分点时尽量均分。</p><p>其他科目的进度请切换课程查看；英语进度随账号一起同步。</p>`;
}
// 英语作答页沿用系统 Enter/数字键习惯，并阻止其他科目的通用按键处理误触英语题目。
if (typeof document !== 'undefined') {
  document.addEventListener('keydown', e => {
    if (e.isComposing) return;
    const quizPage=document.getElementById('page-quiz');
    const auth=document.getElementById('auth-modal');
    if(!quizPage || quizPage.classList.contains('hidden')) return;
    if(auth && !auth.classList.contains('hidden')) return;
    if(typeof state==='undefined' || !state.ui || state.ui.cur!=='en') return;
    if(e.key==='Enter' && e.target && e.target.tagName === 'TEXTAREA') { e.stopImmediatePropagation(); return; }
    if(e.key==='Enter' || /^[1-4]$/.test(e.key)) e.stopImmediatePropagation();
    const fb=document.getElementById('feedback');
    const answered=!!(fb && fb.classList.contains('done'));
    if(e.key==='Enter') {
      if(answered) { const n=document.getElementById('en-next'); if(n){e.preventDefault(); n.click();} }
      else { const sb=document.getElementById('en-submit'); if(sb){e.preventDefault(); sb.click();} }
      return;
    }
    const n=parseInt(e.key,10);
    if(!answered && n>=1 && n<=4) {
      const opts=document.querySelectorAll('#quiz-body .option[data-en-index]');
      if(opts.length) { e.preventDefault(); if(opts[n-1]) opts[n-1].click(); }
    }
  }, true);
}
