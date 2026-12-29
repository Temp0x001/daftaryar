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
    group.offers.push({ title, total, rate: total / gb, reserved });
  }

  const count = groups.reduce((sum, group) => sum + group.offers.length, 0);
  if (!count) {
    alert('بستهٔ اینترنت قابل مقایسه پیدا نشد. زبانهٔ اینترنت را باز کنید، منتظر بارگذاری بسته‌ها بمانید و دوباره نشانک را اجرا کنید.');
    return;
  }

  const format = new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 1 });
  const money = value => `${format.format(value)} تومان`;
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
      font: 1rem/1.8 Tahoma, sans-serif; }
    dialog::backdrop { background: rgb(18 38 52 / 55%); }
    header { display: flex; justify-content: space-between; gap: .75rem; align-items: start; }
    h2 { margin: 0; font-size: 1.2rem; }
    button { font: inherit; color: #fff; background: #08796f; border: 0; border-radius: 8px;
      padding: .25rem .75rem; cursor: pointer; }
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
  const close = element('button', 'بستن');
  close.type = 'button';
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => host.remove());
  const header = element('header');
  header.append(heading, close);
  dialog.append(header, element('p', `${format.format(count)} بسته از همین صفحه، مرتب‌شده بر اساس هزینهٔ هر گیگابایت.`));
  if (skipped) dialog.append(element('p', `حجم یا قیمت ${format.format(skipped)} بسته برای مقایسه مشخص نبود.`));

  const availableGroups = groups.filter(group => group.offers.length);
  for (const [index, group] of availableGroups.entries()) {
    const section = element('details');
    section.open = index === 0;
    section.append(element('summary', `${group.title} (${format.format(group.offers.length)})`));
    const list = element('ol');
    for (const offer of group.offers.sort((a, b) => a.rate - b.rate || a.total - b.total)) {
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
})();
