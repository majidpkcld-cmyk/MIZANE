'use strict';
// Phase 3-8: ഡാഷ്‌ബോർഡുകളും മൊഡ്യൂളുകളും. എല്ലാം സാമ്പിൾ ഡാറ്റ.
const L = s => { const p = s.split('|'); return p[langs.indexOf(lang)] || p[0]; };
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today = () => new Date().toLocaleDateString('en-CA');

// ഫീൽഡ്: key: [ലേബൽ, type]
const F = {
 adm:['അഡ്മിഷൻ നമ്പർ|Admission No|رقم القبول'], name:['പേര്|Name|الاسم'], cls:['ക്ലാസ്|Class|الصف'], div:['ഡിവിഷൻ|Division|الشعبة'],
 guardian:['രക്ഷിതാവ്|Guardian|ولي الأمر'], phone:['ഫോൺ|Phone|الهاتف','tel'], status:['നില|Status|الحالة'], date:['തീയതി|Date|التاريخ','date'],
 role:['ചുമതല|Role|الوظيفة'], qual:['യോഗ്യത|Qualification|المؤهل'], subject:['വിഷയം|Subject|المادة'], salary:['ശമ്പളം|Salary|الراتب','number'],
 child:['കുട്ടികളുടെ അഡ്മിഷൻ നമ്പർ|Children admission nos|أرقام الأبناء'], title:['തലക്കെട്ട്|Title|العنوان'], detail:['വിവരണം|Details|التفاصيل'],
 exam:['പരീക്ഷ|Exam|الاختبار'], mark:['മാർക്ക്|Marks|الدرجة','number'], max:['പരമാവധി|Maximum|العظمى','number'], amount:['തുക (₹)|Amount (₹)|المبلغ','number'],
 type:['തരം|Type|النوع'], area:['പഠന മേഖല|Area|المجال'], progress:['പുരോഗതി|Progress|التقدم'], source:['രേഖപ്പെടുത്തിയത്|Recorded by|سجّله'], link:['ലിങ്ക്|Link|الرابط']
};
// ചോയ്‌സുകൾ
const OPT = {
 status:['Active','Transferred','Withdrawn','Alumni'], att:['Present','Absent','Late','Leave'],
 exam:['Monthly','Quarterly','Half-yearly','Annual','Model','Internal','Oral','Practical'],
 area:['Quran','Tajweed','Hifz','Surah','Dua','Hadith','Fiqh','Aqeedah','Seerah','Islamic History','Arabic','Akhlaq','Manners','Cleanliness'],
 source:['Teacher observed','Self-reported'], fee:['Admission','Monthly','Annual','Exam','Concession','Scholarship','Other'], money:['Income','Expense']
};
// മൊഡ്യൂൾ: [id, പേര്, fields, choices, sample rows]
const M = {
 students:[['students','വിദ്യാർത്ഥികൾ|Students|الطلاب','adm name cls div guardian phone status',{status:OPT.status},[['M001','Ahmed Sample','1','A','Guardian One','9000000001','Active'],['M002','Fathima Sample','1','A','Guardian Two','9000000002','Active'],['M003','Yusuf Sample','2','B','Guardian Three','9000000003','Active']]]],
 teachers:[['staff','ഉസ്താദുമാരും ജീവനക്കാരും|Staff|الموظفون','name role qual subject cls phone salary',{},[['Usthad Sample','Teacher','Fazil','Fiqh','1','9000000011',12000],['Office Sample','Office','Degree','','','9000000012',10000]]],
  ['staffleave','ലീവും ഡ്യൂട്ടിയും|Leave & duty|الإجازات','date name type detail',{type:['Leave','Duty']},[['2026-12-01','Usthad Sample','Duty','Assembly']]]],
 parents:[['parents','രക്ഷിതാക്കൾ|Parents|أولياء الأمور','name phone child',{},[['Guardian One','9000000001','M001']]],
  ['leave','ലീവ് അപേക്ഷ|Leave requests|طلبات الإجازة','date adm detail status',{status:['Pending','Approved','Rejected']},[['2026-12-02','M001','Family function','Pending']]]],
 academic:[['homework','ഹോംവർക്ക്|Homework|الواجبات','date cls subject title detail',{},[['2026-12-04','1','Arabic','Letters','Write the letters']]],
  ['diary','ലെസ്സൺ ഡയറി|Lesson diary|يومية الدروس','date cls subject title',{},[['2026-12-04','1','Fiqh','Wudu']]],
  ['timetable','ടൈംടേബിൾ|Timetable|الجدول','title cls subject name',{},[['Sunday 7:00','1','Quran','Usthad Sample']]],
  ['calendar','കലണ്ടറും അവധിയും|Calendar|التقويم','date title type',{type:['Holiday','Event','Meeting']},[['2026-12-25','Sample holiday','Holiday']]],
  ['library','ഡിജിറ്റൽ ലൈബ്രറി|Library|المكتبة','title subject cls type link',{type:['Book','PDF','Notes','Audio','Video']},[['Sample notes','Arabic','1','Notes','']]]],
 attendance:[['attendance','ഹാജർ രേഖ|Attendance|الحضور','date adm status',{status:OPT.att},[[today(),'M001','Present'],[today(),'M002','Present'],[today(),'M003','Absent']]],
  ['staffatt','ജീവനക്കാരുടെ ഹാജർ|Staff attendance|حضور الموظفين','date name status',{status:OPT.att},[[today(),'Usthad Sample','Present']]]],
 exams:[['marks','മാർക്ക്|Marks|الدرجات','exam adm subject mark max',{exam:OPT.exam},[['Monthly','M001','Fiqh',42,50],['Monthly','M002','Fiqh',47,50]]],
  ['examtime','പരീക്ഷ ടൈംടേബിൾ|Exam timetable|جدول الاختبارات','date exam cls subject',{exam:OPT.exam},[['2026-12-20','Half-yearly','1','Fiqh']]]],
 islamic:[['islamic','ദീനീ പഠന പുരോഗതി|Learning progress|تقدم التعلم','date adm area progress source',{area:OPT.area,source:OPT.source},[['2026-12-03','M001','Hifz','Sample entry','Teacher observed']]]],
 fees:[['fees','ഫീസ് കളക്ഷൻ|Fee collection|تحصيل الرسوم','date adm type amount status',{type:OPT.fee,status:['Paid','Pending']},[['2026-12-01','M001','Monthly',200,'Paid'],['2026-12-01','M002','Monthly',200,'Pending']]],
  ['cash','വരവ് ചെലവ്|Cashbook|دفتر النقدية','date title type amount',{type:OPT.money},[['2026-12-01','Donation','Income',5000],['2026-12-02','Electricity','Expense',900]]]],
 messages:[['notices','അറിയിപ്പുകൾ|Notices|الإعلانات','date title cls detail',{},[['2026-12-05','Parents meeting','All','Sample notice']]]]
};
const ALL = Object.values(M).flat();
const spec = id => ALL.find(m => m[0] === id);
const keys = m => m[2].split(' ');
function rows(id) {
  const saved = load('m360.d.' + id, null);
  if (Array.isArray(saved)) return saved;
  const m = spec(id);
  return m[4].map(r => Object.fromEntries(keys(m).map((k,i) => [k, r[i]])));
}
const put = (id, list) => { const ok = store('m360.d.' + id, list); if (!ok) alert(L('സേവ് ചെയ്യാൻ കഴിഞ്ഞില്ല|Could not save|تعذر الحفظ')); return ok; };
const studentName = adm => rows('students').find(s => s.adm === adm)?.name || '';

