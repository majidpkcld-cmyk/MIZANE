'use strict';
// Phase 2: സെറ്റപ്പ് വിസാർഡ്. ഓരോ ലേബലും [മലയാളം, English, العربية]
// ഫീൽഡ്: [key, type, label, options]. പാസ്‌വേഡുകൾ ഇവിടെ ശേഖരിക്കുന്നില്ല.
const STEPS = [
 ['🕌',['പേരും ലോഗോയും','Name & Logo','الاسم والشعار'],[['name','text',['മദ്റസയുടെ പേര്','Madrasa name','اسم المدرسة']],['logo','file',['ലോഗോ','Logo','الشعار']]]],
 ['📍',['വിലാസവും ബന്ധവും','Address & Contact','العنوان والتواصل'],[['address','textarea',['വിലാസം','Address','العنوان']],['phone','tel',['ഫോൺ','Phone','الهاتف']],['email','email',['ഇമെയിൽ','Email','البريد الإلكتروني']]]],
 ['📅',['അധ്യയന വർഷം','Academic Year','العام الدراسي'],[['year','text',['വർഷം (ഉദാ: 2026-27)','Year (e.g. 2026-27)','العام']],['start','date',['തുടങ്ങുന്ന തീയതി','Start date','تاريخ البداية']],['end','date',['അവസാനിക്കുന്ന തീയതി','End date','تاريخ النهاية']]]],
 ['🏫',['ക്ലാസുകളും ഡിവിഷനുകളും','Classes & Divisions','الصفوف والشعب'],[['classes','textarea',['ക്ലാസുകൾ (ഓരോ വരിയിൽ ഒന്ന്)','Classes (one per line)','الصفوف']],['divisions','text',['ഡിവിഷനുകൾ (A, B)','Divisions (A, B)','الشعب']]]],
 ['📖',['വിഷയങ്ങളും സിലബസും','Subjects & Syllabus','المواد والمنهج'],[['subjects','textarea',['വിഷയങ്ങൾ (ഓരോ വരിയിൽ ഒന്ന്)','Subjects (one per line)','المواد']],['syllabus','textarea',['സിലബസ് കുറിപ്പ് (പണ്ഡിതർ പരിശോധിക്കണം)','Syllabus note (scholar review required)','ملاحظات المنهج']]]],
 ['👳',['ഉസ്താദുമാരും ജീവനക്കാരും','Staff & Teachers','المعلمون والموظفون'],[['staff','textarea',['പേര് - ചുമതല (ഓരോ വരിയിൽ ഒന്ന്)','Name - role (one per line)','الاسم - الوظيفة']]]],
 ['🎓',['അഡ്മിഷൻ ക്രമീകരണം','Admission Settings','إعدادات القبول'],[['prefix','text',['അഡ്മിഷൻ നമ്പർ തുടക്കം','Admission number prefix','بادئة رقم القبول']],['nextNo','number',['അടുത്ത നമ്പർ','Next number','الرقم التالي']]]],
 ['📝',['പരീക്ഷ ക്രമീകരണം','Examination Settings','إعدادات الاختبارات'],[['maxMark','number',['പരമാവധി മാർക്ക്','Maximum marks','الدرجة العظمى']],['passMark','number',['പാസ് മാർക്ക്','Pass marks','درجة النجاح']]]],
 ['💰',['ഫീസ് ഘടന','Fee Structure','هيكل الرسوم'],[['admFee','number',['അഡ്മിഷൻ ഫീസ് (₹)','Admission fee (₹)','رسوم القبول']],['monFee','number',['മാസ ഫീസ് (₹)','Monthly fee (₹)','الرسوم الشهرية']],['examFee','number',['പരീക്ഷാ ഫീസ് (₹)','Exam fee (₹)','رسوم الاختبار']]]],
 ['🕒',['ടൈംടേബിളും കലണ്ടറും','Timetable & Calendar','الجدول والتقويم'],[['open','time',['തുടങ്ങുന്ന സമയം','Start time','وقت البدء']],['close','time',['വിടുന്ന സമയം','End time','وقت الانتهاء']],['holiday','select',['ആഴ്ച അവധി','Weekly holiday','العطلة الأسبوعية'],[['fri',['വെള്ളി','Friday','الجمعة']],['sun',['ഞായർ','Sunday','الأحد']]]]]],
 ['🎨',['ഭാഷയും ബ്രാൻഡിങ്ങും','Language & Branding','اللغة والهوية'],[['language','select',['ഭാഷ','Language','اللغة'],[['ml',['മലയാളം','മലയാളം','മലയാളം']],['en',['English','English','English']],['ar',['العربية','العربية','العربية']]]],['colour','color',['പ്രധാന നിറം','Main colour','اللون الرئيسي']]]],
 ['🔐',['ഉപയോക്തൃ അനുമതികൾ','User Permissions','صلاحيات المستخدمين'],[['pTeacher','checkbox',['ഉസ്താദിന് ഹാജരും മാർക്കും ചേർക്കാം','Teachers can add attendance and marks','يمكن للمعلم إدخال الحضور والدرجات']],['pOffice','checkbox',['ഓഫീസിന് ഫീസ് കൈകാര്യം ചെയ്യാം','Office can manage fees','يمكن للمكتب إدارة الرسوم']],['pParent','checkbox',['രക്ഷിതാവിന് കുട്ടിയുടെ ഫലം കാണാം','Parents can view their child\'s results','يمكن لولي الأمر رؤية النتائج']]]]
];
const W = {back:['പിന്നോട്ട്','Back','السابق'],next:['അടുത്തത്','Next','التالي'],done:['പൂർത്തിയാക്കുക','Finish','إنهاء'],
 ok:['സെറ്റപ്പ് ഈ ഉപകരണത്തിൽ സേവ് ചെയ്തു','Setup saved on this device','تم حفظ الإعداد على هذا الجهاز'],
 bad:['സേവ് ചെയ്യാൻ കഴിഞ്ഞില്ല','Could not save','تعذر الحفظ'],
 range:['തീയതി / സമയം / മാർക്ക് ക്രമം പരിശോധിക്കുക','Check the order of dates, times or marks','تحقق من ترتيب القيم']};
