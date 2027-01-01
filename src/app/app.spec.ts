import { TestBed } from '@angular/core/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';
import dayjs from 'dayjs';
import { afterEach, vi } from 'vitest';
import { App } from './app';

const themeStorage = new Map<string, string>();
const localStorageMock: Storage = {
  get length() {
    return themeStorage.size;
  },
  clear: () => themeStorage.clear(),
  getItem: (key) => themeStorage.get(key) ?? null,
  key: (index) => Array.from(themeStorage.keys())[index] ?? null,
  removeItem: (key) => themeStorage.delete(key),
  setItem: (key, value) => themeStorage.set(key, value),
};

describe('App', () => {
  beforeEach(async () => {
    themeStorage.clear();
    vi.stubGlobal('localStorage', localStorageMock);
    await TestBed.configureTestingModule({
      imports: [
        App,
        TranslocoTestingModule.forRoot({
          preloadLangs: true,
          langs: {
            fa: {
              title: 'سالنمای زرتشتیان',
              calendarLabel: 'سالنما',
              calendarDates: 'تاریخ‌های سالنما',
              calendar: {
                title: 'سالنمای زرتشتی',
                month: 'ماهانه',
                week: 'هفتگی',
                segment: 'بخشی',
                previous: 'ماه قبل',
                next: 'ماه بعد',
                today: 'امروز',
                selectedDate: 'تاریخ انتخاب‌شده',
                gregorianDate: 'میلادی',
                persianDate: 'شمسی',
                zoroastrianDate: 'زرتشتی',
                eventsLabel: 'مناسبت',
                panje: 'پنجه',
                restDay: 'تعطیل',
                segmentStart: 'آغاز بخش',
                monthSegmentStart: 'آغاز ماه و بخش',
                dayRange: 'روز',
                segments: {
                  '1': 'بخش اول',
                  '2': 'بخش دوم',
                  '3': 'بخش سوم',
                  '4': 'بخش چهارم',
                  panje: 'روزهای پنجه',
                },
                weekdays: {
                  sunday: 'یکشنبه',
                  monday: 'دوشنبه',
                  tuesday: 'سه‌شنبه',
                  wednesday: 'چهارشنبه',
                  thursday: 'پنجشنبه',
                  friday: 'جمعه',
                  saturday: 'شنبه',
                },
              },
              languageLabel: 'انتخاب زبان',
              darkTheme: 'تم تیره',
              lightTheme: 'تم روشن',
              events: {
                nabar: 'نبر',
                nabarDescription: 'روز پرهیز از خوردن گوشت',
              },
              zoroastrianNames: {
                days: { '1': 'اورمزد' },
                months: { '1': 'فروشی' },
              },
            },
            en: {
              title: 'Zoroastrian Calendar',
              calendarLabel: 'Calendar',
              calendarDates: 'Calendar dates',
              calendar: {
                title: 'Zoroastrian calendar',
                month: 'Month',
                week: 'Week',
                segment: 'Segment',
                previous: 'Previous period',
                next: 'Next period',
                today: 'Today',
                selectedDate: 'Selected date',
                gregorianDate: 'Gregorian',
                persianDate: 'Persian',
                zoroastrianDate: 'Zoroastrian',
                eventsLabel: 'Occasion',
                panje: 'Panje',
                restDay: 'Rest day',
                segmentStart: 'Segment starts',
                monthSegmentStart: 'Month and segment start',
                dayRange: 'Days',
                segments: {
                  '1': 'Segment 1',
                  '2': 'Segment 2',
                  '3': 'Segment 3',
                  '4': 'Segment 4',
                  panje: 'Panje days',
                },
                weekdays: {
                  sunday: 'Sunday',
                  monday: 'Monday',
                  tuesday: 'Tuesday',
                  wednesday: 'Wednesday',
                  thursday: 'Thursday',
                  friday: 'Friday',
                  saturday: 'Saturday',
                },
              },
              languageLabel: 'Select language',
              darkTheme: 'Dark theme',
              lightTheme: 'Light theme',
              events: {
                nabar: 'Nabor',
                nabarDescription: 'A day of abstaining from meat',
              },
              zoroastrianNames: {
                days: { '1': 'Ohrmazd' },
                months: { '1': 'Fravashi' },
              },
            },
          },
          translocoConfig: {
            availableLangs: ['fa', 'en'],
            defaultLang: 'fa',
            reRenderOnLangChange: true,
          },
        }),
      ],
    }).compileComponents();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('سالنمای زرتشتیان');
  });

  it('should render Zoroastrian names in the active language', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.componentInstance.today = dayjs('2025-03-21');
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.zoroastrian-name')?.textContent).toContain('فروشی');
    expect(compiled.querySelector('.zoroastrian-name')?.textContent).toContain('اورمزد');

    const englishButton = Array.from(compiled.querySelectorAll('button'))
      .find((button) => button.textContent?.trim() === 'EN');
    englishButton?.click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(compiled.querySelector('.zoroastrian-name')?.textContent).toContain('Fravashi');
    expect(compiled.querySelector('.zoroastrian-name')?.textContent).toContain('Ohrmazd');
  });

  it('should set document direction to rtl for Persian', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    app.setLang('fa');
    expect(document.documentElement.getAttribute('dir')).toBe('rtl');
    expect(document.documentElement.getAttribute('lang')).toBe('fa');
  });

  it('should set document direction to ltr for English', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    app.setLang('en');
    expect(document.documentElement.getAttribute('dir')).toBe('ltr');
    expect(document.documentElement.getAttribute('lang')).toBe('en');
  });

  it('should render native month and month segments with civil dates and language direction', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.componentInstance.today = dayjs('2025-03-21');
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const panel = compiled.querySelector<HTMLElement>('.zoro-calendar-panel');
    expect(compiled.querySelector('app-zoroastrian-civil-calendar')).toBeNull();
    expect(compiled.querySelector('app-zoroastrian-native-calendar')).not.toBeNull();
    expect(compiled.querySelector('app-zoroastrian-month-calendar')).not.toBeNull();
    expect(compiled.querySelector('app-zoroastrian-segment-calendar')).toBeNull();
    expect(compiled.querySelectorAll('.zoro-day')).toHaveLength(30);
    expect(
      Array.from(compiled.querySelectorAll('.month-segment'))
        .map((segment) => segment.querySelectorAll('.zoro-day').length),
    ).toEqual([7, 7, 8, 8]);
    expect(panel?.getAttribute('dir')).toBe('rtl');
    expect(panel?.querySelector('.zoro-days-grid')?.getAttribute('dir')).toBe('rtl');
    expect(compiled.querySelectorAll('.zoro-day.rest-day')).toHaveLength(4);
    expect(
      Array.from(compiled.querySelectorAll('.zoro-day.rest-day .zoro-day-number'))
        .map((element) => element.textContent?.trim()),
    ).toEqual(['1', '8', '15', '23']);
    expect(compiled.querySelector('.zoro-day .zoro-day-name')?.textContent).toContain('اورمزد');
    expect(compiled.querySelector('.zoro-day .start-day-label')?.textContent).toContain('آغاز ماه و بخش');
    expect(compiled.querySelector('.zoro-day .civil-date')?.textContent?.trim()).toBe('1404/01/01');
    expect(compiled.querySelector('.zoro-day .gregorian-date')?.textContent?.trim()).toBe('2025/03/21');
    const naborDay = Array.from(compiled.querySelectorAll<HTMLElement>('.zoro-day'))
      .find((day) => day.querySelector('.zoro-day-number')?.textContent?.trim() === '2');
    expect(naborDay?.querySelector('.day-event-label')?.textContent?.trim()).toBe('نبر');
    expect(naborDay?.getAttribute('aria-label')).toContain('نبر');
    const selectedDateSummary = panel?.querySelector('footer')?.textContent ?? '';
    expect(selectedDateSummary).toContain('میلادی:2025/03/21');
    expect(selectedDateSummary).toContain('شمسی:1404/01/01');
    expect(selectedDateSummary).toContain('زرتشتی:فروشی · اورمزد');
    naborDay?.click();
    fixture.detectChanges();
    const updatedSelectedDateSummary = panel?.querySelector('footer')?.textContent ?? '';
    expect(updatedSelectedDateSummary).toContain('مناسبت:');
    expect(updatedSelectedDateSummary).toContain('نبر — روز پرهیز از خوردن گوشت');
    expect(panel?.querySelector('.period-navigation')?.getAttribute('dir')).toBe('rtl');
    expect(panel?.querySelector('.previous-period')?.textContent?.trim()).toBe('›');
    expect(panel?.querySelector('.next-period')?.textContent?.trim()).toBe('‹');

    const viewButtons = compiled.querySelectorAll<HTMLButtonElement>('.view-toggle');
    viewButtons[1].click();
    fixture.detectChanges();
    expect(compiled.querySelector('app-zoroastrian-month-calendar')).toBeNull();
    expect(compiled.querySelector('app-zoroastrian-segment-calendar')).not.toBeNull();
    expect(compiled.querySelectorAll('.zoro-day')).toHaveLength(7);
    const navButtons = panel?.querySelectorAll<HTMLButtonElement>('.calendar-nav');
    navButtons?.[1].click();
    fixture.detectChanges();
    expect(compiled.querySelectorAll('.zoro-day')).toHaveLength(7);
    expect(compiled.querySelector('.zoro-day-number')?.textContent?.trim()).toBe('8');
    navButtons?.[0].click();
    fixture.detectChanges();
    expect(compiled.querySelector('.zoro-day-number')?.textContent?.trim()).toBe('1');
    navButtons?.[0].click();
    fixture.detectChanges();
    expect(compiled.querySelectorAll('.zoro-day')).toHaveLength(6);
    navButtons?.[1].click();
    fixture.detectChanges();
    expect(compiled.querySelector('.zoro-day-number')?.textContent?.trim()).toBe('1');

    const englishButton = Array.from(compiled.querySelectorAll('button'))
      .find((button) => button.textContent?.trim() === 'EN');
    englishButton?.click();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(compiled.querySelector('.app-shell')?.getAttribute('dir')).toBe('ltr');
    expect(panel?.getAttribute('dir')).toBe('ltr');
    expect(panel?.querySelector('.zoro-days-grid')?.getAttribute('dir')).toBe('ltr');
    expect(panel?.querySelector('.previous-period')?.textContent?.trim()).toBe('‹');
    expect(panel?.querySelector('.next-period')?.textContent?.trim()).toBe('›');
    expect(compiled.querySelector('.zoro-calendar-panel h2')?.textContent?.trim()).toBe('Zoroastrian calendar');
    expect(viewButtons[0].textContent?.trim()).toBe('Month');
  });

  it('should show five Panje days at the end of a 365-day year', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.componentInstance.today = dayjs('2024-03-16');
    fixture.detectChanges();
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelectorAll('.zoro-day')).toHaveLength(5);
    expect(fixture.nativeElement.querySelector('.zoro-calendar-panel h3')?.textContent).toContain('پنجه');
    expect(fixture.nativeElement.querySelector('footer')?.textContent).toContain('پنجه');
  });

  it('should update the nabor event when the language changes', async () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    app.today = dayjs('2025-03-22');
    app.setLang('en');
    await fixture.whenStable();
    fixture.detectChanges();

    expect(app.dayEvents).toEqual([
      { key: 'events.nabar', descriptionKey: 'events.nabarDescription' },
    ]);
  });

  it('should switch between light and dark themes', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const themeButton = compiled.querySelector<HTMLButtonElement>('.theme-toggle');

    expect(compiled.querySelector('.app-shell')?.classList.contains('dark-theme')).toBe(false);
    expect(themeButton?.textContent?.trim()).toBe('☾');
    expect(themeButton?.getAttribute('aria-label')).toBe('تم تیره');
    themeButton?.click();
    fixture.detectChanges();
    expect(compiled.querySelector('.app-shell')?.classList.contains('dark-theme')).toBe(true);
    expect(localStorage.getItem('ztime-theme')).toBe('dark');
    expect(themeButton?.textContent?.trim()).toBe('☼');
    expect(themeButton?.getAttribute('aria-label')).toBe('تم روشن');

    themeButton?.click();
    fixture.detectChanges();
    expect(localStorage.getItem('ztime-theme')).toBe('light');
  });

  it('should restore the saved dark theme on startup', () => {
    localStorage.setItem('ztime-theme', 'dark');
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    expect(fixture.componentInstance.darkMode()).toBe(true);
    expect(fixture.nativeElement.querySelector('.app-shell')?.classList.contains('dark-theme')).toBe(true);
  });
});
