import { TestBed } from '@angular/core/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';
import dayjs from 'dayjs';

import { ZoroastrianDate } from './zoroastrian-date';

describe('ZoroastrianDate', () => {
  let service: ZoroastrianDate;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        TranslocoTestingModule.forRoot({
          preloadLangs: true,
          langs: {
            fa: {
              zoroastrianNames: {
                days: { '1': 'اورمزد' },
                months: { '1': 'فروشی' },
                panje: {
                  '1': 'اَهْنْوَرْد',
                  '2': 'اَشْتُود',
                  '3': 'سْپَنْتَمَد',
                  '4': 'وَهْوَخْشَتَر',
                  '5': 'وَهْوِشْتْواش',
                },
                unknown: 'نامشخص',
                panjeFallback: 'پنجه',
              },
            },
            en: {
              zoroastrianNames: {
                days: { '1': 'Ohrmazd' },
                months: { '1': 'Fravashi' },
                panje: {
                  '1': 'Ahunvard',
                  '2': 'Ashavad',
                  '3': 'Spenta Mad',
                  '4': 'Vohu Khshathra',
                  '5': 'Vohu Ishya',
                },
                unknown: 'Unknown',
                panjeFallback: 'Panje',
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
    service = TestBed.inject(ZoroastrianDate);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return Persian names by default', () => {
    const date = dayjs('2025-03-21');

    expect(service.getDayName(date)).toBe('اورمزد');
    expect(service.getMonthName(date)).toBe('فروشی');
  });

  it('should return English names for the requested language', () => {
    const date = dayjs('2025-03-21');

    expect(service.getDayName(date, 'en')).toBe('Ohrmazd');
    expect(service.getMonthName(date, 'en')).toBe('Fravashi');
  });

  it('should return English panje names', () => {
    const result = service.getDayName(dayjs('2025-03-15'), 'en');

    expect(result).toBe('Ahunvard');
  });

  it('should translate the panje fallback', () => {
    expect(service.getDayName(dayjs('2025-03-20'), 'en')).toBe('Panje');
  });
});
