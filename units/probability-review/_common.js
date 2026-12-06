/* =========================================================
   단원 마무리 공용 파일 — 중2 Ⅷ. 확률 (지학사 2022 개정, 교과서 268~270쪽 「스스로 마무리하기」 1~14)
   ▶ 문제는 번호별 파일 p01.js ~ p14.js 에 있어요. 이 파일은 함께 쓰는 도구·규칙만.
   ▶ 글자 꾸미기·그림 도구는 units/_lib.js 에 있어요. (FR, svg, T, ...)
   ▶ 힌트 사다리 규칙 (tests/checks 가 지켜요)
       힌트는 세 칸: ① 무엇을 묻나 → ② 성질·식 고르기 → ③ 첫 줄 빈칸
       어느 칸의 답도 문제의 최종 답과 같으면 안 돼요(val 과 비교).
   ▶ AI가 처음 쓴 힌트·보기·확인 문제예요. 선생님 검토 전(review:false)인 문제는 교사 화면 미리보기에 표시돼요.
========================================================= */
(function(){
const {FR, svg, ln, dot, T, pol, FONT, GRAY} = window.ULIB;
const F = (a,b)=>FR(a,b);
const box = (x,y,w,h,fill='#fff',sw=2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="#111" stroke-width="${sw}"/>`;
const tx = (x,y,s,size=20,o={}) => T(x,y,s,Object.assign({size},o));

/* ---------------- 문제 · 힌트 · 풀이 ----------------
   no: 교과서 번호 · lv: 난이도(교과서 ●○○ = 1, ●●○ = 2, ●●● = 3) · val: 최종 답의 값(검사용, 고르는 문제는 null)
   hints: 수업의 4단계 루틴과 같은 순서 — 정답을 알려 주지 않아요
          ① 밑줄·결과 맛보기 (✔ 원하는 결과 하나 적기) ② 조건 확인 (완성인가 미완성인가 · 겹치나 · 영향을 주나)
          ③ 각각 구하기 — 숫자만 묻지 말고 경우(결과 목록·표)를 보여 주고 그 안의 빈칸 하나를 채우게 (선생님 피드백 2026-12-06) · ④ 검산(0 ≤ p ≤ 1)은 확률 문제에 앱이 자동으로 붙여요
   말 규칙: 더하기·곱하기는 낱말('또는', '동시에')이 아니라 조건으로 골라요.
          하나만 일어나도 원하는 결과가 '완성'이고 서로 겹치지 않으면 더하기, 한 단계뿐인 '미완성'이면 곱하기,
          '적어도'·'~이 아닐'은 반대 사건(1 − p)을 먼저 봐요.
   찍기 방지: 확인·재확인 문제의 정답은 흔한 오개념으로 나오는 값과 달라야 하고, 1/2처럼 감으로 맞힐 수 있는 값은 피해요 (tests/checks/06-pedagogy.mjs)
   checks: 힌트마다 학생이 답할 질문 (숫자 칸 {l,a,u,ph} 또는 보기 {l,ch,a})
   pre: 힌트마다 필요한 선수지식 열쇠 (units/_prereq.js) · causes: 막힌 이유(h: 고르면 앞의 힌트 h개를 열어 둠)
------------------------------------------------------- */
const GROUPS = {
  count: {name:'경우의 수', desc:'완성이면 더하기 · 미완성(단계)이면 곱하기'},
  prob:  {name:'확률의 뜻과 성질', desc:'(일어나는 경우의 수) ÷ (모든 경우의 수), 0 ≤ p ≤ 1'},
  calc:  {name:'확률의 계산', desc:'완성이면 더하기 · 미완성(단계)이면 곱하기 · 반대 사건이 쉬우면 1 − p'}
};
/* 완성/미완성: 보기 0 = 완성(더하기), 1 = 미완성(곱하기) — 문제 파일에서 Object.assign({},ORQ,{a:0 또는 1}) */
const ORQ = {l:'하나만 일어나면', ch:['원하는 결과가 완성돼요 (서로 겹치지 않아요)','아직 미완성, 다음 단계가 더 있어요'], u:''};
const RULE_ADD = `하나만 일어나도 원하는 결과가 완성되고, 서로 겹치지 않으면 → 경우의 수를 <b>더한다</b>`;
const RULE_MUL = `각각이 한 단계(미완성)이면 → 경우의 수를 <b>곱한다</b>`;
const N = s=>[s];

/* 문제 파일(pNN.js)이 UB.add({problem, twin, twin2, basic}) 로 자기 문제를 올려요 */
const UB = window.UB = {F, FR, svg, ln, dot, T, pol, FONT, GRAY, box, tx, ORQ, RULE_ADD, RULE_MUL, N, GROUPS,
  problems:[], twins:[], twins2:[], basicFor:{},
  add(o){ const p=o.problem; this.problems.push(p); if(o.twin) this.twins.push(o.twin); if(o.twin2) this.twins2.push(o.twin2); if(o.basic) this.basicFor[p.id]=o.basic; }
};
})();
