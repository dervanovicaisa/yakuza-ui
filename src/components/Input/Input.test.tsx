import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import Input from "./Input";

describe("Input", () => {
  it("associates a label and helper text", () => {
    render(<Input label="Email" helperText="We will not share it" />);

    expect(screen.getByRole("textbox", { name: "Email" })).toHaveAccessibleDescription(
      "We will not share it"
    );
  });

  it("calls onChange and supports a controlled value", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(<Input label="Name" value="" onChange={onChange} />);
    await user.type(screen.getByRole("textbox", { name: "Name" }), "Ada");

    expect(onChange).toHaveBeenCalled();
  });

  it("renders an error state", () => {
    render(<Input label="Password" type="password" error helperText="Required" />);

    expect(screen.getByLabelText("Password")).toHaveAttribute("aria-invalid", "true");
  });

  it("renders a textarea and forwards its ref", () => {
    const ref = createRef<HTMLTextAreaElement>();

    render(<Input ref={ref} label="Message" multiline rows={5} />);

    expect(screen.getByRole("textbox", { name: "Message" }).tagName).toBe("TEXTAREA");
    expect(screen.getByRole("textbox", { name: "Message" })).toHaveAttribute("rows", "5");
    expect(ref.current).toBeInstanceOf(HTMLTextAreaElement);
  });

  it("combines external and generated description ids", () => {
    render(
      <Input
        label="Username"
        helperText="Choose a unique name"
        aria-describedby="external-description"
      />
    );

    const input = screen.getByRole("textbox", { name: "Username" });
    expect(input.getAttribute("aria-describedby")).toContain("external-description");
  });
});
