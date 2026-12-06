/* 기초 연습·선수지식 문제 만들기를 seed 수백 번 돌려 답이 수이고 보기가 겹치지 않는지 */
import {unitList, loadUnit, plain} from '../load.mjs';
export default function(){
  const errs = [];
  for(const u of unitList()){
    const W = loadUnit(u.id), U = W.UNIT;
    for(const b of U.basicTypes){
      const g = U.basicGen[b.k]; if(!g){ errs.push(`[${u.id}] 기초 ${b.k}: 만들기 함수 없음`); continue; }
      for(let n=0;n<300;n++){ let it; try{ it = g(); }catch(e){ errs.push(`[${u.id}] 기초 ${b.k}: 오류 ${e.message}`); break; }
        const E = m => { errs.push(`[${u.id}] 기초 ${b.k}: ${m} — ${plain(it.text).slice(0,60)}`); };
        if(it.kind==='num' && !Number.isFinite(it.ans)){ E('답이 수가 아님'); break; }
        if(it.kind==='mc' && new Set(it.choices).size!==it.choices.length){ E('보기가 겹침'); break; }
        let bad=false; for(const s of (it.steps||[])){
          if(s.kind==='num' && !Number.isFinite(s.ans)){ E(`단계 "${plain(s.q)}" 답이 수가 아님`); bad=true; }
          if(s.kind==='mc' && (!(s.ok>=0&&s.ok<s.choices.length) || new Set(s.choices).size!==s.choices.length)){ E(`단계 "${plain(s.q)}" 보기 오류`); bad=true; } }
        if(it.mid && !(Array.isArray(it.mid) && it.mid.every(i=>Number.isInteger(i)&&i>=0&&i<(it.steps||[]).length))){ E('mid(🌿 익히기 단계 번호)가 steps 밖'); bad=true; }
        if(bad) break;
        if(/NaN|undefined|Infinity/.test(it.text+it.exp)){ E('글에 NaN/undefined'); break; }
      }
    }
    for(const k in W.PREREQ){ const D = W.PREREQ[k];
      for(let n=0;n<200;n++){ const q = D.gen(); if(!Number.isFinite(q.a) || /NaN|undefined/.test(q.q+q.sol)){ errs.push(`[${u.id}] 선수지식 ${k}: 답 오류 — ${plain(q.q)}`); break; } } }
  }
  return errs;
}
