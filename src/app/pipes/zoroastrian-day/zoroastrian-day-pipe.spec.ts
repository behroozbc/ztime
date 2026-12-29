import { TestBed } from '@angular/core/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';
import dayjs, { Dayjs } from 'dayjs';

import { ZoroastrianDayPipe } from './zoroastrian-day-pipe';

describe('ZoroastrianDayPipe', () => {
  let pipe: ZoroastrianDayPipe;

  function dayName(date: Dayjs): string {
    return pipe.transform(date) as string;
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        TranslocoTestingModule.forRoot({
          preloadLangs: true,
          langs: {
            fa: {
              zoroastrianNames: {
                days: {
                  '1': 'اورمزد',
                  '2': 'وهمن',
                  '16': 'مهر',
                },
                panje: {
                  '5': 'وَهْوِشْتْواش',
                },
                unknown: 'نامشخص',
              },
            },
          },
          translocoConfig: {
            availableLangs: ['fa'],
            defaultLang: 'fa',
          },
        }),
      ],
    }).compileComponents();
    pipe = TestBed.runInInjectionContext(() => new ZoroastrianDayPipe());
  });

  it('باید instance درست ساخته شود', () => {
    expect(pipe).toBeTruthy();
  });

  // ────────────────────────────────────────────────
  // تست‌های اصلی منطق روز زرتشتی
  // ────────────────────────────────────────────────

  it('نوروز 2025-03-21 → اورمزد (روز اول سال)', () => {
    expect(dayName(dayjs('2025-03-21'))).toBe('اورمزد');
  });

  it('روز بعد از نوروز 2025-03-22 → وهمن (روز دوم)', () => {
    expect(dayName(dayjs('2025-03-22'))).toBe('وهمن');
  });

  it('2024-03-20 (سال کبیسه) → اورمزد (روز اول سال)', () => {
    expect(dayName(dayjs('2024-03-20'))).toBe('اورمزد');
  });

  it('2024-03-21 (سال کبیسه) → وهمن (روز دوم)', () => {
    expect(dayName(dayjs('2024-03-21'))).toBe('وهمن');
  });

  it('روز 16: 2025-12-31 → مهر', () => {
    expect(dayName(dayjs('2025-12-31'))).toBe('مهر');
  });

  it('آخرین روز پنجه: 2025-03-19 (روز 365) → وَهْوِشْتْواش', () => {
    expect(dayName(dayjs('2025-03-19'))).toBe('وَهْوِشْتْواش');
  });

  // ────────────────────────────────────────────────
  // تست‌های edge case و ورودی‌های نامعتبر
  // ────────────────────────────────────────────────

  it('اگر ورودی null باشد → "—" برگرداند', () => {
    expect(pipe.transform(null as unknown as Dayjs)).toBe('—');
  });

  it('اگر ورودی undefined باشد → "—" برگرداند', () => {
    expect(pipe.transform(undefined)).toBe('—');
  });

  it('حالت عددی روز ماه را برمی‌گرداند', () => {
    // 2026-02-25 → روز 342 سال → 342 % 30 = 12
    expect(pipe.transform(dayjs('2026-02-25'), 'numberic')).toBe(12);
  });
});