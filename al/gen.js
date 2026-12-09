// 문제 생성기: 부를 때마다 숫자가 새로 나오는 표 채우기 문제 (답은 강의 알고리즘 그대로 계산)
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[R(0, a.length - 1)];
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rng = (n, s = 0) => Array.from({ length: n }, (_, i) => i + s);
const INF = Infinity, sv = v => v === INF ? '∞' : String(v);
const sum = a => a.reduce((x, y) => x + y, 0);
// 표: 칸 값이 '#'로 시작하면 주어진 칸, null 이면 빈 칸, 나머지는 채울 칸
const G = (cn, ch, rh, a, cap) => ({ grid: { cn, ch, rh, a, cap } });
const L = (line, a, seq) => ({ line, a: [].concat(a).map(String), seq });
const F = (s, name, q, parts, why) => ({ t: 'fill', s, name, q, parts, why });
const fix = (v, given) => (given ? '#' : '') + sv(v);

// ── DP ──
function genEdit(S, T) {
  const W = ['strong', 'stone', 'sunday', 'monday', 'kitten', 'sitting', 'apple', 'maple', 'table', 'cable', 'house', 'horse', 'paper', 'super', 'bread', 'break', 'money', 'honey', 'plane', 'plant', 'short', 'sort', 'water', 'later', 'algo', 'logic'];
  while (!S || S === T || S.length * T.length > 36) { S = pick(W); T = pick(W); }
  const m = S.length, n = T.length, E = rng(m + 1).map(i => rng(n + 1).map(j => i ? (j ? 0 : i) : j));
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++)
    E[i][j] = Math.min(E[i][j - 1] + 1, E[i - 1][j] + 1, E[i - 1][j - 1] + (S[i - 1] === T[j - 1] ? 0 : 1));
  return F('dp', '편집거리 표', `S = <b>${S}</b> 를 T = <b>${T}</b> 로 바꾸는 편집거리 표 E 를 채우시오. (0번 행·열은 초기화 값)`,
    [G('S \\ T', ['ε', ...T], ['ε', ...S], E.map((r, i) => r.map((v, j) => fix(v, !i || !j)))), L(`편집거리 E[${m}, ${n}] =`, E[m][n])],
    `E[i,j] = min{ E[i,j-1]+1 (삽입), E[i-1,j]+1 (삭제), E[i-1,j-1]+α }, s<sub>i</sub> = t<sub>j</sub> 이면 α = 0 아니면 1. 답 E[${m},${n}] = ${E[m][n]}`);
}

function genKnap(it, C) {
  it = it || rng(4).map(() => ({ w: R(2, 6), v: R(1, 6) * 10 })); C = C || R(7, 10);
  const n = it.length, K = rng(n + 1).map(() => rng(C + 1).map(() => 0));
  for (let i = 1; i <= n; i++) for (let w = 1; w <= C; w++) {
    const o = it[i - 1];
    K[i][w] = o.w > w ? K[i - 1][w] : Math.max(K[i - 1][w], K[i - 1][w - o.w] + o.v);
  }
  return F('dp', '0-1 배낭 표', `배낭 용량 C = ${C}. 물건 i = (무게 w<sub>i</sub>, 가치 v<sub>i</sub>): ${it.map((o, i) => `${i + 1} = (${o.w}, ${o.v})`).join(', ')}<br>K[i, w] 표를 채우시오.`,
    [G('i \\ w', rng(C + 1), rng(n + 1).map(i => i ? `${i} (${it[i - 1].w}, ${it[i - 1].v})` : '0'), K.map((r, i) => r.map((v, w) => fix(v, !i || !w)))), L(`최적해 K[${n}, ${C}] =`, K[n][C])],
    `w<sub>i</sub> &gt; w 이면 K[i-1,w], 아니면 max{ K[i-1,w], K[i-1,w-w<sub>i</sub>]+v<sub>i</sub> }. 최적해 K[${n},${C}] = ${K[n][C]}`);
}

