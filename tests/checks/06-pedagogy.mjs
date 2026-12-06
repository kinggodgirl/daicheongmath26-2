/* 교수학 기준 (선생님 수업 방식 · consulting/probability-review-pedagogy.md)
   - 더하기·곱하기를 낱말로 고르게 하는 표현 금지('또는 →', '동시에 →'), '신호등' 표현 금지
   - 찍기 방지: 확률 확인·재확인 문제의 정답은 1/2이 아니고 0 ≤ p ≤ 1, 오답 보기마다 까닭(why)이 있어야 해요 */
import fs from 'node:fs';
import path from 'node:path';
import {ROOT, unitList, loadUnit, parseNum, same} from '../load.mjs';
const BAN = [/신호등/, /또는\s*→/, /동시에\s*→/];
export default function(){
  const errs = [];
  for(const u of unitList()){
    const files = u.files ? u.files.map(f=>`units/${u.id}/${f}.js`) : [`units/${u.id}.js`];
    for(const f of files){ const s = fs.readFileSync(path.join(ROOT,f),'utf8');
      s.split('\n').forEach((l,i)=>{ for(const b of BAN) if(b.test(l)) errs.push(`[${f}:${i+1}] 쓰지 않기로 한 표현: ${l.match(b)[0]}`); }); }
    const U = loadUnit(u.id).UNIT, PBY = Object.fromEntries(U.problems.map(p=>[p.id,p]));
    for(const t of U.twins.concat(U.twins2||[])){
      const E = m => errs.push(`[${u.id}] ${t.id}: ${m}`);
      (t.why||[]).forEach((w,i)=>{ if(i!==t.ok && !String(w).trim()) E(`보기 ${i+1}(오답)의 까닭이 비어 있어요`); });
      const g = (PBY[t.of]||{}).group;
      if(!t.inp || t.ratio || !(g==='prob'||g==='calc') || !t.vals) continue;
      t.vals[t.ok].map(parseNum).forEach((x,k)=>{
        if(x==null) return;
        if(same(x,0.5)) E(`정답 ${k+1}번 칸이 1/2이에요 — 감으로 맞힐 수 있어요`);
        if(x<0||x>1) E(`정답 ${x}이(가) 0 ≤ p ≤ 1 밖이에요`);
      });
    }
  }
  return errs;
}