function csv(name, head, data) {
  const cell = v => { let s = String(v ?? ''); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g,'""') + '"'; };
  download(name + '.csv', '﻿' + [head, ...data].map(r => r.map(cell).join(',')).join('\r\n'), 'text/csv');
}
function download(name, text, type) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], {type}));
  a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function parseCsv(text) {
  const out = [[]]; let v = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i+1] === '"') { v += '"'; i++; } else q = false; } else v += c; }
    else if (c === '"') q = true;
    else if (c === ',') { out.at(-1).push(v); v = ''; }
    else if (c === '\n') { out.at(-1).push(v.replace(/\r$/,'')); v = ''; out.push([]); }
    else v += c;
  }
  out.at(-1).push(v);
  return out.filter(r => r.some(x => x.trim()));
}
function printHtml(html) { $('print').innerHTML = html; window.print(); }
const letterhead = () => { const m = db.getMadrasa(); return `<h2>${esc(m.name || 'MADRASA 360')}</h2><p>${esc(m.address)} ${esc(m.phone)}</p><hr>`; };

// ഒരു പട്ടിക: തിരയൽ, ക്രമം, ചേർക്കൽ, തിരുത്തൽ, നീക്കൽ, CSV, പ്രിന്റ്
function table(box, id) {
  const m = spec(id), ks = keys(m), choices = m[3];
  let q = '', sort = null, editing = -1;
  box.innerHTML = `<div class="tools"><input type="search" placeholder="${L('തിരയുക|Search|بحث')}" aria-label="Search">
   <button data-a="add" class="primary">+ ${L('ചേർക്കുക|Add|إضافة')}</button><button data-a="csv">CSV / Excel</button><button data-a="print">${L('പ്രിന്റ് / PDF|Print / PDF|طباعة')}</button></div><div class="form"></div><div class="scroll"></div>`;
  const view = box.querySelector('.scroll'), formBox = box.querySelector('.form');
  const shown = () => {
    let list = rows(id).map((r,i) => [r,i]).filter(([r]) => ks.map(k => r[k]).join(' ').toLowerCase().includes(q));
    if (sort) list.sort((a,b) => String(a[0][sort] ?? '').localeCompare(String(b[0][sort] ?? ''), undefined, {numeric:true}));
    return list;
  };
  const html = (list, actions) => `<table><thead><tr>${ks.map(k => `<th data-k="${k}">${L(F[k][0])}</th>`).join('')}${actions ? '<th></th>' : ''}</tr></thead><tbody>${
    list.map(([r,i]) => `<tr>${ks.map(k => `<td>${esc(r[k])}${k === 'adm' && id !== 'students' ? `<small>${esc(studentName(r[k]))}</small>` : ''}</td>`).join('')}${actions ? `<td><button data-e="${i}" aria-label="Edit">✏️</button><button data-d="${i}" aria-label="Delete">🗑️</button>${id === 'fees' && r.status === 'Paid' ? `<button data-r="${i}" aria-label="Receipt">🧾</button>` : ''}</td>` : ''}</tr>`).join('')
    || `<tr><td colspan="${ks.length+1}">${L('വിവരങ്ങളില്ല|No records|لا توجد سجلات')}</td></tr>`}</tbody></table>`;
  const draw = () => { view.innerHTML = html(shown(), true); };
  const edit = i => {
    editing = i; const r = i < 0 ? {date: today()} : rows(id)[i];
    formBox.innerHTML = `<form class="card">${ks.map(k => `<label>${L(F[k][0])}${choices[k]
      ? `<select name="${k}">${choices[k].map(o => `<option ${r[k] === o ? 'selected' : ''}>${o}</option>`).join('')}</select>`
      : `<input name="${k}" type="${F[k][1] || 'text'}" value="${esc(r[k])}" ${['adm','name','title','date','amount','mark','max'].includes(k) ? 'required' : ''} ${F[k][1] === 'number' ? 'min="0"' : ''}>`}</label>`).join('')}
      <div class="actions"><button type="button" data-a="cancel">${L('റദ്ദാക്കുക|Cancel|إلغاء')}</button><button class="primary">${t('save')}</button></div><p role="alert"></p></form>`;
    formBox.querySelector('form').onsubmit = e => {
      e.preventDefault();
      const v = Object.fromEntries(new FormData(e.target)), list = rows(id), alertBox = e.target.querySelector('[role=alert]');
      if (id === 'students' && list.some((x,j) => j !== editing && x.adm === v.adm)) { alertBox.textContent = L('ഈ അഡ്മിഷൻ നമ്പർ നിലവിലുണ്ട്|Duplicate admission number|رقم القبول مكرر'); return; }
      if (id !== 'students' && ks.includes('adm') && !studentName(v.adm)) { alertBox.textContent = L('ഈ അഡ്മിഷൻ നമ്പറിൽ വിദ്യാർത്ഥിയില്ല|No student with this admission number|لا يوجد طالب بهذا الرقم'); return; }
      if (ks.includes('max') && +v.mark > +v.max) { alertBox.textContent = L('മാർക്ക് പരമാവധിയിൽ കൂടരുത്|Marks exceed maximum|الدرجة تتجاوز العظمى'); return; }
      if (editing < 0) list.push(v); else list[editing] = v;
      if (put(id, list)) { formBox.innerHTML = ''; draw(); }
    };
    formBox.scrollIntoView({block:'nearest'});
  };
  box.querySelector('input[type=search]').oninput = e => { q = e.target.value.toLowerCase(); draw(); };
  box.onclick = e => {
    const el = e.target.closest('button,th'); if (!el) return;
    const d = el.dataset;
    if (d.k) { sort = d.k; draw(); }
    if (d.a === 'add') edit(-1);
    if (d.a === 'cancel') formBox.innerHTML = '';
    if (d.a === 'csv') csv(id, ks.map(k => L(F[k][0])), shown().map(([r]) => ks.map(k => r[k])));
    if (d.a === 'print') printHtml(letterhead() + `<h3>${L(m[1])}</h3>` + html(shown(), false));
    if (d.e !== undefined) edit(+d.e);
    if (d.d !== undefined && confirm(L('നീക്കം ചെയ്യണോ?|Delete this record?|حذف السجل؟'))) { const list = rows(id); list.splice(+d.d, 1); put(id, list); formBox.innerHTML = ''; draw(); }
    if (d.r !== undefined) { const r = rows(id)[+d.r]; printHtml(letterhead() + `<h3>${L('ഫീസ് രസീത് (സാമ്പിൾ)|Fee receipt (sample)|إيصال (تجريبي)')}</h3><p>${esc(r.date)}<br>${esc(r.adm)} ${esc(studentName(r.adm))}<br>${esc(r.type)}: ₹${esc(r.amount)}</p>`); }
  };
  draw();
}

