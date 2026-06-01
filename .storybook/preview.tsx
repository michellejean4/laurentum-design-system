import type { Preview } from '@storybook/react-vite';
import React from 'react';
import { laurentumTheme } from './theme';
import '../src/styles/global.css';

const preview: Preview = {
  parameters: {
    layout: 'centered',
    backgrounds: {
      options: {
        canvas: { name: 'Canvas', value: '#f8f9f7' },
        raised: { name: 'Raised (white)', value: '#ffffff' },
        brand: { name: 'Brand (green)', value: '#0b3f30' },
      },
    },
    docs: { theme: laurentumTheme },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: { test: 'todo' },
    options: {
      storySort: {
        order: [
          'Introduction',
          'Foundations',
          ['Colour', 'Typography', 'Spacing', 'Radius', 'Elevation'],
          'Components',
        ],
      },
    },
  },
  initialGlobals: {
    backgrounds: { value: 'canvas' },
  },
  decorators: [
    (Story) => (
      <div className="lr-root" style={{ padding: '8px' }}>
        <Story />
      </div>
    ),
  ],
};

export default preview;
