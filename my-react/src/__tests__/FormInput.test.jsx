import { test, expect, jest } from "@jest/globals";
import { render, screen, fireEvent } from "@testing-library/react";
import FormInput from "../components/FormInput";

test("Displays the email input", () => {
  render(<FormInput label="Email" type="email" />);

  expect(
    screen.getByLabelText("Email")
  ).toBeInTheDocument();
});

test("Displays a validation error", () => {
  render(
    <FormInput
      label="Email"
      error="Email is required"
    />
  );

  expect(
    screen.getByText("Email is required")
  ).toBeInTheDocument();
});

test("Responds to user input", () => {
  const handleChange = jest.fn();

  render(
    <FormInput
      label="Name"
      onChange={handleChange}
    />
  );

  fireEvent.change(screen.getByLabelText("Name"), {
    target: { value: "Alex" }
  });

  expect(handleChange).toHaveBeenCalled();
});