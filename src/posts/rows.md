---
order: 0
category: 0
title: "افزایش تعداد ردیف‌های سیدا"
status: "نشانک آماده"
---

این نشانک تعداد ردیف‌های هر صفحه را در **مشاهدهٔ مشخصات دانش‌آموزان سیدا** به ۵۰ می‌رساند. تغییر در همان جدول اعمال می‌شود و چیزی در پروندهٔ دانش‌آموزان ثبت نمی‌کند.

## نصب نشانک در مرورگر کامپیوتر

۱. در Chrome یا Edge با `Ctrl+Shift+B` نوار نشانک‌ها را نمایش دهید.  
۲. دکمهٔ زیر را با ماوس روی نوار نشانک‌ها بکشید و رها کنید.

<p><a class="btn" href="javascript:(()%20%3D%3E%20%7B%0A%20%20const%20rowsPerPage%20%3D%2050%3B%0A%20%20if%20(location.origin%20!%3D%3D%20%27https%3A%2F%2Fsida.medu.ir%27%20%7C%7C%0A%20%20%20%20%20%20location.hash.split(%27%3F%27)%5B0%5D%20!%3D%3D%20%27%23%2FstudentSearch%27)%20%7B%0A%20%20%20%20alert(%27%D9%86%D8%B4%D8%A7%D9%86%DA%A9%20%D8%B1%D8%A7%20%D8%AF%D8%B1%20%D8%B5%D9%81%D8%AD%D9%87%D9%94%20%D9%85%D8%B4%D8%A7%D9%87%D8%AF%D9%87%D9%94%20%D9%85%D8%B4%D8%AE%D8%B5%D8%A7%D8%AA%20%D8%AF%D8%A7%D9%86%D8%B4%E2%80%8C%D8%A2%D9%85%D9%88%D8%B2%D8%A7%D9%86%20%D8%B3%DB%8C%D8%AF%D8%A7%20%D8%A7%D8%AC%D8%B1%D8%A7%20%DA%A9%D9%86%DB%8C%D8%AF.%27)%3B%0A%20%20%20%20return%3B%0A%20%20%7D%0A%0A%20%20const%20grids%20%3D%20document.querySelectorAll(%27.main-grid.k-grid%27)%3B%0A%20%20const%20jquery%20%3D%20window.kendo%3F.jQuery%20%3F%3F%20window.jQuery%3B%0A%20%20if%20(grids.length%20!%3D%3D%201%20%7C%7C%20typeof%20jquery%20!%3D%3D%20%27function%27)%20%7B%0A%20%20%20%20alert(%27%D8%AC%D8%AF%D9%88%D9%84%20%D9%87%D9%86%D9%88%D8%B2%20%D8%A2%D9%85%D8%A7%D8%AF%D9%87%20%D9%86%DB%8C%D8%B3%D8%AA.%20%D9%BE%D8%B3%20%D8%A7%D8%B2%20%D8%A8%D8%A7%D8%B1%DA%AF%D8%B0%D8%A7%D8%B1%DB%8C%20%DA%A9%D8%A7%D9%85%D9%84%20%D8%B5%D9%81%D8%AD%D9%87%20%D8%AF%D9%88%D8%A8%D8%A7%D8%B1%D9%87%20%D8%A7%D9%85%D8%AA%D8%AD%D8%A7%D9%86%20%DA%A9%D9%86%DB%8C%D8%AF.%27)%3B%0A%20%20%20%20return%3B%0A%20%20%7D%0A%0A%20%20const%20grid%20%3D%20jquery(grids%5B0%5D).data(%27kendoGrid%27)%3B%0A%20%20if%20(typeof%20grid%3F.dataSource%3F.pageSize%20!%3D%3D%20%27function%27)%20%7B%0A%20%20%20%20alert(%27%D8%AA%D9%86%D8%B8%DB%8C%D9%85%20%D8%AA%D8%B9%D8%AF%D8%A7%D8%AF%20%D8%B1%D8%AF%DB%8C%D9%81%E2%80%8C%D9%87%D8%A7%DB%8C%20%D8%AC%D8%AF%D9%88%D9%84%20%D9%BE%DB%8C%D8%AF%D8%A7%20%D9%86%D8%B4%D8%AF.%27)%3B%0A%20%20%20%20return%3B%0A%20%20%7D%0A%0A%20%20grid.dataSource.pageSize(rowsPerPage)%3B%0A%7D)()%3B" draggable="true">سیدا · نمایش ۵۰ ردیف</a></p>

اگر کشیدن دکمه کار نکرد، یک نشانک جدید با نام «سیدا · نمایش ۵۰ ردیف» بسازید و کل متن زیر را در فیلد **URL** نشانک وارد کنید.

