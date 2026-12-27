(() => {
  const localDemo = ['127.0.0.1', 'localhost'].includes(location.hostname) && location.pathname === '/simulator';
  const publicDemo = location.origin === 'https://temp0x001.github.io' &&
    /^\/daftaryar\/demo\/multi-teacher-grades\/(?:index\.html)?$/.test(location.pathname) &&
    document.documentElement.hasAttribute('data-daftaryar-demo');
  const demo = localDemo || publicDemo;
  const sida = location.origin === 'https://sida.medu.ir' && location.hash === '#/scoreClassTeacher';
  const normalize = value => String(value ?? '').normalize('NFKC').replace(/[يى]/g, 'ی').replace(/ك/g, 'ک')
    .replace(/[\u200c\u200e\u200f]/g, '').replace(/\s+/g, ' ').trim();
  const digits = value => normalize(value)
    .replace(/[۰-۹]/g, digit => String(digit.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, digit => String(digit.charCodeAt(0) - 0x0660)).replace(/٫/g, '.');
  const codePattern = /^[0-9]{1,20}$/;

  function readClass() {
    const course = document.querySelector('popup-course-group input#prsname');
    const shift = document.querySelector('#combo-box-shift [role=combobox]');
    const courseLabel = normalize(course?.value);
    const term = normalize(shift?.value);
    const grids = Array.from(document.querySelectorAll('.k-grid')).filter(grid => grid.getClientRects().length &&
      grid.querySelector('th[data-field="studentId"]'));
    if (!courseLabel || !term || grids.length !== 1) throw new Error('درس و کلاس و نوبت را انتخاب کنید تا فهرست سیدا نمایش داده شود.');
    const [grid] = grids;
    if (grid.querySelector('.k-loading-mask')) throw new Error('جدول سیدا هنوز در حال بارگذاری است.');
    const heads = [...grid.querySelectorAll('th[data-field]')];
    const index = field => heads.find(h => h.getAttribute('data-field') === field)?.cellIndex;
    const codeIndex = index('studentId'), nameIndex = index('name'), lastIndex = index('lName');
    const rows = new Map();
    for (const row of grid.querySelectorAll('tbody tr[data-uid]')) {
      if (!row.getClientRects().length) continue;
      const code = digits(row.cells[codeIndex]?.textContent);
      const name = normalize(`${row.cells[nameIndex]?.textContent ?? ''} ${row.cells[lastIndex]?.textContent ?? ''}`);
      if (!codePattern.test(code) || rows.has(code) || !name) throw new Error('فهرست سیدا کد تکراری یا ردیف ناقص دارد.');
      rows.set(code, { row, name });
    }
    if (!rows.size) throw new Error('ردیف دانش‌آموزی در جدول دیده نشد.');
    const columns = Object.fromEntries(heads.flatMap(h => {
      const field = h.getAttribute('data-field');
      return /^(?:mostamar|nimeh)\d+$/i.test(field) ? [[field, normalize(h.textContent)]] : [];
    }));
    return { grid, courseLabel, term, columns, rows };
  }

  function activeEditor(row) {
    return Array.from(row.querySelectorAll('input[type="text"]'))
      .filter(input => input.getClientRects().length && !input.disabled && !input.readOnly &&
        Array.from(input.classList).some(name => /^(?:mostamar|nimeh)\d+$/i.test(name)));
  }

  function readPackage(raw) {
    let data;
    try { data = JSON.parse(raw); } catch { throw new Error('متن بستهٔ نمره باید JSON معتبر باشد.'); }
    if (data?.version !== 1 || data.mode !== (demo ? 'demo' : 'sida') ||
        typeof data.courseLabel !== 'string' || !normalize(data.courseLabel) ||
        typeof data.term !== 'string' || !normalize(data.term) ||
        typeof data.field !== 'string' || !/^(?:mostamar|nimeh)\d+$/i.test(data.field) ||
        !Array.isArray(data.roster) || !Array.isArray(data.grades) || !data.roster.length || !data.grades.length) {
      throw new Error(demo ? 'بستهٔ ساختگی این نمونه را وارد کنید.' : 'برای فرم واقعی سیدا، بستهٔ همان کلاس و درس لازم است.');
    }
    const roster = new Set(data.roster);
    if (roster.size !== data.roster.length || data.roster.some(code => typeof code !== 'string' || !codePattern.test(code))) {
      throw new Error('کدهای فهرست بسته معتبر و یکتا نیستند.');
    }
    const grades = new Map();
    for (const row of data.grades) {
      const { code, score } = row ?? {};
      if (!roster.has(code) || grades.has(code) || typeof score !== 'string' ||
          !/^\d{1,2}(?:\.\d{1,2})?$/.test(score) || Number(score) > 20) {
        throw new Error('بسته دارای نمرهٔ نامعتبر یا کد تکراری است.');
      }
      grades.set(code, score);
    }
    return { ...data, roster, grades };
  }

  function identify(data) {
    const current = readClass();
    if (current.courseLabel !== normalize(data.courseLabel) || current.term !== normalize(data.term)) {
      throw new Error('عنوان انتخاب‌شدهٔ درس یا نوبت با بستهٔ نمره یکسان نیست.');
    }
    if (!Object.hasOwn(current.columns, data.field)) throw new Error('ستون نمره در جدول پیدا نشد.');
    if (current.rows.size !== data.roster.size || [...current.rows.keys()].some(code => !data.roster.has(code))) {
      throw new Error('کدهای جدول با فهرست کامل بسته یکی نیستند. کلاس یا صفحه‌بندی را بررسی کنید.');
    }
    const rows = new Map();
    for (const [code, { row, name }] of current.rows) {
      const inputs = activeEditor(row);
      if (inputs.length !== 1 || !inputs[0].classList.contains(data.field)) {
        throw new Error('ابتدا ستون مربوط به بسته را برای ورود نمره فعال کنید.');
      }
      rows.set(code, { input: inputs[0], name });
    }
    return rows;
  }

  function element(tag, value) {
    const node = document.createElement(tag);
    if (value !== undefined) node.textContent = value;
    return node;
  }

  function rosterPackage() {
    const { grid, courseLabel, term, columns, rows } = readClass();
    const pager = grid.querySelector('.k-pager-info');
    if (pager) {
      const range = digits(pager.textContent).match(/^(\d+)\s*[-–]\s*(\d+)\s+از\s+(\d+)/);
      const full = range && Number(range[1]) === 1 &&
        (rows.size === Number(range[3]) || (Number(range[2]) < Number(range[3]) && rows.size < Number(range[2])));
      if (!full) throw new Error('تمام ردیف‌های کلاس در صفحهٔ نخست قابل تأیید نیستند. اندازهٔ صفحه را بزرگ‌تر کنید.');
    }
    const fields = Object.keys(columns).filter(field => Array.from(rows.values()).every(({ row }) => {
      const inputs = activeEditor(row);
      return inputs.length === 1 && inputs[0].classList.contains(field);
    }));
    if (fields.length !== 1) throw new Error('ابتدا یک ستون نمره را برای ورود نمره فعال کنید.');
    const [field] = fields;
    return {
      version: 1, mode: 'sida-roster', courseLabel, term, field, column: columns[field],
      students: Array.from(rows, ([code, { name }]) => ({ code, name }))
    };
  }

  function run() {
    if (!demo && !sida) {
      alert('نشانک را در صفحهٔ ورود نمرهٔ دبیران سیدا اجرا کنید.');
      return;
    }
    if (demo && !document.querySelector('[data-demo-import]')) return;
    if (document.getElementById('daftaryar-score-preview') || document.getElementById('daftaryar-score-paste')) return;
    const entry = element('dialog');
    entry.id = 'daftaryar-score-paste';
    entry.dir = 'rtl';
    entry.setAttribute('aria-label', 'ورود بستهٔ نمره');
    Object.assign(entry.style, { width: 'min(41rem, 90vw)', padding: '1.25rem', color: '#183b33', fontFamily: 'Vazirmatn, Tahoma, sans-serif' });
    const area = element('textarea');
    area.id = 'daftaryar-score-package';
    area.dir = 'ltr';
    area.rows = 5;
    area.style.width = '100%';
    const label = element('label', 'بستهٔ نمرهٔ آماده‌شده را بچسبانید.');
    label.htmlFor = area.id;
    const status = element('p');
    status.setAttribute('role', 'alert');
    const review = element('button', 'بررسی بسته');
    review.type = 'button';
    review.addEventListener('click', () => {
      try {
        const data = readPackage(area.value);
        const rows = identify(data);
        entry.close();
        preview(data, rows);
      } catch (error) {
        status.textContent = error.message;
      }
    });
    const cancel = element('button', 'بستن');
    cancel.type = 'button';
    cancel.addEventListener('click', () => entry.close());
    entry.addEventListener('close', () => entry.remove());
    entry.append(element('h3', 'ورود بستهٔ نمره'), label, area, status, review, ' ', cancel);
    if (sida) {
      const exportButton = element('button', 'گرفتن فهرست کلاس از سیدا');
      exportButton.type = 'button';
      exportButton.addEventListener('click', async () => {
        try {
          const roster = rosterPackage();
          area.value = JSON.stringify(roster);
          area.select();
          try {
            await navigator.clipboard.writeText(area.value);
            status.textContent = `فهرست ${roster.students.length.toLocaleString('fa-IR')} دانش‌آموز کپی شد. آن را در بخش «فهرست سیدا» وارد کنید.`;
          } catch {
            status.textContent = 'فهرست آماده و انتخاب شد. برای کپی Ctrl+C را بزنید.';
          }
        } catch (error) {
          status.textContent = error.message;
        }
      });
      entry.append(' ', exportButton);
    }
    document.body.append(entry);
    entry.showModal();
    area.focus();
  }

  function preview(data, rows) {
    const panel = element('dialog');
    panel.id = 'daftaryar-score-preview';
    panel.dir = 'rtl';
    panel.setAttribute('aria-label', 'پیش‌نمایش ورود نمره');
    Object.assign(panel.style, { width: 'min(41rem, 90vw)', maxHeight: '85vh', padding: '1.25rem', color: '#183b33', fontFamily: 'Vazirmatn, Tahoma, sans-serif' });
    panel.append(element('h3', 'پیش‌نمایش ورود نمره'));
    const status = element('p', `${data.term} · ${data.grades.size.toLocaleString('fa-IR')} نمره برای ${data.roster.size.toLocaleString('fa-IR')} دانش‌آموز`);
    status.setAttribute('role', 'status');
    panel.append(status);
    const list = element('ul');
    const changes = [];
    for (const [code, row] of rows) {
      if (!data.grades.has(code)) continue;
      const next = data.grades.get(code);
      const current = row.input.value;
      if (digits(current) !== '' && Number(digits(current)) === Number(next)) continue;
      const item = element('li', `${row.name || code} · ${current.trim() || 'خالی'} ← ${next}`);
      list.append(item);
      changes.push({ code, current, next });
    }
    panel.append(list);
    if (!changes.length) status.textContent = 'نمره‌های بسته از قبل در همین ستون دیده می‌شوند.';
    const conflicts = changes.some(change => change.current.trim());
    const approval = element('input');
    approval.type = 'checkbox';
    if (conflicts) {
      const label = element('label');
      label.append(approval, ' جایگزینی نمره‌های قبلیِ نشان‌داده‌شده را تأیید می‌کنم.');
      panel.append(label);
    }
    const actions = element('p');
    const apply = element('button', 'پر کردن همین ستون');
    apply.type = 'button';
    apply.disabled = !changes.length || conflicts;
    approval.addEventListener('change', () => { apply.disabled = !approval.checked; });
    apply.addEventListener('click', () => {
      apply.disabled = true;
      try {
        const fresh = identify(data);
        if (changes.some(change => fresh.get(change.code).input.value !== change.current)) {
          throw new Error('مقدار جدول پس از پیش‌نمایش تغییر کرده است. پیش‌نمایش را دوباره باز کنید.');
        }
        const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
        const EventType = window.Event;
        for (const change of changes) {
          const input = fresh.get(change.code).input;
          if (!input.isConnected || input.disabled || input.readOnly) throw new Error('جدول هنگام ورود نمره تغییر کرد. خانه‌های پرشده را بررسی کنید.');
          input.focus();
          setter.call(input, change.next);
          input.dispatchEvent(new EventType('input', { bubbles: true }));
          input.dispatchEvent(new EventType('change', { bubbles: true }));
          input.blur();
        }
        const updated = identify(data);
        if (changes.some(change => {
          const current = digits(updated.get(change.code).input.value);
          return current === '' || Number(current) !== Number(change.next);
        })) throw new Error('بعضی نمره‌ها در جدول باقی نماندند. قبل از ثبت، ستون را بررسی کنید.');
        status.textContent = `${changes.length.toLocaleString('fa-IR')} خانه پر شد. نمرات را بررسی کنید و مجموع و ثبت را در خود سیدا انجام دهید.`;
      } catch (error) {
        status.textContent = error.message;
      }
    });
    const close = element('button', 'بستن');
    close.type = 'button';
    close.addEventListener('click', () => panel.close());
    panel.addEventListener('close', () => panel.remove());
    actions.append(apply, ' ', close);
    panel.append(actions);
    document.body.append(panel);
    panel.showModal();
  }

  if (demo && document.currentScript?.src) {
    document.addEventListener('click', event => {
      if (event.target.closest('[data-demo-import]')) run();
    });
  } else {
    run();
  }
})();
