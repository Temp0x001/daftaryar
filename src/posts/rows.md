---
order: 0
category: 0
title: "افزایش تعداد ردیف‌های سیدا"
status: "نشانک آماده"
---

این نشانک تعداد ردیف‌های جدول را در صفحه‌های سیدا که گزینهٔ **«تعداد موارد در هر صفحه»** دارند تنظیم می‌کند. مقدار پیش‌فرض ۵۰ است. نشانک با جدول‌های سازگار Kendo کار می‌کند و چیزی در پروندهٔ دانش‌آموزان ثبت نمی‌کند.

## نصب نشانک در مرورگر کامپیوتر

۱. در Chrome یا Edge با `Ctrl+Shift+B` نوار نشانک‌ها را نمایش دهید.  
۲. دکمهٔ زیر را روی نوار نشانک‌ها بکشید و رها کنید.

<p><a class="btn" href="javascript:(()%20%3D%3E%20%7B%0A%20%20if%20(location.origin%20!%3D%3D%20%27https%3A%2F%2Fsida.medu.ir%27)%20%7B%0A%20%20%20%20alert(%27%D9%86%D8%B4%D8%A7%D9%86%DA%A9%20%D8%B1%D8%A7%20%D8%AF%D8%B1%20%D8%B3%D8%A7%D9%85%D8%A7%D9%86%D9%87%D9%94%20%D8%B3%DB%8C%D8%AF%D8%A7%20%D8%A7%D8%AC%D8%B1%D8%A7%20%DA%A9%D9%86%DB%8C%D8%AF.%27)%3B%0A%20%20%20%20return%3B%0A%20%20%7D%0A%0A%20%20const%20jquery%20%3D%20window.kendo%3F.jQuery%20%3F%3F%20window.jQuery%3B%0A%20%20if%20(typeof%20jquery%20!%3D%3D%20%27function%27)%20%7B%0A%20%20%20%20alert(%27%D8%AC%D8%AF%D9%88%D9%84%20%D8%B3%DB%8C%D8%AF%D8%A7%20%D9%87%D9%86%D9%88%D8%B2%20%D8%A2%D9%85%D8%A7%D8%AF%D9%87%20%D9%86%DB%8C%D8%B3%D8%AA%20%DB%8C%D8%A7%20%D8%A8%D8%A7%20%D8%A7%DB%8C%D9%86%20%D9%86%D8%B4%D8%A7%D9%86%DA%A9%20%D8%B3%D8%A7%D8%B2%DA%AF%D8%A7%D8%B1%20%D9%86%DB%8C%D8%B3%D8%AA.%27)%3B%0A%20%20%20%20return%3B%0A%20%20%7D%0A%0A%20%20const%20grids%20%3D%20new%20Set()%3B%0A%20%20for%20(const%20pager%20of%20document.querySelectorAll(%27.k-grid-pager%20.k-pager-sizes%27))%20%7B%0A%20%20%20%20if%20(!pager.getClientRects().length%20%7C%7C%20getComputedStyle(pager).visibility%20!%3D%3D%20%27visible%27)%20continue%3B%0A%0A%20%20%20%20const%20grid%20%3D%20pager.closest(%27.k-grid%27)%3B%0A%20%20%20%20if%20(grid)%20grids.add(grid)%3B%0A%20%20%7D%0A%0A%20%20const%20tables%20%3D%20Array.from(grids%2C%20element%20%3D%3E%20(%7B%0A%20%20%20%20element%2C%0A%20%20%20%20dataSource%3A%20jquery(element).data(%27kendoGrid%27)%3F.dataSource%0A%20%20%7D)).filter(table%20%3D%3E%20typeof%20table.dataSource%3F.pageSize%20%3D%3D%3D%20%27function%27)%0A%20%20%20%20.sort((a%2C%20b)%20%3D%3E%20a.element.getBoundingClientRect().top%20-%20b.element.getBoundingClientRect().top)%3B%0A%0A%20%20if%20(!tables.length)%20%7B%0A%20%20%20%20alert(%27%D8%AC%D8%AF%D9%88%D9%84%DB%8C%20%D8%A8%D8%A7%20%DA%AF%D8%B2%DB%8C%D9%86%D9%87%D9%94%20%D8%AA%D8%B9%D8%AF%D8%A7%D8%AF%20%D8%B1%D8%AF%DB%8C%D9%81%20%D8%AF%D8%B1%20%D9%87%D8%B1%20%D8%B5%D9%81%D8%AD%D9%87%20%D9%BE%DB%8C%D8%AF%D8%A7%20%D9%86%D8%B4%D8%AF.%20%D8%A7%DA%AF%D8%B1%20%D8%B5%D9%81%D8%AD%D9%87%20%D8%AF%D8%B1%20%D8%AD%D8%A7%D9%84%20%D8%A8%D8%A7%D8%B1%DA%AF%D8%B0%D8%A7%D8%B1%DB%8C%20%D8%A7%D8%B3%D8%AA%D8%8C%20%D8%AF%D9%88%D8%A8%D8%A7%D8%B1%D9%87%20%D8%A7%D9%85%D8%AA%D8%AD%D8%A7%D9%86%20%DA%A9%D9%86%DB%8C%D8%AF.%27)%3B%0A%20%20%20%20return%3B%0A%20%20%7D%0A%0A%20%20function%20askNumber(message%2C%20defaultValue%2C%20maximum)%20%7B%0A%20%20%20%20const%20input%20%3D%20prompt(message%2C%20defaultValue)%3B%0A%20%20%20%20if%20(input%20%3D%3D%3D%20null)%20return%20null%3B%0A%0A%20%20%20%20const%20digits%20%3D%20input.trim()%0A%20%20%20%20%20%20.replace(%2F%5B%DB%B0-%DB%B9%5D%2Fg%2C%20digit%20%3D%3E%20String(digit.charCodeAt(0)%20-%200x06F0))%0A%20%20%20%20%20%20.replace(%2F%5B%D9%A0-%D9%A9%5D%2Fg%2C%20digit%20%3D%3E%20String(digit.charCodeAt(0)%20-%200x0660))%3B%0A%20%20%20%20const%20value%20%3D%20Number(digits)%3B%0A%20%20%20%20if%20(!%2F%5E%5Cd%2B%24%2F.test(digits)%20%7C%7C%20value%20%3C%201%20%7C%7C%20value%20%3E%20maximum)%20%7B%0A%20%20%20%20%20%20alert(%27%DB%8C%DA%A9%20%D8%B9%D8%AF%D8%AF%20%D8%B5%D8%AD%DB%8C%D8%AD%20%D8%A8%DB%8C%D9%86%20%DB%B1%20%D8%AA%D8%A7%20%27%20%2B%20maximum.toLocaleString(%27fa-IR%27)%20%2B%20%27%20%D9%88%D8%A7%D8%B1%D8%AF%20%DA%A9%D9%86%DB%8C%D8%AF.%27)%3B%0A%20%20%20%20%20%20return%20null%3B%0A%20%20%20%20%7D%0A%20%20%20%20return%20value%3B%0A%20%20%7D%0A%0A%20%20let%20tableNumber%20%3D%201%3B%0A%20%20if%20(tables.length%20%3E%201)%20%7B%0A%20%20%20%20const%20count%20%3D%20tables.length.toLocaleString(%27fa-IR%27)%3B%0A%20%20%20%20tableNumber%20%3D%20askNumber(%27%D8%B4%D9%85%D8%A7%D8%B1%D9%87%D9%94%20%D8%AC%D8%AF%D9%88%D9%84%20%D8%B1%D8%A7%20%D8%A7%D8%B2%20%D8%A8%D8%A7%D9%84%D8%A7%20%D8%A8%D9%87%20%D9%BE%D8%A7%DB%8C%DB%8C%D9%86%20%D9%88%D8%A7%D8%B1%D8%AF%20%DA%A9%D9%86%DB%8C%D8%AF%20(%DB%B1%20%D8%AA%D8%A7%20%27%20%2B%20count%20%2B%20%27).%27%2C%20%271%27%2C%20tables.length)%3B%0A%20%20%20%20if%20(tableNumber%20%3D%3D%3D%20null)%20return%3B%0A%20%20%7D%0A%0A%20%20const%20rowsPerPage%20%3D%20askNumber(%27%DA%86%D9%86%D8%AF%20%D8%B1%D8%AF%DB%8C%D9%81%20%D8%AF%D8%B1%20%D9%87%D8%B1%20%D8%B5%D9%81%D8%AD%D9%87%20%D9%86%D9%85%D8%A7%DB%8C%D8%B4%20%D8%AF%D8%A7%D8%AF%D9%87%20%D8%B4%D9%88%D8%AF%D8%9F%20(%DB%B1%20%D8%AA%D8%A7%20%DB%B1%DB%B0%DB%B0)%27%2C%20%2750%27%2C%20100)%3B%0A%20%20if%20(rowsPerPage%20!%3D%3D%20null)%20tables%5BtableNumber%20-%201%5D.dataSource.pageSize(rowsPerPage)%3B%0A%7D)()%3B" draggable="true">سیدا · تنظیم تعداد ردیف‌ها</a></p>

