// 고정 문제: OX, 서술형, 자바 코드 빈칸 (⟦정답|다른정답⟧ 이 빈칸)
const OX = [
  ['그리디 알고리즘은 한 번 선택한 것을 절대로 번복하지 않는다.', 1, '그래서 단순하지만 제한적인 문제만 그리디로 해결된다.'],
  ['500·100·50·10·1원에 160원 동전이 추가돼도 CoinChange 그리디는 항상 최소 동전 수를 준다.', 0, '200원 → 160+10×4 = 5개, 최적은 100×2 = 2개. DP(DPCoinChange)는 항상 최적.'],
  ['DP 알고리즘은 부분문제의 해를 중복 사용하지 않는다.', 0, '중복 사용하지 않는 건 분할정복. DP 는 부분문제 사이에 함축적 순서(implicit order)가 있고 해를 재사용.'],
  ['그리디와 DP 는 둘 다 최적 부분 구조(최적성 원칙) 특성을 가진다.', 1, '문제의 최적해 속에 부분문제의 최적해가 포함됨.'],
  ['플로이드 알고리즘에서 D<sub>ij</sub><sup>k</sup> 는 점 1~k 를 반드시 모두 경유하는 최단 경로의 거리이다.', 0, '경유 "가능한" 점이 1~k 라는 뜻. 하나도 안 거치고 직접 가는 간선이 답일 수도 있음.'],
  ['플로이드 알고리즘의 시간복잡도는 다익스트라를 n 번 쓰는 것과 같은 O(n³) 이다.', 1, '하지만 매우 간단해서 플로이드가 더 효율적.'],
  ['연속 행렬 곱셈에서 A×B×C×D 일 때 A×C 를 먼저 계산할 수 있다.', 0, '반드시 이웃하는 행렬끼리 곱해야 한다.'],
  ['10×20 행렬과 20×5 행렬을 곱할 때 원소 곱셈 횟수는 1,000 이다.', 1, '10×20×5 = 1,000, 결과는 10×5 행렬.'],
  ['편집거리 표의 0번 행은 S 의 문자를 하나씩 삭제하는 횟수를 뜻한다.', 0, '0번 행(0,1,2,…,n) = S 가 ε 일 때 T 를 만드는 삽입 횟수. 0번 열이 삭제 횟수.'],
  ['0-1 배낭 DP 의 시간복잡도는 O(nC) 이다. (C = 배낭 용량)', 1, '부분문제 수 n×C, 각 O(1).'],
  ['부분 배낭 문제는 0-1 배낭과 달리 그리디로 최적해를 구한다.', 1, '단위 무게당 가치가 큰 것부터 담고 마지막 물건은 부분만.'],
  ['0-1 배낭 문제는 DP, 백트래킹, 분기한정 기법으로 해결한다.', 1, '부분 배낭의 원형. 물건을 통째로 넣어야 함.'],
  ['허프만 코드는 어떤 문자의 코드도 다른 문자 코드의 접두부가 되지 않는다.', 1, '접두부 특성(prefix property) → 코드 사이 구분 기호가 필요 없음.'],
  ['허프만 알고리즘의 while 루프는 n 번 반복한다.', 0, '한 번에 2개 빼고 1개 넣으니 (n-1)번. 전체 O(nlogn).'],
  ['작업 스케줄링에서 빠른 종료 시간 우선 배정은 항상 최적해를 준다.', 0, '4가지 중 빠른 "시작" 시간 우선만 항상 최적. 나머지 3개는 아님.'],
  ['집합 커버 SetCover 그리디는 최적해를 보장하는 알고리즘이다.', 0, '근사해. 모든 조합은 2ⁿ-1 개라 사실상 불가능 → 근사비율 K·logn.'],
  ['크러스컬은 n 개의 트리가 합쳐지고, 프림은 1 개의 트리가 자라나서 신장 트리가 된다.', 1, ''],
  ['퀵정렬은 정복 후 분할하는 알고리즘이며 부분문제 크기가 일정하지 않다.', 1, ''],
  ['퀵정렬에서 피봇으로 항상 가장 작은 숫자가 선택되면 O(n²) 이 된다.', 1, '(n-1)+(n-2)+…+1 = n(n-1)/2.'],
  ['합병정렬은 입력 외에 O(1) 크기의 추가 메모리만 사용한다.', 0, '입력과 같은 크기의 임시 배열 필요 → 공간복잡도 O(n).'],
  ['선택(Selection) 알고리즘은 분할정복이면서 랜덤 알고리즘이다.', 1, '피봇을 랜덤하게 고르기 때문.'],
  ['Selection 에서 k 번째 수가 Large group 에 있으면 Large group 에서 k 번째를 찾는다.', 0, '(k - |Small group| - 1) 번째를 찾는다. k 가 바뀐다!'],
  ['Selection 에서 한 그룹의 크기가 입력의 3/4 이상이면 bad 분할이다.', 1, 'good 분할 확률 1/2 → 평균 2번에 good, 2×O(n) = O(n).'],
  ['최근접 점의 쌍은 중간 영역을 고려하지 않아도 된다.', 0, 'd = min(dist(CPL), dist(CPR)) 이내의 중간 영역도 확인해야 함. O(nlog²n).'],
  ['피보나치 수처럼 분할 후 부분문제 입력 크기의 합이 커지는 경우 분할정복이 부적절하다.', 1, 'F(n-1), F(n-2) → (2n-3). F(2) 를 5번이나 중복 계산.'],
  ['LSD 기수정렬은 안정성(stability)이 반드시 유지되어야 한다.', 1, '그래야 앞 자리에서 정렬한 순서가 유지됨.'],
  ['기수정렬은 범용 정렬이라 일반 시스템 라이브러리에서 많이 쓰인다.', 0, '입력 형태에 따라 수정해야 해서 범용 아님. 단 GPU 병렬 정렬에서는 LSD 사용.'],
  ['LSD 와 MSD 기수정렬의 수행시간은 둘 다 O(d(n+r)) 이다.', 1, 'd = 자릿수, r = 기(radix).'],
  ['외부정렬의 수행시간은 원소 비교 횟수로 센다.', 0, '보조기억장치가 느려서 입력 전체를 처리하는 횟수(pass)로 센다.'],
  ['근사 알고리즘은 NP-완전 문제에서 "최적해를 찾는 것"을 포기한다.', 1, '다항식 시간 / 모든 입력 / 최적해 중 3번째를 포기.'],
  ['근사비율은 1.0 에 가까울수록 정확도가 높다.', 1, '근사해 값 ÷ 최적해 값.'],
  ['MST 를 이용한 TSP 근사에서 MST 가중치 합 M 은 실제 최적해보다 항상 크다.', 0, '최적해 > M (여행 경로에서 간선 하나 빼면 신장 트리). 근사해 ≤ 2M → 비율 2.'],
  ['TSP 의 조건은 대칭성과 삼각 부등식 특성이다.', 1, 'A→B = B→A, 직접 가는 게 C 를 거쳐 가는 것보다 짧음.'],
  ['극대매칭을 이용한 정점 커버의 근사비율은 2.0 이다.', 1, '매칭 간선 수를 간접 최적해로, 근사해는 그 양 끝점이니 2배.'],
  ['통채우기의 다음 적합(Next Fit)은 O(n²) 시간이 걸린다.', 0, '직전 통만 보니 O(n). 최초·최선·최악 적합이 O(n²).'],
  ['통채우기 네 방법 모두 근사비율은 2.0 이다.', 1, '2개 이상의 통이 1/2 이하로 차 있을 수 없음.'],
  ['클러스터링 근사 알고리즘은 현재 센터들에서 가장 가까운 점을 다음 센터로 고른다.', 0, '가장 "멀리" 떨어진 점. OPT ≥ d, 근사해 ≤ 2d → 비율 2.'],
  ['클러스터링 근사 알고리즘은 outlier(노이즈)에 강하다.', 0, '취약해서 전처리로 제거해야 함. 첫 센터가 랜덤이라 여러 번 돌려 best 사용.'],
  ['근사 작업 스케줄링은 현재 가장 빨리 끝나는 기계에 새 작업을 배정한다.', 1, 'O(nm), OPT\' ≤ 2·OPT.'],
  ['다익스트라는 확정되지 않은 점 중 출발점에서 가장 가까운 점을 추가하고 최단거리를 확정한다.', 1, '간선 완화로 D[w] 갱신, O(n²).'],
];

