/* =========================================================
   🧩 선수지식 — 힌트를 봐도 못 푸는 학생은 대개 앞에서 배운 내용이 빠져 있어요.
   여기 있는 짧은 설명 + 연습 3문제로 그 내용을 먼저 익히고 힌트로 돌아갑니다.
   단원 파일의 문제에  pre:[힌트1, 힌트2, …]  로 이 열쇠(FRAC, FMUL …)를 적으면
   그 힌트 아래에 "🧩 필요한 기초" 버튼이 생겨요. (필요 없는 힌트는 null)

   열쇠: { name 이름, icon, lesson:[설명 단계 HTML…], gen() → {q 질문, fig 그림, a 정답(수), u 단위, ph 입력 예시, sol 풀이} }
   지금 있는 열쇠(중2 확률용): FRAC 약분 · FMUL 분수의 곱셈 · DEC 소수의 곱셈과 1 − (소수) · TABLE 두 주사위 표 · ODD 홀수와 짝수
========================================================= */
(function(){
const {K, FR, gcd, rnd, ri} = window.ULIB;
const big = s => `<div class="pmath">${s}</div>`;
const red = (n,d)=>{ const g=gcd(n,d); return [n/g,d/g]; };
const fr = (n,d)=>{ const [a,b]=red(n,d); return b===1?String(a):FR(a,b); };

/* 두 주사위 6 × 6 표: hit(a,b)인 칸을 칠함 */
function diceTable(hit){
  let h='<table class="dtab"><tr><th>A＼B</th>'+[1,2,3,4,5,6].map(b=>`<th>${b}</th>`).join('')+'</tr>';
  for(let a=1;a<=6;a++){ h+=`<tr><th>${a}</th>`; for(let b=1;b<=6;b++) h+=`<td class="${hit&&hit(a,b)?'on':''}">(${a}, ${b})</td>`; h+='</tr>'; }
  return `<div class="pfig">${h}</table></div>`;
}

const PREREQ = {
FRAC:{ name:'약분해서 기약분수로', icon:'🍕',
  lesson:[
    `확률은 분수로 써요. 예를 들어 20가지 중 4가지면 ${big(FR(4,20))}`,
    `분자와 분모를 <b>같은 수로 나눠</b> 약분해요.<br>4와 20을 둘 다 4로 나누면 ${FR(1,5)}`,
    `더 나눌 수 없을 때까지 나누면 <b>기약분수</b>예요. 최대공약수로 한 번에 나누면 빨라요.`],
  gen(){ const d=rnd([12,16,18,20,24,25,30,36]), n=ri(2,d-1), [a,b]=red(n,d);
    if(b===d) return PREREQ.FRAC.gen();
    return {q:`${FR(n,d)}을 기약분수로 나타내요.`, a:n/d, u:'', ph:'예: 1/2', sol:`분자·분모를 ${gcd(n,d)}(으)로 나누면 <b>${FR(a,b)}</b>`}; } },
FMUL:{ name:'분수의 곱셈', icon:'✖️',
  lesson:[
    `분수끼리 곱할 때는 <b>분자는 분자끼리, 분모는 분모끼리</b> 곱해요.${big(`${FR(3,7)} × ${FR(1,3)} = ${FR('3 × 1','7 × 3')} = ${FR(3,21)}`)}`,
    `곱한 뒤 약분해요. ${FR(3,21)} = ${FR(1,7)}<br><span class="muted">(곱하기 전에 3과 3을 먼저 약분해도 돼요)</span>`],
  gen(){ const a=ri(1,4), b=ri(a+1,7), c=ri(1,4), d=ri(c+1,6);
    return {q:`${FR(a,b)} × ${FR(c,d)} = ?`, a:(a*c)/(b*d), u:'', ph:'예: 1/2', sol:`${FR(a+' × '+c,b+' × '+d)} = <b>${fr(a*c,b*d)}</b>`}; } },
DEC:{ name:'소수의 곱셈과 1 − (소수)', icon:'🔢',
  lesson:[
    `일어나지 않을 확률은 1에서 빼요.${big('1 − 0.8 = 0.2')}`,
    `소수끼리는 먼저 자연수처럼 곱해요. 그다음 소수점 아래 자리 수를 더한 만큼 소수점을 찍어요.${big('0.2 × 0.3 → 2 × 3 = 6 → 0.06')}`],
  gen(){ if(Math.random()<.5){ const x=rnd([0.1,0.2,0.3,0.4,0.6,0.7,0.8,0.9,0.75,0.65]); return {q:`1 − ${x} = ?`, a:Math.round((1-x)*100)/100, u:'', sol:`<b>${Math.round((1-x)*100)/100}</b>`}; }
    const a=rnd([0.1,0.2,0.3,0.4,0.5]), b=rnd([0.2,0.3,0.4,0.5,0.6,0.7]), p=Math.round(a*b*100)/100;
    return {q:`${a} × ${b} = ?`, a:p, u:'', sol:`${Math.round(a*10)} × ${Math.round(b*10)} = ${Math.round(a*10)*Math.round(b*10)} → 소수점 아래 두 자리 → <b>${p}</b>`}; } },
TABLE:{ name:'두 주사위 표로 세기', icon:'🎲',
  lesson:[
    `서로 다른 두 주사위 A, B를 던지면 (A의 눈, B의 눈)이 모두 6 × 6 = <b>36</b>가지예요.`+diceTable(null),
    `(1, 5)와 (5, 1)은 <b>다른 경우</b>예요. 표에서 칸이 달라요. 예) 차가 2인 칸을 칠하면 8칸`+diceTable((a,b)=>Math.abs(a-b)===2)],
  gen(){ const s=ri(3,11), n=[...Array(36).keys()].filter(i=>Math.floor(i/6)+1+(i%6)+1===s).length;
    return {q:`서로 다른 두 주사위를 던질 때, 두 눈의 수의 합이 <b>${s}</b>인 경우는 몇 가지일까요?`, a:n, u:'가지', fig:diceTable(null), sol:`표에서 합이 ${s}인 칸을 세면 <b>${n}</b>가지`}; } },
ODD:{ name:'홀수와 짝수', icon:'⚖️',
  lesson:[
    `<b>더할 때</b>: 홀 + 홀 = 짝, 짝 + 짝 = 짝, 홀 + 짝 = 홀<br>예) 3 + 5 = 8, 2 + 4 = 6, 3 + 4 = 7`,
    `<b>곱할 때</b>: 하나라도 짝수면 짝수, 둘 다 홀수일 때만 홀수<br>예) 3 × 4 = 12, 3 × 5 = 15`],
  gen(){ const a=ri(1,9), b=ri(1,9), add=Math.random()<.5, v=add?a+b:a*b;
    return {q:`${a} ${add?'+':'×'} ${b}는 짝수일까요? 짝수면 0, 홀수면 1을 적어요.`, a:v%2, u:'', sol:`${a} ${add?'+':'×'} ${b} = ${v} → <b>${v%2?'홀수 (1)':'짝수 (0)'}</b>`}; } }
};
window.PREREQ = PREREQ;
})();
