import type { Meta, StoryObj } from "@storybook/react-vite";
import Textarea from "./Textarea";

const meta = {
  title: "Components/Textarea",
  component: Textarea,
  tags: ["autodocs"],
  args: { "aria-label": "Message", placeholder: "Write a message" },
} satisfies Meta<typeof Textarea>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithRows: Story = { args: { rows: 6 } };
export const Error: Story = { args: { error: true, "aria-invalid": true } };
export const Disabled: Story = { args: { disabled: true } };
