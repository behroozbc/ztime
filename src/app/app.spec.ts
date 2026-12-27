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
              title: 'تقویم زرتشتیان',
              calendarLabel: 'تقویم',
              calendarDates: 'تاریخ‌های تقویم',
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
    expect(compiled.querySelector('h1')?.textContent).toContain('تقویم زرتشتیان');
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

  it('should update the nabor event when the language changes', async () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    app.today = dayjs('2025-03-22');
    app.setLang('en');
    await fixture.whenStable();
    fixture.detectChanges();

    expect(app.dayEvents).toEqual([
      { key: 'nabar', name: 'Nabor', description: 'A day of abstaining from meat' },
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
