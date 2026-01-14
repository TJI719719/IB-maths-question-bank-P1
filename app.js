function loadData(){
  const el = document.getElementById('qb-data');
  try { return JSON.parse(el.textContent); } catch(e){ return []; }
}

function uniqueCodes(rows){
  const set = new Set();
  rows.forEach(r => (r.codes||[]).forEach(c => set.add(c)));
  return Array.from(set).sort((a,b)=>{
    const key = x => x.replace('AHL','9.').replace('SL','1.');
    return key(a) < key(b) ? -1 : 1;
  });
}

function renderCodes(selectEl, codes){
  selectEl.innerHTML = '<option value="">(All codes)</option>';
  codes.forEach(c => {
    const opt = document.createElement('option');
    opt.value = c; opt.textContent = c; selectEl.appendChild(opt);
  });
}

function applyFilters(rows){
  const code = document.getElementById('codeSelect').value;
  const op = document.getElementById('marksOp').value;
  const val = document.getElementById('marksVal').value;
  return rows.filter(r => {
    if (code && !(r.codes||[]).includes(code)) return false;
    if (op && val !== ''){
      const n = Number(val);
      if (op==='=') return r.maxMarks===n;
      if (op==='>=') return r.maxMarks>=n;
      if (op==='<=') return r.maxMarks<=n;
    }
    return true;
  });
}

function renderResults(rows){
  const ul = document.getElementById('results');
  const meta = document.getElementById('resultsMeta');
  ul.innerHTML='';
  meta.textContent = `${rows.length} question(s)`;
  rows.sort((a,b)=> a.questionNo-b.questionNo).forEach(r=>{
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = r.pdf; a.target = '_blank';
    a.textContent = `${r.id}: ${r.title}`;
    const m = document.createElement('div');
    m.className='meta';
    m.textContent = `Codes: ${(r.codes||[]).join(', ')} • Max marks: ${r.maxMarks}`;
    li.appendChild(a); li.appendChild(m); ul.appendChild(li);
  });
}

(function init(){
  const data = loadData();
  renderCodes(document.getElementById('codeSelect'), uniqueCodes(data));
  renderResults(data);
  document.getElementById('applyBtn').addEventListener('click',()=>{
    renderResults(applyFilters(data));
  });
  document.getElementById('resetBtn').addEventListener('click',()=>{
    document.getElementById('codeSelect').value='';
    document.getElementById('marksOp').value='';
    document.getElementById('marksVal').value='';
    renderResults(data);
  });
})();
