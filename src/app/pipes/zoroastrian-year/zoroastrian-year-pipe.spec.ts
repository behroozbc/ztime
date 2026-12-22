import { TestBed } from '@angular/core/testing';
import dayjs from 'dayjs';

import { ZoroastrianYearPipe } from './zoroastrian-year-pipe';

describe('ZoroastrianYearPipe', () => {
  let pipe: ZoroastrianYearPipe;

  beforeEach(() => {
    pipe = TestBed.runInInjectionContext(() => new ZoroastrianYearPipe());
  });

  it('باید به درستی سال میلادی را به سال زرتشتی تبدیل کند', () => {
    // 2025-04-10 ≈ نوروز 1404 → 3763 زرتشتی
    expect(pipe.transform(dayjs('2025-04-10'))).toBe(3763);

    // 2026-03-21 = نوروز 1405 → 3764
    expect(pipe.transform(dayjs('2026-03-21'))).toBe(3764);
  });

  it('سال قبل از نوروز را درست حساب می‌کند', () => {
    // 2023-08-15 → 3761 زرتشتی
    expect(pipe.transform(dayjs('2023-08-15'))).toBe(3761);
  });

  it('برای همه تاریخ‌های یک سال شمسی یکسان عمل می‌کند', () => {
    expect(pipe.transform(dayjs('2025-01-01'))).toBe(3762);
    expect(pipe.transform(dayjs('2025-06-15'))).toBe(3763);
    expect(pipe.transform(dayjs('2025-12-31'))).toBe(3763);
  });

  it('نزدیک مرز سال نو (نوروز) درست کار می‌کند', () => {
    // آخرین روز سال 1403 قبل از نوروز
    expect(pipe.transform(dayjs('2025-03-20'))).toBe(3762);

    // روز بعد → نوروز 1404
    expect(pipe.transform(dayjs('2025-03-21'))).toBe(3763);
  });

  it('با تاریخ‌های آینده هم درست کار می‌کند', () => {
    // 2030-07-10 → 3768
    expect(pipe.transform(dayjs('2030-07-10'))).toBe(3768);
  });

  it('با تاریخ فعلی (زمان اجرای تست) نتیجه منطقی می‌دهد', () => {
    const result = pipe.transform(dayjs());
    expect(result).toBeGreaterThan(3750);
    expect(result).toBeLessThan(3800); // تا سال 2050 منطقی است
  });
});