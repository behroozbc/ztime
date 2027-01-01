import { inject, Injectable } from '@angular/core';
import { Dayjs } from 'dayjs';
import { ZoroastrianDate } from './zoroastrian-date';
import { ZOROASTRIAN_DAY_EVENT_DEFINITIONS } from './ZOROASTRIAN_DAY_EVENT_DEFINITIONS';



/** رویداد روزانه که فقط کلیدهای کامل i18nِ مناسبت را نگه می‌دارد؛ ترجمه در رابط کاربری با pipe انجام می‌شود */
export interface ZoroastrianDayEventInfo {
  /** کلید کامل i18nِ نام مناسبت (مثل `events.nabar`) */
  key: string;
  /** کلید کامل i18nِ توضیح مناسبت (مثل `events.gahambarMidyozaramDescription`) */
  descriptionKey: string;
}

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
