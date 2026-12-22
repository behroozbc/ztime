import { TestBed } from '@angular/core/testing';
import dayjs, { Dayjs } from 'dayjs';

import { ZoroastrianMonthPipe } from './zoroastrian-month-pipe';

describe('ZoroastrianMonthPipe', () => {
  let pipe: ZoroastrianMonthPipe;

  beforeEach(() => {
    pipe = TestBed.runInInjectionContext(() => new ZoroastrianMonthPipe());
  });

  it('باید instance درست ساخته شود', () => {
    expect(pipe).toBeTruthy();
  });

  it('نوروز باید به ماه اول (فروشی) برسد', () => {
    expect(pipe.transform(dayjs('2025-03-21'))).toBe('فروشی');
  });

  it('اواخر سال باید به دوازدهم (سنپتا آرمیتی) برسد', () => {
    // 2026-03-01 → روز 346 → ماه 12
    expect(pipe.transform(dayjs('2026-03-01'))).toBe('سنپتا آرمیتی');
  });

  it('برای روزهای پنجه (بعد از روز 360) "نامشخص" برمی‌گرداند', () => {
    // 2026-03-21 = روز 1 سال بعد → ماه 1؛ 2026-03-20 → روز 365 → ماه 13 → نامشخص
    expect(pipe.transform(dayjs('2026-03-20'))).toBe('نامشخص');
  });

  it('حالت عددی شماره ماه را برمی‌گرداند', () => {
    // 2025-12-31 → روز 286 → ceil(286/30) = 10
    expect(pipe.transform(dayjs('2025-12-31'), 'numberic')).toBe(10);
  });
});
