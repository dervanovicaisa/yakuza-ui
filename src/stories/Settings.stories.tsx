import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, Card, Label, Switch, Textarea } from "yakuza-ui";

const meta = {
  title: "Examples/Settings",
  parameters: { layout: "centered" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Settings: Story = {
  render: () => (
    <Card style={{ width: "360px", padding: "24px", display: "grid", gap: "16px" }}>
      <div style={{ display: "grid", gap: "8px" }}>
        <Label htmlFor="profile-note">Profile note</Label>
        <Textarea id="profile-note" rows={4} defaultValue="Working on the Night desk workspace." />
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Label htmlFor="notifications">Notifications</Label>
        <Switch id="notifications" defaultChecked aria-label="Notifications" />
      </div>
      <Button>Save preferences</Button>
    </Card>
  ),
};
