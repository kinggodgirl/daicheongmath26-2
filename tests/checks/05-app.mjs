/* 학생·교사 화면 버전이 같고, 디자인 값 파일과 데이터베이스 규칙이 제대로 있는지 */
import {read} from '../load.mjs';
export default function(){
  const errs = [];
  const v = f => (read(f).match(/const APP_VER=([\d.]+)/)||[])[1];
  for(const f of ['index.html','teacher.html']) for(const js of ['units/list.js','points.js']) if(!read(f).includes(`<script src="${js}?v=${v(f)}">`)) errs.push(`${f}: ${js}?v= 가 APP_VER(${v(f)})와 달라요 (옛 파일 캐시 막기)`);
  if(v('index.html') !== v('teacher.html')) errs.push(`APP_VER 가 달라요: index ${v('index.html')} · teacher ${v('teacher.html')}`);
  const tk = read('tokens.css');
  for(const n of ['--ink','--given','--ask','--hi','--ok','--bad','--fs-16','--r']) if(!tk.includes(n+':')) errs.push(`tokens.css 에 ${n} 이 없어요`);
  if(/:root\s*{[^}]*--ink/.test(read("common.css"))) errs.push('common.css 에 :root 가 있어요. 디자인 값은 tokens.css 한 곳에');
  for(const f of ['index.html','teacher.html']){ const h=read(f); if(h.indexOf('tokens.css')<0 || h.indexOf('tokens.css')>h.indexOf('common.css')) errs.push(`${f}: tokens.css 를 common.css 보다 먼저 불러와야 해요`); }
  try{ const r = JSON.parse(read('database.rules.json')); if(!r.rules || !r.rules.classes) errs.push('database.rules.json 에 classes 규칙이 없어요'); }catch(e){ errs.push('database.rules.json 이 JSON 이 아니에요: '+e.message); }
  return errs;
}