// ഓരോ പേജിലെയും അധിക ഉപകരണങ്ങൾ
const sum = list => list.reduce((a,r) => a + (+r.amount || 0), 0);
const EXTRA = {
 students(box) {
  box.innerHTML = `<div class="card"><label>${L('CSV ഇറക്കുമതി (adm,name,cls,div,guardian,phone)|Import CSV (adm,name,cls,div,guardian,phone)|استيراد CSV')}<input type="file" accept=".csv,text/csv"></label>
  <button id="promote">${L('ക്ലാസ് പ്രൊമോഷൻ|Promote classes|ترقية الصفوف')}</button> <p role="status"></p></div>`;
  box.querySelector('input').onchange = async e => {
    const list = rows('students'), seen = new Set(list.map(r => r.adm)); let added = 0, skipped = 0;
    const data = parseCsv((await e.target.files[0].text()).replace(/^﻿/,''));
    if (data[0]?.[0].trim().toLowerCase() === 'adm') data.shift();
    for (const r of data) {
      const [adm,name,cls,div,guardian,phone] = r.map(x => x.trim());
      if (!adm || !name || seen.has(adm)) { skipped++; continue; }
      seen.add(adm); list.push({adm,name,cls,div,guardian,phone,status:'Active'}); added++;
    }
    put('students', list); render();
    alert(`${L('ചേർത്തത്|Added|أضيف')}: ${added}, ${L('ഒഴിവാക്കിയത്|Skipped|تم تخطيه')}: ${skipped}`);
  };
  box.querySelector('#promote').onclick = () => {
    if (!confirm(L('എല്ലാ Active കുട്ടികളെയും അടുത്ത ക്ലാസിലേക്ക് മാറ്റണോ?|Move all active students up one class?|ترقية جميع الطلاب؟'))) return;
    put('students', rows('students').map(r => r.status === 'Active' && /^\d+$/.test(r.cls) ? {...r, cls:String(+r.cls + 1)} : r)); render();
  };
 },
 attendance(box) {
  const stats = rows('students').map(s => { const a = rows('attendance').filter(r => r.adm === s.adm); const p = a.filter(r => r.status === 'Present' || r.status === 'Late').length; return [s.name, a.length ? Math.round(p / a.length * 100) + '%' : '—']; });
  box.innerHTML = `<div class="card"><h3>${L('ഹാജർ ശതമാനം|Attendance percentage|نسبة الحضور')}</h3>${stats.map(([n,p]) => `<p>${esc(n)}: <strong>${p}</strong></p>`).join('')}</div>`;
 },
 exams(box) {
  const groups = {};
  for (const r of rows('marks')) { const g = groups[r.exam + '|' + r.adm] ||= {exam:r.exam, adm:r.adm, got:0, max:0}; g.got += +r.mark; g.max += +r.max; }
  const list = Object.values(groups).map(g => ({...g, pct: g.max ? Math.round(g.got / g.max * 100) : 0})).sort((a,b) => a.exam.localeCompare(b.exam) || b.pct - a.pct);
  const grade = p => p >= 90 ? 'A+' : p >= 80 ? 'A' : p >= 70 ? 'B+' : p >= 60 ? 'B' : p >= 50 ? 'C' : p >= 40 ? 'D' : 'E';
  let rank = 0, prev = null, count = 0;
  const body = list.map(g => { if (!prev || prev.exam !== g.exam) { rank = count = 0; prev = null; } count++; if (!prev || prev.pct !== g.pct) rank = count; prev = g; return `<tr><td>${esc(g.exam)}</td><td>${rank}</td><td>${esc(studentName(g.adm) || g.adm)}</td><td>${g.got}/${g.max}</td><td>${grade(g.pct)}</td></tr>`; }).join('');
  const html = `<table><tr><th>${L(F.exam[0])}</th><th>Rank</th><th>${L(F.name[0])}</th><th>${L(F.mark[0])}</th><th>Grade</th></tr>${body}</table>`;
  box.innerHTML = `<div class="card scroll"><h3>${L('ഗ്രേഡും റാങ്കും|Grades & ranks|التقديرات')}</h3>${html}<button>${L('പ്രിന്റ് / PDF|Print / PDF|طباعة')}</button></div>`;
  box.querySelector('button').onclick = () => printHtml(letterhead() + html);
 },
 fees(box) {
  const f = rows('fees'), c = rows('cash');
  const paid = sum(f.filter(r => r.status === 'Paid' && !['Concession','Scholarship'].includes(r.type)));
  const cards = [['ഫീസ് ലഭിച്ചത്|Fees collected|المحصل', paid],['കുടിശ്ശിക|Pending|المتأخر', sum(f.filter(r => r.status === 'Pending'))],
   ['ബാക്കി തുക|Balance|الرصيد', paid + sum(c.filter(r => r.type === 'Income')) - sum(c.filter(r => r.type === 'Expense'))]];
  box.innerHTML = `<div class="grid">${cards.map(([k,v]) => `<div class="card">${L(k)}<b>₹${v}</b></div>`).join('')}</div>`;
 },
 islamic(box) { box.innerHTML = `<p class="note">${L('സ്വകാര്യ ആരാധനാ വിവരങ്ങൾ റാങ്ക് ചെയ്യില്ല. പാഠ്യവിഷയങ്ങൾ യോഗ്യരായ പണ്ഡിതർ പരിശോധിക്കണം.|Private worship is never ranked. Content must be reviewed by qualified scholars.|لا يتم ترتيب العبادات الخاصة. يجب مراجعة المحتوى من العلماء.')}</p>`; },
 messages(box) { box.innerHTML = `<p class="note">${L('SMS, ഇമെയിൽ, പുഷ്, ചാറ്റ് — ഭാവി സൗകര്യം (ബാക്കെൻഡ് വേണം). അറിയിപ്പ് രേഖപ്പെടുത്തുക മാത്രം.|SMS, email, push and chat are future features (need a backend).|الرسائل ميزة قادمة.')}</p>`; }
};

