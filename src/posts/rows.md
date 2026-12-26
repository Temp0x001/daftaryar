---
order: 0
category: 0
title: "افزایش تعداد ردیف‌های سیدا"
status: "نشانک آماده"
---

این نشانک تعداد ردیف‌های هر صفحه را در **مشاهدهٔ مشخصات دانش‌آموزان سیدا** با عددی که وارد می‌کنید تنظیم می‌کند. مقدار پیش‌فرض ۵۰ ردیف است. تغییر در همان جدول اعمال می‌شود و چیزی در پروندهٔ دانش‌آموزان ثبت نمی‌کند.

## نصب نشانک در مرورگر کامپیوتر

۱. در Chrome یا Edge با `Ctrl+Shift+B` نوار نشانک‌ها را نمایش دهید.  
۲. دکمهٔ زیر را با ماوس روی نوار نشانک‌ها بکشید و رها کنید.

<p><a class="btn" href="javascript:(()%20%3D%3E%20%7B%0A%20%20if%20(location.origin%20!%3D%3D%20%27https%3A%2F%2Fsida.medu.ir%27%20%7C%7C%0A%20%20%20%20%20%20location.hash.split(%27%3F%27)%5B0%5D%20!%3D%3D%20%27%23%2FstudentSearch%27)%20%7B%0A%20%20%20%20alert(%27%D9%86%D8%B4%D8%A7%D9%86%DA%A9%20%D8%B1%D8%A7%20%D8%AF%D8%B1%20%D8%B5%D9%81%D8%AD%D9%87%D9%94%20%D9%85%D8%B4%D8%A7%D9%87%D8%AF%D9%87%D9%94%20%D9%85%D8%B4%D8%AE%D8%B5%D8%A7%D8%AA%20%D8%AF%D8%A7%D9%86%D8%B4%E2%80%8C%D8%A2%D9%85%D9%88%D8%B2%D8%A7%D9%86%20%D8%B3%DB%8C%D8%AF%D8%A7%20%D8%A7%D8%AC%D8%B1%D8%A7%20%DA%A9%D9%86%DB%8C%D8%AF.%27)%3B%0A%20%20%20%20return%3B%0A%20%20%7D%0A%0A%20%20const%20grids%20%3D%20document.querySelectorAll(%27.main-grid.k-grid%27)%3B%0A%20%20const%20jquery%20%3D%20window.kendo%3F.jQuery%20%3F%3F%20window.jQuery%3B%0A%20%20if%20(grids.length%20!%3D%3D%201%20%7C%7C%20typeof%20jquery%20!%3D%3D%20%27function%27)%20%7B%0A%20%20%20%20alert(%27%D8%AC%D8%AF%D9%88%D9%84%20%D9%87%D9%86%D9%88%D8%B2%20%D8%A2%D9%85%D8%A7%D8%AF%D9%87%20%D9%86%DB%8C%D8%B3%D8%AA.%20%D9%BE%D8%B3%20%D8%A7%D8%B2%20%D8%A8%D8%A7%D8%B1%DA%AF%D8%B0%D8%A7%D8%B1%DB%8C%20%DA%A9%D8%A7%D9%85%D9%84%20%D8%B5%D9%81%D8%AD%D9%87%20%D8%AF%D9%88%D8%A8%D8%A7%D8%B1%D9%87%20%D8%A7%D9%85%D8%AA%D8%AD%D8%A7%D9%86%20%DA%A9%D9%86%DB%8C%D8%AF.%27)%3B%0A%20%20%20%20return%3B%0A%20%20%7D%0A%0A%20%20const%20grid%20%3D%20jquery(grids%5B0%5D).data(%27kendoGrid%27)%3B%0A%20%20if%20(typeof%20grid%3F.dataSource%3F.pageSize%20!%3D%3D%20%27function%27)%20%7B%0A%20%20%20%20alert(%27%D8%AA%D9%86%D8%B8%DB%8C%D9%85%20%D8%AA%D8%B9%D8%AF%D8%A7%D8%AF%20%D8%B1%D8%AF%DB%8C%D9%81%E2%80%8C%D9%87%D8%A7%DB%8C%20%D8%AC%D8%AF%D9%88%D9%84%20%D9%BE%DB%8C%D8%AF%D8%A7%20%D9%86%D8%B4%D8%AF.%27)%3B%0A%20%20%20%20return%3B%0A%20%20%7D%0A%0A%20%20const%20input%20%3D%20prompt(%27%DA%86%D9%86%D8%AF%20%D8%B1%D8%AF%DB%8C%D9%81%20%D8%AF%D8%B1%20%D9%87%D8%B1%20%D8%B5%D9%81%D8%AD%D9%87%20%D9%86%D9%85%D8%A7%DB%8C%D8%B4%20%D8%AF%D8%A7%D8%AF%D9%87%20%D8%B4%D9%88%D8%AF%D8%9F%20(%DB%B1%20%D8%AA%D8%A7%20%DB%B1%DB%B0%DB%B0)%27%2C%20%2750%27)%3B%0A%20%20if%20(input%20%3D%3D%3D%20null)%20return%3B%0A%0A%20%20const%20digits%20%3D%20input.trim()%0A%20%20%20%20.replace(%2F%5B%DB%B0-%DB%B9%5D%2Fg%2C%20digit%20%3D%3E%20String(digit.charCodeAt(0)%20-%200x06F0))%0A%20%20%20%20.replace(%2F%5B%D9%A0-%D9%A9%5D%2Fg%2C%20digit%20%3D%3E%20String(digit.charCodeAt(0)%20-%200x0660))%3B%0A%0A%20%20const%20rowsPerPage%20%3D%20Number(digits)%3B%0A%20%20if%20(!%2F%5E%5Cd%2B%24%2F.test(digits)%20%7C%7C%20rowsPerPage%20%3C%201%20%7C%7C%20rowsPerPage%20%3E%20100)%20%7B%0A%20%20%20%20alert(%27%D8%AA%D8%B9%D8%AF%D8%A7%D8%AF%20%D8%B1%D8%AF%DB%8C%D9%81%E2%80%8C%D9%87%D8%A7%20%D8%A8%D8%A7%DB%8C%D8%AF%20%D8%B9%D8%AF%D8%AF%DB%8C%20%D8%B5%D8%AD%DB%8C%D8%AD%20%D8%A8%DB%8C%D9%86%20%DB%B1%20%D8%AA%D8%A7%20%DB%B1%DB%B0%DB%B0%20%D8%A8%D8%A7%D8%B4%D8%AF.%27)%3B%0A%20%20%20%20return%3B%0A%20%20%7D%0A%0A%20%20grid.dataSource.pageSize(rowsPerPage)%3B%0A%7D)()%3B" draggable="true">سیدا · تنظیم تعداد ردیف‌ها</a></p>

