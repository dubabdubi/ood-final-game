// 화면과 채점: 표·코드 칸은 하나라도 틀리면 0점 (시험처럼 부분점수 없음)
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ox = OX.map(([q, a, why]) => ({ t: 'ox', s: 'ox', name: 'OX', q, a: !!a, why }));
const essay = ESSAY.map(([q, model]) => ({ t: 'essay', s: 'essay', name: '서술형', q, model }));
const code = CODE.map(([name, c, why]) => ({ t: 'fill', s: 'code', name, q: `<b>${name}</b> — 빈칸을 채우시오 (Java)`, parts: [{ code: c }], why }));
const one = a => { let d = []; return () => { if (!d.length) d = shuf(a); return d.pop(); }; };  // 다 나올 때까지 안 겹치게
const [oxD, codeD, essD] = [one(ox), one(code), one(essay)];
const GENS = {
  dp: [genEdit, genKnap, genFloyd, genCoin, genChain, genRod],
  gr: [genHuff, genFrac, genSet, genJob],
  so: [genQuick, genLSD, genLoser, genExt],
  ap: [genTSP, genBin, genAJob],
  code: rng(4).map(() => codeD),
  ox: [...rng(14).map(() => oxD), genTime, genTime, genTime, genOdd, genOdd, genOdd],
  essay: rng(5).map(() => essD),
  mock: [genEdit, genKnap, genFloyd, genHuff, genLoser, genTSP, genQuick, genCoin, essD, codeD, codeD, genTime, genOdd],
};
const STAGES = [
  ['mock', '실전 모의고사', '족보 유형 13문제 (표 7 · 서술 1 · 코드 2 · 객관 3). 부분점수 없음!'],
  ['dp', 'DP 표 채우기', '편집거리 · 0-1 배낭 · 플로이드 A0~A3 · DP 동전 · 연속 행렬 · 막대 자르기'],
  ['gr', '그리디', '허프만 코드·총 비트 · 부분 배낭 · 집합 커버 · 작업 스케줄링'],
  ['so', '분할정복 · 정렬', '퀵정렬 과정·swap 수 · LSD 기수정렬 · 루저 트리 배열 · 외부정렬 pass'],
  ['ap', '근사 알고리즘', 'MST 로 TSP 경로 · 통채우기 4가지 · 근사 작업 스케줄링'],
  ['code', '자바 코드 빈칸', '강의·실습 코드 손코딩. 칸 하나라도 틀리면 0점'],
  ['ox', 'OX · 시간복잡도', 'OX 14 + 시간복잡도 3 + 성질이 다른 것 3'],
  ['essay', '서술형', '근사비율 증명 등. 직접 쓰고 모범답안과 비교해 스스로 채점'],
];
const DRILL = [['편집거리', genEdit], ['0-1 배낭', genKnap], ['플로이드', genFloyd], ['DP 동전', genCoin], ['연속 행렬', genChain], ['막대 자르기', genRod], ['허프만', genHuff], ['부분 배낭', genFrac], ['집합 커버', genSet], ['작업 스케줄링', genJob],
  ['퀵정렬 과정', genQuick], ['LSD', genLSD], ['루저 트리', genLoser], ['외부정렬', genExt], ['TSP 근사', genTSP], ['통채우기', genBin], ['근사 작업 스케줄링', genAJob], ['시간복잡도', genTime], ['성질 다른 것', genOdd]];
const KEY = 'al-final-game-v1';
let save = { best: {}, wrong: [] };
try { Object.assign(save, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { }
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) { } };
const GM = document.getElementById('p-game');
let st = null, K = [];

// 답 비교용 정리: 공백·끝 세미콜론 무시, ∞ 표기 통일, 숫자는 007 = 7
const nrm = (s, seq) => {
  s = String(s).toLowerCase().replace(/\s+/g, '').replace(/;+$/, '');
  if (seq) s = s.replace(/[,→>\-\/·]/g, '');
  if (/^(inf|infinity|무한|무한대)$/.test(s)) s = '∞';
  if (/^-?\d+(\.\d+)?$/.test(s)) s = String(+s);
  return s;
};
const inp = (a, seq, w) => { K.push({ a, seq }); return `<input class="in" data-i="${K.length - 1}"${w ? ` style="width:${w}ch"` : ''} autocomplete="off" spellcheck="false" autocapitalize="off">`; };