let step = 0;

function applyBrand() {
  const c = db.getMadrasa().colour;
  if (/^#[0-9a-f]{6}$/i.test(c)) document.documentElement.style.setProperty('--g', c);
}

function renderWizard(main) {
  const i = langs.indexOf(lang), data = db.getMadrasa(), [icon, title, fields] = STEPS[step];
  const required = ['name','phone','year'];
  const field = ([key, type, label, options]) => {
    const text = label[i], req = required.includes(key) ? 'required' : '';
    if (type === 'checkbox') return `<label class="check"><input type="checkbox" name="${key}"> <span>${text}</span></label>`;
    if (type === 'textarea') return `<label>${text}<textarea name="${key}" rows="4"></textarea></label>`;
    if (type === 'select') return `<label>${text}<select name="${key}">${options.map(([v,l]) => `<option value="${v}">${l[i]}</option>`).join('')}</select></label>`;
    const extra = type === 'file' ? 'accept="image/*"' : type === 'number' ? 'min="0"' : type === 'tel' ? 'pattern="[0-9+ ]{7,15}"' : '';
    return `<label>${text}<input type="${type}" name="${key}" ${extra} ${req}></label>`;
  };
  main.innerHTML = `<div class="progress"><i style="width:${(step+1)/STEPS.length*100}%"></i></div>
  <form class="card wizard"><div class="badge">${icon}</div><small>${step+1} / ${STEPS.length}</small><h3>${title[i]}</h3>
  <p class="note">${t('local')}</p>${fields.map(field).join('')}
  <div class="actions"><button type="button" id="back" ${step ? '' : 'disabled'}>${W.back[i]}</button><button class="primary">${W[step === STEPS.length-1 ? 'done' : 'next'][i]}</button></div><p role="status"></p></form>`;
  const form = main.querySelector('form'), status = form.querySelector('[role=status]');
  let logo = data.logo || '';
  for (const [key, type] of fields) {
    const el = form.elements[key];
    if (type === 'checkbox') el.checked = !!data[key];
    else if (type === 'color') el.value = data[key] || '#0b3d2c';
    else if (type !== 'file' && data[key] !== undefined) el.value = data[key];
    if (type === 'file') el.onchange = async () => {
      try {
        const img = await createImageBitmap(el.files[0]), c = document.createElement('canvas');
        const k = Math.min(1, 256 / Math.max(img.width, img.height));
        c.width = img.width * k; c.height = img.height * k;
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        logo = c.toDataURL('image/png');
      } catch { status.textContent = W.bad[i]; }
    };
  }
  const save = () => {
    for (const [key, type] of fields) {
      const el = form.elements[key];
      data[key] = type === 'checkbox' ? el.checked : type === 'file' ? logo : el.value;
    }
    return db.saveMadrasa(data);
  };
  form.querySelector('#back').onclick = () => { save(); step--; renderWizard(main); };
  form.onsubmit = e => {
    e.preventDefault();
    const bad = (a, b) => form.elements[a] && form.elements[a].value && form.elements[b].value && form.elements[a].value > form.elements[b].value;
    const marks = form.elements.passMark && +form.elements.passMark.value > +form.elements.maxMark.value;
    if (bad('start','end') || bad('open','close') || marks) { status.textContent = W.range[i]; return; }
    if (!save()) { status.textContent = W.bad[i]; return; }
    if (data.language && form.elements.language) { lang = data.language; store('m360.lang', lang); }
    applyBrand();
    if (step < STEPS.length-1) { step++; render(); scrollTo(0,0); }
    else { render(); document.querySelector('[role=status]').textContent = '✅ ' + W.ok[i]; }
  };
}
