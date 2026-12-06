/* 단원 파일의 모양: id가 겹치지 않고, 힌트·질문·선수지식 칸 수가 맞고, 확인 문제가 문제와 이어져 있는지 */
import {unitList, loadUnit} from '../load.mjs';
export default function(){
  const errs = [];
  for(const u of unitList()){
    const W = loadUnit(u.id), U = W.UNIT, E = m => errs.push(`[${u.id}] ${m}`);
    if(!U || U.id !== u.id){ E('window.UNIT.id 가 list.js 의 id 와 달라요'); continue; }
    const ids = new Set(), P = U.problems;
    for(const p of P){
      if(ids.has(p.id)) E(`문제 id 겹침: ${p.id}`); ids.add(p.id);
      for(const k of ['no','title','text','ans','hints','sol','group']) if(p[k]==null) E(`${p.id}: ${k} 없음`);
      if(!U.groups[p.group]) E(`${p.id}: 묶음 ${p.group} 이 groups 에 없음`);
      if(p.checks && p.checks.length !== p.hints.length) E(`${p.id}: checks ${p.checks.length}칸 ≠ 힌트 ${p.hints.length}개`);
      if(p.pre && p.pre.length !== p.hints.length) E(`${p.id}: pre ${p.pre.length}칸 ≠ 힌트 ${p.hints.length}개`);
      for(const k of (p.pre||[])) if(k && !W.PREREQ[k]) E(`${p.id}: 선수지식 ${k} 가 _prereq.js 에 없음`);
      (p.checks||[]).forEach((ck,i)=>{ if(!ck) return; for(const c of ck){
        if(c.ch){ if(!(c.a>=0 && c.a<c.ch.length)) E(`${p.id} 힌트${i+1}: 보기 정답 번호가 범위 밖`); if(new Set(c.ch).size!==c.ch.length) E(`${p.id} 힌트${i+1}: 보기가 겹침`); }
        else if(!Number.isFinite(c.a)) E(`${p.id} 힌트${i+1}: 숫자 정답이 아님`); } });
      for(const c of (p.causes||[])) if(c.h!=null && !(c.h>=0 && c.h<p.hints.length)) E(`${p.id}: 막힌 이유 ${c.k} 의 h=${c.h} 가 힌트 수 밖`);
    }
    const tids = new Set();
    for(const t of U.twins.concat(U.twins2||[])){
      if(tids.has(t.id)) E(`확인 문제 id 겹침: ${t.id}`); tids.add(t.id);
      if(!ids.has(t.of)) E(`${t.id}: of=${t.of} 문제가 없음`);
      if(!(t.ok>=0 && t.ok<t.ch.length)) E(`${t.id}: 정답 번호가 범위 밖`);
      if(t.why && t.why.length !== t.ch.length) E(`${t.id}: why ${t.why.length}칸 ≠ 보기 ${t.ch.length}개`);
      if(t.inp){ if(!t.vals || t.vals.length !== t.ch.length) E(`${t.id}: vals 칸 수 ≠ 보기 수`);
        else t.vals.forEach((v,i)=>{ if(v.length !== t.inp.length) E(`${t.id}: vals[${i}] 칸 수 ≠ 입력 칸 수`); }); }
      if(t.fig) try{ t.fig(); }catch(e){ E(`${t.id}: 그림 오류 ${e.message}`); }
    }
    for(const p of P) if(p.fig) try{ p.fig(); }catch(e){ E(`${p.id}: 그림 오류 ${e.message}`); }
    const once = {}; for(const t of U.twins) once[t.of]=(once[t.of]||0)+1;
    for(const k in once) if(once[k]>1) E(`${k}: 확인 문제가 ${once[k]}개 (하나만)`);
    for(const k in (U.basicFor||{})) for(const b of U.basicFor[k]) if(!U.basicTypes.some(x=>x.k===b)) E(`basicFor ${k}: 기초 유형 ${b} 없음`);
  }
  return errs;
}