اگر کشیدن دکمه کار نکرد، یک نشانک جدید با نام «سیدا · تنظیم تعداد ردیف‌ها» بسازید و آدرس زیر را در فیلد **URL** نشانک وارد کنید.

<textarea readonly dir="ltr" rows="3" aria-label="آدرس نشانک تنظیم تعداد ردیف‌های سیدا">javascript:(()%20%3D%3E%20%7B%0A%20%20if%20(location.origin%20!%3D%3D%20%27https%3A%2F%2Fsida.medu.ir%27)%20%7B%0A%20%20%20%20alert(%27%D9%86%D8%B4%D8%A7%D9%86%DA%A9%20%D8%B1%D8%A7%20%D8%AF%D8%B1%20%D8%B3%D8%A7%D9%85%D8%A7%D9%86%D9%87%D9%94%20%D8%B3%DB%8C%D8%AF%D8%A7%20%D8%A7%D8%AC%D8%B1%D8%A7%20%DA%A9%D9%86%DB%8C%D8%AF.%27)%3B%0A%20%20%20%20return%3B%0A%20%20%7D%0A%0A%20%20const%20jquery%20%3D%20window.kendo%3F.jQuery%20%3F%3F%20window.jQuery%3B%0A%20%20if%20(typeof%20jquery%20!%3D%3D%20%27function%27)%20%7B%0A%20%20%20%20alert(%27%D8%AC%D8%AF%D9%88%D9%84%20%D8%B3%DB%8C%D8%AF%D8%A7%20%D9%87%D9%86%D9%88%D8%B2%20%D8%A2%D9%85%D8%A7%D8%AF%D9%87%20%D9%86%DB%8C%D8%B3%D8%AA%20%DB%8C%D8%A7%20%D8%A8%D8%A7%20%D8%A7%DB%8C%D9%86%20%D9%86%D8%B4%D8%A7%D9%86%DA%A9%20%D8%B3%D8%A7%D8%B2%DA%AF%D8%A7%D8%B1%20%D9%86%DB%8C%D8%B3%D8%AA.%27)%3B%0A%20%20%20%20return%3B%0A%20%20%7D%0A%0A%20%20const%20grids%20%3D%20new%20Set()%3B%0A%20%20for%20(const%20pager%20of%20document.querySelectorAll(%27.k-grid-pager%20.k-pager-sizes%27))%20%7B%0A%20%20%20%20if%20(!pager.getClientRects().length%20%7C%7C%20getComputedStyle(pager).visibility%20!%3D%3D%20%27visible%27)%20continue%3B%0A%0A%20%20%20%20const%20grid%20%3D%20pager.closest(%27.k-grid%27)%3B%0A%20%20%20%20if%20(grid)%20grids.add(grid)%3B%0A%20%20%7D%0A%0A%20%20const%20tables%20%3D%20Array.from(grids%2C%20element%20%3D%3E%20(%7B%0A%20%20%20%20element%2C%0A%20%20%20%20dataSource%3A%20jquery(element).data(%27kendoGrid%27)%3F.dataSource%0A%20%20%7D)).filter(table%20%3D%3E%20typeof%20table.dataSource%3F.pageSize%20%3D%3D%3D%20%27function%27)%0A%20%20%20%20.sort((a%2C%20b)%20%3D%3E%20a.element.getBoundingClientRect().top%20-%20b.element.getBoundingClientRect().top)%3B%0A%0A%20%20if%20(!tables.length)%20%7B%0A%20%20%20%20alert(%27%D8%AC%D8%AF%D9%88%D9%84%DB%8C%20%D8%A8%D8%A7%20%DA%AF%D8%B2%DB%8C%D9%86%D9%87%D9%94%20%D8%AA%D8%B9%D8%AF%D8%A7%D8%AF%20%D8%B1%D8%AF%DB%8C%D9%81%20%D8%AF%D8%B1%20%D9%87%D8%B1%20%D8%B5%D9%81%D8%AD%D9%87%20%D9%BE%DB%8C%D8%AF%D8%A7%20%D9%86%D8%B4%D8%AF.%20%D8%A7%DA%AF%D8%B1%20%D8%B5%D9%81%D8%AD%D9%87%20%D8%AF%D8%B1%20%D8%AD%D8%A7%D9%84%20%D8%A8%D8%A7%D8%B1%DA%AF%D8%B0%D8%A7%D8%B1%DB%8C%20%D8%A7%D8%B3%D8%AA%D8%8C%20%D8%AF%D9%88%D8%A8%D8%A7%D8%B1%D9%87%20%D8%A7%D9%85%D8%AA%D8%AD%D8%A7%D9%86%20%DA%A9%D9%86%DB%8C%D8%AF.%27)%3B%0A%20%20%20%20return%3B%0A%20%20%7D%0A%0A%20%20function%20askNumber(message%2C%20defaultValue%2C%20maximum)%20%7B%0A%20%20%20%20const%20input%20%3D%20prompt(message%2C%20defaultValue)%3B%0A%20%20%20%20if%20(input%20%3D%3D%3D%20null)%20return%20null%3B%0A%0A%20%20%20%20const%20digits%20%3D%20input.trim()%0A%20%20%20%20%20%20.replace(%2F%5B%DB%B0-%DB%B9%5D%2Fg%2C%20digit%20%3D%3E%20String(digit.charCodeAt(0)%20-%200x06F0))%0A%20%20%20%20%20%20.replace(%2F%5B%D9%A0-%D9%A9%5D%2Fg%2C%20digit%20%3D%3E%20String(digit.charCodeAt(0)%20-%200x0660))%3B%0A%20%20%20%20const%20value%20%3D%20Number(digits)%3B%0A%20%20%20%20if%20(!%2F%5E%5Cd%2B%24%2F.test(digits)%20%7C%7C%20value%20%3C%201%20%7C%7C%20value%20%3E%20maximum)%20%7B%0A%20%20%20%20%20%20alert(%27%DB%8C%DA%A9%20%D8%B9%D8%AF%D8%AF%20%D8%B5%D8%AD%DB%8C%D8%AD%20%D8%A8%DB%8C%D9%86%20%DB%B1%20%D8%AA%D8%A7%20%27%20%2B%20maximum.toLocaleString(%27fa-IR%27)%20%2B%20%27%20%D9%88%D8%A7%D8%B1%D8%AF%20%DA%A9%D9%86%DB%8C%D8%AF.%27)%3B%0A%20%20%20%20%20%20return%20null%3B%0A%20%20%20%20%7D%0A%20%20%20%20return%20value%3B%0A%20%20%7D%0A%0A%20%20let%20tableNumber%20%3D%201%3B%0A%20%20if%20(tables.length%20%3E%201)%20%7B%0A%20%20%20%20const%20count%20%3D%20tables.length.toLocaleString(%27fa-IR%27)%3B%0A%20%20%20%20tableNumber%20%3D%20askNumber(%27%D8%B4%D9%85%D8%A7%D8%B1%D9%87%D9%94%20%D8%AC%D8%AF%D9%88%D9%84%20%D8%B1%D8%A7%20%D8%A7%D8%B2%20%D8%A8%D8%A7%D9%84%D8%A7%20%D8%A8%D9%87%20%D9%BE%D8%A7%DB%8C%DB%8C%D9%86%20%D9%88%D8%A7%D8%B1%D8%AF%20%DA%A9%D9%86%DB%8C%D8%AF%20(%DB%B1%20%D8%AA%D8%A7%20%27%20%2B%20count%20%2B%20%27).%27%2C%20%271%27%2C%20tables.length)%3B%0A%20%20%20%20if%20(tableNumber%20%3D%3D%3D%20null)%20return%3B%0A%20%20%7D%0A%0A%20%20const%20rowsPerPage%20%3D%20askNumber(%27%DA%86%D9%86%D8%AF%20%D8%B1%D8%AF%DB%8C%D9%81%20%D8%AF%D8%B1%20%D9%87%D8%B1%20%D8%B5%D9%81%D8%AD%D9%87%20%D9%86%D9%85%D8%A7%DB%8C%D8%B4%20%D8%AF%D8%A7%D8%AF%D9%87%20%D8%B4%D9%88%D8%AF%D8%9F%20(%DB%B1%20%D8%AA%D8%A7%20%DB%B1%DB%B0%DB%B0)%27%2C%20%2750%27%2C%20100)%3B%0A%20%20if%20(rowsPerPage%20!%3D%3D%20null)%20tables%5BtableNumber%20-%201%5D.dataSource.pageSize(rowsPerPage)%3B%0A%7D)()%3B</textarea>
<button type="button" class="btn" id="copy">کپی آدرس نشانک</button>

