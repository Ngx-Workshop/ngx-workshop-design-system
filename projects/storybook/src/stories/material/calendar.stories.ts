import { Component, ChangeDetectionStrategy, input, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { provideNativeDateAdapter } from '@angular/material/core';
import { DateRange, MatDatepickerModule } from '@angular/material/datepicker';
import type { Meta, StoryObj } from '@storybook/angular';

@Component({
  selector: 'ngx-calendar-example',
  imports: [MatDatepickerModule, DatePipe],
  providers: [provideNativeDateAdapter()],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles:
    'section { max-width:360px; background:var(--ngx-color-surface); border-radius:var(--ngx-radius); padding:12px; }',
  template: `<section>
    <mat-calendar
      [startAt]="start"
      [selected]="range() ? dates() : day()"
      (selectedChange)="choose($event)"
    />
    <output aria-live="polite">
      @if (range()) {
        {{ dates().start | date }} – {{ (dates().end | date) || 'Choose an end date' }}
      } @else {
        {{ day() | date }}
      }
    </output>
  </section>`,
})
class CalendarExample {
  readonly range = input(false);
  readonly start = new Date(2026, 9, 20);
  readonly day = signal(this.start);
  readonly dates = signal(new DateRange<Date>(this.start, new Date(2026, 9, 24)));
  choose(day: Date | null): void {
    if (!day) return;
    if (!this.range()) {
      this.day.set(day);
      return;
    }
    const { start, end } = this.dates();
    this.dates.set(
      !start || end || day < start ? new DateRange<Date>(day, null) : new DateRange(start, day),
    );
  }
}

export default {
  title: 'Material/Date and time/Calendar',
  component: CalendarExample,
} satisfies Meta<CalendarExample>;
export const Selected: StoryObj<CalendarExample> = {};
export const Range: StoryObj<CalendarExample> = { args: { range: true } };