اگر کشیدن دکمه کار نکرد، یک نشانک جدید با نام «سیدا · تنظیم تعداد ردیف‌ها» بسازید و کل متن زیر را در فیلد **URL** نشانک وارد کنید.

<textarea readonly dir="ltr" rows="3" aria-label="آدرس نشانک تنظیم تعداد ردیف‌های سیدا">javascript:(()%20%3D%3E%20%7B%0A%20%20if%20(location.origin%20!%3D%3D%20%27https%3A%2F%2Fsida.medu.ir%27%20%7C%7C%0A%20%20%20%20%20%20location.hash.split(%27%3F%27)%5B0%5D%20!%3D%3D%20%27%23%2FstudentSearch%27)%20%7B%0A%20%20%20%20alert(%27%D9%86%D8%B4%D8%A7%D9%86%DA%A9%20%D8%B1%D8%A7%20%D8%AF%D8%B1%20%D8%B5%D9%81%D8%AD%D9%87%D9%94%20%D9%85%D8%B4%D8%A7%D9%87%D8%AF%D9%87%D9%94%20%D9%85%D8%B4%D8%AE%D8%B5%D8%A7%D8%AA%20%D8%AF%D8%A7%D9%86%D8%B4%E2%80%8C%D8%A2%D9%85%D9%88%D8%B2%D8%A7%D9%86%20%D8%B3%DB%8C%D8%AF%D8%A7%20%D8%A7%D8%AC%D8%B1%D8%A7%20%DA%A9%D9%86%DB%8C%D8%AF.%27)%3B%0A%20%20%20%20return%3B%0A%20%20%7D%0A%0A%20%20const%20grids%20%3D%20document.querySelectorAll(%27.main-grid.k-grid%27)%3B%0A%20%20const%20jquery%20%3D%20window.kendo%3F.jQuery%20%3F%3F%20window.jQuery%3B%0A%20%20if%20(grids.length%20!%3D%3D%201%20%7C%7C%20typeof%20jquery%20!%3D%3D%20%27function%27)%20%7B%0A%20%20%20%20alert(%27%D8%AC%D8%AF%D9%88%D9%84%20%D9%87%D9%86%D9%88%D8%B2%20%D8%A2%D9%85%D8%A7%D8%AF%D9%87%20%D9%86%DB%8C%D8%B3%D8%AA.%20%D9%BE%D8%B3%20%D8%A7%D8%B2%20%D8%A8%D8%A7%D8%B1%DA%AF%D8%B0%D8%A7%D8%B1%DB%8C%20%DA%A9%D8%A7%D9%85%D9%84%20%D8%B5%D9%81%D8%AD%D9%87%20%D8%AF%D9%88%D8%A8%D8%A7%D8%B1%D9%87%20%D8%A7%D9%85%D8%AA%D8%AD%D8%A7%D9%86%20%DA%A9%D9%86%DB%8C%D8%AF.%27)%3B%0A%20%20%20%20return%3B%0A%20%20%7D%0A%0A%20%20const%20grid%20%3D%20jquery(grids%5B0%5D).data(%27kendoGrid%27)%3B%0A%20%20if%20(typeof%20grid%3F.dataSource%3F.pageSize%20!%3D%3D%20%27function%27)%20%7B%0A%20%20%20%20alert(%27%D8%AA%D9%86%D8%B8%DB%8C%D9%85%20%D8%AA%D8%B9%D8%AF%D8%A7%D8%AF%20%D8%B1%D8%AF%DB%8C%D9%81%E2%80%8C%D9%87%D8%A7%DB%8C%20%D8%AC%D8%AF%D9%88%D9%84%20%D9%BE%DB%8C%D8%AF%D8%A7%20%D9%86%D8%B4%D8%AF.%27)%3B%0A%20%20%20%20return%3B%0A%20%20%7D%0A%0A%20%20const%20input%20%3D%20prompt(%27%DA%86%D9%86%D8%AF%20%D8%B1%D8%AF%DB%8C%D9%81%20%D8%AF%D8%B1%20%D9%87%D8%B1%20%D8%B5%D9%81%D8%AD%D9%87%20%D9%86%D9%85%D8%A7%DB%8C%D8%B4%20%D8%AF%D8%A7%D8%AF%D9%87%20%D8%B4%D9%88%D8%AF%D8%9F%20(%DB%B1%20%D8%AA%D8%A7%20%DB%B1%DB%B0%DB%B0)%27%2C%20%2750%27)%3B%0A%20%20if%20(input%20%3D%3D%3D%20null)%20return%3B%0A%0A%20%20const%20digits%20%3D%20input.trim()%0A%20%20%20%20.replace(%2F%5B%DB%B0-%DB%B9%5D%2Fg%2C%20digit%20%3D%3E%20String(digit.charCodeAt(0)%20-%200x06F0))%0A%20%20%20%20.replace(%2F%5B%D9%A0-%D9%A9%5D%2Fg%2C%20digit%20%3D%3E%20String(digit.charCodeAt(0)%20-%200x0660))%3B%0A%0A%20%20const%20rowsPerPage%20%3D%20Number(digits)%3B%0A%20%20if%20(!%2F%5E%5Cd%2B%24%2F.test(digits)%20%7C%7C%20rowsPerPage%20%3C%201%20%7C%7C%20rowsPerPage%20%3E%20100)%20%7B%0A%20%20%20%20alert(%27%D8%AA%D8%B9%D8%AF%D8%A7%D8%AF%20%D8%B1%D8%AF%DB%8C%D9%81%E2%80%8C%D9%87%D8%A7%20%D8%A8%D8%A7%DB%8C%D8%AF%20%D8%B9%D8%AF%D8%AF%DB%8C%20%D8%B5%D8%AD%DB%8C%D8%AD%20%D8%A8%DB%8C%D9%86%20%DB%B1%20%D8%AA%D8%A7%20%DB%B1%DB%B0%DB%B0%20%D8%A8%D8%A7%D8%B4%D8%AF.%27)%3B%0A%20%20%20%20return%3B%0A%20%20%7D%0A%0A%20%20grid.dataSource.pageSize(rowsPerPage)%3B%0A%7D)()%3B</textarea>
<button type="button" class="btn" id="copy">کپی آدرس نشانک</button>