function floydAll(D) {
  const n = D.length, A = [D.map(r => r.slice())];
  for (let k = 0; k < n; k++) {
    const M = A[k].map(r => r.slice());
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (M[i][k] + M[k][j] < M[i][j]) M[i][j] = M[i][k] + M[k][j];
    A.push(M);
  }
  return A;
}
function genFloyd(D) {
  const n = D ? D.length : 3;
  while (!D) {
    const d = rng(n).map(i => rng(n).map(j => i === j ? 0 : Math.random() < .7 ? R(1, 9) : INF));
    if (Math.random() < .35) { const i = R(0, n - 1), j = (i + R(1, n - 1)) % n; if (d[i][j] !== INF) d[i][j] = -R(1, 3); }
    const A = floydAll(d), last = A[n];
    if (last.some((r, i) => r[i] < 0)) continue;   // 음수 사이클 금지
    let changed = 0;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (last[i][j] !== d[i][j]) changed++;
    if (changed >= 2) D = d;
  }
  const A = floydAll(D), edges = [];
  D.forEach((r, i) => r.forEach((w, j) => { if (i !== j && w !== INF) edges.push(`${i + 1}→${j + 1}: ${w}`); }));
  return F('dp', '플로이드 A0~A' + n, `방향 그래프 (점 1~${n}) 간선: ${edges.join(', ')}<br>플로이드 알고리즘의 A<sup>0</sup> ~ A<sup>${n}</sup> 를 모두 그리시오. (간선 없으면 ∞, inf 라고 써도 됨)`,
    A.map((M, k) => G(`A${k}`, rng(n, 1), rng(n, 1), M.map(r => r.map(v => sv(v))), `A${k}` + (k ? ` (경유 가능: ${rng(k, 1).join(', ')})` : ' (간선 가중치)'))),
    `A<sup>k</sup>[i,j] = min{ A<sup>k-1</sup>[i,j], A<sup>k-1</sup>[i,k] + A<sup>k-1</sup>[k,j] }. k 번 행과 k 번 열은 그대로 두고 나머지만 비교.`);
}

function genCoin(d, n) {
  d = d || pick([[16, 10, 5, 1], [12, 7, 1], [9, 6, 1], [11, 5, 1], [15, 10, 1], [6, 4, 1]]); n = n || R(12, 20);
  const C = [0];
  for (let j = 1; j <= n; j++) { C[j] = INF; for (const x of d) if (x <= j && C[j - x] + 1 < C[j]) C[j] = C[j - x] + 1; }
  let g = 0, r = n; for (const x of d) while (r >= x) { r -= x; g++; }
  return F('dp', 'DP 동전 거스름돈 표', `동전 액면 d = {${d.join(', ')}}, 거스름돈 n = ${n}. DPCoinChange 의 배열 C[j] 를 채우시오.`,
    [G('j', rng(n + 1), ['C[j]'], [C.map((v, j) => fix(v, !j))]), L(`C[${n}] (DP 최소 동전 수) =`, C[n]), L('그리디(큰 동전부터)로 하면 동전 수 =', g)],
    `C[j] = min<sub>d<sub>i</sub> ≤ j</sub> { C[j - d<sub>i</sub>] + 1 }. DP 답 ${C[n]}개, 그리디는 ${g}개${g > C[n] ? ' → 그리디가 최적이 아님!' : ''}`);
}

function genChain(d) {
  d = d || rng(5).map(() => pick([2, 3, 4, 5, 6, 10]));
  const n = d.length - 1, C = rng(n + 1).map(() => rng(n + 1).map(() => 0));
  for (let len = 1; len <= n - 1; len++) for (let i = 1; i <= n - len; i++) {
    const j = i + len; C[i][j] = INF;
    for (let k = i; k <= j - 1; k++) C[i][j] = Math.min(C[i][j], C[i][k] + C[k + 1][j] + d[i - 1] * d[k] * d[j]);
  }
  return F('dp', '연속 행렬 곱셈 표', `${rng(n, 1).map(i => `A${i}: ${d[i - 1]}×${d[i]}`).join(', ')}<br>최소 곱셈 횟수 표 C[i, j] 를 채우시오.`,
    [G('i \\ j', rng(n, 1), rng(n, 1), rng(n, 1).map(i => rng(n, 1).map(j => i > j ? null : fix(C[i][j], i === j)))), L(`C[1, ${n}] =`, C[1][n])],
    `C[i,j] = min<sub>i≤k≤j-1</sub>{ C[i,k] + C[k+1,j] + d<sub>i-1</sub>d<sub>k</sub>d<sub>j</sub> }, 대각선 방향(L=1,2,…)으로 채움. 답 ${C[1][n]}`);
}

