import { inject, Injectable } from '@angular/core';
import { Dayjs } from 'dayjs';
import { ZoroastrianDate } from './zoroastrian-date';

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

/** رویداد روزانه که فقط کلیدهای کامل i18nِ مناسبت را نگه می‌دارد؛ ترجمه در رابط کاربری با pipe انجام می‌شود */
export interface ZoroastrianDayEventInfo {
  /** کلید کامل i18nِ نام مناسبت (مثل `events.nabar`) */
  key: string;
  /** کلید کامل i18nِ توضیح مناسبت (مثل `events.gahambarMidyozaramDescription`) */
  descriptionKey: string;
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
];

/**
 * کلید یکتا برای `track` در `@for`؛ چون چند مناسبت می‌توانند نام یکسانی
 * داشته باشند (مثل گهنبارها)، شمارهٔ ترتیب هم به کلید اضافه می‌شود.
 */
export function zoroastrianEventTrackBy(index: number, event: ZoroastrianDayEventInfo): string {
  return `${event.key}:${event.descriptionKey}:${index}`;
}

@Injectable({
  providedIn: 'root',
})
export class ZoroastrianDayEvent {
  private zoroastrianDate = inject(ZoroastrianDate);

  /** همهٔ رویدادهای یک تاریخ زرتشتی (فقط کلید مناسبت‌ها) */
  getEvents(date: Dayjs): ZoroastrianDayEventInfo[] {
    const dayOfMonth = this.zoroastrianDate.getDayOfMonth(date);
    const month = this.zoroastrianDate.getMonth(date);
    return ZOROASTRIAN_DAY_EVENT_DEFINITIONS
      .filter((def) => {
        if (def.months && !def.months.includes(month)) return false;
        return def.daysOfMonth.includes(dayOfMonth);
      })
      .map((def) => ({ key: def.key, descriptionKey: def.descriptionKey }));
  }
}
