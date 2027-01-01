
/** تعریف یک رویداد روزانهٔ تکرارشونده در تقویم زرتشتی */
export interface ZoroastrianDayEventDefinition {
  /** کلید کامل i18nِ نام مناسبت (مثل `events.nabar`) */
  key: string;
  /** کلید کامل i18nِ توضیح مناسبت (مثل `events.gahambarMidyozaramDescription`) */
  descriptionKey: string;
  /** نام فارسی به‌عنوان fallback تا زمان بارگذاری ترجمه */
  name: string;
  /** ماه‌های زرتشتی (۱ تا ۱۳) که رویداد در آن‌ها است. اگر ذکر نشود = همهٔ ماه‌ها */
  months?: number[];
  /** روزهای ماه زرتشتی (۱ تا ۳۰) که رویداد در آن‌ها است */
  daysOfMonth: number[];
}
/**
 * برای افزودن رویداد جدید فقط یک ردیف به این فهرست اضافه کنید
 * و نام/توضیح آن را در بخش `events` فایل‌های fa.json و en.json ثبت کنید.
 */

export const ZOROASTRIAN_DAY_EVENT_DEFINITIONS: ZoroastrianDayEventDefinition[] = [
  {
    key: 'events.nabar',
    name: 'نبر',
    descriptionKey: 'events.nabarDescription',
    months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    daysOfMonth: [2, 12, 14, 21],
  },

  // گهنبارها؛ نام همه «گهنبار» است ولی هر یک توضیح مخصوص خود را دارد
  {
    key: 'events.gahambar',
    name: 'گاهان بار',
    descriptionKey: 'events.gahambarMidyozaramDescription',
    months: [2],
    daysOfMonth: [11, 12, 13, 14, 15],
  },
  {
    key: 'events.gahambar',
    name: 'گاهان بار',
    descriptionKey: 'events.gahambarMidyushemDescription',
    months: [4],
    daysOfMonth: [11, 12, 13, 14, 15],
  },
  {
    key: 'events.gahambar',
    name: 'گاهان بار',
    descriptionKey: 'events.gahambarPatishemDescription',
    months: [6],
    daysOfMonth: [26, 27, 28, 29, 30],
  },
  {
    key: 'events.gahambar',
    name: 'گاهان بار',
    descriptionKey: 'events.gahambarAyasramDescription',
    months: [7],
    daysOfMonth: [26, 27, 28, 29, 30],
  },
  {
    key: 'events.gahambar',
    name: 'گاهان بار',
    descriptionKey: 'events.gahambarMidyaramDescription',
    months: [10],
    daysOfMonth: [15, 16, 17, 18, 19, 20],
  },
  {
    key: 'events.gahambar',
    name: 'گاهان بار',
    descriptionKey: 'events.gahambarHamspatiDescription',
    months: [13],
    daysOfMonth: Array.from({ length: 6 }, (_, index) => index + 1),
  },
  {
    key: 'events.farvardingan',
    name: 'فروردینگان',
    descriptionKey: 'events.farvardinganDescription',
    months: [1],
    daysOfMonth: [19]
  },
  {
    key: 'events.ordibeheshtgan',
    name: 'اردیبهشتگان',
    descriptionKey: 'events.ordibeheshtganDescription',
    months: [2],
    daysOfMonth: [3]
  },
  {
    key: 'events.khordadgan',
    name: 'خردادگان',
    descriptionKey: 'events.khordadganDescription',
    months: [3],
    daysOfMonth: [6]
  },
  {
    key: 'events.tirgan',
    name: 'تیرگان',
    descriptionKey: 'events.tirganDescription',
    months: [4],
    daysOfMonth: [13]
  },
  {
    key: 'events.amordadgan',
    name: 'مردادگان',
    descriptionKey: 'events.amordadganDescription',
    months: [5],
    daysOfMonth: [7]
  },
  {
    key: 'events.shahrivargan',
    name: 'شهریورگان',
    descriptionKey: 'events.shahrivarganDescription',
    months: [6],
    daysOfMonth: [4]
  },
  {
    key: 'events.mehergan',
    name: 'مهرگان',
    descriptionKey: 'events.meherganDescription',
    months: [7],
    daysOfMonth: [16]
  },
  {
    key: 'events.abangan',
    name: 'آبانگان',
    descriptionKey: 'events.abanganDescription',
    months: [8],
    daysOfMonth: [10]
  },
  {
    key: 'events.azargan',
    name: 'آذرگان',
    descriptionKey: 'events.azarganDescription',
    months: [9],
    daysOfMonth: [9]
  },
  {
    key: 'events.deygan',
    name: 'دی گان',
    descriptionKey: 'events.deyganDescription',
    months: [10],
    daysOfMonth: [1,15,23,8]
  },
  {
    key: 'events.bahmanegan',
    name: 'بهمنگان',
    descriptionKey: 'events.bahmaneganDescription',
    months: [11],
    daysOfMonth: [2]
  },
  {
    key: 'events.esfandegan',
    name: 'اسفندگان',
    descriptionKey: 'events.esfandeganDescription',
    months: [12],
    daysOfMonth: [5]
  }
];
