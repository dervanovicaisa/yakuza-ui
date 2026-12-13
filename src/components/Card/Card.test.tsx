import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { describe, expect, it } from "vitest";
import Card from "./Card";

describe("Card", () => {
  it("renders title, description, and children", () => {
    render(
      <Card title="Account" description="Profile details">
        <button type="button">Edit</button>
      </Card>
    );

    expect(screen.getByRole("heading", { name: "Account" })).toBeInTheDocument();
    expect(screen.getByText("Profile details")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Edit" })).toBeInTheDocument();
  });
});
