import type { Meta, StoryObj } from "@storybook/react-vite";
import { Alert, AlertDescription, AlertTitle } from "./Alert";

const meta = {
  title: "Components/Alert",
  component: Alert,
  tags: ["autodocs"],
} satisfies Meta<typeof Alert>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  render: () => <Alert><AlertTitle>Update ready</AlertTitle><AlertDescription>Your changes can be saved.</AlertDescription></Alert>,
};
export const Destructive: Story = {
  render: () => <Alert variant="destructive"><AlertTitle>Update failed</AlertTitle><AlertDescription>Review the form and try again.</AlertDescription></Alert>,
};