function renderModule(main, page) {
  const mods = M[page], box = document.createElement('div');
  main.insertAdjacentHTML('beforeend', `<p class="note">${t('demo')} ${L('മാറ്റങ്ങൾ ഈ ബ്രൗസറിൽ മാത്രം.|Changes stay in this browser only.|التغييرات في هذا المتصفح فقط.')}</p><div class="subtabs">${mods.length > 1 ? mods.map((m,i) => `<button data-i="${i}">${L(m[1])}</button>`).join('') : ''}</div>`);
  const extra = document.createElement('div');
  main.append(box, extra);
  const open = i => {
    main.querySelectorAll('.subtabs button').forEach((b,j) => b.classList.toggle('primary', i === j));
    const inner = document.createElement('div'); box.replaceChildren(inner); table(inner, mods[i][0]);
  };
  main.querySelectorAll('.subtabs button').forEach(b => b.onclick = () => open(+b.dataset.i));
  open(0);
  EXTRA[page]?.(extra);
}

// റിപ്പോർട്ട് സെന്റർ, സർട്ടിഫിക്കറ്റ്, ബാക്കപ്പ്
const CERT = {'ID Card':'Student identity card','Bonafide':'is a bonafide student of this institution.','Transfer Certificate':'is granted this transfer certificate.','Character':'has been of good character.','Course Completion':'has completed the course.','Appreciation':'is warmly appreciated.','Hall Ticket':'is permitted to attend the examination.'};
function renderReports(main) {
  const opts = ALL.map(m => `<option value="${m[0]}">${L(m[1])}</option>`).join('');
  main.insertAdjacentHTML('beforeend', `<form class="card" id="rep"><h3>${t('reports')}</h3><label>${L('റിപ്പോർട്ട്|Report|التقرير')}<select name="id">${opts}</select></label>
  <label>${L(F.cls[0])}<input name="cls"></label><label>${L(F.adm[0])}<input name="adm"></label><label>${L('മുതൽ|From|من')}<input type="date" name="from"></label><label>${L('വരെ|To|إلى')}<input type="date" name="to"></label>
  <button class="primary" value="csv">CSV / Excel</button> <button value="print">${L('പ്രിന്റ് / PDF|Print / PDF|طباعة')}</button></form>
  <form class="card" id="cert"><h3>${L('സർട്ടിഫിക്കറ്റും ID കാർഡും|Certificates & ID card|الشهادات')}</h3><label>${L(F.type[0])}<select name="type">${Object.keys(CERT).map(c => `<option>${c}</option>`).join('')}</select></label>
  <label>${L(F.name[0])}<select name="adm">${rows('students').map(s => `<option value="${esc(s.adm)}">${esc(s.adm)} - ${esc(s.name)}</option>`).join('')}</select></label><button class="primary">${L('പ്രിന്റ് / PDF|Print / PDF|طباعة')}</button></form>
  <div class="card"><h3>${L('ബാക്കപ്പ്|Backup|النسخ الاحتياطي')}</h3><button id="backup">${L('ഡൗൺലോഡ്|Download|تنزيل')}</button><label>${L('തിരികെ കൊണ്ടുവരുക|Restore|استعادة')}<input type="file" id="restore" accept=".json"></label></div>`);
  $('rep').onsubmit = e => {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(e.target)), m = spec(v.id), ks = keys(m);
    const classOf = r => r.cls ?? rows('students').find(s => s.adm === r.adm)?.cls;
    const list = rows(v.id).filter(r => (!v.cls || classOf(r) === v.cls) && (!v.adm || r.adm === v.adm) && (!v.from || !r.date || r.date >= v.from) && (!v.to || !r.date || r.date <= v.to));
    const head = ks.map(k => L(F[k][0])), data = list.map(r => ks.map(k => r[k]));
    if (e.submitter.value === 'csv') csv(v.id, head, data);
    else printHtml(letterhead() + `<h3>${L(m[1])}</h3><table><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${data.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table>`);
  };
  $('cert').onsubmit = e => {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(e.target)), s = rows('students').find(x => x.adm === v.adm);
    if (s) printHtml(`<div class="cert">${letterhead()}<h1>${v.type}</h1><p><b>${esc(s.name)}</b> (${esc(s.adm)}), Class ${esc(s.cls)} ${esc(s.div)}<br>${CERT[v.type]}</p><p>Date: ${today()}</p><p>SAMPLE</p><p>Signature: ____________</p></div>`);
  };
  $('backup').onclick = () => download('madrasa360-backup.json', JSON.stringify({madrasa:db.getMadrasa(), data:Object.fromEntries(ALL.map(m => [m[0], rows(m[0])]))}), 'application/json');
  $('restore').onchange = async e => {
    try {
      const j = JSON.parse(await e.target.files[0].text());
      if (!j.data || !ALL.every(m => j.data[m[0]] === undefined || Array.isArray(j.data[m[0]]))) throw 0;
      if (!confirm(L('നിലവിലെ വിവരങ്ങൾ മാറ്റണോ?|Replace current data?|استبدال البيانات؟'))) return;
      for (const m of ALL) if (j.data[m[0]]) put(m[0], j.data[m[0]]);
      if (j.madrasa) db.saveMadrasa(j.madrasa);
      render();
    } catch { alert(L('ഫയൽ ശരിയല്ല|Invalid file|ملف غير صالح')); }
  };
}

