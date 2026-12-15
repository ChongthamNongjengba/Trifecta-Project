import { createSlice } from "@reduxjs/toolkit";

const savedSlice = createSlice({
  name: "saved",
  initialState: [], 
  reducers: {
    saveTip(state, action) {
      state.unshift(action.payload); 
    },
    removeTip(state, action) {
      return state.filter((t) => t.id !== action.payload);
    },
  },
});

export const { saveTip, removeTip } = savedSlice.actions;
export default savedSlice.reducer;