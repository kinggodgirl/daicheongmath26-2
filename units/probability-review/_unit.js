/* 확률 단원 마무리 — 마지막에 읽는 파일: 기초 연습(유형마다 새로 만들어지는 문제), 막힌 이유, 단원 묶기
   문제는 p01.js ~ p14.js 에서 UB.add 로 올라와 있어요. */
(function(){
const UB = window.UB, F = UB.F;
const {FR, svg, ln, dot, T, pol, FONT, GRAY} = window.ULIB;
const {box, tx} = UB;
const num = o=>parseInt(String(o.id||o.of).replace(/\D/g,''),10);
const byNo = a=>a.slice().sort((x,y)=>num(x)-num(y));
/* =========================================================
   기초 연습 — 유형마다 문제가 매번 새로 만들어져요.
   각 문제: {text, fig, mid:[🌿 익히기에서 남길 단계 번호], kind:'num', ans, suffix, steps:[{tag,q,kind:'mc'|'num',choices,ok,ans,suffix}], exp}
   답은 3, 0.5, 1/4처럼 적어요.
========================================================= */
const {ri, rnd, shuffle, gcd} = window.ULIB;
const red = (n,d)=>{ const g=gcd(n,d); return [n/g,d/g]; };
const fr = (n,d)=>{ const [a,b]=red(n,d); return b===1?String(a):F(a,b); };
const ADD_MUL = ['더해요','곱해요'];
const SETS = [ ['사과 맛 사탕','포도 맛 사탕'], ['동화책','만화책'], ['티셔츠','셔츠'], ['연필','볼펜'], ['우유','주스'] ];
const PAIRS = [ ['모자','신발'], ['티셔츠','바지'], ['빵','음료'], ['자음 카드','모음 카드'], ['국','반찬'] ];
const dicePairs = f=>{ const r=[]; for(let a=1;a<=6;a++) for(let b=1;b<=6;b++) if(f(a,b)) r.push([a,b]); return r; };
const COND = [
  {t:s=>`두 눈의 수의 합이 ${s}`, f:s=>(a,b)=>a+b===s, pick:()=>ri(3,11)},
  {t:s=>`두 눈의 수의 차가 ${s}`, f:s=>(a,b)=>Math.abs(a-b)===s, pick:()=>ri(1,5)},
  {t:s=>`두 눈의 수가 같은`, f:()=>(a,b)=>a===b, pick:()=>0}
];
const BASIC_GEN = {
  K1(){ if(Math.random()<.3) return BASIC_GEN.K1x();
    const [x,y]=rnd(SETS), a=ri(2,7), b=ri(2,7);
    return {text:`${x} ${a}개와 ${y} ${b}개 중에서 한 개를 고르는 경우의 수를 구하시오.`, fig:null, mid:[0,1], kind:'num', ans:a+b, suffix:'가지',
      steps:[ {tag:'1단계', q:`결과 하나를 예로 들어 봐요. <b>${x} A</b> 하나만 골랐어요.<br>문제에서 원하는 '<b>한 개 고르기</b>'가 이걸로 끝났나요?`, kind:'mc', choices:[`네, ${x} A 하나로 끝났어요 (완성)`,`아니요, ${y}도 더 골라야 해요 (미완성)`], ok:0},
              {tag:'2단계', q:`${y} 가 하나만 골라도 끝나요.<br>${x} A, ${x} B, …로 끝내는 ${a}가지, ${y} 가, ${y} 나, …로 끝내는 ${b}가지예요. 모두 몇 가지일까요?`, kind:'mc', choices:[`더해요 (${a} + ${b})`,`곱해요 (${a} × ${b})`], ok:0},
              {tag:'3단계', q:`${a} + ${b} = ?`, kind:'num', ans:a+b, suffix:'가지'} ],
      exp:`✔ ${x} A 하나만 골라도 끝 · ✔ ${y} 가 하나만 골라도 끝 (둘을 함께 고르면 2개라 안 돼요)<br>→ ${a} + ${b} = <b>${a+b}</b>가지`}; },
  /* K1 반례: 완성이어도 겹치면 그냥 더하면 안 돼요 (겹치는 수는 한 번만) */
  K1x(){ const n=rnd([10,12,15,20]), pr=rnd([[2,3],[2,5],[3,4],[2,7],[3,5]]), [a,b]=pr;
    const A=[], B=[], AB=[], U=[]; for(let k=1;k<=n;k++){ const x=k%a===0, y=k%b===0; if(x) A.push(k); if(y) B.push(k); if(x&&y) AB.push(k); if(x||y) U.push(k); }
    if(!AB.length) return BASIC_GEN.K1x();
    return {text:`1부터 ${n}까지의 자연수가 각각 적힌 ${n}장의 카드 중에서 한 장을 뽑을 때, ${a}의 배수 또는 ${b}의 배수가 나오는 경우의 수를 구하시오.`, fig:null, mid:[0], kind:'num', ans:U.length, suffix:'가지',
      steps:[ {tag:'1단계', q:`${a}의 배수와 ${b}의 배수에 <b>겹치는</b> 수가 있나요?`, kind:'mc', choices:['네, 둘 다인 수가 있어요','아니요, 겹치지 않아요'], ok:0},
              {tag:'2단계', q:`겹치는 수(${a}의 배수이면서 ${b}의 배수)는 몇 개?`, kind:'num', ans:AB.length, suffix:'개'},
              {tag:'3단계', q:`겹치는 수는 한 번만 세면 모두 몇 가지?`, kind:'num', ans:U.length, suffix:'가지'} ],
      exp:`${a}의 배수 ${A.length}개, ${b}의 배수 ${B.length}개인데 ${AB.join(', ')}이(가) 겹쳐요.<br>${A.length} + ${B.length} − ${AB.length} = <b>${U.length}</b>가지 (그냥 더한 ${A.length+B.length}가지는 틀려요)`}; },
  K2(){ const [x,y]=rnd(PAIRS), a=ri(2,6), b=ri(2,5);
    return {text:`${x} ${a}개와 ${y} ${b}개 중에서 ${x} 1개와 ${y} 1개를 짝 지어 고르는 경우의 수를 구하시오.`, fig:null, mid:[0,1], kind:'num', ans:a*b, suffix:'가지',
      steps:[ {tag:'1단계', q:`결과 하나를 예로 들어 봐요. <b>${x} A</b> 하나만 골랐어요.<br>문제에서 원하는 '<b>${x} 1개와 ${y} 1개 짝</b>'이 이걸로 끝났나요?`, kind:'mc', choices:[`네, ${x} A 하나로 끝났어요 (완성)`,`아니요, ${y}도 1개 골라야 짝이 돼요 (미완성)`], ok:1},
              {tag:'2단계', q:`${x} A 하나에 ${y} 가, ${y} 나, …처럼 ${y}가 ${b}가지씩 붙어요.<br>${x}는 ${a}개예요. 짝은 모두 몇 가지일까요?`, kind:'mc', choices:[`더해요 (${a} + ${b})`,`곱해요 (${a} × ${b})`], ok:1},
              {tag:'3단계', q:`${a} × ${b} = ?`, kind:'num', ans:a*b, suffix:'가지'} ],
      exp:`✘ ${x} A 하나만으로는 아직 짝이 아니에요 · ✔ ${x} A + ${y} 가처럼 둘 다 골라야 끝<br>${x} 하나<b>마다</b> ${y}가 ${b}가지씩 → ${a} × ${b} = <b>${a*b}</b>가지`}; },
  K3(){ const c=rnd(COND), s=c.pick(), ps=dicePairs(c.f(s)), n=ps.length;
    if(!n) return BASIC_GEN.K3();
    return {text:`서로 다른 두 개의 주사위를 동시에 던질 때, ${c.t(s)} 경우의 수를 구하시오.`, fig:null, mid:[0], kind:'num', ans:n, suffix:'가지',
      steps:[ {tag:'1단계', q:'(1, 2)와 (2, 1)은 어떻게 셀까요?', kind:'mc', choices:['서로 다른 경우로 따로 세요','같은 경우라 한 번만 세요'], ok:0},
              {tag:'2단계', q:`조건에 맞는 순서쌍을 모두 써 보고 세어요.`, kind:'num', ans:n, suffix:'가지'} ],
      exp:`${ps.map(p=>`(${p[0]}, ${p[1]})`).join(', ')} → <b>${n}</b>가지`}; },
  K4(){ const r=ri(1,6), b=ri(2,7), y=ri(1,4), tot=r+b+y, col=rnd([['빨간 공',r],['파란 공',b],['노란 공',y]]);
    return {text:`주머니 속에 빨간 공 ${r}개, 파란 공 ${b}개, 노란 공 ${y}개가 들어 있다. 공 한 개를 꺼낼 때, ${col[0]}이 나올 확률을 구하시오.`, fig:null, mid:[0], kind:'num', ans:col[1]/tot, suffix:'',
      steps:[ {tag:'1단계', q:'모든 경우의 수는?', kind:'num', ans:tot, suffix:'가지'},
              {tag:'2단계', q:`${col[0]}이 나오는 경우의 수는?`, kind:'num', ans:col[1], suffix:'가지'},
              {tag:'3단계', q:`확률을 기약분수로 적어요.`, kind:'num', ans:col[1]/tot, suffix:''} ],
      exp:`${F(col[1],tot)}${red(col[1],tot)[1]!==tot?` = ${fr(col[1],tot)}`:''}`}; },
  K5(){ if(Math.random()<.5){ const d=rnd([4,5,6,8,10]), n=ri(1,d-1);
      return {text:`어떤 사건 A가 일어날 확률이 ${fr(n,d)}일 때, 사건 A가 일어나지 않을 확률을 구하시오.`, fig:null, mid:[0], kind:'num', ans:1-n/d, suffix:'',
        steps:[ {tag:'1단계', q:'일어나지 않을 확률은?', kind:'mc', choices:['1 − (일어날 확률)','(일어날 확률) − 1','1 ÷ (일어날 확률)'], ok:0},
                {tag:'2단계', q:`1 − ${fr(n,d)} = ?`, kind:'num', ans:1-n/d, suffix:''} ],
        exp:`1 − ${fr(n,d)} = <b>${fr(d-n,d)}</b>`}; }
    const k=rnd([2,3]);
    return {text:`서로 다른 동전 ${k}개를 동시에 던질 때, 적어도 한 개는 앞면이 나올 확률을 구하시오.`, fig:null, mid:[0], kind:'num', ans:1-1/2**k, suffix:'',
      steps:[ {tag:'1단계', q:`'적어도 한 개는 앞면'의 반대 사건은?`, kind:'mc', choices:['모두 뒷면','모두 앞면','한 개만 앞면'], ok:0},
              {tag:'2단계', q:'모두 뒷면이 나올 확률은?', kind:'num', ans:1/2**k, suffix:''},
              {tag:'3단계', q:`1 − ${F(1,2**k)} = ?`, kind:'num', ans:1-1/2**k, suffix:''} ],
      exp:`1 − ${F(1,2**k)} = <b>${F(2**k-1,2**k)}</b>`}; },
  K6(){ if(Math.random()<.5){ const a=rnd([0.2,0.3,0.4,0.5,0.6,0.7,0.8]), b=rnd([0.3,0.4,0.5,0.6,0.9]), ab=Math.round(a*b*100)/100;
      return {text:`A, B 두 사람이 어떤 문제를 맞힐 확률이 각각 ${a}, ${b}이다. 두 사람이 모두 맞힐 확률을 구하시오.`, fig:null, mid:[0], kind:'num', ans:ab, suffix:'',
        steps:[ {tag:'1단계', q:'결과 하나를 예로 들어 봐요. <b>A는 맞히고 B는 틀렸어요.</b><br>원하는 \'두 사람 모두 맞힘\'이 되었나요? (A가 맞히든 틀리든 B에게 영향은 없어요)', kind:'mc', choices:['아니요, B도 맞혀야 해요 → 두 확률을 곱해요','네, A만 맞혀도 돼요 → 두 확률을 더해요'], ok:0},
                {tag:'2단계', q:`${a} × ${b} = ?`, kind:'num', ans:ab, suffix:''} ],
        exp:`${a} × ${b} = <b>${ab}</b>`}; }
    const e=rnd([['짝수',3],['3의 배수',2],['소수',3],['4 이상',3]]);
    return {text:`동전 한 개와 주사위 한 개를 동시에 던질 때, 동전은 앞면이 나오고 주사위는 ${e[0]}의 눈이 나올 확률을 구하시오.`, fig:null, mid:[0,1], kind:'num', ans:e[1]/12, suffix:'',
      steps:[ {tag:'1단계', q:'동전이 앞면이 나올 확률은?', kind:'num', ans:1/2, suffix:''},
              {tag:'2단계', q:`주사위가 ${e[0]}의 눈이 나올 확률은?`, kind:'num', ans:e[1]/6, suffix:''},
              {tag:'3단계', q:`두 확률을 곱하면?`, kind:'num', ans:e[1]/12, suffix:''} ],
      exp:`${F(1,2)} × ${fr(e[1],6)} = <b>${fr(e[1],12)}</b>`}; }
};
const BASIC_TYPES=[
  {k:'K1', name:'완성 → 더하기', desc:'예: 사탕 A 하나만 골라도 끝 ✔ → 더하기 · 겹치는지도 확인', rule:'하나만 일어나도 완성되고 서로 겹치지 않으면 경우의 수를 더한다 (겹치면 한 번만 센다)', steps:['1단계 완성인가 · 겹치나','2단계 더할까 곱할까','3단계 답']},
  {k:'K2', name:'미완성 → 곱하기', desc:'예: 모자만 고르면 아직 ✘, 신발까지 골라야 끝 → 곱하기', rule:'각각이 한 단계(미완성)이면 경우의 수를 곱한다', steps:['1단계 완성인가','2단계 더할까 곱할까','3단계 답']},
  {k:'K3', name:'두 주사위 순서쌍 세기', desc:'(1, 2)와 (2, 1)은 다른 경우', rule:'두 주사위는 순서쌍으로 빠짐없이 센다', steps:['1단계 순서쌍','2단계 세기']},
  {k:'K4', name:'확률 = 경우의 수 ÷ 전체', desc:'주머니에서 공 꺼내기', rule:'확률 = (일어나는 경우의 수) ÷ (모든 경우의 수)', steps:['1단계 전체','2단계 일어나는 경우','3단계 확률']},
  {k:'K5', name:'일어나지 않을 확률 · 적어도', desc:'1 − p', rule:'(일어나지 않을 확률) = 1 − p · 적어도 = 1 − (반대 사건의 확률)', steps:['1단계 반대 사건','2단계 계산']},
  {k:'K6', name:'영향 없는 두 단계 → 확률의 곱', desc:'서로 영향을 주지 않는 두 사건이 함께 일어날 확률', rule:'두 사건이 서로 영향을 주지 않을 때, 두 사건이 함께 일어날 확률은 곱한다', steps:['1단계 미완성 · 영향 없음','2단계 계산']}
];

const CAUSES = [
  {k:'concept', label:'개념을 몰랐어요', short:'개념'},
  {k:'idea',    label:'아이디어가 안 떠올랐어요', short:'아이디어'},
  {k:'calc',    label:'계산을 실수했어요', short:'계산'},
  {k:'unsure',  label:'잘 모르겠어요', short:'모름'}
];

window.UNIT = {
  id:'probability-review',
  title:'확률 단원 마무리',
  sub:'중2 Ⅷ. 확률 · 스스로 마무리하기',
  inputMode:'text',
  hintNames:['밑줄·결과 맛보기','조건 확인','각각 구하기'],   // 수업 4단계 루틴의 이름 (4단계 검산은 finalCheck)
  finalCheck:{groups:['prob','calc'], text:'✅ <b>4단계 검산</b> · 내 답이 0 ≤ <i class="mv">p</i> ≤ 1 안에 있나요? 1보다 크거나 0보다 작으면 어딘가 잘못 셌어요.'},                          // 기초 연습 답 칸: 분수(1/4)를 쓸 수 있게 글자 키보드
  groups:UB.GROUPS, problems:byNo(UB.problems), twins:byNo(UB.twins), twins2:byNo(UB.twins2), causes:CAUSES,
  basicTypes:BASIC_TYPES, basicVideo:{}, basicGen:BASIC_GEN, basicFor:UB.basicFor
};
})();