const ESSAY = [
  ['MST 를 이용한 TSP 근사 알고리즘의 근사비율이 2 인 이유를 간접 최적해, 실제 최적해, MST 가중치 합 M 의 관계로 설명하시오.',
    'TSP 최적해는 알 수 없으므로 MST 가중치 합 M 을 <b>간접 최적해</b>로 쓴다. 최적 여행 경로에서 간선 하나를 빼면 신장 트리가 되므로 <b>실제 최적해 &gt; M</b>. 알고리즘은 MST 간선을 따라 돌며 각 간선을 정확히 2번 쓰므로 그 길이는 2M 이고, 중복 방문 도시를 빼는 지름길은 <b>삼각 부등식</b> 때문에 더 짧다. 따라서 근사해 ≤ 2M &lt; 2·최적해, 근사비율 = 2M / M = 2.0.'],
  ['극대매칭을 이용한 정점 커버 근사 알고리즘의 근사비율이 2 인 이유를 설명하시오.',
    '어떤 정점 커버라도 극대매칭의 간선들을 커버해야 하고, 매칭 간선은 끝점을 공유하지 않으므로 최적해 ≥ 매칭 간선 수 → 매칭 간선 수를 <b>간접 최적해</b>로 쓴다. 근사해는 매칭 간선의 양 끝점 집합이라 크기가 간선 수의 2배. 근사비율 = (양 끝점 수)/(매칭 간선 수) = 2.0.'],
  ['통채우기의 최초·최선·최악 적합의 근사비율이 2 임을 보이시오.',
    '각 방법은 2개 이상의 통을 1/2 이하로 채울 수 없다(그러면 한 통으로 합쳐짐). 사용한 통 수를 OPT\' 라 하면 (OPT\'-1)개 통이 각각 C/2 보다 많이 차 있으므로 (모든 물건 크기 합) &gt; (OPT\'-1)·C/2. 최적해 OPT ≥ (모든 물건 크기 합)/C 이므로 OPT &gt; (OPT\'-1)/2 → 2OPT + 1 &gt; OPT\' → 2OPT ≥ OPT\'. 근사비율 2.0.'],
  ['근사 작업 스케줄링(Approx_JobScheduling)이 OPT\' ≤ 2·OPT 임을 보이시오.',
    '가장 늦게 끝나는 작업 i 가 시각 T 에 시작하면 OPT\' = T + t<sub>i</sub>. 작업 i 를 뺀 작업 시간 합을 m 으로 나눈 평균 T\' 에 대해 T ≤ T\' (다른 기계는 모두 T 이후에 끝남). 최적해 OPT 는 전체 평균 종료시간 이상이고 한 작업 시간 t<sub>i</sub> 이상이므로 OPT\' = T + t<sub>i</sub> ≤ T\' + t<sub>i</sub> ≤ OPT + OPT = 2·OPT.'],
  ['클러스터링 근사 알고리즘(Approx_k_Clusters)의 근사비율이 2 인 이유를 설명하시오.',
    'k 개 센터를 고른 뒤 가상의 (k+1)번째 센터와 가장 가까운 센터 사이 거리를 d 라 하자. 최적해는 이 k+1 개 점을 k 그룹으로 나눠야 하니 두 점이 한 그룹 → OPT ≥ d. 알고리즘에서는 모든 점이 가장 가까운 센터에서 d 이내이므로 근사해 직경 ≤ 2d. 따라서 2OPT ≥ 2d ≥ 근사해, 근사비율 2.0.'],
  ['NP-완전 문제를 해결하려면 무엇을 포기해야 하는가? 근사 알고리즘은 무엇을 포기하고 근사비율은 어떻게 계산하는가?',
    '① 다항식 시간에 해를 찾는 것 ② 모든 입력에 대해 해를 찾는 것 ③ 최적해를 찾는 것 중 하나. 근사 알고리즘은 ③ 을 포기하고 다항식 시간에 근사해를 찾는다. 근사비율 = 근사해 값 / 최적해 값 (1.0 에 가까울수록 좋음). 최적해를 모르므로 "간접적인" 최적해로 계산.'],
  ['DP 알고리즘과 분할정복 알고리즘의 차이를 설명하시오.',
    '분할정복은 큰 문제를 분할해 부분해를 취합하며 부분문제의 해를 중복 사용하지 않는다(위→아래). DP 는 가장 작은 부분문제부터 해를 구해 표에 저장하고 그 해들을 이용해 큰 문제를 푼다(아래→위). 부분문제 사이에 함축적 순서가 있고 같은 해를 여러 번 재사용한다.'],
  ['동전 액면에 160원이 추가될 때 CoinChange 그리디 알고리즘의 문제점과 해결책을 설명하시오.',
    '200원을 거슬러 줄 때 그리디는 160원 1개 + 10원 4개 = 5개를 리턴하지만 최적은 100원 2개. 근시안적 선택 때문. DPCoinChange 는 C[j] = min{C[j-d<sub>i</sub>]+1} 로 1원씩 늘려가며 모든 경우를 고려해 항상 최적해를 찾는다. O(nk).'],
  ['선택(Selection) 알고리즘의 평균 시간복잡도가 O(n) 인 이유를 설명하시오.',
    '한 그룹이 입력의 3/4 이상이면 bad, 아니면 good 분할로 정의하면 랜덤 피봇이 good 일 확률은 1/2 → 평균 2번에 한 번 good. good 분할만 이어지면 입력이 3/4 배씩 줄어 n + (3/4)n + (3/4)²n + … (등비수열, 강의 표기 ≤ 2n) = O(n). 평균 2번에 한 번 good 이므로 2 × O(n) = O(n).'],
  ['퀵정렬의 최악 경우가 생기는 상황과 이를 피하는 피봇 선정 방법을 쓰시오.',
    '피봇으로 항상 가장 작거나 큰 수가 선택되면 한쪽으로 치우쳐 (n-1)+(n-2)+…+1 = O(n²). 랜덤 선정, 3 숫자의 중앙값(Median-of-Three: 왼쪽·중간·오른쪽), Median-of-Medians(Tukey\'s Ninther)로 피한다. 작은 부분문제는 삽입정렬을 섞어 성능 향상.'],
  ['LSD 기수정렬에서 안정성이 반드시 필요한 이유를 예를 들어 설명하시오.',
    '10의 자리가 같은 210 과 916 이 있을 때, 1의 자리로 정렬해 210 이 916 위에 있다면 10의 자리 정렬에서도 그 순서가 유지돼야 한다. 순서가 바뀌면 앞서 1의 자리로 정렬한 결과가 소용없어진다. 그래서 각 자리에 안정적인 버킷(계수) 정렬을 쓴다.'],
  ['외부정렬의 수행시간을 pass 수로 세는 이유와, 입력 n, 메모리 M, k-way 합병일 때 필요한 pass 수를 쓰시오.',
    '보조기억장치 접근이 주기억장치보다 매우 느려서 비교 횟수보다 입력 전체를 읽고 쓰는 횟수가 중요. 처음 n/M 개의 런을 만들고 k 개씩 합병하면 log<sub>k</sub>(n/M) 번의 합병 pass, 런 생성까지 총 log<sub>k</sub>(n/M) + 1 pass.'],
  ['허프만 압축의 아이디어와 접두부 특성의 장점을 쓰시오.',
    '빈번한 문자에는 짧은 코드, 드문 문자에는 긴 코드. 빈도수가 가장 작은 두 노드를 합치는 걸 반복해 트리를 만들고 왼쪽 0, 오른쪽 1 로 코드를 얻는다. 어떤 코드도 다른 코드의 접두부가 아니므로 코드 사이를 구분할 특별한 기호 없이 압축·해제할 수 있다. O(nlogn).'],
];