اگر نشانک قبلی «سیدا · نمایش ۵۰ ردیف» را ذخیره کرده‌اید، آن را با نشانک جدید جایگزین کنید یا آدرس آن را با آدرس بالا به‌روز کنید.

## اجرا

۱. وارد سیدا شوید و صفحهٔ «مشاهدهٔ مشخصات دانش‌آموزان» را باز کنید.  
۲. صبر کنید تا جدول بارگذاری شود و سپس روی نشانک ذخیره‌شده کلیک کنید.  
۳. در پنجرهٔ بازشده عددی از ۱ تا ۱۰۰ وارد کنید. برای انتخاب ۵۰، همان مقدار پیش‌فرض را تأیید کنید. ارقام فارسی و انگلیسی پذیرفته می‌شوند. اگر «لغو» بزنید یا عدد معتبر نباشد، تعداد ردیف‌ها تغییر نمی‌کند.  
۴. برای برگشت به تعداد اولیه، صفحهٔ سیدا را تازه‌سازی کنید.

اگر تعداد نتایج کمتر از عدد واردشده باشد، فقط همان نتایج نمایش داده می‌شوند. اگر نشانک را در صفحهٔ دیگری اجرا کنید، راهنمای باز کردن صفحهٔ درست نشان داده می‌شود. تعداد ۵۰ ردیف روی همین صفحهٔ سیدا آزمایش شده است.

