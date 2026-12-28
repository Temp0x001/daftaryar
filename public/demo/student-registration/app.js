const classes = ['هفتم ۱', 'هفتم ۲', 'هشتم ۱'];
const persian = new Intl.NumberFormat('fa-IR', { useGrouping: false });
const number = value => persian.format(value);
const digits = value => String(value).replace(/[۰-۹٠-٩]/g, digit => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit) < 0 ? '٠١٢٣٤٥٦٧٨٩'.indexOf(digit) : '۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)));
const text = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
const searchKey = value => digits(value).replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/[\s\u200c\u0640]/g, '').toLowerCase();
const fullName = student => student.first + ' ' + student.last;
const alphabetical = (a, b) => a.last.localeCompare(b.last, 'fa') || a.first.localeCompare(b.first, 'fa');
const school = 'مدرسهٔ نمونهٔ دفتریار';
const year = '۱۴۰۵–۱۴۰۶';
const birth = '۱۳۹۲/۰۲/۱۸';
const columns = 12;
const months = ['مهر','آبان','آذر','دی','بهمن','اسفند','فروردین','اردیبهشت','خرداد'];

const iconPaths = {
  school:'M3 10 12 4l9 6v10H3z M9 20v-6h6v6 M12 8v2', users:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M22 21v-2a4 4 0 0 0-3-4 M16 3a4 4 0 0 1 0 8',
  flag:'M4 22V3m0 1c6-5 10 5 16 0v11c-6 5-10-5-16 0', print:'M6 8V3h12v5 M6 18H3V8h18v10h-3 M6 14h12v7H6z M17 11h1',
  photo:'M3 3h18v18H3z M3 17l5-5 4 4 4-5 5 6 M8 8h.1', check:'m4 12 5 5L20 6',
  plus:'M12 5v14 M5 12h14', download:'M12 3v12m-5-5 5 5 5-5 M4 17v4h16v-4',
};
function icon(name) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + iconPaths[name] + '"/></svg>';
}

