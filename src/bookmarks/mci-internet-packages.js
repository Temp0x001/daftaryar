(() => {
  if (location.origin !== 'https://my.mci.ir') {
    alert('این نشانک را پس از باز کردن فهرست بسته‌های اینترنت در همراه‌من اجرا کنید.');
    return;
  }

  const overlayId = 'daftaryar-mci-package-comparison';
  document.getElementById(overlayId)?.remove();

  const normalize = text => text
    .replace(/[\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '')
    .replace(/[\u200c\u200d]/g, ' ')
    .replace(/[يى]/g, 'ی').replace(/ك/g, 'ک')
    .replace(/[۰-۹]/g, digit => '۰۱۲۳۴۵۶۷۸۹'.indexOf(digit))
    .replace(/[٠-٩]/g, digit => '٠١٢٣٤٥٦٧٨٩'.indexOf(digit))
    .replace(/٫/g, '.').replace(/٬/g, ',');

  const volumePattern = /(\d+(?:\.\d+)?)\s*(گیگا|مگا)\s*بایت/g;
  const pricePattern = /(?:^|\n)\s*(\d[\d,]*(?:\.\d+)?)\s*(ریال|تومان)(?=\s|$)/;
  const timeRange = /\d{1,2}(?::\d{2})?\s*(?:تا|الی|[-–])\s*\d{1,2}(?::\d{2})?\s*(?:صبح|شب|بامداد|عصر|ظهر|\))/;
  const groups = [
    { title: 'بسته‌های عادی', offers: [] },
    { title: 'بسته‌های ساعتی', offers: [] },
    { title: 'بسته‌های دارای ساعت مصرف', offers: [] },
  ];

  let skipped = 0;
  for (const card of document.querySelectorAll('app-package-list-detail, [id^="unit-"]')) {
    if (!card.getClientRects().length || getComputedStyle(card).visibility !== 'visible') continue;

    const text = card.innerText.trim();
    const [title, duration = ''] = text.split('\n').map(line => line.trim()).filter(Boolean);
    if (!title) continue;

    const normalizedTitle = normalize(title);
    const volumes = [...normalizedTitle.matchAll(volumePattern)];
    if (!volumes.length && !normalizedTitle.includes('اینترنت')) continue;

    const price = normalize(text).match(pricePattern);
    const [mainVolume, extraVolume] = volumes;
    const reserved = extraVolume && normalizedTitle.slice(mainVolume.index, extraVolume.index).includes('رزرو');
    if (!price || !mainVolume || (extraVolume && !reserved) || Number(mainVolume[1]) <= 0) {
      skipped++;
      continue;
    }

    const gb = Number(mainVolume[1]) / (mainVolume[2] === 'مگا' ? 1000 : 1);
    const total = Number(price[1].replace(/,/g, '')) / (price[2] === 'ریال' ? 10 : 1);
    const hourly = /\d+\s*ساعت|ساعتی/.test(normalize(`${title} ${duration}`));
    const limitedHours = /شبانه|ساعات مصرف/.test(normalizedTitle) || timeRange.test(normalizedTitle);
    const group = groups[limitedHours ? 2 : hourly ? 1 : 0];
    group.offers.push({ title, gb, total, rate: total / gb, reserved });
  }

  const count = groups.reduce((sum, group) => sum + group.offers.length, 0);
  if (!count) {
    alert('بستهٔ اینترنت قابل مقایسه پیدا نشد. زبانهٔ اینترنت را باز کنید، منتظر بارگذاری بسته‌ها بمانید و دوباره نشانک را اجرا کنید.');
    return;
  }

  const format = new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 1 });
  const money = value => `${format.format(value)} تومان`;
  const availableGroups = groups.filter(group => group.offers.length);
  for (const { offers } of availableGroups) {
    offers.sort((a, b) => a.rate - b.rate || a.total - b.total);
  }

  function csvCell(value) {
    if (typeof value === 'number') return String(value);
    const text = /^[\t\r\n]|^\s*[=+@-]/.test(value) ? `'${value}` : value;
    return `"${text.replace(/"/g, '""')}"`;
  }

  function downloadCsv() {
    const columns = ['گروه', 'عنوان بسته', 'حجم مبنا (گیگابایت)', 'قیمت کل (تومان)', 'هزینهٔ هر گیگابایت (تومان)'];
    const rows = availableGroups.flatMap(group => group.offers.map(offer => [
      group.title, offer.title, offer.gb, offer.total, Number(offer.rate.toFixed(1)),
    ]));
    const csv = '\uFEFF' + [columns, ...rows].map(row => row.map(csvCell).join(',')).join('\r\n') + '\r\n';
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'بسته‌های-اینترنت-همراه-اول.csv';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const fontFamily = 'DaftaryarBookmarkVazirmatn';
  async function loadFont() {
    if (!document.fonts || typeof FontFace !== 'function') return;
    if ([...document.fonts].some(font => font.family === fontFamily)) return;
    const bytes = Uint8Array.from(atob('__VAZIRMATN_BASE64__'), byte => byte.charCodeAt(0));
    const font = await new FontFace(fontFamily, bytes, { weight: '100 900' }).load();
    document.fonts.add(font);
  }

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  const host = element('div');
  host.id = overlayId;
  const shadow = host.attachShadow({ mode: 'open' });
  const styles = element('style', `
    dialog { box-sizing: border-box; width: min(94vw, 46rem); max-height: 85vh; padding: 1.15rem;
      border: 1px solid #dfe7e7; border-radius: 16px; color: #17354a; background: #fff;
      font: 1rem/1.9 ${fontFamily}, Tahoma, sans-serif; }
    dialog::backdrop { background: rgb(18 38 52 / 55%); }
    header { display: flex; flex-wrap: wrap; justify-content: space-between; gap: .5rem .75rem; align-items: start; }
    h2 { margin: 0; font-size: 1.2rem; }
    .actions { display: flex; gap: .5rem; flex-wrap: wrap; }
    button { font: inherit; color: #fff; background: #08796f; border: 0; border-radius: 8px;
      padding: .25rem .75rem; cursor: pointer; }
    .close { background: #edf4f2; color: #17354a; }
    p { margin: .5rem 0; color: #465d6e; }
    details { margin-top: .75rem; border: 1px solid #dfe7e7; border-radius: 10px; }
    summary { padding: .45rem .7rem; font-weight: bold; cursor: pointer; }
    ol { margin: 0; padding: 0; list-style: none; }
    li { padding: .55rem .7rem; border-top: 1px solid #dfe7e7; }
    .prices { display: flex; flex-wrap: wrap; gap: .15rem 1rem; }
    .rate { color: #087269; }
    small { display: block; color: #465d6e; }
  `);

  const dialog = element('dialog');
  dialog.dir = 'rtl';
  dialog.lang = 'fa';
  const heading = element('h2', 'بسته‌های به‌صرفهٔ همراه اول');
  heading.id = 'mci-comparison-title';
  dialog.setAttribute('aria-labelledby', heading.id);
  const download = element('button', 'دانلود CSV');
  download.type = 'button';
  download.addEventListener('click', downloadCsv);
  const close = element('button', 'بستن', 'close');
  close.type = 'button';
  close.autofocus = true;
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => host.remove());
  const actions = element('div', '', 'actions');
  actions.append(download, close);
  const header = element('header');
  header.append(heading, actions);
  dialog.append(header, element('p', `${format.format(count)} بسته از همین صفحه، مرتب‌شده بر اساس هزینهٔ هر گیگابایت.`));
  if (skipped) dialog.append(element('p', `حجم یا قیمت ${format.format(skipped)} بسته برای مقایسه مشخص نبود.`));

  for (const [index, group] of availableGroups.entries()) {
    const section = element('details');
    section.open = index === 0;
    section.append(element('summary', `${group.title} (${format.format(group.offers.length)})`));
    const list = element('ol');
    for (const offer of group.offers) {
      const item = element('li');
      const prices = element('div', '', 'prices');
      prices.append(element('strong', `هر گیگابایت ${money(offer.rate)}`, 'rate'), element('span', `قیمت کل ${money(offer.total)}`));
      item.append(element('div', offer.title), prices);
      if (offer.reserved) item.append(element('small', 'هزینهٔ هر گیگابایت بر اساس حجم اصلی بسته حساب شده است.'));
      list.append(item);
    }
    section.append(list);
    dialog.append(section);
  }

  shadow.append(styles, dialog);
  document.body.append(host);
  dialog.showModal();
  loadFont().catch(() => {
    // Keep the comparison usable with the fallback font if loading fails.
  });
})();