function genRod() {
  const n = R(5, 8), p = [0, R(1, 3)];
  for (let i = 2; i <= n; i++) p[i] = p[i - 1] + R(1, 5);
  const S = [0];
  for (let j = 1; j <= n; j++) { S[j] = 0; for (let k = 1; k <= j; k++) S[j] = Math.max(S[j], p[k] + S[j - k]); }
  return F('dp', '막대 자르기 표', `길이 i 막대의 가격 p<sub>i</sub> 가 아래와 같을 때 cutRod_DP 의 maxSell[j] 를 채우시오.`,
    [G('j', rng(n + 1), ['p[j]', 'maxSell[j]'], [p.map((v, j) => j ? '#' + v : null), S.map((v, j) => fix(v, !j))]), L(`maxSell[${n}] =`, S[n])],
    `maxSell[j] = max<sub>1≤k≤j</sub>{ p[k] + maxSell[j-k] }. 답 ${S[n]}`);
}

// ── 그리디 ──
function genHuff(cs, fs) {
  for (; ;) {
    if (!fs) { const n = R(4, 6); cs = shuf('ABCDEFGH'.split('')).slice(0, n).sort(); fs = shuf(rng(20, 1)).slice(0, n).map(x => x * 5); }
    let q = cs.map((c, i) => ({ c, f: fs[i] })), tie = false;
    while (q.length > 1) {
      q.sort((a, b) => a.f - b.f);
      if (q[0].f === q[1].f || (q.length > 2 && q[1].f === q[2].f)) { tie = true; break; }
      const a = q.shift(), b = q.shift();
      q.push({ f: a.f + b.f, l: a, r: b });   // 빈도수 작은 쪽 A 가 왼쪽(0)
    }
    if (tie) { fs = null; continue; }
    const code = {}, go = (x, p) => { if (x.c) code[x.c] = p; else { go(x.l, p + '0'); go(x.r, p + '1'); } };
    go(q[0], '');
    const bits = sum(cs.map((c, i) => fs[i] * code[c].length)), ascii = sum(fs) * 8;
    return F('gr', '허프만 코드·총 비트', `문자별 빈도수: ${cs.map((c, i) => `${c}: ${fs[i]}`).join(', ')}<br>허프만 트리를 만들어 각 문자의 코드와 압축된 총 비트 수를 구하시오. (빈도수 작은 노드를 왼쪽 = 0)`,
      [...cs.map(c => L(`${c} 의 코드`, code[c])), L('총 비트 수 Σ(빈도 × 코드 길이) =', bits), L('8bit 아스키로 저장하면 총 비트 =', ascii)],
      `코드: ${cs.map(c => `${c}=${code[c]}`).join(', ')}. 총 ${cs.map((c, i) => `${fs[i]}×${code[c].length}`).join(' + ')} = ${bits} bits (압축률 ${(bits / ascii * 100).toFixed(1)}%)`);
  }
}

function genFrac() {
  const names = ['백금', '금', '은', '주석'], u = shuf(rng(9, 1)).slice(0, 4);
  const it = names.map((nm, i) => ({ nm, w: R(5, 20), u: u[i] })).map(o => ({ ...o, v: o.u * o.w }));
  const s = it.slice().sort((a, b) => b.u - a.u), C = s[0].w + s[1].w + R(1, s[2].w - 1);
  const val = s[0].v + s[1].v + s[2].u * (C - s[0].w - s[1].w);
  return F('gr', '부분 배낭', `배낭 용량 C = ${C}. 물건 (무게, 가치): ${it.map(o => `${o.nm} (${o.w}, ${o.v})`).join(', ')}<br>FractionalKnapsack 으로 담을 때 담는 순서와 최대 가치는?`,
    [L('담는 물건 순서 (부분으로 담은 것까지, 쉼표로)', s.slice(0, 3).map(o => o.nm).join(','), 1), L('배낭 속 가치의 합 v =', val)],
    `단위 무게당 가치: ${s.map(o => `${o.nm} ${o.u}`).join(' > ')}. ${s[0].nm}, ${s[1].nm} 통째로(무게 ${s[0].w + s[1].w}) → ${s[2].nm} 를 ${C - s[0].w - s[1].w} 만큼만. v = ${s[0].v} + ${s[1].v} + ${s[2].u}×${C - s[0].w - s[1].w} = ${val}`);
}

