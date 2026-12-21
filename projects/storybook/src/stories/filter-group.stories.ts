import type { Meta, StoryObj } from '@storybook/angular';
import { WorkshopFilters } from '../learning/workshop-filters';

export default {
  title: 'Material/Forms/Filter group',
  component: WorkshopFilters,
  args: { filter: 'All', disabled: false },
  argTypes: { filter: { control: 'select', options: ['All', 'In progress', 'Completed'] } },
  parameters: {
    docs: {
      description: {
        component:
          'Use a single-select Material chip list to filter workshops. Arrow keys move focus, Space selects a filter.',
      },
    },
  },
} satisfies Meta<WorkshopFilters>;
type Story = StoryObj<WorkshopFilters>;
export const All: Story = {};
export const Filtered: Story = { args: { filter: 'In progress' } };
export const Disabled: Story = { args: { disabled: true } };
