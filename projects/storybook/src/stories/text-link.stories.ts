import type { Meta, StoryObj } from '@storybook/angular';
import { MatIconModule } from '@angular/material/icon';

type LinkArgs = { label: string; disabled: boolean };
export default {
  title: 'Components/Text link',
  args: { label: 'View workshop', disabled: false },
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Use ngxTextLink on a native anchor. Hover or Tab to show the underline and focus ring. Remove the href and any router binding for a disabled link.',
      },
    },
  },
  render: (props) => ({
    props,
    moduleMetadata: { imports: [MatIconModule] },
    template: `<a ngxTextLink [attr.href]="disabled ? null : '#workshop'" [attr.aria-disabled]="disabled || null" role="link">{{label}} <mat-icon svgIcon="ngx:arrow"/></a>
      <section id="workshop" tabindex="-1" style="margin-top:32px"><h2>Angular signals</h2><p>4 of 6 lessons complete</p></section>`,
  }),
} satisfies Meta<LinkArgs>;
export const Default: StoryObj<LinkArgs> = {};
export const Disabled: StoryObj<LinkArgs> = { args: { disabled: true } };
