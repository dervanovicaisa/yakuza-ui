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
export const Info: Story = {
  render: () => <Alert variant="info"><AlertTitle>Scheduled maintenance</AlertTitle><AlertDescription>The workspace will be unavailable tonight.</AlertDescription></Alert>,
};
export const Success: Story = {
  render: () => <Alert variant="success"><AlertTitle>Changes saved</AlertTitle><AlertDescription>Your preferences are up to date.</AlertDescription></Alert>,
};
export const Warning: Story = {
  render: () => <Alert variant="warning"><AlertTitle>Session expires soon</AlertTitle><AlertDescription>Save your work before continuing.</AlertDescription></Alert>,
};
