import { inject, Injectable } from '@angular/core';
import { Dayjs } from 'dayjs';
import { ZoroastrianDate } from './zoroastrian-date';

/** تعریف یک رویداد روزانهٔ تکرارشونده در تقویم زرتشتی */
export interface ZoroastrianDayEventDefinition {
  /** کلید کامل i18nِ نام مناسبت (مثل `events.nabar`)؛ توضیح در `key + "Description"` است */
  key: string;
  /** نام فارسی به‌عنوان fallback تا زمان بارگذاری ترجمه */
  name: string;
  /** روزهای ماه زرتشتی (۱ تا ۳۰) که رویداد در آن‌ها است */
  daysOfMonth: number[];
}

/** رویداد روزانه که فقط کلید کامل i18nِ مناسبت را نگه می‌دارد؛ ترجمه در رابط کاربری با pipe انجام می‌شود */
export interface ZoroastrianDayEventInfo {
  /** کلید کامل i18nِ نام مناسبت (مثل `events.nabar`)، توضیح در `key + "Description"` */
  key: string;
}

/**
 * برای افزودن رویداد جدید فقط یک ردیف به این فهرست اضافه کنید
 * و نام/توضیح آن را در بخش `events` فایل‌های fa.json و en.json ثبت کنید.
 */
export const ZOROASTRIAN_DAY_EVENT_DEFINITIONS: ZoroastrianDayEventDefinition[] = [
  { key: 'events.nabar', name: 'نبر', daysOfMonth: [2, 12, 14, 21] },
];

@Injectable({
  providedIn: 'root',
})
export class ZoroastrianDayEvent {
  private zoroastrianDate = inject(ZoroastrianDate);

  /** همهٔ رویدادهای یک تاریخ زرتشتی (فقط کلید مناسبت‌ها) */
  getEvents(date: Dayjs): ZoroastrianDayEventInfo[] {
    const dayOfMonth = this.zoroastrianDate.getDayOfMonth(date);
    return ZOROASTRIAN_DAY_EVENT_DEFINITIONS
      .filter((def) => def.daysOfMonth.includes(dayOfMonth))
      .map((def) => ({ key: def.key }));
  }
}
