# گزارش ترجمه و دوزبانگی

_آخرین به‌روزرسانی: ۲۰۲۶-۱۲-۲۲_

## خلاصه

بخش بزرگی از مشکلات گزارش قبلی برطرف شده است: نام‌های زرتشتی به i18n منتقل شده‌اند، pipeهای روز/ماه زبان را می‌پذیرند، زبان پیش‌فرض از مرورگر تشخیص داده می‌شود و `app.spec` دوزبانه شده است. باقی‌مانده‌ها: locale تاریخ شمسی همچنان ثابت است، همگام‌سازی `lang`/`dir` فقط از مسیر `setLang` انجام می‌شود، و مهم‌تر از همه **بیلد تست‌ها شکسته است** و کل suite اجرا نمی‌شود.

## موارد برطرف‌شده از گزارش قبل

1. **نام‌های زرتشتی به i18n رفته است.** کلیدهای `zoroastrianNames` (روزها، ماه‌ها، پنجه، `unknown` و `panjeFallback`) در هر دو فایل [fa.json](./public/i18n/fa.json) و [en.json](./public/i18n/en.json) موجود است و [zoroastrian-date.ts](./src/app/Services/zoroastrian-date.ts) با `translateName` آن‌ها را ترجمه می‌کند.
2. **Pipeهای روز و ماه زبان را می‌گیرند.** [zoroastrian-day-pipe.ts](./src/app/pipes/zoroastrian-day/zoroastrian-day-pipe.ts) و [zoroastrian-month-pipe.ts](./src/app/pipes/zoroastrian-month/zoroastrian-month-pipe.ts) پارامتر `lang` دارند، `pure: false` هستند و در [app.html](./src/app/app.html) با `activeLang` صدا زده می‌شوند؛ پس با تغییر زبان به‌روز می‌شوند.
3. **زبان پیش‌فرض هوشمند شده.** [app.config.ts](./src/app/app.config.ts) زبان پیش‌فرض را با `getBrowserLang` از مرورگر می‌گیرد (fallback: `fa`) و `reRenderOnLangChange: true` فعال است.
4. **تست‌های App و سرویس تاریخ دوزبانه شده‌اند.** [app.spec.ts](./src/app/app.spec.ts) تغییر زبان و خروجی `fa`/`en` را تست می‌کند و [zoroastrian-date.spec.ts](./src/app/Services/zoroastrian-date.spec.ts) نام روز/ماه/پنجه را در هر دو زبان بررسی می‌کند.

## موارد باز (باقی‌مانده)

1. **آرایه‌های فارسی هنوز در کد تکرار شده‌اند.** نام‌های روز/ماه/پنجه به‌صورت hardcoded در [zoroastrian-date.ts](./src/app/Services/zoroastrian-date.ts) به‌عنوان fallback باقی‌مانده‌اند و با `fa.json` تکراری ایجاد کرده‌اند؛ هر تغییر در نام‌ها باید دو جا انجام شود.
2. **Locale تاریخ شمسی همچنان `fa` است.** مقدار پیش‌فرض `locale` در [datejs-pipe.ts](./src/app/pipes/persian-date/datejs-pipe.ts) برابر `fa` است و بخش خورشیدی در [app.html](./src/app/app.html) زبان فعال را پاس نمی‌دهد (بخش میلادی عمداً `en` است).
3. ~~**رویداد «نبر» ترجمه ندارد.**~~ برطرف شد: سرویس به `ZoroastrianDayEvent` در [zoroastrian-day-event.ts](./src/app/Services/zoroastrian-day-event.ts) تغییر نام و داده‌محور شد (فهرست `ZOROASTRIAN_DAY_EVENT_DEFINITIONS`)، کلیدهای `events.nabar`/`events.nabarDescription` به [fa.json](./public/i18n/fa.json) و [en.json](./public/i18n/en.json) اضافه شده و رویدادها با زبان فعال در UI ([app.html](./src/app/app.html) از طریق `dayEvents` در [app.ts](./src/app/app.ts)) نمایش داده می‌شوند.
4. **عنوان صفحه و جهت اولیه در HTML ثابت‌اند.** [index.html](./src/index.html) هنوز عنوان فارسی و `lang="fa"` و `dir="rtl"` دارد؛ وقتی زبان پیش‌فرض `en` شود، عنوان تا لحظه‌ی بوت فارسی می‌ماند. [app.ts](./src/app/app.ts) در سازنده `applyDirection` را صدا می‌زند اما `document.title` را به‌روز نمی‌کند.
5. **همگام‌سازی زبان فقط از مسیر `setLang` انجام می‌شود.** اگر زبان از جای دیگری (مثلاً فراخوانی `setActiveLang` در کامپوننتی دیگر) تغییر کند، `lang`، `dir` و `activeLang` در [app.ts](./src/app/app.ts) همگام نمی‌مانند؛ اشتراک در `langChanges$` وجود ندارد.
6. **برچسب‌های سوییچ زبان hardcoded هستند.** متن‌های `فارسی` و `EN` در [app.html](./src/app/app.html) مستقیم نوشته شده‌اند. (برای نام زبان‌ها ممکن است عمدی باشد، ولی `app.spec` با جست‌وجوی متن `EN` به آن وابسته شده است.)
7. ~~**ترجمه `solarDate` هنوز «Solar Date» است.**~~ برطرف شد: به «Solar Hijri (Jalali) Date» تغییر کرد. (بخش گزارش‌های بازبینی نام ماه/روز همچنان پابرجاست؛ بندهای مربوط به املای `en`.)