<textarea readonly dir="ltr" rows="3" aria-label="آدرس نشانک ۵۰ ردیف سیدا">javascript:(()%20%3D%3E%20%7B%0A%20%20const%20rowsPerPage%20%3D%2050%3B%0A%20%20if%20(location.origin%20!%3D%3D%20%27https%3A%2F%2Fsida.medu.ir%27%20%7C%7C%0A%20%20%20%20%20%20location.hash.split(%27%3F%27)%5B0%5D%20!%3D%3D%20%27%23%2FstudentSearch%27)%20%7B%0A%20%20%20%20alert(%27%D9%86%D8%B4%D8%A7%D9%86%DA%A9%20%D8%B1%D8%A7%20%D8%AF%D8%B1%20%D8%B5%D9%81%D8%AD%D9%87%D9%94%20%D9%85%D8%B4%D8%A7%D9%87%D8%AF%D9%87%D9%94%20%D9%85%D8%B4%D8%AE%D8%B5%D8%A7%D8%AA%20%D8%AF%D8%A7%D9%86%D8%B4%E2%80%8C%D8%A2%D9%85%D9%88%D8%B2%D8%A7%D9%86%20%D8%B3%DB%8C%D8%AF%D8%A7%20%D8%A7%D8%AC%D8%B1%D8%A7%20%DA%A9%D9%86%DB%8C%D8%AF.%27)%3B%0A%20%20%20%20return%3B%0A%20%20%7D%0A%0A%20%20const%20grids%20%3D%20document.querySelectorAll(%27.main-grid.k-grid%27)%3B%0A%20%20const%20jquery%20%3D%20window.kendo%3F.jQuery%20%3F%3F%20window.jQuery%3B%0A%20%20if%20(grids.length%20!%3D%3D%201%20%7C%7C%20typeof%20jquery%20!%3D%3D%20%27function%27)%20%7B%0A%20%20%20%20alert(%27%D8%AC%D8%AF%D9%88%D9%84%20%D9%87%D9%86%D9%88%D8%B2%20%D8%A2%D9%85%D8%A7%D8%AF%D9%87%20%D9%86%DB%8C%D8%B3%D8%AA.%20%D9%BE%D8%B3%20%D8%A7%D8%B2%20%D8%A8%D8%A7%D8%B1%DA%AF%D8%B0%D8%A7%D8%B1%DB%8C%20%DA%A9%D8%A7%D9%85%D9%84%20%D8%B5%D9%81%D8%AD%D9%87%20%D8%AF%D9%88%D8%A8%D8%A7%D8%B1%D9%87%20%D8%A7%D9%85%D8%AA%D8%AD%D8%A7%D9%86%20%DA%A9%D9%86%DB%8C%D8%AF.%27)%3B%0A%20%20%20%20return%3B%0A%20%20%7D%0A%0A%20%20const%20grid%20%3D%20jquery(grids%5B0%5D).data(%27kendoGrid%27)%3B%0A%20%20if%20(typeof%20grid%3F.dataSource%3F.pageSize%20!%3D%3D%20%27function%27)%20%7B%0A%20%20%20%20alert(%27%D8%AA%D9%86%D8%B8%DB%8C%D9%85%20%D8%AA%D8%B9%D8%AF%D8%A7%D8%AF%20%D8%B1%D8%AF%DB%8C%D9%81%E2%80%8C%D9%87%D8%A7%DB%8C%20%D8%AC%D8%AF%D9%88%D9%84%20%D9%BE%DB%8C%D8%AF%D8%A7%20%D9%86%D8%B4%D8%AF.%27)%3B%0A%20%20%20%20return%3B%0A%20%20%7D%0A%0A%20%20grid.dataSource.pageSize(rowsPerPage)%3B%0A%7D)()%3B</textarea>
<button type="button" class="btn" id="copy">کپی آدرس نشانک</button>

## اجرا

۱. وارد سیدا شوید و صفحهٔ «مشاهدهٔ مشخصات دانش‌آموزان» را باز کنید.  
۲. صبر کنید تا جدول بارگذاری شود و سپس روی نشانک ذخیره‌شده کلیک کنید.  
۳. برای برگشت به تعداد اولیه، صفحهٔ سیدا را تازه‌سازی کنید.

اگر کمتر از ۵۰ نتیجه وجود داشته باشد، فقط همان نتایج نمایش داده می‌شوند. اگر نشانک را در صفحهٔ دیگری اجرا کنید، راهنمای باز کردن صفحهٔ درست نشان داده می‌شود. ابزار برای اولین بار در همین صفحه با ۵۰ ردیف آزمایش شده است.

<details>
<summary>مشاهدهٔ کد خوانا</summary>

```js
(() => {
  const rowsPerPage = 50;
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

  grid.dataSource.pageSize(rowsPerPage);
})();
```

</details>