// 7 ഡാഷ്‌ബോർഡുകൾ (ഡെമോ കാഴ്ച; യഥാർത്ഥ ലോഗിൻ അല്ല)
const ALLP = ['dashboard','setup','students','teachers','parents','academic','attendance','exams','islamic','fees','messages','reports'];
const ROLES = {
 admin:['മദ്റസ അഡ്മിൻ|Madrasa Admin|مدير المدرسة', ALLP],
 owner:['പ്ലാറ്റ്‌ഫോം അഡ്മിൻ|Platform Admin|مدير المنصة', ['dashboard']],
 head:['സദർ / പ്രിൻസിപ്പൽ|Head / Principal|المدير', ALLP.filter(p => p !== 'setup')],
 office:['ഓഫീസ്|Office|المكتب', ['dashboard','students','parents','attendance','fees','messages','reports']],
 teacher:['ഉസ്താദ്|Teacher|المعلم', ['dashboard','academic','attendance','exams','islamic','messages']],
 student:['വിദ്യാർത്ഥി|Student|الطالب', ['dashboard']],
 parent:['രക്ഷിതാവ്|Parent|ولي الأمر', ['dashboard']]
};
let role = 'admin';

function renderDashboard(main) {
  const st = rows('students'), active = st.filter(s => s.status === 'Active');
  const att = rows('attendance').filter(r => r.date === today()), present = att.filter(r => r.status === 'Present' || r.status === 'Late').length;
  const pct = att.length ? Math.round(present / att.length * 100) : 0;
  const me = st[0] || {}, mine = id => rows(id).filter(r => r.adm === me.adm);
  const line = (i, label, value) => `<div class="row"><span class="chip">${icon(i)}</span><span>${L(label)}</span><b>${esc(value)}</b></div>`;
  let body;
  if (role === 'owner') body = line('h','ലൈസൻസുള്ള മദ്റസകൾ (സാമ്പിൾ)|Licensed madrasas (sample)|المدارس',3) + `<p class="card">${L('പ്ലാറ്റ്‌ഫോം അഡ്മിന് ലൈസൻസ് വിവരം മാത്രം; വിദ്യാർത്ഥി വിവരങ്ങൾ കാണില്ല.|Platform admin sees licences only, never student records.|يرى التراخيص فقط.')}</p>`;
  else if (role === 'student' || role === 'parent') {
    const a = mine('attendance');
    body = line('s','പേര്|Name|الاسم', me.name || '—') + line('a','ഹാജർ രേഖ|Attendance records|الحضور', `${a.filter(r => r.status === 'Present').length}/${a.length}`)
      + mine('marks').map(r => line('b', r.subject, `${r.mark}/${r.max}`)).join('')
      + rows('homework').filter(h => h.cls === me.cls).map(h => line('b', h.subject, h.title)).join('')
      + (role === 'parent' ? line('f','ഫീസ് കുടിശ്ശിക|Pending fees|الرسوم', '₹' + sum(mine('fees').filter(r => r.status === 'Pending'))) : '');
  } else {
    body = `<div class="hero"><div><small>അസ്സലാമു അലൈക്കും</small><h3>${t('present')}</h3><em>${present} / ${att.length}</em></div><div class="ring" style="background:conic-gradient(var(--a) ${pct}%,#ffffff33 0)"><i>${pct}%</i></div></div>`
      + line('s','വിദ്യാർത്ഥികൾ|Students|الطلاب', active.length)
      + (role !== 'teacher' ? line('t','ജീവനക്കാർ|Staff|الموظفون', rows('staff').length) + line('f','ഫീസ് കുടിശ്ശിക|Pending fees|الرسوم', '₹' + sum(rows('fees').filter(r => r.status === 'Pending'))) : line('b','ഹോംവർക്ക്|Homework|الواجبات', rows('homework').length))
      + line('a','തീർപ്പാക്കാനുള്ള ലീവ്|Pending leave|إجازات معلقة', rows('leave').filter(r => r.status === 'Pending').length)
      + `<div class="subtabs">${ROLES[role][1].slice(1).map(p => `<a class="pill" href="#${p}">${t(p)}</a>`).join('')}</div>`;
  }
  main.insertAdjacentHTML('beforeend', `<label>${L('ഡെമോ കാഴ്ച|Demo view|عرض تجريبي')}<select id="role">${Object.entries(ROLES).map(([k,v]) => `<option value="${k}" ${k === role ? 'selected' : ''}>${L(v[0])}</option>`).join('')}</select></label>
  <p class="note">${t('demo')} ${L('ഇത് ലോഗിൻ അല്ല.|This is not a login.|ليس تسجيل دخول.')}</p>${body}
  ${rows('notices').slice(-3).map(n => `<div class="card">📢 <strong>${esc(n.title)}</strong><br>${esc(n.detail)}</div>`).join('')}<p class="card">${t('install')}</p>`);
  $('role').onchange = e => { role = e.target.value; store('m360.role', role); render(); };
}