function genSet() {
  for (; ;) {
    const U = rng(8, 1), F2 = rng(6).map(() => shuf(U).slice(0, R(2, 4)).sort((a, b) => a - b));
    if (new Set(F2.flat()).size < 8) continue;
    let left = new Set(U), used = new Set(), ord = [], tie = false;
    while (left.size) {
      const sc = F2.map((S, i) => used.has(i) ? -1 : S.filter(x => left.has(x)).length), mx = Math.max(...sc);
      if (sc.filter(x => x === mx).length > 1) { tie = true; break; }
      const i = sc.indexOf(mx); used.add(i); ord.push('S' + (i + 1)); F2[i].forEach(x => left.delete(x));
    }
    if (tie) continue;
    return F('gr', '집합 커버 (SetCover)', `U = {1, …, 8}, ${F2.map((S, i) => `S${i + 1} = {${S.join(', ')}}`).join(', ')}<br>SetCover 그리디(남은 U 의 원소를 가장 많이 가진 집합 선택)로 고르는 순서는?`,
      [L('선택 순서 (예: S1, S2)', ord.join(','), 1), L('고른 집합 수 =', ord.length)],
      `매번 남은 U 와 겹치는 원소가 가장 많은 집합: ${ord.join(' → ')}. 집합 커버는 근사해 (근사비율 K·logn)`);
  }
}

function genJob() {
  const n = R(6, 7), t = rng(n).map(() => { const s = R(0, 6); return [s, s + R(1, 4)]; });
  const L2 = t.slice().sort((a, b) => a[0] - b[0]), end = [];
  for (const [s, f] of L2) { const m = end.findIndex(e => e <= s); if (m < 0) end.push(f); else end[m] = f; }
  return F('gr', '작업 스케줄링 (기계 수)', `작업 [시작, 종료]: ${t.map((x, i) => `t${i + 1}=[${x[0]},${x[1]}]`).join(', ')}<br>JobScheduling(빠른 시작 시간 우선)으로 배정하면 기계 몇 대가 필요한가?`,
    [L('필요한 기계 수 =', end.length)],
    `시작 시간 순: ${L2.map(x => `[${x[0]},${x[1]}]`).join(', ')}. 끝난 기계(종료 ≤ 시작)가 있으면 거기에, 없으면 새 기계. → ${end.length}대`);
}

// ── 분할정복·정렬 ──
function genQuick(a) {
  a = a || shuf(rng(90, 10)).slice(0, R(7, 8));
  const a0 = a.slice(), rows = [];
  let sw = 0, pc = 0;
  const swp = (i, j) => { [a[i], a[j]] = [a[j], a[i]]; sw++; };
  const part = (pv, hi) => {
    let i = pv, j = hi + 1; const p = a[pv];
    for (; ;) {
      while (a[++i] < p) if (i === hi) break;
      while (p < a[--j]) if (j === pv) break;
      if (i >= j) break;
      swp(i, j);
    }
    swp(pv, j); return j;
  };
  const sort = (lo, hi) => { if (hi <= lo) return; const j = part(lo, hi); pc++; rows.push(a.slice()); sort(lo, j - 1); sort(j + 1, hi); };
  sort(0, a.length - 1);
  const show = rows.slice(0, 3);
  return F('so', '퀵정렬 수행과정', `배열 [${a0.join(', ')}] 을 강의 Quick 클래스(피벗 = 맨 왼쪽, i 는 오른쪽으로·j 는 왼쪽으로)로 정렬한다.<br>처음 3번의 partition() 직후 배열, swap() 호출 총 횟수(마지막 피벗 교환 포함), partition() 호출 횟수를 쓰시오.`,
    [G('호출', rng(a.length), show.map((_, i) => `${i + 1}번째 partition 후`), show.map(r => r.map(String))), L('swap() 총 호출 횟수 =', sw), L('partition() 호출 횟수 =', pc)],
    `partition 순서: 피벗보다 큰 a[i]·작은 a[j] 를 찾아 교환, i ≥ j 면 멈추고 swap(pivot, j). sort 는 high ≤ low 면 partition 안 부름. 전체 과정:<br>${rows.map((r, i) => `${i + 1}: [${r.join(', ')}]`).join('<br>')}`);
}

