import { TestBed } from '@angular/core/testing';
import dayjs from 'dayjs';
import 'dayjs/locale/fa';
import jalaliday from 'jalaliday';

import { DatejsPipe } from './datejs-pipe';

describe('DatejsPipe', () => {
  let pipe: DatejsPipe;

  beforeEach(() => {
    dayjs.extend(jalaliday);
    pipe = TestBed.runInInjectionContext(() => new DatejsPipe());
  });

  it('should be created', () => {
    expect(pipe).toBeTruthy();
  });

  it('should default to Persian Jalali formatting', () => {
    // default format 'YYYY/MM/DD', jalali calendar, fa locale
    expect(pipe.transform(dayjs('2025-03-21'))).toBe('1404/01/01');
  });

  it('should support a custom format', () => {
    expect(pipe.transform(dayjs('2025-03-21'), 'YYYY-MM-DD')).toBe('1404-01-01');
  });

  it('should render with the fa (Persian) locale by default', () => {
    expect(pipe.transform(dayjs('2025-03-21'), 'YYYY/MM/DD', 'jalali', 'fa')).toBe('1404/01/01');
  });

  it('should use the English locale with Gregorian calendar when requested', () => {
    expect(pipe.transform(dayjs('2025-03-21'), 'YYYY-MM-DD', 'gregory', 'en')).toBe('2025-03-21');
  });
});