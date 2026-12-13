import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Button,
  Card,
  Checkbox,
  Input,
  Label,
  Switch,
  Textarea,
} from "yakuza-ui";

const meta = {
  title: "Examples/Sign in",
  parameters: { layout: "centered" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const SignIn: Story = {
  render: () => (
    <Card style={{ width: "360px", padding: "24px", display: "grid", gap: "16px" }}>
      <Alert variant="destructive">
        <AlertTitle>Sign in failed</AlertTitle>
        <AlertDescription>The password is incorrect.</AlertDescription>
      </Alert>
      <div style={{ display: "grid", gap: "8px" }}>
        <Label htmlFor="example-email">Email</Label>
        <Input id="example-email" type="email" defaultValue="aisa@example.com" fullWidth />
      </div>
      <div style={{ display: "grid", gap: "8px" }}>
        <Label htmlFor="example-password">Password</Label>
        <Input id="example-password" type="password" defaultValue="nightdesk" fullWidth />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <Checkbox id="remember" defaultChecked aria-label="Remember me" />
        <Label htmlFor="remember">Remember me</Label>
      </div>
      <Button fullWidth>Continue</Button>
    </Card>
  ),
};
