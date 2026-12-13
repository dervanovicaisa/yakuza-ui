import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import { axe, toHaveNoViolations } from "jest-axe";
import { createRef } from "react";
import { afterEach, describe, expect as vitestExpect, expect, it, vi } from "vitest";

vitestExpect.extend(toHaveNoViolations);
afterEach(cleanup);

import { Alert, AlertDescription, AlertTitle } from "./Alert";
import Badge from "./Badge/Badge";
import { Checkbox } from "./Checkbox";
import { Label } from "./Label";
import { RadioGroup, RadioGroupItem } from "./RadioGroup";
import { Switch } from "./Switch";
import Textarea from "./Textarea/Textarea";


describe("Level 1 primitives", () => {
  it("renders a labeled checkbox and toggles it", async () => {
    const user = userEvent.setup();
    render(
      <>
        <Checkbox id="terms" aria-label="Accept terms" />
        <Label htmlFor="terms">Accept terms</Label>
      </>
    );
    await user.click(screen.getByRole("checkbox", { name: "Accept terms" }));
    expect(screen.getByRole("checkbox", { name: "Accept terms" })).toBeChecked();
  });

  it("supports a controlled switch state", async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    render(<Switch aria-label="Notifications" checked={false} onCheckedChange={onCheckedChange} />);
    await user.click(screen.getByRole("switch", { name: "Notifications" }));
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it("renders radio items and textarea refs", () => {
    const ref = createRef<HTMLTextAreaElement>();
    render(
      <>
        <RadioGroup defaultValue="one" aria-label="Plan">
          <RadioGroupItem value="one" aria-label="One" />
          <RadioGroupItem value="two" aria-label="Two" />
        </RadioGroup>
        <Textarea ref={ref} aria-label="Message" />
      </>
    );
    expect(screen.getByRole("radio", { name: "One" })).toBeChecked();
    expect(ref.current).toBeInstanceOf(HTMLTextAreaElement);
  });

  it("has no obvious accessibility violations", async () => {
    const { container } = render(
      <>
        <Badge>New</Badge>
        <Alert>
          <AlertTitle>Update</AlertTitle>
          <AlertDescription>The library is ready.</AlertDescription>
        </Alert>
      </>
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it("uses status and alert roles for appropriate variants", () => {
    const { rerender } = render(
      <Alert>
        <AlertTitle>Scheduled</AlertTitle>
        <AlertDescription>The update is planned.</AlertDescription>
      </Alert>
    );
    expect(screen.getByRole("status")).toBeInTheDocument();

    rerender(
      <Alert variant="warning">
        <AlertTitle>Session expires soon</AlertTitle>
        <AlertDescription>Save your work.</AlertDescription>
      </Alert>
    );
    expect(screen.getByRole("alert")).toBeInTheDocument();
  });
});
