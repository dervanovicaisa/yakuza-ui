import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { describe, expect, it } from "vitest";
import Button from "./Button";

describe("Button", () => {
  it("renders its label", () => {
    render(<Button label="Try it" />);

    expect(screen.getByRole("button", { name: "Try it" })).toBeInTheDocument();
  });
});