اگر قبلاً نشانک را ذخیره کرده‌اید، آدرس نشانک قبلی را با آدرس جدید جایگزین کنید یا نشانک تازه‌ای ذخیره کنید.

## اجرا

۱. در سیدا صفحه‌ای را باز کنید که پایین جدولش گزینهٔ تعداد موارد در هر صفحه دارد. پس از بارگذاری جدول، روی نشانک ذخیره‌شده کلیک کنید.  
۲. اگر چند جدول سازگار وجود دارد، شمارهٔ جدول موردنظر را به ترتیب نمایش از بالا به پایین وارد کنید.  
۳. عددی از ۱ تا ۱۰۰ وارد کنید یا مقدار پیش‌فرض ۵۰ را تأیید کنید. ارقام فارسی و انگلیسی پذیرفته می‌شوند. با زدن «لغو»، تعداد ردیف‌ها تغییر نمی‌کند.  
۴. برای بازگشت به تعداد اولیه، صفحهٔ سیدا را تازه‌سازی کنید.

اگر جدول هنوز بارگذاری نشده یا از نوع دیگری است، نشانک پیام می‌دهد. تعداد ۵۰ ردیف در صفحهٔ «مشاهدهٔ مشخصات دانش‌آموزان» آزمایش شده است. تشخیص جدول در صفحه‌های دیگر با جدول‌های آزمایشی بررسی شده و سازگاری آن صفحه‌ها بر اساس نوع جدول است.

