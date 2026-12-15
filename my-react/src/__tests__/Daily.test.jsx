import { test, expect } from "@jest/globals";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";

import Daily from "../pages/Daily";
import tasksReducer from "../store/tasksSlice";
import { ToastProvider } from "../context/ToastContext";

function setup() {
  const store = configureStore({
    reducer: {
      tasks: tasksReducer
    }
  });

  render(
    <Provider store={store}>
      <ToastProvider>
        <Daily />
      </ToastProvider>
    </Provider>
  );

  return store;
}

test("Adds a task through the checklist UI", () => {
  const store = setup();

  fireEvent.change(
    screen.getByPlaceholderText("Add a task..."),
    {
      target: { value: "Drink water" }
    }
  );

  fireEvent.click(
    screen.getByRole("button", { name: "Add" })
  );

  expect(
    screen.getByText("Drink water")
  ).toBeInTheDocument();

  expect(store.getState().tasks[0].text)
    .toBe("Drink water");
});

test("Completes a task and updates Redux", () => {
  const store = setup();

  fireEvent.change(
    screen.getByPlaceholderText("Add a task..."),
    {
      target: { value: "Exercise" }
    }
  );

  fireEvent.click(
    screen.getByRole("button", { name: "Add" })
  );

  fireEvent.click(
    screen.getByRole("button", {
      name: "Mark completed"
    })
  );

  expect(store.getState().tasks[0].status)
    .toBe("done");

  expect(
    screen.getByText("100%")
  ).toBeInTheDocument();
});