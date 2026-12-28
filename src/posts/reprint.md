---
order: 14
category: 0
title: "چاپ مجدد فرم‌های تاریخ‌دار"
status: "نشانک آماده"
---

این نشانک تاریخ مشخصی را در متن کارنامه‌های بازشده در سیدا، برای بازچاپ با تاریخ مورد تأیید اداره جایگزین می‌کند. تغییر در همان صفحهٔ مرورگر اعمال می‌شود. برای برگشت به متن اولیه، صفحه را تازه‌سازی کنید.

## نصب نشانک در مرورگر کامپیوتر

۱. در Chrome یا Edge با `Ctrl+Shift+B` نوار نشانک‌ها را نمایش دهید.  
۲. دکمهٔ زیر را روی نوار نشانک‌ها بکشید و رها کنید.

<p><a class="btn" href="javascript:(()%20%3D%3E%20%7B%0A%20%20if%20(location.origin%20!%3D%3D%20%27https%3A%2F%2Fsida.medu.ir%27)%20%7B%0A%20%20%20%20alert(%27%D9%86%D8%B4%D8%A7%D9%86%DA%A9%20%D8%B1%D8%A7%20%D8%AF%D8%B1%20%D8%B5%D9%81%D8%AD%D9%87%D9%94%20%DA%A9%D8%A7%D8%B1%D9%86%D8%A7%D9%85%D9%87%E2%80%8C%D9%87%D8%A7%DB%8C%20%D8%B3%DB%8C%D8%AF%D8%A7%20%D8%A7%D8%AC%D8%B1%D8%A7%20%DA%A9%D9%86%DB%8C%D8%AF.%27)%3B%0A%20%20%20%20return%3B%0A%20%20%7D%0A%0A%20%20const%20toLatin%20%3D%20text%20%3D%3E%20text.replace(%2F%5B%DB%B0-%DB%B9%D9%A0-%D9%A9%5D%2Fg%2C%20digit%20%3D%3E%0A%20%20%20%20String(digit.charCodeAt(0)%20-%20(%2F%5B%DB%B0-%DB%B9%5D%2F.test(digit)%20%3F%200x06F0%20%3A%200x0660))%0A%20%20)%3B%0A%0A%20%20function%20readDate(message)%20%7B%0A%20%20%20%20const%20input%20%3D%20prompt(message)%3B%0A%20%20%20%20if%20(input%20%3D%3D%3D%20null)%20return%20null%3B%0A%20%20%20%20const%20value%20%3D%20toLatin(input.trim())%3B%0A%20%20%20%20const%20parts%20%3D%20%2F%5E(%5Cd%7B4%7D)%5C%2F(%5Cd%7B1%2C2%7D)%5C%2F(%5Cd%7B1%2C2%7D)%24%2F.exec(value)%3B%0A%20%20%20%20const%20month%20%3D%20Number(parts%3F.%5B2%5D)%3B%0A%20%20%20%20const%20day%20%3D%20Number(parts%3F.%5B3%5D)%3B%0A%20%20%20%20if%20(!parts%20%7C%7C%20month%20%3C%201%20%7C%7C%20month%20%3E%2012%20%7C%7C%20day%20%3C%201%20%7C%7C%20day%20%3E%20(month%20%3C%3D%206%20%3F%2031%20%3A%2030))%20%7B%0A%20%20%20%20%20%20alert(%27%D8%AA%D8%A7%D8%B1%DB%8C%D8%AE%20%D8%B4%D9%85%D8%B3%DB%8C%20%D8%B1%D8%A7%20%D9%85%D8%A7%D9%86%D9%86%D8%AF%20%DB%B1%DB%B4%DB%B0%DB%B5%2F%DB%B1%DB%B0%2F%DB%B7%20%D9%88%D8%A7%D8%B1%D8%AF%20%DA%A9%D9%86%DB%8C%D8%AF.%27)%3B%0A%20%20%20%20%20%20return%20null%3B%0A%20%20%20%20%7D%0A%20%20%20%20return%20%7B%20value%2C%20key%3A%20parts.slice(1).map(Number).join(%27%2F%27)%20%7D%3B%0A%20%20%7D%0A%0A%20%20const%20current%20%3D%20readDate(%27%D8%AA%D8%A7%D8%B1%DB%8C%D8%AE%20%D9%81%D8%B9%D9%84%DB%8C%20%D8%B1%D9%88%DB%8C%20%DA%A9%D8%A7%D8%B1%D9%86%D8%A7%D9%85%D9%87%E2%80%8C%D9%87%D8%A7%20%D8%B1%D8%A7%20%D9%88%D8%A7%D8%B1%D8%AF%20%DA%A9%D9%86%DB%8C%D8%AF.%27)%3B%0A%20%20if%20(!current)%20return%3B%0A%20%20const%20replacement%20%3D%20readDate(%27%D8%AA%D8%A7%D8%B1%DB%8C%D8%AE%20%D9%85%D9%88%D8%B1%D8%AF%20%D8%AA%D8%A3%DB%8C%DB%8C%D8%AF%20%D8%A7%D8%AF%D8%A7%D8%B1%D9%87%20%D8%A8%D8%B1%D8%A7%DB%8C%20%D8%AF%D8%B1%D8%AC%20%D8%B1%D9%88%DB%8C%20%D9%86%D8%B3%D8%AE%D9%87%D9%94%20%DA%86%D8%A7%D9%BE%DB%8C%20%D8%B1%D8%A7%20%D9%88%D8%A7%D8%B1%D8%AF%20%DA%A9%D9%86%DB%8C%D8%AF.%27)%3B%0A%20%20if%20(!replacement%20%7C%7C%20replacement.key%20%3D%3D%3D%20current.key)%20return%3B%0A%0A%20%20const%20datePattern%20%3D%20%2F(%3F%3C!%5B0-9%DB%B0-%DB%B9%D9%A0-%D9%A9%2F%5D)%5B0-9%DB%B0-%DB%B9%D9%A0-%D9%A9%5D%7B4%7D%5C%2F%5B0-9%DB%B0-%DB%B9%D9%A0-%D9%A9%5D%7B1%2C2%7D%5C%2F%5B0-9%DB%B0-%DB%B9%D9%A0-%D9%A9%5D%7B1%2C2%7D(%3F!%5B0-9%DB%B0-%DB%B9%D9%A0-%D9%A9%2F%5D)%2Fg%3B%0A%20%20const%20changes%20%3D%20%5B%5D%3B%0A%20%20let%20count%20%3D%200%3B%0A%0A%20%20function%20scan(report)%20%7B%0A%20%20%20%20if%20(!report%3F.body)%20return%3B%0A%20%20%20%20const%20walker%20%3D%20report.createTreeWalker(report.body%2C%20NodeFilter.SHOW_TEXT)%3B%0A%20%20%20%20while%20(walker.nextNode())%20%7B%0A%20%20%20%20%20%20const%20node%20%3D%20walker.currentNode%3B%0A%20%20%20%20%20%20if%20(node.parentElement.closest(%27script%2C%20style%2C%20noscript%2C%20template%2C%20textarea%2C%20select%2C%20%5Bcontenteditable%5D%2C%20%5Bhidden%5D%27))%20continue%3B%0A%0A%20%20%20%20%20%20const%20updated%20%3D%20node.data.replace(datePattern%2C%20date%20%3D%3E%20%7B%0A%20%20%20%20%20%20%20%20if%20(toLatin(date).split(%27%2F%27).map(Number).join(%27%2F%27)%20!%3D%3D%20current.key)%20return%20date%3B%0A%20%20%20%20%20%20%20%20count%20%2B%3D%201%3B%0A%20%20%20%20%20%20%20%20const%20zero%20%3D%20%2F%5B%DB%B0-%DB%B9%5D%2F.test(date)%20%3F%20%27%DB%B0%27%20%3A%20%2F%5B%D9%A0-%D9%A9%5D%2F.test(date)%20%3F%20%27%D9%A0%27%20%3A%20%270%27%3B%0A%20%20%20%20%20%20%20%20return%20replacement.value.replace(%2F%5Cd%2Fg%2C%20digit%20%3D%3E%0A%20%20%20%20%20%20%20%20%20%20String.fromCharCode(zero.charCodeAt(0)%20%2B%20Number(digit))%0A%20%20%20%20%20%20%20%20)%3B%0A%20%20%20%20%20%20%7D)%3B%0A%20%20%20%20%20%20if%20(updated%20!%3D%3D%20node.data)%20changes.push(%7B%20node%2C%20updated%20%7D)%3B%0A%20%20%20%20%7D%0A%20%20%20%20for%20(const%20frame%20of%20report.querySelectorAll(%27iframe%2C%20frame%27))%20%7B%0A%20%20%20%20%20%20scan(frame.contentDocument)%3B%0A%20%20%20%20%7D%0A%20%20%7D%0A%0A%20%20scan(document)%3B%0A%20%20if%20(!count)%20%7B%0A%20%20%20%20alert(%27%D8%AA%D8%A7%D8%B1%DB%8C%D8%AE%20%D9%88%D8%A7%D8%B1%D8%AF%D8%B4%D8%AF%D9%87%20%D8%AF%D8%B1%20%D9%85%D8%AA%D9%86%20%DA%A9%D8%A7%D8%B1%D9%86%D8%A7%D9%85%D9%87%E2%80%8C%D9%87%D8%A7%DB%8C%20%D8%A7%DB%8C%D9%86%20%D8%B5%D9%81%D8%AD%D9%87%20%D9%BE%DB%8C%D8%AF%D8%A7%20%D9%86%D8%B4%D8%AF.%27)%3B%0A%20%20%20%20return%3B%0A%20%20%7D%0A%0A%20%20const%20total%20%3D%20count.toLocaleString(%27fa-IR%27)%3B%0A%20%20if%20(!confirm(total%20%2B%20%27%20%D9%85%D9%88%D8%B1%D8%AF%20%D8%A7%D8%B2%20%D8%AA%D8%A7%D8%B1%DB%8C%D8%AE%20%27%20%2B%20current.value%20%2B%20%27%20%D8%A8%D9%87%20%27%20%2B%20replacement.value%20%2B%20%27%20%D8%AA%D8%BA%DB%8C%DB%8C%D8%B1%20%DA%A9%D9%86%D8%AF%D8%9F%27))%20return%3B%0A%20%20for%20(const%20%7B%20node%2C%20updated%20%7D%20of%20changes)%20node.data%20%3D%20updated%3B%0A%7D)()%3B" draggable="true">سیدا · تاریخ بازچاپ کارنامه‌ها</a></p>

