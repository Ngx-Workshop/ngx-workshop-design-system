import type { Meta, StoryObj } from '@storybook/angular';
import { ComponentIndex } from '../learning/component-index';
import { LearningPreview } from '../learning/preview';

export default {
  title: 'Foundations/Workshop UI',
  component: LearningPreview,
  parameters: {
    layout: 'fullscreen',
    controls: { disable: true },
    docs: {
      description: {
        component:
          'Component previews from Ngx-Workshop UI Components. Changes, test runs and submissions are simulated locally.',
      },
    },
  },
} satisfies Meta<LearningPreview>;

export const ComponentSets: StoryObj = {
  parameters: { layout: 'padded' },
  render: (_, context) => ({
    moduleMetadata: { imports: [ComponentIndex] },
    props: { theme: context.globals['theme'] },
    template: '<ngx-component-index [theme]="theme"/>',
  }),
};

function preview(palette: string): StoryObj<LearningPreview> {
  return { globals: { theme: palette }, args: { palette } };
}
export const AcademyLight = preview('academy-light');
export const AcademyDark = preview('academy-dark');
export const RewindLight = preview('rewind-light');
export const RewindDark = preview('rewind-dark');
