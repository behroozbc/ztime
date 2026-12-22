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
            fa: { events: { nabar: 'نبر', nabarDescription: 'روز پرهیز از خوردن گوشت' } },
            en: { events: { nabar: 'Nabor', nabarDescription: 'A day of abstaining from meat' } },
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

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return no events for a non-nabor day', () => {
    // day 1 of the Zoroastrian year (not a nabor day)
    expect(service.getEvents(dayjs('2025-03-21'))).toEqual([]);
  });

  it('should return the Persian nabor event with description for nabor days', () => {
    // day 2 of the Zoroastrian year is a nabor day
    expect(service.getEvents(dayjs('2025-03-22'))).toEqual([
      { key: 'nabar', name: 'نبر', description: 'روز پرهیز از خوردن گوشت' },
    ]);
  });

  it('should return the English nabor event for the requested language', () => {
    expect(service.getEvents(dayjs('2025-03-22'), 'en')).toEqual([
      { key: 'nabar', name: 'Nabor', description: 'A day of abstaining from meat' },
    ]);
  });
});
