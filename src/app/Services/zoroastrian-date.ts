import { inject, Injectable } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import dayjs, { Dayjs } from 'dayjs';

import jalaliday from 'jalaliday';
@Injectable({
  providedIn: 'root',
})
export class ZoroastrianDate {
  private transloco = inject(TranslocoService, { optional: true });

  constructor () {
    dayjs.extend(jalaliday);
  }

  private translateName(key: string, fallback: string, lang?: string): string {
    // Keep the Persian names available while translations are loading.
    const translated = this.transloco?.translate<string>(key, {}, lang);
    return translated && translated !== key ? translated : fallback;
  }

  getDayOfYear(date: Dayjs): number {
    return (date.calendar('jalali').diff(dayjs(date.calendar('jalali').locale('en').format("YYYY-1-1"), { jalali: true }).calendar('jalali'), 'days')) + 1;
  }
  getDayName(date: Dayjs, lang?: string): string {
    const dayOfYear = this.getDayOfYear(date);
    if (dayOfYear > 360) {
      const extraDays = dayOfYear - 360;
      const panje = ['اَهْنْوَرْد', 'اَشْتُود', 'سْپَنْتَمَد', 'وَهْوَخْشَتَر', 'وَهْوِشْتْواش'];
      const name = panje[extraDays - 1];
      return this.translateName(
        name ? `zoroastrianNames.panje.${extraDays}` : 'zoroastrianNames.panjeFallback',
        name || 'پنجه',
        lang
      );
    }
    const zDay = dayOfYear % 30 || 30;
    const names = [           // اندیس ۰ استفاده نمی‌شود       // ۱
      'اورمزد',
      'وهمن',
      'اردیبهشت',
      'شهریور',
      'سپندارمزد',
      'خورداد',
      'امرداد',
      'دی بآذر',
      'آذر',
      'آبان',
      'خور(خیر)',      // ۱۲
      'ماه',
      'تیر',
      'گوش',
      'دی بمهر',
      'مهر',
      'سروش',
      'رشن',
      'فروردین',
      'ورهرام',
      'رام',
      'باد',
      'دی بدین',
      'دین',
      'ارد',
      'اشتاد',
      'آسمان',
      'زامیاد',
      'مانتره سپند',    // ۳۰
      'انارام'
    ];
    const name = names[zDay - 1];

    return this.translateName(
      name ? `zoroastrianNames.days.${zDay}` : 'zoroastrianNames.unknown',
      name || 'نامشخص',
      lang
    );
  }
  getDayOfMonth(date: Dayjs) {
    const dayOfYear = this.getDayOfYear(date);
    return (dayOfYear % 30 || 30);
  }
  getMonth(date: Dayjs): number {
    return Math.ceil( this.getDayOfYear(date) / 30) ;
  }
  getMonthName(date: Dayjs, lang?: string): string {
    const month = this.getMonth(date);
    const names = [
      '',               // اندیس ۰ استفاده نمی‌شود
      'فروشی',        // ۱
      'اشاوهیشتا',
      'هه اروتات',
      'تشتریا',
      'اَمرتات',
      'خشتره ویریه',
      'میترا',
      'آبان',
      'آتر',
      'دتوشو',
      'وهومن',
      'سنپتا آرمیتی',      // ۱۲
    ];
    const name = names[month];

    return this.translateName(
      name ? `zoroastrianNames.months.${month}` : 'zoroastrianNames.unknown',
      name || 'نامشخص',
      lang
    );
  }
  getYear(date: Dayjs): number {
    return date.calendar('jalali').year() + 2359;
  }
  getProgessedDays(date: Dayjs): number {
    return Math.round(this.getDayOfYear(date) * 100 / 365);
  }
}
