import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSortModule, Sort } from '@angular/material/sort';
import { MatStepperModule } from '@angular/material/stepper';
import { MatTableModule } from '@angular/material/table';
import {
  NgxActionBar,
  NgxButton,
  NgxCodeBlock,
  NgxInlineStatus,
  NgxSaveFeedback,
  NgxStatus,
} from '@tmdjr/ngx-workshop-design-system';
import { WorkshopFilters } from './workshop-filters';

const library = [
  ['Angular signals', 6, true],
  ['Rust ownership', 4, false],
  ['TypeScript types', 10, true],
  ['Node.js streams', 8, false],
  ['Angular routing', 7, true],
  ['CSS grids', 5, true],
  ['NestJS services', 8, false],
  ['RxJS operators', 12, true],
  ['JavaScript closures', 9, true],
  ['Angular forms', 5, false],
  ['Go channels', 4, true],
  ['Rust lifetimes', 9, false],
] as const;
const workshops = library.map(([title, lessons, published]) => ({
  title,
  lessons,
  status: published ? 'Published' : 'Draft',
}));

@Component({
  selector: 'ngx-learning-preview',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    FormsModule,
    MatButtonModule,
    MatCardModule,
    MatCheckboxModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatPaginatorModule,
    MatProgressBarModule,
    MatSelectModule,
    MatSlideToggleModule,
    MatSortModule,
    MatStepperModule,
    MatTableModule,
    NgxActionBar,
    NgxButton,
    NgxCodeBlock,
    NgxInlineStatus,
    NgxSaveFeedback,
    NgxStatus,
    WorkshopFilters,
  ],
  templateUrl: './preview.html',
  styleUrl: './preview.scss',
})
export class LearningPreview {
  readonly palette = input.required<string>();
  readonly title = computed(() =>
    this.palette()
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' · '),
  );
  readonly colors = ['action', 'secondary', 'accent', 'mint', 'tint', 'deep'];
  readonly saved = signal({
    title: 'Angular basics',
    subject: 'Angular',
    lessons: true,
    reminders: true,
  });
  readonly draft = signal(this.saved());
  readonly dirty = computed(() => {
    const draft = this.draft();
    const saved = this.saved();
    return (
      draft.title !== saved.title ||
      draft.subject !== saved.subject ||
      draft.lessons !== saved.lessons ||
      draft.reminders !== saved.reminders
    );
  });
  readonly invalid = computed(() => !this.draft().title.trim());
  readonly previewing = signal(false);
  readonly favorite = signal(false);
  readonly filter = signal('All');
  readonly completed = signal(4);
  readonly emptyFilter = computed(() =>
    this.filter() === 'Completed'
      ? this.completed() !== 6
      : this.filter() === 'In progress' && this.completed() === 6,
  );
  readonly sort = signal<Sort>({ active: 'title', direction: '' });
  readonly count = workshops.length;
  readonly columns = ['title', 'lessons', 'status'];
  readonly page = signal<Pick<PageEvent, 'pageIndex' | 'pageSize'>>({ pageIndex: 0, pageSize: 4 });
  readonly rows = computed(() => {
    const { pageIndex, pageSize } = this.page();
    const { active, direction } = this.sort();
    const key = active === 'lessons' || active === 'status' ? active : 'title';
    const all = direction
      ? [...workshops].sort(
          (a, b) =>
            String(a[key]).localeCompare(String(b[key]), 'en', { numeric: true }) *
            (direction === 'asc' ? 1 : -1),
        )
      : workshops;
    return all.slice(pageSize * pageIndex, pageSize * (pageIndex + 1));
  });
  readonly code =
    'const count = signal(0);\nconst next = computed(() => count() + 1);\ncount.set(1);';
  readonly ran = signal(false);
  readonly confirmation = signal<'open' | 'cancelled' | 'submitted'>('open');
  readonly feedback = signal<'error' | 'saved' | 'dismissed'>('error');

  edit(changes: Partial<ReturnType<typeof this.saved>>): void {
    this.draft.update((value) => ({ ...value, ...changes }));
  }
  save(): void {
    if (!this.invalid()) this.saved.set(this.draft());
  }
  advance(): void {
    this.completed.update((n) => n + 1);
    if (this.completed() === 6) this.filter.set('Completed');
  }
  sortBy(sort: Sort): void {
    this.sort.set(sort);
    this.page.update((page) => ({ ...page, pageIndex: 0 }));
  }
}
