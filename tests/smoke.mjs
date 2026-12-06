/* 실제 브라우저로 학생 화면(체험 모드)을 휴대폰·태블릿 두 폭에서 열어 보는 검사
   node tests/smoke.mjs [사진 폴더]  — playwright 가 없으면 건너뛰어요
   문제마다 화면을 열어 오류가 없는지, 그림이 화면 폭을 넘지 않는지 봐요 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {ROOT, unitList} from './load.mjs';
import {createRequire} from 'node:module';
import {execSync} from 'node:child_process';
let chromium; try{ ({chromium} = await import('playwright')); }catch(e){
  try{ const g = execSync('npm root -g').toString().trim(); ({chromium} = createRequire(g+'/')('playwright')); }catch(e2){ console.log('playwright 없음 → 건너뜀'); process.exit(0); } }
const shots = process.argv[2];
const TYPES = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.woff2':'font/woff2','.png':'image/png','.svg':'image/svg+xml'};
const srv = http.createServer((q,r)=>{ const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){ r.writeHead(404); r.end(); return; }
  r.writeHead(200,{'content-type':TYPES[path.extname(f)]||'application/octet-stream'}); fs.createReadStream(f).pipe(r); }).listen(0);
const base = `http://127.0.0.1:${srv.address().port}`;
const browser = await chromium.launch(process.env.CHROME ? {executablePath:process.env.CHROME} : {});
let fail = 0;
for(const u of unitList()) for(const [w,h] of [[360,740],[1024,768]]){
  const pg = await browser.newPage({viewport:{width:w,height:h}}); const errs=[];
  pg.on('pageerror', e=>errs.push(e.message));
  await pg.route(/gstatic\.com|googleapis\.com/, r=>r.abort());   // 서버 연결 없이
  await pg.goto(`${base}/index.html?demo=1&u=${u.id}`, {waitUntil:'load'});
  await pg.waitForTimeout(400);
  const ids = await pg.evaluate(()=>window.UNIT.problems.map(p=>p.id));
  for(const id of ids){
    await pg.evaluate(id=>go('prob',id), id); await pg.waitForTimeout(60);
    const wide = await pg.evaluate(()=>[...document.querySelectorAll('#view svg.fig, #view table')].some(e=>e.getBoundingClientRect().right>innerWidth+1));
    if(wide) errs.push(`${id}: 그림이 화면 폭(${w}px)을 넘어요`);
    /* 막혔어요 → 힌트로 다시 풀기 화면에는 문제 정답이 보이면 안 돼요 (학생이 힌트를 보고 스스로 풀게) */
    const leak = await pg.evaluate(id=>{ const p=PBY[id]; if(!p||!(p.inp||p.pick)) return null;
      const keep={d:REC.diag[id],s:REC.seen[id],e:REC.err[id],h:REC.hint[id],a:(REC.ans||{})[id],v:REC.solved[id]};
      stuckFirst(id); const lv0=!hintLv(id);
      const t=document.querySelector('#view').innerText, ans=String(p.ans).replace(/<[^>]+>/g,'');
      const bad=lv0?'막혔어요 뒤 힌트 1이 바로 안 열림':[`정답 ${ans}`,`정답: ${ans}`].find(x=>t.includes(x));
      const put=(o,k,v)=>{ if(v===undefined) delete o[k]; else o[k]=v; };
      put(REC.diag,id,keep.d); put(REC.seen,id,keep.s); put(REC.err,id,keep.e); put(REC.hint,id,keep.h); put(REC.solved,id,keep.v); if(REC.ans) put(REC.ans,id,keep.a); render();
      return bad||null; }, id);
    if(leak) errs.push(`${id}: 막혔어요 → 힌트: ${leak}`);
    if(shots){ fs.mkdirSync(shots,{recursive:true}); await pg.screenshot({path:path.join(shots,`${u.id}-${w}-${id}.png`)}); }
  }
  /* 맞힌 문제(확인 문제만 남음)를 '다음 문제'로 다시 추천하면 안 돼요 */
  const again = await pg.evaluate(()=>{ const p=P[0], keep=REC.diag[p.id]; REC.diag[p.id]='o';
    const a=nextProb(), b=nextProb(p); if(keep===undefined) delete REC.diag[p.id]; else REC.diag[p.id]=keep; render();
    return [a,b].some(x=>x&&x.id===p.id)? p.id : null; });
  if(again) errs.push(`${again}: 맞힌 문제를 다음 문제로 다시 추천해요`);
  /* 힌트로 해결한 문제는 ③에서 확인 문제가 주 버튼이고 다음 문제 버튼이 없어야 해요 (T37) */
  const twinMain = await pg.evaluate(()=>{ const p=P.find(q=>TOF[q.id]); if(!p) return null; const keep={d:REC.diag[p.id],v:REC.solved[p.id]};
    REC.diag[p.id]='t'; REC.solved[p.id]={lv:1,cause:'x'}; go('prob',p.id);
    const acc=[...document.querySelectorAll('#view .next button.acc')].map(b=>b.textContent), bad=!acc.some(t=>t.includes('확인 문제'))||acc.some(t=>t.includes('다음 문제'));
    REC.diag[p.id]=keep.d; if(keep.d===undefined) delete REC.diag[p.id]; REC.solved[p.id]=keep.v; if(keep.v===undefined) delete REC.solved[p.id]; render();
    return bad? p.id : null; });
  if(twinMain) errs.push(`${twinMain}: 힌트로 해결한 뒤 확인 문제가 주 버튼이 아니에요`);
  await pg.evaluate(()=>go('bas')); await pg.waitForTimeout(60);
  for(const k of await pg.evaluate(()=>window.UNIT.basicTypes.map(b=>b.k))){ await pg.evaluate(k=>go('bt',k), k); await pg.waitForTimeout(30); }
  if(shots){ await pg.evaluate(()=>go('list')); await pg.screenshot({path:path.join(shots,`${u.id}-${w}-list.png`), fullPage:true}); }
  console.log(`${errs.length?'✘':'✔'} ${u.id} ${w}×${h}${errs.length?'\n   '+errs.join('\n   '):''}`); fail+=errs.length; await pg.close();
}
await browser.close(); srv.close();
process.exit(fail?1:0);
