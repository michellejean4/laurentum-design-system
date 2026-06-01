import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextField } from './TextField';

const meta = {
  title: 'Components/Text Field',
  component: TextField,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'The core data-entry control. Specified for accessibility first — clear labelling, visible focus, and error messaging that tells the user what to fix.',
      },
    },
  },
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    helperText: { control: 'text' },
    errorText: { control: 'text' },
    required: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: {
    label: 'Full name',
    placeholder: 'Jordan Avery',
    helperText: "We'll only use this to contact you.",
  },
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Required: Story = { args: { label: 'Work email', placeholder: 'you@company.com', required: true, helperText: "We'll send campaign updates here." } };
export const Filled: Story = { args: { defaultValue: 'Jordan Avery' } };
export const Error: Story = { args: { label: 'Work email', defaultValue: 'jordan@', errorText: 'Enter a complete email address.' } };
export const Disabled: Story = { args: { disabled: true, placeholder: 'Jordan Avery', helperText: "This field can't be edited." } };

export const FormExample: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <TextField label="Full name" placeholder="Jordan Avery" />
      <TextField label="Work email" placeholder="you@company.com" required helperText="We'll send campaign updates here." />
      <TextField label="Organization" defaultValue="Laurentum" />
    </div>
  ),
};
