'use strict';
// ഭാഷകൾ: [മലയാളം, English, العربية]
const T = {
  dashboard:['ഡാഷ്‌ബോർഡ്','Dashboard','لوحة التحكم'],
  setup:['മദ്റസ സെറ്റപ്പ്','Madrasa Setup','إعداد المدرسة'],
  students:['വിദ്യാർത്ഥികൾ','Students','الطلاب'],
  teachers:['ഉസ്താദുമാർ','Teachers','المعلمون'],
  parents:['രക്ഷിതാക്കൾ','Parents','أولياء الأمور'],
  academic:['അക്കാദമികം','Academics','الشؤون الأكاديمية'],
  attendance:['ഹാജർ','Attendance','الحضور'],
  exams:['പരീക്ഷകൾ','Examinations','الاختبارات'],
  islamic:['ദീനീ പഠനം','Islamic Education','التعليم الإسلامي'],
  fees:['ഫീസും കണക്കും','Fees & Finance','الرسوم والمالية'],
  messages:['അറിയിപ്പുകൾ','Communication','التواصل'],
  reports:['റിപ്പോർട്ടുകൾ','Reports','التقارير'],
  demo:['ഇത് സാമ്പിൾ ഡാറ്റയാണ്. ഡാറ്റാബേസ് ബന്ധിപ്പിച്ചിട്ടില്ല.','Sample data only. No database connected.','بيانات تجريبية فقط. لا توجد قاعدة بيانات.'],
  soon:['ഭാവി സൗകര്യം — ഘട്ടം','Future feature — Phase','ميزة قادمة — المرحلة'],
  name:['മദ്റസയുടെ പേര്','Madrasa name','اسم المدرسة'],
  address:['വിലാസം','Address','العنوان'],
  phone:['ഫോൺ','Phone','الهاتف'],
  year:['അധ്യയന വർഷം','Academic year','العام الدراسي'],
  save:['സേവ് ചെയ്യുക','Save','حفظ'],
  saved:['ഈ ഉപകരണത്തിൽ സേവ് ചെയ്തു','Saved on this device','تم الحفظ على هذا الجهاز'],
  nosave:['ഈ ബ്രൗസറിൽ സേവ് ചെയ്യാൻ കഴിഞ്ഞില്ല','Could not save in this browser','تعذر الحفظ في هذا المتصفح'],
  local:['ഈ വിവരങ്ങൾ ഈ ഉപകരണത്തിൽ മാത്രം നിൽക്കും.','These details stay on this device only.','تبقى هذه البيانات على هذا الجهاز فقط.'],
  present:['ഇന്നത്തെ ഹാജർ','Present today','الحاضرون اليوم'],
  pending:['ഫീസ് കുടിശ്ശിക','Pending fees','الرسوم المتأخرة'],
  install:['ഇൻസ്റ്റാൾ: Android/കമ്പ്യൂട്ടർ — ബ്രൗസർ മെനുവിൽ "Install app". iPhone — Safari → Share → Add to Home Screen.','Install: Android/computer — browser menu → Install app. iPhone — Safari → Share → Add to Home Screen.','التثبيت: من قائمة المتصفح اختر تثبيت التطبيق. آيفون: Safari ← مشاركة ← إضافة إلى الشاشة الرئيسية.']
};
// [പേജ്, നിർമ്മിക്കുന്ന ഘട്ടം]
const PAGES = [['dashboard',0],['setup',0],['students',4],['teachers',4],['parents',4],['academic',5],['attendance',5],['exams',5],['islamic',6],['fees',7],['messages',7],['reports',8]];

function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function store(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
}

// ഡാറ്റാ ലെയർ: ഓരോ മദ്റസയുടെയും സ്വന്തം ഡാറ്റാബേസ് പിന്നീട് ഇവിടെ മാത്രം ബന്ധിപ്പിക്കും
const db = {
  getMadrasa: () => load('m360.madrasa', {}),
  saveMadrasa: data => store('m360.madrasa', data),
  getStats: () => ({ students:248, teachers:12, present:231, pending:'₹18,500' })
};

const $ = id => document.getElementById(id);
const langs = ['ml','en','ar'];
let lang = load('m360.lang','ml');
if (!langs.includes(lang)) lang = 'ml';
const t = key => T[key][langs.indexOf(lang)];

const ICONS = {dashboard:'🏠',setup:'⚙️',students:'🎓',teachers:'👳',parents:'👪',academic:'📚',attendance:'✅',exams:'📝',islamic:'📖',fees:'💰',messages:'📢',reports:'📊'};

const PATHS = {s:'<path d="M2 9l10-5 10 5-10 5zM6 11v5q6 4 12 0v-5"/>',t:'<circle cx="12" cy="8" r="4"/><path d="M4 21q8-12 16 0"/>',a:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M8 14l3 3 5-6"/>',f:'<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M7 15h4"/>',b:'<path d="M12 6q-4-3-9-1v14q5-2 9 1q4-3 9-1V5q-5-2-9 1v14"/>',h:'<path d="M3 11l9-8 9 8v10H3z"/>',m:'<path d="M4 5h16v11H9l-5 4z"/>'};
const icon = k => `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">${PATHS[k]}</svg>`;
const TABS = [['dashboard','h'],['students','s'],['attendance','a'],['islamic','b'],['messages','m']];

function render() {
  const found = PAGES.find(p => p[0] === location.hash.slice(1)) || PAGES[0];
  const page = ROLES[role][1].includes(found[0]) ? found[0] : 'dashboard';
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  $('brand').textContent = db.getMadrasa().name || 'MADRASA 360';
  $('lang').value = lang;
  $('nav').innerHTML = PAGES.filter(([p]) => ROLES[role][1].includes(p)).map(([p]) => `<a href="#${p}" class="${p === page ? 'active' : ''}">${ICONS[p]} ${t(p)}</a>`).join('');
  const main = $('main');
  main.innerHTML = `<h2>${t(page)}</h2>`;
  applyBrand();
  const logo = db.getMadrasa().logo;
  $('logo').src = typeof logo === 'string' && logo.startsWith('data:image/png') ? logo : 'icon-192.png';
  if (page === 'dashboard') renderDashboard(main);
  else if (page === 'setup') renderWizard(main);
  else if (page === 'reports') renderReports(main);
  else renderModule(main, page);
  $('tabs').innerHTML = TABS.filter(([p]) => ROLES[role][1].includes(p)).map(([p,i]) => `<a href="#${p}" aria-label="${t(p)}" class="${p === page ? 'active' : ''}">${icon(i)}</a>`).join('');
  $('nav').classList.remove('open');
}

document.body.classList.toggle('dark', load('m360.dark', true) === true);
$('menuBtn').onclick = () => $('nav').classList.toggle('open');
$('themeBtn').onclick = () => store('m360.dark', document.body.classList.toggle('dark'));
$('lang').onchange = e => { lang = e.target.value; store('m360.lang', lang); render(); };
window.addEventListener('hashchange', render);
role = load('m360.role','admin');
if (!ROLES[role]) role = 'admin';
render();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(console.warn);
