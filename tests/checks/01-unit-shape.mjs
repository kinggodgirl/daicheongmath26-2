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
        if(c.ch){ const as=c.multi?c.a:[c.a]; if(c.multi&&!(Array.isArray(c.a)&&c.a.length)) E(`${p.id} 힌트${i+1}: 여러 개 고르기(multi)의 a는 정답 번호 배열이어야 해요`); else if(!as.every(a=>Number.isInteger(a)&&a>=0&&a<c.ch.length)) E(`${p.id} 힌트${i+1}: 보기 정답 번호가 범위 밖`); if(new Set(c.ch).size!==c.ch.length) E(`${p.id} 힌트${i+1}: 보기가 겹침`); }
        else if(!Number.isFinite(c.a)) E(`${p.id} 힌트${i+1}: 숫자 정답이 아님`); } });
      if(p.inp){ const T=p.vals||[p.val]; if(T.length!==p.inp.length || !T.every(Number.isFinite)) E(`${p.id}: 답 칸 inp ${p.inp.length}개인데 채점 값(val/vals)이 맞지 않아요`);
        for(const w of (p.wrong||[])) if(!w.why || (w.v||[]).length!==p.inp.length) E(`${p.id}: wrong 항목의 v 칸 수나 why가 맞지 않아요`); }
      if(p.pick && !(Array.isArray(p.pick.a)&&p.pick.a.length&&p.pick.a.every(a=>a>=0&&a<p.pick.ch.length))) E(`${p.id}: pick.a 가 보기 번호 배열이 아니에요`);
      if(p.rubric && !(Array.isArray(p.rubric)&&p.rubric.length)) E(`${p.id}: rubric 은 항목 배열이어야 해요`);
      for(const w of (p.wrong||[])) if(w.c && !(p.causes||[]).some(c=>c.k===w.c)) E(`${p.id}: wrong 항목의 c=${w.c} 가 이 문제 causes 의 k 에 없어요`);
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