function partHtml(p) {
  if (p.grid) {
    const g = p.grid;
    return `<div class="scroll"><table class="gt">${g.cap ? `<caption>${g.cap}</caption>` : ''}<tr><th>${g.cn}</th>${g.ch.map(h => `<th>${h}</th>`).join('')}</tr>${g.a.map((r, i) => `<tr><th>${g.rh[i]}</th>${r.map(c => c === null ? '<td class="x"></td>' : c[0] === '#' ? `<td class="gv">${c.slice(1)}</td>` : `<td>${inp([c])}</td>`).join('')}</tr>`).join('')}</table></div>`;
  }
  if (p.code) { let n = 0; return `<pre class="code">${p.code.split(/⟦(.*?)⟧/).map((s, i) => i % 2 ? `<b class="bn">${'①②③④⑤⑥⑦⑧'[n++]}</b>${inp(s.split('|'), 0, Math.max(8, Math.ceil(s.split('|')[0].length / 8) * 8 + 2))}` : esc(s)).join('')}</pre>`; }
  return `<label class="ln"><span>${p.line}</span>${inp(p.a, p.seq)}</label>`;
}

function home() {
  st = null;
  GM.innerHTML = `<div class="stats"><span><b>${Object.keys(save.best).length}</b>/${STAGES.length} 스테이지 기록</span><span><b>${save.wrong.length}</b>오답노트</span></div>
  <div class="grid">${STAGES.map(([id, nm, d], i) => { const b = save.best[id]; return `<button class="stage${id === 'mock' ? ' boss' : ''}" data-s="${id}"><span class="n">${id === 'mock' ? 'FINAL' : 'STAGE ' + i} · ${GENS[id].length}문제</span><h3>${nm}</h3><span>${d}</span><span class="best"><span>${b ? `최고 ${b.right}/${b.n} 정답` : '아직 기록 없음'}</span><span class="rk">${b ? b.rank : '–'}</span></span></button>`; }).join('')}</div>
  <h2 class="h2">한 유형만 5번 연속</h2><div class="chips">${DRILL.map(([nm], i) => `<button class="chip" data-d="${i}">${nm}</button>`).join('')}</div>
  <p class="sub">표는 칸 사이를 Tab / Enter 로 이동, 마지막 칸에서 Enter 또는 Ctrl+Enter 로 채점. ∞ 는 inf 로 써도 돼요. 숫자는 매번 새로 나와요.</p>`;
}

function start(id, list) {
  const name = id === 'retry' ? '오답 다시 풀기' : id === 'drill' ? list[0].name + ' 연습' : STAGES.find(s => s[0] === id)[1];
  const qs = list || (id === 'mock' ? GENS.mock : shuf(GENS[id])).map(g => g());
  st = { id, name, qs, i: 0, score: 0, combo: 0, max: 0, right: 0, wrong: [], done: false };
  show();
}

function show() {
  const q = st.qs[st.i]; st.done = false; K = [];
  let body;
  if (q.t === 'ox') body = `<div class="opts ox"><button class="opt" data-k="O">O</button><button class="opt" data-k="X">X</button></div>`;
  else if (q.t === 'mc') body = `<div class="opts">${q.opts.map((o, k) => `<button class="opt" data-k="${esc(o)}"><kbd>${k + 1}</kbd><span>${esc(o)}</span></button>`).join('')}</div>`;
  else if (q.t === 'essay') body = `<textarea id="ess" rows="6" placeholder="시험지에 쓰듯이 직접 써 보세요"></textarea><div class="row"><button class="btn" id="model">모범답안 보기</button></div>`;
  else body = `<div class="parts">${q.parts.map(partHtml).join('')}</div><div class="row"><button class="btn" id="grade">채점 (Ctrl+Enter)</button><button class="btn ghost sm" id="give">모르겠다 · 답 보기</button></div>`;
  GM.innerHTML = `<div class="hud"><span><b>${st.score}</b>점</span><span>콤보 <b>${st.combo}</b></span><span class="sub">${st.name} · ${st.i + 1}/${st.qs.length}</span><span class="quit"><button class="btn ghost sm" id="home">그만하기</button></span></div>
  <div class="bar"><i style="width:${st.i / st.qs.length * 100}%"></i></div>
  <div class="box" id="card"><span class="qtag">${q.name}</span><p class="q">${q.q}</p>${body}<div class="fb" id="fb"></div></div>`;
  const f = GM.querySelector('.in, textarea'); if (f) f.focus({ preventScroll: true });
}