<details>
<summary>مشاهدهٔ کد خوانا</summary>

```js
(() => {
  if (location.origin !== 'https://sida.medu.ir') {
    alert('نشانک را در سامانهٔ سیدا اجرا کنید.');
    return;
  }

  const jquery = window.kendo?.jQuery ?? window.jQuery;
  if (typeof jquery !== 'function') {
    alert('جدول سیدا هنوز آماده نیست یا با این نشانک سازگار نیست.');
    return;
  }

  const grids = new Set();
  for (const pager of document.querySelectorAll('.k-grid-pager .k-pager-sizes')) {
    if (!pager.getClientRects().length || getComputedStyle(pager).visibility !== 'visible') continue;

    const grid = pager.closest('.k-grid');
    if (grid) grids.add(grid);
  }

  const tables = Array.from(grids, element => ({
    element,
    dataSource: jquery(element).data('kendoGrid')?.dataSource
  })).filter(table => typeof table.dataSource?.pageSize === 'function')
    .sort((a, b) => a.element.getBoundingClientRect().top - b.element.getBoundingClientRect().top);

  if (!tables.length) {
    alert('جدولی با گزینهٔ تعداد ردیف در هر صفحه پیدا نشد. اگر صفحه در حال بارگذاری است، دوباره امتحان کنید.');
    return;
  }

  function askNumber(message, defaultValue, maximum) {
    const input = prompt(message, defaultValue);
    if (input === null) return null;

    const digits = input.trim()
      .replace(/[۰-۹]/g, digit => String(digit.charCodeAt(0) - 0x06F0))
      .replace(/[٠-٩]/g, digit => String(digit.charCodeAt(0) - 0x0660));
    const value = Number(digits);
    if (!/^\d+$/.test(digits) || value < 1 || value > maximum) {
      alert('یک عدد صحیح بین ۱ تا ' + maximum.toLocaleString('fa-IR') + ' وارد کنید.');
      return null;
    }
    return value;
  }

  let tableNumber = 1;
  if (tables.length > 1) {
    const count = tables.length.toLocaleString('fa-IR');
    tableNumber = askNumber('شمارهٔ جدول را از بالا به پایین وارد کنید (۱ تا ' + count + ').', '1', tables.length);
    if (tableNumber === null) return;
  }

  const rowsPerPage = askNumber('چند ردیف در هر صفحه نمایش داده شود؟ (۱ تا ۱۰۰)', '50', 100);
  if (rowsPerPage !== null) tables[tableNumber - 1].dataSource.pageSize(rowsPerPage);
})();
```

</details>