<details>
<summary>مشاهدهٔ کد خوانا</summary>

```js
(() => {
  if (location.origin !== 'https://sida.medu.ir' ||
      location.hash.split('?')[0] !== '#/studentSearch') {
    alert('نشانک را در صفحهٔ مشاهدهٔ مشخصات دانش‌آموزان سیدا اجرا کنید.');
    return;
  }

  const grids = document.querySelectorAll('.main-grid.k-grid');
  const jquery = window.kendo?.jQuery ?? window.jQuery;
  if (grids.length !== 1 || typeof jquery !== 'function') {
    alert('جدول هنوز آماده نیست. پس از بارگذاری کامل صفحه دوباره امتحان کنید.');
    return;
  }

  const grid = jquery(grids[0]).data('kendoGrid');
  if (typeof grid?.dataSource?.pageSize !== 'function') {
    alert('تنظیم تعداد ردیف‌های جدول پیدا نشد.');
    return;
  }

  const input = prompt('چند ردیف در هر صفحه نمایش داده شود؟ (۱ تا ۱۰۰)', '50');
  if (input === null) return;

  const digits = input.trim()
    .replace(/[۰-۹]/g, digit => String(digit.charCodeAt(0) - 0x06F0))
    .replace(/[٠-٩]/g, digit => String(digit.charCodeAt(0) - 0x0660));

  const rowsPerPage = Number(digits);
  if (!/^\d+$/.test(digits) || rowsPerPage < 1 || rowsPerPage > 100) {
    alert('تعداد ردیف‌ها باید عددی صحیح بین ۱ تا ۱۰۰ باشد.');
    return;
  }

  grid.dataSource.pageSize(rowsPerPage);
})();
```

</details>

