/* 힌트 사다리 (선생님 결정, 노하우 2-1절)
   - 힌트는 세 칸: ① 무엇을 묻나 → ② 성질·식 고르기 → ③ 첫 줄 빈칸
   - 어느 칸도 정답을 알려 주지 않아요: 힌트 질문의 답이 최종 답(val, vals)과 같으면 안 되고, 힌트 글에 정답 글자가 없어야 해요
   - 확률 단원부터 적용 (예전 단원은 힌트 수 제한 없음: ladder:false) */
import {unitList, loadUnit, plain, same} from '../load.mjs';
export default function(){
  const errs = [];
  for(const u of unitList()){
    const U = loadUnit(u.id).UNIT; if(U.ladder === false) continue;
    for(const p of U.problems){
      const E = m => errs.push(`[${u.id}] ${p.id}: ${m}`);
      if(p.hints.length !== 3) E(`힌트가 ${p.hints.length}개 (세 칸이어야 해요)`);
      const finals = p.vals || (p.val!=null ? [p.val] : []);
      if(p.val === undefined && !p.vals) E('val(최종 답의 값)이 없어요. 고르는 문제면 val:null');
      (p.checks||[]).forEach((ck,i)=>{ for(const c of (ck||[])) if(!c.ch && finals.some(v=>same(v,c.a))) E(`힌트${i+1} 질문의 답(${c.a})이 최종 답과 같아요`); });
      const ans = plain(p.ans);
      p.hints.forEach((h,i)=>{ if(ans.length>1 && plain(h).includes(ans)) E(`힌트${i+1} 글에 정답 "${ans}"이 들어 있어요`); });
      if(!(p.checks||[])[2]) E('셋째 힌트(첫 줄 빈칸)에 답할 칸이 없어요');
    }
  }
  return errs;
}