function samplePortrait(index, unsuitable = false) {
  const canvas = document.createElement('canvas');
  canvas.width = 480;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');
  const tones = ['#dbe9ee','#e7e1ef','#e1ece8','#f0e5d6'];
  const clothes = ['#28465e','#394b65','#405953','#563e56'];
  ctx.fillStyle = unsuitable ? '#bcb080' : tones[index % tones.length];
  ctx.fillRect(0, 0, 480, 640);
  ctx.translate(unsuitable ? 325 : 240, 0);
  ctx.fillStyle = clothes[index % clothes.length];
  ctx.beginPath();
  ctx.ellipse(0, 635, 207, 183, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#bd8569';
  ctx.fillRect(-41, 365, 82, 124);
  ctx.fillStyle = index % 2 ? '#c59072' : '#dfa688';
  ctx.beginPath();
  ctx.ellipse(0, 282, 109, 141, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#292c2e';
  ctx.beginPath();
  ctx.ellipse(0, 213, 112, 80, 0, Math.PI, 2 * Math.PI);
  ctx.quadraticCurveTo(109, 269, 74, 257);
  ctx.quadraticCurveTo(60, 209, 10, 201);
  ctx.quadraticCurveTo(-55, 251, -109, 239);
  ctx.fill();
  for (const x of [-40, 40]) {
    ctx.beginPath();
    ctx.ellipse(x, 281, 7, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = '#8d4a47';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-20, 346);
  ctx.quadraticCurveTo(0, 357, 19, 346);
  ctx.stroke();
  return canvas.toDataURL('image/jpeg', .88);
}

const seed = [
  ['آرین','آفتاب‌مهر',0,'approved'],
  ['کیان','باران‌نیا',0,'missing','postal'],
  ['ماهان','پرنیان‌کیا',0,'review'],
  ['پارسا','دریامهر',0,'approved','motherMobile'],
  ['آبتین','راه‌سپهر',1,'approved'],
  ['بردیا','سبزآیین',1,'returned'],
  ['سام','فروغ‌نیا',1,'missing','address'],
  ['آیهان','ماه‌پرور',2,'approved'],
  ['نویان','نیک‌سپهر',2,'review'],
  ['سپهر','هیرادپور',2,'missing','unregistered']
];
const students = seed.map(([first, last, group, photoStatus, gap], index) => {
  const id = '0000000' + (101 + index);
  const family = {
    father: ['فرهاد','آرش','ایرج','کیارش'][index % 4],
    birth, birthPlace:'شهر نمونه', issuePlace:'شهر نمونه', grade:classes[group],
    fatherMobile:'090000000' + (10 + index), motherMobile:'090000000' + (30 + index),
    postal:'00000000' + (10 + index), address:'شهر نمونه، خیابان بهار، پلاک ' + number(index + 1)
  };
  if (gap) family[gap] = '';
  return { ...(gap === 'unregistered' ? {grade:classes[group]} : family), first, last, id,
    submitted:gap !== 'unregistered', members:[], photoStatus,
    photo:photoStatus === 'missing' ? '' : samplePortrait(index, photoStatus === 'returned'),
    photoReason:photoStatus === 'returned' ? 'چهره در مرکز کادر قرار گیرد و از زمینهٔ ساده استفاده شود.' : '',
    contacted:''
  };
});

const tracked = {
  father:'نام پدر', birth:'تاریخ تولد', postal:'کد پستی', address:'نشانی منزل',
  fatherMobile:'موبایل پدر', motherMobile:'موبایل مادر'
};
function gaps(student) {
  if (!student.submitted) return [['unregistered','فرم خانواده']];
  const items = Object.entries(tracked).filter(([key]) => !student[key]);
  if (student.photoStatus === 'missing') items.push(['photo','عکس پرسنلی']);
  if (student.photoStatus === 'returned') items.push(['photo','اصلاح عکس']);
  return items;
}
const followLabel = { ...tracked, photo:'عکس پرسنلی یا اصلاح عکس', unregistered:'فرم خانواده', review:'عکس در انتظار بررسی' };
const photoLabels = { missing:['بی‌عکس','bad'], review:['در انتظار بررسی','warn'], approved:['تأییدشده','good'], returned:['نیازمند اصلاح','bad'] };
const classOptions = (selected, all = true) => (all ? '<option value="">همهٔ کلاس‌ها</option>' : '') + classes.map(value => '<option' + (value === selected ? ' selected' : '') + '>' + value + '</option>').join('');
const options = (values, selected) => Object.entries(values).map(([key,label]) => '<option value="' + text(key) + '"' + (key === selected ? ' selected' : '') + '>' + text(label) + '</option>').join('');
const app = document.querySelector('#workspace-view');
const familyView = document.querySelector('#family');
const dialog = document.querySelector('#dialog');
const printout = document.querySelector('#printout');
const notice = document.querySelector('#notice');
let clearNotice;
let role = 'staff';
let view = 'students';
let familyId = '';
let familyImageTask;
let reportClass = classes[0];
let reportPerson = '';
let photoLimit = '50';
const filters = Object.fromEntries(['students','followup','photos'].map(key => [key, {query:'', grade:'', status:''}]));

function notify(message) {
  notice.textContent = message;
  clearTimeout(clearNotice);
  clearNotice = setTimeout(() => { notice.textContent = ''; }, 4500);
}
function get(id) { return students.find(student => student.id === id); }
function btn(label, action, settings = {}) {
  const {primary, image, id, compact, disabled} = settings;
  return '<button type="button" class="button' + (primary ? ' primary' : '') + (compact ? ' compact' : '') +
    '" data-action="' + action + '"' + (id ? ' data-id="' + text(id) + '"' : '') + (disabled ? ' disabled' : '') + '>' +
    (image ? icon(image) : '') + text(label) + '</button>';
}
function chip(label, color = '') { return '<span class="chip ' + color + '">' + text(label) + '</span>'; }
function photoChip(student) { return chip(...photoLabels[student.photoStatus]); }
function profileCell(student) {
  return '<div class="person"><span class="initial" aria-hidden="true">' + text(student.first[0] + student.last[0]) +
    '</span><div><strong>' + text(fullName(student)) + '</strong><small><bdi>' + text(student.id) + '</bdi></small></div></div>';
}
function hero(title, description, action = '') {
  return '<div class="hero"><div><span class="eyebrow">' + (role === 'staff' ? 'میز کار معاون اجرایی' : school) +
    '</span><h1>' + title + '</h1><p>' + description + '</p></div>' + action + '</div>';
}
function metric(count, label, glyph, action) {
  return '<button class="metric" data-action="' + action + '"><span>' + icon(glyph) +
    '</span><span><strong>' + number(count) + '</strong><small>' + label + '</small></span></button>';
}
function filterControls(statuses, label) {
  const {query,grade,status} = filters[view];
  return '<div class="filters"><label>جست‌وجو<input type="search" data-filter="query" placeholder="نام یا کد ملی" value="' + text(query) +
    '"></label><label>کلاس<select data-filter="grade">' + classOptions(grade) + '</select></label><label>' + label +
    '<select data-filter="status">' + options(statuses,status) + '</select></label></div>';
}
function rowsForView() {
  const {query,grade,status} = filters[view];
  return students.filter(student => {
    if (grade && grade !== student.grade) return false;
    if (!searchKey(fullName(student) + student.id).includes(searchKey(query))) return false;
    if (view === 'photos') return !status || student.photoStatus === status;
    const missing = gaps(student);
    if (view === 'followup') return status === 'review' ? student.photoStatus === 'review' :
      missing.length && (!status || missing.some(([key]) => key === status));
    if (status === 'complete') return !missing.length;
    return !status || Boolean(missing.length);
  }).sort(alphabetical);
}
function tableMarkup(headers, rows) {
  if (!rows.length) return '<p class="empty">موردی با این انتخاب پیدا نشد.</p>';
  return '<table class="data-table" role="table"><thead role="rowgroup"><tr role="row">' +
    headers.map(label => '<th role="columnheader" scope="col">' + text(label) + '</th>').join('') +
    '</tr></thead><tbody role="rowgroup">' + rows.map(row => '<tr role="row">' +
      row.map((cell,index) => '<td role="cell" data-label="' + text(headers[index]) + '">' + cell + '</td>').join('') +
      '</tr>').join('') + '</tbody></table>';
}
function updateRows() {
  const matching = rowsForView();
  document.querySelector('#row-count').textContent = number(matching.length) + ' نفر';
  let table;
  if (view === 'students') {
    table = tableMarkup(['دانش‌آموز','کلاس','وضعیت پرونده','عکس','عملیات'], matching.map(student => [
      profileCell(student), text(student.grade),
      !student.submitted ? chip('فرم دریافت نشده','bad') : gaps(student).length ?
        chip(number(gaps(student).length) + ' مورد ناقص','warn') :
        chip(student.photoStatus === 'review' ? 'اطلاعات کامل' : 'کامل','good'),
      photoChip(student), btn('مشاهدهٔ پرونده','details',{id:student.id,compact:true})
    ]));
  }
  if (view === 'followup') {
    table = tableMarkup(['دانش‌آموز','کلاس','موارد پیگیری','آخرین پیگیری','عملیات'], matching.map(student => [
      profileCell(student), text(student.grade), filters.followup.status === 'review' ?
        'عکس در انتظار بررسی' : text(gaps(student).map(([,label]) => label).join('، ')),
      text(student.contacted || '—'),
      filters.followup.status === 'review' ? btn('بررسی عکس','photo-review',{id:student.id,compact:true}) :
        btn('پیگیری','reminder',{id:student.id,compact:true})
    ]));
  }
  if (view === 'photos') {
    table = tableMarkup(['عکس','دانش‌آموز','کلاس','وضعیت','عملیات'], matching.map(student => [
      student.photo ? '<img class="photo-thumb" alt="عکس نمونهٔ ' + text(fullName(student)) + '" src="' + text(student.photo) + '">' : '—',
      profileCell(student), text(student.grade), photoChip(student),
      '<div class="actions">' + (student.photo ? btn('بررسی','photo-review',{id:student.id,compact:true}) :
        btn('پیگیری','reminder',{id:student.id,compact:true})) +
      (student.photoStatus === 'approved' ? btn('JPG','one-photo',{id:student.id,compact:true,image:'download'}) : '') + '</div>'
    ]));
    const eligible = matching.filter(student => student.photoStatus === 'approved').length;
    document.querySelector('#zip-count').textContent = number(eligible) + ' عکس تأییدشده در نتیجهٔ فعلی';
    document.querySelector('[data-action=zip]').disabled = !eligible || photoBusy;
  }
  document.querySelector('#rows').innerHTML = table;
}
function tableCard(title, statuses, label) {
  return '<section class="card"><div class="card-head"><h2>' + title + '</h2><small id="row-count" aria-live="polite"></small></div>' +
    filterControls(statuses,label) + '<div class="table-wrap" id="rows"></div></section>';
}
function renderStaff() {
  const outstanding = students.filter(student => gaps(student).length).length;
  document.querySelector('#nav-count').textContent = number(outstanding);
  document.querySelectorAll('[data-view]').forEach(button => {
    if (button.dataset.view === view) button.setAttribute('aria-current','page');
    else button.removeAttribute('aria-current');
  });
  if (view === 'students') {
    app.innerHTML = hero('پرونده‌های دانش‌آموزان','ثبت‌نام‌های آغاز سال را مرور کنید و اطلاعات آمادهٔ استفاده را ببینید.',
      btn('آزمایش فرم خانواده','family-open',{primary:true,image:'plus'})) +
      '<div class="metrics">' +
      metric(students.length,'کل دانش‌آموزان','users','all-students') +
      metric(students.length - outstanding,'اطلاعات کامل','check','complete-students') +
      metric(outstanding,'نیازمند پیگیری','flag','show-followup') +
      metric(students.filter(student => student.photoStatus === 'review').length,'عکس در انتظار بررسی','photo','show-review') +
      '</div>' + tableCard('فهرست دانش‌آموزان',{'':'همهٔ وضعیت‌ها',complete:'کامل از نظر اطلاعات',incomplete:'نیازمند پیگیری'},'وضعیت پرونده');
  }
  if (view === 'followup') {
    app.innerHTML = hero('پیگیری نواقص','دانش‌آموزان را بر اساس اطلاعات نرسیده پیدا کنید و پیگیری را ثبت کنید.') +
      tableCard('فهرست پیگیری',{'':'همهٔ نواقص',...followLabel},'نوع مورد');
  }
  if (view === 'photos') {
    app.innerHTML = hero('عکس‌های پرسنلی','عکس‌ها را بررسی کنید و نسخهٔ JPG را با نام کد ملی بگیرید.') +
      '<div class="card settings"><label class="field">حداکثر حجم هر عکس (کیلوبایت)<input id="photo-limit" dir="ltr" inputmode="numeric" value="' +
      text(photoLimit) + '" aria-describedby="zip-count"></label>' +
      btn('دریافت بستهٔ ZIP','zip',{image:'download',primary:true,disabled:photoBusy}) + '<p id="zip-count"></p></div>' +
      tableCard('عکس دانش‌آموزان',{'':'همهٔ وضعیت‌ها',...Object.fromEntries(Object.entries(photoLabels).map(([key,[label]]) => [key,label]))},'وضعیت عکس');
  }
  if (view === 'reports') renderReports();
  else updateRows();
}
function renderReports() {
  const classMembers = students.filter(student => student.grade === reportClass).sort(alphabetical);
  if (!classMembers.some(student => student.id === reportPerson)) reportPerson = '';
  app.innerHTML = hero('برگه‌های مدرسه','فایل PDF یا نسخهٔ کاغذی را از پنجرهٔ چاپ مرورگر بگیرید.') +
    '<div class="card settings"><label class="field">کلاس<select id="report-class">' + classOptions(reportClass,false) + '</select></label><p>' +
    number(classMembers.length) + ' دانش‌آموز</p></div>' +
    '<div class="report-grid"><section class="card report-card"><h2>لیست کلاسی دبیران</h2><p>نام و نام خانوادگی به ترتیب الفبا، همراه با ۱۲ ستون خالی برای یادداشت دبیر.</p>' +
    btn('چاپ لیست کلاسی','print-roster',{primary:true,image:'print',disabled:!classMembers.length}) +
    '</section><section class="card report-card"><h2>فرم دفتر انضباطی</h2><p>یک برگه برای هر دانش‌آموز، با اطلاعات تماس، جدول غیبت‌ها و جای ثبت موارد و اقدامات.</p>' +
    '<label class="field">دانش‌آموز<select id="report-person">' + options({'':'همهٔ دانش‌آموزان کلاس',...Object.fromEntries(classMembers.map(student => [student.id,fullName(student)]))},reportPerson) +
    '</select></label>' + btn('چاپ فرم انضباطی','print-discipline',{primary:true,image:'print',disabled:!classMembers.length}) + '</section></div>';
}

const identityFields = [
  ['first','نام','required'], ['last','نام خانوادگی','required'], ['id','کد ملی','id'],
  ['father','نام پدر'], ['birth','تاریخ تولد شمسی','birth'], ['birthPlace','محل تولد'],
  ['issuePlace','محل صدور شناسنامه'], ['certificate','شمارهٔ شناسنامه','numeric'],
  ['gender','جنسیت'], ['nationality','ملیت'], ['citizenship','تابعیت'], ['religion','دین (اختیاری)']
];
const contactFields = [
  ['fatherMobile','موبایل پدر','mobile'], ['motherMobile','موبایل مادر','mobile'], ['emergencyMobile','موبایل ضروری','mobile'],
  ['emergencyRelation','نسبت صاحب تلفن ضروری'], ['emergencyLandline','تلفن ثابت ضروری','numeric'],
  ['workPhone','تلفن محل کار والدین','numeric'], ['homePhone','تلفن منزل','numeric'],
  ['postal','کد پستی','postal'], ['email','ایمیل دانش‌آموز یا والدین','email']
];
const schoolFields = [
  ['schoolName','نام آموزشگاه'], ['district','منطقهٔ آموزشگاه'], ['level','مقطع تحصیلی'],
  ['section','شعبه'], ['previousSchool','مدرسهٔ سال گذشته'], ['previousCity','شهرستان مدرسهٔ قبلی'],
  ['previousDistrict','منطقهٔ مدرسهٔ قبلی'], ['previousZone','ناحیهٔ مدرسهٔ قبلی']
];
const memberFields = [
  ['name','نام و نام خانوادگی'], ['relation','نسبت'], ['age','سن','numeric'],
  ['job','شغل'], ['workAddress','نشانی محل کار یا تحصیل'], ['education','میزان تحصیل']
];
const housing = {'':'انتخاب کنید',owned:'مالک',rented:'استیجاری'};
const transport = {'':'انتخاب کنید',service:'سرویس',personal:'خودروی شخصی',public:'خودروی عمومی'};
const goodExample = samplePortrait(2);
const badExample = samplePortrait(1,true);
function field(name, label, type, value = '', locked = false) {
  const numerical = ['id','birth','mobile','postal','numeric'].includes(type);
  const placeholder = type === 'birth' ? ' placeholder="۱۳۸۹/۰۱/۲۳"' : '';
  return '<label class="field">' + text(label) + '<input name="' + text(name) + '" value="' + text(value) +
    '"' + (type === 'required' || type === 'id' ? ' required' : '') + (locked ? ' readonly' : '') +
    (numerical ? ' inputmode="numeric" dir="ltr"' : '') + (type === 'email' ? ' type="email" dir="ltr"' : '') + placeholder + '></label>';
}
function fields(definitions, values) {
  return definitions.map(([name, label, type]) => field(name,label,type,values[name],name === 'id' && Boolean(familyId))).join('');
}
function dropdown(name, label, values, selected) {
  return '<label class="field">' + label + '<select name="' + name + '">' + options(values,selected) + '</select></label>';
}
function memberRow(index, member = {}) {
  return '<div class="family-member"><div class="form-grid">' +
    memberFields.map(([key,label,type]) => field('member-' + index + '-' + key,label,type,member[key])).join('') +
    '</div><button class="link-button" type="button" data-action="remove-member">حذف این ردیف</button></div>';
}
let memberIndex = 0;
function renderFamily() {
  const student = get(familyId) || {};
  memberIndex = student.members?.length || 0;
  familyImageTask = null;
  familyView.innerHTML = hero('فرم ثبت‌نام خانواده','پروندهٔ نمونه را تکمیل کنید یا ثبت‌نام یک دانش‌آموز ساختگی را امتحان کنید.') +
    '<div class="card settings"><label class="field">پروندهٔ آزمایشی<select id="family-person">' +
    options({'':'ثبت‌نام دانش‌آموز جدید',...Object.fromEntries(students.slice().sort(alphabetical).map(item => [item.id,fullName(item)]))},familyId) +
    '</select></label>' + btn('باز کردن پروندهٔ نیازمند اصلاح عکس','family-returned',{compact:true,id:students.find(item => item.photoStatus === 'returned')?.id,disabled:!students.some(item => item.photoStatus === 'returned')}) +
    '</div><form id="enrolment"><details class="card" open><summary>مشخصات دانش‌آموز</summary><div class="form-grid">' +
    fields(identityFields,student) + '<label class="field">کلاس<select name="grade" required><option value="">انتخاب کنید</option>' +
    classOptions(student.grade,false) + '</select></label></div></details>' +
    '<details class="card" open><summary>تماس و نشانی</summary><div class="form-grid">' + fields(contactFields,student) +
    dropdown('housing','نوع مسکن',housing,student.housing) +
    '<label class="field span-all">نشانی منزل<textarea name="address" rows="2">' + text(student.address) + '</textarea></label>' +
    '<label class="field span-all">توضیح مسیر یا کروکی منزل<textarea name="directions" rows="2">' + text(student.directions) +
    '</textarea></label></div><p class="muted">اگر کد پستی یا یکی از اطلاعات را در اختیار ندارید، فیلد را خالی بگذارید تا برای پیگیری مشخص شود.</p></details>' +
    '<details class="card"><summary>اعضای خانواده</summary><div id="member-rows">' +
    (student.members || []).map((member,index) => memberRow(index,member)).join('') + '</div><div class="actions">' +
    btn('افزودن عضو خانواده','add-member',{image:'plus'}) + '</div><div class="form-grid"><label class="field span-all">توضیح شغل آزاد والدین<textarea name="freeJob" rows="2">' +
    text(student.freeJob) + '</textarea></label></div></details>' +
    '<details class="card"><summary>مدرسه و رفت‌وآمد</summary><div class="form-grid">' + fields(schoolFields,student) +
    dropdown('transport','نحوهٔ تردد',transport,student.transport) + '</div></details>' +
    '<details class="card" open><summary>عکس پرسنلی</summary><div class="photo-guide">' +
    '<figure><img class="guide-photo" src="' + goodExample + '" alt="چهره روبه‌رو در وسط کادر"><figcaption>مناسب</figcaption></figure>' +
    '<figure><img class="guide-photo" src="' + badExample + '" alt="چهره نزدیک لبهٔ کادر"><figcaption>نامناسب</figcaption></figure>' +
    '<div><strong>چهرهٔ روبه‌رو، در مرکز کادر</strong><p class="muted">از زمینهٔ ساده و نور یکنواخت استفاده کنید. JPG، PNG یا WebP تا ۱۲ مگابایت.</p></div></div>' +
    '<div class="form-grid"><label class="field span-all">بارگذاری عکس نمونه<input type="file" id="family-upload" accept="image/jpeg,image/png,image/webp"></label></div>' +
    '<div class="actions">' + btn('استفاده از عکس نمونه','sample-photo',{compact:true}) + '<span id="family-preview">' +
    (student.photo ? '<img alt="عکس فعلی پروندهٔ نمونه" src="' + text(student.photo) + '">' : '') + '</span></div>' +
    (student.photoReason ? '<p class="muted"><strong>علت بازگشت عکس</strong> ' + text(student.photoReason) + '</p>' : '') +
    '</details><div class="actions"><button type="submit" class="button primary">ثبت فرم خانواده</button><span class="muted">نام، نام خانوادگی، کد ملی و کلاس برای ثبت فرم لازم است.</span></div></form>';
}
function openFamily(id) {
  if (id !== undefined) familyId = id;
  renderFamily();
  setRole('family');
}
function setRole(next) {
  role = next;
  document.querySelectorAll('[data-role]').forEach(button => button.setAttribute('aria-pressed',String(button.dataset.role === role)));
  document.querySelector('#staff').hidden = role !== 'staff';
  familyView.hidden = role !== 'family';
  if (role === 'staff') renderStaff();
  else if (!familyView.hasChildNodes()) renderFamily();
}
function jump(next) {
  view = next;
  setRole('staff');
}
function setPhotoPreview(task) {
  familyImageTask = task;
  const preview = document.querySelector('#family-preview');
  task.then(image => {
    if (task !== familyImageTask || !preview.isConnected) return;
    if (image) preview.innerHTML = '<img alt="پیش‌نمایش عکس انتخاب‌شده" src="' + text(image) + '">';
  }).catch(error => {
    if (task !== familyImageTask || !preview.isConnected) return;
    document.querySelector('#family-upload').value = '';
    familyImageTask = null;
    preview.textContent = '';
    notify(error.message);
  });
}
function readImage(file) {
  if (!['image/jpeg','image/png','image/webp'].includes(file.type) || file.size > 12 * 1024 * 1024) {
    return Promise.reject(new Error('یک تصویر JPG، PNG یا WebP تا ۱۲ مگابایت انتخاب کنید.'));
  }
  return new Promise((resolve,reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('فایل خوانده نشد.'));
    reader.onload = () => loadImage(reader.result).then(() => resolve(reader.result),reject);
    reader.readAsDataURL(file);
  });
}
function validateFamily(values, existing) {
  if (!values.first || !values.last || !classes.includes(values.grade)) return ['first','نام، نام خانوادگی و کلاس را وارد کنید.'];
  if (!/^\d{10}$/.test(values.id)) return ['id','کد ملی باید ۱۰ رقم داشته باشد.'];
  if (!existing && get(values.id)) return ['id','این کد ملی در فهرست هست. پروندهٔ موجود را از بالای فرم انتخاب کنید.'];
  if (values.birth && !/^\d{4}\/(0?[1-9]|1[0-2])\/(0?[1-9]|[12]\d|3[01])$/.test(values.birth)) return ['birth','تاریخ را به صورت سال/ماه/روز وارد کنید.'];
  if (values.postal && !/^\d{10}$/.test(values.postal)) return ['postal','کد پستی باید ۱۰ رقم داشته باشد یا خالی باشد.'];
  for (const [name,label,type] of contactFields) {
    if (type === 'mobile' && values[name] && !/^09\d{9}$/.test(values[name])) {
      return [name,label + ' باید ۱۱ رقم داشته باشد و با ۰۹ شروع شود.'];
    }
  }
  return null;
}
async function submitFamily(form) {
  const values = Object.fromEntries([...new FormData(form)].map(([key,value]) => [key, String(value).trim()]));
  for (const [name,,type] of [...identityFields,...contactFields]) {
    if (['id','birth','mobile','postal','numeric'].includes(type)) values[name] = digits(values[name]);
  }
  const existing = get(familyId);
  const error = validateFamily(values,existing);
  if (error) {
    const field = form.elements.namedItem(error[0]);
    field.closest('details').open = true;
    field.focus();
    notify(error[1]);
    return;
  }
  const members = [...form.querySelectorAll('.family-member')].map(row => Object.fromEntries(
    [...row.querySelectorAll('input')].map(input => [input.name.split('-').at(-1), input.value.trim()])
  )).filter(member => Object.values(member).some(Boolean));
  for (const key of Object.keys(values)) if (key.startsWith('member-')) delete values[key];
  const submit = form.querySelector('[type=submit]');
  submit.disabled = true;
  try {
    const image = await familyImageTask;
    if (!form.isConnected) return;
    const updated = {
      ...existing, ...values, submitted:true, members,
      photo:image || existing?.photo || '',
      photoStatus:image ? 'review' : existing?.photoStatus || 'missing',
      photoReason:image ? '' : existing?.photoReason || '',
      contacted:existing?.contacted || ''
    };
    if (existing) Object.assign(existing,updated);
    else students.push(updated);
    familyId = updated.id;
    renderFamily();
    notify('فرم آزمایشی ذخیره شد. پرونده در میز کار معاون اجرایی قابل مشاهده است.');
  } catch (error) {
    notify(error.message);
  } finally { submit.disabled = false; }
}

function showDialog(title, body) {
  dialog.setAttribute('aria-labelledby','dialog-title');
  dialog.innerHTML = '<div class="dialog-head"><h2 id="dialog-title">' + text(title) +
    '</h2>' + btn('بستن','close',{compact:true}) + '</div><div class="dialog-body">' + body + '</div>';
  if (!dialog.open) dialog.showModal();
}
function showDetails(student) {
  const definitions = [...identityFields,...contactFields,...schoolFields].filter(([key]) => !['first','last'].includes(key));
  const values = [['کلاس',student.grade], ['وضعیت عکس',photoLabels[student.photoStatus][0]],
    ...definitions.filter(([key]) => student[key] || key in tracked).map(([key,label]) => [label,student[key]]),
    ['نشانی منزل',student.address], ['مسیر منزل',student.directions], ['نوع مسکن',housing[student.housing]],
    ['رفت‌وآمد',transport[student.transport]], ['توضیح شغل والدین',student.freeJob]];
  const detail = '<dl class="detail-list">' + values.filter(([label,value]) => value || ['نشانی منزل'].includes(label) ||
    Object.values(tracked).includes(label)).map(([label,value]) => '<div><dt>' + text(label) + '</dt><dd>' + text(value || '—') + '</dd></div>').join('') + '</dl>';
  const people = student.members.map(member => '<li>' + text(memberFields.map(([key]) => member[key]).filter(Boolean).join('، ')) + '</li>').join('');
  showDialog(fullName(student),detail + (people ? '<h3>اعضای خانواده</h3><ul>' + people + '</ul>' : '') +
    '<div class="actions">' + btn('باز کردن فرم خانواده','family-open',{id:student.id,primary:true}) + '</div>');
}
function showReminder(student) {
  const missing = gaps(student).map(([,value]) => value).join('، ');
  const reminder = 'ولی گرامی ' + fullName(student) + '، لطفاً برای تکمیل پروندهٔ آغاز سال این موارد را در فرم خانواده تکمیل کنید.\n' +
    missing + (student.photoReason ? '\nتوضیح عکس: ' + student.photoReason : '') + '\nبا سپاس، ' + school;
  const contacts = [student.fatherMobile,student.motherMobile,student.emergencyMobile].filter(Boolean).join('، ');
  showDialog('پیگیری ' + fullName(student),
    '<p class="muted">شماره‌های موجود <bdi>' + text(contacts || '—') + '</bdi></p>' +
    '<label class="field">متن آمادهٔ یادآوری<textarea id="reminder-text" rows="5">' + text(reminder) + '</textarea></label>' +
    '<div class="actions">' + btn('کپی متن','copy-reminder') + btn('ثبت انجام پیگیری','mark-contact',{id:student.id,primary:true}) + '</div>');
}
function showPhoto(student) {
  showDialog('عکس ' + fullName(student),photoChip(student) +
    '<img class="dialog-photo" alt="عکس نمونهٔ ' + text(fullName(student)) + '" src="' + text(student.photo) + '">' +
    '<label class="field">دلیل بازگشت برای اصلاح<textarea id="photo-reason" rows="2">' + text(student.photoReason) +
    '</textarea></label><div class="actions">' + btn('تأیید عکس','approve',{id:student.id,primary:true}) +
    btn('بازگشت برای اصلاح','return-photo',{id:student.id}) + '</div>');
}

function printMarkup(kind) {
  const selected = students.filter(student => student.grade === reportClass).sort(alphabetical);
  if (kind === 'roster') {
    return '<div class="roster-sheet"><h1>لیست کلاسی ' + text(reportClass) + '</h1><p>' + school + ' • سال تحصیلی ' + year +
      '</p><table class="roster-table"><thead><tr><th>ردیف</th><th>نام خانوادگی</th><th>نام</th>' +
      '<th></th>'.repeat(columns) + '</tr></thead><tbody>' +
      selected.map((student,index) => '<tr><td>' + number(index + 1) + '</td><td>' + text(student.last) + '</td><td>' +
      text(student.first) + '</td>' + '<td></td>'.repeat(columns) + '</tr>').join('') + '</tbody></table></div>';
  }
  const headers = array => '<thead><tr>' + array.map(label => '<th>' + label + '</th>').join('') + '</tr></thead>';
  const incident = '<table class="incident-table">' + headers(['ردیف','تاریخ','شرح مورد','اقدام']) + '<tbody>' +
    Array.from({length:6},(_,index) => '<tr><td>' + number(index + 1) + '</td><td></td><td></td><td></td></tr>').join('') + '</tbody></table>';
  const absence = '<table class="absence-table">' +
    headers(['روز / ماه',...Array.from({length:31},(_,index) => number(index + 1)),'جمع م','جمع غ']) + '<tbody>' +
    months.map(month => '<tr><th scope="row">' + month + '</th>' + '<td></td>'.repeat(33) + '</tr>').join('') + '</tbody></table>';
  const actions = [
    ['تذکر و اخطار شفاهی به‌طور خصوصی','اخطار کتبی و اطلاع به ولی دانش‌آموز'],
    ['تذکر و اخطار شفاهی در حضور کلاس','اخراج موقت از مدرسه با اطلاع ولی'],
    ['تغییر کلاس با اطلاع ولی دانش‌آموز','انتقال به مدرسهٔ دیگر']
  ];
  const actionTable = '<table class="action-table">' + headers(['شرح اقدام','تاریخ','شرح اقدام','تاریخ']) + '<tbody>' +
    actions.map(([first,second]) => '<tr><td>' + first + '</td><td></td><td>' + second + '</td><td></td></tr>').join('') +
    '</tbody></table>';
  return selected.filter(student => !reportPerson || student.id === reportPerson).map(student =>
    '<div class="discipline-sheet"><h1>فرم ثبت موارد انضباطی و اخلاقی دانش‌آموز</h1><p>' + school + ' • سال تحصیلی ' + year +
    '</p><table><tbody><tr><th>نام و نام خانوادگی</th><td>' + text(fullName(student)) + '</td><th>موبایل پدر</th><td><bdi>' +
    text(student.fatherMobile || '—') + '</bdi></td></tr><tr><th>پایه و شعبه</th><td>' + text(student.grade) +
    '</td><th>موبایل مادر</th><td><bdi>' + text(student.motherMobile || '—') +
    '</bdi></td></tr><tr><th>نشانی محل سکونت</th><td colspan="3">' + text(student.address || '—') +
    '</td></tr></tbody></table><h2>موارد انضباطی، اخلاقی و کم‌کاری درسی</h2>' + incident +
    '<h2>غیبت‌ها (م = موجه، غ = غیرموجه)</h2>' + absence +
    '<h2>اقدامات انضباطی</h2>' + actionTable + '</div>').join('');
}

function loadImage(source) {
  return new Promise((resolve,reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('تصویر باز نشد. یک فایل تصویری سالم انتخاب کنید.'));
    image.src = source;
  });
}
function toJpeg(canvas, quality) {
  return new Promise((resolve,reject) => canvas.toBlob(blob => {
    if (blob?.type === 'image/jpeg') resolve(blob);
    else reject(new Error('مرورگر نتوانست فایل JPG بسازد.'));
  }, 'image/jpeg', quality));
}
async function resizePhoto(source, maxBytes) {
  const image = await loadImage(source);
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  const longest = Math.max(image.naturalWidth,image.naturalHeight);
  let edge = Math.min(1200,longest);
  const minimum = Math.min(56,edge);
  while (edge >= minimum) {
    canvas.width = Math.max(1,Math.round(image.naturalWidth * edge / longest));
    canvas.height = Math.max(1,Math.round(image.naturalHeight * edge / longest));
    context.fillStyle = '#fff';
    context.fillRect(0,0,canvas.width,canvas.height);
    context.drawImage(image,0,0,canvas.width,canvas.height);
    const high = await toJpeg(canvas,.92);
    if (high.size <= maxBytes) return high;
    let lowQuality = .20;
    let highQuality = .92;
    let best = await toJpeg(canvas,lowQuality);
    if (best.size <= maxBytes) {
      for (let attempt = 0; attempt < 7; attempt++) {
        const quality = (lowQuality + highQuality) / 2;
        const candidate = await toJpeg(canvas,quality);
        if (candidate.size <= maxBytes) {
          lowQuality = quality;
          best = candidate;
        } else highQuality = quality;
      }
      return best;
    }
    if (edge === minimum) break;
    edge = Math.max(minimum,Math.floor(edge * .72));
  }
  throw new Error('عکس در سقف تعیین‌شده جا نشد. سقف حجم را افزایش دهید.');
}

// JPEGs are already compressed. Store them in a standard ZIP without recompression.
function crc32(bytes) {
  let crc = 0xffffffff;
  for (const byte of bytes) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
  }
  return (crc ^ 0xffffffff) >>> 0;
}
function zipHeader(length, fields) {
  const bytes = new Uint8Array(length);
  const view = new DataView(bytes.buffer);
  for (const [offset,size,value] of fields) {
    if (size === 2) view.setUint16(offset,value,true);
    else view.setUint32(offset,value,true);
  }
  return bytes;
}
function makeZip(entries) {
  const local = [];
  const central = [];
  const date = ((new Date().getFullYear() - 1980) << 9) | ((new Date().getMonth() + 1) << 5) | new Date().getDate();
  let offset = 0;
  let centralSize = 0;
  for (const {name, bytes} of entries) {
    const filename = new TextEncoder().encode(name);
    const crc = crc32(bytes);
    const header = zipHeader(30,[[0,4,0x04034b50],[4,2,20],[12,2,date],[14,4,crc],
      [18,4,bytes.length],[22,4,bytes.length],[26,2,filename.length]]);
    const directory = zipHeader(46,[[0,4,0x02014b50],[4,2,20],[6,2,20],[14,2,date],[16,4,crc],
      [20,4,bytes.length],[24,4,bytes.length],[28,2,filename.length],[42,4,offset]]);
    local.push(header,filename,bytes);
    central.push(directory,filename);
    offset += header.length + filename.length + bytes.length;
    centralSize += directory.length + filename.length;
  }
  const end = zipHeader(22,[[0,4,0x06054b50],[8,2,entries.length],[10,2,entries.length],
    [12,4,centralSize],[16,4,offset]]);
  return new Blob([...local,...central,end],{type:'application/zip'});
}
function download(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url),30_000);
}
let photoBusy = false;
async function exportPhotos(id, trigger) {
  const maxKB = Number(digits(photoLimit).trim());
  if (!Number.isInteger(maxKB) || maxKB < 1 || maxKB > 5000) {
    notify('سقف حجم را به صورت یک عدد صحیح از ۱ تا ۵۰۰۰ کیلوبایت وارد کنید.');
    document.querySelector('#photo-limit').focus();
    return;
  }
  if (photoBusy) return;
  const selected = (id ? [get(id)] : rowsForView()).filter(student => student?.photoStatus === 'approved');
  if (!selected.length) return;
  const snapshot = selected.map(({id, photo, first, last}) => ({id,photo,first,last}));
  photoBusy = true;
  trigger.disabled = true;
  notify('در حال آماده‌سازی عکس‌ها…');
  try {
    const entries = [];
    for (const student of snapshot) {
      let blob;
      try {
        blob = await resizePhoto(student.photo,maxKB * 1000);
      } catch (error) {
        throw new Error(fullName(student) + ' — ' + error.message);
      }
      const name = student.id + '.jpg';
      if (id) download(blob,name);
      else entries.push({name,bytes:new Uint8Array(await blob.arrayBuffer())});
    }
    if (!id) download(makeZip(entries),'student-portraits.zip');
    notify(number(snapshot.length) + ' عکس آماده شد.');
  } catch (error) {
    notify(error.message);
  } finally {
    photoBusy = false;
    trigger.disabled = false;
    if (role === 'staff' && view === 'photos') {
      document.querySelector('[data-action=zip]').disabled = !rowsForView().some(student => student.photoStatus === 'approved');
    }
  }
}