function genLSD(a) {
  a = a || shuf(rng(1000)).slice(0, R(7, 8));
  const p3 = v => String(v).padStart(3, '0'), rows = [];
  let cur = a.slice();
  for (let k = 10; k <= 1000; k *= 10) { const dg = v => Math.floor(v % k / (k / 10)); cur = rng(10).flatMap(d => cur.filter(v => dg(v) === d)); rows.push(cur.slice()); }
  return F('so', 'LSD 기수정렬', `[${a.map(p3).join(', ')}] 을 LSD 기수정렬할 때 각 자리 정렬 직후 배열을 쓰시오.`,
    [G('', rng(a.length), ['1의 자리 후', '10의 자리 후', '100의 자리 후'], rows.map(r => r.map(p3)))],
    `버킷(계수) 정렬이라 같은 자릿수끼리는 원래 순서 유지 (안정성 필수). 수행시간 O(d(n+r)).`);
}

function genLoser(runs) {
  const k = 4;
  if (!runs) { const v = shuf(rng(60, 1)).slice(0, 12); runs = rng(k).map(i => v.slice(i * 3, i * 3 + 3).sort((x, y) => x - y)); }
  const ptr = rng(k).map(() => 1), key = runs.map(r => r[0]).concat(-INF), tree = rng(k).map(() => k);
  const adj = s => { let t = (s + k) >> 1; while (t > 0) { if (key[s] > key[tree[t]]) { const x = s; s = tree[t]; tree[t] = x; } t >>= 1; } tree[0] = s; };
  for (let i = k - 1; i >= 0; i--) adj(i);
  const rows = [tree.map(t => key[t])], ids = [tree.slice()], out = [];
  for (let o = 0; o < 4; o++) {
    const s = tree[0]; out.push(key[s]);
    key[s] = ptr[s] < runs[s].length ? runs[s][ptr[s]++] : INF;
    adj(s); rows.push(tree.map(t => key[t])); ids.push(tree.slice());
  }
  return F('so', '루저 트리 배열', `run 4개: ${runs.map((r, i) => `run${i} = [${r.join(', ')}]`).join(', ')}<br>tree[0] = 최종 승자, tree[1] = 루트(결승) 패자, tree[2] = run0 vs run1 패자, tree[3] = run2 vs run3 패자.<br>초기 상태와 승자를 1~4번 출력(그 run 의 다음 값으로 교체)한 직후의 배열을 <b>값</b>으로 쓰시오. 다 쓴 run 은 ∞.`,
    [G('', rng(k).map(i => `tree[${i}]`), ['[초기]', '[1]', '[2]', '[3]', '[4]'], rows.map(r => r.map(sv))), L('출력된 값 4개 (순서대로)', out.join(','), 1)],
    `작은 값이 이기고(승자는 위로), 진 쪽이 노드에 남음. 출력 뒤에는 그 run 의 잎에서 루트까지만 다시 경기 (O(logk)). run 번호로 쓰면:<br>${ids.map((r, i) => `${['초기', '[1]', '[2]', '[3]', '[4]'][i]}: ${r.join(' ')}`).join('<br>')}`);
}

