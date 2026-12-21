import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { COMPONENT_SETS } from './component-sets';

@Component({
  selector: 'ngx-component-index',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatFormFieldModule, MatInputModule],
  template: ` <main class="material-demo">
    <header>
      <p class="demo-eyebrow">NGX WORKSHOP &nbsp; / &nbsp; FIGMA</p>
      <h1>Workshop UI components</h1>
      <p>
        Open a live example or compare it with the component set in Figma. Use the theme toolbar to
        change palettes.
      </p>
      <nav aria-label="Component previews">
        @for (preview of previews; track preview.key) {
          <a
            ngxTextLink
            target="_top"
            [href]="'./?path=/story/foundations-workshop-ui--' + preview.key"
            >{{ preview.name }}</a
          >
        }
      </nav>
    </header>
    <mat-form-field appearance="outline" subscriptSizing="dynamic">
      <mat-label>Find a component or state</mat-label>
      <input matInput type="search" #filter (input)="query.set(filter.value)" />
    </mat-form-field>
    <p role="status">{{ results().length }} of {{ sets.length }} component sets</p>
    <ul>
      @for (item of results(); track item.node) {
        <li>
          <div>
            <a
              ngxTextLink
              target="_top"
              [href]="'./?path=/story/' + item.storyId + '&globals=theme:' + theme()"
              >{{ item.name }}</a
            >
            <p>{{ item.variants }}</p>
          </div>
          <a
            ngxTextLink
            target="_blank"
            rel="noopener noreferrer"
            [href]="figma + item.node"
            [attr.aria-label]="'Open ' + item.name + ' in Figma'"
            >Figma ↗</a
          >
        </li>
      }
    </ul>
  </main>`,
  styles: `
    header {
      margin-bottom: 24px;
    }
    nav,
    li {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    nav {
      flex-wrap: wrap;
      row-gap: 0;
    }
    mat-form-field {
      width: min(100%, 420px);
    }
    ul {
      list-style: none;
      padding: 0;
    }
    li {
      justify-content: space-between;
      border-top: 1px solid var(--ngx-color-border);
      padding: 12px 0 20px;
    }
    li p {
      margin: 0;
      font-size: 14px;
    }
    li > a {
      flex: none;
    }
  `,
})
export class ComponentIndex {
  readonly theme = input('neon');
  readonly figma = 'https://www.figma.com/design/v0kXPnSMndXtWj4t5h24c0/NGX-Workshop?node-id=';
  readonly previews = [
    { key: 'academy-light', name: 'Academy · Light' },
    { key: 'academy-dark', name: 'Academy · Dark' },
    { key: 'rewind-light', name: 'Rewind · Light' },
    { key: 'rewind-dark', name: 'Rewind · Dark' },
  ];
  readonly sets = COMPONENT_SETS;
  readonly query = signal('');
  readonly results = computed(() =>
    this.sets.filter((item) =>
      (item.name + ' ' + item.variants).toLowerCase().includes(this.query().trim().toLowerCase()),
    ),
  );
}