document.querySelectorAll('[data-icon]').forEach(element => { element.innerHTML = icon(element.dataset.icon); });
document.addEventListener('click', async event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.role) setRole(button.dataset.role);
  if (button.dataset.view) jump(button.dataset.view);
  const {action,id} = button.dataset;
  if (!action) return;
  const student = get(id);
  switch (action) {
    case 'family-open':
      if (dialog.open) dialog.close();
      openFamily(id ?? '');
      break;
    case 'family-returned':
      openFamily(id);
      break;
    case 'all-students':
    case 'complete-students':
      filters.students = {query:'',grade:'',status:action === 'complete-students' ? 'complete' : ''};
      jump('students');
      break;
    case 'show-followup':
      filters.followup = {query:'',grade:'',status:''};
      jump('followup');
      break;
    case 'show-review':
      filters.photos = {query:'',grade:'',status:'review'};
      jump('photos');
      break;
    case 'details': showDetails(student); break;
    case 'reminder': showReminder(student); break;
    case 'photo-review': showPhoto(student); break;
    case 'close': dialog.close(); break;
    case 'copy-reminder': {
      const field = document.querySelector('#reminder-text');
      try {
        await navigator.clipboard.writeText(field.value);
        notify('متن یادآوری کپی شد.');
      } catch {
        field.focus();
        field.select();
        field.setSelectionRange(0,field.value.length);
        if (document.execCommand('copy')) notify('متن یادآوری کپی شد.');
        else notify('متن انتخاب شد. برای کپی از Ctrl+C استفاده کنید.');
      }
      break;
    }
    case 'mark-contact':
      student.contacted = new Intl.DateTimeFormat('fa-IR',{dateStyle:'short',timeStyle:'short'}).format(new Date());
      dialog.close();
      renderStaff();
      notify('پیگیری پرونده ثبت شد.');
      break;
    case 'approve':
    case 'return-photo': {
      const field = document.querySelector('#photo-reason');
      const reason = field.value.trim();
      if (action === 'return-photo' && !reason) {
        field.setCustomValidity('دلیل بازگشت عکس را وارد کنید.');
        field.addEventListener('input',() => field.setCustomValidity(''),{once:true});
        field.reportValidity();
        return;
      }
      student.photoStatus = action === 'approve' ? 'approved' : 'returned';
      student.photoReason = action === 'approve' ? '' : reason;
      dialog.close();
      renderStaff();
      notify(action === 'approve' ? 'عکس تأیید شد.' : 'دلیل اصلاح در فرم خانواده نمایش داده می‌شود.');
      break;
    }
    case 'sample-photo':
      document.querySelector('#family-upload').value = '';
      setPhotoPreview(Promise.resolve(goodExample));
      break;
    case 'add-member':
      document.querySelector('#member-rows').insertAdjacentHTML('beforeend',memberRow(memberIndex++));
      document.querySelector('.family-member:last-child input').focus();
      break;
    case 'remove-member':
      button.closest('.family-member').remove();
      document.querySelector('[data-action=add-member]').focus();
      break;
    case 'one-photo':
    case 'zip':
      await exportPhotos(id,button);
      break;
    case 'print-roster':
    case 'print-discipline':
      printout.innerHTML = printMarkup(action === 'print-roster' ? 'roster' : 'discipline');
      await document.fonts.ready;
      window.print();
      break;
  }
});
document.addEventListener('input', event => {
  const control = event.target;
  const key = control.dataset.filter;
  if (key) {
    filters[view][key] = control.value;
    updateRows();
  }
  if (control.id === 'photo-limit') photoLimit = control.value;
});
document.addEventListener('change', event => {
  const control = event.target;
  if (control.id === 'report-class') {
    reportClass = control.value;
    renderReports();
    document.querySelector('#report-class').focus();
  }
  if (control.id === 'report-person') reportPerson = control.value;
  if (control.id === 'family-person') {
    openFamily(control.value);
    document.querySelector('#family-person').focus();
  }
  if (control.id === 'family-upload' && control.files[0]) setPhotoPreview(readImage(control.files[0]));
});
document.addEventListener('submit', event => {
  if (!event.target.matches('#enrolment')) return;
  event.preventDefault();
  submitFamily(event.target);
});
renderStaff();



