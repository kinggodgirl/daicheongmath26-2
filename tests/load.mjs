/* 단원 파일을 브라우저 없이 읽어 오는 도구 (검사들이 함께 씀) */
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
export const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
export const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

/* units/list.js 의 단원 목록 */
export function unitList(){
  const src = read('units/list.js');
  const m = src.match(/window\.UNITS\s*=\s*(\[[\s\S]*?\]);/);
  return vm.runInNewContext(m[1]);
}
/* 단원 하나 읽기 → {UNIT, ULIB, PREREQ} */
export function loadUnit(id){
  const ctx = {console, Math, JSON, Number, String, Array, Object, Set, Map};
  ctx.window = ctx;
  vm.createContext(ctx);
  const u = unitList().find(x => x.id === id) || {};
  const files = u.files ? u.files.map(f => `units/${id}/${f}.js`) : [`units/${id}.js`];
  for(const f of ['units/_lib.js','units/_prereq.js',...files]) vm.runInContext(read(f), ctx, {filename:f});
  return ctx;
}
/* 화면에 보이는 글자만 (태그 빼기) */
export const plain = h => String(h).replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();
/* 학생 답 읽기 (index.html 의 parseNum 과 같은 규칙) */
export function parseNum(v){
  let t=String(v).replace(/[\sπ]|cm²|cm|°|㎠/g,'').replace(/\((-?\d*\.?\d+)\)/g,'$1').replace(/,/g,'').replace(/[－−]/g,'-').replace(/／/g,'/');
  if(!/^-?\d*\.?\d+(\/\d*\.?\d+)?$/.test(t)) return null;
  const [a,b]=t.split('/'); const x=b==null?+a:(+a)/(+b); return Number.isFinite(x)?x:null;
}
export const same = (a,b) => Math.abs(a-b) < 1e-9;
