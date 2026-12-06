/* 자동 검사: node tests/verify.mjs
   1) JS 문법 (파일 · index.html/teacher.html 안의 스크립트)
   2) tests/checks/*.mjs 를 이름 순서대로 모두 실행 (새 검사는 이 폴더에 새 파일로 더해요)
   실패가 하나라도 있으면 종료 코드 1 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {ROOT, read} from './load.mjs';

let fail = 0;
const ok = m => console.log('  ✔ ' + m), bad = m => { fail++; console.log('  ✘ ' + m); };

console.log('■ 문법');
const jsFiles = ['firebase-config.js','points.js','baseball.js','anim/star.js', ...fs.readdirSync(path.join(ROOT,'units'),{recursive:true}).filter(f=>f.endsWith('.js')).map(f=>'units/'+f)];
for(const f of jsFiles){ try{ new vm.Script(read(f), {filename:f}); ok(f); }catch(e){ bad(`${f}: ${e.message}`); } }
for(const f of ['index.html','teacher.html']){
  const html = read(f), re = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g; let m, i = 0;
  while((m = re.exec(html))){ i++; try{ new vm.Script(m[1], {filename:`${f}#${i}`}); }catch(e){ bad(`${f} 스크립트 ${i}: ${e.message}`); } }
  ok(`${f} 스크립트 ${i}개`);
}

const dir = path.join(ROOT,'tests','checks');
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.mjs')).sort()){
  console.log('■ ' + f);
  try{ const mod = await import(path.join(dir,f)); const errs = await mod.default(); if(errs.length){ errs.forEach(bad); } else ok('통과'); }
  catch(e){ bad(`${f} 실행 오류: ${e.stack||e}`); }
}
console.log(fail ? `\n✘ 실패 ${fail}건` : '\n✔ 모두 통과');
process.exit(fail ? 1 : 0);