اگر کشیدن دکمه کار نکرد، یک نشانک جدید با نام «سیدا · تاریخ بازچاپ کارنامه‌ها» بسازید و آدرس زیر را در فیلد **URL** نشانک وارد کنید.

<textarea readonly dir="ltr" rows="3" aria-label="آدرس نشانک تاریخ بازچاپ کارنامه‌ها">javascript:(()%20%3D%3E%20%7B%0A%20%20if%20(location.origin%20!%3D%3D%20%27https%3A%2F%2Fsida.medu.ir%27)%20%7B%0A%20%20%20%20alert(%27%D9%86%D8%B4%D8%A7%D9%86%DA%A9%20%D8%B1%D8%A7%20%D8%AF%D8%B1%20%D8%B5%D9%81%D8%AD%D9%87%D9%94%20%DA%A9%D8%A7%D8%B1%D9%86%D8%A7%D9%85%D9%87%E2%80%8C%D9%87%D8%A7%DB%8C%20%D8%B3%DB%8C%D8%AF%D8%A7%20%D8%A7%D8%AC%D8%B1%D8%A7%20%DA%A9%D9%86%DB%8C%D8%AF.%27)%3B%0A%20%20%20%20return%3B%0A%20%20%7D%0A%0A%20%20const%20toLatin%20%3D%20text%20%3D%3E%20text.replace(%2F%5B%DB%B0-%DB%B9%D9%A0-%D9%A9%5D%2Fg%2C%20digit%20%3D%3E%0A%20%20%20%20String(digit.charCodeAt(0)%20-%20(%2F%5B%DB%B0-%DB%B9%5D%2F.test(digit)%20%3F%200x06F0%20%3A%200x0660))%0A%20%20)%3B%0A%0A%20%20function%20readDate(message)%20%7B%0A%20%20%20%20const%20input%20%3D%20prompt(message)%3B%0A%20%20%20%20if%20(input%20%3D%3D%3D%20null)%20return%20null%3B%0A%20%20%20%20const%20value%20%3D%20toLatin(input.trim())%3B%0A%20%20%20%20const%20parts%20%3D%20%2F%5E(%5Cd%7B4%7D)%5C%2F(%5Cd%7B1%2C2%7D)%5C%2F(%5Cd%7B1%2C2%7D)%24%2F.exec(value)%3B%0A%20%20%20%20const%20month%20%3D%20Number(parts%3F.%5B2%5D)%3B%0A%20%20%20%20const%20day%20%3D%20Number(parts%3F.%5B3%5D)%3B%0A%20%20%20%20if%20(!parts%20%7C%7C%20month%20%3C%201%20%7C%7C%20month%20%3E%2012%20%7C%7C%20day%20%3C%201%20%7C%7C%20day%20%3E%20(month%20%3C%3D%206%20%3F%2031%20%3A%2030))%20%7B%0A%20%20%20%20%20%20alert(%27%D8%AA%D8%A7%D8%B1%DB%8C%D8%AE%20%D8%B4%D9%85%D8%B3%DB%8C%20%D8%B1%D8%A7%20%D9%85%D8%A7%D9%86%D9%86%D8%AF%20%DB%B1%DB%B4%DB%B0%DB%B5%2F%DB%B1%DB%B0%2F%DB%B7%20%D9%88%D8%A7%D8%B1%D8%AF%20%DA%A9%D9%86%DB%8C%D8%AF.%27)%3B%0A%20%20%20%20%20%20return%20null%3B%0A%20%20%20%20%7D%0A%20%20%20%20return%20%7B%20value%2C%20key%3A%20parts.slice(1).map(Number).join(%27%2F%27)%20%7D%3B%0A%20%20%7D%0A%0A%20%20const%20current%20%3D%20readDate(%27%D8%AA%D8%A7%D8%B1%DB%8C%D8%AE%20%D9%81%D8%B9%D9%84%DB%8C%20%D8%B1%D9%88%DB%8C%20%DA%A9%D8%A7%D8%B1%D9%86%D8%A7%D9%85%D9%87%E2%80%8C%D9%87%D8%A7%20%D8%B1%D8%A7%20%D9%88%D8%A7%D8%B1%D8%AF%20%DA%A9%D9%86%DB%8C%D8%AF.%27)%3B%0A%20%20if%20(!current)%20return%3B%0A%20%20const%20replacement%20%3D%20readDate(%27%D8%AA%D8%A7%D8%B1%DB%8C%D8%AE%20%D9%85%D9%88%D8%B1%D8%AF%20%D8%AA%D8%A3%DB%8C%DB%8C%D8%AF%20%D8%A7%D8%AF%D8%A7%D8%B1%D9%87%20%D8%A8%D8%B1%D8%A7%DB%8C%20%D8%AF%D8%B1%D8%AC%20%D8%B1%D9%88%DB%8C%20%D9%86%D8%B3%D8%AE%D9%87%D9%94%20%DA%86%D8%A7%D9%BE%DB%8C%20%D8%B1%D8%A7%20%D9%88%D8%A7%D8%B1%D8%AF%20%DA%A9%D9%86%DB%8C%D8%AF.%27)%3B%0A%20%20if%20(!replacement%20%7C%7C%20replacement.key%20%3D%3D%3D%20current.key)%20return%3B%0A%0A%20%20const%20datePattern%20%3D%20%2F(%3F%3C!%5B0-9%DB%B0-%DB%B9%D9%A0-%D9%A9%2F%5D)%5B0-9%DB%B0-%DB%B9%D9%A0-%D9%A9%5D%7B4%7D%5C%2F%5B0-9%DB%B0-%DB%B9%D9%A0-%D9%A9%5D%7B1%2C2%7D%5C%2F%5B0-9%DB%B0-%DB%B9%D9%A0-%D9%A9%5D%7B1%2C2%7D(%3F!%5B0-9%DB%B0-%DB%B9%D9%A0-%D9%A9%2F%5D)%2Fg%3B%0A%20%20const%20changes%20%3D%20%5B%5D%3B%0A%20%20let%20count%20%3D%200%3B%0A%0A%20%20function%20scan(report)%20%7B%0A%20%20%20%20if%20(!report%3F.body)%20return%3B%0A%20%20%20%20const%20walker%20%3D%20report.createTreeWalker(report.body%2C%20NodeFilter.SHOW_TEXT)%3B%0A%20%20%20%20while%20(walker.nextNode())%20%7B%0A%20%20%20%20%20%20const%20node%20%3D%20walker.currentNode%3B%0A%20%20%20%20%20%20if%20(node.parentElement.closest(%27script%2C%20style%2C%20noscript%2C%20template%2C%20textarea%2C%20select%2C%20%5Bcontenteditable%5D%2C%20%5Bhidden%5D%27))%20continue%3B%0A%0A%20%20%20%20%20%20const%20updated%20%3D%20node.data.replace(datePattern%2C%20date%20%3D%3E%20%7B%0A%20%20%20%20%20%20%20%20if%20(toLatin(date).split(%27%2F%27).map(Number).join(%27%2F%27)%20!%3D%3D%20current.key)%20return%20date%3B%0A%20%20%20%20%20%20%20%20count%20%2B%3D%201%3B%0A%20%20%20%20%20%20%20%20const%20zero%20%3D%20%2F%5B%DB%B0-%DB%B9%5D%2F.test(date)%20%3F%20%27%DB%B0%27%20%3A%20%2F%5B%D9%A0-%D9%A9%5D%2F.test(date)%20%3F%20%27%D9%A0%27%20%3A%20%270%27%3B%0A%20%20%20%20%20%20%20%20return%20replacement.value.replace(%2F%5Cd%2Fg%2C%20digit%20%3D%3E%0A%20%20%20%20%20%20%20%20%20%20String.fromCharCode(zero.charCodeAt(0)%20%2B%20Number(digit))%0A%20%20%20%20%20%20%20%20)%3B%0A%20%20%20%20%20%20%7D)%3B%0A%20%20%20%20%20%20if%20(updated%20!%3D%3D%20node.data)%20changes.push(%7B%20node%2C%20updated%20%7D)%3B%0A%20%20%20%20%7D%0A%20%20%20%20for%20(const%20frame%20of%20report.querySelectorAll(%27iframe%2C%20frame%27))%20%7B%0A%20%20%20%20%20%20scan(frame.contentDocument)%3B%0A%20%20%20%20%7D%0A%20%20%7D%0A%0A%20%20scan(document)%3B%0A%20%20if%20(!count)%20%7B%0A%20%20%20%20alert(%27%D8%AA%D8%A7%D8%B1%DB%8C%D8%AE%20%D9%88%D8%A7%D8%B1%D8%AF%D8%B4%D8%AF%D9%87%20%D8%AF%D8%B1%20%D9%85%D8%AA%D9%86%20%DA%A9%D8%A7%D8%B1%D9%86%D8%A7%D9%85%D9%87%E2%80%8C%D9%87%D8%A7%DB%8C%20%D8%A7%DB%8C%D9%86%20%D8%B5%D9%81%D8%AD%D9%87%20%D9%BE%DB%8C%D8%AF%D8%A7%20%D9%86%D8%B4%D8%AF.%27)%3B%0A%20%20%20%20return%3B%0A%20%20%7D%0A%0A%20%20const%20total%20%3D%20count.toLocaleString(%27fa-IR%27)%3B%0A%20%20if%20(!confirm(total%20%2B%20%27%20%D9%85%D9%88%D8%B1%D8%AF%20%D8%A7%D8%B2%20%D8%AA%D8%A7%D8%B1%DB%8C%D8%AE%20%27%20%2B%20current.value%20%2B%20%27%20%D8%A8%D9%87%20%27%20%2B%20replacement.value%20%2B%20%27%20%D8%AA%D8%BA%DB%8C%DB%8C%D8%B1%20%DA%A9%D9%86%D8%AF%D8%9F%27))%20return%3B%0A%20%20for%20(const%20%7B%20node%2C%20updated%20%7D%20of%20changes)%20node.data%20%3D%20updated%3B%0A%7D)()%3B</textarea>
<button type="button" class="btn" id="copy">کپی آدرس نشانک</button>

