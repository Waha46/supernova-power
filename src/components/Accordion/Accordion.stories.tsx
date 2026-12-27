import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { Accordion } from './Accordion';

const meta = {
  title: 'Components/Accordion',
  component: Accordion,
  args: {
    title: 'Payment methods',
    children: 'Pay by card, bank transfer or direct debit. The payment method can be changed at any time.',
    onExpandedChange: fn(),
  },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Collapsed: Story = {};
export const Expanded: Story = { args: { defaultExpanded: true } };
export const Group: Story = {
  render: (args) => (
    <div>
      <Accordion {...args} defaultExpanded />
      <Accordion title="Billing schedule">An invoice is issued every 2 months, on the contract start date.</Accordion>
      <Accordion title="Contract transfer">A contract can follow a move to a new address within 30 days.</Accordion>
    </div>
  ),
};
/** Opens and closes the section with the mouse, then with the keyboard. */
export const Interaction: Story = {
  tags: ['!autodocs'],
  play: async ({ args, canvas, userEvent }) => {
    const header = canvas.getByRole('button', { name: 'Payment methods' });
    await expect(header).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(header);
    await expect(canvas.getByRole('region')).toBeVisible();
    await expect(args.onExpandedChange).toHaveBeenLastCalledWith(true);
    await userEvent.keyboard('{Enter}');
    await expect(header).toHaveAttribute('aria-expanded', 'false');
    await expect(canvas.queryByRole('region')).toBeNull();
  },
};
