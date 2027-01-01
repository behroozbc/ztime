import { TestBed } from '@angular/core/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';
import dayjs from 'dayjs';

import { ZoroastrianDayEvent } from './zoroastrian-day-event';

describe('ZoroastrianDayEvent', () => {
  let service: ZoroastrianDayEvent;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        TranslocoTestingModule.forRoot({
          preloadLangs: true,
          langs: {
            fa: {
              events: {
                nabar: 'نبر',
                nabarDescription: 'روز پرهیز از خوردن گوشت',
                gahambar: 'گهنبار',
                gahambarMidyaramDescription: 'گهنبار پنجم؛ به نام سپندارمذ',
              },
            },
            en: {
              events: {
                nabar: 'Nabor',
                nabarDescription: 'A day of abstaining from meat',
                gahambar: 'Gahambar',
                gahambarMidyaramDescription: 'The fifth Gahambar, dedicated to Spenta Armaiti',
              },
            },
          },
          translocoConfig: {
            availableLangs: ['fa', 'en'],
            defaultLang: 'fa',
          },
        }),
      ],
    });
    service = TestBed.inject(ZoroastrianDayEvent);
  });

  const nabor = { key: 'events.nabar', descriptionKey: 'events.nabarDescription' };
  const gahambar = (descriptionKey: string) => [{ key: 'events.gahambar', descriptionKey }];

  /**
   * نمونهٔ روزها بر پایهٔ سال jalali ۱۴۰۴ که در 2025-03-21 آغاز می‌شود.
   * ordinal یک سال زرتشتی ۳۶۰ روز است و ماه n از ordinal (n-1)×30+1 آغاز می‌شود.
   * توجه: پس از ordinal ۳۶۰ شمارش جلی جدا می‌شود (روزهای پنجه)، پس ordinal > ۳۶۰
   * با add() ساده ساخته نمی‌شود و تاریخ‌های واقعیjalali به‌صورت صریح نوشته شده‌اند.
   */
  // ordinal ۲/۱۲/۷۴/۱۶۳ معادل این تاریخ‌هاست
  const month1Day2 = dayjs('2025-03-22');
  const month1Day12 = dayjs('2025-04-01');
  const month3Day14 = dayjs('2025-06-02');
  const month6Day14 = dayjs('2025-08-31');
  // ordinal ۴۱..۴۵ = ماه ۲ روزهای ۱۱..۱۵ و ۴۰/۴۶ همسایگانش
  const month2Day11 = dayjs('2025-04-30');
  const month2Day15 = dayjs('2025-05-04');
  const month2Day10 = dayjs('2025-04-29');
  const month2Day16 = dayjs('2025-05-05');
  // ordinal ۱۰۱..۱۰۵ = ماه ۴ روزهای ۱۱..۱۵ و ۱۰۰/۱۰۶ همسایگانش
  const month4Day11 = dayjs('2025-06-29');
  const month4Day15 = dayjs('2025-07-03');
  const month4Day10 = dayjs('2025-06-28');
  const month4Day16 = dayjs('2025-07-04');
  // ordinal ۱۷۶..۱۸۰ = ماه ۶ روزهای ۲۶..۳۰ و ۱۷۵ همسایه‌اش
  const month6Day26 = dayjs('2025-09-12');
  const month6Day30 = dayjs('2025-09-16');
  const month6Day25 = dayjs('2025-09-11');
  // ordinal ۲۰۶..۲۱۰ = ماه ۷ روزهای ۲۶..۳۰ و ۲۰۵ همسایه‌اش
  const month7Day26 = dayjs('2025-10-12');
  const month7Day30 = dayjs('2025-10-16');
  const month7Day25 = dayjs('2025-10-11');
  // ordinal ۲۸۵..۲۹۰ = ماه ۱۰ روزهای ۱۵..۲۰ و ۲۸۴/۲۹۱ همسایگانش
  const month10Day15 = dayjs('2025-12-30');
  const month10Day20 = dayjs('2026-01-04');
  const month10Day14 = dayjs('2025-12-29');
  const month10Day21 = dayjs('2026-01-05');
  // ماه ۱۳ (پنجه) از ordinal ۳۶۱ در 2026-03-16 آغاز می‌شود
  const month13Day1 = dayjs('2026-03-16');
  const month13Day2 = dayjs('2026-03-17');
  const month13Day3 = dayjs('2026-03-18');
  const month13Day5 = dayjs('2026-03-20');

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return the nabor event for nabor days in months 1-12', () => {
    expect(service.getEvents(month1Day2)).toEqual([nabor]);
    expect(service.getEvents(month1Day12)).toEqual([nabor]);
    expect(service.getEvents(month3Day14)).toEqual([nabor]);
    expect(service.getEvents(month6Day14)).toEqual([nabor]);
    expect(service.getEvents(month10Day21)).toEqual([nabor]);
  });

  it('should return no events for a day that is neither nabor nor gahambar', () => {
    // روز ۱ ماه ۱؛ نه نبر است و نه گهنبار
    expect(service.getEvents(dayjs('2025-03-21'))).toEqual([]);
  });

  it('should return no nabor event for the equivalent day in month 13', () => {
    // نبر در ماه ۱۳ (پنجه) نیست؛ روز ۲ ماه ۱۳ گهنبار دارد نه نبر
    expect(service.getEvents(month13Day2)).toEqual(gahambar('events.gahambarHamspatiDescription'));
  });

  it('should return midyozaram gahambar for days 11-15 of month 2', () => {
    const key = 'events.gahambarMidyozaramDescription';
    expect(service.getEvents(month2Day11)).toEqual(gahambar(key));
    expect(service.getEvents(month2Day15)).toEqual(gahambar(key));
    expect(service.getEvents(month2Day10)).toEqual([]);
    expect(service.getEvents(month2Day16)).toEqual([]);
  });

  it('should return midyushem gahambar for days 11-15 of month 4', () => {
    const key = 'events.gahambarMidyushemDescription';
    expect(service.getEvents(month4Day11)).toEqual(gahambar(key));
    expect(service.getEvents(month4Day15)).toEqual(gahambar(key));
    expect(service.getEvents(month4Day10)).toEqual([]);
    expect(service.getEvents(month4Day16)).toEqual([]);
  });

  it('should return patishem gahambar for days 26-30 of month 6', () => {
    const key = 'events.gahambarPatishemDescription';
    expect(service.getEvents(month6Day26)).toEqual(gahambar(key));
    expect(service.getEvents(month6Day30)).toEqual(gahambar(key));
    expect(service.getEvents(month6Day25)).toEqual([]);
  });

  it('should return ayasram gahambar for days 26-30 of month 7', () => {
    const key = 'events.gahambarAyasramDescription';
    expect(service.getEvents(month7Day26)).toEqual(gahambar(key));
    expect(service.getEvents(month7Day30)).toEqual(gahambar(key));
    expect(service.getEvents(month7Day25)).toEqual([]);
  });

  it('should return midyaram gahambar for days 15-20 of month 10', () => {
    const key = 'events.gahambarMidyaramDescription';
    // روز ۱۵ ماه ۱۰ هم میدیارم‌گاه است و هم دیگان (طبق تعریف‌ها)
    expect(service.getEvents(month10Day15)).toEqual([
      ...gahambar(key),
      { key: 'events.deygan', descriptionKey: 'events.deyganDescription' },
    ]);
    expect(service.getEvents(month10Day20)).toEqual(gahambar(key));
    // روز ۲۱ ماه ۱۰ بیرون از بازهٔ ۱۵..۲۰ است و فقط نبر دارد
    expect(service.getEvents(month10Day21)).toEqual([nabor]);
  });

  it('should return hamspati gahambar for every day of month 13', () => {
    const key = 'events.gahambarHamspatiDescription';
    // پنجه از ordinal ۳۶۱ در 2026-03-16 آغاز می‌شود و روزهای ۳۶۱ تا ۳۶۵ را در
    // بر می‌گیرد (در سال کبیسه تا ۳۶۶). همهٔ این روزها همسپی‌گاه هستند.
    for (const date of [month13Day1, month13Day2, month13Day3, month13Day5]) {
      expect(service.getEvents(date)).toEqual(gahambar(key));
    }
  });
});