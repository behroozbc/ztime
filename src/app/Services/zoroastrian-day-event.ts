import { inject, Injectable } from '@angular/core';
import { Dayjs } from 'dayjs';
import { TranslocoService } from '@jsverse/transloco';
import { ZoroastrianDate } from './zoroastrian-date';

/** تعریف یک رویداد روزانهٔ تکرارشونده در تقویم زرتشتی */
export interface ZoroastrianDayEventDefinition {
  /** کلید i18n: نام در `events.<key>` و توضیح در `events.<key>Description` */
  key: string;
  /** نام فارسی به‌عنوان fallback تا زمان بارگذاری ترجمه */
  name: string;
  /** روزهای ماه زرتشتی (۱ تا ۳۰) که رویداد در آن‌ها است */
  daysOfMonth: number[];
}

/** رویداد حل‌شده همراه با ترجمه به زبان خواسته‌شده */
export interface ZoroastrianDayEventInfo {
  key: string;
  name: string;
  /** در صورت نبود ترجمه ممکن است خالی باشد */
  description: string;
}

/**
 * برای افزودن رویداد جدید فقط یک ردیف به این فهرست اضافه کنید
 * و نام/توضیح آن را در بخش `events` فایل‌های fa.json و en.json ثبت کنید.
 */
export const ZOROASTRIAN_DAY_EVENT_DEFINITIONS: ZoroastrianDayEventDefinition[] = [
  { key: 'nabar', name: 'نبر', daysOfMonth: [2, 12, 14, 21] },
];

@Injectable({
  providedIn: 'root',
})
export class ZoroastrianDayEvent {
  private zoroastrianDate = inject(ZoroastrianDate);
  private transloco = inject(TranslocoService, { optional: true });

  private translate(key: string, fallback: string, lang?: string): string {
    const translated = this.transloco?.translate<string>(key, {}, lang);
    return translated && translated !== key ? translated : fallback;
  }

  /** همهٔ رویدادهای یک تاریخ زرتشتی، به ترتیب تعریف‌ها */
  getEvents(date: Dayjs, lang?: string): ZoroastrianDayEventInfo[] {
    const dayOfMonth = this.zoroastrianDate.getDayOfMonth(date);
    return ZOROASTRIAN_DAY_EVENT_DEFINITIONS
      .filter((def) => def.daysOfMonth.includes(dayOfMonth))
      .map((def) => ({
        key: def.key,
        name: this.translate(`events.${def.key}`, def.name, lang),
        description: this.translate(`events.${def.key}Description`, '', lang),
      }));
  }
}
