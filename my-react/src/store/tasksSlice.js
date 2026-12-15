import { createSlice } from "@reduxjs/toolkit";

const tasksSlice = createSlice({
  name: "tasks",
  initialState: [], 
  reducers: {
    addTask(state, action) {
      state.push({ id: Date.now(), text: action.payload, status: null });
    },
    markTask(state, action) {
      const { id, status } = action.payload;
      const task = state.find((t) => t.id === id);
      if (task) task.status = task.status === status ? null : status;
    },
    removeTask(state, action) {
      return state.filter((t) => t.id !== action.payload);
    },
    clearDone(state) {
      return state.filter((t) => t.status !== "done");
    },
  },
});

export const { addTask, markTask, removeTask, clearDone } = tasksSlice.actions;
export default tasksSlice.reducer;