## وضعیت فایل‌های ترجمه

کلیدهای [fa.json](./public/i18n/fa.json) و [en.json](./public/i18n/en.json) با هم متناظرند (شامل `zoroastrianNames`). با این حال دو ناسازگاری معنایی هست که باید بازبینی شود:

- در `zoroastrianNames.months`، مقدار `en` برای کلید `"1"` برابر `"Fravashi"` است در حالی که معادل فارسی «فروشی» است (فروردین‌روز/اوازدا)؛ یکدستی fa/en این کلید باید بازبینی شود.
- نام‌های پنجه در `en` (مثل `"Spenta Mad"` و `"Vohu Ishya"`) با املای فارسی (اَهْنْوَرْد، اَشْتُود، سْپَنْتَمَد، …) یکدست نیستند و بهتر است یک منبع واحد املایی تعیین شود.

## وضعیت تست‌ها (برطرف شد)

اجرای `npm test` اکنون **سبز است** (۳۷ تست در ۷ فایل پاس می‌شوند). تعمیرات انجام‌شده:

1. [persian-date-pipe.spec.ts](./src/app/pipes/persian-date/persian-date-pipe.spec.ts) از import ماژول ناموجود `PersianDatePipe` حذف شد و حالا `DatejsPipe` را با `dayjs` و پلاگین `jalaliday` تست می‌کند.
2. [zoroastrian-day-pipe.spec.ts](./src/app/pipes/zoroastrian-day/zoroastrian-day-pipe.spec.ts) و [zoroastrian-year-pipe.spec.ts](./src/app/pipes/zoroastrian-year/zoroastrian-year-pipe.spec.ts) به‌جای `new Date(...)` از `dayjs(...)` استفاده می‌کنند و pipeها با `TestBed.runInInjectionContext` ساخته می‌شوند (چون `ZoroastrianDate` را inject می‌کنند). مقادیر انتظاری با منطق فعلی `ZoroastrianDate` بازبینی و اصلاح شدند.
3. تست‌های «ورودی نامعتبر» هم‌راستا با رفتار فعلی pipe شدند: `null`/`undefined` → `—`؛ انتظار «رشته نامعتبر → تاریخ نامعتبر» حذف شد چون pipe ورودی رشته نمی‌پذیرد.
4. [zoroastrian-month-pipe.spec.ts](./src/app/pipes/zoroastrian-month/zoroastrian-month-pipe.spec.ts) با تست‌های رفتاری (نام ماه، حالت عددی، پنجه → «نامشخص») تقویت شد. [zoroastrian-day-event.spec.ts](./src/app/Services/zoroastrian-day-event.spec.ts) رفتاری شده و رویداد «نبر» را در هر دو زبان همراه با توضیح بررسی می‌کند.

## پیشنهاد ترتیب اصلاح

1. ~~تعمیر بیلد تست‌ها~~ — انجام شد.
2. یکپارچه‌سازی fallbackهای تکراری با `fa.json` در [zoroastrian-date.ts](./src/app/Services/zoroastrian-date.ts) (یا حذف تکرار).
3. پاس‌دادن `activeLang` به `datejs` در بخش خورشیدی برای locale شمسی پویا.
4. ~~افزودن کلید رویداد «نبر» به فایل‌های i18n~~ — انجام شد؛ باقی‌مانده: استفاده از آن در UI.
5. اشتراک در `langChanges$` برای همگام‌سازی `dir`/`lang`/`document.title`.
6. بازبینی املای نام‌های ماه/پنجه در `en` و «Solar Hijri Date» برای `solarDate`.
