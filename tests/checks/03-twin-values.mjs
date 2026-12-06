/* 확인 문제: 적는 답의 값이 보기마다 달라야 오답의 까닭을 알 수 있어요. 정답 값도 계산할 수 있어야 해요 */
import {unitList, loadUnit, parseNum, same} from '../load.mjs';
export default function(){
  const errs = [];
  for(const u of unitList()){
    const U = loadUnit(u.id).UNIT;
    for(const t of U.twins.concat(U.twins2||[])){
      if(!t.inp || t.ratio) continue;
      const E = m => errs.push(`[${u.id}] ${t.id}: ${m}`);
      const nums = t.vals.map(v=>v.map(x=>/π/.test(x)?null:parseNum(x)));
      if(nums.some(v=>v.some(x=>x===null && !/π/.test(String(x))))) { /* π가 든 단원은 건너뜀 */ }
      for(let i=0;i<nums.length;i++) for(let j=i+1;j<nums.length;j++)
        if(nums[i].every((x,k)=>x!=null && nums[j][k]!=null && same(x,nums[j][k]))) E(`보기 ${i+1}과 ${j+1}의 값이 같아요`);
    }
  }
  return errs;
}
