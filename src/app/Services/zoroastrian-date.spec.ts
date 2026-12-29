import { TestBed } from '@angular/core/testing';
import dayjs from 'dayjs';

import { ZoroastrianDate } from './zoroastrian-date';

describe('ZoroastrianDate', () => {
  let service: ZoroastrianDate;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ZoroastrianDate);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return the numeric day of the year', () => {
    // 2025-03-21 نوروز، روز اول سال زرتشتی است
    expect(service.getDayOfYear(dayjs('2025-03-21'))).toBe(1);
    expect(service.getDayOfYear(dayjs('2025-03-22'))).toBe(2);
  });

  it('should return the numeric day of the month', () => {
    expect(service.getDayOfMonth(dayjs('2025-03-21'))).toBe(1);
    // 2025-12-31 → روز ۲۸۶ سال → ۲۸۶ ٪ ۳۰ = ۱۶
    expect(service.getDayOfMonth(dayjs('2025-12-31'))).toBe(16);
  });

  it('should return the numeric month', () => {
    expect(service.getMonth(dayjs('2025-03-21'))).toBe(1);
    // 2025-12-31 → روز ۲۸۶ → ceil(۲۸۶/۳۰) = ۱۰
    expect(service.getMonth(dayjs('2025-12-31'))).toBe(10);
  });

  it('should return the Zoroastrian year', () => {
    expect(service.getYear(dayjs('2025-03-21'))).toBe(3763);
  });

  it('should return the progressed percentage of the year', () => {
    expect(service.getProgessedDays(dayjs('2025-03-21'))).toBe(0);
  });

  it('should return the i18n key of the Zoroastrian month', () => {
    // روز اول سال → ماه اول
    expect(service.monthKey(dayjs('2025-03-21'))).toBe('zoroastrianNames.months.1');
    // 2025-12-31 → روز ۲۸۶ → ماه ۱۰
    expect(service.monthKey(dayjs('2025-12-31'))).toBe('zoroastrianNames.months.10');
    // 2026-03-01 → روز ۳۴۶ → ماه ۱۲
    expect(service.monthKey(dayjs('2026-03-01'))).toBe('zoroastrianNames.months.12');
  });

  it('should return the panje key for the panje days (month 13)', () => {
    // 2025-03-15 در روزهای پنجه است
    expect(service.monthKey(dayjs('2025-03-15'))).toBe('calendar.panje');
  });

  it('should return the i18n key of the Zoroastrian day', () => {
    // روز اول سال → اورمزد
    expect(service.dayKey(dayjs('2025-03-21'))).toBe('zoroastrianNames.days.1');
    // روز دوم → وهمن
    expect(service.dayKey(dayjs('2025-03-22'))).toBe('zoroastrianNames.days.2');
    // 2025-12-31 → روز شانزدهم ماه
    expect(service.dayKey(dayjs('2025-12-31'))).toBe('zoroastrianNames.days.16');
  });

  it('should return the panje day key for the panje days', () => {
    // 2025-03-15 → روز ۳۶۱، پنجهٔ اول
    expect(service.dayKey(dayjs('2025-03-15'))).toBe('zoroastrianNames.panje.1');
    // 2025-03-19 → روز ۳۶۵، پنجهٔ پنجم (آخرین)
    expect(service.dayKey(dayjs('2025-03-19'))).toBe('zoroastrianNames.panje.5');
  });
});