## نمونهٔ استفاده برای چاپ دفتر نتایج ارزشیابی

اگر مدرسه پس از موعد برای چاپ دفتر اقدام می‌کند، با هماهنگی اداره تاریخ قابل درج روی نسخهٔ چاپی را مشخص کنید. این تاریخ می‌تواند نزدیک به تاریخ ابلاغ بخشنامهٔ چاپ دفتر نتایج ارزشیابی باشد.

۱. در سیدا، همان صفحه‌ای را که کارنامه‌های آمادهٔ چاپ در آن نمایش داده شده‌اند باز کنید و روی نشانک ذخیره‌شده کلیک کنید.  
۲. تاریخ فعلیِ روی کارنامه‌ها را وارد کنید، مثلاً **۱۴۰۵/۱۰/۷**. سپس تاریخ جایگزین مورد تأیید اداره را وارد کنید، مثلاً **۱۴۰۵/۹/۷**.  
۳. تعداد موارد پیدا‌شده را بررسی و تغییر را تأیید کنید. تاریخ را روی نمونهٔ کارنامه‌ها و در پیش‌نمایش چاپ بررسی کنید و سپس چاپ بگیرید.

نشانک ارقام فارسی، عربی و انگلیسی را می‌پذیرد. با زدن «لغو»، متن صفحه دست‌نخورده می‌ماند. نشانک روی تاریخ‌هایی کار می‌کند که به‌صورت متن در صفحهٔ کارنامه‌ها نمایش داده می‌شوند.

