import type { Meta, StoryObj } from "@storybook/react-vite";
import Button from "./Button/Button";
import { Alert, AlertDescription, AlertTitle } from "./Alert";
import { Avatar, AvatarFallback } from "./Avatar";
import Badge from "./Badge/Badge";
import { Card } from "./Card";
import Checkbox from "./Checkbox/Checkbox";
import Input from "./Input/Input";
import Label from "./Label/Label";
import { RadioGroup, RadioGroupItem } from "./RadioGroup";
import Separator from "./Separator/Separator";
import Switch from "./Switch/Switch";
import Textarea from "./Textarea/Textarea";
import styles from "./Level1.stories.module.css";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./Select";

const meta = {
  title: "Docs/Level 1 overview",
  parameters: { layout: "centered" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Level1: Story = {
  render: () => (
    <Card className={styles.canvas}>
      <div style={{ padding: "20px", display: "grid", gap: "20px" }}>
        <div className={styles.header}>
          <div className={styles.heading}>
            <h2 className={styles.title}>Account settings</h2>
            <p className={styles.description}>Update your profile and preferences.</p>
          </div>
          <div className={styles.avatarRow}>
            <Avatar><AvatarFallback>YU</AvatarFallback></Avatar>
            <Badge variant="secondary">New</Badge>
          </div>
        </div>

        <Separator />

        <div className={styles.form}>
          <div className={styles.fieldGrid}>
            <div className={styles.field}>
              <Label htmlFor="name">Name</Label>
              <Input id="name" defaultValue="Aisa" />
            </div>
            <div className={styles.field}>
              <Label>Account type</Label>
              <Select defaultValue="personal">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="personal">Personal</SelectItem>
                  <SelectItem value="team">Team</SelectItem>
                  <SelectItem value="business">Business</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className={styles.field}>
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" rows={3} placeholder="Share a short update" />
          </div>

          <RadioGroup defaultValue="email" aria-label="Notification channel">
            <div className={styles.radioRow}>
              <RadioGroupItem value="email" aria-label="Email" />
              <Label>Email</Label>
            </div>
            <div className={styles.radioRow}>
              <RadioGroupItem value="push" aria-label="Push" />
              <Label>Push</Label>
            </div>
          </RadioGroup>

          <div className={styles.choiceRow}>
            <Checkbox id="terms" defaultChecked aria-label="Accept updates" />
            <Label htmlFor="terms">Receive product updates</Label>
          </div>

          <Separator />

          <div className={styles.settingRow}>
            <div className={styles.settingCopy}>
              <span className={styles.settingTitle}>Quiet mode</span>
              <span className={styles.settingDescription}>Reduce nonessential notifications.</span>
            </div>
            <Switch aria-label="Quiet mode" />
          </div>
        </div>

        <Alert>
          <AlertTitle>Changes are ready</AlertTitle>
          <AlertDescription>Your latest profile changes can be saved.</AlertDescription>
        </Alert>

        <div className={styles.footer}>
          <Button variant="outline">Cancel</Button>
          <Button>Save changes</Button>
        </div>
      </div>
    </Card>
  ),
};
