import type { Preview } from '@storybook/react-vite';
import '../src/base.css';

const preview: Preview = {
  parameters: {
    a11y: { test: 'error' },
    options: { storySort: { order: ['Foundations', 'Components'] } },
  },
};

export default preview;
