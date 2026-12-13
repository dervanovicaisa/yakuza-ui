import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { describe, expect, it } from "vitest";
import Badge from "./Badge";

describe("Badge", () => {
  it("renders text and native attributes", () => {
    render(
      <Badge variant="gold" data-testid="badge">
        Premium
      </Badge>
    );

    expect(screen.getByTestId("badge")).toHaveTextContent("Premium");
  });
});
