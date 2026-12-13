import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { describe, expect, it } from "vitest";
import Button from "./Button";

describe("Button", () => {
  it("renders its label", () => {
    render(<Button label="Try it" />);

    expect(screen.getByRole("button", { name: "Try it" })).toBeInTheDocument();
  });

  it("uses children and forwards native button props", async () => {
    const user = userEvent.setup();
    let clicked = false;

    render(
      <Button
        variant="destructive"
        size="lg"
        fullWidth
        onClick={() => {
          clicked = true;
        }}
      >
        Delete
      </Button>
    );

    await user.click(screen.getByRole("button", { name: "Delete" }));
    expect(clicked).toBe(true);
  });

  it("disables loading and busy buttons", () => {
    render(<Button loading>Saving</Button>);

    const button = screen.getByRole("button", { name: "Saving" });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
  });

  it("renders icons and forwards refs", () => {
    const ref = createRef<HTMLButtonElement>();

    render(
      <Button ref={ref} startIcon={<span>+</span>} endIcon={<span>→</span>}>
        Add
      </Button>
    );

    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
    expect(screen.getByText("+")).toBeInTheDocument();
    expect(screen.getByText("→")).toBeInTheDocument();
  });

  it("honors native disabled and type props", () => {
    render(
      <Button type="submit" disabled>
        Submit
      </Button>
    );

    const button = screen.getByRole("button", { name: "Submit" });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("type", "submit");
  });
});
