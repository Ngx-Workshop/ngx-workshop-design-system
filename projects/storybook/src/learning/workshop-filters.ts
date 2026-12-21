import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { MatChipsModule, MatChipListboxChange } from '@angular/material/chips';

@Component({
  selector: 'ngx-workshop-filters',
  imports: [MatChipsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <mat-chip-listbox
      ngxFilterGroup
      aria-label="Filter workshops"
      [disabled]="disabled()"
      (change)="select($event)"
    >
      @for (label of options; track label) {
        <mat-chip-option [value]="label" [selected]="filter() === label">{{
          label
        }}</mat-chip-option>
      }
    </mat-chip-listbox>
  `,
})
export class WorkshopFilters {
  readonly filter = model('All');
  readonly disabled = input(false);
  select(event: MatChipListboxChange): void {
    // Keep a filter selected when the active chip is clicked again.
    if (!event.value) event.source.value = 'All';
    this.filter.set(event.value ?? 'All');
  }
  readonly options = ['All', 'In progress', 'Completed'];
}
