import { render, screen } from "@testing-library/react";
import Button from "./components/Button";

test("renders a button label", () => {
  render(<Button label="Test button" />);
  expect(screen.getByRole("button", { name: "Test button" })).toBeInTheDocument();
});