function grade(give) {
  if (!st || st.done) return;
  let ok = true;
  GM.querySelectorAll('.in').forEach(el => {
    const k = K[+el.dataset.i], good = !give && k.a.some(a => nrm(a, k.seq) === nrm(el.value, k.seq));
    el.disabled = true; el.classList.add(good ? 'ok' : 'no');
    if (!good) { ok = false; el.insertAdjacentHTML('afterend', `<i class="ans">${esc(k.a[0])}</i>`); }
  });
  GM.querySelectorAll('#grade,#give').forEach(b => b.disabled = true);
  finish(ok);
}

function pickOpt(k) {
  if (!st || st.done) return;
  const q = st.qs[st.i], right = q.t === 'ox' ? (q.a ? 'O' : 'X') : q.a;
  GM.querySelectorAll('.opt').forEach(b => { b.disabled = true; b.classList.add(b.dataset.k === right ? 'right' : b.dataset.k === k ? 'wrong' : 'dim'); });
  finish(k === right);
}

function finish(ok) {
  st.done = true;
  const q = st.qs[st.i];
  if (ok) { st.combo++; st.max = Math.max(st.max, st.combo); st.right++; st.score += 100 + Math.min(st.combo - 1, 9) * 20; save.wrong = save.wrong.filter(w => w.q !== q.q || w.name !== q.name); }
  else { st.combo = 0; st.wrong.push(q); if (!save.wrong.some(w => w.q === q.q)) save.wrong.unshift(q); save.wrong = save.wrong.slice(0, 80); }
  store();
  const hb = GM.querySelectorAll('.hud b'); hb[0].textContent = st.score; hb[1].textContent = st.combo;
  const card = document.getElementById('card'); card.classList.remove('shake', 'pop'); void card.offsetWidth; card.classList.add(ok ? 'pop' : 'shake');
  const last = st.i === st.qs.length - 1, fb = document.getElementById('fb');
  fb.innerHTML = `<span class="stamp ${ok ? 'ok' : 'no'}">${ok ? '정답!' : '땡! 0점'}</span>${ok && st.combo > 1 ? `<span class="combo">${st.combo} COMBO</span>` : ''}
   ${!ok && q.t === 'fill' ? '<p class="sub">빨간 칸 옆 작은 글씨가 정답이에요.</p>' : ''}<div class="why">${q.why || ''}</div>
   <div class="row"><button class="btn" id="next">${last ? '결과 보기' : '다음 문제'} ↵</button></div>`;
  fb.classList.add('on');
  document.getElementById('next').focus({ preventScroll: true });
  fb.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
}

function next() { if (!st || !st.done) return; if (st.i === st.qs.length - 1) return result(); st.i++; show(); window.scrollTo(0, 0); }

function result() {
  const n = st.qs.length, pct = Math.round(st.right / n * 100), rank = pct >= 90 ? 'S' : pct >= 75 ? 'A' : pct >= 60 ? 'B' : 'C';
  if (STAGES.some(s => s[0] === st.id)) { const b = save.best[st.id]; if (!b || st.right / n > b.right / b.n) save.best[st.id] = { right: st.right, n, rank }; }
  store();
  GM.innerHTML = `<div class="box res"><p class="rank">${rank}</p><div><h2 class="h2" style="margin:0 0 6px">${st.name} 결과</h2>
   <p>정답 ${st.right}/${n} (${pct}%) · 점수 ${st.score} · 최대 콤보 ${st.max}</p>
   <div class="row">${st.id !== 'retry' && st.id !== 'drill' ? `<button class="btn" data-s="${st.id}">새 숫자로 다시</button>` : ''}${st.wrong.length ? '<button class="btn ghost" id="redo">이번 오답만 다시</button>' : ''}<button class="btn ghost" id="home">처음으로</button></div></div></div>
   ${st.wrong.length ? `<h2 class="h2">이번에 틀린 문제</h2><ul class="wl">${st.wrong.map(wli).join('')}</ul>` : ''}`;
}

