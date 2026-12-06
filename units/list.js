/* =========================================================
   단원 목록 — 새 단원을 만들면 여기에 한 줄 추가하세요.
     id    : 단원 파일 이름 (units/{id}.js) 이자 그 파일의 window.UNIT.id 와 같아야 해요
     title : 교사 화면 단원 고르기에 보이는 이름
     files : (있으면) 단원을 폴더 units/{id}/ 에 나눠 둔 것. 이 순서대로 읽어요.
   맨 위 단원이 처음 열 때의 기본값이에요.
========================================================= */
window.UNITS = [
  {id:'probability-review', title:'확률 단원 마무리 (중2 Ⅷ)',
   files:['_common','p01','p02','p03','p04','p05','p06','p07','p08','p09','p10','p11','p12','p13','p14','_unit']}
];

/* ---------- 아래는 고치지 않아도 돼요: 주소의 ?u=단원 또는 마지막으로 쓴 단원을 골라 읽어 옴 ---------- */
(function(){
  const key = /teacher\.html$/.test(location.pathname) ? 'ur-t-unit' : 'ur-unit';
  const has = id => window.UNITS.some(u => u.id === id);
  let id = null;
  try{ id = new URLSearchParams(location.search).get('u'); }catch(e){}
  if(!has(id)){ try{ id = JSON.parse(localStorage.getItem(key)); }catch(e){ id = null; } }
  if(!has(id)) id = window.UNITS[0].id;
  try{ localStorage.setItem(key, JSON.stringify(id)); }catch(e){}
  window.UNIT_ID = id;
  window.unitExists = has;
  const u = window.UNITS.find(x => x.id === id);
  window.UNIT_FILES = u.files ? u.files.map(f => 'units/' + id + '/' + f + '.js') : ['units/' + id + '.js'];
  /* 고칠 때마다 브라우저가 옛 파일을 쓰지 않게: index·teacher가 list.js?v=APP_VER 로 부르면 그 v를 단원 파일에도 붙여요 */
  const V = (()=>{ try{ return new URL(document.currentScript.src).searchParams.get('v')||''; }catch(e){ return ''; } })();
  document.write(['units/_lib.js','units/_prereq.js'].concat(window.UNIT_FILES).map(f => '<script src="' + f + (V?'?v='+V:'') + '"><\/script>').join(''));
})();
