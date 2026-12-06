/* 2번 — 교과서 문제 · 확인 문제 · 재확인 문제 · 기초 연결
   이 파일만 고치면 2번이 바뀌어요. 규칙(힌트 3칸, 정답 안 줌)은 _common.js 맨 위 설명을 보세요. */
(function(){
const {F, FR, svg, ln, dot, T, pol, FONT, GRAY, box, tx, ORQ, RULE_ADD, RULE_MUL, N} = window.UB;

/* 그림 */
const FIG = {
  /* 2. 지점 A → B 길 a가지, B → C 길 b가지 (교과서처럼 놀이 기구 그림 + 굵은 흙길) */
  route(a,b,names=['서커스 공연장','회전목마','대관람차']){
    const X=[85,290,495], Y=128; let s='';
    const road=(x1,x2,n)=>{ let o='',f=''; for(let i=0;i<n;i++){ const off=n===1?0:(i-(n-1)/2)*(70/(n-1)) ;
        const d=`M ${x1} ${Y} C ${x1+60} ${Y+off*1.5}, ${x2-60} ${Y+off*1.5}, ${x2} ${Y}`;
        o+=`<path d="${d}" fill="none" stroke="#c98f2e" stroke-width="15" stroke-linecap="round"/>`; f+=`<path d="${d}" fill="none" stroke="#efc66f" stroke-width="10" stroke-linecap="round"/>`; }
      return o+f; };
    s+=road(X[0],X[1],a)+road(X[1],X[2],b);
    const flag=(x,y,c)=>`<line x1="${x}" y1="${y}" x2="${x}" y2="${y-26}" stroke="#555" stroke-width="2.5"/><path d="M ${x} ${y-26} L ${x+18} ${y-20} L ${x} ${y-14} Z" fill="${c}"/>`;
    const tent=x=>{ let r=`<circle cx="${x-46}" cy="${Y-28}" r="20" fill="#3f8f3a"/><circle cx="${x-36}" cy="${Y-46}" r="16" fill="#4fa547"/><circle cx="${x+46}" cy="${Y-28}" r="20" fill="#3f8f3a"/><circle cx="${x+40}" cy="${Y-46}" r="16" fill="#4fa547"/>`;
      r+=`<ellipse cx="${x}" cy="${Y+4}" rx="62" ry="14" fill="#f7b9b4"/>`;
      for(let i=0;i<6;i++){ const x0=x-42+i*14; r+=`<rect x="${x0}" y="${Y-36}" width="14" height="38" fill="${i%2?'#fff':'#d9534f'}"/>`; }
      for(let i=0;i<6;i++){ const x0=x-42+i*14; r+=`<path d="M ${x} ${Y-84} L ${x0} ${Y-36} L ${x0+14} ${Y-36} Z" fill="${i%2?'#fff':'#d9534f'}"/>`; }
      r+=`<path d="M ${x-11} ${Y+2} L ${x} ${Y-24} L ${x+11} ${Y+2} Z" fill="#a33"/>`+flag(x,Y-84,'#f2b632'); return r; };
    const carousel=x=>{ let r=`<ellipse cx="${x}" cy="${Y+6}" rx="66" ry="16" fill="#9ec5f8"/><rect x="${x-52}" y="${Y-6}" width="104" height="12" rx="3" fill="#b8741a"/>`;
      for(const dx of [-40,-14,14,40]) r+=`<line x1="${x+dx}" y1="${Y-6}" x2="${x+dx}" y2="${Y-62}" stroke="#555" stroke-width="2.5"/>`;
      for(const [dx,dy] of [[-30,-28],[0,-20],[30,-30]]) r+=`<ellipse cx="${x+dx}" cy="${Y+dy}" rx="11" ry="6" fill="#f0a3a8"/><circle cx="${x+dx+10}" cy="${Y+dy-6}" r="4.5" fill="#f0a3a8"/>`;
      r+=`<rect x="${x-58}" y="${Y-70}" width="116" height="10" rx="3" fill="#f2c94c"/>`;
      for(let i=0;i<8;i++){ const x0=x-58+i*14.5; r+=`<path d="M ${x} ${Y-104} L ${x0} ${Y-70} L ${x0+14.5} ${Y-70} Z" fill="${i%2?'#fff':'#d9534f'}"/>`; }
      r+=flag(x,Y-104,'#d9534f'); return r; };
    const wheel=x=>{ const cx=x, cy=Y-58, R=46; let r=`<ellipse cx="${x}" cy="${Y+6}" rx="56" ry="15" fill="#bfe7a0"/><line x1="${cx}" y1="${cy}" x2="${x-22}" y2="${Y}" stroke="#555" stroke-width="4"/><line x1="${cx}" y1="${cy}" x2="${x+22}" y2="${Y}" stroke="#555" stroke-width="4"/><rect x="${x-28}" y="${Y-2}" width="56" height="7" fill="#444"/>`;
      r+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#d9534f" stroke-width="3.5"/>`;
      for(let i=0;i<8;i++){ const t=i*Math.PI/4, gx=cx+R*Math.cos(t), gy=cy+R*Math.sin(t);
        r+=`<line x1="${cx}" y1="${cy}" x2="${gx}" y2="${gy}" stroke="#d9534f" stroke-width="2"/><circle cx="${gx}" cy="${gy}" r="8.5" fill="${i%2?'#f2c94c':'#5bb6d6'}" stroke="#777" stroke-width="1"/>`; }
      r+=`<circle cx="${cx}" cy="${cy}" r="6" fill="#f2c94c" stroke="#b8741a" stroke-width="1.5"/>`; return r; };
    const plain=x=>`<ellipse cx="${x}" cy="${Y+4}" rx="40" ry="12" fill="#e6e1d6"/>`+dot([x,Y],8);
    const ICON={'서커스 공연장':tent,'회전목마':carousel,'대관람차':wheel};
    names.forEach((n,i)=>{ s+=(ICON[n]||plain)(X[i]); s+=tx(X[i],Y+52,n,22); });
    return svg(580,196,s);
  }
};

UB.add({
/* 교과서 문제 */
problem:
 { id:'p2', no:'2', lv:1, group:'count', title:'회전목마를 지나 대관람차까지', val:6, review:false,
   text:`서커스 공연장에서 회전목마까지 가는 길은 3가지이고, 회전목마에서 대관람차까지 가는 길은 2가지이다. 길을 따라 서커스 공연장에서 회전목마를 지나 대관람차까지 가는 경우의 수를 구하시오. (단, 같은 지점은 두 번 이상 지나지 않는다.)`,
   fig:()=>FIG.route(3,2),
   ans:`6`, inp:[{l:'경우의 수',u:'가지'}],
   wrong:[{v:['5'],why:'더했어요. 첫 구간 길 하나만으로는 미완성이라, 길 하나마다 이어지는 길을 세어 곱해요',c:'p2-add'},{v:['3'],why:'첫 구간만 셌어요. 대관람차까지 가야 완성이에요',c:'p2-part'},{v:['2'],why:'둘째 구간만 셌어요',c:'p2-part'}],
   hints:[
     `회전목마까지 가는 길을 1, 2, 3번, 대관람차까지 가는 길을 가, 나 길이라고 해요. ✔ 대관람차까지 가는 결과를 모두 골라 봐요. 회전목마까지만 가면 완성일까요, 미완성일까요?`,
     `회전목마까지 가는 길 하나, 예를 들어 1번 길만 지나도 대관람차까지 가는 일이 <b>완성</b>되나요? 1번 길 다음에 이어지는 길은 몇 가지인가요? 앞의 길 <b>각각에 대해</b> 다음 길이 이어질 때 경우의 수는 어떻게 셀까요?`,
     `결과를 길 순서대로 적어 봐요.<br>1번 길 → (1번, 가), (1번, 나)<br>2번 길 → (2번, 가), (2번, 나)<br>3번 길 → … (직접 적어 봐요)<br>길 하나마다 이어지는 길은 □가지씩이에요.`
   ],
   checks:[ [{l:'✔ 대관람차까지 가는 결과를 모두 골라요',ch:['(1번 길, 가 길)','(2번 길)','(3번 길, 나 길)','(가 길)'],a:[0,2],multi:true,u:''}, Object.assign({},ORQ,{a:1})], [{l:'두 경우의 수를',ch:['더해요','곱해요'],a:1,u:''}], [{l:'길 하나마다 이어지는 길',a:2,u:'가지'}] ],
   pre:[null,null,null],
   sol:`서커스 공연장 → 회전목마 길 3가지 <b>각각에 대해</b> 회전목마 → 대관람차 길이 2가지씩 있어요.<br>(경우의 수) = 3 × 2 = <b>6</b>`,
   rule:RULE_MUL,
   causes:[{k:'p2-add', label:'곱하지 않고 더했어요', short:'더함', cat:'concept', h:1}, {k:'p2-each', label:'길마다 이어지는 길을 세는 방법을 몰랐어요', short:'각각 세기', cat:'idea', h:2}, {k:'p2-part', label:'한 구간의 길만 셌어요', short:'한 구간만', cat:'idea', h:0}]
 },

/* 확인 문제 (숫자·상황을 바꾼 쌍둥이) */
twin:
 { id:'t2', of:'p2', text:`집에서 도서관까지 가는 길은 4가지이고, 도서관에서 학교까지 가는 길은 3가지이다. 집에서 도서관을 지나 학교까지 가는 경우의 수를 구하시오. (단, 같은 지점은 두 번 이상 지나지 않는다.)`,
   fig:()=>FIG.route(4,3,['집','도서관','학교']),
   ch:['12','7','4','3'], ok:0, inp:[{l:'경우의 수',u:''}], vals:[N('12'),N('7'),N('4'),N('3')],
   why:['', '곱하지 않고 더함', '첫 구간만 셈', '둘째 구간만 셈'], exp:`길 4가지 각각에 대해 3가지씩 → 4 × 3 = 12` },

/* 재확인 문제 (확인 문제를 틀린 학생만) */
twin2:
 { id:'t2b', of:'p2', text:`A 마을에서 C 마을까지 바로 가는 버스 노선은 5가지, 기차 노선은 2가지이다. 버스나 기차 중 하나를 타고 A 마을에서 C 마을까지 가는 경우의 수를 구하시오.`,
   ch:['7','10','5','2'], ok:0, inp:[{l:'경우의 수',u:''}], vals:[N('7'),N('10'),N('5'),N('2')],
   why:['', '버스 하나만 타도 도착이 완성되는데 곱함 (버스와 기차는 동시에 타지 않아요)', '버스만 셈', '기차만 셈'], exp:`버스 하나 또는 기차 하나로 도착이 완성되고, 둘은 겹치지 않아요 → 5 + 2 = 7` },

/* 힌트로도 막히면 권하는 기초 유형 */
basic:['K2','K1']
});
})();
