const students = [
  ['990000001', 'پارسا نیک‌روش', 'a'], ['990000002', 'آراد فرهمند', 'b'],
  ['990000003', 'کیان سپهری', 'a'], ['990000004', 'سام رایان‌مهر', 'b'],
  ['990000005', 'نوید یزدان‌جو', 'a'], ['990000006', 'رادین نوبهار', 'b'],
  ['990000007', 'امیر شایان‌نیا', 'a'], ['090000008', 'آبتین کیان‌پور', 'b']
];
const fields = { mostamar1: 'مستمر اول', nimeh1: 'پایانی اول' };
const groups = { a: 'الف', b: 'ب' };
const courseLabel = 'علوم تجربی، هفتم ۱';
const term = 'نوبت اول';
const initial = { mostamar1: Object.fromEntries(students.map(([code], index) =>
  [code, ['18.50', '17', '20', '16.25', '19', '18', '0', '19.75'][index]])), nimeh1: {} };
const storageKey = 'daftaryar:multi-teacher-demo:v1';
const role = document.querySelector('#role');
const view = document.querySelector('#view');
const escape = value => String(value ?? '').replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const fa = value => Number(value).toLocaleString('fa-IR');
let field = 'mostamar1';
let screen = 'main';
let scores = initial;
let bookmark = '';
try { scores = JSON.parse(sessionStorage.getItem(storageKey)) || initial; } catch {}

function heading(title) {
  return `<section class="heading"><div><p class="context">${courseLabel} · ${term}</p><h1>${title}</h1></div>
    <nav class="tabs" aria-label="ستون نمره">${Object.entries(fields).map(([key, label]) =>
      `<button type="button" class="${key === field ? 'primary' : 'quiet'}" data-field="${key}" aria-pressed="${key === field}">${label}</button>`).join('')}</nav></section>`;
}

function teacher() {
  const group = students.filter(student => student[2] === role.value);
  return heading('ورود نمرهٔ گروه ' + groups[role.value]) + `<section class="card">
    <div class="section-top"><h2>${fields[field]}</h2><p>${fa(group.length)} دانش‌آموز</p></div>
    <form id="grades"><div class="table-wrap"><table><thead><tr><th>دانش‌آموز</th><th>کد دانش‌آموز</th><th>نمره از ۲۰</th></tr></thead><tbody>
    ${group.map(([code, name]) => `<tr><th scope="row">${name}</th><td><bdi>${code}</bdi></td>
      <td><input class="grade" name="${code}" type="text" inputmode="decimal" maxlength="8" dir="ltr" aria-label="نمرهٔ ${name}" value="${escape(scores[field][code])}"></td></tr>`).join('')}
    </tbody></table></div><div class="form-actions"><button class="primary">ذخیرهٔ نمره‌های گروه</button><span role="status"></span></div></form></section>`;
}

function office() {
  const grades = students.filter(([code]) => scores[field][code] !== undefined)
    .map(([code]) => ({ code, score: scores[field][code] }));
  const packet = grades.length ? JSON.stringify({ version: 1, mode: 'demo', courseLabel, term, field,
    roster: students.map(([code]) => code), grades }) : '';
  return heading('بازبینی نمره‌های کلاس') + `<div class="office-layout"><section class="card">
    <div class="section-top"><h2>فهرست نمره‌ها</h2><p>${fa(grades.length)} از ${fa(students.length)} نمره وارد شده</p></div>
    <div class="table-wrap"><table><thead><tr><th>دانش‌آموز</th><th>کد دانش‌آموز</th><th>گروه</th><th>نمره</th></tr></thead><tbody>
    ${students.map(([code, name, group]) => `<tr><th scope="row">${name}</th><td><bdi>${code}</bdi></td><td>${groups[group]}</td>
      <td>${scores[field][code] === undefined ? '<span class="missing">وارد نشده</span>' : '<bdi class="score">' + escape(scores[field][code]) + '</bdi>'}</td></tr>`).join('')}
    </tbody></table></div></section>
    <section class="card transfer"><h2>انتقال نمره‌ها</h2><p>بسته را کپی کنید و در صفحهٔ آزمایش، در ستون ${fields[field]} وارد کنید.</p>
    <label for="package">بستهٔ ساختگی نمره</label><textarea id="package" dir="ltr" rows="3" readonly>${escape(packet)}</textarea>
    <button class="primary" type="button" data-copy="package"${packet ? '' : ' disabled'}>کپی بسته</button>
    <button class="secondary" type="button" data-screen="simulator">باز کردن صفحهٔ آزمایش</button>
    <p role="status" id="copy-result"></p>
    <details><summary>نصب نشانک در مرورگر</summary><p>پیوند نشانک را روی نوار نشانک‌ها بکشید یا آدرس زیر را در URL یک نشانک جدید بچسبانید.</p>
    <a id="bookmark-link" class="secondary"${bookmark ? ` href="${escape(bookmark)}"` : ''}>گرفتن فهرست و ورود نمره</a>
    <label for="bookmark-address">آدرس نشانک</label><textarea id="bookmark-address" readonly dir="ltr" rows="2">${escape(bookmark)}</textarea>
    <button type="button" class="secondary" data-copy="bookmark-address">کپی آدرس نشانک</button></details>
    </section></div>`;
}

