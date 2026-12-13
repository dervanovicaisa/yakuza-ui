import type { Meta, StoryObj } from "@storybook/react-vite";
import { Alert, AlertDescription, AlertTitle } from "./Alert";
import { Avatar, AvatarFallback } from "./Avatar";
import Badge from "./Badge/Badge";
import { Card } from "./Card";
import Checkbox from "./Checkbox/Checkbox";
import Input from "./Input/Input";
import Label from "./Label/Label";
import { RadioGroup, RadioGroupItem } from "./RadioGroup";
import Separator from "./Separator/Separator";
import Skeleton from "./Skeleton/Skeleton";
import Spinner from "./Spinner/Spinner";
import Switch from "./Switch/Switch";
import Textarea from "./Textarea/Textarea";

const meta = {
  title: "Docs/Level 1 overview",
  parameters: { layout: "centered" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Level1: Story = {
  render: () => (
    <Card style={{ width: "360px", padding: "20px", display: "grid", gap: "16px" }}>
      <Badge variant="secondary">New</Badge>
      <Label htmlFor="name">Name</Label>
      <Input id="name" placeholder="Enter name" />
      <Textarea aria-label="Message" placeholder="Message" />
      <Checkbox aria-label="Accept terms" />
      <RadioGroup defaultValue="team" aria-label="Account type">
        <RadioGroupItem value="team" aria-label="Team" />
      </RadioGroup>
      <Switch aria-label="Notifications" defaultChecked />
      <Separator />
      <Skeleton style={{ width: "100%", height: "36px" }} />
      <Spinner />
      <Avatar><AvatarFallback>YU</AvatarFallback></Avatar>
      <Alert>
        <AlertTitle>Ready</AlertTitle>
        <AlertDescription>The form has a valid state.</AlertDescription>
      </Alert>
    </Card>
  ),
};