function genExt() {
  const k = pick([2, 4, 8]), p = R(2, 4), M = pick([1, 2]), n = M * k ** p;
  return F('so', '외부정렬 pass 수', `메인 메모리 ${M} GB, 입력 ${n} GB, ${k}-way 합병(입력 버퍼 ${k}개)으로 외부정렬한다.`,
    [L('처음 만들어지는 런(run) 수 n/M =', n / M), L('합병 pass 수 log_k(n/M) =', p), L('런 만들기 포함 총 pass 수 =', p + 1)],
    `런 ${n / M}개 → pass 마다 블록 수 1/${k}, 크기 ${k}배. log<sub>${k}</sub>${n / M} = ${p}, 런 만드는 pass 1 을 더해 ${p + 1}.`);
}

// ── 근사 ──
function genTSP() {
  const n = R(6, 7), lab = 'ABCDEFG'.slice(0, n).split(''), ord = shuf(lab), E = [], adj = {};
  lab.forEach(c => adj[c] = []);
  for (let i = 1; i < n; i++) { const u = ord[R(0, i - 1)], v = ord[i], w = R(1, 9); E.push([u < v ? u : v, u < v ? v : u, w]); adj[u].push(v); adj[v].push(u); }
  const walk = [], go = (u, p) => { walk.push(u); adj[u].filter(v => v !== p).sort().forEach(v => { go(v, u); walk.push(u); }); };
  go('A', null);
  const path = [...new Set(walk), 'A'], M = sum(E.map(e => e[2]));
  return F('ap', 'MST로 TSP 근사', `아래가 이미 구한 MST 이다 (간선: 가중치): ${E.sort().map(e => `${e[0]}-${e[1]}: ${e[2]}`).join(', ')}<br>도시 A 에서 출발, 갈래가 여럿이면 알파벳 순으로 방문한다. Approx_MST_TSP 의 결과를 쓰시오.`,
    [L('MST 가중치 합 M =', M), L('트리 간선을 따라 도는 방문 순서 (예: A B A)', walk.join(' '), 1), L('중복 제거한 근사해 경로', path.join(' '), 1), L('근사해 길이의 상한 2M =', 2 * M)],
    `방문 순서 ${walk.join(' ')} (간선마다 정확히 2번 → 길이 2M). 처음 나온 것만 남기고 마지막 A 는 남김: ${path.join(' ')}. 삼각부등식 때문에 지름길이 더 짧아 근사해 ≤ 2M, M < 최적해 → 근사비율 2.`);
}

function genBin(a, C = 10) {
  a = a || rng(8).map(() => R(2, 8));
  const run = how => {
    const b = [];
    a.forEach(x => {
      let i = -1;
      if (how === 'nf') { if (b.length && b[b.length - 1] + x <= C) i = b.length - 1; }
      else for (let j = 0; j < b.length; j++) {
        if (b[j] + x > C) continue;
        if (i < 0 || (how === 'bf' && b[j] > b[i]) || (how === 'wf' && b[j] < b[i])) i = j;  // 최선: 가장 꽉 찬 통, 최악: 가장 빈 통
        if (how === 'ff') break;
      }
      if (i < 0) b.push(x); else b[i] += x;
    });
    return b.length;
  };
  return F('ap', '통채우기 4가지', `통 용량 C = ${C}, 물건 크기 [${a.join(', ')}] (이 순서대로 넣음). 각 방법이 쓰는 통의 수는?`,
    [L('최초 적합 First Fit =', run('ff')), L('다음 적합 Next Fit =', run('nf')), L('최선 적합 Best Fit =', run('bf')), L('최악 적합 Worst Fit =', run('wf'))],
    `최초: 앞 통부터 처음 들어가는 곳 / 다음: 직전 통만 / 최선: 넣고 남는 공간이 가장 작은 통 / 최악: 가장 큰 통. 못 넣으면 새 통. 근사비율 모두 2.`);
}

