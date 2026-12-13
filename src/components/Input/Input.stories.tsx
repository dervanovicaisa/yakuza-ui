import type { Meta, StoryObj } from "@storybook/react-vite";
import Input from "./Input";

const meta = {
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
  },
  args: {
    label: "Name",
    placeholder: "Enter your name",
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithHelperText: Story = {
  args: {
    helperText: "Use the name shown on your account.",
  },
};

export const Error: Story = {
  args: {
    error: true,
    helperText: "A name is required.",
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

export const WithIcons: Story = {
  args: {
    startIcon: <span aria-hidden="true">@</span>,
    endIcon: <span aria-hidden="true">✓</span>,
  },
};

export const Multiline: Story = {
  args: {
    label: "Message",
    multiline: true,
    rows: 5,
    placeholder: "Write a message",
  },
};