function simulator() {
  return heading('آزمون ورود نمره') + `<section class="card test-info">
    <popup-course-group><label>درس و کلاس<input id="prsname" readonly value="${courseLabel}"></label></popup-course-group>
    <div id="combo-box-shift"><label>نوبت<input role="combobox" readonly value="${term}"></label></div>
    <button class="secondary" type="button" data-screen="main">بازگشت به فهرست</button></section>
    <section class="card"><div class="section-top"><h2>ستون فعال · ${fields[field]}</h2><button class="primary" type="button" data-demo-import>وارد کردن بستهٔ نمره</button></div>
    <div class="k-grid table-wrap"><table><thead><tr><th>ردیف</th><th data-field="studentId">کد دانش‌آموز</th><th data-field="lName">نام خانوادگی</th><th data-field="name">نام</th><th data-field="mostamar1">مستمر اول</th><th data-field="nimeh1">پایانی اول</th></tr></thead><tbody>
    ${[...students].reverse().map(([code, name], i) => {
      const [first, ...last] = name.split(' ');
      return `<tr data-uid="demo-${i}"><td>${fa(i + 1)}</td><td><bdi>${code}</bdi></td><td>${last.join(' ')}</td><td>${first}</td>
        ${Object.entries(fields).map(([key, label]) => `<td><input type="text" class="grade ${key}" aria-label="${label} ${name}" dir="ltr" inputmode="decimal" maxlength="5"${key === field ? '' : ' disabled'}></td>`).join('')}</tr>`;
    }).join('')}</tbody></table></div>
    <div class="form-actions"><label>مجموع نمرات<input id="manual-total" class="grade" type="text" inputmode="decimal" dir="ltr"></label>
    <button class="secondary" type="button" id="simulation-save">ثبت آزمایشی</button><span id="simulation-status" role="status"></span></div></section>`;
}

function render() {
  view.innerHTML = role.value === 'office' ? (screen === 'simulator' ? simulator() : office()) : teacher();
}

role.addEventListener('change', () => { screen = 'main'; render(); });
view.addEventListener('click', async event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.field) { field = button.dataset.field; render(); }
  if (button.dataset.screen) { screen = button.dataset.screen; render(); }
  if (button.dataset.copy) {
    const input = document.getElementById(button.dataset.copy);
    if (!input.value) return;
    const status = document.querySelector('#copy-result');
    try { await navigator.clipboard.writeText(input.value); status.textContent = 'متن کپی شد.'; }
    catch { input.select(); status.textContent = 'متن انتخاب شد. برای کپی Ctrl+C را بزنید.'; }
  }
  if (button.id === 'simulation-save') {
    document.querySelector('#simulation-status').textContent = document.querySelector('#manual-total').value.trim()
      ? 'دکمهٔ ثبت آزمایشی زده شد. این نمایش به سیدا متصل نیست.' : 'ابتدا مجموع را وارد کنید.';
  }
});
view.addEventListener('submit', event => {
  if (event.target.id !== 'grades') return;
  event.preventDefault();
  const status = event.target.querySelector('[role=status]');
  const normalize = value => value.trim().replace(/[۰-۹]/g, char => String(char.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, char => String(char.charCodeAt(0) - 0x0660)).replace(/٫/g, '.');
  const entries = Array.from(new FormData(event.target), ([code, value]) => [code, normalize(value)]);
  if (entries.some(([, value]) => value && (!/^\d{1,2}(?:\.\d{1,2})?$/.test(value) || Number(value) > 20))) {
    status.textContent = 'نمره را بین صفر و ۲۰ و با حداکثر دو رقم اعشار وارد کنید.';
    return;
  }
  for (const [code, score] of entries) {
    if (score) scores[field][code] = score;
    else delete scores[field][code];
  }
  try { sessionStorage.setItem(storageKey, JSON.stringify(scores)); } catch {}
  status.textContent = 'نمره‌های گروه ذخیره شد.';
});
render();
fetch('./importer.js').then(response => {
  if (!response.ok) throw new Error('bookmark unavailable');
  return response.text();
}).then(source => {
  bookmark = 'javascript:' + encodeURIComponent(source.trim()).replace(/'/g, '%27');
  const field = document.querySelector('#bookmark-address');
  if (field) field.value = bookmark;
  document.querySelector('#bookmark-link')?.setAttribute('href', bookmark);
}).catch(() => {});