function ansOf(q) {
  if (q.t === 'ox') return q.a ? 'O' : 'X';
  if (q.t === 'mc') return esc(q.a);
  if (q.t === 'essay') return q.model;
  return q.parts.map(p => p.grid ? `<div class="scroll"><table class="gt">${p.grid.cap ? `<caption>${p.grid.cap}</caption>` : ''}<tr><th>${p.grid.cn}</th>${p.grid.ch.map(h => `<th>${h}</th>`).join('')}</tr>${p.grid.a.map((r, i) => `<tr><th>${p.grid.rh[i]}</th>${r.map(c => `<td class="${c && c[0] === '#' ? 'gv' : ''}">${c === null ? '' : c.replace('#', '')}</td>`).join('')}</tr>`).join('')}</table></div>`
    : p.code ? `<pre class="code">${esc(p.code.replace(/⟦(.*?)(\|.*?)?⟧/g, '【$1】'))}</pre>` : `<div>${p.line} <b>${esc(p.a[0])}</b></div>`).join('');
}
const wli = q => `<li><div class="sub">${q.name}</div><div class="qq">${q.q}</div><div class="aa">${ansOf(q)}</div>${q.why ? `<div class="why">${q.why}</div>` : ''}</li>`;

function wrongs() {
  const W = document.getElementById('p-wrongs');
  W.innerHTML = save.wrong.length ? `<div class="row" style="margin:0 0 14px"><button class="btn" id="wplay">오답 ${save.wrong.length}문제 다시 풀기</button><button class="btn ghost sm" id="wclear">비우기</button></div><ul class="wl">${save.wrong.map(wli).join('')}</ul>`
    : '<div class="box"><h2 class="h2" style="margin:0">오답노트가 비어 있어요</h2><p class="sub">틀린 문제가 정답과 함께 여기 모이고, 다시 맞히면 빠져요.</p></div>';
}

function tab(p) {
  document.querySelectorAll('.tab').forEach(t => t.setAttribute('aria-selected', t.dataset.p === p));
  document.querySelectorAll('.panel').forEach(x => x.classList.toggle('on', x.id === 'p-' + p));
  if (p === 'wrongs') wrongs();
  if (p === 'game' && !st) home();
}

document.addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t) return;
  if (t.classList.contains('tab')) return tab(t.dataset.p);
  if (t.dataset.s) return start(t.dataset.s);
  if (t.dataset.d) { const g = DRILL[+t.dataset.d][1]; return start('drill', rng(5).map(() => g())); }
  if (t.classList.contains('opt')) return pickOpt(t.dataset.k);
  if (t.id === 'grade' || t.id === 'give') return grade(t.id === 'give');
  if (t.id === 'model') { t.parentNode.outerHTML = `<div class="model"><b>모범답안</b><p>${st.qs[st.i].model}</p><p class="sub">핵심 단어(간접 최적해, 부등식 등)가 다 들어갔나요? 부분점수가 없으니 엄격하게!</p><div class="row"><button class="btn" id="selfok">다 썼다</button><button class="btn ghost" id="selfno">빠뜨렸다</button></div></div>`; return; }
  if (t.id === 'selfok' || t.id === 'selfno') { GM.querySelectorAll('#selfok,#selfno').forEach(b => b.disabled = true); return finish(t.id === 'selfok'); }
  if (t.id === 'next') return next();
  if (t.id === 'home') return home();
  if (t.id === 'redo') return start('retry', shuf(st.wrong));
  if (t.id === 'wplay') { tab('game'); return start('retry', shuf(save.wrong)); }
  if (t.id === 'wclear') { save.wrong = []; store(); return wrongs(); }
});

document.addEventListener('keydown', e => {
  if (!st || !GM.classList.contains('on')) return;
  const q = st.qs[st.i];
  if (st.done) { if (e.key === 'Enter' && document.activeElement.id !== 'next') { e.preventDefault(); next(); } return; }
  if (q.t === 'fill' && e.key === 'Enter') {
    e.preventDefault();
    const all = [...GM.querySelectorAll('.in')], i = all.indexOf(document.activeElement);
    if (e.ctrlKey || i === all.length - 1) grade(); else (all[i + 1] || all[0]).focus();
  }
  if ((q.t === 'ox' || q.t === 'mc') && !e.ctrlKey && !e.altKey && document.activeElement.tagName !== 'TEXTAREA') {
    const k = e.key.toLowerCase();
    if (q.t === 'ox' && (k === 'o' || k === 'x')) pickOpt(k.toUpperCase());
    const n = +e.key; if (q.t === 'mc' && n >= 1 && n <= q.opts.length) pickOpt(q.opts[n - 1]);
  }
});

// 도감 장 바로가기
{
  const D = document.getElementById('dogam');
  document.getElementById('chips').innerHTML = [...D.querySelectorAll('section')].map(s => `<a class="chip" href="#${s.id}">${s.querySelector('h2').textContent}</a>`).join('');
}
home();
