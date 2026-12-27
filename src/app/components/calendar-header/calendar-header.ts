import { Component, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { TranslocoModule } from '@jsverse/transloco';

@Component({
  selector: 'app-calendar-header',
  imports: [MatButtonModule, TranslocoModule],
  templateUrl: './calendar-header.html',
  styleUrl: './calendar-header.css',
})
export class CalendarHeader {
  readonly activeLang = input.required<string>();
  readonly darkMode = input.required<boolean>();
  readonly languageChange = output<string>();
  readonly themeToggle = output<void>();
}