<details>
<summary>مشاهدهٔ کد خوانا</summary>

```js
(() => {
  if (location.origin !== 'https://sida.medu.ir') {
    alert('نشانک را در صفحهٔ کارنامه‌های سیدا اجرا کنید.');
    return;
  }

  const toLatin = text => text.replace(/[۰-۹٠-٩]/g, digit =>
    String(digit.charCodeAt(0) - (/[۰-۹]/.test(digit) ? 0x06F0 : 0x0660))
  );

  function readDate(message) {
    const input = prompt(message);
    if (input === null) return null;
    const value = toLatin(input.trim());
    const parts = /^(\d{4})\/(\d{1,2})\/(\d{1,2})$/.exec(value);
    const month = Number(parts?.[2]);
    const day = Number(parts?.[3]);
    if (!parts || month < 1 || month > 12 || day < 1 || day > (month <= 6 ? 31 : 30)) {
      alert('تاریخ شمسی را مانند ۱۴۰۵/۱۰/۷ وارد کنید.');
      return null;
    }
    return { value, key: parts.slice(1).map(Number).join('/') };
  }

  const current = readDate('تاریخ فعلی روی کارنامه‌ها را وارد کنید.');
  if (!current) return;
  const replacement = readDate('تاریخ مورد تأیید اداره برای درج روی نسخهٔ چاپی را وارد کنید.');
  if (!replacement || replacement.key === current.key) return;

  const datePattern = /(?<![0-9۰-۹٠-٩/])[0-9۰-۹٠-٩]{4}\/[0-9۰-۹٠-٩]{1,2}\/[0-9۰-۹٠-٩]{1,2}(?![0-9۰-۹٠-٩/])/g;
  const changes = [];
  let count = 0;

  function scan(report) {
    if (!report?.body) return;
    const walker = report.createTreeWalker(report.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.parentElement.closest('script, style, noscript, template, textarea, select, [contenteditable], [hidden]')) continue;

      const updated = node.data.replace(datePattern, date => {
        if (toLatin(date).split('/').map(Number).join('/') !== current.key) return date;
        count += 1;
        const zero = /[۰-۹]/.test(date) ? '۰' : /[٠-٩]/.test(date) ? '٠' : '0';
        return replacement.value.replace(/\d/g, digit =>
          String.fromCharCode(zero.charCodeAt(0) + Number(digit))
        );
      });
      if (updated !== node.data) changes.push({ node, updated });
    }
    for (const frame of report.querySelectorAll('iframe, frame')) {
      scan(frame.contentDocument);
    }
  }

  scan(document);
  if (!count) {
    alert('تاریخ واردشده در متن کارنامه‌های این صفحه پیدا نشد.');
    return;
  }

  const total = count.toLocaleString('fa-IR');
  if (!confirm(total + ' مورد از تاریخ ' + current.value + ' به ' + replacement.value + ' تغییر کند؟')) return;
  for (const { node, updated } of changes) node.data = updated;
})();
```

</details>
