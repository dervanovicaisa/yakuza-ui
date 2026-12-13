import type { Meta, StoryObj } from "@storybook/react-vite";
import Separator from "./Separator";

const meta = {
  title: "Components/Separator",
  component: Separator,
  tags: ["autodocs"],
  args: { orientation: "horizontal" },
} satisfies Meta<typeof Separator>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Horizontal: Story = { render: () => <div style={{ width: "240px" }}><Separator /></div> };
export const Vertical: Story = { render: () => <div style={{ height: "48px" }}><Separator orientation="vertical" /></div> };
