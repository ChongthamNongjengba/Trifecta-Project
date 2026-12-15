import { test, expect } from "@jest/globals";

import tasksReducer, {
  addTask,
  markTask,
  removeTask
} from "../store/tasksSlice";

test("Adds a new task", () => {
  const state = tasksReducer([], addTask("Drink water"));

  expect(state).toHaveLength(1);
  expect(state[0].text).toBe("Drink water");
  expect(state[0].status).toBeNull();
});

test("Marks a task as completed", () => {
  const initial = [
    { id: 1, text: "Exercise", status: null }
  ];

  const state = tasksReducer(
    initial,
    markTask({ id: 1, status: "done" })
  );

  expect(state[0].status).toBe("done");
});

test("Removes a task", () => {
  const initial = [
    { id: 1, text: "Exercise", status: null }
  ];

  const state = tasksReducer(initial, removeTask(1));

  expect(state).toHaveLength(0);
});