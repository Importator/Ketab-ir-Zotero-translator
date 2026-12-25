# Ketab.ir – Zotero Translator

A community-developed Zotero translator that retrieves bibliographic metadata for Iranian books from **Ketab.ir** using their ISBN.

This project aims to improve Zotero support for Persian-language and Iranian publications.

## Features

- Search for Iranian books using ISBN.
- Retrieve bibliographic metadata from Ketab.ir.
- Import book information directly into Zotero.

## Installation

1. Download the [`Ketab.IR.js`](Ketab.IR.js) file from this repository.
2. Open Zotero and go to **Edit → Settings → Advanced → Files and Folders**.
3. Click **Show Data Directory**.
4. Close Zotero completely.
5. Open the `translators` folder inside the data directory.
6. Copy `Ketab.IR.js` into that folder.
7. Restart Zotero.

### Using the Translator

1. Open Zotero.
2. Click **Add Item by Identifier** (the magic wand icon).
3. Enter the book's ISBN.
4. Zotero will retrieve the matching bibliographic information from Ketab.ir.

## Data Source

Metadata is retrieved from the public-facing search API of [Ketab.ir](https://search.ketab.ir/), operated by the Iranian Book and Literature House.

This is an independent community project and is not officially affiliated with Ketab.ir or Zotero.

---
## Known Limitations
> [!WARNING]
> - **Regional access restriction:** The Ketab.ir API appears to restrict access based on the request's IP address. During testing, requests from Iranian IP addresses were successful, while requests from outside Iran returned an authorization error. Therefore, the translator may not work for users accessing the API from outside Iran.


## راهنمای فارسی

### معرفی
<div dir="rtl">
**Ketab.ir – Zotero Translator** یک مترجم اختصاصی برای نرم‌افزار مدیریت منابع علمی Zotero است که امکان دریافت اطلاعات کتاب‌شناختی کتاب‌های ایرانی را با استفاده از شناسهٔ شابک (ISBN) فراهم می‌کند.
</div>

هدف پروژه، بهبود پشتیبانی زوترو از کتاب‌های فارسی و انتشارات ایرانی است.

### امکانات

- جست‌وجوی کتاب‌های ایرانی با استفاده از شابک.
- دریافت اطلاعات کتاب‌شناختی از پایگاه خانه کتاب و ادبیات ایران.
- افزودن مستقیم اطلاعات کتاب به کتابخانهٔ Zotero.


### نصب

1. فایل [`Ketab.IR.js`](Ketab.IR.js) را از مخزن دانلود کنید.
2. نرم‌افزار Zotero را باز کنید و به مسیر زیر بروید:

**Edit → Settings → Advanced → Files and Folders**

3. روی گزینهٔ **Show Data Directory** کلیک کنید.
4. وارد پوشهٔ `translators` در پوشهٔ داده‌های Zotero شوید.
5. فایل `Ketab.IR.js` را در این پوشه کپی کنید.
6. نرم‌افزار Zotero را کاملاً ببندید.

<div dir="rtl">
7. Zotero را دوباره اجرا کنید.
</div>


### نحوه استفاده

<div dir="rtl">
1. نرم‌افزار Zotero را باز کنید.
2. روی گزینهٔ **Add Item by Identifier** (آیکون عصای جادویی) کلیک کنید.
3. شابک کتاب موردنظر را وارد کنید.
4. زوترو اطلاعات کتاب‌شناختی منطبق با شابک را از پایگاه خانه کتاب دریافت می‌کند. (ممکن است فرایند جستجو تا یک دقیقه به طول انجامد)
</div>

### منبع داده

اطلاعات کتاب‌شناختی از API جست‌وجوی عمومی [خانه کتاب و ادبیات ایران](https://search.ketab.ir/) دریافت می‌شود.
این پروژه مستقل و جامعه‌محور است و وابستگی رسمی به Zotero یا خانه کتاب و ادبیات ایران ندارد.


## محدودیت‌های شناخته‌شده

- **محدودیت دسترسی منطقه‌ای:** به نظر می‌رسد API خانه کتاب، دسترسی را بر اساس نشانی IP درخواست‌کننده محدود می‌کند. در آزمایش‌های انجام‌شده، درخواست‌ها از طریق IP ایران موفق بودند، اما درخواست‌ها از خارج ایران با خطای عدم مجوز مواجه شدند. بنابراین ممکن است ابزار برای کاربرانی که از خارج ایران به API دسترسی پیدا می‌کنند، کار نکند، لذا در صورت سکونت در ایران از خاموش بودن VPN خود اطمینان حاصل کرده و در صورت اقامت در خارج از ایران نسبت به تهیه VPN مناسب با IP ایران، اقدام نمائید.


---

## License

This project is licensed under the GNU Affero General Public License v3.0 or later (AGPL-3.0-or-later). See the [LICENSE](LICENSE) file for details.


این پروژه تحت مجوز عمومی همگانی آفرو گنو، نسخهٔ ۳ یا بالاتر (AGPL-3.0-or-later) منتشر شده است. برای جزئیات بیشتر، فایل [LICENSE](LICENSE) را مطالعه کنید.