function genAJob(t, m) {
  t = t || rng(R(8, 10)).map(() => R(1, 9)); m = m || R(3, 4);
  const Lm = rng(m).map(() => 0);
  t.forEach(x => { let mn = 0; for (let j = 1; j < m; j++) if (Lm[j] < Lm[mn]) mn = j; Lm[mn] += x; });
  return F('ap', '근사 작업 스케줄링', `작업 수행시간 [${t.join(', ')}], 기계 ${m}대. Approx_JobScheduling(가장 빨리 끝나는 기계에 배정, 같으면 번호 작은 기계)의 결과는?`,
    [G('', rng(m, 1).map(j => `M${j}`), ['L[j]'], [Lm.map(String)]), L('모든 작업 종료 시간 =', Math.max(...Lm))],
    `L[j] 가 가장 작은 기계에 차례로 더함. 끝 = max L[j] = ${Math.max(...Lm)}. OPT' ≤ 2·OPT, 근사비율 2.`);
}

// ── 객관식 생성기 ──
const ALG = {
  g: ['크러스컬 MST', '프림 MST', '다익스트라 최단경로', '부분 배낭', '허프만 압축', '집합 커버 SetCover', '작업 스케줄링 JobScheduling', 'CoinChange (500·100·50·10·1원)'],
  d: ['플로이드-워샬', '연속 행렬 곱셈', '편집 거리', '0-1 배낭 Knapsack', 'DPCoinChange', '막대 자르기 cutRod_DP'],
  c: ['합병 정렬', '퀵 정렬', '선택 문제 Selection', '최근접 점의 쌍', '이진 탐색']
}, NM = { g: '그리디', d: '동적 계획(DP)', c: '분할 정복' };
function genOdd() {
  const [x, y] = Math.random() < .6 ? ['g', 'd'] : shuf(['g', 'd', 'c']).slice(0, 2), three = shuf(ALG[x]).slice(0, 3), one = pick(ALG[y]);
  return { t: 'mc', s: 'ox', name: '성질이 다른 것', q: '다음 4개의 알고리즘 중 <b>성질(설계 기법)이 다른 것</b>은?', opts: shuf([...three, one]), a: one, why: `${three.join(', ')} 는 ${NM[x]}, <b>${one}</b> 만 ${NM[y]}.` };
}
const TC = [['합병 정렬', 'O(nlogn)'], ['합병 정렬의 공간 복잡도', 'O(n)'], ['퀵 정렬 (최악)', 'O(n²)'], ['퀵 정렬 (평균·최선)', 'O(nlogn)'], ['선택 문제 Selection (평균)', 'O(n)'], ['최근접 점의 쌍 ClosestPair', 'O(nlog²n)'],
  ['크러스컬 MST', 'O(mlogm)'], ['프림 MST (배열 D 사용)', 'O(n²)'], ['다익스트라 ShortestPath (배열 D 사용)', 'O(n²)'], ['부분 배낭 FractionalKnapsack', 'O(nlogn)'], ['집합 커버 SetCover', 'O(n³)'], ['작업 스케줄링 JobScheduling (m = 기계 수)', 'O(nlogn)+O(mn)'],
  ['허프만 압축', 'O(nlogn)'], ['플로이드-워샬', 'O(n³)'], ['연속 행렬 곱셈', 'O(n³)'], ['편집 거리 (길이 m, n)', 'O(mn)'], ['0-1 배낭 Knapsack (용량 C)', 'O(nC)'], ['DPCoinChange (동전 k종)', 'O(nk)'],
  ['막대 자르기 cutRod_DP', 'O(n²)'], ['막대 자르기 cutRod_DC (분할정복)', 'O(2ⁿ)'], ['정점 커버 Approx_Matching_VC', 'O(nm)'], ['통채우기 최초·최선·최악 적합', 'O(n²)'], ['통채우기 다음 적합', 'O(n)'],
  ['근사 작업 스케줄링 (m = 기계 수)', 'O(nm)'], ['클러스터링 Approx_k_Clusters', 'O(k²n)'], ['LSD·MSD 기수 정렬', 'O(d(n+r))'], ['피보나치 FibNumber (배열)', 'O(n)']];
function genTime() {
  const [a, c] = pick(TC), wrong = shuf([...new Set(TC.map(x => x[1]))].filter(v => v !== c)).slice(0, 3);
  return { t: 'mc', s: 'ox', name: '시간복잡도', q: `<b>${a}</b> 의 시간복잡도는?`, opts: shuf([c, ...wrong]), a: c, why: `${a} = ${c}` };
}