const CODE = [
  ['DP 동전 거스름돈 (DPCoinChange)', `// d[] = 동전 액면 (내림차순, 마지막은 1원), n = 거스름돈
static int dpCoinChange(int[] d, int n) {
    int[] C = new int[n + 1];
    for (int i = 1; i <= n; i++) C[i] = Integer.MAX_VALUE;
    C[0] = ⟦0⟧;
    for (int j = 1; j <= ⟦n⟧; j++)
        for (int i = 0; i < d.length; i++)
            if (⟦d[i] <= j|j >= d[i]⟧ && C[j - d[i]] + 1 < C[j])
                C[j] = ⟦C[j - d[i]] + 1|1 + C[j - d[i]]⟧;
    return ⟦C[n]⟧;
}`, 'C[j] = j 원을 거슬러 줄 때 최소 동전 수. 1원부터 n원까지 늘려가며 C[j-d<sub>i</sub>]+1 중 최소. O(nk).'],
  ['그리디 동전 거스름돈 (CoinChange)', `static int coinChange(int W) {
    int[] coin = {500, 100, 50, 10, 1};
    int change = ⟦W⟧, count = 0;
    for (int i = 0; i < ⟦coin.length|5⟧; i++) {
        while (⟦change >= coin[i]|coin[i] <= change⟧) {
            ⟦change -= coin[i];|change = change - coin[i];⟧
            ⟦count++;|count += 1;|count = count + 1;⟧
        }
    }
    return count;
}`, '남은 액수를 넘지 않는 가장 큰 동전부터 욕심내서. 번복 안 함.'],
  ['0-1 배낭 (Knapsack)', `// 물건 1~n 의 무게 wt[i], 가치 v[i] (0번 칸은 안 씀), 배낭 용량 C
static int knapsack(int[] wt, int[] v, int C) {
    int n = wt.length - 1;
    int[][] K = new int[n + 1][C + 1];   // 0번 행·열은 0
    for (int i = 1; i <= n; i++)
        for (int w = 1; w <= ⟦C⟧; w++) {
            if (⟦wt[i] > w|w < wt[i]⟧)
                K[i][w] = ⟦K[i - 1][w]⟧;
            else
                K[i][w] = Math.max(K[i - 1][w], ⟦K[i - 1][w - wt[i]] + v[i]|v[i] + K[i - 1][w - wt[i]]⟧);
        }
    return ⟦K[n][C]⟧;
}`, 'K[i,w] = 물건 1~i 만 고려, 용량 w 일 때 최대 가치. 못 담으면 위 칸, 담을 수 있으면 max(안 담기, 담기). O(nC).'],
  ['편집거리 (EditDistance)', `static int editDistance(String S, String T) {
    int m = S.length(), n = T.length();
    int[][] E = new int[m + 1][n + 1];
    for (int i = 0; i <= m; i++) E[i][0] = ⟦i⟧;
    for (int j = 0; j <= n; j++) E[0][j] = ⟦j⟧;
    for (int i = 1; i <= m; i++)
        for (int j = 1; j <= n; j++) {
            int alpha = (⟦S.charAt(i - 1) == T.charAt(j - 1)|T.charAt(j - 1) == S.charAt(i - 1)⟧) ? 0 : 1;
            E[i][j] = Math.min(Math.min(E[i][j - 1] + 1, ⟦E[i - 1][j] + 1⟧), ⟦E[i - 1][j - 1] + alpha|alpha + E[i - 1][j - 1]⟧);
        }
    return E[m][n];
}`, '0번 열 = 삭제 i 번, 0번 행 = 삽입 j 번. 삽입 E[i,j-1]+1, 삭제 E[i-1,j]+1, 대체 E[i-1,j-1]+α. 문자열 인덱스는 0부터라 i-1, j-1. O(mn).'],
  ['플로이드 (AllPairsShortest)', `// D[i][j] = 간선 가중치 (없으면 INF), D[i][i] = 0
static void floyd(int[][] D) {
    int n = ⟦D.length⟧;
    for (int ⟦k⟧ = 0; k < n; k++)
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                if (D[i][k] != INF && ⟦D[k][j] != INF⟧
                        && ⟦D[i][k] + D[k][j] < D[i][j]⟧)
                    D[i][j] = ⟦D[i][k] + D[k][j]⟧;
}`, '경유 가능한 점 k 가 가장 바깥 루프! D[i,j] = min{D[i,k]+D[k,j], D[i,j]}. O(n³).'],
  ['연속 행렬 곱셈', `// Ai 는 d[i-1] x d[i] 행렬 (i = 1~n)
static int matrixChain(int[] d) {
    int n = d.length - 1;
    int[][] C = new int[n + 1][n + 1];   // C[i][i] = 0
    for (int L = 1; L <= ⟦n - 1⟧; L++)
        for (int i = 1; i <= ⟦n - L⟧; i++) {
            int j = ⟦i + L|L + i⟧;
            C[i][j] = Integer.MAX_VALUE;
            for (int k = i; k <= j - 1; k++) {
                int temp = C[i][k] + ⟦C[k + 1][j]⟧ + ⟦d[i - 1] * d[k] * d[j]⟧;
                if (temp < C[i][j]) C[i][j] = temp;
            }
        }
    return C[1][n];
}`, 'L 은 부분문제 크기, k 는 나누는 위치. O(n³).'],
  ['퀵정렬 (강의 Quick 클래스)', `private static void sort(int[] a, int low, int high) {
    if (⟦high <= low|low >= high⟧) return;
    int j = partition(a, low, high);
    sort(a, low, ⟦j - 1⟧);     // 피벗보다 작은 부분
    sort(a, ⟦j + 1⟧, high);    // 피벗보다 큰 부분
}
private static int partition(int[] a, int pivot, int high) {
    int i = pivot, j = ⟦high + 1⟧;
    int p = a[pivot];
    while (true) {
        while (a[++i] < p) if (i == high) break;
        while (p < a[--j]) if (j == pivot) break;
        if (⟦i >= j|j <= i⟧) break;
        swap(a, i, j);
    }
    swap(a, pivot, j);
    return j;
}`, '피벗 = 맨 왼쪽. i 는 피벗보다 큰 것, j 는 작은 것을 찾아 교환, 교차하면 피벗과 a[j] 교환.'],
  ['선택 문제 (Selection)', `// A[left]~A[right] 에서 k 번째로 작은 수
static int selection(int[] A, int left, int right, int k) {
    if (left == right) return A[left];
    int p = partition(A, left, right);   // 피봇 위치
    int S = ⟦(p - 1) - left + 1|p - left⟧;          // Small group 크기
    if (k <= S) return selection(A, left, ⟦p - 1⟧, k);
    else if (k == ⟦S + 1⟧) return A[p];
    else return selection(A, ⟦p + 1⟧, right, ⟦k - S - 1⟧);
}`, 'Large group 으로 가면 k 가 k-S-1 로 바뀐다 (Small group 과 피봇을 빼니까). 평균 O(n).'],
  ['LSD 기수정렬 (LSDSort 클래스)', `public static void sort(int[] a) {
    int R = 10, N = a.length;
    int[] t = new int[N];
    for (int k = 10; k <= 1000; k *= 10) {
        int[] startIndex = new int[⟦R + 1⟧];
        for (int i = 0; i < N; i++)          // 빈도수 계산
            startIndex[⟦(a[i] % k) / (k / 10) + 1⟧]++;
        for (int r = 0; r < R; r++)          // 버킷 시작 인덱스
            startIndex[r + 1] += ⟦startIndex[r]⟧;
        for (int i = 0; i < N; i++)          // t 에 차례로 저장
            t[startIndex[(a[i] % k) / (k / 10)]⟦++⟧] = a[i];
        for (int i = 0; i < N; i++) a[i] = ⟦t[i]⟧;
    }
}`, '(a[i]%k)/(k/10) = 현재 자릿수. 빈도수 → 누적(시작 인덱스) → 앞에서부터 차례로 넣어 안정성 유지. O(d(n+r)).'],
  ['막대 자르기 (cutRod_DP)', `// p[1..n] = 길이 i 막대 가격
static int cutRodDP(int[] p, int n) {
    int[] maxSell = new int[n + 1];
    maxSell[0] = ⟦0⟧;
    for (int j = 1; j <= n; j++) {
        int maxVal = 0;
        for (int k = 1; k <= ⟦j⟧; k++)
            maxVal = Math.max(maxVal, ⟦p[k] + maxSell[j - k]|maxSell[j - k] + p[k]⟧);
        maxSell[j] = ⟦maxVal⟧;
    }
    return ⟦maxSell[n]⟧;
}`, 'R(j) = max<sub>1≤k≤j</sub>(p<sub>k</sub> + R(j-k)). 1+2+…+n = Θ(n²). 분할정복 버전은 2ⁿ.'],
  ['근사 작업 스케줄링', `static int approxJobScheduling(int[] t, int m) {
    int[] L = new int[m];            // L[j] = 기계 j 의 마지막 종료 시간
    for (int i = 0; i < t.length; i++) {
        int min = ⟦0⟧;
        for (int j = 1; j < m; j++)  // 가장 일찍 끝나는 기계 찾기
            if (⟦L[j] < L[min]|L[min] > L[j]⟧) min = j;
        ⟦L[min] += t[i];|L[min] = L[min] + t[i];⟧
    }
    int max = 0;
    for (int j = 0; j < m; j++) max = Math.max(max, ⟦L[j]⟧);
    return ⟦max⟧;
}`, '가장 빨리 끝나는 기계에 새 작업. 답 = 가장 늦은 종료 시간. O(nm), 근사비율 2.'],
  ['부분 배낭 (FractionalKnapsack)', `// 물건은 단위 무게당 가치 내림차순으로 이미 정렬됨
static double fractionalKnapsack(int[] w, int[] v, int C) {
    int i = 0, cw = 0;               // cw = 담은 무게
    double val = 0;
    while (i < w.length && ⟦cw + w[i] <= C|w[i] + cw <= C⟧) {
        cw += w[i];
        val += ⟦v[i]⟧;
        ⟦i++;|i += 1;|i = i + 1;⟧
    }
    if (i < w.length && ⟦C - cw > 0|cw < C⟧)   // 부분적으로 담을 여유
        val += (double) v[i] / w[i] * ⟦(C - cw)|C - cw⟧;
    return val;
}`, '통째로 담을 수 있을 때까지 담고, 남은 (C-w) 만큼만 다음 물건을 부분적으로. O(nlogn).'],
  ['루저 트리 adjust (실습 11)', `// tree[0] = 최종 승자, tree[1..k-1] = 패자(run 번호), key[s] = run s 의 현재 값
private void adjust(int s) {
    int t = ⟦(s + k) / 2⟧;          // 잎 s 의 부모
    while (⟦t > 0⟧) {
        if (key[s] > key[tree[t]]) { // s 가 지면 노드에 남고 이긴 쪽이 올라감
            int temp = s;
            s = ⟦tree[t]⟧;
            tree[t] = ⟦temp|s⟧;
        }
        t = ⟦t / 2⟧;
    }
    tree[0] = s;
}`, '작은 값이 승자. 잎에서 루트까지 올라가며 진 쪽을 노드에 남긴다. 승자 run 만 다시 경기하니 O(logk).'],
  ['허프만 트리 (HuffmanCoding)', `static Node huffman(char[] c, int[] f) {
    PriorityQueue<Node> Q = new PriorityQueue<>(); // 빈도수 작은 순 (Node 가 Comparable)
    for (int i = 0; i < c.length; i++) Q.add(new Node(c[i], f[i], null, null));
    while (⟦Q.size() >= 2|Q.size() > 1⟧) {
        Node A = ⟦Q.poll()|Q.remove()⟧;
        Node B = Q.poll();
        Node N = new Node('-', ⟦A.freq + B.freq|B.freq + A.freq⟧, A, B);
        ⟦Q.add(N);|Q.offer(N);⟧
    }
    return ⟦Q.poll()|Q.peek()|Q.remove()⟧;   // 허프만 트리의 루트
}`, '빈도수 가장 작은 두 노드를 빼서 합친 새 노드를 다시 넣기, (n-1)번 반복. O(nlogn).'],
];
