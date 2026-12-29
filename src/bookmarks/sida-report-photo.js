(() => {
  const panelSelector = '.karnamehMotevaseteh.print-panel'
  const dialogId = 'daftaryar-sida-report-photo'
  const tidy = text => text.replace(/[\u061c\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, '').trim()
  const digits = text => tidy(text).replace(/[۰-۹٠-٩]/g, digit => String(digit.charCodeAt(0) & 15))

  function reportFields() {
    return [...document.querySelectorAll(`${panelSelector} .school-info table.newHeader td`)]
      .filter(cell => cell.getClientRects().length && /^کد\s*مل[یي]\s*[:：]?$/.test(tidy(cell.textContent)))
  }

  function reportPhoto(field) {
    const header = field.closest('.school-info').parentElement
    const photos = header.querySelectorAll(':scope > .pt-2 > img.border.rounded')
    return photos.length === 1 && photos[0].getClientRects().length ? photos[0] : null
  }

  if (location.hostname !== 'sida.medu.ir' || !reportFields().length) {
    alert('ابتدا پیش‌نمایش چاپ کارنامهٔ متوسطهٔ اول را در سیدا باز کنید و سپس نشانک را اجرا کنید.')
    return
  }
  if (document.getElementById(dialogId)) return

  const dialog = document.createElement('dialog')
  dialog.id = dialogId
  dialog.dir = 'rtl'
  dialog.setAttribute('aria-labelledby', 'daftaryar-report-photo-title')
  dialog.style.cssText = 'box-sizing:border-box;width:min(28rem, calc(100vw - 2rem));max-height:90vh;padding:1.25rem;border:1px solid #dfe7e7;border-radius:12px;background:#fff;color:#17394d;font:16px/1.65 Tahoma,sans-serif;'
  dialog.innerHTML = `
    <form style="display:grid;gap:.75rem;margin:0">
      <strong id="daftaryar-report-photo-title">تغییر موقت عکس کارنامه</strong>
      <label style="display:grid;gap:.25rem">
        کد ملی دانش‌آموز
        <input name="nationalCode" type="text" inputmode="numeric" dir="ltr" autocomplete="off" required autofocus>
      </label>
      <label style="display:grid;gap:.25rem">
        عکس دانش‌آموز از روی سیستم
        <input name="photo" type="file" accept="image/*" required>
      </label>
      <p role="status" style="margin:0;color:#a52824" hidden></p>
      <div style="display:flex;gap:.5rem;flex-wrap:wrap">
        <button type="submit">جایگزینی عکس</button>
        <button type="button">انصراف</button>
      </div>
    </form>`
  const form = dialog.querySelector('form')
  const submit = form.querySelector('[type=submit]')
  const status = form.querySelector('[role=status]')
  const showError = message => {
    status.hidden = false
    status.textContent = message
  }

  form.querySelector('[type=button]').addEventListener('click', () => dialog.close())
  dialog.addEventListener('close', () => dialog.remove(), { once: true })
  form.addEventListener('submit', async event => {
    event.preventDefault()
    if (submit.disabled) return
    status.hidden = true
    const code = digits(form.elements.nationalCode.value)
    if (!/^\d{10}$/.test(code)) {
      showError('کد ملی را به‌صورت ۱۰ رقم وارد کنید.')
      return
    }

    const matchingFields = () => reportFields().filter(field => digits(field.nextElementSibling?.textContent ?? '') === code)
    const matches = matchingFields()
    if (matches.length !== 1) {
      showError(matches.length ? 'این کد ملی در بیش از یک کارنامه دیده می‌شود. فقط یک کارنامه از این دانش‌آموز را باز کنید.' : 'کارنامه‌ای با این کد ملی در پیش‌نمایش باز پیدا نشد.')
      return
    }
    const photo = reportPhoto(matches[0])
    if (!photo) {
      showError('جای عکس این دانش‌آموز در سربرگ کارنامه پیدا نشد.')
      return
    }

    const file = form.elements.photo.files[0]
    submit.disabled = true
    try {
      const source = await new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => resolve(reader.result)
        reader.onerror = () => reject(reader.error)
        reader.readAsDataURL(file)
      })
      if (!source.startsWith('data:image/')) throw new Error('Unsupported image')
      const image = new Image()
      image.src = source
      await image.decode()
      if (!dialog.open) return

      const current = matchingFields()
      if (current.length !== 1 || current[0] !== matches[0] || reportPhoto(current[0]) !== photo) {
        showError('پیش‌نمایش کارنامه تغییر کرده است. دوباره تلاش کنید.')
        return
      }

      photo.style.width = getComputedStyle(photo).width
      photo.style.objectFit = 'contain'
      photo.src = source
      dialog.close()
      alert('عکس این کارنامه موقتاً عوض شد. عکس را در پیش‌نمایش بررسی کنید و سپس پرینت بگیرید.')
    } catch {
      if (dialog.open) showError('مرورگر نتوانست عکس را باز کند. یک تصویر سالم، مثلاً JPG یا PNG، انتخاب کنید.')
    } finally {
      submit.disabled = false
    }
  })

  document.body.append(dialog)
  dialog.showModal()
})()
