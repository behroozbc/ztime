import { TestBed } from '@angular/core/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';
import dayjs from 'dayjs';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        App,
        TranslocoTestingModule.forRoot({
          preloadLangs: true,
          langs: {
            fa: {
              title: 'تقویم زرتشتیان',
              zoroastrianNames: {
                days: { '1': 'اورمزد' },
                months: { '1': 'فروشی' },
              },
            },
            en: {
              title: 'Zoroastrian Calendar',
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
    expect(compiled.querySelector('.text-violet-300')?.textContent).toContain('فروشی');
    expect(compiled.querySelector('.text-violet-300')?.textContent).toContain('اورمزد');

    const englishButton = Array.from(compiled.querySelectorAll('button'))
      .find((button) => button.textContent?.trim() === 'EN');
    englishButton?.click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(compiled.querySelector('.text-violet-300')?.textContent).toContain('Fravashi');
    expect(compiled.querySelector('.text-violet-300')?.textContent).toContain('Ohrmazd');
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
});
