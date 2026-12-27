import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tag } from './Tag';

const meta = {
  title: 'Components/Tag',
  component: Tag,
  args: { children: 'Archived' },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = {};
export const Information: Story = { args: { variant: 'information', children: 'In progress' } };
export const Success: Story = { args: { variant: 'success', children: 'Paid' } };
export const Alert: Story = { args: { variant: 'alert', children: 'Payment failed' } };
